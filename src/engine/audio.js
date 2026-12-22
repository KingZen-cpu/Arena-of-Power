export const AudioEngine = {
  ctx: null,
  muted: false,
  ensure() {
    try {
      if (typeof window === 'undefined') return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch (_) {
      return null;
    }
  },
  play(type) {
    if (this.muted) return;
    try {
      const c = this.ensure();
      if (!c) return;
      const now = c.currentTime;

      const tone = (freq, endFreq, dur, wave = 'sine', vol = 0.12, delay = 0) => {
        try {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = wave;
          o.frequency.setValueAtTime(freq, now + delay);
          if (endFreq !== freq) {
            o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + delay + dur);
          }
          g.gain.setValueAtTime(vol, now + delay);
          g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
          o.connect(g).connect(c.destination);
          o.start(now + delay);
          o.stop(now + delay + dur + 0.02);
        } catch (_) {}
      };

      const noise = (dur, vol = 0.1, lp = 1200, delay = 0) => {
        try {
          const len = Math.max(1, Math.floor(c.sampleRate * dur));
          const buf = c.createBuffer(1, len, c.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
          const src = c.createBufferSource();
          src.buffer = buf;
          const filt = c.createBiquadFilter();
          filt.type = 'lowpass';
          filt.frequency.setValueAtTime(lp, now + delay);
          const g = c.createGain();
          g.gain.setValueAtTime(vol, now + delay);
          g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
          src.connect(filt).connect(g).connect(c.destination);
          src.start(now + delay);
        } catch (_) {}
      };

      switch (type) {
        case 'click': tone(560, 760, 0.05, 'triangle', 0.08); break;
        case 'hit':
        case 'punch': tone(165, 42, 0.17, 'triangle', 0.22); noise(0.1, 0.14, 900); break;
        case 'heavy': tone(120, 28, 0.26, 'sawtooth', 0.2); noise(0.16, 0.18, 650); break;
        case 'slash': noise(0.13, 0.15, 3600); tone(980, 220, 0.12, 'sawtooth', 0.09); break;
        case 'gun': tone(1200, 180, 0.16, 'square', 0.1); tone(320, 90, 0.2, 'sawtooth', 0.08, 0.04); break;
        case 'timestop': tone(420, 32, 0.6, 'sawtooth', 0.16); tone(210, 28, 0.68, 'sine', 0.2, 0.05); break;
        case 'beam': tone(180, 340, 0.42, 'sawtooth', 0.14); noise(0.48, 0.16, 2000); break;
        case 'horror': tone(740, 190, 0.22, 'sawtooth', 0.1); tone(775, 165, 0.28, 'square', 0.08, 0.03); break;
        case 'dodge': tone(620, 980, 0.11, 'sine', 0.11); break;
        case 'heal':
        case 'mimic':
        case 'buff': tone(440, 660, 0.12, 'triangle', 0.1); tone(660, 880, 0.16, 'sine', 0.09, 0.08); break;
        case 'victory':
        case 'ko':
          tone(330, 330, 0.14, 'triangle', 0.15, 0);
          tone(440, 440, 0.14, 'triangle', 0.15, 0.12);
          tone(660, 660, 0.4, 'sawtooth', 0.14, 0.24);
          noise(0.32, 0.11, 1100, 0.2);
          break;
        default: tone(440, 440, 0.07, 'sine', 0.07);
      }
    } catch (_) {}
  }
};

export const MusicEngine = {
  ctx: null,
  masterGain: null,
  currentTrack: null,
  timerId: null,
  step: 0,
  muted: false,
  unlocked: false,

  ensure() {
    try {
      const c = AudioEngine.ensure();
      if (!c) return false;
      this.ctx = c;
      if (!this.masterGain) {
        this.masterGain = c.createGain();
        this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.2, c.currentTime);
        this.masterGain.connect(c.destination);
      }
      this.unlocked = true;
      return true;
    } catch (_) {
      return false;
    }
  },

  setMuted(muted) {
    this.muted = muted;
    try {
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.2, now, 0.08);
      }
    } catch (_) {}
  },

  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  },

  note(freq, dur, wave = 'sine', vol = 0.12, lpFreq = 2400, delay = 0) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const now = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(freq, now);
      f.type = 'lowpass';
      f.frequency.setValueAtTime(lpFreq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + Math.min(0.03, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(f).connect(g).connect(this.masterGain);
      o.start(now);
      o.stop(now + dur + 0.04);
    } catch (_) {}
  },

  kick(vol = 0.32, delay = 0) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const now = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(140, now);
      o.frequency.exponentialRampToValueAtTime(36, now + 0.14);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      o.connect(g).connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.2);
    } catch (_) {}
  },

  noiseDrum(dur = 0.07, hpFreq = 4500, vol = 0.08, delay = 0) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const c = this.ctx;
      const now = c.currentTime + delay;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = c.createBufferSource();
      src.buffer = buf;
      const filt = c.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.setValueAtTime(hpFreq, now);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filt).connect(g).connect(this.masterGain);
      src.start(now);
    } catch (_) {}
  },

  playTrack(trackName) {
    try {
      if (this.currentTrack === trackName && this.timerId) return;
      if (!this.ensure()) return;
      this.currentTrack = trackName;
      this.stop();
      this.step = 0;

      if (this.masterGain && this.ctx && !this.muted) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.04, now);
        this.masterGain.gain.linearRampToValueAtTime(0.2, now + 0.28);
      }

      const BPM = { home: 88, select: 116, battle: 138, victory: 100 }[trackName] || 100;
      const stepMs = (60 / BPM / 2) * 1000;

      const tick = () => {
        if (!this.ctx || this.muted) return;
        const s = this.step % 16;

        if (trackName === 'home') {
          const bass = [55, 55, 55, 55, 49, 49, 49, 49, 43.65, 43.65, 43.65, 43.65, 49, 49, 49, 49];
          const arp = [220, 261.63, 329.63, 440, 196, 246.94, 293.66, 392, 174.61, 220, 261.63, 349.23, 196, 246.94, 329.63, 392];
          if (s % 4 === 0) {
            this.note(bass[s], 0.9, 'sawtooth', 0.13, 320);
            this.note(arp[s], 1.25, 'triangle', 0.05, 1100);
            this.note(arp[s] * 1.5, 1.25, 'sine', 0.04, 1400);
          }
          if (s % 2 === 0) this.note(arp[s] * 2, 0.32, 'sine', 0.04, 2200, 0.02);
        } else if (trackName === 'select') {
          const bass = [110, 0, 110, 130.81, 98, 0, 98, 123.47, 87.31, 0, 87.31, 110, 98, 110, 123.47, 0];
          const stab = [220, 261.63, 329.63];
          if (bass[s] > 0) this.note(bass[s], 0.18, 'sawtooth', 0.14, 620);
          if (s % 2 === 1) this.noiseDrum(0.035, 6000, 0.05);
          if (s === 0 || s === 8) {
            this.kick(0.22);
            stab.forEach((f) => this.note(f, 0.28, 'triangle', 0.045, 1500));
          }
          if (s === 4 || s === 12) this.noiseDrum(0.08, 1800, 0.07);
        } else if (trackName === 'battle') {
          const bass = [82.41, 82.41, 98, 82.41, 110, 82.41, 98, 73.42, 82.41, 82.41, 123.47, 82.41, 110, 98, 82.41, 73.42];
          const lead = [329.63, 0, 392, 440, 493.88, 0, 440, 392, 329.63, 392, 523.25, 0, 493.88, 440, 392, 329.63];
          this.note(bass[s], 0.14, 'sawtooth', 0.17, 880);
          if (s % 4 === 0) this.kick(0.35);
          if (s === 4 || s === 12) this.noiseDrum(0.11, 1400, 0.12);
          if (s % 2 === 1) this.noiseDrum(0.035, 5800, 0.06);
          if (lead[s] > 0) this.note(lead[s], 0.16, 'square', 0.05, 1850);
        } else if (trackName === 'victory') {
          const chords = [
            [261.63, 329.63, 392.0],
            [293.66, 369.99, 440.0],
            [329.63, 415.3, 493.88],
            [261.63, 329.63, 392.0]
          ];
          const chime = [523.25, 659.25, 783.99, 1046.5];
          if (s % 4 === 0) {
            const ch = chords[Math.floor(s / 4)];
            ch.forEach((f) => this.note(f, 0.85, 'sawtooth', 0.06, 1400));
            this.note(ch[0] / 2, 0.85, 'triangle', 0.13, 500);
          }
          if (s % 2 === 0) this.note(chime[(s / 2) % 4], 0.32, 'sine', 0.065, 3200);
        }
        this.step += 1;
      };

      tick();
      this.timerId = setInterval(tick, stepMs);
    } catch (_) {}
  }
};
