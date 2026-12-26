// Procedural Web Audio API synthesizer modeled directly on jetish.com's sound engine (1vg70rwwm3qew.js)
// Master Gain -> DynamicsCompressor (-16dB, knee 12, ratio 3.5) -> destination
// Stereo ping-pong Delay ambience bus (HPF 320Hz -> cross-fed L/R delays with LPF 3200Hz, fb 0.5)

const MIDI_NOTES = {
  C3: 48, G3: 55,
  C4: 60, D4: 62, E4: 64, G4: 67, B4: 71,
  C5: 72, D5: 74, E5: 76, G5: 79, A5: 81, B5: 83,
  C6: 84, D6: 86, E6: 88, G6: 91, A6: 93, B6: 95,
  C7: 96, E7: 100,
};
const DELAY_TIMES = [0.23, 0.31];
const freq = (note) => 440 * 2 ** ((MIDI_NOTES[note] - 69) / 12);

class JetishAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambience = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.activeEnds = [];
    try {
      this.muted = localStorage.getItem("dialed:muted") === "1";
    } catch {}
    this._bindUnlock();
  }

  _bindUnlock() {
    const unlock = () => {
      this.unlock();
      if (this.ctx && this.ctx.state === "running") {
        window.removeEventListener("pointerdown", unlock, true);
        window.removeEventListener("keydown", unlock, true);
        window.removeEventListener("touchend", unlock, true);
      }
    };
    window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    window.addEventListener("keydown", unlock, { capture: true, passive: true });
    window.addEventListener("touchend", unlock, { capture: true, passive: true });
  }

  unlock() {
    try {
      if (!this.ctx || this.ctx.state === "closed") {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC({ latencyHint: "interactive" });
        const master = ctx.createGain();
        master.gain.value = this.muted ? 0 : 0.55;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 12;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.003;
        comp.release.value = 0.2;
        master.connect(comp);
        comp.connect(ctx.destination);

        // Stereo ping-pong ambience bus
        const hpf = ctx.createBiquadFilter();
        hpf.type = "highpass";
        hpf.frequency.value = 320;
        const wet = ctx.createGain();
        wet.gain.value = 0.55;
        wet.connect(master);

        const legs = DELAY_TIMES.map((dt, idx) => {
          const delay = ctx.createDelay(1);
          delay.delayTime.value = dt;
          const lpf = ctx.createBiquadFilter();
          lpf.type = "lowpass";
          lpf.frequency.value = 3200;
          const fb = ctx.createGain();
          fb.gain.value = 0.5;
          hpf.connect(delay);
          delay.connect(lpf);
          lpf.connect(fb);
          if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner();
            pan.pan.value = idx === 0 ? -0.6 : 0.6;
            lpf.connect(pan);
            pan.connect(wet);
          } else {
            lpf.connect(wet);
          }
          return { delay, fb };
        });
        legs[0].fb.connect(legs[1].delay);
        legs[1].fb.connect(legs[0].delay);

        // White noise buffer (2s)
        const len = Math.floor(ctx.sampleRate * 2);
        const nb = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = nb.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;

        this.ctx = ctx;
        this.master = master;
        this.ambience = hpf;
        this.noiseBuffer = nb;
      }
      if (this.ctx.state !== "running") {
        this.ctx.resume().catch(() => {});
      }
    } catch {}
  }

  setMuted(muted) {
    this.muted = !!muted;
    try { localStorage.setItem("dialed:muted", this.muted ? "1" : "0"); } catch {}
    if (this.master && this.ctx) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.55, t, 0.015);
    }
  }

  isMuted() { return this.muted; }

  _chain(src, opt, level, onVoice) {
    const ctx = this.ctx;
    const at = opt.at;
    const env = opt.env;
    const a = Math.max(0.002, env.attack || 0.004);
    const h = env.hold || 0;
    const d = Math.max(0.01, env.decay || 0.1);
    const peak = (env.peak || 0.1) * level;
    const end = at + a + h + d;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, peak), at + a);
    if (h > 0) gain.gain.setValueAtTime(Math.max(0.0002, peak), at + a + h);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    let node = src;
    const nodes = [src, gain];
    if (opt.filter) {
      const flt = ctx.createBiquadFilter();
      flt.type = opt.filter.type || "lowpass";
      flt.frequency.setValueAtTime(opt.filter.freq, at);
      if (opt.filter.to) {
        flt.frequency.exponentialRampToValueAtTime(Math.max(20, opt.filter.to), at + (opt.filter.time || d));
      }
      if (opt.filter.q) flt.Q.value = opt.filter.q;
      node.connect(flt);
      node = flt;
      nodes.push(flt);
    }
    node.connect(gain);
    let tail = gain;

    if (ctx.createStereoPanner && (opt.pan !== undefined || opt.panTo !== undefined)) {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(opt.pan ?? 0, at);
      if (opt.panTo !== undefined) p.pan.linearRampToValueAtTime(opt.panTo, end);
      tail.connect(p);
      tail = p;
      nodes.push(p);
    }

    tail.connect(this.master);
    if (opt.send) {
      const sg = ctx.createGain();
      sg.gain.value = opt.send;
      tail.connect(sg);
      sg.connect(this.ambience);
      nodes.push(sg);
    }

    src.onended = () => {
      for (const n of nodes) {
        try { n.disconnect(); } catch {}
      }
    };
    onVoice(end);
    return end;
  }

  _osc(opt, level, onVoice) {
    const osc = this.ctx.createOscillator();
    osc.type = opt.wave || "sine";
    if (opt.detune) osc.detune.value = opt.detune;
    const end = this._chain(osc, opt, level, onVoice);
    osc.frequency.setValueAtTime(Math.max(20, opt.freq), opt.at);
    if (opt.to) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), opt.at + (opt.glide || end - opt.at));
    }
    osc.start(opt.at);
    osc.stop(end + 0.02);
  }

  _noise(opt, level, onVoice) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const end = this._chain(src, opt, level, onVoice);
    src.start(opt.at, Math.random() * 1.5);
    src.stop(end + 0.02);
  }

  _bell(t, f, peak, decay, pan, send, partials, level, onVoice) {
    this._osc({ at: t, freq: f, env: { attack: 0.003, decay, peak }, pan, send }, level, onVoice);
    this._osc({ at: t, freq: f * 2.76, env: { attack: 0.003, decay: decay * 0.38, peak: peak * 0.36 }, pan, send }, level, onVoice);
    if (partials === 3) {
      this._osc({ at: t, freq: f * 5.4, env: { attack: 0.003, decay: decay * 0.15, peak: peak * 0.18 }, pan, send }, level, onVoice);
    }
  }

  _chime(t, f, peak, decay, pan, level, onVoice) {
    this._osc({ at: t, wave: "triangle", freq: f, env: { attack: 0.004, decay, peak }, filter: { type: "lowpass", freq: f * 6, to: f * 1.5, time: decay }, pan, send: 0.18 }, level, onVoice);
    this._osc({ at: t, freq: f * 2, env: { attack: 0.003, decay: decay * 0.3, peak: peak * 0.25 }, pan }, level, onVoice);
  }

  play(name, { volume = 1, progress = 0 } = {}) {
    if (this.muted) return;
    if (!this.ctx) this.unlock();
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    this.activeEnds = this.activeEnds.filter((e) => e > now);
    if (this.activeEnds.length >= 6) return;

    let maxEnd = now;
    const onVoice = (e) => { maxEnd = Math.max(maxEnd, e); };
    const t = now + 0.006;
    const lv = Math.max(0, Math.min(1, volume));
    const p = Math.max(0, Math.min(1, progress));

    try {
      switch (name) {
        case "tap": {
          const f = 1400 * (0.98 + 0.04 * Math.random());
          this._osc({ at: t, wave: "triangle", freq: f, to: f * 0.82, env: { attack: 0.003, decay: 0.028, peak: 0.075 }, filter: { type: "lowpass", freq: 3800 } }, lv, onVoice);
          break;
        }
        case "submit":
          this._chime(t, freq("E5"), 0.13, 0.22, -0.12, lv, onVoice);
          this._chime(t + 0.06, freq("B5"), 0.15, 0.22, 0.12, lv, onVoice);
          break;
        case "whoosh":
          this._noise({ at: t, env: { attack: 0.03, hold: 0.04, decay: 0.28, peak: 0.38 }, filter: { type: "bandpass", freq: 400, to: 2400, time: 0.3, q: 1.3 }, pan: -0.5, panTo: 0.5, send: 0.08 }, lv, onVoice);
          this._noise({ at: t + 0.02, env: { attack: 0.06, decay: 0.24, peak: 0.045 }, filter: { type: "highpass", freq: 3000, to: 6500, time: 0.3 }, pan: -0.3, panTo: 0.6 }, lv, onVoice);
          break;
        case "timerTick": {
          const f = 1000 * 2 ** (p / 4);
          this._osc({ at: t, wave: "triangle", freq: f, to: f * 0.9, env: { attack: 0.003, decay: 0.03, peak: 0.085 }, filter: { type: "lowpass", freq: 3000 } }, lv, onVoice);
          this._osc({ at: t, freq: f * 2.7, env: { attack: 0.003, decay: 0.012, peak: 0.022 } }, lv, onVoice);
          this._noise({ at: t, env: { attack: 0.003, decay: 0.014, peak: 0.09 }, filter: { type: "bandpass", freq: 1800, q: 5 } }, lv, onVoice);
          break;
        }
        case "timeout":
          this._osc({ at: t, freq: freq("G4"), env: { attack: 0.018, decay: 0.3, peak: 0.12 }, send: 0.18 }, lv, onVoice);
          this._osc({ at: t + 0.18, freq: freq("D4"), to: freq("D4") * 0.985, env: { attack: 0.018, decay: 0.5, peak: 0.11 }, send: 0.18 }, lv, onVoice);
          break;
        case "dialed":
          ["C6", "E6", "G6"].forEach((n, idx) => this._bell(t, freq(n), 0.16, 0.6, -0.3 + 0.3 * idx, 0.32, idx === 0 ? 3 : 2, lv, onVoice));
          this._osc({ at: t, freq: 130, to: 65, glide: 0.18, env: { attack: 0.003, decay: 0.24, peak: 0.14 } }, lv, onVoice);
          [["C4", -7], ["G4", 7]].forEach(([n, dt]) => {
            this._osc({ at: t, wave: "sawtooth", freq: freq(n), detune: dt, env: { attack: 0.02, hold: 0.1, decay: 0.42, peak: 0.036 }, filter: { type: "lowpass", freq: 500, to: 2600, time: 0.14, q: 3 }, pan: dt / 20, send: 0.25 }, lv, onVoice);
          });
          this._bell(t + 0.09, freq("C7"), 0.07, 0.55, 0.15, 0.4, 2, lv, onVoice);
          this._noise({ at: t + 0.04, env: { attack: 0.12, hold: 0.08, decay: 0.5, peak: 0.035 }, filter: { type: "highpass", freq: 6500, to: 9500, time: 0.6 }, pan: -0.3, panTo: 0.3, send: 0.4 }, lv, onVoice);
          break;
        case "close":
          this._chime(t, freq("E6"), 0.18, 0.3, -0.15, lv, onVoice);
          this._chime(t + 0.09, freq("G6"), 0.22, 0.65, 0.15, lv, onVoice);
          break;
        case "warm":
          this._chime(t, freq("D5"), 0.1, 0.28, -0.15, lv, onVoice);
          this._chime(t + 0.09, freq("E5"), 0.12, 0.65, 0.15, lv, onVoice);
          break;
        case "cold":
          this._osc({ at: t, wave: "triangle", freq: freq("A5") / 2, to: freq("G5") / 2, glide: 0.22, env: { attack: 0.01, decay: 0.26, peak: 0.11 }, filter: { type: "lowpass", freq: 1100 } }, lv, onVoice);
          break;
        case "miss":
          this._osc({ at: t, wave: "triangle", freq: 220, to: 160, glide: 0.24, env: { attack: 0.012, hold: 0.03, decay: 0.21, peak: 0.15 }, filter: { type: "lowpass", freq: 900, to: 450, time: 0.25 }, send: 0.1 }, lv, onVoice);
          this._osc({ at: t, freq: 110, to: 80, glide: 0.24, env: { attack: 0.015, hold: 0.02, decay: 0.2, peak: 0.08 } }, lv, onVoice);
          break;
        case "climb": {
          const dur = 0.55 + 0.45 * p;
          this._osc({ at: t, freq: 330, to: 330 * 2 ** (0.5 + p), glide: 0.85 * dur, env: { attack: 0.12, hold: 0.3 * dur, decay: 0.6 * dur, peak: 0.043 }, send: 0.25 }, lv, onVoice);
          [-9, 9].forEach((dt) => {
            this._osc({ at: t, wave: "sawtooth", freq: 82, to: 82 * (1.6 + 0.9 * p), glide: 0.9 * dur, detune: dt, env: { attack: 0.55 * dur, hold: 0.05, decay: 0.6 * dur, peak: 0.026 }, filter: { type: "lowpass", freq: 260, to: 900 + 1400 * p, time: 0.8 * dur, q: 4 }, pan: dt / 60 }, lv, onVoice);
          });
          this._noise({ at: t, env: { attack: 0.45 * dur, hold: 0.05, decay: 0.7 * dur, peak: 0.22 + 0.08 * p }, filter: { type: "bandpass", freq: 350, to: 1600 + 2200 * p, time: dur, q: 1.1 }, pan: -0.35, panTo: 0.35, send: 0.12 }, lv, onVoice);
          break;
        }
        case "golden": {
          const notes = ["E7", "B6", "G6", "E6", "A6", "D6", "B5"];
          notes.forEach((n, idx) => {
            const f = freq(n);
            const lt = t + 0.05 * idx;
            const dec = idx === notes.length - 1 ? 0.6 : 0.24;
            const pan = (idx % 2 === 0 ? -1 : 1) * (0.1 + 0.05 * idx);
            this._osc({ at: lt, freq: f, env: { attack: 0.004, decay: dec, peak: 0.11 }, pan, send: 0.35 }, lv, onVoice);
            this._osc({ at: lt, freq: f, detune: 9, env: { attack: 0.004, decay: dec * 0.85, peak: 0.055 }, pan: -pan, send: 0.35 }, lv, onVoice);
          });
          break;
        }
        case "results": {
          const notes = ["C3", "G3", "E4", "B4", "D5"];
          notes.forEach((n, idx) => {
            const f = freq(n);
            const pan = -0.4 + 0.2 * idx;
            this._osc({ at: t + 0.03 * idx, wave: "triangle", freq: f, env: { attack: 0.1, hold: 0.22, decay: 0.85 - 0.06 * idx, peak: 0.05 }, filter: { type: "lowpass", freq: 700, to: 2200, time: 0.35 }, pan, send: 0.32 }, lv, onVoice);
          });
          this._bell(t + 0.16, freq("C6"), 0.04, 0.8, 0, 0.4, 2, lv, onVoice);
          break;
        }
        case "record":
          ["G5", "C6", "E6"].forEach((n, idx) => this._chime(t + 0.06 * idx, freq(n), 0.11, 0.26, -0.3 + 0.2 * idx, lv, onVoice));
          this._bell(t + 0.2, freq("G6"), 0.05, 0.8, -0.15, 0.4, 2, lv, onVoice);
          break;
        case "buy":
          this._chime(t, freq("E6"), 0.14, 0.22, -0.15, lv, onVoice);
          this._bell(t + 0.07, freq("C7"), 0.12, 0.5, 0.15, 0.35, 2, lv, onVoice);
          break;
      }
    } catch {}
    this.activeEnds.push(maxEnd);
  }
}

export const audio = new JetishAudio();
