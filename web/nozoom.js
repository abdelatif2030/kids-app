(function(){var o={passive:false};document.addEventListener("gesturestart",function(e){e.preventDefault()},o);document.addEventListener("gesturechange",function(e){e.preventDefault()},o);document.addEventListener("touchmove",function(e){if(e.touches&&e.touches.length>1)e.preventDefault()},o);document.addEventListener("dblclick",function(e){e.preventDefault()},o)})();
// A swipe that starts at the very edge of an iPhone screen is the browser's own "back": in a game that drags from side to
// side it slid the whole game out of the screen and in again. Taken over here, except on the page's own buttons (their
// click would be lost).
document.addEventListener('touchstart', function (e) {
  var t = e.touches[0];
  if (!t || (t.clientX > 22 && t.clientX < window.innerWidth - 22)) return;
  if (e.target && e.target.closest && e.target.closest('button,a,input,textarea,select,label,[role=button]')) return;
  if (e.cancelable) e.preventDefault();
}, { passive: false });
