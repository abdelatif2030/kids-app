// The «اتعلّم» home (owner 2026-12-27: 100 tiny cards on one screen could not be read): the sections are split into groups (tabs), and
// each group shows pages of 8 big cards with arrows, dots and swipe. Nothing scrolls.
import { h } from '../kit/shell.js';

export const PER_PAGE = 8;

export const GROUPS = [
  { id: 'start', emoji: '🔤', name: 'البداية', ids: ['situations', 'letters', 'phonics', 'numbers', 'count', 'ordinals', 'colours', 'shapes'] },
  { id: 'animals', emoji: '🦁', name: 'الحيوانات', ids: ['animals', 'farm', 'wild', 'birds', 'sea', 'insects', 'reptiles', 'l_birds', 'l_wild', 'l_farm', 'l_sea', 'l_insects', 'l_reptiles', 'wa_parts', 'wa_babies'] },
  { id: 'me', emoji: '🧒', name: 'أنا وعيلتي', ids: ['body', 'feelings', 'clothes', 'family', 'routine', 'n_health', 'n_body', 'l_face', 'wa_clothes', 'wa_people'] },
  { id: 'food', emoji: '🍎', name: 'الأكل', ids: ['food', 'fruit', 'veg', 'n_treats', 'l_fruit', 'l_veg', 'l_food', 'l_kitchen'] },
  { id: 'places', emoji: '🏠', name: 'البيت والمدينة', ids: ['home', 'school', 'jobs', 'city', 'vehicles', 'around', 'things', 'n_safety', 'n_money', 'n_helpers', 'l_vehicles', 'l_toys', 'l_tools', 'l_school', 'wa_home', 'wa_jobs', 'wa_tools'] },
  { id: 'world', emoji: '🌍', name: 'الدنيا حوالينا', ids: ['days', 'months', 'seasons', 'weather', 'music', 'n_time', 'n_math', 'n_planet', 'n_countries', 'n_egypt', 'n_landmarks', 'n_deen', 'n_science', 'n_materials', 'n_fun', 'l_nature', 'l_space', 'l_sports', 'wa_sports', 'wa_verbs', 'wa_more', 'n_questions'] },
  { id: 'stories', emoji: '📖', name: 'قصص وجمل', ids: ['sentences', 'sight', 'story1', 'story2', 'story3', 'story4', 'story5', 'harakat', 'forms'] },
];

/** [items] ({id, …}) by group, in the order of the items; an id no group names goes to «الدنيا حوالينا». Empty groups are left out. */
export function groupItems(items) {
  const by = new Map(GROUPS.map((g) => [g.id, []]));
  for (const it of items) by.get((GROUPS.find((g) => g.ids.includes(it.id)) || { id: 'world' }).id).push(it);
  return GROUPS.map((g) => ({ ...g, items: by.get(g.id) })).filter((g) => g.items.length);
}

const STYLE = `
.lw-hub{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);padding:calc(var(--u)*2) calc(var(--u)*3) calc(var(--u)*2.5);box-sizing:border-box;background:rgba(40,30,90,.28);pointer-events:auto;direction:rtl}
.lw-hub-tabs{display:flex;gap:calc(var(--u)*1.1);justify-content:center;flex-wrap:wrap;max-width:calc(100% - var(--u)*30);min-height:calc(var(--u)*13);align-content:center}
.lw-hub-tab{font-family:inherit;font-weight:900;font-size:max(12px,calc(var(--u)*3.1));border:none;cursor:pointer;border-radius:999px;background:#fff;color:#4a2a9a;min-height:38px;padding:calc(var(--u)*1.1) calc(var(--u)*1.7);box-shadow:0 calc(var(--u)*.6) 0 #b9a8e0;white-space:nowrap}
.lw-hub-tab.on{background:linear-gradient(180deg,#8a5ae8,#6a3ad0);color:#fff;box-shadow:0 calc(var(--u)*.6) 0 #46209a}
.lw-hub-grid{flex:1;min-height:0;width:100%;max-width:1200px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:calc(var(--u)*2.6);touch-action:pan-y}
.lw-hub-card{position:relative;font-family:inherit;border:calc(var(--u)*.7) solid #fff;cursor:pointer;border-radius:calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.4);padding:calc(var(--u)*1);min-width:0;overflow:hidden;color:#3a2a6a;box-shadow:0 calc(var(--u)*1) 0 rgba(60,30,120,.35)}
.lw-hub-card i{font-style:normal;font-size:calc(var(--u)*11*var(--k,1));line-height:1.1}
.lw-hub-card em{font-style:normal;font-weight:900;font-size:calc(var(--u)*5*var(--k,1));line-height:1.2;text-align:center;direction:rtl;max-width:100%}
.lw-hub-card small{font-weight:900;font-size:calc(var(--u)*3.8*var(--k,1));line-height:1.15;text-align:center;max-width:100%;color:#1a5a9a}
.lw-hub-card .say-ar,.lw-hub-card .lw-py{font-size:calc(var(--u)*3*var(--k,1));line-height:1.15;display:block;text-align:center}
.lw-hub-card u{position:absolute;top:calc(var(--u)*1);inset-inline-start:calc(var(--u)*1.4);text-decoration:none;background:#fff;border-radius:999px;font-weight:900;font-size:max(11px,calc(var(--u)*2.6));padding:0 calc(var(--u)*1.4)}
.lw-hub-card.feat{background:linear-gradient(180deg,#fff3b0,#ffc83a) !important;border-color:#ff8a1a}
.lw-hub-zh .lw-hub-card i{font-size:calc(var(--u)*7*var(--k,1))}
.lw-hub-card>*{flex:none}
.lw-hub-nav{direction:ltr;display:flex;align-items:center;gap:calc(var(--u)*3);min-height:max(46px,calc(var(--u)*11))}
.lw-hub-arrow{width:max(46px,calc(var(--u)*11));height:max(46px,calc(var(--u)*11));border-radius:50%;border:calc(var(--u)*.6) solid #fff;background:linear-gradient(180deg,#6ae08a,#2fa85a);color:#fff;font-size:calc(var(--u)*5);cursor:pointer;font-family:inherit}
.lw-hub-arrow:disabled{opacity:.3}
.lw-hub-dots{display:flex;gap:calc(var(--u)*1.2)}
.lw-hub-dots span{width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);border-radius:50%;background:rgba(255,255,255,.55)}
.lw-hub-dots span.on{background:#fff;transform:scale(1.35)}
@media (max-aspect-ratio:1/1){.lw-hub{padding-top:calc(var(--u)*18)}.lw-hub-tabs{max-width:100%}.lw-hub-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr))}}
`;

const COLOURS = ['#ffd9e6', '#d9ecff', '#dcf7dc', '#fff0c2', '#ebdcff', '#ffe0cc', '#d2f5f2', '#f7dcf5'];

/** The pager. [items]: {id, emoji, open(), lines: [nodes], badge, feature}. [memory] keeps the open tab and page between visits. */
export function hubPages(items, memory, { sound, zh } = {}) {
  if (!document.getElementById('lw-hub-style')) document.head.append(h('style', { id: 'lw-hub-style' }, STYLE));
  const groups = groupItems(items);
  let g = Math.max(0, groups.findIndex((x) => x.id === memory.group));
  let page = memory.page || 0;
  const tabs = h('div', { class: 'lw-hub-tabs' });
  const grid = h('div', { class: 'lw-hub-grid' });
  const nav = h('div', { class: 'lw-hub-nav' });
  const tap = () => { if (sound) sound.play('tap'); };
  const pages = () => Math.ceil(groups[g].items.length / PER_PAGE);
  const go = (nextGroup, nextPage) => { tap(); g = nextGroup; page = nextPage; draw(); };
  function draw() {
    page = Math.max(0, Math.min(pages() - 1, page));
    memory.group = groups[g].id;
    memory.page = page;
    tabs.replaceChildren(...groups.map((x, i) => h('button', { class: `lw-hub-tab${i === g ? ' on' : ''}`, onclick: (e) => { e.stopPropagation(); go(i, 0); } }, `${x.emoji} ${x.name}`)));
    grid.replaceChildren(...groups[g].items.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((it, k) => h('button', {
      class: `lw-hub-card${it.feature ? ' feat' : ''}`, style: `background:${COLOURS[k % COLOURS.length]}`, 'aria-label': it.label,
      onclick: (e) => { e.stopPropagation(); tap(); it.open(); },
    }, ...[h('i', {}, it.emoji), ...it.lines.filter(Boolean), h('u', { dir: 'auto' }, it.badge)])));
    // «next» is the arrow on the right (owner 2026-12-27)
    nav.replaceChildren(...(pages() < 2 ? [] : [
      h('button', { class: 'lw-hub-arrow', 'aria-label': 'previous page', disabled: page === 0 || null, onclick: (e) => { e.stopPropagation(); go(g, page - 1); } }, '◀'),
      h('div', { class: 'lw-hub-dots' }, Array.from({ length: pages() }, (_, i) => h('span', { class: i === page ? 'on' : '' }))),
      h('button', { class: 'lw-hub-arrow', 'aria-label': 'next page', disabled: page === pages() - 1 || null, onclick: (e) => { e.stopPropagation(); go(g, page + 1); } }, '▶'),
    ]));
    if (typeof requestAnimationFrame !== 'undefined') requestAnimationFrame(fit);
  }
  /** A long name must stay inside its card: that card's text shrinks step by step until it fits. */
  function fit() {
    for (const card of grid.children) {
      card.style.removeProperty('--k');
      const lines = [...card.children].filter((e) => e.tagName !== 'U');
      if (!lines.length) continue;
      let k = 1;
      const over = () => { const c = card.getBoundingClientRect(); return lines[0].getBoundingClientRect().top < c.top + 2 || lines[lines.length - 1].getBoundingClientRect().bottom > c.bottom - 3; };
      while (over() && k > 0.55) { k -= 0.05; card.style.setProperty('--k', k.toFixed(2)); }
    }
  }
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => fit()).observe(grid);
  let x0 = null;
  grid.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  grid.addEventListener('pointerup', (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 50) return;
    const next = page + (dx < 0 ? 1 : -1); // dragging to the left brings the next page (it comes from the right)
    if (next >= 0 && next < pages()) go(g, next);
  });
  draw();
  return h('div', { class: `lw-hub${zh ? ' lw-hub-zh' : ''}` }, tabs, grid, nav);
}
