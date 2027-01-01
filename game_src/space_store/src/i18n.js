const S = {
  title: ['متجر الفضاء الذكي', 'Space Store Manager'],
  sub: ['١٢ محطة، وكل محطة ليها حكاية', '12 stations, each with its own twist'],
  play: ['يلا نشتغل!', 'Play now!'],
  exit: ['خروج', 'Exit'],
  back: ['رجوع', 'Back'],
  paused: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Continue'],
  again: ['من الأول', 'Start over'],
  menu: ['المحطات', 'Stations'],
  shed: ['المخزن', 'Upgrades'],
  suits: ['البدل', 'Suits'],
  max: ['على الآخر', 'Max'],
  nextSt: ['المحطة اللي بعدها', 'Next station'],
  drag: ['حط صباعك واسحب عشان تمشي', 'Touch and drag to walk'],
  served: ['زبون اتبسط', 'happy shoppers'],
  rockets: ['مكوك', 'rockets'],
  built: ['مبني', 'built'],
  full: ['إيدك مليانة!', 'Hands full!'],
  opened: ['اتفتح', 'New'],
  gems: ['جوهرة', 'gems'],
  oGrab: ['خد', 'Grab'],
  oStock: ['رصّ على الرف', 'Fill the shelf'],
  oFeed: ['حط في الماكينة', 'Feed the machine'],
  oServe: ['قف عند الكاشير وخدّم الزباين', 'Serve at the till'],
  oCoins: ['لمّ العملات النجمة', 'Collect the star coins'],
  oBuild: ['ابني', 'Build'],
  oWipe: ['امسح التراب من الرف', 'Wipe the dusty shelf'],
  oShoo: ['إمسك الحرامي الصغير!', 'Shoo the snatcher!'],
  oCharge: ['ركّب البطارية في المولد', 'Charge the generator'],
  oCell: ['هات بطارية', 'Fetch a power cell'],
  oStone: ['لمّ النجمة اللي وقعت', 'Catch the fallen star'],
  oLoad: ['حمّل المكوك', 'Load the rocket'],
  thief: ['حرامي صغير! 🐾', 'A snatcher! 🐾'],
  storm: ['عاصفة رملية! 🌪️', 'Dust storm! 🌪️'],
  rush: ['زحمة! الزباين كتير 🎉', 'Party rush! 🎉'],
  meteor: ['نجمة بتقع! 🌠', 'A falling star! 🌠'],
  rocket: ['المكوك وصل وعايز طلبية 🚀', 'The rocket wants an order 🚀'],
  launch: ['المكوك طار! 🚀', 'Lift off! 🚀'],
  lowpower: ['الكهربا قربت تخلص 🔋', 'Power is low 🔋'],
  golden: ['فاكهة دهبي! ✨', 'Golden one! ✨'],
  done_m: ['شطوووووور! المحطة بقت مية مية', 'Well done! The station is buzzing'],
  done_f: ['شطووووورة! المحطة بقت مية مية', 'Well done! The station is buzzing'],
  loading: ['المكوك جاي...', 'The shuttle is coming...'],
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
