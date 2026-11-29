# 心动工作点：从入门到芯片冒烟（EE-Galgame · Day 0~1 可玩 Demo）

> 一款以**模拟电子技术（模电）**与**数字电子技术（数电）**为可攻略女主的校园喜剧 × 纯爱向视觉小说（Galgame）。

---

## 快速试玩（发给朋友怎么打开？）

本项目 Demo 为**零依赖纯静态网页**，无需安装 Node、无需编译打包，解压整个文件夹即可玩：

1. **方式一（最省事）**：直接双击打开 [demo/index.html](demo/index.html)（推荐 Chrome / Edge 浏览器）。
2. **方式二（一键脚本，推荐）**：Windows 下双击根目录的 **`启动试玩Demo.bat`**，会自动拉起本地预览并打开浏览器。
3. **方式三（在线分享公开链接，3 种免费方案任选）**：
   - **最快 10 秒免配置**：打开 [Netlify Drop](https://app.netlify.com/drop) 或 **Cloudflare Pages → Direct Upload**，直接把整个 `demo/` 文件夹拖进去即可生成手机/电脑可玩链接。
   - **GitHub Pages 自动部署**：仓库已内置 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)；推送至 GitHub `main` 分支并在仓库 `Settings → Pages → Source` 选择 **GitHub Actions**，每次推送自动发布 `demo/`。
   - **Vercel / Netlify 关联仓库**：根目录已配置 [`vercel.json`](vercel.json) 与 [`netlify.toml`](netlify.toml)，导入仓库即可零配置一键上线。

### 试玩操作与功能亮点
- **推进剧情**：点击对话框 / 按 `空格` / `回车` / `→`
- **标题页双入口**：支持「从 Day 0 序章完整开玩」，也可一键「直达 Day 1 · Multisim 100 分」快速体验新章节与逻辑门互动。
- **电子味系统工具栏**：
  - `烧录 EEPROM`：本地存档（掉电不丢失）
  - `异步复位`：读取存档
  - `外部时钟`：自动播放
  - `超频`：文字加速
  - `波形回放`：查看完整对话历史
- **已实装内容（Day 0 序章 + Day 1 完整章）**：
  - 顶部 **60fps 实时双通道示波器 HUD**（`CH1` 林莫正弦波 / `CH2` 苏迪方波 / `GND` 共地状态 / `LATCH 0~3` 锁存灯随剧情动态变化）
  - **角色表情差分实装**：林莫（常态鼓腮 / 害羞红温 / 温柔微笑）、苏迪（冰山冷眼 / 竞争冒险毛刺脸红 / 认可浅笑）像素锁定无抖动切换
  - **全员 5 位角色正式登场**：Day 1 新增 **伍哥（NE555）** 与 **安达（ADC/DAC 学妹）** 正式立绘演出 + 白天明亮 304 实验室背景 & 黄昏暖光场景
  - **两款可交互电子小游戏**：
    1. **Day 0 · 静态工作点（Q 点）调试台**：合上共地与去耦电容、亲手把削顶/削底失真波调进线性放大区
    2. **Day 1 · 苏迪低电平有效逻辑门 & 真值表调试台**：拨动 `A / B / EN(低电平有效)` 硬件拨码开关，在实时 60fps 逻辑电路图与高亮真值表中解锁 `LATCH 1`
  - 4 首严格 **CC0 公共领域** 真实 MP3 配乐 + Web Audio 交互音效 + 序章速通彩蛋 **BE0《电子元件靠青烟工作（二周目）》**

---

## 项目目录结构

```text
ee-galgame/
├── README.md                          # 项目展示、试玩与在线部署说明（本文件）
├── HANDOFF.md                         # 新开对话 / 协作者交接总览（架构、资产、环境与后续路线）
├── 启动试玩Demo.bat                   # Windows 一键启动试玩脚本
├── vercel.json / netlify.toml         # Vercel / Netlify 一键静态部署配置（发布目录：demo）
├── .github/workflows/deploy-pages.yml # GitHub Pages 自动部署工作流
├── demo/                              # 完整可玩网页版 Day 0~1 Demo（可单独打包/部署）
│   ├── index.html                     # 入口页面（标题画面 / 舞台 / HUD / 双小游戏 / 结算卡）
│   ├── style.css                      # 日系 VN × 示波器 & 逻辑调试台 UI 样式
│   ├── audio.js                       # CC0 MP3 淡入淡出配乐 + Web Audio 音效引擎
│   ├── oscilloscope.js                # 60fps 双通道示波器 HUD、Q点调试台 & 逻辑门电路 Canvas
│   ├── script.js                      # Day 0 序章 + Day 1 完整演出剧本与多分支数据
│   ├── game.js                        # 视觉小说核心引擎（打字机 / 差分切换 / EEPROM 存档 / 波形回放）
│   └── assets/
│       ├── bg/                        # lab_304_night.jpg / lab_304_smoke.jpg / lab_304_day.jpg
│       ├── sprites/                   # 5 角色 + 双女主表情差分共 9 张透明底精抠 PNG
│       └── audio/                     # 4 首 CC0 真实 MP3 BGM + LICENSES.md 版权清单
├── docs/                              # 策划、美术、音频与剧本原稿文档
│   ├── GDD.md                         # 完整游戏设计文档（世界观、人设、7天主线、8结局、技术选型）
│   ├── ART_BIBLE.md                   # 美术设定、生图红线与约稿规范
│   ├── AUDIO_GUIDE.md                 # 公共领域（CC0 / Public Domain）音乐与音效采购指南
│   └── scripts/
│       ├── chapter0_prologue.md       # 序章（Day 0）标准可演出剧本原稿
│       └── chapter1_day1.md           # 第一日（Day 1）标准可演出剧本原稿
└── assets/
    └── concepts/                      # 原始高清概念设定原图（6 张，供画师约稿/二次精修参考）
```

---

## 版权与开源合规说明

- `demo/assets/audio/` 中全部 4 首背景音乐均为 **CC0 1.0 Universal（公共领域）** 授权，来源与作者记录见 [demo/assets/audio/LICENSES.md](demo/assets/audio/LICENSES.md)。
- 所有交互音效均由 `demo/audio.js` 通过浏览器原生 Web Audio API 实时合成，无外部版权依赖。
