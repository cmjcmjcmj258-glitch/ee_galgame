# 公共领域（CC0 / Public Domain）音频素材采购与设计指南

本文档为《心动工作点》规划了一套**零版权风险、可免费商用与开源发布**的 **CC0 / 公共领域（Public Domain）** 音乐与音效方案，并按游戏内具体场景给出对应的素材来源与检索方式。

---

## 1. 声音世界观设计（音乐也能玩“模电 × 数电”梗！）

将两位女主的学科属性直接映射到听觉上，用极低成本做出极高辨识度：

- **林莫（模电 · 连续/温暖）**：以**原声钢琴、弦乐、温暖模拟合成器（Analog Pad / Lo-fi）**为主——连续、柔和、富有起伏。
- **苏迪（数电 · 离散/精确）**：以**干脆的方波 Chiptune、清脆电子节拍、精准脉冲音色**为主——利落、机械感、强节奏。
- **周教授（电路分析 · 压迫感）**：低频悬疑电子底噪 / 节拍滴答声。
- **混合信号真结局（Mixed-Signal）**：钢琴旋律 × 电子 Chiptune 节奏融合。

---

## 2. 严格公有领域 / CC0 音乐来源（BGM）

> **版权避坑提示**：优先选择明确标注 **`CC0 1.0 Universal` 或 `Public Domain`** 的曲目（可自由修改、循环剪辑、商用，且不强制署名）。若用到 `CC-BY` 曲目（如部分 Incompetech / OpenGameArt 曲目），只需在游戏片尾鸣谢页写上作者名即可。

| 平台 / 素材包 | 授权类型 | 推荐风格与适用场景 | 检索/获取建议 |
| :--- | :--- | :--- | :--- |
| **OpenGameArt** (`opengameart.org`) | 支持筛选 **CC0** | 视觉小说钢琴、Chiptune 电子乐、Lo-fi、Boss 压迫感无缝循环曲 | 进入 Music 分类，**勾选 `CC0` 协议筛选**（注：本项目 Demo 的 4 首实装 CC0 BGM 均已直接从此站下载并归档在 `demo/assets/audio/`）。 |
| **itch.io CC0 游戏音乐包** | 100% CC0 | 高完成度成套无缝循环配乐 | 推荐创作者：<br>• **Tallbeard Studios**（*FREE Music Loop Bundle*，海量电子/复古无缝循环）<br>• **HydroGene**（*16-bit / 8-bit Music Packs*，高旋律感电子+钢琴风，极适配 Galgame） |
| **Musopen** (`musopen.org`) | Public Domain / CC0 录音 | 林莫个人线 / 雨夜走心纯爱钢琴 | 挑选明确标注 **Public Domain / CC0** 的经典钢琴独奏（如萨蒂 *Gymnopédie No.1*、德彪西 *Clair de Lune*、肖邦夜曲），自带“连续模拟信号”的温柔文艺感。 |
| **Chosic（CC0 标签）** (`chosic.com`) | 按标签筛选 **CC0** | 深夜实验室 Lo-fi / Chill-hop | 搜索时务必开启 **Public Domain / CC0** 过滤，挑选节奏舒缓的深夜学习向 Lo-fi 循环曲。 |

---

## 3. 严格 CC0 音效来源（SFX）

| 平台 / 工具 | 授权类型 | 对应本作所需音效 | 获取方式 |
| :--- | :--- | :--- | :--- |
| **Kenney Audio** (`kenney.nl/assets?q=audio`) | 100% CC0 | 全部 UI 交互音、按钮微动开关、示波器旋钮咔哒声、系统提示音 | 直接下载官方免费整包：<br>• **Interface Sounds**（100 个清脆点击/开关）<br>• **Digital Audio**（电子蜂鸣与逻辑提示音）<br>• **Sci-Fi Sounds**（电子科技感音效）<br>• **UI Audio**（50 个界面按键变体） |
| **Freesound** (`freesound.org`) | 勾选 **Creative Commons 0 (CC0)** 筛选 | 芯片短路爆裂滋啦声、万用表蜂鸣、敲击示波器、推门/脚步声、雨夜环境音 | 搜索前先勾选左侧 **`Creative Commons 0`** 过滤器，常用英文关键词：<br>• `electric spark` / `short circuit`（芯片冒烟）<br>• `multimeter beep` / `electronic beep`（万用表/警报）<br>• `door open` / `footsteps`（周教授巡查）<br>• `plastic tap`（拍示波器） |
| **jsfxr / ChipTone**（网页工具） | 生成物归你所有（CC0） | 苏迪专属“毛刺（Glitch）”音效、时钟上升沿滴答、8-bit 选项确认与复位音 | 打开网页版 `sfxr.me`（jsfxr）或 `sfbgames.itch.io/chiptone`，调波形导出 `.wav` / `.ogg` 即可。 |

---

## 4. 序章 + MVP Demo 音频采购清单（最小可用表）

将找到的素材统一转码为 `.ogg`（或 `.mp3`）放入 `assets/audio/`，按以下文件名存放即可直接对接剧本注释：

### BGM（共 4 首即可跑通序章）
| 剧本 ID | 建议文件 | 风格要求 | 推荐去处 |
| :--- | :--- | :--- | :--- |
| `bgm_lab_late_night_lofi` | `assets/audio/bgm/lab_lofi.ogg` | 深夜安静带微弱电子感的 Lo-fi 循环 | Chosic (CC0) / OpenGameArt (CC0) |
| `bgm_comedy_argument` | `assets/audio/bgm/comedy_argue.ogg` | 轻快跳脱、带拌嘴喜剧感的电子/拨弦乐 | FreePD (*Comedic*) / Tallbeard Studios |
| `bgm_boss_zhou_tension` | `assets/audio/bgm/boss_tension.ogg` | 低沉悬疑、带压迫感的电子底噪/节拍 | FreePD (*Suspense/Tension*) |
| `bgm_hopeful_synth` | `assets/audio/bgm/hopeful_synth.ogg` | 明朗带点燃感的青春合成器电子乐 | HydroGene / OpenGameArt (CC0) |

### SFX（共 8 个即可跑通序章）
| 剧本 ID | 用途 | 推荐来源 |
| :--- | :--- | :--- |
| `se_tap_plastic` | 拍打示波器外壳 | Freesound (CC0: `plastic tap`) |
| `se_wechat_voice` / `se_call_end` | 伍哥语音来电 & 挂断 | Kenney *Digital Audio* |
| `se_chip_pop_spark` / `se_chip_explode_loud` | 芯片反接爆裂冒青烟 | Freesound (CC0: `electric spark` + `pop`) |
| `se_thud_desk` | 熬夜晕倒趴桌闷响 | Freesound (CC0: `thud`) |
| `se_heavy_footsteps` + `se_door_open` | 周教授查房压迫感出场 | Freesound (CC0: `footsteps`, `door open`) |
| `se_switch_click` / `se_power_on_chime` | 上电合闸 & 双通道示波器起振 | Kenney *Interface Sounds* + jsfxr |

---

## 5. 音频归档与合规自查清单

每次下载公共领域/CC0 音频素材入库时，建议在 `assets/audio/LICENSES.md` 中顺手记一行：
- **文件名** | **原曲名/作者** | **来源链接** | **确认协议（CC0 / Public Domain / CC-BY）**
- 所有 BGM 统一做响度归一化（建议 `-16 LUFS` 左右，BGM 音量略低于后续可能的语音或音效，避免对话时吵耳朵）。
- 若用于网页版播放，优先导出 `.ogg` 或 `.mp3`（体积小，加载快），并检查循环首尾无明显爆音。
