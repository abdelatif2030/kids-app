// The twelve shops. Pure data: what grows where, what each machine makes, the expansions of each shop, how many
// customers finish it. Every shop has its own place, products, customers and one new idea (see docs/PUMPKIN_PIE.md).
// Coordinates: x to the right, z towards the camera (south). Shop north, fields south.

/** The things that can be carried. */
export const ITEMS = {
  pumpkin: { ar: 'قرع', en: 'pumpkins', icon: '🎃' },
  pie: { ar: 'فطيرة قرع', en: 'pumpkin pie', icon: '🥧' },
  strawberry: { ar: 'فراولة', en: 'strawberries', icon: '🍓' },
  milk: { ar: 'لبن', en: 'milk', icon: '🥛' },
  shake: { ar: 'عصير فراولة باللبن', en: 'strawberry shake', icon: '🥤' },
  wheat: { ar: 'قمح', en: 'wheat', icon: '🌾' },
  flour: { ar: 'دقيق', en: 'flour', icon: '🫙' },
  bread: { ar: 'عيش', en: 'bread', icon: '🍞' },
  mango: { ar: 'مانجة', en: 'mangoes', icon: '🥭' },
  juice: { ar: 'عصير مانجة', en: 'mango juice', icon: '🧃' },
  melon: { ar: 'بطيخ', en: 'watermelons', icon: '🍉' },
  slice: { ar: 'بطيخ متلج', en: 'iced melon', icon: '🍧' },
  log: { ar: 'خشب', en: 'wood', icon: '🪵' },
  cocoa: { ar: 'كاكاو سخن', en: 'hot cocoa', icon: '☕' },
  egg: { ar: 'بيض', en: 'eggs', icon: '🥚' },
  cake: { ar: 'تورتة فراولة', en: 'strawberry cake', icon: '🍰' },
  date: { ar: 'بلح', en: 'dates', icon: '🌴' },
  maamoul: { ar: 'معمول', en: 'maamoul', icon: '🥮' },
  water: { ar: 'مية', en: 'water', icon: '💧' },
  honey: { ar: 'عسل', en: 'honey', icon: '🍯' },
  bun: { ar: 'فطيرة عسل', en: 'honey bun', icon: '🥐' },
  tomato: { ar: 'طماطم', en: 'tomatoes', icon: '🍅' },
  pizza: { ar: 'بيتزا', en: 'pizza', icon: '🍕' },
  cane: { ar: 'قصب', en: 'sugar cane', icon: '🎋' },
  lolly: { ar: 'مصاصة', en: 'lollipop', icon: '🍭' },
  gummy: { ar: 'جيلي', en: 'jelly candy', icon: '🍬' },
  cloud: { ar: 'قطن سحاب', en: 'cloud fluff', icon: '☁️' },
  floss: { ar: 'غزل البنات', en: 'candy floss', icon: '🍡' },
  rainbow: { ar: 'كيكة قوس قزح', en: 'rainbow cake', icon: '🌈' },
  moonberry: { ar: 'توت القمر', en: 'moon berries', icon: '🫐' },
  stardust: { ar: 'سكر النجوم', en: 'star sugar', icon: '✨' },
  donut: { ar: 'دونات المجرة', en: 'galaxy donut', icon: '🍩' },
};

export const PRICES = {
  pie: 3, shake: 5, bread: 5, juice: 4, slice: 5, cocoa: 4, cake: 7, maamoul: 5, bun: 7, pizza: 8, lolly: 5, gummy: 8, floss: 6, rainbow: 10, donut: 11,
};

// ---- where things stand (shared by all shops) ---------------------------------------------------------------------
export const SPOT = {
  A: { x: -6, z: -3.4, shelfDx: 2.4 }, B: { x: 6, z: -3.4, shelfDx: -2.4 },
  C: { x: -6.4, z: 2.2, shelfDx: 2.5 }, D: { x: 6.4, z: 2.2, shelfDx: -2.5 },
};
export const FIELD = { mid: { x: 0, z: 8.2 }, west: { x: -8, z: 8.2 }, east: { x: 8, z: 8.2 }, nw: { x: -8.6, z: 2.6 }, ne: { x: 8.6, z: 2.6 }, north: { x: 0, z: 3.4 } };

const src = (item, at, cols, rows, regrow = 6, needs = null) => ({ item, at, cols, rows, regrow, needs });
const mk = (id, spot, look, inp, out, time, needs = null, n = 1) => ({ id, spot, look, in: inp, out, time, needs, n });
const pad = (id, cost, icon, ar, en, extra = {}) => ({ id, cost, icon, ar, en, ...extra });
const basket = (cost, id = 'basket', cap = 4) => pad(id, cost, '🧺', cap > 4 ? 'سلة عملاقة' : 'سلة أكبر', cap > 4 ? 'Giant basket' : 'Bigger basket', { cap });

export const LEVELS = [
  // 1 ------------------------------------------------------------------------------------------------------------
  {
    id: 'pumpkin', ar: 'مزرعة القرع', en: 'Pumpkin Farm', icon: '🎃', theme: 'autumn', goal: 50, scale: 0.38,
    how: { ar: 'لمّ القرع، اخبزه فطاير، وبيعها', en: 'Pick pumpkins, bake pies, sell them' },
    customers: ['bear', 'fox', 'bunny', 'cat', 'raccoon', 'owl'],
    sources: [src('pumpkin', 'mid', 4, 3), src('pumpkin', 'west', 3, 4, 6, 'field2'), src('pumpkin', 'east', 3, 4, 6, 'field3')],
    machines: [mk('oven1', 'A', 'oven', { pumpkin: 1 }, 'pie', 2.4), mk('oven2', 'B', 'oven', { pumpkin: 1 }, 'pie', 2.4, 'oven2')],
    chute: { to: 'oven1', item: 'pumpkin', needs: 'chute' },
    pads: [
      basket(15), pad('field2', 30, '🎃', 'حقل قرع جديد', 'New pumpkin patch'), pad('chute', 40, '🛝', 'زحليقة القرع', 'Pumpkin chute', { at: [-2.9, 2] }),
      pad('oven2', 60, '🔥', 'فرن تاني', 'Second oven'), pad('waiter', 80, '🐻', 'دبدوب المساعد', 'Teddy the helper', { helper: { kind: 'bear', items: ['pie'] } }),
      pad('tables', 90, '🪑', 'ترابيزات للضيوف', 'Tables for guests', { tip: 1 }), pad('farmer', 110, '🐰', 'أرنوب الفلاح', 'Bunny the farmer', { helper: { kind: 'bunny', items: ['pumpkin'], hat: 0xe8c45a } }),
      pad('field3', 130, '🎃', 'حقل كبير', 'Big pumpkin patch'), basket(120, 'basket2', 6), pad('lights', 160, '🏮', 'زينة الخريف', 'Autumn lights', { deco: true }),
    ],
  },
  // 2 ------------------------------------------------------------------------------------------------------------
  {
    id: 'strawberry', ar: 'حديقة الفراولة', en: 'Strawberry Garden', icon: '🍓', theme: 'spring', goal: 36, scale: 0.22,
    how: { ar: 'فراولة + لبن من البقرة = عصير', en: 'Strawberries + cow milk = shake' },
    customers: ['bunny', 'cat', 'panda', 'deer', 'mouse', 'frog'],
    sources: [src('strawberry', 'mid', 4, 3, 5), src('milk', 'nw', 2, 2, 8), src('strawberry', 'east', 3, 3, 5, 'field2'), src('milk', 'west', 2, 2, 8, 'cows')],
    machines: [mk('mix1', 'B', 'mixer', { strawberry: 1, milk: 1 }, 'shake', 2.8), mk('mix2', 'A', 'mixer', { strawberry: 1, milk: 1 }, 'shake', 2.8, 'mix2')],
    pads: [
      basket(30), pad('field2', 50, '🍓', 'أحواض فراولة', 'More strawberries'), pad('cows', 70, '🐄', 'بقرتين كمان', 'Two more cows'),
      pad('mix2', 100, '🌀', 'خلاط تاني', 'Second mixer'), pad('sprinkler', 110, '⛲', 'رشاش المية', 'Sprinkler: grows faster', { grow: 0.6 }),
      pad('waiter', 130, '🐼', 'باندا المساعد', 'Panda the helper', { helper: { kind: 'panda', items: ['shake'] } }),
      basket(150, 'basket2', 6), pad('tables', 160, '☂️', 'قعدة في الجنينة', 'Garden seats', { tip: 2 }),
      pad('lights', 180, '🌷', 'ورد وفوانيس', 'Flowers and lamps', { deco: true }),
    ],
  },
  // 3 ------------------------------------------------------------------------------------------------------------
  {
    id: 'mill', ar: 'طاحونة القمح', en: 'Wheat Windmill', icon: '🌾', theme: 'wheat', goal: 46, scale: 0.33,
    how: { ar: 'القمح يتطحن دقيق، والدقيق يتخبز عيش', en: 'Grind wheat into flour, bake flour into bread' },
    customers: ['sheep', 'bear', 'mouse', 'dog', 'fox', 'deer'],
    sources: [src('wheat', 'mid', 5, 3, 4.5), src('wheat', 'west', 3, 3, 4.5, 'field2'), src('wheat', 'east', 3, 3, 4.5, 'field3')],
    machines: [mk('mill', 'C', 'mill', { wheat: 1 }, 'flour', 1.8), mk('oven1', 'A', 'oven', { flour: 1 }, 'bread', 2.6), mk('oven2', 'B', 'oven', { flour: 1 }, 'bread', 2.6, 'oven2')],
    belts: [{ from: 'mill', to: ['oven1', 'oven2'], needs: 'belt' }],
    pads: [
      basket(30), pad('field2', 50, '🌾', 'غيط قمح', 'New wheat field'), pad('belt', 80, '➡️', 'سير الدقيق', 'Flour conveyor'),
      pad('oven2', 100, '🔥', 'فرن تاني', 'Second oven'), pad('farmer', 130, '🐑', 'خروف الحصاد', 'Harvest sheep', { helper: { kind: 'sheep', items: ['wheat'], hat: 0xe8c45a } }),
      pad('field3', 150, '🌾', 'غيط كبير', 'Big wheat field'), basket(160, 'basket2', 6),
      pad('waiter', 180, '🐶', 'بوبي المساعد', 'Puppy helper', { helper: { kind: 'dog', items: ['bread'] } }), pad('lights', 200, '🎏', 'زينة العيد', 'Festival flags', { deco: true }),
    ],
  },
  // 4 ------------------------------------------------------------------------------------------------------------
  {
    id: 'beach', ar: 'شاطئ العصير', en: 'Juice Beach', icon: '🏖️', theme: 'beach', goal: 40, scale: 0.31,
    how: { ar: 'مشروبين: كل زبون عايز حاجة', en: 'Two treats: each guest wants their own' },
    customers: ['crab', 'penguin', 'turtle', 'koala', 'frog', 'cat'],
    sources: [src('mango', 'mid', 4, 3, 6), src('melon', 'west', 3, 3, 7, 'melons'), src('mango', 'east', 3, 3, 6, 'field2')],
    machines: [mk('press', 'A', 'press', { mango: 1 }, 'juice', 2.2), mk('ice', 'B', 'ice', { melon: 1 }, 'slice', 2.4, 'melons'), mk('press2', 'D', 'press', { mango: 1 }, 'juice', 2.2, 'press2')],
    cart: { needs: 'cart', items: ['juice', 'slice'] },
    speeds: [{ x: 0, z: 2.4, w: 2.2, d: 5.4, needs: 'surf' }],
    pads: [
      basket(25), pad('melons', 45, '🍉', 'بطيخ وماكينة تلج', 'Melons and ice maker'), pad('surf', 60, '💨', 'ممر السرعة', 'Speed boardwalk'),
      pad('cart', 90, '🚚', 'عربية التوصيل', 'Delivery van'), pad('field2', 110, '🥭', 'شجر مانجة', 'More mango trees'),
      pad('press2', 130, '🧃', 'عصارة تانية', 'Second juicer'), pad('waiter', 150, '🐧', 'بطريق المساعد', 'Penguin helper', { helper: { kind: 'penguin', items: ['juice', 'slice'] } }),
      basket(160, 'basket2', 6), pad('lights', 200, '⛱️', 'شماسي ومراكب', 'Umbrellas and boats', { deco: true }),
    ],
  },
  // 5 ------------------------------------------------------------------------------------------------------------
  {
    id: 'snow', ar: 'قرية التلج', en: 'Snow Village', icon: '❄️', theme: 'snow', goal: 44, scale: 0.3,
    how: { ar: 'هات خشب ولبن: حطبة تعمل ٣ كوبايات', en: 'Wood and milk: one log warms three cups' },
    customers: ['penguin', 'bear', 'fox', 'panda', 'deer', 'owl'],
    sources: [src('milk', 'mid', 3, 3, 7), src('log', 'west', 2, 3, 8), src('milk', 'east', 3, 3, 7, 'cows'), src('log', 'ne', 2, 2, 8, 'wood')],
    machines: [mk('stove1', 'A', 'stove', { log: 1, milk: 3 }, 'cocoa', 4.2, null, 3), mk('stove2', 'B', 'stove', { log: 1, milk: 3 }, 'cocoa', 4.2, 'stove2', 3)],
    pads: [
      basket(30), pad('cows', 55, '🐄', 'مزرعة بقر', 'More cows'), pad('stove2', 85, '🔥', 'دفاية تانية', 'Second stove'),
      pad('wood', 100, '🪓', 'خشب زيادة', 'More wood'), pad('farmer', 120, '🦌', 'غزال الخشب', 'Wood deer', { helper: { kind: 'deer', items: ['log'], hat: 0xd83a3a } }),
      pad('waiter', 140, '🐧', 'بطريق المساعد', 'Penguin helper', { helper: { kind: 'penguin', items: ['cocoa'], hat: 0xd83a3a } }),
      basket(150, 'basket2', 6), pad('tables', 170, '🔥', 'قعدة حوالين النار', 'Campfire seats', { tip: 2 }),
      pad('lights', 200, '🎄', 'شجرة وأنوار', 'Tree and lights', { deco: true }),
    ],
  },
  // 6 ------------------------------------------------------------------------------------------------------------
  {
    id: 'cafe', ar: 'كافيه الجنينة', en: 'Garden Café', icon: '🍰', theme: 'cafe', goal: 30, scale: 0.22, service: true,
    how: { ar: 'الضيوف قاعدين: وصّل التورتة لحد الترابيزة', en: 'Guests sit down: carry the cake to their table' },
    customers: ['cat', 'dog', 'mouse', 'koala', 'bunny', 'lion'],
    sources: [src('egg', 'mid', 4, 2, 7), src('strawberry', 'west', 3, 3, 5), src('egg', 'east', 3, 3, 7, 'hens'), src('strawberry', 'ne', 2, 2, 5, 'field2')],
    machines: [mk('oven1', 'A', 'oven', { egg: 1, strawberry: 1 }, 'cake', 2.6), mk('oven2', 'B', 'oven', { egg: 1, strawberry: 1 }, 'cake', 2.6, 'oven2')],
    tables: [{ x: -1.8, z: -2.2 }, { x: 1.8, z: -2.2 }, { x: -10, z: -1.2, needs: 'table3' }, { x: 10, z: -1.2, needs: 'table4' }, { x: 0, z: 1.2, needs: 'table5' }],
    pads: [
      basket(30), pad('hens', 55, '🐔', 'عشش فراخ', 'Hen house'), pad('table3', 70, '🪑', 'ترابيزة كمان', 'One more table', { tables: true }),
      pad('oven2', 100, '🔥', 'فرن تاني', 'Second oven'), pad('table4', 120, '🪑', 'ترابيزة كمان', 'One more table'),
      pad('waiter', 140, '🦁', 'أسد الجرسون', 'Lion the waiter', { helper: { kind: 'lion', items: ['cake'] } }),
      pad('field2', 150, '🍓', 'فراولة زيادة', 'More strawberries'), basket(160, 'basket2', 6), pad('table5', 180, '☂️', 'ترابيزة الشمسية', 'Umbrella table'),
      pad('lights', 200, '🎈', 'بالونات ونافورة', 'Balloons and fountain', { deco: true }),
    ],
  },
  // 7 ------------------------------------------------------------------------------------------------------------
  {
    id: 'lantern', ar: 'سوق الفوانيس', en: 'Lantern Night Market', icon: '🏮', theme: 'lantern', goal: 40, scale: 0.27,
    how: { ar: 'معمول بالليل، واملا علب التوصيل', en: 'Night-time maamoul, and fill the gift van' },
    customers: ['camel', 'cat', 'fox', 'owl', 'mouse', 'lion'],
    sources: [src('date', 'mid', 4, 3, 6), src('wheat', 'west', 3, 3, 4.5), src('date', 'east', 3, 3, 6, 'field2'), src('wheat', 'nw', 2, 2, 4.5, 'field3')],
    machines: [mk('mill', 'D', 'mill', { wheat: 1 }, 'flour', 1.6), mk('oven1', 'A', 'oven', { flour: 1, date: 1 }, 'maamoul', 4, null, 2), mk('oven2', 'B', 'oven', { flour: 1, date: 1 }, 'maamoul', 4, 'oven2', 2)],
    cart: { needs: 'cart', items: ['maamoul'] },
    pads: [
      basket(30), pad('cart', 50, '🎁', 'عربية العلب', 'Gift van'), pad('field2', 80, '🌴', 'نخل كمان', 'More palms'),
      pad('oven2', 110, '🔥', 'فرن تاني', 'Second oven'), pad('field3', 120, '🌾', 'قمح زيادة', 'More wheat'),
      pad('farmer', 140, '🐪', 'جمّول المساعد', 'Camel helper', { helper: { kind: 'camel', items: ['date'] } }),
      basket(150, 'basket2', 6), pad('waiter', 170, '🐱', 'قطة البياعة', 'Cat seller', { helper: { kind: 'cat', items: ['maamoul'] } }),
      pad('lights', 210, '🎆', 'مدفع وألعاب نارية', 'Fireworks', { deco: true }),
    ],
  },
  // 8 ------------------------------------------------------------------------------------------------------------
  {
    id: 'honey', ar: 'غابة العسل', en: 'Honey Forest', icon: '🐝', theme: 'forest', goal: 34, scale: 0.23,
    how: { ar: 'اسقي الورد: النحل يعمل عسل أسرع', en: 'Water the flowers: the bees work faster' },
    customers: ['bear', 'frog', 'deer', 'owl', 'raccoon', 'panda'],
    sources: [src('honey', 'mid', 4, 2, 13), src('wheat', 'west', 3, 3, 4.5), src('honey', 'east', 3, 3, 13, 'hives'), src('water', 'ne', 2, 2, 1.5)],
    machines: [mk('mill', 'C', 'mill', { wheat: 1 }, 'flour', 1.6), mk('oven1', 'A', 'oven', { flour: 1, honey: 1 }, 'bun', 2.6), mk('oven2', 'B', 'oven', { flour: 1, honey: 1 }, 'bun', 2.6, 'oven2')],
    boost: { item: 'water', for: 'honey', x: 0, z: 3.2, secs: 30, factor: 0.3 },
    belts: [{ from: 'mill', to: ['oven1', 'oven2'], needs: 'belt' }],
    pads: [
      basket(30), pad('hives', 60, '🐝', 'خلايا نحل', 'More beehives'), pad('belt', 80, '➡️', 'سير الدقيق', 'Flour conveyor'),
      pad('oven2', 110, '🔥', 'فرن تاني', 'Second oven'), pad('farmer', 140, '🐸', 'ضفدع العسل', 'Frog helper', { helper: { kind: 'frog', items: ['honey'], hat: 0xe8c45a } }),
      basket(150, 'basket2', 6), pad('waiter', 170, '🐻', 'دبدوب المساعد', 'Teddy the helper', { helper: { kind: 'bear', items: ['bun'] } }),
      pad('tables', 180, '🪵', 'قعدة على الجذوع', 'Log seats', { tip: 2 }), pad('lights', 210, '🍄', 'فطر منوّر', 'Glowing mushrooms', { deco: true }),
    ],
  },
  // 9 ------------------------------------------------------------------------------------------------------------
  {
    id: 'rain', ar: 'بيتزا المطر', en: 'Rainy Day Pizza', icon: '🍕', theme: 'rain', goal: 30, scale: 0.22,
    how: { ar: 'سير يودّي البيتزا لوحدها وعربية توصيل', en: 'A belt carries the pizza; a scooter delivers' },
    customers: ['frog', 'dog', 'cat', 'turtle', 'mouse', 'penguin'],
    sources: [src('tomato', 'mid', 4, 3, 5), src('wheat', 'west', 3, 3, 4.5), src('tomato', 'east', 3, 3, 5, 'field2'), src('wheat', 'nw', 2, 2, 4.5, 'field3')],
    machines: [mk('mill', 'D', 'mill', { wheat: 1 }, 'flour', 1.6), mk('oven1', 'A', 'pizza', { flour: 1, tomato: 1 }, 'pizza', 2.8), mk('oven2', 'B', 'pizza', { flour: 1, tomato: 1 }, 'pizza', 2.8, 'oven2')],
    belts: [{ from: 'oven1', to: 'counter', needs: 'belt' }, { from: 'oven2', to: 'counter', needs: 'belt' }],
    cart: { needs: 'cart', items: ['pizza'] },
    pads: [
      basket(30), pad('belt', 60, '➡️', 'سير البيتزا', 'Pizza conveyor'), pad('field2', 80, '🍅', 'طماطم زيادة', 'More tomatoes'),
      pad('cart', 100, '🛵', 'سكوتر التوصيل', 'Delivery scooter'), pad('oven2', 130, '🔥', 'فرن تاني', 'Second oven'),
      pad('field3', 140, '🌾', 'قمح زيادة', 'More wheat'), basket(150, 'basket2', 6),
      pad('farmer', 170, '🐸', 'ضفدع الفلاح', 'Frog farmer', { helper: { kind: 'frog', items: ['tomato', 'wheat'], hat: 0x3a78c8 } }),
      pad('lights', 210, '🌈', 'قوس قزح', 'Rainbow', { deco: true }),
    ],
  },
  // 10 -----------------------------------------------------------------------------------------------------------
  {
    id: 'candy', ar: 'مصنع الحلوى', en: 'Candy Factory', icon: '🍭', theme: 'candy', goal: 44, scale: 0.33,
    how: { ar: 'حلوتين وممرات سرعة في المصنع', en: 'Two sweets and speed lanes in the factory' },
    customers: ['lion', 'elephant', 'bunny', 'panda', 'koala', 'mouse'],
    sources: [src('cane', 'mid', 5, 3, 5), src('strawberry', 'west', 3, 3, 5, 'berries'), src('cane', 'east', 3, 3, 5, 'field2')],
    machines: [mk('candy1', 'A', 'candy', { cane: 1 }, 'lolly', 2.2), mk('jelly', 'B', 'jelly', { cane: 1, strawberry: 1 }, 'gummy', 2.6, 'berries'), mk('candy2', 'D', 'candy', { cane: 1 }, 'lolly', 2.2, 'candy2')],
    speeds: [{ x: 0, z: 2.6, w: 2.2, d: 5.6, needs: 'lanes' }, { x: -6, z: 2.2, w: 6, d: 2, needs: 'lanes' }, { x: -8, z: 4.4, w: 2, d: 3, needs: 'lanes' }],
    belts: [{ from: 'candy1', to: 'counter', needs: 'belt' }],
    pads: [
      basket(30), pad('berries', 55, '🍓', 'ماكينة الجيلي', 'Jelly machine'), pad('lanes', 70, '💨', 'ممرات السرعة', 'Speed lanes'),
      pad('belt', 100, '➡️', 'سير المصاصات', 'Lollipop conveyor'), pad('field2', 120, '🎋', 'قصب زيادة', 'More sugar cane'),
      pad('farmer', 140, '🐘', 'فيل المصنع', 'Elephant helper', { helper: { kind: 'elephant', items: ['cane'] } }),
      pad('candy2', 160, '🍭', 'ماكينة تانية', 'Second candy machine'), basket(170, 'basket2', 6),
      pad('waiter', 190, '🐨', 'كوالا المساعد', 'Koala helper', { helper: { kind: 'koala', items: ['gummy', 'lolly'] } }),
      pad('lights', 220, '🎡', 'ساقية الملاهي', 'Ferris wheel', { deco: true }),
    ],
  },
  // 11 -----------------------------------------------------------------------------------------------------------
  {
    id: 'sky', ar: 'جزيرة السحاب', en: 'Cloud Island', icon: '☁️', theme: 'sky', goal: 34, scale: 0.26,
    how: { ar: 'اقفز في دوامة الهوا وروح في ثانية', en: 'Hop into the wind swirl and zoom across' },
    customers: ['owl', 'penguin', 'bunny', 'fox', 'cat', 'elephant'],
    sources: [src('cloud', 'mid', 4, 3, 5), src('strawberry', 'west', 3, 3, 5, 'berries'), src('cloud', 'east', 3, 3, 5, 'field2'), src('egg', 'nw', 2, 2, 6, 'berries')],
    machines: [mk('spin1', 'A', 'spinner', { cloud: 1 }, 'floss', 2.2), mk('bake', 'B', 'oven', { cloud: 1, egg: 1, strawberry: 1 }, 'rainbow', 2.8, 'berries'), mk('spin2', 'D', 'spinner', { cloud: 1 }, 'floss', 2.2, 'spin2')],
    warps: [{ a: { x: -11.2, z: 12 }, b: { x: -10.8, z: -0.4 }, needs: 'wind' }],
    cart: { needs: 'cart', items: ['floss', 'rainbow'] },
    pads: [
      basket(30), pad('wind', 50, '🌀', 'دوامة الهوا', 'Wind swirl'), pad('berries', 90, '🌈', 'فرن قوس قزح', 'Rainbow oven'),
      pad('field2', 110, '☁️', 'سحاب زيادة', 'More clouds'), pad('cart', 130, '🎈', 'منطاد التوصيل', 'Balloon delivery'),
      pad('spin2', 150, '🍡', 'ماكينة تانية', 'Second floss machine'), basket(160, 'basket2', 6),
      pad('farmer', 180, '🦉', 'بومة السحاب', 'Owl helper', { helper: { kind: 'owl', items: ['cloud'] } }),
      pad('waiter', 190, '🐘', 'فيلو المساعد', 'Elephant helper', { helper: { kind: 'elephant', items: ['floss', 'rainbow'] } }),
      pad('lights', 220, '🪁', 'طيارات ورق', 'Kites', { deco: true }),
    ],
  },
  // 12 -----------------------------------------------------------------------------------------------------------
  {
    id: 'space', ar: 'مخبز الفضا', en: 'Space Bakery', icon: '🚀', theme: 'space', goal: 28, scale: 0.24,
    how: { ar: 'المهمة الكبيرة: ٣ مكونات وصاروخ توصيل', en: 'The big mission: three ingredients and a rocket van' },
    customers: ['alien', 'astrocat', 'penguin', 'alien', 'panda', 'astrocat'],
    sources: [src('moonberry', 'mid', 4, 3, 5), src('stardust', 'west', 3, 3, 5), src('moonberry', 'east', 3, 3, 5, 'field2'), src('milk', 'nw', 2, 2, 7, 'milk'), src('stardust', 'north', 2, 2, 5, 'field3')],
    machines: [mk('rocket', 'A', 'rocket', { moonberry: 1, stardust: 1 }, 'donut', 2.8), mk('mix', 'B', 'mixer', { moonberry: 1, milk: 1, stardust: 1 }, 'shake', 2.6, 'milk'), mk('rocket2', 'D', 'rocket', { moonberry: 1, stardust: 1 }, 'donut', 2.8, 'rocket2')],
    warps: [{ a: { x: -11.2, z: 12 }, b: { x: -10.8, z: -0.4 }, needs: 'teleport' }],
    cart: { needs: 'cart', items: ['donut', 'shake'] },
    belts: [{ from: 'rocket', to: 'counter', needs: 'belt' }],
    pads: [
      basket(40), pad('teleport', 60, '🛸', 'باب الانتقال', 'Teleporter'), pad('milk', 100, '🥤', 'لبن القمر', 'Moon milk mixer'),
      pad('field2', 120, '🫐', 'توت زيادة', 'More moon berries'), pad('cart', 140, '🚀', 'صاروخ التوصيل', 'Rocket van'),
      pad('belt', 160, '➡️', 'سير فضائي', 'Space conveyor'), pad('rocket2', 180, '🔥', 'فرن صاروخ تاني', 'Second rocket oven'),
      basket(190, 'basket2', 6), pad('farmer', 200, '👽', 'زوزو الفضائي', 'Zozo the alien', { helper: { kind: 'alien', items: ['moonberry', 'stardust'] } }),
      pad('field3', 210, '✨', 'سكر نجوم زيادة', 'More star sugar'), pad('lights', 260, '🪐', 'كواكب منورة', 'Glowing planets', { deco: true }),
    ],
  },
];
