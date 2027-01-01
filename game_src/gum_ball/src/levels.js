// The ten worlds of «كرة العلكة العملاقة». Every world climbs the same size ladder (crumbs, stuff, big things, huge
// things, walls) with its own objects, layout, colours, mission and rivals, so no two levels look or play alike.
// `unit` only changes what the child reads: the toy room counts in centimetres, the outdoor worlds in metres.

const th = (s, g, ar, en) => ({ s, g, ar, en });

export const EXTRA = {
  // toy room
  marble: th(0.1, 0, 'بلية', 'Marble'), coin: th(0.12, 0, 'عملة', 'Coin'), dice: th(0.16, 0, 'زهر', 'Dice'), block: th(0.22, 0, 'مكعب', 'Block'),
  crayon: th(0.22, 0, 'قلم ألوان', 'Crayon'), brick: th(0.26, 0, 'قطعة تركيب', 'Brick'), rocket: th(0.4, 0, 'صاروخ لعبة', 'Toy rocket'),
  book: th(0.75, 1, 'كتاب', 'Book'), drum: th(0.9, 1, 'طبلة', 'Drum'), lamp: th(1.1, 1, 'أباجورة', 'Lamp'), toycar: th(1.7, 1, 'عربية لعبة', 'Toy car'),
  horse: th(2.0, 1, 'حصان هزاز', 'Rocking horse'), chair: th(2.2, 1, 'كرسي', 'Chair'),
  table: th(4.2, 2, 'ترابيزة', 'Table'), bed: th(4.8, 2, 'سرير', 'Bed'), wardrobe: th(6.0, 2, 'دولاب', 'Wardrobe'),
  shelf: th(10, 3, 'مكتبة', 'Bookcase'), chest: th(11, 3, 'صندوق اللعب', 'Toy chest'),
  dollhouse: th(14, 4, 'بيت العروسة', 'Doll house'), toycastle: th(24, 4, 'قلعة المكعبات', 'Block castle'),
  // candy garden
  gumdrop: th(0.12, 0, 'ملبسة', 'Gumdrop'), cookie: th(0.16, 0, 'بسكوتة', 'Cookie'), donut: th(0.24, 0, 'دونات', 'Donut'), cupcake: th(0.28, 0, 'كب كيك', 'Cupcake'),
  lolly: th(0.34, 0, 'مصاصة', 'Lollipop'), jelly: th(0.4, 0, 'دب جيلي', 'Jelly bear'),
  candycane: th(0.9, 1, 'عصاية حلاوة', 'Candy cane'), icecream: th(1.1, 1, 'أيس كريم', 'Ice cream'), shake: th(1.7, 1, 'ميلك شيك', 'Milkshake'),
  machine: th(2.0, 1, 'مكنة لبان', 'Gumball machine'), lollitree: th(2.2, 1, 'شجرة مصاصة', 'Lolly tree'),
  floss: th(4.4, 2, 'شجرة غزل البنات', 'Candy floss tree'), cake: th(4.8, 2, 'تورتة', 'Cake'), choco: th(6.0, 2, 'عربية شوكولاتة', 'Chocolate truck'),
  candytrain: th(10, 3, 'قطر الحلوى', 'Candy train'), wedding: th(11, 3, 'تورتة بأدوار', 'Tiered cake'),
  ginger: th(14, 4, 'بيت البسكوت', 'Gingerbread house'), sweetcastle: th(24, 4, 'قصر الحلوى', 'Sweet palace'),
  // countryside
  strawberry: th(0.1, 0, 'فراولة', 'Strawberry'), egg: th(0.12, 0, 'بيضة', 'Egg'), tomato: th(0.16, 0, 'طماطماية', 'Tomato'), carrot: th(0.24, 0, 'جزرة', 'Carrot'),
  chick: th(0.26, 0, 'كتكوت', 'Chick'), corn: th(0.3, 0, 'كوز درة', 'Corn'), pumpkin: th(0.4, 0, 'قرعة', 'Pumpkin'),
  chicken: th(0.8, 1, 'فرخة', 'Chicken'), hay: th(1.1, 1, 'بالة قش', 'Hay bale'), sheep: th(1.7, 1, 'خروف', 'Sheep'), barrow: th(1.5, 1, 'عربية يد', 'Wheelbarrow'), scarecrow: th(2.1, 1, 'خيال المآتة', 'Scarecrow'),
  cow: th(4.2, 2, 'بقرة', 'Cow'), tractor: th(4.6, 2, 'جرار', 'Tractor'), palm: th(5.2, 2, 'نخلة', 'Palm tree'),
  silo: th(10, 3, 'صومعة', 'Silo'), bigtree: th(11, 3, 'جميزة كبيرة', 'Big sycamore'),
  barn: th(14, 4, 'مخزن الغلال', 'Barn'), pigeons: th(22, 4, 'برج الحمام', 'Pigeon tower'),
  // desert of the pyramids
  date: th(0.11, 0, 'بلحة', 'Date'), scarab: th(0.16, 0, 'جعران', 'Scarab'), pot: th(0.26, 0, 'قُلّة', 'Clay pot'), lantern: th(0.34, 0, 'فانوس', 'Lantern'), fig: th(0.22, 0, 'تينة', 'Fig'), drumd: th(0.4, 0, 'دربكة', 'Darbuka'),
  jar: th(0.9, 1, 'زير', 'Water jar'), carpet: th(1.1, 1, 'سجادة ملفوفة', 'Rolled carpet'), donkey: th(1.7, 1, 'حمار', 'Donkey'), tent: th(2.2, 1, 'خيمة', 'Tent'), stall: th(2.0, 1, 'فرشة البياع', 'Market stall'),
  camel: th(4.4, 2, 'جمل', 'Camel'), obelisk: th(5.5, 2, 'مسلة', 'Obelisk'), statue: th(10, 3, 'تمثال', 'Statue'), sphinx: th(11, 3, 'أبو الهول', 'Sphinx'),
  temple: th(15, 4, 'معبد', 'Temple'), pyramid: th(24, 4, 'هرم', 'Pyramid'),
  // snow village
  flake: th(0.11, 0, 'ندفة تلج', 'Snowflake'), snowball: th(0.18, 0, 'كورة تلج', 'Snowball'), mitten: th(0.22, 0, 'جوانتي', 'Mitten'), cocoa: th(0.26, 0, 'كوباية كاكاو', 'Cocoa'), gift: th(0.34, 0, 'هدية', 'Gift'), penguin: th(0.4, 0, 'بطريق صغير', 'Little penguin'),
  snowman: th(1.1, 1, 'رجل تلج', 'Snowman'), sled: th(1.7, 1, 'زلاجة', 'Sled'), pine: th(2.2, 1, 'شجرة صنوبر', 'Pine'), seal: th(1.5, 1, 'فقمة', 'Seal'), logs: th(0.9, 1, 'حطب', 'Logs'),
  bear: th(4.2, 2, 'دب قطبي', 'Polar bear'), snowmobile: th(4.6, 2, 'عربية تلج', 'Snowmobile'), bigpine: th(6.0, 2, 'صنوبرة كبيرة', 'Big pine'),
  iceberg: th(11, 3, 'جبل تلج', 'Iceberg'), cabin: th(10, 3, 'كوخ', 'Cabin'), igloo: th(14, 4, 'بيت تلج', 'Igloo'), icepalace: th(24, 4, 'قصر التلج', 'Ice palace'),
  // under the sea
  pearl: th(0.11, 0, 'لولية', 'Pearl'), bubble: th(0.16, 0, 'فقاعة', 'Bubble'), fishy: th(0.24, 0, 'سمكة', 'Fish'), seahorse: th(0.3, 0, 'فرس البحر', 'Seahorse'), jellyfish: th(0.34, 0, 'قنديل', 'Jellyfish'), puffer: th(0.4, 0, 'سمكة منفوخة', 'Puffer fish'),
  coral: th(0.9, 1, 'شعاب', 'Coral'), weed: th(1.1, 1, 'عشب البحر', 'Seaweed'), turtle: th(1.7, 1, 'ترسة', 'Turtle'), clam: th(1.5, 1, 'محارة كبيرة', 'Giant clam'), anchor: th(2.1, 1, 'هلب', 'Anchor'),
  dolphin: th(4.4, 2, 'دولفين', 'Dolphin'), octopus: th(4.8, 2, 'أخطبوط', 'Octopus'), bigcoral: th(6.0, 2, 'شعاب عالية', 'Tall coral'),
  whale: th(11, 3, 'حوت', 'Whale'), sub: th(10, 3, 'غواصة', 'Submarine'), wreck: th(15, 4, 'سفينة غرقانة', 'Wreck'), seacastle: th(24, 4, 'قصر البحر', 'Sea palace'),
  // funfair
  popcorn: th(0.12, 0, 'فشار', 'Popcorn'), ticket: th(0.18, 0, 'تذكرة', 'Ticket'), candyapple: th(0.24, 0, 'تفاحة بالسكر', 'Toffee apple'), balloonf: th(0.34, 0, 'بلالين', 'Balloons'), clownhat: th(0.3, 0, 'طرطور', 'Party hat'), plush: th(0.4, 0, 'أرنوب', 'Plush bunny'),
  bench: th(1.1, 1, 'دكة', 'Bench'), sign: th(0.9, 1, 'يافطة', 'Sign'), popcart: th(2.0, 1, 'عربية فشار', 'Popcorn cart'), bumper: th(1.7, 1, 'عربية تصادم', 'Bumper car'), flag: th(2.2, 1, 'عمود الأعلام', 'Flag pole'),
  carousel: th(6.0, 2, 'المراجيح الدوارة', 'Carousel'), bigtent: th(4.8, 2, 'خيمة اللعب', 'Game tent'), slide: th(4.4, 2, 'زحليقة', 'Slide'),
  swingship: th(10, 3, 'مرجيحة المركب', 'Swing boat'), coaster: th(11, 3, 'قطر الملاهي', 'Coaster'), circus: th(15, 4, 'خيمة السيرك', 'Circus tent'), ferris: th(24, 4, 'الساقية الدوارة', 'Ferris wheel'),
  // space
  stardust: th(0.11, 0, 'تراب نجوم', 'Stardust'), moonrock: th(0.18, 0, 'حجر قمر', 'Moon rock'), crystal: th(0.24, 0, 'بلورة', 'Crystal'), bolt: th(0.22, 0, 'مسمار فضا', 'Space bolt'), alien: th(0.4, 0, 'فضائي صغير', 'Little alien'), comet: th(0.34, 0, 'مذنب', 'Comet'),
  antenna: th(1.1, 1, 'إريال', 'Antenna'), robot: th(1.5, 1, 'روبوت', 'Robot'), rover: th(1.9, 1, 'عربية القمر', 'Moon rover'), panel: th(2.2, 1, 'لوح شمسي', 'Solar panel'), crate: th(0.9, 1, 'صندوق', 'Crate'),
  ufo: th(4.4, 2, 'طبق طاير', 'UFO'), lander: th(4.8, 2, 'مركبة هبوط', 'Lander'), dome: th(6.0, 2, 'قبة', 'Dome'),
  bigrocket: th(10, 3, 'صاروخ الفضا', 'Space rocket'), station: th(11, 3, 'محطة', 'Station'), planet: th(16, 4, 'كوكب', 'Planet'), ringplanet: th(24, 4, 'كوكب بحلقات', 'Ringed planet'),
  // beach
  shell: th(0.1, 0, 'صدفة', 'Shell'), star: th(0.18, 0, 'نجمة بحر', 'Starfish'), flipflop: th(0.24, 0, 'شبشب', 'Flip-flop'), crab: th(0.26, 0, 'كابوريا', 'Crab'),
  coconut: th(0.3, 0, 'جوز هند', 'Coconut'), pail: th(0.4, 0, 'جردل', 'Bucket'),
  sandcastle: th(0.9, 1, 'قصر رمل', 'Sandcastle'), surf: th(1.7, 1, 'لوح سيرف', 'Surfboard'), deck: th(1.5, 1, 'كرسي بحر', 'Deck chair'), cooler: th(1.0, 1, 'تلاجة رحلات', 'Cooler'),
  boat: th(4.4, 2, 'مركب', 'Boat'), kiosk: th(6.0, 2, 'كشك العصير', 'Juice kiosk'),
  yacht: th(11, 3, 'يخت', 'Yacht'), tower_g: th(10, 3, 'برج المنقذ', 'Lifeguard tower'),
  hotel: th(18, 4, 'فندق', 'Hotel'), lighthouse: th(28, 4, 'الفنار', 'Lighthouse'),
};

/** Order = order on the level screen. stars are internal metres; `unit` scales what is shown. */
export const LEVELS = [
  {
    id: 'toys', icon: '🧸', ar: 'أوضة اللعب', en: 'Toy room', half: 90, layout: 'piles', unit: { k: 10, ar: 'سم', en: 'cm' }, time: 150, stars: [8, 19, 23], rivals: 0,
    goals: [[1.3, 'الكتب والطبل', 'books and drums'], [3.2, 'العربيات اللعبة والكراسي', 'toy cars and chairs'], [8, 'السراير والدواليب', 'beds and wardrobes'], [19, 'المكتبة', 'the bookcase'], [24, 'القلعة', 'the castle']],
    mission: { kinds: ['brick', 'block'], n: 20, ar: 'لم ٢٠ مكعب', en: 'Roll up 20 blocks' },
    slots: [['marble', 'coin', 'dice', 'block', 'crayon', 'brick', 'teddy', 'rocket'], ['book', 'drum', 'lamp', 'toycar', 'horse', 'chair'], ['table', 'bed', 'wardrobe'], ['shelf', 'chest'], ['dollhouse', 'toycastle']],
    look: { sky: [0xffe6c4, 0xfff4e2, 0xf2c79a], fog: 0xf7dcc0, ground: ['#c98d55', '#bd8048', '#8e5c30'], tile: 'wood', path: '#e0606a' },
  },
  {
    id: 'candy', icon: '🍭', ar: 'جنينة الحلوى', en: 'Candy garden', half: 120, layout: 'spiral', unit: { k: 1, ar: 'م', en: 'm' }, time: 165, stars: [8, 19, 28], rivals: 1,
    goals: [[1.3, 'عصيان الحلاوة', 'candy canes'], [3.2, 'مكن اللبان', 'gumball machines'], [8, 'التورت', 'cakes'], [19, 'قطر الحلوى', 'the candy train'], [30, 'قصر الحلوى', 'the sweet palace']],
    mission: { kinds: ['jelly'], n: 12, ar: 'لم ١٢ دب جيلي', en: 'Roll up 12 jelly bears' },
    slots: [['gumdrop', 'candy', 'cookie', 'donut', 'cupcake', 'lolly', 'jelly'], ['candycane', 'icecream', 'shake', 'machine', 'lollitree'], ['floss', 'cake', 'choco'], ['candytrain', 'wedding'], ['ginger', 'sweetcastle']],
    look: { sky: [0xffb8e0, 0xffe4f4, 0xd890d0], fog: 0xffd8ee, ground: ['#ffd6ea', '#fff2f8', '#f3b8d8'], tile: 'check', path: '#8ad8c8' },
  },
  {
    id: 'farm', icon: '🐑', ar: 'الغيط', en: 'The farm', half: 150, layout: 'rows', unit: { k: 1, ar: 'م', en: 'm' }, time: 180, stars: [8, 19, 36], rivals: 1,
    goals: [[1.3, 'الفراخ وبالات القش', 'hens and hay'], [3.2, 'الخرفان', 'sheep'], [8, 'البقر والجرارات', 'cows and tractors'], [19, 'الصوامع', 'silos'], [38, 'برج الحمام', 'the pigeon tower']],
    mission: { kinds: ['chick', 'chicken'], n: 15, ar: 'لم ١٥ كتكوت وفرخة', en: 'Roll up 15 chicks and hens' },
    slots: [['strawberry', 'egg', 'tomato', 'carrot', 'chick', 'corn', 'pumpkin'], ['chicken', 'hay', 'barrow', 'sheep', 'scarecrow'], ['cow', 'tractor', 'palm'], ['silo', 'bigtree'], ['barn', 'pigeons']],
    look: { sky: [0x6fc0ff, 0xd8f0ff, 0x9ac870], fog: 0xcfe8f4, ground: ['#7cbd4c', '#72b244', '#5f9a36'], tile: 'field', path: '#c89a5a' },
  },
  {
    id: 'beach', icon: '🏖️', ar: 'الشط', en: 'The beach', half: 170, layout: 'arcs', unit: { k: 1, ar: 'م', en: 'm' }, time: 180, stars: [8, 19, 46], rivals: 2,
    goals: [[1.3, 'قصور الرمل', 'sandcastles'], [3.2, 'ألواح السيرف', 'surfboards'], [8, 'المراكب', 'boats'], [19, 'اليخوت', 'yachts'], [48, 'الفنار', 'the lighthouse']],
    mission: { kinds: ['star', 'shell'], n: 20, ar: 'لم ٢٠ صدفة ونجمة', en: 'Roll up 20 shells and starfish' },
    slots: [['shell', 'star', 'flipflop', 'crab', 'coconut', 'ball', 'pail'], ['sandcastle', 'cooler', 'deck', 'surf', 'umbrella'], ['boat', 'kiosk', 'palm'], ['tower_g', 'yacht'], ['hotel', 'lighthouse']],
    look: { sky: [0x48b8f8, 0xd0f4ff, 0xffd8a0], fog: 0xc8ecf8, ground: ['#f4d694', '#efce88', '#e2bc72'], tile: 'sand', path: '#f08a5a' },
  },
  {
    id: 'city', icon: '🏙️', ar: 'المدينة', en: 'The city', half: 230, layout: 'city', unit: { k: 1, ar: 'م', en: 'm' }, time: 195, stars: [20, 40, 60], rivals: 2,
    goals: [[1.3, 'حاجات الشارع', 'street stuff'], [3.2, 'العربيات الصغيرة والشماسي', 'carts and umbrellas'], [6.6, 'العربيات', 'cars'], [16, 'الأتوبيسات', 'buses'], [22, 'العمارات', 'buildings'], [45, 'ناطحات السحاب', 'skyscrapers'], [60, 'كل المدينة', 'the whole city']],
    mission: { kinds: ['taxi', 'police', 'car'], n: 10, ar: 'لم ١٠ عربيات', en: 'Roll up 10 cars' },
    look: { sky: [0x5aa8f0, 0xcfe8ff, 0xffd0a0], fog: 0xb8e0f8, ground: ['#d8805a', '#cc7450', '#b8633f'], tile: 'check', path: '#ffd23a' },
  },
  {
    id: 'desert', icon: '🐫', ar: 'الأهرامات', en: 'The pyramids', half: 190, layout: 'rows', unit: { k: 1, ar: 'م', en: 'm' }, time: 195, stars: [8, 19, 43], rivals: 2,
    goals: [[1.3, 'الزير والسجاد', 'jars and carpets'], [3.2, 'الخيام', 'tents'], [8, 'الجمال والمسلات', 'camels and obelisks'], [19, 'أبو الهول', 'the sphinx'], [45, 'الهرم', 'the pyramid']],
    mission: { kinds: ['lantern', 'scarab'], n: 30, ar: 'لم ٣٠ فانوس وجعران', en: 'Roll up 30 lanterns and scarabs' },
    slots: [['date', 'scarab', 'fig', 'pot', 'lantern', 'drumd'], ['jar', 'carpet', 'donkey', 'stall', 'tent'], ['camel', 'obelisk', 'palm'], ['statue', 'sphinx'], ['temple', 'pyramid']],
    look: { sky: [0x6ab8f0, 0xffe2b0, 0xf0b060], fog: 0xf6d9a8, ground: ['#eec77c', '#e8bd70', '#d4a458'], tile: 'sand', path: '#c8702a' },
  },
  {
    id: 'snow', icon: '⛄', ar: 'قرية التلج', en: 'Snow village', half: 180, layout: 'spiral', unit: { k: 1, ar: 'م', en: 'm' }, time: 195, stars: [8, 19, 42], rivals: 2,
    goals: [[1.3, 'رجالة التلج', 'snowmen'], [3.2, 'الزلاجات والصنوبر', 'sleds and pines'], [8, 'الدب القطبي', 'polar bears'], [19, 'جبال التلج', 'icebergs'], [44, 'قصر التلج', 'the ice palace']],
    mission: { kinds: ['penguin', 'gift'], n: 30, ar: 'لم ٣٠ بطريق وهدية', en: 'Roll up 30 penguins and gifts' },
    slots: [['flake', 'snowball', 'mitten', 'cocoa', 'gift', 'penguin'], ['logs', 'snowman', 'seal', 'sled', 'pine'], ['bear', 'snowmobile', 'bigpine'], ['cabin', 'iceberg'], ['igloo', 'icepalace']],
    look: { sky: [0x7090d8, 0xd8e8ff, 0xb0a0e0], fog: 0xd4e2f8, ground: ['#f4f8ff', '#e6eefc', '#c8d6f0'], tile: 'sand', path: '#6a9ae0' },
  },
  {
    id: 'sea', icon: '🐠', ar: 'قاع البحر', en: 'Under the sea', half: 200, layout: 'arcs', unit: { k: 1, ar: 'م', en: 'm' }, time: 210, stars: [8, 19, 46], rivals: 2,
    goals: [[1.3, 'الشعاب', 'corals'], [3.2, 'الترسة والهلب', 'turtles and anchors'], [8, 'الدلافين', 'dolphins'], [19, 'الحيتان', 'whales'], [48, 'قصر البحر', 'the sea palace']],
    mission: { kinds: ['pearl', 'seahorse'], n: 35, ar: 'لم ٣٥ لولية وفرس بحر', en: 'Roll up 35 pearls and seahorses' },
    slots: [['pearl', 'bubble', 'fishy', 'seahorse', 'jellyfish', 'puffer', 'shell', 'star'], ['coral', 'weed', 'clam', 'turtle', 'anchor'], ['dolphin', 'octopus', 'bigcoral'], ['sub', 'whale'], ['wreck', 'seacastle']],
    look: { sky: [0x0a4a90, 0x2aa0c8, 0x083060], fog: 0x1a78a8, ground: ['#5ac0b0', '#4fb4a4', '#3a9488'], tile: 'sand', path: '#ffd86a' },
  },
  {
    id: 'fair', icon: '🎡', ar: 'الملاهي', en: 'The funfair', half: 200, layout: 'piles', unit: { k: 1, ar: 'م', en: 'm' }, time: 210, stars: [8, 19, 46], rivals: 3,
    goals: [[1.3, 'الدكك واليفط', 'benches and signs'], [3.2, 'عربيات التصادم', 'bumper cars'], [8, 'المراجيح', 'carousels'], [19, 'قطر الملاهي', 'the coaster'], [48, 'الساقية الدوارة', 'the ferris wheel']],
    mission: { kinds: ['plush', 'balloonf'], n: 35, ar: 'لم ٣٥ أرنوب وبلالين', en: 'Roll up 35 bunnies and balloons' },
    slots: [['popcorn', 'ticket', 'candyapple', 'clownhat', 'balloonf', 'plush'], ['sign', 'bench', 'bumper', 'popcart', 'flag'], ['slide', 'bigtent', 'carousel'], ['swingship', 'coaster'], ['circus', 'ferris']],
    look: { sky: [0x2a2a80, 0x9a60c0, 0xff9a70], fog: 0x8a6ab8, ground: ['#8a6ad0', '#7c5cc4', '#5a3ea0'], tile: 'check', path: '#ffd23a' },
  },
  {
    id: 'space', icon: '🚀', ar: 'القمر', en: 'The moon', half: 220, layout: 'spiral', unit: { k: 10, ar: 'م', en: 'm' }, time: 225, stars: [8, 19, 52], rivals: 3,
    goals: [[1.3, 'الصناديق والروبوتات', 'crates and robots'], [3.2, 'عربيات القمر', 'moon rovers'], [8, 'الأطباق الطايرة', 'flying saucers'], [19, 'الصواريخ', 'rockets'], [55, 'الكواكب', 'planets']],
    mission: { kinds: ['alien', 'crystal'], n: 40, ar: 'لم ٤٠ فضائي وبلورة', en: 'Roll up 40 aliens and crystals' },
    slots: [['stardust', 'moonrock', 'bolt', 'crystal', 'comet', 'alien'], ['crate', 'antenna', 'robot', 'rover', 'panel'], ['ufo', 'lander', 'dome'], ['bigrocket', 'station'], ['planet', 'ringplanet']],
    look: { sky: [0x05061c, 0x2a2060, 0x0a0a28], fog: 0x1a1844, ground: ['#a8a8c0', '#9a9ab4', '#787894'], tile: 'sand', path: '#5ae8ff' },
  },
];

export const levelById = (id) => LEVELS.find((l) => l.id === id) || LEVELS[LEVELS.length - 1];

/** Places one of the four new worlds. add(kind, x, z, angle?) comes from the rules, rand() is its seeded generator. */
export function layOut(level, add, rand) {
  const H = level.half;
  const [small, mid, big, huge, walls] = level.slots;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const early = small.filter((k) => EXTRA[k]?.s <= 0.18).concat(small.slice(0, 2)); // the tiniest ones, for the first seconds
  // a trail of tiny things that leads the eye from the start
  for (let i = 0; i < 30; i++) add(early[(i >> 2) % early.length], Math.sin(i * 0.5) * 2.4, 10 - i * 1.1);
  const spot = (i, n, from, to) => {
    const u = i / n;
    const r = from + (to - from) * u;
    if (level.layout === 'spiral') { const a = u * 23 + (rand() - 0.5) * 0.35; return [Math.cos(a) * (r + (rand() - 0.5) * 7), Math.sin(a) * (r + (rand() - 0.5) * 7)]; }
    if (level.layout === 'rows') { const x = (rand() * 2 - 1) * to; const z = Math.round(((rand() * 2 - 1) * to) / 9) * 9 + (rand() - 0.5) * 2.4; return [x, z]; }
    if (level.layout === 'arcs') { const ring = from + 6 + Math.floor(rand() * 7) * ((to - from) / 7); const a = rand() * 6.28; return [Math.cos(a) * ring, Math.sin(a) * ring * 0.8]; }
    const a = rand() * 6.28; const d = from + Math.sqrt(rand()) * (to - from); return [Math.cos(a) * d, Math.sin(a) * d]; // piles
  };
  // heaps of one kind: fun to plough through, and they feed the mission
  const heaps = (count, r0, r1, each) => {
    for (let h = 0; h < count; h++) {
      const a = rand() * 6.28; const d = r0 + rand() * (r1 - r0);
      const kind = h % 3 === 0 ? level.mission.kinds[h % level.mission.kinds.length] : pick(small);
      for (let i = 0; i < each; i++) add(kind, Math.cos(a) * d + Math.cos(i * 2.4) * Math.sqrt(i) * 0.55, Math.sin(a) * d + Math.sin(i * 2.4) * Math.sqrt(i) * 0.55);
    }
  };
  heaps(22, 6, 30, 11);
  heaps(16, 30, H * 0.75, 12);
  for (let i = 0; i < 330; i++) { const [x, z] = spot(i, 330, 3, 40); add(i % 5 === 0 ? pick(early) : pick(small), x, z); }
  for (let i = 0; i < 300; i++) { const [x, z] = spot(i, 300, 35, H - 8); add(pick(small), x, z); }
  for (let i = 0; i < 70; i++) { const [x, z] = spot(i, 70, 11, 45); add(pick(mid), x, z); }
  for (let i = 0; i < 260; i++) { const [x, z] = spot(i, 260, 30, H - 8); add(pick(mid), x, z); }
  for (let i = 0; i < 130; i++) { const [x, z] = spot(i, 130, 30, H - 10); add(pick(big), x, z); }
  // a second helping further out, so a long game never runs dry
  for (let i = 0; i < 360; i++) { const [x, z] = spot(i, 360, 8, H - 12); add(pick(small), x, z); }
  for (let i = 0; i < 180; i++) { const [x, z] = spot(i, 180, 20, H - 12); add(pick(mid), x, z); }
  // big things and walls sit on rings, evenly, so they never block the start or pile up on each other
  // never a solid fence: there is always a gap wider than the thing itself between neighbours
  const ring = (kinds, want, r, turn) => { const wide = Math.max(...kinds.map((k) => EXTRA[k]?.s ?? 6)); const n = Math.min(want, Math.max(3, Math.floor((6.283 * r) / (wide * 2.4)))); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + turn; add(kinds[i % kinds.length], Math.cos(a) * r, Math.sin(a) * r, -a - Math.PI / 2); } };
  ring(huge, 14, H * 0.48, 0.2);
  ring(huge, 20, H * 0.7, 0.5);
  ring(walls, 14, H * 0.62, 0.05);
  ring(walls, 22, H * 0.86, 0.3);
}
