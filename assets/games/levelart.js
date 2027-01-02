// Level cards with a picture of the level itself (photographed inside the game, assets/games/<game>/levels/<n>.webp).
// The card becomes the picture: the number in a medal, a lock or the stars, and the name in both languages on it.
// A game is listed in GAMES below. Its index.html adds <script src="../levelart.js" data-game="<folder>">; on the web the
// app calls window.rkLevelArt(folder, baseUrl) itself and keeps the function it returns to stop when the game closes.
(function () {
  // one table for both ways a game runs: its own page on phones, and inside the app's page on the web
  var GAMES = {
    sunset_highway: {cards: '.sh-lv', name: '.sh-nm', panel: '.sh-card'},
    nutmeg_rush: {cards: '.nm-lvl', name: 'span:nth-child(2)', panel: '.nm-card'},
    pin_puzzle: {cards: '.pp-lv', title: '1', stars: 'b:first-child', panel: '.pp-card'},
    tomb_puzzle: {cards: '.tp-lvb', panel: '.tp-card'},
    hungry_frog: {cards: '.hf-node', name: '.nm', panel: '.hf-card'},
    golden_tail: {cards: '.gt-node', title: '1', panel: '.gt-panel', center: '1'},
    gum_ball: {stars: 'i:not(.off)', cards: '.gb-level', name: 'b', panel: '.gb-pick'},
    dune_titans: {cards: '.mr-node', title: '1', panel: '.mr-panel', center: '1'},
    rain_circuit: {cards: '.mr-node', title: '1', panel: '.mr-panel', center: '1'},
    moto_race: {cards: '.mr-node', title: '1', panel: '.mr-panel', center: '1'},
    samurai: {cards: '.sa-node', title: '1', panel: '.sa-panel', center: '1'},
    happy_farm: {cards: '.hf-node', title: '1', panel: '.hf-panel', center: '1'},
    air_race: {cards: '.ar-course', name: '.nm', panel: '.ar-card', center: '1'},
    zombie_rooftop: {cards: '.zr-node', name: '.nm', panel: '.zr-panel', center: '1'},
    rhythm: {cards: '.rh-rec', name: '.lbl', panel: '.rh-panel', row: '1'},
    viking_sling: {cards: '.vs-lv', panel: '.vs-card'},
    temple_army: {cards: '.ta-env', name: 'span', panel: '.ta-card'},
    sweet_tray: {cards: '.st-lv', panel: '.st-card'},
    splash_race: {cards: '.sp-lv', name: 'em rb-name', panel: '.sp-panel'},
    barrel_knights: {cards: '.bk-lv', name: '.bk-lvn', panel: '.bk-card'},
    ball_scoop: {cards: '.bs-lv', panel: '.bs-card'},
    ice_rink: {cards: '.ir-lv', panel: '.ir-card'},
    jungle_adventure: {cards: '.ja-card', name: '.nm', panel: '.ja-center', center: '1'},
    ocean_defense: {cards: '.od-reef', name: '.nm'},
    fox_family: {cards: '.fx-place', name: '.fx-names', panel: '.fx-card'},
    fizz_runner: {cards: '.fz-env', name: 'span:nth-child(2)', panel: '.fz-card'},
    deep_sea: {cards: '.ds-lv', name: '.nm', panel: '.ds-card'},
    carnival_race: {stars: '.no-stars', cards: '.cr-track', name: '.nm', panel: '.cr-center', center: '1'},
    alien_sky: {cards: '.as-lv', name: 'small', panel: '.as-card'},
    archer_bridge: {cards: '.ab-lv', panel: '.ab-card'},
    castaway_raft: {cards: '.cr-lv', panel: '.cr-card'},
    chomp_maze: {cards: '.cm-lv', panel: '.cm-card'},
    cloud_dash: {cards: '.cd-lv', panel: '.cd-card'},
    coastal_drive: {cards: '.cd-level', name: 'span'},
    frost_coil: {cards: '.fc-lvbtn', panel: '.fc-card'},
    gem_quarry: {cards: '.gq-lv', name: '.gq-ln', panel: '.gq-card'},
    hamster_warrior: {cards: '.hw-lv', panel: '.hw-card'},
    hop_world: {cards: '.hw-lv', name: 'small', panel: '.hw-card'},
    hot_spring: {cards: '.hs-lv', name: 'span', panel: '.hs-card'},
    ice_dragon: {cards: '.id-lv', name: 'small', panel: '.id-card'},
    marble_dozer: {cards: '.md-lv', panel: '.md-card'},
    mud_trail: {cards: '.mt-lv', panel: '.mt-card'},
    nile_boats: {cards: '.nb-lv', panel: '.nb-card'},
    nile_roll: {cards: '.nr-lv', title: '1', panel: '.nr-card'},
    rhino_summit: {cards: '.rs-lv', name: 'small', panel: '.rs-card'},
    sky_ace: {cards: '.sa-lv', panel: '.sa-card'},
    sky_jumper: {cards: '.sj-lv', panel: '.sj-card', free: '1'},
    snow_train: {cards: '.st-lv', panel: '.st-card'},
    space_store: {cards: '.ss-st', name: 'span', panel: '.ss-panel'},
    squad_shooter: {cards: '.sq-lv', panel: '.sq-card'},
    trick_or_treat: {cards: '.tt-lv', panel: '.tt-card'},
    winter_camp: {cards: '.wc-place', name: 'span', panel: '.wc-card'},
  };
  var css = document.createElement('style');
  css.textContent = [
    '.rk-lv{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;padding:0!important;overflow:hidden;height:auto!important;aspect-ratio:auto!important;min-height:0!important;min-width:0!important;width:100%!important;border-radius:14px!important;border:3px solid #fff!important;background:#fff6dc!important;font-size:0!important;box-shadow:0 5px 0 rgba(0,0,0,.3),0 8px 14px rgba(0,0,0,.25)!important;opacity:1!important;filter:none!important}',
    '.rk-lv>:not(.rk-art):not(.rk-face):not(.rk-name){display:none!important}',
    '.rk-lv:active{transform:scale(.96)}',
    '.rk-lv::before,.rk-lv::after{display:none!important}',
    '.rk-lv.rk-lv>img.rk-art{display:block!important;width:100%!important;height:auto!important;max-width:none!important;max-height:none!important;min-height:0!important;aspect-ratio:3/2!important;object-fit:cover;flex:none!important;margin:0!important;pointer-events:none}',
    // a painted skin sizes its own cards and columns: the picture cards win
    '.rk-lv.rk-lv.rk-lv.rk-lv{left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;transform:none!important;height:auto!important;border-radius:12px!important;color:#4a2a06!important;width:100%!important;min-height:0!important;padding:0!important;background:#fff6dc!important;border:3px solid #fff!important;margin:0!important}.rk-lv.rk-lv.rk-lv.rk-next{border-color:#ffd23a!important}.rk-grid.rk-grid.rk-grid{margin-top:0!important}',
    '@media (orientation:landscape) and (max-height:520px){.rk-panel.rk-panel.rk-panel.rk-center{padding:6px 0!important}}',
    '@media (orientation:landscape){.rk-panel.rk-center{left:0!important;right:0!important;margin-left:auto!important;margin-right:auto!important}}',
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

  window.rkLevelArt = function (game, base) {
  var cfg = GAMES[game];
  if (!cfg) return function () {};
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
    for (var g = 0; g < cards.length; g++) { var holder = cfg.row ? cards[g].parentElement.parentElement : cards[g].parentElement; if (grids.indexOf(holder) < 0) grids.push(holder); }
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
      if (cfg.row) { var row = c.parentElement; row.style.setProperty('display', 'contents', 'important'); for (var r = 0; r < row.children.length; r++) if (row.children[r] !== c) row.children[r].style.setProperty('display', 'none', 'important'); }
      fresh = true;
      var said = c.textContent || '', locked = /\b(lock|off)\b/.test(c.className) || c.disabled;
      var im = document.createElement('img');
      im.className = 'rk-art'; im.alt = ''; im.src = (base || '') + 'levels/' + i + '.webp';
      var face = document.createElement('span'); face.className = 'rk-face';
      var num = document.createElement('span'); num.className = 'rk-num'; num.textContent = digits(i + 1);
      var stars = document.createElement('span'); stars.className = 'rk-stars';
      var earned = cfg.stars ? [].map.call(c.querySelectorAll(cfg.stars), function (e) { return e.textContent; }).join('') : said; // some cards also print empty or difficulty stars
      var got = (earned.match(/⭐|★/g) || []).length;
      stars.textContent = locked ? '🔒' : got ? new Array(got + 1).join('⭐') : '';
      var name = document.createElement('span'); name.className = 'rk-name';
      var src = cfg.name && (cfg.row ? c.closest('[class]:not(button)') : c).querySelector(cfg.name);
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
      if (cfg.center) panel.classList.add('rk-center');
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
  var watch = new MutationObserver(dress);
  watch.observe(document.documentElement, { childList: true, subtree: true });
  dress();
  return function () { watch.disconnect(); window.removeEventListener('resize', layout); };
  };

  var tag = document.currentScript; // settings sit on the tag itself: the site's security policy blocks inline scripts
  if (tag && tag.dataset.game) window.rkLevelArt(tag.dataset.game, '');
})();
