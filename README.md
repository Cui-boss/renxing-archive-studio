# 人性档案 Archive Studio

> 面向抖音知识/心理学账号 **「人性档案 Archive」**（系列：**人性定律**）的跨平台（Windows / macOS）心理学短视频自动化创作工坊。

---

## 一、项目介绍

**人性档案 Archive Studio** 是一个基于 **Remotion + React + TypeScript + Canvas 2D / SVG + 程序化 Foley 拟音混音** 构建的“代码即视频（Video-as-Code）”内容生产仓库。

它专为 **零口播、视听联觉、强共鸣人物叙事** 的心理学与人性规律短视频打造（自第 06 期起正片全面升级为 **明亮暖昼电影插画风 + 大众人物故事 + 结尾 2.2 秒可暂停档案注脚卡**，封面继续保持 **暗黑黑金统一双边框模板**），能够一站式产出：
- **`1920×1080 @ 30fps` 高清成片**（H.264 视频流 + 48kHz 192kbps AAC 立体声定制混音）
- **抖音主页三列对齐 `3:4` 竖版封面**（`1080×1440`）与 **`16:9` 横屏通用封面**（`1920×1080`）
- **配套抖音发布文案包**（含 3 组爆款备选标题、精准话题标签、评论区置顶互动话术与上传 Checklist）

### 核心设计哲学与工程特色

1. **文画一体 · 绝对单轨阅读（One-Track Reading）**
   - 针对手机竖屏观看横屏视频的阅读负荷，严格实行「单视线焦点」二选一互斥规则：
     - **模式 A（纯人物故事 / 物理力学镜头）**：画面零解释长句卡片，靠人物神态、肢体互动、第一视角镜语与光影演透，仅留底部 `66px` 短促思源宋体大字幕；
     - **模式 B（纯排版开场钩子 / 抽卡横牌 / 定律定名 / 实验对照 / 实操心法 / 终幕金句 / 结尾档案卡）**：**底部字幕 100% 隐藏**，文案直接融进构图留白与视觉动线，一幕只演一件事，彻底杜绝上下跳着追字的阅读疲劳。
2. **正文全片明亮暖昼人物剧 × 封面暗黑黑金主页统一（双轨视觉规范）**
   - 第 01–05 期为暗黑黑金电影抽象美学；自第 06 期起，正片升级为**明亮通透的暖昼电影插画风**（冷晴灰蓝 ↔ 暖阳蜜糖金情绪对比）+ 真实大众生活人物故事，结尾统一独立呈现 **2.2 秒无黑屏淡出的「档案注脚 · 可暂停阅读」卡**（真实可查学术文献）；
   - 全系列封面坚持暗黑黑金双边框 + 每期专属定制图腾，确保抖音主页三列网格高度统一。
3. **50 秒紧凑常驻纯音乐锁帧 + 轻柔点缀 Foley 拟音**
   - 固定采用干净纯音乐 **`midnight_plucked_trap`**（自第 11 期起精剪为 **50 秒左右黄金片长，推荐 `51.35s / 1541 帧` @ 30fps**，精准踩点 `2.8s` 钩子切卡、`16.65s` 高能 Drop、`41.05s` 故事破局与 `49.15s` 收束，全片 70%+ 在全民真实生活故事里体现真理）；
   - 通过纯 Node.js 音频合成引擎在 48kHz 立体声下生成轻柔细腻的定制拟音，配合轻度微侧链避让与 `tanh` 软限幅（BGM 保持饱满响度，第 11 期起拟音进一步调低至 BGM 的 `0.55×–0.68×` 轻柔润色区间），经 `ffmpeg-static` 自动压制合轨。
4. **中文零乱码 · 跨平台零配置 · AI 技能驱动**
   - 内置本地 `@fontsource/noto-serif-sc`（思源宋体）与 `@fontsource/noto-sans-sc`（思源黑体）配合 `FontLoader` 全汉字预加载门禁，以及本地 `ffmpeg-static`，**无需在系统手动装字体或 FFmpeg**；
   - 仓库内置项目级 Antigravity 技能 [SKILL.md](./.agents/skills/renxing-archive-video/SKILL.md)，标准化沉淀了从「选题提案 → 混音合成 → 分镜开发 → 关键静帧审片 → 成片与封面渲染 → 文案交付、README 更新与选题归档」的完整 SOP。

---

## 二、已更新剧集一览（共 10 期）

| 期数 | 片名 | 英文标题 | 核心标签 | 本期专属原创视觉意象 | 封面图腾 | Composition ID | 更新日期 | 发布文案 |
|---|---|---|---|---|---|---|---|---|
| **第 01 期** | **富兰克林效应** | `BEN FRANKLIN EFFECT` | 社交破冰 · 反直觉 | 暗金月窗剪影、深色聊天手机 UI、百叶窗发光眼、人群点亮、台灯对谈 | `moon_window` | `BenFranklinEffect` | 2026-12-15 | [publish.md](./episodes/ep01_富兰克林效应/publish.md) |
| **第 02 期** | **聚光灯效应** | `SPOTLIGHT EFFECT` | 治愈社恐 · 反内耗 | 3D 鎏金沙海抽卡、电流凝视侧颜、拱门切光、全场聚光柱、棱镜高台、双人光门 | `crowd_ignite` | `Ep02SpotlightEffect` | 2026-12-16 | [publish.md](./episodes/ep02_聚光灯效应/publish.md) |
| **第 03 期** | **沉没成本效应** | `SUNK COST FALLACY` | 及时止损 · 反内耗 | 深海铁锚下坠、锁链斩断上浮、无底流沙漏、1985 滑雪票天平、归零账本罗盘、海面/海底剖面晨曦 | `anchor_dawn` | `Ep03SunkCostFallacy` | 2026-12-17 | [publish.md](./episodes/ep03_沉没成本效应/publish.md) |
| **第 04 期** | **电梯地铁理论** | `ELEVATOR & SUBWAY THEORY` | 气场博弈 · 空间弹性 | 拉丝不锈钢电梯门、地铁黄线俯视人群、摩西分海金色通道、弹性门框标尺、光束柔化静默墙、职场长桌与黄金底线 | `elevator_doors` | `Ep04ElevatorSubwayTheory` | 2026-12-18 | [publish.md](./episodes/ep04_电梯地铁理论/publish.md) |
| **第 05 期** | **宜家效应** | `IKEA EFFECT` | 职场过稿 · 拿捏人心 | 100% 封闭钢碑遭拒、黑金钟表工坊抽卡、6 齿轮矩阵空缺位与金齿轮咬合点燃、哈佛 63% 溢价柱图、90% 留白旋转黄铜刻度盘 | `clockwork_gear` | `Ep05IkeaEffect` | 2026-12-21 | [publish.md](./episodes/ep05_宜家效应/publish.md) |
| **第 06 期** | **踢猫效应** | `KICK THE CAT EFFECT` | 情绪传递 · 亲密关系 | 全片明亮暖昼插画首作：写字楼训斥→餐桌冷脸→书桌发火→踢开小橘猫五人全景多米诺链、玄关 3 秒深呼吸金色倒带、结尾 2.2s 档案注脚卡 | `cat_doorway` | `Ep06KickTheCatEffect` | 2026-12-22 | [publish.md](./episodes/ep06_踢猫效应/publish.md) |
| **第 07 期** | **眼镜蛇效应** | `COBRA EFFECT` | 人性钻空子 · 逆向反噬 | 明亮德里悬赏捕蛇与私养蛇群喜剧、Drop 撕榜放蛇 128+ 暴涨、当代职场造 Bug 拿奖金 / 孩子哭闹换糖 / 冷战换礼物三幕喜剧、黄铜逆向激励天平与金色倒带 | `cobra_coin` | `Ep07CobraEffect` | 2026-12-23 | [publish.md](./episodes/ep07_眼镜蛇效应/publish.md) |
| **第 08 期** | **旁观者效应** | `BYSTANDER EFFECT` | 第一视角 · 打破冷漠 | 纯排版杂志级高张力开场钩子、全程第一人称 POV 林荫街角摔倒（1 位路人伸手扶你 vs 6 人左右偷瞄僵持）、Drop 俯视 `100%` 光球碎成 `6×1/6`、1968 实验 `85% vs 31%`、第一视角 86 人工作群 `已读 68·0 回复`、伸手精准指向黄外套小哥 `100%` 金光破局与共享橘子暖阳终幕 | `bystander_beam` | `Ep08BystanderEffect` | 2026-12-24 | [publish.md](./episodes/ep08_旁观者效应/publish.md) |
| **第 09 期** | **阿伦森效应** | `ARONSON EFFECT` | 人心落差 · 关系升温 | 51.37s 全民日常重制版（0.64× 轻柔拟音）：纯排版「99 次 vs 第 100 次」强钩子、阳光 302 室家门口 99 天带热早点 vs 第 100 天发烧空手遭翻脸、Drop 红金心温落差曲线（`-20` vs `+25`）+ 1965 实验实证（`+7.67` vs `+0.87`）、雨后社区花廊长辈周叔递暖金橘子糖、客厅 100% 满溢茶杯半年后回落、41.05s 家门口 70 分温和设界与雨夜送热饮、夕阳露台碰杯终幕 | `gain_loss_stairs` | `Ep09AronsonEffect` | 2026-12-25 | [publish.md](./episodes/ep09_阿伦森效应/publish.md) |
| **第 10 期** | **白熊效应** | `WHITE BEAR EFFECT` | 反内耗 · 心理反噬 | 51.37s 全民日常重制版（0.63× 轻柔拟音）：纯排版「为什么越不想怎样，就偏偏越怎样？」强钩子、全民零职场生活三幕（明早 07:00 早起失眠 00:15→04:10、家里餐桌端满碗热汤手抖洒一地、午后木桌反扣手机又翻开空聊天框）、Drop 大脑执行/监控双系统雷达闭环、1987 韦格纳黄铜桌铃实验、端汤抬头看前方餐桌稳稳放下 + 41.05s 卧室亮暖灯读闲书自然犯困、白纱窗台暖阳终幕 | `forbidden_bell` | `Ep10WhiteBearEffect` | 2026-12-25 | [publish.md](./episodes/ep10_白熊效应/publish.md) |

> **备选选题池**：[data/topic-pool.json](./data/topic-pool.json) 中另已沉淀 **23 个完成学术出处核验的候选爆款选题**（以谢代歉、抢先自曝、蔡格尼克效应、留面子效应、峰终定律、出丑效应、禁果效应、巴纳姆效应、达克效应、曝光效应、皮格马利翁效应、变色龙效应、螃蟹效应、吊桥效应、心理账户、破窗效应、刺猬法则、从众效应、狄德罗效应、登门槛效应、禀赋效应、锚定效应、光环效应），随时可直接翻牌制作。

---

## 三、仓库结构与技术栈

### 核心技术栈
- **视频与动效引擎**：Remotion `4.x` + React `19` + TypeScript
- **视觉渲染层**：明亮暖昼电影插画 SVG 人物/POV 场景体系 + HTML5 GPU 2D Canvas 氛围引擎 + CSS 轻纸纹/胶片颗粒（`public/grain.png`）
- **字体与音视频**：`@fontsource/noto-serif-sc`、`@fontsource/noto-sans-sc`、`ffmpeg-static`

### 目录说明
```text
human-nature-law-video/
├── .agents/skills/renxing-archive-video/   # 项目级 AI 制作 SOP 技能、视觉/单轨阅读/混音铁律与文案模板
├── assets/bgm/                             # 轻量压缩后的 BGM 底轨库（常驻默认：midnight_plucked_trap.mp3）
├── data/
│   ├── topic-pool.json                     # 已发布剧集台账（第 01–10 期）+ 23 个已核验备选选题池
│   └── bgm-library.json                    # BGM 节拍库（BPM / Drop 时间点 / 强拍网格 / 常驻配置）
├── episodes/                               # 各期抖音发布配套文案包（ep01 ~ ep10）
├── public/                                 # 静态资源（平铺胶片颗粒 grain.png 与本地生成的混音轨）
├── scripts/
│   ├── build-audio*.cjs                    # 各期 48kHz 程序化 Foley 拟音合成与混音脚本
│   ├── render-stills.cjs                   # 关键帧 PNG 批量抽检脚本（渲染前画质把关）
│   ├── render-video.cjs                    # 1920x1080 30fps 成片渲染 + AAC 音画合轨脚本
│   ├── render-cover.cjs                    # 3:4 抖音竖版 & 16:9 横屏双封面生成 CLI
│   └── register-bgm.cjs                    # 新 BGM 压缩入库 + 自动测算 BPM/Drop 节拍脚本
├── src/
│   ├── components/                         # 公共影院与封面组件（CinemaChrome、CinemaVfx、DouyinCover、FontLoader 等）
│   ├── scenes/ & MainVideo.tsx             # 第 01 期《富兰克林效应》
│   ├── ep02/ ~ ep05/                       # 第 02–05 期（暗黑黑金影院系列）
│   ├── ep06/                               # 第 06 期《踢猫效应》（明亮暖昼人物故事首作 + BrightCinemaChrome）
│   ├── ep07/                               # 第 07 期《眼镜蛇效应》
│   ├── ep08/                               # 第 08 期《旁观者效应》（第一人称 POV 沉浸叙事）
│   ├── ep09/                               # 第 09 期《阿伦森效应》（51.37s 全民日常故事重制版 + 0.64× 轻柔点缀拟音）
│   ├── ep10/                               # 第 10 期《白熊效应》（51.37s 全民日常故事重制版 + 0.63× 轻柔点缀拟音）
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
1. **同步最新状态**：开工前先执行 `git pull`，拉取最新选题台账、曲库、README 与技能规范。
2. **启动新期制作**：在 Antigravity 中打开本仓库 → 新建干净会话 → 直接提出想法或说「我要做视频」，Agent 会自动加载 `.agents/skills/renxing-archive-video/SKILL.md` 执行完整 SOP。
3. **轻量推送归档**：完成后提交推送源码、文案包、`README.md` 与 `data/` 记录（大体积 `.mp4`、未压缩 `.wav` 与 `out/` 目录均已自动忽略，推送秒完成）：
   ```bash
   git add -A
   git commit -m "feat(ep09): add episode title"
   git push origin main
   ```

---

## 五、常用脚本命令速查

### 1. 合成指定期数 Foley 定制混音轨
```bash
node scripts/build-audio-ep08.cjs
```
会基于常驻曲目 `assets/bgm/midnight_plucked_trap.mp3` 叠加当期定制拟音并输出 `public/audio/ep08_mix.wav` 与 `ep08_mix.mp3`。

### 2. TypeScript 校验与关键静帧审片（出片前必跑）
```bash
npx tsc --noEmit
node scripts/render-stills.cjs --id Ep08BystanderEffect --frames 26,64,308,446,564,860,1030,1242,1966,2060
```

### 3. 渲染 1080P 高清成片并自动合轨
```bash
node scripts/render-video.cjs \
  --id Ep08BystanderEffect \
  --out "人性定律_第08期_旁观者效应_成片.mp4" \
  --wav "public/audio/ep08_mix.wav"
```

### 4. 生成 3:4 抖音竖版 + 16:9 横屏双封面
```bash
node scripts/render-cover.cjs \
  --episode "第 08 期" \
  --title "旁观者效应" \
  --en "BYSTANDER EFFECT" \
  --tag "第一视角 · 打破冷漠" \
  --prefix "人越多越没人帮，" \
  --highlight "锁定一个人" \
  --motif "bystander_beam" \
  --watermark "人性档案 Archive"
```
可用内置暗黑黑金封面插画母题（共 14 种）：`moon_window` | `glowing_eyes` | `lamp_table` | `cards_gold` | `crowd_ignite` | `book_glow` | `anchor_dawn` | `elevator_doors` | `clockwork_gear` | `cat_doorway` | `cobra_coin` | `bystander_beam` | `gain_loss_stairs` | `forbidden_bell`。

### 5. 新增纯音乐入库（如需扩展曲库）
```bash
node scripts/register-bgm.cjs "<音乐文件路径>" --id <英文短id> --name "<曲名>" --mood "<情绪氛围>" --clean true
```
脚本会自动压缩轻量 MP3 至 `assets/bgm/`，并自动分析精准 BPM、Drop 时间点与强拍重音写入 `data/bgm-library.json`。
