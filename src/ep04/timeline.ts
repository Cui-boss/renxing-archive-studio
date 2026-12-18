import { CitationCue, SubtitleCue } from '../timeline';

export const EP04_FPS = 30;
export const EP04_WIDTH = 1920;
export const EP04_HEIGHT = 1080;
export const EP04_DURATION_IN_FRAMES = 2070; // 69.00s exact 1:1 lock to ep4_classic_drop

// Exact Drop at 18.15s (frame 545), BPM ≈ 133.33 => 13.5 frames/beat
export const EP04_DROP_FRAME = 545;
export const EP04_FRAMES_PER_BEAT = 13.5;

export function ep04BeatPulse(frame: number): number {
  if (frame < EP04_DROP_FRAME) return 0;
  const phase = ((frame - EP04_DROP_FRAME) % EP04_FRAMES_PER_BEAT) / EP04_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.4);
}

/**
 * Episode 04 《电梯地铁理论 (Elevator & Subway Theory)》 Subtitles
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) ARCHITECTURE:
 *  - Bottom subtitles ONLY appear during pure visual acting scenes (Scene 1 card scan, Scene 2 visual drama, Scene 5 physics wave).
 *  - During ALL diegetic typography scenes (Scene 1 hero plaque, Scene 3 Drop parting, Scene 4 law reveal,
 *    Scene 6 workplace/boundary, Scene 7 sober contrast, Scene 8 finale), bottom subtitles are 100% HIDDEN!
 *  - Viewer NEVER has to bounce eyes between on-screen copy and bottom subtitles!
 */
export const EP04_SUBTITLES: SubtitleCue[] = [
  // Scene 1 (0..119): Brief hook during 5-card scan, cleanly exits BEFORE f94 hero plaque!
  {
    start: 14,
    end: 86,
    segments: [
      { text: '明明看着挤满了人   为什么有人' },
      { text: '总能走进去', tone: 'gold' },
      { text: '？' },
    ],
  },

  // Scene 2A (120..269): Pure Cinema Acting — Elevator Opens -> Hesitant Step Back -> Door Closes (ZERO on-screen cards!)
  {
    start: 128,
    end: 192,
    segments: [
      { text: '电梯门开了   里面看着' },
      { text: '早就满了', tone: 'gold' },
    ],
  },
  {
    start: 198,
    end: 264,
    segments: [
      { text: '你探头试探   脚尖' },
      { text: '犹豫着缩回', tone: 'red' },
    ],
  },

  // Scene 2B (270..419): Pure Top-Down Subway Platform — Immovable Crowd (ZERO on-screen cards!)
  {
    start: 276,
    end: 344,
    segments: [
      { text: '车厢里的人   ' },
      { text: '纹丝不动', tone: 'red' },
    ],
  },
  {
    start: 350,
    end: 414,
    segments: [
      { text: '没人会为一个' },
      { text: '拿不定主意的人', tone: 'gold' },
      { text: '挪步' },
    ],
  },

  // Scene 2C (420..544): Door Seam Close-Up -> Posture Straightens -> Golden Riser (ZERO on-screen text!)
  {
    start: 426,
    end: 486,
    segments: [
      { text: '门又要开了   这一次   ' },
      { text: '别再试探', tone: 'gold' },
    ],
  },
  {
    start: 492,
    end: 540,
    segments: [
      { text: '眼神笃定   ' },
      { text: '直接往里走', tone: 'gold' },
    ],
  },

  // Scene 3 (545..814): 100% HIDDEN! Copy lives directly inside the parted golden corridor & open doors!
  // Scene 4 (815..1043): 100% HIDDEN! Law title & elasticity contrast live inside the expanding metallic frame!

  // Scene 5A (1044..1220): Pure Physics Wave Metaphor — Weak Hesitant Ripple vs. Rigid Wall
  {
    start: 1052,
    end: 1110,
    segments: [{ text: '不是这个世界有多冷漠' }],
  },
  {
    start: 1116,
    end: 1168,
    segments: [
      { text: '是你传递的信号   ' },
      { text: '太模糊', tone: 'red' },
    ],
  },
  {
    start: 1174,
    end: 1218,
    segments: [
      { text: '别人懒得替你决定   只能' },
      { text: '维持现状', tone: 'gold' },
    ],
  },

  // Scene 5B (1221..1395): Pure Physics Wave Metaphor — Resolute Golden Beam Softens the Wall!
  {
    start: 1226,
    end: 1278,
    segments: [
      { text: '可一旦你亮出   ' },
      { text: '不可动摇的意图', tone: 'gold' },
    ],
  },
  {
    start: 1288,
    end: 1342,
    segments: [
      { text: '大脑会本能避开摩擦   选择' },
      { text: '顺势配合', tone: 'gold' },
    ],
  },
  {
    start: 1348,
    end: 1392,
    segments: [
      { text: '你的笃定   就是' },
      { text: '最低的沟通成本', tone: 'gold' },
    ],
  },

  // Scene 6 (1396..1749): 100% HIDDEN! Single-focus diegetic typography over boardroom & boundary scenes!
  // Scene 7 (1750..1934): 100% HIDDEN! Minimalist architectural boundary contrast owns 100% focus!
  // Scene 8 (1935..2069): 100% HIDDEN! Monumental closing aphorism crowns the open golden corridor!
];

export const EP04_CITATIONS: CitationCue[] = [
  {
    start: 815,
    end: 1043,
    text: '经典社会心理学现象 · 现状维持偏见与非言语空间博弈',
  },
  {
    start: 1044,
    end: 1395,
    text: '心理机制 · 现状维持偏见（Status Quo Bias）与意图清晰度效应',
  },
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 04 scenes, cards, labels, subtitles & citations
 */
export const EP04_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案',
      '富兰克林效应聚光灯效应沉没成本效应电梯地铁理论留面子效应宜家效应',
      '明明看着挤满了人为什么有人总能走进去',
      '电梯门开了里面看着早就满了你探头试探脚尖犹豫着缩回',
      '车厢里的人纹丝不动没人会为一个拿不定主意的人挪步',
      '门又要开了这一次别再试探眼神笃定直接往里走',
      '你敢往前走人群自动为你让路',
      '世界其实是有弹性的许多看似封死的局一推就开了',
      '这叫电梯地铁理论',
      '怯懦试探世界向你收紧笃定迈步周遭为你让路满员假象弹性空间',
      '不是这个世界有多冷漠是你传递的信号太模糊别人懒得替你决定只能维持现状',
      '可一旦你亮出不可动摇的意图大脑会本能避开摩擦选择顺势配合你的笃定就是最低的沟通成本',
      '试探笃定群体静默',
      '机会面前你越怕配不上敢先迈步的人早已落座职场机会',
      '关系里你越客气退让越被压缩亮出底线世界才会尊重你人际边界',
      '蛮横硬挤无视他人的自我中心笃定入场目标清晰不卑不亢',
      '你若笃定向前世界自会为你让路',
      '经典社会心理学现象现状维持偏见与非言语空间博弈心理机制意图清晰度效应',
      '，。！？：；“”‘’（）·◆—…✓×✦◈❖◇→←↑↓%',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    ].join('')
  )
).join('');
