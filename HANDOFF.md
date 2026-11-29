# 项目交接文档（HANDOFF）—— 《心动工作点：从入门到芯片冒烟》

> **给新对话 / 协作者的快速上手说明**：读取本文件即可 100% 恢复项目全部上下文、锁定设定、本地配置与下一步开发计划。

---

## 1. 项目一句话定位

以中国理工科大学生熟知的**“模电（林莫）”**与**“数电（苏迪）”**作为双可攻略女主的校园恋爱喜剧 × 纯爱向 Galgame；融合工科玩梗、实时双通道示波器好感 HUD 与轻量电路参数互动。

---

## 2. 已完成资产与文件总表

### 2.1 文档体系（`docs/`）
| 文件 | 用途与内容摘要 |
| :--- | :--- |
| `README.md` | 对外展示、试玩操作与 3 种免费在线部署指南 |
| `docs/GDD.md` | 完整游戏设计文档：v2.0 梗化世界观、5 位核心角色设定与好感数值模型（Q点平衡 / 逻辑锁存 / 混合信号同步）、Day 0~Day 7 主线规划、3 Good End + 5 Bad End 结局树、电子化 UI 术语表、技术选型与里程碑 |
| `docs/ART_BIBLE.md` | 美术设定、约稿规范与生图红线（严禁乱码；立绘生图严禁背景装饰元素、统一使用高对比纯平单色底避免与白衣撞色） |
| `docs/AUDIO_GUIDE.md` | CC0 / Public Domain 音频设计原则（林莫模拟钢琴 vs 苏迪电子脉冲）及免费素材库清单 |
| `docs/scripts/chapter0_prologue.md` | Day 0 序章《电子元件是靠青烟工作的》完整演出剧本 |
| `docs/scripts/chapter1_day1.md` | Day 1《Multisim 100 分，现实 0 分》完整演出剧本（含人体天线名场面、伍哥与安达正式登场、苏迪逻辑门考核、夕阳采购三分支） |

### 2.2 已实装可玩 Demo（`demo/`，已覆盖 Day 0 + Day 1）
- **技术栈**：纯原生静态 `HTML5 + CSS3 + Vanilla JS + Canvas 2D + Web Audio API`（零依赖、零构建、支持 `file://` 与任意静态托管直接运行）。
- **核心模块**：
  - `demo/index.html` + `demo/style.css`：16:9 响应舞台、标题画面（支持从 Day 0 开玩或直达 Day 1）、双/三角色叠放、电子化底部栏（`烧录 EEPROM` / `异步复位` / `外部时钟` / `超频` / `波形回放`）、顶部 `LATCH 0~3` 锁存灯、Q 点调试台、苏迪低电平有效逻辑门调试台与结算卡。
  - `demo/oscilloscope.js`：60fps 双通道示波器 HUD + Q 点调试台实时波形 Canvas + **苏迪逻辑门电路 Canvas**（实时绘制 `AND / NOT` 门、信号脉冲光点、`EN` 标准上划线与 `Y` LED 锁存指示灯）。
  - `demo/audio.js`：播放 4 首真实 **CC0 MP3** BGM（支持平滑淡入淡出）+ 12 种低延迟 Web Audio 合成 SFX。
  - `demo/script.js` + `demo/game.js`：
    - **Day 0 序章**：Scene 1~4 全实装（已回溯接入林莫/苏迪真实表情差分），通关后可一键无缝进入 Day 1，并保留 BE0 冒烟彩蛋与异步复位。
    - **Day 1 完整章**：白天 304 实验室实操幻灭 → 人体天线名场面 → **伍哥（NE555）** 正式立绘登场 → **安达（ADC/DAC）** 正式立绘登场 → **苏迪专属「低电平有效逻辑门 & 真值表拨码」小游戏**（点亮 `LATCH 1`）→ 夕阳采购三分支 → Day 1 通关结算与 Day 2 预告。
- **视觉资源（`demo/assets/`）**：
  - `bg/`：`lab_304_night.jpg`（夜景洁净版）、`lab_304_smoke.jpg`（芯片冒烟事故版）、`lab_304_day.jpg`（白天阳光自然光版，100% 机台对齐无乱码）。
  - `sprites/`（共 9 张 `764×1024` 透明底 PNG，全部通过暗底全检）：
    - 林莫：`lin_mo.png`（常态鼓腮）、`lin_mo_blush.png`（害羞红温）、`lin_mo_smile.png`（温柔微笑）——与原身体像素锁定无缝融合，切换零抖动。
    - 苏迪：`su_di.png`（常态冰山）、`su_di_blush.png`（毛刺脸红）、`su_di_smile.png`（认可浅笑）——与原身体像素锁定无缝融合，切换零抖动。
    - 配角：`an_da.png`（已从高清原图重抠并修复旧版误吃白袖/手指高光与发丝留白/头顶波形光环）、`wu_ge.png`、`prof_zhou.png`。
- **音频资源（`demo/assets/audio/`，全部已核验 CC0 1.0 Public Domain）**：
  - `bgm_lofi.mp3`、`bgm_comedy.mp3`、`bgm_boss.mp3`、`bgm_hopeful.mp3`，版权登记见 `demo/assets/audio/LICENSES.md`。
- **在线部署配置（根目录就绪）**：
  - `.github/workflows/deploy-pages.yml`（推送至 `main` 自动发布 `demo/` 到 GitHub Pages）
  - `vercel.json`（`outputDirectory: "demo"`）
  - `netlify.toml`（`publish = "demo"`）
  - `.gitignore`

---

## 3. 本地开发环境与运行配置

- **工作目录**：`d:\GWorkbench\ee-galgame`
- **本地预览方式**：
  - 双击 `启动试玩Demo.bat`，或终端运行：
    ```powershell
    python -m http.server 8765 --bind 127.0.0.1 --directory d:\GWorkbench\ee-galgame\demo
    ```
    随后访问 `http://127.0.0.1:8765`。
- **已安装的本地图像处理环境（Python 3.14）**：
  - `Pillow 13.0.0`、`numpy 2.5.5`、`scipy 1.18.1`、`onnxruntime 1.32.0`、`rembg 2.0.88`
  - 动漫抠图模型 `isnet-anime.onnx` 已缓存于 `C:\Users\均\.rembg\models\isnet-anime\`。
  - **生图与抠图铁律**：以后生成新角色立绘时**禁止任何背景装饰元素**，且使用**纯平高对比单色底**（如绿幕或中性灰蓝底，避免与白衣服撞色）；抠完后务必合成到纯黑底复检边缘与白衣完整性。
- **前端防缓存约定**：`index.html` 中资源目前为 `?v=9` / `?v=8`，`game.js` 中 `ASSET_VER = "7"`；后续替换图片或脚本时顺手递增版本号即可。

---

## 4. 下一阶段建议路线（供新对话直接开工）

1. **拓展 Day 2 剧情《B 站大学收藏夹公开处刑》**：
   - 在 `docs/scripts/` 编写 `chapter2_day2.md` 并接入 `demo/script.js`；
   - 补强苏迪借用电脑发现 47 个 `00:00` 速通视频的爆笑审判名场面，以及安达居中调解触发 `LATCH 2` 的互动小游戏。
2. **补充配角表情差分与新场景背景**：
   - 为安达补充 1~2 张表情差分（吃瓜看戏 / 认真翻译），并制作高校食堂 / 雨夜停电实验室背景（严格遵守纯色底/零乱码规范）。
3. **上线分享与收集试玩反馈**：
   - 使用已准备好的 GitHub Pages / Vercel / Cloudflare Pages / Netlify Drop 发布在线链接，分享至校园群或 B 站收集试玩节奏反馈后再推进 Day 3《白学修罗场》重大分支。
