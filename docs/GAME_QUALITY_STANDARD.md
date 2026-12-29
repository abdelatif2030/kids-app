# Rehlaty game quality standard

The reference for every game in the app. Status: **draft, waiting for the owner's approval** (2026-12-29).

CLAUDE.md wins over this file wherever they differ.

## 0. Audience

- Official target: ages **1-8** (owner 2026-11-28), with no age lock on content (owner 2026-12-27).
- **Pre-readers are the primary UX case**: design each game so a 4-year-old who cannot read can start it.
- Age sets difficulty and what is suggested first, nothing else.

## 1. Acceptance criteria

"Measured by" says how a pass is shown. A criterion with no evidence is **not tested**, never passed.

### A. Visual art
| ID | Criterion | Measured by |
|---|---|---|
| A1 | In-game art matches the style and palette of the game's card | side-by-side screenshot of card and play |
| A2 | Friendly rounded 3D-cartoon look; each game keeps its own palette, place and characters | screenshot review |
| A3 | No placeholder shapes, flat untextured ground, stretched or blurry images, missing textures, clipping | screenshots of 3 moments of play |
| A4 | The player and the goal are the most visible things on screen | screenshot at 667x375 |

### B. Animation and game feel
| ID | Criterion | Measured by |
|---|---|---|
| B1 | Main characters have idle, move, react and celebrate states | short recording or frame series |
| B2 | Visible answer to a touch within 100 ms | timestamped frames |
| B3 | Eased movement; no sliding static blocks, no harsh camera shake | review; reduced-motion honoured |
| B4 | Particles are pooled and capped | code review |

### C. Child-first use
| ID | Criterion | Measured by |
|---|---|---|
| C1 | Main action understood without reading (animated finger or shown example) | first-screen screenshot; child test |
| C2 | Touch targets at least 48x48 CSS px; main action at least 64 | automatic scan at 667x375 |
| C3 | No text cut, overlapped or off screen, Arabic and English | automatic scan at 667x375 and 844x390 |
| C4 | Text contrast at least 4.5:1 (3:1 for large text) | contrast check |
| C5 | No time pressure by default; no harsh failure, shame or dead end; retry is one touch | play of a losing round |
| C6 | Gentle first level | a random-input robot or child gets feedback in the first 10 s |
| C7 | Landscape layout (owner rule); Next on the right, Back on the left | screenshot |

### D. Sound
| ID | Criterion | Measured by |
|---|---|---|
| D1 | Interaction, movement, success and ambience sounds each have a role; no piling up | listening by a person |
| D2 | Speech comes only from recorded clips that exist; a word with no clip stays silent | manifest check |
| D3 | Claude makes no voice audio; missing lines are listed with their exact text and language | list in the game's plan |
| D4 | Mute works everywhere, including after pause and resume | test |

### E. Performance and reliability
| ID | Criterion | Measured by |
|---|---|---|
| E1 | At least 30 FPS on an agreed mid-range Android phone | **real device**, model and method recorded; desktop figures do not count |
| E2 | No script errors over 35 s of random play | automatic run |
| E3 | Pause, resume, resize and app switch leave no stuck state | test |
| E4 | Timers, listeners, textures and particles are freed when the game closes | code review, repeated-open test |
| E5 | The game's own tests pass (`npm test`) | command output |

### F. Accessibility and safety
| ID | Criterion |
|---|---|
| F1 | No instruction relies on colour alone |
| F2 | No blood, realistic violence or frightening faces. Combat games stay (owner 2026-12-26) and the store rating declares them |
| F3 | No ads, links, purchases, tracking, streaks or comeback nudges; stars only for finishing an activity |
| F4 | Parent controls are separate from child play; no network use the child can steer |

### G. Asset governance
Every picture, model, font and sound has a row in the asset register: path, source URL, author, licence, attribution needed, changes made, commercial use allowed (yes / no / **unknown**). Unknown or incompatible goes to the owner for review. No third-party characters, logos, team identities, brands or close look-alikes. "Free to download" is not a licence.

## 2. Scorecard (out of 100)

| Area | Weight |
|---|---|
| A. Visual art | 20 |
| B. Animation and feel | 15 |
| C. Child-first use | 25 |
| D. Sound | 10 |
| E. Performance and reliability | 15 |
| F. Safety and accessibility | 10 |
| G. Asset records | 5 |

Each criterion is scored 1-5 (not tested = 0 and listed). Area score = weight x average / 5.
**PASS**: 85 or more, no open blocker or critical, F and G complete, E1 measured.
**PASS WITH CONDITIONS**: 70-84, or E1 / listening / child test still owed (listed).
**FAIL**: below 70, or any blocker, critical, unsafe content or serious rights problem.

Severity: **Blocker** (crash, unsafe content, unusable core flow, serious rights issue), **Critical** (main gameplay, progress or accessibility failure), **Major** (visible quality or use defect), **Minor** (polish).

## 3. Release checklist

- [ ] Approved scope done, nothing extra
- [ ] No open blocker or critical
- [ ] Art matches the card (A1-A4)
- [ ] Main action understood without reading (C1)
- [ ] Touch, text and contrast scans clean (C2-C4)
- [ ] Sound has a known source; missing lines listed (D2-D3)
- [ ] Assets recorded, none unknown (G)
- [ ] Tests pass, no errors in random play (E2, E5)
- [ ] FPS measured on a named phone (E1)
- [ ] Reviewed by a session that did not write it
- [ ] Tried on a real phone
- [ ] Owner approved

## 4. Way of working

Audit, approval, one step, test, screenshot, approval, next step. One game per development round.
