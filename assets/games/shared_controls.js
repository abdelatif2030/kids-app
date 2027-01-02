// Many games write their score and bar labels on every frame. Writing the text that is already there still rebuilds the
// text node and re-lays out the page, so those writes are skipped.
(function () {
  var d = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  if (!d || !d.configurable) return;
  Object.defineProperty(Node.prototype, 'textContent', { configurable: true, enumerable: d.enumerable, get: d.get, set: function (v) {
    var c = this.firstChild;
    if (c && c === this.lastChild && c.nodeType === 3 && (typeof v === 'string' || typeof v === 'number') && c.data === String(v)) return;
    d.set.call(this, v);
  } });
})();
// Level and section screens on a phone held sideways (owner, 2027-01-02): the lists were one thin column in a tiny window.
// Here they get a wide card and many columns, so the levels are seen at a glance. Only screens shorter than 520px.
(function () {
  var H = 'html body ', I = ' !important;';
  var card = function (c, w) { return H + c + '{width:min(96vw,' + (w || 720) + 'px)' + I + 'max-width:96vw' + I + 'max-height:96vh' + I + '}'; };
  var grid = function (sel, n, gap) { return H + sel + '{display:grid' + I + 'grid-template-columns:repeat(' + n + ',minmax(0,1fr))' + I + 'gap:' + (gap || 6) + 'px' + I + 'width:100%' + I + 'max-width:100%' + I + '}'; };
  var css = ''
    // plane race: fifteen stops in four columns, the two buttons and «let us fly» side by side
    + card('.ar-card') + H + '.ar-card{flex-direction:row' + I + 'flex-wrap:wrap' + I + 'justify-content:center' + I + 'align-content:center' + I + 'padding:22px 38px 18px' + I + '}'
    + H + '.ar-card>.ar-big{margin:0' + I + '}' + grid('.ar-courses', 4, 4) + H + '.ar-courses{flex:0 1 100%' + I + '}'
    + H + '.ar-course{padding:2px 6px' + I + 'gap:4px' + I + 'min-height:58px' + I + 'font-size:12px' + I + '}' + H + '.ar-course>span:last-child:not(:nth-child(2)){display:none' + I + '}'
    + H + '.ar-course .no{min-width:0' + I + 'font-size:12px' + I + '}' + H + '.ar-course *{font-size:12px' + I + 'line-height:1.15' + I + '}'
    + H + '.ar-duo{width:auto' + I + 'max-width:none' + I + '}'
    // sunset highway: the roads three abreast, season names across
    + card('.sh-card') + grid('.sh-card>div:has(>.sh-btn)', 3) + H + '.sh-card>div:has(>.sh-btn)>:not(.sh-btn){grid-column:1/-1}'
    + H + '.sh-card>div:has(>.sh-btn)>.sh-btn{min-height:52px' + I + 'padding:4px' + I + 'margin:0' + I + '}'
    // oasis dragon, cleopatra spring: more columns, the long how-to line steps aside on the level map
    + card('.id-card') + grid('.id-card>div:has(>.id-btn:nth-child(6))', 4) + H + '.id-card:has(>div>.id-btn:nth-child(6))>.id-small{display:none' + I + '}'
    + card('.hs-card') + grid('.hs-road', 6) + H + '.hs-card:has(.hs-road)>.hs-small{display:none' + I + '}'
    // hero tower: the floors side by side
    + card('.ht-card') + grid('.ht-tower', 4) + H + '.ht-tower>:not(.ht-seg){display:none' + I + '}' + H + '.ht-tower>.ht-seg{width:100%' + I + 'margin:0' + I + '}'
    // fox family, space store, sky jumper, record shop, rug yard
    + card('.fx-card.fx-menu') + grid('.fx-places', 6) + H + '.fx-places{width:100%' + I + '}'
    + card('.ss-panel.ss-mapp') + grid('.ss-list', 6)
    + card('.sj-card.sj-map') + grid('.sj-worlds', 4) + H + '.sj-world{padding:3px 5px' + I + 'min-height:0' + I + '}'
    + card('.rh-panel') + grid('.rh-shelf', 3) + H + '.rh-logo{max-height:44px' + I + '}'
    + card('.rc-card') + grid('.rc-lvs', 6) + H + '.rc-lvs>div{grid-column:1/-1}' + H + '.rc-lv{height:74px' + I + 'min-height:0' + I + 'width:100%' + I + '}'
    // the moons: eight rounds in two rows of four
    + card('.as-card') + grid('.as-card>div:has(>.as-btn:nth-child(6))', 4) + card('.rs-card') + grid('.rs-card>div:has(>.rs-btn:nth-child(6))', 4)
    + H + '.as-card>div>.as-btn,' + H + '.rs-card>div>.rs-btn{min-height:0' + I + 'height:72px' + I + 'padding:2px' + I + 'font-size:12px' + I + '}'
    // numbered level squares
    + card('.sq-card') + card('.hw-card') + card('.cm-card') + card('.ab-card')
    + grid('.sq-lvs', 10) + grid('.hw-lvs', 10) + grid('.cm-lvs', 10) + grid('.ab-lvs', 10)
    + H + '.sq-lv,' + H + '.hw-lv,' + H + '.cm-lv,' + H + '.ab-lv{height:54px' + I + 'min-height:0' + I + 'width:100%' + I + '}'
    + H + '.sq-bld,' + H + '.hw-bld,' + H + '.ab-bld{height:56px' + I + 'padding:2px' + I + '}'
    + H + '.sq-card:has(.sq-lvs)>.sq-small,' + H + '.hw-card:has(.hw-lvs)>.hw-small,' + H + '.cm-card:has(.cm-lvs)>.cm-small,' + H + '.ab-card:has(.ab-lvs)>.ab-small{display:none' + I + '}'
    + card('.fc-card') + grid('.fc-grid', 9) + H + '.fc-lvbtn{width:100%' + I + 'height:52px' + I + '}'
    + card('.gq-card') + grid('.gq-lvs', 8)
    // the road map of the coast: lower cards so two seasons show
    + H + '.cd-detail{padding-block:4px' + I + '}' + H + '.cd-lvrow>*{height:86px' + I + 'min-height:0' + I + '}';
  var st = document.createElement('style');
  // tiles a sideways phone still could not show whole: lower them and their text
  function low(sel, h, font) { css += sel + '{min-height:0!important;height:' + h + 'px!important;font-size:' + font + 'px!important;line-height:1.15!important;padding:2px 4px!important;gap:1px!important;overflow:hidden}' + sel + ' .rb-en{font-size:' + (font - 1) + 'px!important;line-height:1.1!important}'; }
  low('.sh-card>div .sh-btn', 84, 12); low('.hs-road .hs-lv', 78, 11); low('.ss-list .ss-st', 88, 11); low('.gq-lvs .gq-lv', 94, 10); low('.fx-places .fx-place', 78, 10);
  css += '.fx-places .fx-place .ic{font-size:18px!important}.fx-places .fx-place .pad{font-size:11px!important}.fx-places .fx-place .stars{font-size:9px!important}.fx-card h2{margin:0!important;font-size:18px!important}.fx-card .fx-cbtn.alt{width:34px!important;height:34px!important;min-height:0!important;font-size:12px!important}';
  css += '.sj-card .sj-worlds{grid-template-columns:repeat(5,minmax(0,1fr))!important}.rc-card .rc-lvs .rc-lv{height:auto!important;max-height:none!important;overflow:visible!important}.sj-worlds{grid-template-columns:repeat(5,1fr)!important}.rc-lvs{grid-template-columns:repeat(6,1fr)!important;grid-auto-rows:max-content!important}.rc-lvs .rc-lv{font-size:10px!important}.rc-lvs .rc-lv canvas{height:36px!important;flex:none}.rc-lvs .rc-lv small,.rc-lvs .rc-lv .rb-en{font-size:9px!important}';
  st.textContent = '@media (orientation:landscape) and (max-height:520px){' + css + '}';
  document.head.appendChild(st);
})();
// One look for the back / sound / pause buttons in EVERY fun game: the same glossy violet round buttons (pictures in ../ui/kit).
// It only changes how those buttons look (picture instead of an arrow/emoji); position, size class and behaviour stay the game's own.
(function () {
  var K = '../../ui/kit/'; // overridden below from this script's own url
  var me = document.currentScript; var base = me ? me.src.replace(/shared_controls\.js.*$/, '') : '';
  // Flutter serves games from assets/games/<g>/; the kit lives in assets/ui/kit (two levels up from the game page)
  var kit = base.replace(/games\/$/, 'ui/kit/'); if (kit === base) kit = base + 'ui/kit/';
  var st = document.createElement('style');
  st.textContent = '[data-sk]{background-color:transparent !important;background-repeat:no-repeat !important;background-position:center !important;background-size:contain !important;border:none !important;box-shadow:none !important;'
    + 'font-size:0 !important;color:transparent !important;text-shadow:none !important;padding:0 !important;min-width:0 !important;width:clamp(46px,13vmin,64px) !important;height:clamp(46px,13vmin,64px) !important;border-radius:50% !important;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35));transition:transform .08s}'
    + '[data-sk]:active{transform:scale(.92)}[data-sk]>*{display:none !important}'
    + '[data-sk="back"]{background-image:url(' + kit + 'back.webp) !important}[data-sk="on"]{background-image:url(' + kit + 'sound_on.webp) !important}'
    + '[data-sk="off"]{background-image:url(' + kit + 'sound_off.webp) !important}[data-sk="pause"]{background-image:url(' + kit + 'pause.webp) !important}';
  st.textContent += '.rk-menu [data-sk="on"]:not([data-rk-own]),.rk-menu [data-sk="off"]:not([data-rk-own]){position:fixed !important;top:10px !important;right:10px !important;bottom:auto !important;left:auto !important;transform:none !important;z-index:50}';
  // long menu lists scroll with a slim see-through bar, never the wide white one
  st.textContent += '#game *,[class$="-panel"],[class*="-panel "]{scrollbar-width:thin;scrollbar-color:rgba(150,110,70,.55) transparent}';
  document.head.appendChild(st);
  var BACK = /^(←|→|⬅|➡|⬅️|➡️|◀|▶️?|‹|›|خروج|رجوع|exit|back|✕|✖|✖️|❌)$/i, SND = /^(🔊|🔇|🔈|🔉|🔔|🔕)$/, PAU = /^(⏸|⏸️|II|❚❚|‖)$/;
  function kind(b) {
    var t = (b.getAttribute('data-sk-t') || b.textContent || '').trim(), a = (b.getAttribute('aria-label') || '').trim();
    if (b.hasAttribute('data-sk')) return null;
    // the words first: measuring a button makes the browser lay the page out, so only the few candidates are measured
    if (!(SND.test(t) || PAU.test(t) || BACK.test(t) || /^(sound|mute|صوت|pause|paused|إيقاف|exit|back|رجوع|خروج)$/i.test(a))) return null;
    var w = b.offsetWidth, h = b.offsetHeight; if (!w || w > 110 || h > 110) return null; // wide menu pills keep their own look
    if (SND.test(t) || /^(sound|mute|صوت)$/i.test(a)) return 'snd';
    if (PAU.test(t) || /^(pause|paused|إيقاف)$/i.test(a)) return 'pause';
    // an arrow low on the screen moves the player (fox family, dressing-up): only one near the top means "back"
    if (/^(←|→|⬅|➡|⬅️|➡️|◀|▶️?|‹|›)$/.test(t) && !/^(exit|back|رجوع|خروج)$/i.test(a) && b.getBoundingClientRect().top > window.innerHeight * 0.4) return null;
    // a written «خروج / رجوع» inside a menu card stays a written button: turned into an arrow it lands on its neighbours
    if (/^(خروج|رجوع|exit|back)$/i.test(t) && b.closest('[class*="-menu"],[class*="-panel"],[class*="-card"]')) return null;
    if (BACK.test(t) || /^(exit|back|رجوع|خروج)$/i.test(a)) return 'back';
    return null;
  }
  function snd(t) { return /🔇|🔕/.test(t) ? 'off' : 'on'; }
  var busy = false;
  // No dragging a card up to reach its buttons (owner, 2027-01-02): a result, menu or shop card taller than the screen
  // is shrunk until all of it shows. One far too long (below 58%) still scrolls, with the whole screen height.
  function fitCards() {
    var all = document.querySelectorAll('[class*="-dim"]>[class*="-card"],[class*="-dim"]>[class*="-panel"]');
    for (var i = 0; i < all.length; i++) {
      var c = all[i], room = window.innerHeight - 10, key = window.innerWidth + 'x' + window.innerHeight + ':' + c.scrollHeight;
      if (!c.offsetHeight || c.rkFit === key) continue;
      if (c.rkFit) { c.style.removeProperty('zoom'); c.style.removeProperty('max-height'); }
      var tall = c.scrollHeight + c.offsetHeight - c.clientHeight;
      if (c.scrollHeight > c.clientHeight + 3) {
        var z = Math.min(1, room / tall);
        if (z >= 0.58) { c.style.setProperty('zoom', String(Math.floor(z * 100) / 100)); c.style.setProperty('max-height', Math.floor(room / z) + 'px', 'important'); }
        else c.style.setProperty('max-height', room + 'px', 'important');
      }
      c.rkFit = window.innerWidth + 'x' + window.innerHeight + ':' + c.scrollHeight;
    }
  }
  window.addEventListener('resize', function () { setTimeout(ask, 60); });
  function scan() {
    if (busy) return; busy = true;
    var bs = document.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], k = kind(b);
      if (k) { b.setAttribute('data-sk-t', (b.textContent || '').trim()); b.setAttribute('data-sk', k === 'snd' ? snd(b.textContent) : k); b.setAttribute('data-sk-k', k); }
      else if (b.getAttribute('data-sk-k') === 'snd') { var t = (b.textContent || '').trim(); if (SND.test(t)) b.setAttribute('data-sk', snd(t)); }
    }
    var menu = document.querySelector('[class*="-panel"],[class*="-tracks"]'); document.documentElement.classList.toggle('rk-menu', !!(menu && menu.offsetParent));
    exitCorner();
    backLeft();
    uncover();
    fitCards();
    // a card is up: the score pills behind it are put away, so the back button in the corner covers nothing
    var up = !!document.querySelector('[class*="-dim"]>[class*="-card"]');
    document.documentElement.classList.toggle('rk-carded', up);
    if (up && !document.getElementById('rk-carded-css')) { var st = document.createElement('style'); st.id = 'rk-carded-css'; st.textContent = ['-hud','-top','-pill'].map(function (k) { return 'html.rk-carded [class*="' + k + '"]:not([class*="-dim"],[class*="-dim"] *){visibility:hidden!important}'; }).join('') + 'html.rk-carded [class*="-dim"],html.rk-carded [class*="-dim"] *{visibility:visible}'
      // the way back and the sound switch live in those same bars: they must never go with them
      + 'html.rk-carded [data-sk="back"],html.rk-carded [data-sk-k="snd"],html.rk-carded [data-sk="back"] *,html.rk-carded [data-sk-k="snd"] *{visibility:visible!important}'; document.head.appendChild(st); }
    busy = false;
  }
  // The way back is always at the top LEFT, in every game and both ways of holding the phone (owner, 2027-01-02). A game
  // button already standing there takes the corner the back button came from.
  function backLeft() {
    var bs = document.querySelectorAll('button[data-sk="back"]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], hub = !!b.closest('.gw-hub');
      var r = b.getBoundingClientRect();
      if (!r.width || r.top > window.innerHeight * 0.3) continue; // a «رجوع» low on the screen belongs to its card
      var s = b.style;
      // one already on the left stays in its own row (pinning it would pull the title under it)
      if (r.left + r.width / 2 > window.innerWidth / 2) {
        s.setProperty('position', hub ? 'absolute' : 'fixed', 'important');
        s.setProperty('left', 'max(10px, env(safe-area-inset-left))', 'important');
        s.setProperty('top', 'max(10px, env(safe-area-inset-top))', 'important');
        s.setProperty('right', 'auto', 'important'); s.setProperty('bottom', 'auto', 'important');
        s.setProperty('margin', '0', 'important'); s.setProperty('transform', 'none', 'important');
        if (!hub) s.setProperty('z-index', '60', 'important'); // the girls' hub lies under the open game on purpose
      }
      else continue;
      var a = b.getBoundingClientRect(), others = document.querySelectorAll('button');
      for (var j = 0; j < others.length; j++) {
        var o = others[j];
        if (o === b || o.getAttribute('data-sk') === 'back' || !!o.closest('.gw-hub') !== hub) continue;
        var q = o.getBoundingClientRect();
        if (!q.width || q.width > 220 || q.height > 110) continue;
        if (!(a.left < q.right - 2 && q.left < a.right - 2 && a.top < q.bottom - 2 && q.top < a.bottom - 2)) continue;
        o.style.setProperty('position', 'fixed', 'important');
        o.style.setProperty('left', 'auto', 'important'); o.style.setProperty('right', 'max(10px, env(safe-area-inset-right))', 'important');
        o.style.setProperty('top', Math.round(q.top) + 'px', 'important'); o.style.setProperty('bottom', 'auto', 'important');
        o.style.setProperty('margin', '0', 'important');
      }
    }
  }
  // A menu's dim layer or card is often drawn after the corner buttons and then swallows their taps (the child cannot leave):
  // lift a back / sound button that such a layer covers.
  function uncover() {
    var bs = document.querySelectorAll('button[data-sk]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], k = b.getAttribute('data-sk'), r = b.getBoundingClientRect();
      if (k === 'pause' || !r.width) continue;
      if (b.closest('.gw-hub')) continue; // the girls world hub lies under the open game on purpose: its back would leave the whole world
      var top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!top || top === b || b.contains(top) || !top.closest('[class*="-dim"],[class*="-panel"],[class*="-card"],[class*="-menu"]')) continue;
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.zIndex = '60';
      b.style.pointerEvents = 'auto';
    }
  }
  // Some menus only offer «خروج» as the last button of a card that scrolls, so on a phone a child cannot see a way out.
  // Those menus get the same round back button in the top corner as every other game; it presses the game's own exit.
  function exitCorner() {
    var own = document.getElementById('rk-exit'), bs = document.querySelectorAll('button'), exit = null, top = false, busyPlaying = false;
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (b === own) continue;
      // the way out that the level cards folded away on a sideways phone: the corner button presses it
      if (b.classList.contains('rk-hide') && !b.getClientRects().length && b.closest('.rk-panel').getClientRects().length) { exit = b; continue; }
      if (!b.getClientRects().length) continue;
      var said = ((b.getAttribute('aria-label') || '') + ' ' + (b.textContent || '')).trim();
      if (b.getAttribute('data-sk') === 'back' || /(^|\s)(رجوع|back)(\s|$)/i.test(said)) top = true;
      else if (b.getAttribute('data-sk') === 'pause') busyPlaying = true;
      else if (/^(خروج|exit)$/i.test((b.textContent || '').replace(/[^A-Za-z\u0621-\u064A]/g, ''))) exit = b;
    }
    // a screen with no way out at all (owner, 2027-01-02: the snow train's level page): give it the back button that leaves
    // the game. A screen that is being played has its pause button and keeps it that way.
    var leave = !exit && window.rkExit ? window.rkExit : !exit && window.RehlatyRace ? function () { window.RehlatyRace.postMessage('{"type":"exit"}'); } : null;
    if (top || (!exit && (busyPlaying || !leave))) { if (own) own.remove(); return; }
    if (!own) {
      own = document.createElement('button');
      own.id = 'rk-exit'; own.type = 'button';
      own.setAttribute('data-sk', 'back'); own.setAttribute('data-sk-k', 'back');
      own.setAttribute('aria-label', exit ? (exit.textContent || '').trim() : 'رجوع');
      own.style.cssText = 'position:fixed;top:max(10px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));z-index:60;cursor:pointer';
      own.onclick = function () { if (own.rkExit) { if (own.rkExit.isConnected) own.rkExit.click(); } else if (own.rkLeave) own.rkLeave(); };
      document.body.appendChild(own);
    }
    own.rkExit = exit; own.rkLeave = leave;
    // the top right corner, unless a button of the game already sits there: then the first free one of the others
    var spots = [['left', 'top'], ['right', 'top'], ['right', 'bottom'], ['left', 'bottom']];
    for (var k = 0; k < spots.length; k++) {
      var s = own.style; s.left = s.right = s.top = s.bottom = 'auto';
      s[spots[k][0]] = 'max(10px,env(safe-area-inset-' + spots[k][0] + '))'; s[spots[k][1]] = 'max(10px,env(safe-area-inset-' + spots[k][1] + '))';
      var a = own.getBoundingClientRect(), hit = false;
      for (var j = 0; j < bs.length && !hit; j++) {
        if (bs[j] === own || !bs[j].getClientRects().length) continue;
        var r = bs[j].getBoundingClientRect();
        hit = a.left < r.right && r.left < a.right && a.top < r.bottom && r.top < a.bottom;
      }
      if (!hit) break;
    }
  }
  // Games rewrite their score and bars all the time and a scan measures every button, so it runs at once after a quiet
  // moment (a new screen gets its buttons straight away) and otherwise at most five times a second.
  var last = -1e9, due = 0;
  function run() { due = 0; last = performance.now(); scan(); }
  function ask() {
    if (due) return;
    var wait = 200 - (performance.now() - last);
    if (wait <= 0) run(); else due = setTimeout(run, wait);
  }
  new MutationObserver(ask).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  scan();
})();
// A «tap here for sound» pill can appear UNDER the finger in the middle of a tap (the first touch starts the audio, which
// is still waking on a slow phone): the click then lands on the pill and the button the child pressed does nothing.
// While a tap that started elsewhere is in progress, the pill lets it through.
(function () {
  var st = document.createElement('style'), off = null, root = document.documentElement;
  st.textContent = '.rk-tapping [class*="soundpill"]{pointer-events:none !important}';
  document.head.appendChild(st);
  window.addEventListener('pointerdown', function (e) {
    if (e.target && e.target.closest && e.target.closest('[class*="soundpill"]')) return;
    clearTimeout(off); root.classList.add('rk-tapping');
  }, true);
  function end() { clearTimeout(off); off = setTimeout(function () { root.classList.remove('rk-tapping'); }, 700); }
  window.addEventListener('pointerup', end, true);
  window.addEventListener('pointercancel', end, true);
})();
// Some games never had a sound button of their own. For exactly those (listed here) this adds the same round button and
// turns everything the page plays on or off: Web Audio passes one extra volume knob, <audio> elements are muted.
(function () {
  var NO_BUTTON = ['alien_sky', 'archer_bridge', 'ball_scoop', 'castaway_raft', 'chomp_maze', 'creator_tycoon', 'gem_quarry',
    'hamster_warrior', 'honey_farm', 'hot_spring', 'ice_dragon', 'mars_farm', 'pearl_divers', 'rhino_summit', 'sky_jumper',
    'squad_shooter', 'viking_sling', 'winter_camp'];
  var game = location.pathname.split('/').slice(-2, -1)[0]; // inside the web app there is no game folder in the address
  if (NO_BUTTON.indexOf(game) < 0) return;
  var KEY = 'rk_muted_' + game, muted = false, contexts = [], loops = [];
  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) { /* private mode: sound on */ }
  if (window.AudioNode && window.AudioDestinationNode) {
    var connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to) {
      if (!(to instanceof AudioDestinationNode)) return connect.apply(this, arguments);
      var c = to.context;
      if (!c.rkGain) { c.rkGain = c.createGain(); c.rkGain.gain.value = muted ? 0 : 1; connect.call(c.rkGain, to); contexts.push(c); }
      connect.call(this, c.rkGain);
      return to;
    };
  }
  var play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    this.muted = muted;
    if (this.loop && loops.indexOf(this) < 0) loops.push(this);
    return play.apply(this, arguments);
  };
  var b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', 'sound');
  b.setAttribute('data-rk-own', ''); // places itself: the menu rule above must not pull it over the game's own corner buttons
  var spot = 0, taken = 0;
  var SPOTS = ['bottom:10px;left:10px', 'bottom:10px;right:10px', 'top:45%;left:10px', 'top:45%;right:10px', 'top:22%;left:10px', 'top:22%;right:10px'];
  function show() {
    b.textContent = muted ? '🔇' : '🔊';
    if (b.hasAttribute('data-sk')) b.setAttribute('data-sk', muted ? 'off' : 'on');
  }
  function move() { b.style.cssText = 'position:fixed;z-index:55;cursor:pointer;width:52px;height:52px;border-radius:50%;' + SPOTS[spot]; }
  // is something small (a button, a pill, a stick) already where the button is? Full-screen layers do not count.
  function busyHere() {
    var r = b.getBoundingClientRect();
    if (!r.width) return false;
    var pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 6, r.top + 6], [r.right - 6, r.top + 6], [r.left + 6, r.bottom - 6], [r.right - 6, r.bottom - 6]];
    var small = window.innerWidth * window.innerHeight * 0.25;
    for (var i = 0; i < pts.length; i++) {
      var stack = document.elementsFromPoint(pts[i][0], pts[i][1]);
      for (var j = 0; j < stack.length; j++) {
        var el = stack[j];
        if (el === b || el.tagName === 'CANVAS' || el === document.body || el === document.documentElement) continue;
        var q = el.getBoundingClientRect();
        if (q.width * q.height < small) return true;
      }
    }
    return false;
  }
  b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  b.addEventListener('click', function (e) {
    e.stopPropagation();
    muted = !muted;
    try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch (x) { /* fine */ }
    contexts.forEach(function (c) { c.rkGain.gain.value = muted ? 0 : 1; });
    loops.forEach(function (a) { a.muted = muted; });
    show();
  });
  function add() {
    move(); show(); document.body.appendChild(b);
    setInterval(function () {
      // twice in a row, so a passing toast does not make the button jump
      if (!busyHere()) { taken = 0; return; }
      if (++taken < 2) return;
      taken = 0; spot = (spot + 1) % SPOTS.length; move();
    }, 500);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
