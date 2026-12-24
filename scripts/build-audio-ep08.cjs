/**
 * Episode 08 Master Audio Synthesizer & Mixer — 《旁观者效应 (BYSTANDER EFFECT)》
 * Exact 69.80s (2094 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3!
 *
 * EP08+ UPGRADED HIGH-LOUDNESS + 1:1 SFX/BGM BALANCE SPECIFICATION:
 *  - Modern Trap BGM bed lifted to BGM_GAIN = 0.74 (target BGM bed RMS 0.17 - 0.21)
 *  - SFX stem proportionally lifted via SFX_MASTER_BOOST so SFX active RMS matches BGM bed ~1:1 (0.95x - 1.15x)
 *  - Smooth micro sidechain ducking (150ms - 450ms, 18% - 35% dip) on hero POV & storytelling Foley moments
 *  - Smooth tanh soft-limiter keeping final master peak crisp at 0.92 - 0.97 with ZERO digital clipping!
 *  - Bespoke First-Person POV Foley Palette:
 *      • Editorial typographic shutter snap & crisp punch ticks (Scene 0 pure type hook)
 *      • Morning footsteps on sunlit cobblestones, trip stumble, paper flutter + rolling tangerines!
 *      • Warm approaching footsteps & gentle hand-clasp (1 passerby) vs eerie quiet breeze & 6 sideways glances
 *      • 16.65s DROP crystalline responsibility-orb shatter into 6 fragile glass ticks!
 *      • Bright smartphone send whoosh, rapid subtle "read receipt" ticks, dead-silence clock tick
 *      • 36.23s golden rewind sweep -> 41.05s radiant golden focus beam lock onto Yellow Jacket ->
 *        bold rushing footsteps -> warm crowd thaw & paper/tangerine rustle -> 65.25s warm chord & archive snap!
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
const tmpWavPath = path.join(os.tmpdir(), `ep08_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep08_mix.wav');
const outMp3Path = path.join(audioDir, 'ep08_mix.mp3');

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

// EP08+ UPGRADED HIGH-LOUDNESS TARGET: BGM bed RMS ~0.18-0.20, SFX active RMS ~1:1 (0.95x-1.15x)
const BGM_GAIN = 0.76;
const SFX_MASTER_BOOST = 1.98;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612248;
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

function duckBgm(startSec, durSec = 0.34, depth = 0.26) {
  const start = Math.floor(Math.max(0, startSec - 0.015) * SR);
  const len = Math.floor(durSec * SR);
  const attack = Math.max(1, Math.floor(0.018 * SR));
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

// 1. Editorial Crisp Shutter / Card Whoosh
function addWhoosh(startSec, durSec = 0.36, gain = 0.56, pan = 0, bright = 1.12) {
  duckBgm(startSec, durSec * 0.78, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.3, 0.5);
    const cutoff = (580 + 3400 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.94, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    const sweepPan = Math.max(-0.85, Math.min(0.85, pan + (p - 0.5) * 0.52));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 2. Crisp Tactile Typography / Card / Read-Receipt Tick (1.8kHz-4.2kHz phone clarity!)
function addCrispTick(startSec, gain = 0.52, pan = 0, bright = 1.0) {
  duckBgm(startSec, 0.12, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.068 * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0006) * Math.exp(-t * 62);
    const ping =
      Math.sin(2 * Math.PI * 2080 * bright * t) * 0.58 +
      Math.sin(2 * Math.PI * 3560 * bright * t) * 0.42 +
      Math.sin(2 * Math.PI * 840 * bright * t) * Math.exp(-t * 92) * 0.44;
    const n = rand();
    hp = 0.76 * (hp + n - prev);
    prev = n;
    addSample(start + i, (ping + hp * Math.exp(-t * 135) * 0.78) * env * gain, pan);
  }
}

// 3. Punchy Cinema Boom (with 2nd harmonic warmth for phone speakers!)
function addCinemaBoom(startSec, gain = 0.74, durSec = 0.84) {
  duckBgm(startSec, 0.42, 0.32);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 114 * Math.exp(-t * 5.2) + 40;
    const env = Math.min(1, t / 0.0025) * Math.exp(-t * 3.8);
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.76 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 8.0) * 0.42;
    lp += 0.34 * (rand() - lp);
    const punch = lp * Math.exp(-t * 32) * 0.58;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 4. First-Person POV Cobblestone Footstep (walk / rush)
function addFootstep(startSec, gain = 0.52, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.14, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.11 * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 36);
    const thud = Math.sin(2 * Math.PI * (165 * pitch * Math.exp(-t * 22) + 72 * pitch) * t) * 0.62;
    const n = rand();
    lp += 0.42 * (n - lp);
    hp = 0.78 * (hp + lp - prev);
    prev = lp;
    const grit = hp * Math.exp(-t * 55) * 0.88;
    addSample(start + i, (thud + grit) * env * gain, pan);
  }
}

// 5. POV Stumble & Scatter (soft palm impact + crisp fluttering papers + rolling tangerines!)
function addPovFallScatter(startSec, gain = 0.68) {
  duckBgm(startSec, 0.48, 0.30);
  // Soft thump as you stumble
  const start = Math.floor(startSec * SR);
  const thumpLen = Math.floor(0.24 * SR);
  let lp = 0;
  for (let i = 0; i < thumpLen; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 18);
    const body =
      Math.sin(2 * Math.PI * (140 * Math.exp(-t * 12) + 54) * t) * 0.72 +
      Math.sin(2 * Math.PI * 310 * t) * Math.exp(-t * 26) * 0.35;
    lp += 0.38 * (rand() - lp);
    addSample(start + i, (body + lp * Math.exp(-t * 48) * 0.68) * env * gain, 0);
  }
  // Fluttering papers sliding across pavement
  const paperStart = Math.floor((startSec + 0.05) * SR);
  const paperLen = Math.floor(0.42 * SR);
  let plp = 0;
  let php = 0;
  let pprev = 0;
  for (let i = 0; i < paperLen; i++) {
    const p = i / paperLen;
    const flutter = 0.58 + 0.42 * Math.sin(p * Math.PI * 15);
    const env = Math.sin(Math.PI * Math.pow(p, 0.65)) * flutter;
    plp += Math.min(0.94, (2 * Math.PI * (1500 + 2400 * p)) / SR) * (rand() - plp);
    php = 0.82 * (php + plp - pprev);
    pprev = plp;
    addSample(paperStart + i, php * env * gain * 0.86, (p - 0.45) * 0.75);
  }
  // 3 bouncing tangerines rolling outward!
  const bounces = [
    { dt: 0.14, pan: -0.45, pitch: 0.96 },
    { dt: 0.27, pan: 0.38, pitch: 1.12 },
    { dt: 0.40, pan: -0.22, pitch: 1.24 },
  ];
  for (const b of bounces) {
    const bs = Math.floor((startSec + b.dt) * SR);
    const bl = Math.floor(0.08 * SR);
    for (let i = 0; i < bl; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.0015) * Math.exp(-t * 34);
      const f = (380 + 260 * Math.exp(-t * 20)) * b.pitch;
      const v = Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(2 * Math.PI * f * 2.1 * t) * 0.28;
      addSample(bs + i, v * env * gain * 0.76, b.pan);
    }
  }
}

// 6. Crystalline Glass-Orb Split (16.65s DROP! 100% Responsibility splits into 6 tiny shards!)
function addOrbShatter(startSec, gain = 0.72) {
  duckBgm(startSec, 0.44, 0.32);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.62 * SR);
  const shardFreqs = [1840, 2460, 3190, 3920, 4680, 5420];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 6.8);
    let sumL = 0;
    let sumR = 0;
    for (let k = 0; k < shardFreqs.length; k++) {
      const delay = k * 0.028;
      if (t < delay) continue;
      const dt = t - delay;
      const se = Math.min(1, dt / 0.0008) * Math.exp(-dt * (9.5 + k * 1.4));
      const v =
        Math.sin(2 * Math.PI * shardFreqs[k] * dt) * 0.55 +
        Math.sin(2 * Math.PI * shardFreqs[k] * 1.48 * dt) * 0.30;
      const pan = -0.65 + (k / 5) * 1.3;
      const angle = (pan + 1) * 0.25 * Math.PI;
      sumL += v * se * Math.cos(angle);
      sumR += v * se * Math.sin(angle);
    }
    const crack = rand() * Math.exp(-t * 90) * 0.75;
    if (start + i < totalSamples) {
      sfxL[start + i] += (sumL * 0.48 + crack * 0.5) * env * gain;
      sfxR[start + i] += (sumR * 0.48 + crack * 0.5) * env * gain;
    }
  }
}

// 7. Crisp Smartphone Send Pop & Notification Chime
function addPhonePop(startSec, gain = 0.58, pan = 0, rising = true) {
  duckBgm(startSec, 0.20, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.14 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 24);
    const f = rising ? 620 + 680 * Math.pow(p, 0.6) : 1120 - 440 * Math.pow(p, 0.6);
    const v =
      Math.sin(2 * Math.PI * f * t) * 0.72 +
      Math.sin(2 * Math.PI * f * 2 * t) * 0.28 +
      Math.sin(2 * Math.PI * f * 3 * t) * 0.12;
    addSample(start + i, v * env * gain, pan);
  }
}

// 8. Warm Sunlit Bell / Harp Chime
function addSunlitChime(startSec, baseFreq = 783.99, durSec = 1.35, gain = 0.54, pan = 0) {
  duckBgm(startSec, 0.28, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1.0, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.48, 0.24, 0.10];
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

// 9. Dramatic Tension Riser into 16.65s Drop & 65.25s Resolution
function addRiser(startSec, durSec = 0.96, gain = 0.64) {
  duckBgm(startSec + durSec * 0.24, durSec * 0.76, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.65) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 66 + 245 * p * p;
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.54 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.26;
    const cutoff = (460 + 4200 * p * p) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.89 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.74) * env * gain, 0);
  }
}

// 10. Bright Golden Rewind Sweep (36.23s rewind back to street POV!)
function addBrightRewind(startSec, durSec = 0.56, gain = 0.64) {
  duckBgm(startSec, durSec, 0.30);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * p);
    const freq = 460 + 1440 * Math.pow(p, 1.45);
    const glide = Math.sin(2 * Math.PI * freq * t) * 0.38;
    lp += Math.min(0.92, (2 * Math.PI * (820 + 3000 * p)) / SR) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.78 + glide) * env * gain, (0.5 - p) * 0.72);
  }
}

// 11. Radiant Golden Beam Lock (41.05s accent — locking 100% onto Yellow Jacket guy!)
function addGoldenBeamLock(startSec, gain = 0.68) {
  duckBgm(startSec, 0.45, 0.32);
  addCinemaBoom(startSec, gain * 0.96, 0.78);
  addSunlitChime(startSec + 0.02, 587.33, 1.45, gain * 0.74, -0.22); // D5
  addSunlitChime(startSec + 0.08, 880.0, 1.55, gain * 0.76, 0.22);   // A5
  addSunlitChime(startSec + 0.14, 1174.66, 1.65, gain * 0.68, 0.0);  // D6
}

// 12. Crisp Paper / Archival Card Snap
function addCardSnap(startSec, durSec = 0.24, gain = 0.58, pan = 0) {
  duckBgm(startSec, durSec, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * (0.58 + 0.42 * Math.sin(p * Math.PI * 13));
    lp += Math.min(0.94, (2 * Math.PI * (1900 + 2500 * p)) / SR) * (rand() - lp);
    hp = 0.84 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan + (p - 0.5) * 0.35);
  }
}

// =========================================================================
// SCHEDULE EPISODE 08 FIRST-PERSON POV FOLEY SYNCED 1:1 TO 69.80s TIMELINE
// =========================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): Pure Sculpted Editorial Typography Hook!
addCrispTick(0.10, 0.56, -0.15, 1.05);          // Top archival pulse dot + question appears
addCrispTick(0.36, 0.58, -0.28, 1.18);          // "1 个人" punches in
addCrispTick(0.68, 0.58, 0.28, 0.92);           // "10 个人" punches in
addWhoosh(1.18, 0.28, 0.62, 0.0, 1.28);         // Editorial shutter wipe into reversal
addCinemaBoom(1.27, 0.72, 0.68);                // "人越多" massive kinetic slam (f38)!
addCrispTick(1.53, 0.64, 0.0, 1.32);            // "越没人伸手。" coral crimson stamp (f46)!
addSunlitChime(1.56, 440.0, 0.95, 0.46, 0.0);   // Subtle poignant resonant tone

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning Ivory-Gold 5-Card Draw Ritual (2.8s accent!)
addWhoosh(2.80, 0.38, 0.58, -0.2, 1.22);        // 5 sunlit cards fan out (f84)
addCrispTick(3.22, 0.48, -0.45, 0.94);
addCrispTick(3.50, 0.48, -0.22, 1.00);
addCrispTick(3.78, 0.50, 0.0, 1.06);
addCrispTick(4.06, 0.50, 0.22, 1.12);
addCrispTick(4.34, 0.52, 0.45, 1.18);
addCrispTick(4.60, 0.54, 0.20, 1.24);
addSunlitChime(4.82, 987.77, 1.05, 0.54, 0);    // Lock onto NO.08 旁观者效应 (f145)
addCinemaBoom(5.32, 0.68, 0.68);                // Horizontal Bright Hero Plaque reveal (f160)
addCardSnap(5.35, 0.24, 0.54, 0.15);

// Scene 2A (6.13s - 11.50s, f184..f345): First-Person POV — Morning Walk, Fall, 1 Passerby Rushes to YOU!
addWhoosh(6.13, 0.36, 0.54, 0, 1.08);           // Synced to 6.10s accent (f184)
addFootstep(6.28, 0.48, -0.18, 0.98);           // POV walking step 1
addFootstep(6.62, 0.48, 0.18, 1.04);            // POV walking step 2
addPovFallScatter(6.93, 0.72);                  // f208 TRIP! Papers flutter + tangerines roll!
addFootstep(8.22, 0.54, 0.12, 1.14);            // Lone passerby runs immediately toward YOU!
addFootstep(8.46, 0.58, 0.06, 1.20);
addFootstep(8.70, 0.62, 0.0, 1.26);
addSunlitChime(9.20, 783.99, 1.45, 0.52, -0.18); // Warm caring hand extends directly to lens!
addSunlitChime(9.36, 987.77, 1.45, 0.50, 0.18);

// Scene 2B (11.53s - 16.63s, f346..f499): First-Person POV — Same Fall, 6 Bystanders Freeze & Look Sideways!
addWhoosh(11.53, 0.34, 0.54, 0, 0.94);          // Clean re-cut (f346)
addPovFallScatter(11.82, 0.68);                 // Same trip & scatter (f355)
// 6 hesitant subtle sideways glance ticks (nobody stepping forward!)
addCrispTick(13.55, 0.44, -0.58, 0.88);
addCrispTick(13.95, 0.44, 0.52, 0.84);
addCrispTick(14.35, 0.46, -0.30, 0.80);
addCrispTick(14.75, 0.46, 0.30, 0.78);
addCrispTick(15.15, 0.48, -0.12, 0.76);
addRiser(15.66, 0.98, 0.68);                    // Tense buildup right into 16.65s DROP!

// Scene 3A (16.67s - 20.90s, f500..f627): EXACT 16.65s DROP! 100% Responsibility Orb Shatters into 6x 1/6!
addCinemaBoom(16.65, 0.82, 0.92);               // EXACT DROP HIT (f500)!
addOrbShatter(16.70, 0.76);                     // Crisp crystalline responsibility split into 6 shards!
for (let k = 0; k < 6; k++) {
  addCrispTick(17.90 + k * 0.22, 0.48, -0.55 + k * 0.22, 0.92 + k * 0.06);
}

// Scene 3B (20.93s - 24.83s, f628..f745): Monumental Bright Law Naming 《旁观者效应》
addCinemaBoom(20.93, 0.70, 0.80);               // f628
addSunlitChime(20.98, 659.25, 1.5, 0.54, -0.24);
addSunlitChime(21.16, 987.77, 1.5, 0.52, 0.24);

// Scene 4A (24.87s - 30.30s, f746..f909): Classic 1968 Proof — 85% vs 31% (24.85s accent!)
addCinemaBoom(24.85, 0.68, 0.72);               // Exact 24.85s accent (f746)!
addSunlitChime(25.75, 880.0, 1.25, 0.54, -0.35); // Left: 85% warm door burst
addFootstep(25.88, 0.56, -0.35, 1.18);
addCrispTick(27.45, 0.54, 0.35, 0.82);          // Right: 31% cold hesitation bar
addCrispTick(27.72, 0.50, 0.42, 0.78);
addCardSnap(28.90, 0.24, 0.52, 0);              // Bottom takeaway bar locks

// Scene 4B (30.33s - 36.20s, f910..f1086): First-Person POV Work Group Chat ("已读 68 · 0 回复")
addWhoosh(30.33, 0.36, 0.54, 0, 1.08);          // Raise phone in POV (f910)
addPhonePop(31.25, 0.62, 0.0, true);            // YOUR thumb sends message into 86-person group!
// Rapid silent read-receipt ticks climbing 12 -> 46 -> 68 with ZERO replies!
for (let k = 0; k < 7; k++) {
  addCrispTick(32.15 + k * 0.26, 0.46, -0.25 + k * 0.08, 1.12 - k * 0.04);
}
addPhonePop(32.95, 0.54, 0.0, false);           // Exact 32.95s accent — "已读 68 · 0 回复" chill drop!
addCrispTick(34.45, 0.48, -0.35, 0.86);         // Coworker glances sideways
addCrispTick(35.05, 0.48, 0.35, 0.84);

// Scene 5A (36.23s - 41.03s, f1087..f1231): First-Person POV Golden Rewind — YOUR Hand Points at Yellow Jacket!
addBrightRewind(36.23, 0.58, 0.66);             // Bright rewind back to sunlit cobblestones (f1087)!
addWhoosh(38.10, 0.40, 0.56, 0.25, 1.24);       // YOUR right hand rises into foreground pointing!
addCrispTick(38.85, 0.56, 0.18, 1.26);          // Target lock on Yellow Jacket guy!
addRiser(40.15, 0.88, 0.62);                    // Swell straight into 41.05s breakthrough accent!

// Scene 5B (41.07s - 45.50s, f1232..f1365): EXACT 41.05s ACCENT! 100% Golden Beam -> He Runs Right to YOU!
addGoldenBeamLock(41.05, 0.72);                 // EXACT 41.05s ACCENT (f1232) — 100% golden focus lock!
addFootstep(42.20, 0.58, 0.14, 1.15);           // Yellow Jacket guy steps boldly toward lens!
addFootstep(42.48, 0.62, 0.07, 1.22);
addFootstep(42.76, 0.64, 0.0, 1.28);
addSunlitChime(43.45, 783.99, 1.45, 0.56, 0.0); // His warm steady hand reaches directly into YOURS!

// Scene 5C (45.53s - 49.97s, f1366..f1499): Ice-Breaker Domino — Everyone Thaws & Helps YOU Up!
addWhoosh(45.53, 0.40, 0.54, 0, 1.18);          // POV smoothly rises to standing height!
addFootstep(46.25, 0.52, -0.45, 1.08);          // Left passerby thaws and rushes in!
addFootstep(46.55, 0.52, 0.45, 1.14);           // Right passerby thaws and rushes in!
addCardSnap(47.20, 0.26, 0.54, -0.25);          // Neatly stacked papers handed back to YOU!
addSunlitChime(47.80, 659.25, 1.5, 0.54, -0.25);
addSunlitChime(48.02, 880.0, 1.5, 0.54, 0.25);
addSunlitChime(48.24, 1046.5, 1.6, 0.52, 0.0);

// Scene 6A (50.00s - 54.70s, f1500..f1641): Playbook 01 — Street Specific Feature Callout!
addWhoosh(50.00, 0.40, 0.56, -0.15, 1.18);      // Card 01 sweeps in (f1500)
addCrispTick(51.10, 0.52, -0.30, 0.88);         // Cross out vague shout
addSunlitChime(52.20, 880.0, 1.35, 0.56, 0.22); // Golden checkmark on "穿黄外套的大哥"
addCrispTick(52.24, 0.56, 0.22, 1.30);

// Scene 6B (54.73s - 59.47s, f1642..f1784): Playbook 02 — Work Group Direct @ Specific Person!
addWhoosh(54.73, 0.40, 0.56, 0.15, 1.22);       // Card 02 sweeps in (f1642)
addPhonePop(56.00, 0.62, -0.10, true);          // Send "@林明 麻烦三点前帮看下第 2 页"
addPhonePop(57.15, 0.66, 0.20, true);           // Instant 1s golden reply: "收到！马上看 ✓"
addSunlitChime(57.20, 1046.5, 1.45, 0.56, 0.20);

// Scene 7 (59.50s - 67.57s, f1785..f2027): First-Person POV Golden Hour Finale & 65.25s Resolution!
addWhoosh(59.50, 0.46, 0.54, 0, 1.08);          // f1785 warm golden transition
addSunlitChime(60.15, 783.99, 1.6, 0.50, 0.0);  // Sharing bright tangerines in POV
// Crisp ticks riding the 63.2s - 65.0s snare build!
for (let k = 0; k < 6; k++) {
  addCrispTick(63.25 + k * 0.28, 0.48 + k * 0.02, k % 2 === 0 ? -0.18 : 0.18, 1.06 + k * 0.05);
}
addRiser(64.25, 0.98, 0.64);                    // Swell into 65.25s warm bass drop!
addCinemaBoom(65.25, 0.74, 0.94);               // 65.25s warm resolution (f1958)!
addSunlitChime(65.30, 523.25, 2.4, 0.52, -0.32); // C5
addSunlitChime(65.52, 659.25, 2.4, 0.50, 0.32);  // E5
addSunlitChime(65.74, 783.99, 2.4, 0.48, -0.12); // G5
addSunlitChime(65.96, 1174.66, 2.5, 0.44, 0.12); // D6 (luminous warm major-9th!)

// Scene 8 (67.60s - 69.80s, f2028..f2093): Exact 2.20s Pause-to-Read Archive Card (67.6s accent!)
addCardSnap(67.60, 0.26, 0.60, 0);              // Crisp tactile archival index-card snap (f2028)!
addSunlitChime(67.66, 1046.5, 1.35, 0.44, 0);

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
  // Soft knee control on boosted SFX to stay punchy & crisp with zero harshness
  const sl = Math.tanh(sfxL[i] * SFX_MASTER_BOOST * 0.90) * 1.06;
  const sr = Math.tanh(sfxR[i] * SFX_MASTER_BOOST * 0.90) * 1.06;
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

// Smooth final 1.10s quadratic audio fade-out (68.70s - 69.80s) while archive card holds 100% crisp!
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
  const l = Math.tanh(L[i] * 1.36) * 0.97;
  const r = Math.tanh(R[i] * 1.36) * 0.97;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep08 Bystander Effect Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Ratio=${ratio.toFixed(2)}x | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep08 Master MP3: ${outMp3Path}`);
