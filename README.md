# 人性档案 Archive Studio

> 面向抖音知识/心理学账号 **「人性档案 Archive」**（系列：**人性定律**）的跨平台（Windows / macOS）暗黑电影感短视频自动化创作工坊。

---

## 一、项目介绍

**人性档案 Archive Studio** 是一个基于 **Remotion + React + TypeScript + Canvas 2D / SVG + 程序化 Foley 拟音混音** 构建的“代码即视频（Video-as-Code）”内容生产仓库。

它专为 **零口播、暗黑黑金影院风、视听联觉** 的心理学与人性规律短视频打造，能够一站式产出：
- **`1920×1080 @ 30fps` 高清成片**（H.264 视频流 + 48kHz 192kbps AAC 立体声定制混音）
- **抖音主页三列对齐 `3:4` 竖版封面**（`1080×1440`）与 **`16:9` 横屏通用封面**（`1920×1080`）
- **配套抖音发布文案包**（含 3 组爆款备选标题、精准话题标签、评论区置顶互动话术与上传 Checklist）

### 核心设计哲学与工程特色

1. **文画一体 · 绝对单轨阅读（One-Track Reading）**
   - 针对手机竖屏观看横屏视频的阅读负荷，严格实行「单视线焦点」二选一互斥规则：
     - **纯表演 / 物理力学镜头**：画面零解释卡片、零标签堆砌，靠人物与空间动作演透，仅留底部 `66px` 短促思源宋体大字幕；
     - **抽卡横牌 / 反转高潮 / 定律定名 / 现实映射 / 理性边界 / 终幕镜头**：**底部字幕 100% 隐藏**，文案直接嵌入通道、门缝、建筑留白等视觉动线中，一幕只演一件事，彻底杜绝上下跳着追字的阅读疲劳。
2. **统一品牌基因 × 每期 60%+ 原创定制视觉**
   - 全系列保留统一视觉锚点（3 秒黑金抽卡仪式、冷青蓝 → 警示红 → 暖琥珀金的电影二元色温、右上角 `人性档案 Archive` 水印与顶部真实学术出处）；
   - 同时每期从零打造专属物理与空间隐喻（如深海铁锚、都市不锈钢电梯门、俯视站台人群流体等），克制用效、拒绝模板套娃与特效滥用。
3. **节拍锁帧 + 程序化定制 Foley 拟音**
   - 通过纯 Node.js 音频合成引擎在 48kHz 立体声下精准生成贴合每一帧动作的定制拟音（电梯到站铃、气动滑门、水下铁链断裂、机械天平等），与 BGM 的 Drop 高潮及强拍 1:1 锁帧对齐，并经 `tanh` 软限幅防削波与 `ffmpeg-static` 自动压制合轨。
4. **中文零乱码 · 跨平台零配置 · AI 技能驱动**
   - 内置本地 `@fontsource/noto-serif-sc`（思源宋体）与 `@fontsource/noto-sans-sc`（思源黑体）配合 `FontLoader` 全汉字预加载门禁，以及本地 `ffmpeg-static`，**无需在系统手动装字体或 FFmpeg**；
   - 仓库内置项目级 Antigravity 技能 [SKILL.md](./.agents/skills/renxing-archive-video/SKILL.md)，标准化沉淀了从「选题提案 → 混音合成 → 分镜开发 → 关键静帧审片 → 成片与封面渲染 → 文案交付与选题归档」的完整 SOP。

---

## 二、已更新剧集一览（共 4 期）

| 期数 | 片名 | 英文标题 | 核心标签 | 本期专属原创视觉意象 | Composition ID | 更新日期 | 发布文案 |
|---|---|---|---|---|---|---|---|
| **第 01 期** | **富兰克林效应** | `BEN FRANKLIN EFFECT` | 社交破冰 · 反直觉 | 暗金月窗剪影、深色聊天手机 UI、百叶窗发光眼、人群点亮、台灯对谈 | `BenFranklinEffect` | 2026-12-15 | [publish.md](./episodes/ep01_富兰克林效应/publish.md) |
| **第 02 期** | **聚光灯效应** | `SPOTLIGHT EFFECT` | 治愈社恐 · 反内耗 | 3D 鎏金沙海抽卡、电流凝视侧颜、拱门切光、全场聚光柱、棱镜高台、双人光门 | `Ep02SpotlightEffect` | 2026-12-16 | [publish.md](./episodes/ep02_聚光灯效应/publish.md) |
| **第 03 期** | **沉没成本效应** | `SUNK COST FALLACY` | 及时止损 · 反内耗 | 深海铁锚下坠、锁链斩断上浮、无底流沙漏、1985 滑雪票天平、归零账本罗盘、海面/海底剖面晨曦 | `Ep03SunkCostFallacy` | 2026-12-17 | [publish.md](./episodes/ep03_沉没成本效应/publish.md) |
| **第 04 期** | **电梯地铁理论** | `ELEVATOR & SUBWAY THEORY` | 气场博弈 · 空间弹性 | 拉丝不锈钢电梯门、地铁黄线俯视人群、摩西分海金色通道、弹性门框标尺、光束柔化静默墙、职场长桌与黄金底线 | `Ep04ElevatorSubwayTheory` | 2026-12-18 | [publish.md](./episodes/ep04_电梯地铁理论/publish.md) |

> **备选选题池**：[data/topic-pool.json](./data/topic-pool.json) 中另已沉淀 **10 个完成学术出处核验的候选爆款选题**（以谢代歉、抢先自曝、旁观者效应、蔡格尼克效应、留面子效应、峰终定律、宜家效应、出丑效应、禁果效应、巴纳姆效应），随时可直接翻牌制作。

---

## 三、仓库结构与技术栈

### 核心技术栈
- **视频与动效引擎**：Remotion `4.x` + React `19` + TypeScript
- **视觉渲染层**：HTML5 GPU 2D Canvas 氛围引擎 + 精密 SVG 解剖剪影与建筑图元 + CSS 轻胶片颗粒（`public/grain.png`）
- **字体与音视频**：`@fontsource/noto-serif-sc`、`@fontsource/noto-sans-sc`、`ffmpeg-static`

### 目录说明
```text
human-nature-law-video/
├── .agents/skills/renxing-archive-video/   # 项目级 AI 制作 SOP 技能、视觉/单轨阅读铁律与文案模板
├── assets/bgm/                             # 轻量压缩后的 BGM 轮换底轨库
├── data/
│   ├── topic-pool.json                     # 已发布剧集台账（防画面撞车）+ 已核验备选选题池
│   └── bgm-library.json                    # BGM 节拍库（BPM / Drop 时间点 / 强拍网格 / 使用记录）
├── episodes/                               # 各期抖音发布配套文案包（ep01 ~ ep04）
├── public/                                 # 静态资源（平铺胶片颗粒 grain.png 与本地生成的混音轨）
├── scripts/
│   ├── build-audio*.cjs                    # 各期 48kHz 程序化 Foley 拟音合成与混音脚本
│   ├── render-stills.cjs                   # 关键帧 PNG 批量抽检脚本（渲染前画质把关）
│   ├── render-video.cjs                    # 1920x1080 30fps 成片渲染 + AAC 音画合轨脚本
│   ├── render-cover.cjs                    # 3:4 抖音竖版 & 16:9 横屏双封面生成 CLI
│   └── register-bgm.cjs                    # 新 BGM 压缩入库 + 自动测算 BPM/Drop 节拍脚本
├── src/
│   ├── components/                         # 公共影院组件（CinemaChrome、CinemaVfx、DouyinCover、FontLoader 等）
│   ├── scenes/ & MainVideo.tsx             # 第 01 期《富兰克林效应》
│   ├── ep02/                               # 第 02 期《聚光灯效应》
│   ├── ep03/                               # 第 03 期《沉没成本效应》
│   ├── ep04/                               # 第 04 期《电梯地铁理论》
│   └── Root.tsx                            # Remotion 全剧集与封面 Composition 注册入口
└── out/                                    # 本地渲染产物目录（MP4 / 封面 / 抽检静帧，已由 .gitignore 忽略）
```

---

## 四、Windows 与 Mac 环境配置及跨电脑同步

### 1. 基础环境要求（免折腾）
只需提前安装以下 3 样基础软件（**无需手动安装 FFmpeg 或中文字体**，`npm install` 会自动本地打包）：

| 必备软件 | Windows 电脑 | Mac 电脑（Apple Silicon / Intel） |
|---|---|---|
| **Node.js** | `v20+`（推荐 LTS v22） | `v20+`（`brew install node` 或官网安装包） |
| **Google Chrome** | 常规安装即可 | 安装至 `/Applications/Google Chrome.app` |
| **Git** | 常规安装即可 | 系统自带或 `xcode-select --install` |

### 2. 新电脑首次拉取与安装
```bash
git clone https://github.com/Cui-boss/renxing-archive-studio.git
cd renxing-archive-studio
npm config set registry https://registry.npmmirror.com/
npm install
```
> **注意**：切勿在不同操作系统间直接拷贝 `node_modules`；在目标系统重新执行 `npm install` 会自动匹配对应架构（Windows `x64` / macOS `arm64`）的 Remotion 渲染器与 FFmpeg。

### 3. 日常切换电脑日更流程（3 步）
1. **同步最新状态**：开工前先执行 `git pull`，拉取最新选题台账、曲库与技能规范。
2. **启动新期制作**：在 Antigravity 中打开本仓库 → 新建干净会话 → 直接提出想法或说「今天做一期新视频」，Agent 会自动加载 `.agents/skills/renxing-archive-video/SKILL.md` 执行完整 SOP。
3. **轻量推送归档**：完成后提交推送源码、文案包与 `data/` 记录（大体积 `.mp4`、未压缩 `.wav` 与 `out/` 目录均已自动忽略，推送秒完成）：
   ```bash
   git add -A
   git commit -m "feat(ep05): add episode title"
   git push origin main
   ```

---

## 五、常用脚本命令速查

### 1. 合成指定期数 Foley 定制混音轨
```bash
node scripts/build-audio-ep04.cjs
```
会基于 `assets/bgm/` 对应曲目叠加当期定制拟音并输出 `public/audio/ep04_mix.wav` 与 `ep04_mix.mp3`。

### 2. TypeScript 校验与关键静帧审片（出片前必跑）
```bash
npx tsc --noEmit
node scripts/render-stills.cjs --id Ep04ElevatorSubwayTheory --frames 105,175,320,640,760,1005,1330,1555,1705,2020
```

### 3. 渲染 1080P 高清成片并自动合轨
```bash
node scripts/render-video.cjs \
  --id Ep04ElevatorSubwayTheory \
  --out "人性定律_第04期_电梯地铁理论_成片.mp4" \
  --wav "public/audio/ep04_mix.wav"
```

### 4. 生成 3:4 抖音竖版 + 16:9 横屏双封面
```bash
node scripts/render-cover.cjs \
  --episode "第 04 期" \
  --title "电梯地铁理论" \
  --en "ELEVATOR & SUBWAY THEORY" \
  --tag "气场博弈 · 空间弹性" \
  --prefix "你若笃定向前，" \
  --highlight "世界为你让路" \
  --motif "elevator_doors" \
  --watermark "人性档案 Archive"
```
可用内置封面插画母题（共 8 种）：`moon_window` | `glowing_eyes` | `lamp_table` | `cards_gold` | `crowd_ignite` | `book_glow` | `anchor_dawn` | `elevator_doors`。

### 5. 为 BGM 轮换曲库新增纯音乐（建议储备 4～6 首轮换防限流）
```bash
node scripts/register-bgm.cjs "<音乐文件路径>" --id <英文短id> --name "<曲名>" --mood "<情绪氛围>" --clean true
```
脚本会自动压缩轻量 MP3 至 `assets/bgm/`，并自动分析精准 BPM、Drop 时间点与强拍重音写入 `data/bgm-library.json`。
