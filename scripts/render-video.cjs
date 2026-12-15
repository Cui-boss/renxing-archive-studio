/**
 * Cross-platform 1080P Master Video Renderer & Lossless Audio Muxer
 * Usage:
 *   node scripts/render-video.cjs --id BenFranklinEffect --out "人性定律_第01期_富兰克林效应_成片.mp4" --wav "public/audio/master_mix.wav"
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { bundle } = require('@remotion/bundler');
const { selectComposition, renderMedia } = require('@remotion/renderer');
const ffmpegPath = require('ffmpeg-static');
const { detectBrowserExecutable, getOptimalConcurrency } = require('./lib/env.cjs');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[k] = v;
    }
  }
  return args;
}

(async () => {
  const cli = parseArgs(process.argv);
  const projRoot = path.join(__dirname, '..');
  const outDir = path.join(projRoot, 'out');
  fs.mkdirSync(outDir, { recursive: true });

  const compId = cli.id || 'BenFranklinEffect';
  const outName = cli.out || '人性定律_富兰克林效应_成片.mp4';
  const rawMp4 = path.join(outDir, `_raw_${compId}.mp4`);
  const finalMp4 = path.isAbsolute(outName) ? outName : path.join(outDir, outName);
  const masterWav = path.resolve(projRoot, cli.wav || 'public/audio/master_mix.wav');

  if (!fs.existsSync(masterWav)) {
    throw new Error(`Audio file not found: ${masterWav}. Run your audio mix script first.`);
  }

  const browserExecutable = detectBrowserExecutable();
  const concurrency = cli.concurrency ? Number(cli.concurrency) : getOptimalConcurrency();
  console.log(
    `Platform: ${process.platform}/${process.arch} | Browser: ${browserExecutable || 'Remotion auto'} | Concurrency: ${concurrency}`
  );

  console.log('1/3 Bundling Remotion project...');
  const serveUrl = await bundle({
    entryPoint: path.join(projRoot, 'src', 'index.ts'),
    publicDir: path.join(projRoot, 'public'),
  });

  const comp = await selectComposition({
    serveUrl,
    id: compId,
    inputProps: { includeAudio: false },
    browserExecutable,
    timeoutInMilliseconds: 60000,
  });

  console.log(
    `2/3 Rendering ${comp.durationInFrames} frames (${comp.width}x${comp.height} @ ${comp.fps}fps)...`
  );
  let lastPct = -1;
  await renderMedia({
    composition: comp,
    serveUrl,
    inputProps: { includeAudio: false },
    codec: 'h264',
    crf: 17,
    pixelFormat: 'yuv420p',
    outputLocation: rawMp4,
    browserExecutable,
    concurrency,
    timeoutInMilliseconds: 60000,
    muted: true,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct !== lastPct && pct % 10 === 0) {
        lastPct = pct;
        console.log(`Render progress: ${pct}%`);
      }
    },
  });

  console.log('3/3 Muxing 48kHz audio -> 192k AAC stereo...');
  execFileSync(
    ffmpegPath,
    [
      '-y',
      '-i',
      rawMp4,
      '-i',
      masterWav,
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-ar',
      '48000',
      '-shortest',
      '-movflags',
      '+faststart',
      finalMp4,
    ],
    { stdio: 'inherit' }
  );

  // Clean up temporary raw muted MP4
  try {
    fs.unlinkSync(rawMp4);
  } catch {}

  const st = fs.statSync(finalMp4);
  console.log(
    `=== DONE! Final MP4: ${finalMp4} (${(st.size / (1024 * 1024)).toFixed(2)} MB) ===`
  );
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
