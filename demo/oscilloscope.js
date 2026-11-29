// Real-time 60fps Dual-Channel Oscilloscope HUD + Title Wave + Smoke Particle FX + Q-Point Tuner

class OscilloscopeManager {
  constructor() {
    this.phase = 0;
    this.mode = "noise"; // noise | argue | smooth | boss | locked | dead
    this.linMoAmp = 0.65;
    this.qBias = 0; // -1..+1
    this.suDiStable = 0.7;
    this.glitchFrames = 0;

    this.smokeParticles = [];
    this.smokeActive = false;
    this.smokeIntensity = 1;

    this.hudCanvas = document.getElementById("osc-canvas");
    this.hudCtx = this.hudCanvas.getContext("2d");

    this.fxCanvas = document.getElementById("fx-canvas");
    this.fxCtx = this.fxCanvas.getContext("2d");

    this.titleCanvas = document.getElementById("title-wave-canvas");
    this.titleCtx = this.titleCanvas.getContext("2d");

    this.tunerCanvas = document.getElementById("tuner-canvas");
    this.tunerCtx = this.tunerCanvas.getContext("2d");
    this.tunerState = { gnd: false, cap: false, rb: 15, active: false };

    this.logicCanvas = document.getElementById("logic-canvas");
    this.logicCtx = this.logicCanvas ? this.logicCanvas.getContext("2d") : null;
    this.logicState = { a: 0, b: 0, en: 1, active: false };

    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  setMode(mode, labelText) {
    this.mode = mode;
    const tag = document.getElementById("osc-mode-tag");
    if (tag && labelText) tag.textContent = labelText;
  }

  triggerGlitch(frames = 28) {
    this.glitchFrames = frames;
  }

  triggerSmoke(durationMs = 2800, intensity = 1) {
    this.smokeActive = true;
    this.smokeIntensity = intensity;
    // Burst initial holy blue-white smoke
    for (let i = 0; i < 36 * intensity; i++) {
      this.spawnSmoke(true);
    }
    clearTimeout(this.smokeTimeout);
    this.smokeTimeout = setTimeout(() => {
      this.smokeActive = false;
    }, durationMs);
  }

  spawnSmoke(burst = false) {
    const cx = 640 + (Math.random() - 0.5) * 140;
    const cy = 540 + (Math.random() - 0.5) * 40;
    this.smokeParticles.push({
      x: cx,
      y: cy,
      vx: (Math.random() - 0.5) * (burst ? 2.4 : 1.1),
      vy: -(1.4 + Math.random() * 2.5),
      r: 14 + Math.random() * 28,
      alpha: 0.42 + Math.random() * 0.3,
      life: 0,
      maxLife: 90 + Math.random() * 90
    });
  }

  drawGrid(ctx, w, h, cols = 10, rows = 4) {
    ctx.fillStyle = "#031013";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(62, 230, 154, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i < cols; i++) {
      const x = (w / cols) * i;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let j = 1; j < rows; j++) {
      const y = (h / rows) * j;
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Center axis
    ctx.strokeStyle = "rgba(62, 230, 154, 0.26)";
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
  }

  renderHud() {
    const ctx = this.hudCtx;
    const w = this.hudCanvas.width;
    const h = this.hudCanvas.height;
    this.drawGrid(ctx, w, h, 8, 4);

    if (this.mode === "dead") {
      ctx.strokeStyle = "rgba(255, 77, 90, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      return;
    }

    // CH1: Lin Mo golden sine wave
    ctx.save();
    ctx.strokeStyle = "#f5b942";
    ctx.shadowColor = "#f5b942";
    ctx.shadowBlur = 6;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const mid1 = h * 0.34;
    const amp1 = h * 0.22 * this.linMoAmp;
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 5 + this.phase * 1.6;
      let yVal = Math.sin(t) * amp1;
      if (this.mode === "noise") {
        yVal = (Math.random() - 0.5) * 14 + Math.sin(t * 2.5) * 4;
      } else if (this.mode === "argue") {
        // Clipping saturation top
        yVal = Math.max(-amp1 * 0.72, Math.min(amp1 * 0.62, yVal * 1.45));
      } else if (this.mode === "boss") {
        yVal = Math.sin(t * 0.6) * 4 + (Math.random() - 0.5) * 3;
      }
      const py = mid1 + yVal;
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.stroke();
    ctx.restore();

    // CH2: Su Di cyan square wave
    ctx.save();
    ctx.strokeStyle = "#2ad8ff";
    ctx.shadowColor = "#2ad8ff";
    ctx.shadowBlur = 6;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    const mid2 = h * 0.72;
    const amp2 = h * 0.16;
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 5 + this.phase * 1.6;
      let s = Math.sin(t) >= 0 ? -amp2 : amp2;
      if (this.mode === "noise") {
        s = (Math.random() - 0.5) * 6;
      } else if (this.mode === "boss") {
        s = amp2 * 0.8;
      }
      if (this.glitchFrames > 0 && Math.abs((x % 60) - 30) < 3) {
        s = -s * 1.5;
      }
      const py = mid2 + s;
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.stroke();
    ctx.restore();

    if (this.glitchFrames > 0) this.glitchFrames--;
  }

  renderTitleWave() {
    const screen = document.getElementById("title-screen");
    if (!screen || screen.classList.contains("hidden")) return;
    const ctx = this.titleCtx;
    const w = this.titleCanvas.width;
    const h = this.titleCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Golden Sine Wave
    ctx.save();
    ctx.strokeStyle = "rgba(245, 185, 66, 0.72)";
    ctx.shadowColor = "#f5b942";
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = h * 0.44 + Math.sin((x / w) * Math.PI * 6 + this.phase) * 46;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Cyan Square Wave
    ctx.save();
    ctx.strokeStyle = "rgba(42, 216, 255, 0.65)";
    ctx.shadowColor = "#2ad8ff";
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const sq = Math.sin((x / w) * Math.PI * 6 + this.phase * 1.15) >= 0 ? -34 : 34;
      const y = h * 0.58 + sq;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  renderTuner() {
    if (!this.tunerState.active) return;
    const ctx = this.tunerCtx;
    const w = this.tunerCanvas.width;
    const h = this.tunerCanvas.height;
    this.drawGrid(ctx, w, h, 12, 6);

    const { gnd, cap, rb } = this.tunerState;
    // Target sweet spot: rb in 44..56, gnd=true, cap=true
    const normBias = (rb - 50) / 50; // -1 (cutoff) to +1 (saturation)

    // Draw clipping threshold rails
    const topRail = h * 0.18;
    const botRail = h * 0.82;
    ctx.strokeStyle = "rgba(255, 77, 90, 0.35)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, topRail); ctx.lineTo(w, topRail);
    ctx.moveTo(0, botRail); ctx.lineTo(w, botRail);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw CH1 live waveform
    ctx.save();
    const isSweet = gnd && cap && rb >= 44 && rb <= 56;
    ctx.strokeStyle = isSweet ? "#3ee69a" : "#f5b942";
    ctx.shadowColor = isSweet ? "#3ee69a" : "#f5b942";
    ctx.shadowBlur = 10;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 6 + this.phase * 1.8;
      let raw = Math.sin(t) * 44;
      // Apply DC Q-point shift (positive bias pushes upward toward saturation rail, negative downward toward cutoff)
      let y = h / 2 - normBias * 58 - raw;
      if (!gnd) {
        y += Math.sin(t * 7.3) * 18 + (Math.random() - 0.5) * 26;
      } else if (!cap) {
        y += Math.sin(t * 11) * 7 + (Math.random() - 0.5) * 8;
      }
      // Hard clip at rails (cutoff / saturation distortion)
      y = Math.max(topRail, Math.min(botRail, y));
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  renderLogicCircuit() {
    if (!this.logicCtx || !this.logicState.active) return;
    const ctx = this.logicCtx;
    const w = this.logicCanvas.width;
    const h = this.logicCanvas.height;
    this.drawGrid(ctx, w, h, 12, 6);

    const { a, b, en } = this.logicState;
    const ab = a & b;
    const notEn = en ? 0 : 1;
    const yOut = ab & notEn;

    const wireColor = (val) => (val ? "#2ad8ff" : "rgba(120, 145, 180, 0.42)");
    const drawWire = (pts, val, pulseColor = "#3ee69a") => {
      ctx.save();
      ctx.strokeStyle = wireColor(val);
      ctx.lineWidth = val ? 3 : 2;
      if (val) {
        ctx.shadowColor = "#2ad8ff";
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();

      // Animated high-level signal pulse dot
      if (val && pts.length >= 2) {
        let total = 0;
        const segs = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
          segs.push({ a: pts[i], b: pts[i + 1], len });
          total += len;
        }
        const target = ((this.phase * 42) % total);
        let acc = 0;
        for (const s of segs) {
          if (acc + s.len >= target) {
            const t = (target - acc) / Math.max(1, s.len);
            const px = s.a[0] + (s.b[0] - s.a[0]) * t;
            const py = s.a[1] + (s.b[1] - s.a[1]) * t;
            ctx.fillStyle = pulseColor;
            ctx.shadowColor = pulseColor;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(px, py, 3.6, 0, Math.PI * 2);
            ctx.fill();
            break;
          }
          acc += s.len;
        }
      }
      ctx.restore();
    };

    const drawAndGate = (x, y, active, label) => {
      ctx.save();
      ctx.fillStyle = active ? "rgba(42, 216, 255, 0.16)" : "rgba(15, 25, 42, 0.92)";
      ctx.strokeStyle = active ? "#2ad8ff" : "#7e96b8";
      ctx.lineWidth = 2.2;
      if (active) { ctx.shadowColor = "#2ad8ff"; ctx.shadowBlur = 10; }
      ctx.beginPath();
      ctx.moveTo(x, y - 24);
      ctx.lineTo(x + 28, y - 24);
      ctx.arc(x + 28, y, 24, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(x, y + 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = active ? "#e8fcff" : "#9db3d1";
      ctx.font = "bold 11px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(label, x + 23, y + 4);
      ctx.restore();
    };

    const drawNotGate = (x, y, active) => {
      ctx.save();
      ctx.fillStyle = active ? "rgba(62, 230, 154, 0.18)" : "rgba(15, 25, 42, 0.92)";
      ctx.strokeStyle = active ? "#3ee69a" : "#7e96b8";
      ctx.lineWidth = 2.2;
      if (active) { ctx.shadowColor = "#3ee69a"; ctx.shadowBlur = 10; }
      ctx.beginPath();
      ctx.moveTo(x, y - 18);
      ctx.lineTo(x + 36, y);
      ctx.lineTo(x, y + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Inversion bubble
      ctx.beginPath();
      ctx.arc(x + 42, y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#031018";
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = active ? "#d6ffec" : "#9db3d1";
      ctx.font = "bold 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("NOT", x + 13, y + 4);
      ctx.restore();
    };

    // Wires
    drawWire([[88, 36], [198, 36]], a);
    drawWire([[88, 66], [198, 66]], b);
    drawWire([[250, 51], [312, 51], [312, 72], [358, 72]], ab);
    drawWire([[88, 128], [198, 128]], en, "#ff6b78");
    drawWire([[246, 128], [312, 128], [312, 102], [358, 102]], notEn, "#3ee69a");
    drawWire([[410, 87], [516, 87]], yOut, "#3ee69a");

    // Input badges
    const drawPin = (y, label, val, isActiveLow = false) => {
      ctx.save();
      const good = isActiveLow ? !val : !!val;
      ctx.fillStyle = good ? "rgba(62, 230, 154, 0.2)" : "rgba(255, 77, 90, 0.16)";
      ctx.strokeStyle = good ? "#3ee69a" : "#ff6b78";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(18, y - 13, 70, 26, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f2f8ff";
      ctx.font = "bold 12px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${label}=${val}`, 53, y + 4);
      if (isActiveLow) {
        // Crisp explicit EE overbar above "EN"
        ctx.strokeStyle = "#f2f8ff";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(39, y - 7);
        ctx.lineTo(54, y - 7);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawPin(36, "A", a, false);
    drawPin(66, "B", b, false);
    drawPin(128, "EN", en, true);

    // Gates
    drawAndGate(198, 51, !!ab, "AND");
    drawNotGate(198, 128, !!notEn);
    drawAndGate(358, 87, !!yOut, "AND");

    // Output LED + Latch badge
    ctx.save();
    const lx = 556, ly = 87;
    ctx.beginPath();
    ctx.arc(lx, ly, 24, 0, Math.PI * 2);
    ctx.fillStyle = yOut ? "rgba(62, 230, 154, 0.26)" : "rgba(255, 77, 90, 0.14)";
    ctx.strokeStyle = yOut ? "#3ee69a" : "#ff5f6d";
    ctx.lineWidth = 2.6;
    if (yOut) { ctx.shadowColor = "#3ee69a"; ctx.shadowBlur = 18; }
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = yOut ? "#3ee69a" : "#ff7985";
    ctx.font = "bold 15px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(`Y=${yOut}`, lx, ly + 5);
    ctx.font = "11px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillStyle = yOut ? "#aef7d4" : "#9db0ce";
    ctx.fillText(yOut ? "LATCH READY" : "BLOCKED", lx, ly + 42);
    ctx.restore();
  }

  renderFx() {
    const ctx = this.fxCtx;
    const w = this.fxCanvas.width;
    const h = this.fxCanvas.height;
    ctx.clearRect(0, 0, w, h);

    if (this.smokeActive) {
      for (let i = 0; i < 2 * this.smokeIntensity; i++) {
        this.spawnSmoke(false);
      }
    }

    for (let i = this.smokeParticles.length - 1; i >= 0; i--) {
      const p = this.smokeParticles[i];
      p.life++;
      p.x += p.vx + Math.sin(p.life * 0.06) * 0.7;
      p.y += p.vy;
      p.r += 0.42;
      const progress = p.life / p.maxLife;
      const a = p.alpha * (1 - progress);
      if (progress >= 1 || a <= 0.005) {
        this.smokeParticles.splice(i, 1);
        continue;
      }
      const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(175, 225, 255, ${a.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(130, 185, 220, ${(a * 0.45).toFixed(3)})`);
      grad.addColorStop(1, "rgba(100, 150, 190, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  loop() {
    this.phase += 0.065;
    this.renderHud();
    this.renderTitleWave();
    this.renderTuner();
    this.renderLogicCircuit();
    this.renderFx();
    requestAnimationFrame(this.loop);
  }
}

window.oscManager = new OscilloscopeManager();
