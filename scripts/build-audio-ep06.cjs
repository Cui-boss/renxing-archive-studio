/**
 * Episode 06 Master Audio Synthesizer & Mixer — 《踢猫效应 (KICK THE CAT EFFECT)》
 * Exact 69.00s (2070 frames @ 30fps) 1:1 lock to assets/bgm/ep4_classic_drop.mp3 beat grid!
 *
 * v2 PRO CINEMA 1:1 LOUDNESS MIX:
 *  - Balanced BGM bed (0.58 gain + micro sidechain ducking on hero storytelling Foley cues)
 *  - Bespoke warm everyday interpersonal Foley palette:
 *      • Morning linen card whooshes & sunlit golden chime
 *      • Office document slap & tense emotion transfer sting
 *      • Home wooden door latch, porcelain dinner bowl clink & pencil drop
 *      • Startled little cat harmonic bell-chirp -> 18.15s Drop with 4 crisp wooden domino knocks!
 *      • Bright rewind sweep -> 3 calm golden doorway breath chimes (3-2-1) -> warm wooden door opening
 *      • Radiant family chord chimes + crisp paper archival index-card flip at 66.80s!
 *  - Prints BGM bed RMS vs SFX active RMS telemetry to verify ~1:1 loudness balance.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const SR = 48000;
const DURATION_SEC = 69.0;
const totalSamples = Math.floor(DURATION_SEC * SR);

const audioDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });
const bgmMp3Path = path.join(__dirname, '..', 'assets', 'bgm', 'ep4_classic_drop.mp3');
const tmpWavPath = path.join(os.tmpdir(), `ep06_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep06_mix.wav');
const outMp3Path = path.join(audioDir, 'ep06_mix.mp3');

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
const duckEnv = new Float32Array(totalSamples);
duckEnv.fill(1.0);

// 1:1 Loudness balance constants (tuned so SFX active RMS matches BGM bed RMS ~1:1!)
const BGM_GAIN = 0.78;
const SFX_MASTER_BOOST = 1.24;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612226;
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

function duckBgm(startSec, durSec = 0.34, depth = 0.28) {
  const start = Math.floor(Math.max(0, startSec - 0.015) * SR);
  const len = Math.floor(durSec * SR);
  const attack = Math.max(1, Math.floor(0.02 * SR));
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= totalSamples) continue;
    const dip =
      i < attack
        ? (i / attack) * depth
        : depth * Math.pow(1 - (i - attack) / Math.max(1, len - attack), 1.4);
    duckEnv[idx] = Math.min(duckEnv[idx], 1 - dip);
  }
}

// 1. Airy Daylight Whoosh / Card Sweep / Scene Glide
function addWhoosh(startSec, durSec = 0.44, gain = 0.44, pan = 0, bright = 1.05) {
  duckBgm(startSec, durSec * 0.78, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.35, 0.55);
    const cutoff = (500 + 3000 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.94, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    const sweepPan = Math.max(-0.85, Math.min(0.85, pan + (p - 0.5) * 0.5));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 2. Crisp Wooden Paper / Desk Slap (Boss scold / tension pulse / domino knock!)
function addWoodKnock(startSec, gain = 0.56, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.22, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.18 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0012) * Math.exp(-t * 26);
    const body =
      Math.sin(2 * Math.PI * (240 * pitch * Math.exp(-t * 14) + 110 * pitch) * t) * 0.72 +
      Math.sin(2 * Math.PI * (640 * pitch) * t) * Math.exp(-t * 36) * 0.42;
    lp += 0.42 * (rand() - lp);
    const snap = lp * Math.exp(-t * 95) * 0.68;
    addSample(start + i, (body + snap) * env * gain, pan);
  }
}

// 3. Tactile Apartment Door Latch / Handle Click & Gentle Swing
function addDoorLatch(startSec, gain = 0.54, pan = 0, opening = true) {
  duckBgm(startSec, 0.38, 0.22);
  // Crisp brass latch click
  const clickStart = Math.floor(startSec * SR);
  const clickLen = Math.floor(0.08 * SR);
  for (let i = 0; i < clickLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0008) * Math.exp(-t * 58);
    const click =
      Math.sin(2 * Math.PI * 1680 * t) * 0.52 +
      Math.sin(2 * Math.PI * 2950 * t) * 0.34 +
      rand() * Math.exp(-t * 110) * 0.62;
    addSample(clickStart + i, click * env * gain, pan);
  }
  // Warm wooden air swing
  addWhoosh(startSec + 0.06, opening ? 0.56 : 0.42, gain * 0.65, pan, opening ? 1.15 : 0.75);
}

// 4. Delicate Porcelain Soup Bowl / Teacup Ceramic Clink
function addCeramicClink(startSec, gain = 0.44, pan = 0.18, freq = 2120) {
  duckBgm(startSec, 0.24, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.45 * SR);
  const ratios = [1.0, 1.58, 2.74];
  const weights = [1.0, 0.46, 0.22];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 13);
    let v = 0;
    for (let k = 0; k < ratios.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * freq * ratios[k] * t) * Math.exp(-t * k * 5);
    }
    addSample(start + i, v * env * gain * 0.55, pan);
  }
}

// 5. Expressive Tension Emotion Wave Sting (coral transfer impulse)
function addTensionSting(startSec, gain = 0.48, panStart = -0.3, panEnd = 0.3) {
  duckBgm(startSec, 0.38, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.36 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.min(1, p / 0.08) * Math.pow(1 - p, 1.35);
    const freq = 340 - 110 * p;
    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.55 +
      Math.sin(2 * Math.PI * freq * 1.498 * t) * 0.34;
    lp += 0.28 * (rand() - lp);
    const pan = panStart + (panEnd - panStart) * p;
    addSample(start + i, (tone + lp * 0.45) * env * gain, pan);
  }
}

// 6. Startled Little Cat Harmonic Chirp / Bell Accent (charming, musical, non-jarring!)
function addCatStartleChirp(startSec, gain = 0.50, pan = 0.28) {
  duckBgm(startSec, 0.34, 0.26);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.32 * SR);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.pow(p, 0.72)) * Math.exp(-t * 3.8);
    // Gentle rising-then-falling cat-like melodic formant glide (880Hz -> 1320Hz -> 980Hz)
    const f = 860 + 480 * Math.sin(Math.PI * p * 0.85);
    const v =
      Math.sin(2 * Math.PI * f * t) * 0.62 +
      Math.sin(2 * Math.PI * f * 2.0 * t) * 0.28 +
      Math.sin(2 * Math.PI * f * 3.0 * t) * 0.12;
    addSample(start + i, v * env * gain, pan);
  }
}

// 7. Warm Golden Sunlit Bell / Harp Chime
function addSunlitChime(startSec, baseFreq = 783.99, durSec = 1.4, gain = 0.44, pan = 0) {
  duckBgm(startSec, 0.32, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1.0, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.44, 0.20, 0.08];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.005);
    const decay = Math.exp(-t * (2.9 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t) * Math.exp(-t * k * 0.85);
    }
    addSample(start + i, v * attack * decay * gain * 0.58, pan);
  }
}

// 8. Punchy Cinema Boom (phone-speaker audible with 2nd harmonic warmth)
function addCinemaBoom(startSec, gain = 0.62, durSec = 0.82) {
  duckBgm(startSec, 0.42, 0.30);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 104 * Math.exp(-t * 5.2) + 38;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 3.9);
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.78 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 8.5) * 0.34;
    lp += 0.30 * (rand() - lp);
    const punch = lp * Math.exp(-t * 36) * 0.52;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 9. Smooth Emotional Riser into Drop & Warm Reversal
function addRiser(startSec, durSec = 0.92, gain = 0.52) {
  duckBgm(startSec + durSec * 0.3, durSec * 0.72, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.75) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 58 + 210 * p * p;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.56 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.24;
    const cutoff = (380 + 3600 * p * p) / SR;
    lp += Math.min(0.94, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.89 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.68) * env * gain, 0);
  }
}

// 10. Gentle Rewind Tape-Air Sweep (37.70s bright rewind back to front doorway!)
function addBrightRewind(startSec, durSec = 0.54, gain = 0.52) {
  duckBgm(startSec, durSec, 0.28);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p);
    const freq = 420 + 1320 * Math.pow(p, 1.5);
    const glide = Math.sin(2 * Math.PI * freq * t) * 0.36;
    lp += Math.min(0.92, (2 * Math.PI * (700 + 2600 * p)) / SR) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.72 + glide) * env * gain, (0.5 - p) * 0.75);
  }
}

// 11. Calm Deep Breath Exhale Air Pad (outside front door!)
function addCalmBreath(startSec, durSec = 1.6, gain = 0.42) {
  duckBgm(startSec, durSec, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * Math.pow(p, 0.8));
    const cutoff = (420 + 980 * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.9, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.91 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, 0);
  }
}

// 12. Crisp Paper Index Card Flip (for 66.80s pause-to-read archive card!)
function addPaperFlip(startSec, gain = 0.48) {
  duckBgm(startSec, 0.25, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.22 * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.exp(-p * 1.4);
    lp += Math.min(0.92, (2 * Math.PI * (1400 + 2200 * p)) / SR) * (rand() - lp);
    hp = 0.84 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, (p - 0.5) * 0.4);
  }
}

// =========================================================================
// SCHEDULE EPISODE 06 FOLEY SYNCED 1:1 TO 69.00s STORYBOARD (30 FPS)
// =========================================================================

// Scene 1 (0.00s - 3.97s): Bright Morning Ivory-Gold 5-Card Draw Ritual
addWhoosh(0.16, 0.40, 0.46, -0.3, 1.18);
addWhoosh(0.65, 0.36, 0.44, 0.3, 1.22);
addWoodKnock(1.15, 0.36, -0.25, 1.45);        // Card hover hop 1
addWoodKnock(1.65, 0.38, 0.25, 1.55);         // Card hover hop 2
addSunlitChime(2.22, 987.77, 1.0, 0.46, 0);   // Lock onto 踢猫效应 (f68)
addCinemaBoom(3.10, 0.58, 0.66);              // Bright horizontal Hero Plaque reveal (f93)
addSunlitChime(3.14, 783.99, 1.25, 0.44, 0.15);

// Scene 2A (4.00s - 7.80s): Bright Office — Boss scolds Dad
addWhoosh(4.00, 0.38, 0.42, 0, 0.95);
addWoodKnock(4.72, 0.56, -0.25, 0.92);        // Boss taps/slaps report stack (f142)
addTensionSting(4.78, 0.48, -0.35, 0.35);     // Coral anger wave Boss -> Dad

// Scene 2B (7.83s - 11.40s): Bright Dining Room — Dad snaps at Mom
addDoorLatch(7.85, 0.52, -0.4, true);         // Front door opens into dining room (f236)
addCeramicClink(8.65, 0.42, 0.3, 2180);       // Mom sets hot dinner bowl down
addWoodKnock(9.35, 0.56, -0.15, 0.86);        // Dad snaps sharply at Mom (f281)
addTensionSting(9.40, 0.50, -0.3, 0.35);      // Coral anger wave Dad -> Mom

// Scene 2C (11.43s - 14.90s): Bright Study Room — Mom snaps at Child
addWhoosh(11.44, 0.36, 0.42, 0, 0.92);
addWoodKnock(12.62, 0.56, -0.2, 1.08);        // Mom scolds over study desk (f379)
addTensionSting(12.68, 0.50, -0.3, 0.32);     // Coral anger wave Mom -> Child
addCeramicClink(13.35, 0.38, 0.22, 2650);     // Pencil drops lightly onto desk

// Scene 2D (14.93s - 18.13s): Bright Hallway Floor — Child kicks Orange Cat -> Riser into Drop!
addWhoosh(14.95, 0.36, 0.42, 0, 0.95);
addWoodKnock(16.25, 0.62, -0.1, 0.80);        // Hurt child shoves foot (f488)
addCatStartleChirp(16.38, 0.54, 0.34);        // Startled little orange cat chirp! (f491)
addRiser(17.18, 0.96, 0.58);                  // Emotional swell directly into 18.15s DROP!

// Scene 3A (18.15s - 22.70s): DROP!! 5-Character Panoramic Domino Frieze!
addCinemaBoom(18.15, 0.72, 0.88);             // Exact 18.15s DROP impact (f545)!
// 4 rapid ascending-pan wooden domino knocks synced 1:1 to Boss->Dad->Mom->Child->Cat waves!
addWoodKnock(18.36, 0.56, -0.55, 0.92);
addWoodKnock(18.82, 0.58, -0.20, 1.04);
addWoodKnock(19.28, 0.60, 0.18, 1.18);
addWoodKnock(19.75, 0.62, 0.55, 1.34);
addCatStartleChirp(19.86, 0.46, 0.55);        // Domino ends on the little orange cat!

// Scene 3B (22.73s - 27.13s): Official Bright Law Reveal 《踢猫效应》 (22.75s accent!)
addCinemaBoom(22.75, 0.64, 0.78);             // f682
addSunlitChime(22.78, 659.25, 1.4, 0.46, -0.22);
addSunlitChime(22.92, 987.77, 1.4, 0.44, 0.22);
addWhoosh(23.60, 0.44, 0.42, 0, 1.12);

// Scene 4A (27.15s - 32.70s): Split-Frame "对外人 vs 对家人" (27.3s accent!)
addWhoosh(27.16, 0.40, 0.46, 0, 1.08);
addWoodKnock(27.30, 0.52, -0.35, 1.12);       // Left panel lock ("对外人")
addWoodKnock(28.35, 0.56, 0.35, 0.88);        // Right panel snap ("对家人")
addTensionSting(28.45, 0.46, 0.15, 0.45);

// Scene 4B (32.73s - 37.67s): Quiet Sunlit Sofa — Family Hurts Too (32.75s accent!)
addWhoosh(32.75, 0.44, 0.44, 0, 0.85);
addCeramicClink(33.40, 0.46, 0, 1980);        // Delicate teacup ripple chime 1
addCeramicClink(35.30, 0.42, 0.08, 1820);     // Delicate teacup ripple chime 2

// Scene 5A (37.70s - 42.67s): Bright Rewind -> Front Doorway 3-Second Deep Breath! (37.7s accent!)
addBrightRewind(37.70, 0.56, 0.54);           // Bright sunlit rewind sweep (f1131)!
addDoorLatch(38.35, 0.44, 0.25, false);       // Hand rests gently on brass door handle
addSunlitChime(38.55, 523.25, 1.2, 0.44, 0.15); // Breath count "3" (C5)
addCalmBreath(38.90, 1.55, 0.44);             // Audible calm sigh / exhale!
addSunlitChime(39.88, 659.25, 1.2, 0.46, 0.15); // Breath count "2" (E5)
addSunlitChime(41.15, 783.99, 1.2, 0.48, 0.15); // Breath count "1" (G5)
addRiser(41.78, 0.90, 0.52);                  // Warm sunrise swell into 42.70s door opening!

// Scene 5B (42.70s - 50.87s): Door Opens Into Golden Sunlight -> Warm Reverse Chain! (42.7s accent!)
addDoorLatch(42.70, 0.56, -0.3, true);        // Door swings wide into golden sunlight! (f1281)
addCinemaBoom(42.72, 0.60, 0.78);
addSunlitChime(42.76, 523.25, 1.6, 0.46, -0.28); // Dad -> Mom warm wave
addSunlitChime(43.00, 783.99, 1.6, 0.46, 0.28);
addWhoosh(45.35, 0.40, 0.44, 0, 1.18);        // Cut to sunny study (f1361)
addSunlitChime(45.65, 659.25, 1.5, 0.46, -0.2);  // Mom -> Child warm wave
addSunlitChime(45.95, 987.77, 1.5, 0.44, 0.2);
addWhoosh(48.03, 0.40, 0.44, 0, 1.22);        // Cut to sunlit floor (f1441)
addSunlitChime(48.35, 783.99, 1.6, 0.48, -0.18); // Child hugs Orange Cat!
addSunlitChime(48.62, 1046.5, 1.7, 0.46, 0.22);

// Scene 6 (50.90s - 58.37s): Two Single-Focus Practical Everyday Takeaways (50.9s accent!)
addCinemaBoom(50.90, 0.58, 0.72);             // Beat 6A "先停 3 秒" (f1527)
addCeramicClink(51.45, 0.44, -0.25, 2240);    // Warm teacup chime
addSunlitChime(50.95, 659.25, 1.4, 0.44, 0.22);
addWhoosh(54.63, 0.42, 0.46, 0, 1.15);        // Beat 6B "受了委屈不往亲近的人身上倒" (f1639)
addSunlitChime(54.85, 783.99, 1.6, 0.46, -0.2);
addSunlitChime(55.12, 1046.5, 1.6, 0.44, 0.2);

// Scene 7 (58.40s - 66.80s): Golden-Hour Happy Family + Closing Aphorism (58.4s & 65.45s accents!)
addWhoosh(58.40, 0.46, 0.46, 0, 1.12);        // f1752
addSunlitChime(58.55, 587.33, 1.9, 0.44, -0.25);
addSunlitChime(58.82, 880.0, 1.9, 0.42, 0.25);
addSunlitChime(62.55, 659.25, 2.0, 0.46, -0.2);  // "愿你成为坏情绪的终点" (f1877)
addCinemaBoom(65.45, 0.56, 0.92);             // 65.45s final warm chord resolution!
addSunlitChime(65.48, 523.25, 2.2, 0.44, -0.32);
addSunlitChime(65.70, 659.25, 2.2, 0.42, 0.32);
addSunlitChime(65.92, 783.99, 2.2, 0.40, -0.10);
addSunlitChime(66.15, 1046.5, 2.3, 0.38, 0.10);

// Scene 8 (66.80s - 69.00s): Exact 2.20s Pause-to-Read Archive Card
addPaperFlip(66.80, 0.50);                    // Crisp tactile index-card snap (f2004)!
addSunlitChime(66.86, 1046.5, 1.4, 0.34, 0);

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

// Smooth final 1.10s quadratic audio fade-out (67.90s - 69.00s) while archive card stays crisp visually!
const fadeSamples = Math.floor(1.1 * SR);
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
  const l = Math.tanh(L[i] * 1.1) * 0.95;
  const r = Math.tanh(R[i] * 1.1) * 0.95;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep06 Bright Family Story Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Ratio=${ratio.toFixed(2)}x | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep06 Master MP3: ${outMp3Path}`);
