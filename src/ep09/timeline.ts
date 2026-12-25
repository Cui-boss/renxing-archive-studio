import { SubtitleCue } from '../timeline';

export const EP09_FPS = 30;
export const EP09_WIDTH = 1920;
export const EP09_HEIGHT = 1080;
export const EP09_DURATION_IN_FRAMES = 2094; // Exact 69.80s synced 1:1 to midnight_plucked_trap

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP09_DROP_FRAME = 500;
export const EP09_FRAMES_PER_BEAT = 12;

export function ep09BeatPulse(frame: number): number {
  if (frame < EP09_DROP_FRAME) return 0;
  const phase = ((frame - EP09_DROP_FRAME) % EP09_FRAMES_PER_BEAT) / EP09_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 09 《阿伦森效应 (ARONSON EFFECT)》 Subtitles
 * BRIGHT DAYLIGHT EDITORIAL CHARACTER-STORY EDITION
 *
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO MID-VIDEO CITATIONS:
 *  - Mode B (100% HIDDEN bottom subtitles):
 *      • Scene 0 (f0..f83): Pure sculpted editorial typography hook ("99次 vs 第100次")
 *      • Scene 1 (f84..f183): Bright morning 5-card draw ritual & hero plaque
 *      • Scene 3B (f628..f745): Monumental bright law naming 《阿伦森效应》
 *      • Scene 4A (f746..f909): Classic 1965 Gain-Loss 4-bar proof (+7.67 vs +6.42 vs +2.52 vs +0.87)
 *      • Scene 6 (f1500..f1784): Two practical everyday playbooks (Workplace & Intimate Relationships)
 *      • Scene 7 (f1785..f2027): Sunset terrace mug clink & sculpted closing aphorism
 *      • Scene 8 (f2028..f2093): Exact 2.20s pause-to-read archive card (ZERO fade-out!)
 *  - Mode A (Crisp 66px bright-mode bottom subtitles):
 *      • Scene 2 (f184..f499): Sunlit office pantry 99 days of hot soy milk vs Day 100 fever empty-handed
 *      • Scene 3A (f500..f627): Exact DROP! -20 cliff drop vs +25 golden climb visual warmth curves
 *      • Scene 4B (f910..f1086): Post-rain sunlit corridor — Senior Zhou's praise & golden tangerine candy
 *      • Scene 5 (f1087..f1499): Living room overflowing teacup -> 41.05s golden rewind 70% boundary & timely help
 */
export const EP09_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83): 100% HIDDEN! Pure editorial kinetic typography hook!
  // Scene 1 (84..183): 100% HIDDEN! Bright Morning 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..345, 6.13s - 11.50s): Sunlit Office — 99 Days of Bringing Hot Soy Milk
  {
    start: 192,
    end: 260,
    segments: [
      { text: '小林连续三个月   顺手帮同事' },
      { text: '带热早餐', tone: 'gold' },
    ],
  },
  {
    start: 266,
    end: 340,
    segments: [
      { text: '起初人人夸他热心   久了却成了' },
      { text: '理所当然', tone: 'gold' },
    ],
  },

  // Scene 2B (346..499, 11.53s - 16.63s): Day 100 — Fever, Empty-Handed, Instant Backlash!
  {
    start: 354,
    end: 416,
    segments: [
      { text: '直到' },
      { text: '第 100 天', tone: 'red' },
      { text: '   他发烧实在没顾上买' },
    ],
  },
  {
    start: 422,
    end: 494,
    segments: [
      { text: '同事脸色一沉   瞬间抱怨他' },
      { text: '“变小气了”', tone: 'red' },
    ],
  },

  // Scene 3A (500..627, 16.67s - 20.90s): EXACT DROP! Warmth Gradient Mechanism (-20 vs +25)
  {
    start: 508,
    end: 564,
    segments: [
      { text: '人性衡量好感   从不看付出的' },
      { text: '绝对总量', tone: 'red' },
    ],
  },
  {
    start: 570,
    end: 622,
    segments: [
      { text: '只看相比昨天   你是' },
      { text: '变暖了', tone: 'gold' },
      { text: '，还是' },
      { text: '变冷了', tone: 'red' },
    ],
  },

  // Scene 3B (628..745): 100% HIDDEN! Monumental Bright Law Naming 《阿伦森效应》!
  // Scene 4A (746..909): 100% HIDDEN! 1965 Classic Gain-Loss Experiment 4-Bar Proof!

  // Scene 4B (910..1086, 30.33s - 36.20s): Post-Rain Sunlit Corridor — Senior Zhou's Tangerine Candy!
  {
    start: 918,
    end: 982,
    segments: [
      { text: '反观平时话不多、' },
      { text: '略显严厉', tone: 'red' },
      { text: '的前辈' },
    ],
  },
  {
    start: 988,
    end: 1080,
    segments: [
      { text: '偶尔认真夸你一句   ' },
      { text: '递来一颗糖', tone: 'gold' },
      { text: '   你却记了好几年' },
    ],
  },

  // Scene 5A (1087..1231, 36.23s - 41.03s): Intimate Relationships — Pouring 100% Upfront!
  {
    start: 1095,
    end: 1160,
    segments: [
      { text: '感情里也是如此   一开始把热情' },
      { text: '透支到满分', tone: 'red' },
    ],
  },
  {
    start: 1166,
    end: 1226,
    segments: [
      { text: '往后哪怕只是回归正常   在对方眼里也是' },
      { text: '倒退', tone: 'red' },
    ],
  },

  // Scene 5B (1232..1365, 41.07s - 45.50s): EXACT 41.05s BREAKTHROUGH! Golden Rewind — 70% Warm Boundary!
  {
    start: 1240,
    end: 1298,
    segments: [
      { text: '真正聪明的好   从不一开始就' },
      { text: '透支到满分', tone: 'gold' },
    ],
  },
  {
    start: 1304,
    end: 1360,
    segments: [
      { text: '先守住温和清晰的底线   ' },
      { text: '留出三分余地', tone: 'gold' },
    ],
  },

  // Scene 5C (1366..1499, 45.53s - 49.97s): Timely Help in Late Afternoon — Sincere Gratitude!
  {
    start: 1374,
    end: 1434,
    segments: [
      { text: '等到对方真正犯难时   再' },
      { text: '主动搭把手', tone: 'gold' },
    ],
  },
  {
    start: 1440,
    end: 1494,
    segments: [
      { text: '每一次恰如其分的温暖   才会被' },
      { text: '真心珍惜', tone: 'gold' },
    ],
  },

  // Scene 6 (1500..1784): 100% HIDDEN! Two Clean Sunlit Practical Playbook Cards!
  // Scene 7 (1785..2027): 100% HIDDEN! Sunset Terrace Mug Clink & Sculpted Closing Aphorism!
  // Scene 8 (2028..2093): 100% HIDDEN! Exact 2.20s Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 09 scenes, typography hook,
 * 5-card deck, office story badges, Drop curves, 1965 proof chart, post-rain candy scene,
 * living-room teacup, golden rewind, practical playbooks, sunset finale, subtitles,
 * and final 2.20s pause-to-read archival card.
 */
export const EP09_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡人性落差测试你帮了他次唯独没帮反直觉人性真相为什么他反而更恨你',
      '宜家效应踢猫效应眼镜蛇效应旁观者效应阿伦森效应',
      '小林连续三个月顺手帮同事带热早餐起初人人夸他热心久了却成了理所当然',
      '天发烧空手直到他实在没顾上买同事脸色一沉瞬间抱怨他变小气了',
      '人性衡量好感从不看付出的绝对总量只看相比昨天你是变暖了还是变冷了',
      '分高开低走先抑后扬落差增量社会心理学经典定律好感随递增而升温因递减而瞬间结冰',
      '经典得失吸引力实验满分评价组好感均值先冷后暖先贬后褒全程满分一直夸奖一直冷淡全程批评先暖后冷高开低走',
      '最高好感垫底招恨先好后坏竟比一直冷漠更招人恨',
      '反观平时话不多略显严厉的前辈偶尔认真夸你一句递来一颗糖你却记了好几年',
      '感情里也是如此一开始把热情透支到满分往后哪怕只是回归正常在对方眼里也是倒退',
      '真正聪明的好从不一开始就透支到满分先守住温和清晰的底线留出三分余地',
      '等到对方真正犯难时再主动搭把手每一次恰如其分的温暖才会被真心珍惜',
      '职场社交七分底线三分惊喜一上来有求必应把帮忙熬成义务停一次就结仇',
      '温和设界关键时搭把手守住尊重每次出手都是加分好感跃升',
      '亲密关系细水长流由慢渐暖开局透支高开低走回归日常就被误解冷淡',
      '把偏爱和惊喜留给时间在相处里越处越暖好感持续递增初识默契相伴余生',
      '别在一开始就把所有的好透支殆尽好关系是在时间里一点点升温',
      '档案注脚可暂停阅读核心原理学术出处',
      '社会心理学中的得失吸引力理论揭示人们对他人好感的增减并不取决于善意的绝对总量而是高度敏感于变化的增量方向',
      '一开始透支满分随后略有回落易被感知为冷落与背叛相反守住温和底线并随相处逐渐升温反而能赢得最高尊重与持久好感',
      '经典评价实验好感度量表先贬后褒组好感均值高于全程褒奖组先褒后贬组跌至甚至低于全程冷淡组礼貌',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✦◈❖◇→←↑↓%+=@/-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
