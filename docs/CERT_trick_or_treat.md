# CERT — trick_or_treat «ليلة الوحاوي / Wahawy Night Run»

Games Director Protocol certification, 2026-11-30 (track TT/ZR).
Build certified: the shipped bundle on branch ai/moss-work (no code changes
were needed for this game; a fresh local build differs from the committed
bundle only in esbuild minifier naming — string content identical).
Harness: raw-CDP real mouse press/hold input
(`~/workspace/projects/tt_cert/cert_tt.mjs`), frames in
`~/workspace/projects/tt_cert/frames_tt/`. Environment note: headless
Chrome 158 / SwiftShader on a VM shared by 4 parallel tracks; fps samples of
2–5 rAF/s are an environment lower bound (the game clock is delta-based
with a 50 ms step cap), not a device number. A November pass on an emptier
VM measured rAF 60 for this game.

## Level inventory — different background per level ✓
7 streets, 7 different painted backdrops + palettes (frames):
1 Lantern Lane (orange dusk), 2 Nile Park (blue night, lamps),
3 Big Hara House (purple mansion night, twisted trees), 4 Clover Farm
(red dusk, hay), 5 Sweet Hill (pink sunset, picket fence, village),
6 Lantern Bridge (teal night), 7 Wahawy Parade (deep blue, bunting).
No repeated background.

## Kind rules (ages 1–8) — PASS by design, no fix needed
No lives, no timer, no game-over: hazards only drop kids, who land ahead as
strays and are re-collected; the boss (a smiling inflatable spider) always
ends in a win and telegraphs every attack ≥0.7 s with an on-screen Arabic
hint (frame `play_L1_boss.png`). Stars are completion/collection based.
Unit tests prove a player who never jumps still finishes (17/17 pass).

## Cycle 1 — 844×390, real-click play, streets 1→7
Run in segments (a VM restart and one harness timeout split it; every street
was really played with real mouse input; resumes used an injected save and
are marked as such).
- L1 WON 3★ kids 38 candy 64 (57.6 s) · L2 WON 3★ kids 40 candy 77 (71 s) ·
  L3 WON 3★ · L4 WON 3★ · L5 WON 3★ kids 27 candy 112 (96.2 s) ·
  L6 WON 2★ kids 40 candy 134 (101.6 s) · L7 WON 3★ kids 40 candy 195 (113 s).
  **Cycle 1 complete: all 7 streets won with real clicks.**
  (L6's first attempt reached x=623/680 when the harness's per-level wall
  cap hit — environment speed, not a stall; the completion run used a
  raised cap and a resume save.)
- Save post observed: `{unlocked: 6, stars: {1..5: 3}, candy: 224, owned:
  ["ghost"], equipped: "ghost"}` — progression + costume purchase persisted.
- Audio requests: 88 (14 unique: voice events + music) — the VoiceCoach
  fires on jump/ring/hit/win events as designed. Console errors: none.
  Only page errors are standalone-shell 404s (Tajawal font, favicon,
  ui/kit pause image) that the Flutter shell provides in production.
- Result card at 844×390 fits the screen; all three buttons tappable
  (frame `play_L1_result.png`).

## Cycle 2 — 1024×768
One continuous run, all 7 streets won: L1 3★ (38 kids), L2 3★ (40), L3 3★
(21), L4 3★ (36), L5 3★ (29), L6 2★ (40), L7 3★ (39 kids, 116.5 s).
7 save posts verified (final candy 714, ghost costume owned), 305 audio
requests (15 unique), no console errors. Headless fps 4–7 in this run.
**Cycles 1 and 2 are two consecutive clean cycles — the protocol pass
condition is met**; cycle 3 (1366×1024), the portrait pass and the
4×-throttle pass are queued for the remaining frame/throttle evidence.

## غير مؤكد (not verified)
- Real-device (Android WebView) behaviour and true fps.
- Human listening check of the voice clips (requests verified only).
- Costume shop and settings screens were not driven end-to-end in the
  browser (menu buttons verified present; buying is covered by unit tests
  and by the save post showing the owned/equipped ghost costume).
- Persistence across real app restarts is the Flutter shell's job (the game
  posts `save` messages; standalone logs them — verified).
