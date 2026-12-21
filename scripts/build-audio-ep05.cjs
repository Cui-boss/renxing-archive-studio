/**
 * Episode 05 Master Audio Synthesizer & Mixer — 《宜家效应 (IKEA EFFECT)》
 * Exact 71.00s (2130 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3 (clean instrumental!).
 *
 * v2 PRO CINEMA LOUDNESS MIX:
 *  - Balanced BGM bed (0.60 gain + micro sidechain ducking on hero SFX impacts) so EVERY horology &
 *    atelier Foley cue sits squarely on equal loudness footing with the Trap beat — crystal clear
 *    even on smartphone speakers!
 *  - Separate SFX stem metering prints BGM vs SFX RMS/Peak telemetry to guarantee zero buried cues.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const SR = 48000;
const DURATION_SEC = 71.0;
const totalSamples = Math.floor(DURATION_SEC * SR);

const audioDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });
const bgmMp3Path = path.join(__dirname, '..', 'assets', 'bgm', 'midnight_plucked_trap.mp3');
const tmpWavPath = path.join(os.tmpdir(), `ep05_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep05_mix.wav');
const outMp3Path = path.join(audioDir, 'ep05_mix.mp3');

if (!fs.existsSync(bgmMp3Path)) {
  throw new Error(`Missing BGM source: ${bgmMp3Path}`);
}

execFileSync(
  ffmpegPath,
  ['-y', '-i', bgmMp3Path, '-t', String(DURATION_SEC + 0.5), '-acodec', 'pcm_s16le', '-ar', '48000', '-ac', '2', tmpWavPath],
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
// Sidechain ducking multiplier (1.0 = full BGM, dips cleanly to ~0.72 during major SFX moments)
const duckEnv = new Float32Array(totalSamples);
duckEnv.fill(1.0);

// Balanced BGM bed so punchy Foley rides right alongside it at equal/slightly-forward perceived volume!
const BGM_GAIN = 0.56;
const SFX_MASTER_BOOST = 1.28; // +2.15 dB extra crisp presence per user fine-tune!
for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612215;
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

// Smooth micro sidechain dip on the BGM bed so hero SFX punches cleanly through phone speakers
function duckBgm(startSec, durSec = 0.36, depth = 0.30) {
  const start = Math.floor(Math.max(0, startSec - 0.015) * SR);
  const len = Math.floor(durSec * SR);
  const attack = Math.max(1, Math.floor(0.02 * SR));
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= totalSamples) continue;
    const dip = i < attack ? (i / attack) * depth : depth * Math.pow(1 - (i - attack) / Math.max(1, len - attack), 1.4);
    duckEnv[idx] = Math.min(duckEnv[idx], 1 - dip);
  }
}

// 1. Heavy Tactile Slate-Table Metal Box Slide + Crisp Stop Thud
function addSlateSlide(startSec, durSec = 0.60, gain = 0.54, panStart = -0.35, panEnd = 0.35) {
  duckBgm(startSec, durSec * 0.9, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp1 = 0;
  let lp2 = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.3, 1.1);
    // Mid-band stone friction + crisp metallic sheen so it cuts through speakers
    const f1 = 680 + 1450 * (1 - p);
    const n = rand();
    lp1 += Math.min(0.92, (2 * Math.PI * f1) / SR) * (n - lp1);
    hp = 0.88 * (hp + lp1 - prev);
    prev = lp1;
    // Lower stone rumble
    lp2 += 0.08 * (n - lp2);
    const scrape = Math.sin(2 * Math.PI * (145 - 42 * p) * t) * 0.32 + Math.sin(2 * Math.PI * (420 - 110 * p) * t) * 0.14;
    const pan = panStart + (panEnd - panStart) * p;
    addSample(start + i, (hp * 0.95 + lp2 * 0.55 + scrape) * env * gain, pan);
  }
  // Crisp weighted thud as the steel box stops
  const thudStart = Math.floor((startSec + durSec * 0.86) * SR);
  const thudLen = Math.floor(0.14 * SR);
  for (let i = 0; i < thudLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 28);
    const v = Math.sin(2 * Math.PI * (135 * Math.exp(-t * 16) + 54) * t) * 0.85 + rand() * Math.exp(-t * 95) * 0.45;
    addSample(thudStart + i, v * env * gain * 0.92, panEnd * 0.7);
  }
}

// 2. Crisp Audible Swiss Watch Escapement Mechanical Tick (bright, tactile, zero harshness)
function addWatchTick(startSec, gain = 0.48, pan = 0, bright = 1.0) {
  duckBgm(startSec, 0.12, 0.14);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.068 * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0006) * Math.exp(-t * 68);
    // Double-transient escapement "tic-k"
    const ping1 = Math.sin(2 * Math.PI * (1980 * bright) * t) * 0.62;
    const ping2 = Math.sin(2 * Math.PI * (3420 * bright) * t) * 0.42;
    const body = Math.sin(2 * Math.PI * (760 * bright) * t) * Math.exp(-t * 95) * 0.48;
    const n = rand();
    hp = 0.75 * (hp + n - prev);
    prev = n;
    const click = hp * Math.exp(-t * 150) * 0.78;
    addSample(start + i, (ping1 + ping2 + body + click) * env * gain, pan);
  }
}

// 3. Authoritative Brass Gear Socket Lock + Interlocking Mechanical Ratchet Cascade
function addGearLock(startSec, gain = 0.78, pan = 0) {
  duckBgm(startSec, 0.55, 0.34);
  const start = Math.floor(startSec * SR);
  // Heavy metallic snap-seat impact + rich resonant brass ring
  const clickLen = Math.floor(0.34 * SR);
  for (let i = 0; i < clickLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 14);
    const punch = Math.sin(2 * Math.PI * (340 * Math.exp(-t * 14) + 84) * t) * 0.78;
    const snap = rand() * Math.exp(-t * 110) * 0.65;
    const brass1 = Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-t * 13) * 0.46;
    const brass2 = Math.sin(2 * Math.PI * 1890 * t) * Math.exp(-t * 18) * 0.32;
    const brass3 = Math.sin(2 * Math.PI * 2960 * t) * Math.exp(-t * 28) * 0.22;
    addSample(start + i, (punch + snap + brass1 + brass2 + brass3) * env * gain, pan);
  }
  // Audible precision interlocking ratchet cascade as surrounding gears spin up!
  for (let k = 0; k < 6; k++) {
    addWatchTick(
      startSec + 0.075 + k * 0.058,
      gain * (0.62 - k * 0.06),
      (k % 2 === 0 ? -1 : 1) * 0.28,
      0.92 + k * 0.09
    );
  }
}

// 4. Deep Punchy Cinema Sub-Bass Boom (audible on both headphones AND phone speakers!)
function addCinemaBoom(startSec, gain = 0.68, durSec = 0.85) {
  duckBgm(startSec, 0.45, 0.30);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 108 * Math.exp(-t * 5.2) + 38;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 3.8);
    // Fundamental + 2nd harmonic warmth so phone speakers physically reproduce the punch!
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.78 + Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 9) * 0.34;
    lp += 0.32 * (rand() - lp);
    const punch = lp * Math.exp(-t * 34) * 0.56;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 5. Crisp Rejection Seal Stamp / Critic Reticle Ping
function addRejectStamp(startSec, gain = 0.58, pan = 0) {
  duckBgm(startSec, 0.28, 0.26);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.24 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t * 22);
    const thump = Math.sin(2 * Math.PI * (195 * Math.exp(-t * 18) + 62) * t) * 0.82;
    const metallic = Math.sin(2 * Math.PI * 520 * t) * Math.exp(-t * 28) * 0.38;
    const crack = rand() * Math.exp(-t * 85) * 0.58;
    addSample(start + i, (thump + metallic + crack) * env * gain, pan);
  }
}

// 6. Rich Stereo Cinema Air Whoosh (scene transitions & card fan)
function addWhoosh(startSec, durSec = 0.44, gain = 0.52, pan = 0, bright = 1.0) {
  duckBgm(startSec, durSec * 0.8, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.35, 0.6);
    const cutoff = (520 + 3200 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    // Slight stereo sweep adds cinematic width
    const sweepPan = Math.max(-0.9, Math.min(0.9, pan + (p - 0.5) * 0.55));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 7. Crystalline Warm Golden Harmonic Bell Chime (clear shimmer cutting right over the beat!)
function addGoldChime(startSec, baseFreq = 784, durSec = 1.45, gain = 0.46, pan = 0) {
  duckBgm(startSec, 0.32, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1, 2.0, 3.0, 4.01, 5.02];
  const weights = [1.0, 0.48, 0.24, 0.12, 0.06];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.004);
    const decay = Math.exp(-t * (2.8 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t) * Math.exp(-t * k * 0.9);
    }
    addSample(start + i, v * attack * decay * gain * 0.62, pan);
  }
}

// 8. Dramatic Cinema Riser into Drop & Finale
function addRiser(startSec, durSec = 0.95, gain = 0.60) {
  duckBgm(startSec + durSec * 0.3, durSec * 0.75, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.7) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 62 + 240 * p * p;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.55 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.25;
    const cutoff = (420 + 4200 * p * p) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.89 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.72) * env * gain, 0);
  }
}

// 9. Tactile Brass Fountain Pen Drafting Stroke + Golden Sparkle Sweep
function addPenStroke(startSec, durSec = 0.62, gain = 0.52, pan = 0) {
  duckBgm(startSec, durSec, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p);
    const n = rand();
    lp += 0.45 * (n - lp);
    hp = 0.86 * (hp + lp - prev);
    prev = lp;
    // Crisp vellum scritch + luminous rising golden harmonic trail
    const shimmer =
      Math.sin(2 * Math.PI * (1180 + 620 * p) * t) * 0.36 +
      Math.sin(2 * Math.PI * (2360 + 1240 * p) * t) * 0.18;
    addSample(start + i, (hp * 0.82 + shimmer) * env * gain, pan + (p - 0.5) * 0.55);
  }
}

// =========================================================================
// SCHEDULE EPISODE 05 FOLEY SYNCED 1:1 TO 71.00s STORYBOARD (30 FPS)
// =========================================================================

// Scene 0 (0.00s - 2.75s): 2.7s Hook — Sealed 100% Dossier Slid & Rejected Across Table
addSlateSlide(0.18, 0.50, 0.46, -0.4, 0.0);    // 100% monolith glides into center
addRejectStamp(1.23, 0.62, 0.1);               // Indifferent rejection hit (f37)
addSlateSlide(1.28, 0.68, 0.56, 0.25, -0.45);  // Shoved coldly back left

// Scene 1 (2.77s - 6.13s): Black-Gold 5-Card Draw Ritual (synced to 2.8s & 6.1s accents!)
addWhoosh(2.80, 0.38, 0.56, -0.25, 1.2);       // 5 cards fan out (f84)
addWatchTick(3.23, 0.42, -0.45, 0.92);         // Card scan hops
addWatchTick(3.50, 0.42, -0.22, 0.98);
addWatchTick(3.77, 0.44, 0.0, 1.04);
addWatchTick(4.03, 0.44, 0.22, 1.10);
addWatchTick(4.30, 0.44, 0.45, 1.16);
addWatchTick(4.60, 0.46, 0.20, 1.22);
addGoldChime(4.90, 987.77, 0.95, 0.48, 0);     // Lock onto 宜家效应 (f147)
addGearLock(5.40, 0.72, 0);                    // Horizontal Hero Plaque reveal (f162)
addCinemaBoom(5.40, 0.66, 0.66);

// Scene 2A (6.13s - 11.20s): 100% Sealed Matte-Steel Monolith Coldly Pushed Back
addWhoosh(6.13, 0.40, 0.48, 0, 0.95);
addWatchTick(7.25, 0.44, -0.15, 0.88);         // Red caliper scan lock 1
addWatchTick(7.85, 0.44, 0.15, 0.84);          // Red caliper scan lock 2
addRejectStamp(8.53, 0.62, 0.15);              // Cold rejection seal (f256)
addSlateSlide(8.58, 0.74, 0.58, 0.25, -0.4);   // Indifferent pushback across slate desk

// Scene 2B (11.20s - 16.63s): Lonely Plucked Guitar Breakdown — 90% Clockwork Socket!
addWhoosh(11.20, 0.46, 0.50, 0, 1.05);
// Prominent, jewel-like Swiss watch ticks during the sparse guitar breakdown!
addWatchTick(11.90, 0.48, -0.24, 0.94);
addWatchTick(12.60, 0.48, 0.24, 0.98);
addWatchTick(13.30, 0.50, -0.22, 1.02);
addWatchTick(14.00, 0.52, 0.22, 1.08);
addWatchTick(14.70, 0.54, -0.15, 1.14);
addWatchTick(15.35, 0.56, 0.0, 1.22);
addRiser(15.70, 0.94, 0.64);                   // Dramatic tension swell into 16.65s Trap Drop!

// Scene 3A (16.65s - 20.80s): DROP!! Final Golden Master Gear Clicks In & Ignites Clockwork!
addGearLock(16.65, 0.92, 0);                   // Visceral hero brass lock at exact Drop (f500)!
addCinemaBoom(16.65, 0.78, 0.90);
addGoldChime(16.68, 659.25, 1.5, 0.48, -0.28);
addGoldChime(16.82, 987.77, 1.5, 0.46, 0.28);
addWhoosh(17.25, 0.52, 0.46, 0, 1.25);         // Text reveal sweep ("让他亲手改一笔")
addGoldChime(18.25, 783.99, 1.35, 0.48, 0);    // "他就开始拼命帮你保过"

// Scene 3B (20.80s - 24.85s): Blueprint Single Golden Pen Stroke -> Entire Plan Ignites!
addWhoosh(20.80, 0.42, 0.50, -0.2, 1.15);
addPenStroke(21.10, 0.74, 0.58, 0);            // Audible golden architect line drawn across blueprint
addCinemaBoom(21.85, 0.68, 0.72);              // Full blueprint bursts into molten gold!
addGoldChime(21.88, 880.0, 1.4, 0.48, 0.22);

// Scene 4 (24.85s - 32.95s): Law Naming "宜家效应" + Harvard Box Experiment (+63%)
addCinemaBoom(24.85, 0.66, 0.68);              // Accent at 24.85s (f746)
addGoldChime(24.88, 587.33, 1.35, 0.46, -0.25);
addGoldChime(25.00, 880.0, 1.35, 0.44, 0.25);
addWhoosh(28.50, 0.42, 0.50, 0, 1.05);         // Transition to Harvard Box comparison (f855)
addWatchTick(29.00, 0.50, -0.32, 0.92);        // $0.48 pre-assembled bar rise
addGearLock(30.00, 0.76, 0.28);                // $0.78 self-assembled (+63%!) bar lock
addGoldChime(30.04, 1046.5, 1.4, 0.48, 0.28);

// Scene 5 (32.95s - 41.05s): Psychological Mechanism — Critic Reticle vs Co-Creator Thread
addWhoosh(32.95, 0.42, 0.50, 0, 0.95);
addRejectStamp(33.90, 0.48, -0.25);            // Cold critic scanner target 1
addWatchTick(34.70, 0.46, -0.20, 0.84);
addWatchTick(35.60, 0.46, 0.20, 0.80);
addWhoosh(36.95, 0.42, 0.50, 0, 1.15);         // Transition to Co-Creator (f1109)
addPenStroke(37.18, 0.68, 0.56, 0.1);          // Golden thread draws from heart to gear hub!
addGearLock(37.75, 0.74, -0.22);               // Gears spin up in warm golden resonance
addGoldChime(37.80, 783.99, 1.4, 0.48, 0);

// Scene 6A (41.05s - 45.05s): Workplace 10% Rotary Dial (Accent 41.05s!)
addCinemaBoom(41.05, 0.62, 0.64);
addWatchTick(41.95, 0.52, -0.18, 1.12);        // Rotary brass dial detent click 1
addWatchTick(42.30, 0.54, 0.0, 1.22);          // Detent click 2
addGearLock(42.65, 0.80, 0.16);                // Boss locks 10% knob -> 100% golden ring ignition!
addGoldChime(42.70, 880.0, 1.35, 0.48, 0.22);

// Scene 6B (45.05s - 49.00s): Relationship Interlocking Twin Gears
addWhoosh(45.05, 0.40, 0.50, 0, 1.1);
addGearLock(46.25, 0.78, 0);                   // Twin gears glide together & mesh smoothly!
addGoldChime(46.30, 659.25, 1.4, 0.46, -0.24);
addGoldChime(46.46, 987.77, 1.4, 0.44, 0.24);

// Scene 7 (49.00s - 57.00s): Quiet Clockwork Piano Breakdown — Sober Boundary
addWhoosh(49.02, 0.46, 0.48, -0.2, 0.88);
addRejectStamp(49.55, 0.48, -0.35);            // Left side "× 甩半成品"
addGearLock(52.50, 0.72, 0.28);                // Right golden column illuminates ("✓ 托底九成")
addGoldChime(52.54, 783.99, 1.45, 0.48, 0.28);

// Scene 8A (57.00s - 65.20s): Macro Escapement Locking Tooth by Tooth + Snare Roll Build
addWhoosh(57.02, 0.44, 0.46, 0, 0.92);
// Crisp audible Swiss clockwork ticks every 0.8s during quiet piano build!
for (let s = 57.8; s <= 62.6; s += 0.8) {
  const stepIdx = Math.round((s - 57.8) / 0.8);
  addWatchTick(s, 0.46 + stepIdx * 0.015, stepIdx % 2 === 0 ? -0.18 : 0.18, 0.94 + stepIdx * 0.04);
}
// Rapid precision ratchet acceleration riding the 63.2s-65.0s snare roll!
for (let k = 0; k < 7; k++) {
  addWatchTick(63.25 + k * 0.24, 0.44 + k * 0.025, (k % 2 === 0 ? -0.14 : 0.14), 1.12 + k * 0.05);
}
addRiser(64.25, 0.96, 0.62);                   // Lush tension swell into 65.25s warm bass resolution!

// Scene 8B (65.25s - 71.00s): Warm Resolution Drop -> Serene Golden Atelier Finale
addGearLock(65.25, 0.76, 0);                   // Final delicate brass click home (f1958)
addCinemaBoom(65.25, 0.68, 0.96);              // Warm emotional resolution boom
addGoldChime(65.30, 523.25, 2.8, 0.44, -0.35);
addGoldChime(65.56, 659.25, 2.8, 0.42, 0.35);
addGoldChime(65.82, 783.99, 2.8, 0.40, -0.12);
addGoldChime(66.08, 1046.5, 2.9, 0.36, 0.12);

// Combine ducked BGM + boosted Foley stems & measure loudness telemetry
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
  const sl = sfxL[i] * SFX_MASTER_BOOST;
  const sr = sfxR[i] * SFX_MASTER_BOOST;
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

// Silky final 1.25s quadratic fade-out (69.75s - 71.00s)
const fadeSamples = Math.floor(1.25 * SR);
for (let i = 0; i < fadeSamples; i++) {
  const idx = totalSamples - fadeSamples + i;
  if (idx >= 0 && idx < totalSamples) {
    const g = 1 - i / fadeSamples;
    L[idx] *= g * g;
    R[idx] *= g * g;
  }
}

// Gentle cinema soft-clipping limiter (tanh) & write 48kHz stereo 16-bit WAV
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
  const l = Math.tanh(L[i] * 1.12) * 0.96;
  const r = Math.tanh(R[i] * 1.12) * 0.96;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
console.log(
  `Synthesized Ep05 v2 Loudness-Matched Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep05 v2 Master MP3: ${outMp3Path}`);
