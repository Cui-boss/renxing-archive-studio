import { CitationCue, SubtitleCue } from '../timeline';

export const EP03_FPS = 30;
export const EP03_WIDTH = 1920;
export const EP03_HEIGHT = 1080;
export const EP03_DURATION_IN_FRAMES = 2070; // 69.00s exact 1:1 lock to ep4_classic_drop

// Exact Drop at 18.15s (frame 545), BPM ≈ 133.33 => 13.5 frames/beat
export const EP03_DROP_FRAME = 545;
export const EP03_FRAMES_PER_BEAT = 13.5;

export function ep03BeatPulse(frame: number): number {
  if (frame < EP03_DROP_FRAME) return 0;
  const phase = ((frame - EP03_DROP_FRAME) % EP03_FRAMES_PER_BEAT) / EP03_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.4);
}

/**
 * Episode 03 《沉没成本效应 (Sunk Cost Fallacy)》 Subtitles
 * Mobile-first 66px Bold Noto Serif SC, strictly obeying Single Focal Point:
 * automatically hides during 3B monumental slam, 4C 3-bullet panel, 7A 3-question deck & 7B dawn climax!
 */
export const EP03_SUBTITLES: SubtitleCue[] = [
  // Scene 1 (0..119): Black-Gold Card Deck Ritual + Opening Hook
  {
    start: 14,
    end: 116,
    segments: [
      { text: '明知是错的   为什么还是' },
      { text: '放不下', tone: 'gold' },
      { text: '？' },
    ],
  },

  // Scene 2A (120..269): Deep-Sea Anchor Drag
  {
    start: 126,
    end: 184,
    segments: [
      { text: '烂关系舍不得分   烂工作' },
      { text: '熬了三年', tone: 'gold' },
    ],
  },
  {
    start: 190,
    end: 262,
    segments: [
      { text: '明明越来越痛   却死活' },
      { text: '不敢放手', tone: 'red' },
    ],
  },

  // Scene 2B (270..419): Three Sunken Life Plaques Descending into Abyss
  {
    start: 276,
    end: 342,
    segments: [
      { text: '熬过的夜   流过的泪   ' },
      { text: '花掉的钱', tone: 'gold' },
    ],
  },
  {
    start: 348,
    end: 414,
    segments: [
      { text: '像一只沉锚   把你拖进' },
      { text: '无底深海', tone: 'red' },
    ],
  },

  // Scene 2C (420..544): Taut Chain Tension Buildup into Drop
  {
    start: 426,
    end: 484,
    segments: [
      { text: '你总觉得   现在离开' },
      { text: '以前全白费了', tone: 'red' },
    ],
  },
  {
    start: 488,
    end: 540,
    segments: [
      { text: '可真正拖垮你的   是' },
      { text: '死攥不放', tone: 'gold' },
    ],
  },

  // Scene 3A (545..679): DROP! Chain Severed -> Anchor Sinks -> Silhouette Rises to Golden Surface
  {
    start: 550,
    end: 668,
    segments: [
      { text: '松开沉锚的那一秒   你才开始' },
      { text: '往上浮', tone: 'gold' },
    ],
  },
  // Scene 3B (680..814): HIDDEN so monumental 118px water-surface headline owns 100% visual focus!

  // Scene 4 (815..1043): Law Reveal + Bottomless Leaking Hourglass
  {
    start: 818,
    end: 874,
    segments: [
      { text: '这叫 ' },
      { text: '沉没成本效应', tone: 'gold' },
    ],
  },
  {
    start: 880,
    end: 948,
    segments: [
      { text: '花掉的时间和钱   早就' },
      { text: '回不来了', tone: 'gold' },
    ],
  },
  // 949..1043: HIDDEN so viewer cleanly reads the 3 high-contrast principle lines beside the hourglass!

  // Scene 5 (1044..1280): Arkes & Blumer (1985) Classic $100 vs $50 Ski Trip Experiment
  {
    start: 1048,
    end: 1126,
    segments: [
      { text: '1985 年   心理学经典' },
      { text: '滑雪票实验', tone: 'gold' },
    ],
  },
  {
    start: 1134,
    end: 1204,
    segments: [
      { text: '两张票都不能退   便宜那张' },
      { text: '明明更好玩', tone: 'gold' },
    ],
  },
  {
    start: 1210,
    end: 1276,
    segments: [
      { text: '可 ' },
      { text: '54%', tone: 'red' },
      { text: ' 的人   宁愿受罪也要选贵的' },
    ],
  },

  // Scene 6 (1281..1583): Psychological Mechanism — Sunk Ledger Dial -> Reset to 0.00
  {
    start: 1286,
    end: 1358,
    segments: [
      { text: '大脑最怕的   不是将来' },
      { text: '吃亏', tone: 'gold' },
    ],
  },
  {
    start: 1364,
    end: 1444,
    segments: [
      { text: '是亲口承认   自己以前' },
      { text: '看错了人', tone: 'red' },
    ],
  },
  {
    start: 1450,
    end: 1518,
    segments: [
      { text: '为了证明当初没错   你赌上' },
      { text: '更多未来', tone: 'red' },
    ],
  },
  {
    start: 1528,
    end: 1580,
    segments: [
      { text: '你舍不得的   只是' },
      { text: '不甘心的自己', tone: 'gold' },
    ],
  },

  // Scene 7A (1584..1750): Brief prompt, then hides while 3 clean glass self-check questions shine!
  {
    start: 1586,
    end: 1632,
    segments: [
      { text: '下次再纠结   只问自己' },
      { text: '三句话', tone: 'gold' },
    ],
  },
  // Scene 7B (1751..1846): HIDDEN so golden dawn waterline & "今天，就是你余生的第一天" breathe!

  // Scene 8 (1847..1945): Sober Boundary — Distinguish Quitting vs Smart Cut-Loss
  {
    start: 1850,
    end: 1942,
    segments: [
      { text: '止损不是' },
      { text: '逃避困难', tone: 'gold' },
      { text: '   而是拒绝给错误加码' },
    ],
  },

  // Scene 9 (1946..2069): Quiet Monumental Finale — Anchor Sleeping Beneath Dawn Sea
  {
    start: 1962,
    end: 2058,
    segments: [
      { text: '及时止损   是最顶级的' },
      { text: '清醒', tone: 'gold' },
    ],
  },
];

export const EP03_CITATIONS: CitationCue[] = [
  {
    start: 815,
    end: 1043,
    text: 'Sunk Cost Fallacy · Hal R. Arkes & Catherine Blumer（1985）, OBHDP',
  },
  {
    start: 1044,
    end: 1280,
    text: '经典滑雪票实验 · Arkes & Blumer（1985）· 33/61 人（54%）宁选更贵却更差的旅程',
  },
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 03 scenes, cards, labels, subtitles & citations
 */
export const EP03_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案',
      '富兰克林效应聚光灯效应沉没成本效应宜家效应禁果效应',
      '明知是错的为什么还是放不下',
      '烂关系舍不得分烂工作熬了三年明明越来越痛却死活不敢放手',
      '熬了三年的错工作早就不爱的烂关系难看到极点的烂电影',
      '熬过的夜流过的泪花掉的钱像一只沉锚把你拖进无底深海',
      '你总觉得现在离开以前全白费了可真正拖垮你的是死攥不放',
      '已经付出这么多现在放手岂不是全白费了',
      '松开沉锚的那一秒你才开始往上浮',
      '过去的已经沉了别再搭上未来',
      '这叫沉没成本效应花掉的时间和钱早就回不来了',
      '过去投入无底损耗',
      '已经付出的永远拿不回来继续硬撑只会越亏越惨止损不是认输是救下未来',
      '年心理学经典滑雪票实验两张票都不能退便宜那张明明更好玩可的人宁愿受罪也要选贵的',
      '不可退改同周末密歇根威斯康星更贵体验更差更便宜体验更好宁选更贵却更差的旅程',
      '花得更多花得更少宁愿少开心也要给高价买单',
      '大脑最怕的不是将来吃亏是亲口承认自己以前看错了人为了证明当初没错你赌上更多未来你舍不得的只是不甘心的自己',
      '沉没账本已投入的过去剩下的未来损失厌恶锁定一键归零清零重来面向未来三年青春投入心血情绪尊严天',
      '归零止损清醒三问下次再纠结只问自己三句话',
      '如果今天重新开始我还会选它吗不选立刻停',
      '我留下来是因为未来还是因为不甘不甘是陷阱',
      '把过去当成学费今天就是起点清零轻装走',
      '今天就是你余生的第一天',
      '止损不是逃避困难而是拒绝给错误加码',
      '遇到一点困难就逃避半途而废看清方向错了仍果断撤离顶级清醒',
      '别用余生为过去买单及时止损是最顶级的清醒',
      '，。！？：；“”‘’（）·◆—…✓×✦◈❖◇✧⚓%$→+-',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    ].join('')
  )
).join('');
