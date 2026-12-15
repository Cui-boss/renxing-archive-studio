export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_IN_FRAMES = 2070; // 69.00s matching Episode 4 BGM exactly

// Beat grid after Drop at 18.15s (frame 545), BPM ≈ 133.33 => 13.5 frames per beat
export const DROP_FRAME = 545;
export const FRAMES_PER_BEAT = 13.5;

/**
 * Returns a smooth 0..1 rhythmic pulse synced to the post-drop beat grid.
 * Used subtly for light breathing & dust shimmer (never harsh jitter).
 */
export function beatPulse(frame: number): number {
  if (frame < DROP_FRAME) return 0;
  const phase = ((frame - DROP_FRAME) % FRAMES_PER_BEAT) / FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.2);
}

/**
 * Smoothstep easing
 */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function easeOutBack(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

export interface SubtitleCue {
  start: number;
  end: number;
  segments: Array<{
    text: string;
    tone?: 'normal' | 'gold' | 'red';
  }>;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 24,
    end: 116,
    segments: [{ text: '你将要使用：' }],
  },
  {
    start: 124,
    end: 252,
    segments: [
      { text: '想拉近关系   你总拼命' },
      { text: '讨好', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 256,
    end: 326,
    segments: [
      { text: '可你掏心掏肺   换来的却是' },
      { text: '冷场', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 332,
    end: 386,
    segments: [
      { text: '付出越多   对方反而越' },
      { text: '疏远', tone: 'red' },
    ],
  },
  {
    start: 392,
    end: 540,
    segments: [
      { text: '换个招数   主动请他帮个' },
      { text: '小忙', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 548,
    end: 652,
    segments: [
      { text: '转头他却突然' },
      { text: '热络', tone: 'gold' },
      { text: '起来：' },
    ],
  },
  {
    start: 658,
    end: 733,
    segments: [
      { text: '不仅没嫌烦   态度直接' },
      { text: '升温', tone: 'gold' },
    ],
  },
  {
    start: 739,
    end: 811,
    segments: [
      { text: '关系破冰   直接原地' },
      { text: '拉近距离', tone: 'gold' },
    ],
  },
  {
    start: 817,
    end: 874,
    segments: [
      { text: '这叫' },
      { text: '富兰克林效应', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 876,
    end: 930,
    segments: [{ text: '想让人喜欢你   别急着讨好' }],
  },
  {
    start: 932,
    end: 1040,
    segments: [
      { text: '反而请他帮你一个' },
      { text: '小忙', tone: 'gold' },
    ],
  },
  {
    start: 1046,
    end: 1116,
    segments: [
      { text: '富兰克林靠借' },
      { text: '一本书', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 1121,
    end: 1197,
    segments: [
      { text: '直接把政敌   处成了' },
      { text: '挚友', tone: 'gold' },
    ],
  },
  {
    start: 1202,
    end: 1334,
    segments: [
      { text: '你一味讨好   他大脑本能' },
      { text: '戒备', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 1339,
    end: 1427,
    segments: [{ text: '嘴上说客气   心里早设防' }],
  },
  {
    start: 1432,
    end: 1580,
    segments: [
      { text: '可他一旦帮了你   大脑为了' },
      { text: '自洽', tone: 'gold' },
      { text: '：' },
    ],
  },
  {
    start: 1586,
    end: 1656,
    segments: [{ text: '人容易看轻   倒贴的好意' }],
  },
  {
    start: 1658,
    end: 1742,
    segments: [
      { text: '却极度珍视   自己' },
      { text: '付出过', tone: 'gold' },
      { text: '的人' },
    ],
  },
  {
    start: 1747,
    end: 1844,
    segments: [
      { text: '一次小帮忙   换来长期' },
      { text: '偏爱', tone: 'gold' },
    ],
  },
  {
    start: 1849,
    end: 1942,
    segments: [
      { text: '别提过分要求   ' },
      { text: '顺手小忙', tone: 'gold' },
      { text: '才最灵' },
    ],
  },
];

export interface CitationCue {
  start: number;
  end: number;
  text: string;
}

export const CITATIONS: CitationCue[] = [
  {
    start: 815,
    end: 1043,
    text: 'Ben Franklin Effect · 源自本杰明·富兰克林自传（1791），Jecker & Landy（1969）实验证实',
  },
  {
    start: 1044,
    end: 1199,
    text: '《富兰克林自传》· 1736 年宾夕法尼亚议会借书事件',
  },
];

/**
 * Exhaustive text corpus used across ALL scenes so Chrome preloads every single
 * unicode-range font subset before Frame 0 renders (100% eliminates tofu/missing glyphs).
 */
export const ALL_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律精选篇人性档案你将要使用富兰克林效应坎宁安定律以谢代歉抢先自曝弃评求策',
      '想拉近关系你总拼命讨好顺手帮你带了杯咖啡放你桌上了发送取消聊天对方正在输入',
      '可你掏心掏肺换来的却是冷场嗯谢谢最近比较忙改天吧越讨好越冷淡付出越多对方反而越疏远已读',
      '换个招数主动请他帮个小忙顺路能帮我带瓶水吗回头转你空格完成',
      '转头他却突然热络起来好啊没问题要冰的还是常温刚买好还多带了块小蛋糕不用转啦小事下次直接喊我就行你平时喝无糖的吗',
      '顺手的事以后常联系啊不仅没嫌烦态度直接升温关系破冰直接原地拉近距离',
      '主动找你聊天约你一起吃饭主动帮你说话把你当自己人已获好感升温中',
      '这叫富兰克林效应想让人喜欢你别急着讨好反而请他帮你一个小忙一味讨好付出请他帮个小忙',
      '源自本杰明自传年实验证实宾夕法尼亚议会借书事件靠借一本书直接把政敌处成了挚友能借阅您珍藏的那本书吗没问题这书我也很喜欢改天聊聊',
      '你一味讨好他大脑本能戒备无事献殷勤肯定有所图嘴上说客气心里早设防今天降温记得多穿点顺手点了杯奶茶放前台了有什么事随时叫我免打扰消息列表',
      '可他一旦帮了你大脑为了自洽我愿意帮他说明我喜欢他',
      '人容易看轻倒贴的好意却极度珍视自己付出过的人举手之劳算我一个我来帮你交给我吧顺路的事小意思一次小帮忙换来长期偏爱',
      '帮完你的忙他反倒更信任你了',
      '别提过分要求顺手小忙才最灵借钱扛大锅提无理要求拒绝拉黑及时致谢',
      '破冰别硬讨好请他帮个小忙关系自己升温',
      '，。！？：；“”‘’（）·◆—…✓',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    ].join('')
  )
).join('');
