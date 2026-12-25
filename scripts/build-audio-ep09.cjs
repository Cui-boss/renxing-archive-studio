/**
 * Episode 09 Master Audio Synthesizer & Mixer — 《阿伦森效应 (ARONSON EFFECT)》 (50s Compact Remake)
 * Exact 51.37s (1541 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3!
 *
 * COMPACT 50s + GENTLE ACCENT SFX SPECIFICATION (饱满 BGM + 轻柔点缀拟音 0.62×):
 *  - Modern Trap BGM bed kept full & punchy: BGM_GAIN = 0.75 (target BGM bed RMS 0.17 - 0.20)
 *  - Foley active RMS softened to 0.55x - 0.68x of BGM bed (target ~0.62x, RMS 0.105 - 0.128)
 *  - Gentle micro sidechain ducking (120ms - 280ms, 8% - 16% dip) — silky smooth, zero pumping
 *  - Smooth tanh soft-limiter holding master peak crisp at 0.92 - 0.97 with ZERO digital clipping!
 *  - Bespoke 9/10 Universal Everyday Story Foley Palette:
 *      • Scene 0 (0.00s - 2.80s): Editorial typographic ticks & soft shutter snap ("99次 vs 第100次")
 *      • Scene 1 (2.80s - 6.13s): Bright morning 5-card draw swooshes & lock chime
 *      • Scene 2 (6.13s - 16.63s): Sunlit home doorway hot-breakfast bag / cup hand-off (Days 1..99)
 *                                  -> Day 100 fever empty hand hollow chill & doorway grumble
 *      • Scene 3 (16.67s - 24.83s): 16.65s DROP warm boom + -20 cliff vs +25 climb -> Law Naming + 1965 proof
 *      • Scene 4 (24.87s - 32.97s): Post-rain neighborhood courtyard -> Uncle Zhou's tangerine candy rustle & tap!
 *      • Scene 5 (33.00s - 41.03s): Cozy living room pouring teacup to 100% overflow -> cooling clock tick
 *      • Scene 6 (41.07s - 49.15s): 41.05s Golden Rewind -> gentle 70% boundary -> rainy umbrella/hot drink help
 *                                  -> golden sunset courtyard mug clink & 49.15s warm resolution!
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

// COMPACT 50s GENTLE ACCENT BALANCE: BGM bed RMS ~0.19, SFX active RMS ~0.62x (0.105 - 0.128)
const BGM_GAIN = 0.68;
const SFX_MASTER_BOOST = 2.15;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 2026122591;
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

// 1. Editorial Crisp Shutter / Card Whoosh
function addWhoosh(startSec, durSec = 0.30, gain = 0.44, pan = 0, bright = 1.08) {
  duckBgm(startSec, 0.18, 0.09);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.28, 0.5);
    const cutoff = (560 + 2800 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.92, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.86 * (hp + lp - prev);
    prev = lp;
    const sweepPan = Math.max(-0.8, Math.min(0.8, pan + (p - 0.5) * 0.44));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 2. Tactile Warm Wooden / Typography / Calendar Tick (1.8kHz - 3.6kHz)
function addCrispTick(startSec, gain = 0.42, pan = 0, bright = 1.0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.06 * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0008) * Math.exp(-t * 68);
    const ping =
      Math.sin(2 * Math.PI * 1920 * bright * t) * 0.56 +
      Math.sin(2 * Math.PI * 3240 * bright * t) * 0.34 +
      Math.sin(2 * Math.PI * 800 * bright * t) * Math.exp(-t * 88) * 0.42;
    const n = rand();
    hp = 0.74 * (hp + n - prev);
    prev = n;
    addSample(start + i, (ping + hp * Math.exp(-t * 140) * 0.58) * env * gain, pan);
  }
}

// 3. Soft Warm Cinema Boom (subtle 2nd harmonic warmth, zero harsh boominess)
function addCinemaBoom(startSec, gain = 0.58, durSec = 0.72) {
  duckBgm(startSec, 0.26, 0.15);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 104 * Math.exp(-t * 5.2) + 44;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 4.2);
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 8.5) * 0.38;
    lp += 0.32 * (rand() - lp);
    const punch = lp * Math.exp(-t * 36) * 0.42;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 4. Warm Paper Breakfast Cup / Bag Set-Down at Doorway
function addCupSetDown(startSec, gain = 0.46, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.14, 0.08);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.13 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 32);
    const wood = Math.sin(2 * Math.PI * (240 * pitch * Math.exp(-t * 18) + 120 * pitch) * t) * 0.58;
    const rim =
      Math.sin(2 * Math.PI * 1520 * pitch * t) * Math.exp(-t * 48) * 0.36 +
      Math.sin(2 * Math.PI * 2580 * pitch * t) * Math.exp(-t * 62) * 0.22;
    lp += 0.34 * (rand() - lp);
    addSample(start + i, (wood + rim + lp * Math.exp(-t * 72) * 0.36) * env * gain, pan);
  }
}

// 5. Cold Hollow Ceramic Chill Drop (Day 100 empty hand / cooling shift)
function addChillDrop(startSec, gain = 0.48, pan = 0) {
  duckBgm(startSec, 0.22, 0.12);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.42 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 7.6);
    const f = 940 * Math.exp(-t * 3.8) + 340;
    const tone =
      Math.sin(2 * Math.PI * f * t) * 0.52 +
      Math.sin(2 * Math.PI * f * 1.414 * t) * 0.28 +
      Math.sin(2 * Math.PI * 2180 * t) * Math.exp(-t * 28) * 0.24;
    addSample(start + i, tone * env * gain, pan);
  }
}

// 6. Gain-Loss Dual Curve Pitch Sweep
function addCurveSweep(startSec, rising = true, durSec = 0.48, gain = 0.44, pan = 0) {
  duckBgm(startSec, 0.22, 0.10);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.2, 0.5);
    const f = rising
      ? 440 * Math.pow(2.05, p * p)
      : 800 * Math.pow(0.44, Math.pow(p, 1.3));
    const v =
      Math.sin(2 * Math.PI * f * t) * 0.60 +
      Math.sin(2 * Math.PI * f * 2 * t) * 0.24 +
      Math.sin(2 * Math.PI * f * 3 * t) * 0.10;
    addSample(start + i, v * env * gain, pan);
  }
}

// 7. Crisp Tangerine Candy Wrapper Rustle + Gentle Candy Drop on Wood (Scene 4!)
function addTangerineCandyDrop(startSec, gain = 0.52, pan = 0.12) {
  duckBgm(startSec, 0.24, 0.13);
  const rustleStart = Math.floor(startSec * SR);
  const rustleLen = Math.floor(0.17 * SR);
  let hp1 = 0;
  let hp2 = 0;
  let prev1 = 0;
  let prev2 = 0;
  for (let i = 0; i < rustleLen; i++) {
    const p = i / rustleLen;
    const crinkle = 0.52 + 0.48 * Math.sin(p * Math.PI * 24) * Math.cos(p * Math.PI * 9);
    const env = Math.sin(Math.PI * p) * crinkle;
    const n = rand();
    hp1 = 0.85 * (hp1 + n - prev1);
    prev1 = n;
    hp2 = 0.80 * (hp2 + hp1 - prev2);
    prev2 = hp1;
    addSample(rustleStart + i, hp2 * env * gain * 0.72, pan - 0.08);
  }
  const taps = [
    { dt: 0.16, amp: 1.0, pitch: 1.0 },
    { dt: 0.25, amp: 0.44, pitch: 1.12 },
  ];
  for (const tap of taps) {
    const ts = Math.floor((startSec + tap.dt) * SR);
    const tl = Math.floor(0.08 * SR);
    for (let i = 0; i < tl; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.001) * Math.exp(-t * 50);
      const ping =
        Math.sin(2 * Math.PI * 1760 * tap.pitch * t) * 0.56 +
        Math.sin(2 * Math.PI * 3080 * tap.pitch * t) * 0.36 +
        Math.sin(2 * Math.PI * 640 * tap.pitch * t) * Math.exp(-t * 64) * 0.36;
      addSample(ts + i, ping * env * gain * tap.amp, pan);
    }
  }
}

// 8. Warm Pouring Tea Shimmer (Scene 5: teacup poured to 100% overflow!)
function addTeaPourShimmer(startSec, durSec = 0.88, gain = 0.42, pan = -0.1) {
  duckBgm(startSec, 0.24, 0.09);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.pow(p, 0.7));
    const fillFreq = 680 + 1280 * p * p;
    const bubble = Math.sin(2 * Math.PI * fillFreq * t) * (0.28 + 0.16 * Math.sin(t * 66));
    lp += Math.min(0.90, (2 * Math.PI * (1400 + 1800 * p)) / SR) * (rand() - lp);
    hp = 0.82 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.48 + bubble * 0.48) * env * gain, pan);
  }
}

// 9. Warm Ceramic Mug Clink (Finale!)
function addMugClink(startSec, gain = 0.50, pan = 0) {
  duckBgm(startSec, 0.18, 0.11);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.38 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 15);
    const ring =
      Math.sin(2 * Math.PI * 1680 * t) * 0.52 +
      Math.sin(2 * Math.PI * 2520 * t) * 0.34 +
      Math.sin(2 * Math.PI * 3640 * t) * Math.exp(-t * 14) * 0.22;
    addSample(start + i, ring * env * gain, pan);
  }
}

// 10. Warm Sunlit Bell / Harp Chime
function addSunlitChime(startSec, baseFreq = 783.99, durSec = 1.24, gain = 0.42, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1.0, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.44, 0.20, 0.08];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.004);
    const decay = Math.exp(-t * (2.7 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t) * Math.exp(-t * k * 0.85);
    }
    addSample(start + i, v * attack * decay * gain * 0.58, pan);
  }
}

// 11. Subtle Tension Riser
function addRiser(startSec, durSec = 0.82, gain = 0.46) {
  duckBgm(startSec + durSec * 0.35, 0.26, 0.11);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.75) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 70 + 220 * p * p;
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.48 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.22;
    const cutoff = (480 + 3400 * p * p) / SR;
    lp += Math.min(0.92, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.64) * env * gain, 0);
  }
}

// 12. Bright Golden Tape Rewind Sweep (41.05s breakthrough!)
function addBrightRewind(startSec, durSec = 0.48, gain = 0.50) {
  duckBgm(startSec, 0.26, 0.14);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p);
    const freq = 420 + 1280 * Math.pow(p, 1.45);
    const glide = Math.sin(2 * Math.PI * freq * t) * 0.34;
    lp += Math.min(0.90, (2 * Math.PI * (760 + 2600 * p)) / SR) * (rand() - lp);
    hp = 0.86 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.66 + glide) * env * gain, (0.5 - p) * 0.62);
  }
}

// 13. Crisp Paper / Archival Card Snap
function addCardSnap(startSec, durSec = 0.20, gain = 0.46, pan = 0) {
  duckBgm(startSec, 0.16, 0.10);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * (0.58 + 0.42 * Math.sin(p * Math.PI * 13));
    lp += Math.min(0.92, (2 * Math.PI * (1800 + 2200 * p)) / SR) * (rand() - lp);
    hp = 0.82 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan + (p - 0.5) * 0.28);
  }
}

// =========================================================================
// SCHEDULE EPISODE 09 FOLEY SYNCED 1:1 TO 51.37s (1541f) COMPACT TIMELINE
// =========================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): Pure Sculpted Editorial Hook ("99次 vs 第100次")
addCrispTick(0.10, 0.44, -0.14, 1.04);
addCrispTick(0.56, 0.46, 0.16, 0.94);
addWhoosh(1.18, 0.24, 0.44, 0.0, 1.20);
addCinemaBoom(1.27, 0.56, 0.58);                // f38 "为什么他"
addCrispTick(1.53, 0.50, 0.0, 1.24);            // f46 "反而更恨你？"
addSunlitChime(1.56, 440.0, 0.88, 0.36, 0.0);

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning 5-Card Draw Ritual (2.8s accent!)
addWhoosh(2.80, 0.32, 0.44, -0.18, 1.14);
addCrispTick(3.22, 0.38, -0.36, 0.94);
addCrispTick(3.50, 0.38, -0.18, 1.00);
addCrispTick(3.78, 0.40, 0.0, 1.06);
addCrispTick(4.06, 0.40, 0.18, 1.12);
addCrispTick(4.34, 0.42, 0.36, 1.18);
addSunlitChime(4.82, 987.77, 0.96, 0.42, 0);    // Lock NO.09 阿伦森效应
addCinemaBoom(5.32, 0.52, 0.58);
addCardSnap(5.35, 0.20, 0.42, 0.10);

// Scene 2A (6.13s - 11.50s, f184..f345): Sunlit Home Doorway — 99 Days Bringing Breakfast to Friend!
addWhoosh(6.13, 0.30, 0.42, 0, 1.06);           // 6.10s accent
addCupSetDown(6.80, 0.46, -0.20, 1.04);         // Day 1 cheerful handoff
addSunlitChime(7.05, 783.99, 0.94, 0.36, -0.18);
addCrispTick(8.15, 0.38, 0.14, 1.06);           // Day 15
addCupSetDown(8.60, 0.44, 0.18, 0.98);          // Day 30
addCrispTick(9.45, 0.38, 0.20, 1.10);           // Day 60
addCupSetDown(9.95, 0.42, 0.06, 0.94);          // Day 99 casual take-for-granted

// Scene 2B (11.53s - 16.63s, f346..f499): Day 100 Fever Empty-Handed -> Friend Instantly Grumbles!
addWhoosh(11.53, 0.30, 0.42, 0, 0.92);
addChillDrop(12.28, 0.50, 0.0);                 // Empty hand hollow chill
addCrispTick(13.65, 0.42, -0.26, 0.84);         // Friend frowns & crosses arms
addCrispTick(14.35, 0.44, 0.26, 0.80);          // Sharp coral complaint ripple
addRiser(15.72, 0.90, 0.48);                    // Swell cleanly into 16.65s DROP!

// Scene 3A (16.67s - 20.90s, f500..f627): EXACT 16.65s DROP! -20 Cliff vs +25 Climb!
addCinemaBoom(16.65, 0.62, 0.78);               // EXACT DROP HIT!
addCurveSweep(17.18, false, 0.52, 0.46, -0.34); // 100 -> 80 (-20)
addChillDrop(17.78, 0.44, -0.34);
addCurveSweep(18.65, true, 0.56, 0.46, 0.34);   // 60 -> 85 (+25)
addSunlitChime(19.22, 880.0, 1.15, 0.42, 0.34);

// Scene 3B (20.93s - 24.83s, f628..f745): Monumental Law Naming 《阿伦森效应》 + 1965 Proof Strip!
addCinemaBoom(20.93, 0.54, 0.68);
addSunlitChime(20.98, 659.25, 1.32, 0.42, -0.20);
addSunlitChime(21.16, 987.77, 1.32, 0.40, 0.20);
addCardSnap(22.55, 0.20, 0.42, 0);              // 1965 "+7.67 vs +0.87" proof bar snaps in

// Scene 4 (24.87s - 32.97s, f746..f988): Post-Rain Courtyard — Strict Elder Uncle Zhou's Tangerine Candy!
addWhoosh(24.85, 0.32, 0.44, 0, 1.06);          // 24.85s accent!
addCrispTick(26.40, 0.40, -0.18, 0.92);         // Calm serious footsteps
addTangerineCandyDrop(28.55, 0.54, 0.14);       // Crisp candy wrapper rustle & drop on bench!
addSunlitChime(28.78, 659.25, 1.40, 0.42, -0.18);
addSunlitChime(29.00, 880.0, 1.40, 0.42, 0.18);
addSunlitChime(29.24, 1174.66, 1.45, 0.38, 0.0);

// Scene 5 (33.00s - 41.03s, f989..f1231): Cozy Living Room — Teacup Poured to 100% Overflow -> Normal Pace Cooling!
addWhoosh(32.95, 0.32, 0.44, 0, 1.04);          // 32.95s accent!
addTeaPourShimmer(33.55, 0.92, 0.44, -0.12);    // Pouring amber tea right to 100% overflow
addCrispTick(36.75, 0.42, 0.20, 0.88);          // Half-year clock shift
addChillDrop(37.40, 0.46, 0.24);                // Partner misreads 80% normal pace as cooling off
addRiser(40.18, 0.84, 0.48);                    // Swell cleanly into 41.05s Golden Rewind!

// Scene 6A (41.07s - 45.40s, f1232..f1361): EXACT 41.05s BREAKTHROUGH! Golden Rewind Doorway 70% Boundary -> Rainy Help!
addBrightRewind(40.82, 0.48, 0.50);
addCinemaBoom(41.05, 0.58, 0.68);               // EXACT 41.05s ACCENT!
addSunlitChime(41.12, 587.33, 1.25, 0.42, -0.20);
addCrispTick(42.25, 0.42, 0.12, 1.16);          // Calm 70% boundary -> mutual respect
addCupSetDown(43.55, 0.46, 0.08, 1.08);         // Rainy evening voluntary umbrella & hot mug -> 70->95!
addSunlitChime(43.80, 880.0, 1.35, 0.44, 0.16);
addSunlitChime(44.04, 1046.5, 1.40, 0.40, 0.0);

// Scene 6B (45.43s - 49.15s, f1362..f1474): Sunset Courtyard Mug Clink & Closing Aphorism!
addWhoosh(45.43, 0.34, 0.42, 0, 1.08);
addMugClink(46.55, 0.52, 0.0);                  // Warm ceramic mugs clinking together!
addSunlitChime(46.62, 523.25, 1.85, 0.42, -0.24);
addSunlitChime(46.84, 659.25, 1.85, 0.40, 0.24);
addSunlitChime(47.06, 783.99, 1.90, 0.38, 0.0);

// Scene 7 (49.17s - 51.37s, f1475..f1540): Exact 2.20s Pause-to-Read Archive Card (49.15s resolution!)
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
  `Synthesized Ep09 Aronson Effect Compact 50s Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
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
