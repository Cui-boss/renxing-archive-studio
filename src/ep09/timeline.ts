import { SubtitleCue } from '../timeline';

export const EP09_FPS = 30;
export const EP09_WIDTH = 1920;
export const EP09_HEIGHT = 1080;
export const EP09_DURATION_IN_FRAMES = 1541; // Exact 51.37s compact cut synced 1:1 to midnight_plucked_trap!

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP09_DROP_FRAME = 500;
export const EP09_FRAMES_PER_BEAT = 12;

export function ep09BeatPulse(frame: number): number {
  if (frame < EP09_DROP_FRAME) return 0;
  const phase = ((frame - EP09_DROP_FRAME) % EP09_FRAMES_PER_BEAT) / EP09_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 09 《阿伦森效应 (ARONSON EFFECT)》 — 50s Compact Universal Everyday Remake!
 * BRIGHT DAYLIGHT EDITORIAL CHARACTER-STORY EDITION (71%+ Pure 9/10 Universal Stories!)
 *
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO OFFICE TROPES + ZERO LECTURE CARDS:
 *  - Mode B (100% HIDDEN bottom subtitles):
 *      • Scene 0 (f0..f83, 0.00s - 2.80s): Pure sculpted editorial typography hook ("99次 vs 第100次")
 *      • Scene 1 (f84..f183, 2.80s - 6.13s): Bright morning 5-card draw ritual & hero plaque
 *      • Scene 3B (f628..f745, 20.93s - 24.83s): Monumental law naming 《阿伦森效应》 + 1965 proof strip
 *      • Scene 6B (f1362..f1474, 45.40s - 49.15s): Sunset terrace mug clink & closing aphorism
 *      • Scene 7 (f1475..f1540, 49.17s - 51.37s): Exact 2.20s pause-to-read archive card (ZERO fade-out!)
 *  - Mode A (Crisp 66px bright-mode bottom subtitles):
 *      • Scene 2 (f184..f499, 6.13s - 16.63s): Sunlit home doorway — 99 days bringing hot breakfast to
 *          neighbor/friend -> Day 100 fever empty-handed -> instant cold backlash!
 *      • Scene 3A (f500..f627, 16.67s - 20.90s): EXACT DROP! -20 crimson cliff vs +25 honey-gold climb
 *      • Scene 4 (f746..f988, 24.87s - 32.97s): Post-rain neighborhood courtyard — strict quiet elder
 *          Uncle Zhou hands a glowing golden tangerine candy!
 *      • Scene 5 (f989..f1231, 33.00s - 41.03s): Cozy living room — pouring 100% overflowing teacup ->
 *          half a year later returning to normal pace gets misread as cooling off!
 *      • Scene 6A (f1232..f1361, 41.07s - 45.37s): EXACT 41.05s BREAKTHROUGH! Golden rewind doorway
 *          gentle 70% boundary -> rainy evening voluntary umbrella & hot drink -> sincere gratitude!
 */
export const EP09_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83): 100% HIDDEN! Pure editorial kinetic typography hook!
  // Scene 1 (84..183): 100% HIDDEN! Bright Morning 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..345, 6.13s - 11.50s): Sunlit Apartment Doorway — 99 Days Bringing Hot Breakfast!
  {
    start: 192,
    end: 260,
    segments: [
      { text: '小林连续三个月   顺手帮邻居朋友' },
      { text: '带热早点', tone: 'gold' },
    ],
  },
  {
    start: 266,
    end: 340,
    segments: [
      { text: '起初对方满脸感激   久了却当成' },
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
      { text: '对方脸色一沉   瞬间翻脸怪他' },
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

  // Scene 3B (628..745): 100% HIDDEN! Monumental Law Naming 《阿伦森效应》 + 1965 Proof Strip!

  // Scene 4 (746..988, 24.87s - 32.97s): Post-Rain Courtyard — Strict Quiet Elder's Tangerine Candy!
  {
    start: 756,
    end: 856,
    segments: [
      { text: '反观平时严肃话不多、甚至' },
      { text: '有点严厉', tone: 'red' },
      { text: '的长辈' },
    ],
  },
  {
    start: 862,
    end: 980,
    segments: [
      { text: '偶尔认真夸你一句   ' },
      { text: '顺手递颗糖', tone: 'gold' },
      { text: '   你却记了好几年' },
    ],
  },

  // Scene 5 (989..1231, 33.00s - 41.03s): Living Room — Pouring 100% Overflowing Teacup -> Normal Pace!
  {
    start: 998,
    end: 1104,
    segments: [
      { text: '恋爱和相处也一样   一开始把热情' },
      { text: '透支到满分', tone: 'red' },
    ],
  },
  {
    start: 1110,
    end: 1222,
    segments: [
      { text: '往后哪怕只是回归正常   在对方眼里也是' },
      { text: '变冷淡', tone: 'red' },
    ],
  },

  // Scene 6A (1232..1361, 41.07s - 45.37s): EXACT 41.05s BREAKTHROUGH! Golden Rewind Story Reversal!
  {
    start: 1238,
    end: 1294,
    segments: [
      { text: '聪明的好   先守住温和底线   ' },
      { text: '不透支满分', tone: 'gold' },
    ],
  },
  {
    start: 1298,
    end: 1356,
    segments: [
      { text: '等对方真正犯难时再搭把手   才会被' },
      { text: '真心珍惜', tone: 'gold' },
    ],
  },

  // Scene 6B (1362..1474): 100% HIDDEN! Sunset Courtyard Mug Clink & Sculpted Closing Aphorism!
  // Scene 7 (1475..1540): 100% HIDDEN! Exact 2.20s Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 09 scenes, hook, 5-card deck,
 * doorway story, Drop curves, Law Naming + 1965 proof strip, post-rain courtyard candy story,
 * living-room overflowing teacup, golden rewind reversal, sunset finale, subtitles,
 * and final 2.20s pause-to-read archival card.
 */
export const EP09_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡人性落差测试你帮了他次唯独没帮反直觉人性真相为什么他反而更恨你',
      '宜家效应踢猫效应眼镜蛇效应旁观者效应阿伦森效应',
      '小林连续三个月顺手帮邻居朋友带热早点起初对方满脸感激久了却当成理所当然',
      '天发烧空手直到他实在没顾上买脸色一沉瞬间翻脸怪他变小气了室',
      '人性衡量好感从不看付出的绝对总量只看相比昨天你是变暖了还是变冷了',
      '分高开低走先抑后扬落差增量社会心理学经典定律好感随递增而升温因递减而瞬间结冰',
      '经典实验实证先冷后暖最高先暖后冷垫底',
      '反观平时严肃话不多甚至有点严厉的长辈偶尔认真夸你一句顺手递颗糖你却记了好几年',
      '恋爱和相处也一样一开始把热情透支到满分往后哪怕只是回归正常在对方眼里也是变冷淡半年后',
      '聪明的好先守住温和底线不透支满分等对方真正犯难时再搭把手才会被真心珍惜',
      '别在一开始就把所有的好透支殆尽好关系是在时间里一点点升温',
      '档案注脚可暂停阅读核心原理学术出处',
      '社会心理学中的得失吸引力理论揭示人们对他人好感的增减并不取决于善意的绝对总量而是高度敏感于变化的增量方向',
      '一开始透支满分随后略有回落易被感知为冷落与背叛相反守住温和底线并随相处逐渐升温反而能赢得最高尊重与持久好感',
      '经典评价实验好感度量表先贬后褒组好感均值高于全程褒奖组先褒后贬组跌至甚至低于全程冷淡组',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✦◈❖◇→←↑↓%+=@/-.,()|｜0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
