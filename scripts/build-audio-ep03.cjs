/**
 * Episode 03 Master Audio Synthesizer & Mixer — 《沉没成本效应 (Sunk Cost Fallacy)》
 * Exact 69.00s (2070 frames @ 30fps) 1:1 lock to ep4_classic_drop beat grid.
 *
 * Bespoke Abyssal & Precision Foley Palette (restrained, tactile, zero harsh spam):
 *  - Subtle muffled underwater pressure swell & rising water bubbles
 *  - Heavy weathered iron chain clanks as the anchor drags deeper (Scene 2)
 *  - Clean high-tensile metallic chain SNAP & buoyant upward water rush at 18.15s Drop!
 *  - Delicate crystalline sand shimmer for the bottomless hourglass (Scene 4)
 *  - Precision mechanical balance-scale drop for the 1985 $100 vs $50 ski experiment (Scene 5)
 *  - Clockwork ratchet ticks -> clear harmonic ZERO-RESET chime at 50.90s (Scene 6)
 *  - Warm resonant chord bed & gentle shoreline fade for the dawn finale (Scene 9)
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
const outWavPath = path.join(audioDir, 'ep03_mix.wav');
const outMp3Path = path.join(audioDir, 'ep03_mix.mp3');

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

let seed = 202612173;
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

// 1. Silky Air / Water Whoosh
function addWhoosh(startSec, durSec, gain = 0.16, pan = 0, bright = 1.0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.sin(Math.PI * t) * Math.pow(1 - t, 0.45);
    const cutoff = (360 + 2600 * bright * Math.sin(Math.PI * t)) / SR;
    lp += Math.min(0.92, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.91 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan);
  }
}

// 2. Deep Cinema Sub-Bass Boom (tactile, warm, non-fatiguing)
function addCinemaBoom(startSec, gain = 0.28, durSec = 0.75) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 98 * Math.exp(-t * 5.8) + 32;
    const env = Math.min(1, t / 0.005) * Math.exp(-t * 4.4);
    lp += 0.22 * (rand() - lp);
    const punch = lp * Math.exp(-t * 42) * 0.36;
    addSample(start + i, (Math.sin(2 * Math.PI * freq * t) + punch) * env * gain, 0);
  }
}

// 3. Heavy Underwater Iron Chain Clank (metallic inharmonic resonance + deep thud)
function addChainClank(startSec, gain = 0.16, pan = 0, pitch = 1.0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.45 * SR);
  const modes = [215, 392, 648, 1085, 1690];
  const weights = [0.65, 0.55, 0.4, 0.28, 0.14];
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.003);
    const env = attack * Math.exp(-t * 9.5);
    let metal = 0;
    for (let k = 0; k < modes.length; k++) {
      metal += weights[k] * Math.sin(2 * Math.PI * modes[k] * pitch * t) * Math.exp(-t * (k * 3.5));
    }
    lp += 0.18 * (rand() - lp);
    const thud = Math.sin(2 * Math.PI * (78 * Math.exp(-t * 14) + 38) * t) * Math.exp(-t * 16) * 0.55;
    addSample(start + i, (metal * 0.55 + lp * Math.exp(-t * 35) * 0.4 + thud) * env * gain, pan);
  }
}

// 4. Clean Metallic Chain SNAP + Buoyant Bubble Surge (for 18.15s Drop!)
function addChainSnapAndBubbles(startSec, gain = 0.30) {
  // Sharp metallic snap transient
  const start = Math.floor(startSec * SR);
  const snapLen = Math.floor(0.32 * SR);
  for (let i = 0; i < snapLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t * 18);
    const ping =
      Math.sin(2 * Math.PI * 1940 * t) * 0.5 +
      Math.sin(2 * Math.PI * 3180 * t) * 0.35 +
      Math.sin(2 * Math.PI * 4620 * t) * 0.2;
    const crack = rand() * Math.exp(-t * 65) * 0.9;
    addSample(start + i, (ping + crack) * env * gain * 0.85, 0);
  }
  addCinemaBoom(startSec, 0.36, 0.88);

  // Rising buoyant bubble chirps fanning stereo left -> right!
  for (let b = 0; b < 14; b++) {
    const bStart = Math.floor((startSec + 0.04 + b * 0.055) * SR);
    const bLen = Math.floor(0.095 * SR);
    const baseF = 240 + (b % 5) * 95 + b * 24;
    const pan = -0.65 + (b / 13) * 1.3;
    for (let i = 0; i < bLen; i++) {
      const t = i / SR;
      const p = i / bLen;
      const freq = baseF * (1 + 1.45 * p * p);
      const env = Math.sin(Math.PI * p) * Math.exp(-p * 1.6);
      addSample(bStart + i, Math.sin(2 * Math.PI * freq * t) * env * gain * 0.22, pan);
    }
  }
  addWhoosh(startSec + 0.02, 0.95, 0.18, 0, 1.35);
}

// 5. Warm Harmonic Bell / Chime (golden dawn resonance)
function addGoldChime(startSec, baseFreq = 784, durSec = 1.2, gain = 0.13, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1, 2.0, 3.0, 4.02];
  const weights = [1.0, 0.42, 0.18, 0.08];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.008);
    const decay = Math.exp(-t * (3.4 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t);
    }
    addSample(start + i, v * attack * decay * gain * 0.45, pan);
  }
}

// 6. Precision Mechanical Tick (hourglass & zero-reset dial)
function addMechTick(startSec, gain = 0.14, pan = 0, freq = 1480) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.055 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 72);
    const v = Math.sin(2 * Math.PI * freq * t) * 0.65 + rand() * 0.35;
    addSample(start + i, v * env * gain, pan);
  }
}

// 7. Abyssal Tension Riser (smooth low sub-pressure into Drop or Reset)
function addRiser(startSec, durSec = 0.9, gain = 0.20) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.8) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 48 + 150 * p * p;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.65;
    const cutoff = (260 + 2800 * p * p) / SR;
    lp += Math.min(0.9, 2 * Math.PI * cutoff) * (rand() - lp);
    addSample(start + i, (sub + lp * 0.45) * env * gain, 0);
  }
}

// =========================================================================
// SCHEDULE EPISODE 03 FOLEY SYNCED 1:1 TO 69.00s STORYBOARD (30 FPS)
// =========================================================================

// Scene 1 (0.00s - 3.97s): Black-Gold Card Deck Ritual
addWhoosh(0.18, 0.40, 0.14, -0.3, 1.15);
addWhoosh(0.64, 0.34, 0.13, 0.3, 1.25);
addGoldChime(2.26, 987.77, 0.9, 0.12, 0); // Lock on 沉没成本效应 (f68)
addCinemaBoom(3.13, 0.28, 0.65); // Hero plaque reveal (f94)
addGoldChime(3.16, 659.25, 1.0, 0.11, 0);

// Scene 2A (4.00s - 9.00s): Deep-Sea Silhouette Dragged Down by Iron Anchor
addWhoosh(4.02, 0.85, 0.14, 0, 0.55); // Underwater submerge
addChainClank(5.40, 0.14, -0.2, 0.92);
addChainClank(7.55, 0.15, 0.2, 0.86);

// Scene 2B (9.00s - 14.00s): Three Sunken Life Plaques Descending Along Heavy Chain
addChainClank(9.20, 0.16, -0.35, 1.0); // Plaque 1: 熬了三年的错工作 (f276)
addChainClank(10.85, 0.17, 0.0, 0.9);  // Plaque 2: 早就不爱的烂关系 (f325)
addChainClank(12.50, 0.18, 0.35, 0.82); // Plaque 3: 难看到极点的烂电影 (f375)

// Scene 2C (14.00s - 18.13s): Taut Chain Tension -> Abyssal Riser into 18.15s Drop!
addChainClank(14.35, 0.15, 0, 0.78);
addChainClank(16.15, 0.14, -0.15, 1.12);
addRiser(17.20, 0.94, 0.22);

// Scene 3A (18.15s - 22.65s): DROP! Razor Golden Cut Severs Iron Chain -> Buoyant Ascent!
addChainSnapAndBubbles(18.15, 0.30);
addGoldChime(18.22, 523.25, 1.2, 0.12, -0.3);
addGoldChime(18.34, 783.99, 1.2, 0.11, 0.3);

// Scene 3B (22.67s - 27.13s): Surfacing Wave Ripples + Monumental Two-Beat Headline
addCinemaBoom(22.72, 0.30, 0.68); // 过去的已经沉了 (f682)
addGoldChime(22.76, 659.25, 1.1, 0.11, -0.2);
addCinemaBoom(24.05, 0.28, 0.65); // 别再搭上未来 (f722)
addGoldChime(24.09, 880.0, 1.1, 0.11, 0.2);

// Scene 4 (27.15s - 34.77s): Law Reveal + Leaking Bottomless Hourglass
addWhoosh(27.15, 0.45, 0.14, -0.25, 1.1);
addGoldChime(27.20, 587.33, 1.0, 0.11, 0);
addMechTick(29.10, 0.14, 0.25, 1380); // Bullet 1 (f873)
addMechTick(30.70, 0.14, 0.25, 1520); // Bullet 2 (f921)
addCinemaBoom(32.30, 0.26, 0.60);     // Bullet 3 (f969)
addGoldChime(32.34, 783.99, 1.1, 0.12, 0.2);

// Scene 5 (34.80s - 42.67s): Arkes & Blumer (1985) Classic $100 vs $50 Ski Trip Experiment
addWhoosh(34.82, 0.38, 0.13, 0, 1.1);
addMechTick(37.70, 0.18, -0.35, 1180); // Balance scale tilt at 37.70s (f1131)
addCinemaBoom(37.72, 0.28, 0.65);      // $100 weighs down
addMechTick(39.30, 0.16, 0.35, 1620);  // $50 rises
addCinemaBoom(40.25, 0.30, 0.72);      // 54% verdict stamp (f1208)

// Scene 6 (42.70s - 52.77s): Sunk Ledger Dial -> Zero Reset at 50.90s (f1527)!
addWhoosh(42.70, 0.40, 0.14, 0, 0.9);
addMechTick(44.20, 0.12, -0.2, 920);
addMechTick(45.90, 0.12, -0.2, 980);
addMechTick(47.60, 0.13, -0.1, 1080);
addRiser(50.00, 0.88, 0.22);
addCinemaBoom(50.90, 0.34, 0.82); // ZERO RESET 0.00 -> 剩下的未来 (f1527)!
addGoldChime(50.92, 587.33, 1.4, 0.13, -0.25);
addGoldChime(51.05, 880.0, 1.4, 0.13, 0.25);
addGoldChime(51.20, 1174.66, 1.5, 0.11, 0);

// Scene 7A (52.80s - 58.33s): Three Sober Self-Check Questions
addMechTick(53.45, 0.15, -0.2, 1320); // Q1 (f1604)
addGoldChime(53.48, 523.25, 0.8, 0.10, -0.25);
addMechTick(55.05, 0.15, 0, 1480);    // Q2 (f1652)
addGoldChime(55.08, 659.25, 0.8, 0.10, 0);
addMechTick(56.65, 0.16, 0.2, 1660);  // Q3 (f1700)
addGoldChime(56.68, 783.99, 0.9, 0.11, 0.25);

// Scene 7B (58.37s - 61.53s): Dawn Horizon Calm Reveal
addCinemaBoom(58.40, 0.26, 0.72);
addGoldChime(58.44, 659.25, 1.5, 0.11, -0.2);
addGoldChime(58.68, 987.77, 1.5, 0.10, 0.2);

// Scene 8 (61.55s - 64.83s): Clean Boundary Contrast
addWhoosh(61.58, 0.35, 0.13, 0, 1.05);
addMechTick(62.85, 0.15, 0.2, 1540);
addGoldChime(62.90, 783.99, 0.9, 0.10, 0.2);

// Scene 9 (64.85s - 69.00s): Quiet Monumental Dawn Horizon Finale (Anchor Sleeps Below)
addCinemaBoom(64.88, 0.28, 0.95);
addGoldChime(65.45, 523.25, 2.5, 0.11, -0.35);
addGoldChime(65.68, 659.25, 2.5, 0.10, 0.35);
addGoldChime(65.92, 783.99, 2.5, 0.10, -0.1);
addGoldChime(66.16, 1046.5, 2.6, 0.09, 0.1);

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
  const l = Math.tanh(L[i] * 1.06) * 0.95;
  const r = Math.tanh(R[i] * 1.06) * 0.95;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);
console.log(
  `Synthesized Ep03 Abyssal Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s, peak=${maxPeak.toFixed(3)})`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'inherit' }
);
console.log(`Encoded Ep03 Abyssal Master MP3: ${outMp3Path}`);
