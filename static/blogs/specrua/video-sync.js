(function () {
  function bind(g) {
    if (g.__vs) return; g.__vs = 1;
    var vids = Array.prototype.slice.call(g.querySelectorAll('video'));
    var visible = false, timer = 0, lock = 0, userPaused = false, started = false;
    function quiet(fn) { lock++; try { fn(); } finally { setTimeout(function () { lock--; }, 250); } }
    function ready() { return vids.every(function (v) { return v.readyState >= 3; }); }
    function playAll() { quiet(function () { vids.forEach(function (v) { if (!v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }); }); }
    function pauseAll() { quiet(function () { vids.forEach(function (v) { v.pause(); }); }); }
    function seekAll(t, src) { quiet(function () { vids.forEach(function (v) { if (v !== src) { try { v.currentTime = Math.min(t, (v.duration || t) - 0.01); } catch (e) {} } }); }); }
    function restart() { clearTimeout(timer); seekAll(0, null); vids.forEach(function (v) { try { v.currentTime = 0; } catch (e) {} }); if (visible && !userPaused) playAll(); }
    function kick() { if (!started && visible && ready()) { started = true; restart(); } }
    vids.forEach(function (v) {
      v.muted = true; v.playsInline = true; v.loop = false; v.autoplay = false;
      v.addEventListener('canplay', kick);
      v.addEventListener('ended', function () { if (!userPaused && vids.every(function (x) { return x.ended; })) timer = setTimeout(restart, 1200); });
      v.addEventListener('pause', function () { if (lock || v.ended) return; userPaused = true; clearTimeout(timer); pauseAll(); });
      v.addEventListener('play', function () { if (lock) return; userPaused = false; if (vids.every(function (x) { return x.ended; })) restart(); else playAll(); });
      v.addEventListener('seeking', function () { if (lock) return; clearTimeout(timer); seekAll(v.currentTime, v); });
    });
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) { if (!started) { kick(); return; } if (userPaused) return; if (vids.every(function (x) { return x.ended; })) restart(); else playAll(); }
      else pauseAll();
    }, { threshold: 0.25 }).observe(g);
  }
  setInterval(function () { document.querySelectorAll('[data-vgroup]').forEach(bind); }, 500);
})();
