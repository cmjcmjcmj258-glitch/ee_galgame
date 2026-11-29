// Complete Playable Day 0 (Prologue) + Day 1 Script Data for EE-Galgame Demo

window.PROLOGUE_SCRIPT = [
  // =========================================================================
  // DAY 0 · 序章《电子元件是靠青烟工作的》
  // =========================================================================

  // ================= Scene 1: 凌晨三点的盘丝洞 =================
  {
    id: "s1_start",
    bg: "lab_304_night",
    bgMode: "normal",
    bgm: "lofi",
    oscMode: ["noise", "50Hz 强杂波"],
    clockText: "03:14:00",
    chapter: "Day 0 · 凌晨三点的盘丝洞",
    speaker: null,
    text: "凌晨三点十四分。\n桌子上整齐码着两罐空能量饮料、一杯喝剩冰块的生椰拿铁，以及一块插满彩色杜邦线、拓扑结构堪比<strong>盘丝洞</strong>的面包板。"
  },
  {
    speaker: null,
    text: "作为一名标准的脆皮大二电子系大学生，我此刻的精神状态非常美丽。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    tag: "大二电子人",
    text: "“……不对啊。刚才在 <strong>Multisim</strong> 里仿真明明是 100 分的完美正弦波，怎么焊到板子上就变成心电图停搏了？”"
  },
  {
    sfx: "tap_plastic",
    shake: true,
    speaker: null,
    text: "我试着像实验课老师教的那样，轻轻拍了一下示波器外壳，又把手往电路板上方凑了凑。\n奇迹发生了——示波器原本死寂的直线，猛地蹿出一条剧烈抽搐的 <strong>50Hz 工频杂波</strong>。手一拿开，波形又没了。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“好家伙，电路没起振，我先成人体天线了。”"
  },
  {
    sfx: "wechat",
    voiceCall: true,
    speaker: "伍哥（NE555 · 语音）",
    speakerClass: "speaker-wuge",
    tag: "宿舍义父",
    text: "“喂兄弟，还没回宿舍呢？板子调出来没？我跟你说别死磕那颗破运放了，听义父一句劝——<strong>万物皆可 555</strong>，实在不行咱拿 NE555 凑合搭个振荡器，先把下周答辩糊弄过去！”"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“不行啊伍哥！周教授说了，这次必须模拟前端配数字后端，拿 555 糊弄他一眼就看穿了！再给我十分钟，我换个接法——<strong>优势在我！</strong>”"
  },
  {
    speaker: "伍哥（NE555 · 语音）",
    speakerClass: "speaker-wuge",
    tag: "宿舍义父",
    text: "“行行行，你悠着点别把电源接反了，咱实验室最后两片运放可全在你桌上了啊。挂了，哥们打把游戏睡觉了。”"
  },
  {
    sfx: "call_end",
    voiceCall: false,
    speaker: null,
    text: "挂断语音，眼皮已经开始打架，眼前红黑两根电源线渐渐重影。\n我深吸一口气，自信地把电源鳄鱼夹往芯片引脚上一搭——"
  },
  {
    sfx: "chip_pop",
    shake: true,
    flash: "rgba(255, 255, 255, 0.85)",
    bg: "lab_304_smoke",
    oscMode: ["dead", "SIGNAL LOST"],
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“……卧槽！！烫烫烫！！”"
  },
  {
    speaker: null,
    text: "一股电子人刻进 DNA 的焦糊味瞬间充斥鼻腔。\n我呆滞地看着那缕飘散在半空、甚至透着一丝圣洁感的<strong>青烟</strong>，脑海里闪过学长临终前（指毕业前）的忠告：\n<em>“记住，所有电子元件都是靠密封在里面的青烟工作的。一旦青烟跑出来了，它就死了。”</em>"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“完了……烟跑了，我的学分也跟着它一起羽化登仙了……”"
  },
  {
    sfx: "thud",
    bgMode: "blur",
    bgm: null,
    speaker: null,
    text: "视线一阵天旋地转，我一头栽倒在了冰凉的实验台上……"
  },

  // ================= Scene 2: 盘丝洞审判庭 =================
  {
    id: "s2_start",
    bg: "lab_304_night",
    bgMode: "bright",
    bgm: "comedy",
    oscMode: ["argue", "削顶失真 / 争吵"],
    chapter: "Day 0 · 盘丝洞审判庭",
    speaker: "？？？A",
    speakerClass: "speaker-linmo",
    text: "“你醒了没有？！正负极都能接反，你的直流偏置是拿脚算出来的吗？！”"
  },
  {
    speaker: "？？？B",
    speakerClass: "speaker-sudi",
    text: "“冷静，林莫。你的情绪波形已经严重削顶失真了。按照他的操作水平，直接判定逻辑能力为 <strong>0</strong> 并执行异步清零才是最优解。”"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“……嗯？哪来的学姐……等等，实验室大门不是锁了吗？你们怎么进来的？”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-hop" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“怎么进来的？是你刚才拿反向电压硬生生把我热击穿炸出来的！\n你看看你干的好事！好好的线性放大区不走，非要把我往死里怼！我现在整个人都在<strong>温漂</strong>，温度高得快自激振荡了！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“更致命的错误在这里。\n第一，模拟地和数字地没有共地；第二，三颗 74LS 芯片输入端悬空；第三，这堆杜邦线的走线方式严重违背人类美学。\n综合评估：你距离挂科仅剩一个时钟周期。”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-jitter" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“喂，苏迪！别拿着你那套冷冰冰的 <strong>0</strong> 和 <strong>1</strong> 在这指指点点！他明明是先把我的运放烧了，要算账也是我先来！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“典型的模拟思维——效率低下、抗干扰能力差、稍微受点刺激就炸毛。难怪现在芯片里 90% 的面积都归我管。”"
  },
  {
    sprites: { left: { img: "lin_mo_blush", anim: "anim-jitter" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“你再说一遍？！没有我做前端采样放大，真实世界里连风声和心跳都传不到你那堆破门电路里！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di" }, active: "none" },
    speaker: null,
    text: "等等……林莫（模电）？苏迪（数电）？\n我低头看了一眼桌子——我那两本被翻烂的《模拟电子技术基础》和《数字电子技术基础》，此刻正安安静静地摊开着，<strong>书页上空无一字</strong>。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "<em>（我通宵焊板子焊出幻觉了？！不对，这俩人吵架怎么连我大脑里的示波器都在跟着震动啊！）</em>"
  },

  // --- 互动选项 1 ---
  {
    id: "choice_1",
    type: "choice",
    prompt: "面对两位大佬的混合双打，你决定——",
    choices: [
      {
        key: "A",
        tone: "tone-gold",
        label: "转向林莫硬着头皮夸：“林莫同学，其实你刚才生气的弧度……特别像完美的正弦波，一点都不失真！”",
        effects: { linMo: +15 },
        goto: "c1_branch_a"
      },
      {
        key: "B",
        tone: "tone-cyan",
        label: "转向苏迪用魔法打败魔法：“根据真值表，熬夜=1 且手滑=1 推出接反=1，逻辑闭环，不该全怪我！”",
        effects: { suDi: +15 },
        goto: "c1_branch_b"
      },
      {
        key: "C",
        tone: "tone-cyan",
        label: "光速滑跪端水：“两位姑奶奶我已老实求放过！芯片我赔，地线我接，我现在就给二位把共地焊上！”",
        effects: { linMo: +8, suDi: +8, sync: +1 },
        goto: "c1_branch_c"
      }
    ]
  },

  // Branch A
  {
    id: "c1_branch_a",
    sprites: { left: { img: "lin_mo_blush", anim: "anim-blush" }, right: { img: "su_di" }, active: "left" },
    oscMode: ["smooth", "CH1 温漂红温"],
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "温漂红温 +1",
    text: "“哈、哈啊？！你在胡说八道什么啊！谁要听你这种直流偏置拉满的土味情话！\n……咳！不过看你认错还算诚恳，刚才烧芯片这点小事……<strong>高阶无穷小，工程上忽略不计</strong>就是了。”"
  },
  {
    sprites: { left: { img: "lin_mo_blush" }, right: { img: "su_di" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "低通滤波中",
    text: "“低级噪音。已自动开启带阻滤波，屏蔽刚才三秒的语音输入。”",
    goto: "s3_boss"
  },

  // Branch B
  {
    id: "c1_branch_b",
    sfx: "glitch",
    glitch: true,
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di_blush", anim: "anim-glitch" }, active: "right" },
    oscMode: ["smooth", "CH2 检测到毛刺"],
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "竞争冒险毛刺",
    text: "“……强词夺理。把‘手滑’定义为合法输入变量，逻辑上属于偷换概念。\n……但真值表居然真的跑通了。啧，算你通过编译。暂缓清零。”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-jitter" }, right: { img: "su_di_blush" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“喂！你居然跟她一唱一和？你们这些学数电的真是一点情商都没有！”",
    goto: "s3_boss"
  },

  // Branch C
  {
    id: "c1_branch_c",
    sprites: { left: { img: "lin_mo_smile", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    oscMode: ["smooth", "双通道同步 +1"],
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“噗……怎么突然就‘已老实’了？行吧，至少你知道共地（GND）的重要性，比我上一届带过的愣头青强一点。”"
  },
  {
    sprites: { left: { img: "lin_mo_smile" }, right: { img: "su_di_smile" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“认错延迟低于 1 秒，态度记为高电平。先把你那根悬空的信号线插回去再说话。”",
    goto: "s3_boss"
  },

  // ================= Scene 3: 周教授的死亡通牒 =================
  {
    id: "s3_boss",
    sfx: "boss_enter",
    bgm: "boss",
    bgMode: "boss",
    oscMode: ["boss", "强干扰源逼近"],
    chapter: "Day 0 · 周教授的死亡通牒",
    sprites: { left: { img: "lin_mo", anim: "anim-jitter" }, right: { img: "su_di", anim: "anim-jitter" }, active: "none" },
    speaker: "林莫 & 苏迪",
    speakerClass: "speaker-linmo",
    text: "“嘘！走廊有极强干扰源靠近！”"
  },
  {
    sprites: { center: { img: "prof_zhou", anim: "anim-boss" }, active: "center" },
    shake: true,
    flash: "rgba(255, 60, 70, 0.25)",
    speaker: "周教授",
    speakerClass: "speaker-zhou",
    tag: "电路分析本尊",
    text: "“小陆啊，凌晨三点半还不睡，挺拼啊。\n……嗯？怎么一股熟悉的烤芯片味？”"
  },
  {
    sprites: { center: { img: "prof_zhou" }, active: "none" },
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“周、周教授好！我刚才在测试……测试运放的极限热稳定性！”"
  },
  {
    sprites: { center: { img: "prof_zhou", anim: "anim-boss" }, active: "center" },
    countdown: true,
    clockText: "168:00:00",
    speaker: "周教授",
    speakerClass: "speaker-zhou",
    tag: "KCL / KVL 审判者",
    text: "“呵，那你测得挺彻底，芯片魂都飞了。\n我提醒你一句啊，离电赛模拟验收暨课程大作业答辩，<strong>正好还剩 7 天</strong>。\n连基尔霍夫定律和共地都没整明白，下周五要是再调不出东西——<strong>轻舟可就要撞大冰山了</strong>。明年大二《电路分析》和《两电》重修班第一排，老师给你留个 VIP 专座。”"
  },
  {
    sprites: { active: "none" },
    bgMode: "normal",
    bgm: "hopeful",
    oscMode: ["argue", "倒计时 168:00:00"],
    speaker: null,
    text: "实验室大门缓缓合上，沉重的脚步声远去。我双腿一软，直接滑坐回椅子上。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“……寄了。这次是真的彻彻底底寄了。”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    bgMode: "bright",
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“喂，别摆出一副要玉玉的表情行不行？传出去我‘魔电’的脸往哪搁！\n听好了，既然是你把我们具象化出来的，这七天……我可以勉为其难教你调好静态工作点。<strong>虚短、虚断</strong>什么的，我也可以手把手教你。前提是——不准再把我气到饱和！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“168 小时倒计时已启动。很遗憾，目前我的运行环境也被绑定在这间实验室里。如果你挂科退场，我们同样会被强制下电复位。\n所以未来七天，请严格服从我的时钟沿节拍。只要按我的逻辑走，通关概率为 <strong>100%</strong>。”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di" }, active: "none" },
    speaker: "林莫 & 苏迪",
    speakerClass: "speaker-sudi",
    text: "“不过丑话说在前头——别指望我和她和平共处！”"
  },

  // ================= Scene 4: 上电前的最后抉择 =================
  {
    id: "s4_prechoice",
    chapter: "Day 0 · 上电前的最后抉择",
    speaker: null,
    text: "我低头看了眼桌面上刚换上去的<strong>最后一颗备用运放芯片</strong>。\n不管怎么说，今晚必须先把最基础的供电模块焊好并调出稳定波形，明天才能正式开工。"
  },
  {
    id: "choice_2",
    type: "choice",
    prompt: "拿起电烙铁准备给新板子上电前，你决定——",
    choices: [
      {
        key: "A",
        tone: "tone-gold",
        label: "老老实实打开调试台：接好共地（GND）、焊上 0.1μF 去耦电容，并亲手调准林莫的静态工作点！",
        goto: "s4_tuner"
      },
      {
        key: "B",
        tone: "tone-danger",
        label: "“切，刚才只是意外！Multisim 里都没加去耦电容，现实里包行的！直接上电，优势在我！”",
        goto: "be0_explode"
      }
    ]
  },

  // --- Branch A: 实操调试台小游戏 → 序章通关 → 无缝直通 Day 1！ ---
  {
    id: "s4_tuner",
    type: "tuner_minigame",
    nextId: "s4_clear_1"
  },
  {
    id: "s4_clear_1",
    sfx: "power_on",
    oscMode: ["locked", "双通道完美锁定"],
    gndOk: true,
    sprites: { left: { img: "lin_mo_smile", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "线性放大区 · Q点锁定",
    text: "“……哼，居然不仅接了共地和去耦电容，还把我这边的静态工作点调得这么平滑……算你还有点救。”"
  },
  {
    sprites: { left: { img: "lin_mo_smile" }, right: { img: "su_di_smile", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "自检通过 · CLK SYNC",
    text: "“电源纹波在允许范围内，方波边沿陡峭无毛刺。系统自检通过——欢迎来到七天极限攻略，陆同学。”"
  },
  {
    type: "ending",
    kind: "clear",
    tag: "PROLOGUE CLEAR · 序章通关",
    title: "双通道起振成功！",
    desc: "你成功保住了实验室最后一片运放，稳住了林莫的静态工作点，也通过了苏迪的首次逻辑自检。现在点击下方按钮，立即进入白天实装章节 Day 1《Multisim 100 分，现实 0 分》！",
    showPreview: true,
    previewTitle: "Day 1 正式登场角色（现已实装！）",
    continueTarget: "d1_s1_start",
    continueLabel: "▶ 继续推进：进入 Day 1《Multisim 100 分，现实 0 分》"
  },

  // --- Branch B: BE0 青烟再起 ---
  {
    id: "be0_explode",
    sfx: "chip_explode",
    shake: true,
    flash: "rgba(255, 80, 60, 0.78)",
    bg: "lab_304_smoke",
    oscMode: ["dead", "THERMAL BREAKDOWN"],
    bgm: null,
    sprites: { left: { img: "lin_mo", anim: "anim-jitter" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "热击穿 · 冒烟中",
    text: "“……实验室最后一片运放，也没了呢。”"
  },
  {
    sfx: "glitch",
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di", anim: "anim-glitch" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "ASYNC RESET",
    text: "“确认该用户无法通过基础图灵测试。执行异步清零，再见。”"
  },
  {
    type: "ending",
    kind: "bad",
    tag: "BAD END 0 · 速通彩蛋",
    title: "《电子元件靠青烟工作（二周目）》",
    desc: "永远不要轻信“仿真 100 分，实物包行”。点击下方【异步复位】直接回到上电前的选项，这次请老老实实测共地、调 Q 点！",
    retryTarget: "choice_2"
  },

  // =========================================================================
  // DAY 1 · 《Multisim 100 分，现实 0 分》
  // =========================================================================

  // ================= Day 1 Scene 1: 白天开灯，仿真幻灭 =================
  {
    id: "d1_s1_start",
    bg: "lab_304_day",
    bgMode: "day",
    bgm: "comedy",
    countdown: true,
    gndOk: true,
    clockText: "161:30:00",
    oscMode: ["smooth", "Day 1 上电准备"],
    chapter: "Day 1 · Multisim 100 分，现实 0 分",
    sprites: { active: "none" },
    speaker: null,
    text: "第二天上午十点。\n明亮的阳光斜斜照进 304 综合实验室，把昨晚凌晨三点的阴间氛围一扫而空。我顶着一对标准黑眼圈，满怀信心把主放大电路接上信号源。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    tag: "大二电子人",
    text: "“昨晚已经接好共地、调出完美 Q 点了——刚才在 <strong>Multisim</strong> 里跑了一遍全电路仿真，增益精确到小数点后两位，波形丝滑得像刚开封的德芙！”"
  },
  {
    sfx: "switch",
    oscMode: ["noise", "50Hz 工频大暴走"],
    shake: true,
    speaker: null,
    text: "我自信按下示波器的 <code>AUTO</code> 键。\n屏幕闪烁两下——一条宛如狂躁心电图般的 <strong>50Hz 工频杂波</strong> 瞬间铺满了整个 CH1 通道，正弦波连个影子都没有。"
  },
  {
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“……不是吧？！Multisim 里明明 100 分，怎么一上真实面包板直接归零了？！”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“噗——你居然真信仿真软件里那套理想模型啊？Multisim 里的元器件个个都是不食人间烟火的圣人，零温漂、零寄生电容、连导线都没有分布电感。\n再看看你眼前这团五颜六色的<strong>盘丝洞杜邦线</strong>，每根线绕得跟无线电接收线圈一样，不把整栋实验楼的 50Hz 交流电全收进来才怪！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“补充一组统计数据：仿真 100 分，实物 0 分。陆同学，你的工程落地率正好等于你本学期的早八出勤率。”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di" }, active: "none" },
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“救命，你们俩能不能别在大白天就开启混合双打模式……”"
  },

  // ================= Day 1 Scene 2: 人体天线名场面 & 伍哥携 555 破门救急 =================
  {
    id: "d1_s2_antenna",
    sprites: { left: { img: "lin_mo", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“行了别嚎了，把手伸过来，按住我这边输入端的屏蔽线——对，慢慢往面包板这边靠，别抖！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di" }, active: "none" },
    speaker: null,
    text: "我顺着林莫的指挥往前俯身，手掌悬在运放芯片上方几厘米，整个人不自觉地贴近了林莫身侧。"
  },
  {
    sfx: "power_on",
    oscMode: ["smooth", "CH1 极度丝滑！"],
    effects: { linMo: +5 },
    sprites: { left: { img: "lin_mo_blush", anim: "anim-blush" }, right: { img: "su_di" }, active: "left" },
    speaker: null,
    text: "奇迹发生了——示波器屏幕上狂跳不止的杂波瞬间归零，CH1 金色正弦波变得圆润饱满，连一丝毛刺都不剩！"
  },
  {
    sprites: { left: { img: "lin_mo_blush", anim: "anim-jitter" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "结温飙升 · 红温中",
    text: "“等、等一下！！你怎么突然靠得这么近啊？！我这边运放的结温都要直线飙升了！\n……不、不是说讨厌你！是因为你刚好形成了<strong>人体静电屏蔽层</strong>，把周围的 50Hz 工频干扰全吸走了！……喂，别乱动！再往前凑两厘米我就要温漂饱和失真了啦！”"
  },
  {
    sfx: "glitch",
    glitch: true,
    sprites: { left: { img: "lin_mo_blush" }, right: { img: "su_di", anim: "anim-glitch" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "过热报警中",
    text: "“警告：CH1 温度读数异常飙升，即将触发热保护关断。陆同学，请立刻与模拟前端保持至少 30 厘米的安全爬电距离。”"
  },
  {
    sprites: { left: { img: "lin_mo_blush" }, right: { img: "su_di" }, active: "none" },
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“哈哈，原来我不仅是人体天线，还是林莫专属的静电屏蔽罩啊。”"
  },
  {
    sprites: { left: { img: "lin_mo_blush", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "温漂 +2",
    text: "“谁、谁要你当专属屏蔽罩啊！赶紧把那团长杜邦线给我剪短换成屏蔽线！”"
  },

  // 伍哥正式立绘登场！
  {
    id: "d1_wuge_enter",
    sfx: "tap_plastic",
    shake: true,
    chapter: "Day 1 · 宿舍义父携 555 破门救急",
    sprites: { center: { img: "wu_ge", anim: "anim-hop" }, active: "center" },
    speaker: "伍哥（NE555）",
    speakerClass: "speaker-wuge",
    tag: "宿舍义父 · 正式登场",
    text: "“哟兄弟！义父给你带冰美式和救命粮来了！听说你昨晚又让芯片羽化登仙了？”"
  },
  {
    sprites: { center: { img: "wu_ge" }, active: "none" },
    speaker: null,
    text: "实验室大门“砰”地一声被推开，林莫和苏迪瞬间退到桌角——普通人看不见她们的具象形态，但在我眼里，她们正抱着胳膊一脸嫌弃地盯着门口。"
  },
  {
    sprites: { center: { img: "wu_ge", anim: "anim-hop" }, active: "center" },
    speaker: "伍哥（NE555）",
    speakerClass: "speaker-wuge",
    tag: "万能工具人",
    text: "“别谢义父！我从宿舍抽屉底翻出来一盒屏蔽短线、一包 <code>0.1μF</code> 瓷片电容，还有咱电赛传家宝——<strong>三颗全新原装 NE555</strong>！\n听义父一句劝，模电那套 Q 点太玄学了，<strong>万物皆可 555</strong>！两颗电阻一颗电容焊上去，方波三角波要啥有啥，实在不行咱拿 555 凑合交差——”"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-jitter" }, center: { img: "wu_ge" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "仅主角可见",
    text: "“喂！！谁准他拿 555 侮辱我高保真模拟前端的？！他那个充放电锯齿波连失真度都过不了审好吗！”"
  },
  {
    sprites: { left: { img: "lin_mo" }, center: { img: "wu_ge" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "罕见统一战线",
    text: "“驳回。用 555 替代精密同步时钟源，时间抖动超出数字逻辑容限三个数量级。陆同学，立刻拒绝该提案。”"
  },
  {
    sprites: { center: { img: "wu_ge" }, active: "none" },
    speaker: "陆同学（我）",
    speakerClass: "speaker-me",
    text: "“谢了伍哥！屏蔽短线和去耦电容我全收下了，555 我也供桌角当护身符！不过这次周教授死盯模数联调，我还是老老实实正经调！”"
  },
  {
    sprites: { center: { img: "wu_ge", anim: "anim-hop" }, active: "center" },
    speaker: "伍哥（NE555）",
    speakerClass: "speaker-wuge",
    tag: "宿舍义父",
    text: "“行啊兄弟，眼神里居然有光了，看来昨晚没白熬！对了，刚才在走廊碰见咱院大一那个特别厉害的学妹<strong>安达</strong>，她说来 304 借块 ADC 评估板顺便围观你调板子。哥们先溜去上选修课了，有事随时摇义父！”"
  },

  // ================= Day 1 Scene 3: 安达登场 & 苏迪逻辑门考核 =================
  {
    id: "d1_anda_enter",
    sfx: "wechat",
    chapter: "Day 1 · 异瞳转换学妹 & 逻辑门考核",
    sprites: { center: { img: "an_da", anim: "anim-hop" }, active: "center" },
    speaker: "安达",
    speakerClass: "speaker-anda",
    tag: "ADC / DAC 学妹 · 正式登场",
    text: "“打扰啦！请问陆学长在吗——哇！学长你这台示波器周围好热闹呀！”"
  },
  {
    sprites: { center: { img: "an_da" }, active: "none" },
    speaker: null,
    text: "门口探进一个元气满满的异瞳双马尾身影——右眼暖琥珀金、左眼冰青蓝，颈间挂着金蓝双色监听耳机，手里正晃着一根渐变 3.5mm 音频线。"
  },
  {
    sprites: { center: { img: "an_da", anim: "anim-hop" }, active: "center" },
    speaker: "安达",
    speakerClass: "speaker-anda",
    tag: "数模转换翻译官",
    text: "“学长你好，我是大一的安达！刚才路过 304 门口就感觉里面的信号场特别热闹——左边是一股暖烘烘、稍微有点容易害羞的金色正弦波，右边是一道超级严厉的青色方波，好像正在隔空斗嘴耶？”"
  },
  {
    sprites: { left: { img: "lin_mo_blush", anim: "anim-jitter" }, center: { img: "an_da" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "红温抗议",
    text: "“什、什么叫‘容易害羞的正弦波’？！这学妹的频谱采样精度怎么这么离谱啊！”"
  },
  {
    sprites: { left: { img: "lin_mo_blush" }, center: { img: "an_da" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“右眼模拟采样，左眼数字量化——她是天生的 <strong>ADC/DAC 混合信号转换体质</strong>。有趣，难怪能直接观测到我们的波形相位。”"
  },
  {
    sprites: { left: { img: "an_da", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "安达",
    speakerClass: "speaker-anda",
    tag: "ADC / DAC 学妹",
    text: "“咦，学长你换上屏蔽短线后，模拟前端的波形已经超漂亮啦！可是后面接数字后端的那颗门控 LED 怎么一直亮红灯呀？信号卡在门口进不去呢。”"
  },
  {
    sprites: { left: { img: "an_da" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    oscMode: ["argue", "CH2 门控锁定中"],
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字逻辑考核官",
    text: "“说得没错。模拟前端借着‘人体屏蔽’和屏蔽短线勉强过关了，现在轮到我的主场——<strong>数字逻辑门控使能模块</strong>。\n听好了，陆同学。要让系统进入联调状态，最终输出 <code>Y</code> 必须为高电平 <strong>1</strong>。但我这个使能端 <code><span class=\"overline\">EN</span></code> 头上带了一根横杠——也就是<strong>低电平有效（Active-Low）</strong>。”"
  },
  {
    sprites: { left: { img: "lin_mo_smile", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "贴心剧透",
    text: "“噗，说白了就是苏迪的<strong>反话傲娇开关</strong>啦！嘴上拨到 <code>0</code> 说‘才不要’，电路里反而立刻放行！”"
  },
  {
    sfx: "glitch",
    glitch: true,
    sprites: { left: { img: "lin_mo_smile" }, right: { img: "su_di_blush", anim: "anim-glitch" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "竞争冒险警告",
    text: "“林、林莫！禁止对标准数字逻辑术语进行毫无根据的人格化解读！\n……咳！总之，陆同学，自己打开调试台把三个拨码开关调通，并在上升沿点亮 <code>LATCH 1</code> 吧！”"
  },

  // --- 苏迪专属：逻辑门 & 低电平有效真值表小游戏 ---
  {
    id: "d1_logic_game",
    type: "logic_minigame",
    nextId: "d1_logic_clear"
  },
  {
    id: "d1_logic_clear",
    sfx: "power_on",
    glitch: true,
    oscMode: ["locked", "LATCH 1 · 模数握手成功"],
    latch: 1,
    effects: { suDi: +12, sync: +1 },
    sprites: { left: { img: "an_da" }, right: { img: "su_di_blush", anim: "anim-glitch" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "毛刺脸红 · LATCH 1",
    text: "“……居然这么快就看穿了 <code><span class=\"overline\">EN</span></code> 的低电平有效逻辑，还在时钟上升沿准时锁存了输出。\n……才、才不是夸你聪明！只是你的输入恰好落在了高电平噪声容限以内……啧，刚才心率怎么出现了一个 2 纳秒的<strong>竞争冒险毛刺</strong>……”"
  },
  {
    sprites: { left: { img: "an_da" }, right: { img: "su_di_smile", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "逻辑认可 · CLK SYNC",
    text: "“——不过，干得不错。<code>LATCH 1</code> 已经点亮，今天你暂时脱离挂科边缘了。”"
  },
  {
    sprites: { left: { img: "an_da", anim: "anim-hop" }, right: { img: "su_di_smile" }, active: "left" },
    speaker: "安达",
    speakerClass: "speaker-anda",
    tag: "混合信号同步 +1",
    text: "“太棒啦！模拟前端和数字逻辑终于第一次顺利握手了！学长，以后林莫学姐和苏迪学姐要是再听不懂对方说话，随时叫我过来当<strong>采样翻译官</strong>哦！”"
  },

  // ================= Day 1 Scene 4: 黄昏放学后的元器件采购抉择 =================
  {
    id: "d1_s4_sunset",
    bg: "lab_304_day",
    bgMode: "sunset",
    bgm: "hopeful",
    clockText: "154:00:00",
    oscMode: ["smooth", "夕阳余晖 · 双通道平稳"],
    chapter: "Day 1 · 夕阳下的采购抉择",
    sprites: { active: "none" },
    speaker: null,
    text: "不知不觉已是下午五点半。\n橘红色的夕阳斜斜洒进 304 实验室，在示波器屏幕上镀了一层温柔的金边。基础模数通路终于打通了第一步，但明天搭建完整滤波与计数模块，还得去补一批精密元器件。"
  },
  {
    sprites: { left: { img: "lin_mo", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "模拟电子技术",
    text: "“明天想把底噪压得更低，我这边需要几颗 <code>1%</code> 精度的金属膜电阻和低噪运放……顺便路过校门口那家奶茶店的时候，你要不要陪我一起去？”"
  },
  {
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di", anim: "anim-hop" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "数字电子技术",
    text: "“器材室六点整关门。如果现在出发，按步行 6 分钟、核对 <code>74HC</code> 高速逻辑门型号 4 分钟计算，完全来得及在截止时钟沿前完成采购。”"
  },
  {
    id: "d1_choice_shop",
    type: "choice",
    prompt: "黄昏放学后的元器件采购，你决定——",
    choices: [
      {
        key: "A",
        tone: "tone-gold",
        label: "陪林莫去挑 1% 金属膜电阻，顺便请她喝一杯校门口的温热烤奶（倾向林莫）",
        effects: { linMo: +15 },
        goto: "d1_branch_a"
      },
      {
        key: "B",
        tone: "tone-cyan",
        label: "跟苏迪按秒表冲器材室，精准核对 74HC 系列高速门电路型号（倾向苏迪）",
        effects: { suDi: +15 },
        goto: "d1_branch_b"
      },
      {
        key: "C",
        tone: "tone-cyan",
        label: "拉上安达组三人小分队，顺便摇伍哥骑小电驴团购全套元器件（混合信号路线）",
        effects: { linMo: +8, suDi: +8, sync: +1 },
        goto: "d1_branch_c"
      }
    ]
  },

  // Day 1 Branch A
  {
    id: "d1_branch_a",
    sprites: { left: { img: "lin_mo_smile", anim: "anim-hop" }, right: { img: "su_di" }, active: "left" },
    oscMode: ["locked", "CH1 线性高增益放大"],
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "线性放大 · 温柔微笑",
    text: "“真、真的要请我喝热烤奶？……咳，既然是你主动提出给我稳定工作温度的，那我就勉为其难答应好了。\n走吧，陆同学——今天不许再把色环电阻的阻值念错咯。”"
  },
  {
    sprites: { left: { img: "lin_mo_smile" }, right: { img: "su_di" }, active: "right" },
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "记录日志中",
    text: "“记账：热饮糖分摄入预计导致 CH1 增益上浮 12%。明天早八请准时归队，不准迟到。”",
    goto: "d1_ending"
  },

  // Day 1 Branch B
  {
    id: "d1_branch_b",
    sfx: "glitch",
    glitch: true,
    sprites: { left: { img: "lin_mo" }, right: { img: "su_di_smile", anim: "anim-hop" }, active: "right" },
    oscMode: ["locked", "CH2 上升沿同步"],
    speaker: "苏迪",
    speakerClass: "speaker-sudi",
    tag: "逻辑认可 · 浅笑",
    text: "“决策延迟 0.8 秒，优先级排序完全正确。……另外，器材室旁边也有自动贩卖机，如果你跑得够快，我可以破例批你 30 秒买一罐无糖苏打水。”"
  },
  {
    sprites: { left: { img: "lin_mo_blush", anim: "anim-jitter" }, right: { img: "su_di_smile" }, active: "left" },
    speaker: "林莫",
    speakerClass: "speaker-linmo",
    tag: "吃醋温漂",
    text: "“喂！苏迪你刚才嘴角明明偷偷翘起来了吧？！陆同学记得顺手把我的金属膜电阻也带回来啊！”",
    goto: "d1_ending"
  },

  // Day 1 Branch C
  {
    id: "d1_branch_c",
    sfx: "power_on",
    sprites: { left: { img: "lin_mo_smile" }, center: { img: "an_da", anim: "anim-hop" }, right: { img: "su_di_smile" }, active: "center" },
    oscMode: ["locked", "SoC 混合信号小分队"],
    speaker: "安达",
    speakerClass: "speaker-anda",
    tag: "全员同步 +1",
    text: "“耶！混合信号采购小分队正式成立！我刚刚给伍哥发消息啦，他说他骑着贴满 555 贴纸的小电驴在楼下等我们！”"
  },
  {
    sprites: { left: { img: "lin_mo_smile", anim: "anim-hop" }, center: { img: "an_da" }, right: { img: "su_di_smile", anim: "anim-hop" }, active: "none" },
    speaker: "林莫 & 苏迪",
    speakerClass: "speaker-anda",
    tag: "难得一致",
    text: "“……算了，看在安达的面子上，今天暂时休战半小时！”",
    goto: "d1_ending"
  },

  // ================= Day 1 通关结算 =================
  {
    id: "d1_ending",
    type: "ending",
    kind: "clear",
    tag: "DAY 1 CLEAR · 第一日通关",
    title: "模数握手！系统初见雏形",
    desc: "你挺过了“Multisim 100 分，现实 0 分”的工科经典毒打，靠人体屏蔽稳住了林莫，在伍哥与安达的助攻下破解了苏迪的低电平有效逻辑门并点亮 LATCH 1！下一章 Day 2《B 站大学收藏夹公开处刑》敬请期待！",
    showPreview: true,
    previewTitle: "下章预告 · Day 2《B 站大学收藏夹公开处刑》",
    previewCustom: "苏迪借用你的笔记本电脑，意外撞破收藏夹里 47 个播放进度 00:00 的《三小时速通模电/数电》……"
  }
];
