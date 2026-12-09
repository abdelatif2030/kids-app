// True free-roam (ROUND 2 item 1b): a small OPEN arena you can drive anywhere in (2-D, not a closed racing line), with ticket
// collecting and five gentle mini-challenges. Pure logic (no drawing) so it is fully unit-testable; the renderer lives in main.js.
// Kid rules: no crash, no timer that ends it, nothing lost — every challenge is optional and calm.

export const ROAM_HALF = 120; // the plaza is 240 x 240 metres

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

export const ROAM_CHALLENGES = [
  { id: 'balloons', emoji: '🎈', ar: 'فرقّع البلالين', en: 'Pop balloons' },
  { id: 'rides', emoji: '🎡', ar: 'زور ٣ ألعاب', en: 'Visit 3 rides' },
  { id: 'parade', emoji: '🥁', ar: 'امشي مع العرض', en: 'Follow the parade' },
  { id: 'bell', emoji: '🔔', ar: 'دقّ الجرس', en: 'Ring the bell' },
  { id: 'golden', emoji: '🎫', ar: 'لاقي التذكرة الدهبية', en: 'Find the golden ticket' },
];

export class Roam {
  constructor(opts = {}) {
    this.half = ROAM_HALF;
    this.player = { x: 0, z: 0, heading: 0, v: 0 };
    this.maxV = 16;
    this.accel = 12;
    this.steerRate = 2.0;

    // Tickets scattered on a gentle deterministic pattern (nothing random so a replay is identical).
    this.tickets = [];
    for (let i = 0; i < 24; i++) {
      const ring = i % 3;
      const r = 30 + ring * 30;
      const a = (i / 24) * TAU * 3 + ring;
      this.tickets.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, live: true });
    }
    this.collected = 0;

    // Challenge objects, spread around the plaza.
    this.balloons = [];
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; this.balloons.push({ x: Math.cos(a) * 55, z: Math.sin(a) * 55, live: true }); }
    this.rides = [{ x: -75, z: -75, seen: false }, { x: 75, z: -75, seen: false }, { x: 0, z: 85, seen: false }];
    this.parade = { t: 0, x: 0, z: 0, followed: 0, need: 5 }; // stay near the parade for 5 s
    this.bell = { x: -70, z: 70, rung: false };
    this.golden = { x: 88, z: 88, found: false };

    this.ch = { balloons: 0, rides: 0, parade: 0, bell: 0, golden: 0 };
    this.done = false;
    this.events = [];
    this._moveParade(0);
  }

  emit(type, data = {}) { this.events.push({ type, ...data }); }

  _near(o, r) { return dist(o.x, o.z, this.player.x, this.player.z) < r; }

  _moveParade(dt) {
    this.parade.t += dt;
    const a = this.parade.t * 0.5;
    this.parade.x = Math.cos(a) * 42;
    this.parade.z = Math.sin(a) * 42;
  }

  /** Advance the roam by dt. input: { throttle 0..1, steer -1..1 }. Returns this turn's events. */
  step(dt, input) {
    this.events.length = 0;
    dt = Math.min(Math.max(dt, 0), 0.1);
    const p = this.player;
    const thr = clamp(input.throttle || 0, 0, 1);
    const st = clamp(input.steer || 0, -1, 1);
    // simple kart feel: accelerate with throttle, roll to a stop when released
    p.v += (thr > 0.05 ? this.accel * thr : -6 * Math.min(1, p.v / 4)) * dt;
    p.v = clamp(p.v, 0, this.maxV);
    // steer a little even at low speed, more when moving
    p.heading += st * this.steerRate * dt * (0.25 + Math.min(1, p.v / 10) * 0.75);
    p.x += Math.sin(p.heading) * p.v * dt;
    p.z += Math.cos(p.heading) * p.v * dt;
    const H = this.half - 4;
    if (p.x < -H || p.x > H) { p.x = clamp(p.x, -H, H); p.vx = 0; }
    if (p.z < -H || p.z > H) { p.z = clamp(p.z, -H, H); }

    // tickets
    for (const t of this.tickets) {
      if (t.live && this._near(t, 3)) { t.live = false; this.collected++; this.emit('ticket', { total: this.collected }); }
    }
    // balloons
    for (const b of this.balloons) {
      if (b.live && this._near(b, 4.5)) { b.live = false; this.emit('pop', {}); }
    }
    // rides
    let visited = 0;
    for (const r of this.rides) {
      if (!r.seen && this._near(r, 7)) { r.seen = true; this.emit('visit', {}); }
      if (r.seen) visited++;
    }
    // parade
    this._moveParade(dt);
    if (dist(this.parade.x, this.parade.z, p.x, p.z) < 11) this.parade.followed += dt;
    // bell + golden
    if (!this.bell.rung && this._near(this.bell, 5)) { this.bell.rung = true; this.emit('bell', {}); }
    if (!this.golden.found && this._near(this.golden, 4.5)) { this.golden.found = true; this.emit('golden', {}); }

    this.ch.balloons = this.balloons.every((b) => !b.live) ? 1 : 0;
    this.ch.rides = visited >= 3 ? 1 : 0;
    this.ch.parade = this.parade.followed >= this.parade.need ? 1 : 0;
    this.ch.bell = this.bell.rung ? 1 : 0;
    this.ch.golden = this.golden.found ? 1 : 0;
    this.done = ROAM_CHALLENGES.every((c) => this.ch[c.id]);
    return this.events;
  }

  /** 0..1 progress for the HUD: how many of the 5 challenges are done. */
  get challengeCount() { return ROAM_CHALLENGES.reduce((n, c) => n + (this.ch[c.id] ? 1 : 0), 0); }

  /** A tiny minimap model: normalised (0..1) points for the renderer to draw on a canvas. */
  minimap() {
    const toN = (v) => (v + this.half) / (2 * this.half);
    return {
      player: { x: toN(this.player.x), z: toN(this.player.z), h: this.player.heading },
      tickets: this.tickets.filter((t) => t.live).map((t) => ({ x: toN(t.x), z: toN(t.z) })),
      balloons: this.balloons.filter((b) => b.live).map((b) => ({ x: toN(b.x), z: toN(b.z) })),
      rides: this.rides.map((r) => ({ x: toN(r.x), z: toN(r.z), seen: r.seen })),
      parade: { x: toN(this.parade.x), z: toN(this.parade.z) },
      bell: { x: toN(this.bell.x), z: toN(this.bell.z), done: this.bell.rung },
      golden: { x: toN(this.golden.x), z: toN(this.golden.z), done: this.golden.found },
      challenges: this.ch,
    };
  }
}
