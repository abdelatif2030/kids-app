# Character motion method v6 (owner-approved 9:30, 2026-12-01)

Reference implementation: `game_src/_shared/puppet_proto/fox_walk3.js` (rig), `walk.js` (`ik2`), `capture.mjs` (frame capture + foot log), `fox3/` (art parts + meta.json). Pilot: fox_family walk, demo clip only. Nothing here touches a certified game.

## What it is
A 2D canvas puppet. The character is cut into image parts (torso, head, tail, and for each leg an upper, lower and paw piece). Each frame, canvas draws the parts at joint pivots. Legs are solved with two-bone IK so feet land where the code says. Cost is about 4-7 ms per frame including the capture round trip. No Rive, no account, no runtime dependency.

## Art requirements (per character, painted to the game's theme)
- Torso with NO legs, a head separate from the body, a tail separate from the body.
- Per leg: upper, lower, paw. Four legs for quadrupeds (near fore, near hind, far fore, far hind). Two for bipeds, plus arms as upper/lower/hand.
- Far-side legs are a darker copy of the near ones (brightness about 0.74).
- Each piece has a pivot (px,py) at its joint and an end point (ex,ey) at the next joint, in meta.json. Torso meta has hip, shoulder, neck, tail anchors.
- Remove any outline from the top edge of each upper-leg piece (color-fill the edge ring) and feather its top 14% with a destination-out gradient, so the thigh blends into the body. Outline only against the background. Feathering more than 14% erases the thigh.
- Head base feathered the same way, so there is no neck seam. Draw a second ear as a darker copy behind the head.
- Check zooms for seams: socket ovals, neck seam, doubled outlines. These were the owner's top complaint.

## Constants (fox)
`SC 1.15` (character scale, one knob; size relative to ground and background), `stride 104` px per stance, `duty 0.7`, `cycle 1.1` s, `bend 0.92`, hind scale `0.31*SC`, torso scale `0.2*SC`, head scale `0.62*torso`. Fore scale is auto-fit so the shoulder height matches the hip height. Retune stride, cycle and duty per character, but keep the rules below.

## Rules that make it look real
1. **Stride matched to body speed.** Body speed `v = stride / (duty * cycle)`. In the foot path, use exactly `stride` for travel in the body frame. (v5 used `stride*SC/1.25`, so planted feet crept at 92% of ground speed. That was the sliding.) Never scale stride by anything the body speed does not also use.
2. **World-fixed feet.** Stance: foot x in body frame is `stride/2 - stride*u` for `u = p/duty`. Foot target in world = `anchorX - sway + footX`, where anchorX includes body sway. Subtracting sway is what keeps the planted foot fixed when the body moves side to side. IK hip anchors are the torso hip and shoulder points.
3. **Diagonal pair timing.** Phase offsets: near hind 0, near fore .25, far hind .5, far fore .75, with `ph = t / cycle`. Near fore lands a quarter cycle after near hind, far hind lands with the near fore's opposite. Touchdowns occur 4 times per cycle.
4. **Swing eases in and out.** x = `lerp(-stride/2, stride/2, smoothstep(u))`. Lift = `sin(PI * u^0.75) * lift`, which peaks early so the knee leads the lower limb.
5. **Paw lift-off and heel roll.**
   - Stance u<.12: toe up, `-0.22*sin(PI*u/.12)` rad (heel strike).
   - Stance u>.72: `k=(u-.72)/.28`, rotation `+0.45*k^2` rad, anchor raised `7*SC*k^2` px (heel rise).
   - Swing u<.4: rotation `0.45*(1-u/.4)` (toe down), then `-0.3*sin(PI*(u-.4)/.6)` (toe up for reach).
6. **Weight and bob tied to footfalls.** Body is high as a leg passes vertical, lower between contacts. With vertical-leg times at ph .1, .35, .6, .85:
   `bob = -cos(8*PI*(ph-.1))*2.6*SC - cos(4*PI*(ph-.1))*1.6*SC`. Because feet are world-fixed, IK flexes the legs automatically. Fore-aft sway only `sin(2*PI*ph)*1.2*SC`.
7. **Lean and pitch.** `pitch = 0.035 + sin(4*PI*ph - 0.2)*0.02` rad, applied to torso, tail and head.
8. **Head counter-motion.** Head rotates `nod - 0.8*pitch - 0.01*sin(4*PI*ph - 2.4)`, where `nod = sin(4*PI*ph-1.2)*0.05 + sin(2*PI*ph+0.5)*0.03`.
9. **Tail follows the spine with lag.** `0.25 + 0.22*sin(2*PI*ph-1.3) + 0.12*sin(4*PI*ph-2.6) - 3*(pitch-0.035)`.
10. **Ears have secondary motion.** `0.2 + 0.09*sin(4*PI*ph-2.4) + 0.03*sin(8*PI*ph-3)` rad, lagging the head.
11. **Spine flex.** Torso drawn in two clipped halves rotated slightly (about +-0.03 rad at 2x cycle) for a bend.
12. Blink is a short overlay every ~3.1 s.

## Measuring slide (do this for every character)
`capture.mjs` logs each paw anchor's world x per frame into `feet.json`. Group frames where `ground` is true into stance runs and take max(x)-min(x) per run. Fox v6: 0.00 px over 12 stance phases per leg, 4 legs, 312 frames. This measures the IK anchor, not tracked pixels. Also look at the foot against fixed ground marks (the demo draws tufts and flowers at world positions).

## Verification before any clip goes out
- Render 24 fps frames, encode `ffmpeg -framerate 24 -i f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart`.
- Decode the mp4 back and read consecutive frames (every frame for one cycle), plus a zoom at mid stride.
- Say plainly when a clip was checked as decoded frames and not watched in a player.
- No worse-than-previous cut. Include an honest weakness list.

## Known weaknesses
- Far legs are darker copies, not painted separately.
- Blink is an overlay.
- Faint seam where the near hind shin meets the paw at some phases.
- Heel rise is a vertical raise of the IK anchor, not a true ankle hinge.

## Per-game scope (main's rulings)
- 36 painted-hero games: cut the existing painted hero into parts and rig with this puppet.
- 16 code-built-character games: new theme-matched designs, then the same rig.
- Each game's character is distinct and fits its theme. Certified games change only after Mudir re-certification. Work on branch instinct-test only, no merges, no secrets.
