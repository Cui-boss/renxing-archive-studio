/**
 * Episode 10 Master Audio Synthesizer & Mixer — 《白熊效应 (WHITE BEAR EFFECT)》 (50s Compact Remake)
 * Exact 51.37s (1541 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3!
 *
 * COMPACT 50s + GENTLE ACCENT SFX SPECIFICATION (饱满 BGM + 轻柔点缀拟音 0.62×):
 *  - Modern Trap BGM bed kept full & punchy: BGM_GAIN = 0.75 (target BGM bed RMS 0.17 - 0.20)
 *  - Foley active RMS softened to 0.55x - 0.68x of BGM bed (target ~0.62x, RMS 0.105 - 0.128)
 *  - Gentle micro sidechain ducking (120ms - 280ms, 8% - 16% dip) — silky smooth, zero pumping
 *  - Smooth tanh soft-limiter holding master peak crisp at 0.92 - 0.97 with ZERO digital clipping!
 *  - Bespoke 9/10 Universal Everyday Story Foley Palette (ZERO office/work sounds!):
 *      • Scene 0 (0.00s - 2.80s): Editorial typography ticks & shutter snap ("为什么越不想怎样，就偏偏越怎样？")
 *      • Scene 1 (2.80s - 6.13s): Bright morning 5-card draw swooshes & lock chime
 *      • Scene 2A (6.13s - 11.50s): Moonlit bedroom insomnia ("明天要早起", 00:15->04:10 clock ticks + heartbeat)
 *      • Scene 2B (11.53s - 16.63s): Home dining room carrying brimming soup bowl -> wrist tremor -> soft splash spill!
 *      • Scene 3A (16.67s - 20.67s): 16.65s DROP warm boom + crisp brain monitor-scanner pings
 *      • Scene 3B (20.70s - 23.70s): Monumental Bright Law Naming 《白熊效应》 chord
 *      • Scene 4A (23.73s - 28.50s): Authentic 1987 Wegner brass desk-bell rings ("Ding!") anchored at 24.85s accent!
 *      • Scene 4B (28.53s - 34.93s): Afternoon oak table phone face-down tap -> 32.95s fingers flip screen open!
 *      • Scene 5A (34.97s - 41.03s): Home dining room soup reversal — steady footsteps + calm ceramic bowl set-down!
 *      • Scene 5B (41.07s - 45.60s): EXACT 41.05s Golden Rewind -> warm bedside lamp click + crisp book page turn!
 *      • Scene 6 (45.63s - 49.15s): Sunlit billowing window breeze + calm mug rest + warm harmonic resolution
 *      • Scene 7 (49.17s - 51.37s): Exact 2.20s Pause-to-Read Archive Card crisp snap + smooth 1.2s audio fade
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const SR = 48000;
const DURATION_SEC = 51.37; // Covers exact 1541 frames @ 30fps (51.3667s)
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

// COMPACT 50s GENTLE ACCENT BALANCE: BGM bed RMS ~0.19, SFX active RMS ~0.62x (0.105 - 0.128)
const BGM_GAIN = 0.68;
const SFX_MASTER_BOOST = 2.48;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 2026122519;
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

// Gentle micro sidechain ducking (8% - 16% dip, 120ms - 280ms)
function duckBgm(startSec, durSec = 0.20, depth = 0.12) {
  const clampedDepth = Math.min(0.16, Math.max(0.06, depth));
  const start = Math.floor(Math.max(0, startSec - 0.015) * SR);
  const len = Math.floor(Math.min(0.28, durSec) * SR);
  const attack = Math.max(1, Math.floor(0.018 * SR));
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= totalSamples) continue;
    const dip =
      i < attack
        ? (i / attack) * clampedDepth
        : clampedDepth * Math.pow(1 - (i - attack) / Math.max(1, len - attack), 1.5);
    duckEnv[idx] = Math.min(duckEnv[idx], 1 - dip);
  }
}

function addCrispTick(timeSec, amp = 0.42, pan = 0, pitchMul = 1.0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.075 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 60);
    const body =
      Math.sin(2 * Math.PI * 1680 * pitchMul * t) * 0.55 +
      Math.sin(2 * Math.PI * 3240 * pitchMul * t) * 0.32 +
      rand() * Math.exp(-t * 180) * 0.24;
    addSample(start + i, body * env * amp, pan);
  }
}

function addShutterSnap(timeSec, amp = 0.50, pan = 0) {
  duckBgm(timeSec, 0.18, 0.12);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.13 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const n = rand();
    lp = lp * 0.62 + n * 0.38;
    const click1 = Math.exp(-t * 95) * (Math.sin(2 * Math.PI * 1920 * t) * 0.46 + (n - lp) * 0.64);
    const click2 =
      t > 0.032
        ? Math.exp(-(t - 0.032) * 85) * Math.sin(2 * Math.PI * 2580 * (t - 0.032)) * 0.38
        : 0;
    const lowThump = Math.exp(-t * 36) * Math.sin(2 * Math.PI * 135 * t) * 0.40;
    addSample(start + i, (click1 + click2 + lowThump) * amp, pan);
  }
}

function addCinemaBoom(timeSec, amp = 0.58, durSec = 0.74) {
  duckBgm(timeSec, 0.26, 0.15);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 52 + 82 * Math.exp(-t * 14);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 4.4);
    const sub = Math.sin(phase) * 0.60 + Math.sin(phase * 2.0) * 0.38 + Math.sin(phase * 3.0) * 0.14;
    const punch = Math.exp(-t * 52) * (Math.sin(2 * Math.PI * 230 * t) * 0.40 + rand() * 0.20);
    addSample(start + i, (sub * env + punch) * amp, 0);
  }
}

function addWhoosh(timeSec, durSec = 0.32, amp = 0.42, pan = 0, pitchMul = 1.0) {
  duckBgm(timeSec, 0.16, 0.08);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let bp1 = 0;
  let bp2 = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(Math.PI * u) * Math.pow(u, 0.35);
    const cutoff = 0.05 + 0.26 * Math.sin(Math.PI * u) * pitchMul;
    const n = rand();
    bp1 += cutoff * (n - bp1);
    bp2 += cutoff * 0.55 * (bp1 - bp2);
    const air = (bp1 - bp2) * 1.9;
    const tone = Math.sin(2 * Math.PI * (340 + 400 * u) * pitchMul * (i / SR)) * 0.12;
    addSample(start + i, (air + tone) * env * amp, pan * (1 - 2 * u));
  }
}

function addCardSnap(timeSec, durSec = 0.18, amp = 0.44, pan = 0) {
  duckBgm(timeSec, 0.14, 0.09);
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
    const body = hp * 0.50 + Math.sin(2 * Math.PI * 1450 * t) * Math.exp(-t * 48) * 0.44;
    addSample(start + i, body * env * amp, pan);
  }
}

function addSunlitChime(timeSec, freq = 880, durSec = 1.3, amp = 0.42, pan = 0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 3.2);
    const s =
      Math.sin(2 * Math.PI * freq * t) * 0.56 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.26 * Math.exp(-t * 4.5) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.10 * Math.exp(-t * 7.5);
    addSample(start + i, s * env * amp, pan);
  }
}

/** Authentic 1987 Wegner Brass Service Desk Bell ("DING!") — soft & crystal-clear */
function addBrassDeskBell(timeSec, amp = 0.50, pan = 0, pitchShift = 1.0) {
  duckBgm(timeSec, 0.18, 0.12);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(1.15 * SR);
  const f0 = 2093 * pitchShift;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const striker =
      Math.exp(-t * 240) *
      (Math.sin(2 * Math.PI * 4400 * t) * 0.40 + rand() * 0.34);
    const ring =
      Math.sin(2 * Math.PI * f0 * t) * Math.exp(-t * 2.8) * 0.50 +
      Math.sin(2 * Math.PI * f0 * 1.98 * t) * Math.exp(-t * 4.5) * 0.26 +
      Math.sin(2 * Math.PI * f0 * 2.76 * t) * Math.exp(-t * 6.0) * 0.15 +
      Math.sin(2 * Math.PI * f0 * 0.5 * t) * Math.exp(-t * 5.0) * 0.16;
    const env = Math.min(1, t / 0.003);
    addSample(start + i, (striker + ring) * env * amp, pan);
  }
}

function addHeartbeat(timeSec, amp = 0.44, pan = 0) {
  const beats = [
    { dt: 0, gain: 1.0, freq: 78 },
    { dt: 0.19, gain: 0.70, freq: 92 },
  ];
  for (const b of beats) {
    const start = Math.floor((timeSec + b.dt) * SR);
    const len = Math.floor(0.16 * SR);
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 20);
      const val =
        Math.sin(2 * Math.PI * b.freq * t) * 0.58 +
        Math.sin(2 * Math.PI * b.freq * 2.0 * t) * 0.36;
      addSample(start + i, val * env * amp * b.gain, pan);
    }
  }
}

function addClockTick(timeSec, amp = 0.40, pan = 0.16, high = true) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.05 * SR);
  const f = high ? 2780 : 2200;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 95);
    const s =
      Math.sin(2 * Math.PI * f * t) * 0.54 +
      Math.sin(2 * Math.PI * f * 1.62 * t) * 0.28 +
      rand() * Math.exp(-t * 220) * 0.22;
    addSample(start + i, s * env * amp, pan);
  }
}

/** Realistic soft soup bowl liquid slosh & spill splash on wood/floor (Scene 2B!) */
function addSoupSplash(timeSec, amp = 0.50, pan = 0.05) {
  duckBgm(timeSec, 0.22, 0.13);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.42 * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 7.5);
    // Warm bubbling splash droplets + soft liquid slap
    const drop1 = Math.sin(2 * Math.PI * (520 + 820 * p) * t) * Math.exp(-t * 18) * 0.42;
    const drop2 =
      t > 0.08
        ? Math.sin(2 * Math.PI * (740 + 680 * (t - 0.08)) * (t - 0.08)) * Math.exp(-(t - 0.08) * 24) * 0.32
        : 0;
    const n = rand();
    lp += (0.14 + 0.18 * (1 - p)) * (n - lp);
    hp = 0.72 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (drop1 + drop2 + hp * 0.85) * env * amp, pan);
  }
}

/** Gentle porcelain soup bowl placed steadily onto wooden dining table (Scene 5A breakthrough!) */
function addCeramicBowlSet(timeSec, amp = 0.48, pan = 0.08) {
  duckBgm(timeSec, 0.16, 0.10);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.22 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 24);
    const wood = Math.sin(2 * Math.PI * 220 * t) * Math.exp(-t * 36) * 0.52;
    const porcelain =
      Math.sin(2 * Math.PI * 1580 * t) * Math.exp(-t * 32) * 0.42 +
      Math.sin(2 * Math.PI * 2840 * t) * Math.exp(-t * 48) * 0.24;
    addSample(start + i, (wood + porcelain) * env * amp, pan);
  }
}

function addPaperRustle(timeSec, durSec = 0.34, amp = 0.42, pan = 0) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let hp = 0;
  let lp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(Math.PI * u) * (0.65 + 0.35 * Math.sin(u * Math.PI * 7));
    const n = rand();
    hp = 0.78 * (hp + n - prev);
    prev = n;
    lp = lp * 0.42 + hp * 0.58;
    addSample(start + i, lp * env * amp * 1.35, pan);
  }
}

function addMonitorPing(timeSec, amp = 0.42, pan = 0.22, freq = 2680) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.22 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 15);
    const val =
      Math.sin(2 * Math.PI * freq * t) * 0.62 +
      Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.22 * Math.exp(-t * 22);
    addSample(start + i, val * env * amp, pan);
  }
}

function addPhoneWoodTap(timeSec, amp = 0.48, pan = 0.12) {
  duckBgm(timeSec, 0.16, 0.10);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.13 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 40);
    const wood =
      Math.sin(2 * Math.PI * 300 * t) * 0.54 +
      Math.sin(2 * Math.PI * 760 * t) * 0.30 * Math.exp(-t * 62) +
      Math.sin(2 * Math.PI * 1880 * t) * 0.22 * Math.exp(-t * 120) +
      rand() * Math.exp(-t * 160) * 0.30;
    addSample(start + i, wood * env * amp, pan);
  }
}

function addLampSwitchClick(timeSec, amp = 0.46, pan = -0.16) {
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.08 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const c1 = Math.exp(-t * 140) * (Math.sin(2 * Math.PI * 2350 * t) * 0.52 + rand() * 0.34);
    const c2 =
      t > 0.024
        ? Math.exp(-(t - 0.024) * 120) * Math.sin(2 * Math.PI * 3480 * (t - 0.024)) * 0.48
        : 0;
    addSample(start + i, (c1 + c2) * amp, pan);
  }
}

function addBrightRewind(timeSec, durSec = 0.48, amp = 0.48) {
  duckBgm(timeSec, 0.26, 0.14);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const freq = 320 + 1280 * Math.pow(u, 1.75);
    ph += (2 * Math.PI * freq) / SR;
    const env = Math.sin(Math.PI * u) * (0.45 + 0.55 * u);
    const s = Math.sin(ph) * 0.50 + Math.sin(ph * 1.5) * 0.24 + rand() * 0.12 * u;
    addSample(start + i, s * env * amp, -0.28 + 0.56 * u);
  }
}

function addRiser(timeSec, durSec = 0.84, amp = 0.46) {
  duckBgm(timeSec + durSec * 0.35, 0.24, 0.11);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.pow(u, 2.1);
    const n = rand();
    const alpha = 0.04 + 0.32 * u;
    lp += alpha * (n - lp);
    const f = 220 + 780 * u * u;
    ph += (2 * Math.PI * f) / SR;
    addSample(start + i, (lp * 1.05 + Math.sin(ph) * 0.26) * env * amp, 0);
  }
}

function addFreezeHush(timeSec, amp = 0.42) {
  duckBgm(timeSec, 0.22, 0.12);
  const start = Math.floor(timeSec * SR);
  const len = Math.floor(0.40 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.015) * Math.exp(-t * 5.6);
    const tone =
      Math.sin(2 * Math.PI * 466.16 * t) * 0.40 +
      Math.sin(2 * Math.PI * 493.88 * t) * 0.32 +
      Math.sin(2 * Math.PI * 195 * t) * 0.28;
    addSample(start + i, tone * env * amp, 0);
  }
}

// ============================================================================
// EPISODE 10 TIMELINE FOLEY SCORE (1:1 LOCK TO 1541 FRAMES / 51.37s)
// ============================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): Pure Editorial Hook ("为什么越不想怎样，就偏偏越怎样？")
addCrispTick(0.10, 0.44, -0.16, 1.05);
addCrispTick(0.54, 0.46, 0.16, 1.16);
addShutterSnap(1.27, 0.50, 0);                  // Exact f38 sharp shutter snap
addCinemaBoom(1.53, 0.54, 0.54);                // Exact f46 crimson stamp hit
addRiser(2.15, 0.60, 0.42);

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning 5-Card Draw Ritual
addWhoosh(2.80, 0.32, 0.44, 0, 1.06);
addCardSnap(3.13, 0.15, 0.42, -0.32);
addCardSnap(3.47, 0.15, 0.42, -0.16);
addCardSnap(3.80, 0.15, 0.42, 0.0);
addCardSnap(4.13, 0.15, 0.42, 0.16);
addCardSnap(4.47, 0.17, 0.44, 0.32);
addSunlitChime(4.60, 880.0, 1.15, 0.42, 0);
addWhoosh(5.18, 0.30, 0.44, 0, 1.14);
addSunlitChime(5.26, 1046.5, 1.25, 0.40, 0.10);

// Scene 2A (6.13s - 11.50s, f184..f345): Moonlit Bedroom Insomnia ("明天要早起", 00:15->04:10)
addWhoosh(6.13, 0.32, 0.42, -0.14, 0.96);
addClockTick(6.90, 0.42, 0.22, true);           // 00:15
addHeartbeat(7.35, 0.44, -0.10);
addClockTick(8.10, 0.44, 0.22, false);          // 01:40
addHeartbeat(8.55, 0.46, -0.10);
addClockTick(9.30, 0.46, 0.22, true);           // 02:55
addClockTick(10.45, 0.48, 0.22, true);          // 04:10 wide-awake!
addFreezeHush(10.52, 0.42);

// Scene 2B (11.53s - 16.63s, f346..f499): Home Dining Room Carrying Brimming Hot Soup -> Slosh Spill!
addWhoosh(11.53, 0.30, 0.42, 0.14, 1.04);
addHeartbeat(12.45, 0.44, 0.0);                 // Tense tight shoulders walking slowly
addCrispTick(13.25, 0.38, -0.14, 0.92);         // Subtle wrist tremor
addSoupSplash(14.35, 0.52, 0.05);               // Soup sloshes over rim onto table/floor!
addFreezeHush(14.48, 0.42);
addRiser(15.72, 0.90, 0.50);                    // Swell cleanly into exact 16.65s DROP!

// Scene 3A (16.67s - 20.67s, f500..f619): EXACT 16.65s DROP! Dual-System Brain Monitor Loop!
addCinemaBoom(16.65, 0.62, 0.80);               // Exact Trap DROP boom!
addMonitorPing(17.20, 0.44, 0.24, 2660);        // Scan #1
addMonitorPing(18.12, 0.46, 0.24, 2840);        // Scan #2
addMonitorPing(19.05, 0.48, 0.24, 3020);        // Scan #3
addMonitorPing(19.95, 0.48, 0.24, 3180);        // Scan #4

// Scene 3B (20.70s - 23.70s, f620..f709): Monumental Law Naming 《白熊效应》
addWhoosh(20.70, 0.34, 0.44, 0, 1.12);
addCinemaBoom(20.78, 0.54, 0.66);
addSunlitChime(20.84, 523.25, 1.5, 0.42, -0.22);
addSunlitChime(21.02, 783.99, 1.5, 0.42, 0.22);

// Scene 4A (23.73s - 28.50s, f710..f854): 1987 Wegner Brass Desk-Bell Experiment (Anchored on 24.85s accent!)
addWhoosh(23.73, 0.32, 0.42, 0, 1.08);
addBrassDeskBell(24.85, 0.50, -0.22, 1.0);      // EXACT 24.85s ACCENT: Suppression Ring #1!
addBrassDeskBell(25.55, 0.50, -0.16, 1.02);     // Suppression Ring #2
addBrassDeskBell(26.55, 0.52, 0.14, 1.05);      // Rebound Surge Ring #3
addBrassDeskBell(26.90, 0.50, 0.20, 1.08);      // Rebound Surge Ring #4
addBrassDeskBell(27.25, 0.52, 0.24, 1.10);      // Rebound Surge Ring #5

// Scene 4B (28.53s - 34.93s, f855..f1047): Afternoon Oak Table — Trying to Forget Someone (Phone-Flip!)
addWhoosh(28.53, 0.32, 0.42, -0.12, 0.98);
addPhoneWoodTap(29.75, 0.50, 0.10);             // Slaps phone face-down firmly ("绝不看了！")
addCrispTick(31.85, 0.40, 0.12, 0.94);          // Hesitant fingers creep back
addPhoneWoodTap(32.95, 0.48, 0.12);             // EXACT 32.95s ACCENT: flips phone face-up!
addSunlitChime(33.15, 1318.5, 0.90, 0.34, 0.14);// Screen glows with silent chat

// Scene 5A (34.97s - 41.03s, f1048..f1231): Story Breakthrough 1 — Home Dining Room Carrying Hot Soup Steadily!
addWhoosh(34.97, 0.32, 0.42, 0, 1.10);
addSunlitChime(35.85, 659.25, 1.30, 0.42, -0.18);
addCeramicBowlSet(38.15, 0.50, 0.08);           // Sets full steaming bowl down smoothly — zero spill!
addSunlitChime(38.30, 880.0, 1.35, 0.42, 0.14);
addRiser(40.18, 0.84, 0.46);                    // Swell cleanly into 41.05s Golden Rewind!

// Scene 5B (41.07s - 45.60s, f1232..f1367): EXACT 41.05s BREAKTHROUGH! Golden Rewind Bedroom Warm Lamp & Book!
addBrightRewind(40.82, 0.48, 0.50);
addCinemaBoom(41.05, 0.58, 0.68);               // Exact 41.05s breakthrough accent!
addLampSwitchClick(41.65, 0.48, -0.16);         // Clicks on warm honey bedside lamp
addSunlitChime(41.78, 587.33, 1.35, 0.42, -0.14);
addPaperRustle(43.25, 0.40, 0.44, 0.10);        // Leisurely turning pages of a paperback book
addSunlitChime(43.80, 880.0, 1.30, 0.40, 0.16);

// Scene 6 (45.63s - 49.15s, f1368..f1474): Sunlit Window Breeze Finale & Warm Resolution!
addWhoosh(45.63, 0.36, 0.42, 0, 1.06);
addPhoneWoodTap(46.70, 0.40, 0.06);             // Ceramic mug resting peacefully
addSunlitChime(46.80, 523.25, 1.85, 0.40, -0.24);
addSunlitChime(47.02, 659.25, 1.85, 0.40, 0.24);
addSunlitChime(47.24, 783.99, 1.90, 0.38, 0.0);

// Scene 7 (49.17s - 51.37s, f1475..f1540): Exact 2.20s Pause-to-Read Archive Card (49.15s!)
addCardSnap(49.15, 0.22, 0.46, 0);
addSunlitChime(49.22, 1046.5, 1.25, 0.36, 0);

// Combine ducked BGM + gently softened SFX stems & measure loudness telemetry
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
  const sl = Math.tanh(sfxL[i] * SFX_MASTER_BOOST * 0.88) * 0.88;
  const sr = Math.tanh(sfxR[i] * SFX_MASTER_BOOST * 0.88) * 0.88;
  const bm = 0.5 * (bl + br);
  const sm = 0.5 * (sl + sr);
  bgmSq += bm * bm;
  bgmPeak = Math.max(bgmPeak, Math.abs(bl), Math.abs(br));
  const sa = Math.max(Math.abs(sl), Math.abs(sr));
  if (sa > 0.008) {
    sfxSq += sm * sm;
    sfxActiveCount++;
  }
  sfxPeak = Math.max(sfxPeak, sa);

  L[i] = bl + sl;
  R[i] = br + sr;
}

// Smooth final 1.20s quadratic audio fade-out (50.17s - 51.37s) while archive card stays 100% crisp!
const fadeSamples = Math.floor(1.2 * SR);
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
  const l = Math.tanh(L[i] * 1.62) * 0.97;
  const r = Math.tanh(R[i] * 1.62) * 0.97;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep10 White Bear Effect Compact 50s Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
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
