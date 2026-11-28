# AI WORK LOG — Free-Development Phase (post-certification)

Free development under the Games Director Protocol: certified games grow into full-length worlds, weakest-feel
first. Full creative freedom (up to rebuilding systems) with the standing bindings: preserve game id, placement
and old-save compatibility; kind rules (no fail timers, no lives pressure, stars only for completion/collection);
the owner's own drawn images are never touched; performance budget (no per-frame rebuilds); new voice lines are
tabled in the game's REVIEW file as add-to-instinct candidates, never uploaded by the wave agent.

## Wave 1 — deep_sea «بُوري في البحر الأحمر / Bouri of the Red Sea» (2026-11-28)

- **Five stops appended (ids 9–13; ids 1–8 untouched, saves migrate):** Abu Nuhas (collect 12 sunken
  treasures around a code-drawn great wreck), El Gouna (plant 6 coral gardens — stay-and-tend), Marsa Alam
  (follow a 16-pearl glowing trail through a bioluminescent night dive), Ras Hankorab (escort 6 baby turtles
  from the beach to the seagrass meadow), Nabq Mangroves (find 10 baby fish hidden among code-drawn mangrove
  roots, then the reef-shark finale). Each stop has its own `look` palette + build-time dressing; no new image
  files. New friend species (sea turtle, baby fish): never eaten, never bite.
- **Sim:** one objective verb per stop, all proximity-based and one-directional (progress never decays, nothing
  can be lost). Key finding, fixed in design: Bouri's reachable z-band narrows as it grows, so all objective
  geometry sits in a central band and objective radii scale with Bouri's radius. Robot extended with objective
  targeting (`objectiveTarget`).
- **Length (protocol method, robot medians ×3 + 20 s/stop):** tour ≈14.5 min → **≈25.5 min** (robot sum
  237.5 s → 424 s). No padding added; see REVIEW_deep_sea.md for the honest gap note vs the ≈30 min target.
- **Tests:** `npm test` 23/23 (was 14), robot wins 78/78 sampled runs across all 13 stops; campaign 1→13;
  6-stop and 8-stop save migrations pinned. Build game.js 164.7 KB (≤200 KB budget).
- **Browser:** own harness `~/tools/recorder/freedev_deep_sea*.mjs`, frames in `~/workspace/audit_freedev/` —
  every stop entered by real clicks, intros/HUD counters verified live (treasures 2/12 and fry 2/10 progressed
  during harness swims), album 13 cards / 13 listen buttons, 0 page errors in every session. rAF perf numbers
  on the shared SwiftShader host were not obtainable this run (host starvation) — logged as غير مؤكد in the
  REVIEW, same caveat class as Certification Sweep A.
- Commits: `3108e5dc` (sim + tests), plus the rendering/docs commit that carries this log. Push manifests:
  `pushFD1.nul` (sources+docs), `pushFD2.nul` (built bundle) in ~/workspace/projects/.
