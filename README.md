# 人性档案 Archive — 跨平台日更视频与封面创作仓库

面向抖音账号 **「人性档案 Archive」**（系列：**人性定律**）的跨 Windows / macOS 自动化创作工程。

仓库内置 Antigravity 项目级技能 `.agents/skills/renxing-archive-video/SKILL.md`、持久化选题库 `data/topic-pool.json`、多首 BGM 节拍库 `data/bgm-library.json` 与 Remotion 1080P 动画/封面渲染引擎。

---

## 一、Windows 与 Mac 环境要求（极简免折腾）

两台电脑只需提前安装以下 3 样基础软件（**无需手动安装 FFmpeg，无需手动装中文字体**，均由 `npm install` 本地打包自带）：

| 必备软件 | Windows 电脑 | Mac 电脑（Apple Silicon / Intel） |
|---|---|---|
| **Node.js** | `v20+`（推荐 LTS v22） | `v20+`（`brew install node` 或官网安装包） |
| **Google Chrome** | 常规安装即可 | 安装至 `/Applications/Google Chrome.app` |
| **Git** | 常规安装即可 | 系统自带或 `xcode-select --install` |

---

## 二、两台电脑首次初始化与日常同步

### 1. Windows（首次推送到你的 GitHub 私有仓库）
在 GitHub 新建一个 **Private（私有）** 空仓库（例如 `renxing-archive-studio`，不要勾选自动生成 README）：

```powershell
cd C:\Users\Lenovo\.gemini\antigravity\scratch\human-nature-law-video
git remote add origin https://github.com/<你的用户名>/renxing-archive-studio.git
git branch -M main
git push -u origin main
```

### 2. Mac（首次拉取并配置）
```bash
git clone https://github.com/<你的用户名>/renxing-archive-studio.git
cd renxing-archive-studio
npm config set registry https://registry.npmmirror.com/
npm install
```
> 注意：**切勿直接拷贝 Windows 的 `node_modules` 到 Mac**；在 Mac 上运行 `npm install` 会自动匹配 macOS 原生 `arm64/x64` 的 Remotion 渲染器与 FFmpeg。

### 3. 日常切换电脑工作流（每天 3 步）
1. 开工前同步最新选题池与组件：`git pull`
2. 在 Antigravity 中打开本仓库目录 → **新建一个干净会话** → 直接说：「今天做一期新视频」（Agent 会自动读取 `.agents/skills/renxing-archive-video/SKILL.md`，先给你 4～5 个爆款选题候选，你选完再开工）。
3. 完成后推送轻量代码与选题池记录（大体积 `.mp4` 已在 `.gitignore` 忽略，推送秒完成）：
   ```bash
   git add .
   git commit -m "feat: add ep02"
   git push
   ```

---

## 三、常用脚本命令

### 1. 给 BGM 轮换曲库添加新音乐（强烈建议备 4～6 首防抖音限流）
把下载好的纯音乐（`.mp3` / `.wav` / `.m4a` / `.mp4`）丢进电脑任意位置，运行：
```bash
node scripts/register-bgm.cjs "<音乐文件路径>" --id <英文id> --name "<曲名>" --mood "<氛围描述>" --clean true
```
脚本会自动压缩轻量 MP3 存入 `assets/bgm/`，并精准测算 BPM、Drop 高潮点与强拍时刻写入 `data/bgm-library.json`。

### 2. 单独生成任意一期的 3:4 抖音封面 + 16:9 横屏封面
```bash
node scripts/render-cover.cjs \
  --episode "第 02 期" \
  --title "以谢代歉" \
  --en "THANK, DON'T SORRY" \
  --tag "高情商 · 话术反转" \
  --prefix "做错事别只会说抱歉，" \
  --highlight "改口谢谢" \
  --motif "lamp_table"
```
可用内置视觉母题：`moon_window` | `glowing_eyes` | `lamp_table` | `cards_gold` | `crowd_ignite` | `book_glow`。

### 3. 渲染指定期数成片
```bash
node scripts/render-video.cjs --id BenFranklinEffect --out "人性定律_第01期_富兰克林效应_成片.mp4" --wav "public/audio/master_mix.wav"
```
