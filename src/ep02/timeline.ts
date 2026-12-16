import { CitationCue, SubtitleCue } from '../timeline';

export const EP02_FPS = 30;
export const EP02_WIDTH = 1920;
export const EP02_HEIGHT = 1080;
export const EP02_DURATION_IN_FRAMES = 2070; // 69.00s exact 1:1 lock to ep4_classic_drop beat grid!

// Exact Drop at 18.15s (frame 545), BPM ≈ 133.33 => 13.5 frames/beat
export const EP02_DROP_FRAME = 545;
export const EP02_FRAMES_PER_BEAT = 13.5;

export function ep02BeatPulse(frame: number): number {
  if (frame < EP02_DROP_FRAME) return 0;
  const phase = ((frame - EP02_DROP_FRAME) % EP02_FRAMES_PER_BEAT) / EP02_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.2);
}

/**
 * High-Impact Mobile-First Subtitles (66px Bold Noto Serif SC!)
 * Short, razor-sharp 4–12 char punches synced directly to the benchmark cadence.
 */
export const EP02_SUBTITLES: SubtitleCue[] = [
  // Scene 1 (0..119): 3D Spinning Black-Gold Card Deck
  {
    start: 22,
    end: 116,
    segments: [{ text: '你将要解开：' }],
  },
  // Scene 2A (120..269): Electric Gaze Arc & Blinding Spotlight
  {
    start: 124,
    end: 178,
    segments: [
      { text: '专治动不动就' },
      { text: '社死内耗', tone: 'gold' },
      { text: '的人' },
    ],
  },
  {
    start: 182,
    end: 224,
    segments: [
      { text: '走路绊一下  说话' },
      { text: '卡个壳', tone: 'gold' },
    ],
  },
  {
    start: 228,
    end: 268,
    segments: [
      { text: '你觉得全场目光都' },
      { text: '锁死了你', tone: 'red' },
    ],
  },
  // Scene 2B (270..419): 3 Laser X-Slashed Glowing Archways
  {
    start: 274,
    end: 320,
    segments: [
      { text: '回家躺床上  反复' },
      { text: '公开处刑', tone: 'red' },
    ],
  },
  {
    start: 324,
    end: 370,
    segments: [
      { text: '凌晨三点  还在复盘' },
      { text: '那句话', tone: 'gold' },
    ],
  },
  {
    start: 374,
    end: 418,
    segments: [
      { text: '恨不得立刻  原地' },
      { text: '消失', tone: 'red' },
    ],
  },
  // Scene 2C (420..544): Horizon Crack Buildup into Nuclear Drop
  {
    start: 424,
    end: 482,
    segments: [
      { text: '你以为自己站在全场 ' },
      { text: 'C 位', tone: 'gold' },
    ],
  },
  {
    start: 486,
    end: 540,
    segments: [
      { text: '把镜头拉远' },
      { text: '十倍', tone: 'gold' },
      { text: '  看清真相' },
    ],
  },
  // Scene 3A (545..679): DROP! Ocean of 15 Towering Self-Spotlights
  {
    start: 548,
    end: 612,
    segments: [
      { text: '每个人头顶  都罩着' },
      { text: '自己的灯', tone: 'gold' },
    ],
  },
  // Scene 3B (680..814): HIDDEN so 132px molten gold "根本没人看你 / 大家都在演自己" owns 100% focus!
  // Scene 4 (815..1043): Law Reveal + 3 Fiery Molten-Gold Bullets
  {
    start: 818,
    end: 874,
    segments: [
      { text: '这叫 ' },
      { text: '聚光灯效应', tone: 'gold' },
    ],
  },
  {
    start: 878,
    end: 954,
    segments: [
      { text: '大脑高估了别人对你的' },
      { text: '关注', tone: 'gold' },
    ],
  },
  {
    start: 960,
    end: 1039,
    segments: [
      { text: '你演的独角戏  台下' },
      { text: '没人买票', tone: 'gold' },
    ],
  },
  // Scene 5 (1044..1199): Cornell 2000 Neon Card + 46% ⚡ 23% Lightning Split
  {
    start: 1047,
    end: 1116,
    segments: [
      { text: '2000 年 康奈尔大学 ' },
      { text: 'T 恤实验', tone: 'gold' },
    ],
  },
  {
    start: 1121,
    end: 1196,
    segments: [
      { text: '以为一半人看见  实际只有 ' },
      { text: '23%', tone: 'gold' },
    ],
  },
  // Scene 6 (1200..1583): Giant Sculpted Head + Lightning Shattering Anxiety!
  {
    start: 1204,
    end: 1260,
    segments: [
      { text: '你脑子里  全是' },
      { text: '第一视角', tone: 'gold' },
    ],
  },
  {
    start: 1265,
    end: 1314,
    segments: [
      { text: '把一秒尴尬  放大成' },
      { text: '世纪灾难', tone: 'red' },
    ],
  },
  {
    start: 1320,
    end: 1378,
    segments: [
      { text: '可每个路人  都在演' },
      { text: '自己的戏', tone: 'gold' },
    ],
  },
  {
    start: 1384,
    end: 1438,
    segments: [
      { text: '你在别人眼里  不过' },
      { text: '一帧背景', tone: 'gold' },
    ],
  },
  {
    start: 1444,
    end: 1506,
    segments: [
      { text: '你的焦虑  九成是' },
      { text: '自导自演', tone: 'gold' },
    ],
  },
  {
    start: 1512,
    end: 1580,
    segments: [
      { text: '关掉脑内大戏  瞬间' },
      { text: '浑身轻松', tone: 'gold' },
    ],
  },
  // Scene 7A (1584..1744): Brief intro then hides while 3 huge fiery golden bars slam in
  {
    start: 1586,
    end: 1632,
    segments: [
      { text: '下次再内耗  默念这' },
      { text: '三句话', tone: 'gold' },
    ],
  },
  // Scene 7B (1745..1846): HIDDEN so blazing portal & "关掉头顶聚光灯 / 世界瞬间宽敞了" shine!
  // Scene 8 (1847..1945): Blazing Boundary Laser Slash
  {
    start: 1850,
    end: 1942,
    segments: [
      { text: '松弛不是摆烂  ' },
      { text: '不打扰别人', tone: 'gold' },
      { text: '最自在' },
    ],
  },
  // Scene 9 (1946..2069): Epic Twin Silhouette Golden Horizon Finale
  {
    start: 1960,
    end: 2056,
    segments: [
      { text: '关掉聚光灯   ' },
      { text: '大胆做自己', tone: 'gold' },
    ],
  },
];

export const EP02_CITATIONS: CitationCue[] = [
  {
    start: 815,
    end: 1043,
    text: 'Spotlight Effect · Gilovich, Medvec & Savitsky（2000）, JPSP',
  },
  {
    start: 1044,
    end: 1199,
    text: '康奈尔大学 T 恤实验 · Gilovich, Medvec & Savitsky（2000）· 46% vs 23%',
  },
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL reworked Episode 02 scenes, subtitles & citations
 */
export const EP02_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案你将要解开富兰克林效应以谢代歉聚光灯效应留面子效应蔡格尼克效应',
      '专治动不动就社死内耗的人走路绊一下说话卡个壳你觉得全场目光都锁死了你全世界都在笑我',
      '回家躺床上反复公开处刑凌晨三点还在复盘那句话恨不得立刻原地消失绊了一跤说错句话',
      '你以为自己站在全场位焦点把镜头拉远十倍看清真相',
      '每个人头顶都罩着自己的灯刘海乱了吗讲错没晚上吃什么痘好明显老板啥意思',
      '根本没人看你大家都在演自己',
      '这叫聚光灯效应大脑高估了别人对你的关注你演的独角戏台下没人买票',
      '放大自己尴尬高估别人目光',
      '年康奈尔大学恤实验以为一半人看见实际只有被看见实际注意到的直接腰斩一半',
      '你脑子里全是第一视角把一秒尴尬放大成世纪灾难可每个路人都在演自己的戏',
      '你在别人眼里不过一帧背景我好丢人全世界都在看我根本没人在意你的焦虑九成是自导自演关掉脑内大戏瞬间浑身轻松',
      '下次再内耗默念这三句话你记得别人上周穿啥吗早忘了尴尬只占别人记忆秒归零大方自嘲一句立刻破冰松弛拿捏',
      '关掉头顶聚光灯世界瞬间宽敞了',
      '松弛不是摆烂不打扰别人最自在公共外放摆烂没底线影响他人这叫真社死守住边界放心做自己',
      '人生没有那么多观众关掉聚光灯大胆做自己',
      '，。！？：；“”‘’（）·◆—…✓✦◈❖◇✧%',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    ].join('')
  )
).join('');
