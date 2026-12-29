// The dictionary's sentence bank (owner 2026-12-25: «all the sentences anyone might ask to translate, recorded and ready»).
//   node tools/dictionary/build_sentences.mjs
// = the hand-written everyday sentences (daily_sentences.txt) + safe templates filled with the words of sentence_slots.mjs, written to
// assets/games/learn_voice/dict_sentences.js. The dictionary loads that file only when a sentence is typed; it is not in the game bundle.
// Rows: [ar, en, de, fr, it, zh, also]. A language is left '' when a template is not sure to be right in it. Order = most common first.
import fs from 'node:fs';
import * as S from './sentence_slots.mjs';

const here = (p) => new URL(p, import.meta.url);
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const vowel = (w) => /^[aeiouàâéèêëîïôûœh]/i.test(w);

// ---- articles ------------------------------------------------------------------------------------------------------------------------
const deA = (w, g) => `${{ m: 'einen', f: 'eine', n: 'ein' }[g]} ${w}`;
const deThe = (w, g) => `${{ m: 'der', f: 'die', n: 'das' }[g]} ${w}`;
const deObj = (w, g) => `${{ m: 'den', f: 'die', n: 'das' }[g]} ${w}`;
const deDat = (w, g) => `${{ m: 'dem', f: 'der', n: 'dem' }[g]} ${w}`;
const deMy = (w, g) => `${g === 'f' ? 'meine' : 'mein'} ${w}`;
const deMyObj = (w, g) => `${{ m: 'meinen', f: 'meine', n: 'mein' }[g]} ${w}`;
const frA = (w, g) => `${g === 'f' ? 'une' : 'un'} ${w}`;
const frThe = (w, g) => (vowel(w) ? `l'${w}` : `${g === 'f' ? 'la' : 'le'} ${w}`);
const frMy = (w, g) => `${g === 'f' && !vowel(w) ? 'ma' : 'mon'} ${w}`;
const frOf = (w, g) => (vowel(w) ? `de l'${w}` : g === 'f' ? `de la ${w}` : `du ${w}`);
const itHard = (w) => /^(s[^aeiou]|z|gn|ps|y)/i.test(w);
const itV = (w) => /^[aeiouàèéìòù]/i.test(w);
const itA = (w, g) => (g === 'f' ? (itV(w) ? `un'${w}` : `una ${w}`) : itHard(w) ? `uno ${w}` : `un ${w}`);
const itThe = (w, g) => (itV(w) ? `l'${w}` : g === 'f' ? `la ${w}` : itHard(w) ? `lo ${w}` : `il ${w}`);
const itThePl = (w, g) => (g === 'f' ? `le ${w}` : itV(w) || itHard(w) ? `gli ${w}` : `i ${w}`);
const itMy = (w, g) => (g === 'f' ? `la mia ${w}` : `il mio ${w}`);
const itOf = (w, g) => (itV(w) ? `dell'${w}` : g === 'f' ? `della ${w}` : itHard(w) ? `dello ${w}` : `del ${w}`);

// ---- templates -----------------------------------------------------------------------------------------------------------------------
const out = [];
/** One family of sentences: [templates] × [list]; the order goes word by word, template by template, so that common ones come first. */
const groups = [];
const family = (list, ...templates) => {
  const g = [];
  for (const t of templates) for (const x of list) { const r = t(x); if (r) g.push(r); }
  groups.push(g);
};
const row = (ar, en, de, fr, it, zh, also = '') => [ar, en, de, fr, it, zh, also];

const enPl = (x) => x.num === 'd' && x.ent.endsWith('s'); // «the potatoes», not «the pasta»
const dePl = (x) => x.num === 'd' && x.det.startsWith('die ');
const likes = (x) => x.num === 'd' && x.itk.startsWith('le ') || x.num === 'k' || /^i /.test(x.itk);
family(S.FOODS,
  (x) => row(`أنا عاوز آكل ${x.a}`, `I want to eat ${x.ena}.`, `Ich möchte ${x.dea} essen.`, `Je veux manger ${x.fra}.`, `Voglio mangiare ${x.ita}.`, `我想吃${x.zha}。`),
  (x) => row(`ممكن آكل ${x.a}؟`, `Can I have ${x.ena}, please?`, `Kann ich bitte ${x.dea} haben?`, `Je peux avoir ${x.fra}, s'il te plaît ?`, `Posso avere ${x.ita}, per favore?`, `我可以要${x.zha}吗？`),
  (x) => row(`أنا بحب ${x.kind}`, `I like ${x.enk}.`, `Ich mag ${x.dek}.`, `J'aime ${x.frk}.`, `Mi ${likes(x) ? 'piacciono' : 'piace'} ${x.itk}.`, `我喜欢吃${x.zhk}。`),
  (x) => row(`مش بحب ${x.kind}`, `I don't like ${x.enk}.`, `Ich mag ${x.dek} nicht.`, `Je n'aime pas ${x.frk}.`, `Non mi ${likes(x) ? 'piacciono' : 'piace'} ${x.itk}.`, `我不喜欢吃${x.zhk}。`),
  (x) => row(`عايز تاكل ${x.a}؟`, `Do you want to eat ${x.ena}?`, `Möchtest du ${x.dea} essen?`, `Tu veux manger ${x.fra} ?`, `Vuoi mangiare ${x.ita}?`, `你想吃${x.zha}吗？`),
  (x) => row(`بتحب ${x.kind}؟`, `Do you like ${x.enk}?`, `Magst du ${x.dek}?`, `Tu aimes ${x.frk} ?`, `Ti ${likes(x) ? 'piacciono' : 'piace'} ${x.itk}?`, `你喜欢吃${x.zhk}吗？`),
  (x) => row(`مش عايز آكل ${x.the}`, `I don't want to eat ${x.ent}.`, `Ich will ${x.det.replace(/^der /, 'den ')} nicht essen.`, `Je ne veux pas manger ${x.frt}.`, `Non voglio mangiare ${x.itt}.`, `我不想吃${x.zhk}。`),
  (x) => row(`فين ${x.the}؟`, `Where ${enPl(x) ? 'are' : 'is'} ${x.ent}?`, `Wo ${dePl(x) ? 'sind' : 'ist'} ${x.det}?`, `Où ${/^les /.test(x.frt) ? 'sont' : 'est'} ${x.frt} ?`, /^(i|le) /.test(x.itt) ? `Dove sono ${x.itt}?` : `Dov'è ${x.itt}?`, `${x.zhk}在哪儿？`),
);

family(S.DRINKS,
  (x) => row(`أنا عاوز أشرب ${x.ar}`, `I want to drink ${x.en}.`, `Ich möchte ${x.de} trinken.`, `Je veux boire ${x.fra}.`, `Voglio bere ${x.ita}.`, `我想喝${x.zh}。`),
  (x) => row(`ممكن ${x.ar}؟`, `Can I have some ${x.en}, please?`, `Kann ich bitte ${x.de} haben?`, `Je peux avoir ${x.fra}, s'il te plaît ?`, `Posso avere ${x.ita}, per favore?`, `我可以要${x.zh}吗？`),
  (x) => row(`عايز تشرب ${x.ar}؟`, `Do you want some ${x.en}?`, `Möchtest du ${x.de} trinken?`, `Tu veux boire ${x.fra} ?`, `Vuoi bere ${x.ita}?`, `你想喝${x.zh}吗？`),
  (x) => row(`أنا بحب ${x.ar}`, `I like ${x.en}.`, `Ich mag ${x.de}.`, `J'aime ${x.frk}.`, `Mi piace ${x.itk}.`, `我喜欢喝${x.zh}。`),
  (x) => row(`مش عايز أشرب ${x.ar}`, `I don't want to drink ${x.en}.`, `Ich will nicht ${x.de} trinken.`, `Je ne veux pas boire ${x.fra.replace(/^(du |de la |de l')/, (m) => (m === "de l'" ? "d'" : 'de '))}.`, `Non voglio bere ${x.itk}.`, `我不想喝${x.zh}。`),
);

const mine = (x) => (x.g === 'f' ? 'بتاعتي' : 'بتاعي');
const broke = { f: 'اتكسرت', m: 'اتكسر' };
family(S.THINGS,
  (x) => row(`فين ${x.the}؟`, `Where is the ${x.en}?`, `Wo ist ${deThe(x.de, x.d)}?`, `Où est ${frThe(x.fr, x.f)} ?`, `Dov'è ${itThe(x.it, x.i)}?`, `${x.zh}在哪儿？`),
  (x) => row(`فين ${x.the} ${mine(x)}؟`, `Where is my ${x.en}?`, `Wo ist ${deMy(x.de, x.d)}?`, `Où est ${frMy(x.fr, x.f)} ?`, `Dov'è ${itMy(x.it, x.i)}?`, `我的${x.zh}在哪儿？`),
  (x) => row(`مش لاقي ${x.the} ${mine(x)}`, `I can't find my ${x.en}.`, `Ich kann ${deMyObj(x.de, x.d)} nicht finden.`, `Je ne trouve pas ${frMy(x.fr, x.f)}.`, `Non trovo ${itMy(x.it, x.i)}.`, `我找不到我的${x.zh}了。`),
  (x) => row(`ممكن آخد ${x.the}؟`, `Can I have the ${x.en}, please?`, `Kann ich bitte ${deObj(x.de, x.d)} haben?`, `Je peux avoir ${frThe(x.fr, x.f)}, s'il te plaît ?`, `Posso avere ${itThe(x.it, x.i)}, per favore?`, `我可以拿${x.zh}吗？`),
  (x) => row(`هات ${x.the}`, `Bring me the ${x.en}.`, `Bring mir ${deObj(x.de, x.d)}.`, `Apporte-moi ${frThe(x.fr, x.f)}.`, `Portami ${itThe(x.it, x.i)}.`, `把${x.zh}拿给我。`),
  (x) => row(`${x.g === 'f' ? 'دي' : 'ده'} ${x.the} ${mine(x)}`, `This is my ${x.en}.`, `Das ist ${deMy(x.de, x.d)}.`, `C'est ${frMy(x.fr, x.f)}.`, `${x.i === 'f' ? 'Questa' : 'Questo'} è ${itMy(x.it, x.i)}.`, `这是我的${x.zh}。`),
  (x) => row(`عايز ${x.ar} ${x.g === 'f' ? 'جديدة' : 'جديد'}`, `I want a new ${x.en}.`, `Ich möchte ${{ m: 'einen neuen', f: 'eine neue', n: 'ein neues' }[x.d]} ${x.de}.`, `Je veux ${x.f === 'f' ? 'une nouvelle' : vowel(x.fr) ? 'un nouvel' : 'un nouveau'} ${x.fr}.`, `Voglio ${x.i === 'f' ? 'una nuova' : 'un nuovo'} ${x.it}.`, `我想要一${x.mw}新${x.zh}。`),
  (x) => (x.brk ? row(`${x.the} ${broke[x.g]}`, `The ${x.en} is broken.`, `${cap(deThe(x.de, x.d))} ist kaputt.`, `${cap(frThe(x.fr, x.f))} est ${x.f === 'f' ? 'cassée' : 'cassé'}.`, `${cap(itThe(x.it, x.i))} è ${x.i === 'f' ? 'rotta' : 'rotto'}.`, `${x.zh}坏了。`) : null),
);

const deIn = (x) => ({ m: 'einen', f: 'eine', n: 'ein' }[x.d]);
family(S.ANIMALS,
  (x) => row(`أنا بحب ${x.pl}`, `I love ${x.enp}.`, `Ich liebe ${x.dep}.`, `J'adore les ${x.frp}.`, `Mi piacciono tanto ${itThePl(x.itp, x.i)}.`, `我很喜欢${x.zh}。`),
  (x) => row(`فين ${x.the}؟`, `Where is the ${x.en}?`, `Wo ist ${deThe(x.de, x.d)}?`, `Où est ${frThe(x.fr, x.f)} ?`, `Dov'è ${itThe(x.it, x.i)}?`, `${x.zh}在哪儿？`),
  (x) => row(`شفت ${x.ar}`, `I saw ${vowel(x.en) ? 'an' : 'a'} ${x.en}.`, `Ich habe ${deIn(x)} ${x.deo} gesehen.`, `J'ai vu ${frA(x.fr, x.f)}.`, `Ho visto ${itA(x.it, x.i)}.`, `我看到了一${x.mw}${x.zh}。`),
  (x) => row(`أنا خايف من ${x.the}`, `I am scared of the ${x.en}.`, `Ich habe Angst vor ${deDat(x.deo, x.d)}.`, `J'ai peur ${frOf(x.fr, x.f)}.`, `Ho paura ${itOf(x.it, x.i)}.`, `我怕${x.zh}。`, `أنا خايفة من ${x.the}`),
  (x) => row(`${x.the} ${x.g === 'f' ? 'كبيرة' : 'كبير'} أوي`, `The ${x.en} is very big.`, `${cap(deThe(x.de, x.d))} ist sehr groß.`, `${cap(frThe(x.fr, x.f))} est très ${x.f === 'f' ? 'grande' : 'grand'}.`, `${cap(itThe(x.it, x.i))} è molto grande.`, `${x.zh}很大。`),
  (x) => row(`${x.the} ${x.g === 'f' ? 'صغيرة' : 'صغير'}`, `The ${x.en} is small.`, `${cap(deThe(x.de, x.d))} ist klein.`, `${cap(frThe(x.fr, x.f))} est ${x.f === 'f' ? 'petite' : 'petit'}.`, `${cap(itThe(x.it, x.i))} è ${x.i === 'f' ? 'piccola' : 'piccolo'}.`, `${x.zh}很小。`),
  (x) => row(`عايز أشوف ${x.the}`, `I want to see the ${x.en}.`, `Ich möchte ${deObj(x.deo, x.d)} sehen.`, `Je veux voir ${frThe(x.fr, x.f)}.`, `Voglio vedere ${itThe(x.it, x.i)}.`, `我想看${x.zh}。`),
);

family(S.PLACES,
  (x) => row(`عايز أروح ${x.to}`, `I want to go ${x.ent}.`, `Ich möchte ${x.det} gehen.`, `Je veux aller ${x.fr}.`, `Voglio andare ${x.it}.`, `我想去${x.zh}。`, `عايزة أروح ${x.to}`),
  (x) => row(`ممكن أروح ${x.to}؟`, `Can I go ${x.ent}?`, `Darf ich ${x.det} gehen?`, `Je peux aller ${x.fr} ?`, `Posso andare ${x.it}?`, `我可以去${x.zh}吗？`),
  (x) => row(`هنروح ${x.to}`, `We are going ${x.ent}.`, `Wir gehen ${x.det}.`, `Nous allons ${x.fr}.`, `Andiamo ${x.it}.`, `我们要去${x.zh}。`),
  (x) => row(`إحنا ${x.at}`, `We are ${x.ena}.`, `Wir sind ${x.dea}.`, `Nous sommes ${x.fr}.`, `Siamo ${x.it}.`, `我们在${x.zh}。`),
  (x) => row(`يلا نروح ${x.to}`, `Let's go ${x.ent}.`, `Lass uns ${x.det} gehen.`, `Allons ${x.fr} !`, `Andiamo ${x.it}!`, `我们去${x.zh}吧。`),
  (x) => row(`إنت رايح ${x.to}؟`, `Are you going ${x.ent}?`, `Gehst du ${x.det}?`, `Tu vas ${x.fr} ?`, `Vai ${x.it}?`, `你要去${x.zh}吗？`, `إنتي رايحة ${x.to}`),
  (x) => row(`بكرة هنروح ${x.to}`, `Tomorrow we are going ${x.ent}.`, `Morgen gehen wir ${x.det}.`, `Demain, nous allons ${x.fr}.`, `Domani andiamo ${x.it}.`, `明天我们去${x.zh}。`),
  (x) => row(`امبارح روحنا ${x.to}`, `Yesterday we went ${x.ent}.`, `Gestern sind wir ${x.det} gegangen.`, `Hier, nous sommes allés ${x.fr}.`, `Ieri siamo andati ${x.it}.`, `昨天我们去了${x.zh}。`),
  (x) => row(`مش عايز أروح ${x.to}`, `I don't want to go ${x.ent}.`, `Ich will nicht ${x.det} gehen.`, `Je ne veux pas aller ${x.fr}.`, `Non voglio andare ${x.it}.`, `我不想去${x.zh}。`),
);

/** French and Italian reflexive verbs change with the person: «se laver» → «me laver»; «lavarsi» → «lavarmi». */
const frP = (v, p) => v.replace(/^se /, `${p} `);
const itP = (v, p) => v.replace(/^(\S+?)si(?= |$)/, `$1${p}`);
const en = (x, p) => x.en.replace('{p}', p);
// German «I like to …» and Italian «let's … together» need their own verb forms: one per row of S.ACTIONS, same order.
const DE_LIKE = ['Ich spiele gern.', 'Ich schlafe gern.', 'Ich esse gern.', 'Ich trinke gern etwas.', 'Ich male gern.', 'Ich male gern aus.', 'Ich lese gern.', 'Ich schreibe gern.', 'Ich singe gern.', 'Ich tanze gern.', 'Ich renne gern.', 'Ich springe gern.', 'Ich schwimme gern.', 'Ich schaukle gern.', 'Ich spiele gern Fußball.', 'Ich spiele gern mit dem Ball.', 'Ich spiele gern mit Bausteinen.', 'Ich spiele gern Verstecken.', 'Ich mache gern Puzzles.', 'Ich fahre gern Fahrrad.', 'Ich schaue gern Zeichentrickfilme.', 'Ich sehe gern fern.', 'Ich höre gern eine Geschichte.', 'Ich lerne gern.', 'Ich mache gern meine Hausaufgaben.', 'Ich wasche mir gern die Hände.', 'Ich koche gern.', 'Ich pflanze gern eine Blume.', 'Ich bete gern.', 'Ich bade gern.', 'Ich helfe gern Mama.', 'Ich gehe gern spazieren.'];
const IT_TOGETHER = ['giochiamo', 'dormiamo', 'mangiamo', 'beviamo qualcosa', 'disegniamo', 'coloriamo', 'leggiamo', 'scriviamo', 'cantiamo', 'balliamo', 'corriamo', 'saltiamo', 'nuotiamo', 'andiamo sull’altalena', 'giochiamo a calcio', 'giochiamo con la palla', 'giochiamo con le costruzioni', 'giochiamo a nascondino', 'facciamo un puzzle', 'andiamo in bicicletta', 'guardiamo i cartoni', 'guardiamo la televisione', 'ascoltiamo una storia', 'studiamo', 'facciamo i compiti', 'laviamoci le mani', 'cuciniamo', 'piantiamo un fiore', 'preghiamo', 'facciamo il bagno', 'aiutiamo la mamma', 'facciamo una passeggiata'];
if (DE_LIKE.length !== S.ACTIONS.length || IT_TOGETHER.length !== S.ACTIONS.length) throw new Error('ACTIONS changed: add the German and Italian forms');
family(S.ACTIONS,
  (x) => row(`أنا عاوز ${x.a1}`, `I want to ${en(x, 'my')}.`, `Ich möchte ${x.de}.`, `Je veux ${frP(x.fr, 'me')}.`, `Voglio ${itP(x.it, 'mi')}.`, `我想${x.zh}。`),
  (x) => row(`ممكن ${x.a1}؟`, `Can I ${en(x, 'my')}?`, `Darf ich ${x.de}?`, `Je peux ${frP(x.fr, 'me')} ?`, `Posso ${itP(x.it, 'mi')}?`, `我可以${x.zh}吗？`),
  (x) => row(`يلا ${x.an}`, `Let's ${en(x, 'our')}.`, `Lass uns ${x.de}.`, `Allons ${frP(x.fr, 'nous')} !`, `Andiamo a ${itP(x.it, 'ci')}!`, `我们${x.zh}吧。`),
  (x) => row(`عايز ${x.a2}؟`, `Do you want to ${en(x, 'your')}?`, `Möchtest du ${x.de}?`, `Tu veux ${frP(x.fr, 'te')} ?`, `Vuoi ${itP(x.it, 'ti')}?`, `你想${x.zh}吗？`),
  (x) => row(`مش عايز ${x.a1}`, `I don't want to ${en(x, 'my')}.`, `Ich möchte nicht ${x.de}.`, `Je ne veux pas ${frP(x.fr, 'me')}.`, `Non voglio ${itP(x.it, 'mi')}.`, `我不想${x.zh}。`),
  (x) => row(`أنا بحب ${x.a1}`, `I like to ${en(x, 'my')}.`, DE_LIKE[S.ACTIONS.indexOf(x)], `J'aime ${frP(x.fr, 'me')}.`, `Mi piace ${itP(x.it, 'mi')}.`, `我喜欢${x.zh}。`),
  (x) => row(`تعالى ${x.an} سوا`, `Let's ${en(x, 'our')} together.`, `Lass uns zusammen ${x.de}.`, `Viens, on va ${frP(x.fr, 'se')} ensemble.`, `Dai, ${IT_TOGETHER[S.ACTIONS.indexOf(x)]} insieme!`, `我们一起${x.zh}吧。`),
  (x) => row(`عايز ${x.a1} دلوقتي`, `I want to ${en(x, 'my')} now.`, `Ich möchte jetzt ${x.de}.`, `Je veux ${frP(x.fr, 'me')} maintenant.`, `Voglio ${itP(x.it, 'mi')} adesso.`, `我现在想${x.zh}。`),
  (x) => row(`ممكن ${x.a1} كمان شوية؟`, `Can I ${en(x, 'my')} a bit longer?`, `Darf ich noch ein bisschen ${x.de}?`, `Je peux ${frP(x.fr, 'me')} encore un peu ?`, `Posso ${itP(x.it, 'mi')} ancora un po'?`, `我可以再${x.zh}一会儿吗？`),
  (x) => row(`عايز ${x.a2} معايا؟`, `Do you want to ${en(x, 'your')} with me?`, `Möchtest du mit mir ${x.de}?`, `Tu veux ${frP(x.fr, 'te')} avec moi ?`, `Vuoi ${itP(x.it, 'ti')} con me?`, `你想和我一起${x.zh}吗？`),
);

const he = (x, m, f) => (x.g === 'f' ? f : m);
family(S.PEOPLE,
  (x) => row(`فين ${x.ar}؟`, `Where is ${x.en}?`, `Wo ist ${x.nom}?`, `Où est ${x.fr} ?`, `Dov'è ${x.it}?`, `${x.zh}在哪儿？`, `${x.ar} فين`),
  (x) => row(`أنا بحب ${x.ar}`, `I love ${x.en}.`, `Ich hab ${x.acc} lieb.`, `J'aime ${x.fr}.`, `Voglio bene ${x.it.startsWith('il ') ? `al ${x.it.slice(3)}` : x.it.startsWith('la ') ? `alla ${x.it.slice(3)}` : `a ${x.it}`}.`, `我爱${x.zh}。`),
  (x) => row(`عايز ألعب مع ${x.ar}`, `I want to play with ${x.en}.`, `Ich möchte mit ${x.dat} spielen.`, `Je veux jouer avec ${x.fr}.`, `Voglio giocare con ${x.it}.`, `我想和${x.zh}一起玩。`),
  (x) => row(`${x.ar} ${he(x, 'نايم', 'نايمة')}`, `${cap(x.en)} is sleeping.`, `${cap(x.nom)} schläft.`, `${cap(x.fr)} dort.`, `${cap(x.it)} dorme.`, `${x.zh}在睡觉。`),
  (x) => row(`${x.ar} ${he(x, 'بيلعب', 'بتلعب')} معايا`, `${cap(x.en)} is playing with me.`, `${cap(x.nom)} spielt mit mir.`, `${cap(x.fr)} joue avec moi.`, `${cap(x.it)} gioca con me.`, `${x.zh}在和我玩。`),
  (x) => row(`${x.ar} ${he(x, 'وحشني', 'وحشتني')}`, `I miss ${x.en}.`, `Ich vermisse ${x.acc}.`, `${cap(x.fr)} me manque.`, `Mi manca ${x.it}.`, `我想${x.zh}了。`),
  (x) => row(`ممكن أكلم ${x.ar}؟`, `Can I call ${x.en}?`, `Darf ich ${x.acc} anrufen?`, `Je peux appeler ${x.fr} ?`, `Posso chiamare ${x.it}?`, `我可以给${x.zh}打电话吗？`),
  (x) => row(`${x.ar} ${he(x, 'بيعمل', 'بتعمل')} ايه؟`, `What is ${x.en} doing?`, `Was macht ${x.nom}?`, `Qu'est-ce que fait ${x.fr} ?`, `Che cosa fa ${x.it}?`, `${x.zh}在做什么？`),
  (x) => (x.adult ? row(`${x.ar} في الشغل`, `${cap(x.en)} is at work.`, `${cap(x.nom)} ist bei der Arbeit.`, `${cap(x.fr)} est au travail.`, `${cap(x.it)} è al lavoro.`, `${x.zh}在上班。`) : null),
);

const PAINTED = S.THINGS.filter((t) => ['ball', 'balloon', 'pencil', 'toy car', 'bag', 'T-shirt', 'dress', 'hat', 'cup', 'bike'].includes(t.en));
const INDECL = new Set(['rosa', 'orange', 'lila']);
const adj = (de, end) => (INDECL.has(de) ? de : `${de}${end}`);
const colourAr = (c, t) => (t.g === 'f' ? c.af : c.am);
const theColour = (c, t) => `ال${colourAr(c, t).replace(/^(?=.)/, '')}`;
const pairs = PAINTED.flatMap((t) => S.COLOURS.map((c) => ({ t, c })));
family(pairs,
  ({ t, c }) => row(`عايز ${t.ar} ${colourAr(c, t)}`, `I want ${vowel(c.en) ? 'an' : 'a'} ${c.en} ${t.en}.`, `Ich möchte ${deIn(t)} ${adj(c.de, { m: 'en', f: 'e', n: 'es' }[t.d])} ${t.de}.`, `Je veux ${frA(t.fr, t.f)} ${t.f === 'f' ? c.frf : c.frm}.`, `Voglio ${itA(t.it, t.i)} ${t.i === 'f' ? c.itf : c.itm}.`, `我想要一${t.mw}${c.zh}的${t.zh}。`),
  ({ t, c }) => row(`${t.the} ${t.g === 'f' ? 'لونها' : 'لونه'} ${c.am}`, `The ${t.en} is ${c.en}.`, `${cap(deThe(t.de, t.d))} ist ${c.de}.`, `${cap(frThe(t.fr, t.f))} est ${t.f === 'f' ? c.frf : c.frm}.`, `${cap(itThe(t.it, t.i))} è ${t.i === 'f' ? c.itf : c.itm}.`, `${t.zh}是${c.zh}的。`),
  ({ t, c }) => row(`فين ${t.the} ${theColour(c, t)}؟`, `Where is the ${c.en} ${t.en}?`, `Wo ist ${deThe(`${adj(c.de, 'e')} ${t.de}`, t.d)}?`, `Où est ${frThe(t.fr, t.f)} ${t.f === 'f' ? c.frf : c.frm} ?`, `Dov'è ${itThe(t.it, t.i)} ${t.i === 'f' ? c.itf : c.itm}?`, `${c.zh}的${t.zh}在哪儿？`),
);

const count = S.NUMBERS.flatMap((n) => S.COUNTED.map((t) => ({ n, t, ar: n.n === '2' ? t.two : `${S.AR_NUMBER[n.n]} ${t.many}` })));
family(count,
  ({ n, t, ar }) => row(`عندي ${ar}`, `I have ${n.en} ${t.en}.`, `Ich habe ${n.de} ${t.de}.`, `J'ai ${n.fr} ${t.fr}.`, `Ho ${n.it} ${t.it}.`, `我有${n.zh}${t.zh}。`),
  ({ n, t, ar }) => row(`عايز ${ar}`, `I want ${n.en} ${t.en}.`, `Ich möchte ${n.de} ${t.de}.`, `Je veux ${n.fr} ${t.fr}.`, `Voglio ${n.it} ${t.it}.`, `我想要${n.zh}${t.zh}。`),
  ({ n, t, ar }) => (t.saw ? row(`شفت ${ar}`, `I saw ${n.en} ${t.en}.`, `Ich habe ${n.de} ${t.de} gesehen.`, `J'ai vu ${n.fr} ${t.fr}.`, `Ho visto ${n.it} ${t.it}.`, `我看到了${n.zh}${t.zh}。`) : null),
);

family(S.BODY,
  (x) => row(x.me, `My ${x.en} ${x.d === 'p' ? 'hurt' : 'hurts'}.`, x.d === 'p' ? `Meine ${x.de} tun weh.` : `${x.d === 'f' ? 'Meine' : 'Mein'} ${x.de} tut weh.`, `J'ai mal ${x.fr}.`, `Mi ${x.d === 'p' ? 'fanno' : 'fa'} male ${x.it}.`, `我${x.zh}疼。`),
  (x) => row(`${x.you}؟`, `${x.d === 'p' ? 'Do' : 'Does'} your ${x.en} hurt?`, x.d === 'p' ? `Tun deine ${x.de} weh?` : `Tut ${x.d === 'f' ? 'deine' : 'dein'} ${x.de} weh?`, `Tu as mal ${x.fr} ?`, `Ti ${x.d === 'p' ? 'fanno' : 'fa'} male ${x.it}?`, `你${x.zh}疼吗？`),
  (x) => row(`${x.me} أوي`, `My ${x.en} ${x.d === 'p' ? 'hurt' : 'hurts'} a lot.`, x.d === 'p' ? `Meine ${x.de} tun sehr weh.` : `${x.d === 'f' ? 'Meine' : 'Mein'} ${x.de} tut sehr weh.`, `J'ai très mal ${x.fr}.`, `Mi ${x.d === 'p' ? 'fanno' : 'fa'} molto male ${x.it}.`, `我${x.zh}很疼。`),
);

// each feeling for a boy and, where the words differ, for a girl
const felt = S.FEELINGS.flatMap((x) => [{ ...x, ar: x.m, fr: x.frm, it: x.itm, boy: true }, { ...x, ar: x.f, fr: x.frf, it: x.itf, boy: false }]);
// «bored» is a verb in French and Italian (je m’ennuie / mi annoio), so it has its own lines
const BORED = { me: ['Je m\'ennuie.', 'Mi annoio.'], you: ['Tu t\'ennuies ?', 'Ti annoi?'], very: ['Je m\'ennuie beaucoup.', 'Mi annoio molto.'], why: ['Pourquoi tu t\'ennuies ?', 'Perché ti annoi?'] };
const feel = (x, kind, fr, it) => (x.en === 'bored' ? BORED[kind] : [x.fr ? fr : '', x.it ? it : '']);
family(felt,
  (x) => row(`أنا ${x.ar}`, `I am ${x.en}.`, `Ich bin ${x.de}.`, ...feel(x, 'me', `Je suis ${x.fr}.`, `Sono ${x.it}.`), `我很${x.zh}。`),
  (x) => row(`${x.boy ? 'إنت' : 'إنتي'} ${x.ar}؟`, `Are you ${x.en}?`, `Bist du ${x.de}?`, ...feel(x, 'you', `Tu es ${x.fr} ?`, `Sei ${x.it}?`), `你${x.zh}吗？`),
  (x) => row(`أنا ${x.ar} أوي`, `I am very ${x.en}.`, `Ich bin sehr ${x.de}.`, ...feel(x, 'very', `Je suis très ${x.fr}.`, `Sono molto ${x.it}.`), `我非常${x.zh}。`),
  (x) => row(`${x.boy ? 'إنت' : 'إنتي'} ${x.ar} ليه؟`, `Why are you ${x.en}?`, `Warum bist du ${x.de}?`, ...feel(x, 'why', `Pourquoi tu es ${x.fr} ?`, `Perché sei ${x.it}?`), `你为什么${x.zh}？`, `ليه ${x.boy ? 'إنت' : 'إنتي'} ${x.ar}`),
  (x) => (x.neg ? row(`${x.boy ? 'متبقاش' : 'متبقيش'} ${x.ar}`, `Don't be ${x.en}.`, `Sei nicht ${x.de}.`, x.fr ? `Ne sois pas ${x.fr}.` : '', x.it ? `Non essere ${x.it}.` : '', `别${x.zh}。`) : null),
);

family(S.DAYS,
  (x) => row(`النهارده ${x.ar}`, `Today is ${x.en}.`, `Heute ist ${x.de}.`, `Aujourd'hui, c'est ${x.fr}.`, `Oggi è ${x.it}.`, `今天是${x.zh}。`),
  (x) => row(`بكرة ${x.ar}`, `Tomorrow is ${x.en}.`, `Morgen ist ${x.de}.`, `Demain, c'est ${x.fr}.`, `Domani è ${x.it}.`, `明天是${x.zh}。`),
  (x) => row(`امبارح كان ${x.ar}`, `Yesterday was ${x.en}.`, `Gestern war ${x.de}.`, `Hier, c'était ${x.fr}.`, `Ieri era ${x.it}.`, `昨天是${x.zh}。`),
);
family(S.HOURS,
  (x) => row(`الساعة ${x.ar}`, `It is ${x.en} o'clock.`, `Es ist ${x.de} Uhr.`, `Il est ${x.fr}.`, x.it === "l'una" ? "È l'una." : `Sono ${x.it}.`, `现在${x.zh}点。`),
);

// ---- the bank ------------------------------------------------------------------------------------------------------------------------
const hand = fs.readFileSync(here('./daily_sentences.txt'), 'utf8').split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#')).map((l) => {
  const c = l.split('|');
  if (c.length !== 7) throw new Error(`daily_sentences.txt: ${l}`);
  return [c[0], c[2], c[3], c[4], c[5], c[6], c[1].split('~').filter(Boolean).join('|')];
});
// the generated ones: one from each family in turn, so the first thousand covers every subject
for (let i = 0; groups.some((g) => i < g.length); i++) for (const g of groups) if (i < g.length) out.push(g[i]);

// Chinese «go home» is 回家, never 去家
for (const r of out) r[5] = r[5].replace('去家', '回家').replace('去了家', '回了家');

const seen = new Set();
const key = (ar) => ar.replace(/[\u064B-\u0652؟?!.،,]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').trim();
const bank = [...hand, ...out].filter((r) => { const k = key(r[0]); if (seen.has(k)) return false; seen.add(k); return true; });
for (const r of bank) for (const cell of r) if (/undefined|null|NaN|\[object/.test(cell)) throw new Error(`broken sentence: ${r.join(' | ')}`);
const text = `// built by tools/dictionary/build_sentences.mjs — do not edit. [ar,en,de,fr,it,zh,other Arabic ways], '' = not sure in that language.\n`
  + `window.__learnSentences=[\n${bank.map((r) => JSON.stringify(r[6] ? r : r.slice(0, 6))).join(',\n')}];\nwindow.__learnSentencesHand=${hand.length};\n`;
fs.writeFileSync(here('../../assets/games/learn_voice/dict_sentences.js'), text);
console.log('sentences', bank.length, 'hand', hand.length, 'generated', bank.length - hand.length, 'KB', Math.round(Buffer.byteLength(text) / 1024));
