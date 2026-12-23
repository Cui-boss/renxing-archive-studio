import { SubtitleCue } from '../timeline';

export const EP07_FPS = 30;
export const EP07_WIDTH = 1920;
export const EP07_HEIGHT = 1080;
export const EP07_DURATION_IN_FRAMES = 2094; // Exact 69.80s synced 1:1 to midnight_plucked_trap

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP07_DROP_FRAME = 500;
export const EP07_FRAMES_PER_BEAT = 12;

export function ep07BeatPulse(frame: number): number {
  if (frame < EP07_DROP_FRAME) return 0;
  const phase = ((frame - EP07_DROP_FRAME) % EP07_FRAMES_PER_BEAT) / EP07_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 07 《眼镜蛇效应 (COBRA EFFECT)》 Subtitles
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO MID-VIDEO CITATIONS:
 *  - Bottom subtitles ONLY appear during Mode A pure illustrated storytelling scenes
 *    (Scene 0 hook, Scene 2 Delhi market 3-act comedy, Scene 3A Drop cobra flood,
 *     Scene 4 contemporary 3-act comedy, Scene 6 golden rewind reversal).
 *  - During ALL Mode B diegetic typography scenes (Scene 1 5-card draw & hero plaque,
 *    Scene 3B law naming, Scene 5 incentive balance scale, Scene 7 sunlit finale,
 *    Scene 8 final 2.2s pause-to-read archive card), bottom subtitles are 100% HIDDEN!
 */
export const EP07_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83, 0.00s - 2.80s): 2.8s Bright Market Hook!
  {
    start: 6,
    end: 78,
    segments: [
      { text: '重金悬赏抓毒蛇   为什么满街蛇反而' },
      { text: '翻了倍', tone: 'red' },
      { text: '？' },
    ],
  },

  // Scene 1 (84..183): 100% HIDDEN! Bright 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..291, 6.13s - 9.70s): Sunlit Delhi Plaza — Governor posts bounty
  {
    start: 190,
    end: 238,
    segments: [{ text: '当年德里蛇患成灾' }],
  },
  {
    start: 244,
    end: 288,
    segments: [
      { text: '当局宣布   抓蛇就有' },
      { text: '重赏', tone: 'gold' },
    ],
  },

  // Scene 2B (292..375, 9.73s - 12.50s): Citizens trade snakes for gold coins
  {
    start: 298,
    end: 336,
    segments: [{ text: '起初街头毒蛇锐减' }],
  },
  {
    start: 342,
    end: 372,
    segments: [
      { text: '人人都夸   这招' },
      { text: '立竿见影', tone: 'gold' },
    ],
  },

  // Scene 2C (376..499, 12.53s - 16.63s): Secret sunlit courtyard cobra farm!
  {
    start: 382,
    end: 434,
    segments: [{ text: '直到有人算清一笔账' }],
  },
  {
    start: 440,
    end: 494,
    segments: [
      { text: '抓完就没钱赚   ' },
      { text: '不如自己养！', tone: 'red' },
    ],
  },

  // Scene 3A (500..627, 16.67s - 20.90s): EXACT DROP! Bounty cancelled -> cobras released!
  {
    start: 506,
    end: 562,
    segments: [
      { text: '当局发现真相   立刻' },
      { text: '取消悬赏', tone: 'red' },
    ],
  },
  {
    start: 568,
    end: 622,
    segments: [
      { text: '养蛇人两手一摊   ' },
      { text: '把蛇全放了！', tone: 'red' },
    ],
  },

  // Scene 3B (628..745): 100% HIDDEN! Monumental Bright Law Naming 《眼镜蛇效应》!

  // Scene 4A (746..909, 24.87s - 30.30s): Office Programmer — Bug-Fix Bonus
  {
    start: 754,
    end: 824,
    segments: [
      { text: '公司按修 Bug 数量   ' },
      { text: '发奖金', tone: 'gold' },
    ],
  },
  {
    start: 832,
    end: 904,
    segments: [
      { text: '员工就会先   ' },
      { text: '亲手制造 Bug', tone: 'red' },
    ],
  },

  // Scene 4B (910..1073, 30.33s - 35.77s): Living Room Child — Crying for Candy
  {
    start: 918,
    end: 988,
    segments: [{ text: '孩子一哭闹   就赶紧给糖哄' }],
  },
  {
    start: 996,
    end: 1068,
    segments: [
      { text: '你其实在训练他   ' },
      { text: '准点大哭', tone: 'red' },
    ],
  },

  // Scene 4C (1074..1231, 35.80s - 41.03s): Dining Table Couple — Cold War for Gifts
  {
    start: 1082,
    end: 1152,
    segments: [{ text: '每次冷战   都靠买礼物平息' }],
  },
  {
    start: 1160,
    end: 1226,
    segments: [
      { text: '发脾气就成了   ' },
      { text: '拿礼物的开关', tone: 'red' },
    ],
  },

  // Scene 5 (1232..1499): 100% HIDDEN! Brass & Coral Incentive Balance Scale (Mode B)!

  // Scene 6A (1500..1641, 50.00s - 54.70s): Bright Golden Rewind — Home Cooperative Praise
  {
    start: 1514,
    end: 1578,
    segments: [
      { text: '别在失控哭闹时   ' },
      { text: '急着给糖讨好', tone: 'red' },
    ],
  },
  {
    start: 1584,
    end: 1636,
    segments: [
      { text: '要在平静合作时   ' },
      { text: '给足偏爱', tone: 'gold' },
    ],
  },

  // Scene 6B (1642..1784, 54.73s - 59.47s): Bright Golden Rewind — Office Zero-Bug Stability Award
  {
    start: 1650,
    end: 1716,
    segments: [
      { text: '把规则改成   ' },
      { text: '奖励「零故障」', tone: 'gold' },
    ],
  },
  {
    start: 1722,
    end: 1780,
    segments: [
      { text: '奖励' },
      { text: '想要的结果', tone: 'gold' },
      { text: '   别奖励「救火」' },
    ],
  },

  // Scene 7 (1785..2027): 100% HIDDEN! Sunlit Courtyard Finale & Closing Aphorism!
  // Scene 8 (2028..2093): 100% HIDDEN! Final 2.2s Bright Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 07 scenes, signs, cards,
 * balance labels, subtitles, finale aphorism, and final 2.2s pause-to-read archive card.
 */
export const EP07_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡',
      '聚光灯效应电梯地铁理论宜家效应踢猫效应眼镜蛇效应',
      '抓一条蛇金币每条奖悬赏取消街头毒蛇数量',
      '重金悬赏抓毒蛇为什么满街蛇反而翻了倍',
      '当年德里蛇患成灾当局宣布抓蛇就有重赏起初街头毒蛇锐减人人都夸这招立竿见影',
      '直到有人算清一笔账抓完就没钱赚不如自己养',
      '当局发现真相立刻取消悬赏养蛇人两手一摊把蛇全放了',
      '经济学与心理学经典定律本想解决问题却在无意中奖励了问题',
      '职场规则修奖员工就会先亲手制造公司按数量发奖金零故障平稳运行稳定',
      '孩子一哭闹就赶紧给糖哄你其实在训练他准点大哭',
      '每次冷战都靠买礼物平息发脾气就成了拿礼物的开关',
      '奖励救火问题翻倍人永远不会按你的初衷行动只会按你的奖励机制行动',
      '只要解决麻烦比预防麻烦更划算麻烦就永远解决不完',
      '别在失控哭闹时急着给糖讨好要在平静合作时给足偏爱',
      '把规则改成奖励零故障奖励想要的结果别奖励救火',
      '好心的规则若没防住人性就会变成最荒诞的陷阱看懂奖励流向你就看懂了一半人心',
      '档案注脚可暂停阅读核心原理学术出处',
      '行为经济学中称为逆向激励当奖励或惩罚机制只针对消除表面问题而非真正想要的长远结果时',
      '理性趋利的人性会顺着规则钻空子主动制造更多问题来套利最终令局势事与愿违越治越糟',
      '德国经济学家正式命名以英属德里悬赏捕蛇反致蛇患失控的历史案例阐释逆向激励规律',
      '相关制度设计定律古德哈特定律当一项衡量指标本身变成考核目标时它就不再是好指标',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✦◈❖◇→←↑↓%+=¥-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
