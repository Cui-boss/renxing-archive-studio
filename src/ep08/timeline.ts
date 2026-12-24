import { SubtitleCue } from '../timeline';

export const EP08_FPS = 30;
export const EP08_WIDTH = 1920;
export const EP08_HEIGHT = 1080;
export const EP08_DURATION_IN_FRAMES = 2094; // Exact 69.80s synced 1:1 to midnight_plucked_trap

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP08_DROP_FRAME = 500;
export const EP08_FRAMES_PER_BEAT = 12;

export function ep08BeatPulse(frame: number): number {
  if (frame < EP08_DROP_FRAME) return 0;
  const phase = ((frame - EP08_DROP_FRAME) % EP08_FRAMES_PER_BEAT) / EP08_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 08 《旁观者效应 (BYSTANDER EFFECT)》 Subtitles
 * FIRST-PERSON POV EDITION — "YOU are the person on the street!"
 *
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO MID-VIDEO CITATIONS:
 *  - Mode B (100% HIDDEN bottom subtitles):
 *      • Scene 0 (f0..f83): Pure sculpted editorial typography opening hook
 *      • Scene 1 (f84..f183): Bright morning 5-card draw ritual & hero plaque
 *      • Scene 3B (f628..f745): Monumental law naming 《旁观者效应》
 *      • Scene 4A (f746..f909): Classic 1968 85% vs 31% architectural split proof
 *      • Scene 6 (f1500..f1784): Two practical everyday playbooks (Street & Work Group)
 *      • Scene 7 (f1785..f2027): First-person POV golden-hour finale & closing aphorism
 *      • Scene 8 (f2028..f2093): Exact 2.20s pause-to-read archive card (zero fade-out!)
 *  - Mode A (Crisp 66px bright-mode bottom subtitles):
 *      • Scene 2 (f184..f499): First-person POV boulevard fall (1 passerby vs 6 bystanders)
 *      • Scene 3A (f500..f627): Drop overhead responsibility orb shattering 100% -> 6x 1/6
 *      • Scene 4B (f910..f1086): First-person POV smartphone work group chat ("已读 68 · 0 回复")
 *      • Scene 5 (f1087..f1499): First-person POV golden rewind — YOUR hand points at Yellow Jacket!
 */
export const EP08_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83): 100% HIDDEN! Pure sculpted editorial typography hook!
  // Scene 1 (84..183): 100% HIDDEN! Bright Morning 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..345, 6.13s - 11.50s): First-Person POV — YOU fall with ONLY 1 passerby!
  {
    start: 192,
    end: 248,
    segments: [
      { text: '清晨走过街角   你脚下一滑' },
      { text: '重重摔倒', tone: 'red' },
    ],
  },
  {
    start: 254,
    end: 340,
    segments: [
      { text: '现场只有' },
      { text: '一个人', tone: 'gold' },
      { text: '   她毫不犹豫冲过来扶你' },
    ],
  },

  // Scene 2B (346..499, 11.53s - 16.63s): First-Person POV — Same fall, now 6 people surround YOU!
  {
    start: 354,
    end: 414,
    segments: [
      { text: '可如果周围   站满了' },
      { text: '六位路人', tone: 'red' },
    ],
  },
  {
    start: 420,
    end: 494,
    segments: [
      { text: '你抬头望去   他们互相看了一眼   竟' },
      { text: '没人上前', tone: 'red' },
    ],
  },

  // Scene 3A (500..627, 16.67s - 20.90s): EXACT DROP! Overhead view — 100% Responsibility splits into 1/6!
  {
    start: 508,
    end: 564,
    segments: [
      { text: '不是人心冷漠   是围观的人' },
      { text: '越多', tone: 'red' },
    ],
  },
  {
    start: 570,
    end: 622,
    segments: [
      { text: '落在每人肩上的责任   就' },
      { text: '被切得越碎', tone: 'gold' },
    ],
  },

  // Scene 3B (628..745): 100% HIDDEN! Monumental Bright Law Naming 《旁观者效应》!
  // Scene 4A (746..909): 100% HIDDEN! Clean 1968 Experiment 85% vs 31% Architectural Proof!

  // Scene 4B (910..1086, 30.33s - 36.20s): First-Person POV Work Group Chat ("已读 68 · 0 回复")
  {
    start: 920,
    end: 998,
    segments: [
      { text: '你在八十六人群里问   ' },
      { text: '“谁有空帮看下？”', tone: 'gold' },
    ],
  },
  {
    start: 1004,
    end: 1080,
    segments: [
      { text: '已读六十八人   ' },
      { text: '无一人回复', tone: 'red' },
      { text: '   都在等别人开口' },
    ],
  },

  // Scene 5A (1087..1231, 36.23s - 41.03s): First-Person POV Golden Rewind — YOU point directly at Yellow Jacket!
  {
    start: 1102,
    end: 1164,
    segments: [
      { text: '打破沉默的钥匙   就握在' },
      { text: '你自己手里', tone: 'gold' },
    ],
  },
  {
    start: 1170,
    end: 1228,
    segments: [
      { text: '别对着空气呼救   伸手指着' },
      { text: '穿黄外套的那个人', tone: 'gold' },
    ],
  },

  // Scene 5B (1232..1365, 41.07s - 45.50s): EXACT 41.05s ACCENT! 100% Golden Beam Locks -> He Reaches Out to YOU!
  {
    start: 1240,
    end: 1300,
    segments: [
      { text: '被你点名的瞬间   责任' },
      { text: '重新聚拢成百分百', tone: 'gold' },
    ],
  },
  {
    start: 1306,
    end: 1360,
    segments: [
      { text: '他眼神一亮   立刻快步上前' },
      { text: '向你伸出手', tone: 'gold' },
    ],
  },

  // Scene 5C (1366..1499, 45.53s - 49.97s): Ice-Breaker Domino — Everyone Thaws & Helps YOU Up!
  {
    start: 1376,
    end: 1436,
    segments: [
      { text: '只要有' },
      { text: '第一个人', tone: 'gold' },
      { text: '   迈出这一步' },
    ],
  },
  {
    start: 1442,
    end: 1494,
    segments: [
      { text: '整条街的陌生人   都会' },
      { text: '一起围过来帮你', tone: 'gold' },
    ],
  },

  // Scene 6 (1500..1784): 100% HIDDEN! Two Clean Sunlit Practical Playbook Cards!
  // Scene 7 (1785..2027): 100% HIDDEN! First-Person POV Golden Hour Finale & Closing Aphorism!
  // Scene 8 (2028..2093): 100% HIDDEN! Exact 2.20s Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 08 scenes, typography hook,
 * 5-card deck, overhead badges, 1968 proof, phone chat UI, practical cards, golden finale,
 * subtitles, and final 2.20s pause-to-read archival card.
 */
export const EP08_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡第一视角测试假如此刻你当街摔倒',
      '你希望身边站着个人还是答案恰恰相反人越多越没人伸手',
      '电梯地铁理论宜家效应踢猫效应眼镜蛇效应旁观者效应',
      '清晨走过街角你脚下一滑重重摔倒现场只有一个人她毫不犹豫冲过来扶你',
      '可如果周围站满了六位路人你抬头望去他们互相看了一眼竟没人上前',
      '位路人独自在场周围有位旁观者责任',
      '不是人心冷漠是围观的人越多落在每人肩上的责任就被切得越碎',
      '社会心理学经典定律每个人都以为别人会去帮',
      '经典紧急施救实验立刻施救才愿出手不是人心变冷是人越多责任被摊得越薄',
      '项目大群人请问大家谁有空帮忙核对下表格已读回复无一人回复都在等别人开口',
      '你在八十六人群里问谁有空帮看下已读六十八人',
      '打破沉默的钥匙就握在你自己手里别对着空气呼救伸手指着穿黄外套的那个人',
      '被你点名的瞬间责任重新聚拢成百分百他眼神一亮立刻快步上前向你伸出手',
      '只要有第一个人迈出这一步整条街的陌生人都会一起围过来帮你',
      '现实求助锁定特征对着人群喊人人都在等别人谁能帮帮我',
      '穿黄外套的大哥请帮我扶一下打立刻上前',
      '职场推进直接具体人群里发谁有空看下文档林明麻烦三点前帮看下页收到马上看',
      '人群从来不是真的冷漠只是都在等第一个迈出脚步的人',
      '求助时指向具体的人遇到事成为先走出去的那个人',
      '档案注脚可暂停阅读核心原理学术出处',
      '社会心理学中核心机制为责任分散当现场人数增多时每个人分摊到的心理责任随之被摊薄',
      '潜意识默认别人会去处理从而引发群体观望与集体沉默一旦明确锁定具体个体责任重新聚焦沉默便会迅速瓦解',
      '经典紧急施救实验独自在场施救率位旁观者在场降至骤降至经典烟雾房间实验进一步证实群体观望抑制',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✦◈❖◇→←↑↓%+=@/-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
