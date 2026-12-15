/**
 * Multi-BGM Library Importer & Beat/Drop Analyzer (Cross-platform Windows/Mac)
 *
 * Accepts any .mp3 / .wav / .m4a / .mp4 file, encodes a lightweight 192kbps MP3 into
 * assets/bgm/<id>.mp3 (tracked in Git for Windows/Mac sync), analyzes exact duration,
 * BPM, Drop timestamp & strong beat accents, and updates data/bgm-library.json.
 *
 * Usage:
 *   node scripts/register-bgm.cjs <source_audio_or_video> --id dark_pulse --name "暗夜推进" --mood "冷峻悬疑转高能反转" --clean true
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      flags[k] = v;
    } else {
      pos.push(argv[i]);
    }
  }
  return { pos, flags };
}

const { pos, flags } = parseArgs(process.argv);
if (!pos[0]) {
  console.error(
    'Usage: node scripts/register-bgm.cjs <audio_or_video_file> --id <id> --name "<title>" --mood "<desc>" [--clean true|false]'
  );
  process.exit(1);
}

const projRoot = path.join(__dirname, '..');
const srcPath = path.resolve(pos[0]);
const id =
  flags.id ||
  path
    .basename(srcPath, path.extname(srcPath))
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_');

const bgmDir = path.join(projRoot, 'assets', 'bgm');
const dataDir = path.join(projRoot, 'data');
fs.mkdirSync(bgmDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

const mp3Dest = path.join(bgmDir, `${id}.mp3`);
const tmpWav = path.join(os.tmpdir(), `renxing_bgm_${id}_${Date.now()}.wav`);

// 1. Decode to 48kHz stereo WAV in OS temp for precise waveform analysis
execFileSync(
  ffmpegPath,
  ['-y', '-i', srcPath, '-vn', '-acodec', 'pcm_s16le', '-ar', '48000', '-ac', '2', tmpWav],
  { stdio: 'pipe' }
);

// 2. Encode compact 192k stereo MP3 into assets/bgm/<id>.mp3 for lightweight Git sync
execFileSync(
  ffmpegPath,
  ['-y', '-i', tmpWav, '-c:a', 'libmp3lame', '-b:a', '192k', mp3Dest],
  { stdio: 'pipe' }
);

// 3. Parse WAV & compute 50ms energy + low-end kick envelope
const buf = fs.readFileSync(tmpWav);
try {
  fs.unlinkSync(tmpWav);
} catch {}

let offset = 12;
let dataOffset = -1;
let dataSize = 0;
while (offset < buf.length - 8) {
  const chunkId = buf.toString('ascii', offset, offset + 4);
  const chunkSize = buf.readUInt32LE(offset + 4);
  if (chunkId === 'data') {
    dataOffset = offset + 8;
    dataSize = chunkSize;
    break;
  }
  offset += 8 + chunkSize + (chunkSize % 2);
}

const SR = 48000;
const totalSamples = Math.floor(dataSize / 4);
const durationSec = Number((totalSamples / SR).toFixed(2));
const mono = new Float32Array(totalSamples);
for (let i = 0; i < totalSamples; i++) {
  const p = dataOffset + i * 4;
  mono[i] = 0.5 * (buf.readInt16LE(p) / 32768 + buf.readInt16LE(p + 2) / 32768);
}

// 150Hz low-pass for kick & drop detection
const rc = 1 / (2 * Math.PI * 150);
const alpha = 1 / SR / (rc + 1 / SR);
const low = new Float32Array(totalSamples);
let prev = 0;
for (let i = 0; i < totalSamples; i++) {
  prev += alpha * (mono[i] - prev);
  low[i] = prev;
}

const win = Math.floor(SR * 0.05);
const bins = [];
for (let s = 0; s + win <= totalSamples; s += win) {
  let sq = 0;
  let lsq = 0;
  for (let j = 0; j < win; j++) {
    sq += mono[s + j] * mono[s + j];
    lsq += low[s + j] * low[s + j];
  }
  const t = s / SR;
  bins.push({
    t: Number(t.toFixed(2)),
    rms: Math.sqrt(sq / win),
    lowRms: Math.sqrt(lsq / win),
  });
}

// Find biggest sustained energy jump (Drop) between 8s and 45s
let dropSec = 18.0;
let bestJump = 0;
for (let i = 20; i < bins.length - 20; i++) {
  const t = bins[i].t;
  if (t < 8 || t > Math.min(45, durationSec - 10)) continue;
  let before = 0;
  let after = 0;
  for (let k = 1; k <= 16; k++) before += bins[i - k].rms;
  for (let k = 0; k < 16; k++) after += bins[i + k].rms;
  const jump = after / 16 - before / 16;
  if (jump > bestJump) {
    bestJump = jump;
    dropSec = t;
  }
}

// Estimate BPM from low-end kick peaks after Drop
const postDrop = bins.filter((b) => b.t >= dropSec && b.t <= durationSec - 2);
const peaks = [];
for (let i = 1; i < postDrop.length - 1; i++) {
  if (
    postDrop[i].lowRms > 0.11 &&
    postDrop[i].lowRms >= postDrop[i - 1].lowRms &&
    postDrop[i].lowRms > postDrop[i + 1].lowRms
  ) {
    if (!peaks.length || postDrop[i].t - peaks[peaks.length - 1].t >= 0.34) {
      peaks.push(postDrop[i]);
    }
  }
}
const diffs = [];
for (let i = 1; i < peaks.length; i++) {
  const d = peaks[i].t - peaks[i - 1].t;
  if (d >= 0.34 && d <= 0.72) diffs.push(d);
}
diffs.sort((a, b) => a - b);
const medianBeat = diffs[Math.floor(diffs.length / 2)] || 0.5;
const bpm = Number((60 / medianBeat).toFixed(2));

// Extract top strong section accent timestamps (>= 3.5s apart)
const sortedStrong = [...bins]
  .filter((b) => b.lowRms > 0.22)
  .sort((a, b) => b.lowRms - a.lowRms);
const accents = [];
for (const b of sortedStrong) {
  if (accents.every((a) => Math.abs(a - b.t) >= 3.2)) {
    accents.push(b.t);
  }
  if (accents.length >= 12) break;
}
accents.sort((a, b) => a - b);

const libPath = path.join(dataDir, 'bgm-library.json');
let lib = { updatedAt: '', note: '', tracks: [] };
if (fs.existsSync(libPath)) {
  lib = JSON.parse(fs.readFileSync(libPath, 'utf8'));
}

const entry = {
  id,
  name: flags.name || id,
  file: `assets/bgm/${id}.mp3`,
  mood: flags.mood || '蓄力转高能反转电子律动',
  isCleanInstrumental: flags.clean === 'true',
  durationSec,
  durationFrames30fps: Math.round(durationSec * 30),
  bpm,
  dropSec,
  dropFrame30fps: Math.round(dropSec * 30),
  strongAccentsSec: accents,
  usedInEpisodes: [],
  notes:
    flags.notes ||
    (flags.clean === 'true'
      ? '干净纯音乐，可直接叠加合成拟音。'
      : '提取自参考视频，含原片微弱底音；建议补充 4-6 首干净纯音乐轮换防抖音限流。'),
};

const existingIdx = lib.tracks.findIndex((t) => t.id === id);
if (existingIdx >= 0) {
  entry.usedInEpisodes = lib.tracks[existingIdx].usedInEpisodes || [];
  lib.tracks[existingIdx] = entry;
} else {
  lib.tracks.push(entry);
}

lib.updatedAt = new Date().toISOString().slice(0, 10);
lib.note =
  '轮换规则：尽量避免连续 2 期使用同一首 BGM，降低老粉审美疲劳与抖音同质化限流风险。新增曲目运行 node scripts/register-bgm.cjs <音频路径> --id <id> --name "<曲名>" --clean true';

fs.writeFileSync(libPath, JSON.stringify(lib, null, 2) + '\n', 'utf8');
console.log(`Registered BGM "${entry.name}" (${entry.id}):`);
console.log(
  `  duration=${durationSec}s (${entry.durationFrames30fps}f) | BPM≈${bpm} | Drop=${dropSec}s (f${entry.dropFrame30fps})`
);
console.log(`  Accents: ${accents.join('s, ')}s`);
console.log(`  Saved MP3: ${mp3Dest}`);
