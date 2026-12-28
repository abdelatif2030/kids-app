// Backdrops for the weak games, with the ten-concrete-descriptions method. Free Cloudflare FLUX; keys only from env.
import fs from 'node:fs';
const { CLOUDFLARE_AI_TOKEN: T, CLOUDFLARE_ACCOUNT_ID: A } = process.env;
const STYLE = 'Painted background for a children\'s mobile game, 3D animated movie style, bright warm colours, soft rounded shapes, clean and readable.';
const CALM = 'The middle of the picture is open and calm with soft low detail so game pieces stand out; the rich detail sits along the edges. Scenery only, empty of people, animals and writing.';
const JOBS = {
  squad_card: `Game cover art: a cheerful rescue squad of cartoon rescuers in helmets and orange vests running together toward the viewer, smiling young captain in front. ${''}1. wet asphalt road with cracks, a yellow centre line and small puddles. 2. harbour city with cranes and warm lit windows fading into haze. 3. golden sunset key light from the left, orange rim light, cool blue shadows. 4. glossy scratched helmets, reflective silver stripes, red lifebuoy on a shoulder. 5. boots touching the ground with soft shadows. 6. dusty trousers and scuffed boots. 7. water splashes behind the runners. 8. light mist and droplets catching the sun. 9. big captain in foreground, squad behind, red rescue truck with flashing lights further back. 10. low camera angle, 35mm lens, shallow depth of field, bright and cheerful.`,
  sky_ace_land: `Straight top-down aerial view from high above of an Egyptian countryside. 1. a wide blue river winding from top to bottom. 2. patchwork of green and golden fields with irrigation lines. 3. clusters of palm trees seen from above. 4. small mud-brick villages with coloured roofs. 5. little white sailboats leaving wakes. 6. a sandy desert edge on one side with a small stone pyramid. 7. dirt paths connecting houses. 8. soft morning haze. 9. long gentle shadows from the left. 10. flat map-like view, camera pointing straight down, the same scale everywhere. Scenery only, no sky, no horizon, no writing.`,
  card_arena: `${STYLE} A space station battle arena seen from above and slightly behind. 1. dark metal deck plates with glowing seams. 2. huge window showing a purple nebula and a ringed planet. 3. neon blue light strips on the left side and magenta on the right. 4. cables, vents and small control consoles along the edges. 5. holographic pillars in the corners. 6. scratches and scorch marks on the metal. 7. faint light reflections on the floor. 8. drifting light particles. 9. distant ships and stars. 10. cinematic wide shot, deep depth. ${CALM}`,
  dozer_room: `${STYLE} Top-down view of a child's playroom floor. 1. warm wooden floorboards. 2. a round soft carpet. 3. toy building blocks in the corners. 4. a toy train track along one side. 5. crayons and paper near an edge. 6. a few marbles and a spinning top. 7. a teddy bear shadow from a corner. 8. a bright window light patch. 9. small scuffs and wood grain. 10. camera pointing straight down. ${CALM}`,
  coil_snow: `${STYLE} A snowy mountain village at blue hour. 1. deep soft snow with footprints. 2. wooden cabins with glowing yellow windows at both sides. 3. tall pine trees heavy with snow. 4. distant sharp mountains. 5. northern lights in green and violet. 6. icicles on roofs. 7. a frozen stream. 8. lanterns on wooden posts. 9. falling snowflakes. 10. wide cinematic shot at eye level. ${CALM}`,
  tomb_wall: `${STYLE} Inside an ancient Egyptian temple chamber seen from above. 1. large sandstone floor blocks with sand in the cracks. 2. carved columns at both sides. 3. painted hieroglyph-style patterns in blue and gold. 4. two bronze torches with warm flames. 5. clay jars and baskets in corners. 6. a golden scarab statue. 7. light beam from a roof opening. 8. floating dust. 9. worn chipped edges. 10. cinematic warm lighting with deep soft shadows. ${CALM}`,
};
const only = process.argv[2];
for (const [name, prompt] of Object.entries(JOBS)) {
  if (only && name !== only) continue;
  for (const v of [1, 2, 3]) {
    const f = new URL(`./${name}_${v}.jpg`, import.meta.url);
    if (fs.existsSync(f)) continue;
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${A}/ai/run/@cf/black-forest-labs/flux-1-schnell`, { method: 'POST', headers: { Authorization: `Bearer ${T}` }, body: JSON.stringify({ prompt: prompt.slice(0, 2040), steps: 8 }) });
    const j = await r.json().catch(() => null);
    if (!j?.result?.image) { console.log(name, v, 'failed', r.status, JSON.stringify(j?.errors || '').slice(0, 150)); continue; }
    fs.writeFileSync(f, Buffer.from(j.result.image, 'base64')); console.log(name, v, 'ok');
  }
}
