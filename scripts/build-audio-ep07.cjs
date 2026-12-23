/**
 * Episode 07 Master Audio Synthesizer & Mixer — 《眼镜蛇效应 (COBRA EFFECT)》
 * Exact 69.80s (2094 frames @ 30fps) 1:1 lock to assets/bgm/midnight_plucked_trap.mp3 (clean instrumental!).
 *
 * PRO CINEMA 1:1 LOUDNESS MIX:
 *  - Balanced BGM bed (0.56 gain + micro sidechain ducking on hero storytelling Foley cues)
 *  - Bespoke comedic-editorial daylight Foley palette:
 *      • Sparkling gold bounty coins (2.4kHz-4.8kHz metallic ring), wooden bounty post slam
 *      • Playful crate knocks, egg-hatch pops, stylized comedic paper tear & crate burst at 16.65s Drop
 *      • Rapid counter-spin ticks, mechanical keyboard clicks + error buzz + coin reward chimes
 *      • Comedic child whimper-slide + candy wrapper crinkle + clock chime, gift-box stack thuds
 *      • Heavy brass balance scale clanks, golden rewind sweep, warm high-five claps, sunlit harp chord & archive paper flip!
 *  - Prints BGM bed RMS vs SFX active RMS telemetry to verify ~1:1 loudness balance.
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
const tmpWavPath = path.join(os.tmpdir(), `ep07_bgm_tmp_${Date.now()}.wav`);
const outWavPath = path.join(audioDir, 'ep07_mix.wav');
const outMp3Path = path.join(audioDir, 'ep07_mix.mp3');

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

// Tuned 1:1 loudness balance for midnight_plucked_trap (high-loudness modern Trap bed)
const BGM_GAIN = 0.56;
const SFX_MASTER_BOOST = 1.62;

for (let i = 0; i < availSamples; i++) {
  const p = dataOffset + i * 4;
  bgmL[i] = (rawBuf.readInt16LE(p) / 32768) * BGM_GAIN;
  bgmR[i] = (rawBuf.readInt16LE(p + 2) / 32768) * BGM_GAIN;
}

let seed = 202612237;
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

// 1. Airy Daylight Scene / Card Whoosh
function addWhoosh(startSec, durSec = 0.40, gain = 0.50, pan = 0, bright = 1.08) {
  duckBgm(startSec, durSec * 0.78, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.35, 0.55);
    const cutoff = (520 + 3100 * bright * Math.sin(Math.PI * p)) / SR;
    lp += Math.min(0.94, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    const sweepPan = Math.max(-0.85, Math.min(0.85, pan + (p - 0.5) * 0.52));
    addSample(start + i, hp * env * gain, sweepPan);
  }
}

// 2. Sparkling Gold Bounty Coin Clink (signature Ep07 motif! Clear 2.4kHz-4.8kHz phone shimmer)
function addGoldCoin(startSec, gain = 0.56, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.22, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.42 * SR);
  const freqs = [2420, 3680, 4890, 6120];
  const weights = [1.0, 0.62, 0.36, 0.18];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0008) * Math.exp(-t * 11.5);
    let v = 0;
    for (let k = 0; k < freqs.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * freqs[k] * pitch * t) * Math.exp(-t * (k * 3.5));
    }
    const ping = rand() * Math.exp(-t * 150) * 0.55;
    addSample(start + i, (v * 0.56 + ping) * env * gain, pan);
  }
}

// 3. Wooden Bounty Post / Crate Thud & Knock
function addWoodImpact(startSec, gain = 0.62, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.24, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.20 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0012) * Math.exp(-t * 24);
    const body =
      Math.sin(2 * Math.PI * (220 * pitch * Math.exp(-t * 14) + 96 * pitch) * t) * 0.78 +
      Math.sin(2 * Math.PI * (580 * pitch) * t) * Math.exp(-t * 34) * 0.42;
    lp += 0.44 * (rand() - lp);
    const snap = lp * Math.exp(-t * 88) * 0.65;
    addSample(start + i, (body + snap) * env * gain, pan);
  }
}

// 4. Crisp Tactile Card / Counter / Mechanical Key Tick
function addCrispTick(startSec, gain = 0.46, pan = 0, bright = 1.0) {
  duckBgm(startSec, 0.10, 0.14);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.062 * SR);
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0006) * Math.exp(-t * 68);
    const ping =
      Math.sin(2 * Math.PI * 1950 * bright * t) * 0.56 +
      Math.sin(2 * Math.PI * 3350 * bright * t) * 0.38 +
      Math.sin(2 * Math.PI * 780 * bright * t) * Math.exp(-t * 95) * 0.42;
    const n = rand();
    hp = 0.76 * (hp + n - prev);
    prev = n;
    addSample(start + i, (ping + hp * Math.exp(-t * 140) * 0.74) * env * gain, pan);
  }
}

// 5. Playful Egg-Hatch / Bubble Pop (snake eggs hatching & rule-counter popping!)
function addPop(startSec, gain = 0.54, pan = 0, pitch = 1.0) {
  duckBgm(startSec, 0.15, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.095 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const p = i / len;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 34);
    const f = (340 + 780 * Math.pow(p, 0.65)) * pitch;
    const v = Math.sin(2 * Math.PI * f * t) * 0.85 + Math.sin(2 * Math.PI * f * 2 * t) * 0.25;
    addSample(start + i, v * env * gain, pan);
  }
}

// 6. Stylized Comedic Paper Tear / Bounty Poster Rip! (16.65s Drop!)
function addPaperRip(startSec, durSec = 0.34, gain = 0.66, pan = 0) {
  duckBgm(startSec, durSec + 0.1, 0.30);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    // Fluttering paper fiber rip modulation
    const flutter = 0.62 + 0.38 * Math.sin(p * Math.PI * 19);
    const env = Math.sin(Math.PI * Math.pow(p, 0.65)) * flutter;
    const cutoff = (1600 + 2800 * p) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.82 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan + (p - 0.5) * 0.5);
  }
}

// 7. Playful Stylized Bush Rustle / Gentle Snake Hiss (lighthearted cartoon texture)
function addSnakeRustle(startSec, durSec = 0.32, gain = 0.42, pan = 0.2) {
  duckBgm(startSec, durSec, 0.16);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let hp1 = 0;
  let prev1 = 0;
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * (0.75 + 0.25 * Math.sin(p * Math.PI * 7));
    const n = rand();
    hp1 = 0.88 * (hp1 + n - prev1);
    prev1 = n;
    lp += 0.55 * (hp1 - lp);
    addSample(start + i, lp * env * gain, pan + (p - 0.5) * 0.4);
  }
}

// 8. Punchy Cinema Boom (phone-speaker audible with 2nd harmonic warmth)
function addCinemaBoom(startSec, gain = 0.68, durSec = 0.84) {
  duckBgm(startSec, 0.44, 0.32);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 108 * Math.exp(-t * 5.2) + 38;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 3.8);
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.78 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * Math.exp(-t * 8.5) * 0.36;
    lp += 0.30 * (rand() - lp);
    const punch = lp * Math.exp(-t * 34) * 0.54;
    addSample(start + i, (sub + punch) * env * gain, 0);
  }
}

// 9. Dramatic Tension Riser into 16.65s Drop & 65.25s Resolution
function addRiser(startSec, durSec = 0.94, gain = 0.58) {
  duckBgm(startSec + durSec * 0.28, durSec * 0.72, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.pow(p, 1.7) * (1 - Math.max(0, (p - 0.94) / 0.06));
    const freq = 62 + 230 * p * p;
    const sub =
      Math.sin(2 * Math.PI * freq * t) * 0.54 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.25;
    const cutoff = (420 + 4000 * p * p) / SR;
    lp += Math.min(0.95, 2 * Math.PI * cutoff) * (rand() - lp);
    hp = 0.89 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (sub + hp * 0.70) * env * gain, 0);
  }
}

// 10. Warm Sunlit Bell / Harp Chime
function addSunlitChime(startSec, baseFreq = 783.99, durSec = 1.4, gain = 0.48, pan = 0) {
  duckBgm(startSec, 0.30, 0.18);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const partials = [1.0, 2.0, 3.0, 4.01];
  const weights = [1.0, 0.46, 0.22, 0.09];
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.004);
    const decay = Math.exp(-t * (2.8 / durSec));
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      v += weights[k] * Math.sin(2 * Math.PI * baseFreq * partials[k] * t) * Math.exp(-t * k * 0.85);
    }
    addSample(start + i, v * attack * decay * gain * 0.60, pan);
  }
}

// 11. Subtle Coral Error Buzz (Programmer deliberately injecting a Bug!)
function addBugBeep(startSec, gain = 0.48, pan = -0.15) {
  duckBgm(startSec, 0.24, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.22 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 11);
    const v =
      Math.sin(2 * Math.PI * 330 * t) * 0.56 +
      Math.sin(2 * Math.PI * 466 * t) * 0.38 +
      Math.sin(2 * Math.PI * 990 * t) * 0.16;
    addSample(start + i, v * env * gain, pan);
  }
}

// 12. Comedic Musical Cartoon Whimper Slide (Child fake-crying for candy — charming & playful)
function addPlayfulWhimper(startSec, gain = 0.46, pan = -0.2) {
  duckBgm(startSec, 0.36, 0.22);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.36 * SR);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.pow(p, 0.72));
    const f = 780 - 240 * p + 42 * Math.sin(p * Math.PI * 6);
    const v = Math.sin(2 * Math.PI * f * t) * 0.66 + Math.sin(2 * Math.PI * f * 2 * t) * 0.26;
    addSample(start + i, v * env * gain, pan);
  }
}

// 13. Candy Wrapper Crinkle / Crisp Paper Flip
function addCrinkle(startSec, durSec = 0.24, gain = 0.50, pan = 0.15) {
  duckBgm(startSec, durSec, 0.20);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(Math.PI * p) * (0.55 + 0.45 * Math.sin(p * Math.PI * 13));
    lp += Math.min(0.94, (2 * Math.PI * (1800 + 2400 * p)) / SR) * (rand() - lp);
    hp = 0.84 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, hp * env * gain, pan + (p - 0.5) * 0.35);
  }
}

// 14. Bright Golden Rewind Sweep (50.00s flip to constructive incentives!)
function addBrightRewind(startSec, durSec = 0.52, gain = 0.56) {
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
    const freq = 440 + 1360 * Math.pow(p, 1.45);
    const glide = Math.sin(2 * Math.PI * freq * t) * 0.36;
    lp += Math.min(0.92, (2 * Math.PI * (760 + 2800 * p)) / SR) * (rand() - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;
    addSample(start + i, (hp * 0.74 + glide) * env * gain, (0.5 - p) * 0.72);
  }
}

// 15. Warm Joyful Palm High-Five Clap (Parent+Child & Manager+Programmer!)
function addHighFiveClap(startSec, gain = 0.62, pan = 0) {
  duckBgm(startSec, 0.26, 0.24);
  const start = Math.floor(startSec * SR);
  const len = Math.floor(0.16 * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const doubleTap = Math.exp(-t * 48) + 0.52 * Math.exp(-Math.max(0, t - 0.011) * 38);
    const n = rand();
    lp += 0.58 * (n - lp);
    hp = 0.78 * (hp + lp - prev);
    prev = lp;
    const body = Math.sin(2 * Math.PI * 980 * t) * Math.exp(-t * 52) * 0.34;
    addSample(start + i, (hp * 0.92 + body) * doubleTap * gain, pan);
  }
}

// =========================================================================
// SCHEDULE EPISODE 07 FOLEY SYNCED 1:1 TO 69.80s STORYBOARD (30 FPS)
// =========================================================================

// Scene 0 (0.00s - 2.80s, f0..f83): 2.8s Bright Market Hook — Bounty Sign & Hidden Cobra Nursery!
addWoodImpact(0.18, 0.56, -0.35, 1.05);        // Wooden bounty sign snaps in
addGoldCoin(0.86, 0.60, -0.15, 1.02);          // Gleaming gold bounty coin drops into hand (f26)
addGoldCoin(1.04, 0.48, 0.0, 1.14);            // Second coin clink
addWhoosh(1.48, 0.44, 0.50, 0.15, 1.18);       // Camera glides past courtyard wall (f44)
addPop(1.94, 0.50, 0.25, 0.96);                // Cheeky little cobras pop up in courtyard crates!
addPop(2.22, 0.52, 0.38, 1.12);
addPop(2.48, 0.54, 0.48, 1.26);

// Scene 1 (2.80s - 6.13s, f84..f183): Bright Morning Ivory-Gold 5-Card Draw Ritual (2.8s accent!)
addWhoosh(2.80, 0.38, 0.54, -0.2, 1.2);        // 5 cards fan out cleanly (f84)
addCrispTick(3.22, 0.42, -0.45, 0.94);         // Card scan hops
addCrispTick(3.50, 0.42, -0.22, 1.00);
addCrispTick(3.78, 0.44, 0.0, 1.06);
addCrispTick(4.06, 0.44, 0.22, 1.12);
addCrispTick(4.34, 0.44, 0.45, 1.18);
addCrispTick(4.60, 0.46, 0.18, 1.24);
addSunlitChime(4.82, 987.77, 1.0, 0.48, 0);    // Lock onto NO.07 眼镜蛇效应 (f145)
addCinemaBoom(5.32, 0.64, 0.68);               // Horizontal Bright Hero Plaque reveal (f160)
addGoldCoin(5.36, 0.56, 0.20, 1.08);

// Scene 2A (6.13s - 9.70s, f184..f291): Sunlit Delhi Plaza — Governor Startled & Slams Bounty Sign
addWhoosh(6.13, 0.40, 0.48, 0, 1.0);           // Synced to 6.10s accent! (f184)
addSnakeRustle(6.72, 0.34, 0.44, 0.28);        // Cheeky cobras poke out from sunlit planter
addWoodImpact(7.72, 0.68, 0.05, 0.88);         // Governor slams bounty post into ground! (f232)
addGoldCoin(7.92, 0.56, 0.18, 1.00);           // Coin icon gleams on sign!

// Scene 2B (9.73s - 12.50s, f292..f375): Citizens Trade Snakes for Gold -> Governor Smugly Sips Tea
addWhoosh(9.73, 0.36, 0.46, -0.15, 1.08);      // f292
addGoldCoin(10.28, 0.54, -0.25, 0.98);         // Trade 1
addGoldCoin(10.68, 0.56, 0.0, 1.08);           // Trade 2
addGoldCoin(11.08, 0.58, 0.25, 1.18);          // Trade 3
addGoldCoin(11.75, 0.44, 0.32, 1.38);          // Smug teacup clink!

// Scene 2C (12.53s - 16.63s, f376..f499): Sparse Plucked Guitar — Secret Courtyard Cobra Farm!
addWhoosh(12.53, 0.40, 0.48, 0.1, 1.04);       // f376
addSunlitChime(13.18, 1318.5, 0.72, 0.48, -0.1); // Lightbulb epiphany ding! (f395)
addWoodImpact(13.80, 0.58, 0.18, 0.96);        // Wooden breeding crate dropped down (f414)
addPop(14.32, 0.50, -0.22, 0.95);              // Egg hatch 1
addPop(14.68, 0.52, 0.0, 1.08);                // Egg hatch 2
addPop(15.04, 0.54, 0.24, 1.20);               // Egg hatch 3
addPop(15.38, 0.56, 0.36, 1.34);               // Egg hatch 4
addRiser(15.70, 0.94, 0.64);                   // Tension swell straight into 16.65s DROP!

// Scene 3A (16.67s - 20.90s, f500..f627): DROP!! Bounty Cancelled -> Crate Flood -> Counter 12->128+!
addCinemaBoom(16.65, 0.78, 0.90);              // EXACT 16.65s DROP HIT (f500)!
addPaperRip(16.70, 0.36, 0.68, -0.2);          // Governor rips bounty poster in half!
addWoodImpact(17.55, 0.70, 0.15, 0.82);        // Villager kicks crates wide open! (f527)
// Rapid metallic counter spin (12 -> 128+) + emerald wave rustle!
for (let k = 0; k < 10; k++) {
  addCrispTick(17.80 + k * 0.16, 0.44 + k * 0.015, -0.35 + k * 0.08, 0.95 + k * 0.07);
}
addSnakeRustle(18.00, 0.55, 0.48, 0.0);
addWoodImpact(19.65, 0.62, -0.25, 1.15);       // Governor leaps comically onto wooden stool!

// Scene 3B (20.93s - 24.83s, f628..f745): Official Law Naming 《眼镜蛇效应》
addCinemaBoom(20.93, 0.66, 0.78);              // f628
addGoldCoin(20.98, 0.58, 0, 1.04);
addSunlitChime(21.02, 659.25, 1.45, 0.48, -0.25);
addSunlitChime(21.18, 987.77, 1.45, 0.46, 0.25);

// Scene 4A (24.87s - 30.30s, f746..f909): Office Programmer — Writing Bugs for Bug-Fix Bonus! (24.85s accent!)
addCinemaBoom(24.85, 0.64, 0.70);              // Exact 24.85s accent (f746)!
addWoodImpact(25.25, 0.52, -0.30, 1.18);       // Rule board hung on wall ("修1Bug 奖100")
// Mechanical keyboard burst as programmer slyly writes a bug
for (let k = 0; k < 6; k++) {
  addCrispTick(26.15 + k * 0.13, 0.44, -0.15 + k * 0.05, 1.04 + (k % 2) * 0.12);
}
addBugBeep(27.25, 0.54, -0.10);                // Red "BUG +1" pops up (f818)
addCrispTick(28.18, 0.58, 0.10, 1.32);         // Crisp Enter snap -> "FIXED ✓"!
addGoldCoin(28.42, 0.58, 0.22, 1.02);          // ¥100 coin 1 drops into coffee mug!
addGoldCoin(28.66, 0.56, 0.28, 1.14);          // ¥100 coin 2!
addGoldCoin(28.90, 0.54, 0.34, 1.26);          // ¥100 coin 3!

// Scene 4B (30.33s - 35.77s, f910..f1073): Living Room Child — Crying on Schedule for Candy!
addWhoosh(30.33, 0.38, 0.48, 0, 1.05);         // f910
addPlayfulWhimper(30.95, 0.50, -0.22);         // Kid flops on rug crying!
addCrinkle(31.88, 0.28, 0.52, 0.20);           // Parent rushes in handing lollipop
addPop(32.16, 0.50, 0.20, 1.18);
addSunlitChime(32.95, 1046.5, 0.90, 0.50, 0);  // Exact 32.95s accent — Wall clock spins to 3:00! (f989)
addCrispTick(33.25, 0.46, 0.0, 1.20);
addPlayfulWhimper(33.95, 0.52, -0.18);         // Next day on-schedule fake cry!
addCrinkle(34.72, 0.26, 0.48, 0.22);

// Scene 4C (35.80s - 41.03s, f1074..f1231): Dining Table Couple — Cold War for Gifts!
addWhoosh(35.80, 0.38, 0.48, 0, 0.96);         // f1074
addWoodImpact(36.38, 0.58, -0.28, 0.92);       // Phone slammed face-down on table
addCrinkle(37.45, 0.24, 0.48, 0.25);           // Gift box 1 ribboned down
addWoodImpact(37.65, 0.50, 0.22, 1.10);
addWoodImpact(38.45, 0.52, 0.26, 1.18);        // Gift box 2 stacked!
addWoodImpact(39.25, 0.54, 0.30, 1.26);        // Gift box 3 stacked!
addWoodImpact(40.05, 0.56, 0.34, 1.34);        // Gift box 4 stacked!

// Scene 5 (41.07s - 49.97s, f1232..f1499): Brass & Coral Incentive Balance Scale (41.05s accent!)
addCinemaBoom(41.05, 0.68, 0.76);              // Exact 41.05s accent (f1232)!
addWoodImpact(41.12, 0.54, 0, 0.85);           // Brass scale fulcrum engages
addGoldCoin(42.20, 0.58, -0.35, 0.96);         // Coin drops on "奖励救火" left pan
addPop(42.55, 0.52, 0.35, 1.05);               // Problem flame pops on right!
addGoldCoin(43.25, 0.58, -0.35, 1.06);
addPop(43.58, 0.54, 0.35, 1.18);
addGoldCoin(44.30, 0.58, -0.35, 1.16);
addPop(44.62, 0.56, 0.35, 1.30);
addWhoosh(45.45, 0.44, 0.50, 0, 1.12);         // Beat 5B pivot insight (f1364)
addSunlitChime(45.65, 783.99, 1.45, 0.48, 0);
addGoldCoin(48.00, 0.46, 0, 1.24);             // Subtle piano breakdown coin shimmer

// Scene 6A (50.00s - 54.70s, f1500..f1641): Bright Golden Rewind — Home Cooperative Praise!
addBrightRewind(50.00, 0.54, 0.58);            // f1500 bright golden rewind!
addWoodImpact(51.18, 0.46, -0.22, 1.24);       // Wooden toy block 1 neatly into basket
addWoodImpact(51.56, 0.48, -0.14, 1.34);       // Toy block 2 neatly into basket
addHighFiveClap(52.42, 0.64, 0.08);            // Warm parent-child high-five! (f1573)
addSunlitChime(52.48, 659.25, 1.45, 0.48, -0.2);
addSunlitChime(52.66, 987.77, 1.45, 0.46, 0.2);

// Scene 6B (54.73s - 59.47s, f1642..f1784): Bright Golden Rewind — Office "零故障平稳运行奖"!
addWhoosh(54.73, 0.40, 0.50, 0, 1.18);         // Rule board flips smoothly (f1642)
addWoodImpact(55.02, 0.56, 0, 1.15);           // New rule locks into place!
addSunlitChime(56.05, 880.0, 1.35, 0.48, 0.15); // "0 BUG · 100% 稳定" gleam
addHighFiveClap(57.15, 0.64, 0);               // Manager & Programmer joyful high-five! (f1715)
addSunlitChime(57.22, 783.99, 1.5, 0.48, -0.22);
addSunlitChime(57.40, 1046.5, 1.5, 0.46, 0.22);

// Scene 7 (59.50s - 67.57s, f1785..f2027): Sunlit Courtyard Finale & 65.25s Resolution!
addWhoosh(59.50, 0.46, 0.48, 0, 1.06);         // f1785
addGoldCoin(60.05, 0.46, 0, 1.08);             // Single balanced coin rests gently in sunlight
// Crisp ticks riding the 63.2s-65.0s snare build!
for (let k = 0; k < 6; k++) {
  addCrispTick(63.25 + k * 0.28, 0.42 + k * 0.02, (k % 2 === 0 ? -0.16 : 0.16), 1.06 + k * 0.05);
}
addRiser(64.25, 0.98, 0.60);                   // Swell into 65.25s warm bass drop!
addCinemaBoom(65.25, 0.68, 0.94);              // 65.25s warm resolution (f1958)!
addSunlitChime(65.30, 523.25, 2.4, 0.46, -0.32); // C5
addSunlitChime(65.52, 659.25, 2.4, 0.44, 0.32);  // E5
addSunlitChime(65.74, 783.99, 2.4, 0.42, -0.12); // G5
addSunlitChime(65.96, 1174.66, 2.5, 0.38, 0.12); // D6 (luminous warm major-9th!)

// Scene 8 (67.60s - 69.80s, f2028..f2093): Exact 2.20s Pause-to-Read Archive Card (67.6s accent!)
addCrinkle(67.60, 0.24, 0.54, 0);              // Crisp tactile archival index-card snap (f2028)!
addSunlitChime(67.66, 1046.5, 1.35, 0.38, 0);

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
  const sl = Math.tanh(sfxL[i] * SFX_MASTER_BOOST * 0.88) * 1.12;
  const sr = Math.tanh(sfxR[i] * SFX_MASTER_BOOST * 0.88) * 1.12;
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

// Smooth final 1.10s quadratic audio fade-out (68.70s - 69.80s) while archive card holds 100% visually crisp!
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
  const l = Math.tanh(L[i] * 1.22) * 0.96;
  const r = Math.tanh(R[i] * 1.22) * 0.96;
  maxPeak = Math.max(maxPeak, Math.abs(l), Math.abs(r));
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), 44 + i * 4);
  outBuf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), 44 + i * 4 + 2);
}

fs.writeFileSync(outWavPath, outBuf);

const bgmRms = Math.sqrt(bgmSq / totalSamples);
const sfxActiveRms = sfxActiveCount > 0 ? Math.sqrt(sfxSq / sfxActiveCount) : 0;
const ratio = bgmRms > 0 ? sfxActiveRms / bgmRms : 0;
console.log(
  `Synthesized Ep07 Cobra Effect Master WAV: ${outWavPath} (${(totalSamples / SR).toFixed(2)}s)`
);
console.log(
  `  BGM bed: rms=${bgmRms.toFixed(3)}, peak=${bgmPeak.toFixed(3)} | SFX active: rms=${sfxActiveRms.toFixed(3)}, peak=${sfxPeak.toFixed(3)} | Ratio=${ratio.toFixed(2)}x | Master peak=${maxPeak.toFixed(3)}`
);

execFileSync(
  ffmpegPath,
  ['-y', '-i', outWavPath, '-c:a', 'libmp3lame', '-b:a', '256k', outMp3Path],
  { stdio: 'pipe' }
);
console.log(`Encoded Ep07 Master MP3: ${outMp3Path}`);
