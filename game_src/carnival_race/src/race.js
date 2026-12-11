// The race simulation. Pure logic (no drawing): cars, rivals, tickets, items, hazards, bumps, places.
// Kid rules: nobody crashes out, a hit only spins the car and slows it for a moment, every car finishes.
import { RACERS, TRAITS, LAPS, PERSONALITIES, TRACK_SECRETS, TRACK_FUN, TRACK_SPRINGS, TRACK_RAINBOW, TRACK_SHORTCUT } from './data.js';

const TAU = Math.PI * 2;
export const ITEMS = ['rocket', 'shield', 'blast', 'magnet'];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** Quality loop: a control input from any source is clamped to sane ranges (a bad value from a pointer,
 *  a host bridge or a fuzz test must never corrupt the physics). */
function sanitizeCtl(c) {
  if (!c) return { throttle: 0, steer: 0, item: false, trick: 0 };
  return {
    throttle: Number.isFinite(c.throttle) ? clamp(c.throttle, 0, 1) : 0,
    steer: Number.isFinite(c.steer) ? clamp(c.steer, -1, 1) : 0,
    item: !!c.item,
    trick: Number.isFinite(c.trick) ? clamp(c.trick, -1, 1) : 0,
  };
}

/**
 * Tutorial 2.0 (ROUND 2 item 4): a "stuck" watcher — if the child has barely moved for a while, a hint appears; it hides as soon
 * as they move again, and never nags more than once per cooldown. Pure logic, so it is unit-testable without the UI.
 */
export class StuckWatcher {
  constructor(opts = {}) {
    this.threshold = opts.threshold ?? 2; // below this speed (m/s) counts as stuck
    this.after = opts.after ?? 5; // seconds of being stuck before the first hint
    this.cooldown = opts.cooldown ?? 8; // seconds between repeated hints
    this.t = 0; // seconds stuck so far
    this.cd = 0; // cooldown left after a hint
    this.hintOn = false;
  }
  /** Step with the player's current speed. Returns 'show' when a hint should appear, 'hide' when it should go, else null. */
  step(dt, speed) {
    dt = Math.max(0, Math.min(dt, 0.1));
    if (this.cd > 0) this.cd -= dt;
    if ((speed || 0) >= this.threshold) {
      this.t = 0;
      if (this.hintOn) { this.hintOn = false; return 'hide'; }
      return null;
    }
    this.t += dt;
    if (this.t >= this.after && !(this.cd > 0)) {
      this.t = 0;
      this.cd = this.cooldown;
      this.hintOn = true;
      return 'show';
    }
    return null;
  }
}

// A small seeded random so a race can be replayed in tests.
export function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Car {
  constructor(id, racer, isPlayer) {
    this.id = id;
    this.racer = racer;
    this.isPlayer = isPlayer;
    this.s = 0; // metres along the lap
    this.x = 0; // metres sideways (+ right)
    this.h = 0; // height above the road (jumps)
    this.vh = 0;
    this.v = 0; // forward speed m/s
    this.vx = 0; // sideways speed
    this.lap = 0;
    this.progress = 0; // total metres driven along the track (laps included)
    this.finished = false;
    this.finishTime = 0;
    this.place = 0;
    this.item = null;
    this.magnet = 0; // seconds of ticket-magnet left (from the magnet power-up)
    this.shield = 0;
    this.boost = 0;
    this.boostPower = 0;
    this.spin = 0; // seconds left of a spin-out
    this.safe = 0; // seconds of protection after a spin, so one ride can't catch a car again and again
    this.spinAngle = 0; // visual yaw from spins and air tricks
    this.airSpin = 0; // radians spun while airborne (tricks)
    this.drift = 0; // seconds drifting
    this.driftDir = 0;
    this.yaw = 0; // visual yaw relative to the road (drift angle)
    this.bump = 0; // visual squash after a bump
    this.boostCharge = 0; // ROUND 4 item 3: boost meter (fills by clean driving + bumping friends)
    this.mass = 1; // heavier cars push lighter ones in a bump
    this.roll = 0; // body lean (radians, + = leaning right), a spring-damper driven by cornering
    this.vroll = 0;
    this.pitch = 0; // body dip (+ = nose up), driven by acceleration and braking
    this.vpitch = 0;
    this.bounce = 0; // little vertical spring after a landing or a hit (metres)
    this.vbounce = 0;
    this.slip = 0; // sideways speed relative to forward speed, for tyre sound and smoke
    this.kick = 0; // spin impulse after a bump (radians/s, fades)
    this.wallBump = 0; // 0..1 – rises when the child scrapes a wall, fades when driving clean (adaptive steering help, ROUND 5)
    this.pers = PERSONALITIES.raccoon;
    this.wobble = 0; // seconds of a human-looking mistake (AI)
    this.wobbleDir = 0;
    this.mistakeTimer = 0;
    this.collected = 0;
    // stats filled by the race
    this.maxV = 24;
    this.accel = 9;
    this.grip = 1;
    this.turbo = 1;
    // AI
    this.skill = 1;
    this.lineNoise = 0;
    this.itemTimer = 0;
  }
  get airborne() { return this.h > 0.01; }
}

export class Race {
  /**
   * @param track TrackPath
   * @param opts { racerId, upgrades {engine,grip,turbo}, easy, difficulty 0..2, seed, laps }
   */
  constructor(track, opts) {
    this.track = track;
    this.opts = opts;
    this.rand = rng(opts.seed ?? 7);
    this.laps = opts.laps ?? LAPS;
    this.time = 0;
    this.phase = 'countdown';
    this.countdown = 3.2;
    this.events = [];
    this.easy = !!opts.easy;
    this.assist = opts.assist === 'light' ? 'light' : 'full'; // steering help: 'full' (default) or 'light'
    this.follow = !!opts.follow; // friendly "follow the leader": rivals hang back and follow the child
    this.mirror = !!opts.mirror; // ROUND 6 item 5: "mirror drive" gentle challenge (stay on a friend's line)
    this.mirrorClose = 0;
    this.parade = !!opts.parade; // ROUND 6: "follow the parade" gentle challenge
    this.paradeClose = 0;
    this.paradeS = 0;
    const L = track.length;
    const def = track.def;

    // Rivals: the other animals (six cars), none in solo "relax drive", three when a second human joins (two-player = 5 cars).
    const player = RACERS.find((r) => r.id === opts.racerId) ?? RACERS[0];
    const two = !!opts.twoPlayer;
    const p2 = two ? (RACERS.find((r) => r.id === opts.p2RacerId) || RACERS.find((r) => r.id !== player.id)) : null;
    const humans = two ? [player, p2] : [player];
    const humanIds = new Set(humans.map((r) => r.id));
    const rivals = opts.solo ? [] : RACERS.filter((r) => !humanIds.has(r.id)).slice(0, two ? 3 : 5);
    this.cars = [];
    const grid = [...humans, ...rivals];
    // The player starts at the back like in a real race; in two-player both humans start at the back, rivals ahead.
    const order = opts.solo ? [0] : two ? [4, 3, 0, 1, 2] : [5, 0, 1, 2, 3, 4];
    grid.forEach((racer, i) => {
      const c = new Car(i, racer, i === 0);
      if (two && i === 1) { c.isPlayer = false; c.isP2 = true; } // the second human car (driven by input2)
      const slot = order[i];
      const row = Math.floor(slot / 2); // row 0 is the front
      const col = slot % 2;
      c.s = track.wrap(-4 - row * 6);
      c.x = col === 0 ? -track.width * 0.2 : track.width * 0.2;
      c.lap = -1; // everyone starts just behind the line; crossing it starts lap 1
      this._stats(c, i === 0 ? opts.upgrades ?? {} : {});
      if (!c.isPlayer) {
        const diff = opts.difficulty ?? 0;
        // rivals get a little faster on later tracks; easy mode keeps them gentle
        const base = [0.86, 0.9, 0.94, 0.97, 0.985][diff] ?? 0.9;
        c.skill = (this.easy ? base - 0.1 : base) + (i / 5) * 0.06 + (this.rand() - 0.5) * 0.04;
        if (this.follow) c.skill = 0.66; // follow-the-leader: rivals never race ahead competitively
        if (opts.firstRace) c.skill = Math.min(c.skill, 0.5); // ROUND 3 item 7: the very first race is gentle so the child wins
        c.lineNoise = (this.rand() - 0.5) * 0.5;
        c.itemTimer = 1 + this.rand() * 3;
        c.mistakeTimer = 4 + this.rand() * 8;
      }
      c.pers = PERSONALITIES[racer.id] ?? PERSONALITIES.raccoon;
      c.mass = c.pers.mass;
      this.cars.push(c);
    });
    this.player = this.cars[0];
    this.mirrorCar = this.mirror ? this.cars[1] : null;
    if (this.parade) this.paradeS = this.track.wrap(this.player.s + 18); // the float starts just ahead
    this.p2car = two ? this.cars[1] : null;
    // the start line is s = 0; progress counts from there
    for (const c of this.cars) {
      c.progress = c.s > L / 2 ? c.s - L : c.s;
    }

    // Pickups: item boxes in rows of three, ticket lines.
    this.boxes = [];
    for (const f of def.items) {
      for (const k of [-1, 0, 1]) this.boxes.push({ s: f * L, x: k * def.width * 0.3, live: true, t: 0 });
    }
    this.tickets = [];
    for (const [f, side] of def.tickets) {
      for (let k = 0; k < 5; k++) this.tickets.push({ s: f * L + k * 4, x: side * def.width * 0.4, live: true, lap: 0 });
    }
    this.ramps = def.ramps.map((f) => ({ s: f * L }));
    this.hazards = def.hazards.map((h, i) => ({ ...h, s: h.at * L, phase: i * 1.7, angle: 0 }));
    this.tunnels = def.tunnels.map(([a, b]) => [a * L, b * L]);
    // Gentle per-track gimmicks (Phase A.1): puddle zones soften grip (a slide, never a loss), cheer zones make the crowd cheer.
    this.puddles = (def.puddles || []).map(([a, b]) => [a * L, b * L]);
    this.cheers = (def.cheers || []).map((f) => f * L);
    // Secrets to find (extra #2): one golden ticket and one hidden mascot at an out-of-the-way spot.
    this.goldens = [];
    this.mascots = [];
    const sec = TRACK_SECRETS[def.id];
    if (sec && sec.golden) this.goldens.push({ s: sec.golden[0] * L, x: sec.golden[1] * def.width * 0.5, live: true });
    if (sec && sec.mascot) this.mascots.push({ s: sec.mascot[0] * L, x: sec.mascot[1] * def.width * 0.5, live: true });
    // Interactive funfair spots (extra #4) — a soft, funny event when the player drives through (cooldown so it does not spam).
    this.fun = (TRACK_FUN[def.id] || []).map((z) => ({ kind: z.kind, s: z.at[0] * L, x: z.at[1] * def.width * 0.5, cd: 0 }));
    // Spring "boing" pads (A.5): drive over one for a big, soft bounce and a boing. Off the racing line, optional, no points.
    this.springs = (TRACK_SPRINGS[def.id] || []).map(([f, side]) => ({ s: f * L, x: side * def.width * 0.5 }));
    // Rainbow boost pads (A.5): drive over one for a long, sparkly forward boost. Optional, off the racing line, no points.
    this.rainbow = (TRACK_RAINBOW[def.id] || []).map(([f, side]) => ({ s: f * L, x: side * def.width * 0.5 }));
    // Real rainbow shortcut (ROUND 2 1a): a ramp that hops the player forward past a stretch and lands safely.
    const sc = TRACK_SHORTCUT[def.id];
    this.shortcuts = sc ? [{ s: sc.at * L, x: sc.side * def.width * 0.5, len: sc.len }] : [];
  }

  _stats(c, up) {
    const t = TRAITS[c.racer.trait] ?? TRAITS.balanced;
    const e = up.engine ?? 0;
    const g = up.grip ?? 0;
    const tb = up.turbo ?? 0;
    c.maxV = 23 + t.speed * 1.2 + e * 0.9;
    c.accel = 8.5 + e * 0.6 + t.speed * 0.4;
    c.grip = 1 + t.grip * 0.25 + g * 0.12;
    c.turbo = 1 + t.turbo * 0.25 + tb * 0.12;
  }

  emit(type, data) { this.events.push({ type, ...data }); }

  /**
   * Advances the race by dt seconds. input: { throttle 0..1, steer -1..1, item bool, trick -1..1 } for the player.
   * Runs in fixed small steps so a slow phone drives exactly like a fast one. Events of all steps are kept.
   */
  step(dt, input, input2) {
    this.events.length = 0;
    // quality loop (ROUND 2): a bad dt (0, negative, NaN, Infinity, a huge stall) must never corrupt the sim.
    dt = Number.isFinite(dt) ? Math.max(0, Math.min(dt, 0.1)) : 0;
    input = sanitizeCtl(input);
    if (input2) input2 = sanitizeCtl(input2);
    const n = Math.max(1, Math.ceil(dt / (1 / 60) - 1e-6));
    for (let i = 0; i < n; i++) this._step(dt / n, i === 0 ? input : { ...input, item: false }, input2);
  }

  _step(dt, input, input2) {
    if (this.phase === 'countdown') {
      const before = Math.ceil(this.countdown);
      this.countdown -= dt;
      const after = Math.ceil(this.countdown);
      if (after !== before && after > 0) this.emit('count', { n: after });
      if (this.countdown <= 0) {
        this.phase = 'race';
        this.emit('go', {});
      }
      // holding the pedal at "go" gives a small start boost, like a rocket start
      this._startCharge = input.throttle > 0.5 && this.countdown < 1 ? (this._startCharge ?? 0) + dt : 0;
      return;
    }
    if (this.phase === 'done') {
      // after the finish the cars keep cruising (the player on autopilot) for the podium camera
      for (const c of this.cars) this._drive(c, dt, this._ai(c, dt));
      return;
    }
    if (this._startCharge !== undefined) {
      if (this._startCharge > 0.4) { this._giveBoost(this.player, 1.0, 0.8); this.emit('perfectStart', { car: this.player.id }); } // ROUND 4 item 3: perfect start
      this._startCharge = undefined;
    }
    this.time += dt;
    for (const h of this.hazards) h.angle = Math.sin(this.time * (h.type === 'boat' ? 0.9 : 1.35) + h.phase);

    for (const c of this.cars) {
      let ctl;
      if ((c.isPlayer || c.isP2) && !c.finished) {
        ctl = { ...(c.isP2 ? (input2 || input) : input) };
        if (this.easy) {
          // easy mode: the car drives itself; the child steers, and gentle help keeps it on the road
          ctl.throttle = 1;
          const k = this.track.curvature(c.s + 6);
          ctl.steer = clamp(ctl.steer + clamp(k * 18, -0.35, 0.35) - c.x / (this.track.width * 1.2), -1, 1);
        }
      } else {
        ctl = this._ai(c, dt);
      }
      this._drive(c, dt, ctl);
      if (ctl.item && c.item) this._useItem(c);
    }
    this._bumps();
    this._pickups(dt);
    this._hazardHits();
    this._places();
    // ROUND 4 item 3: the boost meter fills by clean driving; when full it gifts a gentle boost
    const pp = this.player;
    if (!pp.finished) {
      if (pp.v > 8 && pp.spin <= 0) pp.boostCharge = Math.min(1, (pp.boostCharge || 0) + dt * 0.12);
      if (pp.boostCharge >= 1) { pp.boostCharge = 0; pp.boost = Math.max(pp.boost, 0.9); if ((pp.boostPower || 0) < 1.4) pp.boostPower = 1.4; this.emit('boostReady', { car: pp.id }); }
    }
    this._respawnBoxes(dt);
    // ROUND 6 item 5: mirror drive — gently reward staying near the friend's line (no penalty, no timer)
    if (this.mirror && this.mirrorCar && !this.player.finished) {
      const raw = Math.abs(this.track.wrap(this.mirrorCar.s - this.player.s));
      const ds = Math.min(raw, this.track.length - raw);
      if (ds < 12) {
        const dx = Math.abs(this.mirrorCar.x - this.player.x);
        this.mirrorClose += Math.max(0, 1 - dx / (this.track.width / 2)) * dt;
      }
    }
    // ROUND 6: follow the parade — a float drifts ahead; gently reward staying close (no penalty, no timer)
    if (this.parade && !this.player.finished) {
      this.paradeS = this.track.wrap(this.paradeS + 14 * dt);
      let d = this.track.wrap(this.player.s - this.paradeS);
      if (d > this.track.length / 2) d -= this.track.length;
      const dist = Math.abs(d);
      if (dist < 16) this.paradeClose += (1 - dist / 16) * dt;
    }
  }

  _ai(c, dt) {
    const tr = this.track;
    const look = 14;
    const k = tr.curvature(c.s + look);
    // racing line: hug the inside of the next bend, with a little personal wobble
    let target = clamp(k * 60, -0.38, 0.38) * tr.width + c.lineNoise * tr.width * 0.2;
    // steer around spinning teacups and swinging hazards ahead
    for (const h of this.hazards) {
      const d = tr.wrap(h.s - c.s);
      if (d > 0 && d < 30) {
        const hx = this._hazardX(h);
        if (Math.abs(hx - target) < 3) target = hx > 0 ? hx - 4 : hx + 4;
      }
    }
    // go for an item box when empty-handed
    if (!c.item) {
      for (const b of this.boxes) {
        const d = tr.wrap(b.s - c.s);
        if (b.live && d > 5 && d < 35) { target = b.x; break; }
      }
    }
    const P = c.pers;
    // personality: bold cars cut closer to the inside of the bend, careful ones keep a wide line
    target += clamp(k * 60, -0.38, 0.38) * tr.width * 0.12 * (P.bold - P.careful);
    // other cars close ahead / beside: careful ones give room, bumper-happy ones lean in for a friendly nudge
    for (const o of this.cars) {
      if (o === c) continue;
      let ds = tr.wrap(o.s - c.s);
      if (ds > tr.length / 2) ds -= tr.length;
      if (Math.abs(ds) < 7 && Math.abs(o.x - c.x) < 3.2) {
        const away = o.x >= c.x ? -1 : 1;
        target += away * 2.2 * P.careful;
        target -= away * 1.6 * P.bumper;
      }
    }
    // human-looking mistakes: now and then a rival drifts wide for a moment and corrects
    if (!this.easy || P.mistake > 0.5) {
      c.mistakeTimer -= dt;
      if (c.mistakeTimer <= 0) {
        c.wobble = 0.5 + this.rand() * 0.5;
        c.wobbleDir = this.rand() < 0.5 ? -1 : 1;
        c.mistakeTimer = (6 + this.rand() * 10) / (0.4 + P.mistake);
      }
    }
    if (c.wobble > 0) {
      c.wobble -= dt;
      target += c.wobbleDir * tr.width * 0.18 * Math.sin((c.wobble / 0.75) * Math.PI);
    }
    target = clamp(target, -tr.width * 0.42, tr.width * 0.42);
    const steer = clamp((target - c.x) * 0.35 - c.vx * 0.15, -1, 1);
    // gentle rubber band so the race stays close and exciting for a small child
    const gap = c.progress - this.player.progress;
    let throttle = c.skill;
    if (gap > 40) throttle -= Math.min(0.2, (gap - 40) / 300);
    if (gap > 80) throttle -= Math.min(0.18, (gap - 80) / 400); // friendly mercy: ease off when a rival is far ahead, so a toddler can catch up
    if (gap < -40) throttle += Math.min(0.12, (-gap - 40) / 300);
    // follow the leader: rivals hang back near the child so everyone drives together (nobody wins or loses)
    if (this.follow) { if (gap > 6) throttle -= 0.6; else if (gap < -26) throttle += 0.22; }
    // slow a touch into sharp bends
    throttle -= Math.min(0.15, Math.abs(k) * 4);
    c.itemTimer -= dt;
    let item = false;
    if (c.item && c.itemTimer <= 0) {
      item = true;
      c.itemTimer = 2 + this.rand() * 4;
    }
    // Friendly chatter: now and then a rival beside the player waves/honks (text/emoji + a soft honk in main). Fair play only.
    if (c.helloCd > 0) c.helloCd -= dt;
    if (!(c.helloCd > 0)) {
      let ds = tr.wrap(c.s - this.player.s);
      if (ds > tr.length / 2) ds -= tr.length;
      if (Math.abs(ds) < 6 && Math.abs(c.x - this.player.x) < 4) { c.helloCd = 14; this.emit('rivalHello', { car: c.id }); }
    }
    return { throttle: clamp(throttle, 0.4, 1.1), steer, item, trick: 0 };
  }

  _drive(c, dt, ctl) {
    const tr = this.track;
    const W = tr.width / 2 - 1.1;
    // spin-out: the car twirls and slows, the child cannot steer for a moment
    // it keeps rolling forward so it always gets out of a ride, and is safe for a moment afterwards
    if (c.spin > 0) {
      c.spin -= dt;
      c.spinAngle += dt * 14;
      c.v = Math.max(c.v * (1 - 1.6 * dt), 7);
      ctl = { throttle: 0, steer: 0, item: false, trick: 0 };
      if (c.spin <= 0) c.safe = 2;
    }
    if (c.safe > 0) c.safe -= dt;
    if (c.boost > 0) c.boost -= dt;
    if (c.shield > 0) c.shield -= dt;
    if (c.magnet > 0) c.magnet -= dt;
    if (c.bump > 0) c.bump = Math.max(0, c.bump - dt * 3);
    // Adaptive steering help (ROUND 5): the "scrape" memory fades over a few seconds of clean driving.
    if (c.wallBump > 0) c.wallBump = Math.max(0, c.wallBump - dt * 0.35);
    if (c.wallBump < 0.2) c._helpShown = false; // recovered -> the gentle cue can show again next time

    const boostV = c.boost > 0 ? 7 * c.boostPower * c.turbo : 0;
    const top = c.maxV * (c.isPlayer ? 1 : c.skill) + boostV;
    if (ctl.throttle > 0.05) {
      const a = (c.boost > 0 ? 22 : c.accel) * ctl.throttle;
      c.v += a * dt * (1 - c.v / (top + 0.01) * 0.85);
      if (c.v > top) c.v += (top - c.v) * Math.min(1, dt * 2.5);
    } else {
      c.v -= (c.v > 0 ? 6 : 0) * dt; // let go: the car rolls to a stop
    }
    c.v = Math.max(0, c.v);

    // steering and drifting (on the ground)
    const k = tr.curvature(c.s);
    const gripMul = this._inPuddle(c.s) ? 0.55 : 1; // a puddle is a soft slide for a moment
    // Adaptive steering help (ROUND 5): the parent level, raised gently for a few seconds after the child scrapes a wall.
    const assistK = (this.assist === 'light' ? 0.6 : 1) * (1 + c.wallBump * 1.8);
    if (!c.airborne) {
      // speed-sensitive steering: quick and light when slow, calmer (more stable) when fast
      const steerRate = 9 * c.grip * gripMul / (1 + c.v * 0.02);
      const wantVx = ctl.steer * (6 + c.v * 0.35);
      c.vx += (wantVx - c.vx) * Math.min(1, dt * steerRate * 0.5);
      // counter-steer help: when the car slides sideways and the child is not steering against it, grip pulls it back
      if (Math.abs(c.vx) > 4 && Math.sign(ctl.steer) !== -Math.sign(c.vx)) c.vx -= c.vx * Math.min(1, dt * 1.2 * c.grip * gripMul * assistK);
      // the bend pushes the car outwards; grip holds it
      c.vx -= k * c.v * c.v * 0.55 * dt / (c.grip * gripMul * assistK);
      // adaptive: after a scrape, a gentle pull toward the middle so the child settles back onto the road
      if (c.wallBump > 0.25 && c.x !== 0) c.vx -= Math.sign(c.x) * 3.4 * c.wallBump * dt;
      // drift: steering hard into a bend at speed builds a mini-turbo
      const into = Math.sign(ctl.steer) === Math.sign(k) && Math.abs(k) > 0.006;
      if (Math.abs(ctl.steer) > 0.55 && c.v > 14 && into) {
        c.drift += dt;
        c.driftDir = Math.sign(ctl.steer);
        const tier = c.drift > 2.4 ? 3 : c.drift > 1.4 ? 2 : c.drift > 0.7 ? 1 : 0;
        if (tier > (c._tier ?? 0)) this.emit('driftTier', { car: c.id, tier });
        c._tier = tier;
      } else if (c.drift > 0) {
        const tier = c._tier ?? 0;
        if (tier > 0) {
          this._giveBoost(c, [0, 0.6, 0.9, 1.2][tier], [0, 0.5, 0.75, 1.0][tier]);
          this.emit('driftBoost', { car: c.id, tier });
        }
        c.drift = 0;
        c._tier = 0;
      }
    } else {
      // air: steering spins the car for a trick
      c.airSpin += (ctl.trick || ctl.steer) * dt * 9;
      c.spinAngle += (ctl.trick || ctl.steer) * dt * 9;
    }
    const targetYaw = c.drift > 0 ? c.driftDir * 0.45 : clamp(c.vx * 0.03, -0.25, 0.25);
    c.yaw += (targetYaw - c.yaw) * Math.min(1, dt * 8);

    c.slip = c.v > 1 ? Math.abs(c.vx) / (c.v + 2) : 0;
    if (this._inPuddle(c.s)) c.slip = Math.min(1, c.slip + 0.35); // a puddle squeals a little even going straight
    this._suspension(c, dt, ctl);

    c.x += c.vx * dt;
    if (c.x > W || c.x < -W) {
      // soft cushion walls: a bounce, never a crash
      c.x = clamp(c.x, -W, W);
      if (Math.abs(c.vx) > 3) {
        this.emit('wall', { car: c.id });
        c.v *= 0.92;
        if (c.isPlayer) {
          c.wallBump = Math.min(1, c.wallBump + 0.4); // remember the scrape -> adaptive help kicks in
          if (c.wallBump >= 0.5 && !c._helpShown) { c._helpShown = true; this.emit('wallHelp', { car: c.id }); } // one gentle cue
        }
      }
      c.vx = -c.vx * 0.4;
      c.drift = 0;
    }

    // jumps
    if (c.airborne || c.vh > 0) {
      c.vh -= 26 * dt;
      c.h += c.vh * dt;
      if (c.h <= 0) {
        c.h = 0;
        c.vh = 0;
        const turns = Math.floor(Math.abs(c.airSpin) / (TAU * 0.8));
        c.airSpin = 0;
        c.spinAngle = 0;
        c.vbounce = -1.2;
        c.vpitch -= 0.8;
        this.emit('land', { car: c.id, turns });
        if (turns > 0) {
          this._giveBoost(c, 0.8 + 0.3 * Math.min(2, turns), 0.8 + 0.2 * turns);
          this.emit('trick', { car: c.id, turns });
        }
      }
    } else if (c.h > 0) {
      // settle any tiny residual height so a car never floats a hair above the road
      c.h = 0;
      c.vh = 0;
    }
    const before = c.s;
    c.s = tr.wrap(c.s + c.v * dt);
    c.progress += c.v * dt;
    for (const r of this.ramps) {
      const crossed = tr.wrap(r.s - before) < c.v * dt + 0.001 && tr.wrap(r.s - before) >= 0;
      if (crossed && !c.airborne && c.v > 8) {
        c.vh = 5 + c.v * 0.32;
        c.h = 0.02;
        c.airSpin = 0;
        this.emit('jump', { car: c.id });
      }
    }
    // Spring pads (A.5): driving over the glowing pad launches a bigger, bouncier hop than a ramp. Only if the car is on the pad
    // sideways, so it stays a playful choice; the player gets a boing + confetti, and nobody ever loses anything.
    for (const sp of this.springs) {
      const crossed = tr.wrap(sp.s - before) < c.v * dt + 0.001 && tr.wrap(sp.s - before) >= 0;
      if (crossed && !c.airborne && c.v > 6 && Math.abs(c.x - sp.x) < 2.4) {
        c.vh = 7.5 + c.v * 0.45;
        c.h = 0.02;
        c.airSpin = 0;
        c.vbounce = 0.5;
        if (c.isPlayer) this.emit('spring', { car: c.id });
      }
    }
    // Rainbow boost pads (A.5): a long, sparkly forward boost (no jump). Off the line, optional, no points, never a penalty.
    for (const rb of this.rainbow) {
      const crossed = tr.wrap(rb.s - before) < c.v * dt + 0.001 && tr.wrap(rb.s - before) >= 0;
      if (crossed && !c.airborne && c.v > 6 && Math.abs(c.x - rb.x) < 2.4) {
        c.boost = Math.max(c.boost, 2.6 * c.turbo);
        c.boostPower = Math.max(c.boost > 0 ? c.boostPower : 0, 1.8);
        if (c.isPlayer) this.emit('rainbow', { car: c.id });
      }
    }
    // Real rainbow shortcut (ROUND 2 1a): the player's rainbow ramp hops them past `len` metres and lands safely (a gentle arc).
    // Player-only, so the AI rivals and their fairness tests are untouched.
    if (c.isPlayer) {
      for (const sc of this.shortcuts) {
        const d0 = tr.wrap(sc.s - before);
        const crossed = d0 < c.v * dt + 0.001 && d0 >= 0;
        if (crossed && !c.airborne && c.v > 6 && Math.abs(c.x - sc.x) < 2.8) {
          c.s = tr.wrap(c.s + sc.len); // skip ahead along the lap = a real distance shortcut
          c.progress += sc.len;
          c.h = Math.max(c.h, 0.06); // a visible hop...
          c.vh = 5.5; // ...that arcs down and lands safely
          c.airSpin = 0;
          c.vbounce = 0.3;
          this.emit('shortcut', { car: c.id, len: sc.len });
        }
      }
    }
    // laps: crossing s = 0
    if (!c.finished && c.s < before - tr.length / 2) {
      c.lap++;
      if (c.isPlayer && c.lap >= 1 && c.lap < this.laps) this.emit('lap', { lap: c.lap + 1 });
      if (c.lap >= this.laps) {
        c.finished = true;
        c.finishTime = this.time;
        if (c.isPlayer) this._finish();
      }
      if (c.isPlayer) for (const t of this.tickets) t.live = true; // tickets come back every lap
    }
    if (c.spin <= 0 && !c.airborne) c.spinAngle *= Math.max(0, 1 - dt * 10);
    // cheer zones: when the player rolls through, the crowd cheers (a friendly moment, no reward or penalty)
    if (c._cheerCd > 0) c._cheerCd -= dt;
    if (c.isPlayer && this.cheers.length && !(c._cheerCd > 0)) {
      for (const cs of this.cheers) {
        const d = tr.wrap(c.s - cs);
        const dd = Math.min(d, tr.length - d);
        if (dd < 5) { this.emit('cheerZone', { car: c.id }); c._cheerCd = 8; break; }
      }
    }
    // ROUND 5: a soft splash the moment the child drives into a puddle at speed (one per entry; visual in main).
    if (c.isPlayer) {
      const inP = this._inPuddle(c.s);
      if (inP && !c._wasPuddle && c.v > 8) this.emit('puddleSplash', { car: c.id });
      c._wasPuddle = inP;
    }
  }

  /** True when s (metres along the lap) is inside one of the track's puddle zones. */
  _inPuddle(s) {
    for (const [a, b] of this.puddles) {
      if (b >= a ? (s >= a && s <= b) : (s >= a || s <= b)) return true;
    }
    return false;
  }

  /** Spring-damper body motion: leans into turns, dips when braking, rocks back when accelerating, bounces after hits. */
  _suspension(c, dt, ctl) {
    const k = 60;
    const damp = 7.5;
    // roll: lean toward the side the car is moving (cornering force), more at speed
    const rollTarget = clamp(-c.vx * 0.035 - this.track.curvature(c.s) * c.v * 0.5 * (c.v / 25), -0.22, 0.22) * -1;
    c.vroll += ((rollTarget - c.roll) * k - c.vroll * damp) * dt;
    c.roll = clamp(c.roll + c.vroll * dt, -0.35, 0.35);
    // pitch: nose up on throttle, nose down when the pedal is released or after a bump
    const accelNow = ctl.throttle > 0.05 ? (c.boost > 0 ? 0.1 : 0.05) : -0.07 * Math.min(1, c.v / 8);
    c.vpitch += ((accelNow - c.pitch) * k - c.vpitch * damp) * dt;
    c.pitch = clamp(c.pitch + c.vpitch * dt, -0.25, 0.25);
    // bounce: vertical spring, kicked by landings and hits
    c.vbounce += (-c.bounce * 140 - c.vbounce * 9) * dt;
    c.bounce += c.vbounce * dt;
    c.bounce = clamp(c.bounce, -0.12, 0.16);
    if (c.kick) c.kick *= Math.max(0, 1 - dt * 5);
  }

  _giveBoost(c, power, secs) {
    c.boost = Math.max(c.boost, secs * c.turbo);
    c.boostPower = Math.max(c.boost > 0 ? c.boostPower : 0, power);
    if (c.isPlayer) this.emit('boost', { power });
  }

  _useItem(c) {
    const it = c.item;
    c.item = null;
    if (it === 'rocket') {
      this._giveBoost(c, 1.6, 2.2);
      this.emit('rocket', { car: c.id });
    } else if (it === 'shield') {
      c.shield = 7;
      this.emit('shield', { car: c.id });
    } else if (it === 'blast') {
      this.emit('blast', { car: c.id });
      for (const o of this.cars) {
        if (o === c) continue;
        const d = Math.abs(o.progress - c.progress);
        if (d < 16 && Math.abs(o.x - c.x) < 9) this._hit(o, 'blast');
      }
    } else if (it === 'magnet') {
      c.magnet = 4; // pull in every ticket near the car for four seconds
      this.emit('magnet', { car: c.id });
    }
  }

  _hit(c, why, fromX) {
    if (c.spin > 0 || c.safe > 0) return;
    if (c.shield > 0) {
      c.shield = 0;
      c.safe = 1;
      this.emit('shieldPop', { car: c.id });
      return;
    }
    // pushed away from what hit it, towards open road
    if (fromX !== undefined) c.vx += (c.x >= fromX ? 1 : -1) * 6;
    c.spin = 0.9;
    c.drift = 0;
    c.boost = 0;
    this.emit('spin', { car: c.id, why });
  }

  _bumps() {
    const cs = this.cars;
    for (let i = 0; i < cs.length; i++) {
      for (let j = i + 1; j < cs.length; j++) {
        const a = cs[i];
        const b = cs[j];
        if (a.airborne !== b.airborne) continue;
        let ds = this.track.wrap(b.s - a.s);
        if (ds > this.track.length / 2) ds -= this.track.length;
        const dx = b.x - a.x;
        const R = 2.1;
        const d2 = ds * ds + dx * dx;
        if (d2 < R * R && d2 > 1e-6) {
          // bumper cars! push apart and trade a bit of speed
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ns = ds / d;
          // mass-based: the lighter car is shoved further, the heavier one barely moves. Always soft, never a crash.
          const wa = b.mass / (a.mass + b.mass);
          const wb = a.mass / (a.mass + b.mass);
          const push = R - d;
          a.x -= nx * push * wa;
          b.x += nx * push * wb;
          const impact = Math.min(1.5, 0.9 + Math.abs(a.v - b.v) * 0.06 + (R - d) * 0.4);
          const sideKick = 4 + Math.abs(a.v - b.v) * 0.2;
          a.vx -= nx * sideKick * 2 * wa;
          b.vx += nx * sideKick * 2 * wb;
          if (ns > 0.3) { a.v *= 1 - 0.03 * wa * 2; b.v += 0.6 * wb * 2; } else if (ns < -0.3) { b.v *= 1 - 0.03 * wb * 2; a.v += 0.6 * wa * 2; }
          // boing: a clearly-visible spin, hop and squash, bigger for the lighter car (ROUND 3 item 1)
          a.kick += -nx * 2.6 * wa * 2 * impact; b.kick += nx * 2.6 * wb * 2 * impact;
          a.vbounce += 1.1 * wa * 2 * impact; b.vbounce += 1.1 * wb * 2 * impact;
          a.vroll += -nx * 0.9 * wa * 2; b.vroll += nx * 0.9 * wb * 2;
          a.bump = b.bump = impact;
          if (a.isPlayer || b.isPlayer) {
            this.emit('bump', { a: a.id, b: b.id, power: Math.abs(a.v - b.v) });
            if (!this.player.finished) this.player.boostCharge = Math.min(1, (this.player.boostCharge || 0) + 0.15); // bumping a friend fills the boost meter
          }
        }
      }
    }
  }

  _pickups(dt = 1 / 60) {
    const tr = this.track;
    for (const c of this.cars) {
      if (c.airborne && c.h > 2.5) continue;
      for (const b of this.boxes) {
        if (!b.live) continue;
        let ds = tr.wrap(b.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) < 1.6 && Math.abs(b.x - c.x) < 1.8) {
          b.live = false;
          b.t = 3;
          if (!c.item) {
            c.item = this._rollItem(c);
            if (c.isPlayer) this.emit('item', { item: c.item });
          }
        }
      }
      if (!c.isPlayer) continue;
      const mag = c.magnet > 0;
      const radS = mag ? 7 : 1.6;
      const radX = mag ? 4.5 : 1.9;
      for (const t of this.tickets) {
        if (!t.live) continue;
        let ds = tr.wrap(t.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) < radS && Math.abs(t.x - c.x) < radX) {
          t.live = false;
          c.collected++;
          this.emit('ticket', { total: c.collected, car: c.id });
        }
      }
      // secrets: a golden ticket (worth 10) and a hidden mascot (a find, no points) — both gentle and optional
      for (const g of this.goldens) {
        if (!g.live) continue;
        let ds = tr.wrap(g.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) < 2.4 && Math.abs(g.x - c.x) < 2.4) { g.live = false; c.collected += 10; this.emit('golden', { car: c.id }); }
      }
      for (const mk of this.mascots) {
        if (!mk.live) continue;
        let ds = tr.wrap(mk.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) < 2.2 && Math.abs(mk.x - c.x) < 2.1) { mk.live = false; this.emit('mascot', { car: c.id }); }
      }
      // interactive funfair spots: ring/splash/pop once every few seconds
      for (const f of this.fun) {
        if (f.cd > 0) f.cd -= dt;
        if (f.cd > 0) continue;
        let ds = tr.wrap(f.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) < 3 && Math.abs(f.x - c.x) < 3) { f.cd = 6; this.emit('fun', { car: c.id, kind: f.kind }); }
      }
    }
  }

  _rollItem(c) {
    // further back = more rockets, so everyone can catch up
    const behind = this.cars.filter((o) => o.progress > c.progress).length;
    const r = this.rand();
    if (behind >= 3) return r < 0.55 ? 'rocket' : r < 0.72 ? 'blast' : r < 0.9 ? 'shield' : 'magnet';
    if (behind === 0) return r < 0.5 ? 'shield' : r < 0.75 ? 'blast' : r < 0.9 ? 'rocket' : 'magnet';
    const pool = ['rocket', 'shield', 'blast', 'magnet'];
    return pool[Math.floor(r * 4) % 4];
  }

  _respawnBoxes(dt) {
    for (const b of this.boxes) {
      if (!b.live) {
        b.t -= dt;
        if (b.t <= 0) b.live = true;
      }
    }
  }

  /** Sideways position of a hazard's dangerous part right now. */
  _hazardX(h) {
    const w = this.track.width;
    if (h.type === 'teacups') return 0;
    return Math.sin(h.angle * 1.1) * w * 0.48;
  }

  /** The three teacups of a teacup ride: positions in (s, x) around its centre. */
  teacups(h) {
    const out = [];
    for (let k = 0; k < 3; k++) {
      const a = this.time * 1.1 + h.phase + (k * TAU) / 3;
      out.push({ s: h.s + Math.cos(a) * 4.5, x: Math.sin(a) * this.track.width * 0.3 });
    }
    return out;
  }

  _hazardHits() {
    const tr = this.track;
    for (const c of this.cars) {
      if (c.h > 2) continue;
      for (const h of this.hazards) {
        let ds = tr.wrap(h.s - c.s);
        if (ds > tr.length / 2) ds -= tr.length;
        if (Math.abs(ds) > 8) continue;
        if (h.type === 'teacups') {
          for (const cup of this.teacups(h)) {
            let d = tr.wrap(cup.s - c.s);
            if (d > tr.length / 2) d -= tr.length;
            if (d * d + (cup.x - c.x) ** 2 < 2.4 * 2.4) this._hit(c, 'teacup', cup.x);
          }
        } else {
          // hammer / boat swing across the road; they only touch the road near the bottom of the swing
          const low = Math.abs(h.angle) < 0.55;
          const reach = h.type === 'boat' ? 3.2 : 1.6;
          if (low && Math.abs(ds) < reach && Math.abs(this._hazardX(h) - c.x) < 2.6) this._hit(c, h.type, this._hazardX(h));
        }
      }
    }
  }

  _places() {
    const sorted = [...this.cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.progress - a.progress;
    });
    sorted.forEach((c, i) => {
      if (c.isPlayer && c.place && i + 1 < c.place && i === 0) this.emit('lead', {});
      c.place = i + 1;
    });
    // Rival personality 2.0 (ROUND 2 item 5): when the CHILD passes a rival, that rival applauds — a friendly
    // "well done!" moment (text + cheer in main), never a penalty. Once per pass, with a cooldown so it cannot spam.
    for (const c of this.cars) {
      if (c.isPlayer || c.isP2) continue;
      // "ahead" = the child is in front of this rival. Initialise to the current state so nobody counts as freshly
      // passed on the first frame; then cheer only on a real behind -> ahead flip (the child actually overtook them).
      const wasAhead = (c._wasAhead ??= this.player.progress > c.progress);
      const nowAhead = this.player.progress > c.progress;
      if (!wasAhead && nowAhead && this.time - (c._applauseCd ?? -999) > 10) {
        c._applauseCd = this.time;
        this.emit('rivalCheer', { car: c.id });
      }
      c._wasAhead = nowAhead;
    }
  }

  _finish() {
    this.phase = 'done';
    // the player's place is fixed at the line; everybody still racing finishes behind in their current order
    this._places();
    this.result = { place: this.player.place, collected: this.player.collected, time: this.time };
    if (this.mirror) this.result.mirrorClose = Math.round(this.mirrorClose * 10) / 10;
    if (this.parade) this.result.paradeClose = Math.round(this.paradeClose * 10) / 10;
    this.emit('finish', this.result);
  }

  inTunnel(s) {
    for (const [a, b] of this.tunnels) if (s >= a && s <= b) return true;
    return false;
  }
}
