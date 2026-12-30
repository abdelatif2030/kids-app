// Sounds made in code: coins, jumps, bumps, the low rumble of rolling stone and a soft tune in a warm scale.
import { SynthBase, hz } from '../../cozy_kit/audio.js';

const TUNE = {
  tempo: 108, beats: 16, wave: 'triangle', vol: 0.07,
  notes: [[0, 62, 1], [1, 63, 0.5], [1.5, 66, 0.5], [2, 67, 1], [3, 66, 0.5], [3.5, 63, 0.5], [4, 62, 2], [6, 67, 1], [7, 69, 1],
    [8, 70, 1], [9, 69, 0.5], [9.5, 67, 0.5], [10, 66, 1], [11, 63, 1], [12, 66, 0.5], [12.5, 63, 0.5], [13, 62, 1], [14, 62, 2]],
};

export class Sound extends SynthBase {
  unlock() {
    super.unlock();
    if (this.ctx && !this.tune) this.setTune(TUNE);
  }

  /** The rumble of the ball on stone follows its speed. */
  roll(speed) {
    const c = this.ctx;
    if (!c) return;
    if (!this.rumble) {
      if (!this.noiseBuf) return;
      const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180;
      const g = c.createGain(); g.gain.value = 0;
      s.connect(f).connect(g).connect(this.sfx); s.start();
      this.rumble = { s, f, g };
    }
    const v = Math.min(1, speed / 16);
    this.rumble.g.gain.setTargetAtTime(v * 0.16, c.currentTime, 0.08);
    this.rumble.f.frequency.setTargetAtTime(110 + v * 260, c.currentTime, 0.1);
  }

  play(name) {
    const c = this.ctx;
    if (!c || this.muted) return;
    const t = c.currentTime;
    if (name === 'coin') { this.tone('square', hz(84), t, 0.07, 0.07); this.tone('square', hz(91), t + 0.06, 0.12, 0.07); }
    else if (name === 'jump') this.slide('triangle', 260, 720, t, 0.25, 0.14);
    else if (name === 'land') this.noise(t, 0.12, 0.2, 'lowpass', 400);
    else if (name === 'boost') { this.slide('sawtooth', 200, 900, t, 0.45, 0.08); this.noise(t, 0.4, 0.08, 'bandpass', 900, 1, undefined, 3000); }
    else if (name === 'bump') { this.tone('sine', 110, t, 0.18, 0.3); this.noise(t, 0.1, 0.15, 'lowpass', 600); }
    else if (name === 'fall') this.slide('sine', 620, 120, t, 0.7, 0.14);
    else if (name === 'check') { [72, 76, 79].forEach((m, i) => this.tone('triangle', hz(m), t + i * 0.09, 0.2, 0.14)); }
    else if (name === 'win') { [72, 76, 79, 84, 79, 84].forEach((m, i) => this.tone('triangle', hz(m), t + i * 0.12, 0.3, 0.16)); }
  }

  dispose() { try { this.rumble?.s.stop(); } catch (_) { /* fine */ } this.rumble = null; super.dispose(); }
}
