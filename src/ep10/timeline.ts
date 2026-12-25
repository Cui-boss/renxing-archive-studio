import { SubtitleCue } from '../timeline';

export const EP10_FPS = 30;
export const EP10_WIDTH = 1920;
export const EP10_HEIGHT = 1080;
export const EP10_DURATION_IN_FRAMES = 1541; // Exact 51.37s compact cut synced 1:1 to midnight_plucked_trap!

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP10_DROP_FRAME = 500;
export const EP10_FRAMES_PER_BEAT = 12;

export function ep10BeatPulse(frame: number): number {
  if (frame < EP10_DROP_FRAME) return 0;
  const phase = ((frame - EP10_DROP_FRAME) % EP10_FRAMES_PER_BEAT) / EP10_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 10 《白熊效应 (WHITE BEAR EFFECT)》 — 50s Compact Universal Everyday Remake!
 * BRIGHT DAYLIGHT REALISTIC HUMAN-STORY EDITION (ZERO cartoon bears, ZERO office/presentation tropes!)
 *
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + 70%+ PURE 9/10 UNIVERSAL STORIES:
 *  - Mode B (100% HIDDEN bottom subtitles):
 *      • Scene 0 (f0..f83, 0.00s - 2.80s): Pure sculpted typography hook ("为什么越不想怎样，就偏偏越怎样？")
 *      • Scene 1 (f84..f183, 2.80s - 6.13s): Bright morning 5-card draw ritual & hero plaque
 *      • Scene 3B (f620..f709, 20.67s - 23.67s): Monumental bright law naming 《白熊效应》
 *      • Scene 4A (f710..f854, 23.67s - 28.50s): 1987 Daniel Wegner brass desk-bell experiment (explains the name!)
 *      • Scene 6 (f1368..f1474, 45.60s - 49.15s): Sunlit afternoon window breeze finale & closing aphorism
 *      • Scene 7 (f1475..f1540, 49.17s - 51.37s): Exact 2.20s pause-to-read archive card (ZERO fade-out!)
 *  - Mode A (Crisp 66px bright-mode bottom subtitles):
 *      • Scene 2A (f184..f345, 6.13s - 11.50s): Moonlit bedroom insomnia ("明天要早起", 00:15 -> 04:10 wide awake!)
 *      • Scene 2B (f346..f499, 11.53s - 16.63s): Home dining room carrying full bowl of hot soup -> slosh spill!
 *      • Scene 3A (f500..f619, 16.67s - 20.63s): EXACT DROP! Dual-system brain monitor-scanner loop
 *      • Scene 4B (f855..f1047, 28.50s - 34.93s): Afternoon wooden desk — trying to forget someone (phone flip!)
 *      • Scene 5A (f1048..f1231, 34.93s - 41.03s): Story Reversal 1 — carrying hot soup looking ahead -> steady zero-spill!
 *      • Scene 5B (f1232..f1367, 41.07s - 45.57s): EXACT 41.05s Golden Rewind -> warm bedside lamp & reading paperback!
 */
export const EP10_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83): 100% HIDDEN! Pure editorial kinetic typography hook!
  // Scene 1 (84..183): 100% HIDDEN! Bright Morning 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..345, 6.13s - 11.50s): Moonlit Bedroom — Forcing Yourself to Fall Asleep ("明天要早起")
  {
    start: 192,
    end: 260,
    segments: [
      { text: '明天要早起   你躺在床上拼命催自己' },
      { text: '快点睡着', tone: 'red' },
    ],
  },
  {
    start: 266,
    end: 340,
    segments: [
      { text: '可越是死命闭眼强迫   大脑反而' },
      { text: '彻底清醒', tone: 'red' },
    ],
  },

  // Scene 2B (346..499, 11.53s - 16.63s): Home Dining Room — Carrying a Brimming Bowl of Hot Soup!
  {
    start: 354,
    end: 416,
    segments: [
      { text: '端着满碗热汤走向餐桌   心里越念叨' },
      { text: '“千万别洒”', tone: 'red' },
    ],
  },
  {
    start: 422,
    end: 494,
    segments: [
      { text: '眼睛死盯碗沿   手反而越抖' },
      { text: '偏偏洒了一地', tone: 'red' },
    ],
  },

  // Scene 3A (500..619, 16.67s - 20.63s): EXACT DROP! Dual-System Brain Monitoring Mechanism
  {
    start: 506,
    end: 560,
    segments: [
      { text: '强迫大脑压抑念头   后台会启动' },
      { text: '监控检查', tone: 'red' },
    ],
  },
  {
    start: 564,
    end: 615,
    segments: [
      { text: '每检查一次“我没想吧”   就等于' },
      { text: '重新激活一遍', tone: 'red' },
    ],
  },

  // Scene 3B (620..709): 100% HIDDEN! Monumental Bright Law Naming 《白熊效应》!
  // Scene 4A (710..854): 100% HIDDEN! 1987 Classic Wegner Brass Desk-Bell Experiment!

  // Scene 4B (855..1047, 28.50s - 34.93s): Afternoon Wooden Desk — Trying to Forget Someone (Phone Flip!)
  {
    start: 864,
    end: 944,
    segments: [
      { text: '感情里也一样   你越发誓' },
      { text: '彻底忘掉一个人', tone: 'red' },
    ],
  },
  {
    start: 950,
    end: 1040,
    segments: [
      { text: '手越忍不住反复翻看手机   回忆反而' },
      { text: '越刻骨铭心', tone: 'red' },
    ],
  },

  // Scene 5A (1048..1231, 34.93s - 41.03s): Story Breakthrough 1 — Carrying Hot Soup Looking Ahead!
  {
    start: 1056,
    end: 1132,
    segments: [
      { text: '大脑天生听不懂' },
      { text: '“不要想”', tone: 'red' },
      { text: '的否定指令' },
    ],
  },
  {
    start: 1138,
    end: 1224,
    segments: [
      { text: '端汤别死盯碗沿   把目光' },
      { text: '移向前方餐桌', tone: 'gold' },
      { text: '   反而稳稳端住' },
    ],
  },

  // Scene 5B (1232..1367, 41.07s - 45.57s): EXACT 41.05s BREAKTHROUGH! Golden Rewind Warm Lamp & Book!
  {
    start: 1240,
    end: 1298,
    segments: [
      { text: '失眠别再死盯闹钟   逼自己' },
      { text: '立刻睡着', tone: 'gold' },
    ],
  },
  {
    start: 1304,
    end: 1362,
    segments: [
      { text: '亮起柔灯看两页闲书   停止对抗反而' },
      { text: '自然犯困', tone: 'gold' },
    ],
  },

  // Scene 6 (1368..1474): 100% HIDDEN! Sunlit Window Breeze Finale & Sculpted Closing Aphorism!
  // Scene 7 (1475..1540): 100% HIDDEN! Exact 2.20s Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 10 scenes, hook, 5-card deck,
 * bedroom insomnia, home soup carry & spill, Drop brain diagram, law naming, 1987 desk-bell
 * experiment, cafe phone-flip, soup & bedroom breakthroughs, sunlit window finale,
 * subtitles, and final 2.20s pause-to-read archival card.
 */
export const EP10_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡心理反噬观察你越逼自己不要想越提醒自己别出错反直觉心理陷阱为什么越不想怎样就偏偏越怎样',
      '踢猫效应眼镜蛇效应旁观者效应阿伦森效应白熊效应',
      '明天要早起你躺在床上拼命催自己快点睡着可越是死命闭眼强迫大脑反而彻底清醒千万不能赖床',
      '端着满碗热汤走向餐桌心里越念叨千万别洒眼睛死盯碗沿手反而越抖偏偏洒了一地还是洒了',
      '强迫大脑压抑念头后台会启动监控检查每检查一次我没想吧就等于重新激活一遍',
      '指令绝对不要想执行系统努力往外压抑后台监控每秒核对反复重新激活越压越清晰',
      '社会与认知心理学经典定律讽刺过程理论你越用力抗拒什么大脑越帮你牢记什么',
      '丹尼尔韦格纳经典按铃实验名字的由来要求受试者分钟内绝不要想白熊每想到一次就按桌铃',
      '阶段一强行禁止组平均每分钟仍响超次根本停不下来阶段二解禁后剧烈反弹频率暴涨远超未禁止组反弹效应',
      '这就是白熊效应刻意压抑念头反而引发更猛烈的反扑叮压抑中已响次连响',
      '感情里也一样你越发誓彻底忘掉一个人手越忍不住反复翻看手机回忆反而越刻骨铭心绝不看了三天前已读',
      '大脑天生听不懂不要想的否定指令端汤别死盯碗沿把目光移向前方餐桌反而稳稳端住看向前方稳稳端住',
      '失眠别再死盯闹钟逼自己立刻睡着亮起柔灯看两页闲书停止对抗反而自然犯困',
      '越想按住水面浪花就溅得越高停止对抗专注眼前风平自然浪静',
      '档案注脚可暂停阅读核心原理学术出处',
      '心理学中的白熊效应又称讽刺过程理论揭示当我们刻意压抑某个念头或情绪时大脑潜意识的监控系统必须持续搜寻它是否出现',
      '反而不断激活该念头并在停止压抑后触发更强烈的反弹效应与其强行对抗不如用具体正向行动替换注意力让监控系统自然关闭',
      '经典五分钟白熊按铃抑制实验证实强行压抑不仅难以清零且在解禁后引发显著反弹实验二亦证实单一专注替代目标可有效缓解反弹系统提出双系统模型',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✕★✦◈❖◇→←↑↓%+=@/-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
