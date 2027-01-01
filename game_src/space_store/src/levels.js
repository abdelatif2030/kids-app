// The twelve stations of «متجر الفضاء الذكي»: what grows there, what is made, where everything stands, what has to be
// built, and the one thing that makes that station play differently. Pure data, no drawing.

export const ITEMS = {
  apple: { icon: '🍎', price: 3, ar: 'تفاح', en: 'Apples' },
  carrot: { icon: '🥕', price: 3, ar: 'جزر', en: 'Carrots' },
  milk: { icon: '🥛', price: 3, ar: 'لبن', en: 'Milk' },
  cheese: { icon: '🧀', price: 6, ar: 'جبنة', en: 'Cheese' },
  tomato: { icon: '🍅', price: 3, ar: 'طماطم', en: 'Tomatoes' },
  berry: { icon: '🍓', price: 3, ar: 'فراولة', en: 'Strawberries' },
  juice: { icon: '🧃', price: 7, ar: 'عصير', en: 'Juice' },
  icecream: { icon: '🍦', price: 8, ar: 'آيس كريم', en: 'Ice cream' },
  cocoa: { icon: '☕', price: 4, ar: 'كاكاو', en: 'Cocoa' },
  coconut: { icon: '🥥', price: 4, ar: 'جوز هند', en: 'Coconuts' },
  kelp: { icon: '🌿', price: 2, ar: 'طحالب', en: 'Sea greens' },
  chips: { icon: '🍘', price: 7, ar: 'شيبس بحر', en: 'Sea crisps' },
  banana: { icon: '🍌', price: 3, ar: 'موز', en: 'Bananas' },
  honey: { icon: '🍯', price: 4, ar: 'عسل', en: 'Honey' },
  smoothie: { icon: '🥤', price: 9, ar: 'سموزي', en: 'Smoothie' },
  mushroom: { icon: '🍄', price: 4, ar: 'مشروم', en: 'Mushrooms' },
  crystal: { icon: '🔮', price: 2, ar: 'سكر بلوري', en: 'Crystal sugar' },
  candy: { icon: '🍬', price: 8, ar: 'حلوى بلورية', en: 'Crystal candy' },
  cell: { icon: '🔋', price: 0, ar: 'بطارية', en: 'Power cell' },
  gear: { icon: '⚙️', price: 2, ar: 'تروس', en: 'Gears' },
  paint: { icon: '🎨', price: 2, ar: 'ألوان', en: 'Paint' },
  toy: { icon: '🤖', price: 12, ar: 'روبوت لعبة', en: 'Toy robot' },
  ball: { icon: '⚽', price: 4, ar: 'كرة', en: 'Balls' },
  fluff: { icon: '☁️', price: 2, ar: 'سكر سحاب', en: 'Cloud sugar' },
  floss: { icon: '🍭', price: 7, ar: 'غزل بنات', en: 'Candy floss' },
  pear: { icon: '🍐', price: 4, ar: 'كمثرى', en: 'Pears' },
  balloon: { icon: '🎈', price: 4, ar: 'بالونات', en: 'Balloons' },
  paper: { icon: '📄', price: 2, ar: 'ورق ملون', en: 'Colour paper' },
  hat: { icon: '🥳', price: 8, ar: 'طرطور', en: 'Party hat' },
  melon: { icon: '🍉', price: 4, ar: 'بطيخ', en: 'Watermelon' },
  corn: { icon: '🌽', price: 2, ar: 'ذرة', en: 'Corn' },
  popcorn: { icon: '🍿', price: 8, ar: 'فشار', en: 'Popcorn' },
};

const src = (id, item, x, z, o = {}) => ({ id, item, x, z, every: 1.1, cap: 10, ...o });
const shelf = (id, item, x, z, o = {}) => ({ id, item, x, z, cap: 10, ...o });
const maker = (id, needsIn, out, x, z, o = {}) => ({ id, in: needsIn, out, x, z, time: 1.8, ...o });
const till = (id, x, z, o = {}) => ({ id, x, z, ...o });
const pad = (id, cost, x, z, icon, ar, en) => ({ id, cost, x, z, icon, ar, en });
const ROBOT = (cost, x, z) => pad('cashier', cost, x, z, '🤖', 'روبوت كاشير', 'Robot cashier');
const DRONE = (cost, x, z) => pad('drone', cost, x, z, '🛸', 'درون المساعد', 'Helper drone');

const BOUNDS = { x0: -9, x1: 9, z0: -8.5, z1: 8 };

export const LEVELS = [
  {
    key: 'orbit', ar: 'محطة البرتقال', en: 'Orange Orbit', goal: 30, every: 6.2,
    hint: { ar: 'اقطف من الشجر، املا الرف، وقف ورا الكاشير!', en: 'Pick fruit, fill the shelf, stand at the till!' },
    start: [0, 1.5], shuttles: [[7.2, 6.2]],
    sources: [src('appleSrc', 'apple', -6, -6, { plant: 'tree' }), src('carrotSrc', 'carrot', -2, -6, { needs: 'carrot', plant: 'bed' })],
    shelves: [shelf('s1', 'apple', -5, -1.4), shelf('s2', 'carrot', -1.4, -1.4, { needs: 'carrot' }), shelf('s3', 'apple', 2.2, -1.4, { needs: 'shelf' })],
    tills: [till('t1', 2.5, 3), till('t2', -4.5, 3, { robot: true, needs: 'cashier' })],
    pads: [pad('carrot', 20, -2, -3.7, '🥕', 'حوض الجزر', 'Carrot bed'), pad('shelf', 40, 2.2, -1.4, '🧺', 'رف جديد', 'New shelf'), ROBOT(90, -4.5, 3), DRONE(110, 6, -4)],
  },
  {
    key: 'moon', ar: 'مزرعة القمر', en: 'Moon Dairy', goal: 30, every: 6.2,
    hint: { ar: 'البقر بيتمشى! روح وراه احلبه، واعمل منه جبنة.', en: 'The cows wander! Follow them for milk, then make cheese.' },
    start: [0, 1.5], shuttles: [[-7.5, 6.2]],
    sources: [src('cow1', 'milk', 4.6, -5.2, { plant: 'cow', roam: 2.4, every: 0.9 }), src('cow2', 'milk', -0.6, -5.4, { plant: 'cow', roam: 2.4, needs: 'cow2' })],
    makers: [maker('cheeser', { milk: 2 }, 'cheese', -5.8, -4, { needs: 'cheeser' })],
    shelves: [shelf('s1', 'milk', 5.6, -0.6), shelf('s2', 'cheese', -5.8, 0, { needs: 'cheeser' }), shelf('s3', 'milk', 2, -0.6, { needs: 'shelf' })],
    tills: [till('t1', 1.5, 3.6), till('t2', 6, 3.6, { robot: true, needs: 'cashier' })],
    pads: [pad('cheeser', 30, -5.8, -4, '🧀', 'ماكينة الجبنة', 'Cheese machine'), pad('cow2', 50, -0.6, -2.8, '🐄', 'بقرة تانية', 'Second cow'), pad('shelf', 55, 2, -0.6, '🧺', 'رف جديد', 'New shelf'), ROBOT(100, 6, 3.6), DRONE(120, -2.4, -1)],
  },
  {
    key: 'mars', ar: 'صوبة المريخ', en: 'Mars Greenhouse', goal: 31, every: 6.1, twist: 'dust',
    hint: { ar: 'عاصفة رملية! امسح الرف المترّب عشان الزباين تشتري.', en: 'Dust storm! Wipe dusty shelves so shoppers can buy.' },
    start: [0, 2], shuttles: [[7.4, -6.6]],
    sources: [src('tom', 'tomato', -6.6, -3.5, { plant: 'vine' }), src('ber', 'berry', -6.6, 2, { plant: 'bed', needs: 'ber' })],
    makers: [maker('juicer', { berry: 2 }, 'juice', -2.6, -6, { needs: 'juicer' })],
    shelves: [shelf('s1', 'tomato', -1.4, -1.8), shelf('s2', 'berry', 2.4, -1.8, { needs: 'ber' }), shelf('s3', 'juice', 2.4, -5.2, { needs: 'juicer' })],
    tills: [till('t1', 4, 3.4), till('t2', -1, 3.4, { robot: true, needs: 'cashier' })],
    pads: [pad('ber', 30, -6.6, 2, '🍓', 'حوض الفراولة', 'Strawberry bed'), pad('juicer', 55, -2.6, -6, '🧃', 'عصّارة', 'Juicer'), ROBOT(100, -1, 3.4), DRONE(130, 6, -2)],
  },
  {
    key: 'ice', ar: 'قرية التلج', en: 'Frost Village', goal: 31, every: 6.1, twist: 'ice',
    hint: { ar: 'الأرض بتزحلق! اعمل آيس كريم من اللبن والفراولة.', en: 'The floor is slippery! Make ice cream from milk and berries.' },
    start: [0, 2.5], shuttles: [[0, -7]],
    sources: [src('ml', 'milk', -6.4, -5, { plant: 'snowcow' }), src('br', 'berry', 6.4, -5, { plant: 'bush' }), src('co', 'cocoa', 6.8, 0.6, { plant: 'kettle', needs: 'co' })],
    makers: [maker('icer', { milk: 1, berry: 1 }, 'icecream', -2.6, -4, { needs: 'icer' })],
    shelves: [shelf('s1', 'milk', -6, 0.2), shelf('s2', 'icecream', -2.2, 0.2, { needs: 'icer' }), shelf('s3', 'berry', 1.8, -2.2), shelf('s4', 'cocoa', 3.4, 0.6, { needs: 'co' })],
    tills: [till('t1', 2, 4.4), till('t2', -4, 4.4, { robot: true, needs: 'cashier' })],
    pads: [pad('icer', 35, -2.6, -4, '🍦', 'ماكينة الآيس كريم', 'Ice cream maker'), pad('co', 60, 6.8, 0.6, '☕', 'غلاية الكاكاو', 'Cocoa kettle'), ROBOT(110, -4, 4.4), DRONE(140, 2.6, -4.8)],
  },
  {
    key: 'ocean', ar: 'سوق المحيط', en: 'Ocean Market', goal: 32, every: 6, twist: 'belt',
    hint: { ar: 'اركب السير المتحرك وهو يوصلك أسرع!', en: 'Ride the moving walkway, it carries you!' },
    start: [0, 2], shuttles: [[-7.4, 6.4]],
    belts: [{ x: 0, z: -3.4, w: 12, d: 1.3, vx: 2.6, vz: 0 }, { x: 0, z: 6.6, w: 10, d: 1.2, vx: -2.6, vz: 0 }],
    sources: [src('coco', 'coconut', -7, -6, { plant: 'palm' }), src('kp', 'kelp', 6.8, -6, { plant: 'kelp' })],
    makers: [maker('fryer', { kelp: 2 }, 'chips', 2.6, -6, { needs: 'fryer' })],
    shelves: [shelf('s1', 'coconut', -5.4, -0.8), shelf('s2', 'kelp', -1.8, -0.8), shelf('s3', 'chips', 1.8, -0.8, { needs: 'fryer' }), shelf('s4', 'coconut', 5.4, -0.8, { needs: 'shelf' })],
    tills: [till('t1', 2, 2.8), till('t2', -4, 2.8, { robot: true, needs: 'cashier' })],
    pads: [pad('fryer', 35, 2.6, -6, '🍘', 'قلّاية الشيبس', 'Crisp fryer'), pad('shelf', 55, 5.4, -0.8, '🧺', 'رف جديد', 'New shelf'), ROBOT(110, -4, 2.8), DRONE(140, -2.5, -6)],
  },
  {
    key: 'jungle', ar: 'غابة الكوكب الأخضر', en: 'Green Jungle', goal: 32, every: 6, twist: 'thief',
    hint: { ar: 'زغلول الشقي بيلطش من الرف! قرّب منه يهرب ويقع منه نجوم.', en: 'Cheeky Zaghloul snatches snacks! Walk up and it drops stars.' },
    start: [0, 1], shuttles: [[7.4, 6.4], [-7.4, 6.4]],
    sources: [src('ban', 'banana', -7, -5.6, { plant: 'banana' }), src('hon', 'honey', 7, -5.6, { plant: 'hive', needs: 'hon' })],
    makers: [maker('blend', { banana: 1, honey: 1 }, 'smoothie', 0, -6.2, { needs: 'blend' })],
    shelves: [shelf('s1', 'banana', -3.4, -2.4), shelf('s2', 'honey', 3.4, -2.4, { needs: 'hon' }), shelf('s3', 'smoothie', 0, -1.2, { needs: 'blend' }), shelf('s4', 'banana', -6.6, -0.6, { needs: 'shelf' })],
    tills: [till('t1', 3, 2.8), till('t2', -3.6, 3.2, { robot: true, needs: 'cashier' })],
    pads: [pad('hon', 30, 7, -5.6, '🍯', 'خلية العسل', 'Honey hive'), pad('blend', 60, 0, -6.2, '🥤', 'خلاط السموزي', 'Smoothie blender'), pad('shelf', 55, -6.6, -0.6, '🧺', 'رف جديد', 'New shelf'), ROBOT(120, -3.6, 3.2), DRONE(140, 6.8, -0.8)],
  },
  {
    key: 'crystal', ar: 'كهف البلور', en: 'Crystal Cave', goal: 30, every: 6.3, twist: 'power',
    hint: { ar: 'النور بيضعف! خد بطارية وحطها في المولّد.', en: 'The power runs low! Carry a battery to the generator.' },
    start: [0, 1.5], shuttles: [[-7.6, 5.8]],
    generator: [6.8, 2.2], cells: [6.8, -6],
    sources: [src('mush', 'mushroom', -7, -4.6, { plant: 'mush' }), src('cry', 'crystal', -2, -6.4, { plant: 'crystals' })],
    makers: [maker('candyM', { crystal: 2 }, 'candy', 2.6, -5.4, { needs: 'candyM' })],
    shelves: [shelf('s1', 'mushroom', -4.6, -0.8), shelf('s2', 'crystal', -0.8, -2.4), shelf('s3', 'candy', 2.8, -1, { needs: 'candyM' }), shelf('s4', 'mushroom', -6.8, 2, { needs: 'shelf' })],
    tills: [till('t1', 1, 3.4), till('t2', -3.8, 4.4, { robot: true, needs: 'cashier' })],
    pads: [pad('candyM', 35, 2.6, -5.4, '🍬', 'ماكينة الحلوى', 'Candy machine'), pad('shelf', 55, -6.8, 2, '🧺', 'رف جديد', 'New shelf'), ROBOT(110, -3.8, 4.4), DRONE(140, 5, -2.6)],
  },
  {
    key: 'toys', ar: 'مصنع الألعاب', en: 'Toy Factory', goal: 28, every: 6.8,
    hint: { ar: 'تروس + ألوان = روبوت لعبة! ركّب واملا الرف.', en: 'Gears + paint = a toy robot! Build them and fill the shelf.' },
    start: [0, 1.5], shuttles: [[7.4, 6.4]],
    sources: [src('gr', 'gear', -7, -6, { plant: 'gearbin', every: 0.8 }), src('pt', 'paint', -7, -1.6, { plant: 'paintbin', every: 0.8 }), src('bl', 'ball', 7, -5.6, { plant: 'ballbin', needs: 'bl' })],
    makers: [maker('asm', { gear: 1, paint: 1 }, 'toy', -2.6, -4, { time: 2.2 }), maker('asm2', { gear: 1, paint: 1 }, 'toy', 1.4, -6, { needs: 'asm2', time: 2.2 })],
    shelves: [shelf('s1', 'toy', 2, -1.4), shelf('s2', 'gear', -3.4, 0.4), shelf('s3', 'ball', 5.8, -1.4, { needs: 'bl' }), shelf('s4', 'toy', -0.4, -1.4, { needs: 'shelf' })],
    tills: [till('t1', 2.6, 3.2), till('t2', -3.6, 4, { robot: true, needs: 'cashier' })],
    pads: [pad('bl', 30, 7, -5.6, '⚽', 'صندوق الكور', 'Ball bin'), pad('shelf', 55, -0.4, -1.4, '🧺', 'رف جديد', 'New shelf'), pad('asm2', 80, 1.4, -6, '🔧', 'خط تجميع تاني', 'Second assembly line'), ROBOT(120, -3.6, 4), DRONE(150, 5, 1)],
  },
  {
    key: 'cloud', ar: 'مدينة السحاب', en: 'Cloud City', goal: 30, every: 6.4, twist: 'warp',
    hint: { ar: 'اقف على دايرة النقل تطير للجزيرة التانية!', en: 'Step on a warp circle to hop between the islands!' },
    start: [0, 3], shuttles: [[-7.6, 6.4]],
    walls: [[-10, -2.7, 10, -1.5]], warps: [[[6.6, -0.2], [6.6, -3.9]], [[-6.6, -0.2], [-6.6, -3.9]]],
    sources: [src('fl', 'fluff', -3.4, -6.6, { plant: 'puff' }), src('pr', 'pear', 3.4, -6.6, { plant: 'rainbow' })],
    makers: [maker('spin', { fluff: 2 }, 'floss', 0, -5.2, { needs: 'spin' })],
    shelves: [shelf('s1', 'pear', -2.8, 0.4), shelf('s2', 'fluff', 0.8, 0.4), shelf('s3', 'floss', 4, 0.4, { needs: 'spin' }), shelf('s4', 'pear', -5.6, 1.6, { needs: 'shelf' })],
    tills: [till('t1', 2.4, 4.4), till('t2', -3.6, 4.4, { robot: true, needs: 'cashier' })],
    pads: [pad('spin', 35, 0, -5.2, '🍭', 'ماكينة غزل البنات', 'Floss spinner'), pad('shelf', 55, -5.6, 1.6, '🧺', 'رف جديد', 'New shelf'), ROBOT(120, -3.6, 4.4), DRONE(140, 7, 2.6)],
  },
  {
    key: 'party', ar: 'حفلة السديم', en: 'Nebula Party', goal: 36, every: 5.6, twist: 'rush',
    hint: { ar: 'لما الحفلة تولّع، الزباين تيجي كتير والنجوم بالدوبل!', en: 'When the party starts, many guests come and stars double!' },
    start: [0, 2], shuttles: [[-7.6, -6.4], [7.6, -6.4]],
    sources: [src('bal', 'balloon', -5, -6, { plant: 'pump' }), src('pp', 'paper', 0, -6.4, { plant: 'paperbin' }), src('mel', 'melon', 5, -6, { plant: 'melons', needs: 'mel' })],
    makers: [maker('hatter', { paper: 2 }, 'hat', -2.4, -3, { needs: 'hatter' })],
    shelves: [shelf('s1', 'balloon', -6.4, -1), shelf('s2', 'hat', -2.6, 0.2, { needs: 'hatter' }), shelf('s3', 'paper', 1.2, -2.4), shelf('s4', 'melon', 5.4, -1, { needs: 'mel' })],
    tills: [till('t1', 2.6, 3.2), till('t2', -3.4, 3.8, { robot: true, needs: 'cashier' })],
    pads: [pad('hatter', 35, -2.4, -3, '🥳', 'ماكينة الطراطير', 'Hat maker'), pad('mel', 60, 5, -6, '🍉', 'غيط البطيخ', 'Melon patch'), ROBOT(110, -3.4, 3.8), DRONE(140, 6.6, 3)],
  },
  {
    key: 'volcano', ar: 'قمر البركان', en: 'Lava Moon', goal: 31, every: 6.2, twist: 'meteor',
    hint: { ar: 'عدّي على الكباري، ولمّ نجوم الشهب اللي بتنزل!', en: 'Cross on the bridges and grab the falling star stones!' },
    start: [0, 2], shuttles: [[7.6, 6.4]],
    walls: [[-10, -3.4, -6.2, -2.2], [-3.8, -3.4, 3.8, -2.2], [6.2, -3.4, 10, -2.2]],
    sources: [src('crn', 'corn', -6, -6, { plant: 'corn' }), src('mel', 'melon', 6, -6, { plant: 'melons', needs: 'mel' })],
    makers: [maker('popper', { corn: 2 }, 'popcorn', 0, -5.4, { needs: 'popper' })],
    shelves: [shelf('s1', 'corn', -5, 0), shelf('s2', 'popcorn', -1.4, 0, { needs: 'popper' }), shelf('s3', 'melon', 5, 0, { needs: 'mel' }), shelf('s4', 'corn', 1.8, 0, { needs: 'shelf' })],
    tills: [till('t1', 2.4, 3.6), till('t2', -3.4, 3.6, { robot: true, needs: 'cashier' })],
    pads: [pad('popper', 35, 0, -5.4, '🍿', 'ماكينة الفشار', 'Popcorn machine'), pad('mel', 55, 6, -6, '🍉', 'غيط البطيخ', 'Melon patch'), pad('shelf', 60, 1.8, 0, '🧺', 'رف جديد', 'New shelf'), ROBOT(120, -3.4, 3.6), DRONE(150, -6.8, 2.8)],
  },
  {
    key: 'mall', ar: 'المول المجرّي', en: 'Galaxy Mall', goal: 34, every: 5.8, twist: 'delivery',
    hint: { ar: 'حمّل طلبية الصاروخ وخدّم الزباين: أكبر متجر في المجرة!', en: 'Load the delivery rocket and serve shoppers: the biggest store!' },
    start: [0, 1.5], shuttles: [[-7.6, 6.4], [7.6, 6.4]],
    rocket: [7, -1], deliveries: 3,
    sources: [src('ap', 'apple', -7, -6, { plant: 'tree' }), src('ml', 'milk', -3.4, -6.4, { plant: 'cow', needs: 'ml' }), src('crn', 'corn', 7, -6, { plant: 'corn', needs: 'popper' })],
    makers: [maker('popper', { corn: 2 }, 'popcorn', 3.4, -5.8, { needs: 'popper' }), maker('cheeser', { milk: 2 }, 'cheese', 0, -4.4, { needs: 'cheeser' })],
    shelves: [shelf('s1', 'apple', -6, -0.8), shelf('s2', 'milk', -2.6, -0.8, { needs: 'ml' }), shelf('s3', 'cheese', 0.8, -0.8, { needs: 'cheeser' }), shelf('s4', 'popcorn', 4, -1.4, { needs: 'popper' })],
    tills: [till('t1', 2, 3), till('t2', -3.8, 3.4, { robot: true, needs: 'cashier' })],
    pads: [pad('ml', 25, -3.4, -6.4, '🐄', 'مزرعة اللبن', 'Dairy corner'), pad('popper', 55, 3.4, -5.8, '🍿', 'ركن الفشار', 'Popcorn corner'), pad('cheeser', 70, 0, -4.4, '🧀', 'ركن الجبنة', 'Cheese corner'), ROBOT(120, -3.8, 3.4), DRONE(160, -7.4, 2.4)],
  },
];

for (const [i, l] of LEVELS.entries()) {
  l.n = i + 1;
  l.bounds = BOUNDS;
  l.makers ||= [];
  l.walls ||= [];
  l.belts ||= [];
  l.warps ||= [];
}
