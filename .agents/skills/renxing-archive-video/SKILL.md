---
name: renxing-archive-video
description: >-
  End-to-end daily production workflow for the Douyin psychology & human-nature channel
  "人性档案 Archive" (dark-gold cinematic no-voiceover motion-graphics videos + 3:4 & 16:9 covers
  + publish bundle). Activate whenever the user asks to create a new psychology/human-nature law
  video, brainstorm viral topics, render covers, or add new BGM tracks in this repository on
  Windows or macOS.
---

# 人性档案 Archive — 爆款心理定律视频日更工作流

本技能用于指导在 Windows 与 macOS 上跨设备稳定量产 **「人性档案 Archive」** 暗黑电影感、零口播、视听联觉心理定律短视频及配套封面。

## 核心铁律（每次执行前必读）

1. **账号品牌固定**：全片右上角水印与封面右下角统一固定为 **`人性档案 Archive`**；系列标头默认 **`人性定律 ◆ 第 XX 期`**。
2. **先提案后干活（两阶段门禁）**：收到制作新视频请求时，**禁止直接写代码或渲染**。必须先读取 [topic-pool.json](../../../data/topic-pool.json) 和 [bgm-library.json](../../../data/bgm-library.json)，给出 **4～5 个候选选题**让用户挑选；用户拍板后再全面开工。
3. **未选选题永不丢弃**：每次新构思但本次未被选中的优质选题，**必须写入** `data/topic-pool.json` 的 `backlog` 备选池，供后续翻牌。
4. **反套娃定制画面（60%+ 新镜头）**：详细规则见 [visual-and-subtitle-rules.md](./references/visual-and-subtitle-rules.md)。严禁每期照搬“窗前坐人 + 戴耳机发光眼”，必须结合当期文案定制专属视觉隐喻与多样人物/物件镜头。
5. **单视线焦点（严禁字幕与画面大字打架）**：画面出现踩点大字、密集弹幕或长聊天记录时，底部字幕必须让位隐藏或错峰收走，保证观众任何时刻只看一个文字焦点。
6. **学术出处真实性红线**：顶部极小号学术出处必须为真实可查的实验/作者/年份（不确定时用 `search_web` 核验）；无单一确切论文时如实标注「经典社会心理学规律 / 行为经济学概念」，**严禁杜撰年份或论文名**。
7. **中文绝对零乱码**：始终使用本地打包的 `@fontsource/noto-serif-sc` + `@fontsource/noto-sans-sc`，并在 `FontLoader` 中把当期脚本出现的**全部不重复汉字**加入预加载语料，强制等待 `document.fonts.ready` 后再渲染。
8. **封面精简输出**：每期只输出 **`3:4` 抖音竖版封面（`1080×1440`）** 与 **`16:9` 横屏封面（`1920×1080`）** 两张实用图，不再生成主页实景预览图。

---

## 执行流程（4 阶段标准 SOP）

### 阶段 1：选题提案与 BGM / 开场确认（必须停下来等用户选定）

1. 读取 [data/topic-pool.json](../../../data/topic-pool.json) 与 [data/bgm-library.json](../../../data/bgm-library.json)：
   - 检查 `published` 中最近 3 期用过的 `usedVisualMotifs` 和 `bgmId`，避免连续撞车。
2. 向用户展示 **4～5 个候选选题**（可从 `backlog` 中精选 + 补充 1～2 个新爆款思路），每个候选必须包含：
   - **定律名称 & 英文名**
   - **一句话讲什么**（日常痛点 → 反直觉解法）
   - **抖音爆点在哪里**（为什么容易引发点赞/收藏/评论）
   - **本期专属视觉隐喻构想**（明确区别于前几期画面）
   - **核验出处**
3. 同时简要确认两件事：
   - **BGM 选择**：优先推荐曲库里最近没用过的干净纯音乐（若曲库目前只有 1 首曲目，温和提醒用户后续可补充 4～6 首防抖音同质化限流）。
   - **开场节奏**：默认推荐 **「2 秒扎心痛点反差钩子 → 3 秒黑金抽卡」**（兼顾冷启动 3 秒完播率与系列辨识度），也支持直接 3 秒抽卡。
4. **立刻把本次新提出的候选（如尚未在库中）写入 `data/topic-pool.json` 的 `backlog`**，然后**暂停等待用户点选**。

---

### 阶段 2：脚本分镜、专属视觉与音轨合成（用户选定后执行）

1. 先完整阅读 [visual-and-subtitle-rules.md](./references/visual-and-subtitle-rules.md) 确保符合视觉差异化、单视线焦点字幕与性能规范。
2. 按选定 BGM 在 `data/bgm-library.json` 中记录的 `durationSec`、`bpm`、`dropSec` 与 `strongAccentsSec` 设计逐秒分镜：
   - 严丝合缝让情绪反转、冷转暖切光、核心金句踩死 Drop 与强拍；
   - 至少 60% 镜头为当期定制新场景/新物件隐喻；
   - 核验全部中文文案与顶部学术出处。
3. 合成并混音当期音频：
   - 以 `assets/bgm/<bgmId>.mp3` 为底轨（由 `ffmpeg-static` 解码为临时 48kHz WAV），按当期每一处物理/UI 动作合成细腻不刺耳的 Foley 拟音（无削波软限幅），输出至 `public/audio/epXX_mix.wav`。
4. 编写当期 Remotion 场景组件与 `src/Root.tsx` 独立 Composition（如 `Ep02ThankDontSorry`）：
   - 务必使用轻量平铺胶片颗粒 `public/grain.png`，**禁止使用全屏实时 SVG `<feTurbulence>`**（会导致渲染超时）；
   - 确保所有 SVG 模糊滤镜带足 `x/y/width/height` 边距或改用 `radialGradient`，杜绝光晕裁出方块边缘；
   - 将当期所有汉字更新入字体预加载语料。

---

### 阶段 3：静帧抽检 → 终片渲染 → 封面生成 → 发布文案包

1. **类型校验 + 静帧抽检（必须做）**：
   ```bash
   npx tsc --noEmit
   node scripts/render-stills.cjs --id <CompId> --frames <8到12个关键帧逗号分隔>
   ```
   使用 `read_file` 逐张审阅渲染出的 PNG 静帧，重点排查：
   - 中文字体是否全为锐利思源宋体/黑体、有无乱码或缺字；
   - 是否存在底部字幕与画面大字/弹窗同时抢镜；
   - 光晕、阴影、剪影底边是否细腻自然。有瑕疵必须先修再渲染全片！
2. **渲染 `1920×1080 30fps` 高清成片并合轨**：
   ```bash
   node scripts/render-video.cjs --id <CompId> --out "人性定律_第XX期_<标题>_成片.mp4" --wav "public/audio/epXX_mix.wav"
   ```
   渲染完毕后，**必须调用 `read_file` 完整观看并聆听终片 MP4** 确认视听卡点与零乱码。
3. **输出 2 张通用封面（仅 `3:4` 和 `16:9`）**：
   ```bash
   node scripts/render-cover.cjs \
     --episode "第 XX 期" \
     --title "<标题>" \
     --en "<EN TITLE>" \
     --tag "<领域 · 钩子标签>" \
     --prefix "<钩子前半句>" \
     --highlight "<钩子金色高亮词>" \
     --motif "<moon_window|glowing_eyes|lamp_table|cards_gold|crowd_ignite|book_glow>" \
     --watermark "人性档案 Archive"
   ```
   调用 `read_file` 核验两张封面 PNG，确认中文完整、抖音安全区无遮挡。
4. **生成抖音发布配套文案包**：
   参照 [publish-template.md](./references/publish-template.md)，输出 `episodes/epXX_<标题>/publish.md`（含 3 个备选爆款标题 + 5 个精准 `#标签` + 1 条评论区置顶神评互动话术 + 抖音上传封面指引）。

---

### 阶段 4：归档选题库与跨电脑同步提示

1. 更新 `data/topic-pool.json`：将该选题从 `backlog` 移入 `published`，补齐 `episode`、`publishedAt`、`bgmId`、`usedVisualMotifs`、`episodeDir`。
2. 更新 `data/bgm-library.json`：将该期编号加入所用曲目的 `usedInEpisodes`。
3. 交付成片路径、两张封面路径、发布文案路径，并提醒用户将轻量改动推送到 GitHub（大体积 `.mp4` 已被 `.gitignore` 自动忽略），以便在另一台电脑 `git pull` 无缝接力。

---

## 新增 BGM 曲目速查

当用户提供新的纯音乐音频（MP3/WAV/M4A/MP4）加入轮换库时，直接运行：

```bash
node scripts/register-bgm.cjs "<音频文件路径>" --id <英文短id> --name "<曲名>" --mood "<情绪描述>" --clean true
```

脚本会自动压制轻量 MP3 至 `assets/bgm/` 并分析精准 BPM、Drop 时间点与强拍重音写入 `data/bgm-library.json`。
