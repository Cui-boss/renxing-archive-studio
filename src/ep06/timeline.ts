import { SubtitleCue } from '../timeline';

export const EP06_FPS = 30;
export const EP06_WIDTH = 1920;
export const EP06_HEIGHT = 1080;
export const EP06_DURATION_IN_FRAMES = 2070; // Exact 69.00s 1:1 lock to ep4_classic_drop

// Exact Drop at 18.15s (frame 545), BPM ≈ 133.33 => 13.5 frames/beat
export const EP06_DROP_FRAME = 545;
export const EP06_FRAMES_PER_BEAT = 13.5;

export function ep06BeatPulse(frame: number): number {
  if (frame < EP06_DROP_FRAME) return 0;
  const phase = ((frame - EP06_DROP_FRAME) % EP06_FRAMES_PER_BEAT) / EP06_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.2);
}

/**
 * Episode 06 《踢猫效应 (KICK THE CAT EFFECT)》 Subtitles
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO MID-VIDEO CITATIONS:
 *  - Bottom subtitles ONLY appear during pure illustrated interpersonal storytelling scenes
 *    (Scene 1 card scan before hero plaque, Scene 2 four-part chain, Scene 4 psychology mirror,
 *     Scene 5 rewind & warm domino chain).
 *  - During ALL diegetic typography scenes (Scene 1 hero plaque, Scene 3 Drop panorama & naming,
 *    Scene 6 practical takeaways, Scene 7 golden finale, Scene 8 final 2.2s pause-to-read archive card),
 *    bottom subtitles are 100% HIDDEN!
 */
export const EP06_SUBTITLES: SubtitleCue[] = [
  // Scene 1 (0..119): Brief universal hook during bright 5-card scan, cleanly exits BEFORE f94 hero plaque!
  {
    start: 10,
    end: 86,
    segments: [
      { text: '为什么受了委屈   总忍不住朝' },
      { text: '最亲的人', tone: 'red' },
      { text: '发火？' },
    ],
  },

  // Scene 2A (120..234): Bright Office — Boss scolds Dad
  {
    start: 126,
    end: 178,
    segments: [
      { text: '白天在公司   被上司' },
      { text: '当众训了一顿', tone: 'red' },
    ],
  },
  {
    start: 184,
    end: 230,
    segments: [
      { text: '他赔着笑脸   把委屈' },
      { text: '咽回肚子', tone: 'gold' },
    ],
  },

  // Scene 2B (235..342): Bright Dining Room — Dad snaps at Mom over dinner
  {
    start: 240,
    end: 288,
    segments: [{ text: '推开家门   面对满桌热饭' }],
  },
  {
    start: 294,
    end: 338,
    segments: [
      { text: '他却皱眉冷脸   ' },
      { text: '处处挑刺', tone: 'red' },
    ],
  },

  // Scene 2C (343..447): Bright Study Desk — Mom snaps at Child doing homework
  {
    start: 348,
    end: 394,
    segments: [{ text: '委屈憋在心里   妻子转身' }],
  },
  {
    start: 400,
    end: 444,
    segments: [
      { text: '对着写错题的孩子   ' },
      { text: '发了顿火', tone: 'red' },
    ],
  },

  // Scene 2D (448..544): Bright Living Room Floor — Child shoves the Orange Cat
  {
    start: 454,
    end: 494,
    segments: [{ text: '孩子无处发泄   一脚踢开了' }],
  },
  {
    start: 500,
    end: 540,
    segments: [
      { text: '脚边蹭过来的   ' },
      { text: '小橘猫', tone: 'red' },
    ],
  },

  // Scene 3 (545..814): 100% HIDDEN! Panoramic domino frieze & "踢猫效应" naming own 100% focus!

  // Scene 4A (815..981): Split Frame — Polite to Outsiders vs Unfiltered to Family
  {
    start: 822,
    end: 874,
    segments: [
      { text: '外面的人   你怕得罪   ' },
      { text: '不敢顶嘴', tone: 'red' },
    ],
  },
  {
    start: 880,
    end: 932,
    segments: [{ text: '于是你把脾气   悄悄带回家' }],
  },
  {
    start: 938,
    end: 978,
    segments: [
      { text: '因为你知道   家人' },
      { text: '不会离开你', tone: 'gold' },
    ],
  },

  // Scene 4B (982..1130): Quiet Sunlit Living Room — Family Hurts Too
  {
    start: 990,
    end: 1040,
    segments: [
      { text: '我们总把   ' },
      { text: '最差的情绪', tone: 'red' },
    ],
  },
  {
    start: 1046,
    end: 1092,
    segments: [{ text: '留给最爱自己、最包容自己的人' }],
  },
  {
    start: 1098,
    end: 1128,
    segments: [
      { text: '却忘了   他们也是' },
      { text: '会痛的', tone: 'gold' },
    ],
  },

  // Scene 5A (1131..1280): Bright Rewind -> Front Doorway 3-Second Deep Breath
  {
    start: 1138,
    end: 1186,
    segments: [
      { text: '其实掐断这条链条   只需' },
      { text: '三秒钟', tone: 'gold' },
    ],
  },
  {
    start: 1192,
    end: 1236,
    segments: [
      { text: '进门之前   先在门外' },
      { text: '深吸一口气', tone: 'gold' },
    ],
  },
  {
    start: 1242,
    end: 1278,
    segments: [
      { text: '把外面的坏心情   ' },
      { text: '留在门外', tone: 'gold' },
    ],
  },

  // Scene 5B (1281..1526): Door Opens Into Golden Sunlight -> Warm Positive Chain!
  {
    start: 1288,
    end: 1354,
    segments: [
      { text: '推开门   换上一句   ' },
      { text: '今天辛苦啦', tone: 'gold' },
    ],
  },
  {
    start: 1366,
    end: 1434,
    segments: [
      { text: '妻子笑着松开眉头   轻摸' },
      { text: '孩子的头', tone: 'gold' },
    ],
  },
  {
    start: 1446,
    end: 1520,
    segments: [
      { text: '孩子蹲下身   温柔抱起了' },
      { text: '小橘猫', tone: 'gold' },
    ],
  },

  // Scene 6 (1527..1751): 100% HIDDEN! Single-focus everyday takeaways live directly in sunlit frame!
  // Scene 7 (1752..2003): 100% HIDDEN! Golden-hour family window finale & closing aphorism!
  // Scene 8 (2004..2069): 100% HIDDEN! Final 2.2s bright pause-to-read Academic Source & Explanation Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 06 scenes, cards, labels,
 * bottom subtitles, and the final 2.2s pause-to-read academic explanation card.
 */
export const EP06_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案',
      '富兰克林效应聚光灯效应沉没成本效应电梯地铁理论宜家效应踢猫效应',
      '为什么受了委屈总忍不住朝最亲的人发火',
      '白天在公司被上司当众训了一顿他赔着笑脸把委屈咽回肚子',
      '推开家门面对满桌热饭他却皱眉冷脸处处挑刺',
      '委屈憋在心里妻子转身对着写错题的孩子发了顿火',
      '孩子无处发泄一脚踢开了脚边蹭过来的小橘猫',
      '上司爸爸妈妈孩子小橘猫',
      '坏情绪从来不会凭空消失它只会沿着关系一层层向下传递',
      '心理学经典规律踢猫效应强者把气撒给弱者最终伤到最无辜的人',
      '对外人对家人',
      '外面的人你怕得罪不敢顶嘴于是你把脾气悄悄带回家因为你知道家人不会离开你',
      '我们总把最差的情绪留给最爱自己最包容自己的人却忘了他们也是会痛的',
      '其实掐断这条链条只需三秒钟进门之前先在门外深吸一口气把外面的坏心情留在门外',
      '推开门换上一句今天辛苦啦妻子笑着松开眉头轻摸孩子的头孩子蹲下身温柔抱起了小橘猫',
      '情绪快要失控时先停秒别急着脱口而出告诉对方我今天在外面累了而不是冲他发火',
      '真正成熟的温柔受了委屈不往亲近的人身上倒谁先停下发脾气谁就守护了整个家',
      '坏情绪会传染好脾气也会愿你成为坏情绪的终点而不是它的下一站',
      '档案注脚可暂停阅读核心原理学术出处',
      '心理学中称为替代性攻击当个体因外界挫折产生愤怒却因地位或风险无法向原始对象宣泄时',
      '会无意识地将负面情绪转移给更安全更弱小或更亲近的对象形成层层向下传导的情绪链条',
      '挫折攻击假说替代性攻击元分析研究证实该效应稳健显著平均效应量',
      '，。！？：；“”‘’（）【】·◆—…✓×✦◈❖◇→←↑↓%+=-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
