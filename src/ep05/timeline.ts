import { CitationCue, SubtitleCue } from '../timeline';

export const EP05_FPS = 30;
export const EP05_WIDTH = 1920;
export const EP05_HEIGHT = 1080;
export const EP05_DURATION_IN_FRAMES = 2130; // 71.00s exact 1:1 lock to midnight_plucked_trap (0..71s)

// Exact musical landmarks measured from assets/bgm/midnight_plucked_trap.mp3:
// - 0.00s - 2.77s (f0..82):    2.7s Pain-Point Hook (cold sealed box rejected)
// - 2.77s - 6.13s (f83..183):  Black-Gold 5-Card Draw Ritual (accent 2.8s -> 6.1s)
// - 6.13s - 16.63s (f184..499): Sealed 100% Rejection -> Lonely Plucked Breakdown (90% Open Socket)
// - 16.65s (f500):             HUGE TRAP DROP (rms=0.589) -> Final Golden Gear Locks & Ignites!
// - 24.85s (f746):             Strong Accent -> Law Naming + Harvard Box Experiment (+63%)
// - 32.95s (f989):             Strong Accent -> Psychological Mechanism (Critic vs Co-Creator)
// - 41.05s (f1232):            Strong Accent -> Practical Applications (Workplace 10% + Relationship)
// - 49.00s (f1470):            Minimal Clockwork Piano Breakdown -> Sober Boundary
// - 57.00s (f1710):            Escapement Tension + 63.2s Snare Roll Build
// - 65.25s (f1958):            Warm Bass Resolution -> Monumental Closing Aphorism
export const EP05_DROP_FRAME = 500; // 16.65s
export const EP05_FINALE_DROP_FRAME = 1958; // 65.25s
// 150 BPM half-time trap feel => 75 BPM main pulse = 24 frames/beat (12 frames half-beat)
export const EP05_FRAMES_PER_BEAT = 12;

export function ep05BeatPulse(frame: number): number {
  if (frame < EP05_DROP_FRAME) return 0;
  // During the quiet piano breakdown (f1470..1957), switch to softer half-speed clockwork pulse
  if (frame >= 1470 && frame < EP05_FINALE_DROP_FRAME) {
    const phase = ((frame - 1470) % 24) / 24;
    return Math.exp(-phase * 5.8) * 0.45;
  }
  const base = frame >= EP05_FINALE_DROP_FRAME ? EP05_FINALE_DROP_FRAME : EP05_DROP_FRAME;
  const phase = ((frame - base) % EP05_FRAMES_PER_BEAT) / EP05_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 05 《宜家效应 (IKEA EFFECT)》 Subtitles
 * STRICT "ONE-TRACK READING" (绝对单轨阅读 · 文画一体) ARCHITECTURE:
 *  - Bottom subtitles ONLY appear in pure visual acting / physical metaphor scenes:
 *      Scene 0 (2.7s Hook), Scene 2 (Cold Rejection -> 90% Socket),
 *      Scene 5 (Critic vs Co-Creator), Scene 8A (Macro Escapement Build).
 *  - During ALL diegetic typography scenes (Scene 1 Cards & Reveal, Scene 3 Drop Ignition,
 *    Scene 4 Naming & Harvard +63% Experiment, Scene 6 Workplace & Relationship,
 *    Scene 7 Sober Boundary, Scene 8B Closing Aphorism), bottom subtitles are 100% HIDDEN!
 */
export const EP05_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..82): 2.7s Cold Hook — Sealed 100% Dossier Slid Back Across Table
  {
    start: 6,
    end: 78,
    segments: [
      { text: '熬夜做完的完美方案   为什么' },
      { text: '总被一口否决', tone: 'red' },
      { text: '？' },
    ],
  },

  // Scene 1 (83..183): 100% HIDDEN! 5-Card Draw & Horizontal Reveal Plaque own 100% eye focus.

  // Scene 2A (184..335): Pure Visual Drama — Pristine 100% Sealed Steel Cube Pushed Away
  {
    start: 192,
    end: 262,
    segments: [
      { text: '你交出 ' },
      { text: '100% 完美', tone: 'gold' },
      { text: ' 的成品' },
    ],
  },
  {
    start: 268,
    end: 330,
    segments: [
      { text: '对方却面无表情   随手' },
      { text: '挑刺打回', tone: 'red' },
    ],
  },

  // Scene 2B (336..499): Lonely Plucked Guitar Breakdown — 90% Clockwork Matrix Missing ONE Gear!
  {
    start: 344,
    end: 416,
    segments: [
      { text: '这一次   故意留出 ' },
      { text: '10% 空白', tone: 'gold' },
    ],
  },
  {
    start: 424,
    end: 492,
    segments: [
      { text: '请他亲手   嵌下' },
      { text: '最后一枚齿轮', tone: 'gold' },
    ],
  },

  // Scene 3 (500..745): 100% HIDDEN! Diegetic typography glows directly over the igniting clockwork & blueprint!
  // Scene 4 (746..988): 100% HIDDEN! Law title & Harvard +63% box comparison live cleanly inside the stage!

  // Scene 5A (989..1108): Pure Physical Metaphor — Cold Sealed Glass Box Under Red Critic Reticle
  {
    start: 996,
    end: 1048,
    segments: [
      { text: '别人的完美成品   像块' },
      { text: '挑刺的靶子', tone: 'red' },
    ],
  },
  {
    start: 1054,
    end: 1104,
    segments: [
      { text: '没花过心思   否定起来' },
      { text: '毫无负担', tone: 'red' },
    ],
  },

  // Scene 5B (1109..1231): Pure Physical Metaphor — Golden Pen Stroke Connects Creator & Blueprint
  {
    start: 1116,
    end: 1170,
    segments: [
      { text: '可只要他亲手   拧上一颗' },
      { text: '螺丝', tone: 'gold' },
    ],
  },
  {
    start: 1176,
    end: 1226,
    segments: [
      { text: '再否定方案   就等于' },
      { text: '否定他自己', tone: 'gold' },
    ],
  },

  // Scene 6 (1232..1469): 100% HIDDEN! Single-focus diegetic workplace knob & interlocking gears!
  // Scene 7 (1470..1709): 100% HIDDEN! Ultra-clean editorial boundary contrast!

  // Scene 8A (1710..1957): Macro Golden Escapement Locking Tooth by Tooth -> Snare Build
  {
    start: 1722,
    end: 1818,
    segments: [
      { text: '90% 的底气   ' },
      { text: '自己悄悄打好', tone: 'gold' },
    ],
  },
  {
    start: 1826,
    end: 1936,
    segments: [
      { text: '最后 10% 的光   留给对方' },
      { text: '亲手点亮', tone: 'gold' },
    ],
  },

  // Scene 8B (1958..2129): 100% HIDDEN! Monumental two-line closing aphorism owns the serene finale!
];

export const EP05_CITATIONS: CitationCue[] = [
  {
    start: 746,
    end: 988,
    text: 'Norton, Mochon & Ariely（2012）· Journal of Consumer Psychology · 哈佛商学院经典收纳盒实验',
  },
  {
    start: 989,
    end: 1231,
    text: '心理机制 · 劳动投入溢价（Labor Leads to Love）与心理所有权效应',
  },
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 05 scenes, cards, labels, subtitles & citations.
 */
export const EP05_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案',
      '富兰克林效应聚光灯效应沉没成本效应电梯地铁理论宜家效应留面子效应',
      '熬夜做完的完美方案为什么总被一口否决',
      '你交出完美的成品对方却面无表情随手挑刺打回',
      '这一次故意留出空白请他亲手嵌下最后一枚齿轮',
      '让他亲手改一笔他就开始拼命帮你保过',
      '不是方案变好了而是里面有了他的心血',
      '这叫宜家效应',
      '哈佛商学院收纳盒实验现成成品亲手组装愿意多付溢价',
      '别人的完美成品像块挑刺的靶子没花过心思否定起来毫无负担',
      '可只要他亲手拧上一颗螺丝再否定方案就等于否定他自己',
      '评审者共创者',
      '职场汇报留空白请他定调亲密关系别独自全包圆邀他共同完成',
      '甩半成品把麻烦扔给对方托底九成留一成体面参与',
      '的底气自己悄悄打好最后的光留给对方亲手点亮',
      '让人深爱的从来不是完美本身而是他亲手参与过的痕迹',
      '经典实验心理机制劳动投入溢价与所有权',
      '，。！？：；“”‘’（）·◆—…✓×✦◈❖◇⚙→←↑↓%$0123456789+.-',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
