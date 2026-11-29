// Core Visual Novel Engine for EE-Galgame Demo (Day 0 + Day 1)

const ASSET_VER = "7";

class GalgameEngine {
  constructor() {
    this.script = window.PROLOGUE_SCRIPT;
    this.indexById = {};
    this.script.forEach((node, idx) => {
      if (node.id) this.indexById[node.id] = idx;
    });

    this.state = this.defaultState();
    this.typing = false;
    this.fullHtml = "";
    this.typeTimer = null;
    this.autoTimer = null;
    this.autoPlay = false;
    this.fastMode = false;
    this.inModal = false;

    this.bindDOM();
    this.bindEvents();
    this.initTruthTable();
    this.preloadAssets();
    this.refreshTitleContinueBtn();
  }

  preloadAssets() {
    [
      `assets/bg/lab_304_night.jpg?v=${ASSET_VER}`,
      `assets/bg/lab_304_smoke.jpg?v=${ASSET_VER}`,
      `assets/bg/lab_304_day.jpg?v=${ASSET_VER}`,
      `assets/sprites/lin_mo.png?v=${ASSET_VER}`,
      `assets/sprites/lin_mo_blush.png?v=${ASSET_VER}`,
      `assets/sprites/lin_mo_smile.png?v=${ASSET_VER}`,
      `assets/sprites/su_di.png?v=${ASSET_VER}`,
      `assets/sprites/su_di_blush.png?v=${ASSET_VER}`,
      `assets/sprites/su_di_smile.png?v=${ASSET_VER}`,
      `assets/sprites/an_da.png?v=${ASSET_VER}`,
      `assets/sprites/wu_ge.png?v=${ASSET_VER}`,
      `assets/sprites/prof_zhou.png?v=${ASSET_VER}`
    ].forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  }

  defaultState() {
    return {
      idx: 0,
      linMo: 50,
      suDi: 50,
      sync: 0,
      gndOk: false,
      latch: 0,
      countdown: false,
      clockText: "03:14:00",
      log: []
    };
  }

  bindDOM() {
    this.el = {
      stage: document.getElementById("stage"),
      bgLayer: document.getElementById("bg-layer"),
      bgImg: document.getElementById("bg-img"),
      flash: document.getElementById("flash-overlay"),
      titleScreen: document.getElementById("title-screen"),
      dialogueShell: document.getElementById("dialogue-shell"),
      dialogueBox: document.getElementById("dialogue-box"),
      dialogueText: document.getElementById("dialogue-text"),
      nameplate: document.getElementById("nameplate"),
      speakerName: document.getElementById("speaker-name"),
      speakerTag: document.getElementById("speaker-tag"),
      advanceCursor: document.getElementById("advance-cursor"),
      choicesLayer: document.getElementById("choices-layer"),
      voiceCall: document.getElementById("voice-call-widget"),
      oscHud: document.getElementById("osc-hud"),
      hudLinMo: document.getElementById("hud-linmo"),
      hudSuDi: document.getElementById("hud-sudi"),
      hudGnd: document.getElementById("hud-gnd"),
      hudLatch: document.getElementById("hud-latch"),
      hudCountdown: document.getElementById("hud-countdown"),
      hudChapter: document.getElementById("hud-chapter"),
      slotLeft: document.getElementById("slot-left"),
      slotCenter: document.getElementById("slot-center"),
      slotRight: document.getElementById("slot-right"),
      spriteLeft: document.getElementById("sprite-left"),
      spriteCenter: document.getElementById("sprite-center"),
      spriteRight: document.getElementById("sprite-right"),
      // Q-Point Tuner modal
      tunerModal: document.getElementById("tuner-modal"),
      swGnd: document.getElementById("sw-gnd"),
      swCap: document.getElementById("sw-cap"),
      rbSlider: document.getElementById("rb-slider"),
      rbReadout: document.getElementById("rb-readout"),
      tunerStatus: document.getElementById("tuner-status"),
      btnPowerCommit: document.getElementById("btn-power-commit"),
      // Su Di Logic Gate modal
      logicModal: document.getElementById("logic-modal"),
      dipA: document.getElementById("dip-a"),
      dipB: document.getElementById("dip-b"),
      dipEn: document.getElementById("dip-en"),
      truthTbody: document.getElementById("truth-tbody"),
      logicStatus: document.getElementById("logic-status"),
      btnLogicCommit: document.getElementById("btn-logic-commit"),
      // Backlog & Ending modals
      logModal: document.getElementById("log-modal"),
      logList: document.getElementById("log-list"),
      endingModal: document.getElementById("ending-modal"),
      endingCard: document.getElementById("ending-card"),
      endingTag: document.getElementById("ending-tag"),
      endingTitle: document.getElementById("ending-title"),
      endingDesc: document.getElementById("ending-desc"),
      endingStats: document.getElementById("ending-stats"),
      endingPreview: document.getElementById("ending-preview"),
      previewTitle: document.getElementById("preview-title"),
      previewCast: document.getElementById("preview-cast"),
      endingActions: document.getElementById("ending-actions"),
      // Title & Control buttons
      btnStart: document.getElementById("btn-start-game"),
      btnStartDay1: document.getElementById("btn-start-day1"),
      btnContinue: document.getElementById("btn-continue-game"),
      btnTitleAudio: document.getElementById("btn-title-audio"),
      btnSave: document.getElementById("btn-save"),
      btnLoad: document.getElementById("btn-load"),
      btnAuto: document.getElementById("btn-auto"),
      btnSkip: document.getElementById("btn-skip"),
      btnLog: document.getElementById("btn-log"),
      btnCloseLog: document.getElementById("btn-close-log"),
      btnAudio: document.getElementById("btn-audio"),
      btnTitle: document.getElementById("btn-title"),
      toast: document.getElementById("toast")
    };
  }

  bindEvents() {
    this.el.btnStart.addEventListener("click", () => {
      window.audioEngine.ensureCtx();
      window.audioEngine.playSfx("power_on");
      this.startNewGame();
    });

    if (this.el.btnStartDay1) {
      this.el.btnStartDay1.addEventListener("click", () => {
        window.audioEngine.ensureCtx();
        window.audioEngine.playSfx("power_on");
        this.startDay1Direct();
      });
    }

    this.el.btnContinue.addEventListener("click", () => {
      window.audioEngine.ensureCtx();
      window.audioEngine.playSfx("click");
      this.loadFromEEPROM(true);
    });

    const toggleAudio = () => {
      const enabled = window.audioEngine.toggleMute();
      this.el.btnAudio.textContent = enabled ? "音频: 开" : "音频: 关";
      this.el.btnTitleAudio.textContent = enabled ? "🔊 CC0 配乐与音效：已开启" : "🔇 CC0 配乐与音效：已静音";
      if (enabled) window.audioEngine.playSfx("click");
    };
    this.el.btnAudio.addEventListener("click", toggleAudio);
    this.el.btnTitleAudio.addEventListener("click", toggleAudio);

    this.el.dialogueBox.addEventListener("click", () => this.handleAdvance());

    document.addEventListener("keydown", (e) => {
      if (this.el.titleScreen && !this.el.titleScreen.classList.contains("hidden")) return;
      if (this.inModal) {
        if (e.key === "Escape") this.closeLog();
        return;
      }
      if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        this.handleAdvance();
      }
    });

    this.el.btnSave.addEventListener("click", () => this.saveToEEPROM());
    this.el.btnLoad.addEventListener("click", () => this.loadFromEEPROM(false));
    this.el.btnAuto.addEventListener("click", () => {
      this.autoPlay = !this.autoPlay;
      this.el.btnAuto.classList.toggle("active", this.autoPlay);
      window.audioEngine.playSfx("switch");
      this.showToast(this.autoPlay ? "已接入外部时钟：自动播放开启" : "外部时钟已断开");
      if (this.autoPlay && !this.typing && !this.inModal) this.scheduleAuto();
    });
    this.el.btnSkip.addEventListener("click", () => {
      this.fastMode = !this.fastMode;
      this.el.btnSkip.classList.toggle("active", this.fastMode);
      window.audioEngine.playSfx("switch");
      this.showToast(this.fastMode ? "超频模式：文字输出加速" : "恢复标称时钟频率");
    });
    this.el.btnLog.addEventListener("click", () => this.openLog());
    this.el.btnCloseLog.addEventListener("click", () => this.closeLog());
    this.el.btnTitle.addEventListener("click", () => this.returnToTitle());

    // Q-Point Tuner events
    const updateTuner = () => this.updateTunerUI();
    this.el.swGnd.addEventListener("change", () => { window.audioEngine.playSfx("switch"); updateTuner(); });
    this.el.swCap.addEventListener("change", () => { window.audioEngine.playSfx("switch"); updateTuner(); });
    this.el.rbSlider.addEventListener("input", updateTuner);
    this.el.btnPowerCommit.addEventListener("click", () => this.finishTuner());

    // Su Di Logic Gate DIP switches
    [this.el.dipA, this.el.dipB, this.el.dipEn].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("click", () => {
        const nextBit = btn.dataset.bit === "1" ? "0" : "1";
        btn.dataset.bit = nextBit;
        btn.classList.toggle("is-high", nextBit === "1");
        btn.querySelector(".dip-knob").textContent = nextBit;
        window.audioEngine.playSfx("switch");
        this.updateLogicUI();
      });
    });
    if (this.el.btnLogicCommit) {
      this.el.btnLogicCommit.addEventListener("click", () => this.finishLogicGame());
    }
  }

  initTruthTable() {
    if (!this.el.truthTbody) return;
    const rows = [
      [0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 1],
      [0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 0]
    ];
    this.el.truthTbody.innerHTML = rows.map(([a, b, en]) => {
      const notEn = en ? 0 : 1;
      const y = (a & b & notEn);
      return `<tr data-key="${a}${b}${en}"><td>${a}</td><td>${b}</td><td>${en}</td><td>${notEn}</td><td>${y}</td></tr>`;
    }).join("");
  }

  refreshTitleContinueBtn() {
    const hasSave = !!localStorage.getItem("ee_galgame_eeprom_v1");
    this.el.btnContinue.disabled = !hasSave;
    this.el.btnContinue.style.opacity = hasSave ? "1" : "0.45";
  }

  startNewGame() {
    this.state = this.defaultState();
    this.el.titleScreen.classList.add("hidden");
    this.el.dialogueShell.classList.remove("hidden");
    this.el.endingModal.classList.add("hidden");
    this.el.tunerModal.classList.add("hidden");
    this.el.logicModal.classList.add("hidden");
    this.inModal = false;
    this.el.oscHud.classList.remove("hud-locked");
    this.el.oscHud.classList.add("hud-dimmed");
    this.clearSprites();
    this.el.bgLayer.className = "";
    this.el.bgImg.src = `assets/bg/lab_304_night.jpg?v=${ASSET_VER}`;
    this.updateHudStats();
    this.renderNode(0);
  }

  startDay1Direct() {
    this.state = {
      idx: this.indexById["d1_s1_start"],
      linMo: 68,
      suDi: 68,
      sync: 1,
      gndOk: true,
      latch: 0,
      countdown: true,
      clockText: "161:30:00",
      log: []
    };
    this.el.titleScreen.classList.add("hidden");
    this.el.dialogueShell.classList.remove("hidden");
    this.el.endingModal.classList.add("hidden");
    this.el.tunerModal.classList.add("hidden");
    this.el.logicModal.classList.add("hidden");
    this.inModal = false;
    this.clearSprites();
    this.updateHudStats();
    this.renderNode(this.state.idx);
  }

  returnToTitle() {
    clearTimeout(this.typeTimer);
    clearTimeout(this.autoTimer);
    window.audioEngine.stopBgm();
    window.oscManager.tunerState.active = false;
    window.oscManager.logicState.active = false;
    this.inModal = false;
    this.clearSprites();
    this.el.bgLayer.className = "";
    this.el.bgImg.src = `assets/bg/lab_304_night.jpg?v=${ASSET_VER}`;
    this.el.endingModal.classList.add("hidden");
    this.el.tunerModal.classList.add("hidden");
    this.el.logicModal.classList.add("hidden");
    this.el.logModal.classList.add("hidden");
    this.el.choicesLayer.classList.add("hidden");
    this.el.dialogueShell.classList.add("hidden");
    this.el.voiceCall.classList.add("hidden");
    this.el.titleScreen.classList.remove("hidden");
    this.refreshTitleContinueBtn();
  }

  showToast(msg) {
    this.el.toast.textContent = msg;
    this.el.toast.classList.remove("hidden");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.el.toast.classList.add("hidden"), 2000);
  }

  saveToEEPROM() {
    try {
      localStorage.setItem("ee_galgame_eeprom_v1", JSON.stringify(this.state));
      window.audioEngine.playSfx("switch");
      this.showToast("✓ 已烧录进度至本地 EEPROM（掉电不丢失）");
      this.refreshTitleContinueBtn();
    } catch {
      this.showToast("烧录失败：浏览器禁用了本地存储");
    }
  }

  loadFromEEPROM(fromTitle) {
    const raw = localStorage.getItem("ee_galgame_eeprom_v1");
    if (!raw) {
      this.showToast("EEPROM 为空，请先点击【烧录 EEPROM】存档");
      return;
    }
    try {
      this.state = Object.assign(this.defaultState(), JSON.parse(raw));
      if (fromTitle) {
        this.el.titleScreen.classList.add("hidden");
        this.el.dialogueShell.classList.remove("hidden");
      }
      this.el.endingModal.classList.add("hidden");
      this.el.tunerModal.classList.add("hidden");
      this.el.logicModal.classList.add("hidden");
      this.inModal = false;
      this.updateHudStats();
      this.renderNode(this.state.idx);
      this.showToast("↺ 异步复位完成：已恢复 EEPROM 进度");
    } catch {
      this.showToast("读取 EEPROM 失败");
    }
  }

  updateHudStats() {
    this.el.hudLinMo.textContent = this.state.linMo;
    this.el.hudSuDi.textContent = this.state.suDi;
    window.oscManager.linMoAmp = Math.min(1.1, 0.45 + this.state.linMo / 110);

    if (this.state.gndOk) {
      this.el.hudGnd.textContent = "GND: 已共地";
      this.el.hudGnd.classList.add("ok");
      this.el.oscHud.classList.add("hud-locked");
      this.el.oscHud.classList.remove("hud-dimmed");
    } else {
      this.el.hudGnd.textContent = "GND: 未共地";
      this.el.hudGnd.classList.remove("ok");
    }

    if (this.el.hudLatch) {
      this.el.hudLatch.textContent = `LATCH: ${this.state.latch || 0}/3`;
      this.el.hudLatch.classList.toggle("ok", (this.state.latch || 0) > 0);
    }

    if (this.state.countdown) {
      this.el.hudCountdown.textContent = this.state.clockText || "168:00:00";
      this.el.hudCountdown.classList.add("countdown");
    } else {
      this.el.hudCountdown.textContent = this.state.clockText || "03:14:00";
      this.el.hudCountdown.classList.remove("countdown");
    }
  }

  clearSprites() {
    [this.el.slotLeft, this.el.slotCenter, this.el.slotRight].forEach((slot) => {
      slot.classList.remove("visible", "dimmed", "active-speaker", "anim-hop", "anim-jitter", "anim-blush", "anim-glitch", "anim-boss");
    });
  }

  applySprites(spec) {
    if (!spec) return;
    const map = [
      { key: "left", slot: this.el.slotLeft, img: this.el.spriteLeft },
      { key: "center", slot: this.el.slotCenter, img: this.el.spriteCenter },
      { key: "right", slot: this.el.slotRight, img: this.el.spriteRight }
    ];
    map.forEach(({ key, slot, img }) => {
      slot.classList.remove("anim-hop", "anim-jitter", "anim-blush", "anim-glitch", "anim-boss", "dimmed", "active-speaker");
      const cfg = spec[key];
      if (!cfg) {
        slot.classList.remove("visible");
        return;
      }
      const targetSrc = `assets/sprites/${cfg.img}.png?v=${ASSET_VER}`;
      if (!img.getAttribute("src") || !img.getAttribute("src").endsWith(targetSrc)) {
        img.src = targetSrc;
      }
      slot.classList.add("visible");
      if (spec.active && spec.active !== "none") {
        if (spec.active === key) slot.classList.add("active-speaker");
        else slot.classList.add("dimmed");
      }
      if (cfg.anim) {
        void slot.offsetWidth;
        slot.classList.add(cfg.anim);
      }
    });
  }

  applyEffects(effects) {
    if (!effects) return;
    if (effects.linMo) this.state.linMo = Math.min(100, this.state.linMo + effects.linMo);
    if (effects.suDi) this.state.suDi = Math.min(100, this.state.suDi + effects.suDi);
    if (effects.sync) this.state.sync += effects.sync;
    this.updateHudStats();
  }

  renderNode(idx) {
    clearTimeout(this.typeTimer);
    clearTimeout(this.autoTimer);

    if (idx < 0 || idx >= this.script.length) return;
    this.state.idx = idx;
    const node = this.script[idx];

    if (node.chapter) this.el.hudChapter.textContent = node.chapter;
    if (node.bg) {
      this.el.bgImg.src = `assets/bg/${node.bg}.jpg?v=${ASSET_VER}`;
    }
    if (node.bgMode) {
      this.el.bgLayer.className = "";
      if (node.bgMode !== "normal") this.el.bgLayer.classList.add(`mode-${node.bgMode}`);
    }
    if (node.bgm !== undefined) window.audioEngine.playBgm(node.bgm);
    if (node.sfx) window.audioEngine.playSfx(node.sfx);
    if (node.oscMode) window.oscManager.setMode(node.oscMode[0], node.oscMode[1]);
    if (node.glitch) window.oscManager.triggerGlitch(32);
    if (node.smoke) window.oscManager.triggerSmoke(node.smoke.duration, node.smoke.intensity);
    if (node.shake) {
      this.el.stage.classList.remove("shake");
      void this.el.stage.offsetWidth;
      this.el.stage.classList.add("shake");
    }
    if (node.flash) {
      this.el.flash.style.background = node.flash;
      this.el.flash.style.opacity = "1";
      setTimeout(() => { this.el.flash.style.opacity = "0"; }, 180);
    }
    if (node.voiceCall !== undefined) {
      this.el.voiceCall.classList.toggle("hidden", !node.voiceCall);
    }
    if (node.countdown !== undefined) this.state.countdown = node.countdown;
    if (node.clockText) this.state.clockText = node.clockText;
    if (node.gndOk) this.state.gndOk = true;
    if (node.latch !== undefined) this.state.latch = Math.max(this.state.latch || 0, node.latch);
    if (node.effects) this.applyEffects(node.effects);
    this.updateHudStats();

    if (node.sprites) this.applySprites(node.sprites);

    // Special node types
    if (node.type === "choice") {
      this.renderChoices(node);
      return;
    }
    if (node.type === "tuner_minigame") {
      this.openTuner(node.nextId);
      return;
    }
    if (node.type === "logic_minigame") {
      this.openLogicGame(node.nextId);
      return;
    }
    if (node.type === "ending") {
      this.openEnding(node);
      return;
    }

    // Standard dialogue node
    this.el.choicesLayer.classList.add("hidden");
    if (node.speaker) {
      this.el.nameplate.className = node.speakerClass || "";
      this.el.nameplate.classList.remove("hidden");
      this.el.speakerName.textContent = node.speaker;
      this.el.speakerTag.textContent = node.tag || "";
      this.el.speakerTag.classList.toggle("hidden", !node.tag);
    } else {
      this.el.nameplate.classList.add("hidden");
    }

    // Push to backlog
    const stripped = node.text.replace(/<[^>]+>/g, "");
    const lastLog = this.state.log[this.state.log.length - 1];
    if (!lastLog || lastLog.text !== stripped) {
      this.state.log.push({ speaker: node.speaker || "旁白", text: stripped });
    }

    this.startTypewriter(node.text);
  }

  startTypewriter(html) {
    this.fullHtml = html;
    this.typing = true;
    this.el.advanceCursor.classList.add("hidden");
    this.el.dialogueText.innerHTML = "";

    const tokens = html.match(/(<[^>]+>|[^<])/g) || [];
    let pos = 0;
    const speed = this.fastMode ? 8 : 26;

    const step = () => {
      if (pos >= tokens.length) {
        this.finishTyping();
        return;
      }
      let chunk = tokens[pos++];
      while (pos < tokens.length && chunk.startsWith("<")) {
        chunk += tokens[pos++];
      }
      this.el.dialogueText.innerHTML = tokens.slice(0, pos).join("");
      if (pos % 4 === 0 && !this.fastMode) window.audioEngine.playSfx("blip");
      this.typeTimer = setTimeout(step, speed);
    };
    step();
  }

  finishTyping() {
    clearTimeout(this.typeTimer);
    this.typing = false;
    this.el.dialogueText.innerHTML = this.fullHtml;
    this.el.advanceCursor.classList.remove("hidden");
    if (this.autoPlay) this.scheduleAuto();
  }

  scheduleAuto() {
    clearTimeout(this.autoTimer);
    this.autoTimer = setTimeout(() => {
      if (this.autoPlay && !this.inModal && !this.typing) {
        this.handleAdvance(true);
      }
    }, this.fastMode ? 700 : 1900);
  }

  handleAdvance(silent = false) {
    if (this.inModal) return;
    if (!this.el.choicesLayer.classList.contains("hidden")) return;

    if (this.typing) {
      this.finishTyping();
      return;
    }

    if (!silent) window.audioEngine.playSfx("click");
    const node = this.script[this.state.idx];
    if (node && node.goto) {
      this.renderNode(this.indexById[node.goto]);
    } else {
      this.renderNode(this.state.idx + 1);
    }
  }

  renderChoices(node) {
    this.inModal = true;
    this.el.choicesLayer.innerHTML = "";
    this.el.choicesLayer.classList.remove("hidden");
    this.el.advanceCursor.classList.add("hidden");

    node.choices.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = `choice-btn ${c.tone || ""}`;
      btn.innerHTML = `<span class="choice-key">${c.key}</span><span>${c.label}</span>`;
      btn.addEventListener("click", () => {
        window.audioEngine.playSfx("switch");
        if (c.effects) this.applyEffects(c.effects);
        this.inModal = false;
        this.el.choicesLayer.classList.add("hidden");
        this.renderNode(this.indexById[c.goto]);
      });
      this.el.choicesLayer.appendChild(btn);
    });
  }

  // ---- Minigame 1: Q-Point Tuner ----
  openTuner(nextId) {
    this.inModal = true;
    this.tunerNextId = nextId;
    this.el.swGnd.checked = false;
    this.el.swCap.checked = false;
    this.el.rbSlider.value = "15";
    window.oscManager.tunerState.active = true;
    this.updateTunerUI();
    this.el.tunerModal.classList.remove("hidden");
  }

  updateTunerUI() {
    const gnd = this.el.swGnd.checked;
    const cap = this.el.swCap.checked;
    const rb = Number(this.el.rbSlider.value);
    window.oscManager.tunerState = { gnd, cap, rb, active: true };

    const kOhm = Math.round(20 + rb * 3.6);
    let zone = "最佳静态工作点 (Q点)";
    if (rb < 44) zone = "截止失真（太冷淡）";
    else if (rb > 56) zone = "饱和失真（过热红温）";
    this.el.rbReadout.textContent = `${kOhm} kΩ · ${zone}`;

    let statusText = "";
    let ok = false;
    if (!gnd) {
      statusText = "状态：未接共地 · 50Hz 强工频干扰";
    } else if (!cap) {
      statusText = "状态：缺少去耦电容 · 电源纹波抖动";
    } else if (rb < 44) {
      statusText = "状态：底部削波（截止区失真），调大 Rb";
    } else if (rb > 56) {
      statusText = "状态：顶部削波（饱和区失真），调小 Rb";
    } else {
      statusText = "✓ 完美线性放大区！Q 点锁定，可合闸上电";
      ok = true;
    }

    this.el.tunerStatus.textContent = statusText;
    this.el.tunerStatus.classList.toggle("ok", ok);
    this.el.btnPowerCommit.disabled = !ok;
  }

  finishTuner() {
    window.oscManager.tunerState.active = false;
    this.el.tunerModal.classList.add("hidden");
    this.inModal = false;
    this.state.linMo = Math.min(100, this.state.linMo + 10);
    this.state.suDi = Math.min(100, this.state.suDi + 10);
    this.state.gndOk = true;
    this.updateHudStats();
    this.renderNode(this.indexById[this.tunerNextId]);
  }

  // ---- Minigame 2: Su Di Active-Low Logic Gate & Truth Table ----
  openLogicGame(nextId) {
    this.inModal = true;
    this.logicNextId = nextId;
    const resetDip = (el, val) => {
      el.dataset.bit = String(val);
      el.classList.toggle("is-high", val === 1);
      el.querySelector(".dip-knob").textContent = String(val);
    };
    resetDip(this.el.dipA, 0);
    resetDip(this.el.dipB, 0);
    resetDip(this.el.dipEn, 1);
    window.oscManager.logicState = { a: 0, b: 0, en: 1, active: true };
    this.updateLogicUI();
    this.el.logicModal.classList.remove("hidden");
  }

  updateLogicUI() {
    const a = Number(this.el.dipA.dataset.bit);
    const b = Number(this.el.dipB.dataset.bit);
    const en = Number(this.el.dipEn.dataset.bit);
    window.oscManager.logicState = { a, b, en, active: true };

    const notEn = en ? 0 : 1;
    const yOut = a & b & notEn;
    const key = `${a}${b}${en}`;

    this.el.truthTbody.querySelectorAll("tr").forEach((tr) => {
      const isActive = tr.dataset.key === key;
      tr.classList.toggle("active", isActive);
      tr.classList.toggle("win", isActive && yOut === 1);
    });

    let msg = "";
    if (yOut === 1) {
      msg = "✓ Y = 1！低电平使能导通，可锁存上升沿！";
    } else if (a === 1 && b === 1 && en === 1) {
      msg = "Y = 0 · 苏迪提示：EN_n 带上划线是低电平有效，1 反而是关门！";
    } else if (en === 0) {
      msg = "Y = 0 · EN_n 已放行，还需将 A 与 B 同时拉高至 1";
    } else {
      msg = "Y = 0 · 请开启 A/B 并将低电平使能 EN_n 拨至 0";
    }

    this.el.logicStatus.textContent = msg;
    this.el.logicStatus.classList.toggle("ok", yOut === 1);
    this.el.btnLogicCommit.disabled = yOut !== 1;
  }

  finishLogicGame() {
    window.oscManager.logicState.active = false;
    this.el.logicModal.classList.add("hidden");
    this.inModal = false;
    this.renderNode(this.indexById[this.logicNextId]);
  }

  // ---- Backlog ----
  openLog() {
    this.inModal = true;
    this.el.logList.innerHTML = this.state.log
      .map((item) => `<div class="log-item"><div class="log-speaker">${item.speaker}</div><div class="log-text">${item.text}</div></div>`)
      .join("");
    this.el.logModal.classList.remove("hidden");
    this.el.logList.scrollTop = this.el.logList.scrollHeight;
  }

  closeLog() {
    this.el.logModal.classList.add("hidden");
    this.inModal = false;
  }

  // ---- Ending / Chapter Clear Card ----
  openEnding(node) {
    this.inModal = true;
    this.el.endingCard.classList.remove("is-bad", "is-clear");
    this.el.endingCard.classList.add(node.kind === "clear" ? "is-clear" : "is-bad");
    this.el.endingTag.textContent = node.tag;
    this.el.endingTitle.textContent = node.title;
    this.el.endingDesc.textContent = node.desc;

    this.el.endingStats.innerHTML = `
      <span class="stat-pill" style="color:var(--gold)">CH1 林莫好感：${this.state.linMo}%</span>
      <span class="stat-pill" style="color:var(--cyan)">CH2 苏迪好感：${this.state.suDi}%</span>
      <span class="stat-pill" style="color:var(--green)">混合信号同步：${this.state.sync}</span>
      <span class="stat-pill" style="color:#a8e6cf">LATCH：${this.state.latch || 0}/3</span>
    `;

    this.el.endingPreview.classList.toggle("hidden", !node.showPreview);
    if (node.showPreview) {
      if (this.el.previewTitle) this.el.previewTitle.textContent = node.previewTitle || "下章预告";
      if (node.previewCustom) {
        this.el.previewCast.innerHTML = `<div style="font-size:13px;color:#cfe0fa;line-height:1.6;">${node.previewCustom}</div>`;
      } else {
        this.el.previewCast.innerHTML = `
          <div class="preview-chip">
            <img src="assets/sprites/an_da.png?v=${ASSET_VER}" alt="安达" />
            <span>安达 · ADC/DAC 学妹</span>
          </div>
          <div class="preview-chip">
            <img src="assets/sprites/wu_ge.png?v=${ASSET_VER}" alt="伍哥" />
            <span>伍哥 · NE555 宿舍义父</span>
          </div>
        `;
      }
    }

    this.el.endingActions.innerHTML = "";
    if (node.continueTarget) {
      const contBtn = document.createElement("button");
      contBtn.className = "primary-btn";
      contBtn.textContent = node.continueLabel || "▶ 进入下一章";
      contBtn.addEventListener("click", () => {
        window.audioEngine.playSfx("power_on");
        this.el.endingModal.classList.add("hidden");
        this.inModal = false;
        this.renderNode(this.indexById[node.continueTarget]);
      });
      this.el.endingActions.appendChild(contBtn);
    } else if (node.retryTarget) {
      const retryBtn = document.createElement("button");
      retryBtn.className = "primary-btn";
      retryBtn.textContent = "↺ 异步复位（回到上电选项）";
      retryBtn.addEventListener("click", () => {
        window.audioEngine.playSfx("switch");
        this.el.endingModal.classList.add("hidden");
        this.inModal = false;
        window.audioEngine.playBgm("hopeful");
        this.renderNode(this.indexById[node.retryTarget]);
      });
      this.el.endingActions.appendChild(retryBtn);
    } else {
      const replayBtn = document.createElement("button");
      replayBtn.className = "primary-btn";
      replayBtn.textContent = "⚡ 重新游玩（从 Day 0 开始探索其他分支）";
      replayBtn.addEventListener("click", () => {
        window.audioEngine.playSfx("power_on");
        this.inModal = false;
        this.startNewGame();
      });
      this.el.endingActions.appendChild(replayBtn);
    }

    const menuBtn = document.createElement("button");
    menuBtn.className = "title-btn";
    menuBtn.textContent = "返回主菜单";
    menuBtn.addEventListener("click", () => this.returnToTitle());
    this.el.endingActions.appendChild(menuBtn);

    this.el.endingModal.classList.remove("hidden");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.game = new GalgameEngine();
});
