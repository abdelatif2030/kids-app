# V2 checklist — honest audit (2026-12-09, overnight)

Sources: `DIRECTIVE_carnival_race_v2.md` (phases 1-5), `DIRECTIVE_carnival_race_overnight.md` (extra backlog 1-7),
`DIRECTIVE_carnival_race_overnight_PLUS.md` (depth backlog A.1-A.12, B, C). Legend: **DONE** (built and tested, commit/tag
given) · **PARTIAL** (what exists vs what is missing) · **TODO** (not started).

> Rule I am holding myself to: nothing is marked DONE unless `npm test` covers it and it is actually wired in `main.js`.
> Scaffolding that is imported but never used is PARTIAL, not DONE.

## Phases 1-5 (DIRECTIVE_carnival_race_v2.md)

### Phase 1 — feel of driving — **DONE** (tag `v2-phase-1`)
- Suspension & body roll (lean/dip/bounce, reduced-motion aware) — DONE (`_placeCars`, `feel.test.js`).
- Real grip model (slip, drift assist for age 3, counter-steer, speed-sensitive steering) — DONE (`race.js`, `feel.test.js`).
- Bumper collisions (mass impulse, soft rebound, spin, sparks, squash, boing, never stuck) — DONE (`race.test.js` "never stuck").
- Camera (look-ahead, speed pull-back, damping, chase/high) — DONE (`camera.test.js`).
- AI personalities + invisible rubber-banding + human mistakes — DONE (`PERSONALITIES`, `feel.test.js`).
- Deterministic sim tests + robot finishes easy & normal — DONE (`race.test.js` all 9 tracks).

### Phase 2 — living world — **DONE** (tag `v2-phase-2`); a few items use deliberate cheap proxies
- Lighting warm key / glow / fog / depth — DONE. Soft shadows = fake contact blobs (decision); "bloom-lite" = existing additive glow (decision).
- Neon signs / wet-ground reflections — PARTIAL (additive sheen on water; no true neon signage or wet reflection pass — cheap by decision).
- Materials painted metal / clear-coat / rubber / fabric — PARTIAL (car models are multi-part shapes; no explicit clear-coat/fabric material pass).
- Set dressing: crowd, balloons, flags, fireworks, moving rides, birds, water — DONE (crowd reacts, carousel, ferris, birds, water sheen, fireworks). Vendors / confetti cannons — TODO.
- Per-track place / time / weather — DONE (9 tracks, rain/snow/petals/clear; `phase2.test.js`).
- Performance tiers auto-drop — PARTIAL (`quality.low` + dynamic pixel-ratio; no multi-step hysteresis).

### Phase 3 — synthesised sound — **DONE** (tag `v2-phase-3`)
- Gear-step engine, tyre squeal on slip, spring creak, crowd murmur + cheer, voice ducking, last-lap bright layer, per-track tempo — DONE (`phase3.test.js`).
- Music in layers (calm / rhythm / last-lap bright), mute + volume everywhere — DONE (bright layer + ducking; master mute).
- Voice via existing clips + shared VoiceCoach — DONE (no new voices generated; extras listed in `V2_VOICE_REQUESTS.md`).

### Phase 4 — more to play (modes, garage, progression) — **DONE** (tag `v2-phase-4`)
- Modes: single race, Funfair Cup (3 tracks, points, advances, best total saved), Time Trial (best time + ghost saved/replayed),
  Bumper Party (bumps pay tickets, nobody out) — DONE and wired into the results screen (`phase4.test.js`). Free Roam — TODO (tracked as A.4).
- Garage: buy racers + upgrades + turntable — DONE. Paint jobs / decals / horns / hats / wheels / light trails — TODO (tracked as A.2).
- Results: stars DONE; stickers awarded + shown + album (`showStickers`) DONE; finish celebration (confetti, reduced-motion safe) DONE.
- Difficulty parent setting (easy/normal/challenge) + auto-easy for age 3 — DONE (settings panel).
- First-time picture tutorial (skippable, once) + "show tutorial again" — DONE.

### Phase 5 — polish, accessibility, proof — **DONE** (tag `v2-phase-5`); proof = menus only, gameplay unverified
- HUD/menus pictures-first, big targets, RTL, safe areas — DONE (RTL `dir`, `.cr-safe` + `env(safe-area-inset-*)`, `min-height:11u` buttons).
- Accessibility: reduced motion DONE, mute DONE, pause-on-app-switch DONE, keyboard DONE, **bigger-text option DONE (new)**, colour-blind: rivals are distinct animals/emoji (shape, not colour alone).
- Robustness: `normalizeSave`, audio unlock, visibility pause DONE; **frame-error guard added**; rotate/resize via ResizeObserver.
- Proof: headless Chrome **menu rendered at 844×390, 932×430, 1024×768, 1366×1024, no console errors** (screenshots in OS temp, outside repo). Race/garage/results screens could NOT be captured (no interactive driver); Arabic shaping is a headless-font artifact only. Real phone / ears / iPhone — not tested.

## Depth backlog A (DIRECTIVE_carnival_race_overnight_PLUS.md)

- **A.1 Tracks (to 8, each with a gentle unique gimmick)** — **DONE for 10** (`v2-track10`, ROUND 2 item 3). 10 authored tracks: the 9 existing
  (layouts/hazards/puddles/cheer zones distinct) plus a new **«ملاهي الواحة» Oasis Fair** (flowing desert loop, palm-oasis puddle zone,
  cheer zones, tunnel, 2 ramps, difficulty 3, own sky variant + tune key + ambience colour + story + secrets + fun spots + spring/rainbow/
  shortcut entries, TRACK_EMOJI/BG mapping). Every per-track table now has 10 rows; count-based tests updated.
- **A.2 12 racers + paints/decals/horns/hats/wheels/trails + garage turntable** — **PARTIAL→improved**. 12 racers + turntable + upgrades; **cosmetics SHOP (`v2-shop`, ROUND 2 item 2)**: a picture shop («شكلي») where **paint colours, hats, wheel trails (glow + stars/bubbles/hearts), horns and headlight shapes** are bought with **funfair tickets ONLY** (earned by racing/playing; never real money, never a timer, never lost). Ownership is validated + saved (`save.cosmetics` + `save.look`), `buyCosmetic` never goes negative, and the garage turntable previews the choice with no reading needed (icons/swatches + prices). TODO: decals/patterns as extra paint layers; headlight shapes are selectable but not yet drawn differently on the model.
- **A.3 6 named rivals, personality, reaction line, colour-blind-safe livery, invisible rubber-band, friendly rivalry** — **PARTIAL→mostly DONE**. 6 named rivals (Arabic+English) each with a full personality (mass/careful/bold/bumper/mistake) and invisible rubber-banding/varying skill; **a bump now shows the rival's name + a friendly emoji (text only, new)**; rivals are distinct animals (shape, not colour alone). TODO: dedicated reaction voice clips (not generated — see `V2_VOICE_REQUESTS.md`).
- **A.4 Race variety: cups, time trial+ghost, party arena, free roam, parade/convoy, photo spot, mini-challenges** — **PARTIAL→improved** (cup/trial/party done; free roam (`v2-roam`): solo endless loop drive; **TRUE open free-roam (`v2-freeroam`, ROUND 2 1b)**: a dedicated 2-D open plaza you can drive anywhere in (`lib` module `src/roam.js`, 240×240 m), with **ticket collecting**, **five mini-challenges** (pop balloons, visit 3 rides, follow the parade, ring the bell, find the golden ticket) and a **minimap** canvas. Sim is fully unit-tested; scene is a simple code-drawn plaza). TODO: more set dressing in the plaza; richer authored town layout.
- **A.5 Power-ups & tricks (boost, shield, magnet, confetti nudge, spring pad, rainbow shortcut)** — **PARTIAL→improved**. Have: boost
  (drift + rocket), bubble shield, rocket, blast (gentle nudge of nearby rivals), ramps (jumps), **ticket magnet (new)**, and a
  **spring "boing" pad (new, `v2-a5-spring`)**: a glowing green bounce pad on every track that launches a big soft hop, plays a
  synthesised boing, drops a moment card and a confetti puff — off the racing line, optional, no points, never spins the car out.
  **rainbow boost pad (new, `v2-a5-rainbow`)**: a glowing rainbow pad on every track for a long sparkly forward boost (no jump),
  same gentle rules. **REAL rainbow shortcut (new, `v2-shortcut`, ROUND 2 1a)**: a rainbow arch gate + a glowing "rainbow road" on
  every track; hitting the ramp hops the player PAST ~24-32 m of the lap (a genuine distance shortcut) and lands safely (a gentle
  arc, with a leftover-height settle so no car floats). Player-only, so rival fairness is untouched. A.5 fully covered.
- **A.6 Reward & sticker system + album + celebration** — PARTIAL (data model only; awarding/album/celebration TODO).
- **A.7 Tutorial/onboarding 40 s + parent info card** — PARTIAL (tutorial DONE; parent info card TODO).
- **A.8 Parent settings: difficulty, camera, reduced motion, sound/music/voice volumes, steering assist, left/right-handed, show/hide tutorial** — **PARTIAL→largely DONE**. In: camera, reduced motion, difficulty, bigger text, **volume (quiet/normal/loud, new)**, **steering help (lots/a little, new)**, show-tutorial-again. TODO: separate music-vs-voice sliders, left/right-handed toggle.
- **A.9 Sound & music per track (organ/bells/crowd/sea/wind), stingers, loop points, headroom, ducking** — **PARTIAL→improved** (`v2-a9-ambience`: the synthesised crowd/sea/wind noise bed now takes a different colour per track — 9 distinct band-pass centres + Q + gain, re-applied live on track change; layered music + ducking + per-track tempo/key already DONE). TODO: a full separate recorded/synth tune per track.
- **A.10 Visual finish: bloom-lite, neon, wet reflections, fireworks, confetti cannons, day/night in free roam, title orbit, fades** — **PARTIAL→improved**. Have: additive glow ("bloom-lite"), finish fireworks, results confetti, **living title (slow camera orbit, new)**, **screen fades (new)**, **dancing-crowd stage set piece (new, `v2-x12-stage`)**. TODO: neon signage, wet reflections pass, confetti cannons, day/night (needs free roam).
- **A.11 Performance & tiers: auto tier-drop with hysteresis, pooling, instancing, no hot-path allocs, memory stable 15 min** — PARTIAL (crowd instanced; no hysteresis/pooling/memory proof yet).
- **A.12 Accessibility & robustness on every screen** — PARTIAL (see Phase 5).

## B — tests and proof — **PARTIAL→largely DONE (browser screenshots still limited)**
- Deterministic test per feature — DONE for feel/camera/phase2/3/4/5/gimmicks/items/visual/settings/magnet.
- Robot finishes every track in every mode on easy & normal — DONE for the simulation (`test/robot.test.js`: all 9 tracks easy + normal,
  single-lap trial/party length, 6-lap long run with no NaN / stuck cars / growing pools). Cup sequencing is UI-level (not a Race).
- 10-minute no-stuck / no-leak test — PARTIAL: a 6-lap long run checks no NaN, monotonic progress and fixed pool sizes; a literal 10-minute
  real-time run needs a browser.
- Headless Chrome screenshots at 4 sizes (kept outside repo) — PARTIAL: **menu** captured at all 4 sizes, no console errors; per-track/garage/results
  screens need an interactive driver (not installed) — see `V2_PHASE_5.md`.

## C — quality loop — **IN PROGRESS** (rounds 1-2 done; repeats every round)
- Round 1: added `test/quality.test.js` — a seeded "toddler" (random, late inputs) finishes two tracks; the sim is deterministic for a
  fixed seed+input; profile shows physics+AI ≈ **0.032 ms/frame** (16.7 ms budget). Arabic strings re-read (kid-friendly, no typos found);
  section-2 rules re-checked OK.
- Round 2: `test/quality2.test.js` — the new modes survive the toddler: relax (solo) and follow-the-leader both finish; cheer/puddle tracks
  finish with no NaN. 129 tests total. Next rounds keep fixing the worst feel issues and re-checking strings.
- Round 3: deepened the Arabic review — a test proves every Arabic label contains no stray Latin letters (all really Arabic). 131 tests.

## Extra backlog (first overnight file, items 1-7)
Mapped onto A/B/C above: item 1 = A-quality review (robot per mode); item 2 = A.11; item 3 = A.1/A.2; item 4 = A.7;
item 5 = A.12; item 6 = Phase 5 robustness; item 7 = `V2_FINAL_REPORT.md` (written at 07:00).

---
_This checklist is updated after every item below; see `V2_LOG.md` for the running timeline._

## EXTRA BACKLOG (owner 2026-12-09, after the checklist; then keep inventing)
1. Story moments (a tiny per-track story, picture bubbles + existing clips) — **DONE** (`v2-x1-story`: 9 picture-bubble stories, soft-paused before a single race, Arabic-first).
2. Secrets to find (hidden shortcuts, golden tickets, rainbow ride, hidden mascot, 12 collectable stickers) — **DONE (core)** (`v2-x2-secrets`: a golden ticket + a hidden mascot per track, rendered + collected, persisted in `save.secrets`/`save.goldens`; stickers raised to 12). TODO: a true hidden *shortcut* geometry and a "rainbow ride".
3. Day/night + weather cycle in free roam (lights at dusk, rain puddles, snow, sand; reduced-motion safe) — **PARTIAL→improved** (`v2-x3-daynight`: relax drive runs a slow 3-minute day→dusk→night cycle that tints the sky/fog/lights; weather + rain-puddle soft slides already exist per track; `v2-roam`: a dedicated **free-roam** mode reuses the day/night cycle and wide tracks with no lap pressure + ticket collecting). TODO: a true open free-roam map (still loop tracks), and cycling weather live within a track.
4. Interactive funfair (bubble ring, giant bell, toy train, fountain splash, honking animals) — **DONE (core)** (`v2-x4-funspots`: drive-through bell/fountain/bubble-ring spots per track, glowing waypoints, soft sound + toast, 6 s cooldown). TODO: a pushable toy train and honking animals.
5. More cars & customisation (8 more cars, paints, stickers, horns, headlights, wheel trails, hat shop) — **PARTIAL→improved** (`v2-x5-racers`: now **12 selectable racers** (added lion/elephant/giraffe/penguin/monkey/turtle) with personalities; a race still fields 6; `v2-customise`: free **paint colours + hats + wheel trails + horns**, selectable in «شكلي», applied to the car and turntable, plus an in-race horn button). TODO: decals/patterns, headlights, a paid hat shop.
6. Two-player split-friendly / follow-the-leader (nobody wins or loses) — **PARTIAL→improved** (`v2-x6-follow`: a friendly **"نمشي مع بعض" follow-the-leader** mode — rivals hang back and follow the child, results say "we played together, nobody loses"; `v2-twoplayer` + **`v2-split`**: a **true split-screen** two-player mode — two scissored viewports (left = P1, right = P2), **two chase cameras** (`this.camera` + `this.camera2`), **two HUDs** (P1 + P2 lap/place), **two control zones** (left half drags P1, right half drags P2; also J/L keys + on-screen ◀ ▶), gold/blue player rings, and a **friendly results** where nobody wins or loses. A render-loop test proves the two viewports/cameras/HUDs).
7. Photo-album of moments (drawn snapshots, device only) — **DONE** (`v2-x7-album`: tricks/bumps/finds recorded as picture cards, newest first, capped at 40, device only — no camera, no upload).
8. Calm "relax drive" mode (no rivals, slow music, lit funfair at sunset) — **DONE (core)** (`v2-x8-relax`: a solo "Relax drive" button — no rivals, long gentle laps, HUD shows the real field size). TODO: a distinct slow/quiet music bed and the dusk lighting pass.
9. Smarter AI (wave, honk, let the child pass, fair play, never cheat; tests) — **DONE (core)** (`v2-x9-ai`: rivals ease off when far ahead (mercy), wave/👋 + soft honk when beside the child, human mistakes kept; a test proves they never cheat — bounded speed, monotonic progress, no per-frame teleport).
10. Controls polish (tilt, steering wheel, big buttons, left-handed, one-finger auto-steer; tests) — **DONE (core)** (`v2-x10-controls`: auto-steer default-on for age ≤3, big on-screen ◀ ▶ steer buttons, left-handed layout that swaps them; all saved + tested). TODO: a physical "steering wheel" widget and device-tilt option.
11. Audio depth (per-track organ tunes, ride bells, balloon pops, sparkles, stereo pan, distance falloff) — **PARTIAL→improved** (`v2-x11-audio`: each track now transposes the tune to **its own musical key** (plus tempo), a synthesised **giggle sparkle** on cheer zones, bell/splash/bubbles/honk/magnet stingers; `v2-x11-stereo`: **true stereo panning + distance falloff** for rival sounds via `playAt()` + pure `panFor`/`gainForDistance` helpers, tested). TODO: a bigger separate tune per track; panning more than the rival honk.
12. Visual depth (fountains, dancing-crowd stage, finish fireworks show, lanterns, waving banners, vignette, title/results scenes) — **PARTIAL→improved** (`v2-x12-visual`: soft **vignette** over the scene, living **title orbit** + **screen fades** (from A.10), finish **fireworks** + results **confetti**, crowd that sways/cheers; `v2-x12-stage`: a lit **dancing-crowd stage** set piece with bobbing dancers). TODO: wave-animated banners, a bigger finish fireworks show.
13. Performance round 2 (tiers with hysteresis, instancing, pooled particles, atlas; 4x CPU numbers) — **DONE (core)** (`v2-x13-perf`: a long-run test proves all pickup pools stay fixed (no growth/leak); stepping ≈ 0.11 ms/frame on 6 cars; instanced draws + pooled `glowPoints` + `goodWindows` tier hysteresis verified). Note: this is JS CPU, not a measured 4×-throttled GPU frame time (no device here).
14. Full review of every Arabic string, RTL, English fallbacks, section-2 rules — **DONE (core)** (`v2-x14-review`: an automated guard proves every `t('key')` used exists, every string has Arabic+English, every track/racer has its emoji/background; strings re-read; section-2 rules re-checked). Manual native-speaker proofread still recommended.
15. Written play-through guide (`V2_PLAYTHROUGH.md`) — **DONE** (`v2-x15-playthrough`: every mode and all 9 tracks, what to look and listen for).

## ROUND 2 items 6-12 (owner order — see `ROUND2_ITEMS_6_to_12.md`)

- **6 First 60 seconds / results polish** — **DONE** (`firstWin` banner + a second confetti burst on the child's first-ever win; results already had stars/stickers/confetti, and every `.cr-safe` screen fades in via `crFade .26s`, off under reduce-motion). Guarded by `test/polish2.test.js`.
- **7 Visual depth** — **DONE (core)** (`v2-round2-7`: new code-drawn **waving flags/banners** (pole + fluttering cloth strips, stilled under reduce-motion, skipped on the low tier, off the racing line) on top of the existing bloom-lite glow, neon-ish glow bulbs, hanging lantern strings, depth fog, water-sheen reflection, finish fireworks, vignette, title orbit and screen fades). Guarded by `test/dressing2.test.js`.
- **8 Sound depth** — **DONE (core)** (`v2-round2-8`: fun-spot **bell/splash/bubbles sounds are now stereo-panned by their side of the track** via `playAt`+`panFor`, on top of the existing rival-honk panning + distance falloff, layered adaptive music (calm/bright last-lap), per-track key+tempo+ambience, and voice ducking under the mix; a soft `DynamicsCompressor` limiter on the master bus prevents clipping). Guarded by `test/audio2.test.js`. TODO: a bigger fully separate tune per track; balloon pops.
- **10 Accessibility & robustness round 2** — **DONE (core)** (`v2-round2-10`: added a bright **`:focus-visible` ring** to every button/track/round control (outline had been removed globally) so keyboard users can see focus; verified/pinned **damaged-save repair** (`normalizeSave` clamps tickets/unlocked, never grants an unowned cosmetic, never throws on garbage), **resize** (ResizeObserver), **pause on app switch**, **audio unlock on first touch**, a **frame-error guard** (no freeze) and **colour-blind-safe** rivals (distinct animals/shapes). Guarded by `test/robust2.test.js`.
- **11 Arabic/English review + rules check** — **DONE (core)** (`v2-round2-11`: a stronger guard proves **no network/external host/socket anywhere in `src/`**, **no violence/gambling/real-money words in user strings**, **RTL is fully wired** (`<html dir="rtl">` + per-language root `dir` + flipped back-arrow), strings are clean (no empties/double-spaces/placeholders/Latin-in-Arabic), and every `t()` key exists incl. `firstWin`/`stuckHint`). Guarded by `test/i18n2.test.js`. Manual native-speaker proofread still recommended.
- **12 Quality loop** — **DONE (round 1)** (`v2-round2-12`: toddler + robot sweep across **all 10 tracks** — every track finishes for both, no NaN, worst stall ≤ 0.87 s; profile ≈ 0.02–0.09 ms/frame for a 6-car field. Fixed the worst three: removed per-frame matrix/vector allocations in `world.update`, guarded a zero-size resize, trimmed confetti on the low tier). Guarded by `test/quality3.test.js`. The loop continues in the "ROUND 2+ invented" section below.

## ROUND 2+ invented (owner: keep inventing for 3-6 year olds)

- **Floating balloon bunches** — **DONE** (`v2-invent-balloons`: a cheerful code-drawn bunch of 5 balloons on a little post, bobbing gently around the fairground; stilled under reduce-motion, skipped on the low tier, placed far from the road). Guarded by `test/setpieces.test.js`.
- **Quality loop round 2** — **DONE** (`v2-quality-r2b`: `race.step` now guards a pathological `dt` (0 / negative / NaN / Infinity / huge) so a stall or bad clock can never corrupt the sim; two more adversarial profiles — a "panic" driver and a "sleepy" driver — both finish the newest track). Guarded by `test/quality4.test.js`.
- **Quality loop round 3** — **DONE** (`v2-quality-r2c`: proven **deterministic on all 10 tracks** — same seed + scripted input gives identical place/time/progress for the player *and every rival*, so the AI has no hidden randomness). Guarded by `test/quality5.test.js`.
- **Quality loop round 4** — **DONE** (`v2-quality-r2d`: the suite keeps itself honest — every test file named in `package.json` exists, every `*.test.js` on disk is actually run (no silent orphans), nothing listed twice). Guarded by `test/suite.test.js`.
- **Quality loop round 5** — **DONE** (`v2-quality-r2e`: a per-track profile table (pier..oasis ≈ 0.09–0.24 ms/frame for a 6-car field) and an adversarial control fuzz — out-of-range / NaN steer·throttle·trick are now clamped (`sanitizeCtl`) so they can never NaN the sim). Guarded by `test/quality6.test.js`.
- **Quality loop round 6** — **DONE** (`v2-quality-r2f`: shipped-source hygiene — no `console.log`/`debugger`/TODO markers in `src/`, and the built `game.js` stays within the 450 KB budget). Guarded by `test/hygiene.test.js`.
- **Quality loop round 7** — **DONE** (`v2-quality-r2g`: save persistence — a fully-populated save (tickets, look, cosmetics ownership, secrets, goldens, stickers, best/trial/cup, ghost, moments, difficulty, camera/motion/volume/assist) survives `normalizeSave` + a JSON round-trip **exactly** (idempotent), an old save fills safe defaults, and a tampered save cannot equip an unowned cosmetic). Guarded by `test/persist.test.js`.
- **More shop cosmetics** — **DONE** (`v2-invent-cosmetics`: three new paint colours (orange / teal / pink) and two new hats (flower 🌸 / bow 🎀), bought only with tickets earned by playing; ownership validated + saved, never negative). Guarded by `test/cosmetics_more.test.js`.
- **Quality loop round 8** — **DONE** (`v2-quality-r2h`: UX guard — no empty/dead button handlers, big tap targets (`.cr-btn` 11u min-height, `.cr-track` 36u), a `:focus-visible` ring, and no anchors/external links anywhere in the source). Guarded by `test/ux2.test.js`.
- **Quality loop round 9** — **DONE** (`v2-quality-r2i`: reduced-motion completeness — every continuous animation (turntable, results sway, FOV pulse, driving bob, confetti, flags, balloons, dancers, bird wings) and every CSS animation is gated/off under reduce-motion). Guarded by `test/reducedmotion2.test.js`.
- **Quality loop round 10** — **DONE** (`v2-quality-r2j`: every data-driven label (all 10 tracks, all 12 racers, every paint/hat/trail/horn/headlight) carries Arabic + English, and the Arabic really contains Arabic letters). Guarded by `test/i18n3.test.js`.
- **Quality loop round 11** — **DONE** (`v2-quality-r2k`: build integrity — the committed `game.js` is parsed by `node --check` (a corrupt/truncated build fails the suite), and `index.html` loads the bundle and stays `lang="ar" dir="rtl"`). Guarded by `test/buildcheck.test.js`.
- **Quality loop round 12** — **DONE** (`v2-quality-r2l`: big-text accessibility — the saved preference toggles `cr-big` on the root and the CSS enlarges many text classes: titles, subs, buttons, pills, names, track/upgrade labels; reachable from parent settings). Guarded by `test/a11y_bigtext.test.js`.
- **Quality loop round 13** — **DONE** (`v2-quality-r2m`: a chaotic-input soak on every track — every car stays finite at every sampled step, each race finishes, and the recorded result (place 1-6, positive time, non-negative collected) is coherent). Guarded by `test/soak.test.js`.
- **Quality loop round 14** — **DONE** (`v2-quality-r2n`: no pool growth — after a full race on any of the 10 tracks the pickup/secret/fun/spring/rainbow/shortcut pools stay the same size and the events array stays cleared; a leak regression guard across all tracks). Guarded by `test/leak.test.js`.
- **Quality loop round 15** — **DONE** (`v2-quality-r2o`: two-player determinism — the split-screen / two-human path is deterministic on sample tracks and both human cars advance with finite state; this path was not covered by the single-player determinism test). Guarded by `test/twop_determinism.test.js`.
- **Quality loop round 16** — **DONE** (`v2-quality-r2p`: every sticker id granted in code exists in `STICKERS` (a typo would silently deny a sticker), and every sticker has an emoji + bilingual name). Guarded by `test/stickers_ref.test.js`.

## ROUND 3 (owner: child-visible changes)

- **1 Driving feel** — **DONE** (`v2-r3-1`: the bump is now an impact magnitude driving a stronger, clearly-visible squash/stretch (up to ≈ +33%), a bigger spin + hop, mass-based (the lighter car bounces/shoves more); the bump event carries `power` so `main` adds a short camera nudge + a star puff, both off under reduce-motion. Measured curves + targets written in `V2_DECISIONS.md`; guarded by `test/feel_debug.test.js`).
- **2 Camera** — **DONE** (`v2-r3-2`: chase + high views, look-ahead into bends, speed pull-back and smooth damped follow were already present and are now pinned; added a **photo-finish** slow orbit around the child's car at the line plus a soft snapshot flash during the existing 2.4 s finish window — orbit stilled and flash skipped under reduce-motion). Guarded by `test/camera2.test.js`.
- **3 Visual wow** — **DONE (core)** (`v2-r3-3`: added a **wet-ground reflection** additive sheen on the rainy track (stilled under reduce-motion); pinned the rest of the wow stack that is already live: coloured lit bulbs along the road, animated **ferris wheels + carousels** (lit, turning), hanging **lantern strings**, finish **fireworks**, waving **flags**, and a **crowd that wears varied colours** ("different clothes"). Guarded by `test/visual2.test.js`). NOT verified here: the per-track 844×390 / 932×430 headless screenshot pass (no browser driver in this session) and a measured 30 fps — flagged in `V2_VISUAL_NOTES.md`.
- **4 Track identity** — **DONE (core)** (`v2-r3-4`: every one of the 10 tracks now gets a distinct, code-drawn **far landmark** on the horizon — lighthouse, Khan-el-Khalili-style lantern arch, big-top tent, rocket tower, pyramid, sandcastle, oasis palms — chosen per track id, placed far from the road and skipped on the low tier; each track keeps its own sky variant, tune key+tempo and ambience colour). Guarded by `test/visual3.test.js`.
- **5 Sound** — **DONE (core)** (`v2-r3-5`: added an **overtake/lead music swell** (capped under the limiter) and **ground-aware tyre squeal** — wet (rain/puddle) brighter/hissier, sand (beach track) muffled/softer, dry neutral; on top of the existing gear-step engine, last-lap bright layer, per-track key+tempo+ambience, voice ducking and master limiter). Guarded by `test/sound2.test.js`. Manual listening on a real device still recommended.
- **6 Rewards & joy** — **DONE (core)** (`v2-r3-6`: the results celebration now also shows **rival high-fives** (🙌 ✋ 🎉) and a **silly Arabic caption** («يا سلام عليك يا بطل!») on top of stars/confetti/sticker reveal; the garage **turntable** car now has a **funny idle** — a little wobble + **blinking headlights** (off under reduce-motion). Tickets remain from racing/playing only (no time/real-money reward). Guarded by `test/rewards2.test.js`).
- **7 First 60 seconds** — **DONE** (`v2-r3-7`: the **very first race is now gentle** — detected by "no finishes yet" in `startRace`, rivals capped to a low skill so a scripted toddler's first race **ends in a win** (measured place 1); title is alive, one big Play button, and the picture tutorial uses the existing voice clips). Guarded by `test/first60.test.js`.
- **8 Self-review** — **DONE** (`v2-r3-8`: wrote `docs/games_pro/V2_VISUAL_NOTES.md` — per item, what changed that a person will notice and exactly how to see it: which track, which mode, which button — plus an honest "not verified here" list: real device, 844×390/932×430 headless pass, measured 30 fps, and ears).

### ROUND 3+ invented (child-visible)
- **Lead confetti + final-lap banner** — **DONE** (`v2-r3-invent1`: a confetti burst when the child takes the lead, and a big «آخر لفة! 🏁» banner on the final lap; confetti off under reduce-motion). Guarded by `test/celebrations.test.js`.
- **Balloon-arch pop** — **DONE** (`v2-r3-invent2`: driving under a balloon arch pops a little star-burst + a soft pop; off under reduce-motion). Guarded by `test/arch_pop.test.js`.
- **Bulb glow halos** — **DONE** (`v2-r3-invent3`: every road bulb now has an additive glow halo — a cheap instanced neon/bloom feel with no extra draw count blow-up). Guarded by `test/glow2.test.js`.
- **Hot-air balloon in the sky** — **DONE** (`v2-r3-invent4`: a big striped hot-air balloon drifts slowly across the sky on every track; stilled under reduce-motion, skipped on the low tier). Guarded by `test/hotair.test.js`.
- **Checkered finish line** — **DONE** (`v2-r3-invent5`: a black/white checkered start/finish line is painted flat across the road at the line on every track, so each lap reads clearly). Guarded by `test/finishline.test.js`.

## ROUND 4 (owner: more world life, weather/time, driving depth, moments, modes, car life, audio, proof)

- **1 World life** — **DONE (core)** (`v2-r4-1`: pedestrians near the road now **jump and wave** as the child drives past; added a **balloon vendor**, a **little toy train that shuttles** across the fair and a **boat that drifts** on the water — all code-drawn, stilled under reduce-motion, skipped on the low tier). Guarded by `test/world_life.test.js`. PARTIAL: animals reacting to the horn, and kids cheering on the rides, not yet added.
- **2 Weather & time** — **DONE (core)** (`v2-r4-2`: added **fireflies that glow at night** (appear once it's dark, drift softly, stilled under reduce-motion, skipped on the low tier); pinned the existing gentle day→dusk→night cycle in relax/free-roam, rain/snow/petals weather and the puddle soft-slide). Guarded by `test/weather2.test.js`. PARTIAL: splash particles on puddles and snow that visibly settles — not added.
- **3 Driving depth** — **DONE (core)** (`v2-r4-3`: a **boost meter** fills by clean driving and by **bumping friends** and gifts a gentle auto-boost when full (drawn as a small HUD bar); a **perfect start** (holding the pedal at GO) now shows a «انطلاقة مثالية! 🚀» banner + rocket boost + confetti; drift sparks / spin-recovery / puddle slide pinned). Guarded by `test/driving3.test.js`. PARTIAL: adaptive steering-assist for a child who keeps hitting walls — not added.
- **4 Race moments** — **DONE (core)** (`v2-r4-4`: a **start-line camera sweep** during the countdown settles behind the car at GO; the **final lap fires a fireworks cue**; the **podium cars bob and cheer**; big countdown, overtake banners and photo-finish were already present and are pinned). Guarded by `test/race_moments.test.js`.
- **5 More modes** — **DONE (core, partial)** (`v2-r4-5`: free roam now draws a **treasure sparkle trail** guiding the child toward the golden ticket; **bumper-party** bumps pop a **golden-ticket burst**; free roam (5 challenges: balloons/rides/parade/bell/golden), party mode and relax already exist and are pinned). Guarded by `test/modes2.test.js`. PARTIAL: a dedicated colour-and-shape drive-through mini-game and a separate counting mode are not built (the roam balloon-pop + ticket counting cover counting in spirit).
- **4b Car life** — **DONE (partial)** (`v2-r4-4b`: the chosen **hat wobbles** as the car drives and does a happy wobble + scale-bounce on the garage turntable; light/wheel trails and per-car horns already exist). Guarded by `test/car_life.test.js`. PARTIAL: eyes that look where the car turns and a smile that grows with speed — the cars are GLB/billboard karts with no face geometry, so not added.
- **6 Audio richness** — **DONE (core, partial)** (`v2-r4-6`: the **melody gently follows the car's paint colour** (a small semitone bias, never harsh); pinned the per-track key+tempo+ambience, stereo panning (rival honk + fun spots), overtake swell, voice ducking and the master limiter). Guarded by `test/audio_rich.test.js`. PARTIAL: a fully separate recorded tune per track and a by-ear loop-point check are not done here (verified structurally: bounded gain + no clip).
- **7 Quality & proof** — **DONE (partial)** (`v2-r4-7`: a robot finishes **every track on easy and normal**; a **~10‑minute robot run** (19,353 frames / 10 laps) had **2 slow frames only and no NaN**; profile ≈ **0.043 ms/frame**, ≈ **0.17 ms/frame at 4× slowdown** (well under 16.7 ms). Each round‑4 feature has a deterministic test and a line in `V2_VISUAL_NOTES.md`). Guarded by `test/proof.test.js`. NOT done here: a real GPU frame-time under 4× throttling and the headless 844×390 / 932×430 / 1024×768 / 1366×1024 screenshots (no browser driver in this session).
- **8 Housekeeping** — **DONE (partial)** (`v2-r4-8`: all writes kept inside the repo; the outside `C:\dev\_dbg_cr` scratch dir was removed; no temp screenshots left; `V2_FINAL_REPORT.md` refreshed to 287 tests / 336.3 KiB). `node_modules` is kept for the still‑running builds and will be removed at the final hand‑off.

### ROUND 4+ invented (child-visible)
- **Finish marshal** — **DONE** (`v2-r4-invent1`: a finish‑line marshal waves a checkered flag beside the line on every track; stilled under reduce-motion, skipped on the low tier). Guarded by `test/marshal.test.js`.
- **Ducks react to the horn** — **DONE** (`v2-r4-invent2`: little ducks swim on the water and hop when the child honks the horn; reduce-motion safe, low-tier skip). Guarded by `test/ducks.test.js`.
- **Roadside marching band** — **DONE** (`v2-r4-invent3`: a little 4-person band sways along beside the fair; reduce-motion safe, low-tier skip). Guarded by `test/band.test.js`.
- **Balloon release at GO** — **DONE** (`v2-r4-invent4`: a burst of balloons floats up when the countdown ends; reduce-motion safe). Guarded by `test/balloon_release.test.js`.

## ROUND 6 (owner order 2026-12-10) — honest status

- **1 visual pop + wet‑reflection polish** — **DONE** (`v2-r6-visual-pop`): bigger crowd reactions, brighter wet band + snow (amplitude/opacity only, no extra draws). `test/visual_pop.test.js`.
- **2 four new tracks (14 total)** — **DONE** for layout/weather/tune/ambience/landmark/story/secret/spring/rainbow/shortcut/fun/emoji/bg (`v2-r6-tracks14`). **PARTIAL:** bespoke gimmick *geometry* (moving bridge, carousel tunnel of lights) approximated with existing engine features (puddles/tunnel/shortcut/narrow). `test/tracks14.test.js`.
- **3 rival & crowd life** — **PARTIAL** (`v2-r6-rival-life`): per‑rival horn pitch + results win/cheer reactions DONE. **TODO:** rival 3D faces, crowd signs in the child's colour, kids waving flags in rival colours. `test/rival_life.test.js`.
- **4 Garage 2.0** — **PARTIAL** (`v2-r6-garage2`): 12‑pattern paint editor + turntable sparkle DONE. **TODO:** car‑wash mini‑moment, wheel shapes, on‑body stickers. `test/garage2.test.js`.
- **5 gentle challenge modes** — **PARTIAL** (`v2-r6-mirror`, `v2-r6-parade`): «اقلد صاحبك» mirror drive + «اتبع الاستعراض» follow the parade DONE. **TODO:** drive the colour, count the balloons. `test/mirror_mode.test.js`, `test/parade_mode.test.js`.
- **6 sound** — **PARTIAL** (`v2-r6-sound`): per‑track intro jingle + crowd roar swells DONE, on top of adaptive layers/key/tempo/ambience/panning/limiter. **TODO:** a fully separate recorded/synth tune per track. `test/sound6.test.js`.
- **7 performance round 4** — **DONE (CPU)** (`v2-r6-perf4`): sim avg 0.041 / worst 0.101 / ×4 0.403 ms; numbers in `V2_FINAL_REPORT.md`. **NOT measured:** real GPU at the 4 sizes / real 4× rAF (no browser here). `test/perf4.test.js`.
- **8 playthrough + checklist** — **DONE** (this section + the ROUND 6 section in `V2_PLAYTHROUGH.md`).
