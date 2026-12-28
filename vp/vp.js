/* 絶対常数 · VIPER 옷 (새 디자인). love-home-v3.js 가 [새 디자인] 이 켜져 있을 때만 불러와요.
   글 · 댓글 · 노래 · 조제실은 원래 블로그 것을 그대로 쓰고 겉모습만 덧입혀요. */
(function () {
  if (window.VP) return;
  var D = document, H = D.documentElement, B = D.currentScript.src.replace(/vp\.js.*$/, ''), VER = '?v=1', KEY = 'vmWho', FKEY = 'vmFont';
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function el(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var N = '一二三四五六七八九十';
  function num(n) { return n <= 10 ? N[n - 1] : (n < 20 ? '十' : N[Math.floor(n / 10) - 1] + '十') + (n % 10 ? N[n % 10 - 1] : ''); }

  /* ---------- 글씨체 ---------- */
  var FN = [['고운바탕', '"Gowun Batang"', 400, 'Gowun+Batang'], ['나눔명조', '"Nanum Myeongjo"', 400, 'Nanum+Myeongjo'], ['함렛', 'Hahmlet', 300, 'Hahmlet:wght@300'], ['본명조', '"Noto Serif KR"', 300, 'Noto+Serif+KR:wght@300'], ['송명', '"Song Myung"', 400, 'Song+Myung'], ['딥필레이아', 'Diphylleia', 400, 'Diphylleia'], ['프리텐다드', 'Pretendard', 400, '']], fi = 0, got = {};
  function link(u) { if (got[u]) return; got[u] = 1; var l = el('link'); l.rel = 'stylesheet'; l.href = u; D.head.appendChild(l); }
  function gf(f) { if (f) link('https://fonts.googleapis.com/css2?family=' + f + '&display=swap'); }
  function setFont(k, save) {
    fi = FN[k] ? k : 0; gf(FN[fi][3]); H.style.setProperty('--vkf', FN[fi][1]); H.style.setProperty('--vkw', FN[fi][2]);
    $$('.vp-fl button').forEach(function (b, n) { b.classList.toggle('c', n === fi); b.setAttribute('aria-pressed', n === fi); }); if (save) put(FKEY, FN[fi][0]);
  }

  /* ---------- 지금 어떤 화면인지 ---------- */
  var KINDS = ['ho', 'li', 'se', 'po', 'no', 'pr', 'gu'];
  function kind() {
    var p = location.pathname, s = location.search, c = H.classList;
    if (c.contains('is-prompt')) return 'pr';
    if (c.contains('is-notice') || /^\/notice/.test(p)) return 'no';
    if (/^\/guestbook/.test(p)) return 'gu';
    if (/^\/category/.test(p)) return 'li';
    if (/^\/(search|tag)\//.test(p)) return 'se';
    if (/[?&]note=/.test(s)) return 'po';
    if (p === '/' || p === '/m') return /[?&]page=/.test(s) ? 'li' : 'ho';
    return 'po';
  }
  function dec(u) { try { return decodeURIComponent(u); } catch (e) { return u; } }
  function cats() {
    var seen = {}, o = [];
    $$('#cat2 a[href], .tt_category a[href]').forEach(function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      var p = dec(u.pathname).replace(/\/$/, ''); if (!/^\/category(\/|$)/.test(p) || seen[p]) return; seen[p] = 1;
      var c = a.cloneNode(true); $$('.c_cnt,small,i,em,svg', c).forEach(function (x) { x.remove(); });
      o.push({ p: p, h: u.pathname, n: c.textContent.replace(/\s*\(\d+\)\s*$/, '').trim() });
    });
    if (!seen['/category']) o.unshift({ p: '/category', h: '/category', n: '絶対常数' });
    return o.filter(function (x) { return x.n; });
  }

  /* ---------- 틀 ---------- */
  var top_, bar, home, cv, built = false, HK = [[25, 161, '홈'], [224, 196, '공지'], [25, 340, '프롬프트'], [268, 511, '면회'], [111, 603, '검색']];
  function build() {
    if (built) return; built = true;
    link(B + 'vp.css' + VER); gf('Shippori+Mincho:wght@400;800');
    var LG = '<a class="vp-lg" href="/" aria-label="메인으로"><b>絶</b>対常<b>数</b></a>';
    top_ = el('div', 'vp-top', '<img class="vp-th" src="' + B + 'deco.webp' + VER + '" alt="">' + LG + '<button type="button" class="vp-fb" aria-label="글씨체 고르기" aria-expanded="false">字</button><div class="vp-fl" role="group" aria-label="글씨체"></div><div class="vp-hd"></div>');
    var pgE = $('.page') || D.body; pgE.insertBefore(top_, pgE.firstChild);
    var fl = $('.vp-fl', top_), fb = $('.vp-fb', top_);
    FN.forEach(function (f, k) { var b = el('button'); b.type = 'button'; b.textContent = f[0]; b.style.fontFamily = f[1]; b.style.fontWeight = f[2]; b.onclick = function () { setFont(k, true); }; fl.appendChild(b); });
    fb.onclick = function () { var o = fl.classList.toggle('o'); fb.setAttribute('aria-expanded', o); if (o) FN.forEach(function (f) { gf(f[3]); }); };
    D.addEventListener('click', function (e) { if (!e.target.closest('.vp-fl,.vp-fb')) { fl.classList.remove('o'); fb.setAttribute('aria-expanded', false); } });

    bar = el('div', 'vp-bar', '<div class="in"><div class="sh" inert><ul class="ls"></ul><div class="md"><button type="button" data-k="rp">繰返</button><button type="button" data-k="sf">順不同</button><button type="button" data-k="rx">処方箋</button></div></div><canvas role="button" tabindex="0" aria-label="재생, 멈춤. 밀면 옮기기"></canvas><div class="rw"><button type="button" class="ti" aria-expanded="false"></button><button type="button" class="k" data-k="pv" aria-label="이전 곡">前</button><button type="button" class="k pp" data-k="pp" aria-label="재생">始</button><button type="button" class="k" data-k="nx" aria-label="다음 곡">次</button></div><div class="ft"><button type="button" data-k="ph">조제실</button><div class="tg" role="group" aria-label="디자인 고르기"><button type="button" class="o" aria-pressed="true"><span>VIPER</span></button><button type="button" data-k="mj" aria-pressed="false"><span>MINAJIN</span></button></div><button type="button" data-k="cl">치위생사 호출</button></div></div>');
    D.body.appendChild(bar); cv = $('canvas', bar); player();

    if (kind() === 'ho') {
      function pos(x, y) { return 'left:' + (x / 3.9).toFixed(2) + '%;top:' + (y / 7.1).toFixed(2) + '%'; }
      home = el('div', 'vp-home', '<div class="cr"><div class="st"><img src="' + B + 'main.webp' + VER + '" alt="絶対常数">' +
        HK.map(function (k) { return '<b style="' + pos(k[0], k[1]) + '">' + k[2] + '</b>'; }).join('') + '<b class="dd" style="left:73.4%;top:78.1%"></b>' +
        '<button type="button" data-h="ah" aria-label="홈, 진료과 고르기" aria-expanded="false" style="left:5%;top:22%;width:27%;height:7.5%"></button>' +
        '<a href="/notice" aria-label="공지" style="left:55.5%;top:27%;width:39%;height:7%"></a>' +
        '<button type="button" data-h="im" aria-label="프롬프트" aria-expanded="false" style="left:5%;top:47.6%;width:31.5%;height:6.5%"></button>' +
        '<a href="/guestbook" aria-label="면회" style="left:67%;top:71.5%;width:23%;height:6.5%"></a>' +
        '<button type="button" data-h="hu" aria-label="검색" style="left:27%;top:84.6%;width:48%;height:6.8%"></button>' +
        '<nav class="ct ah" aria-label="진료과"></nav><nav class="ct im" aria-label="프롬프트 고르기"><a href="/entry/PROMPT"><i>一</i>글 프롬</a><a href="https://tomycommander.github.io" data-h="dr"><i>二</i>의상 프롬</a></nav></div></div>');
      D.body.appendChild(home);
      home.addEventListener('click', function (e) {
        var b = e.target.closest('[data-h]'), k = b && b.getAttribute('data-h'), was = $('.ct.o', home), w = was && (was.classList.contains('im') ? 'im' : 'ah');
        if (sheet()) { sheet(false); if (!e.target.closest('.ct')) { e.preventDefault(); return; } }
        if (e.target.closest('.ct') && k !== 'dr') return;
        if (k === 'dr') { var rx = $('#rxDesk'); if (rx) { e.preventDefault(); pop(''); rx.click(); var g = $('#dkDress'); if (g) g.click(); } return; }
        if (k === 'ah' || k === 'im') { pop(w === k ? '' : k); return; }
        if (was) { e.preventDefault(); pop(''); return; }
        if (k === 'hu') search();
      });
    }
    /* 아래로 읽어 내려가면 노래 제목 줄은 접고 주사기만 */
    var y = 0; window.addEventListener('scroll', function () {
      if (!H.classList.contains('vp')) return; var t = window.pageYOffset; if (t < 0 || t + innerHeight > H.scrollHeight || Math.abs(t - y) < 12) return;
      H.classList.toggle('vp-sc', t > y && t > 60); y = t;
    }, { passive: true });
    new MutationObserver(function () { if (H.classList.contains('vp')) paint(); }).observe(H, { attributes: true, attributeFilter: ['class'] });
    var mt; new MutationObserver(function () { if (!H.classList.contains('vp')) return; clearTimeout(mt); mt = setTimeout(rows, 60); }).observe($('main.main') || D.body, { childList: true, subtree: true });
    var fs = get(FKEY), f0 = 0; FN.forEach(function (f, k) { if (f[0] === fs) f0 = k; }); setFont(f0);
  }
  function pop(k) {
    if (!home) return; $$('.ct', home).forEach(function (n) { n.classList.toggle('o', !!k && n.classList.contains(k)); });
    $$('[data-h="ah"],[data-h="im"]', home).forEach(function (b) { b.setAttribute('aria-expanded', b.getAttribute('data-h') === k); });
    if (k === 'ah') { var n = $('.ct.ah', home); n.innerHTML = ''; cats().forEach(function (c, i) { var a = el('a'), t = el('i'); t.textContent = i ? num(i) : '全'; a.href = c.h; a.append(t, c.n); n.appendChild(a); }); }
  }
  function search() { var f = $('.nw-find'); if (!f) return; f.click(); var d = $$('.lh-dim').pop(); if (d) d.classList.add('vp-s'); }

  /* ---------- 화면마다 머리 ---------- */
  var last = '';
  function paint() {
    var k = kind(); if (k !== last) {
      KINDS.forEach(function (x) { H.classList.toggle('vk-' + x, x === k); }); last = k;
      var hd = $('.vp-hd', top_), h = '';
      if (k === 'no') h = '<h1 class="en">before we <em>pull</em></h1><p>공지 · 들어오기 전에 읽어 주세요</p>';
      else if (k === 'pr') h = '<h1 class="en"><em>im</em>press<em>ion</em></h1><p>글 프롬프트</p>';
      else if (k === 'gu') h = '<h1 class="en"><em>miss</em> me?</h1><p class="n">면회</p>';
      else if (k === 'se') h = '<h1 class="en">where does it <em>hurt?</em></h1><p class="n"></p>';
      else if (k === 'li') h = '<h1></h1><p class="n"></p><nav class="tb" aria-label="진료과"></nav>';
      hd.innerHTML = h;
      if (k === 'li') {
        var C = cats(), me = dec(location.pathname).replace(/\/$/, ''), hit = null;
        C.forEach(function (c) { if (c.p === me) hit = c; }); if (!hit) C.forEach(function (c) { if (c.p !== '/category' && me.indexOf(c.p + '/') === 0) hit = c; });
        $('h1', hd).textContent = hit ? hit.n : me.split('/').pop() === 'category' || me === '' ? '絶対常数' : me.split('/').pop();
        C.forEach(function (c) { var a = el('a'); a.href = c.h; a.textContent = c.n; if (c === hit || !hit && c.p === '/category' && (me === '' || me === '/category')) { a.className = 'o'; a.setAttribute('aria-current', 'page'); } $('.tb', hd).appendChild(a); });
      }
      if (home) { var dd = $('#nwDday'), n0 = new Date(); n0.setHours(0, 0, 0, 0); $('.dd', home).textContent = 'D + ' + (dd && +dd.textContent.replace(/\D/g, '') || Math.round((n0 - new Date(2026, 2, 23)) / 864e5) + 1); }
    }
    rows();
  }
  function rows() {
    $$('.plist .rows > li').forEach(function (li) { var b = $('.bn', li), n = b && (b.textContent.match(/\d+/) || [''])[0]; if (b && b.getAttribute('data-n') !== n) b.setAttribute('data-n', n); });
    var p = top_ && $('.vp-hd .n', top_), t = ''; if (!p) return;
    if (last === 'li' || last === 'se') { var c = $('.plist .nw-sec span'), m = c && c.textContent.match(/\d+/), ln = $('.plist #listName'); t = (last === 'se' && ln ? '검색 · ' + ln.textContent.trim() + ' · ' : '진료 기록 ') + (m ? +m[0] : $$('.plist .rows > li').length) + '건'; }
    else if (last === 'gu') { var v = $('#visitCnt'); t = '면회' + (v ? ' · ' + v.textContent.replace(/\s+/g, ' ').trim() : ''); }
    if (p.textContent !== t) p.textContent = t;
  }

  /* ---------- 노래: 원래 플레이어를 그대로 움직여요 ---------- */
  function A() { return window.mpAudio || null; }
  function tap(id) { var b = D.getElementById(id); if (b) b.click(); }
  function sheet(o) {
    var s = bar.classList; if (o === undefined) return s.contains('on'); s.toggle('on', o); $('.sh', bar).inert = !o; $('.ti', bar).setAttribute('aria-expanded', o);
    if (o) { H.classList.remove('vp-sc'); list(); var c = $('.ls .c', bar); if (c) $('.ls', bar).scrollTop = c.offsetTop - $('.ls', bar).firstChild.offsetTop; }
  }
  function songs() { var L = window.MP_SONGS || [], li = $$('#mpList li'); return L.length === li.length || !li.length ? L.map(function (x) { return x.title; }) : li.map(function (x) { return x.textContent.replace(/^\s*\d+[.\s]*/, '').replace(/\s*\d+:\d\d\s*$/, '').trim(); }); }
  function nowIx() { var n = window.mpNow, L = window.MP_SONGS || []; for (var i = 0; i < L.length; i++) if (n && L[i].file === n.file) return i; return -1; }
  function list() {
    var u = $('.ls', bar), T = songs(), me = nowIx(), key = T.join('|');
    if (u.__k !== key) { u.__k = key; u.innerHTML = ''; T.forEach(function (t, k) { var l = el('li'), n = el('i'), s = el('span'); n.textContent = num(k + 1); s.textContent = t; l.append(n, s); l.onclick = function () { if (k === nowIx()) { tap('mpMiniPlay'); return; } if (window.__mpWant) window.__mpWant(k); var o = $$('#mpList li')[k]; if (o) o.dispatchEvent(new MouseEvent('dblclick', { bubbles: false })); }; u.appendChild(l); }); }
    [].forEach.call(u.children, function (l, k) { l.classList.toggle('c', k === me); });
    var rb = D.getElementById('mpRepeat'), r = rb ? rb.getAttribute('data-r') : '', so = $('#mpShufLed'), a = $('[data-k="rp"]', bar), b = $('[data-k="sf"]', bar), sh = !!so && so.classList.contains('on');
    a.textContent = r === '1' ? '繰返 一' : '繰返'; a.className = r ? 'o' : ''; a.setAttribute('aria-label', '반복: ' + (r === '1' ? '한 곡' : r ? '전체' : '끔')); b.className = sh ? 'o' : ''; b.setAttribute('aria-label', '섞어 듣기: ' + (sh ? '켬' : '끔'));
  }
  function sync() {
    var a = A(), t = window.mpNow && window.mpNow.title || (($('#mpMiniTitle') || {}).textContent || '').replace(/^♪\s*/, ''), pp = $('.pp', bar), on = !!a && !a.paused;
    var ti = $('.ti', bar); if (ti.textContent !== t) ti.textContent = t; var g = on ? '止' : '始'; if (pp.textContent !== g) { pp.textContent = g; pp.setAttribute('aria-label', on ? '멈춤' : '재생'); }
    if (sheet()) list(); draw();
  }
  function hook() { var a = A(); if (!a || a.__vp) return; a.__vp = 1; ['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended', 'seeked'].forEach(function (n) { a.addEventListener(n, function () { if (H.classList.contains('vp')) sync(); }); }); sync(); }
  var P = [], S = 2.7, drag = null;
  function rb(x, y, x0, y0, x1, y1, r) { var dx = Math.max(x0 + r - x, x - x1 + r, 0), dy = Math.max(y0 + r - y, y - y1 + r, 0); return dx || dy ? Math.hypot(dx, dy) - r : -Math.min(x - x0, x1 - x, y - y0, y1 - y); }
  function player() {
    for (var r = 0; r < 16; r++) for (var m = 0; m < 128; m++) {
      var x = m * S + (r % 2 ? S / 2 : 0), y = (r - 7.5) * S * .866, d = 0, b = 0, e;
      if (rb(x, y, 0, -11, 9, 11, 3) <= 0) d = .95; else if (rb(x, y, 9, -2.5, 30, 2.5, 0) <= 0) d = .62; else if (rb(x, y, 30, -16, 35, 16, 2) <= 0) d = .95;
      else if ((e = rb(x, y, 35, -12.5, 286, 12.5, 3)) <= 0) { if (e > -2.4) d = .9; else { b = 1; d = .055 + .1 * Math.pow(Math.abs(y) / 10, 2) + ((x - 40) % 30.25 < 1.4 && y < -3 ? .55 : 0); } }
      else if (rb(x, y, 286, -4.5, 298, 4.5, 1) <= 0) d = .95; else if (x > 298 && x < 344 && Math.abs(y) < 1.4) d = .42;
      if (d) { var i = P.length, q = Math.sin(i * 127.1) * 43758.5453, w = Math.sin(i * 311.7) * 24634.6345; P.push([x, y, d, b, q - Math.floor(q), w - Math.floor(w)]); }
    }
    var x0 = null, mv = false;
    function at(e) { var b2 = cv.getBoundingClientRect(); return Math.max(0, Math.min(.999, ((e.clientX - b2.left) / b2.width * 346 - 40) / 242)); }
    cv.onpointerdown = function (e) { x0 = e.clientX; mv = false; try { cv.setPointerCapture(e.pointerId); } catch (er) {} };
    cv.onpointermove = function (e) { if (x0 == null) return; if (Math.abs(e.clientX - x0) > 6) mv = true; var a = A(); if (mv && a && isFinite(a.duration)) { drag = at(e); draw(); } };
    cv.onpointerup = function () { if (x0 == null) return; x0 = null; var a = A(); if (mv) { if (drag != null && a) a.currentTime = drag * a.duration; drag = null; } else tap('mpMiniPlay'); draw(); };
    cv.onpointercancel = function () { x0 = drag = null; draw(); };
    cv.onkeydown = function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap('mpMiniPlay'); } };
    $('.ti', bar).onclick = function () { pop(''); sheet(!sheet()); };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'), k = b && b.getAttribute('data-k'); if (!k) return;
      if (k === 'pp') tap('mpMiniPlay'); else if (k === 'pv') tap('mpPrev'); else if (k === 'nx') tap('mpNext');
      else if (k === 'rp') { tap('mpRepeat'); list(); } else if (k === 'sf') { tap('mpShuffle'); list(); } else if (k === 'rx') { sheet(false); tap('nwList'); }
      else if (k === 'ph') { var r2 = $('.nw-bar .nw-rx'); if (r2) r2.click(); else if (window.openPharmacy) window.openPharmacy(); }
      else if (k === 'cl') { var c = $('.nw-bar .nw-call') || $('#nwCall'); if (c) c.click(); }
      else if (k === 'mj') who('m', true);
    });
    D.addEventListener('mp:track', function () { setTimeout(sync, 30); }); hook(); var n = 0, t = setInterval(function () { hook(); if (++n > 40) clearInterval(t); }, 250);
    window.addEventListener('resize', draw);
  }
  function draw() {
    if (!cv || !H.classList.contains('vp')) return; var w = cv.clientWidth, h = cv.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!w) return;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    var c = cv.getContext('2d'), k = cv.width / 346, a = A(), p = drag != null ? drag : a && a.duration && isFinite(a.duration) ? a.currentTime / a.duration : 0, xx = 40 + p * 242;
    c.setTransform(k, 0, 0, k, 0, cv.height / 2); c.clearRect(0, -50, 346, 100);
    P.forEach(function (q) {
      var v = q[2], y = q[1], sh = .5 + .34 * Math.min(1, Math.max(0, (y + 13) / 26));
      if (q[3] && p > 0) { if (q[0] < xx - 7) v = .40 + .30 * Math.max(0, (y + 9) / 20) - (Math.abs(y + 6) < 1.6 ? .16 : 0); else if (q[0] < xx) v = 1; }
      if (q[0] > 298) sh *= 1 - .55 * (q[0] - 298) / 46; var R = S * .55 * Math.sqrt(Math.min(v, 1)) * (.86 + .24 * q[4]);
      c.fillStyle = 'rgba(52,51,55,' + (sh * (.74 + .34 * q[5])).toFixed(3) + ')'; c.beginPath(); c.arc(q[0] + (q[5] - .5) * .35, y + (q[4] - .5) * .35, R, 0, 7); c.fill();
    });
  }

  /* ---------- VIPER / MINAJIN ---------- */
  var toast, tt;
  function say(t) { if (!toast) { toast = el('div', 'vp-to'); toast.setAttribute('role', 'status'); D.body.appendChild(toast); } toast.textContent = t; toast.classList.add('o'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('o'); }, 1700); }
  function mjBtn() {
    if ($('.vp-mj')) return; var hd = $('header.head'); if (!hd) return; link(B + 'vp.css' + VER);
    var b = el('div', 'vp-mj', '<button type="button">VIPER</button><button type="button" class="o" aria-pressed="true">MINAJIN</button>'); b.setAttribute('role', 'group'); b.setAttribute('aria-label', '디자인 고르기');
    b.firstChild.onclick = function () { who('v', true); }; hd.appendChild(b);
  }
  function who(w, tell) {
    if (w === 'm') { H.classList.remove('vp', 'vp-sc', 'vp-w'); mjBtn(); }
    else { build(); H.classList.add('vp'); paint(); sheet(false); pop(''); sync(); }
    if (tell) { put(KEY, w); say(w === 'm' ? '제가 안내해 드릴게요!' : '……안 뽑아.'); }
  }
  var ok = false;
  window.VP = { allow: function (on) {
    if (on === ok) return; ok = on;
    if (on) { mjBtn(); who(get(KEY) === 'm' ? 'm' : 'v'); } else { who('m'); $$('.vp-mj').forEach(function (x) { x.remove(); }); }
  } };
})();
