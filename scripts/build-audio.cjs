/**
 * High-precision Foley & UI SFX Synthesizer + Master Mixer
 * Mixes extracted Episode 4 BGM (ep4_bgm_raw.wav) with freshly synthesized
 * physical & UI Foley accents aligned to the exact 30fps storyboard of
 * 《富兰克林效应 (Ben Franklin Effect)》.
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
const outWavPath = path.join(audioDir, 'master_mix.wav');
const outMp3Path = path.join(audioDir, 'master_mix.mp3');

// On a fresh clone (e.g. Mac), automatically decode the Git-tracked MP3 into local working WAV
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

// 1. Read raw WAV from Episode 4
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

// Load BGM at slightly calibrated headroom (-1.2 dB) so layered SFX stay crisp and never clip
const BGM_GAIN = 0.87;
for (let i = 0; i < totalSamples; i++) {
  const p = dataOffset + i * 4;
  L[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  R[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

// Deterministic PRNG for repeatable, clean noise shaping
let seed = 20261215;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

// Stereo pan helper (-1 left to +1 right)
function addSample(idx, monoVal, pan = 0) {
  if (idx < 0 || idx >= totalSamples) return;
  const angle = ((pan + 1) * 0.25) * Math.PI;
  L[idx] += monoVal * Math.cos(angle);
  R[idx] += monoVal * Math.sin(angle);
}

// --- Synthesized Physical & UI Foley Primitives ---

// 1. Crisp card riffle / paper whoosh (bandpassed noise burst)
function addPaperWhoosh(startSec, durSec, gain = 0.14, pan = 0, bright = 1.0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.sin(Math.PI * t) * Math.pow(1 - t, 0.5);
    const n = rand();
    // Moving bandpass center for realistic paper air swish
    const cutoff = (600 + 2600 * bright * Math.sin(Math.PI * t)) / SR;
    const a = Math.min(0.95, 2 * Math.PI * cutoff);
    lp += a * (n - lp);
    hp = 0.92 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan);
  }
}

// 2. Delicate crystalline shimmer / magical golden lock chime
function addGoldChime(startSec, baseFreq = 880, durSec = 0.85, gain = 0.11, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1, 2.0, 3.01, 4.5];
  const weights = [1.0, 0.48, 0.22, 0.1];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.008);
    const decay = Math.exp(-t * (4.2 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t);
    }
    addSample(start + i, v * attack * decay * gain * 0.45, pan);
  }
}

// 3. Soft tactile mobile keyboard click (short wood/glass micro-transient)
function addKeyClick(startSec, gain = 0.11, pitchVar = 1.0, pan = 0.12) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.028 * SR);
  const f1 = 1550 * pitchVar;
  const f2 = 3400 * pitchVar;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 240);
    const click =
      0.55 * Math.sin(2 * Math.PI * f1 * t) +
      0.28 * Math.sin(2 * Math.PI * f2 * t) +
      0.17 * rand() * Math.exp(-t * 500);
    addSample(start + i, click * env * gain, pan);
  }
}

// 4. Message send upward swish + subtle bubble pop
function addSendPop(startSec, gain = 0.15, pan = 0.15) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.11 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const freq = 420 + 680 * Math.pow(p, 0.7);
    const env = Math.sin(Math.PI * p) * Math.exp(-t * 18);
    addSample(start + i, Math.sin(2 * Math.PI * freq * t) * env * gain, pan);
  }
}

// 5. Cold dull thud / muted glass rejection impact
function addColdThud(startSec, gain = 0.22) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.32 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 105 * Math.exp(-t * 9) + 38;
    const env = Math.min(1, t / 0.005) * Math.exp(-t * 11);
    addSample(start + i, Math.sin(2 * Math.PI * freq * t) * env * gain, 0);
  }
}

// 6. Warm bubble pop (clean harmonic pitch-bend droplet)
function addBubblePop(startSec, baseFreq = 560, gain = 0.095, pan = 0) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.065 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const freq = baseFreq * (1 + 0.65 * Math.sin(p * Math.PI * 0.65));
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 48);
    addSample(start + i, Math.sin(2 * Math.PI * freq * t) * env * gain, pan);
  }
}

// 7. Crisp UI checkmark tick
function addCheckTick(startSec, pitch = 1.0, gain = 0.13, pan = 0.1) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.08 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const f = t < 0.022 ? 980 * pitch : 1480 * pitch;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 38);
    addSample(start + i, Math.sin(2 * Math.PI * f * t) * env * gain, pan);
  }
}

// 8. Marker highlighter pen scratching across textured paper
function addMarkerStroke(startSec, durSec = 0.85, gain = 0.15) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp1 = 0;
  let lp2 = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env =
      Math.min(1, p / 0.08) *
      Math.min(1, (1 - p) / 0.12) *
      (0.82 + 0.18 * Math.sin(2 * Math.PI * 24 * t));
    const n = rand();
    // Felt tip on fibrous paper band (~1.2kHz - 3.6kHz)
    lp1 += 0.38 * (n - lp1);
    const hp = lp1 - prev;
    prev = lp1;
    lp2 += 0.25 * (hp - lp2);
    const pan = -0.35 + 0.7 * p; // sweeps left to right with the pen!
    addSample(start + i, lp2 * 3.8 * env * gain, pan);
  }
}

// 9. Table lamp mechanical switch click + soft warm glow swell
function addLampSwitch(startSec, gain = 0.16) {
  addKeyClick(startSec, gain * 1.2, 0.75, 0);
  addKeyClick(startSec + 0.018, gain * 0.9, 1.35, 0);
  addGoldChime(startSec + 0.03, 523.25, 0.7, 0.06, 0);
}

// 10. Low tension pulse (for cognitive dissonance crimson eyes)
function addTensionPulse(startSec, durSec = 0.55, gain = 0.14) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.exp(-t * 2.2);
    const v =
      0.7 * Math.sin(2 * Math.PI * 72 * t) +
      0.3 * Math.sin(2 * Math.PI * 108 * t);
    addSample(start + i, v * env * gain, 0);
  }
}

// 11. Cinematic impact boom + airy riser/whoosh
function addImpactWhoosh(startSec, gain = 0.17) {
  addPaperWhoosh(Math.max(0, startSec - 0.22), 0.24, gain * 0.65, 0, 1.2);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.45 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 92 * Math.exp(-t * 5.5) + 34;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 6.5);
    addSample(start + i, Math.sin(2 * Math.PI * freq * t) * env * gain, 0);
  }
}

// 12. Playful knock-away bonk + spin whoosh (for knocking away the "过度索取" warning box)
function addKnockAway(startSec, gain = 0.18) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.16 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 260 * Math.exp(-t * 14) + 120;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 22);
    addSample(start + i, Math.sin(2 * Math.PI * freq * t) * env * gain, -0.2);
  }
  addPaperWhoosh(startSec + 0.05, 0.35, gain * 0.85, 0.4, 1.35);
}

// =========================================================================
// SCHEDULE FOLEY EVENTS ALIGNED TO 《富兰克林效应》 STORYBOARD (30 FPS)
// =========================================================================

// Scene 1: Card Intro (0.00s - 3.90s)
addPaperWhoosh(0.18, 0.42, 0.13, -0.25, 1.1);
addPaperWhoosh(0.55, 0.35, 0.11, 0.25, 1.25);
addGoldChime(2.25, 1046.5, 0.75, 0.10, 0); // Lock on 富兰克林效应
addImpactWhoosh(3.18, 0.15); // Card slams horizontal center

// Scene 2A: Phone typing warm favor #1 (5.30s - 7.75s, 15 chars: "顺手帮你带了杯咖啡，放你桌上了")
const type1Start = 5.30;
for (let c = 0; c < 15; c++) {
  addKeyClick(type1Start + c * 0.15, 0.085, 0.92 + ((c * 37) % 10) * 0.018, 0.15);
}
addSendPop(7.85, 0.13, 0.18);

// Scene 2C: Cold rejection ("嗯，谢谢" / "越讨好 越冷淡") at 11.00s
addColdThud(11.00, 0.18);
addColdThud(11.85, 0.12);

// Scene 2D: Phone typing small favor request (14.10s - 17.30s, 14 chars: "顺路能帮我带瓶水吗？回头转你")
const type2Start = 14.15;
for (let c = 0; c < 14; c++) {
  addKeyClick(type2Start + c * 0.20, 0.09, 0.94 + ((c * 29) % 10) * 0.016, 0.15);
}
addSendPop(17.85, 0.16, 0.18);

// Scene 3A: DROP at 18.15s! Flood of enthusiastic warm reply bubbles!
addImpactWhoosh(18.15, 0.16);
const popTimes = [
  [18.28, 520, -0.55],
  [18.55, 620, 0.48],
  [18.88, 580, -0.32],
  [19.15, 680, 0.62],
  [19.45, 540, -0.68],
  [19.72, 740, 0.25],
  [20.02, 600, -0.2],
  [20.32, 780, 0.52],
  [20.68, 660, -0.45],
  [21.05, 820, 0.38],
  [21.40, 720, -0.15],
];
for (const [t, f, pan] of popTimes) {
  addBubblePop(t, f, 0.085, pan);
}

// Scene 3B: Window shifts cold -> warm gold (21.85s) + kinetic text hits
addGoldChime(21.85, 659.25, 0.9, 0.09, 0);
addImpactWhoosh(22.75, 0.11);

// Scene 3C: Checklist ticks on phone (24.75s - 26.70s)
addCheckTick(24.85, 0.95, 0.12, 0.15);
addCheckTick(25.35, 1.05, 0.12, 0.15);
addCheckTick(25.85, 1.15, 0.12, 0.15);
addCheckTick(26.35, 1.28, 0.13, 0.15);

// Scene 4: Law reveal (27.15s) & Gold burst on "请他帮你一个小忙" (32.25s)
addGoldChime(27.15, 587.33, 0.85, 0.08, 0);
addImpactWhoosh(32.25, 0.15);
addBubblePop(32.55, 640, 0.075, -0.4);
addBubblePop(32.95, 760, 0.075, 0.45);
addBubblePop(33.40, 820, 0.07, -0.2);

// Scene 5A: Historical book manuscript highlight (34.80s - 37.20s)
addPaperWhoosh(34.82, 0.28, 0.12, 0, 0.9);
addMarkerStroke(35.35, 0.95, 0.16);

// Scene 5B: Offline table lamp turns warm gold (37.30s - 40.00s)
addLampSwitch(38.05, 0.14);
addBubblePop(38.45, 580, 0.075, 0.35);
addBubblePop(38.85, 680, 0.075, 0.42);
addBubblePop(39.25, 760, 0.075, 0.38);

// Scene 6A: Blinds glowing eyes - cold calculation (40.00s - 44.55s)
addTensionPulse(40.10, 0.5, 0.11);
addColdThud(42.25, 0.13);
addColdThud(43.15, 0.11);

// Scene 6B: Phone swipe ignore (44.55s - 47.65s)
addPaperWhoosh(45.10, 0.22, 0.10, 0.1, 1.4);
addPaperWhoosh(46.05, 0.22, 0.10, 0.1, 1.4);

// Scene 6C: Red alert eyes -> Gold cognitive dissonance flip (47.65s -> 50.30s)
addTensionPulse(47.70, 0.65, 0.15);
addTensionPulse(49.00, 0.55, 0.14);
addImpactWhoosh(50.30, 0.16);
addGoldChime(50.32, 783.99, 1.0, 0.10, 0);

// Scene 7A: Crowd ignition cascade (55.20s - 57.90s)
const crowdIgnite = [
  [55.30, 523.25, -0.65],
  [55.75, 587.33, 0.55],
  [56.20, 659.25, -0.35],
  [56.65, 783.99, 0.25],
  [57.10, 880.0, -0.7],
  [57.55, 1046.5, 0.65],
];
for (const [t, f, pan] of crowdIgnite) {
  addBubblePop(t, f * 0.9, 0.075, pan);
  addGoldChime(t, f, 0.45, 0.055, pan);
}

// Scene 7B: Golden conclusion punch (58.15s)
addImpactWhoosh(58.15, 0.13);
addGoldChime(59.05, 880, 0.8, 0.07, 0.2);

// Scene 8: Red boundary warning box knocked away (61.55s - 64.85s)
addTensionPulse(61.60, 0.5, 0.13);
addKnockAway(62.85, 0.19);
addBubblePop(63.85, 740, 0.09, -0.35);

// Scene 9: Golden finale (64.85s - 69.03s)
addImpactWhoosh(64.85, 0.15);
addGoldChime(64.88, 523.25, 1.8, 0.09, -0.2);
addGoldChime(65.08, 659.25, 1.8, 0.08, 0.2);
addGoldChime(65.28, 783.99, 1.8, 0.07, 0);

// Gentle smooth fade-out in final 0.7s so ending is silky clean
const fadeSamples = Math.floor(0.7 * SR);
for (let i = 0; i < fadeSamples; i++) {
  const idx = totalSamples - fadeSamples + i;
  if (idx >= 0 && idx < totalSamples) {
    const g = 1 - i / fadeSamples;
    L[idx] *= g * g;
    R[idx] *= g * g;
  }
}

// Soft-clipping limiter (tanh) + write stereo 16-bit WAV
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
  const l = Math.tanh(L[i] * 1.05) * 0.96;
  const r = Math.tanh(R[i] * 1.05) * 0.96;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);
console.log(`Synthesized master mix WAV: ${outWavPath} (peak=${maxPeak.toFixed(3)})`);

// Also encode high-bitrate MP3 for ultra-fast Remotion browser loading
execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'inherit' }
);
console.log(`Encoded MP3: ${outMp3Path}`);
