const S = {
  title: ['رحلة الساحل', 'Coast Road Trip'],
  tagline: ['عربية رحلات · صحاب · صور', 'A camper van · friends · photos'],
  play: ['يلا نسافر', "Let's go"],
  garage: ['الجراج', 'Garage'],
  album: ['ألبوم الصور', 'Photo album'],
  levels: ['خريطة الرحلة', 'Trip map'],
  start: ['اتحرك', 'Drive'],
  exit: ['خروج', 'Exit'],
  back: ['رجوع', 'Back'],
  paused: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Resume'],
  restart: ['من الأول', 'Restart'],
  quit: ['ارجع للخريطة', 'Back to the map'],
  go: ['يلا بينا!', 'GO!'],
  kmh: ['كم/س', 'km/h'],
  brake: ['فرملة', 'Brake'],
  horn: ['كلاكس', 'Horn'],
  camera: ['صوّر', 'Photo'],
  metres: ['م', 'm'],
  side_r: ['يمين ➡️', 'Right ➡️'],
  side_l: ['⬅️ شمال', '⬅️ Left'],
  stopHere: ['✋ دوس فرملة هنا!', '✋ Brake here!'],
  friendAhead: ['{who} مستني على {side}', '{who} is waiting on the {side}'],
  deliverAhead: ['توصيلة على {side}', 'Delivery on the {side}'],
  right: ['اليمين', 'right'],
  left: ['الشمال', 'left'],
  boarded: ['{who}: شكرًا! يلا بينا', '{who}: Thank you! Let’s go'],
  delivered: ['وصلت التوصيلة! 🎉', 'Delivered! 🎉'],
  wrongSide: ['اسحب العربية ناحية المكان الأخضر', 'Slide the van onto the green spot'],
  missed: ['ولا يهمك، هتلاقيه قدام', 'No worries, they will be just ahead'],
  animals: ['استنى لما يعدّوا', 'Wait while they cross'],
  waiting: ['عربية مؤدبة 👏', 'A polite van 👏'],
  polite: ['برافو! هدّيت للحيوانات', 'Well done for slowing down'],
  perfect: ['صورة تحفة! ⭐', 'Perfect shot! ⭐'],
  nice: ['صورة حلوة!', 'Nice photo!'],
  noPhoto: ['استنى لما المنظر يقرّب', 'Wait for the view to come close'],
  greet: ['أهلًا! 👋', 'Hello! 👋'],
  bumpSoft: ['عدّيت المطب بالراحة 👍', 'Smooth over the bump 👍'],
  drop: ['حاجة وقعت! لمّها من الطريق', 'Something fell! Pick it up on the road'],
  gotBack: ['رجّعتها! 🙌', 'Got it back! 🙌'],
  melted: ['الآيس كريم ساح! خد واحد جديد', 'The ice cream melted! Here is a new one'],
  sand: ['رمل ناعم! امشي على أثر العجل', 'Soft sand! Follow the tyre tracks'],
  gust: ['هوا جامد! ظبّط الدركسيون 💨', 'A big gust! Keep steering 💨'],
  bridge: ['الكوبري بيتفتح للمركب ⛵', 'The bridge opens for a boat ⛵'],
  ferry: ['المعدية! دوس على النوارس تأكّلها 🐟', 'The ferry! Tap the gulls to feed them 🐟'],
  steer: ['👆 اسحب يمين وشمال عشان تسوق', '👆 Drag left and right to steer'],
  finished: ['وصلنا!', 'We made it!'],
  arrive: ['وصلنا!', 'Welcome!'],
  sArrive: ['وصلت', 'Arrived'],
  sCare: ['من غير ما تفوّت حد', 'Nobody missed'],
  sExtra: ['صور وعملات', 'Photos and coins'],
  coins: ['عملات', 'Coins'],
  friends: ['صحاب ووصلات', 'Stops made'],
  photos: ['صور', 'Photos'],
  greets: ['سلامات', 'Greetings'],
  cargo: ['الحمولة', 'Cargo'],
  reward: ['مكافأة الرحلة', 'Trip reward'],
  total: ['المجموع', 'Total'],
  next: ['الرحلة الجاية', 'Next trip'],
  selected: ['مختارة', 'Selected'],
  select: ['اختارها', 'Select'],
  buy: ['اشتري', 'Buy'],
  needCoins: ['محتاج {n} كمان', 'Need {n} more'],
  upgrades: ['تطويرات', 'Upgrades'],
  max: ['الأقصى', 'Max'],
  locked: ['خلّص الرحلة اللي قبلها', 'Finish the trip before'],
  bought: ['اتشترت!', 'Bought!'],
  albumHint: ['صوّر المناظر في الرحلة وهتتحفظ هنا', 'Photos you take on the road are kept here'],
  loading: ['بنجهّز العربية...', 'Packing the van...'],
  noWebgl: ['الجهاز ده مش بيشغّل اللعبة ثلاثية الأبعاد.', 'This device cannot run the 3D game.'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  win_m: ['شطوووووور! رحلة تحفة 🚐', 'Brilliant trip! 🚐'],
  win_f: ['شطووووورة! رحلة تحفة 🚐', 'Brilliant trip! 🚐'],
};

let lang = 'ar';
let girl = false;
export const setLang = (l) => { lang = l === 'en' ? 'en' : 'ar'; };
export const setGirl = (g) => { girl = !!g; };
export const getLang = () => lang;
export const t = (k, vars) => {
  const g = `${k}_${girl ? 'f' : 'm'}`;
  const key = S[g] ? g : k;
  let s = S[key] ? S[key][lang === 'en' ? 1 : 0] : k;
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
  return s;
};
export const num = (n) => (lang === 'en' ? String(n) : String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫'));
export const name = (o) => (lang === 'en' ? o.en : o.ar);
export const STRINGS = S;
