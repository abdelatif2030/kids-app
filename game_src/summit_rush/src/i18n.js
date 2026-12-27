const S = {
  title: ['قمة سانت كاترين', 'Catherine Summit'],
  tagline: ['اطلع للقمة!', 'Race to the top'],
  drag: ['اسحب عشان تجري', 'Drag to run'],
  course: ['السباق', 'Race'],
  c1: ['ثلج سانت كاترين', 'St Catherine Snow'],
  c2: ['قرية سانت كاترين', 'Catherine Village'],
  c3: ['وادي الأربعين', 'Wadi El-Arbaein'],
  c4: ['سانت كاترين تاني', 'Catherine Return'],
  c5: ['قمة جبل سانت كاترين', 'Mount Catherine Summit'],
  c6: ['سفح عباس باشا', 'Abbas Pasha Foothills'],
  c7: ['طريق القصر', 'The Palace Road'],
  c8: ['صخور عباس', 'Abbas Rocks'],
  c9: ['قمة عباس باشا', 'Abbas Pasha Summit'],
  c10: ['وادي الصفصاف', 'Willow Valley'],
  c11: ['ظل الصفصافة', 'Willow Shade'],
  c12: ['عيون الصفصاف', 'Willow Springs'],
  c13: ['قمة الصفصافة', 'Mount Safsafa Summit'],
  peak1: ['جبل سانت كاترين', 'Mount Catherine'],
  peak2: ['جبل عباس باشا', 'Abbas Pasha Mountain'],
  peak3: ['جبل الصفصافة', 'Mount Safsafa'],
  camp: ['المعسكر', 'Base Camp'],
  peaksDone: ['قمم خلّصتها', 'Peaks climbed'],
  sledsDone: ['نزلات بالمزلجة', 'Sled rides home'],
  gust: ['رياح الجبل! 💨', 'Mountain wind! 💨'],
  sled: ['النزول بالمزلجة! 🛷', 'Sled ride home! 🛷'],
  sledCrystals: ['كريستال النزول', 'Sled crystals'],
  locked: ['اوصل للقمة في اللي قبله', 'Finish the race before'],
  go: ['انطلق!', 'GO!'],
  dodge: ['تفادي حلو!', 'NICE DODGE!'],
  overtake: ['سبقته!', 'OVERTAKE!'],
  wipeout: ['وقعة!', 'WIPEOUT'],
  tailwind: ['رياح دافعة!', 'TAILWIND!'],
  shield: ['درع!', 'SHIELD!'],
  blocked: ['الدرع حماك!', 'SHIELD SAVED YOU!'],
  boost: ['دفعة!', 'BOOST!'],
  you: ['أنت', 'YOU'],
  p1: ['الأول', '1ST'],
  p2: ['التاني', '2ND'],
  p3: ['التالت', '3RD'],
  p4: ['الرابع', '4TH'],
  summit_m: ['وصلت للقمة! 🏔️', 'You reached the summit! 🏔️'],
  summit_f: ['وصلتي للقمة! 🏔️', 'You reached the summit! 🏔️'],
  place: ['المركز', 'Place'],
  score: ['النقط', 'Score'],
  crystals: ['الكريستال', 'Crystals'],
  best: ['أحسن مركز', 'Best place'],
  next: ['السباق الجاي', 'Next race'],
  again: ['تاني', 'Race again'],
  courses: ['السباقات', 'Races'],
  lanterns: ['أضاءت فوانيس القمة! 🏮', 'The summit lanterns are lit! 🏮'],
  win1_m: ['شطوووووور! الأول على القمة! 🥇', 'Champion! First to the top! 🥇'],
  win1_f: ['شطووووورة! الأولى على القمة! 🥇', 'Champion! First to the top! 🥇'],
  winN_m: ['برافو! وصلت للقمة! 🏔️', 'Bravo! You reached the summit! 🏔️'],
  winN_f: ['برافو! وصلتي للقمة! 🏔️', 'Bravo! You reached the summit! 🏔️'],
  easy: ['سهل', 'Easy'],
  exit: ['خروج', 'Exit'], resume: ['كمّل', 'Resume'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  loading: ['بنجهّز الجبل...', 'Getting the mountain ready...'],
};

let lang = 'ar';
let girl = false;
export const setLang = (l) => { lang = l === 'en' ? 'en' : 'ar'; };
export const setGirl = (g) => { girl = !!g; };
export const getLang = () => lang;
export const t = (k) => {
  const g = `${k}_${girl ? 'f' : 'm'}`;
  const key = S[g] ? g : k;
  return S[key] ? S[key][lang === 'en' ? 1 : 0] : k;
};
export const num = (n) => (lang === 'en' ? String(n) : String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]));
