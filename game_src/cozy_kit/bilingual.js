// Put under every Arabic stage name its English name, the same size and as clear. The build passes in the pairs it
// finds in a game's own data, so a new stage gets its English line with nothing else to write.
(function (pairs) {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;
  var known = window.__rehlatyNames;
  if (known) { Object.assign(known, pairs); return; }
  known = window.__rehlatyNames = Object.assign({}, pairs);
  var SEP = /[·\-–—:.|]\s*$/, AR = /[\u0621-\u064A]/;
  function english(text) {
    // an emoji before or after a name is not part of it
    var s = text.trim().replace(/^[^\u0621-\u064Aa-zA-Z0-9\u0660-\u0669(]+|[^\u0621-\u064Aa-zA-Z0-9\u0660-\u0669)\u061F!]+$/g, '');
    if (s.length < 3 || s.length > 70 || !AR.test(s)) return null;
    if (Object.prototype.hasOwnProperty.call(known, s)) return known[s];
    for (var ar in known) { // "round 2 · name": the name closes the line
      if (s.length > ar.length && s.slice(-ar.length) === ar) {
        var before = s.slice(0, -ar.length);
        if (SEP.test(before) || (!AR.test(before) && /\s$/.test(before))) return known[ar];
      }
    }
    return null;
  }
  function has(el, en) { return el && el.textContent.toLowerCase().indexOf(en.toLowerCase()) >= 0; }
  function mend(node) {
    var box = node.parentNode;
    if (!box || !box.closest || box.closest('svg,option,style,script,rb-name,rb-en')) return;
    var en = english(node.nodeValue);
    if (!en || has(box, en) || (box.parentNode && box.parentNode !== document.body && has(box.parentNode, en))) return;
    // elements of our own, so a game's rules for span or small never recolour the name
    var wrap = document.createElement('rb-name');
    wrap.style.cssText = 'display:inline-block;max-width:100%';
    var line = document.createElement('rb-en');
    line.style.cssText = 'display:block;font-size:.94em;line-height:1.25;font-weight:900;letter-spacing:.01em;text-transform:none;font-style:normal;font-family:Tajawal,sans-serif';
    var ltr = document.createElement('bdi');
    ltr.dir = 'ltr';
    ltr.textContent = en;
    line.appendChild(ltr);
    box.insertBefore(wrap, node);
    wrap.appendChild(node);
    wrap.appendChild(line);
  }
  function scan(n) {
    if (n.nodeType === 3) { mend(n); return; }
    if (n.nodeType !== 1) return;
    var w = document.createTreeWalker(n, 4), list = [], t;
    while ((t = w.nextNode())) list.push(t);
    list.forEach(mend);
  }
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === 'characterData') mend(r.target);
      else r.addedNodes.forEach(scan);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})
