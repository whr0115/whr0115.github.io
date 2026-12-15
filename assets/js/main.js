/* ===== whr0115 blog · shared script ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 明暗主题：跟随系统 + 手动记忆 ---- */
  var THEME_KEY = 'whr0115-theme';
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = document.getElementById('themeBtn');
    if (b) {
      b.textContent = t === 'light' ? '☀' : '☾';
      b.setAttribute('aria-label', t === 'light' ? '切换到深色模式' : '切换到浅色模式');
      b.title = t === 'light' ? '切换到深色模式' : '切换到浅色模式';
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#f7f5fc' : '#0d0b18');
  }
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  var tb = document.getElementById('themeBtn');
  if (tb) tb.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* ---- 入场动效：IntersectionObserver + 交错延迟 ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          var d = parseInt(el.getAttribute('data-d') || '0', 10);
          el.style.setProperty('--d', d + 'ms');
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el, i) {
      if (!el.hasAttribute('data-d')) el.setAttribute('data-d', String(Math.min(i % 8, 7) * 70));
      io.observe(el);
    });
  }

  /* ---- 数字递增 ---- */
  if (!reduce && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseInt(el.getAttribute('data-to'), 10), t0 = null;
        if (isNaN(target)) { co.unobserve(el); return; }
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 900, 1);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * e);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step); co.unobserve(el);
      });
    }, { threshold: .5 });
    document.querySelectorAll('.countup').forEach(function (el) { co.observe(el); });
  }

  /* ---- 分布条动画 ---- */
  if ('IntersectionObserver' in window) {
    var bo = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.querySelectorAll('.bar i').forEach(function (i) {
          i.style.width = i.getAttribute('data-w') + '%';
        });
        bo.unobserve(en.target);
      });
    }, { threshold: .3 });
    document.querySelectorAll('.bars').forEach(function (el) { bo.observe(el); });
  }

  /* ---- 回到顶部 ---- */
  var t = document.getElementById('totop');
  if (t) {
    window.addEventListener('scroll', function () { t.classList.toggle('show', window.scrollY > 600); }, { passive: true });
    t.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---- 当前导航高亮 ---- */
  var path = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('nav .links a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h === path || (h !== '/' && path.indexOf(h.replace(/^\.\//, '')) === 0)) a.classList.add('active');
  });

  /* ---- 首页：筛选 / 排序 / 搜索 / 展开 ---- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.repo[data-p]'));
  if (cards.length) {
    var btns = document.querySelectorAll('.btn[data-f]'), cur = 'all',
        q = document.getElementById('q'), sortSel = document.getElementById('sort'),
        empty = document.getElementById('empty'),
        grids = Array.prototype.slice.call(document.querySelectorAll('.grid'));

    function visibleCount() {
      var n = 0;
      cards.forEach(function (c) { if (c.style.display !== 'none') n++; });
      return n;
    }
    function apply() {
      var kw = ((q && q.value) || '').trim().toLowerCase();
      cards.forEach(function (c) {
        var okP = (cur === 'all' || c.getAttribute('data-p') === cur);
        var okQ = (!kw || (c.getAttribute('data-s') || '').indexOf(kw) > -1);
        c.style.display = (okP && okQ) ? 'flex' : 'none';
      });
      if (empty) empty.style.display = visibleCount() ? 'none' : 'block';
      grids.forEach(function (g) {
        var any = Array.prototype.slice.call(g.querySelectorAll('.repo')).some(function (c) { return c.style.display !== 'none'; });
        g.style.display = any ? '' : 'none';
      });
      document.querySelectorAll('h3.group').forEach(function (h) {
        var g = h.nextElementSibling;
        h.style.display = (g && g.classList.contains('grid') && g.style.display === 'none') ? 'none' : '';
      });
    }
    function sortBy(key) {
      grids.forEach(function (g) {
        var cs = Array.prototype.slice.call(g.querySelectorAll('.repo'));
        cs.sort(function (a, b) {
          var av = a.getAttribute('data-' + key), bv = b.getAttribute('data-' + key);
          if (key === 'pushed' || key === 'files' || key === 'stars') return (parseFloat(bv) || 0) - (parseFloat(av) || 0);
          return String(av || '').localeCompare(String(bv || ''), 'zh-CN');
        });
        cs.forEach(function (c) { g.appendChild(c); });
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); cur = b.getAttribute('data-f'); apply();
      });
    });
    if (q) q.addEventListener('input', apply);
    if (sortSel) sortSel.addEventListener('change', function () { sortBy(sortSel.value); });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && q && document.activeElement !== q && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault(); q.focus(); q.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    /* topic 点击 → 填入搜索框 */
    document.querySelectorAll('.topic').forEach(function (t2) {
      t2.addEventListener('click', function () {
        if (!q) return;
        q.value = t2.textContent.trim(); apply();
        q.focus(); q.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  /* ---- 复制邮箱 ---- */
  var mc = document.getElementById('mailcard');
  if (mc && navigator.clipboard) {
    mc.addEventListener('click', function (e) {
      var mail = mc.getAttribute('data-mail');
      if (!mail) return;
      e.preventDefault();
      navigator.clipboard.writeText(mail).then(function () {
        var s = mc.querySelector('.s'), old = s.textContent;
        s.textContent = '已复制 ' + mail;
        setTimeout(function () { s.textContent = old; }, 1600);
      });
    });
  }

  /* ---- 文章页：TOC 生成与滚动高亮 ---- */
  var art = document.querySelector('.article .body');
  if (art) {
    var tocBox = document.getElementById('toc');
    if (tocBox) {
      var hs = art.querySelectorAll('h2,h3'), ul = tocBox.querySelector('ul');
      hs.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-' + i;
        var li = document.createElement('li');
        if (h.tagName === 'H3') li.className = 'lv3';
        var a = document.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent;
        li.appendChild(a); ul.appendChild(li);
      });
      if (!hs.length) tocBox.style.display = 'none';
      var links = Array.prototype.slice.call(tocBox.querySelectorAll('a'));
      if ('IntersectionObserver' in window && links.length) {
        var so = new IntersectionObserver(function (es) {
          es.forEach(function (en) {
            if (!en.isIntersecting) return;
            links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
          });
        }, { rootMargin: '-80px 0px -70% 0px' });
        hs.forEach(function (h) { so.observe(h); });
      }
    }
    /* 代码块：简易高亮 + 复制按钮 */
    art.querySelectorAll('pre > code').forEach(function (code) {
      var lang = (code.className.match(/language-([\w+#-]+)/) || [])[1] || '';
      var src = code.textContent;
      var out = src
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)/g, '<span class="tok-com">$1</span>')
        .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)/g, '<span class="tok-str">$1</span>')
        .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>')
        .replace(/\b(fun|val|var|class|object|interface|const|let|function|return|if|else|for|while|import|from|export|def|public|private|override|suspend|new|try|catch|echo|sh|bash|curl|true|false|null)\b/g, '<span class="tok-key">$1</span>');
      code.innerHTML = out;
      var pre = code.parentNode, b = document.createElement('button');
      b.className = 'copyline'; b.type = 'button'; b.textContent = '复制';
      if (lang) { var lb = document.createElement('span'); lb.style.cssText = 'position:absolute;left:14px;top:-9px;font-size:10px;color:var(--dim);background:var(--card2);border:1px solid var(--line);border-radius:5px;padding:0 6px'; lb.textContent = lang; pre.appendChild(lb); }
      b.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(src).then(function () { b.textContent = '已复制'; setTimeout(function () { b.textContent = '复制'; }, 1500); });
      });
      pre.appendChild(b);
    });
  }
})();
