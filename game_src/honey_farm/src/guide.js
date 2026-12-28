// Where the farmer should walk next, so a child who cannot read always sees one bouncing arrow. Pure: reads the farm only.
import { SPOTS } from './sim.js';

export function nextGoal(f) {
  const me = f.me;
  if (f.cashPile > 0) return { ...SPOTS.cash, kind: 'cash' };
  if (me.crates > 0 && f.customers.length > 0) return { ...SPOTS.counter, kind: 'counter' };
  const machines = [[f.machine, SPOTS.machine], [f.machine2, SPOTS.machine2]].filter(([m]) => m === f.machine || m.open);
  const ready = machines.find(([m]) => m.crates > 0);
  if (ready && me.crates < 3) return { ...ready[1], kind: 'machine' };
  const full = f.hives.filter((h) => h.open && h.jars > 0).sort((a, b) => b.jars - a.jars)[0];
  if (me.jars > 0 && (me.jars >= f.bag || !full)) return { ...SPOTS.machine, kind: 'machine' };
  if (full) return { x: full.x, y: full.y, kind: 'hive' };
  return null;
}
