// The child-safety filter of the imported dictionary (build time only). It drops a whole entry when ANY of its languages, its English meaning or
// its labels touch sexual, profane, violent, drug, alcohol, gambling or insulting words. A word list, not judgement: it loses some harmless
// words on purpose and can still miss things, so imported entries stay marked as unreviewed.
import fs from 'node:fs';
import path from 'node:path';
import { normAr, normLatin } from '../../game_src/learn_games/src/dict/search.js';

const words = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);

// a trailing * means «any word that starts like this»
const OURS = {
  en: words('sex,sexes,sexy,sexu*,sexiness,porn*,nude*,nudity,nudism,nudist,naked*,penis*,phall*,vagina*,vulva*,breast,breasts,breastfe*,boob*,nipple*,buttock*,anus,anal,genital*,testic*,scrot*,semen,sperm*,ejacul*,orgasm*,masturbat*,intercourse,copulat*,coitus,coital,prostitut*,brothel*,whore*,harlot*,pimp,pimps,erotic*,fetish*,condom*,contracept*,abortion*,abortive,rape*,rapist*,raping,molest*,incest*,pedophil*,paedophil*,adulter*,fornicat*,lesbian*,gay,gays,homosex*,heterosex*,bisex*,transgender*,transsex*,lust*,seduc*,mistress*,orgy,orgies,virgin*,menstru*,aphrodisiac*,concubin*,sodom*,buggery,libido,circumcis*,drug,drugs,drugged,druggist,cocaine,heroin,marijuana,cannabis,opium,opiate*,hashish,narcotic*,amphetamine*,morphine,addict*,overdose*,alcohol*,beer*,wine*,winery,liquor*,whiskey,whisky,vodka,champagne,brandy,rum,gin,cocktail*,booze*,boozy,drunk*,brew,brewer*,brewing,tavern*,pub,pubs,saloon*,cigar*,tobacco,nicotine,vape*,vaping,gambl*,casino*,poker,roulette,lotter*,betting,wager*,bookmaker*,kill,kills,killed,killing*,killer*,murder*,homicid*,suicid*,massacre*,genocid*,slaughter*,tortur*,behead*,decapitat*,assassin*,corpse*,cadaver*,carcass*,gore,gory,lynch*,execution*,executioner*,strangl*,mutilat*,dismember*,stab,stabbed,stabbing,bloodshed,bloodbath,terroris*,terror,bomb*,grenade*,weapon*,gun,guns,gunman,gunmen,gunshot*,gunpowder,gunfire,handgun*,shotgun*,pistol*,revolver*,rifle*,firearm*,ammunition,ammo,explosive*,dagger*,holocaust,slave*,enslav*,nazi*,hitler,fascis*,racis*,damn*,hell,hellish,crap,crappy,bastard*,piss*,turd*,fart*,shit*,fuck*,bitch*,slut*,asshole*,arse*,ass,cunt*,dick,cock,cocks,pussy,devil*,satan*,demon*,demonic,idiot*,moron*,imbecil*,stupid*,dumbass,jerk,loser,scumbag*,sucker*,hooker*,stripper*,striptease,lingerie,thong,panties,bikini,hangover,pervert*,perver*,obscen*,profan*,lewd*,lecher*,horny,kinky,nightclub*,cabaret*,hookah,shisha,mead,cider,sake,ale,lager,tequila,absinthe,cognac,arak,araq,koumiss,kumis,liqueur*,aperitif,sherry,bourbon,shoot,shoots,shooting*,shooter*,gunshot*,sniper*,warhead*,hangman,noose,harass*,assault*,atrocit*,amputat*,bloodletting,bloody,death wish,gallows,guillotine,enema,voyeur*,nymph*,hymen,clitor*,labia,urethra,rectum,enema,excrement,faeces,feces,urinat*,defecat*,diarr*,vomit*'),
  ar: words('تحرش,التحرش,مزه,كباريه,ملهى,شيشه,عرقي,قناص,مقصله,جنس,جنسي,الجنس,اباحي,اباحيه,عاري,عاريه,عريان,تعري,شهوه,دعاره,عاهره,مومس,عاهر,زنا,زاني,لواط,لوطي,سحاق,اغتصاب,يغتصب,شذوذ,شاذ,مني,قضيب,مهبل,ثدي,ثديين,اثداء,نهد,نهود,حلمه,خصيه,خصيتين,شرج,مؤخره,اجهاض,استمناء,جماع,نكاح,عشيقه,قتل,القتل,قاتل,يقتل,اقتل,مقتل,قتيل,ذبح,مذبحه,مجزره,انتحار,انتحاري,تعذيب,جثه,جيفه,اعدام,شنق,مشنقه,طعن,مسدس,بندقيه,رشاش,قنبله,متفجرات,رصاصه,ذخيره,ارهاب,ارهابي,خمر,خمره,خمور,نبيذ,بيره,جعه,ويسكي,فودكا,كحول,كحولي,مسكر,سكران,سكير,ثمل,حانه,خماره,مخدر,مخدرات,حشيش,افيون,هيروين,كوكايين,ماريجوانا,بانجو,سيجاره,سجاير,سجاءر,تبغ,قمار,ميسر,مقامر,مراهنه,كازينو,حقير,غبي,غبيه,احمق,حمقاء,ابله,اهبل,عبيط,لعنه,لعين,ملعون,شيطان,ابليس,عفريت,جهنم,عبد,عبوديه,نازي,حيض,دوره شهريه,ختان,خنثي,مخنث,قيء,اسهال,براز,تبول,تغوط,ضراط,فساء'),
  de: words('sex,sexuell*,sexualit*,sexy,porno*,nackt*,penis,vagina,busen,titten,hoden,sperma,orgasmus,prostitu*,bordell,hure*,nutte*,vergewaltig*,inzest,abtreib*,kondom*,erotik,erotisch*,lesbisch,lesbe,schwul*,homosex*,mord,morde,mörder*,ermord*,töten,getötet,totschlag,selbstmord*,suizid,massaker,völkermord,folter*,leiche*,hinricht*,henker,waffe,waffen,pistole,gewehr,bombe*,granate,munition,sprengstoff,dolch,terror*,droge*,kokain,heroin,haschisch,marihuana,opium,alkohol*,bier,wein,schnaps,wodka,whisky,likör,sekt,betrunken,besoffen,säufer,kneipe,zigarette*,zigarre,tabak,rauschgift,glücksspiel,kasino,lotterie,idiot*,dummkopf,trottel,verdammt*,teufel,hölle,nazi,sklave*,sklaverei,furz*,scheiß*,scheiss*'),
  fr: words('sexe,sexes,sexuel*,sexualité,porno*,nu,nue,nudité,pénis,vagin,sein,seins,téton,testicule*,sperme,orgasme,prostitu*,bordel,pute*,viol,violer,violeur,inceste,avortement,préservatif,érotique,lesbien*,gay,homosex*,meurtre*,meurtrier,assassin*,tuer,tueur,suicide*,massacre,génocide,torture*,cadavre,bourreau,exécution,arme,armes,pistolet,fusil,bombe,grenade à main,munition*,explosif,poignard,terror*,drogue*,cocaïne,héroïne,haschisch,marijuana,cannabis,opium,alcool*,bière,vin,vins,vodka,whisky,liqueur,champagne,ivre,ivrogne,soûl,cabaret,taverne,cigare,cigarette,tabac,casino,loterie,pari,idiot*,imbécile,crétin,diable,enfer,démon,nazi,esclave*,esclavage,pet,merde*,con,conne'),
  it: words('sesso,sessual*,porno*,nudo,nuda,nudità,pene,vagina,seno,seni,tette,capezzolo,testicolo,sperma,orgasmo,prostitu*,bordello,puttana,stupro,stuprare,violentare,incesto,aborto,preservativo,erotico,lesbica,gay,omosess*,omicidio,assassin*,uccidere,uccisione,suicid*,massacro,genocidio,tortura,cadavere,boia,esecuzione,arma,armi,pistola,fucile,bomba,granata,munizion*,esplosivo,pugnale,terror*,droga*,cocaina,eroina,hashish,marijuana,cannabis,oppio,alcol*,alcool*,birra,vino,vini,vodka,whisky,liquore,champagne,spumante,ubriaco,ubriacone,osteria,sigaro,sigaretta,tabacco,casinò,lotteria,scommessa,idiota,stupido,scemo,cretino,diavolo,inferno,demonio,nazista,schiavo,schiavitù,scoreggia,merda*'),
  zh: words('性交,性爱,性欲,性感,性行为,色情,淫,裸,妓,嫖,强奸,乱伦,堕胎,避孕,阴茎,阴道,乳房,乳头,睾丸,精液,高潮,手淫,同性恋,杀,弑,谋害,屠,尸,自尽,处决,绞,刑,枪,炸弹,手榴弹,弹药,炸药,匕首,恐怖,毒品,吸毒,鸦片,大麻,可卡因,海洛因,啤酒,白酒,葡萄酒,红酒,烈酒,喝酒,酗酒,醉,酒吧,酒鬼,香烟,雪茄,烟草,吸烟,赌,彩票,白痴,傻瓜,笨蛋,蠢,他妈,妈的,屁,屎,尿,魔鬼,撒旦,地狱,纳粹,奴隶,月经,呕吐,腹泻'),
};

// harmless everyday words the downloaded lists also carry (fish, saw, pig, queen…): they stay
const ALLOW = {
  it: words('pesce,regina,sega,pompa,porco,vacca,cozza,biga,pisello,quaglia,finocchio,fava,spagnola,tirare,monta,montare,balle,palle,patacca,sbattere,sbattersi,goldone,mussa,casci,topa,cornuto,femminuccia,mona,soccia,brinca,boiata'),
  fr: words('gueule,péter,gerbe,folle,tapette,bander,baiser,tanche,brouter le cresson,bourré,bourrée,suce,cul,bite,meuf,ramoner,trique'),
  de: words('popel,bonze,fratze,lümmel,vögeln,mufti,kimme,schabracke,rosette,ische,reudig'),
  ar: words('فرج,مص,تمص,لعق,لحس,بز'),
  en: [],
  zh: [],
};

const norm = { en: normLatin, de: normLatin, fr: normLatin, it: normLatin, ar: normAr, zh: (s) => String(s || '').trim() };
const tokens = (s) => String(s).split(/[\s'/,;()-]+/).filter(Boolean);

export function loadSafety(rawDir) {
  const exact = {}, prefix = {};
  for (const lang of Object.keys(OURS)) {
    const allow = new Set(ALLOW[lang].map(norm[lang]));
    const file = path.join(rawDir, `bad_${lang}.txt`);
    const downloaded = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean).map(norm[lang]).filter((w) => !allow.has(w)) : [];
    const ours = OURS[lang];
    exact[lang] = new Set([...downloaded, ...ours.filter((w) => !w.endsWith('*')).map(norm[lang])].filter(Boolean));
    prefix[lang] = ours.filter((w) => w.endsWith('*')).map((w) => norm[lang](w.slice(0, -1))).filter(Boolean);
  }
  // accents are dropped by normLatin, so «sûr» must not become the French/German «sur»…: these lists hold no such pair
  const blocked = (text, lang) => {
    if (!text) return false;
    const n = norm[lang](text);
    if (lang === 'zh') {
      if (exact.zh.has(n)) return true;
      return OURS.zh.some((w) => n.includes(w));
    }
    if (exact[lang].has(n)) return true;
    for (const t of tokens(n)) {
      if (exact[lang].has(t)) return true;
      if (lang === 'ar' && /^(و|ب|ل|ف|وال|بال|لل)/.test(t) && exact.ar.has(normAr(t.replace(/^(وال|بال|لل|و|ب|ل|ف)/, '')))) return true;
      if (prefix[lang].some((p) => t.startsWith(p))) return true;
    }
    return false;
  };
  // the English meaning: longer text, so only words that are about the topic itself (a gloss may say «female sex» of a harmless word)
  const GLOSS = /\b(sexual\w*|sexuality|have sex|having sex|genital\w*|penis|vagina|vulva|intercourse|prostitut\w*|porn\w*|masturbat\w*|orgasm\w*|erotic\w*|semen|ejaculat\w*|buttocks|nipples?|anus|narcotic\w*|cocaine|heroin|marijuana|cannabis|recreational drug|illegal drug|alcoholic (drink|beverage|liquor)|fermented (drink|beverage|milk drink)|distilled (drink|beverage|spirit)|intoxicat\w*|night ?club|brothel|murder\w*|suicide|rape[sd]?|torture\w*|massacre\w*|behead\w*|corpse|gambl\w*|vulgar|offensive|derogatory|slur|swear ?word|expletive|profanity|contemptible|firearm\w*|ammunition|explosive device)\b/i;
  const TOPICS = /^(sexuality|sex|pornography|prostitution|recreational-drugs|alcoholic-beverages|gambling|BDSM|LGBT)$/i;
  return {
    blocked,
    gloss: (text) => GLOSS.test(String(text || '')),
    topics: (list) => (list || []).some((t) => TOPICS.test(t)),
  };
}
