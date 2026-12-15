/**
 * Cross-platform key-frame still inspector
 * Usage: node scripts/render-stills.cjs --id BenFranklinEffect --frames 74,205,590,1090,1545,2020
 */
const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { selectComposition, renderStill } = require('@remotion/renderer');
const { detectBrowserExecutable } = require('./lib/env.cjs');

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
  const outDir = path.join(projRoot, 'out', 'stills');
  fs.mkdirSync(outDir, { recursive: true });

  const compId = cli.id || 'BenFranklinEffect';
  const frames = (cli.frames || '74,205,590,1090,1545,2020')
    .split(',')
    .map((n) => Number(n.trim()))
    .filter((n) => !Number.isNaN(n));

  const browserExecutable = detectBrowserExecutable();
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

  for (const f of frames) {
    const outPath = path.join(outDir, `${compId}_f${String(f).padStart(4, '0')}.png`);
    await renderStill({
      composition: comp,
      serveUrl,
      inputProps: { includeAudio: false },
      output: outPath,
      frame: f,
      imageFormat: 'png',
      browserExecutable,
    });
    console.log(`Rendered still: ${outPath}`);
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
