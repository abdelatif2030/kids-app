// Shows the game's painted picture (poster.webp, next to index.html) behind its menu panels; hidden again while playing.
// The app's web build calls window.rkMenuBg(host, folderUrl, name); a game's own page runs it on #game.
window.rkMenuBg = function (host, base, gname) {
  if (!host) return;
  var bg = document.createElement('div');
  bg.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;background:#000 url("' + base + 'poster.webp") center/cover no-repeat;opacity:0;pointer-events:none';
  // the game's hero (hero.webp, cut from the owner's character sheet) stands beside the menu on wide screens
  var hero = document.createElement('img'); hero.alt = ''; hero.decoding = 'async';
  hero.style.cssText = 'position:absolute;left:2%;bottom:0;height:58%;max-width:30%;object-fit:contain;object-position:left bottom;opacity:0;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))';
  var heroOk = false; hero.onload = function () { heroOk = true; }; hero.onerror = function () { heroOk = false; };
  // only games that ship a hero.webp ask for it (a missing file would log a 404 in the console); add the game folder here when a hero is added
  var HERO_GAMES = ['barrel_knights','card_battle','castaway_raft','cloud_dash','deep_sea','dino_grow','dune_titans','fox_family','frost_coil','gem_quarry','golden_tail','gum_ball','gummy_squad','hero_tower','hop_world','hot_spring','hungry_frog','ice_rink','marble_dozer','mars_farm','nutmeg_rush','pin_puzzle','pumpkin_pie','rhythm','rug_cleaning','sky_ace','sky_capy','sweet_tray','temple_army','tomb_puzzle','trick_or_treat','viking_sling','winter_camp','zombie_rooftop'];
  if (HERO_GAMES.indexOf(gname) >= 0) hero.src = base + 'hero.webp';
  function root() { return host.querySelector('[class$="-layer"],[class*="-layer "]'); }
  function menuUp() { var p = host.querySelectorAll('[class*="-panel"],[class*="-tracks"],.sh-card,.ar-card,.as-card,.rs-card,.fz-menu,.hw-card,.gq-card'); for (var i = 0; i < p.length; i++) { if (p[i].offsetParent !== null && !p[i].classList.contains('gq-panel')) return true; } // any visible game logo means a title screen (most games have no "panel" class)
  var m = host.querySelectorAll('[class$="-logo"],[class*="-logo "],.sc-biglogo,.nm-title2,.fx-map'); for (var j = 0; j < m.length; j++) if (m[j].getClientRects().length) return true; return false; }
  var busy = false;
  function sync() {
    if (busy) return; busy = true;
    var r = root(); if (r && (hero.nextSibling !== r || bg.nextSibling !== hero)) { r.parentNode.insertBefore(bg, r); r.parentNode.insertBefore(hero, r); }
    var up = r && menuUp(); bg.style.opacity = up ? '1' : '0';
    hero.style.opacity = up && heroOk && window.innerWidth / window.innerHeight > 1.5 ? '1' : '0';
    busy = false;
  }
  // games move bars and sticks by style every frame: after a quiet moment at once, otherwise at most ten times a second
  var last = -1e9, due = 0;
  function run() { due = 0; last = performance.now(); sync(); }
  new MutationObserver(function () {
    if (due) return;
    var wait = 100 - (performance.now() - last);
    if (wait <= 0) run(); else due = setTimeout(run, wait);
  }).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
  run();
};
(function () {
  var host = document.getElementById('game');
  if (host) window.rkMenuBg(host, '', location.pathname.split('/').slice(-2, -1)[0]);
})();
