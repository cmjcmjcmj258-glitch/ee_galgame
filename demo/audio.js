// Hybrid Audio Engine for EE-Galgame Demo
// - BGM: Plays REAL CC0 1.0 Public Domain MP3 tracks from assets/audio/ with smooth crossfades
// - SFX: Low-latency tactile Web Audio API sound effects (chips, switches, chimes, glitches)

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.currentTrackKey = null;
    this.activeAudio = null;
    this.masterGain = null;
    this.bgmVolume = 0.48;

    this.trackMap = {
      lofi: "assets/audio/bgm_lofi.mp3",
      comedy: "assets/audio/bgm_comedy.mp3",
      boss: "assets/audio/bgm_boss.mp3",
      hopeful: "assets/audio/bgm_hopeful.mp3"
    };

    // Pre-create reusable HTMLAudioElements for instant switching
    this.bgmPool = {};
    Object.entries(this.trackMap).forEach(([key, src]) => {
      const el = new Audio(src);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      this.bgmPool[key] = el;
    });
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.34;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  fadeAudio(audioEl, targetVol, durationMs = 420, pauseAtZero = false) {
    if (!audioEl) return;
    if (audioEl._fadeTimer) clearInterval(audioEl._fadeTimer);
    const startVol = audioEl.volume;
    const steps = 16;
    const stepMs = Math.max(15, Math.round(durationMs / steps));
    let i = 0;
    audioEl._fadeTimer = setInterval(() => {
      i++;
      const t = i / steps;
      audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
      if (i >= steps) {
        clearInterval(audioEl._fadeTimer);
        audioEl._fadeTimer = null;
        audioEl.volume = targetVol;
        if (pauseAtZero && targetVol === 0) {
          audioEl.pause();
        }
      }
    }, stepMs);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.34, this.ctx.currentTime, 0.05);
    }
    if (this.activeAudio) {
      if (this.muted) {
        this.fadeAudio(this.activeAudio, 0, 200, false);
      } else {
        this.activeAudio.play().catch(() => {});
        this.fadeAudio(this.activeAudio, this.bgmVolume, 260, false);
      }
    }
    return !this.muted;
  }

  stopBgm() {
    if (this.activeAudio) {
      const prev = this.activeAudio;
      this.fadeAudio(prev, 0, 360, true);
      this.activeAudio = null;
    }
    this.currentTrackKey = null;
  }

  playBgm(track) {
    if (this.currentTrackKey === track) {
      if (this.activeAudio && !this.muted && this.activeAudio.paused) {
        this.activeAudio.play().catch(() => {});
      }
      return;
    }

    // Fade out previous track cleanly
    if (this.activeAudio) {
      const prev = this.activeAudio;
      this.fadeAudio(prev, 0, 380, true);
      this.activeAudio = null;
    }

    this.currentTrackKey = track || null;
    if (!track || !this.bgmPool[track]) return;

    const next = this.bgmPool[track];
    try {
      next.currentTime = 0;
    } catch {}
    next.volume = 0;
    this.activeAudio = next;

    if (!this.muted) {
      next.play().then(() => {
        if (this.activeAudio === next && !this.muted) {
          this.fadeAudio(next, this.bgmVolume, 480, false);
        }
      }).catch(() => {});
    }
  }

  playTone(freq, duration, type = "sine", vol = 0.25, delay = 0, slideTo = null) {
    if (this.muted) return;
    this.ensureCtx();
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration, vol = 0.3, filterFreq = 1800, delay = 0) {
    if (this.muted) return;
    this.ensureCtx();
    const now = this.ctx.currentTime + delay;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  playSfx(id) {
    if (this.muted) return;
    this.ensureCtx();
    switch (id) {
      case "click":
        this.playTone(980, 0.045, "triangle", 0.14, 0, 620);
        break;
      case "blip":
        this.playTone(540 + Math.random() * 140, 0.022, "sine", 0.035);
        break;
      case "tap_plastic":
        this.playTone(180, 0.08, "triangle", 0.35, 0, 90);
        this.playNoise(0.06, 0.18, 900);
        break;
      case "wechat":
        this.playTone(880, 0.12, "sine", 0.22, 0);
        this.playTone(1174.66, 0.18, "sine", 0.22, 0.11);
        break;
      case "call_end":
        this.playTone(620, 0.1, "sine", 0.18, 0);
        this.playTone(410, 0.14, "sine", 0.18, 0.1);
        break;
      case "chip_pop":
        this.playTone(220, 0.18, "sawtooth", 0.45, 0, 42);
        this.playNoise(0.55, 0.55, 2600, 0.02);
        this.playTone(1450, 0.12, "square", 0.18, 0.03, 320);
        break;
      case "chip_explode":
        this.playTone(170, 0.35, "sawtooth", 0.55, 0, 28);
        this.playNoise(0.9, 0.65, 1900, 0.01);
        this.playTone(920, 0.28, "square", 0.22, 0.05, 180);
        break;
      case "thud":
        this.playTone(110, 0.25, "sine", 0.45, 0, 38);
        break;
      case "boss_enter":
        this.playTone(73.4, 0.75, "sawtooth", 0.26, 0, 65);
        this.playTone(110, 0.65, "triangle", 0.22, 0.08, 98);
        this.playNoise(0.2, 0.15, 500, 0.1);
        break;
      case "switch":
        this.playTone(1400, 0.035, "square", 0.15, 0, 800);
        break;
      case "power_on":
        this.playTone(523.25, 0.18, "sine", 0.22, 0);
        this.playTone(659.25, 0.18, "sine", 0.22, 0.1);
        this.playTone(783.99, 0.22, "sine", 0.24, 0.2);
        this.playTone(1046.5, 0.42, "triangle", 0.26, 0.3);
        break;
      case "glitch":
        this.playTone(1320, 0.04, "square", 0.18, 0);
        this.playTone(440, 0.05, "square", 0.18, 0.045);
        this.playTone(1760, 0.04, "square", 0.14, 0.09);
        break;
      default:
        break;
    }
  }
}

window.audioEngine = new AudioEngine();
