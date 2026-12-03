// «مواقف» / Situations: the pure rules of one dialogue run (no DOM, tested in test/situations.test.js).
// A dialogue is a list of steps; every step lists several lines and ONE is picked at random each time, so the talk is never the
// same twice. The child in the picture is randomly a boy (Adam) or a girl (Nour) and the name line follows the PICTURE (never the
// player's own gender, which the app never uses to choose content). A "choice" step asks the child to pick the right reply
// between two (never a penalty: a wrong tap only fades that button and the line is heard again).
// The data lives in assets/games/learn_letters/situations/<lang>.js (loaded on demand by loadSituations), so the game bundle stays small.
export const SITUATIONS = new Proxy({}, { get: (_, k) => (globalThis.__learnSituations || {})[k] });

/** Loads the situations of [lang] (a script next to the game); resolves true when they are available. */
export function loadSituations(base, lang) {
  if (SITUATIONS[lang]) return Promise.resolve(true);
  if (typeof document === 'undefined') return Promise.resolve(false);
  return new Promise((ok) => {
    const sc = document.createElement('script');
    sc.src = `${base}situations/${lang}.js`;
    sc.onload = () => ok(!!SITUATIONS[lang]);
    sc.onerror = () => ok(false);
    document.head.append(sc);
  });
}

/** The situations that exist for [lang] (empty list = the language has none yet, the tile is not shown). */
export function situationsFor(lang) { return SITUATIONS[lang] || []; }

const pick = (list, rnd) => list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];
const byId = (data) => Object.fromEntries(data.phrases.map((p) => [p.id, p]));

/** Fills a "@slot" option: @name is the line of the character in the picture, @want a line asking for the item in the thought bubble. */
function resolve(opt, data, ctx, rnd) {
  if (opt === '@name') return ctx.character.nameLine;
  if (opt === '@want') {
    const forItem = data.slots['@want'].filter((id) => byId(data)[id].item === ctx.item.word);
    return pick(forItem, rnd);
  }
  return opt;
}

/**
 * One run of dialogue [dialogueId]: { character, item, lines: [{ id, voice, text, ar (the Arabic line), who, choice? }] }.
 * [rnd] is a function returning a number in [0,1) (Math.random in the game, a seeded one in tests).
 * choice = { kind, options: [lineId, lineId] (shuffled), answer: lineId, picture } on the steps that ask the child to pick.
 */
export function buildRun(data, dialogueId, rnd = Math.random) {
  const d = data.dialogues.find((x) => x.id === dialogueId);
  if (!d) throw new Error(`no dialogue ${dialogueId}`);
  const P = byId(data);
  const ctx = { character: pick(data.characters, rnd), item: data.items ? pick(data.items, rnd) : null };
  const lines = [];
  for (const step of d.steps) {
    // a "follow" step answers the line before it (e.g. "I am sad." is followed by the kind reply to sadness)
    const prev = lines.length ? lines[lines.length - 1].id : null;
    const opt = step.follow && step.follow[prev] ? step.follow[prev] : pick(step.options, rnd);
    const id = resolve(opt, data, ctx, rnd);
    const ph = P[id];
    const line = { id, voice: ph.voice, text: ph.text, ar: ph.ar || '', who: ph.voice === 'shop' ? 'shop' : 'kid' };
    if (step.choice) line.choice = makeChoice(step, id, data, ctx, rnd);
    lines.push(line);
  }
  return { id: dialogueId, title: d.title, character: ctx.character, item: ctx.item, lines };
}

function makeChoice(step, answer, data, ctx, rnd) {
  const P = byId(data);
  let wrong;
  if (step.choice === 'name') wrong = data.characters.filter((c) => c.nameLine !== answer).map((c) => c.nameLine);
  else if (step.choice === 'item') {
    const others = data.items.filter((i) => i.word !== ctx.item.word);
    const o = pick(others, rnd);
    wrong = [pick(data.slots['@want'].filter((id) => P[id].item === o.word), rnd)];
  } else wrong = step.options.filter((o) => o !== answer && !o.startsWith('@'));
  const options = [answer, pick(wrong, rnd)];
  if (rnd() < 0.5) options.reverse();
  // what the picture shows while the child chooses: the item in the thought bubble, the character, or a price tag
  const DRINK = { milk_please: 'o_milk', juice_please: 'o_juice' };
  const picture = step.choice === 'item' ? { kind: 'thing', thing: ctx.item.thing }
    : step.choice === 'drink' ? { kind: 'thing', thing: DRINK[answer] }
      : step.choice === 'name' ? { kind: 'character', id: ctx.character.id }
        : step.choice === 'pick' && data.pics && data.pics[answer] ? { kind: 'thing', thing: data.pics[answer] } : { kind: 'none' };
  return { kind: step.choice, options, answer, picture };
}

/** The price a "It is five pounds." / "Das kostet fünf Euro." line says (null for any other line): used to show the price tags in the choice. */
const NUM = { two: 2, five: 5, ten: 10, zwei: 2, 'fünf': 5, zehn: 10, deux: 2, cinq: 5, dix: 10, due: 2, cinque: 5, dieci: 10 };
export function priceOf(text) {
  if (!/pounds|euros?/i.test(text)) return null;
  for (const w of text.toLowerCase().match(/[a-zäöüéèêàç]+/g) || []) if (NUM[w]) return NUM[w];
  return null;
}
