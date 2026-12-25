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
  st.textContent += '.rk-menu [data-sk="on"],.rk-menu [data-sk="off"]{position:fixed !important;top:10px !important;left:10px !important;bottom:auto !important;right:auto !important;transform:none !important;z-index:50}';
  document.head.appendChild(st);
  var BACK = /^(←|→|⬅|➡|⬅️|➡️|◀|▶️?|‹|›|خروج|رجوع|exit|back|✕|✖|✖️|❌)$/i, SND = /^(🔊|🔇|🔈|🔉|🔔|🔕)$/, PAU = /^(⏸|⏸️|II|❚❚|‖)$/;
  function kind(b) {
    var t = (b.getAttribute('data-sk-t') || b.textContent || '').trim(), a = (b.getAttribute('aria-label') || '').trim();
    if (b.hasAttribute('data-sk')) return null;
    var w = b.offsetWidth, h = b.offsetHeight; if (!w || w > 110 || h > 110) return null; // wide menu pills keep their own look
    if (SND.test(t) || /^(sound|mute|صوت)$/i.test(a)) return 'snd';
    if (PAU.test(t) || /^(pause|paused|إيقاف)$/i.test(a)) return 'pause';
    // an arrow low on the screen moves the player (fox family, dressing-up): only one near the top means "back"
    if (/^(←|→|⬅|➡|⬅️|➡️|◀|▶️?|‹|›)$/.test(t) && !/^(exit|back|رجوع|خروج)$/i.test(a) && b.getBoundingClientRect().top > window.innerHeight * 0.4) return null;
    if (BACK.test(t) || /^(exit|back|رجوع|خروج)$/i.test(a)) return 'back';
    return null;
  }
  function snd(t) { return /🔇|🔕/.test(t) ? 'off' : 'on'; }
  var busy = false;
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
    uncover();
    busy = false;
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
    var own = document.getElementById('rk-exit'), bs = document.querySelectorAll('button'), exit = null, top = false;
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (b === own || !b.getClientRects().length) continue;
      if (b.getAttribute('data-sk') === 'back') top = true;
      else if (/^(خروج|exit)$/i.test((b.textContent || '').trim())) exit = b;
    }
    if (!exit || top) { if (own) own.remove(); return; }
    if (!own) {
      own = document.createElement('button');
      own.id = 'rk-exit'; own.type = 'button';
      own.setAttribute('data-sk', 'back'); own.setAttribute('data-sk-k', 'back');
      own.setAttribute('aria-label', (exit.textContent || '').trim());
      own.style.cssText = 'position:fixed;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));z-index:60;cursor:pointer';
      own.onclick = function () { if (own.rkExit && own.rkExit.isConnected) own.rkExit.click(); };
      document.body.appendChild(own);
    }
    own.rkExit = exit;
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
