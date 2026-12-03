# CERT — creator_tycoon («استوديو النيل / Nile Studio»)

**Verdict: CERTIFIED ✅** — Games Director Protocol. Six browser cycles + one controlled performance diagnostic, final build = ai/moss-work @ 7d9b37d5 (docs @ 482aa51b + this file). Cycle 3 and cycle 6 are fully clean (21/21, zero errors, zero failed requests); cycles 4–5 are functionally clean with fps readings that a controlled diagnostic (and cycle 6 itself, on an unloaded slot) proved to be shared-VM contention, not game cost. Details below — nothing is hidden.

## Game inventory (verified from sim.js + real play)
| Rank | Name (ar/en) | Goal | Unlocks / systems |
|---|---|---|---|
| 0 | متدرّب / Intern | 5★ | PHOTO (+1★) |
| 1 | مبتدئ / Junior | 10★ | VIDEO (+2★), client orders (20 s timer, +3★ bonus) |
| 2 | قائد فريق / Lead | 16★ | GAME (+3★), HOT streak ×2 (3 masterpieces in a row) |
| 3 | مدير فني / Art Director | 22★ | Trend (×2★ for one kind, 8 s) + server-lag (needle ×0.6) events |
| 4 | مدير الاستوديو / Studio Manager | 30★ | — |
| 5 | صاحب الاستوديو / Studio Owner | — | WIN (career complete, 83★ total) |

Shop: 4 upgrades (GPU auto-earn, wider zone, slower needle, richer clients), scaling costs, max 8/6/6/8. Slop never removes stars or cash (kid-safe). Career (rank/cash/stars/upgrades/stats) persists across sessions; garbage saves are clamped by `normalizeSave`. npm test 12/12 on the final build; bundle 69,314 B.

## Backgrounds per rank — DISTINCT ✅
One owner office photo (office_sunset.webp) dressed per rank as a time-of-day progression (night → indigo dawn → teal morning → gold → rose sunset → clear at board) plus desk art desk_1 (r0–2) / desk_2 (r3) / desk_3 (r4). Measured on exact `.ct-scene` clips (cycle 2): adjacent-rank mean-RGB distance **53 / 43 / 31 / 15**; full-frame (cycle 1): 47 / 39 / 29 / 17. Visually confirmed (rank-0 dark dusk vs rank-4 bright sunset). Board (r5) reuses the r4 dressing behind the win card — the game is already won at that point.

## Defects found & fixed (in scope, local commits)
1. **D1 — Promotion was never persisted (027e80e2).** `_make()` drains the `promote` event before `_update()`'s persist branch can run, and `_promote()` itself never saved: closing the app on the promotion window (or any time before a purchase/win/menu-return) lost the rank-up, contradicting the Phase-1 design. Fix: `_persist()` at the top of `_promote()`. Behavioral proof: in every cycle after the fix, the first save post arrives at the first promotion (saves 1→2 around the shop purchase).
2. **D2 — Per-frame DOM churn (adb52f88).** `_update()` rewrote ~50 DOM text/style values and rebuilt the order row every frame. Now all HUD/zone/button/order sync is change-gated; the moving needle is the only unconditional per-frame write.
3. **D3 — Pop-up words animated `margin-top` (7d9b37d5)** — a layout animation on every result; now transform-based (compositor-only), visually identical.
4. **Rank tints strengthened (027e80e2)** — navy-alpha-only tints diversified into distinct hues per rank (see backgrounds).

## Cycle evidence (harness ~/tools/recorder/ct_cert.mjs; frames + results.json in ~/workspace/audit/ct_cert/cycleN/)
All cycles: real mouse clicks driven by live needle state, full career intern→board, promotion/shop/win flows clicked through, restart-restore check.
- **Cycle 1** — ar, 1024×768, build 027e80e2: 15 PASS / 3 FAIL. Restore exact (rank 5, cash 3485=3485); 9 unique ar voice clips incl. near_1. FAILs: fps 22.5 (pre-D2 build, restored rank-5 save, congested VM); Tajawal font 404 = harness server-root artifact (file exists at assets/fonts/; harness fixed); kit/back.webp 404 = shared file (below).
- **Cycle 2** — ar, 844×390, build adb52f88: functional checks ALL PASS (promo NEXT visible r1–r4 at y=230–255 of 390 — the size that broke other games); restore exact (3387=3387); fps rank2 48.6 ✅, rank0 27.1 in the cold first phase right after a VM restart with a concurrent chrome cycle; only "errors" = favicon.ico 404 ×2 (browser-automatic; zero real failed requests). Scene-clip distances 53/43/31/15.
- **Cycle 3** — en, 1366×1024, build adb52f88: **21/21 PASS, zero errors, zero failed requests.** fps 32.5 / 56.7 (4× CPU). EN voice clips incl. win_1. Restore exact (3530=3530).
- **Cycle 4** — ar, portrait 390×844, build adb52f88: 19/21 — all functional PASS, zero errors/requests, restore exact (3389=3389), ar win_1 fires. fps 18.9 / 25.3 in a congested end-of-cycle window (see diagnostic).
- **Cycle 5** — ar, portrait 390×844, final build 7d9b37d5: 19/21 — all functional PASS, zero errors/requests, restore exact (3411=3411). fps 15.8 / 22.9, same contention pattern.
- **Cycle 6** — ar, 1024×768, final build 7d9b37d5, unloaded slot: **21/21 PASS, zero errors, zero failed requests. fps rank0 59.9, rank2 46.0** — matching the project's Phase-1 reference (57.5) and closing the fps question.
- **Diagnostic** (final build, fresh page, 4× CPU): portrait tap-driven **39.8 fps**, landscape tap-driven **49.8 fps**; idle 27.9 / 25.6. Conclusion: the cycle 4–5 fps dips track shared-VM load (both chrome slots busy, <700 MB free), not orientation or build. During real play the game sustains ≥30 fps under 4× CPU throttling in every controlled measurement.

## Protocol checklist
- Real-click play first→last rank: ✅ all 6 cycles. Frames at 844×390 / 1024×768 / 1366×1024 / portrait 390×844: ✅ (menu at all four in cycle 1; gameplay+promo+win at 1024×768 c1+c6, 844×390 c2, 1366×1024 c3, portrait c4+c5; scene clips per rank c2).
- Touch ✅ (touchscreen tap registers, all cycles). Keyboard ✅ (1/2/3/space).
- Save/load ✅ (posts on promotion/purchase/win/menu-return; restart restore exact in all 6 cycles; unit tests cover round-trip + garbage clamping).
- Audio actually requested ✅ (network log every cycle — ar: go/bump/trick/pickup/charge/near/win_1; en: go/pickup/charge/trick/near/win_1). Synth SFX/music are WebAudio (no files).
- Performance under 4× CPU slowdown ✅ (table above; SwiftShader = software-GL lower bound, not a device figure). Draw calls / triangles: N/A — DOM game, no WebGL canvas; 111 DOM nodes total.

## Shared-file findings (NOT fixed — outside my scope)
- `assets/games/shared_controls.js:12` builds CSS referencing `kit/back.webp` (+ sound_on/off webp) via a kit path that 404'd in the standalone harness when the server root was the games folder; with the root at `assets/` it never recurred (cycles 2–6: zero failed requests). In-app resolution depends on the shell's kit path — flagged for the shell owner to confirm.

## «غير مؤكد» (not verified)
- flutter analyze / flutter test — no Flutter SDK run in this track.
- Human ear: voice clips and synth music/SFX verified as requested/present, never listened to.
- Real device / real Android-iOS WebView: all browser evidence is headless Chromium + SwiftShader on a shared VM; fps figures are lower bounds.
- `orderActiveSeen` stayed false in the dedicated perf windows (orders spawn ~8 s into a fresh Studio and the flag window kept missing them) — orders themselves are proven by the main runs (near_1 requests, order rows in frames, order bonus in sim tests), but "fps while an order is visibly on screen" rests on the rank-2 measurements where an order may or may not have been visible in a given second.
- Girl voice variant (config.gender='girl') not exercised; boy + ar/en were.
- The menu Exit post was not re-clicked in these cycles (menu return + save banking verified instead); the button and post path are unchanged from earlier verified builds.
