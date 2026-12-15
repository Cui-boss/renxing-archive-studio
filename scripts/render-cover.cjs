/**
 * Universal Cross-Platform Cover Generator CLI (3:4 Douyin Portrait + 16:9 Horizontal)
 * Default outputs ONLY 3:4 (1080x1440) and 16:9 (1920x1080) PNG covers.
 *
 * Usage:
 *   node scripts/render-cover.cjs --episode "第 02 期" --title "以谢代歉" --en "THANK, DON'T SORRY" --tag "高情商 · 话术反转" --prefix "做错事别只会说抱歉，" --highlight "改口谢谢" --motif "lamp_table"
 *
 * Built-in motifs: moon_window | glowing_eyes | lamp_table | cards_gold | crowd_ignite | book_glow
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
  const outDir = cli.outDir
    ? path.resolve(projRoot, cli.outDir)
    : path.join(projRoot, 'out', 'covers');
  fs.mkdirSync(outDir, { recursive: true });

  const coverProps = {
    series: cli.series || '人性定律',
    episode: cli.episode || '第 01 期',
    tag: cli.tag || '社交破冰 · 反直觉',
    title: cli.title || '富兰克林效应',
    enTitle: cli.en || 'BEN FRANKLIN EFFECT',
    hookPrefix: cli.prefix ?? '想让人喜欢你，',
    hookHighlight: cli.highlight ?? '别急着讨好',
    watermark: cli.watermark || '人性档案 Archive',
    motif: cli.motif || 'moon_window',
    accent: cli.accent || 'gold',
  };

  const safeEp = coverProps.episode.replace(/\s+/g, '');
  const safeTitle = coverProps.title.replace(/[\\/:*?"<>|]/g, '_');
  const browserExecutable = detectBrowserExecutable();

  console.log('Bundling cover generator...');
  const serveUrl = await bundle({
    entryPoint: path.join(projRoot, 'src', 'index.ts'),
    publicDir: path.join(projRoot, 'public'),
  });

  // 1. 3:4 Vertical Douyin Cover (1080x1440)
  const comp34 = await selectComposition({
    serveUrl,
    id: 'DouyinCover34',
    inputProps: { ...coverProps, layout: 'vertical34' },
    browserExecutable,
    timeoutInMilliseconds: 60000,
  });
  const out34 = path.join(outDir, `封面_${safeEp}_${safeTitle}_抖音3比4.png`);
  await renderStill({
    composition: comp34,
    serveUrl,
    inputProps: { ...coverProps, layout: 'vertical34' },
    output: out34,
    imageFormat: 'png',
    browserExecutable,
  });
  console.log(`Rendered 3:4 Douyin cover: ${out34}`);

  // 2. 16:9 Horizontal Cover (1920x1080)
  const comp169 = await selectComposition({
    serveUrl,
    id: 'CoverHorizontal169',
    inputProps: { ...coverProps, layout: 'horizontal169' },
    browserExecutable,
    timeoutInMilliseconds: 60000,
  });
  const out169 = path.join(outDir, `封面_${safeEp}_${safeTitle}_横屏16比9.png`);
  await renderStill({
    composition: comp169,
    serveUrl,
    inputProps: { ...coverProps, layout: 'horizontal169' },
    output: out169,
    imageFormat: 'png',
    browserExecutable,
  });
  console.log(`Rendered 16:9 Horizontal cover: ${out169}`);

  // Optional: only render mobile profile grid preview if explicitly requested via --preview true
  if (cli.preview === 'true') {
    const compPrev = await selectComposition({
      serveUrl,
      id: 'DouyinProfilePreview',
      browserExecutable,
      timeoutInMilliseconds: 60000,
    });
    const outPrev = path.join(outDir, '主页排版预览_抖音三列网格.png');
    await renderStill({
      composition: compPrev,
      serveUrl,
      output: outPrev,
      imageFormat: 'png',
      browserExecutable,
    });
    console.log(`Rendered Profile Preview: ${outPrev}`);
  }

  console.log('=== Covers done ===');
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
