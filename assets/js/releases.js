/* ===== whr0115.github.io · 最新版下载按钮 =====
   页面每次打开都向 GitHub 查询各仓库的 releases/latest；
   查询失败时依次回退到「本机上次结果」与仓库内每日刷新的快照文件。
   因此任意仓库发新版后，访客下一次打开页面就会拿到新链接，无需改代码。 */
(function () {
  'use strict';
  var esc = window.escHtml || function (s) { return String(s || ''); };
  var SNAP = (window.RELEASE_SNAPSHOTS || {}).repos || {};
  var API = 'https://api.github.com/repos/';
  var slots = Array.prototype.slice.call(document.querySelectorAll('.dl-slot[data-repo],.dl-slot[data-gitee]'));
  var note = document.getElementById('releaseNote');
  var refreshBtn = document.getElementById('refreshBtn');

  function K(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function S(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function human(n) {
    n = Number(n) || 0;
    return n >= 1024 * 1024 ? (n / 1024 / 1024).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB';
  }
  var PAGES = {
    'whr0115/FufuLauncher-Android': 'https://fufu.111240.xyz/',
    'whr0115/folia': 'https://folia.111240.xyz/',
    'whr0115/March7thAssistant-Android': 'https://march7th.111240.xyz/',
    'whr0115/axeron-manager': 'https://axeron.111240.xyz/'
  };
  function btn(info, repo) {
    var page = PAGES[repo || ''];
    if (page) {
      return '<a class="dl" href="' + esc(page) + '" target="_blank" rel="noopener">↓ 前往下载页 <small>' +
        esc(info.tag || '') + (info.size ? ' · ' + human(info.size) : '') + '</small></a>';
    }
    return '<button type="button" class="dl" data-route="' +
      esc(JSON.stringify(info)) + '">↓ 下载最新版 <small>' +
      esc(info.tag || '') + (info.size ? ' · ' + human(info.size) : '') + '</small></button>';
  }
  function ghost(el) {
    var g = el.getAttribute('data-gitee');
    if (!g) return '';
    return '<a class="dl ghost" href="' + esc(g) + '" target="_blank" rel="noopener">↓ 另一份存档的 Releases <small>' +
      esc(el.getAttribute('data-tag') || '最新版') + '</small></a>';
  }
  function cardOf(el) { return el.closest ? el.closest('.repo') : null; }
  function setCard(el, on) {
    var c = cardOf(el);
    if (c) c.dataset.apk = on ? '1' : '0';
  }
  function fallback(repo) {
    var c = K('wh-rel-' + repo);
    if (c) { try { return JSON.parse(c); } catch (e) {} }
    return SNAP[repo] || null;
  }
  function fromRelease(d) {
    if (!d) return null;
    var assets = (d.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); });
    if (!assets.length) return null;
    assets.sort(function (a, b) { return (b.size || 0) - (a.size || 0); });
    var a = assets[0];
    return { tag: d.tag_name || d.name, name: a.name, url: a.browser_download_url,
             size: a.size, published: d.published_at, source: 'live' };
  }

  function checkOne(el, force) {
    var repo = el.getAttribute('data-repo');
    var gitee = el.getAttribute('data-gitee');
    if (gitee && !repo) {
      el.innerHTML = '<a class="dl ghost" href="' + esc(gitee) + '" target="_blank" rel="noopener">↓ 前往 Releases 下载 <small>' +
        esc(el.getAttribute('data-tag') || '最新版') + '</small></a>';
      setCard(el, true);
      return Promise.resolve({ ok: true, gitee: true });
    }
    if (!repo) { el.innerHTML = ''; setCard(el, false); return Promise.resolve({ ok: true }); }
    if (force) { try { localStorage.removeItem('wh-rel-' + repo); } catch (e) {} }

    return fetch(API + repo + '/releases/latest', {
      headers: { 'Accept': 'application/vnd.github+json' }, cache: 'no-store'
    }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      var info = fromRelease(d);
      if (info) {
        S('wh-rel-' + repo, JSON.stringify(info));
        el.innerHTML = btn(info, repo) + ghost(el) + '<p class="dl-hint">已同步最新 Release</p>';
        setCard(el, true);
        return { ok: true, source: 'live' };
      }
      var fb = fallback(repo);
      if (fb) {
        el.innerHTML = btn(fb, repo) + ghost(el) + '<p class="dl-hint">最新 Release 暂无 APK，显示上次版本</p>';
        setCard(el, true);
        return { ok: true, source: 'fallback' };
      }
      el.innerHTML = ''; setCard(el, false);
      return { ok: true, empty: true };
    }).catch(function () {
      var fb = fallback(repo);
      if (fb) {
        el.innerHTML = btn(fb, repo) + ghost(el) + '<p class="dl-hint">使用本机缓存 / 站点快照</p>';
        setCard(el, true);
      } else { el.innerHTML = ''; setCard(el, false); }
      return { ok: false, source: 'fallback', repo: repo };
    });
  }

  function run(force) {
    if (refreshBtn) { refreshBtn.disabled = true; refreshBtn.textContent = '↻ 检查中…'; }
    if (note) note.textContent = '正在检查各仓库最新版本…';
    return Promise.all(slots.map(function (el) { return checkOne(el, force); })).then(function (rs) {
      var live = rs.filter(function (x) { return x.source === 'live'; }).length;
      var fb = rs.filter(function (x) { return x.source === 'fallback'; }).length;
      var ok = rs.filter(function (x) { return x.ok; }).length;
      var t = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      if (note) {
        note.textContent = '最新版本：' + live + ' 个仓库实时同步' +
          (fb ? '，' + fb + ' 个回退到缓存/快照' : '') + ' · 检查于 ' + t +
          (ok < rs.length ? ' · 部分检查失败' : '');
      }
      if (refreshBtn) { refreshBtn.disabled = false; refreshBtn.textContent = '↻ 检查更新'; }
      var ab = document.querySelector('.btn[data-f="apk"]');
      if (ab) ab.textContent = '可下载 ' + document.querySelectorAll('.repo[data-apk="1"]').length;
      if (window.BlogApp) { window.BlogApp.apply(); window.BlogApp.onScroll(); }
    });
  }

  if (refreshBtn) refreshBtn.addEventListener('click', function () { run(true); });
  run(false);
})();
