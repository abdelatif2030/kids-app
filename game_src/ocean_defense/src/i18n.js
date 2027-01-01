const S = {
  title: ['قلعة مرجان البحر الأحمر', 'Red Sea Reef Fort'],
  hero: ['مرجان سمكة المهرج بيحرس قلعة الشعاب', 'Marjan the clownfish guards the reef fort'],
  level: ['المرحلة', 'Level'],
  wave: ['الموجة', 'Wave'],
  locked: ['اكسب المرحلة اللي قبلها', 'Win the level before'],
  play: ['يلا ندافع!', "Let's defend!"],
  shop: ['دكان الشعاب', 'Reef shop'],
  album: ['دليل الشعاب', 'Reef guide'],
  albumSub: ['كل شعبة ليها سرّ — اكسبها عشان تعرفه!', 'Every reef hides a secret — win it to learn it!'],
  lockedFact: ['لسه سرّ! اكسب الشعبة دي عشان تعرف حكايتها', 'Still a secret! Win this reef to learn its story'],
  listen: ['اسمع الحكاية', 'Hear the fact'],
  exit: ['خروج', 'Exit'],
  back: ['رجوع', 'Back'],
  paused: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Continue'],
  menu: ['القائمة', 'Menu'],
  restart: ['من الأول', 'Restart'],
  blast: ['فقاعة عملاقة', 'Giant bubble blast'],
  blastWait: ['لسه بتتملي — اضرب سمك أكتر', 'Still filling: pop more fish'],
  combo: ['برافو', 'Combo'],
  crack: ['طقّ!', 'Crack!'],
  clam: ['🦪 المحارة الدهبي ظهرت!', '🦪 The golden clam!'],
  pearls: ['لؤلؤ! ✨', 'Pearls! ✨'],
  dolphin: ['🐬 الدولفين جاي يساعدك!', '🐬 Here comes the dolphin!'],
  rocks: ['🪨 صخور جديدة وقعت!', '🪨 New boulders!'],
  flow: ['🌊 التيار غيّر اتجاهه!', '🌊 The current turned!'],
  tide: ['🌊 المدّ طلع!', '🌊 The tide is up!'],
  shield: ['🛡️ بيستخبّى! استنى شوية', '🛡️ Hiding! Wait a moment'],
  charging: ['⚠️ القرش هيهجم! اضربه', '⚠️ He is charging! Shoot him'],
  aim: ['👆 اسحب عشان تصوّب', '👆 Drag to aim'],
  levelUp: ['كبرت! اختار قوة', 'Level up! Pick a power'],
  boss: ['وصل للتحدي!', 'is here for the challenge!'],
  wallHurt: ['السور اتخبط! صلّحه لما تكبر', 'The wall was hit! Repair it when you level up'],
  win_m: ['شطوووووور! القلعة في أمان 🎉', 'Well done! The fortress is safe 🎉'],
  win_f: ['شطووووورة! القلعة في أمان 🎉', 'Well done! The fortress is safe 🎉'],
  lose_m: ['ولا يهمك! جرّب تاني 💪', 'No worries! Try again 💪'],
  lose_f: ['ولا يهمك! جرّبي تاني 💪', 'No worries! Try again 💪'],
  next: ['المرحلة الجاية', 'Next level'],
  again: ['تاني', 'Again'],
  kills: ['سمكة', 'fish'],
  max: ['الأقصى', 'Max'],
  needMore: ['محتاج أصداف أكتر — دافع واجمع!', 'Need more shells — defend and collect!'],
  bought: ['اتركّب!', 'Done!'],
  loading: ['بنجهّز الشعاب...', 'Getting the reef ready...'],
  noWebgl: ['الجهاز ده مش بيشغّل اللعبة ثلاثية الأبعاد.', 'This device cannot run the 3D game.'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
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
export const name = (o) => (lang === 'en' ? o.en : o.ar);
