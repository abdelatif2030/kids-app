// The Arabic-letter pronunciation as a line of the learning screens (owner 2026-12-27: «على كل حاجة»). null when there is none.
import { h } from '../kit/shell.js';
import { sayInArabic } from './translit.js';

export function sayLine(text, lang, py) {
  const said = !lang || lang === 'ar' ? '' : sayInArabic(text, lang, py);
  if (!said) return null;
  if (!document.getElementById('say-style')) {
    document.head.append(h('style', { id: 'say-style' }, '.say-ar{display:block;direction:rtl;font-style:normal;font-weight:800;font-size:max(15px,.66em);line-height:1.3;color:#b0421f;white-space:normal;text-align:center}.sit-opt .say-ar,.lk-btn .say-ar{color:#fff8c0}.lw-lcap .say-ar{font-size:.62em}'));
  }
  return h('bdi', { class: 'say-ar' }, said);
}

/** The Arabic MEANING of a foreign word, shown with it (owner 2026-12-27). null in Arabic or when there is none. */
export function meanLine(text, lang) {
  if (!text || !lang || lang === 'ar') return null;
  if (!document.getElementById('mean-style')) {
    document.head.append(h('style', { id: 'mean-style' }, '.mean-ar{display:block;direction:rtl;font-style:normal;font-weight:900;font-size:max(17px,.8em);line-height:1.3;color:#5a2ac0;white-space:normal;text-align:center}'));
  }
  return h('bdi', { class: 'mean-ar' }, text);
}
