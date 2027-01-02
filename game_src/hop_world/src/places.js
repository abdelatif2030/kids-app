// The Egyptian place behind each of the sixteen levels (names only; the levels themselves are unchanged).
export const PLACES = [
  { id: 'giza', look: 'hills', ground: 'hills', ico: '🔺', ar: 'أهرامات الجيزة وأبو الهول', en: 'Giza Pyramids & Sphinx', short: { ar: 'الأهرامات', en: 'Pyramids' } },
  { id: 'tut', look: 'hall', ground: 'temple', ico: '👑', ar: 'مقبرة توت عنخ آمون', en: 'Tomb of Tutankhamun', short: { ar: 'توت عنخ آمون', en: 'Tutankhamun' } },
  { id: 'saqqara', look: 'desert', ground: 'desert', ico: '🪜', ar: 'هرم سقارة المدرّج', en: 'Saqqara Step Pyramid', short: { ar: 'هرم سقارة', en: 'Saqqara' } },
  { id: 'catherine', look: 'snow', ground: 'temple', ico: '⛰️', ar: 'دير سانت كاترين', en: 'St Catherine Monastery', short: { ar: 'سانت كاترين', en: 'St Catherine' } },
  { id: 'dam', look: 'nile', ground: 'nile', ico: '🌊', ar: 'السد العالي', en: 'The High Dam', short: { ar: 'السد العالي', en: 'High Dam' } },
  { id: 'abusimbel', look: 'temple', ground: 'temple', ico: '🗿', ar: 'رمسيس الثاني في أبو سمبل', en: 'Ramses II at Abu Simbel', short: { ar: 'أبو سمبل', en: 'Abu Simbel' } },
  { id: 'qaitbay', look: 'shore', ground: 'shore', ico: '🏰', ar: 'قلعة قايتباي', en: 'Qaitbay Citadel', short: { ar: 'قلعة قايتباي', en: 'Qaitbay' } },
  { id: 'siwa', look: 'oasis', ground: 'oasis', ico: '🌴', ar: 'واحة سيوة', en: 'Siwa Oasis', short: { ar: 'واحة سيوة', en: 'Siwa Oasis' } },
  { id: 'valley', look: 'nile', ground: 'nile', ico: '⛵', ar: 'وادي النيل وتمثالا ممنون', en: 'Nile Valley & Memnon', short: { ar: 'وادي النيل', en: 'Nile Valley' } },
  { id: 'treasure', look: 'hall', ground: 'temple', ico: '💰', ar: 'كنز الفرعون الذهبي', en: 'The Golden Treasure', short: { ar: 'الكنز الذهبي', en: 'Treasure' } },
  { id: 'white', look: 'desert', ground: 'desert', ico: '🐪', ar: 'الصحراء البيضاء', en: 'The White Desert', short: { ar: 'الصحرا البيضا', en: 'White Desert' } },
  { id: 'citadel', look: 'temple', ground: 'desert', ico: '🕌', ar: 'قلعة صلاح الدين', en: 'Saladin Citadel', short: { ar: 'قلعة القاهرة', en: 'Citadel' } },
  { id: 'philae', look: 'nile', ground: 'nile', ico: '🏝️', ar: 'معبد فيلة', en: 'Philae Temple', short: { ar: 'معبد فيلة', en: 'Philae' } },
  { id: 'karnak', look: 'temple', ground: 'temple', ico: '🏛️', ar: 'معبد الكرنك', en: 'Karnak Temple', short: { ar: 'معبد الكرنك', en: 'Karnak' } },
  { id: 'suez', look: 'shore', ground: 'shore', ico: '🚢', ar: 'قناة السويس', en: 'The Suez Canal', short: { ar: 'قناة السويس', en: 'Suez Canal' } },
  { id: 'edfu', look: 'oasis', ground: 'oasis', ico: '🦅', ar: 'معبد إدفو', en: 'Edfu Temple', short: { ar: 'معبد إدفو', en: 'Edfu' } },
];
export const placeName = (level, lang) => (PLACES[level] || PLACES[0])[lang === 'en' ? 'en' : 'ar'];
/** The short name written on a level card. */
export const shortName = (level, lang) => (PLACES[level] || PLACES[0]).short[lang === 'en' ? 'en' : 'ar'];
