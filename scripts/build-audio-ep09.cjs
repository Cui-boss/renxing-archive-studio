/**
 * Episode 09 Master Audio Synthesizer & Mixer — 《阿伦森效应 (ARONSON EFFECT)》
 * Exact 69.80s (2094 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3!
 *
 * EP09+ GOLDEN BALANCE SPECIFICATION (饱满 BGM + 拟音微收 0.85×):
 *  - Modern Trap BGM bed kept full & punchy: BGM_GAIN = 0.74 (target BGM bed RMS 0.17 - 0.20)
 *  - Foley active RMS tuned gently below BGM bed at 0.80x - 0.90x (target ~0.85x, RMS 0.145 - 0.170)
 *  - Gentle micro sidechain ducking (150ms - 380ms, 14% - 26% dip) on hero story Foley moments
 *  - Smooth tanh soft-limiter holding master peak crisp at 0.92 - 0.97 with ZERO digital clipping!
 *  - Bespoke Episode 09 Foley Palette:
 *      • Editorial typographic pulse ticks & shutter snap (Scene 0: "99次 vs 第100次")
 *      • Sunlit pantry ceramic breakfast cup gentle set-downs + calendar day flip ticks (Days 1..99)
 *      • Day 100 fever hush + hollow desk tap + chilly murmur ripple (Scene 2B)
 *      • 16.65s DROP warm cinema boom + descending red cliff glide vs ascending honey-gold harmonic chord!
 *      • 24.85s 1965 experiment four-bar chime ladder (+7.67 peak shimmer vs +0.87 hollow drop)
 *      • 32.95s post-rain sunbeam swell + crisp cellophane candy-wrapper twist & tangerine candy drop on wood!
 *      • 36.23s living-room warm tea pouring overflow shimmer + cool clock tick
 *      • 41.05s golden tape rewind -> confident polite boundary chime -> warm coffee mug clink -> 65.25s finale!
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
const tmpWavPath = path.join(os.tmpdir(), `ep09_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep09_mix.wav');
const outMp3Path = path.join(audioDir, 'ep09_mix.mp3');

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
const SFX_MASTER_BOOST = 2.04;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612249;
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

// 1. Editorial Crisp Shutter / Card Whoosh
function addWhoosh(startSec, durSec = 0.34, gain = 0.50, pan = 0, bright = 1.1) {
  duckBgm(startSec, durSec * 0.72, 0.17);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.28, 0.5);
    const cutoff = (560 + 3200 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.94, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    const sweepPan = Math.max(-0.85, Math.min(0.85, pan + (p - 0.5) * 0.48));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 2. Tactile Wooden / Typography / Calendar Flip Tick (phone-speaker crisp 1.8kHz-4kHz)
function addCrispTick(startSec, gain = 0.48, pan = 0, bright = 1.0) {
  duckBgm(startSec, 0.11, 0.14);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.065 * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0006) * Math.exp(-t * 64);
    const ping =
      Math.sin(2 * Math.PI * 1960 * bright * t) * 0.56 +
      Math.sin(2 * Math.PI * 3420 * bright * t) * 0.40 +
      Math.sin(2 * Math.PI * 820 * bright * t) * Math.exp(-t * 88) * 0.44;
    const n = rand();
    hp = 0.76 * (hp + n - prev);
    prev = n;
    addSample(start + i, (ping + hp * Math.exp(-t * 138) * 0.72) * env * gain, pan);
  }
}

// 3. Warm Cinema Boom (with 2nd harmonic body for mobile speakers!)
function addCinemaBoom(startSec, gain = 0.66, durSec = 0.82) {
  duckBgm(startSec, 0.36, 0.25);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 110 * Math.exp(-t * 5.0) + 42;
    const env = Math.min(1, t / 0.0025) * Math.exp(-t * 3.9);
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.75 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 8.2) * 0.42;
    lp += 0.34 * (rand() - lp);
    const punch = lp * Math.exp(-t * 32) * 0.52;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 4. Warm Ceramic / Paper Breakfast Cup Set-Down on Wooden Desk
function addCupSetDown(startSec, gain = 0.52, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.16, 0.15);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.14 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0018) * Math.exp(-t * 30);
    const wood = Math.sin(2 * Math.PI * (240 * pitch * Math.exp(-t * 18) + 118 * pitch) * t) * 0.62;
    const rim =
      Math.sin(2 * Math.PI * 1480 * pitch * t) * Math.exp(-t * 48) * 0.38 +
      Math.sin(2 * Math.PI * 2650 * pitch * t) * Math.exp(-t * 62) * 0.26;
    lp += 0.35 * (rand() - lp);
    addSample(start + i, (wood + rim + lp * Math.exp(-t * 72) * 0.42) * env * gain, pan);
  }
}

// 5. Cold Hollow Ceramic Clink / Chill Drop (Day 100 empty desk shock!)
function addChillDrop(startSec, gain = 0.56, pan = 0) {
  duckBgm(startSec, 0.28, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.46 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 7.2);
    const f = 980 * Math.exp(-t * 3.8) + 340;
    const tone =
      Math.sin(2 * Math.PI * f * t) * 0.55 +
      Math.sin(2 * Math.PI * f * 1.414 * t) * 0.32 +
      Math.sin(2 * Math.PI * 2240 * t) * Math.exp(-t * 28) * 0.28;
    addSample(start + i, tone * env * gain, pan);
  }
}

// 6. Gain-Loss Dual Curve Pitch Sweep (Drop visual: cliff plunge vs golden climb!)
function addCurveSweep(startSec, rising = true, durSec = 0.52, gain = 0.50, pan = 0) {
  duckBgm(startSec, durSec * 0.75, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.2, 0.5);
    const f = rising
      ? 440 * Math.pow(2.1, p * p)
      : 820 * Math.pow(0.42, Math.pow(p, 1.3));
    const v =
      Math.sin(2 * Math.PI * f * t) * 0.62 +
      Math.sin(2 * Math.PI * f * 2 * t) * 0.28 +
      Math.sin(2 * Math.PI * f * 3 * t) * 0.12;
    addSample(start + i, v * env * gain, pan);
  }
}

// 7. Crisp Tangerine Candy Wrapper Rustle + Gentle Candy Drop on Wood! (Signature Scene 4B Foley!)
function addTangerineCandyDrop(startSec, gain = 0.58, pan = 0.12) {
  duckBgm(startSec, 0.36, 0.22);
  // Subtle crisp cellophane rustle (0.00s - 0.18s)
  const rustleStart = Math.floor(startSec * SR);
  const rustleLen = Math.floor(0.18 * SR);
  let hp1 = 0;
  let hp2 = 0;
  let prev1 = 0;
  let prev2 = 0;
  for (let i = 0; i < rustleLen; i++) {
    const p = i / rustleLen;
    const crinkle = 0.52 + 0.48 * Math.sin(p * Math.PI * 24) * Math.cos(p * Math.PI * 9);
    const env = Math.sin(Math.PI * p) * crinkle;
    const n = rand();
    hp1 = 0.86 * (hp1 + n - prev1);
    prev1 = n;
    hp2 = 0.82 * (hp2 + hp1 - prev2);
    prev2 = hp1;
    addSample(rustleStart + i, hp2 * env * gain * 0.82, pan - 0.08);
  }
  // Two delicate sweet hard-candy wooden desk taps (bounce 1 + tiny settle bounce 2)
  const taps = [
    { dt: 0.17, amp: 1.0, pitch: 1.0 },
    { dt: 0.26, amp: 0.46, pitch: 1.12 },
  ];
  for (const tap of taps) {
    const ts = Math.floor((startSec + tap.dt) * SR);
    const tl = Math.floor(0.085 * SR);
    for (let i = 0; i < tl; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.0008) * Math.exp(-t * 48);
      const ping =
        Math.sin(2 * Math.PI * 1760 * tap.pitch * t) * 0.58 +
        Math.sin(2 * Math.PI * 3120 * tap.pitch * t) * 0.42 +
        Math.sin(2 * Math.PI * 640 * tap.pitch * t) * Math.exp(-t * 62) * 0.38;
      addSample(ts + i, ping * env * gain * tap.amp, pan);
    }
  }
}

// 8. Warm Pouring Tea Shimmer (Scene 5A: teacup poured to overflow!)
function addTeaPourShimmer(startSec, durSec = 0.92, gain = 0.46, pan = -0.1) {
  duckBgm(startSec, durSec * 0.72, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.pow(p, 0.7));
    // Rising resonance pitch as cup fills to the brim!
    const fillFreq = 680 + 1350 * p * p;
    const bubble = Math.sin(2 * Math.PI * fillFreq * t) * (0.28 + 0.18 * Math.sin(t * 68));
    lp += Math.min(0.92, (2 * Math.PI * (1400 + 2000 * p)) / SR) * (rand() - lp);
    hp = 0.84 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.52 + bubble * 0.48) * env * gain, pan);
  }
}

// 9. Warm Ceramic Mug Clink (Scene 5C & Finale 65.25s!)
function addMugClink(startSec, gain = 0.56, pan = 0) {
  duckBgm(startSec, 0.24, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.42 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0008) * Math.exp(-t * 14.5);
    const ring =
      Math.sin(2 * Math.PI * 1680 * t) * 0.52 +
      Math.sin(2 * Math.PI * 2520 * t) * 0.36 +
      Math.sin(2 * Math.PI * 3890 * t) * Math.exp(-t * 12) * 0.26;
    addSample(start + i, ring * env * gain, pan);
  }
}

// 10. Warm Sunlit Bell / Harp Chime
function addSunlitChime(startSec, baseFreq = 783.99, durSec = 1.32, gain = 0.48, pan = 0) {
  duckBgm(startSec, 0.24, 0.17);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1.0, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.46, 0.22, 0.09];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.003);
    const decay = Math.exp(-t * (2.6 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t) * Math.exp(-t * k * 0.85);
    }
    addSample(start + i, v * attack * decay * gain * 0.62, pan);
  }
}

// 11. Tension Riser into 16.65s Drop & 65.25s Resolution
function addRiser(startSec, durSec = 0.94, gain = 0.56) {
  duckBgm(startSec + durSec * 0.25, durSec * 0.75, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.65) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 66 + 240 * p * p;
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.52 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.24;
    const cutoff = (460 + 4000 * p * p) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.89 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.72) * env * gain, 0);
  }
}

// 12. Bright Golden Tape Rewind Sweep (41.05s breakthrough!)
function addBrightRewind(startSec, durSec = 0.54, gain = 0.58) {
  duckBgm(startSec, durSec, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p);
    const freq = 440 + 1380 * Math.pow(p, 1.45);
    const glide = Math.sin(2 * Math.PI * freq * t) * 0.36;
    lp += Math.min(0.92, (2 * Math.PI * (800 + 2900 * p)) / SR) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.74 + glide) * env * gain, (0.5 - p) * 0.68);
  }
}

// 13. Crisp Paper / Archival Card Snap
function addCardSnap(startSec, durSec = 0.22, gain = 0.52, pan = 0) {
  duckBgm(startSec, durSec, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * (0.58 + 0.42 * Math.sin(p * Math.PI * 13));
    lp += Math.min(0.94, (2 * Math.PI * (1850 + 2450 * p)) / SR) * (rand() - lp);
    hp = 0.84 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan + (p - 0.5) * 0.32);
  }
}

// =========================================================================
// SCHEDULE EPISODE 09 FOLEY SYNCED 1:1 TO 69.80s (2094f) TIMELINE
// =========================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): Pure Sculpted Editorial Typography Hook!
addCrispTick(0.10, 0.48, -0.15, 1.04);          // "你帮了他 99 次"
addCrispTick(0.58, 0.50, 0.18, 0.92);           // "唯独第 100 次没帮"
addWhoosh(1.18, 0.26, 0.52, 0.0, 1.24);         // Editorial shutter wipe into reversal
addCinemaBoom(1.27, 0.64, 0.64);                // f38 "为什么他"
addCrispTick(1.53, 0.56, 0.0, 1.28);            // f46 "反而更恨你？" crimson stamp
addSunlitChime(1.56, 440.0, 0.92, 0.40, 0.0);

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning Ivory-Gold 5-Card Draw Ritual (2.8s accent!)
addWhoosh(2.80, 0.36, 0.50, -0.2, 1.18);        // 5 sunlit cards fan out
addCrispTick(3.22, 0.42, -0.42, 0.94);
addCrispTick(3.50, 0.42, -0.20, 1.00);
addCrispTick(3.78, 0.44, 0.0, 1.06);
addCrispTick(4.06, 0.44, 0.20, 1.12);
addCrispTick(4.34, 0.46, 0.42, 1.18);
addCrispTick(4.60, 0.48, 0.18, 1.24);
addSunlitChime(4.82, 987.77, 1.02, 0.48, 0);    // Lock onto NO.09 阿伦森效应
addCinemaBoom(5.32, 0.60, 0.64);                // Horizontal Bright Hero Plaque
addCardSnap(5.35, 0.22, 0.48, 0.12);

// Scene 2A (6.13s - 11.50s, f184..f345): Sunlit Office Pantry — 99 Days of Hot Soy Milk!
addWhoosh(6.13, 0.34, 0.48, 0, 1.08);           // Synced to 6.10s accent
addCupSetDown(6.75, 0.50, -0.24, 1.04);         // Day 1: warm breakfast cup placed on desk
addSunlitChime(7.00, 783.99, 1.0, 0.40, -0.20); // Initial cheerful thank-you
addCrispTick(8.15, 0.44, 0.15, 1.06);           // Calendar ticks Day 15
addCupSetDown(8.55, 0.48, 0.22, 0.98);          // Day 30: cup placed again
addCrispTick(9.45, 0.44, 0.25, 1.12);           // Calendar ticks Day 60
addCupSetDown(9.90, 0.46, 0.08, 0.94);          // Day 99: casual wave, zero thank-you
addCrispTick(10.65, 0.42, 0.30, 0.90);

// Scene 2B (11.53s - 16.63s, f346..f499): Cool Slate Shift — Day 100 Fever, Empty-Handed!
addWhoosh(11.53, 0.34, 0.48, 0, 0.90);          // Cool shift into Day 100
addChillDrop(12.25, 0.56, 0.0);                 // Empty breakfast spot hollow chill!
addCrispTick(13.60, 0.46, -0.34, 0.84);         // Colleague A frowns & crosses arms
addCrispTick(14.15, 0.46, 0.36, 0.80);          // Colleague B whispers sideways
addCrispTick(14.70, 0.48, -0.18, 0.76);         // Sharp coral murmur ripple
addRiser(15.68, 0.96, 0.58);                    // Swell straight into 16.65s DROP!

// Scene 3A (16.67s - 20.90s, f500..f627): EXACT 16.65s DROP! -20 Red Cliff vs +25 Gold Climb!
addCinemaBoom(16.65, 0.72, 0.88);               // EXACT DROP HIT (f500)!
addCurveSweep(17.15, false, 0.58, 0.52, -0.40); // Left 100 -> 80 (-20) crimson drop!
addChillDrop(17.78, 0.50, -0.40);
addCurveSweep(18.65, true, 0.62, 0.52, 0.40);   // Right 60 -> 85 (+25) golden climb!
addSunlitChime(19.25, 880.0, 1.25, 0.48, 0.40);

// Scene 3B (20.93s - 24.83s, f628..f745): Monumental Bright Law Naming 《阿伦森效应》
addCinemaBoom(20.93, 0.62, 0.76);
addSunlitChime(20.98, 659.25, 1.45, 0.48, -0.22);
addSunlitChime(21.16, 987.77, 1.45, 0.46, 0.22);

// Scene 4A (24.87s - 30.30s, f746..f909): 1965 Classic Experiment 4-Bar Proof (24.85s accent!)
addCinemaBoom(24.85, 0.60, 0.68);               // Exact 24.85s accent!
addSunlitChime(25.55, 1046.5, 1.35, 0.50, -0.32); // +7.67 Gain champion gold bar!
addCrispTick(26.35, 0.46, -0.10, 1.12);           // +6.42 Always Positive
addCrispTick(27.05, 0.46, 0.14, 0.94);            // +2.52 Always Negative
addChillDrop(27.75, 0.54, 0.36);                  // +0.87 Loss dead last!
addCardSnap(28.85, 0.22, 0.48, 0);                // Bottom punchline bar snaps in

// Scene 4B (30.33s - 36.20s, f910..f1086): Post-Rain Sunlit Corridor — Senior's Tangerine Candy!
addWhoosh(30.33, 0.36, 0.48, 0, 1.06);          // Transition to post-rain corridor
addCupSetDown(31.65, 0.44, -0.15, 0.95);        // Senior softly sets reviewed folder down
addTangerineCandyDrop(32.80, 0.62, 0.16);       // RIGHT ON 32.95s ACCENT: candy rustle & wooden tap!
addSunlitChime(33.00, 659.25, 1.55, 0.48, -0.20); // E5 warm sunbeam floods hallway!
addSunlitChime(33.20, 880.0, 1.55, 0.48, 0.20);   // A5
addSunlitChime(33.42, 1174.66, 1.65, 0.44, 0.0);  // D6

// Scene 5A (36.23s - 41.03s, f1087..f1231): Relationship Mapping — Pouring Teacup to 100% Overflow!
addWhoosh(36.23, 0.34, 0.48, 0, 1.04);          // Living room scene
addTeaPourShimmer(36.75, 0.95, 0.50, -0.12);    // Pouring tea right to the brim!
addCrispTick(38.45, 0.46, 0.22, 0.88);          // Clock ticks 30 mins — normal pause
addChillDrop(39.05, 0.50, 0.28);                // Partner mistakes normal pace for cooling off
addRiser(40.15, 0.88, 0.56);                    // Swell into 41.05s breakthrough!

// Scene 5B (41.07s - 45.50s, f1232..f1365): EXACT 41.05s ACCENT! Golden Rewind — 70% Warm Boundary!
addBrightRewind(40.82, 0.52, 0.56);             // Smooth golden rewind sweeping into 41.05s
addCinemaBoom(41.05, 0.66, 0.74);               // EXACT 41.05s BREAKTHROUGH HIT!
addSunlitChime(41.12, 587.33, 1.4, 0.48, -0.22);
addSunlitChime(41.28, 880.0, 1.4, 0.48, 0.22);
addCrispTick(43.10, 0.48, 0.14, 1.18);          // Polite warm refusal + colleague respectful nod!
addSunlitChime(43.45, 783.99, 1.25, 0.44, 0.14);

// Scene 5C (45.53s - 49.97s, f1366..f1499): Timely Help — Warm Coffee & Genuine Gratitude!
addWhoosh(45.53, 0.36, 0.48, 0, 1.14);          // Late-afternoon warm glow
addCupSetDown(46.75, 0.54, 0.08, 1.08);         // Xiaolin places steaming honey coffee beside stressed colleague!
addSunlitChime(47.20, 659.25, 1.45, 0.48, -0.22);
addSunlitChime(47.42, 880.0, 1.45, 0.48, 0.22);
addSunlitChime(47.64, 1046.5, 1.55, 0.46, 0.0);

// Scene 6A (50.00s - 54.70s, f1500..f1641): Playbook 01 — 70% Baseline + 30% Surprise
addWhoosh(50.00, 0.36, 0.50, -0.15, 1.16);
addCrispTick(51.05, 0.46, -0.28, 0.88);
addSunlitChime(52.15, 880.0, 1.30, 0.48, 0.22);
addCrispTick(52.18, 0.48, 0.22, 1.26);

// Scene 6B (54.73s - 59.47s, f1642..f1784): Playbook 02 — Intimate Relationships Grow Warm Over Time
addWhoosh(54.73, 0.36, 0.50, 0.15, 1.20);
addCrispTick(55.80, 0.46, -0.25, 0.90);
addSunlitChime(56.95, 1046.5, 1.40, 0.48, 0.22);
addCrispTick(57.00, 0.48, 0.22, 1.28);

// Scene 7 (59.50s - 67.57s, f1785..f2027): Sunset Window Mug Clink & 65.25s Resolution!
addWhoosh(59.50, 0.42, 0.48, 0, 1.08);
addMugClink(61.15, 0.58, 0.0);                  // Warm sunset ceramic mugs clinking together!
addSunlitChime(61.22, 783.99, 1.55, 0.44, 0.0);
for (let k = 0; k < 6; k++) {
  addCrispTick(63.25 + k * 0.28, 0.42 + k * 0.015, k % 2 === 0 ? -0.16 : 0.16, 1.06 + k * 0.05);
}
addRiser(64.25, 0.98, 0.56);                    // Swell into 65.25s warm bass drop!
addCinemaBoom(65.25, 0.66, 0.90);               // 65.25s warm resolution!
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
  const l = Math.tanh(L[i] * 1.38) * 0.97;
  const r = Math.tanh(R[i] * 1.38) * 0.97;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep09 Aronson Effect Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Ratio=${ratio.toFixed(2)}x | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep09 Master MP3: ${outMp3Path}`);
