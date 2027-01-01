# «أسماك الأعماق» — Deep Sea Fish

The wide card at the bottom of the fun-games page. Ages 4+ (age 4 easy: an extra life, more time).

## How it plays
- A small fish (blue with a yellow stripe): drag to swim, tap the red button to DASH (cooldown ring). Eat creatures up
  to 90% of your size to grow (combos); anything 15% bigger that is a predator hunts you: a red "!" warns, then it
  lunges. A bite costs a life and a little size. Each level is timed: grow to the goal before the time runs out.
- Sunlit Reef (grow to 45 cm; bait balls of sardines, butterflyfish, pufferfish, the grouper), Kelp Forest (grow to
  110 cm and eat 3 squid; mackerel, barracuda), Deep Trench (grow to 250 cm, then devour the shark; lanternfish,
  tuna, anglerfish). Hunters wait a few seconds at the start and there are never many at once.

## Phone first
The start screen and the level card fit a phone screen with large text and buttons (in the video the card was cut off
with scroll bars); nothing needs scrolling.

## Like the video
Blue water, sand ripples, rock arches, corals, kelp, light rays, bubbles; lives pill, timer pill, pause; goal pill with
a fish and a bar; "Bait ball incoming" toast; "Combo x4"; red dash button. Sound: dreamy ocean tune (darker in the
trench, pounding for the shark), bubbles, gulps that climb with the combo, dash whoosh, warning alarm, lunge, bonk,
bait shimmer, squid ink, shark arrival.

## Files / tests
game_src/deep_sea (`npm test`: the robot clears all three levels incl. the squid hunt and the shark, many seeds, time
runs out when idle, eating rules, warnings and dash, saves). Progress key `deep_sea`.

Not played on a real phone, tablet or iPhone; the sound has not been listened to by a person.

## Rebuilt after the real fish games (2026-12-30, owner: «محتاجة تطوير جدا»)
Watched first (reference only, nothing copied): the classic side-view "eat and grow" fish games on YouTube. Added:
- Drawn creatures (`src/creatures.js`): painted skins, big eyes, smiles, curved fins; turtles, dolphins, mantas and
  whales gliding far behind; coral towers; eight Egyptian seas by name.
- A food ladder at the top (what you can eat now, what to flee), a score, a feast meter (×2, ×3, ×4), «هَمّ!», growth stages.
- A sea surface with sky, shore and feluccas: swim up hard to jump out and catch butterflies.
- Gifts: pearls in clams that open and shut, starfish points, speed, bubble shield, fish magnet, extra life.
- Clear blue water per sea; the old backdrop pictures were removed.

## Since 2027-01-01
The game now has 12 longer levels with four stages each. The current description is in `docs/REVIEW_deep_sea.md`; the text above describes the earlier version.
