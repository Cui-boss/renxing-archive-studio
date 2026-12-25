/**
 * Episode 10 Master Audio Synthesizer & Mixer — 《白熊效应 (WHITE BEAR EFFECT)》
 * Exact 69.80s (2094 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3!
 *
 * EP09+ GOLDEN BALANCE SPECIFICATION (饱满 BGM + 拟音微收 0.85×):
 *  - Modern Trap BGM bed kept full & punchy: BGM_GAIN = 0.74 (target BGM bed RMS 0.17 - 0.20)
 *  - Foley active RMS tuned gently below BGM bed at 0.80x - 0.90x (target ~0.85x, RMS 0.145 - 0.170)
 *  - Gentle micro sidechain ducking (150ms - 380ms, 14% - 26% dip) on hero story Foley moments
 *  - Smooth tanh soft-limiter holding master peak crisp at 0.92 - 0.97 with ZERO digital clipping!
 *  - Bespoke Episode 10 Realistic Life-Story Foley Palette:
 *      • Scene 0 (0.00s - 2.80s): Crisp editorial typography pulse ticks, shutter snap, crimson stamp hit
 *      • Scene 1 (2.80s - 6.13s): Bright morning 5-card fan swooshes, card lock chime & hero plaque reveal
 *      • Scene 2A (6.13s - 11.50s): Late-night bedroom digital clock ticks (00:15->04:10) + restless heartbeat thumps
 *      • Scene 2B (11.53s - 16.63s): Conference room trembling index-card rustle + tense heartbeat + freeze hush
 *      • Scene 3A (16.65s DROP!): Warm cinema Drop boom + crisp 2.8kHz monitor-scanner radar pulses
 *      • Scene 3B (20.93s - 24.83s): Monumental law plaque harmonic chord swell
 *      • Scene 4A (24.85s - 30.30s): Authentic 1987 Wegner brass desk-bell rings ("Ding! Ding-ding!") for suppression & rebound!
 *      • Scene 4B (30.33s - 36.20s): Phone placed face-down on oak table + hesitant finger tap + screen wake chime
 *      • Scene 5A (36.23s - 41.03s): Tense double heartbeat vs calm sunlit harmonic harp glide
 *      • Scene 5B (41.05s BREAKTHROUGH!): Golden tape rewind + warm bedside lamp switch click + crisp book page turn
 *      • Scene 5C (45.53s - 49.97s): Confident breath + warm sunlit conference room applause swell
 *      • Scene 6 (50.00s - 59.47s): Two practical playbook cards paper slide + warm chime
 *      • Scene 7 (59.50s - 67.57s): Gentle afternoon breeze + ceramic mug setdown + 65.25s warm bass resolution
 *      • Scene 8 (67.60s - 69.80s): Crisp archival card snap & bell shimmer
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const SR = 48000;
const DURATION_SEC = 69.8;
const totalSamples = Math.floor(DURATION_SEC * SR);

const audioDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });
const bgmMp3Path = path.join(__dirname, '..', 'assets', 'bgm', 'midnight_plucked_trap.mp3');
const tmpWavPath = path.join(os.tmpdir(), `ep10_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep10_mix.wav');
const outMp3Path = path.join(audioDir, 'ep10_mix.mp3');

if (!fs.existsSync(bgmMp3Path)) {
  throw new Error(`Missing BGM source: ${bgmMp3Path}`);
}

execFileSync(
  ffmpegPath,
  [
    '-y',
    '-i',
    bgmMp3Path,
    '-t',
    String(DURATION_SEC + 0.5),
    '-acodec',
    'pcm_s16le',
    '-ar',
    '48000',
    '-ac',
    '2',
    tmpWavPath,
  ],
  { stdio: 'pipe' }
);

const rawBuf = fs.readFileSync(tmpWavPath);
try {
  fs.unlinkSync(tmpWavPath);
} catch {}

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

const availSamples = Math.min(totalSamples, Math.floor(dataSize / 4));
const bgmL = new Float32Array(totalSamples);
const bgmR = new Float32Array(totalSamples);
const sfxL = new Float32Array(totalSamples);
const sfxR = new Float32Array(totalSamples);
const duckEnv = new Float32Array(totalSamples);
duckEnv.fill(1.0);

// EP09+ GOLDEN BALANCE: BGM bed RMS ~0.185, SFX active RMS ~0.85x of BGM (0.145-0.170)
const BGM_GAIN = 0.74;
const SFX_MASTER_BOOST = 2.42;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 2026122510;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

function addSample(idx, monoVal, pan = 0) {
  if (idx < 0 || idx >= totalSamples) return;
  const angle = (pan + 1) * 0.25 * Math.PI;
  sfxL[idx] += monoVal * Math.cos(angle);
  sfxR[idx] += monoVal * Math.sin(angle);
}

function duckBgm(startSec, durSec = 0.28, depth = 0.20) {
  const start = Math.floor(Math.max(0, startSec - 0.015) * SR);
  const len = Math.floor(durSec * SR);
  const attack = Math.max(1, Math.floor(0.018 * SR));
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= totalSamples) continue;
    const dip =
      i < attack
        ? (i / attack) * depth
        : depth * Math.pow(1 - (i - attack) / Math.max(1, len - attack), 1.45);
    duckEnv[idx] = Math.min(duckEnv[idx], 1 - dip);
  }
}

/** Crisp editorial pulse tick (phone-speaker audible 2.4kHz-3.8kHz wooden click) */
function addCrispTick(timeSec, amp = 0.44, pan = 0, pitchMul = 1.0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.08 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 58);
    const body =
      Math.sin(2 * Math.PI * 1680 * pitchMul * t) * 0.55 +
      Math.sin(2 * Math.PI * 3340 * pitchMul * t) * 0.35 +
      rand() * Math.exp(-t * 180) * 0.28;
    addSample(start + i, body * env * amp, pan);
  }
}

/** Mechanical editorial shutter snap (Scene 0B reveal & card snap) */
function addShutterSnap(timeSec, amp = 0.54, pan = 0) {
  duckBgm(timeSec, 0.22, 0.18);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.14 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const n = rand();
    lp = lp * 0.62 + n * 0.38;
    const click1 = Math.exp(-t * 95) * (Math.sin(2 * Math.PI * 1950 * t) * 0.48 + (n - lp) * 0.72);
    const click2 =
      t > 0.032
        ? Math.exp(-(t - 0.032) * 85) * Math.sin(2 * Math.PI * 2650 * (t - 0.032)) * 0.42
        : 0;
    const lowThump = Math.exp(-t * 36) * Math.sin(2 * Math.PI * 135 * t) * 0.44;
    addSample(start + i, (click1 + click2 + lowThump) * amp, pan);
  }
}

/** Warm cinema boom with 2x harmonic body (audible on smartphone speakers!) */
function addCinemaBoom(timeSec, amp = 0.68, durSec = 0.84) {
  duckBgm(timeSec, 0.38, 0.25);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 52 + 88 * Math.exp(-t * 14);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 4.2);
    const sub = Math.sin(phase) * 0.62 + Math.sin(phase * 2.0) * 0.42 + Math.sin(phase * 3.0) * 0.16;
    const punch = Math.exp(-t * 52) * (Math.sin(2 * Math.PI * 240 * t) * 0.45 + rand() * 0.25);
    addSample(start + i, (sub * env + punch) * amp, 0);
  }
}

/** Soft air/paper whoosh transition */
function addWhoosh(timeSec, durSec = 0.36, amp = 0.48, pan = 0, pitchMul = 1.0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let bp1 = 0;
  let bp2 = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(Math.PI * u) * Math.pow(u, 0.35);
    const cutoff = 0.05 + 0.28 * Math.sin(Math.PI * u) * pitchMul;
    const n = rand();
    bp1 += cutoff * (n - bp1);
    bp2 += cutoff * 0.55 * (bp1 - bp2);
    const air = (bp1 - bp2) * 2.1;
    const tone = Math.sin(2 * Math.PI * (340 + 420 * u) * pitchMul * (i / SR)) * 0.14;
    addSample(start + i, (air + tone) * env * amp, pan * (1 - 2 * u));
  }
}

/** Crisp 5-card paper deck flick */
function addCardSnap(timeSec, durSec = 0.18, amp = 0.48, pan = 0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const n = rand();
    hp = 0.72 * (hp + n - prev);
    prev = n;
    const env = Math.exp(-t * 28);
    const body = hp * 0.55 + Math.sin(2 * Math.PI * 1450 * t) * Math.exp(-t * 48) * 0.46;
    addSample(start + i, body * env * amp, pan);
  }
}

/** Warm sunlit bell chime (glassy acoustic harmonic ping) */
function addSunlitChime(timeSec, freq = 880, durSec = 1.4, amp = 0.46, pan = 0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 3.1);
    const s =
      Math.sin(2 * Math.PI * freq * t) * 0.58 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.28 * Math.exp(-t * 4.5) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.12 * Math.exp(-t * 7.5);
    addSample(start + i, s * env * amp, pan);
  }
}

/** Authentic 1987 Wegner Experiment Brass Service Desk Bell ("DING!") — Hero signature Foley! */
function addBrassDeskBell(timeSec, amp = 0.58, pan = 0, pitchShift = 1.0) {
  duckBgm(timeSec, 0.24, 0.20);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(1.35 * SR);
  const f0 = 2093 * pitchShift; // Bright brass desk bell fundamental (~2.1kHz)
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    // Crisp metallic striker tap in first 12ms
    const striker =
      Math.exp(-t * 240) *
      (Math.sin(2 * Math.PI * 4800 * t) * 0.48 + rand() * 0.42);
    // Inharmonic brass bell partials (classic service bell shimmer)
    const ring =
      Math.sin(2 * Math.PI * f0 * t) * Math.exp(-t * 2.6) * 0.52 +
      Math.sin(2 * Math.PI * f0 * 1.98 * t) * Math.exp(-t * 4.2) * 0.30 +
      Math.sin(2 * Math.PI * f0 * 2.76 * t) * Math.exp(-t * 5.8) * 0.18 +
      Math.sin(2 * Math.PI * f0 * 0.5 * t) * Math.exp(-t * 4.8) * 0.16;
    const env = Math.min(1, t / 0.0025);
    addSample(start + i, (striker + ring) * env * amp, pan);
  }
}

/** Subtle restless double heartbeat thump (bedroom insomnia & conference tension) */
function addHeartbeat(timeSec, amp = 0.50, pan = 0) {
  const beats = [
    { dt: 0, gain: 1.0, freq: 78 },
    { dt: 0.19, gain: 0.72, freq: 92 },
  ];
  for (const b of beats) {
    const start = Math.floor((timeSec + b.dt) * SR);
    const len = Math.floor(0.18 * SR);
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 20);
      const val =
        Math.sin(2 * Math.PI * b.freq * t) * 0.58 +
        Math.sin(2 * Math.PI * b.freq * 2.0 * t) * 0.38;
      addSample(start + i, val * env * amp * b.gain, pan);
    }
  }
}

/** Crisp night digital clock tick (distinct hollow quartz click) */
function addClockTick(timeSec, amp = 0.44, pan = 0.18, high = true) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.055 * SR);
  const f = high ? 2850 : 2250;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 92);
    const s =
      Math.sin(2 * Math.PI * f * t) * 0.55 +
      Math.sin(2 * Math.PI * f * 1.62 * t) * 0.32 +
      rand() * Math.exp(-t * 220) * 0.25;
    addSample(start + i, s * env * amp, pan);
  }
}

/** Nervous paper index-card tremor / page turn */
function addPaperRustle(timeSec, durSec = 0.34, amp = 0.46, pan = 0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let hp = 0;
  let lp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(Math.PI * u) * (0.65 + 0.35 * Math.sin(u * Math.PI * 7));
    const n = rand();
    hp = 0.8 * (hp + n - prev);
    prev = n;
    lp = lp * 0.42 + hp * 0.58;
    addSample(start + i, lp * env * amp * 1.5, pan);
  }
}

/** Background Monitoring System Radar Ping (Scene 3A DROP — crisp 2.75kHz scan blip!) */
function addMonitorPing(timeSec, amp = 0.46, pan = 0.22, freq = 2760) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.24 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 14);
    const val =
      Math.sin(2 * Math.PI * freq * t) * 0.65 +
      Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.25 * Math.exp(-t * 22);
    addSample(start + i, val * env * amp, pan);
  }
}

/** Phone set down on solid oak wood table (Scene 4B) */
function addPhoneWoodTap(timeSec, amp = 0.54, pan = 0.14) {
  duckBgm(timeSec, 0.20, 0.16);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.14 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 38);
    const wood =
      Math.sin(2 * Math.PI * 310 * t) * 0.55 +
      Math.sin(2 * Math.PI * 780 * t) * 0.32 * Math.exp(-t * 60) +
      Math.sin(2 * Math.PI * 1920 * t) * 0.24 * Math.exp(-t * 120) +
      rand() * Math.exp(-t * 160) * 0.35;
    addSample(start + i, wood * env * amp, pan);
  }
}

/** Warm bedside lamp click switch (Scene 5B breakthrough) */
function addLampSwitchClick(timeSec, amp = 0.50, pan = -0.18) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.08 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const c1 = Math.exp(-t * 140) * (Math.sin(2 * Math.PI * 2400 * t) * 0.55 + rand() * 0.4);
    const c2 =
      t > 0.024
        ? Math.exp(-(t - 0.024) * 120) * Math.sin(2 * Math.PI * 3650 * (t - 0.024)) * 0.52
        : 0;
    addSample(start + i, (c1 + c2) * amp, pan);
  }
}

/** Bright golden rewind glide into 41.05s breakthrough */
function addBrightRewind(timeSec, durSec = 0.52, amp = 0.54) {
  duckBgm(timeSec, durSec + 0.14, 0.20);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const freq = 320 + 1380 * Math.pow(u, 1.75);
    ph += (2 * Math.PI * freq) / SR;
    const env = Math.sin(Math.PI * u) * (0.45 + 0.55 * u);
    const s = Math.sin(ph) * 0.52 + Math.sin(ph * 1.5) * 0.26 + rand() * 0.14 * u;
    addSample(start + i, s * env * amp, -0.3 + 0.6 * u);
  }
}

/** Warm subtle sunlit applause swell (Scene 5C conference room success!) */
function addWarmApplause(timeSec, durSec = 1.65, amp = 0.44) {
  const start = Math.floor(timeSec * SR);
  const claps = 26;
  for (let c = 0; c < claps; c++) {
    const offsetSec = (c / claps) * (durSec * 0.78) + Math.abs(rand()) * 0.18;
    const cStart = start + Math.floor(offsetSec * SR);
    const cLen = Math.floor(0.065 * SR);
    const pan = rand() * 0.68;
    const envScale = Math.sin(Math.PI * Math.min(1, offsetSec / durSec));
    let bp = 0;
    for (let i = 0; i < cLen; i++) {
      const t = i / SR;
      const n = rand();
      bp = bp * 0.55 + n * 0.45;
      const clap = (n - bp * 0.6) * Math.exp(-t * 58);
      addSample(cStart + i, clap * amp * 0.72 * (0.45 + 0.55 * envScale), pan);
    }
  }
}

/** Smooth pre-hit tension riser */
function addRiser(timeSec, durSec = 0.90, amp = 0.52) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.pow(u, 2.1);
    const n = rand();
    const alpha = 0.04 + 0.34 * u;
    lp += alpha * (n - lp);
    const f = 220 + 820 * u * u;
    ph += (2 * Math.PI * f) / SR;
    addSample(start + i, (lp * 1.15 + Math.sin(ph) * 0.28) * env * amp, 0);
  }
}

/** Subtle chilly dissonant pulse when speech freezes (Scene 2B) */
function addFreezeHush(timeSec, amp = 0.46) {
  duckBgm(timeSec, 0.32, 0.22);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.45 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.015) * Math.exp(-t * 5.2);
    const tone =
      Math.sin(2 * Math.PI * 466.16 * t) * 0.42 +
      Math.sin(2 * Math.PI * 493.88 * t) * 0.34 +
      Math.sin(2 * Math.PI * 195 * t) * 0.30;
    addSample(start + i, tone * env * amp, 0);
  }
}

// ============================================================================
// EPISODE 10 TIMELINE FOLEY SCORE (1:1 LOCK TO 2094 FRAMES / 69.80s)
// ============================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): Pure Editorial Typography Hook ("为什么越不想怎样，就偏偏越怎样？")
addCrispTick(0.10, 0.48, -0.18, 1.05);
addCrispTick(0.54, 0.50, 0.18, 1.18);
addShutterSnap(1.27, 0.56, 0);                  // Exact f38 sharp shutter snap to Phase 0B!
addCinemaBoom(1.53, 0.62, 0.58);                // Exact f46 crimson stamp hit ("就偏偏越怎样？")
addRiser(2.15, 0.62, 0.48);                     // Smooth swell into 2.80s card draw!

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning 5-Card Draw Ritual & Hero Plaque
addWhoosh(2.80, 0.36, 0.50, 0, 1.08);
addCardSnap(3.13, 0.16, 0.46, -0.35);
addCardSnap(3.47, 0.16, 0.46, -0.18);
addCardSnap(3.80, 0.16, 0.46, 0.0);
addCardSnap(4.13, 0.16, 0.46, 0.18);
addCardSnap(4.47, 0.18, 0.50, 0.35);
addSunlitChime(4.60, 880.0, 1.25, 0.48, 0);     // Lock onto NO.10 《白熊效应》!
addWhoosh(5.18, 0.34, 0.50, 0, 1.16);           // Hero plaque unfold
addSunlitChime(5.26, 1046.5, 1.35, 0.46, 0.12);

// Scene 2A (6.13s - 11.50s, f184..f345): Late-Night Bedroom Insomnia (00:15 -> 01:40 -> 02:55 -> 04:10)
addWhoosh(6.13, 0.38, 0.46, -0.15, 0.96);
addClockTick(6.90, 0.46, 0.25, true);           // 00:15
addHeartbeat(7.35, 0.50, -0.10);
addClockTick(8.10, 0.48, 0.25, false);          // 01:40
addHeartbeat(8.55, 0.52, -0.10);
addClockTick(9.30, 0.50, 0.25, true);           // 02:55
addHeartbeat(9.80, 0.54, -0.10);
addClockTick(10.45, 0.54, 0.25, true);          // 04:10 wide-awake shock!
addFreezeHush(10.52, 0.46);

// Scene 2B (11.53s - 16.63s, f346..f499): Sunlit Conference Room Presentation Freeze!
addWhoosh(11.53, 0.34, 0.48, 0.15, 1.04);
addPaperRustle(12.20, 0.38, 0.48, -0.22);       // Trembling index card in hand
addHeartbeat(12.85, 0.52, 0.0);
addPaperRustle(13.65, 0.36, 0.50, -0.18);
addFreezeHush(14.55, 0.52);                     // Sudden mental blank on stage!
addCrispTick(14.62, 0.48, 0.0, 0.82);
addRiser(15.65, 0.98, 0.62);                    // Swell cleanly into exact 16.65s DROP!

// Scene 3A (16.67s - 20.90s, f500..f627): EXACT 16.65s DROP! Dual-System Brain Monitor Mechanism!
addCinemaBoom(16.65, 0.72, 0.92);               // Exact Trap DROP boom!
addMonitorPing(17.20, 0.48, 0.26, 2680);        // Monitor system scan #1 ("Have I thought about it?")
addCrispTick(17.55, 0.44, -0.22, 1.0);
addMonitorPing(18.15, 0.50, 0.26, 2860);        // Scan #2 -> Re-triggers thought!
addMonitorPing(19.10, 0.52, 0.26, 3040);        // Scan #3 -> Loop intensifies!
addMonitorPing(20.00, 0.54, 0.26, 3220);        // Scan #4!

// Scene 3B (20.93s - 24.83s, f628..f745): Monumental Law Naming 《白熊效应》
addWhoosh(20.93, 0.40, 0.52, 0, 1.12);
addCinemaBoom(21.02, 0.60, 0.74);
addSunlitChime(21.08, 523.25, 1.8, 0.46, -0.24);
addSunlitChime(21.26, 783.99, 1.8, 0.46, 0.24);
addSunlitChime(21.48, 1046.5, 1.8, 0.44, 0.0);

// Scene 4A (24.87s - 30.30s, f746..f909): EXACT 24.85s ACCENT! 1987 Wegner Brass Desk Bell Experiment!
addWhoosh(24.85, 0.36, 0.50, 0, 1.08);
// Phase 1: Suppression 5-min — bell keeps ringing uncontrollably!
addBrassDeskBell(25.95, 0.56, -0.26, 1.0);      // Ring #1!
addBrassDeskBell(26.62, 0.56, -0.22, 1.02);     // Ring #2!
addBrassDeskBell(27.25, 0.58, -0.18, 1.0);      // Ring #3!
// Phase 2: Post-suppression Rebound Surge — rapid celebratory/shocking burst of rings!
addBrassDeskBell(28.05, 0.60, 0.16, 1.05);
addBrassDeskBell(28.38, 0.58, 0.22, 1.08);
addBrassDeskBell(28.70, 0.60, 0.26, 1.05);
addBrassDeskBell(29.02, 0.62, 0.28, 1.10);

// Scene 4B (30.33s - 36.20s, f910..f1086): Afternoon Cafe Desk — Trying to Forget Someone (Phone Flip!)
addWhoosh(30.33, 0.36, 0.46, -0.14, 0.98);
addPhoneWoodTap(31.35, 0.56, 0.12);             // Slaps phone face-down firmly on wooden desk
addCrispTick(32.95, 0.46, 0.14, 0.96);          // 32.95s accent — hesitant fingers inch back
addPhoneWoodTap(34.10, 0.52, 0.14);             // Picks up & flips phone back over
addSunlitChime(34.32, 1318.5, 0.95, 0.38, 0.16);// Phone screen light-up ping

// Scene 5A (36.23s - 41.03s, f1087..f1231): Split Comparison — Brain Doesn't Understand "DON'T"
addWhoosh(36.23, 0.34, 0.48, 0, 1.04);
addHeartbeat(36.95, 0.52, -0.28);               // Left cold panel: fighting tension
addMonitorPing(37.65, 0.46, -0.26, 2750);
addSunlitChime(38.75, 659.25, 1.45, 0.48, 0.28);// Right warm panel: shifting to positive anchor!
addSunlitChime(39.02, 880.0, 1.45, 0.48, 0.28);
addRiser(40.15, 0.88, 0.56);                    // Swell cleanly into 41.05s breakthrough!

// Scene 5B (41.07s - 45.50s, f1232..f1365): EXACT 41.05s BREAKTHROUGH! Golden Rewind -> Warm Lamp & Book!
addBrightRewind(40.82, 0.52, 0.56);
addCinemaBoom(41.05, 0.66, 0.74);               // Exact 41.05s breakthrough accent!
addLampSwitchClick(41.68, 0.54, -0.18);         // Clicks on warm honey bedside lamp!
addSunlitChime(41.78, 587.33, 1.45, 0.46, -0.15);
addPaperRustle(43.25, 0.44, 0.50, 0.12);        // Leisurely turning pages of a paperback book
addSunlitChime(43.80, 880.0, 1.35, 0.44, 0.18);

// Scene 5C (45.53s - 49.97s, f1366..f1499): Sunlit Conference Room Calm Success & Warm Applause!
addWhoosh(45.53, 0.36, 0.48, 0, 1.14);
addSunlitChime(46.55, 659.25, 1.35, 0.46, -0.18);
addSunlitChime(46.78, 880.0, 1.35, 0.46, 0.18);
addWarmApplause(47.45, 1.95, 0.48);             // Colleagues nod & warmly applaud!
addSunlitChime(48.10, 1046.5, 1.50, 0.44, 0.0);

// Scene 6A (50.00s - 54.70s, f1500..f1641): Playbook 01 — Positive Replacement Anchor
addWhoosh(50.00, 0.36, 0.50, -0.15, 1.16);
addCrispTick(51.05, 0.46, -0.26, 0.90);
addSunlitChime(52.15, 880.0, 1.30, 0.48, 0.22);
addCrispTick(52.18, 0.48, 0.22, 1.24);

// Scene 6B (54.73s - 59.47s, f1642..f1784): Playbook 02 — Allow Thoughts to Pass, Drop the Fight
addWhoosh(54.73, 0.36, 0.50, 0.15, 1.20);
addCrispTick(55.80, 0.46, -0.24, 0.92);
addSunlitChime(56.95, 1046.5, 1.40, 0.48, 0.22);
addCrispTick(57.00, 0.48, 0.22, 1.26);

// Scene 7 (59.50s - 67.57s, f1785..f2027): Sunlit Window Breeze Finale & 65.25s Resolution!
addWhoosh(59.50, 0.44, 0.48, 0, 1.08);
addPhoneWoodTap(61.15, 0.44, 0.08);             // Warm ceramic mug resting peacefully on desk
addSunlitChime(61.22, 783.99, 1.55, 0.44, 0.0);
for (let k = 0; k < 6; k++) {
  addCrispTick(63.25 + k * 0.28, 0.42 + k * 0.015, k % 2 === 0 ? -0.16 : 0.16, 1.06 + k * 0.05);
}
addRiser(64.25, 0.98, 0.56);                    // Swell into 65.25s warm bass drop!
addCinemaBoom(65.25, 0.66, 0.90);               // Exact 65.25s warm resolution!
addSunlitChime(65.30, 523.25, 2.3, 0.46, -0.30); // C5
addSunlitChime(65.52, 659.25, 2.3, 0.45, 0.30);  // E5
addSunlitChime(65.74, 783.99, 2.3, 0.44, -0.12); // G5
addSunlitChime(65.96, 1174.66, 2.4, 0.40, 0.12); // D6

// Scene 8 (67.60s - 69.80s, f2028..f2093): Exact 2.20s Pause-to-Read Archive Card (67.6s accent!)
addCardSnap(67.60, 0.24, 0.54, 0);
addSunlitChime(67.66, 1046.5, 1.30, 0.40, 0);

// Combine ducked BGM + boosted SFX stems & measure loudness telemetry
const L = new Float32Array(totalSamples);
const R = new Float32Array(totalSamples);
let bgmSq = 0;
let sfxSq = 0;
let sfxActiveCount = 0;
let bgmPeak = 0;
let sfxPeak = 0;

for (let i = 0; i < totalSamples; i++) {
  const bl = bgmL[i] * duckEnv[i];
  const br = bgmR[i] * duckEnv[i];
  const sl = Math.tanh(sfxL[i] * SFX_MASTER_BOOST * 0.90) * 1.01;
  const sr = Math.tanh(sfxR[i] * SFX_MASTER_BOOST * 0.90) * 1.01;
  const bm = 0.5 * (bl + br);
  const sm = 0.5 * (sl + sr);
  bgmSq += bm * bm;
  bgmPeak = Math.max(bgmPeak, Math.abs(bl), Math.abs(br));
  const sa = Math.max(Math.abs(sl), Math.abs(sr));
  if (sa > 0.01) {
    sfxSq += sm * sm;
    sfxActiveCount++;
  }
  sfxPeak = Math.max(sfxPeak, sa);

  L[i] = bl + sl;
  R[i] = br + sr;
}

// Smooth final 1.10s quadratic audio fade-out (68.70s - 69.80s) while archive card stays 100% crisp!
const fadeSamples = Math.floor(1.1 * SR);
for (let i = 0; i < fadeSamples; i++) {
  const idx = totalSamples - fadeSamples + i;
  if (idx >= 0 && idx < totalSamples) {
    const g = 1 - i / fadeSamples;
    L[idx] *= g * g;
    R[idx] *= g * g;
  }
}

// High-loudness smooth cinema soft-limiter (tanh * 0.97) -> 48kHz stereo 16-bit WAV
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
  const l = Math.tanh(L[i] * 1.44) * 0.97;
  const r = Math.tanh(R[i] * 1.44) * 0.97;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep10 White Bear Effect Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Ratio=${ratio.toFixed(2)}x | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep10 Master MP3: ${outMp3Path}`);
