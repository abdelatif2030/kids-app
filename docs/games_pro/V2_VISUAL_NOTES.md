# V2 VISUAL NOTES — ROUND 3 child-visible changes (owner check list, ~10 min)

Everything below is committed on `games-pro/carnival-race-v2`. Tags: `v2-r3-1` … `v2-r3-8`.
To play: open `assets/games/carnival_race/index.html` (or the app). On a phone/tablet it opens landscape.
"N" tracks: 1 pier, 2 lanterns, 3 stars, 4 pier2, 5 lanterns2, 6 stars2, 7 moulid, 8 luxor, 9 matrouh, 10 oasis.

## 1. Driving feel — the bump is springy and you can SEE it (tag v2-r3-1)
- **What you'll notice:** when you bump a rival, your car **squashes/stretches**, does a little **spin**, **hops**, and a **burst of ✨/⭐/💥/🎉 puffs** out of your car; the **camera gives a short nudge**. The lighter animal gets shoved/bounced more than a heavier one.
- **How to see it:** start any race, drive into a rival (steer into them). Watch your car + the camera. Numbers measured by `test/feel_debug.test.js` and written in `V2_DECISIONS.md` (0→~14 m/s in <1 s after the countdown; lateral slide ~9.5 that recovers; lighter-car spin kick ~2× the heavier).
- **Off for reduce-motion** (Settings → Motion: "less motion").

## 2. Camera — photo finish (tag v2-r3-2)
- **What you'll notice:** the chase view sits back further the faster you go and leans into bends (already there). **New:** at the end of every race the camera does a **slow cinematic orbit around your car** with a **soft white snapshot flash**.
- **How to see it:** finish a single race and watch the last ~2 seconds before the results.
- **Also:** Settings → Camera: "high" gives a high view; "chase" the close one. Reduce-motion keeps it still.

## 3. Visual wow — wet ground on the rainy track (tag v2-r3-3)
- **What you'll notice:** the **rainy track (N3 «ملاهي النجوم»)** now has a **glossy reflection shimmer** down the road. Elsewhere the lit bulbs, the turning **ferris wheels + carousels**, hanging **lantern strings**, waving **flags**, the cheering **crowd in different coloured clothes**, and **finish fireworks** are all live.
- **How to see it:** pick track N3 for the wet sheen; any track for the rides/flags/crowd; finish a race for fireworks.

## 4. Track identity — a landmark on every horizon (tag v2-r3-4)
- **What you'll notice:** each track has a big, recognisable silhouette far away:
  N1/N4 **lighthouse**, N2/N5 **lantern arch (Khan-el-Khalili style)**, N3/N7 **big-top tent**, N6 **rocket tower**, N8 **pyramid**, N9 **sandcastle**, N10 **oasis palms**. Each track also keeps its own sky colour, tune key and ambience.
- **How to see it:** start each track and look at the horizon (it is placed well off the road so it never blocks driving).

## 5. Sound — overtake swell + ground tyres (tag v2-r3-5)
- **What you'll notice:** the music gives a **little swell** when you pass a rival or take the lead; the **tyre squeal changes** — brighter/hissier on the wet/rainy track and in puddles, muffled/softer on the **beach track (N9 matrouh)**, neutral on dry road.
- **How to see it (hear it):** pass a rival and listen; drift on N3 (rain) and on N9 (sand). Please listen on a real device — I cannot hear it here.

## 6. Rewards & joy (tag v2-r3-6)
- **What you'll notice:** the results screen now shows **rival high-fives (🙌 ✋ 🎉)** and a **silly caption «يا سلام عليك يا بطل!»** with the stars, confetti and sticker reveal. In the **Garage («الجراج»/«شكلي») the car on the turntable wobbles and blinks its headlights** like a happy car.
- **How to see it:** finish a race → results; open the Garage from the menu → watch the car.

## 7. First 60 seconds (tag v2-r3-7)
- **What you'll notice:** the **very first race is gentle and ends in a win** for the child; the title is alive and there is **one big Play button**; the picture tutorial talks with the existing voice clips.
- **How to see it:** use a fresh child / erased data, press the big **«يلا نتسابق!» Play** — the first race should be a comfortable win.

## 8. This document (tag v2-r3-8)
- Per-item "what changed / how to see it" above, so each can be checked quickly.

## ROUND 4

- **World life (v2-r4-1):** pedestrians by the road jump and wave as you drive past; a balloon vendor, a little shuttling toy train and a boat drifting on the water are around the fair. **See it:** any race — watch the sides of the road and the horizon.
- **Weather & time (v2-r4-2):** in **Free Roam / Relax** (menu buttons «استكشف» / «🚗»), wait for dusk→night and **fireflies glow** around the track. **See it:** start a free-roam, let the sky darken.
- **Driving depth (v2-r4-3):** a small **boost bar** under the HUD fills as you drive cleanly and when you bump rivals; when full the car gets a gentle rocket. Hold the pedal through the 3‑2‑1 and you get a **«انطلاقة مثالية! 🚀» perfect start** with confetti. **See it:** start a race, watch the bar; hold to launch.
- **Race moments (v2-r4-4):** starting a race you get a **camera sweep** into position; on the **final lap fireworks** fire and a banner shows; at the results the **podium cars bob and cheer**. **See it:** start/finish any single race.
- **More modes (v2-r4-5):** in **Free Roam** a **sparkle trail** leads to the golden ticket; in **Bumper Party** bumping rivals pops a **ticket burst**. **See it:** menu → «🏞️ استكشف» (free roam) / «🎉» (party).
- **Car life (v2-r4-4b):** pick a hat in «شكلي» — it **wobbles** as you drive and does a happy wobble + bounce on the **Garage turntable**. **See it:** Garage / «شكلي».
- **Audio richness (v2-r4-6):** the music's melody subtly changes with the car's paint colour, and lifts on overtakes and the final lap. **See it (hear it):** change paint in «شكلي», then race and pass a rival.
- **Proof (v2-r4-7):** a robot finishes every track on easy and normal; a ~10‑minute run had 2 slow frames only and no NaN; sim ≈0.04 ms/frame (≈0.17 ms at 4× slowdown). **Not measured here:** real GPU frame time at 4× and the 4‑size headless screenshots — please confirm on a device.
- **Finish marshal (v2-r4-invent1):** a marshal **waves a checkered flag** at the start/finish line on every track. **See it:** start any race and look at the line.
- **Ducks react to the horn (v2-r4-invent2):** little **ducks on the water hop and quack** when you press the 📯 horn. **See it:** during a race, tap the orange horn button.
- **Roadside marching band (v2-r4-invent3):** a little **band sways along** beside the road. **See it:** any race — look off to the side of the track.
- **Balloon release (v2-r4-invent4):** when the 3‑2‑1 ends, **balloons float up** across the screen. **See it:** the moment a race starts.

## Honest limits (not verified in this session)
- **Real phone/tablet:** not tested here. The headless multi-size screenshot pass at **844×390 and 932×430** and a measured **30 fps** were NOT run this session (no browser driver). Please confirm on a real device.
- **Ears:** the synthesised sound (swell, ground tyres, organ, crowd) has not been listened to by a person.
- **Look of live gameplay** is judged from code + build only; please play it.
