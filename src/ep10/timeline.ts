import { SubtitleCue } from '../timeline';

export const EP10_FPS = 30;
export const EP10_WIDTH = 1920;
export const EP10_HEIGHT = 1080;
export const EP10_DURATION_IN_FRAMES = 2094; // Exact 69.80s synced 1:1 to midnight_plucked_trap

// Exact Trap Drop at 16.65s (frame 500), BPM = 150 => 12 frames/beat
export const EP10_DROP_FRAME = 500;
export const EP10_FRAMES_PER_BEAT = 12;

export function ep10BeatPulse(frame: number): number {
  if (frame < EP10_DROP_FRAME) return 0;
  const phase = ((frame - EP10_DROP_FRAME) % EP10_FRAMES_PER_BEAT) / EP10_FRAMES_PER_BEAT;
  return Math.exp(-phase * 5.0);
}

/**
 * Episode 10 《白熊效应 (WHITE BEAR EFFECT)》 Subtitles
 * BRIGHT DAYLIGHT REALISTIC HUMAN-STORY EDITION (ZERO cartoon bears in stories!)
 *
 * STRICT "ONE-TRACK READING" (单轨阅读 · 文画一体) + ZERO MID-VIDEO CITATIONS:
 *  - Mode B (100% HIDDEN bottom subtitles):
 *      • Scene 0 (f0..f83): Pure sculpted editorial typography hook ("为什么越不想怎样，就偏偏越怎样？")
 *      • Scene 1 (f84..f183): Bright morning 5-card draw ritual & hero plaque
 *      • Scene 3B (f628..f745): Monumental bright law naming 《白熊效应》
 *      • Scene 4A (f746..f909): Classic 1987 Wegner brass desk-bell experiment (explains the name!)
 *      • Scene 6 (f1500..f1784): Two practical everyday playbooks (Positive Replacement & Drop the Fight)
 *      • Scene 7 (f1785..f2027): Sunlit afternoon window finale & sculpted closing aphorism
 *      • Scene 8 (f2028..f2093): Exact 2.20s pause-to-read archive card (ZERO fade-out!)
 *  - Mode A (Crisp 66px bright-mode bottom subtitles):
 *      • Scene 2A (f184..f345): Late-night moonlit bedroom insomnia (00:15 -> 04:10 wide awake!)
 *      • Scene 2B (f346..f499): Sunlit conference room presentation freeze ("千万别紧张" -> 卡壳!)
 *      • Scene 3A (f500..f627): Exact DROP! Dual-system brain monitor-scanner diagram
 *      • Scene 4B (f910..f1086): Afternoon coffee desk — trying to forget someone, flipping phone back over
 *      • Scene 5A (f1087..f1231): Clean split mechanism — Brain can't execute "DON'T", needs a new focus
 *      • Scene 5B (f1232..f1365): Exact 41.05s Golden Rewind -> Warm bedside lamp & calm paperback reading
 *      • Scene 5C (f1366..f1499): Sunlit conference room calm focus on sentence #1 -> genuine applause
 */
export const EP10_SUBTITLES: SubtitleCue[] = [
  // Scene 0 (0..83): 100% HIDDEN! Pure editorial kinetic typography hook!
  // Scene 1 (84..183): 100% HIDDEN! Bright Morning 5-Card Draw Ritual & Hero Plaque!

  // Scene 2A (184..345, 6.13s - 11.50s): Moonlit Bedroom — Forcing Yourself to Fall Asleep
  {
    start: 192,
    end: 260,
    segments: [
      { text: '明早有重要汇报   你拼命催自己' },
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

  // Scene 2B (346..499, 11.53s - 16.63s): Sunlit Conference Room — Forcing Yourself Not to Mess Up
  {
    start: 354,
    end: 416,
    segments: [
      { text: '上台前默念十遍' },
      { text: '“千万别紧张”', tone: 'red' },
      { text: '   别忘词' },
    ],
  },
  {
    start: 422,
    end: 494,
    segments: [
      { text: '结果越怕出错   话到嘴边偏偏' },
      { text: '当场卡壳', tone: 'red' },
    ],
  },

  // Scene 3A (500..627, 16.67s - 20.90s): EXACT DROP! Dual-System Brain Monitoring Mechanism
  {
    start: 508,
    end: 564,
    segments: [
      { text: '当你强迫大脑压抑念头   后台会启动' },
      { text: '监控检查', tone: 'red' },
    ],
  },
  {
    start: 570,
    end: 622,
    segments: [
      { text: '每检查一次“我没想吧”   就等于' },
      { text: '重新激活一遍', tone: 'red' },
    ],
  },

  // Scene 3B (628..745): 100% HIDDEN! Monumental Bright Law Naming 《白熊效应》!
  // Scene 4A (746..909): 100% HIDDEN! 1987 Classic Wegner Brass Desk-Bell Experiment!

  // Scene 4B (910..1086, 30.33s - 36.20s): Afternoon Desk — Trying to Forget Someone (Phone Flip)
  {
    start: 918,
    end: 982,
    segments: [
      { text: '感情里也一样   你越发誓' },
      { text: '彻底忘掉一个人', tone: 'red' },
    ],
  },
  {
    start: 988,
    end: 1080,
    segments: [
      { text: '手越忍不住反复翻看手机   回忆反而' },
      { text: '越刻骨铭心', tone: 'red' },
    ],
  },

  // Scene 5A (1087..1231, 36.23s - 41.03s): Core Breakthrough Principle — Positive Focus Replaces "Don't"
  {
    start: 1095,
    end: 1160,
    segments: [
      { text: '因为大脑天生听不懂' },
      { text: '“不要想”', tone: 'red' },
      { text: '的否定指令' },
    ],
  },
  {
    start: 1166,
    end: 1226,
    segments: [
      { text: '想让旧念头自然退场   必须给它一个' },
      { text: '新焦点', tone: 'gold' },
    ],
  },

  // Scene 5B (1232..1365, 41.07s - 45.50s): EXACT 41.05s BREAKTHROUGH! Warm Bedside Lamp & Book
  {
    start: 1240,
    end: 1298,
    segments: [
      { text: '失眠时别再死盯闹钟   ' },
      { text: '逼自己立刻睡着', tone: 'gold' },
    ],
  },
  {
    start: 1304,
    end: 1360,
    segments: [
      { text: '干脆亮起柔灯看两页闲书   停止对抗反而' },
      { text: '自然犯困', tone: 'gold' },
    ],
  },

  // Scene 5C (1366..1499, 45.53s - 49.97s): Sunlit Conference Room — Focus on First Sentence -> Applause
  {
    start: 1374,
    end: 1434,
    segments: [
      { text: '上台前别说“别紧张”   改为专注' },
      { text: '讲好第一句话', tone: 'gold' },
    ],
  },
  {
    start: 1440,
    end: 1494,
    segments: [
      { text: '把注意力移到眼前具体行动   焦虑就会' },
      { text: '悄悄退场', tone: 'gold' },
    ],
  },

  // Scene 6 (1500..1784): 100% HIDDEN! Two Clean Sunlit Practical Playbook Cards!
  // Scene 7 (1785..2027): 100% HIDDEN! Sunlit Window Breeze Finale & Sculpted Closing Aphorism!
  // Scene 8 (2028..2093): 100% HIDDEN! Exact 2.20s Pause-to-Read Archive Card!
];

/**
 * Exhaustive deduplicated Hanzi corpus across ALL Episode 10 scenes, typography hook,
 * 5-card deck, bedroom & conference & cafe story details, Drop brain diagram,
 * 1987 desk-bell experiment proof, split mechanism, golden rewind, practical playbooks,
 * sunlit window finale, subtitles, and final 2.20s pause-to-read archival card.
 */
export const EP10_CHINESE_GLYPHS_CORPUS = Array.from(
  new Set(
    [
      '人性定律第期人性档案抽卡心理反噬观察你越逼自己不要想越提醒自己别出错反直觉心理陷阱为什么越不想怎样就偏偏越怎样',
      '踢猫效应眼镜蛇效应旁观者效应阿伦森效应白熊效应',
      '明早有重要汇报你拼命催自己快点睡着可越是死命闭眼强迫大脑反而彻底清醒明天重要汇报快睡着',
      '上台前默念十遍千万别紧张别忘词结果越怕出错话到嘴边偏偏当场卡壳千万别卡壳季度复盘增长',
      '当你强迫大脑压抑念头后台会启动监控检查每检查一次我没想吧就等于重新激活一遍',
      '指令绝对不要想执行系统努力压抑后台监控每秒核对反复重新激活越压越清晰',
      '社会与认知心理学经典定律讽刺过程理论你越用力抗拒什么大脑越帮你牢记什么',
      '丹尼尔韦格纳经典按铃实验名字的由来要求受试者分钟内绝不要想白熊想到就按桌铃',
      '阶段一强行禁止组每分钟仍响超次桌铃根本停不下来阶段二解禁后剧烈反弹想起频率暴涨远超未禁止对照组反弹效应',
      '这就是白熊效应刻意压抑念头反而引发更猛烈的反扑叮',
      '感情里也一样你越发誓彻底忘掉一个人手越忍不住反复翻看手机回忆反而越刻骨铭心不看了',
      '因为大脑天生听不懂不要想的否定指令想让旧念头自然退场必须给它一个新焦点',
      '错误指令别失眠别紧张别想念头持续反扑正确指令读两页书讲第一句专注手头事监控瞬间熄火',
      '失眠时别再死盯闹钟逼自己立刻睡着干脆亮起柔灯看两页闲书停止对抗反而自然犯困散文集',
      '上台前别说别紧张改为专注讲好第一句话把注意力移到眼前具体行动焦虑就会悄悄退场',
      '破局心法正向替换法转移焦点别对大脑下否定命令直接替换成眼前一件具体小事泡一杯热茶写三行清单下楼快走十分钟',
      '破局心法允许它经过停止对抗拼命压抑只会喂养监控坦然允许自己先清醒一会儿允许心跳快两拍放弃较劲监控自动关闭',
      '越想按住水面浪花就溅得越高停止对抗专注眼前风平自然浪静',
      '档案注脚可暂停阅读核心原理学术出处',
      '心理学中的白熊效应又称讽刺过程理论揭示当我们刻意压抑某个念头或情绪时大脑潜意识的监控系统必须持续搜寻它是否出现',
      '反而不断激活该念头并在停止压抑后触发更强烈的反弹效应与其强行对抗不如用具体正向行动替换注意力让监控系统自然关闭',
      '经典五分钟白熊按铃抑制实验证实强行压抑不仅难以清零且在解禁后引发显著反弹实验二亦证实单一专注替代目标可有效缓解反弹系统提出双系统模型',
      '，。！？：；“”‘’「」（）【】·◆—…✓×✕✦◈❖◇→←↑↓%+=@/-.,()0123456789',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    ].join('')
  )
).join('');
