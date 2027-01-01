// The twelve seas of «أسماك الأعماق». Every sea has its own look AND its own way of playing, and is made of four
// stages (about 45 s each for a quick player, longer for a child), so a dive takes three minutes or more.
//   look: colours and scenery · feature: what this sea does (current, dark, deep, hooks, vents, flow, jump, rivals)
//   cm: size at the start · half / halfY: the size of the water · mix: who lives there · preds: who hunts
// Stage types: grow {cm, eats} · hunt {kind, n} · collect {item, n} · rings {n, sky} · light {n} · escort {n}
//   survive {secs, hazard} · race {n} (eat before the four rivals) · boss {boss, hits}

export const LEVELS = [
  { id: 1, ar: 'شعاب رأس محمد', en: 'Ras Mohamed Reef', look: 'reef', biome: 'reef', icon: '🪸', cm: 10, half: 55, halfY: 12,
    twist: { ar: 'أول غطسة: كُل الصغير واكبر', en: 'First dive: eat the small ones and grow' },
    mix: [['sardine', 5], ['damsel', 4], ['butterfly', 2], ['shrimp', 2], ['puffer', 1]], bait: 'sardine', preds: ['grouper'], hunters: 1,
    stages: [{ type: 'grow', cm: 24, eats: 40 }, { type: 'collect', item: 'shell', n: 7 }, { type: 'grow', cm: 40, eats: 40 }, { type: 'boss', boss: 'grouper', hits: 4 }] },
  { id: 2, ar: 'تيارات مرسى علم', en: 'Marsa Alam Currents', look: 'kelp', biome: 'kelp', icon: '🌊', feature: 'current', cm: 18, half: 80, halfY: 15,
    twist: { ar: 'اركب التيار… هيطيّرك!', en: 'Ride the currents, they carry you' },
    mix: [['butterfly', 3], ['mackerel', 4], ['damsel', 3], ['puffer', 2]], bait: 'mackerel', preds: ['barracuda'], hunters: 1,
    stages: [{ type: 'grow', cm: 34, eats: 42 }, { type: 'rings', n: 11 }, { type: 'hunt', kind: 'squid', n: 9 }, { type: 'survive', secs: 45, hazard: 'hunters' }] },
  { id: 3, ar: 'حفرة دهب الزرقا', en: 'Dahab Blue Hole', look: 'trench', biome: 'trench', icon: '🕳️', feature: 'deep', cm: 22, half: 42, halfY: 38,
    twist: { ar: 'انزل لتحت خالص… الدنيا بتضلّم', en: 'Dive deep, deep down into the dark' },
    mix: [['lantern', 5], ['sardine', 3], ['jelly', 2], ['tuna', 2]], bait: 'lantern', preds: ['angler'], hunters: 1,
    stages: [{ type: 'light', n: 6 }, { type: 'grow', cm: 42, eats: 42 }, { type: 'collect', item: 'crystal', n: 7, low: true }, { type: 'boss', boss: 'shark', hits: 5 }] },
  { id: 4, ar: 'ليل الغردقة', en: 'Hurghada Night', look: 'night', biome: 'reef', icon: '🌙', feature: 'dark', cm: 20, half: 70, halfY: 14,
    twist: { ar: 'ليل! نورك بيكبر لما تاكل', en: 'Night! Eating makes your light grow' },
    mix: [['lantern', 3], ['butterfly', 3], ['mackerel', 3], ['shrimp', 3]], bait: 'mackerel', preds: ['barracuda'], hunters: 1,
    stages: [{ type: 'grow', cm: 36, eats: 42 }, { type: 'light', n: 7 }, { type: 'survive', secs: 50, hazard: 'jelly' }, { type: 'hunt', kind: 'squid', n: 10 }] },
  { id: 5, ar: 'سفينة شعب علي الغارقة', en: 'Sha’ab Ali Wreck', look: 'wreck', biome: 'kelp', icon: '⚓', feature: 'hooks', cm: 26, half: 75, halfY: 15,
    twist: { ar: 'خد بالك من السنارة والشبكة!', en: 'Watch out for hooks and nets!' },
    mix: [['mackerel', 4], ['tuna', 2], ['damsel', 3], ['puffer', 2]], bait: 'mackerel', preds: ['barracuda'], hunters: 1,
    stages: [{ type: 'grow', cm: 44, eats: 42 }, { type: 'collect', item: 'coin', n: 9, low: true }, { type: 'survive', secs: 50, hazard: 'nets' }, { type: 'hunt', kind: 'mackerel', n: 24 }] },
  { id: 6, ar: 'آثار إسكندرية الغارقة', en: 'Sunken Alexandria', look: 'abyss', biome: 'trench', icon: '🏛️', cm: 30, half: 85, halfY: 18,
    twist: { ar: 'لمّ التاج… والأخطبوط مستنيك', en: 'Find the crown, the octopus waits' },
    mix: [['sardine', 4], ['tuna', 3], ['butterfly', 3], ['jelly', 2]], bait: 'tuna', preds: ['angler', 'barracuda'], hunters: 1,
    stages: [{ type: 'grow', cm: 48, eats: 42 }, { type: 'collect', item: 'crown', n: 8 }, { type: 'rings', n: 11 }, { type: 'boss', boss: 'octopus', hits: 5 }] },
  { id: 7, ar: 'مرجان شرم الشيخ', en: 'Sharm Coral Garden', look: 'coral', biome: 'reef', icon: '🐠', cm: 24, half: 75, halfY: 14,
    twist: { ar: 'رجّع السمك الصغير لبيته', en: 'Bring the little fish back home' },
    mix: [['butterfly', 4], ['damsel', 4], ['puffer', 2], ['shrimp', 2]], bait: 'damsel', preds: ['grouper'], hunters: 1,
    stages: [{ type: 'grow', cm: 38, eats: 40 }, { type: 'escort', n: 6 }, { type: 'survive', secs: 45, hazard: 'hunters' }, { type: 'hunt', kind: 'butterfly', n: 24 }] },
  { id: 8, ar: 'قمر سفاجا', en: 'Safaga Moonlight', look: 'moon', biome: 'trench', icon: '🌕', feature: 'jump', cm: 30, half: 80, halfY: 11,
    twist: { ar: 'نطّ فوق المية ناحية القمر!', en: 'Leap out of the water to the moon!' },
    mix: [['sardine', 5], ['mackerel', 3], ['tuna', 2], ['squid', 2]], bait: 'sardine', preds: ['shark'], hunters: 1,
    stages: [{ type: 'rings', n: 10, sky: true }, { type: 'grow', cm: 52, eats: 44 }, { type: 'collect', item: 'spark', n: 10, sky: true }, { type: 'survive', secs: 50, hazard: 'hunters' }] },
  { id: 9, ar: 'نيل أسوان', en: 'The Nile at Aswan', look: 'nile', biome: 'kelp', icon: '🛶', feature: 'flow', cm: 22, half: 85, halfY: 13,
    twist: { ar: 'مية النيل بتجري: اسبح ضدها', en: 'The river runs: swim against it' },
    mix: [['tilapia', 6], ['catfish', 3], ['shrimp', 2], ['puffer', 1]], bait: 'tilapia', preds: ['catfishbig'], hunters: 1,
    stages: [{ type: 'grow', cm: 40, eats: 42 }, { type: 'collect', item: 'lotus', n: 9 }, { type: 'survive', secs: 50, hazard: 'logs' }, { type: 'boss', boss: 'croc', hits: 5 }] },
  { id: 10, ar: 'بحيرة مطروح الفيروزي', en: 'Matrouh Turquoise Lagoon', look: 'lagoon', biome: 'reef', icon: '🏁', feature: 'rivals', cm: 16, half: 60, halfY: 12,
    twist: { ar: 'سباق الأكل: اسبق صحابك الأربعة', en: 'The eating race: beat the four friends' },
    mix: [['sardine', 5], ['damsel', 4], ['shrimp', 3], ['butterfly', 2]], bait: 'sardine', preds: ['grouper'], hunters: 1,
    stages: [{ type: 'race', n: 42 }, { type: 'rings', n: 12 }, { type: 'grow', cm: 40, eats: 45 }, { type: 'race', n: 52 }] },
  { id: 11, ar: 'براكين البحر الأحمر', en: 'Red Sea Volcanoes', look: 'vents', biome: 'trench', icon: '🌋', feature: 'vents', cm: 34, half: 80, halfY: 16,
    twist: { ar: 'لما الفوهة تفوّر… ابعد!', en: 'When a vent bubbles, move away!' },
    mix: [['lantern', 5], ['tuna', 3], ['shrimp', 2], ['squid', 2]], bait: 'lantern', preds: ['angler'], hunters: 1,
    stages: [{ type: 'grow', cm: 54, eats: 44 }, { type: 'collect', item: 'crystal', n: 9, low: true }, { type: 'survive', secs: 55, hazard: 'vents' }, { type: 'hunt', kind: 'lantern', n: 26 }] },
  { id: 12, ar: 'قلب البحر', en: 'Heart of the Sea', look: 'heart', biome: 'trench', icon: '🐉', cm: 36, half: 90, halfY: 20,
    twist: { ar: 'لمّ لآلئ قوس قزح وابقى تنين البحر!', en: 'Gather rainbow pearls, become the sea dragon!' },
    mix: [['lantern', 3], ['tuna', 3], ['sardine', 3], ['butterfly', 2], ['squid', 2]], bait: 'tuna', preds: ['shark', 'angler'], hunters: 1,
    stages: [{ type: 'collect', item: 'rainbow', n: 7, evolve: true }, { type: 'grow', cm: 90, eats: 50 }, { type: 'escort', n: 4 }, { type: 'boss', boss: 'angler', hits: 6 }] },
];

export const BOSSES = {
  grouper: { ar: 'الهامور عنتر', en: 'Antar the Grouper', icon: '🐟' },
  shark: { ar: 'القرش سنّان', en: 'Sannan the Shark', icon: '🦈' },
  octopus: { ar: 'الأخطبوط أبو دراع', en: 'Long-arm the Octopus', icon: '🐙' },
  croc: { ar: 'التمساح أبو سنان', en: 'Toothy the Crocodile', icon: '🐊' },
  angler: { ar: 'ملك الضلمة', en: 'King of the Dark', icon: '🏮' },
};

export const RIVALS = [
  { ar: 'مشمش', en: 'Mishmish', kind: 'rival1' },
  { ar: 'فستق', en: 'Fustuq', kind: 'rival2' },
  { ar: 'سمسم', en: 'Simsim', kind: 'rival3' },
  { ar: 'توتة', en: 'Toota', kind: 'rival4' },
];
