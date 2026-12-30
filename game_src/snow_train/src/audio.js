// Made live with Web Audio: the chuff of the pistons, the whistle, brakes, a station bell and a happy tune at the end.
import { SynthBase, hz } from '../../cozy_kit/audio.js';

export class Sound extends SynthBase {
  chuff(speed, dt) {
    const c = this.ctx;
    if (!c || speed < 0.4) { this.beat = 0; return false; }
    this.beat = (this.beat || 0) + dt * (1 + speed * 0.42);
    if (this.beat < 1) return false;
    this.beat = 0;
    this.noise(c.currentTime, 0.14, 0.16, 'bandpass', 520 + speed * 25, 0.8, this.sfx, 220);
    return true;
  }
  whistle() { const t = this.ctx?.currentTime; if (t == null) return; for (const [m, v] of [[72, 0.14], [76, 0.11], [79, 0.09]]) { this.slide('triangle', hz(m - 1), hz(m), t, 0.9, v); } this.noise(t, 0.9, 0.05, 'highpass', 2500); }
  brake() { const t = this.ctx?.currentTime; if (t == null) return; this.noise(t, 0.5, 0.09, 'bandpass', 3400, 6, this.sfx, 2400); }
  bell() { const t = this.ctx?.currentTime; if (t == null) return; [0, 0.3, 0.6].forEach((d) => this.tone('sine', hz(88), t + d, 0.5, 0.16)); }
  smash() { const t = this.ctx?.currentTime; if (t == null) return; this.noise(t, 0.6, 0.35, 'lowpass', 1400, 0.7, this.sfx, 180); this.slide('sine', 120, 40, t, 0.35, 0.4); }
  shoo() { const t = this.ctx?.currentTime; if (t == null) return; this.slide('sawtooth', 420, 330, t + 0.2, 0.35, 0.07); this.slide('sawtooth', 430, 300, t + 0.6, 0.45, 0.06); }
  star() { const t = this.ctx?.currentTime; if (t == null) return; this.tone('triangle', hz(84), t, 0.18, 0.18); this.tone('triangle', hz(91), t + 0.07, 0.25, 0.15); }
  win() { const t = this.ctx?.currentTime; if (t == null) return; [72, 76, 79, 84].forEach((m, i) => this.tone('triangle', hz(m), t + i * 0.13, 0.5, 0.2)); }
}
