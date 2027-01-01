const S = {
  title: ['مخبز اليقطين', 'Pumpkin Pie Maker'],
  play: ['يلا نخبز!', "Let's bake!"],
  girl: ['نور', 'Nour'],
  boy: ['آدم', 'Adam'],
  exit: ['خروج', 'Exit'],
  soundName: ['الصوت', 'Sound'],
  paused: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Continue'],
  again: ['من الأول', 'Start over'],
  menu: ['القائمة', 'Menu'],
  shop: ['دكان', 'Shop'],
  locked: ['خلّص الدكان اللي قبله الأول 🔑', 'Finish the shop before it first 🔑'],
  guests: ['زبون مبسوط', 'happy guests'],
  builds: ['حاجة تبنيها', 'things to build'],
  drag: ['حط صباعك واسحب عشان تمشي', 'touch and drag to walk'],
  max: ['السلة مليانة!', 'Basket full!'],
  hPick: ['لمّ من هنا', 'Pick here'],
  hMachine: ['ودّيها للماكينة', 'Take it to the machine'],
  hShelf: ['خد اللي استوى', 'Take what is ready'],
  hCounter: ['حطها على البنك', 'Put it on the counter'],
  hTable: ['ودّيها للترابيزة', 'Take it to the table'],
  hCart: ['حمّل عربية التوصيل', 'Load the delivery'],
  hWater: ['اسقي الورد للنحل', 'Water the flowers for the bees'],
  hBin: ['رجّعها في سلة المرتجع', 'Put it in the return basket'],
  hCash: ['لمّ الفلوس 🪙', 'Collect the coins 🪙'],
  hPad: ['قف على الدايرة وابني ✨', 'Stand on the circle and build ✨'],
  cart: ['طلبية كبيرة وصلت!', 'A big order is here!'],
  opened: ['اتفتح', 'New'],
  done_m: ['شطوووووور يا شيف! 🎉', 'Well done, chef! 🎉'],
  done_f: ['شطووووورة يا شيفة! 🎉', 'Well done, chef! 🎉'],
  allDone_m: ['خلّصت كل الدكاكين يا بطل! 🏆', 'You finished every shop! 🏆'],
  allDone_f: ['خلّصتي كل الدكاكين يا بطلة! 🏆', 'You finished every shop! 🏆'],
  served: ['زبون اتبسط', 'happy guests'],
  pies: ['أكلة اتعملت', 'treats made'],
  next: ['الدكان اللي بعده', 'Next shop'],
  keep: ['كمّل هنا', 'Stay here'],
  loading: ['بنسخّن الفرن...', 'Warming up the oven...'],
  noWebgl: ['الجهاز ده مش بيشغّل اللعبة ثلاثية الأبعاد.', 'This device cannot run the 3D game.'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
};

let lang = 'ar';
let girl = true;
export const setLang = (l) => { lang = l === 'en' ? 'en' : 'ar'; };
export const setChef = (kind) => { girl = kind !== 'boy'; };
export const getLang = () => lang;
export const t = (k) => {
  const key = S[`${k}_${girl ? 'f' : 'm'}`] ? `${k}_${girl ? 'f' : 'm'}` : k;
  return S[key] ? S[key][lang === 'en' ? 1 : 0] : k;
};
export const num = (n) => (lang === 'en' ? String(n) : String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]));
export const name = (o) => (lang === 'en' ? o.en : o.ar);
