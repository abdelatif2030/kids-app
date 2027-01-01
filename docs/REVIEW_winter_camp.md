
---

## Phase 2D — Egypt anchor: «معسكر سانت كاترين / Saint Catherine Camp» (2026-11-27)

**What changed (name only):** the title «معسكر الشتاء / Winter Camp» →
**«معسكر سانت كاترين / Saint Catherine Camp»** — the camp now sits on
Egypt's one truly snowy mountain, which makes the blizzards, the fire
and the frozen gate honest. Sim, builds (cabin → workshop → sawmill →
greenhouse → watch tower → supply sled), costs and saves untouched.

**Tested:** `npm test` 6/6 (+1 anchor test; one wrong count in my first
draft of it — BUILDS has six entries, not five — was caught by the gate
and fixed). Build green. Click-flow: menu title via the harness;
gameplay confirmed with a single-click check — camp HUD with the cabin
build progress and fire-warmth prompts, 0 page errors; menu frames at
3 sizes.

**Not done (Batch F):** a second camp site (Sinai coast / White Desert)
and a monastery-visit story beat are not built. Not tested on a real
device.

## Phase 2G — the summit camp: «معسكر القمة / Summit Camp» (2026-11-27)

**What changed:** the Batch F remainder item is built. Once the supply
sled is finished, the camp climbs to the summit of Saint Catherine
itself: three builds appended to the ladder in the game's existing
format — **summit trail** (درب القمة, 60 logs), **summit stone shelter**
(ملجأ القمة, 68) and **summit beacon** (منارة القمة, 76). Lighting the
beacon — not the sled — now opens the frozen gate. The six original
builds are frozen byte-identical (ids, order, Arabic/English names, log
costs), pinned by a freeze test. The +8-logs-a-step increments continue
the existing curve exactly (…42 → 52 → 60 → 68 → 76): the summit is the
gentle finale, no new mechanic, no harsher cold — storm, warmth and
slow-down rules untouched. A `summit` event fires once when the sled is
done and announces the climb (ar/en hint, existing built sound + voice
clip).

**Look (code-drawn only, no art touched):** a grey granite ridge with
snow-capped peaks rises behind the camp once the sled is built; the
three summit builds stand on it — a dotted cairn trail with red flags,
a granite-block shelter with a warm window, and a stone beacon tower
whose lamp glows, with a sunrise glow behind it once lit. Save gains a
`summits` counter (old saves migrate to 0, best/finished preserved —
tested); the result card shows it. Small fix in passing: `greenhouse`
and `tower` had no i18n entries, so the HUD showed the raw keys — both
names now render in Arabic and English.

**Playtime (honest, stated method):** the test-suite robot (walks,
chops, delivers, auto-hires helpers and bag upgrades, seed 4, sim-time
at 30 steps/s) finished the campaign in **196 s / 170 logs before →
332 s / 374 logs after** (+69% robot time; a child's real time grows by
roughly the same share). No padding: the summit tier is three builds,
not a second game.

**Tested:** `npm test` **10/10** (was 6/6): freeze of the original six,
unlock chain (strict order, summit event exactly once after the sled,
gate only after the beacon), scripted first→last campaign proof
(robot, all nine builds, 374 logs), gentle-curve assertions, old-save
migration. `npm run build` green — game.js **117,837 bytes** (was
111,855; ≤200 KB kept). Verify harness: **PASS, 0 page errors**, real
menu clicks at 844×390 / 1024×768 / 1366×1024. Seeded captures of the
summit at stage 6/8/9 eyeballed: ridge + snow caps behind the camp,
Arabic HUD names («درب القمة ٢٠/٦٠», «منارة القمة ٤٠/٧٦»), beacon ghost
at the site, gate text after the beacon.

**Not done / gaps:** the second camp site (Sinai coast / White Desert)
and the monastery-visit story beat from Batch F remain unbuilt — this
phase delivered the summit camp only. The ridge builds sit at the top
edge of the screen when standing at the site (same as the pre-existing
finished-build row); they are fully visible when the player walks
north. Not tested on a real device; sound not heard by a person.


---


---

# Certification Sweep C — winter_camp (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/winter_camp/<cycle>/.
npm test at sweep start: 10/10 green.

## Inventory — the 9 builds (the game's "levels": one camp that grows)

| # | Build (AR / EN) | logs | Where it stands |
|---|---|---|---|
| 1 | الكوخ الخشبي / Log cabin | 8 | camp row |
| 2 | الورشة / Workshop | 14 | camp row |
| 3 | المنشرة / Sawmill | 20 | camp row |
| 4 | الصوبة الزجاجية / Glass greenhouse | 34 | camp row |
| 5 | برج المراقبة / Watch tower | 42 | camp row |
| 6 | زلاجة المؤن / Supply sled | 52 | camp row — the summit ridge rises behind the camp |
| 7 | درب القمة / Summit trail | 60 | ridge |
| 8 | ملجأ القمة الحجري / Summit stone shelter | 68 | ridge |
| 9 | منارة القمة / Summit beacon | 76 | ridge — sunrise when the beacon is lit |

One camp scene by design: the background itself is the progression (empty site
→ village row → the Saint Catherine ridge rising at build 6 → the beacon's
sunrise at build 9). The save counts finished camps and summits; a run's stage
starts at 0 and grows by building. No timers, no fail state (warmth is a
comfort mechanic the fire answers, per the sim's kind rules).

## ❌ found

None.

## Cycle evidence

**Cycles 1–3 (shipped bundle, unchanged): three consecutive clean cycles,
4/4 stage entries ok, zero errors in every cycle.** Each cycle: real-click
start, then camp stages 0 / 3 / 6 / 9 framed at all four sizes through the
game's own api. The progression reads clearly in the frames — stage 0:
empty snowfield, campfire, «الكوخ الخشبي ٠/٨»; stage 9: the camp row built
(mill wheel, greenhouse visible), «البوابة المتجمدة اتفتحت!», progress bar
full. Canvas fingerprints drift monotonically with the builds (top band
245 → 240 → 231 → 231 across stages 0/3/6/9; the scene is snow-dominant,
so the frames carry the evidence). Perf (rAF, SwiftShader floors):
unthrottled avg 59–76.5 ms/frame, 4×-throttled avg 114–141 ms/frame.
Old save: boots zero-error with its delivered-wood state rendered
(«خشب اتوصّل: ٣٠٠»). Fresh save: «يلا نبدأ» clicked into a live camp
HUD, audio running, zero errors.

**CERTIFICATION VERDICT: PASS** — no source change was needed (two
consecutive clean cycles, three run).

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device.
- Stage frames are captured by setting the camp stage through the game's own
  api after a real-click start (a full 376-log hand build per cycle is not
  feasible); the sim tests prove every build completable.

## 2027-01-01: full rebuild (10 levels)

The one-camp game was replaced by a trip over ten places. The certification above is about the OLD game and no longer applies.

**Reference videos** (YouTube Shorts, watched for ideas only; nothing downloaded or copied): D3rNYCtU-Zg, HNHg5zj8cEg, MBTL5BBZ3LU, DTfalaP7tdI, Hy4Iq8YlEcs, 3i4QYk0DTa0. Taken as ideas: carried stack on the back, step-on pads with remaining cost, cook and sell stations, helpers and upgrades, lit night village, great tree, deep-snow trails, chimney smoke.

| # | level | what is new in it | robot time |
|---|---|---|---|
| 1 | first camp | chop, carry, build tent, cabin, shed, tower | 157-174s |
| 2 | frozen lake (sunset) | ice holes, fishing, grill, dock and boat | 171-185s |
| 3 | snowman festival (noon) | rolling snowballs, carrot sacks, dressing snowmen | 109-142s |
| 4 | goats home (evening) | leading a herd of 10 into a pen | 156-171s |
| 5 | crystal cave (dark) | crystals, stream and bridge, lamps | 208-218s |
| 6 | winter farm | planting, harvest, soup pot, customers with orders | 176-194s |
| 7 | blizzard pass | storms, warm lanterns, husky pups | 132-146s |
| 8 | night market | fishing and farming feed two stalls, 24 customers | 196-221s |
| 9 | lantern night (aurora) | crafting lanterns, lighting the great tree | 205-213s |
| 10 | summit (dawn) | two chasms, wind gusts, refuge and beacon | 204-223s |

A robot that walks perfectly and buys everything gets these times; without the shop (easy mode) 173-360s. A child is expected to take longer (an estimate, not measured).

Stars: one for finishing, one for all three golden snowflakes, one for the optional building. Nothing is lost for good. Old saves load (`normalizeSave`).

Checked: `npm test` 20/20, `npm run build`, headless Chrome at 390x780 and 844x390 with no console errors; a real drag moves the explorer; pause and the app's back hook work. Screenshots of "finished" villages were made by marking pads done through the page.

Not verified: real phone or tablet (frame rate: about 320-670 draw calls and up to 680k triangles a frame, measured before the last small changes), sound not heard, Flutter side not run, recorded voice lines were made for the old game, card/poster/hero art unchanged. `test/scenery.test.js` was removed with the old scenery code it tested.
