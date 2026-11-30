# REVIEW — zombie_rooftop → «سطوح القاهرة / Cairo Rooftops»

Phase 2D, Batch E remainder (Egypt anchor). Design reference: master plan §3
(action row) + docs/ZOMBIE_ROOFTOP.md (owner's original design — sim, waves,
perks, shop and the health-based star rule are his and are unchanged).

## What was wrong
- The game had no Egyptian identity at all: a generic "Zombie Rooftop
  Shooter" with military hardware names (bomb/rocket launchers, a gun icon)
  in a kids' app, and eight roofs named for nowhere (Sunset Blocks, Snowy
  Tops…).

## What changed (display/framing only — sim, balance, saves untouched)
- Title: «البقاء على قيد الحياة / Zombie Rooftop Shooter» → **«سطوح القاهرة /
  Cairo Rooftops»**.
- The invaders are now **night-ghouls (عفاريت الليل)** scared of light:
  every user-visible "zombie" string (kind names, tips, HUD counter) renamed;
  internal identifiers and the owner's models/portraits are untouched.
- Weapons reframed as **light & fireworks tools** (ids unchanged, so saves
  and crate drops are unaffected): blaster 🔫 → light torch 🔦, bomb
  launcher 💣 → light-orb launcher 🔆, rocket 🚀 → sparkler launcher ✨,
  fireworks 🎆 kept. "Weapon" wording in the UI → "light tool"; the power
  perk → "stronger light".
- The 8 roofs are now a Cairo → Alexandria tour (ids/looks/waves identical):
  Downtown → Islamic Cairo → Zamalek Gardens → Tahrir Neon → New Capital
  Crane Yard → Alexandria Winter → Montazah Tower → Qaitbey Citadel finale.
- The neon-roof sign "ZOMBIE PIZZA" → "NILE PIZZA / بيتزا النيل".

## Kind rules
Already kind by the owner's design and verified in code: the hero is only
"knocked out", coins are kept, retry is one tap, no timer, no lives counter,
no harsh game-over. Stars: 1 = cleared (completion), 2/3 = health kept —
an achievement grade from the owner's doc, left as designed.

## Tested
- `npm test` 10/10 (robot clears all 8 roofs; +1 new anchor test asserting
  the Cairo roof names and that weapon **ids** did not change).
- `npm run build` green; game.js 196.5 KB (shared engine).
- Real click-flow (~/tools/recorder/phase2d_verify.mjs): menu shows the new
  title, Play → roof card → Start reaches wave 1/3 gameplay; frames at
  844×390, 1024×768, 1366×1024 eyeballed (audit/shots_phase2d/); 0 page
  errors.

## Not done / gaps
- Batch F target (≈60 min incl. endless): the 8 roofs + endless already
  exist; a second-district roof set is NOT added here — the Alexandria arc
  is in the names of roofs 6–8, not new geometry. Logged for Batch F.
- The ghoul models are still the owner's zombie models/portraits (art is
  never replaced); the reframe lives in names and framing.
- Art-batch sheets zombie_rooftop-*.png exist in ~/workspace/art_batch/out/
  but are multi-cell sheets needing the owner's cutting step — not wired.
- Not tested on a real device; headless fps is SwiftShader-bound and not
  reported as a device number.

---

## 2026-11-30 — Kind-rules fix: the losing state is removed (sprint certification)

**What changed and why.** The sprint's binding kind rules (ages 1–8: no
lives, no game-over, no losing states that punish) were applied literally.
The old flow — health reaches 0 → state `lost`, 0 stars, roof stays locked,
the child replays the whole roof — is a losing state by that rule, so it was
replaced inside the game folder (commit 6ef8cc75):

- `sim.js`: health reaching 0 now triggers `_dizzyFlash()`: every ghoul on
  the roof pops into a puff and is gone (no coins/xp for those), the hero
  stands back up with **full health** and **3 s of no bumps**, and play simply
  continues. There is no `lost` state anywhere in the sim any more.
- Stars are now knockdown-based: finish = 1★, +1★ if the light rescued you
  at most twice, +1★ more if it never had to (the same spirit as the old
  health rule — fewer bumps, more stars — but finishing always counts).
- Endless: with no death to end a run, the best-wave count is now saved the
  moment a wave is cleared (`waveClear` in main.js) instead of at a results
  screen that no longer exists for endless.
- `main.js`: the `lost` → results path is gone; a `dizzy` event shows the
  banner «النور حماك! ✨ كمّل يا بطل», the hero tips over with dizzy stars and
  bounces back up (~1.1 s), and the 'lose' voice line is never requested
  (the clips stay on disk, unused).
- The unit test that encoded the old behaviour ("knocked out when the health
  runs out") was rewritten to assert the new one; all 10 tests pass, and the
  robot now wins 16/16 seed/perk runs (was "most").

**Note for the owner.** The Phase 2D review above recorded the knock-out /
retry flow as the owner's own design from docs/ZOMBIE_ROOFTOP.md. This fix
follows the sprint directive's explicit rule instead; it is a single commit
and reverts cleanly if the owner prefers the original design.

**Still open at this point in the pass:** browser certification cycles
(3 sizes + portrait, fps under 4× slowdown, draw calls) and the visual
horror check of the real OBJ ghoul models vs the painted portraits — see
`docs/CERT_zombie_rooftop.md`.
