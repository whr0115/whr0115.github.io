/* ===== 固定标题句排版 =====
   标题不再调用一言接口，只显示固定的一句。宽屏一行，窄屏在逗号后拆两行；
   用 canvas 实测字宽把字号收敛到容器宽度内，保证不叠字、不出现第三行。 */
(function () {
  'use strict';
  var root = document.getElementById('quote');
  if (!root) return;
  var l1 = root.querySelector('.l1'), l2 = root.querySelector('.l2');
  var FULL = '用代码表达言语的魅力，用代码书写山河的壮丽。';
  var SPLIT = ['用代码表达言语的魅力，', '用代码书写山河的壮丽。'];
  var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  var FONT = '"TitleCangerYuYangW05"';

  function width(s, size) {
    if (!s) return 0;
    ctx.font = size + 'px ' + FONT + ', sans-serif';
    return ctx.measureText(s).width + s.length * size * 0.035 + s.length * 0.7;
  }
  function layout() {
    var parts = window.innerWidth >= 900 ? [FULL, ''] : SPLIT;
    if (l1.textContent !== parts[0]) l1.textContent = parts[0];
    if (l2.textContent !== parts[1]) l2.textContent = parts[1];
  }
  function fit() {
    layout();
    var avail = Math.max(root.clientWidth - 12, 120);
    var a = l1.textContent, b = l2.textContent;
    var lo = 16, hi = 78, best = 16;
    for (var n = 0; n < 18; n++) {
      var m = (lo + hi) / 2;
      if (Math.max(width(a, m), width(b, m)) <= avail) { best = m; lo = m; } else { hi = m; }
    }
    root.style.fontSize = best.toFixed(1) + 'px';
    for (var k = 0; k < 4 && (l1.scrollWidth > root.clientWidth || l2.scrollWidth > root.clientWidth); k++) {
      best *= 0.96; root.style.fontSize = best.toFixed(1) + 'px';
    }
  }
  function ready(fn) {
    if (document.fonts && document.fonts.load) {
      document.fonts.load('40px ' + FONT).then(fn, fn);
      setTimeout(fn, 1200);
    } else fn();
  }
  layout();
  ready(fit);
  var t = null;
  window.addEventListener('resize', function () {
    clearTimeout(t); t = setTimeout(fit, 160);
  }, { passive: true });
})();
