// The credit the dictionary's open sources require, shown from the «المصادر» button (docs/DICTIONARY_SOURCES.md). The addresses are plain
// text, never links: a child screen opens nothing outside the app.
import { h } from '../kit/shell.js';

export const SOURCES = [
  'Wiktionary contributors (en.wiktionary.org), extracted by Wiktextract / kaikki.org. CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). Changed: filtered, shortened and re-arranged.',
  'CC-CEDICT, published by MDBG (mdbg.net). CC BY-SA 4.0. Changed: filtered, shortened and re-arranged.',
  'Word frequencies: FrequencyWords by Hermit Dave, from OpenSubtitles 2018 (OPUS). CC BY-SA 4.0.',
  'Word filter: List of Dirty, Naughty, Obscene, and Otherwise Bad Words, Shutterstock and contributors. CC BY 4.0.',
  'Sentence translation: Bergamot engine and Mozilla translation models. MPL 2.0.',
];

export function sourcesPanel(close) {
  return h('div', { class: 'dc-one dc-srcbox' },
    h('button', { class: 'dc-close', 'aria-label': 'رجوع', onclick: close }, '✕'),
    h('strong', {}, 'المصادر'),
    h('p', {}, 'كلمات القاموس الكبير جاية من مشاريع مفتوحة، ولسه محدش راجعها. الملفات المعدّلة منشورة بنفس الرخصة CC BY-SA 4.0.'),
    h('ul', {}, SOURCES.map((t) => h('li', {}, t))));
}
