// The stages of a game (pure rules): every game that follows the child's difficulty is a short ladder of three stages,
// each harder than the one before (more places, longer patterns, bigger numbers ...). A set with enough answers right at
// the first try opens the next stage. An opened stage is never taken away; a child who struggles just gets easier
// questions inside it (learner.js). Kept in the game's own save, on the device.
export const STAGES = 3;
export const GOAL = 0.6; // the share of first-try answers that opens the next stage

/** The age whose content each stage uses: the child's own age, then one and two years harder (the oldest climb up to theirs). */
export function stageAges(age) {
  const a = Math.max(1, Math.min(8, Math.round(Number(age) || 5)));
  const start = Math.min(a, 8 - (STAGES - 1));
  return Array.from({ length: STAGES }, (_, i) => start + i);
}

/** A saved stage (0-based) made safe. */
export const stageOf = (stage) => Math.max(0, Math.min(STAGES - 1, Math.round(Number(stage) || 0)));

/** The age a set of [stage] is built with; [offset] (learner.js) can only make it easier here: harder comes from the stages. */
export function stageAge(age, stage, offset) {
  const o = Math.min(0, Math.max(-2, Math.round(Number(offset) || 0)));
  return Math.max(1, stageAges(age)[stageOf(stage)] + o);
}

/** How many first-try answers of [total] open the next stage. */
export const goalFor = (total) => Math.max(1, Math.ceil(total * GOAL));

/** A set is over: {stage (the one to play next), opened (a new stage just opened), champion (the last one was passed)}. */
export function afterSet(stage, firstTry, total) {
  const at = stageOf(stage);
  const passed = total > 0 && firstTry >= goalFor(total);
  const opened = passed && at < STAGES - 1;
  return { stage: opened ? at + 1 : at, opened, champion: passed && at === STAGES - 1 };
}
