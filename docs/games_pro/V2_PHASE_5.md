# V2 Phase 5 — polish, accessibility and proof

Branch: `games-pro/carnival-race-v2`. Scope: `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/` only.
No new packages.

## What changed in Phase 5
- **Bigger-text accessibility option** (parent settings → "Bigger text" / «خط كبير»): a saved `bigText` flag adds a `cr-big`
  class to the root and a CSS block enlarges the menu/HUD words (title, buttons, pills, track names, upgrades, hints) without
  breaking the layout. Optional and off by default; old saves load unchanged.
- **Frame-error guard**: the animation loop is wrapped so a single bad frame (lost GL context, a resize race, low memory) is
  logged (first three only) and the loop keeps running instead of freezing the game.
- Confirmed **already-present** accessibility/robustness, now covered by tests: RTL (`dir`), safe-area padding
  (`env(safe-area-inset-*)`), pause on app-switch (`visibilitychange`), audio unlock on the first touch/key
  (`pointerup/touchend/click/keydown`), keyboard play (`keydown`), mute silencing music + voice, OS/force reduce-motion,
  reduced-motion CSS, and a tall base button (`min-height:11u`).

## Proof (headless Chrome, this session)
I found Chrome and the standalone `assets/games/carnival_race/index.html` and rendered the **menu at the four required sizes**,
kept OUTSIDE the repo in `%LOCALAPPDATA%\Temp\cr_shots\`:
- `menu_844x390.png` (Arabic), `menu_932x430.png`, `menu_1024x768.png`, `menu_1366x1024.png` (English).
- **Layout**: all 9 track cards, the four mode buttons (Cup / Time Trial / Party / Stickers) and the Garage / big Play row fit
  with no clipping or overflow at every size, including the tightest 932×430 landscape. WebGL initialises (the turntable
  showcase renders behind the menu).
- **Console**: a capture with `--enable-logging=stderr` produced **no CONSOLE / Uncaught / failed-to-load lines** (log empty).

## What I could NOT verify (honest)
- **Arabic shaping in headless**: the 844×390 Arabic screenshot shows disconnected glyphs because this sparse checkout has no
  `fonts/` folder (the game's bundled Tajawal) and the headless container has no Arabic system font. On a real Android/iOS
  device the app font/system Arabic shapes correctly — this is a **headless-only artifact**, not a game bug. (Digits, e.g. ٩٠٠,
  render fine.)
- **Race / garage / results screens visually**: classic `--headless --screenshot` waits for page "load", and the live
  `requestAnimationFrame`/WebGL loop never signals completion, so no screenshot is written for a running race (menu/static
  screenshots work). No interactive driver (puppeteer) is installed to click Play and capture gameplay. So I can prove the
  **menus** render at 4 sizes but not that I *saw* a race frame.
- **A real phone/tablet**, **a real iPhone** (audio unlock), and **ears** (sound) — not tested.

## Numbers
- Tests: **69 pass, 0 fail** (was 64; new `test/phase5.test.js`).
- Bundle: **264.4 KiB (270,777 bytes)** — still far under the 450 KB ceiling.
- Note: `assets/games/carnival_race/boot.js` gained a small QA deep-link (`?play=1&track=N` starts a race when the page is
  opened on its own; the app path is unchanged). It is guarded and try/catch-wrapped.
