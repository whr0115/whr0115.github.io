/* ===== 标题一言 =====
   接口：https://v1.hitokoto.cn/（萌创团队自 2016 年提供的公益语句接口）
   仅取中文句子；尽量偏向科技/理性主题；按实际字宽收紧字号，最多两行。
   接口不可达或返回非中文时，回落到本机缓存或内置短句。 */
(function () {
  'use strict';
  var root = document.getElementById('hitokoto');
  if (!root) return;
  var l1 = root.querySelector('.l1'), l2 = root.querySelector('.l2');
  var API = 'https://v1.hitokoto.cn/';
  var CATS = 'c=k&c=e&c=f&c=d&c=i';   // 哲学 / 原创 / 网络 / 文学 / 诗词
  var TECH = /(科技|科学|技术|未来|机器|数据|代码|人类|探索|宇宙|智能|真理|理性|未知|星辰|计算|程序|工具|发明|创造|文明|世界|时间|光|电|星|量子|逻辑)/;
  var FALLBACK = [
    '让工具回到使用它的人，手里便有了光',
    '代码写下之处，也有人的温度',
    '技术的尽头，是让每个人都能抵达',
    '把复杂留给自己，把简单交出去',
    '凡是能计算的，终将被理解'
  ];
  var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  var FONT = '"TitleCangerYuYangW05"';

  function K(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function S(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function maxLen() {
    var w = window.innerWidth;
    return w <= 420 ? 16 : (w <= 720 ? 20 : 26);
  }
  function isChinese(t) {
    return !!t && !/[A-Za-z\u3040-\u30ff\uac00-\ud7af]/.test(t) && /[\u4e00-\u9fff]/.test(t);
  }
  function splitText(t) {
    t = String(t || '').trim();
    if (!t) return ['', ''];
    if (t.length <= 10) return [t, ''];
    var mid = Math.ceil(t.length / 2), best = -1, dist = 1e9;
    var punct = /[，,。．！？!?；;：:、…—～~]/,
      soft = /[把让使为与和而则也就但却从向被给用将]/;
    for (var i = 1; i < t.length; i++) {
      // 优先切在标点后，其次切在虚词/连接词前，避免把词从中间劈开
      var afterPunct = punct.test(t.charAt(i - 1)), atPunct = punct.test(t.charAt(i));
      var good = afterPunct || atPunct || soft.test(t.charAt(i));
      if (good) {
        var d = Math.abs(i - mid) - (afterPunct ? 2 : (soft.test(t.charAt(i)) && !atPunct ? -0.5 : 0));
        if (d < dist) { dist = d; best = i; }
      }
    }
    if (best < 0 || best > t.length * 0.82 || best < t.length * 0.18) best = mid;
    return [t.slice(0, best), t.slice(best)];
  }
  function width(s, size) {
    if (!s) return 0;
    ctx.font = size + 'px ' + FONT + ', sans-serif';
    return ctx.measureText(s).width + s.length * size * 0.035 + s.length * 0.7;
  }
  function fit() {
    var avail = Math.max(root.clientWidth - 12, 120);
    var a = l1.textContent, b = l2.textContent;
    var lo = 16, hi = 78, best = 16;
    for (var n = 0; n < 18; n++) {
      var m = (lo + hi) / 2;
      if (Math.max(width(a, m), width(b, m)) <= avail) { best = m; lo = m; } else { hi = m; }
    }
    root.style.fontSize = best.toFixed(1) + 'px';
    // 用真实排版宽度复核一次，避免描边或字距估算偏差导致末字被裁
    for (var k = 0; k < 4 && (l1.scrollWidth > root.clientWidth || l2.scrollWidth > root.clientWidth); k++) {
      best *= 0.96; root.style.fontSize = best.toFixed(1) + 'px';
    }
  }
  function ready(fn) {
    if (document.fonts && document.fonts.load) {
      document.fonts.load('40px ' + FONT).then(fn, fn);
      setTimeout(fn, 1200);   // 字体加载失败也要把字号算出来
    } else fn();
  }
  function show(item) {
    var parts = splitText(item && item.text);
    l1.textContent = parts[0]; l2.textContent = parts[1];
    root.href = item && item.uuid
      ? 'https://hitokoto.cn?uuid=' + encodeURIComponent(item.uuid)
      : 'https://hitokoto.cn/';
    root.title = item && item.from ? '一言 · ' + item.from : '来自一言';
    ready(fit);
  }
  function cached() {
    try { return JSON.parse(K('wh-hitokoto') || 'null'); } catch (e) { return null; }
  }
  function offline() {
    return { text: FALLBACK[Math.floor(Math.random() * FALLBACK.length)], uuid: '', from: '' };
  }
  function request() {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    return fetch(API + '?encode=json&charset=utf-8&max_length=' + maxLen() + '&' + CATS,
      { method: 'GET', cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        clearTimeout(timer);
        if (!j || !isChinese(j.hitokoto)) return null;
        var text = String(j.hitokoto).trim();
        if (text.length > maxLen() + 6) return null;
        return { text: text, uuid: j.uuid || '', from: j.from || '' };
      })
      .catch(function () { clearTimeout(timer); return null; });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var first = cached() || offline();
  show(first);

  // 最多 3 次请求，间隔 ≥ 700ms（v1 全球线路 QPS 限制 2）；科技主题命中即止
  (function () {
    var tries = 0, last = null;
    function step() {
      if (tries >= 3) { finish(); return; }
      tries++;
      request().then(function (item) {
        if (item) {
          last = item;
          if (TECH.test(item.text)) { finish(item); return; }
        }
        wait(750).then(step);
      });
    }
    function finish(pick) {
      var item = pick || last;
      if (!item || item.text === first.text) return;
      S('wh-hitokoto', JSON.stringify(item));
      show(item);
    }
    step();
  })();

  var t = null;
  window.addEventListener('resize', function () {
    clearTimeout(t); t = setTimeout(fit, 160);
  }, { passive: true });
})();
