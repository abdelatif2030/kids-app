// Level cards with a picture of the level itself (photographed inside the game, assets/games/<game>/levels/<n>.webp).
// The card becomes the picture: the number in a medal, a lock or the stars, and the name in both languages on it.
// A game's index.html adds: <script src="../levelart.js" data-cards="<level buttons, in level order>" data-name="<the name inside one>">.
(function () {
  // settings sit on the tag itself: the site's security policy blocks inline scripts
  var tag = document.currentScript, cfg = tag && tag.dataset.cards ? Object.assign({}, tag.dataset) : null;
  if (!cfg) return;
  var css = document.createElement('style');
  css.textContent = [
    '.rk-lv{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;padding:0!important;overflow:hidden;height:auto!important;aspect-ratio:auto!important;min-height:0!important;min-width:0!important;width:100%!important;border-radius:14px!important;border:3px solid #fff!important;background:#fff6dc!important;font-size:0!important;box-shadow:0 5px 0 rgba(0,0,0,.3),0 8px 14px rgba(0,0,0,.25)!important;opacity:1!important;filter:none!important}',
    '.rk-lv>:not(.rk-art):not(.rk-face):not(.rk-name){display:none!important}',
    '.rk-lv:active{transform:scale(.96)}',
    '.rk-lv::before,.rk-lv::after{display:none!important}',
    '.rk-art{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;flex:none;pointer-events:none}',
    '.rk-face{position:absolute;inset:0;pointer-events:none}',
    '.rk-lv.rk-lv>.rk-face{display:block!important;visibility:visible!important;opacity:1!important}.rk-lv.rk-lv>.rk-name{display:flex!important;visibility:visible!important;opacity:1!important}.rk-lv.rk-lv .rk-num,.rk-lv.rk-lv .rk-stars{display:block!important;visibility:visible!important;opacity:1!important}.rk-lv.rk-lv .rk-stars{color:#fff!important;-webkit-text-fill-color:initial!important}',
    '.rk-name{flex:1;display:flex;flex-direction:column;justify-content:center;background:#fff6dc;white-space:pre-line;color:#4a2a06;padding:3px 2px;font-weight:900;font-size:clamp(11px,1.45vw,14px);line-height:1.2;text-align:center;text-shadow:none}',
    '.rk-name *{display:block;color:#4a2a06!important;font-size:inherit!important;margin:0!important;padding:0!important;line-height:inherit!important;text-shadow:none!important;opacity:1!important}',
    '@media (orientation:portrait){.rk-name{font-size:clamp(13px,3.6vw,16px)}}',
    '.rk-num{position:absolute;top:4px;right:4px;min-width:20px;height:20px;padding:0 3px;box-sizing:border-box;border-radius:10px;background:rgba(255,255,255,.92);color:#7a4600;font-weight:900;font-size:12px;line-height:20px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.35)}',
    '.rk-stars{position:absolute;top:5px;left:5px;font-size:12px;letter-spacing:-1px;filter:drop-shadow(0 1px 2px #000)}',
    '.rk-locked .rk-art{filter:saturate(.85) brightness(.82)}',
    '.rk-locked .rk-stars{font-size:18px;top:4px;left:4px}',
    '.rk-next{border-color:#ffd23a!important;box-shadow:0 0 0 3px #ff9a1a,0 0 18px 4px rgba(255,190,40,.8)!important}',
    // sideways phone: every level on one screen, between the two corner buttons
    '@media (orientation:landscape) and (max-height:520px){.rk-panel{width:calc(100vw - 142px)!important;max-width:none!important;max-height:98vh!important;padding:8px!important;gap:0!important;overflow-y:auto!important;justify-content:safe center!important}.rk-panel>.rk-hide{display:none!important}.rk-panel>button:not(.rk-lv){flex:none;min-height:36px!important;padding:4px!important;margin:4px 0 0!important}.rk-panel .rk-name{font-size:12px!important;line-height:1.15!important;padding:2px 1px!important}.rk-panel .rk-num{min-width:18px;height:18px;line-height:18px;font-size:11px;top:3px;right:3px}.rk-panel .rk-grid{gap:6px!important}.rk-panel .rk-stars{font-size:10px;top:3px;left:3px}.rk-panel .rk-lv{border-width:2px!important;border-radius:10px!important}}',
  ].join('');
  document.head.appendChild(css);
  var digits = function (n) { return document.documentElement.lang === 'en' || cfg.western ? String(n) : String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  // the number is already in the corner
  var bare = function (html) { return html.replace(/(^|>)\s*[0-9٠-٩]+\.\s*/g, '$1'); };
  // inline and important: the shared short-screen layout squeezes plain number squares
  function layout() {
    var cards = document.querySelectorAll(cfg.cards);
    if (!cards.length) return;
    var wide = window.innerWidth > window.innerHeight;
    for (var k = 0; k < cards.length; k++) cards[k].style.setProperty('height', 'auto', 'important');
    var cols = wide ? (cfg.wide || (cards.length > 14 ? 8 : cards.length > 12 ? 6 : cards.length > 8 ? 6 : cards.length > 4 ? 5 : 4)) : (cfg.tall || 2);
    // a game may keep its levels in several rows (one per world): dress each of them
    var grids = [];
    for (var g = 0; g < cards.length; g++) if (grids.indexOf(cards[g].parentElement) < 0) grids.push(cards[g].parentElement);
    // a game that flattens its rows into one grid on a sideways phone does that in its own style sheet
    if (cfg.free && wide && window.innerHeight <= 520) { grids.forEach(function (grid) { grid.removeAttribute('style'); }); return; }
    grids.forEach(function (grid) {
      grid.classList.add('rk-grid');
      grid.style.setProperty('grid-template-columns', 'repeat(' + cols + ',minmax(0,1fr))', 'important');
      grid.style.setProperty('gap', wide ? '7px' : '9px', 'important');
      grid.style.setProperty('width', '100%', 'important');
      grid.style.setProperty('grid-auto-rows', 'max-content', 'important');
      grid.style.setProperty('align-content', 'start', 'important');
      if (wide) { grid.style.setProperty('flex', 'none', 'important'); grid.style.setProperty('max-height', 'none', 'important'); grid.style.setProperty('overflow', 'visible', 'important'); }
      grid.style.setProperty('display', 'grid', 'important');
    });
  }
  window.addEventListener('resize', layout);
  function dress() {
    var cards = document.querySelectorAll(cfg.cards), fresh = false, next = -1;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (!/\b(lock|off)\b/.test(c.className) && !c.disabled) next = i;
      if (c.querySelector('.rk-art')) {
        // the second language is written into the game's own label after the card appears: copy it over
        var from = cfg.name && c.querySelector(cfg.name), to = c.querySelector('.rk-name');
        if (from && to && bare(from.innerHTML).length > to.innerHTML.length) to.innerHTML = bare(from.innerHTML);
        continue;
      }
      fresh = true;
      var said = c.textContent || '', locked = /\b(lock|off)\b/.test(c.className) || c.disabled;
      var im = document.createElement('img');
      im.className = 'rk-art'; im.alt = ''; im.src = 'levels/' + i + '.webp';
      var face = document.createElement('span'); face.className = 'rk-face';
      var num = document.createElement('span'); num.className = 'rk-num'; num.textContent = digits(i + 1);
      var stars = document.createElement('span'); stars.className = 'rk-stars';
      var got = (said.match(/⭐|★/g) || []).length;
      stars.textContent = locked ? '🔒' : got ? new Array(got + 1).join('⭐') : '';
      var name = document.createElement('span'); name.className = 'rk-name';
      var src = cfg.name && c.querySelector(cfg.name);
      if (src) name.innerHTML = bare(src.innerHTML); else if (cfg.title && c.title) name.textContent = c.title;
      face.appendChild(num); face.appendChild(stars);
      c.appendChild(im); if (name.textContent) c.appendChild(name); c.appendChild(face);
      c.classList.add('rk-lv'); if (locked) c.classList.add('rk-locked');
    }
    if (!fresh) return;
    if (next >= 0) cards[next].classList.add('rk-next');
    var panel = cfg.panel && document.querySelector(cfg.panel);
    if (panel) {
      panel.classList.add('rk-panel');
      // on a sideways phone the headings and the way out (the corner button does that) make room for the levels
      for (var k = 0; k < panel.children.length; k++) {
        var kid = panel.children[k];
        if (kid.querySelector('.rk-lv')) continue;
        // rows the child presses (a choice of car, the museum) stay; headings and the way out go
        if (kid.tagName === 'BUTTON' ? /خروج|رجوع|exit|back/i.test(kid.textContent) : !kid.querySelector('button')) kid.classList.add('rk-hide');
      }
    }
    layout();
  }
  new MutationObserver(dress).observe(document.documentElement, { childList: true, subtree: true });
  dress();
})();
