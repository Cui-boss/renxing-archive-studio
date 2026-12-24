---
name: renxing-archive-video
description: >-
  End-to-end daily production workflow for the Douyin psychology & human-nature channel
  "人性档案 Archive" (bright sunlit editorial character-story no-voiceover motion-graphics videos
  with end 2s pause-to-read archive card + unified dark-gold 3:4 & 16:9 covers + publish bundle).
  Activate whenever the user asks to create a new psychology/human-nature law video, brainstorm
  mass-appeal interpersonal topics, render covers, or add new BGM tracks in this repository on
  Windows or macOS.
---

# 人性档案 Archive — 爆款心理定律视频日更工作流

本技能用于指导在 Windows 与 macOS 上跨设备稳定量产 **「人性档案 Archive」** 零口播、视听联觉心理定律短视频及配套封面：自 **第 06 期** 起，正片默认升级为 **「全片统一明亮暖昼电影插画风 + 大众化人物互动故事 + 结尾 2 秒可暂停档案注脚卡」**，同时封面继续沿用 **暗黑黑金统一模板** 以保证抖音主页三列网格整齐一致。

## 核心铁律（每次执行前必读）

1. **账号品牌固定**：全片右上角水印与封面右下角统一固定为 **`人性档案 Archive`**；系列标头默认 **`人性定律 ◆ 第 XX 期`**。
2. **正文全片明亮 vs 封面暗黑统一（双轨视觉规范）**：
   - **视频正文（含开场抽卡、正片剧情与结尾）**：默认走**全片统一明亮风格**（暖昼奶油米白 / 浅天蓝 / 暖杏金日光插画质感，情绪冷暖用“明亮冷晴灰蓝 ↔ 暖阳蜜糖金”对比，不再默认暗黑底色，除非用户明确指定暗黑风）；
   - **封面（`3:4` 与 `16:9`）**：为了抖音主页三列视觉统一，**照旧保持暗黑黑金双边框设计**（每期可配契合主题的专属黑金图腾，如 `cat_doorway`）。
3. **大众选题 + 人物互动故事优先（强代入感红线）**：
   - **选题适用于大众**：优先选择普通人（学生、打工人、伴侣、家人、朋友）每周都会切身遇到的心理规律，避开生僻小众或高门槛概念；
   - **画面演人物之间的故事**：核心画面必须是**人物与人物之间的真实故事与生活互动**（具体生活场景 + 生动面部神态、肢体语言与情感流动），通过人与人之间的冲突与反转把主题直接“演出来”，让观众自然代入、一眼共鸣，避免纯抽象机械或冷冰冰的纯符号堆砌。
4. **先提案后干活（两阶段门禁）**：收到制作新视频请求时，**禁止直接写代码或渲染**。必须先读取 [topic-pool.json](../../../data/topic-pool.json) 和 [bgm-library.json](../../../data/bgm-library.json)，给出 **4～5 个适用于大众的候选选题**（含明亮风·人物故事构想）让用户挑选；用户拍板后再全面开工。
5. **未选选题永不丢弃**：每次新构思但本次未被选中的优质选题，**必须写入** `data/topic-pool.json` 的 `backlog` 备选池，供后续翻牌。
6. **艺术感与好灵感优先，严禁特效滥用与东施效颦**：详细准则见 [visual-and-subtitle-rules.md](./references/visual-and-subtitle-rules.md)。
   - 每期至少 **60%+ 为当期定制人物故事与场景画面**，严禁机械照搬前几期的场景或套路；
   - **特效绝对不能滥用**：闪电、文字劈裂、激光斩击、粒子爆炸、震屏等强冲击特效只服务于匹配的叙事瞬间，**绝不每期不管情绪场合都一味套用**；明亮故事风优先用自然日光光束、情绪波纹、微尘浮光、人物微动作和干净分镜节奏来传递张力。
7. **手机端大字可读 + 绝对单轨阅读（文画一体）**：抖音手机竖屏观看横屏视频时字号必须足够大（底部字幕推荐 `subtitleFontSize={66}`，明亮模式采用高对比深墨字 `#241c16` + 奶油软胶囊托底，画面核心文字严禁小于 `44px`）；**同一帧画面内绝对禁止“画面句子/卡片 + 底部字幕句子”同时出现（零双轨阅读）**——要么是「纯人物剧情表演（零解释卡片）+ 底部唯一短字幕」，要么是「文案直接长在画面空间构图里 + 底部字幕 100% 隐藏」，现实映射一幕只演一件事，彻底杜绝看不过来、眼睛累。
8. **正文零出处打断 + 结尾 2 秒可暂停档案注脚卡（学术真实性红线）**：
   - **正片中间不再穿插顶部学术出处条**，保障人物故事的沉浸流畅感；
   - 统一在**视频最后约 2 秒（推荐 `2.0s–2.2s`，如 `Ep06Scene8ArchiveCard`）**整屏呈现一张高清晰、无黑屏淡出的明亮编辑风 **「档案注脚 · 可暂停阅读」** 解析卡，一次性写清 **【核心原理】简明解释 + 【学术出处】真实文献**，有需要深读的观众自行暂停观看或截图收藏；
   - 学术出处必须为真实可查的实验/作者/年份（不确定时用 `search_web` 核验）；无单一确切论文时如实标注「经典社会心理学规律 / 行为经济学概念」，**严禁杜撰年份或论文名**。
9. **中文绝对零乱码**：始终使用本地打包的 `@fontsource/noto-serif-sc` + `@fontsource/noto-sans-sc`，并在 `FontLoader` 中把当期脚本（含结尾 2 秒档案卡全部文字）出现的**全部不重复汉字**加入预加载语料，强制等待 `document.fonts.ready` 后再渲染。
10. **封面精简输出**：每期只输出 **`3:4` 抖音竖版封面（`1080×1440`）** 与 **`16:9` 横屏封面（`1920×1080`）** 两张实用图（暗黑黑金统一风格），不再生成主页实景预览图。
11. **整体响度饱满 + 音效略轻于 BGM 黄金听感（自第 09 期起微调）**：抖音手机外放环境下，**BGM 铺底继续保持第 08 期的饱满响度**（常驻曲目 `midnight_plucked_trap` 保持 `BGM_GAIN = 0.72–0.76`，`BGM bed RMS 0.17–0.20`，总母带经平滑软限幅稳压在 `0.92–0.97`），而 **Foley 拟音活跃段较第 08 期的 `1.00×` 稍微减弱一丢丢，精准控制在 BGM 铺底的 `0.80×–0.90×`（推荐 `0.85×`，`SFX active RMS 0.145–0.170`）** + 柔和微侧链避让（14%–26%），清脆抓耳又不抢戏，详见 [visual-and-subtitle-rules.md](./references/visual-and-subtitle-rules.md)。
12. **常驻默认 BGM 与每期必更 README 铁律**：按用户明确约定，**后续视频默认固定沿用 `midnight_plucked_trap`（暗夜拨弦反转 Trap）**，除非用户主动更换；每期交付归档阶段**必须同步更新根目录 `README.md` 的「已更新剧集一览」与期数统计**。
13. **防爆上下文红线（严禁 `read_file` 读取成片 MP4）**：视觉把关全部放在**渲染前的关键静帧抽检（精选 6～10 张 PNG）**完成；全片 `.mp4` 渲染完毕后**绝对不要调用 `read_file` 观看成品视频**（高码率视频会极速撑爆对话上下文），只需做终端/文件体积与音画流技术校验后直接交付用户亲自审片。

---

## 执行流程（4 阶段标准 SOP）

### 阶段 1：选题提案与 BGM / 开场确认（必须停下来等用户选定）

1. 读取 [data/topic-pool.json](../../../data/topic-pool.json) 与 [data/bgm-library.json](../../../data/bgm-library.json)：
   - 检查 `published` 中最近 3 期用过的 `usedVisualMotifs` 和 `bgmId`，避免连续撞车。
2. 向用户展示 **4～5 个适用于大众的候选选题**（可从 `backlog` 中精选 + 补充 1～2 个大众共鸣新爆款思路），每个候选必须包含：
   - **定律名称 & 英文名**
   - **一句话讲什么**（大众日常痛点 → 反直觉解法）
   - **抖音爆点在哪里**（为什么容易引发普通人点赞/收藏/评论）
   - **本期专属明亮风·人物故事构想**（明确人物关系、生活场景与情绪转折，区别于前几期画面）
   - **核验出处**（将用于结尾 2 秒档案注脚卡）
3. 同时简要确认两件事：
   - **BGM 选择**：默认固定沿用常驻曲目 **`midnight_plucked_trap`（暗夜拨弦反转 Trap，69.80s / 2094 帧）**，除非用户明确指定其他曲目。
   - **开场节奏**：默认全片统一明亮风格——固定采用 **「2.8 秒高张力强设计钩子（纯排版动态海报或第一视角强钩子）→ 3.3 秒明亮奶油金 5 卡抽卡」**。
4. **立刻把本次新提出的候选（如尚未在库中）写入 `data/topic-pool.json` 的 `backlog`**，然后**暂停等待用户点选**。

---

### 阶段 2：脚本分镜、专属视觉与音轨合成（用户选定后执行）

1. 先完整阅读 [visual-and-subtitle-rules.md](./references/visual-and-subtitle-rules.md)，定好本期「艺术风格与克制用效基调」：
   - 先问清楚本期定律的核心情绪底色（是压抑治愈、温柔破冰、悬疑博弈，还是犀利警醒），再决定全片光影质感与**每一幕真正需要什么视觉语言**；
   - `src/components/CinemaVfx.tsx` 仅作为**可选电影感工具箱**，契合场景时按需调用，不契合时宁可用干净克制的构图留白或为本期专门手写全新意象，绝不强行凑齐“闪电+碎裂+粒子全套”。
2. 按选定 BGM 在 `data/bgm-library.json` 中记录的 `durationSec`、`bpm`、`dropSec` 与 `strongAccentsSec` 设计逐秒分镜：
   - 严丝合缝让情绪反转、光影流转、人物微剧情与核心金句踩准 Drop 与强拍，做到**有静有动、有收有放**；
   - 至少 60% 镜头为当期原创人物互动故事与生活场景（如办公室、餐桌、书房、玄关、咖啡馆等）；
   - **正片中间零出处条**，在最后 **2.0s–2.2s** 独立安排一张高清晰无黑屏淡出的 **「档案注脚 · 可暂停阅读」** 卡片，核验全部中文文案与真实学术出处。
3. 合成并混音当期音频（自第 09 期起执行 **饱满 BGM + 拟音微收 `0.85×` 黄金平衡标准**）：
   - 默认以常驻底轨 `assets/bgm/midnight_plucked_trap.mp3` 解码为临时 48kHz WAV，保持高饱满外放增益 **`BGM_GAIN = 0.72–0.76`**（目标 `BGM bed RMS 0.17–0.20`）；
   - 按当期每一处生活/人物/UI 动作合成清脆中高频 Foley 拟音，控制 `SFX_MASTER_BOOST`（约 **`1.58–1.72`**，比第 08 期稍微减弱一丢丢）并在关键瞬间叠加柔和 **BGM 微侧链避让（150–400ms，压低 14%–26%）**；
   - 经平滑 `tanh` 软限幅（如 `Math.tanh(x * 1.32) * 0.97`，总母带峰值稳压 **`0.92–0.97`**，响亮饱满且零数字硬削波）输出至 `public/audio/epXX_mix.wav`，**并在脚本末尾强制打印遥测日志**（要求 `SFX active RMS` 为 `0.145–0.170`、`SFX / BGM Ratio` 稳定在 **`0.80×–0.90×`**，如 `0.158 vs 0.186 = 0.85×`），达标后再进渲染。
4. 编写当期 Remotion 场景组件与 `src/Root.tsx` 独立 Composition（如 `Ep06KickTheCatEffect`）：
   - 明亮正片统一使用 `BrightCinemaChrome`（奶油软胶囊深墨大字字幕、零中途出处条、结尾无黑屏遮挡档案卡）；
   - 务必使用轻量平铺胶片/纸纹颗粒 `public/grain.png`，**禁止使用全屏实时 SVG `<feTurbulence>`**（会导致渲染超时）；
   - 确保所有 SVG 模糊滤镜带足 `x/y/width/height` 边距或改用 `radialGradient`，杜绝光晕裁出方块边缘；
   - 将当期所有汉字（含结尾 2 秒档案卡文字）更新入 `FontLoader` 字体预加载语料。

---

### 阶段 3：静帧抽检 → 终片渲染 → 封面生成 → 发布文案包

1. **类型校验 + 精选静帧抽检（必须做，核心画质把关环节）**：
   ```bash
   npx tsc --noEmit
   node scripts/render-stills.cjs --id <CompId> --frames <精选6到10个关键帧逗号分隔>
   ```
   使用 `read_file` 逐张审阅渲染出的 PNG 静帧（控制在 6～10 张最关键的代表幕，既全面把关又避免撑爆上下文），重点排查：
   - **审美与节奏把关**：构图是否有电影感与呼吸感、特效是否贴合情绪而不显杂乱堆砌；
   - **可读性把关**：中文字体是否全为锐利思源宋体/黑体、零乱码、手机竖屏下大字足够清晰；
   - **绝对单轨阅读与文画一体**：逐张核查是否存在“画面内句子/卡片与底部字幕同时出现”的双轨阅读疲劳，确保每一帧观众眼睛只需要看 1 处文字焦点；
   - **细节质感**：光晕、阴影、剪影底边是否细腻自然。有瑕疵必须先修再渲染全片！
2. **渲染 `1920×1080 30fps` 高清成片并合轨**：
   ```bash
   node scripts/render-video.cjs --id <CompId> --out "人性定律_第XX期_<标题>_成片.mp4" --wav "public/audio/epXX_mix.wav"
   ```
   - 渲染完成后，**严禁调用 `read_file` 读取/观看成品 `.mp4`**（大体积视频极易直接撑爆对话上下文）。
   - 仅核对 `render-video.cjs` 输出日志与最终文件体积（确认 h264 视频流 + 192k AAC 音频流合轨成功、无报错、文件大小正常），其余观感直接交由用户亲自审片。
3. **输出 2 张统一暗黑黑金封面（仅 `3:4` 和 `16:9`）**：
   ```bash
   node scripts/render-cover.cjs \
     --episode "第 XX 期" \
     --title "<标题>" \
     --en "<EN TITLE>" \
     --tag "<领域 · 钩子标签>" \
     --prefix "<钩子前半句>" \
     --highlight "<钩子金色高亮词>" \
     --motif "<moon_window|glowing_eyes|lamp_table|cards_gold|crowd_ignite|book_glow|anchor_dawn|elevator_doors|clockwork_gear|cat_doorway>" \
     --watermark "人性档案 Archive"
   ```
   调用 `read_file` 核验两张封面 PNG，确认中文完整、抖音安全区无遮挡。
4. **生成抖音发布配套文案包**：
   参照 [publish-template.md](./references/publish-template.md)，输出 `episodes/epXX_<标题>/publish.md`（含 3 个备选爆款标题 + 5 个精准 `#标签` + 1 条评论区置顶神评互动话术 + 抖音上传封面指引）。

---

### 阶段 4：归档选题库、更新 README 与代码同步

1. 更新 `data/topic-pool.json`：将该选题从 `backlog` 移入 `published`，补齐 `episode`、`publishedAt`、`bgmId`、`usedVisualMotifs`、`coverMotif`、`episodeDir`。
2. 更新 `data/bgm-library.json`：将该期编号加入所用曲目的 `usedInEpisodes`。
3. **强制更新根目录 `README.md`**：在「二、已更新剧集一览」追加本期完整行（期数、片名、英文标题、标签、专属原创视觉意象、Composition ID、更新日期、`publish.md` 链接），同步更新总期数、备选池数量、目录说明与新增封面母题列表。
4. 交付成片路径、两张封面路径、发布文案路径，并按需提交推送轻量代码至 GitHub（大体积 `.mp4` 已被 `.gitignore` 自动忽略），以便另一台电脑 `git pull` 无缝接力。

---

## 新增 BGM 曲目速查

当用户提供新的纯音乐音频（MP3/WAV/M4A/MP4）加入轮换库时，直接运行：

```bash
node scripts/register-bgm.cjs "<音频文件路径>" --id <英文短id> --name "<曲名>" --mood "<情绪描述>" --clean true
```

脚本会自动压制轻量 MP3 至 `assets/bgm/` 并分析精准 BPM、Drop 时间点与强拍重音写入 `data/bgm-library.json`。
