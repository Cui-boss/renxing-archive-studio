/**
 * Episode 04 Master Audio Synthesizer & Mixer — 《电梯地铁理论 (Elevator & Subway Theory)》
 * Exact 69.00s (2070 frames @ 30fps) 1:1 lock to ep4_classic_drop beat grid.
 *
 * Bespoke Urban Architecture & Transit Foley Palette (cinematic, tactile, zero harsh spam):
 *  - Crisp metallic elevator arrival "Ding" chime (authentic resonant bell harmonics)
 *  - Smooth pneumatic stainless-steel sliding door open/close sweeps
 *  - Hesitant soft footsteps vs. resolute confident stride + spatial crowd-parting surge at 18.15s Drop!
 *  - Elastic space-expansion resonant swell & harmonic pulse for psychological wall deformation
 *  - Minimalist architectural boundary lock & warm dawn corridor chord tail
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
const outWavPath = path.join(audioDir, 'ep04_mix.wav');
const outMp3Path = path.join(audioDir, 'ep04_mix.mp3');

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

const BGM_GAIN = 0.86;
for (let i = 0; i < totalSamples; i++) {
  const p = dataOffset + i * 4;
  L[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  R[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612184;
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

// 1. Silky Air / Pneumatic Door Slide (band-limited mechanical glide)
function addDoorSlide(startSec, durSec = 0.72, gain = 0.14, opening = true) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - Math.abs(p - 0.5) * 0.6, 1.2);
    const sweepFreq = opening ? 420 + 1350 * p : 1550 - 1100 * p;
    const cutoff = Math.min(0.88, (2 * Math.PI * sweepFreq) / SR);
    lp += cutoff * (rand() - lp);
    hp = 0.92 * (hp + lp - prev);
    prev = lp;
    // Subtle metallic rail hum
    const hum = Math.sin(2 * Math.PI * (opening ? 132 + 34 * p : 162 - 36 * p) * t) * 0.22;
    const pan = opening ? (p - 0.5) * 0.65 : (0.5 - p) * 0.65;
    addSample(start + i, (hp * 0.78 + hum) * env * gain, pan);
  }
  // Soft mechanical latch thud at the end of door travel
  const latchStart = Math.floor((startSec + durSec * 0.92) * SR);
  const latchLen = Math.floor(0.09 * SR);
  for (let i = 0; i < latchLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 42);
    const v = Math.sin(2 * Math.PI * (120 * Math.exp(-t * 20) + 52) * t) * 0.8 + rand() * 0.2;
    addSample(latchStart + i, v * env * gain * 0.75, 0);
  }
}

// 2. Authentic Brushed-Metal Elevator Arrival "Ding" Bell (clean, crystalline, non-piercing)
function addElevatorDing(startSec, baseFreq = 1174.66, gain = 0.16, pan = 0) {
  const start = Math.floor(startSec * SR);
  const durSec = 1.35;
  const len = Math.floor(durSec * SR);
  // Real elevator chime harmonic profile (fundamental + slight shimmer)
  const ratios = [1.0, 2.0, 2.998, 4.16];
  const weights = [1.0, 0.36, 0.14, 0.05];
  const decays = [2.6, 4.2, 6.5, 9.5];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.003);
    let val = 0;
    for (let k = 0; k < ratios.length; k++) {
      val += weights[k] * Math.sin(2 * Math.PI * baseFreq * ratios[k] * t) * Math.exp(-t * decays[k]);
    }
    addSample(start + i, val * attack * gain * 0.58, pan);
  }
}

// 3. Confident Footstep / Heel Impact on Polished Station Floor
function addFootstep(startSec, gain = 0.18, pan = 0, firm = true) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.14 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * (firm ? 26 : 38));
    const thudF = (firm ? 115 : 88) * Math.exp(-t * 24) + 38;
    const thud = Math.sin(2 * Math.PI * thudF * t) * 0.78;
    lp += (firm ? 0.35 : 0.18) * (rand() - lp);
    const click = lp * Math.exp(-t * 68) * (firm ? 0.55 : 0.25);
    addSample(start + i, (thud + click) * env * gain, pan);
  }
}

// 4. Deep Cinema Sub-Bass Boom (tactile, warm, non-fatiguing)
function addCinemaBoom(startSec, gain = 0.28, durSec = 0.78) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 96 * Math.exp(-t * 5.6) + 32;
    const env = Math.min(1, t / 0.005) * Math.exp(-t * 4.3);
    lp += 0.22 * (rand() - lp);
    const punch = lp * Math.exp(-t * 44) * 0.34;
    addSample(start + i, (Math.sin(2 * Math.PI * freq * t) + punch) * env * gain, 0);
  }
}

// 5. Silky Whoosh (spatial parting / scene cut)
function addWhoosh(startSec, durSec = 0.45, gain = 0.14, pan = 0, bright = 1.0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p, 0.45);
    const cutoff = (380 + 2500 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.92, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.91 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan);
  }
}

// 6. Warm Golden Harmonic Chime
function addGoldChime(startSec, baseFreq = 784, durSec = 1.3, gain = 0.12, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.4, 0.16, 0.06];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.008);
    const decay = Math.exp(-t * (3.2 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t);
    }
    addSample(start + i, v * attack * decay * gain * 0.44, pan);
  }
}

// 7. Smooth Sub-Pressure Riser into Drop or Turning Points
function addRiser(startSec, durSec = 0.92, gain = 0.21) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.85) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 46 + 154 * p * p;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.66;
    const cutoff = (260 + 2750 * p * p) / SR;
    lp += Math.min(0.9, 2 * Math.PI * cutoff) * (rand() - lp);
    addSample(start + i, (sub + lp * 0.44) * env * gain, 0);
  }
}

// 8. Precision Metallic Tick (scale / beam pulse / boundary lock)
function addMechTick(startSec, gain = 0.14, pan = 0, freq = 1480) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.055 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0012) * Math.exp(-t * 70);
    const v = Math.sin(2 * Math.PI * freq * t) * 0.65 + rand() * 0.35;
    addSample(start + i, v * env * gain, pan);
  }
}

// =========================================================================
// SCHEDULE EPISODE 04 FOLEY SYNCED 1:1 TO 69.00s STORYBOARD (30 FPS)
// =========================================================================

// Scene 1 (0.00s - 3.97s): Black-Gold Card Draw over Brushed-Steel Elevator Hall
addWhoosh(0.18, 0.38, 0.14, -0.3, 1.15);
addWhoosh(0.64, 0.34, 0.13, 0.3, 1.2);
addGoldChime(2.26, 987.77, 0.9, 0.12, 0);      // Lock on 电梯地铁理论 (f68)
addCinemaBoom(3.13, 0.28, 0.65);               // Horizontal Hero Plaque reveal (f94)
addElevatorDing(3.15, 1174.66, 0.11, 0);       // Subtle architectural bell signature

// Scene 2A (4.00s - 9.00s): Elevator Arrival -> Hesitation -> Cold Door Close
addElevatorDing(4.10, 1174.66, 0.16, 0);       // Crisp "Ding!" (f123)
addDoorSlide(4.28, 0.78, 0.15, true);          // Heavy brushed steel doors slide open
addFootstep(5.65, 0.11, -0.15, false);         // Hesitant half-step forward
addFootstep(6.42, 0.09, -0.2, false);          // Uncertain step back
addDoorSlide(7.85, 0.85, 0.14, false);         // Doors slide coldly shut

// Scene 2B (9.00s - 14.00s): Top-Down Subway Platform — Immovable Crowd
addWhoosh(9.00, 0.42, 0.13, 0, 0.85);
addMechTick(10.20, 0.11, -0.2, 860);           // Tentative ripple 1
addMechTick(11.65, 0.11, 0.15, 820);           // Tentative ripple 2

// Scene 2C (14.00s - 18.13s): Door Seam Close-Up -> Posture Straightens -> Golden Riser!
addWhoosh(14.02, 0.45, 0.13, 0, 0.75);
addFootstep(16.10, 0.16, 0, true);             // Plants feet firmly at threshold
addRiser(17.20, 0.94, 0.22);                   // Builds tension right into 18.15s Drop!

// Scene 3A (18.15s - 22.65s): DROP! Resolute Stride -> Crowd Parts into Golden Corridor!
addElevatorDing(18.15, 1318.51, 0.18, 0);      // High bright E6 arrival bell!
addCinemaBoom(18.15, 0.34, 0.88);              // Visceral Drop boom
addDoorSlide(18.16, 0.58, 0.18, true);         // Crisp energetic doors flying wide open
addFootstep(18.42, 0.22, -0.1, true);          // Stride 1 across yellow line
addFootstep(18.92, 0.22, 0.1, true);           // Stride 2 deep into carriage
addWhoosh(18.50, 0.85, 0.18, -0.45, 1.35);     // Left crowd waves parting
addWhoosh(18.56, 0.85, 0.18, 0.45, 1.35);      // Right crowd waves parting
addGoldChime(19.85, 659.25, 1.15, 0.11, -0.2); // Corridor text reveal ("你敢往前走")
addGoldChime(20.73, 987.77, 1.25, 0.12, 0.2);  // ("人群自动为你让路")

// Scene 3B (22.67s - 27.13s): Frontal Wide Doors Flooded with Golden Light
addCinemaBoom(22.73, 0.30, 0.72);              // "世界，其实是有弹性的" (f682)
addGoldChime(22.76, 783.99, 1.3, 0.12, 0);
addWhoosh(24.25, 0.55, 0.13, 0, 1.1);          // Sub-line emerges smoothly

// Scene 4 (27.15s - 34.77s): Elastic Door Frame Law Reveal + Cause/Effect
addCinemaBoom(27.25, 0.26, 0.65);              // "电梯地铁理论" centered in opening seam
addGoldChime(27.30, 587.33, 1.2, 0.11, -0.2);
addGoldChime(27.42, 880.0, 1.2, 0.10, 0.2);
addDoorSlide(30.40, 0.68, 0.13, true);         // Frame stretches into elasticity scale
addMechTick(30.60, 0.13, -0.25, 1180);         // Line 1: 怯懦试探
addCinemaBoom(32.30, 0.26, 0.62);              // Line 2: 笃定迈步 (f969)
addGoldChime(32.34, 880.0, 1.2, 0.12, 0.2);

// Scene 5 (34.80s - 46.50s): Psychological Mechanism — Hesitant Ripple vs. Resolute Beam
addWhoosh(34.82, 0.40, 0.13, 0, 0.9);
addMechTick(36.30, 0.12, -0.35, 920);          // Weak dashed wave hits rigid wall
addMechTick(38.10, 0.12, -0.25, 860);          // Wall stays frozen
addRiser(41.80, 0.88, 0.21);                   // Charge into 42.70s beam launch!
addCinemaBoom(42.70, 0.32, 0.82);              // Resolute golden beam bends the wall! (f1281)
addGoldChime(42.74, 659.25, 1.4, 0.12, -0.25);
addGoldChime(42.88, 987.77, 1.4, 0.12, 0.25);
addWhoosh(43.10, 0.72, 0.15, 0.3, 1.25);       // Wall yields like fluid

// Scene 6A (46.53s - 52.33s): Workplace Table — Claiming the Seat at 50.90s!
addWhoosh(46.55, 0.38, 0.13, 0, 0.95);
addRiser(50.00, 0.88, 0.20);
addCinemaBoom(50.90, 0.32, 0.78);              // Golden figure claims core chair (f1527)
addFootstep(50.85, 0.20, 0, true);
addGoldChime(50.94, 783.99, 1.4, 0.12, 0);

// Scene 6B (52.37s - 58.30s): Relationship Boundary — Golden Wall Rises!
addWhoosh(52.40, 0.38, 0.13, -0.2, 0.9);
addMechTick(53.85, 0.13, -0.3, 740);           // Red pressure encroaches
addCinemaBoom(55.60, 0.30, 0.72);              // Golden boundary line ignites! (f1668)
addGoldChime(55.64, 880.0, 1.3, 0.12, 0.2);

// Scene 7 (58.37s - 64.50s): Sober Boundary Contrast (蛮横硬挤 vs 笃定入场)
addWhoosh(58.40, 0.38, 0.13, 0, 1.05);
addMechTick(60.40, 0.16, 0.22, 1520);          // Right side golden checkmark reveal (f1812)
addGoldChime(60.44, 783.99, 1.1, 0.11, 0.22);

// Scene 8 (64.53s - 69.00s): Serene Dawn Station Corridor Finale
addDoorSlide(64.55, 0.72, 0.13, true);         // Wide serene opening into golden dawn
addCinemaBoom(65.45, 0.28, 0.95);              // Final aphorism arrival (f1964)
addGoldChime(65.48, 523.25, 2.5, 0.11, -0.35);
addGoldChime(65.72, 659.25, 2.5, 0.10, 0.35);
addGoldChime(65.96, 783.99, 2.5, 0.10, -0.1);
addGoldChime(66.20, 1046.5, 2.6, 0.09, 0.1);

// Silky final 0.85s fade-out
const fadeSamples = Math.floor(0.85 * SR);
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
  const l = Math.tanh(L[i] * 1.05) * 0.95;
  const r = Math.tanh(R[i] * 1.05) * 0.95;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);
console.log(
  `Synthesized Ep04 Urban Transit Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s, peak=${maxPeak.toFixed(3)})`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'inherit' }
);
console.log(`Encoded Ep04 Urban Transit Master MP3: ${outMp3Path}`);
