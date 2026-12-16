/**
 * Episode 02 HIGH-OCTANE Master Audio Synthesizer & Mixer — 《聚光灯效应 (Spotlight Effect)》
 * Exact 69.00s (2070 frames @ 30fps) 1:1 lock to ep4_classic_drop beat grid!
 *
 * Upgraded Blockbuster Foley Palette:
 *  - Thunderous sub-bass cinematic drops & impact slams
 *  - Crackling electric arc & molten lightning thunderclaps
 *  - Blazing laser X-slash plasma cuts
 *  - True crystal/glass shatter burst when "全世界都在看我" fractures at 50.30s!
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const SR = 48000;
const audioDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });
const bgmWavPath = path.join(audioDir, 'ep4_bgm_raw.wav');
const fallbackMp3Path = path.join(__dirname, '..', 'assets', 'bgm', 'ep4_classic_drop.mp3');
const outWavPath = path.join(audioDir, 'ep02_mix.wav');
const outMp3Path = path.join(audioDir, 'ep02_mix.mp3');

if (!fs.existsSync(bgmWavPath)) {
  if (!fs.existsSync(fallbackMp3Path)) {
    throw new Error(`Missing BGM source: ${fallbackMp3Path}`);
  }
  execFileSync(
    ffmpegPath,
    ['-y', '-i', fallbackMp3Path, '-acodec', 'pcm_s16le', '-ar', '48000', '-ac', '2', bgmWavPath],
    { stdio: 'pipe' }
  );
}

const rawBuf = fs.readFileSync(bgmWavPath);
let offset = 12;
let dataOffset = -1;
let dataSize = 0;
while (offset < rawBuf.length - 8) {
  const id = rawBuf.toString('ascii', offset, offset + 4);
  const sz = rawBuf.readUInt32LE(offset + 4);
  if (id === 'data') {
    dataOffset = offset + 8;
    dataSize = sz;
    break;
  }
  offset += 8 + sz + (sz % 2);
}

const totalSamples = Math.floor(dataSize / 4);
const L = new Float32Array(totalSamples);
const R = new Float32Array(totalSamples);

// Calibrated headroom so layered thunderous SFX pop explosively without clipping
const BGM_GAIN = 0.85;
for (let i = 0; i < totalSamples; i++) {
  const p = dataOffset + i * 4;
  L[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  R[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612169;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

function addSample(idx, monoVal, pan = 0) {
  if (idx < 0 || idx >= totalSamples) return;
  const angle = (pan + 1) * 0.25 * Math.PI;
  L[idx] += monoVal * Math.cos(angle);
  R[idx] += monoVal * Math.sin(angle);
}

// 1. Airy whoosh / card riffle
function addWhoosh(startSec, durSec, gain = 0.18, pan = 0, bright = 1.2) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.sin(Math.PI * t) * Math.pow(1 - t, 0.45);
    const cutoff = (500 + 3200 * bright * Math.sin(Math.PI * t)) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.92 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan);
  }
}

// 2. Massive Cinema Sub-Bass Boom + Airy Pre-Whoosh
function addCinemaBoom(startSec, gain = 0.34, durSec = 0.72) {
  addWhoosh(Math.max(0, startSec - 0.24), 0.26, gain * 0.45, 0, 1.35);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 115 * Math.exp(-t * 6.5) + 33;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 4.8);
    // Add subtle crisp punch transient on first 30ms
    lp += 0.28 * (rand() - lp);
    const punch = lp * Math.exp(-t * 48) * 0.48;
    addSample(start + i, (Math.sin(2 * Math.PI * freq * t) + punch) * env * gain, 0);
  }
}

// 3. Radiant Golden Bell / Harmonic Chime
function addGoldChime(startSec, baseFreq = 880, durSec = 1.0, gain = 0.14, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1, 2.0, 3.01, 4.5];
  const weights = [1.0, 0.5, 0.24, 0.12];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.006);
    const decay = Math.exp(-t * (3.8 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t);
    }
    addSample(start + i, v * attack * decay * gain * 0.46, pan);
  }
}

// 4. Crackling Electric Arc / Lightning Zap
function addElectricArc(startSec, durSec = 0.65, gain = 0.22, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.min(1, p / 0.08) * Math.pow(1 - p, 0.65);
    const crackle = Math.abs(rand()) > 0.91 ? rand() * 2.4 : rand() * 0.35;
    lp += 0.45 * (crackle - lp);
    const hp = lp - prev;
    prev = lp;
    const hum = Math.sin(2 * Math.PI * 120 * t) * 0.28 + Math.sin(2 * Math.PI * 240 * t) * 0.15;
    addSample(start + i, (hp * 1.45 + hum) * env * gain, pan);
  }
}

// 5. Blazing Laser Slash (X-Slash across portals & Boundary slash!)
function addLaserSlash(startSec, gain = 0.26, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.28 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const freq = 2600 * Math.exp(-p * 3.1) + 280;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 14);
    const sizzle = rand() * 0.32 * Math.exp(-t * 20);
    addSample(start + i, (Math.sin(2 * Math.PI * freq * t) + sizzle) * env * gain, pan);
  }
  addCinemaBoom(startSec, gain * 0.72, 0.38);
}

// 6. Crystal / Glass Shatter Explosion (for "全世界都在看我" lightning fracture at 50.30s!)
function addGlassShatter(startSec, gain = 0.26) {
  const shardFreqs = [1840, 2310, 2890, 3420, 4150, 4880, 5620, 6340];
  for (let s = 0; s < shardFreqs.length; s++) {
    const delay = (s % 4) * 0.018 + (s * 0.009);
    const pan = -0.65 + (s / (shardFreqs.length - 1)) * 1.3;
    const start = Math.floor((startSec + delay) * SR);
    const len = Math.floor(0.32 * SR);
    const f = shardFreqs[s];
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.002) * Math.exp(-t * (14 + (s % 3) * 6));
      const shard =
        0.72 * Math.sin(2 * Math.PI * f * t) +
        0.28 * Math.sin(2 * Math.PI * f * 1.47 * t);
      addSample(start + i, shard * env * gain * 0.32, pan);
    }
  }
  addElectricArc(startSec, 0.55, gain * 0.75, 0);
  addCinemaBoom(startSec, 0.38, 0.85);
}

// 7. Rising Sub-Tension Swell into Drop
function addRiser(startSec, durSec = 0.85, gain = 0.22) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.75) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 52 + 190 * p * p;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.65;
    const cutoff = (350 + 3800 * p * p) / SR;
    lp += Math.min(0.92, 2 * Math.PI * cutoff) * (rand() - lp);
    addSample(start + i, (sub + lp * 0.55) * env * gain, 0);
  }
}

// =========================================================================
// SCHEDULE HIGH-OCTANE CINEMA FOLEY SYNCED 1:1 TO 69.00s STORYBOARD (30 FPS)
// =========================================================================

// Scene 1 (0.00s - 3.97s): 3D Spinning Black-Gold Card Deck
addWhoosh(0.16, 0.42, 0.16, -0.3, 1.2);
addWhoosh(0.62, 0.36, 0.15, 0.3, 1.3);
addGoldChime(2.26, 1046.5, 0.85, 0.14, 0); // Lock on 聚光灯效应 (f68)
addCinemaBoom(3.13, 0.32, 0.65); // 3D spin-flip slam (f94)!
addGoldChime(3.16, 659.25, 0.95, 0.12, 0);

// Scene 2A (4.00s - 9.00s): Electric Gaze Arc + 124px "全世界都在笑我"
addElectricArc(4.45, 1.15, 0.20, 0.15); // Lightning gaze shooting across floor (local f12..46)
addCinemaBoom(6.93, 0.30, 0.6); // "全世界都在笑我" slam (local f88 = global 208 = 6.93s)

// Scene 2B (9.00s - 14.00s): 3 Glowing Archways + Blazing Laser X-Slashes!
addLaserSlash(9.87, 0.25, -0.45); // Portal 1 X-slash (local f176 = global 296 = 9.87s)
addLaserSlash(11.53, 0.27, 0); // Portal 2 X-slash (local f226 = global 346 = 11.53s)
addCinemaBoom(12.33, 0.24, 0.55); // Portal 3 ignites (local f250 = global 370 = 12.33s)

// Scene 2C (14.00s - 18.13s): Molten Horizon Crack + Riser into NUCLEAR DROP!
addElectricArc(14.15, 0.85, 0.18, 0);
addRiser(17.25, 0.90, 0.24); // Massive build directly into 18.15s Drop!

// Scene 3A (18.15s - 22.65s): NUCLEAR DROP! 3D Ocean of 12 Spotlight Pillars
addCinemaBoom(18.15, 0.38, 0.82);
addGoldChime(18.18, 523.25, 1.1, 0.13, -0.35);
addGoldChime(18.26, 783.99, 1.1, 0.12, 0.35);
addWhoosh(18.60, 0.32, 0.14, -0.45, 1.4);
addWhoosh(19.25, 0.32, 0.14, 0.45, 1.4);

// Scene 3B (22.65s - 27.13s): Molten Gold Horizon Crack + 134px Slams
addCinemaBoom(22.72, 0.34, 0.65); // 根本没人看你
addGoldChime(22.75, 659.25, 1.0, 0.13, 0);
addCinemaBoom(23.85, 0.32, 0.62); // 大家都在演自己
addGoldChime(23.88, 880.0, 1.0, 0.12, 0.2);

// Scene 4 (27.15s - 34.77s): Law Reveal + 3 Fiery Molten-Gold Bullets
addGoldChime(27.15, 587.33, 1.0, 0.13, 0);
addCinemaBoom(28.90, 0.22, 0.45); // — 放大自己尴尬 (local f52 = global 867 = 28.90s)
addCinemaBoom(30.50, 0.24, 0.45); // — 高估别人目光 (local f100 = global 915 = 30.50s)
addCinemaBoom(32.22, 0.35, 0.72); // — 台下没人买票 (local f152 = global 967 = 32.23s!)
addGoldChime(32.25, 783.99, 1.1, 0.13, 0);

// Scene 5 (34.80s - 39.97s): Cornell 2000 Neon Plaque + 178px "46% ⚡ 23%" Lightning Split
addWhoosh(34.82, 0.32, 0.16, 0, 1.25);
addCinemaBoom(37.30, 0.22, 0.45); // 46% enters
addLaserSlash(38.03, 0.30, 0); // GOLDEN LIGHTNING STRIKE slicing 46% -> 23% (local f97 = global 1141 = 38.03s)!
addElectricArc(38.05, 0.65, 0.20, 0);
addGoldChime(38.08, 880.0, 1.0, 0.14, 0.25);

// Scene 6 (40.00s - 52.77s): CLIMAX! Giant Head + Lightning Crack Shattering "全世界都在看我"!
addCinemaBoom(40.53, 0.25, 0.50); // 我好丢人 (local f16)
addElectricArc(41.55, 0.85, 0.16, -0.2); // Spark starts at skull crown
addCinemaBoom(43.87, 0.28, 0.55); // 全世界都在看我 (local f116)
addElectricArc(44.10, 1.35, 0.20, -0.15); // Lightning tearing down through skull
addRiser(49.45, 0.85, 0.25); // Tension surge into MASSIVE BASS HIT!
addGlassShatter(50.30, 0.30); // MASSIVE SHATTER OF "全世界都在看我" -> "根本没人在意" (local f309 = 50.30s)!
addGoldChime(50.34, 783.99, 1.3, 0.15, 0);
addGoldChime(50.52, 1046.5, 1.3, 0.13, 0.2);

// Scene 7A (52.80s - 58.13s): 3 Molten-Gold Antidote Slams
addCinemaBoom(53.40, 0.24, 0.45); // 01 (local f18)
addGoldChime(53.42, 523.25, 0.75, 0.11, -0.25);
addCinemaBoom(54.93, 0.26, 0.45); // 02 (local f64)
addGoldChime(54.95, 659.25, 0.75, 0.11, 0);
addCinemaBoom(56.47, 0.28, 0.50); // 03 (local f110)
addGoldChime(56.49, 783.99, 0.85, 0.12, 0.25);

// Scene 7B (58.15s - 61.53s): Blazing Golden Portal Liberation
addCinemaBoom(58.17, 0.32, 0.68);
addGoldChime(58.20, 659.25, 1.2, 0.13, -0.2);
addGoldChime(59.07, 880.0, 1.1, 0.13, 0.25);

// Scene 8 (61.55s - 64.83s): Boundary Hazard Cleaved by Diagonal Golden Laser Slash!
addElectricArc(61.60, 0.70, 0.18, 0);
addLaserSlash(62.85, 0.32, 0); // Blazing golden diagonal slash (local f39 = 62.85s)!
addGoldChime(63.48, 783.99, 0.9, 0.12, 0); // Safe boundary banner

// Scene 9 (64.85s - 69.00s): Epic Twin-Silhouette Golden Spire Finale
addCinemaBoom(64.85, 0.34, 0.85);
addGoldChime(64.88, 523.25, 2.2, 0.13, -0.3);
addGoldChime(65.10, 659.25, 2.2, 0.12, 0.3);
addGoldChime(65.32, 783.99, 2.2, 0.11, -0.1);
addGoldChime(65.54, 1046.5, 2.4, 0.10, 0.1);

// Silky final 0.7s fade-out
const fadeSamples = Math.floor(0.7 * SR);
for (let i = 0; i < fadeSamples; i++) {
  const idx = totalSamples - fadeSamples + i;
  if (idx >= 0 && idx < totalSamples) {
    const g = 1 - i / fadeSamples;
    L[idx] *= g * g;
    R[idx] *= g * g;
  }
}

// Soft-clipping limiter (tanh) & write 48kHz stereo 16-bit WAV
const outBuf = Buffer.alloc(44 + totalSamples * 4);
outBuf.write('RIFF', 0);
outBuf.writeUInt32LE(36 + totalSamples * 4, 4);
outBuf.write('WAVE', 8);
outBuf.write('fmt ', 12);
outBuf.writeUInt32LE(16, 16);
outBuf.writeUInt16LE(1, 20);
outBuf.writeUInt16LE(2, 22);
outBuf.writeUInt32LE(SR, 24);
outBuf.writeUInt32LE(SR * 4, 28);
outBuf.writeUInt16LE(4, 32);
outBuf.writeUInt16LE(16, 34);
outBuf.write('data', 36);
outBuf.writeUInt32LE(totalSamples * 4, 40);

let maxPeak = 0;
for (let i = 0; i < totalSamples; i++) {
  const l = Math.tanh(L[i] * 1.08) * 0.96;
  const r = Math.tanh(R[i] * 1.08) * 0.96;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);
console.log(
  `Synthesized HIGH-OCTANE Ep02 WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s, peak=${maxPeak.toFixed(3)})`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'inherit' }
);
console.log(`Encoded HIGH-OCTANE Ep02 MP3: ${outMp3Path}`);
