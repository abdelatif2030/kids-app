# Games Director Protocol — Fun Games (owner's brief, 2026-11-27)

Binding for ALL fun games on ai/moss-work. The agent works as game designer +
QA lead with full decision authority; no owner round-trips for design/fix calls.

## Per-game goal
- Distinct identity: world, look, sound and play-feel unlike its neighbours —
  never a reskin.
- Levels genuinely different: mechanic, challenge or layout — not the same
  level with different numbers.
- Every level has a DIFFERENT, clear background. No two levels share one.
- Works end to end: first second to last level, no hangs, faults, or
  off-screen content.

## The cycle (repeat per game)
1. **Inventory** — level table in `docs/REVIEW_<game>.md`: every level's
   design, background, difficulty, weapons/elements.
2. **Full testing with tools (never impressions)**:
   - Actually play first→last level (robot/auto-player or real clicks).
     Every stage must open, be winnable, gently losable, and replayable.
   - Real frames of EVERY level (start/mid/end) at 844×390, 1024×768,
     1366×1024 + one portrait size. Eyeball: nothing off-screen, no covered
     buttons, no cut text, no dead background.
   - Compare frames: two levels with similar background/design = ❌.
   - Touch + keyboard, exit/return/replay, save, audio (starts on first
     touch; voice encouragement matches events).
   - Performance: fps under 4x CPU slowdown; no per-frame object rebuilds.
   - `npm test` green; add tests for any logic changed.
3. **Decide & fix** autonomously (new level, new background, mechanic change,
   difficulty tuning, code fix).
4. **Full re-test from scratch** after every fix. Pass = TWO consecutive
   clean rounds with zero ❌, minimum 3 cycles per game.
5. **Final review** of the whole game once more, as if seeing it for the
   first time; record the result.

## App rules (fixed)
Kids 3–6. No real violence, blood or horror. No pressure (no sudden-ending
timers, no harsh losing). Stars only for real achievement. No ads, external
links or tracking. Easy mode suits age 3. Touch controls clear without
reading. Must run on web + mobile WebView; audio must work on iPhone.

## Boundaries
- Branch ai/moss-work only, small batches. Never touch Learn games or
  Firebase. Never publish the demo.
- The demo's 20,000-file limit is near: reduce files — code-drawn art,
  compressed audio, never a file per scene.

## Evidence rules (strict)
- No "fine/done" without evidence: level table, frames, test results, fps.
- Anything untested goes in a «غير مؤكد» list (e.g. not tried on a real
  iPhone).
- A game that has not passed the cycles is NOT done.

## Free-development phase (after a game passes its cycles)
- Full creative freedom: rebuild a game from scratch if it deserves it —
  new mechanic, levels, world, characters, voice, motion. The decision is
  the agent's.
- Every developed/rebuilt game re-enters the full cycle above; two
  consecutive clean rounds minimum before it counts as done.
- Preserve: the app rules; the game's `id` and its place in the game pages
  (linking must not break); save compatibility (old progress must not break
  the game).
- Name/idea changes: record old name, new name and why in
  `docs/REVIEW_<game>.md`; the agent updates the name and its code-drawn
  card if needed. The owner's own drawn images are never touched — if a
  card must change, make a code-drawn alternative and keep the original.
- Priority: weakest-feel games first, then most-played.
- End deliverable: a summary file — every game before/after, what changed
  and why, what was rebuilt from scratch, test numbers.

## Per-game deliverable
`docs/REVIEW_<game>.md`: level table (differences + background), each
cycle's result (✅/❌ with evidence), decisions and changes, numbers
(fps, test counts), and the «غير مؤكد» list. Push to the branch after
each game (pushes go through the owner's approval cards as they come).
