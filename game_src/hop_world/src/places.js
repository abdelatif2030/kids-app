// The Egyptian place behind each of the sixteen levels (names only; the levels themselves are unchanged).
export const PLACES = [
  { id: 'giza', look: 'hills', ground: 'hills', ico: '🔺', ar: 'أهرامات الجيزة وأبو الهول', en: 'Giza Pyramids & Sphinx' },
  { id: 'tut', look: 'hall', ground: 'temple', ico: '👑', ar: 'مقبرة توت عنخ آمون', en: 'Tomb of Tutankhamun' },
  { id: 'saqqara', look: 'desert', ground: 'desert', ico: '🪜', ar: 'هرم سقارة المدرّج', en: 'Saqqara Step Pyramid' },
  { id: 'catherine', look: 'snow', ground: 'temple', ico: '⛰️', ar: 'دير سانت كاترين', en: 'St Catherine Monastery' },
  { id: 'dam', look: 'nile', ground: 'nile', ico: '🌊', ar: 'السد العالي', en: 'The High Dam' },
  { id: 'abusimbel', look: 'temple', ground: 'temple', ico: '🗿', ar: 'رمسيس الثاني في أبو سمبل', en: 'Ramses II at Abu Simbel' },
  { id: 'qaitbay', look: 'shore', ground: 'shore', ico: '🏰', ar: 'قلعة قايتباي', en: 'Qaitbay Citadel' },
  { id: 'siwa', look: 'oasis', ground: 'oasis', ico: '🌴', ar: 'واحة سيوة', en: 'Siwa Oasis' },
  { id: 'valley', look: 'nile', ground: 'nile', ico: '⛵', ar: 'وادي النيل وتمثالا ممنون', en: 'Nile Valley & Memnon' },
  { id: 'treasure', look: 'hall', ground: 'temple', ico: '💰', ar: 'كنز الفرعون الذهبي', en: 'The Golden Treasure' },
  { id: 'white', look: 'desert', ground: 'desert', ico: '🐪', ar: 'الصحراء البيضاء', en: 'The White Desert' },
  { id: 'citadel', look: 'temple', ground: 'desert', ico: '🕌', ar: 'قلعة صلاح الدين', en: 'Saladin Citadel' },
  { id: 'philae', look: 'nile', ground: 'nile', ico: '🏝️', ar: 'معبد فيلة', en: 'Philae Temple' },
  { id: 'karnak', look: 'temple', ground: 'temple', ico: '🏛️', ar: 'معبد الكرنك', en: 'Karnak Temple' },
  { id: 'suez', look: 'shore', ground: 'shore', ico: '🚢', ar: 'قناة السويس', en: 'The Suez Canal' },
  { id: 'edfu', look: 'oasis', ground: 'oasis', ico: '🦅', ar: 'معبد إدفو', en: 'Edfu Temple' },
];
export const placeName = (level, lang) => (PLACES[level] || PLACES[0])[lang === 'en' ? 'en' : 'ar'];
