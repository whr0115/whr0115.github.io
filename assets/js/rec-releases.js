/* ===== 作者推荐 · 最新版下载 =====
   对「GitHub 开源项目」及有 GitHub 更新通道的闭源项目，每次打开页面查询 releases/latest，
   挑出适合 aarch64 的 APK 生成「下载最新版」按钮；点击后交给 download-route.js 选择线路。
   查询失败依次回退到本机缓存与 data/rec-snapshots.js 快照。 */
(function () {
  'use strict';
  var esc = window.escHtml || function (s) { return String(s || ''); };
  var SNAP = (window.REC_RELEASE_SNAPSHOTS || {}).repos || {};
  var API = 'https://api.github.com/repos/';
  var slots = Array.prototype.slice.call(document.querySelectorAll('.rec-dl-slot[data-repo]'));
  if (!slots.length) return;

  function K(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function S(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function human(n) {
    n = Number(n) || 0;
    return n >= 1024 * 1024 ? (n / 1024 / 1024).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB';
  }
  var BAD = ['x86', 'x86_64', 'armeabi-v7a'], GOOD = ['arm64', 'aarch64', 'arm64-v8a'];
  function tier(n) {
    var l = String(n).toLowerCase();
    if (BAD.some(function (k) { return l.indexOf(k) > -1; })) return 3;
    if (GOOD.some(function (k) { return l.indexOf(k) > -1; })) return 0;
    return 1;
  }
  function pick(assets) {
    var apk = (assets || []).filter(function (a) { return /\.apk$/i.test(a.name || ''); });
    if (!apk.length) return null;
    var t = Math.min.apply(null, apk.map(function (a) { return tier(a.name); }));
    var c = apk.filter(function (a) { return tier(a.name) === t; });
    var clean = c.filter(function (a) { return !/testkey|debug/i.test(a.name); });
    if (clean.length) c = clean;
    c.sort(function (a, b) { return (a.size || 0) - (b.size || 0); });
    return c[0];
  }
  function fromRelease(d) {
    if (!d) return null;
    var a = pick(d.assets);
    if (!a) return null;
    return { tag: d.tag_name || d.name, name: a.name, url: a.browser_download_url,
             size: a.size, published: d.published_at, source: 'live' };
  }
  function fallback(repo) {
    var c = K('wh-rec-rel-' + repo);
    if (c) { try { return JSON.parse(c); } catch (e) {} }
    return SNAP[repo] || null;
  }
  function render(el, info, hint) {
    el.innerHTML = '<button type="button" class="dl rec-dl" data-route="' + esc(JSON.stringify(info)) +
      '">↓ 下载最新版 <small>' + esc(info.tag || '') + (info.size ? ' · ' + human(info.size) : '') +
      '</small></button>' + (hint ? '<p class="rec-dl-hint">' + esc(hint) + '</p>' : '');
  }
  function checkOne(el) {
    var repo = el.getAttribute('data-repo');
    return fetch(API + repo + '/releases/latest', {
      headers: { 'Accept': 'application/vnd.github+json' }, cache: 'no-store'
    }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      var info = fromRelease(d);
      if (info) {
        S('wh-rec-rel-' + repo, JSON.stringify(info));
        render(el, info, '已同步最新 Release');
        return;
      }
      var fb = fallback(repo);
      if (fb) render(el, fb, '最新 Release 暂无 APK，显示上次版本');
      else el.innerHTML = '';
    }).catch(function () {
      var fb = fallback(repo);
      if (fb) render(el, fb, '使用本机缓存 / 站点快照');
      else el.innerHTML = '';
    });
  }
  Promise.all(slots.map(checkOne)).then(function () {
    if (window.BlogApp) window.BlogApp.onScroll();
  });
})();
