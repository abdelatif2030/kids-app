// The Arabic-letter pronunciation as a line of the learning screens (owner 2026-12-27: «على كل حاجة»). null when there is none.
import { h } from '../kit/shell.js';
import { sayInArabic } from './translit.js';

export function sayLine(text, lang, py) {
  const said = !lang || lang === 'ar' ? '' : sayInArabic(text, lang, py);
  if (!said) return null;
  if (!document.getElementById('say-style')) {
    document.head.append(h('style', { id: 'say-style' }, '.say-ar{display:block;direction:rtl;font-style:normal;font-weight:800;font-size:max(12px,.56em);line-height:1.25;color:#b0421f;white-space:normal;text-align:center}.sit-opt .say-ar,.lk-btn .say-ar{color:#fff8c0}.lw-lcap .say-ar{font-size:.62em}'));
  }
  return h('bdi', { class: 'say-ar' }, said);
}
