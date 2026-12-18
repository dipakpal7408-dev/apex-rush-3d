/* Procedural music + SFX with WebAudio. Everything is synthesized at runtime: original, no audio files, no licensing issues. */
(function (g) {
  'use strict';
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const PENTA = [0, 3, 5, 7, 10], PROG = [0, -4, -2, -5];
  class AudioEngine {
    constructor(muted) { this.ctx = null; this.muted = !!muted; this.timer = null; this.theme = null; this.step = 0; this.eng = null; }
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const c = this.ctx = new AC();
      this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.7; this.master.connect(c.destination);
      this.music = c.createGain(); this.music.gain.value = 0.32; this.music.connect(this.master);
      this.sfx = c.createGain(); this.sfx.gain.value = 0.8; this.sfx.connect(this.master);
      const len = c.sampleRate, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
    }
    setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.05); }
    _tone(type, f, t, dur, vol, dest, f2) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
    }
    _hit(t, dur, vol, freq, dest) {
      const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = freq;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + dur + 0.02);
    }
    startMusic(theme) {
      if (!this.ctx) return; this.stopMusic(); this.theme = theme; this.step = 0; this.next = this.ctx.currentTime + 0.1;
      this.timer = setInterval(() => this._schedule(), 25);
    }
    stopMusic() { if (this.timer) clearInterval(this.timer); this.timer = null; }
    _schedule() {
      const th = this.theme, c = this.ctx, sd = 60 / th.bpm / 4;
      while (this.next < c.currentTime + 0.15) { this._play(this.step, this.next, th); this.next += sd; this.step = (this.step + 1) % 64; }
    }
    _play(s, t, th) {
      const m = this.music, bar = Math.floor(s / 16) % 4, root = th.root + PROG[bar], q = s % 16;
      if (q % 4 === 0) this._tone('sine', 120, t, 0.22, 0.9, m, 42);            // kick
      if (q % 8 === 4) this._hit(t, 0.14, 0.35, 1800, m);                        // snare
      if (q % 2 === 1) this._hit(t, 0.04, 0.12, 7000, m);                        // hat
      if (q % 2 === 0) this._tone('sawtooth', mtof(root - 12), t, 0.18, 0.22, m); // bass
      const arp = [0, 7, 12, 7, 3, 10, 15, 10][q % 8]; this._tone('square', mtof(root + 12 + arp), t, 0.09, 0.05, m);
      if (q % 4 === 2 && s >= 32) this._tone('triangle', mtof(root + 24 + PENTA[(s * 7 + bar * 3) % 5]), t, 0.3, 0.09, m);
    }
    setEngine(ratio, boost) {
      if (!this.ctx) return;
      if (!this.eng) {
        const c = this.ctx, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
        o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = 0.06;
        o.connect(f); f.connect(g); g.connect(this.sfx); o.start(); this.eng = { o, g, f };
      }
      const t = this.ctx.currentTime; this.eng.o.frequency.setTargetAtTime(48 + ratio * 110 + (boost ? 30 : 0), t, 0.05);
      this.eng.f.frequency.setTargetAtTime(500 + ratio * 900, t, 0.05);
    }
    silenceEngine() { if (this.eng) this.eng.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05); }
    wakeEngine() { if (this.eng) this.eng.g.gain.setTargetAtTime(0.06, this.ctx.currentTime, 0.05); }
    play(name) {
      if (!this.ctx) return; const c = this.ctx, t = c.currentTime, d = this.sfx;
      if (name === 'coin') { this._tone('square', 988, t, 0.07, 0.12, d); this._tone('square', 1319, t + 0.06, 0.12, 0.12, d); }
      else if (name === 'near') this._tone('triangle', 660, t, 0.15, 0.12, d, 1320);
      else if (name === 'nitro') { this._tone('sawtooth', 180, t, 0.5, 0.18, d, 720); this._hit(t, 0.5, 0.2, 1500, d); }
      else if (name === 'crash') { this._hit(t, 0.5, 0.9, 200, d); this._tone('sawtooth', 140, t, 0.4, 0.4, d, 40); }
      else if (name === 'win') [523, 659, 784, 1047].forEach((f, i) => this._tone('triangle', f, t + i * 0.12, 0.3, 0.2, d));
      else if (name === 'lose') [392, 330, 262, 196].forEach((f, i) => this._tone('sawtooth', f, t + i * 0.16, 0.3, 0.12, d));
      else if (name === 'click') this._tone('square', 720, t, 0.05, 0.08, d);
    }
  }
  g.AudioEngine = AudioEngine;
})(typeof window !== 'undefined' ? window : globalThis);
