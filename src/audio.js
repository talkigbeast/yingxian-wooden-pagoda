// 环境风声 + 檐角风铃（全部 WebAudio 实时合成，无外部音频资源）
export class AmbientAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.timer = null;
    this.nodes = [];
  }

  async enable() {
    if (this.enabled) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    // 再次开启时复用已建立的声部，避免叠加多层噪声
    if (this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), this.ctx.currentTime);
      this.master.gain.exponentialRampToValueAtTime(0.55, this.ctx.currentTime + 1.2);
      this.enabled = true;
      this.scheduleBell();
      return;
    }
    const ctx = this.ctx;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.master = master;

    // ---- 风声：粉红噪声经带通 + 慢速 LFO ----
    const len = ctx.sampleRate * 5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf; noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.65;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.28;
    this.windGain = windGain;
    noise.connect(bp).connect(windGain).connect(master);
    noise.start();
    // 阵风 LFO
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.14;
    lfo.connect(lfoGain).connect(windGain.gain);
    lfo.start();
    this.nodes.push(noise, lfo);

    master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 2.2);
    this.enabled = true;
    this.scheduleBell();
  }

  bell(freq = 760, vol = 0.14, when = 0) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const partials = [
      [1, 1, 2.6], [2.02, 0.42, 1.7], [2.76, 0.34, 1.25], [4.07, 0.16, 0.8], [5.42, 0.12, 0.55],
    ];
    const out = ctx.createGain();
    out.gain.value = vol;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = Math.random() * 1.4 - 0.7; out.connect(pan).connect(this.master); }
    else out.connect(this.master);
    for (const [ratio, amp, dur] of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio * (0.996 + Math.random() * 0.008);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g).connect(out);
      osc.start(t); osc.stop(t + dur + 0.05);
    }
  }

  scheduleBell() {
    if (!this.enabled) return;
    const delay = 1100 + Math.random() * 2600;
    this.timer = setTimeout(() => {
      if (!this.enabled) return;
      const scale = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
      const f = scale[Math.floor(Math.random() * scale.length)] * (Math.random() > 0.5 ? 0.5 : 1);
      this.bell(f, 0.05 + Math.random() * 0.06);
      if (Math.random() > 0.6) this.bell(f * 1.5, 0.035, 0.35 + Math.random() * 0.4);
      this.scheduleBell();
    }, delay);
  }

  disable() {
    this.enabled = false;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
    }
    if (this.ctx) {
      const ctx = this.ctx;
      setTimeout(() => { if (!this.enabled && ctx.state === 'running') ctx.suspend(); }, 700);
    }
  }

  async toggle() {
    if (this.enabled) { this.disable(); return false; }
    await this.enable();
    return true;
  }
}
