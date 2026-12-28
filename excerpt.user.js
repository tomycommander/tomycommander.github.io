// ==UserScript==
// @name         발췌 버튼
// @description  케이브덕·티팟·로판AI에서 긁은 글을 발췌 사이트로 바로 보내요
// @version      1.2.0
// @match        *://*.caveduck.io/*
// @match        *://*.teapotchat.com/*
// @match        *://*.rofan.ai/*
// @match        https://tomycommander.github.io/viper.html*
// @inject-into  content
// @grant        GM.setValue
// @grant        GM.getValue
// @grant        GM.deleteValue
// @run-at       document-end
// @noframes
// @updateURL    https://tomycommander.github.io/excerpt.meta.js
// @downloadURL  https://tomycommander.github.io/excerpt.user.js
// ==/UserScript==
(() => {
  'use strict';
  const HOME = 'https://tomycommander.github.io/viper.html', KEY = 'box', MAX = 60000;
  const load = async () => { try { return JSON.parse(await GM.getValue(KEY, '') || '[]'); } catch (e) { return []; } };
  const save = v => GM.setValue(KEY, JSON.stringify(v));

  /* ===== 발췌 사이트 쪽: 담아 둔 글을 건네주고, 받았다는 답이 오면 비움 ===== */
  if (location.hostname === 'tomycommander.github.io') {
    let busy = false;
    const give = async () => {
      const m = /^#box=(new|add)/.exec(location.hash);
      if (!m || busy) return;
      busy = true;
      const parts = await load(), id = String(Date.now());
      let done = false;
      const ack = e => { if (e.source === window && e.data && e.data.excerptGot === id) done = true; };
      addEventListener('message', ack);
      for (let i = 0; i < 60 && !done; i++) {
        window.postMessage({ excerptBox: id, mode: m[1], parts }, location.origin);
        await new Promise(r => setTimeout(r, 350));
      }
      removeEventListener('message', ack);
      if (done && parts.length) await GM.deleteValue(KEY);
      busy = false;
    };
    addEventListener('hashchange', give);
    give();
    return;
  }

  /* ===== 채팅 사이트 쪽 ===== */
  const hex = c => { const m = /^rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/.exec(c); if (!m) return ''; const v = [+m[1], +m[2], +m[3]]; return Math.max(...v) - Math.min(...v) < 40 ? '' : '#' + v.map(x => x.toString(16).padStart(2, '0')).join(''); };
  const SKIP = 'script,style,noscript,textarea,input,select,svg,button,[data-excerpt-ui]';
  const block = el => { while (el && el !== document.body && /^(inline|contents|ruby)/.test(getComputedStyle(el).display)) el = el.parentElement; return el; };

  /* 고른 범위를 줄 단위로: 줄마다 [글, 굵게, 기울임, 색] 조각 */
  function read(r) {
    const root = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), L = [[]];
    let last = null, bottom = null, n = 0;
    for (let x = w.nextNode(); x; x = w.nextNode()) {
      if (!r.intersectsNode(x)) continue;
      if (x.nodeType === 1) { if (x.tagName === 'BR' && !x.closest(SKIP)) { L.push([]); } continue; }
      const p = x.parentElement;
      if (!p || p.closest(SKIP)) continue;
      const a = x === r.startContainer ? r.startOffset : 0, z = x === r.endContainer ? r.endOffset : x.data.length;
      let t = x.data.slice(a, z);
      if (!t) continue;
      const cs = getComputedStyle(p), pre = /^(pre|break)/.test(cs.whiteSpace), b = block(p);
      if (cs.visibility === 'hidden' || (cs.userSelect || cs.webkitUserSelect) === 'none') continue;
      if (!pre) t = t.replace(/\s+/g, ' ');
      if (!t.trim() && (!pre || b !== last) && (b !== last || !L[L.length - 1].length)) continue;
      const g = document.createRange(); g.setStart(x, a); g.setEnd(x, z);
      const q = g.getClientRects();
      if (!q.length) continue;
      if (last && b !== last) {
        if (L[L.length - 1].length) L.push([]);
        const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
        if (bottom !== null && q[0].top - bottom > lh * .6 && L.length > 1 && L[L.length - 2].length) L.splice(-1, 0, []);
      }
      last = b; bottom = q[q.length - 1].bottom;
      const st = [parseInt(cs.fontWeight) >= 600 ? 1 : 0, cs.fontStyle === 'normal' ? 0 : 1, hex(cs.color)];
      t.split('\n').forEach((s, i) => {
        if (i) L.push([]);
        const l = L[L.length - 1];
        if (!l.length) s = s.replace(/^\s+/, '');
        if (!s || n >= MAX) return;
        s = s.slice(0, MAX - n); n += s.length;
        const v = l[l.length - 1];
        if (v && v[1] === st[0] && v[2] === st[1] && v[3] === st[2]) v[0] += s; else l.push([s, ...st]);
      });
    }
    while (L.length && !L[0].length) L.shift();
    while (L.length && !L[L.length - 1].length) L.pop();
    return L;
  }

  /* 버튼 (사이트 모양과 섞이지 않게 글씨 속성으로만 꾸밈) */
  const mk = (tag, css, txt) => { const e = document.createElement(tag); e.style.cssText = css; if (txt) e.textContent = txt; return e; };
  const F = 'font:600 14px/1 -apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:0;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;';
  const bar = mk('div', F + 'position:fixed;left:12px;bottom:150px;z-index:2147483000;display:flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:#fff;color:#111;box-shadow:0 2px 12px rgba(0,0,0,.28);touch-action:none;-webkit-touch-callout:none;');
  bar.setAttribute('data-excerpt-ui', '');
  const B = F + 'display:block;margin:0;border:0;border-radius:999px;min-height:36px;padding:0 13px;cursor:pointer;white-space:nowrap;';
  const cut = mk('button', B + 'background:transparent;color:#111;', ''), neu = mk('button', B + 'background:#111;color:#fff;', '새 글로'), add = mk('button', B + 'background:#111;color:#fff;', '이어서'), del = mk('button', B + 'background:transparent;color:#777;padding:0 10px;', '✕');
  [cut, neu, add, del].forEach(b => { b.type = 'button'; }); del.setAttribute('aria-label', '담은 글 비우기');
  bar.append(cut, neu, add, del);

  /* 사이트마다 다른 그림: 티팟 = ✠, 로판 = 빨간 십자, 케이브덕 = 오리 */
  const N = 'http://www.w3.org/2000/svg', RED = '#d22f3c';
  const ART = /teapotchat\.com$/.test(location.hostname)
    ? [['path', { d: 'M12 3H88C68 9 56 22 55 45C78 44 91 32 97 12V88C91 68 78 56 55 55C56 78 68 91 88 97H12C32 91 44 78 45 55C22 56 9 68 3 88V12C9 32 22 44 45 45C44 22 32 9 12 3Z', fill: '#b02a2a' }]]
    : /rofan\.ai$/.test(location.hostname)
      ? [['path', { d: 'M34 4H66V34H96V66H66V96H34V66H4V34H34Z', fill: RED }]]
      : [['path', { d: 'M6 56C14 62 24 60 33 57C28 50 27 42 28 34C30 16 44 6 59 8C74 10 82 22 80 35C79 43 75 48 72 52C86 56 95 66 93 78C90 92 72 96 50 96C24 96 6 84 6 56Z', fill: '#f6c632' }], ['path', { d: 'M78 25C86 27 93 27 98 25C99 34 92 41 79 39Z', fill: '#ee7d2b' }], ['circle', { cx: 63, cy: 26, r: 4.6, fill: '#231a12' }], ['path', { d: 'M33 72C44 84 62 82 70 68', fill: 'none', stroke: '#d79f16', 'stroke-width': 5, 'stroke-linecap': 'round' }]];
  const pic = document.createElementNS(N, 'svg');
  pic.setAttribute('viewBox', '0 0 100 100');
  pic.style.cssText = 'display:block;width:32px;height:32px;overflow:visible;pointer-events:none;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff) drop-shadow(0 1px 3px rgba(0,0,0,.35));';
  ART.forEach(([t, a]) => { const e = document.createElementNS(N, t); Object.keys(a).forEach(k => e.setAttribute(k, a[k])); pic.append(e); });

  /* 평소엔 숨어 있다가 글을 긁었을 때, 담아 둔 글이 있을 때만 보임 */
  let count = 0, tm, hid, sel = false, say = false;
  const see = () => { bar.style.display = sel || count || say ? 'flex' : 'none'; };
  const paint = msg => {
    clearTimeout(tm);
    const bare = !msg && !count;
    if (msg) cut.replaceChildren(msg);
    else { cut.replaceChildren(pic); if (count > 1) cut.append(count + '개'); }
    cut.style.cssText = B + 'background:transparent;color:#111;' + (msg ? '' : 'display:flex;align-items:center;gap:6px;min-width:44px;min-height:44px;justify-content:center;padding:0 6px;');
    cut.setAttribute('aria-label', msg || (count ? count + '개 담았어요 · 더 담기' : '발췌'));
    bar.style.background = bare ? 'transparent' : '#fff'; bar.style.boxShadow = bare ? 'none' : '0 2px 12px rgba(0,0,0,.28)'; bar.style.padding = bare ? '0' : '4px';
    [neu, add, del].forEach(b => { b.style.display = count && !msg ? 'block' : 'none'; });
    say = !!msg; see();
    if (msg) tm = setTimeout(paint, 1900);
    requestAnimationFrame(keepIn);
  };
  const place = (x, y) => { const r = bar.getBoundingClientRect(); bar.style.left = Math.max(6, Math.min(innerWidth - r.width - 6, x)) + 'px'; bar.style.top = Math.max(6, Math.min(innerHeight - r.height - 6, y)) + 'px'; bar.style.bottom = 'auto'; };
  const keepIn = () => { if (bar.style.display === 'none') return; const r = bar.getBoundingClientRect(); if (r.right > innerWidth - 4 || r.bottom > innerHeight || r.top < 0) place(r.left, r.top); };
  addEventListener('resize', keepIn);

  /* 버튼을 누르는 순간 선택이 풀려도 되도록 마지막 선택을 기억 */
  let kept = null, at = 0;
  const now = () => { const s = getSelection(); if (!s || !s.rangeCount || s.isCollapsed) return null; const r = s.getRangeAt(0); return bar.contains(r.commonAncestorContainer) ? null : r.cloneRange(); };
  document.addEventListener('selectionchange', () => { const r = now(); if (r) kept = r; else if (kept && !at) at = Date.now(); if (r) at = 0;
    clearTimeout(hid);
    if (r && String(getSelection()).trim()) { if (!sel) { sel = true; see(); keepIn(); } } else hid = setTimeout(() => { sel = false; see(); }, 1200); });
  const take = () => now() || (kept && (!at || Date.now() - at < 1200) ? kept : null);

  /* 끌면 옮겨지고, 톡 누르면 눌림 */
  let d = null, moved = false, held = null;
  bar.addEventListener('pointerdown', e => { held = take(); const r = bar.getBoundingClientRect(); d = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; moved = false; });
  addEventListener('pointermove', e => { if (!d) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (!moved && Math.hypot(x, y) < 9) return; moved = true; place(d.l + x, d.t + y); });
  const end = () => { if (d && moved) try { const r = bar.getBoundingClientRect(); localStorage.setItem('excerpt-btn', JSON.stringify([r.left, r.top])); } catch (e) { } d = null; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  bar.addEventListener('mousedown', e => e.preventDefault());
  bar.addEventListener('click', e => e.stopPropagation());
  bar.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);

  cut.onclick = async () => {
    const r = held || take(); held = null;
    if (!r) return paint('글을 먼저 긁어 주세요');
    let L = [];
    try { L = read(r); } catch (e) { console.warn('발췌', e); }
    if (!L.length) return paint('글을 못 읽었어요');
    try { const v = await load(); v.push(L); await save(v); count = v.length; } catch (e) { return paint('담지 못했어요'); }
    kept = null; sel = false; getSelection().removeAllRanges(); paint();
  };
  /* 새 창 없이 보던 창에서 바로 (뒤로 가면 채팅으로) */
  const go = m => { location.assign(HOME + '#box=' + m + '-' + Date.now()); };
  neu.onclick = () => go('new'); add.onclick = () => go('add');
  del.onclick = async () => { await GM.deleteValue(KEY); count = 0; paint(); };
  const sync = async () => { count = (await load()).length; paint(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  addEventListener('pageshow', sync);

  const put = () => { if (document.body && !bar.isConnected) document.body.append(bar); };
  put(); setInterval(put, 1500);
  try { const p = JSON.parse(localStorage.getItem('excerpt-btn')); if (p) { bar.style.left = p[0] + 'px'; bar.style.top = p[1] + 'px'; bar.style.bottom = 'auto'; } } catch (e) { }
  paint(); sync();
})();
