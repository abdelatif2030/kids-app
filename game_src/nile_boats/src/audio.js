// Made live with Web Audio: an outboard motor that follows the speed, water and stone sounds, star dings, waves.
import { SynthBase, hz } from '../../cozy_kit/audio.js';

export class Sound extends SynthBase {
  engine(speed, boost) {
    const c = this.ctx;
    if (!c) return;
    if (!this.eng) {
      const g = c.createGain();
      g.gain.value = 0.0001;
      const f = c.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 420;
      const oscs = [['sawtooth', 1], ['square', 0.5], ['sawtooth', 1.51]].map(([type, k]) => {
        const o = c.createOscillator();
        o.type = type; o.frequency.value = 45 * k;
        o.connect(f);
        o.start();
        return [o, k];
      });
      f.connect(g).connect(this.sfx);
      this.eng = { g, f, oscs };
    }
    const t = c.currentTime;
    const base = speed < 0 ? 0 : 42 + speed * 3.4 + (boost ? 18 : 0);
    for (const [o, k] of this.eng.oscs) o.frequency.setTargetAtTime(Math.max(20, base * k), t, 0.12);
    this.eng.f.frequency.setTargetAtTime(300 + speed * 22, t, 0.1);
    this.eng.g.gain.setTargetAtTime(speed < 0 ? 0.0001 : 0.07 + (boost ? 0.04 : 0), t, 0.15);
  }

  quiet() { this.engine(-1, false); }
  star() { const t = this.ctx?.currentTime; if (t == null) return; this.tone('triangle', hz(84), t, 0.18, 0.18); this.tone('triangle', hz(91), t + 0.07, 0.25, 0.15); }
  splash() { const t = this.ctx?.currentTime; if (t == null) return; this.noise(t, 0.55, 0.3, 'lowpass', 1800, 0.7, this.sfx, 250); }
  bump() { const t = this.ctx?.currentTime; if (t == null) return; this.slide('sine', 150, 45, t, 0.3, 0.5); this.noise(t, 0.2, 0.25, 'bandpass', 500, 1); }
  boost() { const t = this.ctx?.currentTime; if (t == null) return; this.noise(t, 0.8, 0.18, 'bandpass', 500, 1.5, this.sfx, 2600); }
  win() { const t = this.ctx?.currentTime; if (t == null) return; [72, 76, 79, 84].forEach((m, i) => this.tone('triangle', hz(m), t + i * 0.13, 0.5, 0.2)); }
  dispose() { this.eng = null; super.dispose(); }
}
