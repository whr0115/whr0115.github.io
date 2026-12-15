/* ===== whr0115.github.io · 渲染与交互 ===== */
(function () {
  'use strict';
  var SITE = window.SITE || {}, reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function K(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function S(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  window.escHtml = esc;

  /* ---------- 主题 ---------- */
  function theme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = document.getElementById('themeBtn');
    if (b) { b.textContent = t === 'light' ? '☀' : '☾'; b.title = t === 'light' ? '切换到深色模式' : '切换到浅色模式'; }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === 'light' ? '#f7f5fc' : '#0d0b18';
  }
  theme(K('wh-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  document.getElementById('themeBtn').addEventListener('click', function () {
    var n = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    theme(n); S('wh-theme', n);
  });

  /* ---------- 阅读设置 ---------- */
  var rp = document.getElementById('readpanel'), rb = document.getElementById('readBtn');
  rb.addEventListener('click', function () { rp.classList.toggle('show'); });
  document.addEventListener('click', function (ev) { if (!rp.contains(ev.target) && ev.target !== rb) rp.classList.remove('show'); });
  function setFs(v) {
    document.documentElement.style.setProperty('--fs', v); S('wh-fs', v);
    document.querySelectorAll('#fsRow .mini').forEach(function (x) { x.classList.toggle('on', x.dataset.fs === v); });
  }
  function setWd(v) {
    document.documentElement.style.setProperty('--wrap', v); S('wh-wrap', v);
    document.querySelectorAll('#wdRow .mini').forEach(function (x) { x.classList.toggle('on', x.dataset.wd === v); });
  }
  setFs(K('wh-fs') || '15px'); setWd(K('wh-wrap') || '1240px');
  document.querySelectorAll('#fsRow .mini').forEach(function (x) { x.addEventListener('click', function () { setFs(x.dataset.fs); }); });
  document.querySelectorAll('#wdRow .mini').forEach(function (x) { x.addEventListener('click', function () { setWd(x.dataset.wd); }); });

  /* ---------- 简洁模式 ---------- */
  var zb = document.getElementById('zenBtn');
  if (K('wh-zen') === '1') { document.body.classList.add('zen'); zb.classList.add('on'); }
  zb.addEventListener('click', function () {
    var on = document.body.classList.toggle('zen'); zb.classList.toggle('on', on); S('wh-zen', on ? '1' : '0');
  });

  /* ---------- 渲染：统计 / 卡片 / 分布 ---------- */
  var meta = SITE.meta || {}, cards = SITE.cards || [], groups = SITE.groups || [];
  var statsBox = document.getElementById('stats');
  (SITE.stats || []).forEach(function (s, i) {
    var d = document.createElement('div'); d.className = 'stat reveal'; d.setAttribute('data-d', String(i * 70));
    var b = document.createElement('b');
    if (s.text) { b.textContent = s.text; } else { b.className = 'countup'; b.setAttribute('data-to', s.to); b.textContent = '0'; }
    var sp = document.createElement('span'); sp.textContent = s.label;
    d.appendChild(b); d.appendChild(sp); statsBox.appendChild(d);
  });

  var area = document.getElementById('cardArea');
  function cardHtml(c) {
    var color = (SITE.langColor || {})[c.lang] || '#8b81a8';
    var topics = (c.topics || []).map(function (t) { return '<span class="topic">' + esc(t) + '</span>'; }).join('');
    var rel = (c.related || []).map(function (x) { return '<a data-jump="' + esc(x) + '">' + esc(x) + '</a>'; }).join(' · ');
    var metaItems = [['许可证', c.license], ['文件', c.files], ['分支', c.branches], ['Star', c.stars]]
      .map(function (p) { return '<span>' + esc(p[0]) + '：' + esc(p[1]) + '</span>'; }).join('');
    var slot = (c.repo || c.giteeRelease)
      ? '<div class="dl-slot" data-repo="' + esc(c.repo || '') + '" data-gitee="' + esc(c.giteeRelease || '') +
        '" data-tag="' + esc(c.giteeTag || '') + '"><span class="dl pending">检查最新版…</span></div>'
      : '<div class="dl-slot"></div>';
    var mirrors = c.mirrors || [];
    var mirrorHtml = mirrors.map(function (m) {
      var bits = [m.license, m.lang, m.updated].filter(Boolean).join(' · ');
      return '<details class="mirror"><summary>同名存档 · 两份内容略有差异，未作取舍</summary><div class="more">' +
        '<p class="m-note">' + esc(m.note) + '</p>' +
        (bits ? '<p class="m-meta">' + esc(bits) + '</p>' : '') +
        '<p class="m-links"><a href="' + esc(m.url) + '" target="_blank" rel="noopener">打开这份存档 →</a>' +
        (m.release ? ' · <a href="' + esc(m.release) + '" target="_blank" rel="noopener">前往 Releases' +
          (m.releaseTag ? '（' + esc(m.releaseTag) + '）' : '') + ' →</a>' : '') + '</p></div></details>';
    }).join('');
    var search = (c.name + ' ' + c.description + ' ' + c.lang + ' ' + (c.topics || []).join(' ') + ' ' + c.badge +
      ' ' + mirrors.map(function (m) { return m.note; }).join(' ')).toLowerCase();
    return '<article class="repo reveal pop" data-p="' + esc(c.platform) + '" data-s="' + esc(search) + '" data-apk="0"' +
      ' data-pushed="' + esc(c.sortPushed) + '" data-files="' + c.files + '" data-lang="' + esc(c.lang) +
      '" data-license="' + esc(c.sortLicense) + '" data-name="' + esc(c.name) + '">' +
      '<div class="top"><span class="badge ' + esc(c.tone) + '">' + esc(c.badge) + '</span><span class="badge">公开</span>' +
      (mirrors.length ? '<span class="badge dup">两份存档</span>' : '') + '</div>' +
      '<h4 class="name">' + esc(c.name) + '</h4>' +
      '<p class="desc long">' + esc(c.description) + '</p>' +
      (c.highlight ? '<div class="highlight">' + esc(c.highlight) + '</div>' : '') +
      (topics ? '<div class="topics">' + topics + '</div>' : '') +
      (c.readme ? '<details><summary>展开 README 摘要与分支</summary><div class="more">' + esc(c.readme) +
        '…<br>默认分支 <code>' + esc(c.defaultBranch) + '</code> · 共 ' + c.branches + ' 个分支 · 体积 ' + c.size + ' KB</div></details>' : '') +
      mirrorHtml +
      (rel ? '<p class="related"><b>相关项目</b> ' + rel + '</p>' : '') +
      '<div class="meta"><span class="lang"><i class="langdot" style="background:' + color + '"></i>' + esc(c.lang) + '</span>' +
      metaItems + '<span>最后推送：' + esc(String(c.pushed).slice(0, 10)) + '</span></div>' +
      '<div class="foot">' + slot + '<a class="go" href="' + esc(c.url) + '" target="_blank" rel="noopener">打开仓库 →</a></div>' +
      '</article>';
  }
  groups.forEach(function (g) {
    var h = document.createElement('h3'); h.className = 'group'; h.textContent = g.name + (g.suffix || '');
    var grid = document.createElement('div'); grid.className = 'grid'; grid.setAttribute('data-group', g.name);
    grid.innerHTML = cards.filter(function (c) { return c.group === g.name; }).map(cardHtml).join('');
    area.appendChild(h); area.appendChild(grid);
  });

  var mx = Math.max.apply(null, (SITE.langDist || []).map(function (x) { return x[1]; }).concat([1]));
  document.getElementById('langBars').innerHTML = (SITE.langDist || []).map(function (x) {
    return '<div class="barrow"><span class="lb">' + esc(x[0]) + '</span><span class="bar"><i data-w="' +
      Math.round(x[1] / mx * 100) + '"></i></span><span class="vl">' + x[1] + '</span></div>';
  }).join('');
  document.getElementById('langNote').textContent = SITE.langNote || '';
  document.getElementById('licList').innerHTML = (SITE.licenses || []).map(function (x) {
    return '<span>' + esc(x[0]) + ' × ' + x[1] + '</span>';
  }).join('');
  /* 作者推荐：按分组渲染；无可靠官方链接的显示为待补占位 */
  var recArea = document.getElementById('recArea');
  if (recArea && SITE.recommend) {
    var recs = SITE.recommend;
    var rgs = SITE.recommendGroups || [];
    if (!rgs.length) rgs = Array.from(new Set(recs.map(function (r) { return r.group || '推荐'; })));
    recArea.innerHTML = rgs.map(function (g) {
      var body = recs.filter(function (r) { return (r.group || '推荐') === g; }).map(function (r, i) {
        var inner = '<div class="rt"><span class="kind">' + esc(r.kind) + '</span>' +
          '<span class="badge ' + esc(r.tone) + '">' + esc(r.badge) + '</span></div>' +
          '<h4 class="name">' + esc(r.name) + '</h4>' +
          '<p class="desc">' + esc(r.desc) + '</p>' +
          (r.extra ? '<p class="extra">' + esc(r.extra) + '</p>' : '') +
          '<span class="go">' + (r.url ? '打开链接 →' : '待补官方链接') + '</span>';
        var cls = 'rec reveal pop' + (r.url ? '' : ' rec-todo');
        var open = r.url
          ? '<a class="' + cls + '" data-d="' + (i % 8) * 70 + '" href="' + esc(r.url) + '" target="_blank" rel="noopener">'
          : '<div class="' + cls + '" data-d="' + (i % 8) * 70 + '">';
        return open + inner + (r.url ? '</a>' : '</div>');
      }).join('');
      return '<h3 class="group">' + esc(g) + '</h3><div class="rec-grid">' + body + '</div>';
    }).join('');
  }

  /* 筛选按钮计数 */
  var fbtns = document.querySelectorAll('.btn[data-f]');
  fbtns.forEach(function (b) {
    var f = b.dataset.f, n = f === 'apk'
      ? cards.filter(function (c) { return c.repo || c.giteeRelease; }).length : cards.length;
    b.textContent = b.textContent.replace(/\s\d+$/, '') + ' ' + n;
  });

  /* ---------- 进度条 / 面包屑 / 导航 ---------- */
  var bar = document.getElementById('progress'), crumb = document.getElementById('crumbNow'),
    secs = [['repos', '全部仓库'], ['recommend', '作者推荐'], ['stack', '技术栈与许可证'], ['contact', '联系']],
    navs = document.querySelectorAll('nav .links a[href^="#"]');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(window.scrollY / h * 100, 100) : 0) + '%';
    var y = window.scrollY + 140, now = '全部仓库';
    secs.forEach(function (s) { var el = document.getElementById(s[0]); if (el && el.offsetTop <= y) now = s[1]; });
    if (crumb) crumb.textContent = now;
    var hash = { '全部仓库': 'repos', '作者推荐': 'recommend', '技术栈与许可证': 'stack', '联系': 'contact' }[now] || 'repos';
    navs.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + hash); });
    document.getElementById('totop').classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- 动效 / 数字 / 分布条 ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) items.forEach(function (x) { x.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.setProperty('--d', (parseInt(el.getAttribute('data-d') || '0', 10)) + 'ms');
        el.classList.add('in'); io.unobserve(el);
      });
    }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el, i) {
      if (!el.hasAttribute('data-d')) el.setAttribute('data-d', String(Math.min(i % 8, 7) * 70));
      io.observe(el);
    });
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, t = parseInt(el.getAttribute('data-to'), 10), t0 = null;
        if (isNaN(t)) { co.unobserve(el); return; }
        if (reduce) { el.textContent = t; co.unobserve(el); return; }
        function step(ts) {
          if (!t0) t0 = ts; var p = Math.min((ts - t0) / 900, 1), v = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(t * v); if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step); co.unobserve(el);
      });
    }, { threshold: .5 });
    document.querySelectorAll('.countup').forEach(function (x) { co.observe(x); });
    var bo = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.querySelectorAll('.bar i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
        bo.unobserve(en.target);
      });
    }, { threshold: .3 });
    document.querySelectorAll('.bars').forEach(function (x) { bo.observe(x); });
  }

  /* ---------- 筛选 / 排序 / 搜索 ---------- */
  var allCards = Array.prototype.slice.call(document.querySelectorAll('.repo[data-p]')), cur = 'all',
    q = document.getElementById('q'), sortSel = document.getElementById('sort'),
    empty = document.getElementById('empty'), grids = Array.prototype.slice.call(document.querySelectorAll('.grid'));
  function apply() {
    var kw = ((q && q.value) || '').trim().toLowerCase();
    allCards.forEach(function (c) {
      var okP = cur === 'all' || c.dataset.apk === '1',
        okQ = !kw || (c.getAttribute('data-s') || '').indexOf(kw) > -1;
      c.style.display = okP && okQ ? 'flex' : 'none';
    });
    var n = allCards.filter(function (c) { return c.style.display !== 'none'; }).length;
    empty.style.display = n ? 'none' : 'block';
    grids.forEach(function (g) {
      var any = Array.prototype.slice.call(g.querySelectorAll('.repo')).some(function (c) { return c.style.display !== 'none'; });
      g.style.display = any ? '' : 'none';
    });
    document.querySelectorAll('h3.group').forEach(function (h) {
      var g = h.nextElementSibling;
      h.style.display = (g && g.classList.contains('grid') && g.style.display === 'none') ? 'none' : '';
    });
    onScroll();
  }
  function sortBy(key) {
    grids.forEach(function (g) {
      var cs = Array.prototype.slice.call(g.querySelectorAll('.repo'));
      cs.sort(function (a, b) {
        var av = a.getAttribute('data-' + key), bv = b.getAttribute('data-' + key);
        if (key === 'pushed' || key === 'files') return (parseFloat(bv) || 0) - (parseFloat(av) || 0);
        return String(av || '').localeCompare(String(bv || ''), 'zh-CN');
      });
      cs.forEach(function (c) { g.appendChild(c); });
    });
  }
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      fbtns.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); cur = b.dataset.f; apply();
    });
  });
  if (q) q.addEventListener('input', apply);
  if (sortSel) sortSel.addEventListener('change', function () { sortBy(sortSel.value); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === '/' && q && document.activeElement !== q && document.activeElement.tagName !== 'INPUT') {
      ev.preventDefault(); q.focus(); q.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
  document.querySelectorAll('.topic').forEach(function (t) {
    t.addEventListener('click', function () {
      q.value = t.textContent.trim(); apply(); q.focus(); q.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  document.querySelectorAll('[data-jump]').forEach(function (a) {
    a.addEventListener('click', function () {
      q.value = a.getAttribute('data-jump'); cur = 'all';
      fbtns.forEach(function (x) { x.classList.toggle('on', x.dataset.f === 'all'); });
      apply(); document.getElementById('repos').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- 点击复制（邮箱 / QQ）/ 回顶 ---------- */
  if (navigator.clipboard) document.querySelectorAll('[data-copy]').forEach(function (el) {
    el.addEventListener('click', function (ev) {
      var val = el.getAttribute('data-copy'); if (!val) return;
      ev.preventDefault();
      navigator.clipboard.writeText(val).then(function () {
        var s = el.querySelector('.s'), o = s.textContent;
        s.textContent = '已复制 ' + val; setTimeout(function () { s.textContent = o; }, 1600);
      });
    });
  });
  document.getElementById('totop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* 供 releases.js 调用 */
  window.BlogApp = { apply: apply, onScroll: onScroll, cards: allCards };
})();
