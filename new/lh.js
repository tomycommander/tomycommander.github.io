/* made from ../love-home-v3.js for the new home; edit that file, not this one */
/* 絶対常数 · LOVE DENTAL — 개인 홈 글 (Supabase)
   티스토리 글 사이에 개인 홈 글(제한 없음)을 섞어 보여 주고, 관리자 모드로 글을 써요.
   글 주소: /?note=번호  ·  관리자 로그인: 맨 아래 "© 絶対常数 · LOVE DENTAL"을 5번 빠르게 누르기 (또는 /?admin) */
(function () {
  'use strict';
  if (window.LH_LOADED) return; window.LH_LOADED = true;
  var CK = ''; try { CK = window.frameElement && window.frameElement.getAttribute('data-sl-check') || ''; } catch (e) {}
  if (CK) return; /* 보호글 잠금화면이 번호를 확인하는 숨은 창 */

  var SB = 'https://mqjkgnstfjcbtcjhuthh.supabase.co';
  var KEY = 'sb_publishable_pOaXzRhf4EoUJBsfWonSwg_NNi2AAB2';

  var TEETH = [18,28,38,48,11,21,31,41,17,27,37,47,12,22,32,42,16,26,36,46,13,23,33,43,15,25,35,45,14,24,34,44];

  /* ---------- 작은 도구 ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(iso) { var d = new Date(iso); return d.getFullYear() + '. ' + p2(d.getMonth() + 1) + '. ' + p2(d.getDate()) + '. ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function catPath() { var m = location.pathname.match(/^\/category\/(.+)$/); if (!m) return null; try { return decodeURIComponent(m[1]).replace(/\/+$/, ''); } catch (e) { return m[1]; } }
  /* 진료과 이름: 티스토리에 있는 이름(주소·분류에 쓰는 값)은 그대로 두고 화면에 보이는 글자만 바꿔요. 이름을 또 바꾸려면 오른쪽 글자만 고치면 돼요 */
  var CATN = [[/^어렵다\.?\s*당신에 관한 모든 것은$/, 'unknown'], [/^알려줘\.?\s*당신의 남편이 되는 법을$/, 'learning'], [/^MY\s*L[♡♥]V3\s*[!！]?$/i, 'love'], [/^나의 지휘관에게$/, 'yours']];
  function catN(c) { var t = String(c || '').split('/').pop().trim(); for (var i = 0; i < CATN.length; i++) if (CATN[i][0].test(t)) return CATN[i][1]; return t; }
  function catPaint(root) {
    [].forEach.call((root || document).querySelectorAll('#cat2 a,.cat2 a,#listName,a[href*="/category/"]'), function (a) {
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t; while ((t = w.nextNode())) { var o = t.data.trim(), n = o && catN(o); if (o && o.indexOf('/') < 0 && n !== o) t.data = t.data.replace(o, n); }
    });
  }
  catPaint(); document.addEventListener('DOMContentLoaded', function () { catPaint(); });
  /* 치아 차트의 '내원 D+' : 2026년 3월 23일이 1일 (스킨에는 숫자가 고정돼 있어서 여기서 날마다 다시 세요) */
  function dday() { var b = document.getElementById('nwDday'), n = new Date(); if (!b) return; n.setHours(0, 0, 0, 0); b.textContent = 'D+' + (Math.round((n - new Date(2026, 2, 23)) / 864e5) + 1); }
  /* 치아 차트 맨 아래 한 줄: '발치 거부'의 이유 */
  function whyLine() {
    var o = $('.odo2 .of'); if (!o || $('.odo2 .lh-why')) return;
    var st = document.createElement('style'), d = document.createElement('div');
    st.textContent = '.odo2 .lh-why{margin:0 -14px;padding:10px 12px 11px;border-top:1px solid #ddd;font:700 10.5px/1.5 "Noto Sans KR",sans-serif;color:#888}.odo2 .lh-why b{display:inline-block;font-weight:700;font-size:13.5px;color:#111;margin-left:7px}.odo2 .lh-why i{font-style:normal;color:#e2364a}';
    document.head.appendChild(st);
    d.className = 'lh-why'; d.lang = 'ja'; d.innerHTML = '拒否理由<b>親も知らない<i>歯</i>が貴方を知っている</b>';
    o.parentNode.insertBefore(d, o.nextSibling);
  }
  whyLine(); document.addEventListener('DOMContentLoaded', whyLine);
  dday(); document.addEventListener('DOMContentLoaded', dday); document.addEventListener('visibilitychange', function () { if (!document.hidden) dday(); });
  function catLink(c) { return '/category/' + String(c).split('/').map(encodeURIComponent).join('/'); }
  function noteLink(id) { return '/?note=' + id; }
  function q(name) { var m = location.search.match(new RegExp('[?&]' + name + '(?:=([^&]*))?(?:&|$)')); return m ? (m[1] == null ? '' : decodeURIComponent(m[1])) : null; }
  function parseDt(s) { var n = (s || '').match(/\d+/g); if (!n || n.length < 3) return 0; return new Date(+n[0], +n[1] - 1, +n[2], +(n[3] || 0), +(n[4] || 0)).getTime(); }


  /* 글꼴: 글에 쓰인 것만 구글 폰트에서 불러오기 */
  var GFONTS = ['Jua', 'Gaegu', 'Hi Melody', 'Gamja Flower', 'Poor Story', 'Yeon Sung', 'Dongle', 'Cute Font', 'Single Day', 'Gowun Dodum', 'Nanum Pen Script', 'DotGothic16', 'Noto Serif KR'], gfLoaded = {};
  function loadFonts(list) {
    var need = list.filter(function (f) { return f && GFONTS.indexOf(f) > -1 && !gfLoaded[f]; }); if (!need.length) return;
    need.forEach(function (f) { gfLoaded[f] = 1; });
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + need.map(function (f) { return 'family=' + f.replace(/ /g, '+'); }).join('&') + '&display=swap';
    (document.head || document.documentElement).appendChild(l);
  }
  function fonts(root) {
    if (!root) return; var used = [];
    $$('[style*="font-family"]', root).forEach(function (x) { var m = (x.style.fontFamily || '').match(/^["']?([^"',]+)/); if (m) used.push(m[1].trim()); });
    loadFonts(used);
  }

  /* ---------- 관리자 로그인 정보 ---------- */
  var SESS_KEY = 'lh_admin';
  function sess() { try { return JSON.parse(localStorage.getItem(SESS_KEY) || 'null'); } catch (e) { return null; } }
  function setSess(s) { try { if (s) localStorage.setItem(SESS_KEY, JSON.stringify(s)); else localStorage.removeItem(SESS_KEY); } catch (e) {} }
  function isAdmin() { return !!sess(); }
  function token() {
    var s = sess(); if (!s) return Promise.resolve(null);
    if (s.exp - 60 > Date.now() / 1000) return Promise.resolve(s.at);
    return fetch(SB + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: s.rt }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); })
      .then(function (j) { setSess({ at: j.access_token, rt: j.refresh_token, exp: j.expires_at || (Date.now() / 1000 + j.expires_in) }); return j.access_token; })
      .catch(function () { setSess(null); return null; });
  }
  function login(email, pw) {
    return fetch(SB + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, password: pw }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); })
      .then(function (j) { setSess({ at: j.access_token, rt: j.refresh_token, exp: j.expires_at || (Date.now() / 1000 + j.expires_in) }); });
  }

  /* ---------- Supabase 부르기 ---------- */
  function call(path, opt) {
    opt = opt || {};
    return token().then(function (t) {
      var h = { apikey: KEY, 'Content-Type': 'application/json' };
      if (t) h.Authorization = 'Bearer ' + t;
      if (opt.prefer) h.Prefer = opt.prefer;
      return fetch(SB + path, { method: opt.method || 'GET', headers: h, body: opt.body == null ? undefined : JSON.stringify(opt.body) });
    }).then(function (r) {
      return r.text().then(function (tx) { var j = null; try { j = tx ? JSON.parse(tx) : null; } catch (e) { j = tx; }
        if (!r.ok) { var er = new Error((j && (j.message || j.msg)) || ('HTTP ' + r.status)); er.status = r.status; throw er; } return j; });
    });
  }
  function rpc(fn, args) { return call('/rest/v1/rpc/' + fn, { method: 'POST', body: args || {} }); }

  /* ---------- 목록 (잠깐 저장해 두고 씀) ---------- */
  var LIST_KEY = 'lh_list';
  function cachedList() { try { var c = JSON.parse(localStorage.getItem(LIST_KEY) || 'null'); return c && c.v ? c.v : null; } catch (e) { return null; } }
  var listP = null;
  function getList() {
    if (!listP) listP = rpc('list_posts').then(function (v) { v = v || []; try { localStorage.setItem(LIST_KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {} return v; });
    return listP;
  }

  /* ================================================================
     1) 진료 기록 목록에 개인 홈 글 섞기
     ================================================================ */
  var NOTE = q('note');
  /* 특별한 글 주소:  viper.kr/?merrychristmas  →  그 글.  더 만들려면 '이름': 글번호 를 추가 */
  var SLUG = { 'merrychristmas': 45, '밮돌푸': 45 }; /* 영어는 소문자로. 같은 글이 여럿이면 맨 앞 것이 주소창에 보여요 */
  (function () {
    function dec(x) { try { return decodeURIComponent(x).normalize('NFC').toLowerCase(); } catch (e) { return ''; } }
    if (window.top !== window && !(window.frameElement && window.frameElement.id === 'rqShell')) return;
    var id = q('note');
    if (id == null) { var hit = SLUG[dec(location.search.slice(1).split(/[&=]/)[0])] || SLUG[dec(location.pathname.replace(/^\/|\/$/g, ''))]; if (hit) { document.documentElement.style.visibility = 'hidden'; location.replace(noteLink(hit)); } return; }
    for (var k in SLUG) if (String(SLUG[k]) === id && location.pathname === '/') { try { history.replaceState(history.state, '', '/?' + encodeURIComponent(k) + location.hash); } catch (e) {} break; }
  })();
  /* ===== 메인 잠금화면 켜고 끄기 (✚ 메뉴 → 잠금화면) =====
     켜기/끄기를 정하면 스킨 옵션의 [잠금] 표시보다 이게 먼저예요. 한 번도 안 정했으면 예전처럼 [잠금] 표시를 따라요 */
  var DOOR = null, DOOR_KEY = 'lh_door';
  function doorBox() { return document.getElementById('blogLock'); }
  /* 잠금화면 문진에서 아무 증상도 안 고르고 진단 받기를 눌렀을 때 → 매복 사랑니 (골랐을 때는 스킨 그대로) */
  document.addEventListener('click', function (e) {
    var box = doorBox(), b = box && e.target.closest && e.target.closest('#blogLock [data-a="dx"]'); if (!b || box.querySelector('.tl.on')) return;
    var q = function (x) { return box.querySelector('[data-s="D"] ' + x); }, set = function (x, h) { var n = q(x); if (n) n.innerHTML = h; };
    if (!document.getElementById('lhZero')) { var st = document.createElement('style'); st.id = 'lhZero'; st.textContent = '#blogLock .zero .dx>svg path:nth-of-type(2){fill:none;stroke:#fff;stroke-width:1.1;stroke-dasharray:2.6 2;animation:lhZr 1.1s ease-in-out infinite}#blogLock .zero .dx>svg path:nth-of-type(n+3){display:none}@keyframes lhZr{0%,55%,100%{stroke:#fff}20%{stroke:#e2364a}}#blogLock .zero .dx>svg{height:150px;width:auto;margin-right:34px}#blogLock .zero .stp{width:78px;height:78px;top:-46px}#blogLock .zero .dx{margin-top:12px;padding-bottom:12px}#blogLock .zero .rws div{padding:10px 2px}#blogLock .zero .rws div:nth-child(4){display:none}#blogLock .zero .mjx{margin-top:12px;padding:10px 14px}@media (prefers-reduced-motion:reduce){#blogLock .zero .dx>svg path{animation:none!important}}'; document.head.appendChild(st); }
    box.querySelector('[data-s="D"]').classList.add('zero');
    set('.dh', '아픈 데가<br>없다고요?'); set('.stp', '埋伏<small>HIDDEN</small>'); set('.dx>p', '증상은 <b>0</b>개인데<br>심장은 왜<br>뛰고 있어요?');
    set('.dn', '매복 사랑니 (숨어 있음)');
    var r = box.querySelectorAll('[data-s="D"] .rws div'), v = [null, ['자각 증상', '없다고 우김'], ['처방', '자백할 때까지 매일 검진']];
    [1, 2].forEach(function (k) { if (r[k]) { r[k].firstChild.nodeValue = v[k][0]; r[k].querySelector('b').textContent = v[k][1]; } });
    set('.mjx span', '원래 <b>숨어 있는 사랑니</b>가 제일 무서워요. 안 아픈 척해도 다 보여요. <b>매일 물어볼게요</b> ♥'); var m = q('.mjx'); if (m) m.classList.add('on');
    set('.gdb', '정밀 검사 받으러 가기<i>0413</i>'); var el = box.querySelector('.el'); if (el) el.textContent = '담당 치위생사가 직접 찾아낼게요.';
  });
  function doorOpen() { var b = doorBox(); if (b) b.remove(); document.body.classList.remove('bl-locked'); }
  function doorShut() {
    try { if (doorBox() || sessionStorage.getItem('bl_ok')) return; } catch (e) {}
    var band = document.querySelector('.band'), sc = [].filter.call(document.scripts, function (x) { return !x.src && x.textContent.indexOf('블로그 전체 잠금') > 0; })[0], u = band && band.querySelector('.header-user');
    if (!sc || !u) return; u.textContent = u.textContent.replace('[잠금]', '').trim() + ' [잠금]';
    var n = document.createElement('script'); n.textContent = sc.textContent; band.insertAdjacentElement('afterend', n); /* 스킨의 잠금화면을 그대로 띄워요 */
  }
  (function () {
    if (NOTE === 'preview' || window.top !== window && !(window.frameElement && window.frameElement.id === 'rqShell')) return;
    var c = null, H = document.documentElement, tm = null; try { c = localStorage.getItem(DOOR_KEY); } catch (e) {}
    function done() { clearTimeout(tm); H.classList.remove('lh-dw'); }
    function use(v) { if (v === false) doorOpen(); else if (v === true) doorShut(); }
    if (c === 'off') use(false); else if (c === 'on') use(true);
    else if (!c) { var st = document.createElement('style'); st.textContent = 'html.lh-dw body,html.lh-dw body *{visibility:hidden!important}'; document.head.appendChild(st); H.classList.add('lh-dw'); tm = setTimeout(done, 1500); }
    rpc('door_status', { p_blog: 'lovedental' }).then(function (v) { DOOR = v === true ? true : v === false ? false : null; try { localStorage.setItem(DOOR_KEY, DOOR === true ? 'on' : DOOR === false ? 'off' : 'x'); } catch (e) {} use(DOOR); done(); }, done);
  })();
  function doorMenu() {
    var d = modal('<div class="lh-bh"><b>메인 잠금화면</b><button class="x" type="button">✕</button></div><div class="lh-bb"><p style="margin:0">블로그에 처음 들어올 때 나오는 번호표 화면이에요.</p><div class="lh-door2"><button type="button" class="lh-btn" data-d="1">켜기</button><button type="button" class="lh-btn" data-d="0">끄기</button></div><p class="lh-msg dm">확인하는 중…</p></div>', 'sm'), ms = $('.dm', d);
    function paint(t) { $$('[data-d]', d).forEach(function (b) { b.classList.toggle('r', DOOR === (b.dataset.d === '1')); b.disabled = false; }); ms.textContent = t || (DOOR === true ? '지금 켜져 있어요' : DOOR === false ? '지금 꺼져 있어요' : '아직 안 정했어요. 지금은 스킨 옵션의 [잠금] 표시를 따라요'); }
    rpc('door_status', { p_blog: 'lovedental' }).then(function (v) { DOOR = v == null ? null : v; paint(); }, function () { paint('지금 상태를 못 불러왔어요. 눌러서 바꿀 수는 있어요'); });
    $$('[data-d]', d).forEach(function (b) { b.onclick = function () {
      var on = b.dataset.d === '1'; $$('[data-d]', d).forEach(function (x) { x.disabled = true; }); ms.textContent = '바꾸는 중…';
      rpc('set_door', { p_blog: 'lovedental', p_on: on }).then(function (v) { if (v !== on) throw new Error('x'); DOOR = on; try { localStorage.setItem(DOOR_KEY, on ? 'on' : 'off'); if (on) sessionStorage.removeItem('bl_ok'); } catch (e) {} paint(on ? '켰어요 ✓ 다음 화면부터 잠금화면이 나와요' : '껐어요 ✓ 이제 바로 들어올 수 있어요'); })
        .catch(function () { paint('바꾸지 못했어요. 다시 로그인하고 해 주세요'); });
    }; });
  }
  var PV = null; /* PV: 글쓰기 화면의 미리보기 창 안에서만 채워져요 */
  if (NOTE === 'preview') { try { PV = window.parent !== window && window.parent.__lhPv || null; } catch (e) {} document.documentElement.classList.add('lh-pv'); }
  var plist = $('section.plist:not(.cv)');
  var origPager = plist && $('.pager', plist) ? $('.pager', plist).outerHTML : null;
  var listReady = !!plist && NOTE == null && (document.body.id === 'tt-body-index' || document.body.id === 'tt-body-category' || /^\/category\//.test(location.pathname));

  function rowHtml(p) {
    return '<a href="' + noteLink(p.id) + '"><span class="bn"></span><span class="tt">' + esc(p.title) + '</span><span class="sm" hidden>' + (p.visibility === 'protected' ? '보호되어 있는 글입니다.' : '') + '</span><span class="rc">' + (p.comment_count || 0) + '</span><span class="dots"></span><span class="dt">' + fmt(p.created_at) + '</span><svg class="lh2" viewBox="-2 -2 28 26"><use href="#lace"/></svg></a>';
  }
  function mergeRows(list) {
    if (!plist) return false;
    var ol = $('.rows', plist); if (!ol) return false;
    $$('li[data-lh]', ol).forEach(function (li) { li.remove(); });
    var cp = catPath();
    var mine = list.filter(function (p) { return cp == null ? true : (p.category === cp || p.category.indexOf(cp + '/') === 0); });
    var rows = $$(':scope > li', ol), times = plist.lhT || (plist.lhT = rows.map(function (li) { return parseDt((($('.dt', li) || {}).textContent)); }).filter(Boolean)); 
    var pg = q('page'), page = pg ? +pg : 1;
    var nx = origPager ? /no-more-next/.test(((new DOMParser().parseFromString(origPager, 'text/html').querySelector('.pager > a:last-child')) || {}).className || '') : true;
    var newest = times.length ? Math.max.apply(null, times) : Infinity, oldest = times.length ? Math.min.apply(null, times) : -Infinity;
    var show = mine.filter(function (p) {
      var t = new Date(p.created_at).getTime();
      if (!times.length) return page === 1;
      var hi = page === 1 ? Infinity : newest, lo = nx ? -Infinity : oldest;
      return t <= hi && t >= lo;
    });
    if (!show.length) return false;
    show.forEach(function (p) {
      var t = new Date(p.created_at).getTime(), li = document.createElement('li');
      li.setAttribute('data-lh', p.id); li.innerHTML = rowHtml(p); li.dataset.pr = 1;
      if (p.visibility === 'protected') { li.classList.add('prot'); var tt = $('.tt', li); tt.setAttribute('title', p.title); tt.innerHTML = '보호된 기록<em class="pr-chip">마취 중</em>'; }
      var before = null; for (var i = 0; i < rows.length; i++) { if (parseDt((($('.dt', rows[i]) || {}).textContent)) < t) { before = rows[i]; break; } }
      ol.insertBefore(li, before); rows = $$(':scope > li', ol);
    });
    var emp = $('.list-empty', plist); if (emp) emp.style.display = 'none';
    var cnt = $('.nw-sec span', plist);
    if (cnt) { if (cnt.dataset.lhBase == null) cnt.dataset.lhBase = (cnt.textContent.match(/\d+/) || ['0'])[0]; cnt.textContent = (+cnt.dataset.lhBase + mine.length) + ' VISITS'; }
    return true;
  }
  function renumber() {
    var M = {}; try { M = JSON.parse(localStorage.getItem('toothMap') || '{}') || {}; } catch (e) {}
    $$('.rows > li', plist).forEach(function (li, i) {
      var b = $('.bn', li); if (b) { b.dataset.t = 1; b.textContent = 'TOOTH #' + TEETH[i % 32]; }
      var A = $('a', li), T = $('.tt', li); if (A && T && !q('page')) M[TEETH[i % 32]] = { t: (T.getAttribute('title') || T.textContent).trim(), h: A.getAttribute('href') };
    });
    try { localStorage.setItem('toothMap', JSON.stringify(M)); } catch (e) {}
  }
  function repage() {
    if (!plist || !origPager) return;
    var cur = $('.pager', plist); if (cur) cur.outerHTML = origPager;
    $$('.rows > li', plist).forEach(function (li) { li.style.display = ''; });
    delete plist.dataset.pg;
    if (window.nwPage) window.nwPage();
  }
  /* 홈: 티스토리가 홈에는 글 목록을 안 내보내서, '전체' 목록을 가져와 똑같이 넣어요 (조제실 · 치위생사 호출 버튼 포함) */
  function protRows() {
    $$('.rows > li', plist).forEach(function (li) {
      if (li.dataset.pr) return; li.dataset.pr = 1; var sm = $('.sm', li);
      if (!sm || !/보호되어\s*있는\s*글|보호된\s*글|protected/i.test(sm.textContent)) return;
      li.classList.add('prot'); var t = $('.tt', li); if (t) { t.setAttribute('title', t.textContent.trim()); t.innerHTML = '보호된 기록<em class="pr-chip">마취 중</em>'; }
    });
  }
  function homeList() {
    fetch('/category', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      if ($('section.plist:not(.cv)')) return;
      var s = new DOMParser().parseFromString(h, 'text/html').querySelector('section.plist'); if (!s) return;
      s = document.importNode(s, true); $$('script', s).forEach(function (x) { x.remove(); });
      [['#nwRx', '.nw-rx'], ['#nwCall', '.nw-call']].forEach(function (k) {
        var b = $(k[0], s); if (!b) return; b.dataset.b = 1;
        b.onclick = function () { var o = $('.nw-bar ' + k[1]); if (o) o.click(); };
      });
      var mm = $('main.main'); mm.insertBefore(s, mm.firstChild); catPaint(s);
      plist = s; var pg = $('.pager', s); origPager = pg ? pg.outerHTML : null;
      protRows();
      var go = function (v) { if (v) mergeRows(v); renumber(); repage(); };
      getList().then(go).catch(function () { go(null); });
    }).catch(function () {});
  }
  if (!plist && NOTE == null && $('main.main') && document.body.id === 'tt-body-index') homeList();
  if (listReady) {
    var c0 = cachedList(); if (c0) mergeRows(c0); /* 지난번 목록으로 먼저 채워 두기 (번호·5개씩 나누기가 바로 맞게) */
    getList().then(function (v) {
      if (JSON.stringify(v) === JSON.stringify(c0)) return;
      mergeRows(v); renumber(); repage();
    }).catch(function () {});
  }

  /* ================================================================
     1-b) 공지 버튼 → 개인홈 공지 (공개로 발행된 공지 중 가장 최근 것)
          개인홈 공지가 아직 없으면 원래대로 티스토리 공지로 가요
     ================================================================ */
  var NID_KEY = 'lh_notice_id';
  function findNotice() {
    return getList().then(function (v) {
      v = (v || []).filter(function (p) { return p.visibility !== 'private' && !p.is_draft; });
      if (v.some(function (p) { return 'is_notice' in p; })) {
        var n = v.filter(function (p) { return p.is_notice; }).sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); })[0];
        return n ? n.id : null;
      }
      /* 목록에 공지 표시가 없으면 최근 글 몇 개를 직접 열어 봐요 */
      var ids = v.slice().sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); }).slice(0, 12).map(function (p) { return p.id; });
      return Promise.all(ids.map(function (id) { return rpc('get_post', { p_id: +id }).then(function (r) { return r && r[0]; }, function () { return null; }); }))
        .then(function (rs) { var n = rs.filter(function (p) { return p && p.is_notice; }).sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); })[0]; return n ? n.id : null; });
    }).then(function (id) { try { if (id) localStorage.setItem(NID_KEY, String(id)); else localStorage.removeItem(NID_KEY); } catch (e) {} return id; });
  }
  /* 노래가 나오는 중이면 새로 불러오지 않고 안쪽 창으로 열기 (노래 안 끊기게) */
  function move(u) { u = new URL(u, location.href).href; if (window.__rqGo) window.__rqGo(u); else location.href = u; }
  /* 공지 칸은 처음엔 전부 닫아 두기 */
  function shutNotice(root) { $$('.nb-fd[open]', root).forEach(function (x) { x.removeAttribute('open'); }); }
  if ($('main.main')) shutNotice($('main.main'));
  function goNotice(replace) {
    var cached = null; try { cached = localStorage.getItem(NID_KEY); } catch (e) {}
    var done = false, go = function (id) { if (done) return; done = true; if (!id) { if (!replace) move('/notice?lh=1'); return; } var u = noteLink(id); if (replace) location.replace(u); else move(u); };
    if (cached) { go(cached); findNotice(); return; }
    findNotice().then(go, function () { go(null); });
    setTimeout(function () { go(null); }, 4000);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || ''; if (!/^(https?:\/\/[^\/]+)?\/notice\/?$/i.test(h)) return;
    e.preventDefault(); goNotice(false);
  }, true);
  if (/^\/notice\/?$/i.test(location.pathname) && q('lh') == null) goNotice(true);
  /* 개인홈 공지를 보고 있을 땐 메뉴의 '공지'에 불 켜기 */
  function markNoticeNav() { $$('a[href="/notice"]').forEach(function (a) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }); }

  /* ================================================================
     2) 개인 홈 글 보기 (/?note=번호)
     ================================================================ */
  var LK = null, newN = 0, main = $('main.main'), art = null, prot = null, POSTPW = null, POST = null;

  function cmtFormHtml() {
    return '<div class="lh-write">' + /* tt-area-write 를 쓰면 티스토리 댓글 모양(가로 배치)이 끼어들어서 뺐어요 */
      '<div class="tt-box-account"><input type="text" class="lh-name" placeholder="이름" maxlength="30"><input type="password" class="lh-cpw" placeholder="비밀번호" maxlength="30"></div>' +
      '<div class="tt-box-textarea"><div class="tt-inner-g"><textarea class="lh-ta" placeholder="어느 이가, 언제부터, 누구 때문에 아픈지 적어 주세요" data-max="3000"></textarea></div></div>' +
      '<div class="tt-box-write"><label class="tt-xe-label lh-sec"><input type="checkbox" class="lh-secret"> 비밀글</label><button type="button" class="tt-btn_register lh-reg">등록</button></div></div>';
  }
  function skeleton() {
    document.body.id = 'tt-body-page'; /* 티스토리 글 화면처럼 보이게 */
    $$(':scope > *', main).forEach(function (n) { n.classList.add('lh-hide'); });
    art = document.createElement('article');
    art.className = 'card chart lh-post';
    art.innerHTML = '<svg class="stk stk-tape" aria-hidden="true"><use href="#aid"/></svg>' +
      '<div class="h2"><svg viewBox="0 0 24 24"><use href="#cx" fill="#e2364a"/></svg><span class="lh-h2">MEDICAL CHART</span></div><span class="stamp">面会謝絶</span>' +
      '<dl class="rec"><dt>진료 기록</dt><dd class="t lh-title">불러오는 중…</dd><dt>입원일</dt><dd class="lh-date">-</dd><dt class="lh-cat-dt">병동</dt><dd class="lh-cat">-</dd></dl>' +
      '<div class="admin lh-admin" style="display:none"><a href="#" class="lh-edit">수정</a><a href="#" class="lh-del">삭제</a></div>' +
      '<div class="article-content lh-body"><p class="lh-wait">진료 기록을 꺼내 오는 중이에요… ♡</p></div>' +
      '<div class="tags lh-tags" style="display:none"></div>' +
      '<div class="postbtns"><button type="button" class="pb pb-like cap"><i class="a">♥ 욱신</i><i class="b"><b class="n" data-like-n>♥</b></i></button><button type="button" class="pb pb-cmt cap c"><i class="a">✚ 진료 상담</i><i class="b"><b class="n" data-cmt-n>✚</b></i></button></div><p class="lh-lk" hidden></p>' +
      '<div class="container_postbtn lh-fake" hidden><button type="button" class="btn_post uoc-icon"></button><span class="uoc-count">0</span></div>' +
      '<div class="cmts"><div class="tt-comment-cont"><div class="tt-box-total"><span>댓글 <b class="lh-cnt">0</b></span></div><ul class="tt-list-reply lh-list"></ul>' + cmtFormHtml() + '</div></div>' +
      '<div class="nav2"><a href="#" class="lh-prev">PREV</a><a href="#" class="lh-next">NEXT</a></div>';
    main.insertBefore(art, main.firstChild);
    $('.lh-fake .btn_post', art).addEventListener('click', likeTap); /* 욱신 수는 창고에 모아요 */
  }


  /* 개인홈 공지: 티스토리 공지와 같은 머리 (공지 · NOTICE / 必讀 띠) */
  function noticeHead(p) {
    if ($('.nb-hd', art)) return; var d = new Date(p.created_at);
    $$('.h2, .stamp, .rec', art).forEach(function (x) { x.style.setProperty('display', 'none', 'important'); });
    var h = document.createElement('div'); h.className = 'lh-nbhead';
    h.innerHTML = '<div class="nb-hd"><div><span class="nb-lb"><i></i>공지 · NOTICE</span><h1 class="notice-title">' + esc(p.title || '') + '</h1></div></div>' +
      '<div class="nb-pill"><span class="nb-bc"></span>안내 대상 : <b>면회객 전원</b> · 읽고 들어와 주세요<span class="nb-r">必讀</span></div>';
    var rec = $('.rec', art); rec.parentNode.insertBefore(h, rec);
    $('.lh-body', art).classList.add('notice-content');
  }

  /* ✝ 는 아이폰·아이패드에서 보라색 이모지로 바뀌어요 → † 로 */
  function noEmojiCross(root) { var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t; while ((t = tw.nextNode())) { if (/[\u271D\u271E\u2626]/.test(t.data)) t.data = t.data.replace(/[\u271D\u271E\u2626]\uFE0F?/g, '\u2020'); } }
  /* 맨글자 · 속성 없는 <div> · <br> 줄바꿈을 <p> 한 줄씩으로 (아이패드에서 붙여넣으면 div로 들어와서 글 스킨이 못 알아봐요) */
  function toLines(root) {
    var inl = function (n) { return n.nodeType === 3 || (n.nodeType === 1 && /^(SPAN|B|I|U|S|EM|STRONG|A|FONT|BR|STRIKE|DEL|SMALL|CODE)$/.test(n.tagName)); };
    var plain = function (n) { return n.tagName === 'DIV' && [].every.call(n.attributes, function (a) { return a.name === 'style' || a.name === 'dir'; }) && [].every.call(n.childNodes, function (c) { return inl(c) || c.tagName === 'P' || plain(c); }); };
    (function walk(box) {
      var pp = null;
      [].slice.call(box.childNodes).forEach(function (n) {
        if (n.nodeType === 8) return;
        if (inl(n)) { if (n.nodeType === 3 && !pp && !n.data.trim()) return; if (!pp) { pp = document.createElement('p'); box.insertBefore(pp, n); } pp.appendChild(n); return; }
        pp = null;
        if (plain(n)) {
          if ([].every.call(n.childNodes, inl)) { var q = document.createElement('p'); if (n.getAttribute('style')) q.setAttribute('style', n.getAttribute('style')); while (n.firstChild) q.appendChild(n.firstChild); n.replaceWith(q); }
          else { walk(n); while (n.firstChild) n.before(n.firstChild); n.remove(); }
        }
      });
    })(root);
    $$('p', root).forEach(function (q) {
      if (q.closest('[contenteditable=false],[data-lh-html],figure')) return;
      var br; while ((br = [].filter.call(q.childNodes, function (n) { return n.nodeName === 'BR' && n.nextSibling && (n.previousSibling || q.textContent); })[0])) {
        var h = document.createElement('p'); if (q.getAttribute('style')) h.setAttribute('style', q.getAttribute('style'));
        while (q.firstChild !== br) h.appendChild(q.firstChild); br.remove(); if (!h.firstChild) h.innerHTML = '<br>'; q.before(h);
      }
    });
  }
  /* 대사 없이 *지문*만 있는 글: 스킨이 별표를 그대로 두고 지나가서, 지문 줄로 바꾸고 앞뒤 별표를 떼요 */
  function starOff(root) {
    if (!root.classList.contains('lg')) return;
    [].slice.call(root.children).forEach(function (x) {
      if (x.tagName !== 'P' || !/^[\s\u00a0\u200b]*\*/.test(x.textContent) || x.querySelector('img,iframe,video')) return;
      var d = document.createElement('div'); d.className = 'lg-n'; d.innerHTML = '<span>' + x.innerHTML + '</span>'; x.replaceWith(d);
    });
    $$('.lg-n > span', root).forEach(function (x) {
      var tw = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), t, ts = []; while ((t = tw.nextNode())) if (t.data.replace(/[\s\u00a0\u200b]/g, '')) ts.push(t); if (!ts.length) return;
      ts[0].data = ts[0].data.replace(/^[\s\u00a0\u200b]*\*+[\s\u00a0]*/, ''); t = ts[ts.length - 1]; t.data = t.data.replace(/[\s\u00a0\u200b]*\*+[\s\u00a0\u200b]*$/, '');
    });
  }
  /* ================================================================
     글 스킨 더하기: 속마음 차트 · 음성 기록 · 머리말 직접 적기 · 글 글꼴 · 글 표지 · 색지
     ================================================================ */
  var BAGU = 'https://tomycommander.github.io/bag/';
  function byWho(n) { return whoC(n).trim() || 'xx'; }
  function headDt(ac) { var a = ac.closest('article'), t = (($('.rec dd:not(.t)', a) || {}).textContent || '').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return t ? t[1] + '.' + p2(+t[2]) + '.' + p2(+t[3]) : ''; }
  function headTi(ac) { return (($('.rec dd.t', ac.closest('article')) || {}).textContent || '').trim(); }
  /* 속마음 차트: '미나진 속마음: …' 줄은 바로 윗줄 밑에 숨은 쪽지로 */
  function mindRec(ac) {
    if (ac.classList.contains('lh-ih')) return; ac.classList.remove('lg3', 'lg-box'); ac.classList.add('lh-ih'); loadFonts(['Nanum Pen Script']);
    var h = document.createElement('div'), n = 0, last = null, seen = 0, dt = headDt(ac);
    h.className = 'ih-hd'; h.innerHTML = '<b>진료 기록부</b><dl><dt>환자</dt><dd>VIPER</dd><dt>담당</dt><dd>Minajin</dd><dt>소견</dt><dd>특이 사항 없음</dd></dl>'; ac.insertBefore(h, ac.firstChild); last = h;
    var ft = document.createElement('p'); ft.className = 'ih-ft';
    function tell() { ft.textContent = !seen ? '숨긴 쪽지가 ' + n + '장 있어요' : seen >= n ? '숨긴 쪽지 ' + n + '장, 다 들켰어요' : '숨긴 쪽지 ' + n + '장 중에 ' + seen + '장 찾았어요'; }
    [].slice.call(ac.children).forEach(function (x) {
      if (x === h) return; var nm = x.classList.contains('lg-d') && $('.lg-nm', x), m = nm && nm.textContent.trim().match(/^(.{1,9}?)\s*(?:의\s*)?속마음$/);
      if (!m) { last = x; return; }
      var who = byWho(m[1]), nt = document.createElement('div'), b = document.createElement('button'), id = ++n; nt.className = 'ih-n ' + who; nt.hidden = true; nt.innerHTML = '<div>' + $('.lg-tx', x).innerHTML + '</div><i>' + esc(m[1]) + '</i>';
      b.type = 'button'; b.className = 'ih-b ' + who; b.setAttribute('aria-label', m[1] + '의 숨긴 쪽지 보기'); b.setAttribute('aria-expanded', 'false'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v12.500L15.500 21H3z"/><path d="M21 15.500h-5.500V21" fill="#fff" fill-opacity=".45"/><path d="M12 15.200c-4.600-3.300-3.700-6.700-1.500-6.700.8 0 1.300.6 1.500 1.200.2-.6.7-1.200 1.500-1.200 2.200 0 3.100 3.400-1.500 6.700z" fill="#fff"/></svg>';
      b.onclick = function (e) { e.preventDefault(); var o = nt.hidden; nt.hidden = !o; b.classList.toggle('on', o); b.setAttribute('aria-expanded', o); if (o && !b.dataset.s) { b.dataset.s = 1; seen++; tell(); } };
      last.classList.add('ih-h'); var bx = $(':scope > .ih-bs', last); if (!bx) { bx = document.createElement('span'); bx.className = 'ih-bs'; last.appendChild(bx); } bx.appendChild(b); if (bx.children.length > 1) last.classList.add('ih-h2');
      var at = last; while (at.nextElementSibling && at.nextElementSibling.classList.contains('ih-n')) at = at.nextElementSibling; x.remove(); at.after(nt);
    });
    if (n) { tell(); ac.appendChild(ft); }
  }
  /* 음성 기록: 대사 한 줄 = 녹음 한 개. 소리는 없고 파형만 움직여요 */
  function voiceRec(ac) {
    if (ac.classList.contains('lh-vr')) return; ac.classList.remove('lg3', 'lg-box'); ac.classList.add('lh-vr'); var t = 0, now = null;
    function stop() { if (!now) return; clearTimeout(now.tm); now.el.classList.remove('on'); $('.vr-p', now.el).setAttribute('aria-label', '파형 움직이기'); now = null; }
    [].slice.call(ac.children).forEach(function (x) {
      if (x.classList.contains('lg-n')) { var s0 = document.createElement('time'); s0.textContent = p2(Math.floor(t / 60)) + ':' + p2(t % 60); x.insertBefore(s0, x.firstChild); t += 2; return; }
      if (!x.classList.contains('lg-d')) return;
      var tx = $('.lg-tx', x), nm = $('.lg-nm', x), s = tx.textContent.trim(), sec = Math.max(1, Math.min(59, Math.round(s.replace(/\s/g, '').length / 5.5))), h = 7, bars = '', N = Math.min(46, 16 + sec * 3), i;
      for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      for (i = 0; i < N; i++) { h = (h * 1103515245 + 12345) >>> 0; var q = 3 + ((h >>> 16) % 100) / 100 * 17 * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.55 + h % 3))); bars += '<rect x="' + i * 4 + '" y="' + (12 - q / 2).toFixed(1) + '" width="2.400" height="' + q.toFixed(1) + '" rx="1.200"/>'; }
      var sv = '<svg viewBox="0 0 ' + (N * 4 - 1.6) + ' 24" preserveAspectRatio="none" aria-hidden="true">' + bars + '</svg>', r = document.createElement('div'); r.className = 'vr-r';
      r.innerHTML = '<button type="button" class="vr-p" aria-label="파형 움직이기"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="a" d="M6 3.500v13l11-6.500z"/><path class="b" d="M5 4h3.500v12H5zM11.500 4H15v12h-3.500z"/></svg></button><span class="vr-w" style="max-width:' + N * 5 + 'px">' + sv + '<span class="f" style="--s:' + sec + 's">' + sv + '</span></span><time>0:' + p2(sec) + '</time>';
      nm.after(r); t += sec + 1;
      $('.vr-p', r).onclick = function (e) { e.preventDefault(); var me = now && now.el === x; stop(); if (me) return; x.classList.add('on'); this.setAttribute('aria-label', '멈추기'); now = { el: x, tm: setTimeout(stop, sec * 1000 + 150) }; };
    });
    var h1 = document.createElement('div'); h1.className = 'vr-hd'; h1.innerHTML = '<span class="rc">녹음</span><b>' + esc(headTi(ac) || '제목 없는 녹음') + '</b><small><span>' + headDt(ac) + '</span><span>' + p2(Math.floor(t / 60)) + ':' + p2(t % 60) + '</span></small>'; ac.insertBefore(h1, ac.firstChild);
  }
  /* 종이 스킨 머리말: [칸 이름, 원래 글자, 어디, 몇 번째] */
  var HDF = {
    '팔찌': [['환자', 'VIPER · 0413호', '.bedcard dd', 0], ['기록', '글 제목', '.bedcard dd', 1], ['담당', 'RN MINAJIN ♡', '.bedcard dd', 2], ['상태', '절대 안정 · 면회사절', '.bedcard dd', 3]],
    '약봉투': [['환자', 'VIPER 님', '.bag-who dd', 0], ['조제', 'RN MINAJIN ♡', '.bag-who dd', 1], ['날짜', '글 쓴 날', '.bag-who dd', 2], ['복약 안내', '글 제목', '.bag-memo span', 0], ['맨 아래 주의', '※ 이 약은 단 한 사람에게만…', '.bag-warn', 0]],
    '영수증': [['산 것', '글 제목', '.rc-item', 0], ['날짜', '글 쓴 날', '.rc-hd .rc-row span:last-child', 0], ['BED', '0413', '.rc-hd .rc-row span:last-child', 1], ['CASHIER', 'RN MINAJIN', '.rc-hd .rc-row span:last-child', 2], ['TOTAL', '♡ ∞', '.rc-tot span:last-child', 0], ['결제', '입맞춤 1회 (일시불)', '.rc-ft .rc-row span:last-child', 0], ['맨 아래 인사', '— 감사합니다 · 또 입원하세요 —', '.rc-thx', 0]],
    '처방전': [['환자', 'VIPER', '.rx2-info dd', 0], ['병동', '0413호', '.rx2-info dd', 1], ['처방의', 'RN MINAJIN', '.rx2-info dd', 2], ['날짜', '글 쓴 날', '.rx2-info dd', 3], ['℞ 옆 이름', '글 제목', '.rx2-rx span', 0], ['용법', '하루 세 번, 식후 30분…', '.rx2-how span', 0], ['서명', 'Minajin', '.rx2-sign i', 0]],
    '모니터': [['침대', 'BED 0413 · VIPER', '.mon2-bar span', 0], ['심박 (HR)', '128', '.mon2-v .hr em', 0], ['산소 (SpO₂)', '99', '.mon2-v .sp em', 0], ['혈압 (NIBP)', '130/85', '.mon2-v .bp em', 0], ['알람', 'LOVE SICK', '.mon2-al', 0], ['알람 옆 글', '글 제목', '.mon2-ti span', 1]],
    '수액팩': [['약 이름', 'LOVE 0413 주', '.iv-nm b', 0], ['용량', '500 mL', '.iv-nm em', 0], ['환자', 'VIPER (0413호)', '.iv-info dd', 0], ['속도', '한 방울씩, 천천히 ♡', '.iv-info dd', 1], ['시작', '글 쓴 날', '.iv-info dd', 2], ['이름표 아래', '글 제목', '.iv-ti', 0]],
    '속마음': [['차트 이름', '진료 기록부', '.ih-hd b', 0], ['환자', 'VIPER', '.ih-hd dd', 0], ['담당', 'Minajin', '.ih-hd dd', 1], ['소견', '특이 사항 없음', '.ih-hd dd', 2]],
    '음성기록': [['녹음 제목', '글 제목', '.vr-hd b', 0], ['날짜', '글 쓴 날', '.vr-hd small span', 0]]
  };
  function skinName(ac) { return ac.classList.contains('lh-ih') ? '속마음' : ac.classList.contains('lh-vr') ? '음성기록' : { 4: '팔찌', 6: '약봉투', 7: '영수증', 8: '처방전', 9: '모니터', 10: '수액팩' }[ac.dataset.th] || ''; }
  function optRead(root) { var x = $('[data-lh-opt]', root), o = {}; if (x) { try { o = JSON.parse(decodeURIComponent(x.getAttribute('data-lh-opt'))) || {}; } catch (e) {} $$('[data-lh-opt]', root).forEach(function (y) { y.remove(); }); } return o; }
  function optHtml(o) { var k = {}; ['hd', 'ff', 'cv', 'tt'].forEach(function (x) { if (o[x] && (typeof o[x] !== 'object' || Object.keys(o[x]).length)) k[x] = o[x]; }); return Object.keys(k).length ? '<div data-lh-html="1" data-lh-opt="' + encodeURIComponent(JSON.stringify(k)) + '" hidden=""></div>' : ''; }
  function optHead(ac, o) { var k = skinName(ac), v = o.hd && o.hd[k]; if (v && HDF[k]) HDF[k].forEach(function (f, i) { if (v[i]) { var t = $$(f[2], ac)[f[3]]; if (t) t.textContent = v[i]; } }); }
  function optFont(ac, f) { f = GFONTS.indexOf(f) >= 0 ? f : ''; ac.classList.toggle('lh-ff', !!f); if (f) { ac.style.setProperty('--ff', '"' + f + '"'); loadFonts([f]); } else ac.style.removeProperty('--ff'); }
  /* 글 표지: 글 맨 위에 큰 사진 + 제목 */
  function optCover(box, p, v) {
    var o = $('.lh-cover', box); if (o) o.remove(); box.classList.toggle('lh-cvd', !!(v && v.u)); if (!v || !/^https:\/\//.test(v.u || '')) { box.classList.remove('lh-cvd'); return; }
    var c = document.createElement('header'), d = new Date(p.created_at), cs = getComputedStyle(box); c.className = 'lh-cover s-' + (v.s === '아래' ? 'b' : 'o');
    c.style.margin = '-' + cs.paddingTop + ' -' + cs.paddingRight + ' 18px -' + cs.paddingLeft; c.style.setProperty('--r', (v.w && v.h ? Math.min(1.9, Math.max(0.8, v.w / v.h)) : 1.4).toFixed(3)); c.style.setProperty('--y', { '위': '12%', '아래': '88%' }[v.y] || '50%');
    c.innerHTML = '<img alt="" src="' + esc(v.u) + '"><div><small>' + esc([d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.', catN(p.category)].filter(Boolean).join('   ')) + '</small><h1>' + esc(p.title || '') + '</h1>' + (v.t ? '<p>' + esc(v.t) + '</p>' : '') + '</div>'; box.insertBefore(c, box.firstChild);
  }
  /* 색지: 글 중간 한 부분만 다른 스킨으로. 바깥 스킨이랑 안 섞이게 따로 가둬서 그려요 */
  function sheetTag(s) { return s === '기본 기록지' ? '' : s; }
  /* 가방 속: bag/bag.js를 불러와서 물건이 눌리는 사진 두 장으로 */
  function bagDraw(w) {
    var ac = w.closest('.article-content'); if (ac) { var cp = ac.cloneNode(true); $$('[data-lh-k="bag"],[data-lh-opt]', cp).forEach(function (x) { x.remove(); }); if (!cp.textContent.replace(/[\s\u200b\u00a0]/g, '') && !$('img,iframe,video,audio,.lh-cd', cp)) ac.classList.add('lh-bagonly'); }
    if (window.lhBag) { window.lhBag(w); return; } w.innerHTML = '<p style="opacity:.6">가방 여는 중…</p>';
    var s = document.createElement('script'); s.src = BAGU + 'bag.js?v=9'; s.onload = function () { if (window.lhBag) window.lhBag(w); }; s.onerror = function () { w.innerHTML = CARDS.bag.h(); }; document.head.appendChild(s);
  }
  function sheetDraw(w, v) {
    if (w.lhS) { w.lhS = 0; w.textContent = ''; } var a = document.createElement('article'); a.className = 'chart lh-post lh-sheet'; a.style.cssText = 'position:absolute;left:-9999px;top:0;width:340px';
    a.innerHTML = '<dl class="rec" hidden><dd class="t">' + esc(v.t || ' ') + '</dd></dl><div class="article-content"></div><div class="tags" hidden>' + (sheetTag(v.s) ? '<a>' + esc(sheetTag(v.s)) + '</a>' : '') + '</div>';
    $('.article-content', a).innerHTML = String(v.m || '').split('\n').map(function (l) { return l.trim() ? '<p>' + esc(l.trim()).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>') + '</p>' : ''; }).join('');
    document.body.appendChild(a); try { window.postTheme(); } catch (e) {} var ac = $('.article-content', a);
    $$(':scope > p', ac).forEach(function (x) { /* 두세 줄짜리 짧은 색지도 이름·대사 칸으로 */
      var q = x.innerHTML.match(/^([^:：*<\n]{1,12}?)\s*[:：]\s*([\s\S]+)$/); if (!q || /^https?$/i.test(q[1])) return; ac.classList.add('lg');
      var y = document.createElement('div'); y.className = 'lg-d lg-l lg-c0 ' + ({ vp: 'lg-vp', mj: 'lg-mj' }[whoC(q[1]).trim()] || ''); y.innerHTML = '<div class="lg-b"><b class="lg-nm">' + q[1] + '</b><div class="lg-tx">' + q[2].replace(/\*([^*]+)\*/g, '<em class="lg-act">$1</em>') + '</div></div>'; x.replaceWith(y);
    });
    try { starOff(ac); whiteRec(); decoPost(ac); } catch (e) {}
    a.remove(); a.removeAttribute('style'); $$('.tags', a).forEach(function (x) { x.remove(); });
    var h = document.createElement('div'); w.textContent = ''; w.appendChild(h); w.lhS = 1; var r = h.attachShadow ? h.attachShadow({ mode: 'open' }) : h, n = 0;
    if (r !== h) $$('link[rel="stylesheet"],style', document).forEach(function (x) { var y = x.cloneNode(true); if (x.tagName === 'LINK') { n++; y.onload = y.onerror = function () { if (--n <= 0) a.style.visibility = ''; }; } r.appendChild(y); });
    var st = document.createElement('style'); st.textContent = ':host{display:block}article.lh-sheet{display:block!important;margin:0!important;padding:10px 0!important;border:0!important;background:none!important;box-shadow:none!important}article.lh-sheet .rec{display:none!important}article.lh-sheet .article-content{margin:0 auto!important;zoom:1!important;text-align:left}'; r.appendChild(st);
    if (n) { a.style.visibility = 'hidden'; setTimeout(function () { a.style.visibility = ''; }, 3000); } r.appendChild(a);
    r.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('.lh-spo'); if (x) x.classList.toggle('on'); });
  }
  /* 스킨에 박힌 LOVE WARD 글자를 LOVE DENTAL로 (글 본문·댓글은 안 건드려요) */
  function dental(root) {
    if (!root || root.nodeType !== 1 || (root.textContent || '').indexOf('LOVE WARD') < 0) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, L = []; while ((t = tw.nextNode())) if (t.data.indexOf('LOVE WARD') >= 0 && !t.parentNode.closest('script,style,textarea,.cmts,.lh-ed,[contenteditable="true"]')) L.push(t);
    L.forEach(function (x) { if (!x.parentNode.closest('.article-content') || x.parentNode.closest('.bag-hd,.rc-hd,.rx2-hd')) x.data = x.data.replace(/LOVE WARD/g, 'LOVE DENTAL'); });
  }
  new MutationObserver(function (m) { m.forEach(function (x) { [].forEach.call(x.addedNodes, dental); }); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) dental(document.body); document.addEventListener('DOMContentLoaded', function () { dental(document.body); });
  try { var ft0 = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t) { if (typeof t === 'string' && t.indexOf('LOVE WARD') >= 0) arguments[0] = t.replace(/LOVE WARD/g, 'LOVE DENTAL'); return ft0.apply(this, arguments); }; } catch (e) {}
  /* 글 스킨 '하얀기록지' (발췌 사이트의 진료 대화 기록지 · 흰 종이판): 기본 기록지로 그린 다음 모양만 바꿔 입혀요 */
  function whiteRec() {
    $$('article.chart:not(.notice):not(.protected) .tags a').forEach(function (a) {
      var nw = (a.textContent.trim().match(/^#*\s*(?:((?:하얀|흰)\s*기록지)|(속마음(?:\s*차트)?)|(음성\s*기록))$/) || 0); if (!nw) return;
      var art = a.closest('article'), ac = $('.article-content', art), nx = a.nextSibling, pv = a.previousSibling, tg = a.parentNode; if (!ac || !ac.dataset.th || ac.dataset.th === 'song') return;
      if (nx && nx.nodeType === 3 && /^[\s,]*$/.test(nx.nodeValue)) nx.remove(); else if (pv && pv.nodeType === 3 && /^[\s,]*$/.test(pv.nodeValue)) pv.remove(); a.remove();
      if (!$('a', tg)) tg.style.display = 'none';
      if (ac.dataset.th !== 'log' || !ac.classList.contains('lg3')) return; /* 종이 태그랑 같이 달면 종이가 먼저 */
      if (nw[2]) { starOff(ac); mindRec(ac); return; } if (nw[3]) { starOff(ac); voiceRec(ac); return; }
      ac.classList.add('lh-rcl'); if ($('.lh-rclh', ac)) return;
      var h = document.createElement('div'); h.className = 'lh-rclh'; h.innerHTML = '<span>✚ 진료 대화 기록지</span><i>CONVERSATION RECORD</i>'; ac.insertBefore(h, ac.firstChild);
    });
  }
  if (document.readyState === 'complete') setTimeout(whiteRec, 0); else window.addEventListener('load', function () { setTimeout(whiteRec, 60); });
  /* ===== 글 꾸밈 4가지: ||숨김|| · 문자 대화창 · 사진 나란히/넘겨 보기 · 링크 카드 ===== */
  function decoPost(root) {
    $$('p,.lg-tx,.lg-n span,.lg-t,blockquote,h3,li,figcaption', root).forEach(function (x) {
      if (x.closest('[data-lh-html],pre') || x.innerHTML.indexOf('||') < 0 || $('p,li', x)) return;
      x.innerHTML = x.innerHTML.replace(/\|\|((?:(?!\|\|)[\s\S])+?)\|\|/g, function (m, t) {
        var dep = 0, bad = false; t.replace(/<(\/?)([a-z0-9]+)[^>]*>/gi, function (q, c, g) { if (/^(br|img|wbr)$/i.test(g)) return ''; dep += c ? -1 : 1; if (dep < 0) bad = true; return ''; });
        return bad || dep || !t.replace(/<[^>]*>|&nbsp;|\s/g, '') ? m : '<span class="lh-spo" role="button" tabindex="0" aria-label="숨긴 글, 누르면 보여요">' + t + '</span>';
      });
    });
    $$('.lh-px.sl', root).forEach(slCount);
    $$('.lh-cd[data-v]', root).forEach(function (w) { var k = (w.className.match(/\bc-([a-z]+)/) || [])[1]; if (CARDS[k]) try { var cv = JSON.parse(w.getAttribute('data-v')); if (k === 'bag') bagDraw(w); else if (k === 'sheet' && window.postTheme) sheetDraw(w, cv); else w.innerHTML = CARDS[k].h(cv); } catch (e) {} });
    if ($('.c-diag', root) && !document.getElementById('lhMj')) { var lk = document.createElement('link'); lk.id = 'lhMj'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap'; document.head.appendChild(lk); }
    if ($('.lh-cd [data-song]', root)) { songBind(); setTimeout(songBind, 1500); }
  }
  function slCount(x) {
    var tr = $('.tr', x), n = tr ? tr.children.length : 0, c = $('.ct', x); if (!n) return;
    if (!c) { c = document.createElement('i'); c.className = 'ct'; x.appendChild(c); }
    var up = function () { c.textContent = (Math.min(n, Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)) + 1)) + ' / ' + n; }; up(); tr.addEventListener('scroll', up, { passive: true });
  }
  /* 이름에 따라 색: 미나진 빨강 · 바이퍼 군청 */
  function whoC(n) { return /바이퍼|viper/i.test(n) ? ' vp' : /미나진|minajin/i.test(n) ? ' mj' : ''; }
  /* 여러 줄 글 → 대사/지문 줄로 */
  function talk(t) {
    return String(t || '').split(/\n/).map(function (l) {
      l = l.trim(); if (!l) return ''; var m = l.match(/^([^:：*\n]{1,12}?)\s*[:：]\s*([\s\S]+)$/), act = function (h) { return h.replace(/\*([^*]+)\*/g, '<em>$1</em>'); };
      if (/^\*/.test(l)) return '<div class="l n">' + esc(l.replace(/^\*|\*$/g, '')) + '</div>';
      if (m && !/^https?$/i.test(m[1])) return '<div class="l d"><b class="' + whoC(m[1]).trim() + '">' + esc(m[1]) + '</b><span>' + act(esc(m[2])) + '</span></div>';
      return '<div class="l">' + act(esc(l)) + '</div>';
    }).join('');
  }
  function songs() { var a = (window.MP_SONGS || []).slice(); (window.MP_XMAS || []).forEach(function (x) { if (!a.some(function (y) { return y.file === x.file; })) a.push(x); }); return a; }
  /* 꾸밈 카드: 적는 칸(f)과 그리는 법(h). 적은 값은 data-v 에 같이 넣어 둬서 다시 고칠 수 있어요 */
  var PH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z" fill="currentColor"/></svg>';
  function ic(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  function bar(t) { return '<div class="sb"><span>' + esc(t) + '</span><em><svg viewBox="0 0 50 14" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="5" rx="1"/><rect x="4.6" y="5.6" width="3" height="7.4" rx="1"/><rect x="9.2" y="3" width="3" height="10" rx="1"/><rect x="13.8" y="0.6" width="3" height="12.4" rx="1"/><rect x="25.6" y="3.4" width="13" height="7.4" rx="1.6"/><rect x="46.6" y="5" width="1.8" height="4.2" rx=".9"/></g><rect x="23.6" y="1.4" width="21" height="11.4" rx="3.4" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".55"/></svg></em></div>'; }
  function kday() { var k = new Date(Date.now() + 324e5); return { y: k.getUTCFullYear(), m: k.getUTCMonth() + 1, d: k.getUTCDate(), w: '일월화수목금토'.charAt(k.getUTCDay()) }; }
  var CARDS = {
    diag: { t: '진단서', f: [['n', '환자 이름', 'text', '바이퍼'], ['d', '병명', 'text', '', '예: 상사병 말기', 1], ['m', '소견', 'area', '', '예: 하루 세 번 안아 줘야 함. 떨어지면 악화됨.', 1], ['w', '담당', 'text', 'Minajin'], ['y', '날짜', 'text', function () { var k = kday(); return k.y + '년 ' + k.m + '월 ' + k.d + '일'; }]],
      h: function (v) {
        var no = (String(v.y).match(/\d+/g) || []).slice(1, 3).map(function (x) { return ('0' + x).slice(-2); }).join('') || '0413';
        return '<div class="no"><span>등록번호 0413-' + no + '</span><i></i></div><div class="tt">진 단 서</div>' +
          '<div class="g"><div class="rw"><b>환자의 성명</b><p class="hw">' + esc(v.n) + '</p></div>' +
          '<div class="rw"><b>병 명</b><p class="hw big">' + esc(v.d) + '</p></div>' +
          '<div class="rw ck"><b>진단 구분</b><p><i></i>임상적 추정<i class="on"></i>최종 진단</p></div>' +
          '<div class="rw col"><b>치료 내용 및 향후 치료에 대한 소견</b><p class="hw">' + esc(v.m).replace(/\n/g, '<br>') + '</p></div></div>' +
          '<div class="sg"><p>위와 같이 진단함.</p><p class="dt">' + esc(v.y) + '</p><p class="wh"><span>의료기관</span>絶対常数 치과의원</p><p class="wh"><span>담당 치위생사</span><b class="hw">' + esc(v.w) + '</b><i class="st">絶対<br>常数</i></p></div>'; } },
    call: { t: '통화 화면', f: [['k', '화면', 'seg', '부재중', ['부재중', '전화 옴', '통화 중']], ['n', '누구', 'text', '미나진', '', 1], ['s', '몇 통 / 통화 시간', 'text', '', '부재중은 7통, 통화 중은 03:12'], ['c', '휴대폰 시계', 'text', '3:07']],
      h: function (v) {
        var t = v.c || '3:07', d = kday(), n = esc(v.n);
        if (v.k === '부재중') { var c = parseInt(v.s, 10) || 0;
          return '<div class="ph lk">' + bar('') + '<div class="dy">' + esc(v.d || (d.m + '월 ' + d.d + '일 ' + d.w + '요일')) + '</div><div class="ck">' + esc(t) + '</div><div class="nt' + (c > 1 ? ' many' : '') + '"><i>' + PH + '</i><span><b>' + n + (c > 1 ? ' (' + c + ')' : '') + '</b><small>부재중 전화' + (v.s ? ' ' + esc(v.s) : '') + '</small></span><time>지금</time></div><div class="hb"></div></div>'; }
        var on = v.k === '통화 중';
        return '<div class="ph cl">' + bar(t) + '<div class="nm"><small>' + (on ? esc(v.s || '00:01') : esc(v.s || '휴대전화')) + '</small><b>' + n + '</b></div>' + (on ?
          '<div class="kp">' + [['<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>', '스피커'], ['<rect x="3" y="7" width="12" height="10" rx="2.5"/><path d="M15 11l5.5-3v8L15 13"/>', '영상 통화'], ['<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M4 4l16 16"/>', '소리 끔'], ['<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-4 3.8-6 7.500-6s6.700 2 7.500 6"/>', '추가'], 0, ['<g fill="currentColor" stroke="none"><circle cx="6" cy="6" r="1.7"/><circle cx="12" cy="6" r="1.7"/><circle cx="18" cy="6" r="1.7"/><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/><circle cx="6" cy="18" r="1.7"/><circle cx="12" cy="18" r="1.7"/><circle cx="18" cy="18" r="1.7"/></g>', '키패드']].map(function (x) { return x ? '<span><i>' + ic(x[0]) + '</i>' + x[1] + '</span>' : '<span><i class="no">' + PH + '</i>종료</span>'; }).join('') + '</div>'
          : '<div class="bt"><span><i class="no">' + PH + '</i>거절</span><span><i class="ok">' + PH + '</i>응답</span></div>') + '<div class="hb"></div></div>';
      } },
    memo: { t: '쪽지', f: [['m', '쪽지 내용', 'area', '', '예: 오빠, 약 먹고 자요. 안 먹으면 안 놀아 줄 거예요', 1], ['w', '누가 썼는지', 'text', '미나진']],
      h: function (v) { return '<div class="pp' + whoC(v.w) + '"><div class="hd"><span>✚ LOVE DENTAL</span><span>MEMO</span></div><div class="tx">' + esc(v.m).replace(/\n/g, '<br>') + (v.w ? '<small>' + esc(v.w) + '</small>' : '') + '</div></div>'; } },
    pick: { t: '선택지', tip: '문진표처럼 나와요. 누른 칸에 체크가 되고 그 내용만 펼쳐져요. 내용에는 <b>미나진: 대사</b>, <b>*지문*</b>도 쓸 수 있어요.', f: [['q', '질문 (안 써도 돼요)', 'text', '', '예: 새벽 세 시, 누가 문을 두드린다.'], ['a1', '선택 1', 'text', '', '예: 문을 연다', 1], ['c1', '선택 1을 누르면', 'area', '', '예: 미나진: 오빠~ 보고 싶어서 왔어요!', 1], ['a2', '선택 2', 'text', '', '예: 안 연다', 1], ['c2', '선택 2를 누르면', 'area', '', '예: *문고리가 천천히 돌아간다.*', 1], ['a3', '선택 3 (안 써도 돼요)', 'text', ''], ['c3', '선택 3을 누르면', 'area', '']],
      h: function (v) { var o = [1, 2, 3].filter(function (i) { return v['a' + i]; }); return '<div class="hd"><span>문 진 표</span><small>하나만 고르세요</small></div>' + (v.q ? '<div class="q">' + esc(v.q) + '</div>' : '') + '<div class="os">' + o.map(function (i) { return '<button type="button" data-pk="' + i + '"><i><svg viewBox="0 0 30 26" aria-hidden="true"><path d="M4 13c3 3 5 6 7 10C15 13 20 7 28 2" fill="none" stroke="#e2364a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span>' + esc(v['a' + i]) + '</span></button>'; }).join('') + '</div>' + o.map(function (i) { return '<div class="cs" data-pc="' + i + '">' + talk(v['c' + i]) + '</div>'; }).join(''); } },
    cut: { t: '장면 전환', f: [['k', '모양', 'seg', '심전도', ['심전도', '멈춘 심장', '암전']], ['m', '글자 (안 써도 돼요)', 'text', '', '예: 3시간 뒤']],
      h: function (v) { var t = v.m ? '<b>' + esc(v.m) + '</b>' : '', L = '<svg viewBox="0 0 160 34" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="' + (v.k === '멈춘 심장' ? 'M0 17H160' : 'M0 17H86l5-6 5 6h8l4 5 6-20 7 29 5-14h10l5-5 5 5H160') + '"/></svg>'; return v.k === '암전' ? '<div class="cu k">' + t + '</div>' : '<div class="cu">' + L + t + (v.k === '멈춘 심장' || !t ? L : L.replace('xMaxYMid', 'xMinYMid').replace(/d="[^"]*"/, 'd="M0 17H160"')) + '</div>'; } },
    bag: { t: '가방 속', f: [], h: function () { return '<div class="bgp"><b>What’s in my bag?</b><span><img alt="" src="' + BAGU + 'm2.jpg"><img alt="" src="' + BAGU + 'w2.jpg"></span><small>글을 올리면 물건이 눌려요</small></div>'; } },
    sheet: { t: '색지', f: [], h: function (v) { return '<div class="shp"><small>색지: ' + esc(v.s) + '</small>' + talk(v.m) + '</div>'; } },
    am: { t: '애플뮤직 노래', f: [],
      h: function (v) { var u = amUrl(v.u), g = amArt(v.g); return '<button type="button" class="ab' + (v.nc ? ' nc' : '') + '" data-am="' + esc(amPrev(v.p)) + '" data-emb="' + esc(u ? u.emb : '') + '" aria-label="노래 듣기">' + (v.nc ? '' : '<i class="cv"' + (g ? ' style="background-image:url(&quot;' + esc(g) + '&quot;)"' : '') + '></i>') + '<span class="tx"><b>' + esc(v.t) + '</b><span class="ar">' + esc(v.a || '') + '</span></span><span class="go"></span><span class="pg"><i></i></span></button>' + (u ? '<a class="aml" href="' + esc(u.url) + '" target="_blank" rel="noopener">' + (u.yt ? 'YouTube' : 'Apple Music') + '</a>' : ''); } },
    song: { t: '노래', tip: '글을 읽는 사람이 누르면 그 노래가 나와요. 새 노래는 플리에 먼저 있어야 해요.', f: [['s', '노래', 'song', '', '', 1], ['m', '작은 글씨', 'text', '이 글의 노래']],
      h: function (v) { var x = songs().filter(function (y) { return y.file === v.s; })[0]; return '<button type="button" class="pl" data-song="' + esc(v.s) + '" aria-label="노래 틀기"><span class="lp"><i class="ds"></i><i class="cv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500S3.500 15.500 3.500 9.300A4.600 4.600 0 0 1 12 6.900a4.600 4.600 0 0 1 8.500 2.400c0 6.200-8.500 11.200-8.500 11.200z" fill="#fff"/></svg></i></span><span class="tx"><small>' + esc(v.m || '이 글의 노래') + '</small><b>' + esc(x ? x.title : v.t || '') + '</b><span class="pg"><i></i></span><span class="tm"><em>0:00</em><em></em></span></span><span class="go"></span></button>'; } }
  };
  /* 애플뮤직 노래: 링크 읽기 · 30초 미리듣기 (트는 동안 블로그 노래는 잠깐 멈춰요) */
  function amUrl(x) {
    try { var u = new URL(/^https?:\/\//i.test(x) ? x : 'https://' + x), y = null;
      if (/^(?:www\.)?youtu\.be$/.test(u.hostname)) y = u.pathname.slice(1).split('/')[0]; else if (/^(?:(?:www|m|music)\.)?youtube(?:-nocookie)?\.com$/.test(u.hostname)) y = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]+)/) || [])[1] || '';
      if (y !== null) return /^[\w-]{11}$/.test(y) ? { yt: y, url: 'https://www.youtube.com/watch?v=' + y, emb: 'https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&playsinline=1&rel=0', id: y, one: true } : null;
      if (!/^(?:(?:geo|embed)\.)?(?:music|itunes)\.apple\.com$/.test(u.hostname)) return null;
      var m = u.pathname.match(/^\/(?:([a-z]{2})\/)?(album|song|playlist|music-video)\/(.+)$/), id, tr = u.searchParams.get('i'); if (!m) return null; id = m[3].split('/').pop(); if (!/^(?:id)?\d+$|^pl\.[\w.-]+$/.test(id)) return null; id = id.replace(/^id/, ''); if (!/^\d+$/.test(tr || '')) tr = '';
      var P = '/' + (m[1] || 'kr') + '/' + m[2] + '/' + id + (tr ? '?i=' + tr : ''); return { url: 'https://music.apple.com' + P, emb: 'https://embed.music.apple.com' + P + (tr ? '&' : '?') + 'theme=light', id: tr || (/^\d+$/.test(id) ? id : ''), c: m[1] || 'kr', one: !!tr || m[2] === 'song' };
    } catch (e) { return null; }
  }
  function amHost(x) { try { var u = new URL(x); return u.protocol === 'https:' && /(?:^|\.)(?:mzstatic|apple|ytimg)\.com$/.test(u.hostname) ? u.href : ''; } catch (e) { return ''; } }
  function amPrev(x) { return amHost(x); } function amArt(x) { return amHost(x); }
  var AM = null, amBtn = null, amHeld = false;
  function amBgm() { return window.RQ_MP_AUDIO || window.mpAudio || null; }
  function amEnd(back) { var g = amBgm(); if (amBtn) { amBtn.classList.remove('on'); } if (back && amHeld && g && g.paused) { var q1 = g.play(); if (q1 && q1.catch) q1.catch(function () {}); } if (back) amHeld = false; }
  function amHush() { var g = amBgm(); if (g && !g.paused) { amHeld = true; g.pause(); } if (g && !g.__amw) { g.__amw = 1; g.addEventListener('play', function () { if (AM && !AM.paused) { amHeld = false; AM.pause(); } if ($('.lh-cd .amf')) { amHeld = false; amShut(null); } }); } }
  /* 다른 카드에 열려 있던 재생기 닫기 */
  function amShut(keep) { $$('.lh-cd .amf').forEach(function (f) { if (f.parentNode === keep) return; var o = $('[data-am]', f.parentNode); f.remove(); if (o) o.classList.remove('on'); }); }
  function amEmbed(b) { var w = b.closest('.lh-cd'), f = $('iframe', w); if (AM && !AM.paused) { AM.__sw = 1; if (amBtn) amBtn.classList.remove('on'); AM.pause(); } amShut(w); if (f) { f.remove(); b.classList.remove('on'); amEnd(true); return; } amBtn = b; if (!b.dataset.emb) return; amHush(); f = document.createElement('iframe'); f.className = 'amf'; f.allow = 'autoplay *; encrypted-media *; clipboard-write'; f.setAttribute('sandbox', 'allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation'); f.title = '노래 재생기'; f.referrerPolicy = 'strict-origin-when-cross-origin'; if (/youtube/.test(b.dataset.emb)) { f.className = 'amf yt'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.removeAttribute('sandbox'); } f.src = b.dataset.emb; if (!/youtube/.test(b.dataset.emb) && !/\/song\/|[?&]i=/.test(b.dataset.emb)) f.style.height = '450px'; w.appendChild(f); b.classList.add('on'); }
  function amTap(b) {
    var src = b.getAttribute('data-am'); if (!src) { amEmbed(b); return; }
    if (AM && amBtn === b && !AM.paused) { AM.pause(); return; }
    if (!AM) {
      AM = new Audio(); AM.preload = 'none';
      AM.addEventListener('playing', function () { amBtn.classList.add('on'); }); AM.addEventListener('pause', function () { if (AM.__sw) { AM.__sw = 0; return; } amEnd(true); }); AM.addEventListener('ended', function () { var g = $('.pg i', amBtn); if (g) g.style.width = '0'; });
      AM.addEventListener('timeupdate', function () { var g = $('.pg i', amBtn); if (g && AM.duration) g.style.width = Math.min(100, AM.currentTime / AM.duration * 100) + '%'; });
      window.addEventListener('pagehide', function () { AM.pause(); });
    }
    if (amBtn !== b) { if (amBtn) { amBtn.classList.remove('on'); var g0 = $('.pg i', amBtn); if (g0) g0.style.width = '0'; } var keep = amHeld; amBtn = b; AM.src = src; amHeld = keep; }
    amShut(null); amHush(); var pr = AM.play(); if (pr && pr.catch) pr.catch(function (e) { if (e && e.name === 'AbortError') return; b.setAttribute('data-am', ''); amEmbed(b); }); /* 미리듣기가 없어졌으면 애플뮤직 재생기로 */
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.lh-cd [data-am]'); if (b && !b.closest('.lh-ed')) amTap(b); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lh-cd [data-pk],.lh-cd [data-song]'); if (!b || b.closest('.lh-ed')) return;
    if (b.hasAttribute('data-song')) { songTap(b.getAttribute('data-song')); return; }
    var w = b.closest('.lh-cd'), k = b.getAttribute('data-pk'), was = b.classList.contains('on');
    $$('[data-pk]', w).forEach(function (x) { x.classList.toggle('on', x === b && !was); }); $$('[data-pc]', w).forEach(function (x) { x.classList.toggle('on', !was && x.getAttribute('data-pc') === k); });
  });
  function songNow() { var a = window.mpAudio; return a ? decodeURIComponent(String(a.currentSrc || a.src || '').split(/[?#]/)[0].split('/').pop()) : ''; }
  function songTap(f) {
    var a = window.mpAudio, L = window.MP_SONGS || [], i, li; if (!a) return; if (a.__fx) a.__fx.tap = Date.now();
    if (songNow() === f) { if (a.paused) { var p0 = a.play(); if (p0 && p0.catch) p0.catch(function () {}); } else a.pause(); songSync(); return; }
    for (i = 0; i < L.length; i++) if (L[i].file === f) break;
    li = document.querySelectorAll('#mpList li')[i];
    if (window.__mpWant) window.__mpWant(i);
    if (i < L.length && li) li.dispatchEvent(new MouseEvent('dblclick', { bubbles: false }));
    else { a.src = 'https://tomycommander.github.io/songs/' + encodeURIComponent(f); var p1 = a.play(); if (p1 && p1.catch) p1.catch(function () {}); }
    songSync();
  }
  function mmss(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function songSync() {
    var a = window.mpAudio, n = songNow();
    $$('.lh-cd [data-song]').forEach(function (b) {
      var me = !!a && b.getAttribute('data-song') === n, du = me && isFinite(a.duration) ? a.duration : 0, tm = $$('.tm em', b), pg = $('.pg i', b);
      b.classList.toggle('on', me && !a.paused); if (pg) pg.style.width = (du ? Math.min(100, a.currentTime / du * 100) : 0) + '%'; if (tm[1]) { tm[0].textContent = mmss(me ? a.currentTime : 0); if (du) tm[1].textContent = mmss(du); }
    });
  }
  function songBind() { var a = window.mpAudio; if (!a || a === songBind.a) return; songBind.a = a; ['play', 'pause', 'loadstart', 'ended', 'loadedmetadata', 'timeupdate'].forEach(function (n) { a.addEventListener(n, function () { setTimeout(songSync, 30); }); }); songSync(); }
  document.addEventListener('mp:track', function () { setTimeout(songSync, 30); });
  function spoTap(e) { var x = e.target.closest && e.target.closest('.lh-spo'); if (!x) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; } if (!x.classList.contains('on')) e.preventDefault(); x.classList.toggle('on'); }
  document.addEventListener('click', spoTap); document.addEventListener('keydown', spoTap);
  /* 노래 글: 애플뮤직 노래가 있고 대사(이름: …)·*지문*·사진이 없는 글. 진료 대화 기록지 틀이랑 댓글 칸 없이 깔끔하게 */
  function songPost(bd, p) {
    if (p.is_notice || String(p.tags || '').trim() || !$('.lh-cd.c-am', bd)) return false;
    var c = bd.cloneNode(true); $$('.lh-cd.c-am', c).forEach(function (x) { (x.closest('[data-lh-html]') || x).remove(); });
    if ($('img,video,iframe,table,[data-lh-html],[data-ke-type]', c)) return false;
    return !$$('p,div,li', c).concat([c]).some(function (x) { return x.children.length && x.tagName !== 'P' ? false : /^\s*(?:\*.+\*|[^\s:：][^:：\n]{0,11}[:：]\s*\S)/.test(x.textContent); });
  }
  function fillPost(p, body) {
    POST = p;
    $('.lh-title', art).textContent = p.title || '(제목 없음)';
    var d = new Date(p.created_at); $('.lh-date', art).textContent = d.getFullYear() + '년 ' + p2(d.getMonth() + 1) + '월 ' + p2(d.getDate()) + '일';
    if (p.is_notice) { $('.lh-h2', art).textContent = 'NOTICE'; art.classList.add('notice'); noticeHead(p); markNoticeNav(); if (!PV) try { localStorage.setItem(NID_KEY, String(p.id)); } catch (e) {} }
    var cd = $('.lh-cat', art);
    if (p.category) cd.innerHTML = '<a href="' + catLink(p.category) + '">' + esc(catN(p.category)) + '</a>';
    else { cd.style.display = 'none'; $('.lh-cat-dt', art).style.display = 'none'; }
    var bd = $('.lh-body', art); bd.className = 'article-content lh-body' + (p.is_notice ? ' notice-content' : ''); delete bd.dataset.th; /* 빈 칸일 때 붙은 글 스킨 떼기 */
    bd.innerHTML = body || ''; var opt = optRead(bd); if (!p.is_notice && !/prompt|프롬프트/i.test(p.category || '')) toLines(bd); shutNotice(bd); fonts(bd); noEmojiCross(bd);
    var tg = String(p.tags || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean), tw = $('.lh-tags', art);
    if (tg.length) { tw.innerHTML = tg.map(function (t) { return '<a href="/tag/' + encodeURIComponent(t) + '" rel="tag">' + esc(t) + '</a>'; }).join(', '); tw.style.display = ''; }
    /* 공지·프롬프트는 티스토리처럼 (댓글 없이) */
    if (p.is_notice) document.documentElement.classList.add('is-notice');
    if (/prompt/i.test(p.category || '')) document.documentElement.classList.add('is-prompt');
    if (songPost(bd, p)) { bd.dataset.th = 'song'; art.classList.add('lh-sp'); }
    foldInit();
    if (window.postTheme) try { window.postTheme(); } catch (e) {}
    if (!p.is_notice) { starOff(bd); whiteRec(); }
    if (!/prompt|프롬프트/i.test(p.category || '')) try { decoPost(bd); } catch (e) {} /* 프롬프트 글의 ||a|b|| 문법은 그대로 */
    if (!p.is_notice && !/prompt|프롬프트/i.test(p.category || '')) { optHead(bd, opt); optFont(bd, opt.ff); optCover(art, p, opt.cv); }
    $$('.lh-body img[data-src]', art).forEach(function (i) { i.src = i.getAttribute('data-src'); });
    document.title = (p.title || '') + ' :: ' + (document.title.split('::').pop() || '').trim();
    if (isAdmin()) $('.lh-admin', art).style.display = '';
    if (p.visibility === 'private' || p.is_draft) { var t = $('.lh-title', art); t.insertAdjacentHTML('beforeend', ' <small class="lh-badge">' + (p.is_draft ? '임시저장' : '비공개') + '</small>'); }
    if (!PV) likeLoad();
    if (window.promptCopy) try { window.promptCopy(); } catch (e) {}
    if (PV) return;
    postEnd(p);
    loadCmts();
  }
  /* 접은글: 첫 줄이 "# 제목"이면 제목으로 (스킨과 같은 규칙) */
  function foldInit() {
    $$("div[data-ke-type='moreLess']", art).forEach(function (d) {
      var b = $('.btn-toggle-moreless', d), c = $('.moreless-content', d); if (!b || !c || d.dataset.lh) return; d.dataset.lh = 1;
      var t = '', first = c.querySelector('p, h1, h2, h3, h4, div');
      if (first && /^\s*#/.test(first.textContent)) { t = first.textContent.replace(/^\s*#\s*/, '').trim(); first.remove(); }
      if (!t) { var m = d.getAttribute('data-text-more'); t = (m && m !== '더보기') ? m : '더보기'; }
      b.textContent = t;
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); d.classList.toggle('open'); });
    });
  }
  function notFound(msg) {
    $('.lh-title', art).textContent = '진료 기록이 없어요';
    $('.lh-body', art).innerHTML = '<p>' + esc(msg || '지워졌거나, 아직 공개되지 않은 기록이에요.') + '</p>';
    $('.cmts', art).style.display = 'none'; $('.postbtns', art).style.display = 'none';
  }

  /* 보호글: 사랑니 발치 동의서 */
  function protect(p) {
    art.style.display = 'none';
    prot = document.createElement('article');
    prot.className = 'card chart protected lh-prot';
    prot.innerHTML = '<svg class="stk stk-tape" aria-hidden="true"><use href="#aid"/></svg><svg class="lh" viewBox="-2 -2 28 26"><use href="#lace"/></svg>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<input type="password" maxlength="60" placeholder="비밀번호" class="sl-orig lh-pw"><button type="button" class="sl-orig lh-pwb">ENTER</button>';
    main.insertBefore(prot, art);
    var inp = $('.lh-pw', prot), btn = $('.lh-pwb', prot);
    function tryPw(v, cb) {
      rpc('unlock_post', { p_id: +p.id, p_pw: v }).then(function (body) {
        if (body == null) return cb(false);
        POSTPW = v; prot._body = body; cb(true);
      }).catch(function (e) {
        cb(false);
        var m = /too_many/.test(e.message) ? '잠깐! 너무 많이 틀렸어요. 10분 뒤에 다시 와 주세요' : /locked_today/.test(e.message) ? '오늘은 이 진료실 문이 잠겼어요. 내일 다시 와 주세요' : '';
        if (m) setTimeout(function () { var kd = document.querySelector('#slKp .disp'); if (kd) kd.innerHTML = '<em>' + esc(m) + '</em>'; else alertBox(m); }, 700);
      });
    }
    function opened() { prot.remove(); prot = null; art.style.display = ''; fillPost(p, prot && prot._body || openedBody); }
    var openedBody = null;
    if (window.SubLock) {
      var inst = SubLock.make(function (el) { var h1 = $('h1', prot); (prot.querySelector('.lh-hint') || h1).after(el); }, {
        type: /prompt/i.test(p.category || '') ? 'P' : 'C',
        extra: '<button type="button" class="sl-txt">글자 비밀번호예요</button>',
        check: function (v, cb) { var kd = document.querySelector('#slKp .disp'); if (kd) kd.innerHTML = '<em>확인 중… ♡</em>'; tryPw(v, function (ok) { if (ok) openedBody = prot._body; cb(ok); }); },
        onOpen: opened
      });
      if (p.hint) $$('*', inst.el).forEach(function (x) { if (!x.children.length && /^\s*Hint\s*:/.test(x.textContent)) x.textContent = 'Hint : ' + p.hint; });
      var tx = $('.sl-txt', inst.el);
      if (tx) tx.onclick = function () { SubLock.close(); var s = inp.classList.toggle('show'); btn.classList.toggle('show', s); tx.textContent = s ? '숫자 자판으로 할래요' : '글자 비밀번호예요'; if (s) { inp.value = ''; inp.focus(); } };
      var textTry = function () { var v = inp.value; if (!v) return; inst.check(v, function (ok) { if (ok) inst.unlock(); else { inp.value = ''; inst.wrong(); } }); };
      btn.onclick = textTry; inp.onkeydown = function (e) { if (e.key === 'Enter') textTry(); };
    } else {
      inp.classList.add('show'); btn.classList.add('show');
      var plain = function () { tryPw(inp.value, function (ok) { if (ok) { openedBody = prot._body; opened(); } else { inp.value = ''; alertBox('비밀번호가 달라요'); } }); };
      btn.onclick = plain; inp.onkeydown = function (e) { if (e.key === 'Enter') plain(); };
    }
  }

  /* 미리보기: 글만 남기고 메뉴·플레이어는 안 보이게, 링크·노래는 눌러도 안 움직이게 */
  function loadPreview() {
    var mw = Math.round(main.getBoundingClientRect().width); /* 실제 글 칸 폭 */
    for (var n = main; n && n !== document.documentElement; n = n.parentElement) n.classList.add('lh-pvp'); art.classList.add('lh-pva');
    var st = document.createElement('style'); st.textContent = 'html.lh-pv,html.lh-pv body{overflow:auto!important;height:auto!important}html.lh-pv .lh-pvp>:not(.lh-pvp):not(.lh-pva):not(svg):not(style):not(script){display:none!important}html.lh-pv .cmts,html.lh-pv .nav2,html.lh-pv .postbtns,html.lh-pv .lh-admin{display:none!important}html.lh-pv .lh-pvp{padding-top:0!important;padding-bottom:12px!important;margin-top:0!important}html.lh-pv .grid.lh-pvp{display:block!important}html.lh-pv main.lh-pvp{width:' + (mw || 640) + 'px!important;max-width:100%!important;margin:0 auto!important}'; document.head.appendChild(st);
    window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href],[data-song]')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    if (!PV) { notFound('미리보기는 글쓰기 화면에서 열 수 있어요.'); return; }
    /* 진짜 글처럼 스킨이 다 준비된 뒤에 채우기 (먼저 채우면 숨긴 글자 등이 풀려요) */
    var fill = function () { setTimeout(function () { fillPost(PV, PV.body); try { window.parent.__lhPvOk(); } catch (e) {} }, 60); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
  }
  function loadPost() {
    if (NOTE === 'preview') { loadPreview(); return; }
    var id = parseInt(NOTE, 10); if (!id) { notFound(); return; }
    var p1 = isAdmin()
      ? call('/rest/v1/posts?select=*&blog=eq.lovedental&id=eq.' + id).then(function (r) { var p = r && r[0]; return p ? { post: p, body: p.body } : null; })
      : rpc('get_post', { p_id: id }).then(function (r) { var p = r && r[0]; return p ? { post: p, body: p.body } : null; });
    p1.then(function (x) {
      if (!x) return notFound();
      if (!isAdmin() && x.post.visibility === 'protected') return protect(x.post);
      fillPost(x.post, x.body);
    }).catch(function () { notFound('지금은 진료 기록을 불러오지 못했어요. 잠시 후 다시 와 주세요.'); });
  }

  /* 진료 일지(댓글) */
  function cmtLi(c, kids) {
    var body = c.is_secret && c.body == null ? '비밀 댓글입니다.' : esc(c.body).replace(/\n/g, '<br>');
    var tools = '<span class="lh-ctools">' + (isAdmin() && !c.parent_id ? '<a href="#" data-re="' + c.id + '">답장</a>' : '') + '<a href="#" data-del="' + c.id + '">지우기</a></span>';
    return '<li class="tt-item-reply' + (c.by_admin ? ' lh-byadmin' : '') + '"><div class="tt-wrap-cmt"><div class="tt-box-meta"><a class="tt-link-user"><span class="tt_txt_user">' + esc(c.name) + '</span></a>' +
      '<span class="tt_date">' + fmt(c.created_at) + '</span>' + tools + '</div>' +
      '<p class="tt_desc">' + (c.tag && c.body != null ? esc('[' + c.tag + '] ') : '') + body + '</p></div>' +
      (kids && kids.length ? '<ul class="tt-list-reply-comment">' + kids.map(function (k) { return cmtLi(k); }).join('') + '</ul>' : '') + '</li>';
  }
  function loadCmts() {
    rpc('list_comments', { p_post_id: +POST.id, p_post_pw: POSTPW }).then(function (v) {
      v = v || [];
      var top = v.filter(function (c) { return !c.parent_id; });
      $('.lh-list', art).innerHTML = top.map(function (c) { return cmtLi(c, v.filter(function (k) { return k.parent_id === c.id; })); }).join('');
      $('.lh-cnt', art).textContent = v.length;
      var n = $('[data-cmt-n]', art); if (n) n.textContent = v.length;
    }).catch(function () {});
  }
  function bindCmts() {
    var w = $('.lh-write', art), reg = $('.lh-reg', w);
    reg.addEventListener('click', function () {
      setTimeout(function () { /* 문진표가 [#38 · 통증 8 · …] 를 먼저 붙인 뒤에 */
        var ta = $('.lh-ta', w), nm = $('.lh-name', w), pw = $('.lh-cpw', w), sc = $('.lh-secret', w);
        var raw = ta.value.trim(), name = nm.value.trim() || (isAdmin() ? 'VIPER' : '');
        if (!raw) return; if (!name) { alertBox('이름을 적어 주세요'); nm.focus(); return; }
        var m = raw.match(/^\[([^\]\n]{1,60})\]\s*/), tag = m ? m[1] : null, body = m ? raw.slice(m[0].length) : raw;
        if (!body.trim()) body = tag || raw;
        reg.disabled = true;
        rpc('add_comment', { p_post_id: +POST.id, p_name: name, p_body: body, p_tag: tag, p_secret: sc.checked, p_pw: pw.value || null, p_parent: null, p_post_pw: POSTPW })
          .then(function (id) { if (id == null) throw new Error('wrong'); ta.value = ''; sc.checked = false; loadCmts(); })
          .catch(function (e) { alertBox(/too_many_comments/.test(e.message) ? '조금 쉬었다가 다시 써 주세요' : '접수하지 못했어요. 잠시 후 다시 해 주세요'); })
          .then(function () { reg.disabled = false; });
      }, 30);
    });
    $('.lh-list', art).addEventListener('click', function (e) {
      var a = e.target.closest('a[data-del],a[data-re]'); if (!a) return; e.preventDefault();
      if (a.hasAttribute('data-re')) {
        promptBox('미나진 대신 VIPER가 답장해요', '', function (tx) {
          if (!tx) return; rpc('add_comment', { p_post_id: +POST.id, p_name: 'VIPER', p_body: tx, p_parent: +a.getAttribute('data-re'), p_post_pw: POSTPW }).then(loadCmts).catch(function () { alertBox('답장하지 못했어요'); });
        });
        return;
      }
      var id = +a.getAttribute('data-del');
      if (isAdmin()) { confirmBox('이 진료 일지를 지울까요?', function () { call('/rest/v1/comments?id=eq.' + id, { method: 'DELETE' }).then(loadCmts).catch(function () { alertBox('지우지 못했어요'); }); }); return; }
      promptBox('쓸 때 정한 비밀번호를 넣어 주세요', 'password', function (pw) {
        if (!pw) return; rpc('delete_comment', { p_id: id, p_pw: pw }).then(function (ok) { if (ok) loadCmts(); else alertBox('비밀번호가 달라요'); });
      });
    });
    $('.lh-edit', art).addEventListener('click', function (e) { e.preventDefault(); if (POST) openEditor(POST.id); });
    $('.lh-del', art).addEventListener('click', function (e) {
      e.preventDefault(); if (!POST) return;
      confirmBox('「' + POST.title + '」 진료 기록을 지울까요? 30일 동안은 의료 폐기물 통에서 되살릴 수 있어요.', function () {
        call('/rest/v1/posts?id=eq.' + POST.id, { method: 'DELETE' }).then(function () { try { localStorage.removeItem(LIST_KEY); } catch (er) {} parent.__nav('home'); }).catch(function () { alertBox('지우지 못했어요'); });
      });
    });
  }

  if (NOTE != null && main) {
    skeleton(); bindCmts(); loadPost();
  }

  /* ================================================================
     3) 관리자 모드
     ================================================================ */
  var CSS = '' +
    '.lh-hide{display:none!important}' +
    /* 글 스킨 하얀기록지 */
    '.article-content.lg.lg-box.lg3.lh-rcl .lh-spo:not(.on):not(.open){background:#111!important}.article-content.lg.lg-box.lg3.lh-rcl{border:0!important;border-radius:0!important;padding:6px 2px 0!important;background:#fff!important;overflow:visible!important;color:#211a1c}.article-content.lg.lg-box.lg3.lh-rcl:before{display:none!important;content:none!important}.article-content.lg.lg-box.lg3.lh-rcl .lh-rclh{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px!important;padding:0 0 10px;border-bottom:1.5px solid #c8102e;color:#c8102e;font:800 13px/1.2 var(--font,sans-serif);letter-spacing:1.5px}.article-content.lg.lg-box.lg3.lh-rcl .lh-rclh i{font:600 8.5px/1 var(--font,sans-serif);letter-spacing:2px;color:#cf9aa4;text-align:right}.article-content.lg.lg-box.lg3.lh-rcl .lg-av{display:none!important}.article-content.lg.lg-box.lg3.lh-rcl .lg-d{display:grid!important;grid-template-columns:52px minmax(0,1fr)!important;gap:0 8px;align-items:baseline;margin:0!important;padding:11px 0!important;border-bottom:1px solid #f6eaec;background:none}.article-content.lg.lg-box.lg3.lh-rcl .lg-nm{border:0;padding:0;font-size:12.5px;font-weight:800;line-height:1.75;letter-spacing:0}.article-content.lg.lg-box.lg3.lh-rcl .lg-tx{font-size:14px;line-height:1.75;font-weight:600;color:#1a1315}.article-content.lg.lg-box.lg3.lh-rcl .lg-n{position:relative;margin:0!important;padding:11px 0 11px 60px!important;border-bottom:1px solid #f6eaec;background:none;font-size:13px;line-height:1.8;font-style:normal;color:#6d5f63}.article-content.lg.lg-box.lg3.lh-rcl .lg-n span:before{content:none}.article-content.lg.lg-box.lg3.lh-rcl .lg-n:before{content:"관찰";position:absolute;left:0;top:11px;font-size:11.5px;font-weight:700;line-height:23.4px;letter-spacing:.5px;color:#d79aa6}.article-content.lg.lg-box.lg3.lh-rcl>:last-child{border-bottom:0}.article-content.lg.lg-box.lg3.lh-rcl>p,.article-content.lg.lg-box.lg3.lh-rcl>.lg-t,.article-content.lg.lg-box.lg3.lh-rcl>h2,.article-content.lg.lg-box.lg3.lh-rcl>h3,.article-content.lg.lg-box.lg3.lh-rcl>blockquote{padding:11px 0!important;margin:0!important;border-bottom:1px solid #f6eaec}.article-content.lg.lg-box.lg3.lh-rcl figure.imageblock:not(.lh-sz){margin:0!important;padding:12px 0!important;border-bottom:1px solid #f6eaec}.article-content.lg.lg-box.lg3.lh-rcl figure.lh-sz.lh-r.imageblock{margin-right:0!important}.article-content.lg.lg-box.lg3.lh-rcl figure.lh-sz.lh-l.imageblock{margin-left:0!important}@media (min-width:700px){.article-content.lg.lg-box.lg3.lh-rcl{padding:14px 18px 6px!important}.article-content.lg.lg-box.lg3.lh-rcl .lh-rclh{font-size:16px;padding-bottom:14px}.article-content.lg.lg-box.lg3.lh-rcl .lh-rclh i{font-size:11px;letter-spacing:4px}.article-content.lg.lg-box.lg3.lh-rcl .lg-d{grid-template-columns:76px minmax(0,1fr)!important;padding:14px 0!important}.article-content.lg.lg-box.lg3.lh-rcl .lg-n{padding:14px 0 14px 84px!important}.article-content.lg.lg-box.lg3.lh-rcl .lg-n:before{top:14px}}' +
    /* 대화 기록지 속 사진은 칸에 꽉 차게 */
    '.article-content.lg.lg3 figure.imageblock{padding:0!important;margin:0!important}.article-content.lg.lg3 figure.imageblock>span{display:block!important;width:100%!important;max-width:none!important}.article-content.lg.lg3 figure.imageblock img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;border-radius:0!important}.article-content.lg.lg3 figure.imageblock figcaption:not(:empty){padding:8px 14px!important}' +
    '#tt-body-page .nw-odo{display:none!important}' + /* 글을 볼 땐 치아 차트 숨기기 */
    '.lh-badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:9px;background:#111;color:#fff;font-size:10px;vertical-align:middle}' +
    '.lh-hint{margin:6px 0 0;font-size:12px;color:#888}' +
    '.lh-post .lh-wait{color:#888}.lh-post .nav2 a:not([href]){opacity:.3;pointer-events:none}' +
    '.lh-ctools{margin-left:auto;display:inline-flex;gap:8px}.lh-ctools a{font-size:11px;color:#888;text-decoration:none}' +
    '.lh-post .tt-box-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.lh-post .tt_date{font-size:11px;color:#888}' +
    '.lh-sec-b{font-size:10px;padding:0 6px;border:1px solid #e2364a;border-radius:8px;color:#e2364a}.lh-lock{color:#888}' +
    '.lh-byadmin > .tt-wrap-cmt .tt_txt_user::before{content:""!important}' +
    '.lh-post .lh-write .tt-box-account{display:flex;gap:6px;margin-bottom:6px}.lh-post .lh-write input[type=text],.lh-post .lh-write input[type=password]{height:38px;padding:0 10px;border:2px solid #111;border-radius:10px;font:inherit;background:#fff}' +
    '.lh-post .lh-write textarea{width:100%;min-height:90px;padding:10px;border:2px solid #111;border-radius:12px;font:inherit;box-sizing:border-box;resize:vertical}' +
    '.lh-post .lh-write .tt-box-write{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}.lh-sec{font-size:12px;color:#111;display:inline-flex;align-items:center;gap:4px}' +
    '.lh-post .lh-write .lh-reg{background:#e2364a;color:#fff;border:2px solid #111;border-radius:22px;font-weight:900;cursor:pointer}' +
    '.lh-prot input.lh-pw:not(.show),.lh-prot button.lh-pwb:not(.show){display:none}' +
    '.lh-prot input.lh-pw.show{display:block;width:100%;max-width:280px;height:40px;margin:10px auto 6px;padding:0 12px;border:2px solid #111;border-radius:10px;font:inherit;box-sizing:border-box}' +
    '.lh-prot button.lh-pwb.show{display:block;margin:0 auto;height:38px;padding:0 22px;border:2px solid #111;border-radius:20px;background:#e2364a;color:#fff;font-weight:900}' +
    /* 떠 있는 관리자 버튼 */
    '#lhFab{position:fixed;left:14px;bottom:18px;z-index:2147483000;width:46px;height:46px;border-radius:50%;border:2.5px solid #111;background:#e2364a;color:#fff;font:900 22px/1 Arial,sans-serif;box-shadow:0 3px 0 #111;cursor:pointer}' +
    '@media (max-width:760px){#lhFab{bottom:86px}}' +
    '#lhMenu{position:fixed;left:14px;bottom:72px;z-index:2147483000;background:#fff;border:2.5px solid #111;border-radius:14px;padding:6px;display:flex;flex-direction:column;min-width:170px;box-shadow:0 4px 0 #111}' +
    '@media (max-width:760px){#lhMenu{bottom:140px}}' +
    '#lhMenu button{all:unset;padding:10px 12px;border-radius:9px;font:700 14px/1.2 var(--font,sans-serif);color:#111;cursor:pointer}#lhMenu button:hover{background:#f4f4f4}#lhMenu small{display:block;padding:4px 12px 6px;font-size:10px;letter-spacing:2px;color:#e2364a;font-weight:900}' +
    /* 창 */
    '.lh-dim{position:fixed;inset:0;z-index:2147483600;background:rgba(17,17,17,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;box-sizing:border-box}' +
    '.lh-box{width:100%;max-width:720px;background:#fff;border:2.5px solid #111;border-radius:18px;box-shadow:0 5px 0 #111;font-family:var(--font,sans-serif);color:#111;margin:auto 0}' +
    '.lh-box.sm{max-width:360px}' +
    '.lh-bh{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:2.5px solid #111}.lh-bh b{font-size:16px;font-weight:900}.lh-bh span{font:900 9px Arial,sans-serif;letter-spacing:2px;color:#e2364a}.lh-bh .x{margin-left:auto;all:unset;cursor:pointer;font-size:18px;padding:0 4px;margin-left:auto}' +
    '.lh-bb{padding:14px 16px;display:flex;flex-direction:column;gap:10px}' +
    '.lh-bb label.f{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:900;letter-spacing:1px;color:#888}' +
    '.lh-bb input[type=text],.lh-bb input[type=password],.lh-bb input[type=email],.lh-bb input[type=tel],.lh-bb select{height:40px;padding:0 10px;border:2px solid #111;border-radius:10px;font:inherit;font-size:15px;color:#111;background:#fff;box-sizing:border-box;width:100%}' +
    '.lh-row{display:flex;gap:8px;flex-wrap:wrap}.lh-row > *{flex:1 1 140px}' +
    '.lh-seg{display:flex;border:2px solid #111;border-radius:10px;overflow:hidden}.lh-seg button{all:unset;flex:1;text-align:center;padding:9px 4px;font-weight:900;font-size:13px;cursor:pointer;border-left:2px solid #111}.lh-seg button:first-child{border-left:0}.lh-seg button.on{background:#111;color:#fff}' +
    '.lh-tools{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;background:#fff;padding:4px 0;z-index:1}.lh-tools button{all:unset;min-width:34px;height:34px;padding:0 8px;box-sizing:border-box;text-align:center;border:2px solid #111;border-radius:9px;font-weight:900;cursor:pointer;line-height:30px;font-size:14px}.lh-tools button:active{background:#f4f4f4}' +
    '.lh-ed{min-height:260px;max-height:60vh;overflow:auto;padding:12px;border:2px solid #111;border-radius:12px;font-size:15px;line-height:1.7;outline:none}.lh-ed:empty::before{content:"진료 기록을 적어 주세요…";color:#888}.lh-ed img{max-width:100%;height:auto}' +
    '.lh-chk{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700}' +
    '.nb-hd .nb-d{display:none!important}' + /* 공지 옆 게시일 숨김 (티스토리 공지도) */
    'html.is-prompt .postbtns{display:none!important}' + /* 프롬프트 글은 욱신 없이 */
    '.lh-tip{margin:0;font-size:11.5px;color:#888}.lh-tip b{color:#e2364a}' +
    '.lh-door{display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:10px 14px;border:2px dashed #111;border-radius:14px;background:#fff;color:#111;cursor:pointer;-webkit-appearance:none;font-family:inherit;text-align:left}.lh-door b{font:800 13.5px "Noto Sans KR",sans-serif}.lh-door small{font:600 11px "Noto Sans KR",sans-serif;color:#888}.lh-door i{margin-left:auto;font-style:normal;font-weight:900;color:#e2364a}' +
    '.lh-ed h3{font-size:17px;font-weight:900;margin:10px 0 4px}.lh-ed blockquote{margin:8px 0;padding:8px 12px;border-left:4px solid #e2364a;background:#f4f4f4}.lh-ed hr{border:0;border-top:2px dashed #e2e2e2;margin:14px 0}' +
    '.lh-ed figure{margin:10px 0;text-align:center}.lh-ed figure img{max-width:100%}.lh-ed figcaption{min-height:1.4em;margin-top:4px;padding:2px 6px;border:1.5px dashed #e2e2e2;border-radius:8px;font-size:12px;color:#888}.lh-ed .lh-vid{cursor:pointer}.lh-ed .lh-vid video,.lh-ed .lh-vid iframe{pointer-events:none}.lh-vbar{height:10px;border:2px solid #111;border-radius:8px;overflow:hidden;background:#fff}.lh-vbar i{display:block;height:100%;width:0;background:#e2364a}.lh-ed .lh-vid figcaption:empty::before{content:"영상 설명 (없으면 비워 두기)"!important}.lh-ed figcaption:empty::before{content:"사진 설명 (없으면 비워 두기)";color:#bbb}' +
    '.lh-ed div[data-ke-type=moreLess]{margin:10px 0;padding:8px 10px;border:2px dashed #111;border-radius:10px}.lh-ed .btn-toggle-moreless{display:block;font-weight:900;color:#e2364a;font-size:12px}.lh-ed .moreless-content{display:block!important}' +
    '.lh-bf{display:flex;gap:8px;justify-content:flex-end;padding:12px 16px;border-top:2.5px solid #111;flex-wrap:wrap}' +
    '.lh-btn{all:unset;box-sizing:border-box;height:42px;padding:0 18px;border:2.5px solid #111;border-radius:22px;font-weight:900;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;background:#fff;color:#111}.lh-btn.r{background:#e2364a;color:#fff}.lh-btn.k{background:#111;color:#fff}.lh-btn[disabled]{opacity:.5}' +
    '.lh-msg{font-size:13px;color:#e2364a;min-height:1em}' +
    '.lh-ls{display:flex;flex-direction:column}.lh-ls a{display:flex;gap:8px;align-items:center;padding:10px 4px;border-bottom:1.5px dashed #e2e2e2;color:#111;text-decoration:none}.lh-ls a small{color:#888;font-size:11px;margin-left:auto;white-space:nowrap}.lh-ls a i{font-style:normal;font-size:10px;padding:1px 6px;border-radius:8px;background:#f4f4f4;color:#111}.lh-ls a i.r{background:#e2364a;color:#fff}' +
    /* 글쓰기 도구 (발췌 사이트에서 가져옴) */
    '.lh-tools{align-items:center}.lh-tools button.on{background:#111;color:#fff}.lh-tr{top:44px}.lh-tr [data-tg]{display:none}.lh-tr[data-g=t] [data-tg=t],.lh-tr[data-g=p] [data-tg=p],.lh-tr[data-g=i] [data-tg=i],.lh-tr[data-g=d] [data-tg=d]{display:inline-block}' +
    '.lh-tg{display:flex;border:2px solid #111;border-radius:10px;overflow:hidden}.lh-tools .lh-tg button{border:0;border-radius:0;border-left:2px solid #111;height:30px;line-height:30px;font-size:13px}.lh-tools .lh-tg button:first-child{border-left:0}.lh-tsp{flex:1}' +
    '.lh-tools .lh-srcb{font:900 12px/30px Menlo,monospace;letter-spacing:.5px}' +
    /* 글 꾸밈: 숨김 · 문자 대화창 · 사진 나란히 · 링크 카드 */
    '.lh-spo{background:#e2364a;color:transparent!important;border-radius:4px;padding:1px 5px;cursor:pointer;transition:background .25s,color .25s;-webkit-tap-highlight-color:transparent;-webkit-box-decoration-break:clone;box-decoration-break:clone}.lh-spo *{color:inherit!important}.lh-spo:not(.on) img{visibility:hidden}.lh-spo.on{background:#f3f3f3;color:#111!important}' +
    '[data-lh-k]{margin:16px 0}.article-content.lg-box>[data-lh-k][data-lh-k]{margin:18px 14px!important}' +
    '.lh-sms{max-width:300px;margin:0 auto;border:9px solid #111;border-radius:40px;overflow:hidden;background:#fff;box-shadow:0 14px 30px rgba(0,0,0,.16);font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:left;color:#111}.lh-sms .h{padding:16px 14px 9px;border-bottom:1px solid #ddd;background:#f8f8f8;text-align:center}.lh-sms .h i{display:block;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;background:#999;color:#fff;font:700 18px/44px "Noto Sans KR",sans-serif}.lh-sms .h i.mj{background:#e2364a}.lh-sms .h i.vp{background:#1f2d6e}.lh-sms .h b{display:block;font-weight:500;font-size:12px;line-height:1.4}.lh-sms .b{display:flex;flex-direction:column;min-height:190px;padding:12px 12px 14px}.lh-sms .m{max-width:76%;margin-top:9px;padding:7px 13px;border-radius:18px;font-weight:400;font-size:15px;line-height:1.45;background:#e9e9eb;color:#111;word-break:break-word;align-self:flex-start}.lh-sms .m.s{margin-top:3px}.lh-sms .m.r{align-self:flex-end;background:#111;color:#fff}.lh-sms .m.r.vp{background:#1f2d6e}.lh-sms .m.r.mj{background:#e2364a}.lh-sms .n{margin:10px 0 -6px 12px;font-size:11px;color:#888}.lh-sms .t{align-self:center;margin-top:11px;font-weight:500;font-size:11px;color:#8e8e93}.lh-sms .m.r+.t:last-child{align-self:flex-end;margin:3px 6px 0 0}.lh-sms .b>:first-child{margin-top:0}.lh-sms .fo{display:flex;align-items:center;justify-content:space-between;margin:0 12px 16px;padding:5px 5px 5px 14px;border:1px solid #ccc;border-radius:99px;font-size:14px;color:#aaa}.lh-sms .fo i{width:24px;height:24px;border-radius:50%;background:#ddd url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272.600%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M12 18V6M7 11l5-5 5 5%27/%3E%3C/svg%3E")}' +
    '.lh-px .rw{display:flex;gap:6px}.lh-px .rw+.rw{margin-top:6px}.lh-px .rw img{display:block;min-width:0;width:0;height:auto;margin:0!important;border-radius:8px}.lh-px.sl{position:relative}.lh-px.sl .tr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;border:2.5px solid #111;border-radius:14px;background:#f4f4f4;align-items:center}.lh-px.sl .tr::-webkit-scrollbar{display:none}.lh-px.sl img{flex:0 0 100%;width:100%!important;max-width:none!important;height:auto;max-height:560px;object-fit:contain;margin:0!important;scroll-snap-align:center;scroll-snap-stop:always}.lh-px.sl .ct{position:absolute;right:12px;bottom:12px;padding:3px 10px;border-radius:99px;background:rgba(17,17,17,.75);color:#fff;font:800 11px/1.5 Arial,sans-serif;pointer-events:none}' +
    'a.lh-lk{display:flex!important;align-items:center;gap:12px;padding:13px 16px;border:2.5px solid #111!important;border-radius:16px;background:#fff;color:#111!important;text-decoration:none!important;font-family:"Noto Sans KR",sans-serif;line-height:1.45}a.lh-lk span{flex:1;min-width:0}a.lh-lk b{display:block;font-weight:900;font-size:15px;word-break:break-word}a.lh-lk small{display:block;margin-top:2px;font-weight:600;font-size:11.5px;color:#999;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}a.lh-lk i{flex:none;width:30px;height:30px;border-radius:50%;background:#e2364a;color:#fff;font:900 15px/30px Arial,sans-serif;text-align:center}' +
    '@media(max-width:520px){.lh-tools:not(.lh-tr):not(.lh-nmr){flex-wrap:nowrap;gap:3px}.lh-tools:not(.lh-tr):not(.lh-nmr)>button{min-width:33px!important;padding:0 4px!important;font-size:13px!important}.lh-tools .lh-tg button{min-width:0!important;padding:0 7px!important;font-size:13px!important}}' +
    '.lh-cd{max-width:420px;margin:0 auto;font-family:"Noto Sans KR",sans-serif;color:#111;text-align:left;line-height:1.6}.lh-cd p{margin:0!important}.lh-cd svg{display:block}' +
    /* 진단서: 병원 서식 종이 */
    '.c-diag{padding:18px 16px 24px;background:#fff;box-shadow:0 0 0 1px #d9d9d9,0 10px 26px rgba(0,0,0,.13);font-family:"Nanum Myeongjo","Noto Serif CJK KR",serif}.c-diag .hw{font-family:"Nanum Pen Script","Noto Sans KR",cursive;font-size:22px;line-height:1.25;color:#1f2d6e;font-weight:400}.c-diag .hw.big{font-size:26px}.c-diag .no{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#333}.c-diag .no i{width:92px;height:20px;background:repeating-linear-gradient(90deg,#111 0 1px,transparent 1px 3px,#111 3px 5px,transparent 5px 6px,#111 6px 7px,transparent 7px 10px)}.c-diag .tt{margin:16px 0 16px;text-align:center;font-weight:800;font-size:27px;letter-spacing:6px;text-indent:6px;line-height:1.2}' +
    '.c-diag .g{border:1.5px solid #111}.c-diag .rw{display:flex;min-height:42px}.c-diag .rw+.rw{border-top:1px solid #111}.c-diag .rw>b{flex:none;width:92px;display:flex;align-items:center;justify-content:center;border-right:1px solid #111;font-size:12.5px;font-weight:700;text-align:center;word-break:keep-all}.c-diag .rw>p{flex:1;min-width:0;padding:7px 12px!important;align-self:center;word-break:keep-all;overflow-wrap:anywhere}.c-diag .ck p{display:flex;align-items:center;font-size:12.5px}.c-diag .ck i{position:relative;width:13px;height:13px;margin-right:6px;border:1px solid #111}.c-diag .ck i.on{margin-left:16px}.c-diag .ck i.on:after{content:"";position:absolute;left:3px;top:-6px;width:7px;height:14px;border:solid #e2364a;border-width:0 2.5px 2.5px 0;transform:rotate(38deg)}.c-diag .rw.col{display:block}.c-diag .rw.col>b{display:block;width:auto;border:0;padding:8px 12px 0;text-align:left}.c-diag .rw.col>p{min-height:104px;padding:6px 12px 14px!important}' +
    '.c-diag .sg{margin-top:20px;text-align:center;font-size:13.5px}.c-diag .sg .dt{margin:10px 0 16px!important;letter-spacing:1px}.c-diag .wh{position:relative;display:flex;align-items:center;justify-content:flex-end;gap:12px;min-height:30px;padding-right:62px!important;font-size:13px;font-weight:700}.c-diag .wh span{font-weight:400;color:#555;font-size:12px}.c-diag .wh .hw{font-size:26px}.c-diag .st{position:absolute;right:4px;bottom:-6px;width:50px;height:50px;border:2.5px solid #e2364a;border-radius:5px;color:#e2364a;font:900 16px/1.15 "Noto Sans JP","Noto Sans KR",sans-serif;display:flex;align-items:center;justify-content:center;transform:rotate(-5deg);opacity:.86;mix-blend-mode:multiply}' +
    /* 휴대폰 */
    '.c-call{max-width:290px}.c-call .ph{position:relative;height:560px;border:9px solid #111;border-radius:46px;overflow:hidden;color:#fff;background:linear-gradient(168deg,#39456f 0,#1f2742 42%,#0c0e16 100%);box-shadow:0 14px 30px rgba(0,0,0,.2);font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:center}.c-call .sb{display:flex;justify-content:space-between;align-items:center;height:42px;padding:6px 24px 0;font-weight:700;font-size:14px}.c-call .sb em{width:50px}.c-call .ph:before{content:"";position:absolute;left:50%;top:11px;width:78px;height:22px;margin-left:-39px;border-radius:99px;background:#000}.c-call .hb{position:absolute;left:50%;bottom:8px;width:104px;height:4px;margin-left:-52px;border-radius:9px;background:#fff;opacity:.9}' +
    '.c-call .dy{margin-top:26px;font-weight:600;font-size:15px;opacity:.9}.c-call .lk .ck{font-weight:700;font-size:76px;line-height:1.1;letter-spacing:-2px}.c-call .nt{position:absolute;left:10px;right:10px;bottom:74px;display:flex;align-items:center;gap:11px;padding:12px 13px;border-radius:20px;background:#eceef4;color:#111;text-align:left}.c-call .nt.many:before,.c-call .nt.many:after{content:"";position:absolute;z-index:-1;height:30px;border-radius:0 0 18px 18px;background:#c9cdd9}.c-call .nt.many:before{left:10px;right:10px;bottom:-8px}.c-call .nt.many:after{z-index:-2;left:21px;right:21px;bottom:-15px;background:#8f96ab}.c-call .lk{z-index:0}.c-call .nt i{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9px;background:#34c759;color:#fff}.c-call .nt svg{width:22px;height:22px}.c-call .nt span{flex:1;min-width:0;line-height:1.35}.c-call .nt b{display:block;font-weight:700;font-size:14.5px}.c-call .nt small{display:block;font-size:13.5px;color:#333}.c-call .nt time{align-self:flex-start;font-size:11.5px;color:#777}' +
    '.c-call .nm{margin-top:34px;padding:0 16px}.c-call .nm small{display:block;font-size:15px;opacity:.75}.c-call .nm b{display:block;font-weight:600;font-size:31px;line-height:1.3;word-break:break-word}.c-call .bt{position:absolute;left:30px;right:30px;bottom:54px;display:flex;justify-content:space-between}.c-call .bt span,.c-call .kp span{display:flex;flex-direction:column;align-items:center;gap:7px;font-size:12px}.c-call .cl i{display:flex;align-items:center;justify-content:center;width:66px;height:66px;border-radius:50%;background:rgba(255,255,255,.17)}.c-call .cl svg{width:29px;height:29px}.c-call .sb svg{width:50px!important;height:14px!important}.c-call .cl .no{background:#ff3b30}.c-call .cl .no svg{transform:rotate(135deg)}.c-call .cl .ok{background:#34c759}.c-call .kp{position:absolute;left:20px;right:20px;bottom:42px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px 0}.c-call .kp i{width:62px!important;height:62px!important}' +
    /* 쪽지: 줄 있는 메모지 */
    '.c-memo{max-width:310px;padding:14px 6px 10px}.c-memo .pp{position:relative;padding:20px 0 20px;background:#fffef9;transform:rotate(-1.4deg);box-shadow:0 1px 1px rgba(0,0,0,.12),0 12px 22px -6px rgba(0,0,0,.22);color:#222}.c-memo .pp:before{content:"";position:absolute;left:50%;top:-13px;width:86px;height:26px;margin-left:-43px;background:rgba(214,214,206,.72);transform:rotate(1.500deg);box-shadow:0 1px 2px rgba(0,0,0,.08)}.c-memo .hd{display:flex;justify-content:space-between;padding:0 18px 7px;border-bottom:1.5px solid #e2364a;font:800 10px/1.4 Arial,"Noto Sans KR",sans-serif;letter-spacing:.6px;color:#e2364a}.c-memo .tx{padding:2px 20px 0;font:400 25px/34px "Nanum Pen Script","Noto Sans KR",cursive;background:repeating-linear-gradient(#0000 0 33px,#dfe3ea 33px 34px);word-break:keep-all;overflow-wrap:anywhere;min-height:138px}.c-memo .mj .tx{color:#d42a40}.c-memo .vp .tx{color:#1f2d6e}.c-memo small{display:block;text-align:right;font-size:23px;line-height:34px}' +
    /* 선택지: 문진표 */
    '.c-pick{border:1.5px solid #111;background:#fff}.c-pick .hd{display:flex;align-items:baseline;justify-content:space-between;padding:9px 14px;border-bottom:1.5px solid #111;font-weight:900;font-size:14px}.c-pick .hd small{font-weight:500;font-size:11.5px;color:#888}.c-pick .q{padding:14px 14px 12px;font-weight:700;font-size:15px;line-height:1.6}.c-pick .q+.os{border-top:1px solid #ddd}.c-pick button{display:flex;align-items:center;gap:13px;width:100%;min-height:50px;padding:9px 14px;border:0;border-radius:0;background:none;color:#111;font:500 15px/1.5 "Noto Sans KR",sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}.c-pick button+button{border-top:1px solid #ddd}.c-pick button i{position:relative;flex:none;width:19px;height:19px;border:1.5px solid #111;background:#fff}.c-pick button svg{position:absolute;left:-1px;top:-8px;width:27px;height:24px;stroke-dasharray:50;stroke-dashoffset:50}.c-pick button.on{font-weight:800}.c-pick button.on svg{stroke-dashoffset:0;transition:stroke-dashoffset .28s ease-out}.c-pick .cs{display:none;padding:14px;border-top:1.5px solid #111;background:#fafafa;font-size:14.5px;line-height:1.75}.c-pick .cs.on,.lh-ed .c-pick .cs{display:block}.c-pick .l+.l{margin-top:8px}.c-pick .l.d{display:flex;gap:12px}.c-pick .l.d b{flex:none;width:52px;font-weight:900;font-size:13px;line-height:25px}.c-pick .l.n{color:#888}.c-pick .l b.mj{color:#e2364a}.c-pick .l b.vp{color:#1f2d6e}.c-pick em{font-style:normal;color:#888}' +
    /* 노래: 음반 */
    '.c-song .pl{display:flex;align-items:center;gap:14px;width:100%;padding:12px 16px 12px 12px;border:1.5px solid #111;border-radius:14px;background:#fff;color:#111;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}.c-song .lp{position:relative;flex:none;width:92px;height:68px}.c-song .cv{position:absolute;left:0;top:0;width:68px;height:68px;border-radius:4px;background:#e2364a;box-shadow:0 2px 6px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}.c-song .cv svg{width:28px;height:28px}.c-song .ds{position:absolute;left:14px;top:2px;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle,#fff 0 3px,#e2364a 3.500px 11px,#111 11.500px),#111;transition:left .45s ease}.c-song .ds:after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#fff0 0 8%,#ffffff40 13%,#fff0 18% 58%,#ffffff40 63%,#fff0 68%),repeating-radial-gradient(circle,#0000 0 2px,#ffffff12 2px 3px);-webkit-mask:radial-gradient(circle,#0000 11px,#000 12px);mask:radial-gradient(circle,#0000 11px,#000 12px)}.c-song .on .ds{left:28px;animation:lhLp 2.400s linear infinite}@keyframes lhLp{to{transform:rotate(360deg)}}.c-song .tx{flex:1;min-width:0}.c-song small{display:block;font:500 11px/1.4 "Noto Sans KR",sans-serif;color:#888}.c-song b{display:block;font:800 14.5px/1.45 "Noto Sans JP","Noto Sans KR",sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.c-song .pg{display:block;height:3px;margin-top:8px;border-radius:9px;background:#e4e4e4;overflow:hidden}.c-song .pg i{display:block;width:0;height:100%;background:#e2364a}.c-song .tm{display:flex;justify-content:space-between;margin-top:3px;font:500 10px/1.4 Arial,sans-serif;color:#999}.c-song .tm em{font-style:normal}.c-song .go{position:relative;flex:none;width:18px;height:22px}.c-song .go:before{content:"";position:absolute;left:1px;top:2px;border:solid transparent;border-width:9px 0 9px 15px;border-left-color:#111}.c-song .on .go:before{left:2px;top:3px;width:4px;height:16px;border:solid #111;border-width:0 4.500px;box-sizing:content-box}@media(prefers-reduced-motion:reduce){.c-song .on .ds{animation:none}}' +
    '.lh-box .lh-ta{display:block;width:100%;min-height:92px;margin-top:4px;padding:10px 12px;border:2px solid #111;border-radius:12px;background:#fff;color:#111;font:500 16px/1.6 "Noto Sans KR",sans-serif;box-sizing:border-box;resize:vertical}' +
    '.lh-ed [data-lh-k=diag]::before{content:"진단서 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=call]::before{content:"통화 화면 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=memo]::before{content:"쪽지 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=pick]::before{content:"선택지 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=song]::before{content:"노래 · 눌러서 옮기기 · 고치기"!important}' +
    '.lh-ed [data-lh-k=sms]::before{content:"문자 대화창 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=pics]::before{content:"사진 묶음 · 눌러서 옮기기 · 고치기"!important}.lh-ed [data-lh-k=link]::before{content:"링크 카드 · 눌러서 옮기기 · 고치기"!important}' +
    '.lh-pk{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.lh-pk>div{position:relative;width:88px}.lh-pk img{display:block;width:88px;height:88px;object-fit:cover;border:2px solid #111;border-radius:10px}.lh-pk .o{display:flex;gap:4px;margin-top:4px}.lh-pk .o button{flex:1;height:30px;padding:0;border:1.5px solid #111;border-radius:8px;background:#fff;color:#111;font:900 13px/1 Arial,sans-serif;cursor:pointer}' +
    /* 치위생사 호출: 화면보다 길면 안에서 스크롤, 제목과 ✕는 늘 맨 위에 보이게 */
    '.nw-dim.nw-dim{z-index:2147483100}.nw-dim .nw-sheet{box-sizing:border-box;padding-top:0;max-height:calc(100vh - 80px);max-height:calc(100dvh - 14px - env(safe-area-inset-top));overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.nw-dim .nw-sh-hd{position:sticky;top:0;z-index:2;background:#fff;padding-top:18px}.nw-dim .nw-x{width:42px;height:42px;padding:0;font-size:17px}' +
    /* 처방전이 화면보다 길 때 맨 위까지 올라가게 */
    '.rx-dim.rx-dim.rx-dim{align-items:flex-start!important;overflow-y:auto!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.rx-dim.rx-dim .rx-paper.rx-paper{margin:auto 0!important;flex-shrink:0!important}' +
    /* 티스토리 댓글 칸이 가로 배치로 바뀌어도 진료 상담이 옆으로 안 밀리게 */
    '.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap{display:flex!important;flex-flow:row wrap!important;align-items:center!important;justify-content:flex-end!important;gap:0 8px!important;height:auto!important;min-height:0!important;box-sizing:border-box!important}.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>*{min-width:0;max-width:100%!important;box-sizing:border-box!important}.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.mj-hd,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.mj-chat,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>textarea,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>[contenteditable]{flex:0 0 100%!important;width:100%!important}.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.tt-box-account,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.tt-box-textarea,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.tt-box-write,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.tt-inner-g{flex:0 0 100%!important;width:100%!important}.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>div:has(textarea),.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>div:has([contenteditable]){flex:0 0 100%!important;width:100%!important}.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>button,.cmts .mj-wrap.mj-wrap.mj-wrap.mj-wrap>.tt-wrap-write{margin-top:10px!important}' +
    '.lh-pop[data-k=rep]{max-height:none}.lh-nmr{flex-wrap:nowrap}@media(max-width:520px){.lh-tools.lh-nmr{gap:4px}.lh-tools.lh-nmr button{padding:0 5px!important;font-size:12.5px!important;letter-spacing:-.4px}}.lh-tools.lh-nmr button{padding:0 11px;white-space:nowrap}.lh-tools.lh-nmr .mj{color:#e2364a;border-color:#e2364a}.lh-tools.lh-nmr .vp{color:#1f2d6e;border-color:#1f2d6e}.lh-tools.lh-nmr .al{font-size:12px;color:#999;border-color:#ccc}.lh-tools.lh-nmr .al.on{background:#111;color:#fff;border-color:#111}.lh-srcon .lh-nmr{display:none}' +
    '.lh-pop[hidden]{display:none!important}.lh-tools .lh-cvb{position:relative;padding-bottom:4px}.lh-cv{position:absolute;left:6px;right:6px;bottom:3px;height:4px;border-radius:2px}' +
    '.lh-pvd{position:fixed;inset:0;z-index:2147483600;display:flex;flex-direction:column;background:#fff}.lh-pvb{flex:none;display:flex;align-items:center;gap:12px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px 18px;border-bottom:2.5px solid #111}.lh-pvb b{font-weight:900;font-size:17px}.lh-pvb .x{margin-left:auto;width:44px;height:44px;border:0;background:none;color:#111;font-size:20px;cursor:pointer}.lh-pvb .sg{display:flex;border:2px solid #111;border-radius:18px;overflow:hidden}.lh-pvb .sg button{height:32px;padding:0 14px;border:0;background:#fff;color:#111;font:700 13px var(--font,sans-serif);cursor:pointer}.lh-pvb .sg .on{background:#111;color:#fff}.lh-pvw{flex:1;min-height:0;position:relative;display:flex;justify-content:center;background:#f3f3f3}.lh-pvw p{position:absolute;top:40%;margin:0;color:#777;font-size:14px}.lh-pvw iframe{width:100%;height:100%;border:0;background:#fff;opacity:0}.lh-pvw iframe.on{opacity:1}' +
    '.lh-door2{display:flex;gap:8px}.lh-door2 .lh-btn{flex:1;justify-content:center;height:48px;font-size:16px}' +
    '.lh-bb label.f input[type=url]{width:100%;height:44px;padding:0 12px;border:2px solid #111;border-radius:10px;background:#fff;color:#111;font:700 16px var(--font,sans-serif);box-sizing:border-box;-webkit-appearance:none}.lh-box:has(.e-title) .lh-bh b,.lh-box:has(.e-title) .lh-bh button,.lh-as{white-space:nowrap}@media(max-width:520px){.lh-box:has(.e-title) .lh-bh>:not(b):not(button):not(.lh-as){display:none}}' +
    '.c-am{position:relative;font-family:"Noto Sans JP","Noto Sans KR",sans-serif}.c-am .ab{position:relative;display:flex;align-items:center;gap:14px;width:100%;padding:0;border:0;background:none;color:#111;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}.c-am .cv{flex:none;width:68px;height:68px;border-radius:6px;background:#eee center/cover}.c-am .tx{flex:1;min-width:0;padding-bottom:20px}.c-am b{display:block;font-weight:800;font-size:15px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.c-am .ar{display:block;font-weight:500;font-size:12.5px;line-height:1.4;color:#777;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.c-am .go{position:relative;flex:none;width:40px;height:40px;border-radius:50%;background:#111}.c-am .go:before{content:"";position:absolute;left:16px;top:13px;border:solid transparent;border-width:7px 0 7px 11px;border-left-color:#fff}.c-am .on .go{background:#e2364a}.c-am .on .go:before{left:14px;top:14px;width:4px;height:12px;border:solid #fff;border-width:0 4px;box-sizing:content-box}.c-am .pg{position:absolute;left:82px;right:0;bottom:-9px;height:2px;background:none;overflow:hidden}.c-am .pg i{display:block;width:0;height:100%;background:#e2364a}.c-am a.aml{position:absolute;left:82px;top:45px;font-weight:700;font-size:11.5px;line-height:20px;color:#e2364a!important;text-decoration:none!important}.c-am .nc .pg,.c-am .nc~a.aml{left:0}.c-am .nc{min-height:66px}.c-am .amf.yt{height:auto;aspect-ratio:16/9;background:#111}.lh-ckb{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;cursor:pointer}.lh-ckb input{width:18px;height:18px;margin:0;accent-color:#e2364a}.c-am .amf{display:block;width:100%;height:175px;margin-top:14px;border:0;border-radius:12px;background:#f6f6f6}.amv{margin:2px 0!important}.lh-post.lh-sp .cmts,.lh-post.lh-sp .pb-cmt{display:none!important}.lh-post.lh-sp .lh-body{margin:22px 0;font-size:15.5px;line-height:1.85}.lh-post.lh-sp .lh-body>p{margin:0 0 14px}' +
    '.lh-as{margin-left:auto;margin-right:10px;font-size:11px;font-weight:600;color:#999}.lh-rec{display:flex;align-items:center;gap:8px;padding:11px 12px;border:2px solid #e2364a;border-radius:12px}.lh-rec p{flex:1;min-width:0;margin:0}.lh-rec b{display:block;font-weight:900;font-size:13.5px}.lh-rec small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:#888}.lh-rec .lh-btn{flex:none;white-space:nowrap}@media(max-width:480px){.lh-rec{flex-wrap:wrap}.lh-rec p{flex:1 0 100%}.lh-rec .a{margin-left:auto}}' +
    '.lh-bb .lh-tools{position:static}' +
    '.lh-tfab{all:unset;box-sizing:border-box;position:fixed;right:max(16px,calc(50vw - 350px));z-index:4;width:46px;height:46px;border:2.5px solid #111;border-radius:50%;background:#111;color:#fff;text-align:center;font:900 18px/41px "Noto Sans KR",sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.lh-tfab[hidden],.lh-tpan[hidden]{display:none!important}' +
    '.lh-tpan{position:fixed;left:50%;transform:translateX(-50%);z-index:5;width:min(696px,calc(100vw - 16px));box-sizing:border-box;display:flex;flex-direction:column;background:#fff;border:2.5px solid #111;border-radius:16px;box-shadow:0 6px 20px rgba(0,0,0,.22)}.lh-tpan .tb{flex:none;display:flex;align-items:center;justify-content:space-between;padding:6px 6px 0 14px;font-size:12.5px}.lh-tpan .tb b{font-weight:900}.lh-tpan .tb button{all:unset;width:36px;height:32px;text-align:center;font:900 15px/32px Arial,sans-serif;color:#111;cursor:pointer}.lh-tpan .bd{min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding:2px 12px 12px;display:flex;flex-direction:column;gap:6px}.lh-tpan .bd>*{flex:none}.lh-tpan .lh-tools{position:static}.lh-tpan .lh-pop{max-height:none}' +
    '.lh-pop{border:2px solid #111;border-radius:12px;padding:10px;background:#fff;display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow:auto}' +
    '.lh-ph{font-size:12px;font-weight:900}.lh-prow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;font-weight:700}.lh-prow input[type=text]{flex:1;min-width:0}' +
    '.lh-sws{display:flex;flex-wrap:wrap;gap:6px}.lh-sw{all:unset;width:28px;height:28px;border-radius:50%;border:2px solid #111;cursor:pointer;box-sizing:border-box}.lh-sw.none{background:linear-gradient(135deg,#fff 45%,#e2364a 45% 55%,#fff 55%)}' +
    '.lh-szq,.lh-fl{display:flex;flex-wrap:wrap;gap:6px}.lh-szq button,.lh-fl button,.lh-ktabs button,.lh-kg button,.lh-krec button,.lh-chips button{all:unset;box-sizing:border-box;padding:7px 10px;border:2px solid #111;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;background:#fff;color:#111}' +
    '.lh-fl button{font-size:15px}.lh-ktabs{display:flex;flex-wrap:wrap;gap:4px}.lh-ktabs button{padding:5px 8px;font-size:12px}.lh-ktabs button.on{background:#111;color:#fff}' +
    '.lh-kg,.lh-krec{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.lh-krec small{font-size:10px;color:#e2364a;font-weight:900}.lh-kg pre{margin:0;font-size:10px;line-height:1.1}.lh-kmi{display:inline-flex;align-items:center;gap:2px}.lh-kg .lh-kx{padding:4px 7px;border-color:#e2364a;color:#e2364a}' +
    '.lh-kin{width:100%;box-sizing:border-box;padding:8px;border:2px solid #111;border-radius:10px;font:inherit}' +
    '.lh-rr{display:grid;grid-template-columns:20px minmax(0,1fr) 14px minmax(0,1fr) 30px;gap:6px;align-items:center;margin-bottom:6px}.lh-rr i{font-style:normal;text-align:center;font-weight:900}.lh-rr small{grid-column:2/-1;font-size:11px;color:#888;margin-top:-3px}.lh-rr input[type=text]{height:36px!important;font-size:14px!important}.lh-rr button{all:unset;text-align:center;font-weight:900;cursor:pointer;color:#e2364a}.lh-rr input[type=checkbox],.lh-pop .lh-chk input{width:18px;height:18px;accent-color:#e2364a;margin:0}' +
    '.lh-pop .lh-chk{flex-wrap:wrap}.lh-pop .lh-chk small{flex-basis:100%;padding-left:24px;font-size:11px;color:#888;font-weight:400}.lh-rc{margin:0;font-size:12px;color:#e2364a;font-weight:700;min-height:1em}.lh-rgo{justify-content:flex-end}' +
    '.lh-src{width:100%;min-height:300px;max-height:60vh;box-sizing:border-box;padding:12px;border:2px solid #111;border-radius:12px;background:#111;color:#f4f4f4;font:13px/1.55 Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-all;resize:vertical}' +
    '.lh-srcon .lh-tr,.lh-srcon .lh-tg,.lh-srcon .lh-partb{opacity:.35;pointer-events:none}.lh-ed .lh-partsel{outline:2px dashed #e2364a;outline-offset:3px;border-radius:4px}.lh-partt{min-height:200px}' +
    '.lh-ed [data-lh-html]{position:relative;margin:12px 0;padding:22px 8px 8px;border:2px dashed #e2364a;border-radius:10px;cursor:pointer}.lh-ed [data-lh-html]::before{content:"‹/› HTML 조각 · 눌러서 옮기기 · 고치기";position:absolute;left:8px;top:3px;font:900 10px/1.4 Arial,sans-serif;color:#e2364a;letter-spacing:.5px}' +
    '.lh-ed .cz{background:rgba(150,150,150,.28)!important;color:inherit!important;border-bottom:2px dashed #d0605a}' +
    '.lh-ed u,.lh-ed s{text-decoration-thickness:1.5px}' +
    '.lh-bh .lh-help{all:unset;margin-left:auto;padding:4px 10px;border:2px solid #111;border-radius:14px;font:900 12px/1.2 var(--font,sans-serif);cursor:pointer;color:#111;background:#fff}.lh-bh .lh-help + .x{margin-left:6px!important}' +
    '.lh-guide{font-size:14px;line-height:1.65;gap:8px}.lh-guide .gi{margin:0;font-size:12px;color:#888}.lh-guide details{border:2px solid #111;border-radius:12px;padding:0 12px}.lh-guide details[open]{padding-bottom:10px}' +
    '.lh-guide summary{list-style:none;cursor:pointer;padding:10px 0;font-weight:900;color:#e2364a}.lh-guide summary::-webkit-details-marker{display:none}.lh-guide summary::after{content:"＋";float:right;color:#111}.lh-guide details[open] summary::after{content:"－"}' +
    '.lh-guide p{margin:6px 0}.lh-guide table{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0}.lh-guide th,.lh-guide td{border:1.5px solid #e2e2e2;padding:6px 8px;text-align:left;vertical-align:top}.lh-guide th{white-space:nowrap;background:#fff5f6;color:#111;font-weight:900;width:1%}' +
    '.lh-guide code{background:#f4f4f4;border-radius:5px;padding:1px 5px;font-size:12.5px}.lh-guide pre{margin:6px 0;padding:10px;background:#111;color:#fff;border-radius:10px;font-size:12.5px;white-space:pre-wrap}' +
    '.lh-gdim{z-index:2147483640!important}' +
    '.lh-nbbar{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:10px 14px;border:2px dashed #e2364a;border-radius:12px;cursor:pointer;color:#111;font-size:14px}.lh-nbbar[hidden]{display:none}.lh-nbbar b{font-weight:900}.lh-nbbar small{font-size:11px;color:#888}.lh-nbbar i{margin-left:auto;font-style:normal;font-weight:900;color:#e2364a}' +
    '.lh-nbx{gap:12px}.lh-nbs{border:2.5px solid #111;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.lh-nbsh,.lh-nbbh,.lh-nbih{display:flex;align-items:center;gap:8px}.lh-nbsh b{font-weight:900;color:#e2364a}' +
    '.lh-nbc{margin-left:auto;display:inline-flex;gap:4px}.lh-nbc button{all:unset;width:28px;height:28px;border:1.5px solid #ccc;border-radius:8px;text-align:center;line-height:26px;font-weight:900;font-size:13px;cursor:pointer;color:#111;background:#fff}.lh-nbc button[data-del]{color:#e2364a;border-color:#f3b5bd}' +
    '.lh-nbb{background:#f6f6f6;border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px}.lh-nbbh{font-size:11px;font-weight:900;color:#888;letter-spacing:.5px}.lh-nbbh select,.lh-nbih select{height:30px!important;width:auto!important;font-size:12px!important;padding:0 6px!important}' +
    '.lh-nbi{background:#fff;border:2px solid transparent;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px}.lh-nbi.hard{border-color:#e2364a}.lh-nbih b{font-family:serif;font-weight:900;color:#999;width:20px;text-align:center}.lh-nbi.hard .lh-nbih b{color:#e2364a}' +
    '.lh-nbx textarea:not(.lh-src){width:100%;box-sizing:border-box;padding:8px 10px;border:2px solid #111;border-radius:10px;font:inherit;font-size:14px;resize:vertical}.lh-nbx .lh-src{min-height:80px}.lh-nbi input[type=text]{height:34px!important;font-size:13px!important}' +
    '.lh-nbhw{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:5px;align-items:center}.lh-nbhw small{font-size:11px;font-weight:900;color:#888;margin-right:2px}.lh-nbhw button{all:unset;box-sizing:border-box;padding:6px 10px;border:2px solid #111;border-radius:14px;font-size:13px;font-weight:800;cursor:pointer;background:#fff;color:#111}.lh-nbhw button.on{background:#e2364a;border-color:#e2364a;color:#fff}' +
    '.lh-nbmg{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr) auto;gap:6px;align-items:center;padding:6px;border-radius:10px;border:2px solid transparent}.lh-nbmg.hl{border-color:#e2364a;background:#fff}.lh-nbhl{grid-column:1/-1;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#111}.lh-nbhl input{width:18px;height:18px;margin:0;accent-color:#e2364a}.lh-nbmg .lh-nbnote{grid-column:1/-1}.lh-nbmg input{height:34px!important;font-size:13px!important}.lh-nbmg .lh-nbc{margin-left:0}' +
    '.lh-nbadd{all:unset;box-sizing:border-box;align-self:flex-start;padding:6px 10px;border:2px dashed #111;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer;color:#111;background:#fff}.lh-nbadds{display:flex;flex-wrap:wrap;gap:6px}.lh-btn.lh-nbadd{align-self:stretch;justify-content:center;border-style:dashed;height:44px}' +
    '.lh-ed details.nb-fd > *:not(summary){display:revert}.lh-ed details.nb-fd{border:1.5px dashed #ccc;border-radius:10px;padding:0 10px;margin:8px 0}' +
    '.lh-post .nb-tr .tp{display:block!important;font-size:15px!important;line-height:1.5!important;word-break:keep-all}.lh-post .nb-tr .tp b{white-space:nowrap}.lh-post .nb-tr .tp i{display:block;margin-top:4px;font-size:12px;font-weight:800;color:#999;font-style:normal}.lh-post .lh-fake{display:none!important}.lh-post.notice .postbtns{display:none!important}.lh-post .nb-fd > summary + .nb-nt{margin-top:-10px!important;margin-bottom:14px!important;line-height:1.25!important}.lh-nbhead{margin-bottom:4px}' +
    '.lh-ed [data-lh-html].lh-hbsel{border-style:solid;border-width:2.5px;background:rgba(226,54,74,.05);box-shadow:0 0 0 4px rgba(226,54,74,.15)}.lh-ed [data-lh-html].lh-hbsel::before{content:"선택됨 · 아래 버튼으로 옮기기 (한 번 더 누르면 고치기)"}' +
    '.lh-hbflash{animation:lhHbF .6s}@keyframes lhHbF{0%{box-shadow:0 0 0 10px rgba(226,54,74,.35)}100%{box-shadow:0 0 0 4px rgba(226,54,74,.15)}}' +
    /* 사진 크기 · 자리: figure 에 lh-sz (크기 --pw) + lh-l / lh-r */
    '.lh-ed figure.lh-sz,.article-content.lh-body figure.lh-sz.imageblock,.article-content.lg.lg3 figure.lh-sz.imageblock{width:var(--pw,50%)!important;max-width:calc(100% - 32px)!important;margin:14px auto!important;padding:0!important}.lh-ed figure.lh-sz.lh-r,.article-content.lh-body figure.lh-sz.lh-r.imageblock,.article-content.lg.lg3 figure.lh-sz.lh-r.imageblock{margin-right:0!important}.lh-ed figure.lh-sz.lh-l,.article-content.lh-body figure.lh-sz.lh-l.imageblock,.article-content.lg.lg3 figure.lh-sz.lh-l.imageblock{margin-left:0!important}' +
    '.article-content.lg.lg3 figure.lh-sz.lh-r.imageblock{margin-right:16px!important}.article-content.lg.lg3 figure.lh-sz.lh-l.imageblock{margin-left:16px!important}.lh-ed figure.lh-sz>span,.article-content.lh-body figure.lh-sz>span{display:block!important;width:100%!important;max-width:none!important}.lh-ed figure.lh-sz img,.article-content.lh-body figure.lh-sz.imageblock img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}' +
    '.lh-ed figure img{cursor:pointer}.lh-ed .lh-imsel img{outline:3px solid #e2364a;outline-offset:2px}.lh-hbbar.im{flex-wrap:wrap;justify-content:center;width:min(372px,calc(100vw - 16px))}.lh-hbbar.im label{display:flex;align-items:center;gap:10px;flex:1 0 100%;padding:2px 6px 4px;font:900 13px var(--font,sans-serif);color:#111}.lh-hbbar.im input{flex:1;min-width:0;height:30px;margin:0;accent-color:#e2364a}.lh-hbbar.im output{width:44px;text-align:right}.lh-hbbar.im button{flex:1;min-width:0;height:42px;font:900 12.5px var(--font,sans-serif)}.lh-hbbar.im button.on{background:#111;color:#fff}.lh-hbbar.im button:focus-visible{outline:2px solid #e2364a;outline-offset:2px}' +
    '.lh-hbbar{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483620;display:flex;align-items:center;gap:6px;padding:8px;background:#fff;border:2.5px solid #111;border-radius:18px;box-shadow:0 5px 0 #111;max-width:calc(100vw - 16px);box-sizing:border-box}.lh-hbbar[hidden]{display:none}' +
    '.lh-hbbar .lh-hbt{font:900 11px Arial,sans-serif;color:#e2364a;padding:0 4px;white-space:nowrap}' +
    '.lh-hbbar button{all:unset;box-sizing:border-box;min-width:48px;height:48px;padding:0 8px;border:2px solid #111;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 18px/1 Arial,sans-serif;color:#111;background:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}.lh-hbbar button small{font:800 9.5px/1.2 var(--font,sans-serif);margin-top:2px}.lh-hbbar button:active{background:#f4f4f4}.lh-hbbar button.r{color:#e2364a;border-color:#e2364a}.lh-hbbar button.k{background:#111;color:#fff;font-size:13px}' +
    '@media (max-width:420px){.lh-hbbar .lh-hbt{display:none}.lh-hbbar button{min-width:44px;padding:0 6px}}' +
    '@media (pointer:coarse){.lh-tools button{min-width:40px;height:40px;line-height:36px;font-size:15px}.lh-tools .lh-tg button{height:36px;line-height:36px}.lh-tr{top:50px}.lh-ed{max-height:none;min-height:45vh}.lh-sw{width:34px;height:34px}.lh-szq button,.lh-fl button,.lh-kg button,.lh-krec button,.lh-ktabs button,.lh-chips button{padding:9px 12px}.lh-nbc button{width:34px;height:34px;line-height:32px}.lh-src{max-height:none}}@media (pointer:coarse) and (max-width:420px){.lh-tools > button{min-width:36px;padding:0 6px}.lh-tools .lh-tg button{padding:0 8px}.lh-tools .lh-srcb{font-size:11px}}' +
    '.lh-pinbb{align-items:center;text-align:center}.lh-pint{margin:0;font-weight:900}.lh-dots{display:flex;gap:12px;justify-content:center;margin:4px 0 6px}.lh-dots i{width:14px;height:14px;border-radius:50%;border:2.5px solid #111;box-sizing:border-box}.lh-dots i.on{background:#e2364a;border-color:#e2364a}' +
    '.lh-dots.shake{animation:lhsh .4s}@keyframes lhsh{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}' +
    '.lh-keys{display:grid;grid-template-columns:repeat(3,64px);gap:10px;justify-content:center}.lh-keys button{all:unset;box-sizing:border-box;width:64px;height:64px;border-radius:50%;border:2.5px solid #111;font:900 24px/59px Arial,sans-serif;text-align:center;cursor:pointer;background:#fff;color:#111;-webkit-tap-highlight-color:transparent}.lh-keys button:active{background:#e2364a;color:#fff;border-color:#e2364a}' +
    '.lh-pinmail{all:unset;cursor:pointer;font-size:12px;color:#888;text-decoration:underline;margin-top:4px}' +
    '.lh-gchips{display:flex;flex-wrap:wrap;gap:6px}.lh-gchips button{all:unset;box-sizing:border-box;padding:6px 10px;border:2px solid #111;border-radius:16px;font-size:13px;font-weight:800;cursor:pointer;background:#fff;color:#111}.lh-gchips button.on{background:#e2364a;border-color:#e2364a;color:#fff}' +
    '.lh-skb{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;width:100%;height:44px;margin-top:4px;padding:0 14px;border:2px solid #111;border-radius:10px;background:#fff;color:#111;font-size:15px;letter-spacing:0;cursor:pointer}.lh-skb span{color:#e2364a;font-size:13px;font-weight:900}.lh-skb:focus-visible,.lh-skc:focus-visible{outline:2px solid #e2364a;outline-offset:2px}' +
    '.lh-skx h4{margin:16px 0 8px;font-size:14px;font-weight:900}.lh-skg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.lh-skc{all:unset;box-sizing:border-box;min-width:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.lh-skc>b{display:block;margin-top:6px;text-align:center;font-size:13px}.lh-skc .pv{display:block;position:relative;height:176px;overflow:hidden;border:2px solid #ddd;border-radius:10px;background:#fff}.lh-skc.on .pv{border-color:#e2364a;box-shadow:0 0 0 2px #e2364a}.lh-skc.on>b{color:#e2364a}' +
    '.lh-skc .lh-gsample{position:relative!important;display:block!important;opacity:1!important;visibility:visible!important;transform:none!important;width:370px!important;max-width:none!important;margin:0!important;padding:14px!important;border:0!important;box-shadow:none!important;box-sizing:border-box;animation:none!important;transition:none!important;pointer-events:none;text-align:left}.lh-skc .lh-gsample>.h2,.lh-skc .lh-gsample>.rec,.lh-skc .lh-gsample>.tags{display:none!important}.lh-skc .article-content{margin:0!important}.lh-skf{flex-wrap:wrap;position:sticky;bottom:-24px;z-index:3;background:#fff;border-top:2px solid #111;border-radius:0 0 16px 16px;padding-top:12px!important}.lh-skf .lh-sko{flex:1;justify-content:center;text-align:center}.lh-skl{flex:1 0 100%}.lh-skl[hidden]{display:none}.lh-skl:before{content:"대사";align-self:center;padding:0 10px;font-size:12px;font-weight:900}' +
    '.lh-gdesc{font-size:12.5px;color:#555;margin:4px 0!important}.lh-gprev{margin:4px -4px 0;padding:10px 4px;background:#f4f4f4;border-radius:12px;overflow:hidden}.lh-gprev .lh-gsample{margin:0!important;max-width:none!important}.lh-gprev .lh-gsample .tags:empty{display:none}';
  var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);

  function modal(html, cls) {
    var d = document.createElement('div'); d.className = 'lh-dim';
    d.innerHTML = '<div class="lh-box ' + (cls || '') + '">' + html + '</div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.x')) d.remove(); });
    return d;
  }
  function alertBox(m) { var d = modal('<div class="lh-bh"><b>치위생사 Minajin</b><button class="x" type="button">✕</button></div><div class="lh-bb"><p style="margin:0">' + esc(m) + '</p></div><div class="lh-bf"><button class="lh-btn r x" type="button">알겠어요</button></div>', 'sm'); return d; }
  function confirmBox(m, ok) { var d = modal('<div class="lh-bh"><b>확인</b><button class="x" type="button">✕</button></div><div class="lh-bb"><p style="margin:0">' + esc(m) + '</p></div><div class="lh-bf"><button class="lh-btn x" type="button">아니요</button><button class="lh-btn r lh-ok" type="button">네</button></div>', 'sm'); $('.lh-ok', d).onclick = function () { d.remove(); ok(); }; }
  function promptBox(m, type, ok) {
    var d = modal('<div class="lh-bh"><b>' + esc(m) + '</b><button class="x" type="button">✕</button></div><div class="lh-bb">' + (type === 'password' ? '<input type="password" class="lh-in">' : '<textarea class="lh-in" style="min-height:90px;padding:10px;border:2px solid #111;border-radius:12px;font:inherit"></textarea>') + '</div><div class="lh-bf"><button class="lh-btn x" type="button">취소</button><button class="lh-btn r lh-ok" type="button">확인</button></div>', 'sm');
    var i = $('.lh-in', d); setTimeout(function () { i.focus(); }, 50);
    $('.lh-ok', d).onclick = function () { var v = i.value; d.remove(); ok(v); };
  }

  /* 번호로 들어가기: 이 기기에 이메일·비밀번호를 번호로 잠가 저장 (번호를 알아도 다른 기기에선 못 씀) */
  var PIN_KEY = 'lh_pin';
  function b64(u) { var s2 = ''; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s2 += String.fromCharCode(u[i]); return btoa(s2); }
  function unb64(t) { var r = atob(t), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function pinRec() { try { var r = JSON.parse(localStorage.getItem(PIN_KEY) || 'null'); return r && r.c ? r : null; } catch (e) { return null; } }
  function pinKey(pin, salt) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 250000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }
  function pinSave(pin, email, pw) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return pinKey(pin, salt).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify({ e: email, p: pw }))); })
      .then(function (c) { localStorage.setItem(PIN_KEY, JSON.stringify({ s: b64(salt), iv: b64(iv), c: b64(c), n: pin.length, f: 0 })); });
  }
  function pinOpen(pin) {
    var r = pinRec(); if (!r) return Promise.reject(new Error('none'));
    return pinKey(pin, unb64(r.s)).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(r.iv) }, k, unb64(r.c)); })
      .then(function (pl) { return JSON.parse(new TextDecoder().decode(pl)); });
  }
  function pinOk() { return !!(window.crypto && crypto.subtle && window.TextEncoder); }
  function openLogin(forceEmail) {
    if (isAdmin()) { fab(); return; }
    if (!forceEmail && pinRec() && pinOk()) { openPin(); return; }
    var d = modal('<div class="lh-bh"><b>원장실 출입</b><span>ADMIN</span><button class="x" type="button">✕</button></div>' +
      '<div class="lh-bb"><label class="f">이메일<input type="email" class="lh-em" autocomplete="username"></label><label class="f">비밀번호<input type="password" class="lh-pw2" autocomplete="current-password"></label>' +
      (pinOk() ? '<label class="lh-chk"><input type="checkbox" class="lh-usepin" checked> 이 기기에서는 다음부터 번호로 들어가기</label><label class="f lh-pinrow">들어갈 번호 (숫자 4~6자리)<input type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="6" class="lh-newpin" autocomplete="off" placeholder="예: 0413"></label>' : '') +
      '<p class="lh-msg"></p></div>' +
      '<div class="lh-bf"><button class="lh-btn r lh-go" type="button">들어가기</button></div>', 'sm');
    var go = $('.lh-go', d), msg = $('.lh-msg', d), up = $('.lh-usepin', d), np = $('.lh-newpin', d);
    if (up) up.onchange = function () { $('.lh-pinrow', d).style.display = up.checked ? '' : 'none'; };
    if (np) np.oninput = function () { np.value = np.value.replace(/\D/g, '').slice(0, 6); };
    function doLogin() {
      var em = $('.lh-em', d).value.trim(), pw = $('.lh-pw2', d).value, pin = np ? np.value : '';
      if (up && up.checked && !/^\d{4,6}$/.test(pin)) { msg.textContent = '들어갈 번호를 숫자 4~6자리로 정해 주세요'; np.focus(); return; }
      go.disabled = true; msg.textContent = '';
      login(em, pw).then(function () { return (up && up.checked) ? pinSave(pin, em, pw).catch(function () {}) : null; })
        .then(function () { d.remove(); parent.__nav('reload'); })
        .catch(function () { msg.textContent = '이메일이나 비밀번호가 달라요'; go.disabled = false; });
    }
    go.onclick = doLogin; $('.lh-pw2', d).onkeydown = function (e) { if (e.key === 'Enter') doLogin(); };
  }
  function openPin() {
    var r = pinRec(), n = r.n || 4, val = '', busy = false;
    var d = modal('<div class="lh-bh"><b>원장실 출입</b><span>PIN</span><button class="x" type="button">✕</button></div>' +
      '<div class="lh-bb lh-pinbb"><p class="lh-pint">번호를 눌러 주세요</p><div class="lh-dots">' + new Array(n + 1).join('<i></i>') + '</div>' +
      '<div class="lh-keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(function (k) { return k === '' ? '<span></span>' : '<button type="button" data-k="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
      '<p class="lh-msg"></p><button type="button" class="lh-pinmail">이메일로 들어가기</button></div>', 'sm');
    var dots = $$('.lh-dots i', d), msg = $('.lh-msg', d);
    function draw() { dots.forEach(function (x, i) { x.classList.toggle('on', i < val.length); }); }
    function wrong(t) {
      var rr = pinRec() || {}; rr.f = (rr.f || 0) + 1;
      if (rr.f >= 5) { try { localStorage.removeItem(PIN_KEY); } catch (e) {} d.remove(); openLogin(true); setTimeout(function () { var m2 = $('.lh-dim:last-child .lh-msg'); if (m2) m2.textContent = '번호를 5번 틀려서 번호 로그인을 지웠어요. 이메일로 들어가 주세요'; }, 30); return; }
      try { localStorage.setItem(PIN_KEY, JSON.stringify(rr)); } catch (e) {}
      msg.textContent = t + ' (' + rr.f + '/5)'; d.querySelector('.lh-dots').classList.add('shake');
      setTimeout(function () { d.querySelector('.lh-dots').classList.remove('shake'); val = ''; draw(); }, 450);
    }
    function tryPin() {
      busy = true; msg.textContent = '확인 중… ♡';
      pinOpen(val).then(function (c) {
        return login(c.e, c.p).then(function () { var rr = pinRec(); if (rr) { rr.f = 0; localStorage.setItem(PIN_KEY, JSON.stringify(rr)); } d.remove(); parent.__nav('reload'); },
          function () { busy = false; try { localStorage.removeItem(PIN_KEY); } catch (e) {} d.remove(); openLogin(true); setTimeout(function () { var m2 = $('.lh-dim:last-child .lh-msg'); if (m2) m2.textContent = '비밀번호가 바뀐 것 같아요. 이메일로 한 번 들어가 주세요'; }, 30); });
      }, function () { busy = false; wrong('번호가 달라요'); });
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b || busy) return; var k = b.getAttribute('data-k');
      if (k === '⌫') val = val.slice(0, -1); else if (val.length < n) val += k;
      draw(); msg.textContent = ''; if (val.length === n) tryPin();
    });
    d.addEventListener('keydown', function (e) { if (busy) return; if (/^\d$/.test(e.key) && val.length < n) { val += e.key; draw(); if (val.length === n) tryPin(); } else if (e.key === 'Backspace') { val = val.slice(0, -1); draw(); } });
    $('.lh-pinmail', d).onclick = function () { d.remove(); openLogin(true); };
    d.tabIndex = -1; d.focus();
  }
  function fab() { return;
    if (!isAdmin() || $('#lhFab')) return;
    var b = document.createElement('button'); b.id = 'lhFab'; b.type = 'button'; b.textContent = '✚'; b.title = '관리자';
    document.body.appendChild(b); if (newN) cmtBadge(newN);
    b.onclick = function () {
      var m = $('#lhMenu'); if (m) { m.remove(); return; }
      m = document.createElement('div'); m.id = 'lhMenu';
      m.innerHTML = '<small>원장실 · ADMIN · 1228-12</small><button type="button" data-a="new">✚ 새 진료 기록 쓰기</button><button type="button" data-a="list">📋 내 진료 기록 목록</button><button type="button" data-a="cmt">💬 진료 상담' + (newN ? ' <em>새 댓글 ' + newN + '</em>' : '') + '</button><button type="button" data-a="vis">🧭 유입 경로 (어디서 왔나)</button><button type="button" data-a="exc">✂️ 발췌 사이트 가기</button><button type="button" data-a="door">🔒 메인 잠금화면 켜기 · 끄기</button><button type="button" data-a="imp">📌 티스토리 공지 옮기기</button><button type="button" data-a="trash">🗑️ 의료 폐기물 통 (지운 글)</button><button type="button" data-a="bak">💾 전체 백업' + (function () { try { var b = localStorage.getItem('lh_bak'); return b ? ' <u>마지막 ' + esc(b.slice(5).replace('-', '/')) + '</u>' : ''; } catch (e) { return ''; } })() + '</button><button type="button" data-a="meta">🧹 올린 사진 메타데이터 지우기</button>' + (pinRec() ? '<button type="button" data-a="pin">🔢 번호 로그인 끄기</button>' : '') + '<button type="button" data-a="out">🚪 로그아웃</button>';
      document.body.appendChild(m);
      m.onclick = function (e) { var a = e.target.closest('[data-a]'); if (!a) return; m.remove();
        var k = a.getAttribute('data-a');
        if (k === 'new') openEditor(null); else if (k === 'list') openMine(); else if (k === 'cmt') openCmts(); else if (k === 'trash') openTrash(); else if (k === 'vis') openVisits(); else if (k === 'bak') backup(); else if (k === 'exc') window.open('https://tomycommander.github.io/viper.html', '_blank', 'noopener'); else if (k === 'door') doorMenu(); else if (k === 'imp') importNotice(); else if (k === 'meta') cleanAll(); else if (k === 'pin') confirmBox('이 기기의 번호 로그인을 끌까요? 다음엔 이메일로 들어가요.', function () { try { localStorage.removeItem(PIN_KEY); } catch (er) {} alertBox('번호 로그인을 껐어요'); }); else { setSess(null); parent.__nav('reload'); } };
    };
  }
  function categories() {
    var seen = {}, out = [];
    $$('#cat2 a[href*="/category/"], .cat2 a[href*="/category/"]').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/\/category\/([^?#]+)/); if (!m) return;
      var c; try { c = decodeURIComponent(m[1]).replace(/\/+$/, ''); } catch (e) { c = m[1]; }
      if (!seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out;
  }

  /* 티스토리 공지를 가져와서 새 개인홈 공지 글로 채워 두기 (발행은 직접) */
  function importNotice() {
    var w = alertBox('티스토리 공지를 가져오는 중이에요… ♡');
    function grab(url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); }); }
    grab('/notice?lh=1').then(function (doc) {
      var links = $$('a[href*="/notice/"]', doc).map(function (a) { return a.getAttribute('href'); }).filter(function (h) { return /\/notice\/\d+/.test(h); });
      var art = $('article.notice', doc);
      if (art && $('.notice-content', art)) return doc;
      if (!links.length) throw new Error('none');
      return grab(links[0].replace(/^https?:\/\/[^\/]+/, ''));
    }).then(function (doc) {
      var art = $('article.notice', doc), body = art && $('.notice-content', art);
      if (!body) throw new Error('none');
      var title = ((($('.notice-title', art) || {}).textContent) || '공지').replace(/\[잠금\]/g, '').trim();
      w.remove(); openEditor(null);
      var d = $$('.lh-dim').pop(); if (!d) return;
      $('.e-title', d).value = title; $('.e-notice', d).checked = true;
      var ed = $('.lh-ed', d); ed.innerHTML = body.innerHTML.trim(); ed.dispatchEvent(new Event('input'));
      var m = $('.lh-msg', d); if (m) m.textContent = '티스토리 공지를 가져왔어요 · 확인하고 발행을 눌러 주세요';
    }).catch(function () { w.remove(); alertBox('티스토리 공지를 찾지 못했어요. 공지 HTML을 직접 붙여 넣어 주세요.'); });
  }
  /* ---------- 예약 발행: 임시저장 글 + post_schedule 표. 시간이 되면 Supabase가 1분마다 확인해서 발행 ---------- */
  function schedAll() { return call('/rest/v1/post_schedule?select=post_id,publish_at').then(function (v) { var m = {}; (v || []).forEach(function (x) { m[x.post_id] = x.publish_at; }); return m; }); }
  function schedSet(id, iso) { return call('/rest/v1/post_schedule?on_conflict=post_id', { method: 'POST', body: { post_id: +id, publish_at: iso }, prefer: 'resolution=merge-duplicates,return=minimal' }); }
  function schedDel(id) { return call('/rest/v1/post_schedule?post_id=eq.' + (+id), { method: 'DELETE' }); }
  function schedFmt(iso) { var t = new Date(iso); return (t.getMonth() + 1) + '/' + t.getDate() + ' ' + p2(t.getHours()) + ':' + p2(t.getMinutes()); }
  function openMine() {
    var d = modal('<div class="lh-bh"><b>내 진료 기록</b><span>MY CHARTS</span><button class="x" type="button">✕</button></div><div class="lh-bb"><div class="lh-ls">불러오는 중…</div></div>');
    Promise.all([call('/rest/v1/posts?select=id,title,visibility,is_draft,is_notice,created_at&blog=eq.lovedental&order=created_at.desc'), schedAll().catch(function () { return {}; })]).then(function (rr) { var v = rr[0], sc = rr[1];
      var ls = $('.lh-ls', d);
      if (!v || !v.length) { ls.textContent = '아직 쓴 기록이 없어요'; return; }
      ls.innerHTML = v.map(function (p) {
        var tg = p.is_draft && sc[p.id] ? '<i class="r">예약 ' + schedFmt(sc[p.id]) + '</i>' : p.is_draft ? '<i class="r">임시저장</i>' : p.visibility === 'private' ? '<i>비공개</i>' : p.visibility === 'protected' ? '<i>보호</i>' : '';
        return '<a href="#" data-id="' + p.id + '">' + (p.is_notice ? '<i class="r">공지</i>' : '') + tg + '<span>' + esc(p.title || '(제목 없음)') + '</span><small>' + fmt(p.created_at) + '</small></a>';
      }).join('');
      ls.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); d.remove(); openEditor(+a.getAttribute('data-id')); };
    }).catch(function () { $('.lh-ls', d).textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; });
  }

  /* 사진: 크기 줄여서 올리기 */
  function shrink(file, max) { /* max: 배너처럼 큰 그림은 그 크기까지 원본 그대로 */
    return new Promise(function (res) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return res(file);
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var M = max || 1600, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, M / Math.max(w, h));
        if (s === 1 && file.size < (max ? 6000000 : 900000)) { URL.revokeObjectURL(u); return res(file); }
        var c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { URL.revokeObjectURL(u); res(b || file); }, 'image/jpeg', 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  /* 영상: 그대로 올리기 (Supabase 무료는 한 개 50MB까지) */
  var VMAX = 50 * 1024 * 1024;
  function uploadVideo(file, prog) {
    var mov = /\.(mov|qt)$/i.test(file.name) || file.type === 'video/quicktime', type = mov ? 'video/mp4' : (file.type || 'video/mp4');
    var ext = mov ? 'mp4' : (file.name.split('.').pop() || 'mp4').toLowerCase().replace(/[^a-z0-9]/g, '') || 'mp4';
    var d = new Date(), path = d.getFullYear() + p2(d.getMonth() + 1) + '/v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.' + ext;
    return token().then(function (t) {
      return new Promise(function (ok, no) {
        var x = new XMLHttpRequest(); x.open('POST', SB + '/storage/v1/object/images/' + path);
        x.setRequestHeader('apikey', KEY); x.setRequestHeader('Authorization', 'Bearer ' + t); x.setRequestHeader('Content-Type', type); x.setRequestHeader('cache-control', 'max-age=31536000');
        x.upload.onprogress = function (e) { if (e.lengthComputable) prog(e.loaded / e.total); };
        x.onload = function () {
          if (x.status >= 200 && x.status < 300) return ok(SB + '/storage/v1/object/public/images/' + path);
          var r = x.responseText || ''; no(new Error(/mime/i.test(r) ? 'mime' : x.status === 413 || /size|large/i.test(r) ? 'size' : 'up'));
        };
        x.onerror = function () { no(new Error('net')); }; x.send(file);
      });
    });
  }
  /* 영상 첫 장면을 표지 사진으로 (못 만들면 그냥 넘어감) */
  function videoPoster(file) {
    return new Promise(function (res) {
      var v = document.createElement('video'), u = URL.createObjectURL(file), done = false;
      function end(b) { if (done) return; done = true; clearTimeout(tm); v.removeAttribute('src'); URL.revokeObjectURL(u); res(b || null); }
      var tm = setTimeout(end, 6000);
      v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.onloadeddata = function () { try { v.currentTime = Math.min(0.3, (v.duration || 1) / 3); } catch (e) { end(); } };
      v.onseeked = function () {
        try { var s = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); c.toBlob(end, 'image/jpeg', 0.82); } catch (e) { end(); }
      };
      v.onerror = function () { end(); }; v.src = u; v.load();
    }).then(function (b) { if (!b) return ''; b.name = 'poster.jpg'; return upload(b).catch(function () { return ''; }); });
  }
  /* 글 속 영상을 켜면 블로그 노래는 잠깐 멈춤 */
  document.addEventListener('play', function (e) {
    var v = e.target; if (!v || v.tagName !== 'VIDEO' || v.muted || !v.closest('.lh-vid')) return;
    [window, window.parent].forEach(function (w) { try { if (w.mpAudio && !w.mpAudio.paused) w.mpAudio.pause(); } catch (er) {} });
  }, true);
  /* 메타데이터 지우기: 그림만 새로 그려서 저장 (촬영 정보·위치·AI 프롬프트·투명층에 숨긴 정보까지 사라짐). 움직이는 그림은 멈추니까 그대로 둠 */
  function clean(file, max) {
    if (!/^image\//.test(file.type || '') || /svg/.test(file.type)) return Promise.resolve(file);
    return file.slice(0, 64).arrayBuffer().then(function (a) { return String.fromCharCode.apply(null, new Uint8Array(a)); }).then(function (hd) {
      if (/^GIF8/.test(hd) || (/^RIFF/.test(hd) && /ANIM/.test(hd))) return file;
      return new Promise(function (ok, no) {
        var im = new Image(), u = URL.createObjectURL(file);
        im.onerror = function () { URL.revokeObjectURL(u); no(new Error('img')); };
        im.onload = function () {
          try {
            var s = Math.min(1, (max || 1600) / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'), g = c.getContext('2d'), see = false;
            c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
            if (!/^\xff\xd8/.test(hd)) { var d = g.getImageData(0, 0, c.width, c.height), p = d.data, i; for (i = 3; i < p.length; i += 4) { if (p[i] < 250) see = true; else p[i] = 255; } if (see) for (i = 0; i < p.length; i++) if (i % 4 < 3) p[i] &= 254; g.putImageData(d, 0, 0); }
            if (!see) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
            c.toBlob(function (b) { if (b) ok(new File([b], see ? 'b.png' : 'b.jpg', { type: b.type })); else no(new Error('blob')); }, see ? 'image/png' : 'image/jpeg', 0.94);
          } catch (e) { no(e); }
        };
        im.src = u;
      });
    });
  }

  /* JPEG: 화질 그대로 두고 정보 칸만 떼어 내기. 뗄 게 없으면 null, 돌려 찍은 사진·이상한 파일이면 'redo' */
  function stripJpeg(a) {
    if (a[0] !== 0xff || a[1] !== 0xd8) return 'redo';
    var v = new DataView(a.buffer, a.byteOffset, a.length), out = [a.subarray(0, 2)], i = 2, cut = false, m, L, st;
    while (i < a.length) {
      if (a[i] !== 0xff) return 'redo'; while (a[i + 1] === 0xff) i++; m = a[i + 1];
      if (m === 0xd9) { out.push(a.subarray(i, i + 2)); if (i + 2 < a.length) cut = true; return cut ? new Blob(out, { type: 'image/jpeg' }) : null; }
      if (i + 4 > a.length) return 'redo'; L = v.getUint16(i + 2); st = i; i += 2 + L; if (i > a.length) return 'redo';
      if (m === 0xda) { while (i < a.length - 1 && !(a[i] === 0xff && a[i + 1] !== 0 && a[i + 1] !== 0xff && !(a[i + 1] >= 0xd0 && a[i + 1] <= 0xd7))) i++; if (i >= a.length - 1) return 'redo'; out.push(a.subarray(st, i)); continue; }
      if (m === 0xfe || (m >= 0xe1 && m <= 0xef && m !== 0xe2 && m !== 0xee) || (m === 0xe2 && String.fromCharCode.apply(null, a.subarray(st + 4, st + 15)) !== 'ICC_PROFILE')) {
        if (m === 0xe1 && a[st + 4] === 0x45 && a[st + 5] === 0x78) { /* 회전 정보가 있으면 다시 그려야 안 눕는다 */
          try { var t = st + 10, le = a[t] === 0x49, o = t + v.getUint32(t + 4, le), n = v.getUint16(o, le), j; for (j = 0; j < n; j++) if (v.getUint16(o + 2 + j * 12, le) === 0x112 && v.getUint16(o + 10 + j * 12, le) > 1) return 'redo'; } catch (e) { return 'redo'; }
        }
        cut = true; continue;
      }
      out.push(a.subarray(st, i));
    }
    return 'redo';
  }
  /* 이미 올린 사진 전부 (images 보관함): 주소는 그대로, 내용만 정보 없는 그림으로 바꿔 넣기 */
  function cleanAll() {
    var d = modal('<div class="lh-bh"><b>올린 사진 메타데이터 지우기</b><button class="x" type="button">✕</button></div><div class="lh-bb"><p class="mc" style="margin:0">사진을 찾는 중이에요…</p></div><div class="lh-bf"><button class="lh-btn r x" type="button">닫기</button></div>', 'sm'), out = $('.mc', d);
    var files = [], did = 0, ok0 = 0, gif = 0, bad = 0;
    function list(pre, off) {
      return call('/storage/v1/object/list/images', { method: 'POST', body: { prefix: pre, limit: 500, offset: off || 0, sortBy: { column: 'name', order: 'asc' } } }).then(function (v) {
        v = v || []; var dirs = [];
        v.forEach(function (x) { var nm = pre + x.name; if (!x.id) dirs.push(nm + '/'); else if (/^image\//.test((x.metadata || {}).mimetype || '') && !/svg/.test(x.metadata.mimetype)) files.push(nm); });
        return dirs.reduce(function (p, k) { return p.then(function () { return list(k); }); }, Promise.resolve()).then(function () { if (v.length === 500) return list(pre, (off || 0) + 500); });
      });
    }
    function one(path) {
      return fetch(SB + '/storage/v1/object/public/images/' + path + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('get'); return r.blob(); }).then(function (b) {
        return b.arrayBuffer().then(function (ab) {
          var a = new Uint8Array(ab), h = String.fromCharCode.apply(null, a.subarray(0, 64));
          if (/^GIF8/.test(h) || (/^RIFF/.test(h) && /ANIM/.test(h))) { gif++; return null; }
          var s = stripJpeg(a); return s === 'redo' ? clean(new File([b], 'a', { type: b.type || 'image/png' }), 8000) : s;
        });
      }).then(function (nb) {
        if (!nb) { ok0++; return; }
        return token().then(function (t) { if (!t) throw new Error('login'); return fetch(SB + '/storage/v1/object/images/' + path, { method: 'PUT', headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': nb.type, 'x-upsert': 'true' }, body: nb }); }).then(function (r) { if (!r.ok) throw new Error('put'); did++; });
      }).catch(function () { bad++; });
    }
    list('').then(function () {
      return files.reduce(function (p, f, i) { return p.then(function () { out.textContent = '지우는 중… ' + (i + 1) + ' / ' + files.length; return one(f); }); }, Promise.resolve());
    }).then(function () {
      out.innerHTML = !files.length ? '올린 사진이 없어요.' : '다 했어요! 사진 ' + files.length + '장을 확인했어요.<br>지운 사진 <b>' + did + '장</b> · 원래 깨끗한 사진 ' + (ok0 - gif) + '장' + (gif ? '<br>움직이는 그림 ' + gif + '장은 그대로 뒀어요.' : '') + (bad ? '<br><b style="color:#e2364a">' + bad + '장은 못 지웠어요. 한 번 더 눌러 주세요.</b>' : '');
    }).catch(function () { out.textContent = isAdmin() ? '사진 목록을 못 불러왔어요. 잠시 후 다시 해 주세요.' : '로그인이 풀렸어요. 다시 로그인하고 눌러 주세요.'; });
  }
  function upload(file, max, done) { /* done: 이미 지운 그림 */
    return (done ? shrink(file, max) : clean(file, max)).then(function (b) {
      var ext = b.type === 'image/jpeg' ? 'jpg' : (file.name.split('.').pop() || 'png').toLowerCase();
      var d = new Date(), path = d.getFullYear() + p2(d.getMonth() + 1) + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.' + ext;
      return token().then(function (t) {
        return fetch(SB + '/storage/v1/object/images/' + path, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': b.type || 'application/octet-stream' }, body: b });
      }).then(function (r) { if (!r.ok) throw new Error('upload'); return SB + '/storage/v1/object/public/images/' + path; });
    });
  }


  /* 글쓰기 설명서 */
  var GUIDE = "<p class=\"gi\">헷갈릴 때 펼쳐 보기 ♡ 제목을 누르면 열리고 닫혀요.</p>\n<details><summary>✚ 1. 글쓰기 칸 버튼</summary>\n<p>도구 줄 왼쪽의 <b>글자 · 문단 · 넣기</b>를 눌러 버튼 묶음을 바꿔요. 먼저 <b>글자를 고르고</b> 버튼을 눌러요.</p>\n<table><tr><th>글자</th><td><b>B</b> 굵게 · <u>U</u> 밑줄 · <s>S</s> 취소선 · <b>A</b> 글자색 · <b>형광</b> 형광펜 · <b>가 크기</b> 고른 글자만 크게/작게 · <b>글꼴</b> · <b>지우개</b> 꾸밈 다 빼기</td></tr>\n<tr><th>문단</th><td><b>≡ 정렬</b> · <b>제목</b> 소제목 · <b>❝ 인용</b> · <b>▾ 접은글</b> · <b>— 구분선</b> · <b>*지문*</b> 고른 글자를 *지문*으로</td></tr>\n<tr><th>넣기</th><td><b>📷 사진</b> · <b>( ˘ω˘ ) 얼굴문자</b> · <b>‹/› HTML 조각</b></td></tr>\n<tr><th>↶ ↷</th><td>되돌리기 · 다시하기 (바꾸기·HTML로 고친 것도 돼요)</td></tr>\n<tr><th>HTML</th><td>글 전체를 코드로 보기. 한 번 더 누르면 원래 화면으로 돌아와요. 코드 화면일 땐 다른 버튼은 잠겨요.</td></tr>\n<tr><th>작은 버튼</th><td>글이 길어져서 위 도구가 안 보이면 오른쪽 아래에 <b>가</b> 버튼이 떠요. 누르면 그 자리에서 도구가 열려요.</td></tr>\n<tr><th>새 꾸밈</th><td><b>숨김</b> 고른 글자를 가려요. 읽는 사람이 누르면 보여요. 직접 ||이렇게|| 써도 돼요.<br><b>꾸밈</b> 탭: 문자 대화창, 통화 화면, 선택지, 노래, 링크 카드가 있어요. 칸만 채우면 돼요.<br><b>문자 대화창</b> 둘이 주고받은 문자 화면 · <b>사진 나란히</b> 옆으로 붙이기, 한 장씩 넘겨 보기 · <b>링크 카드</b> 누를 수 있는 주소 카드. 한 번 누르면 옮기기, 두 번 누르면 고치기예요.</td></tr>\n<tr><th>이름</th><td><b>⇄ 단어 치환</b> 제목과 글 전체에서 낱말을 한꺼번에 바꿔요.<br><b>미나진: · 바이퍼:</b> 누르면 이름이 붙은 줄이 생겨요. 써 둔 대사를 고르고 누르면 그 앞에 이름이 붙고, 한 줄에서 일부만 고르면 그 말만 따로 떼서 붙여요. 여러 줄을 고르면 한꺼번에 붙어요. <b>↵ 번갈아</b>가 켜져 있으면 엔터를 칠 때 상대 이름이 저절로 나와요. 필요 없으면 엔터나 지우기를 한 번 더 눌러요.</td></tr></table>\n</details>\n<details><summary>✚ 2. HTML 칸 세 가지</summary>\n<p><b>통째로</b> — 오른쪽 위 <b>HTML</b> 버튼 → 글 전체 코드가 나와요 → 고치거나 통째로 붙여 넣기 → 다시 <b>HTML</b> 눌러서 돌아오기.</p>\n<p><b>고른 곳만</b> — 글에서 고칠 부분을 고르기 (커서만 둬도 그 문단) → 오른쪽 위 <b>‹/›</b> → 그 부분 코드만 나와요 → 고치고 <b>적용</b>.</p>\n<p><b>새 조각 넣기</b> — 넣을 자리에 커서 두기 → <b>넣기</b> 탭 → <b>‹/› HTML 조각</b> → 코드 붙여 넣기 → <b>넣기</b>.</p>\n<p>조각은 빨간 점선 칸으로 보여요. 칸을 누르면 그 조각만 다시 고치거나 <b>조각 지우기</b>로 뺄 수 있어요. 올린 글에선 점선 없이 코드 모양 그대로 나와요.</p>\n</details>\n<details><summary>✚ 3. 단어 바꾸기 · 검열</summary>\n<p>글 칸 바로 위 <b>⇄ 단어 치환</b> → 왼쪽 칸에 찾을 말, 오른쪽 칸에 바꿀 말 → <b>모두 바꾸기</b>. 제목까지 같이 바뀌어요.</p>\n<p><b>＋ 바꿀 말 추가</b>로 여러 줄을 한꺼번에 바꿀 수 있어요. 줄 앞 체크를 빼면 그 줄은 건너뛰어요. <b>⇄ 전체 뒤집기</b>는 찾을 말과 바꿀 말 자리를 바꿔요.</p>\n<p><b>조사 자동 맞춤</b>: ‘당신이 → 미나진’이면 ‘미나진이’, ‘바이퍼’면 ‘바이퍼가’로 알아서 맞춰요.<br><b>다른 단어 일부 제외</b>: ‘하늘’을 바꿀 때 ‘하늘색’은 안 건드려요.</p>\n<p><b>▒ 검열로 가리기</b>: 찾은 말을 까만 줄로 가려요. 글쓰기 칸에선 회색 점선으로 보이고, 올린 글에서만 까맣게 가려져요.</p>\n<p>잘못 바꿨으면 <b>↶</b>. 적어 둔 목록은 이 기기에 남아요.</p>\n</details>\n<details open><summary>✚ 4. 태그로 글 모양 고르기 (실제 화면)</summary>\n<p>위쪽 <b>글 스킨</b>을 누르면 고를 수 있어요. 아래 이름을 누르면 <b>지금 블로그 스킨 그대로</b> 예시 글이 그려져요.</p>\n<div class=\"lh-gchips\"></div>\n<p class=\"lh-gdesc\"></p>\n<div class=\"lh-gprev\"></div>\n<p>※ 종이 태그(차트지~수액팩)는 <b>하나만</b>. 로그 태그(대본·기록지·소설)랑은 같이 달아도 돼요. <b>하얀기록지</b>는 혼자만 달아요. 예: <code>일지, 대본</code><br>※ 모니터는 심박모니터, 수액팩은 수액·링거라고 달아도 돼요.<br>※ 공지랑 프롬프트 글엔 꾸밈이 안 들어가요.</p>\n</details>\n<details><summary>✚ 5. 로그 쓰는 법</summary>\n<p>한 줄에 하나씩, 엔터로 줄을 나눠요.</p>\n<table><tr><th>*병실 문이 열렸다.*</th><td>지문 (별표로 감싼 줄)</td></tr>\n<tr><th>미나진: 환자분~</th><td>대사 (이름 + 쌍점 + 대사)</td></tr>\n<tr><th>미나진: 여기요. *생긋*</th><td>대사 안의 작은 행동</td></tr>\n<tr><th>\"오늘 어디 안 가?\"</th><td>바이퍼 대사 (태그 없는 글에서 따옴표로 시작)</td></tr>\n<tr><th>그냥 문장</th><td>태그 없는 글이면 ※ 관찰, 종이 태그 글이면 일반 글</td></tr></table>\n<pre>*새벽 세 시. 병실 문이 살짝 열렸다.*\n미나진: 환자분~ 아직 안 주무세요?\n바이퍼: …안 자.\n미나진: 그럼 업어줘! *생긋 웃는다*\n바이퍼: …이리 와.</pre>\n<p>· 이름 뒤엔 꼭 쌍점(:) · 이름은 12글자 이내 · 지문은 줄 맨 앞을 별표(*)로<br>· 이름 색: 바이퍼 군청, 미나진 빨강 (VIPER, Minajin도 같음)<br>· 태그 있는 글은 대사가 2줄 이상이고 같은 사람이 2번 이상 말해야 로그로 바뀌어요 (지문이 있으면 1줄도 OK)<br>· <b>*지문*</b> 버튼으로 고른 글자를 바로 *지문*으로 만들 수 있어요</p>\n</details>\n<details><summary>✚ 6. 프사 정하는 법</summary>\n<p>글마다 다르게 할 수 있어요.</p>\n<p>① 글 맨 앞에 <b>📷 사진</b>으로 프사 사진 넣기<br>② 사진 아래 설명 칸에 <code>프사: 미나진</code><br>③ 사람마다 사진 하나씩, 똑같이 (<code>프사: 바이퍼</code>)</p>\n<p>· 이름은 대사에 쓴 이름이랑 똑같이<br>· 프사로 쓴 사진은 글에서 자동으로 숨겨져요<br>· 프사를 안 달면 프사 없이 이름 · 대사만 나와요</p>\n</details>\n<details><summary>✚ 7. 접은글 · 사진</summary>\n<p><b>▾ 접은글</b>을 넣으면 첫 줄에 <code># 접은글 제목</code>이 있어요. # 뒤를 바꾸면 그게 접은글 버튼 이름이 돼요. 첫 줄을 지우면 버튼 이름은 ‘더보기’.</p>\n<p>사진은 여러 장 한꺼번에 골라도 돼요. 큰 사진은 알아서 줄여서 올려요. 사진 아래 칸은 사진 설명 (비워 두면 안 나와요).</p>\n</details>\n<details><summary>✚ 8. 공개 설정 · 공지 · 저장</summary>\n<table><tr><th>공개</th><td>누구나 볼 수 있어요</td></tr>\n<tr><th>보호</th><td>비밀번호를 넣어야 보여요 (“진료 기록 열람” 화면). 처음엔 비밀번호 꼭 적기 · 힌트는 선택. 고칠 땐 바꿀 때만 비밀번호 칸을 채워요</td></tr>\n<tr><th>비공개</th><td>나만 보여요</td></tr></table>\n<p><b>공지로 올리기</b>를 체크하면 공지 글이 돼요.<br><b>임시저장</b>은 나만 보이게 저장, <b>발행</b>을 눌러야 올라가요. 임시저장 글을 발행하면 날짜가 발행한 때로 바뀌어요.<br>쓴 글 다시 고치기: 왼쪽 아래 <b>✚</b> → <b>📋 내 진료 기록 목록</b> → 글 누르기.</p>\n<p>비밀번호는 여기에 적지 말고 따로 기억하기 ♡</p>\n</details>";

  /* 설명서: 태그별 실제 스킨 예시 (블로그 스킨의 postTheme 로 그림) */
  var GSKINS = [["", "기본", "새 블로그 모양 그대로예요. 이름은 대사 위에 작게, 지문은 회색으로 나와요."], ["기록지", "기록지", "빨간 테두리 진료 대화 기록지. 한 줄마다 이름표 · 이름 · 대사가 칸칸이, 지문은 분홍 칸에 ※ 관찰."], ["큰글자", "큰글자", "오른쪽에 커다란 絶対常数. 왼쪽에 이름과 글, 위아래에 영어 한 줄."], ["신년리본", "신년 리본", "왼쪽 빨간 실이 흔들리다가 리본으로 묶여요. a happy new error."], ["신년리본세로", "신년 리본 세로", "신년 리본인데 글이 세로로 서요. 옆으로 밀면서 읽어요."], ["하얀기록지", "하얀기록지", "발췌 사이트의 흰 종이 기록지. 테두리 없이 빨간 줄 하나, 왼쪽에 이름 · 관찰, 오른쪽에 글. 프사는 안 나와요."], ["속마음", "속마음 차트", "겉은 평범한 진료 기록부예요. ‘미나진 속마음: …’, ‘바이퍼 속마음: …’으로 쓴 줄은 바로 윗줄 옆 작은 쪽지로 숨고, 누르면 손글씨가 나와요."], ["음성기록", "음성 기록", "대사 한 줄이 녹음 한 개로 나와요. 누르면 파형이 움직여요. 진짜 소리는 안 나요."], ["대본", "대본", "검은 테두리 상자, 맨 위 SCRIPT · LOVE DENTAL #0413. 왼쪽 이름, 점선 너머 대사. 지문은 분홍 세로줄 + 기울어진 글씨."], ["소설", "소설", "크림색 편지지. 이름은 대사 위 작은 글씨, 대사는 분홍 “ ” 안에. 지문은 들여쓴 소설 문장."], ["차트지", "차트지", "연분홍 줄 노트 + 빨간 여백선 + 클립. 사진은 폴라로이드, 인용은 노란 메모지, 굵은 글씨는 분홍 형광펜."], ["팔찌", "팔찌", "글 맨 위에 병상 카드(BED CARD) 자동. 사진에 환자 팔찌, 소제목은 빨간 알약 모양."], ["일지", "일지", "스프링 점 노트 간호 일지. 소제목·인용·사진 설명이 손글씨, 사진은 반창고로 붙어요."], ["약봉투", "약봉투", "톱니 모양 약봉투. 환자·조제·날짜 자동, 아침·점심·저녁·자기 전 칸, 글 제목이 복약 안내 줄에."], ["영수증", "영수증", "원무과 감열지 영수증. 글 제목이 ■ 품목, 맨 아래 TOTAL ♡ ∞ · 바코드."], ["처방전", "처방전", "処方箋 처방전. 큰 ℞ 옆에 글 제목, 아래 용법 · 서명 · 빨간 직인."], ["모니터", "모니터", "검정 화면 심박 모니터. 심전도 + HR · SpO₂ · NIBP, LOVE SICK 경보 옆에 글 제목."], ["수액팩", "수액팩", "링거에 매단 수액팩. 빨간 라벨에 글 제목, 오른쪽 눈금, 아래 분홍 수액."], ["일지, 대본", "일지 + 대본", "종이 태그 하나 + 로그 태그 하나를 같이 단 예시."]];
  var NYX = Date.now() >= Date.parse('2027-01-02T00:00:00+09:00'); if (NYX) GSKINS = GSKINS.filter(function (k) { return !/^신년리본/.test(k[0]); });
  function skNew(tag) { return /^(기록지|하얀기록지|큰글자|신년리본|신년리본세로|)$/.test(tag || ''); }
  function skOld(ac) { if (window.postTheme) try { window.postTheme(); } catch (e) {} try { starOff(ac); whiteRec(); decoPost(ac); } catch (e) {} }
  function skPaint(ac, h, tag) { var x; try { x = parent.__sk(h, tag); } catch (e) { return; } ac.className = 'article-content skv ' + x.c; ac.dataset.th = 'new'; ac.setAttribute('style', x.s); ac.innerHTML = x.h; }
  /* 옛 글 스킨을 새 홈 글 화면에: 예전 글 화면(fillPost)이랑 같은 순서로 */
  function skShow(a, p) {
    art = a; var d = new Date(p.d); a.innerHTML = '<dl class="rec" hidden style="display:none!important"><dd class="t">' + esc(p.t || '') + '</dd><dd>' + d.getFullYear() + '년 ' + p2(d.getMonth() + 1) + '월 ' + p2(d.getDate()) + '일</dd></dl><div class="article-content lh-body"></div><div class="tags" hidden style="display:none!important">' + String(p.g || '').split(/[,，]/).map(function (t) { return t.trim() ? '<a>' + esc(t.trim()) + '</a>' : ''; }).filter(Boolean).join(', ') + '</div>';
    var bd = $('.lh-body', a); bd.innerHTML = p.h || ''; $$('script,style,meta', bd).forEach(function (x) { x.remove(); }); var opt = optRead(bd); toLines(bd); shutNotice(bd); fonts(bd); noEmojiCross(bd); foldInit(); skOld(bd); optHead(bd, opt); optFont(bd, opt.ff);
    $$('img[data-src]', bd).forEach(function (i) { i.src = i.getAttribute('data-src'); }); return bd;
  }
  var GPHOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#fde3ea"/><path d="M270 160h60v30h30v60h-30v30h-60v-30h-30v-60h30z" fill="#e2364a"/><text x="300" y="350" font-size="28" text-anchor="middle" fill="#e2364a" font-family="sans-serif" font-weight="900">예시 사진</text></svg>');
  function gSample(tag) {
    var paper = tag && !/^(대본|소설|기록지|하얀기록지|속마음|음성기록|큰글자|신년리본|신년리본세로)$/.test(tag);
    var body = (paper ? '<h3>소제목은 이렇게</h3><p>그냥 쓰는 일반 문장이에요. <b>굵은 글씨</b>는 이렇게 보여요.</p><blockquote>인용은 이렇게 보여요.</blockquote><figure class="imageblock alignCenter"><span><img src="' + GPHOTO + '" alt=""></span><figcaption>사진 설명</figcaption></figure>' : '') +
      '<p>*새벽 세 시. 병실 문이 살짝 열렸다.*</p><p>미나진: 환자분~ 아직 안 주무세요?</p><p>바이퍼: …안 자.</p>' + (tag === '속마음' ? '<p>바이퍼 속마음: 올 때까지 기다렸다.</p>' : '') + '<p>미나진: 그럼 업어줘! *생긋 웃는다*</p><p>바이퍼: …이리 와.</p>';
    var tags = (tag || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean);
    return '<article class="card chart lh-post lh-gsample"><div class="h2"><span class="lh-h2">MEDICAL CHART</span></div>' +
      '<dl class="rec"><dt>진료 기록</dt><dd class="t">사랑니가 났어요</dd><dt>입원일</dt><dd>2026년 12월 20일</dd></dl>' +
      '<div class="article-content">' + body + '</div>' +
      '<div class="tags">' + tags.map(function (t) { return '<a>' + esc(t) + '</a>'; }).join(', ') + '</div></article>';
  }
  function gBind(m) {
    var ch = $('.lh-gchips', m), pv = $('.lh-gprev', m), ds = $('.lh-gdesc', m); if (!ch) return;
    ch.innerHTML = GSKINS.map(function (k, i) { return '<button type="button" data-gi="' + i + '">' + esc(k[1]) + '</button>'; }).join('');
    function show(i) {
      var k = GSKINS[i]; $$('button', ch).forEach(function (b) { b.classList.toggle('on', +b.dataset.gi === i); });
      ds.textContent = k[2]; pv.innerHTML = gSample(k[0]); var ga = $('.article-content', pv); if (skNew(k[0])) skPaint(ga, ga.innerHTML, k[0]); else skOld(ga);
      
      fonts(pv);
    }
    ch.onclick = function (e) { var b = e.target.closest('[data-gi]'); if (b) show(+b.dataset.gi); };
    show(0);
  }
  function openGuide() {
    var m = modal('<div class="lh-bh"><b>글쓰기 설명서</b><span>MANUAL</span><button class="x" type="button">✕</button></div><div class="lh-bb lh-guide">' + GUIDE + '</div><div class="lh-bf"><button class="lh-btn r x" type="button">닫기</button></div>');
    m.classList.add('lh-gdim');
    gBind(m);
  }

  /* ===== 공지 칸 편집 (details.nb-fd 구조를 폼으로) ===== */
  var NB_CIR = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳', NB_ROM = 'ⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻ', NB_ROMU = 'ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫ';
  function nbNum(style, i) { var t = style === 'c' ? NB_CIR : style === 'r' ? NB_ROM : style === 'R' ? NB_ROMU : null; return t ? (t[i] || String(i + 1)) : String(i + 1); }
  function nbStyle(ch) { ch = (ch || '').trim(); if (NB_CIR.indexOf(ch) > -1) return 'c'; if (NB_ROM.indexOf(ch) > -1) return 'r'; if (NB_ROMU.indexOf(ch) > -1) return 'R'; return /^\d+$/.test(ch) ? 'd' : 'c'; }
  /* 글자 표시: **굵게** · {{빨강}} · ((회색 작은 글씨)) · 줄바꿈 */
  function h2m(el) {
    var out = '';
    [].forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3) { out += n.data; return; } if (n.nodeType !== 1) return;
      var t = n.tagName;
      if (t === 'BR') out += '\n';
      else if (t === 'B' || t === 'STRONG') out += '**' + h2m(n) + '**';
      else if (n.classList.contains('p')) out += '((' + h2m(n).replace(/^\(|\)$/g, '') + '))';
      else if (n.style && n.style.color) out += '{{' + h2m(n) + '}}';
      else out += h2m(n);
    });
    return out;
  }
  function m2h(t) {
    return esc(t || '').replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\{\{([\s\S]+?)\}\}/g, '<span style="color:#e2364a">$1</span>')
      .replace(/\(\(([\s\S]+?)\)\)/g, '<span class="p">($1)</span>').replace(/\n/g, '<br />');
  }

  var NB_HLBG = 'background:linear-gradient(transparent 38%,rgba(226,54,74,.35) 38%,rgba(226,54,74,.35) 80%,transparent 80%);padding:0 2px';
  function nbHl(name, w) {
    name = name || ''; w = (w || '').trim(); var k = w ? name.indexOf(w) : -1;
    if (k < 0) return '<span class="hlw" style="' + NB_HLBG + '">' + esc(name) + '</span>';
    return esc(name.slice(0, k)) + '<span class="hlw" style="' + NB_HLBG + '">' + esc(w) + '</span>' + esc(name.slice(k + w.length));
  }
  function nbParse(det) {
    var sm = $('summary', det), sec = { attrs: det.getAttribute('class') || 'nb-fd', title: '', sub: '', blocks: [] };
    if (sm) { var c = sm.cloneNode(true); var sml = $('small', c); sec.sub = sml ? sml.textContent.trim() : ''; $$('i,small', c).forEach(function (x) { x.remove(); }); sec.title = c.textContent.trim(); }
    [].forEach.call(det.children, function (ch) {
      if (ch.tagName === 'SUMMARY') return; var cl = ch.classList;
      if (cl.contains('nb-it')) {
        var b = $('.b', ch), sv = b ? $('.s', b) : null, tg = $('.tg', ch), bc = b ? b.cloneNode(true) : null; if (bc) $$('.s', bc).forEach(function (x) { x.remove(); });
        var last = sec.blocks[sec.blocks.length - 1], it = { text: bc ? h2m(bc).trim() : '', sub: sv ? h2m(sv).trim() : '', tag: tg ? tg.textContent.trim() : '', hard: cl.contains('hard'), n: (($('.n', ch) || {}).textContent || '') };
        if (last && last.type === 'it') last.items.push(it); else sec.blocks.push({ type: 'it', style: nbStyle(it.n), items: [it] });
      } else if (cl.contains('nb-mg')) sec.blocks.push({ type: 'mg', rows: [].map.call(ch.children, function (d) { return { g: (($('small', d) || {}).textContent || '').trim(), n: (($('b', d) || {}).textContent || '').trim(), hl: d.classList.contains('hl'), hw: (($('b .hlw', d) || {}).textContent || '').trim(), note: (($('em', d) || {}).textContent || '').replace(/^\s*↳\s*/, '').trim() }; }) });
      else if (cl.contains('nb-lg')) sec.blocks.push({ type: 'lg', a: [].map.call(ch.children, function (x) { return x.textContent.trim(); }) });
      else if (cl.contains('nb-nt') || cl.contains('nb-in')) sec.blocks.push({ type: cl.contains('nb-in') ? 'in' : 'nt', text: h2m(ch).trim(), style: ch.getAttribute('style') || '' });
      else if (cl.contains('nb-tr')) {
        var tp = $('.tp', ch), tc = tp ? tp.cloneNode(true) : null, em = tc ? $('i,em', tc) : null, emt = em ? em.textContent.trim() : ''; if (em) em.remove();
        var tpt = tc ? h2m(tc).trim() : '', sym = (tpt.match(/^([^\s\w가-힣*{(]+)\s*/) || ['', ''])[1]; if (sym) tpt = tpt.slice(tpt.indexOf(sym) + sym.length).trim();
        var go = $('a.go', ch);
        sec.blocks.push({ type: 'tr', sym: sym || '✚', tp: tpt, em: emt, sm: $('.sm', ch) ? h2m($('.sm', ch)).trim() : '', ex: $$('em.ex', ch).map(function (e) { return e.textContent.replace(/^\s*↳\s*/, '').trim(); }).filter(Boolean).join('\n'), href: go ? go.getAttribute('href') : '', x: go && $('.x', go) ? $('.x', go).textContent.replace(/[\u271D\u271E]\uFE0F?/g, '\u2020') : '\u2020', t: go && $('.t', go) ? $('.t', go).textContent : '' });
      } else sec.blocks.push({ type: 'raw', html: ch.outerHTML });
    });
    return sec;
  }
  function nbHtml(secs) {
    return secs.map(function (sec, si) {
      var h = '<details class="' + esc(sec.attrs) + '">\n<summary><i>' + p2(si + 1) + '</i>' + esc(sec.title) + (sec.sub ? ' <small>' + esc(sec.sub) + '</small>' : '') + '</summary>\n';
      sec.blocks.forEach(function (bk) {
        if (bk.type === 'it') bk.items.forEach(function (it, i) {
          var hard = it.tag === '절대' || (it.hard && it.tag !== '부탁' && it.tag !== '');
          h += '<div class="nb-it' + (hard ? ' hard' : '') + '"><span class="n">' + nbNum(bk.style, i) + '</span><span class="b">' + m2h(it.text) + (it.sub ? '<span class="s">' + m2h(it.sub) + '</span>' : '') + '</span>' + (it.tag ? '<span class="tg">' + esc(it.tag) + '</span>' : '') + '</div>\n';
        });
        else if (bk.type === 'mg') h += '<div class="nb-mg">\n' + bk.rows.filter(function (r) { return r.g || r.n; }).map(function (r) { return r.hl ? '<div class="hl"><small>' + esc(r.g) + '</small><b>' + nbHl(r.n, r.hw) + '</b>' + (r.note ? '<em style="display:block;margin-top:2px;font-style:normal;font-weight:800;font-size:11px;color:#e2364a">↳ ' + esc(r.note) + '</em>' : '') + '</div>' : '<div><small>' + esc(r.g) + '</small><b>' + esc(r.n) + '</b></div>'; }).join('\n') + '\n</div>\n';
        else if (bk.type === 'lg') h += '<div class="nb-lg">' + bk.a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>\n';
        else if (bk.type === 'nt' || bk.type === 'in') h += '<p class="nb-' + bk.type + '"' + (bk.style ? ' style="' + esc(bk.style) + '"' : '') + '>' + m2h(bk.text) + '</p>\n';
        else if (bk.type === 'tr') h += '<div class="nb-tr">\n<div class="tp">' + esc(bk.sym) + ' ' + m2h(bk.tp) + (bk.em ? '<i>' + esc(bk.em) + '</i>' : '') + '</div>\n<div class="sm">' + m2h(bk.sm) + '</div>\n' + String(bk.ex || '').split('\n').filter(function (t) { return t.trim(); }).map(function (t) { return '<em class="ex" style="display:block;margin:-5px 16px 11px;font-style:normal;font-weight:800;font-size:12px;line-height:1.55;color:#e2364a">↳ ' + esc(t.trim()) + '</em>\n'; }).join('') + (bk.href ? '<a class="go" href="' + esc(bk.href) + '" target="_blank" rel="noopener"><span class="x">' + esc(bk.x) + '</span><span class="t">' + esc(bk.t) + '</span><span class="ar">&rarr;</span></a>' : '') + '</div>\n';
        else if (bk.type === 'raw') h += bk.html + '\n';
      });
      return h + '</details>';
    }).join('');
  }
  function openNbEditor(ed, done) {
    var dets = $$('details.nb-fd', ed), secs = dets.map(nbParse);
    if (!secs.length) secs = [{ attrs: 'nb-fd', title: '새 칸', sub: '', blocks: [{ type: 'it', style: 'c', items: [{ text: '', sub: '', tag: '' }] }] }];
    var m = modal('<div class="lh-bh"><b>📋 공지 칸 편집</b><span>NOTICE</span><button class="x" type="button">✕</button></div><div class="lh-bb lh-nbx"><p class="lh-tip">칸 안의 내용만 고쳐요. 모양은 그대로예요. 글자에 <b>**굵게**</b> · <b>{{빨강}}</b> · <b>((회색 작은 글씨))</b>를 쓸 수 있어요.</p><div class="lh-nbl"></div><button type="button" class="lh-btn lh-nbadd" data-q="sec">＋ 칸 추가</button></div><div class="lh-bf"><button class="lh-btn x" type="button">취소</button><button class="lh-btn r lh-ok" type="button">적용</button></div>');
    var L = $('.lh-nbl', m);
    function mv(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    function ctl(path) { return '<span class="lh-nbc"><button type="button" data-mv="-1" data-p="' + path + '">↑</button><button type="button" data-mv="1" data-p="' + path + '">↓</button><button type="button" data-del="1" data-p="' + path + '">✕</button></span>'; }
    function tagSel(path, v) { var o = ['', '절대', '부탁']; if (v && o.indexOf(v) < 0) o.push(v); return '<select data-f="tag" data-p="' + path + '">' + o.map(function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + (x ? (x === '절대' ? '절대 (빨강)' : x) : '표시 없음') + '</option>'; }).join('') + '</select>'; }
    function draw() {
      L.innerHTML = secs.map(function (sec, si) {
        var h = '<section class="lh-nbs"><div class="lh-nbsh"><b>칸 ' + p2(si + 1) + '</b>' + ctl(si) + '</div>' +
          '<div class="lh-row"><label class="f">칸 제목<input type="text" data-f="title" data-p="' + si + '" value="' + esc(sec.title) + '"></label><label class="f">옆 작은 글<input type="text" data-f="sub" data-p="' + si + '" value="' + esc(sec.sub) + '"></label></div>';
        sec.blocks.forEach(function (bk, bi) {
          var bp = si + '.' + bi;
          if (bk.type === 'it') {
            h += '<div class="lh-nbb"><div class="lh-nbbh">항목 목록 <select data-f="style" data-p="' + bp + '"><option value="c"' + (bk.style === 'c' ? ' selected' : '') + '>① ② ③</option><option value="r"' + (bk.style === 'r' ? ' selected' : '') + '>ⅰ ⅱ ⅲ</option><option value="R"' + (bk.style === 'R' ? ' selected' : '') + '>Ⅰ Ⅱ Ⅲ</option><option value="d"' + (bk.style === 'd' ? ' selected' : '') + '>1 2 3</option></select>' + ctl(bp) + '</div>';
            bk.items.forEach(function (it, ii) { var ip = bp + '.' + ii; h += '<div class="lh-nbi' + (it.tag === '절대' ? ' hard' : '') + '"><div class="lh-nbih"><b>' + nbNum(bk.style, ii) + '</b>' + tagSel(ip, it.tag) + ctl(ip) + '</div><textarea data-f="text" data-p="' + ip + '" rows="2" placeholder="항목 내용">' + esc(it.text) + '</textarea><input type="text" data-f="isub" data-p="' + ip + '" value="' + esc(it.sub) + '" placeholder="↳ 아래 작은 설명 (없으면 비워 두기)"></div>'; });
            h += '<button type="button" class="lh-nbadd" data-q="it" data-p="' + bp + '">＋ 항목 추가</button></div>';
          } else if (bk.type === 'mg') {
            h += '<div class="lh-nbb"><div class="lh-nbbh">이름 목록 (작은 글 · 이름)' + ctl(bp) + '</div>' + bk.rows.map(function (r, ri) { var rp = bp + '.' + ri; return '<div class="lh-nbmg' + (r.hl ? ' hl' : '') + '"><input type="text" data-f="g" data-p="' + rp + '" value="' + esc(r.g) + '" placeholder="장르"><input type="text" data-f="n" data-p="' + rp + '" value="' + esc(r.n) + '" placeholder="이름">' + ctl(rp) + '<label class="lh-nbhl"><input type="checkbox" data-f="hl" data-p="' + rp + '"' + (r.hl ? ' checked' : '') + '> 🖍 형광펜 (예외)</label>' + (r.hl ? '<div class="lh-nbhw"><small>칠할 이름</small>' + (r.n || '').split(/\s+/).filter(Boolean).map(function (wd) { return '<button type="button" data-hw="' + esc(wd) + '" data-p="' + rp + '" class="' + ((r.hw || '') === wd ? 'on' : '') + '">' + esc(wd) + '</button>'; }).join('') + '<button type="button" data-hw="" data-p="' + rp + '" class="' + (!r.hw ? 'on' : '') + '">전부</button></div><input type="text" class="lh-nbnote" data-f="hw" data-p="' + rp + '" value="' + esc(r.hw || '') + '" placeholder="칠할 글자 직접 쓰기 (비우면 줄 전체)"><input type="text" class="lh-nbnote" data-f="note" data-p="' + rp + '" value="' + esc(r.note || '') + '" placeholder="메모 · 예: 예외적으로 배려 중">' : '') + '</div>'; }).join('') + '<button type="button" class="lh-nbadd" data-q="mg" data-p="' + bp + '">＋ 이름 추가</button></div>';
          } else if (bk.type === 'lg') {
            h += '<div class="lh-nbb"><div class="lh-nbbh">색 안내' + ctl(bp) + '</div><div class="lh-row">' + bk.a.map(function (x, ai) { return '<input type="text" data-f="lg" data-p="' + bp + '.' + ai + '" value="' + esc(x) + '">'; }).join('') + '</div></div>';
          } else if (bk.type === 'nt' || bk.type === 'in') {
            h += '<div class="lh-nbb"><div class="lh-nbbh">' + (bk.type === 'in' ? '안내 문장' : '작은 안내 문장') + ctl(bp) + '</div><textarea data-f="btext" data-p="' + bp + '" rows="2">' + esc(bk.text) + '</textarea></div>';
          } else if (bk.type === 'tr') {
            h += '<div class="lh-nbb"><div class="lh-nbbh">전원 안내 상자' + ctl(bp) + '</div><label class="f">제목 줄<input type="text" data-f="tp" data-p="' + bp + '" value="' + esc(bk.tp) + '"></label><label class="f">오른쪽 작은 글<input type="text" data-f="em" data-p="' + bp + '" value="' + esc(bk.em) + '"></label><label class="f">설명<textarea data-f="sm" data-p="' + bp + '" rows="2">' + esc(bk.sm) + '</textarea></label><label class="f">↳ 덧붙이는 말<textarea data-f="ex" data-p="' + bp + '" rows="2" placeholder="화살표는 저절로 붙어요. 한 줄에 하나씩">' + esc(bk.ex || '') + '</textarea></label><div class="lh-row"><label class="f">버튼 글<input type="text" data-f="t" data-p="' + bp + '" value="' + esc(bk.t) + '"></label><label class="f">버튼 주소<input type="text" data-f="href" data-p="' + bp + '" value="' + esc(bk.href) + '" placeholder="https://"></label></div></div>';
          } else {
            h += '<div class="lh-nbb"><div class="lh-nbbh">기타 HTML' + ctl(bp) + '</div><textarea class="lh-src" data-f="html" data-p="' + bp + '" rows="3">' + esc(bk.html) + '</textarea></div>';
          }
        });
        h += '<div class="lh-nbadds"><button type="button" class="lh-nbadd" data-q="bit" data-p="' + si + '">＋ 항목 목록</button><button type="button" class="lh-nbadd" data-q="bnt" data-p="' + si + '">＋ 안내 문장</button><button type="button" class="lh-nbadd" data-q="bmg" data-p="' + si + '">＋ 이름 목록</button></div>';
        return h + '</section>';
      }).join('');
    }
    function at(path) { var k = String(path).split('.').map(Number), o = { sec: secs[k[0]] }; if (k.length > 1) o.bk = o.sec.blocks[k[1]]; if (k.length > 2) o.idx = k[2]; o.k = k; return o; }
    L.addEventListener('input', function (e) {
      var x = e.target, f = x.dataset.f; if (!f) return; var o = at(x.dataset.p), v = x.value;
      if (f === 'title' || f === 'sub') o.sec[f] = v;
      else if (f === 'text') o.bk.items[o.idx].text = v; else if (f === 'isub') o.bk.items[o.idx].sub = v;
      else if (f === 'g' || f === 'n' || f === 'note' || f === 'hw') o.bk.rows[o.idx][f] = v; else if (f === 'lg') o.bk.a[o.idx] = v;
      else if (f === 'btext') o.bk.text = v; else if (f === 'html') o.bk.html = v;
      else if (['tp', 'em', 'sm', 'ex', 't', 'href'].indexOf(f) > -1) o.bk[f] = v;
    });
    L.addEventListener('change', function (e) {
      var x = e.target, f = x.dataset.f; if (f === 'hl') { var r0 = at(x.dataset.p); var rr0 = r0.bk.rows[r0.idx]; rr0.hl = x.checked; if (x.checked && !rr0.hw) { var ws0 = (rr0.n || '').split(/\s+/).filter(Boolean); if (ws0.length > 1) rr0.hw = ws0[0]; } draw(); if (x.checked) { var nn = $$('.lh-nbnote', L).filter(function (i) { return i.dataset.p === x.dataset.p; })[0]; if (nn) nn.focus(); } return; } if (f !== 'tag' && f !== 'style') return; var o = at(x.dataset.p);
      if (f === 'tag') { var it = o.bk.items[o.idx]; it.tag = x.value; it.hard = x.value === '절대'; } else o.bk.style = x.value; draw();
    });
    m.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !m.contains(b)) return; var pth = b.dataset.p;
      if (b.hasAttribute('data-hw')) { var oh = at(pth); oh.bk.rows[oh.idx].hw = b.getAttribute('data-hw'); draw(); return; }
      if (b.dataset.mv || b.dataset.del) {
        var o = at(pth), k = o.k, arr, i;
        if (k.length === 1) { arr = secs; i = k[0]; } else if (k.length === 2) { arr = o.sec.blocks; i = k[1]; } else { arr = o.bk.items || o.bk.rows; i = k[2]; }
        if (b.dataset.del) { if (k.length === 1 && !confirm('「' + (secs[i].title || '이 칸') + '」 칸을 통째로 지울까요?')) return; arr.splice(i, 1); } else mv(arr, i, +b.dataset.mv);
        draw(); return;
      }
      var q = b.dataset.q; if (!q) return; var o2 = pth != null ? at(pth) : null;
      if (q === 'sec') secs.push({ attrs: 'nb-fd', title: '새 칸', sub: '', blocks: [{ type: 'it', style: 'c', items: [{ text: '', sub: '', tag: '' }] }] });
      else if (q === 'it') o2.bk.items.push({ text: '', sub: '', tag: '' });
      else if (q === 'mg') o2.bk.rows.push({ g: '', n: '' });
      else if (q === 'bit') o2.sec.blocks.push({ type: 'it', style: 'c', items: [{ text: '', sub: '', tag: '' }] });
      else if (q === 'bnt') o2.sec.blocks.push({ type: 'nt', text: '', style: '' });
      else if (q === 'bmg') o2.sec.blocks.push({ type: 'mg', rows: [{ g: '', n: '' }] });
      draw();
      if (q === 'sec') { var ss = $$('.lh-nbs', L); ss[ss.length - 1].scrollIntoView({ block: 'center' }); }
      else { var tas = $$('textarea,input[type=text]', b.closest('.lh-nbb,.lh-nbs')); }
    });
    $('.lh-ok', m).onclick = function () {
      var html = nbHtml(secs), tmp = document.createElement('div'); tmp.innerHTML = html;
      if (dets.length) { var first = dets[0]; var fr = document.createDocumentFragment(); while (tmp.firstChild) fr.appendChild(tmp.firstChild); first.parentNode.insertBefore(fr, first); dets.forEach(function (x) { x.remove(); }); }
      else { while (tmp.firstChild) ed.appendChild(tmp.firstChild); }
      m.remove(); done();
    };
    draw();
  }
  /* ===== 발췌 사이트에서 보낸 글 받기 (viper.kr/#lhx=…) =====
     관리자만. 받은 글은 정해 둔 글자 꾸밈만 남기고 다시 짜서 넣고, 발행은 직접 눌러야 해요 */
  var XK = 'lh_x';
  function xClean(h) {
    var src = new DOMParser().parseFromString('<body>' + String(h || ''), 'text/html').body, out = document.createElement('div'), INL = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's', SUP: 'sup', SUB: 'sub' }, BLK = /^(DIV|P|LI|UL|OL|BLOCKQUOTE|H[1-6]|SECTION|FIGURE|FIGCAPTION|TABLE|TBODY|TR|TD)$/;
    var OKV = { 'color': /^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%\/]+\)|[a-z]+)$/i, 'background-color': /^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%\/]+\)|[a-z]+)$/i, 'font-size': /^[\d.]+(em|%|px)$/, 'font-weight': /^(bold|normal|[1-9]\d\d)$/, 'font-style': /^italic$/, 'text-decoration-line': /^[a-z\- ]+$/ };
    var p = null;
    function line(al) { p = document.createElement('p'); if (al) p.style.textAlign = al; out.appendChild(p); return p; }
    function walk(n, to, al) {
      [].forEach.call(n.childNodes, function (c) {
        if (c.nodeType === 3) { if (!c.data) return; if (!to && !p) { if (!c.data.trim()) return; line(al); } (to || p).appendChild(document.createTextNode(c.data)); return; }
        if (c.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT|SVG|IMG|VIDEO|BUTTON)$/i.test(c.tagName)) return;
        if (c.tagName === 'BR') { (to || p || line(al)).appendChild(document.createElement('br')); return; }
        if (c.tagName === 'HR' && !to) { p = null; out.appendChild(document.createElement('hr')); return; }
        if (c.tagName === 'PRE' && !to && c.textContent.trim()) { /* 얼굴문자·AA: 모양이 안 깨지게 통째로 */
          p = null; var bk = document.createElement('div'), pr = document.createElement('pre'); bk.setAttribute('data-lh-html', '1'); pr.style.cssText = 'margin:12px 0;padding:0;border:0;background:none;white-space:pre;overflow-x:auto;text-align:center;font:13px/1.2 "MS PGothic","Hiragino Sans","Noto Sans JP",monospace;letter-spacing:0;color:#111';
          var ib = document.createElement('span'); ib.style.cssText = 'display:inline-block;text-align:left'; ib.textContent = c.textContent; pr.appendChild(ib); bk.appendChild(pr); out.appendChild(bk); return;
        }
        if (BLK.test(c.tagName) && !to) { p = null; var a = c.style.textAlign; a = /^(left|right|center|justify)$/.test(a) ? a : al; walk(c, null, a); if (!p && !c.querySelector('div,p,li,pre,hr')) line(a); p = null; return; }
        if (BLK.test(c.tagName)) { walk(c, to, al); return; }
        var host = to || p || line(al);
        if (c.hasAttribute('data-cz')) { host.appendChild(document.createTextNode('||')); walk(c, host, al); host.appendChild(document.createTextNode('||')); return; }
        var e = document.createElement(INL[c.tagName] || 'span'), k; for (k in OKV) { var v = c.style.getPropertyValue(k); if (v && OKV[k].test(v)) e.style.setProperty(k, v); }
        if (c.tagName === 'FONT' && OKV.color.test(c.getAttribute('color') || '')) e.style.color = c.getAttribute('color');
        walk(c, e, al); if (e.tagName === 'SPAN' && !e.getAttribute('style')) while (e.firstChild) host.appendChild(e.firstChild); else host.appendChild(e);
      });
    }
    walk(src, null, ''); $$('p', out).forEach(function (x) { if (!x.childNodes.length) x.innerHTML = '<br>'; });
    while (out.firstChild && !out.firstChild.textContent.trim()) out.firstChild.remove(); while (out.lastChild && !out.lastChild.textContent.trim()) out.lastChild.remove();
    return out.innerHTML;
  }
  function xGet() { try { return JSON.parse(sessionStorage.getItem(XK) || 'null'); } catch (e) { return null; } }
  function xBox() {
    var x = xGet(); if (!x) return; if (!isAdmin()) { openLogin(); return; }
    var h = xClean(x.h), tx = document.createElement('div'); tx.innerHTML = h.replace(/<\/p>/g, ' </p>'); var plain = tx.textContent.replace(/\s+/g, ' ').trim(); if (!plain) { sessionStorage.removeItem(XK); return; }
    try { sessionStorage.setItem('bl_ok', '1'); } catch (e) {} var lk = doorBox(); if (lk) lk.remove(); document.documentElement.style.overflow = ''; if (document.body) document.body.style.overflow = '';
    var d = modal('<div class="lh-bh"><b>발췌에서 온 글</b><button class="x" type="button">✕</button></div><div class="lh-bb"><p style="margin:0 0 12px;padding:11px 13px;border:1.5px solid #ddd;border-radius:10px;font-size:13px;line-height:1.7;color:#555">' + (x.t ? '<b style="color:#111">' + esc(x.t) + '</b><br>' : '') + esc(plain.slice(0, 90)) + (plain.length > 90 ? '…' : '') + '</p><button type="button" class="lh-btn r xn" style="width:100%;justify-content:center">✚ 새 글로 쓰기</button><p class="lh-tip" style="margin:16px 0 4px">이어붙일 글을 고르면 그 글 맨 끝에 붙어요</p><div class="lh-ls">불러오는 중…</div></div>');
    function go(id) { sessionStorage.removeItem(XK); d.remove(); openEditor(id, { t: x.t, h: h }); }
    $('.x', d).addEventListener('click', function () { sessionStorage.removeItem(XK); });
    $('.xn', d).onclick = function () { go(null); };
    var ls = $('.lh-ls', d);
    call('/rest/v1/posts?select=id,title,is_draft,is_notice,visibility,created_at&blog=eq.lovedental&order=is_draft.desc,updated_at.desc').then(function (v) {
      ls.innerHTML = (v || []).map(function (p) { return '<a href="#" data-id="' + p.id + '">' + (p.is_notice ? '<i class="r">공지</i>' : '') + (p.is_draft ? '<i class="r">임시저장</i>' : p.visibility === 'protected' ? '<i>보호</i>' : p.visibility === 'private' ? '<i>비공개</i>' : '') + '<span>' + esc(p.title || '(제목 없음)') + '</span><small>' + fmt(p.created_at) + '</small></a>'; }).join('') || '아직 쓴 글이 없어요';
      ls.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); go(+a.getAttribute('data-id')); };
    }).catch(function () { ls.textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; });
  }
  (function () {
    if (window.top !== window) return;
    window.addEventListener('hashchange', function () { if (/^#lhx=/.test(location.hash)) parent.__nav('reload'); });
    var m = location.hash.match(/^#lhx=([01])([\w-]+)$/);
    function boot() { if (document.readyState === 'complete') setTimeout(xBox, 350); else window.addEventListener('load', function () { setTimeout(xBox, 350); }); }
    if (!m) { if (xGet() && isAdmin()) boot(); return; }
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
    try {
      var b = atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      (m[1] === '1' ? new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : Promise.resolve(new TextDecoder().decode(u))).then(function (t) {
        var o = JSON.parse(t); sessionStorage.setItem(XK, JSON.stringify({ t: String(o.t || '').slice(0, 200), h: String(o.h || '') })); boot();
      }).catch(function () { alertBox('보낸 글을 펴지 못했어요. 발췌 사이트에서 다시 보내 주세요'); });
    } catch (e) {}
  })();
  /* ===== 홈 → 발췌 사이트로 보내기 (위의 #lhx= 와 반대 방향, 알테어 홈 rq-send.js 와 같은 모양) =====
     ① 글쓰기 도구 [❞ 발췌로]: 쓰던 글을 그대로 들고 발췌로 (저장·올리기는 안 해요)
     ② viper.kr/#lhpick: 발췌에서 [이 홈의 글 불러오기]를 누르면 와요. 관리자만, 글을 고르면 들고 돌아가요
     보내는 모양: viper.html#rqin=<1=접음|0=그대로><base64url JSON {t:제목, h:글, r:방(1 絶対常数), l:[빠진 것]}> */
  var EXU = 'https://tomycommander.github.io/viper.html', EXK = 'lh_pick';
  function exConvert(html) {
    var src = new DOMParser().parseFromString('<body>' + String(html || ''), 'text/html').body, out = document.createElement('div'), p = null, lost = {}; optRead(src);
    var INL = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's', SUP: 'sup', SUB: 'sub' }, BLK = /^(DIV|P|LI|UL|OL|BLOCKQUOTE|H[1-6]|SECTION|ARTICLE|DETAILS|SUMMARY|FIGURE|FIGCAPTION|TABLE|TBODY|THEAD|TR|TD|TH|HR|PRE)$/;
    var KEEP = ['color', 'background-color', 'font-size', 'font-weight', 'font-style', 'text-decoration-line', 'font-family'], PLAIN = /^(#000|#000000|black|rgb\(0, 0, 0\)|#fff|#ffffff|white|rgb\(255, 255, 255\)|transparent|inherit|initial)$/i;
    function miss(k) { lost[k] = (lost[k] || 0) + 1; }
    function line(al) { p = document.createElement('div'); if (al) p.style.textAlign = al; out.appendChild(p); return p; }
    function pre(t) { p = null; if (!t.trim()) return; var q = document.createElement('pre'); q.textContent = t; out.appendChild(q); }
    function img(c) {
      var u = c.getAttribute('src') || ''; if (/^\/\//.test(u)) u = 'https:' + u; if (!/^https:\/\//.test(u)) { miss('사진'); return; }
      var i = document.createElement('img'), f = c.closest('figure'); i.setAttribute('src', u);
      if (f && f.classList.contains('lh-sz')) { i.setAttribute('data-w', parseInt(f.style.getPropertyValue('--pw'), 10) || 50); if (f.classList.contains('lh-l')) i.setAttribute('data-al', 'l'); if (f.classList.contains('lh-r')) i.setAttribute('data-al', 'r'); }
      p = null; out.appendChild(i);
    }
    function card(c) { /* 꾸밈 칸: 사진 나란히는 사진만, 얼굴문자는 글자로, 나머지는 빠진 것에 적기 */
      if ($('.lh-px', c) || c.matches('.lh-px')) { $$('img', c).forEach(img); return; }
      var k = $('.lh-cd', c) || (c.matches('.lh-cd') ? c : null), kd = k && (k.className.match(/\bc-([a-z]+)/) || [])[1];
      if (kd === 'sheet' || kd === 'cut') { var kv = {}; try { kv = JSON.parse(k.getAttribute('data-v')) || {}; } catch (e) {} p = null; if (kd === 'cut' && !kv.m) { out.appendChild(document.createElement('hr')); return; } String(kv.m || '').split('\n').forEach(function (l) { if (!l.trim()) return; line(kd === 'cut' ? 'center' : '').textContent = l.trim(); }); p = null; return; }
      if (kd) miss(kd === 'am' || kd === 'song' ? '노래' : CARDS[kd] ? CARDS[kd].t : '꾸밈 칸'); else if ($('.lh-lk', c) || c.matches('.lh-lk')) miss('링크 카드'); else if ($('.lh-sms', c) || c.matches('.lh-sms')) miss('문자 대화창');
      else if (c.children.length === 1 && c.firstElementChild.tagName === 'PRE') pre(c.textContent); else if ($('video,iframe', c)) miss('영상'); else miss('HTML 조각');
    }
    function walk(n, to, al) {
      [].forEach.call(n.childNodes, function (c) {
        if (c.nodeType === 3) { if (!to && !p) { if (!c.data.trim()) return; line(al); } (to || p).appendChild(document.createTextNode(c.data.replace(/\u200b/g, ''))); return; }
        if (c.nodeType !== 1) return; var T = c.tagName;
        if (/^(SCRIPT|STYLE|TEMPLATE|BUTTON|LINK|META|NOSCRIPT)$/i.test(T) || c.matches('.container_postbtn,.another_category,.revenue_unit_wrap,.btn-toggle-moreless,.lh-hide')) return;
        if (T === 'IMG') { img(c); return; }
        if (c.hasAttribute('data-lh-html') || c.matches('.lh-px,.lh-cd,.lh-sms,.lh-lk')) { p = null; card(c); return; }
        if (/^(VIDEO|IFRAME|OBJECT|EMBED|AUDIO|SVG|CANVAS)$/i.test(T)) { miss(/^(SVG|CANVAS|OBJECT|EMBED)$/i.test(T) ? 'HTML 조각' : '영상'); return; }
        if (T === 'BR') { (to || p || line(al)).appendChild(document.createElement('br')); return; }
        if (T === 'HR') { p = null; out.appendChild(document.createElement('hr')); return; }
        if (T === 'PRE') { pre(c.textContent); return; }
        if (T === 'FIGCAPTION' && (!c.textContent.trim() || /^\s*프사\s*[:：]/.test(c.textContent))) return;
        if (BLK.test(T)) { p = null; var a = c.style.textAlign; a = /^(left|right|center|justify)$/.test(a) ? a : T === 'FIGCAPTION' ? 'center' : al; walk(c, null, a); if (!p && !c.querySelector('div,p,li,pre,hr,img,video,iframe,figure') && !c.children.length) line(a); p = null; return; }
        if (c.querySelector('img,p,div,hr')) { walk(c, to, al); return; }
        var host = to || p || line(al), e = document.createElement(INL[T] || 'span');
        KEEP.forEach(function (k) { var v = c.style.getPropertyValue(k); if (v && !(/color/.test(k) && PLAIN.test(v))) e.style.setProperty(k, v); }); if (T === 'FONT' && c.color && !PLAIN.test(c.color)) e.style.color = c.color;
        if (c.matches('.lh-spo')) e.setAttribute('data-cz', 'spoiler');
        walk(c, e, al); if (e.tagName === 'SPAN' && !e.getAttribute('style') && !e.hasAttribute('data-cz')) while (e.firstChild) host.appendChild(e.firstChild); else host.appendChild(e);
      });
    }
    walk(src, null, '');
    /* 맨 끝에 "1) 설명" 으로 모아 둔 각주는 다시 제자리로 */
    var hr = $$('hr', out).pop(), nt = {}, tail = [], ok = !!hr; for (var z = hr && hr.nextElementSibling; z; z = z.nextElementSibling) { tail.push(z); var m = z.textContent.trim().match(/^(\d+)\)\s*([\s\S]+)$/); if (m && z.tagName === 'DIV') nt[m[1]] = m[2]; else if (z.textContent.trim() || z.tagName !== 'DIV') ok = false; }
    if (ok && Object.keys(nt).length) { var sp = $$('sup', out).filter(function (x) { var q = x.textContent.trim().match(/^(\d+)\)$/); return q && nt[q[1]]; }); if (sp.length === Object.keys(nt).length) { sp.forEach(function (x) { x.setAttribute('data-fn', nt[parseInt(x.textContent, 10)]); x.textContent = '†'; }); tail.concat(hr).forEach(function (x) { x.remove(); }); } }
    $$(':scope > div', out).forEach(function (x) {
      if (!x.childNodes.length) { x.innerHTML = '<br>'; return; }
      if (x.innerHTML.indexOf('||') >= 0) x.innerHTML = x.innerHTML.replace(/\|\|((?:(?!\|\|)[\s\S])+?)\|\|/g, function (q, t) { var dep = 0, bad = false; t.replace(/<(\/?)([a-z0-9]+)[^>]*>/gi, function (w, c, g) { if (/^br$/i.test(g)) return ''; dep += c ? -1 : 1; if (dep < 0) bad = true; return ''; }); return bad || dep || !t.replace(/<[^>]*>|&nbsp;|\s/g, '') ? q : '<span data-cz="spoiler">' + t + '</span>'; });
    });
    function bl(x) { return x && x.tagName === 'DIV' && !x.textContent.trim(); }
    while (bl(out.firstChild)) out.firstChild.remove(); while (bl(out.lastChild)) out.lastChild.remove();
    return { h: out.innerHTML, l: Object.keys(lost).map(function (k) { return k + ' ' + lost[k] + '개'; }) };
  }
  function exLink(t, html) {
    var g = exConvert(html); if (!g.h) return Promise.reject(new Error('보낼 글이 없어요' + (g.l.length ? ' (못 옮기는 것: ' + g.l.join(', ') + ')' : '')));
    var raw = new TextEncoder().encode(JSON.stringify({ t: t || '', h: g.h, r: 1, l: g.l })), z = '0';
    return Promise.resolve().then(function () { return new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); }).then(function (b) { z = '1'; return new Uint8Array(b); }, function () { return raw; }).then(function (u) {
      var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
      var l = EXU + '#rqin=' + z + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); if (l.length > 60000) throw new Error('글이 너무 길어서 한 번에 못 보내요. 나눠서 보내 주세요'); return { url: l, l: g.l };
    });
  }
  function exWant() { try { return Date.now() - (+sessionStorage.getItem(EXK) || 0) < 600000; } catch (e) { return false; } }
  function exDone() { try { sessionStorage.removeItem(EXK); } catch (e) {} }
  function exPick() {
    if (!exWant()) return;
    if (!isAdmin()) { openLogin(); return; }
    /* 진짜 관리자인지 서버에 먼저 물어보고, 맞을 때만 목록을 불러와요 */
    token().then(function (t) { return t ? rpc('is_admin', {}) : false; }).catch(function () { return null; }).then(function (ok) {
      if (ok === null && isAdmin()) { alertBox('연결이 안 돼서 글 목록을 못 불러왔어요. 새로고침해 주세요'); return; }
      if (ok !== true) { setSess(null); openLogin(); return; }
      try { sessionStorage.setItem('bl_ok', '1'); } catch (e) {} var lk = doorBox(); if (lk) lk.remove(); document.documentElement.style.overflow = ''; document.body.style.overflow = '';
      var d = modal('<div class="lh-bh"><b>발췌로 가져갈 글</b><button class="x" type="button" aria-label="발췌로 돌아가기">✕</button></div><div class="lh-bb"><p class="lh-tip" style="margin:0 0 10px">고르면 발췌 사이트에 새 글로 열려요. 여기 글은 그대로 있어요</p><div class="lh-sf"><input type="search" autocomplete="off" maxlength="50" placeholder="제목으로 찾기" aria-label="제목으로 찾기" style="width:100%;height:44px;padding:0 14px;border:2px solid #111;border-radius:12px;background:#fff;color:#111;font:inherit;font-size:16px;box-sizing:border-box;-webkit-appearance:none"></div><p class="lh-msg"></p><div class="lh-ls">불러오는 중…</div></div>');
      var ls = $('.lh-ls', d), q = $('input', d), ms = $('.lh-msg', d), all = [], busy = false;
      $('.x', d).addEventListener('click', function () { exDone(); window.top.location.href = EXU; });
      function draw() {
        var k = q.value.trim().toLowerCase(), v = all.filter(function (p) { return !k || String(p.title || '').toLowerCase().indexOf(k) >= 0; });
        ls.innerHTML = v.map(function (p) { return '<a href="#" data-id="' + p.id + '">' + (p.is_notice ? '<i class="r">공지</i>' : '') + (p.is_draft ? '<i class="r">임시저장</i>' : p.visibility === 'protected' ? '<i>보호</i>' : p.visibility === 'private' ? '<i>비공개</i>' : '') + '<span>' + esc(p.title || '(제목 없음)') + '</span><small>' + fmt(p.created_at) + '</small></a>'; }).join('') || (k ? '그런 제목이 없어요' : '아직 쓴 글이 없어요');
      }
      q.oninput = draw;
      ls.onclick = function (e) {
        var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); if (busy) return; busy = true; ms.textContent = '글을 접는 중…';
        call('/rest/v1/posts?select=title,body&blog=eq.lovedental&id=eq.' + (+a.dataset.id)).then(function (v) { if (!v || !v[0]) throw new Error('글을 찾지 못했어요'); return exLink(v[0].title, v[0].body); })
          .then(function (r) { exDone(); window.top.location.href = r.url; }, function (x) { busy = false; ms.textContent = x && /요/.test(x.message || '') ? x.message : '글을 불러오지 못했어요'; });
      };
      call('/rest/v1/posts?select=id,title,is_draft,is_notice,visibility,created_at&blog=eq.lovedental&order=is_draft.desc,updated_at.desc').then(function (v) { all = v || []; draw(); }).catch(function () { ls.textContent = '글 목록을 불러오지 못했어요. 새로고침해 주세요'; });
    });
  }
  (function () {
    if (window.top !== window) return;
    window.addEventListener('hashchange', function () { if (location.hash === '#lhpick') parent.__nav('reload'); });
    if (location.hash === '#lhpick') { try { sessionStorage.setItem(EXK, String(Date.now())); history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
    if (exWant()) { if (document.readyState === 'complete') setTimeout(exPick, 350); else window.addEventListener('load', function () { setTimeout(exPick, 350); }); }
  })();
  (function () { var s = document.createElement('style'), A = '.article-content', V = '#1f2d6e', M = '#e2364a'; s.textContent =
    /* 보완: 모니터 이름 색, 약봉투 이름표 색, 기록지 제목 한 줄 */
    A + '.th9.lg .lg-d.lg-vp .lg-nm{color:#8db2ff!important}' + A + '.th9.lg .lg-d.lg-mj .lg-nm{color:#ff7f90!important}' +
    A + '.th6.lg .lg-d.lg-vp .lg-nm{border-color:' + V + '!important;color:' + V + '!important}' + A + '.th6.lg .lg-d.lg-vp .lg-nm::before{background:' + V + '!important}' + A + '.th6.lg .lg-d.lg-mj .lg-nm{border-color:' + M + '!important;color:' + M + '!important}' + A + '.th6.lg .lg-d.lg-mj .lg-nm::before{background:' + M + '!important}' +
    A + '.lg.lg-box.lg2:before{content:"SCRIPT · LOVE DENTAL #0413"!important}' + A + '.lg.lg-box.lg2:before,' + A + '.lg.lg-box.lg3:before,' + A + ' .bag-s,' + A + ' .rx2-top small,' + A + ' .lh-rclh *{white-space:nowrap}' +
    '@media(max-width:480px){' + A + '.lg.lg-box.lg3:before{letter-spacing:.2px;font-size:10.5px}' + A + '.lg.lg-box.lg2:before{letter-spacing:1.4px}' + A + ' .bag-s,' + A + ' .rx2-top small{letter-spacing:.6px!important}}' +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { return 'html.lh-z' + i + ' ' + A; }).map(function (z) { return z + '.lg.lg-box.lg3:not(.lh-rcl):before{content:"✚ 진료 대화 기록지"!important}' + z + '.lg.lg-box.lg2:before{content:"SCRIPT · #0413"!important}' + z + ' .lh-rclh i{display:none}' + z + ' .bag-s,' + z + ' .rx2-top small{white-space:normal}'; }).join('') +
    /* 속마음 차트 */
    A + '.lh-ih{padding:0!important;border:1.5px solid #222!important;border-radius:0!important;background:#fff!important;color:#222}' + A + '.lh-ih>*{margin:0!important}.lh-ih .ih-hd{position:relative;padding:14px 14px 0}.lh-ih .ih-hd>b{display:block;font-size:19px;font-weight:900;letter-spacing:.16em}.lh-ih .ih-hd dl{display:flex;flex-wrap:wrap;margin:10px -14px 0;border-top:1.5px solid #222;border-bottom:1.5px solid #222;font-size:12.5px;line-height:1.5}.lh-ih .ih-hd dt{padding:6px 0 6px 12px;color:#777}.lh-ih .ih-hd dd{margin:0;padding:6px 12px 6px 7px;font-weight:700;border-right:1px solid #ccc}.lh-ih .ih-hd dd:last-child{border:0;flex:1}' +
    '.lh-ih>.lg-d{display:block!important;position:relative;padding:10px 14px!important;border:0!important;border-bottom:1px solid #ddd!important}.lh-ih>.lg-d .lg-b{display:grid!important;grid-template-columns:52px 1fr;gap:8px;align-items:baseline}.lh-ih .lg-av{display:none!important}.lh-ih .lg-nm{font-size:12.5px;font-weight:800;color:#222}.lh-ih .lg-tx{font-size:14.5px;line-height:1.75}.lh-ih>.lg-n{position:relative;padding:10px 14px!important;border-bottom:1px solid #ddd!important;font-size:13.5px;line-height:1.75;color:#666}.lh-ih>p,.lh-ih>.lg-t,.lh-ih>figure{padding:10px 14px!important;border-bottom:1px solid #ddd}.lh-ih>.ih-h:not(.ih-hd){padding-right:52px!important}.lh-ih>.ih-h.ih-h2:not(.ih-hd){padding-right:90px!important}.lh-ih .ih-bs{position:absolute;right:8px;top:6px;display:flex;gap:2px}.lh-ih>[data-lh-html]{padding:2px 12px!important}' +
    '.lh-ih .ih-b{all:unset;box-sizing:border-box;width:38px;height:34px;display:grid;place-items:center;cursor:pointer;color:' + M + ';-webkit-tap-highlight-color:transparent}.lh-ih .ih-b.vp{color:' + V + '}.lh-ih .ih-b.xx{color:#555}.lh-ih .ih-b svg{width:20px;height:20px;fill:currentColor;transform:rotate(5deg);transition:transform .2s}.lh-ih .ih-b.on svg{transform:rotate(-8deg) scale(1.15)}.lh-ih .ih-b:focus-visible{outline:2px solid currentColor}.lh-ih .ih-n{padding:12px 16px 10px!important;background:#fdeef0;color:#b3182f;font:23px/1.4 "Nanum Pen Script",cursive;border-bottom:1px solid #ddd;animation:ihIn .28s ease-out}.lh-ih .ih-n.vp{background:#edf0fa;color:' + V + '}.lh-ih .ih-n.xx{background:#f3f3f3;color:#333}.lh-ih .ih-n[hidden]{display:none}.lh-ih .ih-n i{display:block;text-align:right;font-style:normal;font-size:18px;opacity:.75}@keyframes ihIn{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}.lh-ih .ih-ft{padding:9px 14px!important;font-size:12px!important;color:#777;border:0!important;text-align:right}.lh-ih .ih-n+.ih-ft{border:0}' +
    /* 음성 기록 */
    A + '.lh-vr{padding:0!important;border:0!important;background:none!important;color:#111}' + A + '.lh-vr .vr-hd{margin:0 0 8px;padding:0 0 12px;border-bottom:2px solid #111}.lh-vr .vr-hd .rc{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:800;color:' + M + '}.lh-vr .vr-hd .rc:before{content:"";width:9px;height:9px;border-radius:50%;background:' + M + '}.lh-vr .vr-hd b{display:block;font-size:19px;font-weight:900;line-height:1.4;overflow-wrap:anywhere}.lh-vr .vr-hd small{display:flex;justify-content:space-between;font-size:13px;color:#666;font-variant-numeric:tabular-nums}' +
    '.lh-vr>.lg-d{display:block!important;margin:0!important;padding:13px 0!important;border:0!important}.lh-vr .lg-b{display:block!important}.lh-vr .lg-av{display:none!important}.lh-vr .lg-nm{display:block;font-size:13px;font-weight:900;color:#444}.lh-vr .lg-vp .lg-nm{color:' + V + '!important}.lh-vr .lg-mj .lg-nm{color:' + M + '!important}.lh-vr .lg-d{--c:#444}.lh-vr .lg-vp{--c:' + V + '}.lh-vr .lg-mj{--c:' + M + '}.lh-vr .vr-r{display:flex;align-items:center;gap:10px;margin:5px 0 4px}.lh-vr .vr-p{all:unset;flex:none;width:40px;height:40px;border-radius:50%;background:var(--c);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}.lh-vr .vr-p:focus-visible{outline:2px solid #111;outline-offset:2px}.lh-vr .vr-p svg{width:18px;height:18px;fill:#fff}.lh-vr .vr-p .b,.lh-vr .on .vr-p .a{display:none}.lh-vr .on .vr-p .b{display:block}' +
    '.lh-vr .vr-w{position:relative;flex:1;min-width:0;height:30px}.lh-vr .vr-w svg{position:absolute;inset:0;width:100%;height:100%;fill:var(--c);opacity:.32}.lh-vr .vr-w .f{position:absolute;inset:0;clip-path:inset(0 100% 0 0)}.lh-vr .vr-w .f svg{opacity:1}.lh-vr .on .vr-w .f{animation:vrGo var(--s) linear forwards}@keyframes vrGo{to{clip-path:inset(0)}}.lh-vr time{flex:none;font-size:12px;color:#777;font-variant-numeric:tabular-nums}.lh-vr .lg-tx{font-size:14.5px;line-height:1.75}.lh-vr>.lg-n{display:flex;gap:12px;margin:0!important;padding:9px 0!important;font-size:13.5px;line-height:1.75;color:#666;border:0!important}.lh-vr>.lg-n time{line-height:2}.lh-vr>.lg-n span{flex:1}' +
    /* 글 글꼴 · 장면 전환 · 색지 */
    A + '.lh-ff p,' + A + '.lh-ff .lg-tx,' + A + '.lh-ff .lg-n,' + A + '.lh-ff .lg-t,' + A + '.lh-ff blockquote{font-family:var(--ff),sans-serif!important}' +
    /* 가방만 있는 글: 기록지 틀 없이 흰 바탕, 패드·컴은 화면 폭을 다 써서 양옆에 붙게 */
    '.article-content.lh-bagonly.lg3:not(#_){border:0!important;border-radius:0!important;padding:0!important;margin-left:0!important;margin-right:0!important;background:#fff!important;box-shadow:none!important;color:#111!important}.article-content.lh-bagonly.lg3:not(#_):before,.article-content.lh-bagonly.lg3:not(#_):after{display:none!important;content:none!important}.article-content.lh-bagonly:not(#_)>[data-lh-k=bag]{margin:12px 0!important;padding:0!important}' +
    '@media(min-width:700px){.grid:has(>.main .lh-bagonly):not(#_){grid-template-columns:minmax(0,1fr)!important}.grid:has(>.main .lh-bagonly)>.main{order:-1}.lh-bagonly .lhbag .bs{gap:14px}}' +
    '.lh-cd.c-cut,.lh-cd.c-sheet,.lh-cd.c-bag{max-width:none;color:inherit}.c-bag .bgp{text-align:center}.c-bag .bgp b,.c-bag .bgp small{display:block}.c-bag .bgp span{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}.c-bag .bgp img{display:block;width:100%;margin:0}.c-bag .bgp small{opacity:.6;font-size:12.5px}.c-cut .cu{display:flex;align-items:center;gap:12px;padding:20px 0;color:' + M + '}.c-cut .cu svg{flex:1;min-width:0;height:34px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.c-cut .cu b{flex:none;max-width:62%;font-size:14px;font-weight:800;text-align:center;overflow-wrap:anywhere}.c-cut .cu.k{justify-content:center;min-height:92px;padding:14px;box-sizing:border-box;background:#000;color:#fff}.lg.lg-box.lg3 [data-lh-html] .c-cut .cu:not(.k){padding:18px 12px}' +
    '.c-sheet .shp{padding:12px 14px;border:1.5px dashed #888;font-size:14px}.c-sheet .shp>small{display:block;font-weight:800;color:' + M + '}.c-sheet .shp .l{margin:3px 0}.c-sheet .shp .l b{margin-right:8px}.c-sheet .shp .l.n{color:#777}' +
    /* 글 표지 */
    '.lh-cvd>.h2,.lh-cvd>.stamp,.lh-cvd>.rec,.lh-cvd>.stk{display:none!important}.lh-cover{position:relative;overflow:hidden;border-radius:inherit;border-bottom-left-radius:0;border-bottom-right-radius:0;background:#111}.lh-cover img{display:block;width:100%;aspect-ratio:var(--r);max-height:72vh;object-fit:cover;object-position:50% var(--y)}.lh-cover h1{margin:4px 0 0!important;font-size:clamp(25px,6.6vw,38px)!important;font-weight:900!important;line-height:1.28!important;letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;color:inherit!important;text-wrap:balance}.lh-cover p{margin:8px 0 0!important;font-size:15px;line-height:1.6}.lh-cover small{font-size:13px;white-space:pre}.lh-cover.s-o>div{position:absolute;left:0;right:0;bottom:0;padding:90px 20px 20px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.72))}.lh-cover.s-b{background:none}.lh-cover.s-b>div{padding:18px 18px 16px;margin:0;color:#111;border-bottom:2px solid #111}.lh-cover.s-b small{color:#666}' +
    /* 글쓰기 칸 */
    '.lh-ops{display:flex;gap:8px;margin-top:-2px}.lh-ops button{all:unset;box-sizing:border-box;flex:1;min-height:42px;padding:0 12px;border:2px solid #111;border-radius:10px;font-size:14px;font-weight:800;text-align:center;cursor:pointer;background:#fff;color:#111}.lh-ops button.on{color:' + M + ';border-color:' + M + '}.lh-ops button[hidden],.lh-nmr [data-in][hidden]{display:none!important}.lh-ops button:focus-visible{outline:2px solid ' + M + ';outline-offset:2px}.lh-my{display:flex;flex-wrap:wrap;gap:8px}.lh-my>span{display:inline-flex;border:2px solid #111;border-radius:10px;overflow:hidden}.lh-my button{all:unset;box-sizing:border-box;min-height:38px;padding:0 13px;font-size:14px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center}.lh-my .z{padding:0 11px;border-left:1.5px solid #ddd;color:#888}.lh-my .sv{border:2px dashed #111;border-radius:10px}.lh-cvp{position:relative;overflow:hidden;border-radius:10px}.lh-cvp .lh-cover{margin:0!important}.lh-cvp .lh-cover img{max-height:300px}.lh-cvp .lh-cover h1{font-size:23px!important}.lh-shv{border:1px solid #ddd;padding:0 10px;max-height:300px;overflow:auto}' +
    '@media(prefers-reduced-motion:reduce){.lh-ih .ih-n{animation:none}}'; (document.head || document.documentElement).appendChild(s); })();
  function openEditor(id, add) { /* add: 발췌에서 온 글 {t, h} */
    var cats = categories();
    var d = modal('<div class="lh-bh"><b>' + (id ? '진료 기록 고치기' : '새 진료 기록') + '</b><span>NEW CHART</span><button class="lh-help" type="button">? 설명서</button><button class="x" type="button">✕</button></div>' +
      '<div class="lh-bb">' +
      '<label class="f">제목<input type="text" class="e-title" maxlength="200"></label>' +
      '<div class="lh-row"><label class="f">진료과 (카테고리)<select class="e-cat"><option value="">없음</option>' + cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c.split('/').map(catN).join(' › ')) + '</option>'; }).join('') + '</select></label>' +
      '<label class="f">공개 설정<div class="lh-seg e-vis"><button type="button" data-v="public" class="on">공개</button><button type="button" data-v="protected">보호</button><button type="button" data-v="private">비공개</button></div></label></div>' +
      '<div class="lh-row e-pwrow" style="display:none"><label class="f">글 비밀번호<input type="text" class="e-pw" placeholder="새 비밀번호" autocomplete="off"></label><label class="f">힌트<input type="text" class="e-hint" placeholder="예: 계정 생일"></label></div>' +
      '<label class="f">글 스킨<button type="button" class="lh-skb"><b></b><span>고르기</span></button></label><div class="lh-ops"><button type="button" data-op="hd" hidden></button><button type="button" data-op="cv"></button><button type="button" data-op="tt"></button><input type="hidden" class="e-opt"></div>' +
      '<label class="f">태그 <small style="font-weight:700;letter-spacing:0">쉼표로 나눠요</small><input type="text" class="e-tg" placeholder="예: 크리스마스, 로그"><input type="hidden" class="e-tags"></label>' +
      '<label class="lh-chk"><input type="checkbox" class="e-notice"> 공지로 올리기</label>' +
      '<div class="lh-tools"><div class="lh-tg"><button type="button" data-g="t" class="on">글자</button><button type="button" data-g="p">문단</button><button type="button" data-g="i">넣기</button><button type="button" data-g="d">꾸밈</button></div><span class="lh-tsp"></span><button type="button" data-c="undo" title="되돌리기">↶</button><button type="button" data-c="redo" title="다시하기">↷</button><button type="button" data-c="part" class="lh-srcb lh-partb" title="고른 부분만 코드로">‹/›</button><button type="button" data-c="src" class="lh-srcb" title="HTML로 통째로 보기">HTML</button></div>' +
      '<div class="lh-tools lh-tr">' +
        '<button type="button" data-c="bold" data-tg="t"><b>B</b></button><button type="button" data-c="underline" data-tg="t"><u>U</u></button><button type="button" data-c="strikeThrough" data-tg="t"><s>S</s></button>' +
        '<button type="button" data-pop="color" data-tg="t" class="lh-cvb"><span>A</span><i class="lh-cv" id="lhCvA" style="background:#e2364a"></i></button>' +
        '<button type="button" data-pop="hl" data-tg="t" class="lh-cvb" title="형광펜"><span>형광</span><i class="lh-cv" id="lhCvH" style="background:#f3d27a"></i></button>' +
        '<button type="button" data-pop="size" data-tg="t">가 크기</button><button type="button" data-pop="font" data-tg="t">글꼴</button><button type="button" data-c="spo" data-tg="t">숨김</button><button type="button" data-c="clear" data-tg="t">지우개</button>' +
        '<button type="button" data-pop="align" data-tg="p">≡ 정렬</button><button type="button" data-c="h3" data-tg="p">제목</button><button type="button" data-c="quote" data-tg="p">❝ 인용</button><button type="button" data-c="fold" data-tg="p">▾ 접은글</button><button type="button" data-c="hr" data-tg="p">— 구분선</button><button type="button" data-c="act" data-tg="p">*지문*</button>' +
        '<button type="button" data-c="img" data-tg="i">📷 사진</button><button type="button" data-c="pics" data-tg="i">사진 나란히</button><button type="button" data-c="asc" data-tg="i">✦ 아스키</button><button type="button" data-c="vid" data-tg="i">▶ 영상</button><button type="button" data-c="exc" data-tg="i">❞ 발췌로</button><button type="button" data-c="sheet" data-tg="d">색지</button><button type="button" data-c="bag" data-tg="d">가방 속</button><button type="button" data-c="k:cut" data-tg="d">장면 전환</button><button type="button" data-c="sms" data-tg="d">문자 대화창</button><button type="button" data-c="k:call" data-tg="d">통화 화면</button><button type="button" data-c="k:pick" data-tg="d">선택지</button><button type="button" data-c="k:song" data-tg="d">플리 노래</button><button type="button" data-c="am" data-tg="d">노래 링크</button><button type="button" data-c="link" data-tg="d">링크 카드</button><button type="button" data-pop="kao" data-tg="i">( ˘ω˘ ) 얼굴문자</button><button type="button" data-c="hb" data-tg="i">‹/› HTML 조각</button><button type="button" data-c="nb" data-tg="i">📋 공지 칸</button>' +
      '</div><div class="lh-pop" hidden></div><button type="button" class="lh-nbbar" hidden>📋 <b>공지 칸 편집</b><small>항목 추가 · 삭제 · 순서 바꾸기</small><i>→</i></button><p class="lh-tip">사진 아래 칸에 설명을 쓸 수 있어요. 로그 글에서 설명을 <b>프사: 이름</b>으로 쓰면 그 사람 프사가 돼요.</p>' +
      '<input type="file" accept="image/*" multiple class="e-file" hidden><input type="file" accept="video/*" class="e-vfile" hidden>' +
      '<div class="lh-tools lh-nmr"><button type="button" data-nm="미나진" class="mj">미나진:</button><button type="button" data-nm="바이퍼" class="vp">바이퍼:</button><button type="button" data-nm="minajin" class="mj">minajin:</button><button type="button" data-nm="viper" class="vp">viper:</button><button type="button" data-nm="*">*지문*</button><button type="button" data-in="미나진" class="mj" hidden>미나진 속마음</button><button type="button" data-in="바이퍼" class="vp" hidden>바이퍼 속마음</button><button type="button" data-pop="rep" class="rp">⇄ 단어 치환</button><span class="lh-tsp"></span><button type="button" data-nm="alt" class="al" title="엔터를 치면 상대 이름이 저절로 나와요">↵ 번갈아</button></div>' +
      '<div class="lh-ed" contenteditable="true"></div><textarea class="lh-src" hidden spellcheck="false" autocapitalize="off" autocorrect="off"></textarea><p class="lh-msg"></p></div>' +
      '<div class="lh-bf">' + (id ? '<button type="button" class="lh-btn e-del" style="margin-right:auto">삭제</button>' : '') + '<button type="button" class="lh-btn e-pv">미리보기</button><button type="button" class="lh-btn e-draft">임시저장</button><button type="button" class="lh-btn e-sch">예약</button><button type="button" class="lh-btn r e-pub">발행</button></div>');
    $('.lh-help', d).onclick = openGuide;
    var ed = $('.lh-ed', d), msg = $('.lh-msg', d), vis = 'public', hadPw = false, cur = null;
    function setVis(v) { vis = v; $$('.e-vis button', d).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === v); }); $('.e-pwrow', d).style.display = v === 'protected' ? '' : 'none'; }
    /* 글 스킨은 눌러서 고르고, 저장은 예전처럼 태그로 (.e-tags = 스킨 + 태그) */
    var SKA = { '차트': '차트지', '병상카드': '팔찌', '간호일지': '일지', '다이어리': '일지', '심박모니터': '모니터', '심박 모니터': '모니터', '수액': '수액팩', '링거': '수액팩', '대화기록지': '기록지', '편지지': '소설', '흰기록지': '하얀기록지', '흰 기록지': '하얀기록지', '하얀 기록지': '하얀기록지', '속마음차트': '속마음', '속마음 차트': '속마음', '음성 기록': '음성기록', '신년 리본': '신년리본', '신년': '신년리본', '신년 리본 세로': '신년리본세로', '신년세로': '신년리본세로', '절대상수': '큰글자', '큰 글자': '큰글자' };
    var SKP = ['차트지', '팔찌', '일지', '약봉투', '영수증', '처방전', '모니터', '수액팩'], SKL = ['하얀기록지', '속마음', '음성기록', '대본', '기록지', '소설', '큰글자', '신년리본', '신년리본세로'];
    function tagSplit(v) { var o = { p: '', l: '', t: [] }; String(v || '').split(/[,，]/).forEach(function (x) { x = x.replace(/^\s*#+/, '').trim(); if (!x) return; var k = SKA[x] || x; if (NYX && /^신년리본/.test(k)) return; if (SKP.indexOf(k) >= 0) o.p = o.p || k; else if (SKL.indexOf(k) >= 0) o.l = o.l || k; else o.t.push(x); }); if (o.p && /^(하얀기록지|속마음|음성기록|큰글자|신년리본|신년리본세로)$/.test(o.l)) o.l = ''; return o; }
    function tagJoin(o) { return [o.p, o.l].concat(o.t).filter(Boolean).join(', '); }
    function tagUI() { var o = tagSplit($('.e-tags', d).value); $('.e-tg', d).value = o.t.join(', '); $('.lh-skb b', d).textContent = !o.p && !o.l ? '기본' : [o.p, o.l && (o.p ? '대사는 ' + o.l : o.l)].filter(Boolean).join(' · '); }
    $('.e-tg', d).oninput = function () { var o = tagSplit($('.e-tags', d).value), n = tagSplit(this.value); o.t = n.t; if (n.p) o.p = n.p; if (n.l) o.l = n.l; $('.e-tags', d).value = tagJoin(o); };
    $('.e-tg', d).onchange = function () { tagUI(); optUI(); }; tagUI();
    /* ---------- 글 전체 설정: 머리말 · 글꼴 · 표지 (글 맨 앞 안 보이는 칸에 같이 저장) ---------- */
    function optGet() { try { return JSON.parse($('.e-opt', d).value) || {}; } catch (e) { return {}; } }
    function optSet(o, quiet) { $('.e-opt', d).value = JSON.stringify(o); optUI(); if (!quiet) asTouch(); }
    function skNow() { var o = tagSplit($('.e-tags', d).value); return o.p || o.l; }
    function optUI() {
      var o = optGet(), k = skNow(), h = $('[data-op=hd]', d), c = $('[data-op=cv]', d), n = $('.e-notice', d).checked || /prompt|프롬프트/i.test($('.e-cat', d).value);
      h.hidden = n || !HDF[k]; h.classList.toggle('on', !!(o.hd && o.hd[k])); h.textContent = o.hd && o.hd[k] ? '머리말 적음 ✓' : '머리말 적기'; c.hidden = n; c.classList.toggle('on', !!o.cv); c.textContent = o.cv ? '글 표지 있음 ✓' : '글 표지 넣기'; var tb = $('[data-op=tt]', d); tb.classList.toggle('on', !!o.tt); tb.textContent = o.tt ? '제목 글씨 ' + (o.tt.s || 100) + '% ✓' : '제목 글씨'; $('.lh-ops', d).hidden = n;
      $$('.lh-nmr [data-in]', d).forEach(function (b) { b.hidden = k !== '속마음'; });
    }
    function hdBox() {
      var k = skNow(), F = HDF[k], o = optGet(), v = (o.hd || {})[k] || {}; if (!F) return;
      var m = modal('<div class="lh-bh"><b>' + k + ' 머리말</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><p class="lh-tip" style="margin:0">비워 두면 흐린 글자 그대로 나와요.</p>' + F.map(function (f, i) { return '<label class="f">' + esc(f[0]) + '<input type="text" maxlength="80" data-h="' + i + '" placeholder="' + esc(f[1]) + '" value="' + esc(v[i] || '') + '"></label>'; }).join('') + '</div><div class="lh-bf"><button class="lh-btn hz" type="button" style="margin-right:auto">다 비우기</button><button class="lh-btn r hk" type="button">이걸로 하기</button></div>', 'sm');
      $('.hz', m).onclick = function () { $$('[data-h]', m).forEach(function (x) { x.value = ''; }); };
      $('.hk', m).onclick = function () { var n = {}; $$('[data-h]', m).forEach(function (x) { if (x.value.trim()) n[x.dataset.h] = x.value.trim(); }); o = optGet(); o.hd = o.hd || {}; if (Object.keys(n).length) o.hd[k] = n; else delete o.hd[k]; optSet(o); m.remove(); };
    }
    function ttBox() {
      var v = optGet().tt || {}, sz = v.s || 100, w = v.w || '굵게', ff = v.f || '';
      var m = modal('<div class="lh-bh"><b>제목 글씨</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><div class="lh-ttp" aria-hidden="true"></div><label class="f">크기 <b class="tn"></b><div class="lh-tts"><button type="button" data-d="-5" aria-label="제목 작게">−</button><input type="range" min="40" max="160" step="5" aria-label="제목 크기"><button type="button" data-d="5" aria-label="제목 크게">＋</button></div></label><label class="f">굵기<div class="lh-seg ttw">' + ['얇게', '보통', '굵게'].map(function (x) { return '<button type="button" data-o="' + x + '">' + x + '</button>'; }).join('') + '</div></label><label class="f">글꼴<select class="ttf"><option value="">원래 글꼴</option>' + GFONTS.map(function (x) { return '<option value="' + x + '">' + x + '</option>'; }).join('') + '</select></label></div><div class="lh-bf"><button class="lh-btn ttz" type="button" style="margin-right:auto">처음대로</button><button class="lh-btn r ttk" type="button">이걸로 하기</button></div>', 'sm'), p = $('.lh-ttp', m), R = $('input[type=range]', m);
      p.textContent = $('.e-title', d).value.trim() || '제목은 이렇게 보여요';
      function draw() { R.value = sz; $('.tn', m).textContent = sz + '%'; $$('.ttw button', m).forEach(function (b) { b.classList.toggle('on', b.dataset.o === w); }); $('.ttf', m).value = ff; if (ff) loadFonts([ff]); p.style.cssText = 'font-size:' + 34 * sz / 100 + 'px;font-weight:' + ({ '얇게': 400, '보통': 700 }[w] || 900) + (ff ? ';font-family:"' + ff + '",sans-serif' : ''); }
      R.oninput = function () { sz = +R.value; draw(); };
      m.addEventListener('click', function (e) { var b = e.target.closest('[data-d],.ttw [data-o]'); if (!b) return; e.preventDefault(); if (b.dataset.d) sz = Math.max(40, Math.min(160, sz + +b.dataset.d)); else w = b.dataset.o; draw(); });
      $('.ttf', m).onchange = function () { ff = this.value; draw(); };
      $('.ttz', m).onclick = function () { sz = 100; w = '굵게'; ff = ''; draw(); };
      $('.ttk', m).onclick = function () { var n = optGet(), t = {}; if (sz !== 100) t.s = sz; if (w !== '굵게') t.w = w; if (ff) t.f = ff; if (Object.keys(t).length) n.tt = t; else delete n.tt; optSet(n); m.remove(); };
      draw();
    }
    function cvBox() {
      var o = optGet(), v = JSON.parse(JSON.stringify(o.cv || { s: '사진 위', y: '가운데' })), busy = false;
      function sg(k, a) { return '<div class="lh-seg" data-k="' + k + '">' + a.map(function (x) { return '<button type="button" data-o="' + x + '">' + x + '</button>'; }).join('') + '</div>'; }
      var m = modal('<div class="lh-bh"><b>글 표지</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><div class="lh-cvp"></div><button type="button" class="lh-btn cvf" style="width:100%;justify-content:center">사진 고르기</button><input type="file" accept="image/*" hidden><div class="cvo"><label class="f">제목 자리' + sg('s', ['사진 위', '아래']) + '</label><label class="f">사진에서 보일 곳' + sg('y', ['위', '가운데', '아래']) + '</label></div><label class="f">제목 밑에 한 줄 (안 써도 돼요)<input type="text" class="cvt" maxlength="80"></label><p class="lh-msg km"></p></div><div class="lh-bf">' + (o.cv ? '<button class="lh-btn cvx" type="button" style="margin-right:auto">표지 빼기</button>' : '') + '<button class="lh-btn r cvk" type="button">이걸로 하기</button></div>', 'sm'), km = $('.km', m);
      function draw() { $$('.lh-seg button', m).forEach(function (b) { b.classList.toggle('on', v[b.parentNode.dataset.k] === b.dataset.o); }); $('.cvo', m).hidden = !v.u; $('.cvf', m).textContent = v.u ? '다른 사진 고르기' : '사진 고르기'; optCover($('.lh-cvp', m), { title: $('.e-title', d).value.trim() || '제목', created_at: cur ? cur.created_at : new Date().toISOString(), category: $('.e-cat', d).value }, v); }
      $('.cvt', m).value = v.t || ''; draw(); $('.cvt', m).oninput = function () { v.t = this.value.trim(); draw(); };
      m.addEventListener('click', function (e) { var b = e.target.closest('.lh-seg [data-o]'); if (b) { v[b.parentNode.dataset.k] = b.dataset.o; draw(); } });
      $('.cvf', m).onclick = function () { if (!busy) $('input[type=file]', m).click(); };
      $('input[type=file]', m).onchange = function () { var f = this.files[0]; this.value = ''; if (!f) return; busy = true; km.textContent = '사진 올리는 중…'; upload(f).then(function (u) { var i = new Image(); i.onload = i.onerror = function () { v.u = u; v.w = i.naturalWidth || 0; v.h = i.naturalHeight || 0; busy = false; km.textContent = ''; draw(); }; i.src = u; }).catch(function () { busy = false; km.textContent = '사진을 올리지 못했어요. 다시 해 주세요'; }); };
      $('.cvk', m).onclick = function () { if (busy) { km.textContent = '사진이 다 올라갈 때까지 기다려 주세요'; return; } if (!v.u) { km.textContent = '사진을 먼저 골라 주세요'; return; } var n = optGet(); n.cv = v; optSet(n); m.remove(); };
      var x = $('.cvx', m); if (x) x.onclick = function () { var n = optGet(); delete n.cv; optSet(n); m.remove(); };
    }
    $('.lh-ops', d).onclick = function (e) { var b = e.target.closest('[data-op]'); if (b) (b.dataset.op === 'hd' ? hdBox : b.dataset.op === 'tt' ? ttBox : cvBox)(); };
    $('.e-notice', d).addEventListener('change', optUI); $('.e-cat', d).addEventListener('change', optUI); optUI();
    /* 내 스킨: 로그인한 계정에 저장해서 아이폰·아이패드에서 같이 써요 */
    function myGet() { return call('/auth/v1/user').then(function (u) { var L = u && u.user_metadata && u.user_metadata.lh_skins; return Array.isArray(L) ? L : []; }); }
    function myPut(L) { return call('/auth/v1/user', { method: 'PUT', body: { data: { lh_skins: L } } }); }
    /* 색지 */
    function sheetBox(blk) {
      var old = {}, w = blk && $('.lh-cd', blk); if (w) try { old = JSON.parse(w.getAttribute('data-v')) || {}; } catch (e) {}
      var pick = '', keep = null; if (!blk) { var s0 = sel; if (s0 && !s0.collapsed && ed.contains(s0.commonAncestorContainer)) { keep = s0.cloneRange(); var bx = document.createElement('div'); bx.appendChild(s0.cloneContents()); $$('[data-lh-html],figure', bx).forEach(function (x) { x.remove(); }); $$('br', bx).forEach(function (x) { x.replaceWith('\n'); }); $$('p,div', bx).forEach(function (x) { x.append('\n'); }); pick = bx.textContent.replace(/\n{2,}/g, '\n').trim(); if (!pick) keep = null; } }
      var ops = ['일지', '소설', '대본', '하얀기록지', '기본 기록지', '속마음', '음성기록', '차트지', '모니터', '처방전', '약봉투', '영수증', '팔찌', '수액팩'], cs = old.s || '일지';
      var m = kBox('색지', '<p class="lh-tip">이 부분만 다른 스킨으로 나와요. ' + (keep ? '고른 줄을 가져왔어요. 넣으면 원래 줄은 색지로 바뀌어요.' : '글에서 줄을 먼저 고르고 누르면 그 줄이 들어와요.') + '</p><label class="f">스킨<select class="shs">' + ops.map(function (x) { return '<option' + (x === cs ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label><label class="f">내용<textarea class="lh-ta shm" style="min-height:150px;font-size:16px" placeholder="*3년 전, 겨울.*&#10;미나진: 처음 뵙겠습니다.&#10;바이퍼: …그래."></textarea></label><label class="f">종이에 찍힐 제목 (안 써도 돼요)<input type="text" class="sht" maxlength="60"></label><div class="lh-shv"></div>', blk), tm = null;
      $('.shm', m).value = blk ? old.m || '' : pick; $('.sht', m).value = old.t || '';
      function val() { return { s: $('.shs', m).value, m: $('.shm', m).value.trim(), t: $('.sht', m).value.trim() }; }
      function show() { var v = val(), b = $('.lh-shv', m); b.hidden = !v.m; if (v.m) { b.innerHTML = '<div></div>'; sheetDraw(b.firstChild, v); } }
      m.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(show, 350); }); show();
      $('.kok', m).onclick = function () {
        var v = val(); if (!v.m) { $('.km', m).textContent = '내용을 적어 주세요'; return; }
        var code = '<div class="lh-cd c-sheet" data-v="' + esc(JSON.stringify(v)) + '">' + CARDS.sheet.h(v) + '</div>';
        if (keep) { m.remove(); record(); var a = keep.startContainer, z = keep.endContainer; while (a.parentNode !== ed && a !== ed) a = a.parentNode; while (z.parentNode !== ed && z !== ed) z = z.parentNode; if (a === ed || z === ed) { restore(); putBlk(code, 'sheet'); return; }
          keep.deleteContents(); var e2 = document.createElement('p'); e2.innerHTML = '<br>'; a.after(e2); if (z !== a && !z.textContent.trim() && !$('img,[data-lh-html]', z)) z.remove(); if (!a.textContent.trim() && !$('img,[data-lh-html]', a)) a.remove(); ed.focus(); var r = document.createRange(); r.setStart(e2, 0); r.collapse(true); sel = r; restore(); putBlk(code, 'sheet'); return; }
        kPut(m, blk, 'sheet', code);
      };
    }

    $('.lh-skb', d).onclick = function () { skinBox(); };
    function skinBox() {
      if ($('.e-notice', d).checked || /prompt|프롬프트/i.test($('.e-cat', d).value)) { alertBox('공지랑 프롬프트 글에는 스킨이 안 들어가요'); return; }
      var o = tagSplit($('.e-tags', d).value), src = document.createElement('div'), own = build().html, op = optGet(), ff = op.ff || '', hd = op.hd || {}, my = [];
      src.innerHTML = own; optRead(src); $$('iframe,video,script', src).forEach(function (x) { x.remove(); }); while (src.children.length > 9) src.lastElementChild.remove(); var mine = src.textContent.trim().length > 12 ? src.innerHTML : '';
      var m = modal('<div class="lh-bh"><b>글 스킨 고르기</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb lh-skx"><p class="lh-tip" style="margin:0">' + (mine ? '지금 쓰는 글로 미리 보여 줘요' : '예시 글로 미리 보여 줘요') + '</p><h4>내 스킨</h4><div class="lh-my"></div><h4>글꼴</h4><select class="lh-skff" aria-label="글 전체 글꼴"></select><h4>스킨</h4><div class="lh-skg" data-g="l"></div><h4>병원 종이</h4><div class="lh-skg" data-g="p"></div></div><div class="lh-bf lh-skf"><div class="lh-seg lh-skl" hidden><button type="button" data-l="">자동</button><button type="button" data-l="대본">대본</button><button type="button" data-l="기록지">기록지</button><button type="button" data-l="소설">소설</button></div><button type="button" class="lh-btn r lh-sko">이걸로 하기</button></div>');
      function card(g, k, nm) { return '<div role="button" tabindex="0" class="lh-skc" data-g="' + g + '" data-k="' + k + '" aria-label="' + nm + '"><div class="pv" aria-hidden="true"></div><b>' + nm + '</b></div>'; } /* 아이폰 사파리에서 <button> 안에 줄인 그림이 안 보여서 div로 */
      $('[data-g=l]', m).innerHTML = [['', '기본'], ['기록지', '기록지'], ['하얀기록지', '하얀기록지'], ['속마음', '속마음 차트'], ['음성기록', '음성 기록'], ['대본', '대본'], ['소설', '소설'], ['큰글자', '큰글자'], ['신년리본', '신년 리본'], ['신년리본세로', '신년 리본 세로']].filter(function (x) { return !NYX || !/^신년리본/.test(x[0]); }).map(function (x) { return card('l', x[0], x[1]); }).join('');
      $('[data-g=p]', m).innerHTML = SKP.map(function (x) { return card('p', x, x); }).join('');
      function fit(c) { var pv = $('.pv', c), a = $('.lh-gsample', pv), w = pv.getBoundingClientRect().width || (Math.min(innerWidth, 720) - 90) / 2; if (a) { a.style.setProperty('zoom', (w - 4) / 370, 'important'); a.style.setProperty('-webkit-text-size-adjust', document.documentElement.classList.contains('lh-zt') ? Math.round((w - 4) / 3.7) + '%' : 'auto', 'important'); } }
      function paint(c, tags) {
        var pv = $('.pv', c), h = gSample(tags); pv.innerHTML = h; $$('a,button,input', pv).forEach(function (x) { x.setAttribute('tabindex', '-1'); }); if (mine) $('.article-content', pv).innerHTML = mine;
        $('.rec .t', pv).textContent = $('.e-title', d).value.trim() || '사랑니가 났어요';
        var ac = $('.article-content', pv); if (skNew(tags)) { skPaint(ac, ac.innerHTML, tags); try { decoPost(ac); } catch (e) {} } else { skOld(ac); optHead(ac, { hd: hd }); } optFont(ac, ff);
        fit(c);
      }
      function mark() {
        $$('.lh-skc', m).forEach(function (c) { var on = c.dataset.g === 'p' ? c.dataset.k === o.p : !o.p && c.dataset.k === o.l; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
        $('.lh-skl', m).hidden = !o.p; $$('.lh-skl button', m).forEach(function (b) { b.classList.toggle('on', b.dataset.l === o.l); });
      }
      function all() { $$('.lh-skc', m).forEach(function (c) { paint(c, c.dataset.g === 'p' ? [c.dataset.k, o.p ? o.l : ''].filter(Boolean).join(', ') : c.dataset.k); }); }
      var fs = $('.lh-skff', m); fs.innerHTML = FONTS.map(function (f) { return '<option value="' + esc(f[1]) + '">' + (f[1] ? esc(f[0]) : '스킨 글꼴 그대로') + '</option>'; }).join(''); fs.value = ff; fs.onchange = function () { ff = fs.value; $$('.lh-skc .article-content', m).forEach(function (a) { optFont(a, ff); }); };
      function myUI() { $('.lh-my', m).innerHTML = my.map(function (x, i) { return '<span><button type="button" data-my="' + i + '">' + esc(x.n) + '</button><button type="button" class="z" data-mz="' + i + '" aria-label="' + esc(x.n) + ' 빼기">✕</button></span>'; }).join('') + (my.length < 10 ? '<button type="button" class="sv">＋ 지금 고른 걸 저장</button>' : ''); }
      myUI(); myGet().then(function (L) { my = L; myUI(); }).catch(function () {});
      function myErr() { alertBox('저장하지 못했어요. 잠시 뒤에 다시 해 주세요'); }
      $('.lh-my', m).onclick = function (e) {
        var a = e.target.closest('[data-my]'), z = e.target.closest('[data-mz]');
        if (a) { var x = my[+a.dataset.my]; o.p = SKP.indexOf(x.p) >= 0 ? x.p : ''; o.l = SKL.indexOf(x.l) >= 0 ? x.l : ''; ff = x.f || ''; fs.value = ff; if (x.h) hd[o.p || o.l] = x.h; all(); mark(); var c = $('.lh-skc.on', m); if (c) c.scrollIntoView({ block: 'center' }); }
        else if (z) confirmBox('「' + my[+z.dataset.mz].n + '」 내 스킨에서 뺄까요?', function () { var L = my.filter(function (y, i) { return i !== +z.dataset.mz; }); myPut(L).then(function () { my = L; myUI(); }).catch(myErr); });
        else if (e.target.closest('.sv')) { var nb = modal('<div class="lh-bh"><b>내 스킨 저장</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><label class="f">이름<input type="text" class="myn" maxlength="14" placeholder="예: 회상 장면"></label><p class="lh-tip" style="margin:0">스킨, 대사 모양, 글꼴, 머리말을 같이 기억해요.</p></div><div class="lh-bf"><button class="lh-btn r myk" type="button">저장</button></div>', 'sm'); setTimeout(function () { $('.myn', nb).focus(); }, 50);
          $('.myk', nb).onclick = function () { var n = $('.myn', nb).value.trim() || (o.p || o.l || '기본'), x = { n: n, p: o.p, l: o.l, f: ff }, h = hd[o.p || o.l]; if (h) x.h = h; var L = my.filter(function (y) { return y.n !== n; }).concat(x); this.disabled = true; myPut(L).then(function () { my = L; myUI(); nb.remove(); }).catch(function () { nb.remove(); myErr(); }); }; }
      };
      $$('.lh-skc', m).forEach(function (c) { paint(c, c.dataset.g === 'p' ? [c.dataset.k, o.p ? o.l : ''].filter(Boolean).join(', ') : c.dataset.k); }); fonts(m); mark(); setTimeout(function () { $$('.lh-skc', m).forEach(fit); }, 300);
      m.addEventListener('keydown', function (e) { var c = e.target.classList.contains('lh-skc') && e.target; if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); } });
      m.addEventListener('click', function (e) {
        var c = e.target.closest('.lh-skc'), l = e.target.closest('[data-l]');
        if (c) { if (c.dataset.g === 'p') { if (!o.p) o.l = ''; o.p = c.dataset.k; } else { o.p = ''; o.l = c.dataset.k; } mark(); }
        else if (l) { o.l = l.dataset.l; $$('.lh-skc[data-g=p]', m).forEach(function (x) { paint(x, [x.dataset.k, o.l].filter(Boolean).join(', ')); }); mark(); }
        else if (e.target.closest('.lh-sko')) { o.t = tagSplit($('.e-tags', d).value).t; $('.e-tags', d).value = tagJoin(o); tagUI(); var no = optGet(); no.ff = ff; no.hd = hd; optSet(no); $('.e-tg', d).dispatchEvent(new Event('input', { bubbles: true })); m.remove(); }
      });
      var on = $('.lh-skc.on', m); if (on && o.p) on.scrollIntoView({ block: 'center' });
    }
    $('.e-vis', d).onclick = function (e) { var b = e.target.closest('[data-v]'); if (b) setVis(b.getAttribute('data-v')); };
    /* 붙여넣기는 글자만 (이상한 꾸밈이 딸려 오지 않게) */
    ed.addEventListener('paste', function (e) {
      var fs = e.clipboardData && e.clipboardData.files; if (fs && fs.length) { e.preventDefault(); addImgs(fs); return; }
      var t = e.clipboardData && e.clipboardData.getData('text/plain'); if (t != null) { e.preventDefault(); document.execCommand('insertText', false, t); }
    });
    var sel = null;
    ed.addEventListener('blur', function () { var s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) sel = s.getRangeAt(0).cloneRange(); });
    function restore() { ed.focus(); if (sel) { var s = getSelection(); s.removeAllRanges(); s.addRange(sel); } }
    function addImgs(files) {
      msg.textContent = '사진 올리는 중… 📷';
      [].reduce.call(files, function (pr, f) { return pr.then(function () { return upload(f).then(function (url) { restore(); document.execCommand('insertHTML', false, '<figure class="imageblock alignCenter"><span><img src="' + url + '" alt=""></span><figcaption></figcaption></figure><p><br></p>'); }); }); }, Promise.resolve())
        .then(function () { msg.textContent = ''; after(); }).catch(function () { msg.textContent = '사진을 올리지 못했어요'; });
    }
    /* 쓰던 글을 발췌 사이트에 새 글로 (저장 안 함). 아이폰은 누른 바로 그때 연 창만 허락해서 먼저 열고 주소는 나중에 */
    function exSend() {
      var w = window.open('', 'rqexc'); msg.textContent = '발췌로 보내는 중…';
      exLink($('.e-title', d).value.trim(), srcMode ? $('.lh-src', d).value : ed.innerHTML).then(function (r) { if (w) w.location.href = r.url; else location.href = r.url; msg.textContent = '발췌 사이트에 새 글로 열었어요. 여기 글은 아직 저장 전이에요' + (r.l.length ? ' (빠진 것: ' + r.l.join(', ') + ')' : ''); },
        function (x) { try { if (w && w.location.href === 'about:blank') w.close(); } catch (e) {} msg.textContent = x.message; });
    }
    /* 아스키 아트 (ascii.js 를 누를 때 불러와요) */
    function ascBox() {
      function open() {
        window.lhAscii({ modal: modal, esc: esc, body: (ed.innerText || '').replace(/\s+/g, ' ').trim(), pics: $$('img', ed).filter(function (i) { return !i.closest('[data-lh-html]') && i.getAttribute('src'); }),
          put: function (file, rep, w) { return upload(file, 16000, true).then(function (url) { /* 방금 그린 그림이라 지울 정보가 없어요. 크기는 원본 그대로 */
            record(); if (rep && ed.contains(rep)) { rep.src = url; ['srcset', 'data-src', 'data-origin-width', 'data-origin-height', 'width', 'height'].forEach(function (k) { rep.removeAttribute(k); }); if (w && !rep.style.width) { rep.style.width = w + 'px'; rep.style.maxWidth = '100%'; rep.style.height = 'auto'; } after(); return; }
            restore(); var s6 = getSelection(), at = s6.rangeCount && ed.contains(s6.anchorNode) ? s6.anchorNode : null, f = document.createElement('figure'), np = document.createElement('p');
            f.className = 'imageblock alignCenter'; f.innerHTML = '<span><img src="' + url + '" alt=""' + (w ? ' style="width:' + (+w) + 'px;max-width:100%;height:auto"' : '') + '></span><figcaption></figcaption>'; np.innerHTML = '<br>';
            while (at && at.parentNode !== ed) at = at.parentNode;
            if (at && at.nodeType === 1 && blank(at)) at.replaceWith(f); else if (at) at.after(f); else ed.appendChild(f);
            if (!f.nextElementSibling) f.after(np); after(); setTimeout(function () { f.scrollIntoView({ block: 'center' }); }, 60);
          }); } });
      }
      if (window.lhAscii) return open(); msg.textContent = '아스키 도구 여는 중…';
      var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/ascii.js?v=2'; s.onload = function () { msg.textContent = ''; open(); }; s.onerror = function () { s.remove(); msg.textContent = '아스키 도구를 못 열었어요. 다시 눌러 주세요'; }; document.head.appendChild(s);
    }
    /* 영상 넣기: 파일 또는 유튜브 링크 */
    function putFig(inner) {
      var f = document.createElement('figure'); f.className = 'imageblock alignCenter lh-vid'; f.setAttribute('style', 'margin:16px auto;text-align:center'); f.innerHTML = inner + '<figcaption></figcaption>';
      var np = document.createElement('p'); np.innerHTML = '<br>';
      restore(); record();
      var s4 = getSelection(), top = s4.rangeCount && ed.contains(s4.anchorNode) ? s4.anchorNode : null;
      while (top && top.parentNode !== ed) top = top.parentNode;
      if (top && top.nodeType === 1 && blank(top)) top.replaceWith(f); else if (top) top.after(f); else ed.appendChild(f);
      f.after(np); var r4 = document.createRange(); r4.setStart(np, 0); r4.collapse(true); s4.removeAllRanges(); s4.addRange(r4); after();
    }
    function ytId(t) { var m = String(t).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/); return m && m[1]; }
    var vup = false;
    function vidBox() {
      var m = modal('<div class="lh-bh"><b>▶ 영상 넣기</b><button class="x" type="button">✕</button></div><div class="lh-bb"><button class="lh-btn r lh-vpick" type="button" style="justify-content:center">내 영상 고르기</button><div class="lh-vbar" hidden><i></i></div><p class="lh-tip">한 개에 <b>50MB</b>까지 올라가요. 보통 1분 안쪽이에요.</p><label class="f">긴 영상은 유튜브 링크로<input type="text" class="lh-yt" inputmode="url" placeholder="https://youtu.be/..."></label><p class="lh-msg"></p></div><div class="lh-bf"><button class="lh-btn x" type="button">취소</button><button class="lh-btn k lh-ok" type="button">링크 넣기</button></div>', 'sm');
      var mm = $('.lh-msg', m), vf = $('.e-vfile', d), bar = $('.lh-vbar', m), pick = $('.lh-vpick', m);
      $('.lh-ok', m).onclick = function () {
        var t = $('.lh-yt', m).value.trim(), id2 = ytId(t); if (!id2) { mm.textContent = '유튜브 링크를 붙여 넣어 주세요'; return; }
        var sh = /shorts\//.test(t); m.remove();
        putFig('<iframe src="https://www.youtube-nocookie.com/embed/' + id2 + '?playsinline=1&rel=0" title="영상" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="display:block;border:0;border-radius:12px;margin:0 auto;width:100%;max-width:' + (sh ? '340px;aspect-ratio:9/16' : '100%;aspect-ratio:16/9') + '"></iframe>');
      };
      pick.onclick = function () { if (!vup) vf.click(); };
      vf.onchange = function () {
        var f = this.files[0]; this.value = ''; if (!f) return;
        if (f.size > VMAX) { mm.textContent = '영상이 ' + Math.round(f.size / 1048576) + 'MB예요. 50MB보다 작게 잘라 주세요'; return; }
        vup = true; pick.disabled = true; bar.hidden = false; mm.textContent = '올리는 중… 0%';
        videoPoster(f).then(function (ps) {
          return uploadVideo(f, function (r) { var n = Math.floor(r * 100); $('i', bar).style.width = n + '%'; mm.textContent = n < 100 ? '올리는 중… ' + n + '%' : '마무리 중…'; msg.textContent = '영상 ' + mm.textContent; }).then(function (url) {
            putFig('<video src="' + url + '"' + (ps ? ' poster="' + ps + '"' : '') + ' controls playsinline preload="' + (ps ? 'none' : 'metadata') + '" style="display:block;max-width:100%;max-height:80vh;margin:0 auto;border-radius:12px;background:#111"></video>'); m.remove(); msg.textContent = '';
          });
        }).catch(function (er) {
          var t = er.message === 'size' ? '영상이 너무 커요. 더 짧게 잘라 주세요' : er.message === 'mime' ? '저장소가 영상 형식을 막아 뒀어요 (Supabase images 버킷 설정)' : '영상을 올리지 못했어요. 다시 해 주세요';
          mm.textContent = t; msg.textContent = t; bar.hidden = true;
        }).then(function () { vup = false; pick.disabled = false; });
      };
    }
    ed.addEventListener('click', function (e) { var f = e.target.closest('.lh-vid'); if (!f || e.target.closest('figcaption')) return; confirmBox('이 영상을 글에서 뺄까요?', function () { record(); f.remove(); after(); }); });
    $('.e-file', d).onchange = function () { if (this.files.length) addImgs(this.files); this.value = ''; };
    /* ===== 글쓰기 도구 (발췌 사이트에서 가져옴) ===== */
    var src = $('.lh-src', d), pop = $('.lh-pop', d), srcMode = false;
    try { document.execCommand('styleWithCSS', false, true); } catch (er) {}
    document.addEventListener('selectionchange', function selc() {
      if (!d.isConnected) { document.removeEventListener('selectionchange', selc); return; }
      var s2 = getSelection(); if (s2.rangeCount && ed.contains(s2.anchorNode)) sel = s2.getRangeAt(0).cloneRange();
    });
    /* 되돌리기 · 다시하기 */
    var hist = [], hi = -1, recT = 0;
    function record() { var h = ed.innerHTML.replace(/ lh-hbsel| lh-hbflash|lh-hbsel ?|lh-hbflash ?/g, '').replace(/ class=""/g, ''); if (hist[hi] === h) return; hist = hist.slice(0, hi + 1); hist.push(h); if (hist.length > 80) hist.shift(); hi = hist.length - 1; }
    function applyHist() { ed.innerHTML = hist[hi]; hbSel = null; if (hbBar) hbBar.hidden = true; if (imBar) { imSel = null; imBar.hidden = true; $$('.lh-imsel', ed).forEach(function (x) { x.classList.remove('lh-imsel'); }); } hbLock(); fonts(ed); nbSync(); var g = document.createRange(); g.selectNodeContents(ed.lastElementChild || ed); g.collapse(false); sel = g; if (document.activeElement === ed) restore(); }
    ed.addEventListener('input', function () { clearTimeout(recT); recT = setTimeout(function () { record(); nbSync(); }, 400); });
    $('.lh-nbbar', d).onclick = nbOpen;
    function nbSync() { var bar = $('.lh-nbbar', d); if (bar) bar.hidden = !$('details.nb-fd', ed) || srcMode; }
    function nbOpen() { if (srcMode) setSrc(false); record(); openNbEditor(ed, function () { after(); }); }
    function after() { clearTimeout(recT); record(); fonts(ed); nbSync(); if (typeof asTouch === 'function') asTouch(); }
    /* HTML 조각: 편집기에서는 통째로 한 덩어리 */
    function hbLock() { $$('[data-lh-html]', ed).forEach(function (x) { x.setAttribute('contenteditable', 'false'); }); }
    function hbBox(blk) {
      var m = modal('<div class="lh-bh"><b>‹/› HTML 조각</b><span>' + (blk ? 'EDIT' : 'NEW') + '</span><button class="x" type="button">✕</button></div><div class="lh-bb"><p class="lh-tip">이 칸에 쓴 HTML이 글의 이 자리에 그대로 들어가요. 나중에 편집기에서 조각을 누르면 다시 고칠 수 있어요.</p><textarea class="lh-src lh-hbt" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="&lt;div style=&quot;...&quot;&gt;...&lt;/div&gt;"></textarea></div><div class="lh-bf">' + (blk ? '<button class="lh-btn lh-hdel" type="button" style="margin-right:auto">조각 지우기</button>' : '') + '<button class="lh-btn x" type="button">취소</button><button class="lh-btn r lh-ok" type="button">' + (blk ? '고치기' : '넣기') + '</button></div>');
      var ta = $('.lh-hbt', m); ta.value = blk ? blk.innerHTML : ''; setTimeout(function () { ta.focus(); }, 60);
      $('.lh-ok', m).onclick = function () {
        var code = ta.value.trim(); m.remove(); if (!code) return;
        if (blk) { blk.innerHTML = code; after(); return; }
        restore(); record();
        putBlk(code);
      };
      var dl = $('.lh-hdel', m); if (dl) dl.onclick = function () { m.remove(); blk.remove(); after(); };
    }
    function putBlk(code, kind) {
        var blk2 = document.createElement('div'); blk2.setAttribute('data-lh-html', '1'); if (kind) blk2.setAttribute('data-lh-k', kind); blk2.innerHTML = code;
        var np = document.createElement('p'); np.innerHTML = '<br>';
        var s4 = getSelection(), top = s4.rangeCount && ed.contains(s4.anchorNode) ? s4.anchorNode : null;
        while (top && top.parentNode !== ed) top = top.parentNode;
        if (top && top.nodeType === 1 && !top.textContent.trim() && !top.querySelector('img')) top.replaceWith(blk2);
        else if (top) top.after(blk2); else ed.appendChild(blk2);
        blk2.after(np); var r4 = document.createRange(); r4.setStart(np, 0); r4.collapse(true); s4.removeAllRanges(); s4.addRange(r4);
        hbLock(); after();
    }
    function kEdit(blk) { var k = blk.getAttribute('data-lh-k'); if (k === 'sms') smsBox(blk); else if (k === 'pics') picsBox(blk); else if (k === 'link') linkBox(blk); else if (k === 'am') amBox(blk); else if (k === 'sheet') sheetBox(blk); else if (k === 'bag') { var mb = kBox('가방 속', '<p class="lh-tip">바이퍼랑 미나진 가방 사진이에요. 글을 올리면 물건을 누를 수 있어요.</p>', blk); $('.kok', mb).onclick = function () { mb.remove(); }; } else if (CARDS[k]) cardBox(k, blk); else hbBox(blk); }
    function kBox(t, inner, blk) { return modal('<div class="lh-bh"><b>' + t + '</b><button class="x" type="button">✕</button></div><div class="lh-bb">' + inner + '<p class="lh-msg km"></p></div><div class="lh-bf"><button class="lh-btn x" type="button">취소</button><button class="lh-btn r kok" type="button">' + (blk ? '고치기' : '넣기') + '</button></div>', 'sm'); }
    function kPut(m, blk, kind, code) { m.remove(); if (blk) { record(); blk.innerHTML = code; after(); } else { restore(); record(); putBlk(code, kind); } }
    /* 문자 대화창 */
    var SMSN = /^\s*([^:：\n]{1,12}?)\s*[:：]\s*([\s\S]*)$/;
    function smsBox(blk) {
      var me = '바이퍼', tx = '';
      if (blk) { var w = $('.lh-sms', blk); me = (w && w.getAttribute('data-me')) || me; tx = $$('.b > .m,.b > .t', blk).map(function (x) { return x.classList.contains('t') ? '- ' + x.textContent : (x.getAttribute('data-n') || '') + ': ' + x.textContent; }).join('\n'); }
      var m = kBox('문자 대화창', '<p class="lh-tip">한 줄에 하나씩 <b>이름: 내용</b>으로 써요. 이름을 안 쓰면 바로 위 사람이 이어서 보낸 걸로 돼요.<br><b>-</b> 로 시작하는 줄은 가운데 작은 글씨예요. (시간, 읽음)</p><textarea class="lh-src smt" style="min-height:190px;font-family:inherit;font-size:16px;line-height:1.7;white-space:pre-wrap;background:#fff;color:#111;border:2px solid #111" placeholder="- 오후 11:20&#10;미나진: 오빠 자요?&#10;바이퍼: 안 자.&#10;미나진: 문 열어 줘요&#10;- 읽음"></textarea><label class="f" style="margin-top:12px">오른쪽(휴대폰 주인)<div class="lh-seg smw"><button type="button" data-w="바이퍼">바이퍼</button><button type="button" data-w="미나진">미나진</button></div></label>', blk);
      var ta = $('.smt', m), sg = $$('.smw button', m), mark = function () { sg.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-w') === me); }); };
      if (me !== '바이퍼' && me !== '미나진') { var ex = document.createElement('button'); ex.type = 'button'; ex.setAttribute('data-w', me); ex.textContent = me; $('.smw', m).appendChild(ex); sg.push(ex); }
      ta.value = tx; mark(); $('.smw', m).onclick = function (e) { var b = e.target.closest('[data-w]'); if (b) { me = b.getAttribute('data-w'); mark(); } };
      $('.kok', m).onclick = function () {
        var last = '', out = [], who = [];
        ta.value.split(/\n/).forEach(function (l) {
          l = l.trim(); if (!l) return; if (/^[-–—]\s*\S/.test(l)) { out.push({ t: l.replace(/^[-–—]\s*/, '') }); return; }
          var q = l.match(SMSN), n = last, v = l; if (q && !/^https?$/i.test(q[1])) { n = q[1].trim(); v = q[2].trim(); } if (!n) n = me; if (!v) return;
          last = n; if (n !== me && who.indexOf(n) < 0) who.push(n); out.push({ n: n, v: v });
        });
        if (!out.some(function (x) { return x.v; })) { $('.km', m).textContent = '문자를 한 줄이라도 적어 주세요'; return; }
        var pv = null, code = '<div class="lh-sms" data-me="' + esc(me) + '"><div class="h"><i class="' + whoC(who[0] || me).trim() + '">' + esc((who[0] || me).charAt(0)) + '</i><b>' + esc(who.join(', ') || me) + '</b></div><div class="b">' + out.map(function (x) {
          if (x.t) { pv = null; return '<div class="t">' + esc(x.t) + '</div>'; }
          var same = pv === x.n; pv = x.n; var r1 = x.n === me;
          return (!r1 && who.length > 1 && !same ? '<div class="n">' + esc(x.n) + '</div>' : '') + '<div class="m ' + (r1 ? 'r' : 'l') + (same ? ' s' : '') + (/바이퍼|viper/i.test(x.n) ? ' vp' : /미나진|minajin/i.test(x.n) ? ' mj' : '') + '" data-n="' + esc(x.n) + '">' + esc(x.v) + '</div>';
        }).join('') + '</div><div class="fo"><span>메시지</span><i></i></div></div>';
        kPut(m, blk, 'sms', code);
      };
    }
    /* 사진 나란히 · 넘겨 보기 */
    function picsBox(blk) {
      var L = blk ? $$('img', blk).map(function (x) { return { u: x.getAttribute('src'), w: +x.getAttribute('width') || 1, h: +x.getAttribute('height') || 1 }; }) : [], sl = !!(blk && $('.lh-px.sl', blk)), busy = false;
      var m = kBox('사진 나란히', '<div class="lh-seg pcs"><button type="button" data-m="0">옆으로 나란히</button><button type="button" data-m="1">한 장씩 넘겨 보기</button></div><div class="lh-pk"></div><button type="button" class="lh-btn pca" style="width:100%;justify-content:center;text-align:center">＋ 사진 고르기</button><input type="file" accept="image/*" multiple class="pcf" hidden><p class="lh-tip" style="margin-top:10px">여러 장을 한꺼번에 골라도 돼요. ‹ › 로 순서를 바꿔요. 나란히는 한 줄에 3장까지 들어가요.</p>', blk), km = $('.km', m);
      function draw() {
        $$('.pcs button', m).forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-m') === '1') === sl); });
        $('.lh-pk', m).innerHTML = L.map(function (x, i) { return '<div><img src="' + esc(x.u) + '" alt=""><div class="o" data-i="' + i + '"><button type="button" data-o="-1" aria-label="앞으로">‹</button><button type="button" data-o="1" aria-label="뒤로">›</button><button type="button" data-o="0" aria-label="빼기">✕</button></div></div>'; }).join('');
      } draw();
      $('.pcs', m).onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) { sl = b.getAttribute('data-m') === '1'; draw(); } };
      $('.lh-pk', m).onclick = function (e) { var b = e.target.closest('[data-o]'); if (!b) return; var i = +b.parentNode.getAttribute('data-i'), o = +b.getAttribute('data-o'); if (!o) L.splice(i, 1); else if (L[i + o]) { var t = L[i]; L[i] = L[i + o]; L[i + o] = t; } draw(); };
      $('.pca', m).onclick = function () { if (!busy) $('.pcf', m).click(); };
      $('.pcf', m).onchange = function () {
        var fs = [].slice.call(this.files), k = 0, bad = 0; this.value = ''; if (!fs.length) return; busy = true;
        fs.reduce(function (p, f) { return p.then(function () { km.textContent = '사진 올리는 중… ' + (++k) + ' / ' + fs.length; return upload(f); }).then(function (u) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { L.push({ u: u, w: im.naturalWidth || 1, h: im.naturalHeight || 1 }); ok(); }; im.onerror = function () { L.push({ u: u, w: 1, h: 1 }); ok(); }; im.src = u; }); }).then(draw).catch(function () { bad++; }); }, Promise.resolve())
          .then(function () { busy = false; km.textContent = bad ? bad + '장은 올리지 못했어요. 다시 골라 주세요' : ''; });
      };
      $('.kok', m).onclick = function () {
        if (busy) { km.textContent = '사진이 다 올라갈 때까지 기다려 주세요'; return; } if (L.length < 2) { km.textContent = '사진을 2장 이상 골라 주세요'; return; }
        var im = function (x, st) { return '<img src="' + esc(x.u) + '" width="' + x.w + '" height="' + x.h + '" alt=""' + (st ? ' style="flex:' + (x.w / x.h).toFixed(4) + ' 1 0"' : '') + '>'; }, code;
        if (sl) code = '<div class="lh-px sl"><div class="tr">' + L.map(function (x) { return im(x); }).join('') + '</div></div>';
        else { var rows = [], n = L.length, i = 0; while (i < n) { var c = n - i === 4 ? 2 : Math.min(3, n - i); rows.push(L.slice(i, i + c)); i += c; } code = '<div class="lh-px">' + rows.map(function (g) { return '<div class="rw">' + g.map(function (x) { return im(x, 1); }).join('') + '</div>'; }).join('') + '</div>'; }
        kPut(m, blk, 'pics', code);
      };
    }
    /* 진단서 · 통화 · 쪽지 · 선택지 · 노래 */
    function cardBox(k, blk) {
      var C = CARDS[k], old = {}, w = blk && $('.lh-cd', blk); if (w) try { old = JSON.parse(w.getAttribute('data-v')) || {}; } catch (e) {}
      var m = kBox(C.t, (C.tip ? '<p class="lh-tip">' + C.tip + '</p>' : '') + C.f.map(function (f) {
        var v = blk ? (old[f[0]] || '') : typeof f[3] === 'function' ? f[3]() : f[3], at = ' data-f="' + f[0] + '"';
        return '<label class="f">' + esc(f[1]) + (f[2] === 'area' ? '<textarea class="lh-ta"' + at + ' placeholder="' + esc(f[4] || '') + '">' + esc(v) + '</textarea>'
          : f[2] === 'seg' ? '<div class="lh-seg"' + at + ' data-v="' + esc(v || f[4][0]) + '">' + f[4].map(function (o) { return '<button type="button" data-o="' + esc(o) + '"' + (o === (v || f[4][0]) ? ' class="on"' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>'
          : f[2] === 'song' ? '<select' + at + '>' + songs().map(function (x) { return '<option value="' + esc(x.file) + '"' + (x.file === v ? ' selected' : '') + '>' + esc(x.title) + '</option>'; }).join('') + '</select>'
          : '<input type="text"' + at + ' maxlength="120" value="' + esc(v) + '" placeholder="' + esc(f[4] || '') + '">') + '</label>';
      }).join(''), blk);
      m.addEventListener('click', function (e) { var b = e.target.closest('.lh-seg [data-o]'); if (!b) return; var g = b.closest('.lh-seg'); g.setAttribute('data-v', b.getAttribute('data-o')); $$('button', g).forEach(function (x) { x.classList.toggle('on', x === b); }); });
      $('.kok', m).onclick = function () {
        var v = {}, miss = null; if (k === 'call') { var kd = kday(); v.d = old.d || kd.m + '월 ' + kd.d + '일 ' + kd.w + '요일'; } C.f.forEach(function (f) { var x = $('[data-f="' + f[0] + '"]', m); v[f[0]] = (f[2] === 'seg' ? x.getAttribute('data-v') : x.value || '').trim(); if (f[5] && !v[f[0]] && !miss) miss = f[1]; });
        if (miss) { $('.km', m).textContent = '‘' + miss + '’ 칸을 적어 주세요'; return; }
        if (k === 'song') { var sg = songs().filter(function (y) { return y.file === v.s; })[0]; v.t = sg ? sg.title : old.t || ''; }
        kPut(m, blk, k, '<div class="lh-cd c-' + k + '" data-v="' + esc(JSON.stringify(v)) + '">' + C.h(v) + '</div>');
      };
    }
    /* 애플뮤직 노래: 링크만 붙이면 제목·가수·앨범 그림이 채워져요 */
    function amBox(blk) {
      var old = {}, w = blk && $('.lh-cd', blk), last = '', got = {}; if (w) try { old = JSON.parse(w.getAttribute('data-v')) || {}; } catch (e) {}
      var m = kBox('노래 링크', '<p class="lh-tip">애플뮤직이나 유튜브에서 <b>공유</b> → <b>링크 복사</b>를 누르고 여기에 붙여 넣어요.</p><label class="f">노래 링크<input type="url" class="amu" placeholder="애플뮤직 또는 유튜브 링크" autocapitalize="off" autocorrect="off"></label><div class="lh-cd c-am amv" hidden></div><label class="lh-ckb"><input type="checkbox" class="amc"' + (old.nc ? '' : ' checked') + '>커버 그림 보이기</label><div class="amh" hidden><label class="f">제목<input type="text" class="amt" maxlength="120"></label><label class="f">가수<input type="text" class="ama" maxlength="120"></label></div>', blk), ms = $('.km', m);
      $('.amu', m).value = old.u || ''; $('.amt', m).value = old.t || ''; $('.ama', m).value = old.a || ''; got = { g: old.g || '', p: old.p || '' }; last = old.u ? (amUrl(old.u) || {}).url : '';
      function val() { var u = amUrl($('.amu', m).value.trim()); return { u: u ? u.url : '', t: $('.amt', m).value.trim(), a: $('.ama', m).value.trim(), g: got.g, p: got.p, nc: $('.amc', m).checked ? 0 : 1 }; }
      function show() { var v = val(), b = $('.amv', m); b.hidden = !(v.u && v.t); if (!b.hidden) { b.innerHTML = CARDS.am.h(v); var a = $('a', b); if (a) a.remove(); } }
      function look() {
        var u = amUrl($('.amu', m).value.trim()); if (!u) { ms.textContent = $('.amu', m).value.trim() ? '애플뮤직이나 유튜브 노래 링크를 붙여 넣어 주세요' : ''; last = ''; show(); return; } if (u.url === last) return; last = u.url; got = { g: '', p: '' }; $('.amt', m).value = ''; $('.ama', m).value = '';
        if (!u.id) { ms.textContent = '플레이리스트는 제목을 직접 적어 주세요'; $('.amh', m).hidden = false; show(); return; }
        ms.textContent = '노래를 찾는 중…';
        call('/functions/v1/apple-music?' + (u.yt ? 'yt=' + u.yt : 'id=' + u.id + '&c=' + u.c)).then(function (x) { if (last !== u.url) return; if (!x || !x.found) throw new Error('none'); got = { g: amArt(x.art), p: u.one ? amPrev(x.preview) : '' }; $('.amt', m).value = x.title; $('.ama', m).value = x.artist; ms.textContent = ''; $('.amh', m).hidden = true; show(); })
          .catch(function () { if (last === u.url) { ms.textContent = '제목을 못 찾았어요. 제목이랑 가수를 직접 적어 주세요'; $('.amh', m).hidden = false; show(); } });
      }
      $('.amu', m).addEventListener('input', look); $('.amc', m).onchange = show; ['.amt', '.ama'].forEach(function (c) { $(c, m).addEventListener('input', show); }); show();
      m.addEventListener('click', function (e) { var b = e.target.closest('.amv [data-am]'); if (b) e.preventDefault(); });
      $('.kok', m).onclick = function () { var v = val(); if (!v.u) { ms.textContent = '애플뮤직이나 유튜브 노래 링크를 붙여 넣어 주세요'; return; } if (!v.t) { ms.textContent = ms.textContent === '노래를 찾는 중…' ? '노래를 찾는 중이에요. 잠깐만요' : '제목을 적어 주세요'; return; } if (AM) AM.pause(); kPut(m, blk, 'am', '<div class="lh-cd c-am" data-v="' + esc(JSON.stringify(v)) + '">' + CARDS.am.h(v) + '</div>'); };
    }
    /* 링크 카드 */
    function linkBox(blk) {
      var a0 = blk && $('a.lh-lk', blk), m = kBox('링크 카드', '<label class="f">주소<input type="url" class="lkk" placeholder="예: altairwith.me" autocapitalize="off" autocorrect="off"></label><label class="f">카드에 보일 이름<input type="text" class="lkn" maxlength="80" placeholder="예: RELIQUARY"></label>', blk);
      if (a0) { $('.lkk', m).value = a0.getAttribute('href'); $('.lkn', m).value = $('b', a0).textContent; }
      $('.kok', m).onclick = function () {
        var v = $('.lkk', m).value.trim(), u; if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
        try { u = new URL(v); if (!/^https?:$/.test(u.protocol) || !/\./.test(u.hostname)) throw 0; } catch (e) { $('.km', m).textContent = '주소를 다시 봐 주세요. 예: altairwith.me'; return; }
        var host = u.hostname.replace(/^www\./, ''), nm = $('.lkn', m).value.trim() || host, own = u.host === location.host;
        kPut(m, blk, 'link', '<a class="lh-lk" href="' + esc(u.href) + '"' + (own ? '' : ' target="_blank" rel="noopener"') + '><span><b>' + esc(nm) + '</b><small>' + esc(host) + '</small></span><i>→</i></a>');
      };
    }
    /* 조각 고르기 → 아래 버튼 줄로 옮기기 · 고치기 · 지우기 */
    var hbSel = null, hbBar = document.createElement('div'); hbBar.className = 'lh-hbbar'; hbBar.hidden = true;
    hbBar.innerHTML = '<span class="lh-hbt">‹/› 조각</span><button type="button" data-hm="up">↑<small>위로</small></button><button type="button" data-hm="down">↓<small>아래로</small></button><button type="button" data-hm="edit">✎<small>고치기</small></button><button type="button" data-hm="del" class="r">✕<small>지우기</small></button><button type="button" data-hm="done" class="k">완료</button>';
    d.appendChild(hbBar);
    function hbPick(blk) { if (hbSel) hbSel.classList.remove('lh-hbsel'); hbSel = blk; if (blk) { blk.classList.add('lh-hbsel'); hbBar.hidden = false; var rc = blk.getBoundingClientRect(); if (rc.bottom > innerHeight - 170 || rc.top < 60) { try { blk.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (er) { blk.scrollIntoView(); } } } else hbBar.hidden = true; }
    function blank(n) { return n.nodeType === 3 ? !n.data.trim() : (n.tagName === 'P' || n.tagName === 'DIV') && !n.hasAttribute('data-lh-html') && !n.textContent.trim() && !n.querySelector('img,hr,iframe,video'); }
    function hbMove(dir) {
      var b = hbSel; if (!b) return; var n = dir < 0 ? b.previousSibling : b.nextSibling;
      while (n && blank(n)) n = dir < 0 ? n.previousSibling : n.nextSibling;
      if (!n) { msg.textContent = dir < 0 ? '맨 위예요' : '맨 아래예요'; return; }
      if (dir < 0) n.parentNode.insertBefore(b, n); else n.parentNode.insertBefore(b, n.nextSibling);
      msg.textContent = ''; after(); b.classList.add('lh-hbsel');
      try { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (er) { b.scrollIntoView(); }
      b.classList.remove('lh-hbflash'); void b.offsetWidth; b.classList.add('lh-hbflash');
    }
    hbBar.addEventListener('mousedown', function (e) { e.preventDefault(); });
    hbBar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hm]'); if (!b) return; var k = b.dataset.hm;
      if (k === 'up') hbMove(-1); else if (k === 'down') hbMove(1);
      else if (k === 'edit') { if (hbSel) kEdit(hbSel); }
      else if (k === 'del') { if (!hbSel) return; var t0 = hbSel; confirmBox('이 HTML 조각을 지울까요?', function () { record(); t0.remove(); hbPick(null); after(); }); }
      else hbPick(null);
    });
    ed.addEventListener('click', function (e) {
      var blk = e.target.closest('[data-lh-html]');
      if (blk && ed.contains(blk)) { e.preventDefault(); if (hbSel === blk) kEdit(blk); else hbPick(blk); return; }
      if (hbSel) hbPick(null);
    });

    /* 사진을 누르면: 크기 줄이기 · 왼쪽/가운데/오른쪽 */
    var imSel = null, imBar = document.createElement('div'); imBar.className = 'lh-hbbar im'; imBar.hidden = true;
    imBar.innerHTML = '<label>크기<input type="range" min="20" max="100" step="1" aria-label="사진 크기"><output></output></label><button type="button" data-im="l">왼쪽</button><button type="button" data-im="c">가운데</button><button type="button" data-im="r">오른쪽</button><button type="button" data-im="del" class="r">빼기</button><button type="button" data-im="ok" class="k">완료</button>';
    d.appendChild(imBar);
    function imPick(f) {
      if (imSel) { imSel.classList.remove('lh-imsel'); } imSel = f; imBar.hidden = !f; if (!f) return; f.classList.add('lh-imsel'); imShow();
      var rc = f.getBoundingClientRect(); if (rc.top < 60 || rc.bottom > innerHeight - 210) f.scrollIntoView({ block: rc.height > innerHeight * .5 ? 'start' : 'center' });
    }
    function imShow() {
      var z = imSel.classList.contains('lh-sz') ? parseInt(imSel.style.getPropertyValue('--pw'), 10) || 50 : 100, a = imSel.classList.contains('lh-r') ? 'r' : imSel.classList.contains('lh-l') ? 'l' : 'c';
      $('input', imBar).value = z; $('output', imBar).textContent = z + '%'; $$('[data-im]', imBar).forEach(function (b) { b.classList.toggle('on', b.dataset.im === a); });
    }
    function imSize(z) { if (z >= 100) { imSel.classList.remove('lh-sz', 'lh-l', 'lh-r'); imSel.style.removeProperty('--pw'); if (!imSel.getAttribute('style')) imSel.removeAttribute('style'); } else { imSel.classList.add('lh-sz'); imSel.style.setProperty('--pw', z + '%'); } imShow(); }
    ed.addEventListener('click', function (e) {
      var im = e.target.closest('img'), f = im && im.closest('figure'); if (!im || im.closest('[data-lh-html],.lh-vid')) { if (imSel) imPick(null); return; }
      if (!f) { /* 글줄 안에 그냥 들어 있는 사진은 사진 칸으로 꺼내요 */
        var top = im; while (top.parentNode !== ed) top = top.parentNode; record(); f = document.createElement('figure'); f.className = 'imageblock alignCenter'; f.innerHTML = '<span></span><figcaption></figcaption>'; top.after(f); f.firstChild.appendChild(im); if (top !== im && !top.textContent.trim() && !$('img,video,iframe', top)) top.remove(); after();
      }
      if ($$('img', f).length > 1) { imPick(null); return; }
      f.classList.add('imageblock'); e.preventDefault(); ed.blur(); imPick(f === imSel ? null : f);
    });
    var imRec = false;
    $('input', imBar).addEventListener('input', function () { if (!imSel) return; if (!imRec) { record(); imRec = true; } imSize(+this.value); });
    $('input', imBar).addEventListener('change', function () { imRec = false; if (imSel) after(); });
    imBar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-im]'); if (!b || !imSel) return; var k = b.dataset.im;
      if (k === 'ok') { imPick(null); return; }
      if (k === 'del') { var t1 = imSel; confirmBox('이 사진을 글에서 뺄까요?', function () { record(); t1.remove(); imPick(null); after(); }); return; }
      record(); if (!imSel.classList.contains('lh-sz') && k !== 'c') imSize(45); imSel.classList.remove('lh-l', 'lh-r'); if (k !== 'c') imSel.classList.add('lh-' + k); imShow(); after();
    });

    /* 고른 부분만 코드로 보기 · 고치기 */
    function topOf(n) { while (n && n.parentNode !== ed) n = n.parentNode; return n && n.parentNode === ed ? n : null; }
    function partBox() {
      var s5 = getSelection(), r5 = s5.rangeCount && ed.contains(s5.anchorNode) ? s5.getRangeAt(0) : sel;
      if (!r5 || !ed.contains(r5.startContainer)) { msg.textContent = '코드로 볼 곳을 글에서 먼저 골라 주세요 (커서만 둬도 돼요)'; return; }
      var a = topOf(r5.startContainer), b = topOf(r5.endContainer); if (!a) { msg.textContent = '코드로 볼 곳을 글에서 먼저 골라 주세요'; return; }
      var blocks = [], n = a; while (n) { blocks.push(n); if (n === b || !b) break; n = n.nextSibling; }
      blocks = blocks.filter(function (x) { return x.nodeType === 1 || (x.nodeType === 3 && x.data.trim()); });
      if (!blocks.length) return;
      blocks.forEach(function (x) { if (x.nodeType === 1) x.classList.add('lh-partsel'); });
      var code = blocks.map(function (x) { if (x.nodeType === 3) return esc(x.data); var c2 = x.cloneNode(true); c2.classList.remove('lh-partsel'); if (!c2.className) c2.removeAttribute('class'); c2.removeAttribute('contenteditable'); return c2.outerHTML; }).join('\n');
      var m = modal('<div class="lh-bh"><b>‹/› 고른 곳 코드</b><span>' + blocks.length + ' 문단</span><button class="x" type="button">✕</button></div><div class="lh-bb"><p class="lh-tip">글에서 빨간 점선으로 표시된 부분의 코드예요. 고치고 <b>적용</b>을 누르면 그 부분만 바뀌어요. 다 지우고 적용하면 그 부분이 지워져요.</p><textarea class="lh-src lh-partt" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea></div><div class="lh-bf"><button class="lh-btn x" type="button">취소</button><button class="lh-btn r lh-ok" type="button">적용</button></div>');
      var ta = $('.lh-partt', m); ta.value = code; setTimeout(function () { ta.focus(); }, 60);
      function clean() { $$('.lh-partsel', ed).forEach(function (x) { x.classList.remove('lh-partsel'); if (!x.className) x.removeAttribute('class'); }); }
      m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) clean(); });
      $('.lh-ok', m).onclick = function () {
        clean(); record(); var t = document.createElement('div'); t.innerHTML = ta.value; var fr = document.createDocumentFragment(); while (t.firstChild) fr.appendChild(t.firstChild);
        blocks[0].parentNode.insertBefore(fr, blocks[0]); blocks.forEach(function (x) { x.remove(); });
        m.remove(); hbLock(); after(); msg.textContent = '고른 곳 코드를 바꿨어요 · 되돌리려면 ↶';
      };
    }
    /* HTML 통째로 보기 */
    function pretty(h) { return h.replace(/(<\/(p|div|h[1-6]|blockquote|figure|ul|ol|li|pre|table|tr)>|<br>|<hr>)(?!\n)/gi, '$1\n'); }
    function setSrc(on) {
      if (on === srcMode) return; srcMode = on; closePop();
      if (on) { hbPick(null); record(); src.value = pretty(ed.innerHTML).trim(); ed.hidden = true; src.hidden = false; src.focus(); nbSync(); }
      else { ed.innerHTML = src.value; hbLock(); src.hidden = true; ed.hidden = false; after(); }
      $('.lh-srcb', d).classList.toggle('on', on); d.querySelector('.lh-box').classList.toggle('lh-srcon', on);
    }
    /* 글꼴 (필요한 것만 불러오기) */
    var FONTS = [['기본 글꼴', ''], ['주아', 'Jua'], ['개구', 'Gaegu'], ['하이멜로디', 'Hi Melody'], ['감자꽃', 'Gamja Flower'], ['푸어스토리', 'Poor Story'], ['연성', 'Yeon Sung'], ['동글', 'Dongle'], ['큐트폰트', 'Cute Font'], ['싱글데이', 'Single Day'], ['고운돋움', 'Gowun Dodum'], ['나눔손글씨 펜', 'Nanum Pen Script'], ['도트 (DotGothic16)', 'DotGothic16'], ['노토 세리프', 'Noto Serif KR']];
    function wrapSel(cmd, val, fix) { /* fontSize / fontName 을 span 스타일로 */
      restore(); try { document.execCommand('styleWithCSS', false, false); } catch (er) {}
      document.execCommand(cmd, false, val);
      try { document.execCommand('styleWithCSS', false, true); } catch (er) {}
      $$('font', ed).forEach(function (f) {
        var sp = document.createElement('span'); if (f.getAttribute('color')) sp.style.color = f.getAttribute('color');
        var keep = fix(f, sp); while (f.firstChild) sp.appendChild(f.firstChild);
        if (!keep && !sp.getAttribute('style')) { var fr = document.createDocumentFragment(); while (sp.firstChild) fr.appendChild(sp.firstChild); f.replaceWith(fr); } else f.replaceWith(sp);
      });
      after();
    }
    function setSize(pct) {
      wrapSel('fontSize', '7', function (f, sp) {
        if (f.getAttribute('size') !== '7') return false;
        $$('[style]', f).forEach(function (x) { x.style.fontSize = ''; if (!x.getAttribute('style')) x.removeAttribute('style'); });
        if (pct !== 100) sp.style.fontSize = pct + '%'; return false;
      });
    }
    function setFont(fam) {
      wrapSel('fontName', fam || 'lh-none', function (f, sp) {
        if (!f.getAttribute('face')) return false;
        $$('[style]', f).forEach(function (x) { x.style.fontFamily = ''; if (!x.getAttribute('style')) x.removeAttribute('style'); });
        if (fam) sp.style.fontFamily = '"' + fam + '"'; return false;
      });
    }
    /* 색 */
    var COLORS = ['#111111', '#4a3c2c', '#8d887d', '#f2f2f2', '#e2364a', '#8a1c1c', '#7c1414', '#b3141e', '#6b1f4a', '#2c3e6b', '#1f5b5e', '#3d5a2a', '#b08d3c', '#d22f3c', '#e8768a', '#2f5fa8', '#5f3dc4', '#2f9e44', '#e8590c'];
    var HLS = ['#f3d27a', '#fff176', '#ffd8a8', '#f5b7b1', '#fcc2d7', '#fde3ea', '#d0bfff', '#a5d8ff', '#b2f2bb', '#e6dcc4', '#c9a86866', 'none'];
    function color(c) { restore(); document.execCommand('foreColor', false, c); $('#lhCvA', d).style.background = c; after(); }
    function hilite(c) {
      restore();
      if (c === 'none') { if (!document.execCommand('hiliteColor', false, 'transparent')) document.execCommand('backColor', false, 'transparent'); $$('[style]', ed).forEach(function (x) { if (/^(transparent|rgba\(0, 0, 0, 0\))$/.test(x.style.backgroundColor)) x.style.backgroundColor = ''; if (!x.getAttribute('style')) x.removeAttribute('style'); }); }
      else { if (!document.execCommand('hiliteColor', false, c)) document.execCommand('backColor', false, c); $('#lhCvH', d).style.background = c; }
      after();
    }
    /* 얼굴문자 */
    var KAO = {
      기분: ['(˶ᵔ ᵕ ᵔ˶)', '( ˘ω˘ )', '(｡•̀ᴗ-)✧', '( ･ᴗ･ )', '(ᐢ. ̫ .ᐢ)', '(ﾟ∀ﾟ)', '(´･ω･`)', '( ˙꒳˙ )', '(・_・;)', '(￣▽￣)', 'ヽ(・∀・)ﾉ', '(ㆆ_ㆆ)'],
      사랑: ['(˶˃ ᵕ ˂˶)♡', '(っ˘з(˘⌣˘ )', '( ˘ ³˘)♥', '(灬º‿º灬)♡', '♡(ӦｖӦ｡)', '(づ｡◕‿‿◕｡)づ', '(*˘︶˘*).｡*♡', '(๑˃̵ᴗ˂̵)و♡', '( ´ ▽ ` )ﾉ♡', '(人´∀`)♡'],
      '화남·슬픔': ['(｀へ´)', '(╬ಠ益ಠ)', '(ﾉಠ益ಠ)ﾉ彡┻━┻', '( ｰ̀εｰ́ )', '(｡•́︿•̀｡)', '(ಥ﹏ಥ)', '(´；ω；`)', '(;´༎ຶД༎ຶ`)', '(っ- ‸ – ς)', '( •̀ - •́ )'],
      동물: ['ᓚᘏᗢ', '₍^. .^₎⟆', 'ʕ•ᴥ•ʔ', '(=^･ω･^=)', '(ᵔᴥᵔ)', '૮ ˶ᵔ ᵕ ᵔ˶ ა', '(•ㅅ•)', '/ᐠ｡ꞈ｡ᐟ\\', '(・θ・)', 'ᘛ⁐̤ᕐᐷ', '(ᐡ•ﻌ•ᐡ)', '(=ↀωↀ=)'],
      '고양이 ᓚᘏᗢ': ['ᓚᘏᗢ', '₍^. .^₎⟆', '₍^. ̫.^₎⟆', 'ᓚ₍ ^. .^₎', '≽^•⩊•^≼', 'ᯠ˶ ᯄ', '>^. .^<', '>^•-•^<', '/ᐠ - ˕ -マ', '/ᐠ - ˕ -マ Ⳋ', 'ฅ^•ﻌ•^ฅ', 'ᘓ︵ᯠ ⑅ ᯄ', 'ฅ(ᵔ꒳ ᵔマ.ᐟ', 'へ （• ˕ •マ', '⚞^. .^⚟', '/\\_/\\ = • . • =', '∧,,,∧ ( ̳• · • ̳)'],
      '병동 ✚': ['(✚_✚)', '(-ω-)zzZ', '(＿ ＿*) Z z z', '( ˘ᗜ˘ )💉', '(×_×)', '(ᗒᗣᗕ)՞', '( ꈍᴗꈍ)♡✚', '(・∀・)つ💊', 'ヾ(｡>﹏<｡)ﾉﾞ✚', '(∗ ･‿･)ﾉ゛✚']
    };
    var kTab = '기분';
    function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (er) { return null; } }
    function kaoIns(t) {
      var r = (ls('lh-kao-rec') || []).filter(function (x) { return x !== t; }); r.unshift(t); ls('lh-kao-rec', r.slice(0, 12));
      restore();
      if (/\n/.test(t)) document.execCommand('insertHTML', false, '<pre style="white-space:pre;line-height:1.15;overflow-x:auto">' + esc(t) + '</pre><p><br></p>');
      else document.execCommand('insertText', false, t);
      after(); closePop();
    }
    function kaoHtml() {
      var tabs = Object.keys(KAO).concat(['★ 내 것']), h = '<div class="lh-ktabs">' + tabs.map(function (t) { return '<button type="button" data-kt="' + esc(t) + '" class="' + (t === kTab ? 'on' : '') + '">' + esc(t) + '</button>'; }).join('') + '</div>';
      if (kTab === '★ 내 것') {
        var my = ls('lh-kao-my') || [];
        h += '<div class="lh-kg">' + (my.map(function (t, i) { return '<span class="lh-kmi"><button type="button" data-k="' + esc(t) + '">' + (/\n/.test(t) ? '<pre>' + esc(t) + '</pre>' : esc(t)) + '</button><button type="button" class="lh-kx" data-kdel="' + i + '">×</button></span>'; }).join('') || '<small class="lh-tip">아직 없어요. 아래에 붙여 넣고 추가해 보세요.</small>') + '</div>' +
          '<textarea class="lh-kin" rows="3" placeholder="얼굴문자나 AA를 붙여 넣기 (여러 줄 가능)"></textarea><div class="lh-prow"><button type="button" class="lh-btn r" data-kadd="1">＋ 추가</button></div><small class="lh-tip">이 기기에만 저장돼요.</small>';
      } else {
        var rc = ls('lh-kao-rec') || [];
        if (rc.length) h += '<div class="lh-krec"><small>최근</small>' + rc.map(function (t) { return '<button type="button" data-k="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>';
        h += '<div class="lh-kg">' + KAO[kTab].map(function (t) { return '<button type="button" data-k="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
          '<div class="lh-prow"><input type="text" class="lh-kin1" placeholder="직접 쓰기: (｀へ´)"><button type="button" class="lh-btn r" data-kgo="1">＋ 넣기</button></div>';
      }
      return h;
    }
    /* 단어 모두 바꾸기 (조사 자동 맞춤 · 다른 단어 일부 제외 · 검열로 가리기) */
    var REPS = ls('lh-rep') || [['', '']], RO = ls('lh-repopt') || { j: 1, w: 0 };
    var VXJ = [['이에요', '예요'], ['이었', '였'], ['이랑', '랑'], ['으로', '로'], ['이나', '나'], ['이라', '라'], ['이며', '며'], ['이든', '든'], ['이여', '여'], ['이다', '다'], ['은', '는'], ['이', '가'], ['을', '를'], ['과', '와']];
    var VXJF = []; VXJ.forEach(function (p) { p.forEach(function (f) { VXJF.push([f, p]); }); }); VXJF.sort(function (x, y) { return y[0].length - x[0].length; });
    var VXJW = ['에게서', '에서', '에게', '한테', '부터', '까지', '처럼', '보다', '하고', '의', '에', '도', '만', '께'];
    function jong(w) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 ? c % 28 : -1; }
    function isL(ch) { return !!ch && /[가-힣A-Za-z0-9]/.test(ch); }
    function vxFind(dd, f, t) {
      var out = []; if (!f) return out; var i = 0;
      while ((i = dd.indexOf(f, i)) > -1) {
        var e = i + f.length, rest = dd.slice(e), pj = null;
        for (var k = 0; k < VXJF.length; k++) if (rest.indexOf(VXJF[k][0]) === 0) { pj = VXJF[k]; break; }
        if (RO.w) { var ok = !isL(dd[i - 1]); if (ok && isL(rest[0])) { var pl = pj ? pj[0].length : ((VXJW.filter(function (w) { return rest.indexOf(w) === 0; })[0]) || '').length; ok = pl > 0 && !/[가-힣]/.test(rest[pl] || ''); } if (!ok) { i = e; continue; } }
        var pb = e, pv = '';
        if (RO.j && pj && t) { var jn = jong(t); if (jn >= 0) { var pp = pj[1]; pv = (pp[0] === '으로') ? (jn === 0 || jn === 8 ? '로' : '으로') : (jn ? pp[0] : pp[1]); pb = e + pj[0].length; } }
        out.push({ a: i, b: e, pb: pb, pv: pv }); i = pb > e ? pb : e;
      }
      return out;
    }
    function textNodes() { var out = [], tw = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT), t; while ((t = tw.nextNode())) { if (t.parentElement && t.parentElement.closest('[data-lh-html]')) continue; out.push(t); } return out; }
    function repCount(f, t) { var n = vxFind($('.e-title', d).value, f, t).length; textNodes().forEach(function (x) { n += vxFind(x.data, f, t).length; }); return n; }
    function repRows() { return REPS.map(function (r, i) { return [r, i]; }).filter(function (x) { return x[0][0] && !x[0][2]; }); }
    function repHtml() {
      return '<b class="lh-ph">⇄ 단어 치환</b><p class="lh-tip">제목과 글 전체에서 찾은 말을 모두 바꿔요. 적어 둔 목록은 이 기기에 남아요.</p>' +
        '<div class="lh-rl">' + REPS.map(function (r, i) { return '<div class="lh-rr" data-i="' + i + '"><input type="checkbox" class="lh-rk"' + (r[2] ? '' : ' checked') + '><input type="text" data-f="0" value="' + esc(r[0]) + '" placeholder="예: 당신이" autocomplete="off"><i>→</i><input type="text" data-f="1" value="' + esc(r[1]) + '" placeholder="예: 그녀가" autocomplete="off"><button type="button" data-rdel="1">✕</button><small></small></div>'; }).join('') + '</div>' +
        '<div class="lh-prow lh-chips"><button type="button" data-rq="add">＋ 바꿀 말 추가</button><button type="button" data-rq="flip">⇄ 전체 뒤집기</button><button type="button" data-rq="all">전체 선택</button><button type="button" data-rq="none">전체 해제</button></div>' +
        '<label class="lh-chk"><input type="checkbox" data-ro="j"' + (RO.j ? ' checked' : '') + '> 조사 자동 맞춤 <small>은/는 · 이/가 · 을/를 · 과/와 · 으로/로…</small></label>' +
        '<label class="lh-chk"><input type="checkbox" data-ro="w"' + (RO.w ? ' checked' : '') + '> 다른 단어 일부 제외 <small>‘하늘’을 바꿀 때 ‘하늘색’은 그대로</small></label>' +
        '<p class="lh-rc"></p><div class="lh-prow lh-rgo"><button type="button" class="lh-btn" data-rq="cz">▒ 검열로 가리기</button><button type="button" class="lh-btn k" data-rq="go">모두 바꾸기</button></div>';
    }
    function repShow() {
      var tot = 0; $$('.lh-rr', pop).forEach(function (row) { var r = REPS[+row.dataset.i], n = repCount(r[0], r[1]); if (!r[2]) tot += n; $('small', row).textContent = r[0] ? (r[2] ? '고르지 않음' : (n ? n + '개 있어요' : '글 안에 없어요')) : ''; });
      var rc = $('.lh-rc', pop); if (rc) rc.textContent = tot ? '모두 ' + tot + '개를 바꿀 수 있어요' : '';
    }
    function repRun(cz) {
      var list = repRows(), rc = $('.lh-rc', pop);
      if (!list.length) { rc.textContent = REPS.some(function (r) { return r[0]; }) ? '고른 줄이 없어요' : '찾을 말을 먼저 써 주세요'; return; }
      var tot = 0; list.forEach(function (x) { tot += repCount(x[0][0], x[0][1]); });
      if (!tot) { rc.textContent = '바꿀 말을 글 안에서 못 찾았어요'; return; }
      record(); tot = 0; var ti = $('.e-title', d);
      list.forEach(function (x) {
        var f = x[0][0], t = x[0][1];
        if (!cz) { var hs0 = vxFind(ti.value, f, t); if (hs0.length) { var s0 = '', p0 = 0, dv = ti.value; hs0.forEach(function (h) { s0 += dv.slice(p0, h.a) + t + (h.pv || dv.slice(h.b, h.pb)); p0 = h.pb; }); ti.value = s0 + dv.slice(p0); tot += hs0.length; } }
        textNodes().forEach(function (n) {
          if (cz && n.parentElement && n.parentElement.closest('span.cz')) return;
          var hs = vxFind(n.data, f, t); if (!hs.length) return; tot += hs.length; var dd = n.data;
          if (!cz) { var s1 = '', p1 = 0; hs.forEach(function (h) { s1 += dd.slice(p1, h.a) + t + (h.pv || dd.slice(h.b, h.pb)); p1 = h.pb; }); n.data = s1 + dd.slice(p1); return; }
          var fr = document.createDocumentFragment(), p2_ = 0;
          hs.forEach(function (h) { fr.append(dd.slice(p2_, h.a)); var sp = document.createElement('span'); sp.className = 'cz'; sp.dataset.cz = 'bar'; sp.style.background = '#111'; sp.style.color = '#111'; sp.textContent = dd.slice(h.a, h.b); fr.append(sp); p2_ = h.b; });
          fr.append(dd.slice(p2_)); n.replaceWith(fr);
        });
      });
      after(); repShow(); rc.textContent = (cz ? tot + '개를 가렸어요' : tot + '개 바꿨어요') + ' · 되돌리려면 ↶';
    }
    /* 팝업 */
    function closePop() { pop.hidden = true; pop.innerHTML = ''; delete pop.dataset.k; $$('.lh-tr [data-pop]', d).forEach(function (b) { b.classList.remove('on'); }); }
    function openPop(k) {
      if (pop.dataset.k === k) { closePop(); return; }
      var h = '';
      if (k === 'color') h = '<div class="lh-sws">' + COLORS.map(function (c) { return '<button type="button" class="lh-sw" data-col="' + c + '" style="background:' + c + '"></button>'; }).join('') + '</div><label class="lh-prow">직접 고르기 <input type="color" class="lh-cus" value="#e2364a"></label>';
      if (k === 'hl') h = '<div class="lh-sws">' + HLS.map(function (c) { return '<button type="button" class="lh-sw' + (c === 'none' ? ' none' : '') + '" data-hl="' + c + '"' + (c === 'none' ? ' title="형광펜 지우기"' : ' style="background:' + c + '"') + '></button>'; }).join('') + '</div><label class="lh-prow">직접 고르기 <input type="color" class="lh-cush" value="#f3d27a"></label>';
      if (k === 'size') h = '<b class="lh-ph">고른 글자만 크기 바꾸기 (줄 글자 = 100%)</b><div class="lh-szq">' + [60, 80, 100, 120, 150, 200, 250, 300].map(function (v) { return '<button type="button" data-s="' + v + '">' + v + '%</button>'; }).join('') + '</div><div class="lh-szq"><button type="button" data-s="100">↺ 원래 크기로</button></div>';
      if (k === 'font') h = '<b class="lh-ph">고른 글자 글꼴</b><div class="lh-fl">' + FONTS.map(function (f) { return '<button type="button" data-ff="' + esc(f[1]) + '" style="font-family:' + (f[1] ? '\'' + f[1] + '\',' : '') + 'inherit">' + esc(f[0]) + '</button>'; }).join('') + '</div>';
      if (k === 'align') h = '<div class="lh-fl">' + [['justifyFull', '양쪽 정렬'], ['justifyLeft', '왼쪽 정렬'], ['justifyCenter', '가운데 정렬'], ['justifyRight', '오른쪽 정렬']].map(function (a) { return '<button type="button" data-al="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>';
      if (k === 'kao') h = kaoHtml();
      if (k === 'rep') h = repHtml();
      if (k === 'font') loadFonts(FONTS.map(function (f) { return f[1]; }));
      pop.innerHTML = h; pop.dataset.k = k; pop.hidden = false;
      $$('.lh-tr [data-pop]', d).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-pop') === k); });
      if (k === 'rep') repShow();
    }
    pop.addEventListener('mousedown', function (e) { if (e.target.closest('button') && !e.target.closest('input,textarea')) e.preventDefault(); });
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = pop.dataset.k;
      if (b.dataset.col) { color(b.dataset.col); return; }
      if (b.dataset.hl) { hilite(b.dataset.hl); return; }
      if (b.dataset.s) { setSize(+b.dataset.s); return; }
      if (b.hasAttribute('data-ff')) { setFont(b.getAttribute('data-ff')); return; }
      if (b.dataset.al) { restore(); document.execCommand(b.dataset.al); after(); return; }
      if (k === 'kao') {
        if (b.dataset.kt) { kTab = b.dataset.kt; pop.innerHTML = kaoHtml(); return; }
        if (b.hasAttribute('data-k')) { kaoIns(b.getAttribute('data-k')); return; }
        if (b.dataset.kgo) { var v1 = $('.lh-kin1', pop).value; if (v1) kaoIns(v1); return; }
        if (b.dataset.kadd) { var v2 = $('.lh-kin', pop).value.replace(/\s+$/, ''); if (!v2) return; var my = ls('lh-kao-my') || []; my.unshift(v2); ls('lh-kao-my', my); pop.innerHTML = kaoHtml(); return; }
        if (b.dataset.kdel) { var my2 = ls('lh-kao-my') || []; my2.splice(+b.dataset.kdel, 1); ls('lh-kao-my', my2); pop.innerHTML = kaoHtml(); return; }
      }
      if (k === 'rep') {
        var q = b.dataset.rq;
        if (b.dataset.rdel) { REPS.splice(+b.closest('.lh-rr').dataset.i, 1); if (!REPS.length) REPS.push(['', '']); }
        else if (q === 'add') REPS.push(['', '']);
        else if (q === 'flip') REPS.forEach(function (r) { var a = r[0]; r[0] = r[1]; r[1] = a; });
        else if (q === 'all') REPS.forEach(function (r) { r.length = 2; });
        else if (q === 'none') REPS.forEach(function (r) { r[2] = 1; });
        else if (q === 'go' || q === 'cz') { repRun(q === 'cz'); return; }
        ls('lh-rep', REPS); pop.innerHTML = repHtml(); repShow(); if (q === 'add') { var ins = $$('.lh-rr input[data-f="0"]', pop); ins[ins.length - 1].focus(); }
      }
    });
    pop.addEventListener('input', function (e) {
      var x = e.target;
      if (x.closest('.lh-rr') && x.dataset.f != null) { REPS[+x.closest('.lh-rr').dataset.i][+x.dataset.f] = x.value; ls('lh-rep', REPS); repShow(); }
    });
    pop.addEventListener('change', function (e) {
      var x = e.target;
      if (x.classList.contains('lh-cus')) color(x.value);
      else if (x.classList.contains('lh-cush')) hilite(x.value);
      else if (x.classList.contains('lh-rk')) { var r = REPS[+x.closest('.lh-rr').dataset.i]; if (x.checked) r.length = 2; else r[2] = 1; ls('lh-rep', REPS); repShow(); }
      else if (x.dataset.ro) { RO[x.dataset.ro] = x.checked ? 1 : 0; ls('lh-repopt', RO); repShow(); }
    });
    pop.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest('.lh-rr') && !e.isComposing) { e.preventDefault(); repRun(false); } });
    /* 도구 줄 */
    $$('.lh-tools', d).forEach(function (tb) {
      tb.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
    });
    $('.lh-tg', d).onclick = function (e) {
      var b = e.target.closest('[data-g]'); if (!b) return; closePop();
      $$('.lh-tg button', d).forEach(function (x) { x.classList.toggle('on', x === b); }); $('.lh-tr', d).dataset.g = b.dataset.g;
    };
    $('.lh-tr', d).dataset.g = 't';
    $$('.lh-tools', d).forEach(function (tb) { tb.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c],[data-pop]'); if (!b) return;
      if (b.dataset.pop) { if (!srcMode) openPop(b.dataset.pop); return; }
      var c = b.getAttribute('data-c');
      if (c === 'src') { setSrc(!srcMode); return; }
      if (c === 'undo' || c === 'redo') {
        if (srcMode) { src.focus(); document.execCommand(c); return; }
        clearTimeout(recT); record();
        if (c === 'undo') { if (hi > 0) { hi--; applyHist(); } else msg.textContent = '되돌릴 게 없어요'; }
        else { if (hi < hist.length - 1) { hi++; applyHist(); } else msg.textContent = '다시 할 게 없어요'; }
        if (pop.dataset.k === 'rep') repShow(); return;
      }
      if (srcMode) return;
      closePop();
      if (c === 'img') { $('.e-file', d).click(); return; }
      if (c === 'vid') { vidBox(); return; }
      if (c === 'part') { partBox(); return; }
      if (c === 'hb') { hbBox(null); return; }
      if (c === 'nb') { nbOpen(); return; }
      if (c === 'sheet') { sheetBox(null); return; }
      if (c === 'bag') { restore(); record(); putBlk('<div class="lh-cd c-bag" data-v="{}">' + CARDS.bag.h() + '</div>', 'bag'); return; }
      if (/^k:/.test(c)) { cardBox(c.slice(2), null); return; }
      if (c === 'exc') { exSend(); return; } if (c === 'asc') { ascBox(); return; } if (c === 'sms') { smsBox(null); return; } if (c === 'pics') { picsBox(null); return; } if (c === 'link') { linkBox(null); return; } if (c === 'am') { amBox(null); return; }
      restore();
      if (c === 'bold' || c === 'underline' || c === 'strikeThrough') document.execCommand(c);
      else if (c === 'act') { var s3 = getSelection(); if (!s3.rangeCount || s3.isCollapsed) { msg.textContent = '지문 글자를 골라 주세요'; return; } var t3 = s3.toString(); document.execCommand('insertText', false, '*' + t3.replace(/^\*|\*$/g, '') + '*'); }
      else if (c === 'spo') {
        var s6 = getSelection(), t6 = s6.rangeCount ? s6.toString() : ''; if (!t6.trim()) { msg.textContent = '숨길 글자를 먼저 골라 주세요'; return; }
        if (/\n/.test(t6.trim())) { msg.textContent = '숨김은 한 줄 안에서만 돼요. 줄마다 따로 골라 주세요'; return; }
        document.execCommand('insertText', false, /^\|\|[\s\S]+\|\|$/.test(t6) ? t6.slice(2, -2) : '||' + t6 + '||'); msg.textContent = '올린 글에서 ||사이||가 가려지고, 누르면 보여요';
      }
      else if (c === 'hr') document.execCommand('insertHTML', false, '<hr><p><br></p>');
      else if (c === 'clear') { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, 'p'); }
      else if (c === 'h3') document.execCommand('formatBlock', false, 'h3');
      else if (c === 'quote') document.execCommand('formatBlock', false, 'blockquote');
      else if (c === 'fold') document.execCommand('insertHTML', false, '<div data-ke-type="moreLess" data-text-more="더보기" data-text-less="닫기"><a class="btn-toggle-moreless">더보기</a><div class="moreless-content"><p># 접은글 제목</p><p>접힌 내용을 써요</p></div></div><p><br></p>');
      after();
    }); });
    /* 이름 버튼: 미나진: / 바이퍼: / *지문* + 엔터 치면 번갈아 */
    var nmr = $('.lh-nmr', d), NMRE = /^[\s\u200b]*(미나진|바이퍼|Minajin|VIPER)\s*[:：][\s\u200b]*/i, altOn = true;
    try { altOn = localStorage.getItem('lh_alt') !== '0'; } catch (er) {}
    $('.al', nmr).classList.toggle('on', altOn);
    function nmTop() { var a = $('.lh-tools', d), b = $('.lh-tr', d); b.style.top = a.offsetHeight + 'px'; nmr.style.top = (a.offsetHeight + b.offsetHeight) + 'px'; }
    if (window.ResizeObserver) { var nro = new ResizeObserver(nmTop); nro.observe($('.lh-tr', d)); nro.observe($('.lh-tools', d)); } nmTop();
    /* 작은 도구 버튼: 위 도구 줄이 화면 밖으로 나가면 오른쪽 아래에 뜨고, 누르면 도구가 바로 그 자리에 열림 (키보드 위) */
    (function () {
      var box = $('.lh-box', d), top0 = $('.e-notice', d).closest('label'), vv = null, open = false, hold = null;
      var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'lh-tfab'; fb.hidden = true; fb.setAttribute('aria-label', '글쓰기 도구 열기'); fb.textContent = '가';
      var pn = document.createElement('div'); pn.className = 'lh-tpan'; pn.hidden = true; pn.innerHTML = '<div class="tb"><b>글쓰기 도구</b><button type="button" aria-label="도구 닫기">✕</button></div><div class="bd"></div>';
      box.appendChild(fb); box.appendChild(pn);
      function view() { return vv ? { t: vv.offsetTop, b: vv.offsetTop + vv.height } : { t: 0, b: innerHeight }; }
      function place() {
        if (!d.isConnected) { off(); return; }
        var kb = !!(window.frameElement && window.frameElement.dataset.kb); pn.classList.toggle('kb', kb); var v = view(), gone = top0.getBoundingClientRect().bottom + 12 < v.t, up = Math.max(0, document.documentElement.clientHeight - v.b);
        if (open && !gone) shut();
        fb.hidden = !gone || open || !hbBar.hidden || !imBar.hidden; var ft = document.documentElement.clientHeight - $('.lh-bf', d).getBoundingClientRect().top; fb.style.bottom = Math.max(up + 16, ft + 10) + 'px'; /* 발행 줄은 안 가리게 */ pn.style.bottom = (up + 8) + 'px'; pn.style.maxHeight = Math.max(170, Math.round((v.b - v.t) * .62)) + 'px'; if (open) d.style.paddingBottom = (pn.offsetHeight + 40) + 'px';
      }
      function show() {
        var L = [$('.lh-tools', d), $('.lh-tr', d), pop, $('.lh-nbbar', d), nmr], h = nmr.getBoundingClientRect().bottom - L[0].getBoundingClientRect().top, sy = d.scrollTop;
        hold = document.createElement('div'); hold.style.cssText = 'flex:none;height:' + h + 'px'; L[0].before(hold);
        L.forEach(function (x) { x.lhBack = document.createComment(''); x.before(x.lhBack); $('.bd', pn).appendChild(x); });
        var tip = $('.lh-bb > .lh-tip', d); if (tip) { tip.lhHid = true; tip.style.display = 'none'; }
        pn.hidden = false; open = true; place(); d.scrollTop = sy; lift();
      }
      function shut() {
        if (!open) return; var sy = d.scrollTop; open = false;
        [$('.lh-tools', pn), $('.lh-tr', pn), pop, $('.lh-nbbar', pn), nmr].forEach(function (x) { x.lhBack.replaceWith(x); });
        var tip = $('.lh-bb > .lh-tip', d); if (tip && tip.lhHid) tip.style.display = ''; hold.remove(); hold = null; pn.hidden = true; d.style.paddingBottom = ''; d.scrollTop = sy; place();
      }
      function lift() { /* 쓰던 줄이 도구에 가리면 살짝 올리기 */
        d.style.paddingBottom = (pn.offsetHeight + 40) + 'px'; var s8 = getSelection(); if (!s8.rangeCount || !ed.contains(s8.anchorNode)) return; var g = s8.getRangeAt(0).getBoundingClientRect(), n = s8.anchorNode; if (!g.height) g = (n.nodeType === 1 ? n : n.parentNode).getBoundingClientRect();
        var o = g.bottom + 14 - pn.getBoundingClientRect().top; if (o > 0) d.scrollTop += o;
      }
      [fb, pn].forEach(function (x) { x.addEventListener('mousedown', function (e) { if (!e.target.closest('input,textarea,select')) e.preventDefault(); }); });
      fb.addEventListener('click', show); $('.tb button', pn).addEventListener('click', shut); $('.bd', pn).addEventListener('click', function () { setTimeout(function () { if (open) { place(); lift(); } }, 30); });
      var q9 = 0, soon = function () { if (!q9) q9 = requestAnimationFrame(function () { q9 = 0; place(); }); }, late = function () { soon(); setTimeout(place, 350); };
      var kbf = function () { place(); if (open) lift(); setTimeout(function () { place(); if (open) lift(); }, 60); }; window.addEventListener('lh-kb', kbf);
      function off() { window.removeEventListener('lh-kb', kbf); window.removeEventListener('scroll', soon, true); window.removeEventListener('resize', soon); document.removeEventListener('selectionchange', soon); if (vv) { vv.removeEventListener('resize', soon); vv.removeEventListener('scroll', soon); } }
      window.addEventListener('scroll', soon, true); window.addEventListener('resize', soon); document.addEventListener('selectionchange', soon); if (vv) { vv.addEventListener('resize', soon); vv.addEventListener('scroll', soon); }
      d.addEventListener('click', late); ed.addEventListener('focus', late); ed.addEventListener('blur', late); place();
    })();
    function nmTxt(b) { return (b.textContent || '').replace(/[\u200b\u00a0]/g, ' '); }
    function nmCaret(node, off) { var g = document.createRange(), s5 = getSelection(); g.setStart(node, off); g.collapse(true); s5.removeAllRanges(); s5.addRange(g); }
    function nmEnd(b) { var g = document.createRange(), s5 = getSelection(); g.selectNodeContents(b); g.collapse(false); s5.removeAllRanges(); s5.addRange(g); }
    /* 커서가 있는 줄을 <p> 한 줄로 (맨글자·div·<br> 줄바꿈도 정리) */
    function nmTidy() { toLines(ed); }
    function nmBlk(n) { return n.closest('p') || (ed.contains(n) && (n = n.closest('h1,h2,h3,h4,h5,h6,li,blockquote')) && ed.contains(n) ? n : null); }
    /* 한 줄에서 일부만 골랐으면 고른 말만 따로 한 줄로 떼기 (문장부호만 빠졌으면 줄 전체로 봐요) */
    function nmSplit(q, m1, m2) {
      if (!q.contains(m1) || !q.contains(m2)) return;
      var g1 = document.createRange(), g2 = document.createRange(), W = /[0-9A-Za-z\u00c0-\u024f\u3040-\u30ff\u3131-\u318e\u3400-\u9fff\uac00-\ud7a3]/;
      g1.setStart(q, 0); g1.setEndBefore(m1); g2.setStartAfter(m2); g2.setEnd(q, q.childNodes.length);
      var t1 = g1.toString(), t2 = g2.toString(), w1 = W.test(t1.replace(NMRE, '')), w2 = W.test(t2);
      if (t1.replace(/[^*]/g, '').length % 2) return; /* *지문* 한가운데는 안 자르기 */
      function cut(g, where) { var n = q.cloneNode(false); n.removeAttribute('id'); n.appendChild(g.extractContents()); nmTrim(n); q[where](n); }
      if (w2) cut(g2, 'after'); if (w1) cut(g1, 'before'); if (w1 || w2) nmTrim(q);
    }
    function nmTrim(q) {
      var w = document.createTreeWalker(q, 4), t, L = []; while ((t = w.nextNode())) if (t.length) L.push(t); if (!L.length) return;
      L[0].data = L[0].data.replace(/^[\s\u200b]+/, ''); t = L[L.length - 1]; t.data = t.data.replace(/[\s\u200b]+$/, '');
    }
    function nmLines() { /* 고른 줄들 (안 골랐으면 커서 줄 하나) */
      var s5 = getSelection(); if (!s5.rangeCount || !ed.contains(s5.anchorNode)) nmEnd(ed);
      var g = s5.getRangeAt(0).cloneRange(), many = !g.collapsed, m1 = document.createElement('span'), m2 = document.createElement('span');
      g.collapse(false); g.insertNode(m2); if (many) { g = s5.getRangeAt(0).cloneRange(); g.collapse(true); g.insertNode(m1); }
      if (many) { /* 전체 선택: 줄 바깥에 걸린 표시는 가까운 줄 안으로 (빈 줄이 안 생기게) */
        var n1 = m1.parentNode === ed && m1.nextSibling, n2 = m2.parentNode === ed && m2.previousSibling;
        if (n1 && /^(P|H[1-6])$/.test(n1.nodeName)) n1.insertBefore(m1, n1.firstChild);
        if (n2 && /^(P|H[1-6])$/.test(n2.nodeName)) n2.appendChild(m2);
      }
      nmTidy();
      var a = nmBlk(many ? m1 : m2), z = nmBlk(m2), out;
      if (many && a && z && a !== z) out = $$('p,h1,h2,h3,h4,h5,h6,li,blockquote', ed).filter(function (q) { return !$('p,h1,h2,h3,h4,h5,h6,li', q); }).filter(function (q) { return (q === a || a.compareDocumentPosition(q) & 4) && (q === z || z.compareDocumentPosition(q) & 2); });
      else { if (!z) { var top = m2; while (top.parentNode !== ed) top = top.parentNode; z = document.createElement('p'); if (top === m2) { ed.insertBefore(z, m2); z.appendChild(m2); } else top.after(z); } out = [z]; }
      if (many && out.length > 1) { /* 아이폰에서 줄 전체를 고르면 옆줄 끝·처음까지 걸려요: 글자를 안 고른 줄은 빼기 */
        var ga = document.createRange(), gz = document.createRange(); ga.setStartAfter(m1); ga.setEnd(a, a.childNodes.length); gz.setStart(z, 0); gz.setEndBefore(m2);
        if (!/[^\s\u200b]/.test(gz.toString())) out.pop();
        if (out.length > 1 && !/[^\s\u200b]/.test(ga.toString())) out.shift();
        if (out.length === 1) { if (!out[0].contains(m1)) out[0].insertBefore(m1, out[0].firstChild); if (!out[0].contains(m2)) out[0].appendChild(m2); }
      }
      return { ps: out, many: many, m1: m1, m2: m2 };
    }
    function nmCut(q) { /* 앞 이름 지우기 */
      var m = (q.textContent || '').match(NMRE); if (!m) return; var left = m[0].length, w = document.createTreeWalker(q, 4), t, L = [];
      while ((t = w.nextNode())) L.push(t); L.some(function (t2) { var k = Math.min(left, t2.length); t2.deleteData(0, k); left -= k; return !left; });
    }
    function nmPut(q, nm) {
      nmCut(q); if (q.lastChild && q.lastChild.nodeName === 'BR') q.lastChild.remove();
      q.insertBefore(document.createTextNode(nm + ':' + (nmTxt(q).trim() ? ' ' : '\u00a0')), q.firstChild);
    }
    function nmNew(q, nm) {
      var n = document.createElement('p'); if (q.getAttribute('style')) n.setAttribute('style', q.getAttribute('style'));
      if (nm) { nmPut(n, nm); q.after(n); nmEnd(n); } else { n.innerHTML = '<br>'; q.after(n); nmCaret(n, 0); } return n;
    }
    function nmShow() { var s5 = getSelection(), n = s5.rangeCount && s5.anchorNode; n = n && (n.nodeType === 1 ? n : n.parentNode); if (n && n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); }
    nmr.addEventListener('click', function (e) {
      if (e.target.closest('[data-pop]')) { setTimeout(function () { if (!pop.hidden) pop.scrollIntoView({ block: 'center' }); }, 0); return; }
      var bi = e.target.closest('[data-in]'); if (bi && !srcMode) { restore(); record(); var s5 = getSelection(), q5 = s5.rangeCount && ed.contains(s5.anchorNode) ? s5.anchorNode : null; while (q5 && q5.parentNode !== ed) q5 = q5.parentNode; var p5 = document.createElement('p'); p5.textContent = bi.dataset.in + ' 속마음: '; if (q5 && q5.nodeType === 1 && !q5.textContent.trim() && !q5.querySelector('img')) q5.replaceWith(p5); else if (q5) q5.after(p5); else ed.appendChild(p5); var r5 = document.createRange(); r5.selectNodeContents(p5); r5.collapse(false); s5.removeAllRanges(); s5.addRange(r5); after(); return; }
      var b = e.target.closest('[data-nm]'), nm = b && b.dataset.nm; if (!b || srcMode) return; closePop();
      if (nm === 'alt') { altOn = !altOn; b.classList.toggle('on', altOn); try { localStorage.setItem('lh_alt', altOn ? '1' : '0'); } catch (er) {} msg.textContent = altOn ? '엔터를 치면 상대 이름이 저절로 나와요' : '엔터를 쳐도 이름이 안 나와요'; return; }
      restore(); record(); var L = nmLines(), q = L.ps[0], ps = L.ps;
      if (nm === '*') {
        if (L.many && ps.length === 1) { var g = document.createRange(); g.setStartAfter(L.m1); g.setEndBefore(L.m2); var t = g.toString().replace(/^\*|\*$/g, ''); g.deleteContents(); var tn = document.createTextNode('*' + t + '*'); L.m2.before(tn); nmCaret(tn, tn.length); }
        else if (L.many) { ps.forEach(function (x) { var t = nmTxt(x).trim(); if (t && !/^\*.*\*$/.test(t)) { x.insertBefore(document.createTextNode('*'), x.firstChild); x.appendChild(document.createTextNode('*')); } }); nmEnd(ps[ps.length - 1]); }
        else {
          if (q.lhAuto && !nmTxt(q).replace(NMRE, '').trim()) nmCut(q);
          var pre = document.createRange(); pre.setStart(q, 0); pre.setEndBefore(L.m2); var ps2 = pre.toString(), sn = document.createTextNode((/[^\s*]$/.test(ps2) ? ' ' : '') + '**');
          L.m2.before(sn); if (q.lastChild && q.lastChild.nodeName === 'BR') q.lastChild.remove(); nmCaret(sn, sn.length - 1);
        }
        L.m1.remove(); L.m2.remove();
      } else {
        if (L.many && ps.length === 1) nmSplit(q, L.m1, L.m2);
        L.m1.remove(); L.m2.remove();
        if (ps.length > 1) { ps.forEach(function (x) { if (nmTxt(x).trim()) nmPut(x, nm); }); nmEnd(ps[ps.length - 1]); }
        else {
          var tx = nmTxt(q), has = NMRE.test(tx), rest = tx.replace(NMRE, '').trim();
          if (!L.many && rest && (has || /^\*/.test(rest))) q = nmNew(q, nm); else { nmPut(q, nm); nmEnd(q); }
          q.lhAuto = false;
        }
      }
      ed.normalize(); after(); nmShow();
    });
    ed.addEventListener('beforeinput', function (e) {
      var ent = e.inputType === 'insertParagraph'; if (!ent && e.inputType !== 'deleteContentBackward') return;
      var s5 = getSelection(); if (!s5.rangeCount || !s5.isCollapsed) return;
      var n = s5.anchorNode, q = (n.nodeType === 1 ? n : n.parentNode).closest('p'); if (!q || !ed.contains(q)) return;
      var tx = nmTxt(q), m = tx.match(NMRE), rest = tx.replace(NMRE, '').trim();
      if (m && !rest) { e.preventDefault(); record(); q.innerHTML = '<br>'; q.lhAuto = false; nmCaret(q, 0); after(); return; }   /* 이름만 있는 줄에서 엔터·지우기 → 빈 줄 */
      if (!ent) return;
      var g = document.createRange(); g.selectNodeContents(q); g.setStart(n, s5.anchorOffset); var tail = g.toString().replace(/[\u200b\s]/g, '');
      if (tail && !(tail === '*' && rest.replace(/[^*]/g, '').length % 2 === 0)) return;
      if (!(m && altOn) && !tail) return;
      e.preventDefault(); record();
      var nx = m && altOn ? (/미나진/.test(m[1]) ? '바이퍼' : /minajin/i.test(m[1]) ? (m[1] === 'MINAJIN' ? 'VIPER' : m[1] === 'Minajin' ? 'Viper' : 'viper') : /viper/i.test(m[1]) ? (m[1] === 'VIPER' ? 'MINAJIN' : m[1] === 'Viper' ? 'Minajin' : 'minajin') : '미나진') : ''; var nq = nmNew(q, nx); nq.lhAuto = !!nx; after(); nmShow();
    });
    if (id) {
      msg.textContent = '불러오는 중…';
      call('/rest/v1/posts?select=*&blog=eq.lovedental&id=eq.' + id).then(function (r) {
        cur = r && r[0]; if (!cur) { msg.textContent = '기록을 찾지 못했어요'; return; }
        $('.e-title', d).value = cur.title; $('.e-cat', d).value = cur.category;
        if (cur.category && $('.e-cat', d).value !== cur.category) { $('.e-cat', d).insertAdjacentHTML('beforeend', '<option value="' + esc(cur.category) + '">' + esc(catN(cur.category)) + '</option>'); $('.e-cat', d).value = cur.category; }
        setVis(cur.visibility); $('.e-hint', d).value = cur.hint || ''; $('.e-tags', d).value = cur.tags || ''; tagUI(); $('.e-notice', d).checked = cur.is_notice; ed.innerHTML = cur.body; optSet(optRead(ed), true); hbLock(); fonts(ed); hist = []; hi = -1; record(); nbSync(); hadPw = !!cur.pw_hash;
        $('.e-pw', d).placeholder = hadPw ? '바꿀 때만 적기' : '비우면 기본 번호';
        msg.textContent = cur.is_draft ? '임시저장된 기록이에요' : '';
        if (cur.is_draft) schedAll().then(function (m) { schAt = m[cur.id] || null; schShow(); }).catch(function () {});
        asOffer(); xAdd();
      }).catch(function () { msg.textContent = '불러오지 못했어요'; });
    } else { $('.e-pw', d).placeholder = '비우면 기본 번호'; record(); }
    /* 자동 저장: 이 기기에만. 글을 고칠 때마다 1.5초 뒤에, 화면을 벗어날 때 바로 */
    var AK = 'lh_auto', asid = Date.now() + '' + Math.random(), asT = null, asOn = false, asMark = document.createElement('small'); asMark.className = 'lh-as'; $('.lh-bh', d).insertBefore(asMark, $('.lh-bh', d).children[1] || null);
    function asAll() { try { return JSON.parse(localStorage.getItem(AK)) || []; } catch (e) { return []; } }
    function asPut(L) { while (L.length) { try { localStorage.setItem(AK, JSON.stringify(L)); return true; } catch (e) { if (L.length < 2) return false; L.pop(); } } try { localStorage.removeItem(AK); } catch (e) {} return true; }
    function asKey() { return String((cur && cur.id) || id || 'new'); }
    function asDrop(sid) { asPut(asAll().filter(function (x) { return x.sid !== sid; })); }
    function asSave() {
      clearTimeout(asT); asT = null; if (!asOn || !d.isConnected) return; asOn = false;
      var h = srcMode ? $('.lh-src', d).value : ed.innerHTML, ti = $('.e-title', d).value; if (!ti.trim() && !ed.textContent.trim() && !$('img,video,iframe,[data-lh-html]', ed)) { asDrop(asid); return; }
      var L = asAll().filter(function (x) { return x.sid !== asid; }); L.unshift({ sid: asid, k: asKey(), t: Date.now(), title: ti, cat: $('.e-cat', d).value, tags: $('.e-tags', d).value, vis: vis, hint: $('.e-hint', d).value, ntc: $('.e-notice', d).checked, opt: $('.e-opt', d).value, h: h });
      var ok = asPut(L.slice(0, 6)), n = new Date(); asMark.textContent = ok ? '자동 저장됨 ' + n.getHours() + ':' + p2(n.getMinutes()) : '자동 저장 못 함 (임시저장을 눌러 주세요)';
    }
    function asTouch() { asOn = true; clearTimeout(asT); asT = setTimeout(asSave, 1500); }
    function asOffer() {
      var up = cur ? new Date(cur.updated_at || 0).getTime() : 0, old = asAll().filter(function (x) { return x.k === asKey() && x.sid !== asid && x.t > up && x.h !== (cur ? cur.body : ''); })[0], w = $('.lh-rec', d); if (w) w.remove(); if (!old) return;
      var t = new Date(old.t), tx = document.createElement('div'); tx.innerHTML = String(old.h).replace(/<(img|video|iframe|audio|source)\b[^>]*>/gi, ''); w = document.createElement('div'); w.className = 'lh-rec';
      w.innerHTML = '<p><b>쓰다 만 글이 있어요</b><small>' + (t.getMonth() + 1) + '/' + t.getDate() + ' ' + t.getHours() + ':' + p2(t.getMinutes()) + ' · ' + esc((old.title || '제목 없음') + ' — ' + tx.textContent.trim().slice(0, 40)) + '</small></p><button type="button" class="lh-btn a">지우기</button><button type="button" class="lh-btn r b">이어서 쓰기</button>';
      $('.lh-bb', d).insertBefore(w, $('.lh-bb', d).firstChild);
      $('.a', w).onclick = function () { asDrop(old.sid); asOffer(); };
      $('.b', w).onclick = function () {
        if (srcMode) setSrc(false); $('.e-title', d).value = old.title || ''; if (old.cat) $('.e-cat', d).value = old.cat; $('.e-tags', d).value = old.tags || ''; tagUI(); $('.e-hint', d).value = old.hint || ''; $('.e-notice', d).checked = !!old.ntc; if (old.vis) setVis(old.vis);
        optSet((function () { try { return JSON.parse(old.opt) || {}; } catch (e) { return {}; } })(), true); record(); ed.innerHTML = old.h; $$('.lh-hbsel', ed).forEach(function (x) { x.classList.remove('lh-hbsel'); }); hbLock(); after(); w.remove(); asDrop(old.sid); if (add) xAdd(); asOn = true; asSave(); if (!add) msg.textContent = '이어서 쓰면 돼요';
      };
    }
    d.addEventListener('input', function (e) { if (!e.target.closest('.lh-pop,.e-pw')) asTouch(); });
    function asLeave() { if (!d.isConnected) { document.removeEventListener('visibilitychange', asLeave); window.removeEventListener('pagehide', asLeave); return; } if (asOn) asSave(); }
    document.addEventListener('visibilitychange', asLeave); window.addEventListener('pagehide', asLeave);
    d.addEventListener('click', function (e) { if ((e.target === d || e.target.closest('.x')) && asOn) asSave(); }, true);
    if (!id) { asOffer(); xAdd(); }
    function xAdd() { /* 글 맨 끝에 한 줄 띄고 이어붙이기 */
      if (!add) return; if (srcMode) setSrc(false); record();
      var l = ed.lastElementChild; while (l && l.tagName === 'P' && !l.textContent.trim() && !l.querySelector('img,br+br')) { var pv = l.previousElementSibling; l.remove(); l = pv; }
      var had = !!(ed.textContent.trim() || $('img,video,iframe', ed)), bx = document.createElement('div'); bx.innerHTML = (had ? '<p><br></p>' : '') + add.h; var f = bx.children[had ? 1 : 0], n = bx.children.length - (had ? 1 : 0);
      while (bx.firstChild) ed.appendChild(bx.firstChild); hbLock();
      if (add.t && !$('.e-title', d).value.trim()) $('.e-title', d).value = add.t;
      after(); msg.textContent = '발췌에서 온 글을 ' + (had ? '맨 끝에 붙였어요' : '넣었어요') + ' (' + n + '줄). 아직 저장 전이에요';
      if (f) setTimeout(function () { f.scrollIntoView({ block: 'center' }); }, 60);
    }
    /* 예약 */
    var schAt = null;
    function schShow() { $('.e-sch', d).textContent = schAt ? '예약 ' + schedFmt(schAt) : '예약'; $('.e-sch', d).classList.toggle('k', !!schAt); if (schAt) msg.textContent = schedFmt(schAt) + '에 발행돼요'; }
    function schBox() {
      var m = modal('<div class="lh-bh"><b>예약 발행</b><button class="x" type="button">✕</button></div><div class="lh-bb"><div class="lh-gchips lh-schq"></div><label class="f">발행할 날짜와 시간<input type="datetime-local" class="lh-scht" style="height:44px;padding:0 10px;border:2px solid #111;border-radius:10px;font:inherit;font-size:16px;color:#111;background:#fff;box-sizing:border-box;width:100%;-webkit-appearance:none"></label>' + (cur && !cur.is_draft ? '<p class="lh-tip" style="margin:0">지금 올라가 있는 글이에요. 예약하면 그 시간까지 안 보이다가 다시 올라와요.</p>' : '') + '<p class="lh-msg"></p></div><div class="lh-bf">' + (schAt ? '<button class="lh-btn lh-scx" type="button" style="margin-right:auto">예약 취소</button>' : '') + '<button class="lh-btn r lh-ok" type="button">예약하기</button></div>', 'sm');
      var inp = $('.lh-scht', m), mm = $('.lh-msg', m), ok = $('.lh-ok', m);
      function put(t) { inp.value = t.getFullYear() + '-' + p2(t.getMonth() + 1) + '-' + p2(t.getDate()) + 'T' + p2(t.getHours()) + ':' + p2(t.getMinutes()); }
      function at(add, h) { var t = new Date(); t.setDate(t.getDate() + add); t.setHours(h, 0, 0, 0); return t; }
      var Q = [['1시간 뒤', new Date(Date.now() + 36e5)], ['오늘 밤 12시', at(1, 0)], ['내일 아침 9시', at(1, 9)], ['내일 밤 9시', at(1, 21)]];
      Q.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; b.onclick = function () { put(x[1]); mm.textContent = ''; }; $('.lh-schq', m).appendChild(b); });
      put(schAt ? new Date(schAt) : Q[2][1]);
      ok.disabled = true;
      schedAll().then(function () { ok.disabled = false; }).catch(function (er) { mm.textContent = er.status === 404 ? '예약 준비가 아직 안 됐어요. Supabase에서 예약 발행 SQL을 한 번 실행해 주세요' : '예약을 불러오지 못했어요. 잠시 뒤에 다시 해 주세요'; });
      ok.onclick = function () {
        var t = new Date(inp.value); if (!inp.value || isNaN(t)) { mm.textContent = '날짜와 시간을 골라 주세요'; return; }
        if (t.getTime() < Date.now() + 30000) { mm.textContent = '지금보다 뒤로 골라 주세요'; return; }
        m.remove(); save(true, t.toISOString());
      };
      var cx = $('.lh-scx', m); if (cx) cx.onclick = function () { schedDel(cur.id).then(function () { schAt = null; m.remove(); schShow(); msg.textContent = '예약을 취소했어요. 임시저장으로 남아 있어요'; }).catch(function () { mm.textContent = '취소하지 못했어요. 다시 해 주세요'; }); };
    }
    $('.e-sch', d).onclick = schBox;
    function build() {
      if (srcMode) setSrc(false);
      var tmp = document.createElement('div'); tmp.innerHTML = ed.innerHTML;
      $$('[data-lh-html]', tmp).forEach(function (x) { x.removeAttribute('contenteditable'); x.classList.remove('lh-hbsel', 'lh-hbflash'); if (!x.className) x.removeAttribute('class'); });
      $$('.lh-imsel', tmp).forEach(function (x) { x.classList.remove('lh-imsel'); });
      if (!$('.e-notice', d).checked && !/prompt|프롬프트/i.test($('.e-cat', d).value)) toLines(tmp);
      var lp = tmp.lastElementChild; if (lp && lp.tagName === 'P' && NMRE.test(lp.textContent) && !lp.textContent.replace(NMRE, '').trim() && !lp.querySelector('img')) lp.remove(); /* 맨 끝에 남은 빈 이름 줄 */
      $$('[style=""]', tmp).forEach(function (x) { x.removeAttribute('style'); });
      $$('figcaption', tmp).forEach(function (f) { if (!f.textContent.trim()) f.remove(); });
      $$("div[data-ke-type='moreLess']", tmp).forEach(function (x) { x.classList.remove('open'); x.removeAttribute('data-lh'); });
      var tags = $('.e-tags', d).value.split(/[,，]/).map(function (t) { return t.replace(/^#/, '').trim(); }).filter(Boolean).join(', ');
      return { html: ($('.e-notice', d).checked || /prompt|프롬프트/i.test($('.e-cat', d).value) ? '' : optHtml(optGet())) + tmp.innerHTML, tags: tags };
    }
    /* 미리보기: 진짜 글 화면을 그대로 띄워요 (저장·발행은 안 해요) */
    function preview() {
      if (vup) { msg.textContent = '영상이 다 올라갈 때까지 기다려 주세요'; return; }
      var B = build(), at = schAt || (cur && !cur.is_draft && cur.created_at) || new Date().toISOString();
      window.__lhPv = { id: 'preview', title: $('.e-title', d).value.trim(), category: $('.e-cat', d).value, body: B.html, tags: B.tags, visibility: 'public', is_notice: $('.e-notice', d).checked, is_draft: false, created_at: at };
      parent.__pv(window.__lhPv); return; var o = document.createElement('div'), wide = innerWidth >= 860; o.className = 'lh-pvd';
      o.innerHTML = '<div class="lh-pvb"><b>미리보기</b>' + (wide ? '<span class="sg"><button type="button" class="on" data-w="0">아이패드</button><button type="button" data-w="390">폰</button></span>' : '') + '<button type="button" class="x" aria-label="미리보기 닫기">✕</button></div><div class="lh-pvw"><p>글을 펴는 중이에요…</p><iframe title="미리보기" src="/?note=preview"></iframe></div>';
      document.body.appendChild(o);
      var f = $('iframe', o), tm = setTimeout(function () { $('p', o).textContent = '아직 안 떠요. 닫고 다시 눌러 주세요'; }, 15000);
      window.__lhPvOk = function () { clearTimeout(tm); setTimeout(function () { f.classList.add('on'); $('p', o).hidden = true; }, 250); };
      function shut() { clearTimeout(tm); o.remove(); window.__lhPv = null; document.removeEventListener('keydown', k); } function k(e) { if (e.key === 'Escape') shut(); } document.addEventListener('keydown', k);
      $('.x', o).onclick = shut; $$('[data-w]', o).forEach(function (b) { b.onclick = function () { $$('[data-w]', o).forEach(function (x) { x.classList.toggle('on', x === b); }); f.style.maxWidth = +b.dataset.w ? b.dataset.w + 'px' : ''; }; });
    }
    $('.e-pv', d).onclick = preview;
    function save(draft, when) {
      var title = $('.e-title', d).value.trim(), pw = $('.e-pw', d).value;
      if (vup) { msg.textContent = '영상이 다 올라갈 때까지 기다려 주세요'; return; }
      if (!title) { msg.textContent = '제목을 적어 주세요'; return; }
      /* 보호글 비밀번호를 비워 두면 저장소가 기본 비밀번호를 넣어요 */
      var B = build(), tags = B.tags;
      var row = { title: title, category: $('.e-cat', d).value, body: B.html, tags: tags, visibility: vis, is_notice: $('.e-notice', d).checked, is_draft: !!draft, hint: $('.e-hint', d).value.trim() || null, updated_at: new Date().toISOString() };
      if (!draft && cur && cur.is_draft) row.created_at = new Date().toISOString(); /* 임시저장 글을 발행하면 발행한 때로 */
      $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = true; }); msg.textContent = when ? '예약하는 중…' : draft ? '임시저장 중…' : '발행 중…';
      var pr = cur ? call('/rest/v1/posts?id=eq.' + cur.id, { method: 'PATCH', body: row, prefer: 'return=representation' }) : call('/rest/v1/posts', { method: 'POST', body: row, prefer: 'return=representation' });
      pr.then(function (r) {
        var p = r && r[0]; if (!p) throw new Error('save'); cur = p;
        if (vis === 'protected' && pw) return rpc('set_post_password', { p_id: p.id, p_pw: pw }).then(function () { hadPw = true; return p; });
        return p;
      }).then(function (p) {
        try { localStorage.removeItem(LIST_KEY); } catch (e) {}
        clearTimeout(asT); asOn = false; asDrop(asid); asMark.textContent = '';
        if (when) return schedSet(p.id, when).then(function () { schAt = when; $('.e-pw', d).value = ''; $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); schShow(); msg.textContent = schedFmt(when) + '에 발행되게 예약했어요 ✓'; },
          function () { $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); msg.textContent = '글은 임시저장했는데 예약은 못 걸었어요. 다시 해 주세요'; });
        if (!draft && schAt) schedDel(p.id).catch(function () {});
        if (draft) { msg.textContent = schAt ? '저장했어요 ✓ ' + schedFmt(schAt) + ' 예약은 그대로예요' : '임시저장했어요 ✓'; $('.e-pw', d).value = ''; $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); return; }
        parent.__nav('post', p.id);
      }).catch(function () { msg.textContent = '저장하지 못했어요. 다시 해 주세요'; $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); });
    }
    $('.e-draft', d).onclick = function () { save(true); };
    $('.e-pub', d).onclick = function () { save(false); };
    var del = $('.e-del', d);
    if (del) del.onclick = function () { confirmBox('이 진료 기록을 지울까요? 30일 동안은 의료 폐기물 통에서 되살릴 수 있어요.', function () { call('/rest/v1/posts?id=eq.' + id, { method: 'DELETE' }).then(function () { try { localStorage.removeItem(LIST_KEY); } catch (e) {} parent.__nav('home'); }); }); };
    setTimeout(function () { $('.e-title', d).focus(); }, 60);
  }

  /* 치위생사 호출 메뉴 맨 아래 '원장실' 버튼 */
  function doorBtn() {
    $$('.nw-sheet').forEach(function (sh) {
      if ($('.lh-door', sh)) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'lh-door';
      b.innerHTML = isAdmin() ? '<b>원장실</b><small>글쓰기 · 내 진료 기록</small><i>→</i>' : '<b>원장실</b><small>관계자 외 출입 금지</small><i>🔑</i>';
      var ft = $('.nw-sh-ft', sh); if (ft) sh.insertBefore(b, ft); else sh.appendChild(b);
      b.onclick = function () {
        var dim = sh.closest('.nw-dim'); if (dim) dim.remove();
        if (!isAdmin()) { openLogin(); return; }
        fab(); var f = $('#lhFab'); if (f) f.click();
      };
    });
  }
  new MutationObserver(function () { doorBtn(); }).observe(document.documentElement, { childList: true, subtree: true });

  /* 들어가는 문: 맨 아래 저작권 글자 5번 / ?admin */
  function bindDoor() {
    var cp = $('.foot .copy'); if (cp) { var n = 0, t = null; cp.addEventListener('click', function () { n++; clearTimeout(t); t = setTimeout(function () { n = 0; }, 1500); if (n >= 5) { n = 0; openLogin(); } }); }
    if (q('admin') != null) openLogin();
    fab();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindDoor); else bindDoor();

  /* 폰: 진료과를 눌러 펼친 최신 글 5개에도 섞기 */
  function accMerge(href, rows) {
    var v = cachedList(); if (!v || !v.length) return rows;
    var m = String(href).replace(/^https?:\/\/[^/]+/, '').match(/^\/category\/?(.*)$/), cp = null;
    if (m && m[1]) { try { cp = decodeURIComponent(m[1].split(/[?#]/)[0]).replace(/\/+$/, ''); } catch (e) { cp = m[1]; } }
    var mine = v.filter(function (p) { return !cp || p.category === cp || p.category.indexOf(cp + '/') === 0; }).map(function (p) {
      var x = document.createElement('a'); x.innerHTML = rowHtml(p); x = x.firstChild; x._t = new Date(p.created_at).getTime(); return x; });
    var all = rows.map(function (x) { x._t = parseDt(((x.querySelector('.dt') || {}).textContent)); return x; }).concat(mine);
    return all.sort(function (a, b) { return b._t - a._t; });
  }
  /* 진료 상담 칸은 무조건 위→아래 (티스토리 댓글 모양이 뭘로 바뀌어도) */
  function mjStack() {
    $$('.cmts .mj-wrap').forEach(function (w) {
      var set = function (e, o) { for (var k in o) if (e.style.getPropertyValue(k) !== o[k] || e.style.getPropertyPriority(k) !== 'important') e.style.setProperty(k, o[k], 'important'); };
      set(w, { display: 'block', height: 'auto', 'min-height': '0px' });
      [].forEach.call(w.children, function (c) {
        if (c.classList.contains('mj-stamp') || c.tagName === 'BUTTON') return;
        if (c.matches('.mj-hd,.mj-chat,.tt-box-account,.tt-box-textarea,.tt-box-write,textarea,[contenteditable]') || c.querySelector('textarea,[contenteditable]')) set(c, { width: 'auto', 'max-width': 'none', float: 'none', position: 'relative' });
      });
    });
  }
  mjStack(); setInterval(mjStack, 700);
  /* 관리자(로그인한 기기)만: 깃허브에 새로 올린 파일을 뒤에서 미리 받아 둬서, 10분 안 기다려도 새로고침 한 번이면 바뀌게 */
  if (isAdmin()) setTimeout(function () {
    $$('script[src*="tomycommander.github.io/"]').forEach(function (x) { try { fetch(x.src, { mode: 'no-cors', cache: 'no-cache' }).catch(function () {}); } catch (e) {} });
  }, 2500);
  /* ── 글 검색 (메뉴의 돋보기). 보호글은 제목만 찾고 본문은 안 나와요. 티스토리에 있던 옛 글도 같이 찾아요 ── */
  function hitMark(t, k) { var o = '', l = t.toLowerCase(), q = k.toLowerCase(), i = 0, j; while ((j = l.indexOf(q, i)) >= 0) { o += esc(t.slice(i, j)) + '<mark>' + esc(t.slice(j, j + q.length)) + '</mark>'; i = j + q.length; } return o + esc(t.slice(i)); }
  function openSearch() {
    var d = modal('<div class="lh-bh"><b>진료 기록 찾기</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><form class="lh-sf" action="#"><input type="search" enterkeyhint="search" autocomplete="off" maxlength="50" placeholder="제목이나 대사" aria-label="찾을 말"><button type="submit" class="lh-btn r">찾기</button></form><div class="lh-sr" aria-live="polite"></div></div>');
    var inp = $('input', d), out = $('.lh-sr', d), no = 0, tm = null, last = '';
    function run() {
      clearTimeout(tm); var k = inp.value.trim(); if (k === last) return; last = k; var me = ++no;
      if (k.length < 2) { out.innerHTML = k ? '<p class="e">두 글자부터 찾을 수 있어요</p>' : ''; return; }
      var bad = false;
      var a = rpc('search_posts', { p_q: k }).then(function (r) { return (r || []).map(function (x) { return { id: x.id, u: noteLink(x.id), t: x.title, c: x.category && x.category.split('/').map(catN).join('/'), d: new Date(x.created_at), v: x.is_draft ? '임시저장' : x.visibility === 'protected' ? '보호' : x.visibility === 'private' ? '비공개' : '', dr: x.is_draft, s: x.snippet }; }); }).catch(function () { bad = true; return []; });
      var b = fetch('/search/' + encodeURIComponent(k), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
        var D = new DOMParser().parseFromString(h, 'text/html'), n = D.querySelector('.plist #listName'); if (!n || n.textContent.toLowerCase().indexOf(k.toLowerCase()) < 0) return [];
        return $$('.plist .rows > li > a', D).map(function (x) { var t = x.querySelector('.tt'), y = x.querySelector('.dt'); return { u: x.getAttribute('href'), t: t ? t.textContent.trim() : '', dt: y ? y.textContent.trim() : '' }; }).filter(function (x) { return x.t && x.u; });
      }).catch(function () { return []; });
      if (!out.children.length) out.innerHTML = '<p class="e">찾는 중…</p>';
      Promise.all([a, b]).then(function (r) {
        if (me !== no) return; var L = r[0].concat(r[1]);
        out.innerHTML = L.length ? '<p class="n">' + L.length + '개 찾았어요</p>' + L.map(function (x, i) { return '<a href="' + esc(x.u) + '" data-i="' + i + '"><b>' + hitMark(x.t, k) + (x.v ? '<i>' + x.v + '</i>' : '') + '</b>' + (x.s ? '<span>' + hitMark(x.s.trim(), k) + '</span>' : '') + '<small>' + esc([x.c, x.d ? x.d.getFullYear() + '.' + p2(x.d.getMonth() + 1) + '.' + p2(x.d.getDate()) : x.dt].filter(Boolean).join('  ')) + '</small></a>'; }).join('') : '<p class="e">' + (bad ? '지금은 찾지 못했어요. 잠시 뒤에 다시 해 주세요' : '‘' + esc(k) + '’ 들어간 기록이 없어요') + '</p>'; if (bad) last = '';
        $$('a', out).forEach(function (el) { el.onclick = function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); var x = L[+el.dataset.i]; d.remove(); if (x.dr) openEditor(x.id); else move(x.u); }; });
      });
    }
    inp.addEventListener('input', function (e) { clearTimeout(tm); if (!e.isComposing || inp.value.trim().length > 1) tm = setTimeout(run, 400); });
    $('.lh-sf', d).onsubmit = function (e) { e.preventDefault(); last = ''; run(); inp.blur(); };
    inp.focus();
  }
  (function () {
    var st = document.createElement('style'); st.textContent = '.nw-nav .nw-find{width:44px;padding:0!important;cursor:pointer;flex:none!important}.nw-nav .nw-find svg{display:block!important;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}@media(max-width:699px){.nw-nav:has(.nw-find){grid-template-columns:repeat(4,1fr) 40px!important}.nw-nav .nw-find{width:auto}}' +
      '.lh-sf{display:flex;gap:8px}.lh-sf input{flex:1;min-width:0;height:44px;padding:0 14px;border:2px solid #111;border-radius:12px;background:#fff;color:#111;font:inherit;font-size:16px;box-sizing:border-box;-webkit-appearance:none;outline-offset:2px}.lh-sf .lh-btn{flex:none}.lh-sr p{margin:6px 0;font-size:13.5px;color:#666}.lh-sr .e{padding:18px 0;text-align:center}.lh-sr a{display:block;padding:13px 2px;border-top:1.5px solid #111;color:#111;text-decoration:none}.lh-sr a b{display:block;font-size:16px;font-weight:900;overflow-wrap:anywhere}.lh-sr a i{display:inline-block;margin-left:7px;padding:0 7px;border:1.5px solid #111;border-radius:9px;font:700 11px/17px var(--font,sans-serif);vertical-align:2px}.lh-sr a span{display:block;margin:4px 0;font-size:14px;line-height:1.65;color:#444;overflow-wrap:anywhere}.lh-sr a small{font-size:12px;color:#777;white-space:pre-wrap}.lh-sr mark{background:none;color:#e2364a;font-weight:900}';
    document.head.appendChild(st);
    function put() { var n = $('.nw-nav'); if (!n || $('.nw-find', n)) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'patch nw-find'; b.setAttribute('aria-label', '글 검색'); b.innerHTML = '<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>'; b.onclick = openSearch; n.appendChild(b); }
    put(); document.addEventListener('DOMContentLoaded', put);
  })();
  /* ================================================================
     욱신 수 · 이전/다음 환자분 · 시력 검사표(글자 크기)
     ================================================================ */
  function voter() { var v = null; try { v = localStorage.getItem('lh_voter'); } catch (e) {} if (!v) { v = window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); }); try { localStorage.setItem('lh_voter', v); } catch (e) {} } return v; }
  function likePaint(k) {
    LK = k; var b = $('.lh-fake .btn_post', art), c = $('.lh-fake .uoc-count', art), n = $('[data-like-n]', art), pb = $('.pb-like', art), ln = $('.lh-lk', art);
    if (b) b.classList.toggle('like_on', k.m); if (c) c.textContent = k.t; if (n) n.textContent = k.t; if (pb) pb.classList.toggle('on', k.m);
    if (ln) { ln.hidden = !k.d; ln.innerHTML = '오늘 욱신 <b>' + k.d + '명</b>'; }
    try { if (k.m) localStorage.setItem('lh_like_' + NOTE, '1'); else localStorage.removeItem('lh_like_' + NOTE); } catch (e) {}
  }
  function likeAsk(on) { return rpc('like_post', { p_post_id: +POST.id, p_voter: voter(), p_on: on }).then(function (r) { r = r && r[0]; if (!r) throw new Error('x'); return { t: +r.total, d: +r.today, m: !!r.mine }; }); }
  function likeLoad() {
    var old = false; try { old = !!localStorage.getItem('lh_like_' + NOTE); } catch (e) {}
    likeAsk(null).then(function (k) { return old && !k.m ? likeAsk(true) : k; }).then(likePaint).catch(function () {}); /* 예전에 이 기기에서 누른 욱신도 세어 줘요 */
  }
  function likeTap() {
    if (!LK || LK.busy) return; var was = LK, on = !was.m;
    likePaint({ t: Math.max(0, was.t + (on ? 1 : -1)), d: Math.max(0, was.d + (on ? 1 : -1)), m: on, busy: 1 });
    likeAsk(on).then(likePaint, function (e) { likePaint(was); alertBox(/too_many/.test(e.message) ? '오늘은 욱신을 너무 많이 눌렀어요. 내일 다시 와 주세요' : '욱신을 접수하지 못했어요. 잠시 후 다시 눌러 주세요'); });
  }

  /* 티스토리 옛 글 목록 (10분 기억) */
  function oldPage(n) {
    var k = 'lh_tl' + n, c = null; try { c = JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) {}
    if (c && Date.now() - c.t < 6e5) return Promise.resolve(c.v);
    return fetch('/category?page=' + n, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('x'); return r.text(); }).then(function (h) {
      var v = $$('section.plist:not(.cv) .rows > li', new DOMParser().parseFromString(h, 'text/html')).map(function (li) {
        var a = $('a', li), t = $('.tt', li), sm = $('.sm', li); if (!a || !t) return null;
        return { u: a.getAttribute('href'), n: t.textContent.trim(), t: parseDt(($('.dt', li) || {}).textContent), p: !!(sm && /보호되어\s*있는\s*글|보호된\s*글|protected/i.test(sm.textContent)) };
      }).filter(Boolean);
      try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} return v;
    });
  }
  function pathOf(u) { try { return decodeURIComponent(new URL(u, location.href).pathname).replace(/\/$/, ''); } catch (e) { return u; } }
  function neighbours(box, me, at) { /* me: 지금 글 주소, at: 지금 글 시간(옛 글은 목록에서 찾아요) */
    var nav = $('.nav2', box), pb = $('.postbtns', box); if (!nav || !pb) return;
    var old = [], seen = {}, home = [];
    function step(n) {
      return oldPage(n).then(function (v) {
        var fresh = v.filter(function (x) { var p = pathOf(x.u); if (seen[p]) return false; seen[p] = 1; return true; }); if (!fresh.length) return;
        old = old.concat(fresh.filter(function (x) { return !/^\/entry\/prompt$/i.test(pathOf(x.u)); }));
        if (at == null) old.forEach(function (x) { if (pathOf(x.u) === me) at = x.t; });
        var low = Math.min.apply(null, fresh.map(function (x) { return x.t || Infinity; }));
        if ((at == null || low >= at) && n < 15) return step(n + 1);
      });
    }
    Promise.all([getList().then(function (v) { home = v.filter(function (p) { return !p.is_notice && !/prompt|프롬프트/i.test(p.category || ''); }).map(function (p) { return { u: noteLink(p.id), n: p.title, t: new Date(p.created_at).getTime(), p: p.visibility === 'protected', id: p.id }; }); }).catch(function () {}), step(1).catch(function () {})]).then(function () {
      var L = home.concat(old).filter(function (x) { return x.t; }).sort(function (a, b) { return b.t - a.t; }), i = -1;
      L.forEach(function (x, k) { if (x.id ? noteLink(x.id) === me : pathOf(x.u) === me) i = k; }); if (i < 0) return;
      function card(x, c, lb, none) { return x ? '<a class="' + c + '" href="' + esc(x.u) + '"><small>' + lb + '</small><b>' + (x.p ? '보호된 기록 <em>마취 중</em>' : esc(x.n || '(제목 없음)')) + '</b><i>' + new Date(x.t).getFullYear() + '. ' + (new Date(x.t).getMonth() + 1) + '. ' + new Date(x.t).getDate() + '.</i></a>' : '<span class="' + c + '"><small>' + lb + '</small><b>' + none + '</b></span>'; }
      nav.className = 'lh-nb'; nav.innerHTML = card(L[i + 1], 'p', '이전 환자분', '여기가 첫 진료예요') + card(L[i - 1], 'n', '다음 환자분', '아직 대기 중이에요');
      var af = $('.lh-lk', box) || pb; af.parentNode.insertBefore(nav, af.nextSibling);
    });
  }

  /* 시력 검사표로 글자 크기 고르기 (이 기기에 기억). [시력, 글자 배율(%), 표 글자 크기] */
  var EYE = [['0.1', 50, 78], ['0.2', 42, 46], ['0.3', 35, 36], ['0.4', 28, 30], ['0.5', 21, 25], ['0.6', 15, 21], ['0.7', 10, 17], ['0.8', 5, 14], ['1.0', 0, 11], ['1.5', 0, 8]];
  /* 아이폰 사파리는 text-size-adjust:100%가 걸려 있으면 zoom을 해도 글씨가 안 커져요. 그래서 키우는 자리만 auto로 풀고,
     그래도 글씨가 안 따라오는 기기면(직접 재 봄) 글씨 배율을 따로 줘요 (html.lh-zt) */
  function zoomFix() {
    var h = document.createElement('div'), x = '<div style="width:100px"><span>가나다라</span></div>'; h.style.cssText = 'position:absolute;left:-999px;top:0;width:300px;visibility:hidden;font:20px/1 sans-serif;-webkit-text-size-adjust:auto;text-size-adjust:auto';
    h.innerHTML = x + '<div style="zoom:2">' + x + '</div>'; (document.body || document.documentElement).appendChild(h);
    var q = [].map.call(h.querySelectorAll('span'), function (e) { return e.getBoundingClientRect().width / e.parentNode.getBoundingClientRect().width; }); h.remove();
    document.documentElement.classList.toggle('lh-zt', q[1] / q[0] < 0.75);
  }
  function eyeGet() { try { return localStorage.getItem('lh_eyr') || ''; } catch (e) { return ''; } }
  function eyeSet(v) { var H = document.documentElement; EYE.forEach(function (r, i) { H.classList.toggle('lh-z' + i, r[0] === v && r[1] > 0); }); }
  function eyeOpen() {
    var A = '사랑니는뽑지마세요', B = '매일저만보러오세요', N = '041304130', G = [180, 90, 0, 315, 270, 45, 135, 225, 90], S = ['t', 'h', 'c', 'p', 's', 't', 'h', 'c', 'p'];
    var P = { h: '<path d="M12 20.500C1 12.500 2.500 3.500 7.500 3.500c2.500 0 4 2 4.500 3.500.5-1.500 2-3.500 4.500-3.500 5 0 6.500 9-4.500 17z" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linejoin="round"/>', c: '<path d="M8.500 2h7v6.500H22v7h-6.500V22h-7v-6.500H2v-7h6.500z"/>',
      t: '<path d="M7 2c2.200 0 3.200 1.300 5 1.300S14.800 2 17 2c3.500 0 5 3 4.300 6.800-.5 2.700-1.300 3.700-1.600 6.200C19.300 18.500 18.800 22 16.700 22c-2.400 0-1.900-7-4.700-7s-2.300 7-4.700 7c-2.100 0-2.600-3.500-3-7-.3-2.500-1.100-3.500-1.600-6.200C2 5 3.500 2 7 2z"/>',
      p: '<g transform="rotate(45 12 12)"><path d="M12.800 6.500H18a5.500 5.500 0 0 1 0 11h-5.200z"/><path d="M11 7.700H6a4.300 4.300 0 0 0 0 8.600h5z" fill="none" stroke="currentColor" stroke-width="2.400"/></g>', s: '<g transform="rotate(45 12 12)"><path d="M10.800 0h2.400v3h3.300v2.200h-9V3h3.300zM7.500 6.500h9v11h-3V20l-1 4h-1l-1-4v-2.500h-3z"/></g>' };
    function sv(x) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + x + '</svg>'; }
    var rows = EYE.map(function (r, i) {
      var c = i ? [N[i - 1], A[i - 1], sv('<path d="M20.500 12a8.500 8.500 0 1 1-2-5.500" transform="rotate(' + G[i - 1] + ' 12 12)" fill="none" stroke="currentColor" stroke-width="5"/>'), sv(P[S[i - 1]]), B[i - 1]] : ['V', sv(P.h), 'M'];
      return '<button type="button" data-v="' + r[0] + '" aria-label="시력 ' + r[0] + '" class="' + (i ? '' : 'one') + (i === 1 || i === 4 || i === 7 ? ' ln' : '') + '"><i>' + r[0] + '</i><span style="font-size:' + r[2] + 'px">' + c.map(function (x) { return '<b>' + x + '</b>'; }).join('') + '</span></button>';
    }).join('');
    var d = modal('<div class="lh-bh"><b>시력 검사</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><p class="lh-eyr" aria-live="polite"></p><div class="lh-eye">' + rows + '</div></div><div class="lh-bf"><button class="lh-btn lh-ey0" type="button">원래 크기로</button><button class="lh-btn r x" type="button">다 봤어요</button></div>', 'sm');
    function paint() { var v = eyeGet(), r = EYE.filter(function (x) { return x[0] === v; })[0]; $$('[data-v]', d).forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v); });
      $('.lh-ey0', d).disabled = !r; $('.lh-eyr', d).innerHTML = !r ? '편하게 읽히는 줄 중에 <b>제일 아래</b>를 눌러 주세요.' : '시력 <b>' + v + '</b>, ' + (r[1] ? '글자를 <b>' + r[1] + '%</b> 키워 드렸어요.' : v === '1.5' ? '이게 보여요? 원래 크기로 충분해요.' : '원래 크기로 보시면 돼요.'); }
    function pick(v) { try { if (v) localStorage.setItem('lh_eyr', v); else localStorage.removeItem('lh_eyr'); } catch (e) {} eyeSet(v); paint(); }
    $('.lh-eye', d).onclick = function (e) { var b = e.target.closest('[data-v]'); if (b) pick(b.dataset.v); }; $('.lh-ey0', d).onclick = function () { pick(''); }; paint();
  }
  function eyeChip(box) {
    var bd = $('.article-content', box); if (!bd || $('.lh-eyb', box)) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lh-eyb'; b.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1h10v2H3.500v2H10v2H3.500v2H11v2H1z"/></svg>글자 크기'; b.onclick = eyeOpen; bd.parentNode.insertBefore(b, bd);
  }
  /* 사랑니 진행 표시: 글을 읽어 내려가면 화면 맨 위 잇몸에서 사랑니가 자라요 (한 화면에 다 보이는 짧은 글은 안 나와요) */
  function toothRead(box) {
    var bd = $('.article-content', box); if (!bd || $('#lhGrow')) return;
    var st = document.createElement('style'); st.textContent = '#lhGrow{position:fixed;left:0;right:0;top:0;height:64px;z-index:60;overflow:hidden;pointer-events:none;transform:translateY(-100%);transition:transform .35s ease}#lhGrow.on{transform:none}#lhGrow:before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:#f8cdd3}#lhGrow .g{position:absolute;left:0;right:0;top:0;height:5px;background:#e2364a;transform:scaleX(0);transform-origin:0 0}#lhGrow svg{position:absolute;right:10px;top:0;width:52px;height:60px;overflow:hidden}#lhGrow .t{transition:transform .12s linear}#lhGrow .h{transform:scale(0);transform-origin:26px 30px;transition:transform .35s cubic-bezier(.3,1.9,.5,1)}#lhGrow.done .h{transform:none}#lhGrow.done .w{animation:lhWob .55s ease-out}#lhGrow .w{transform-origin:26px 4px}@keyframes lhWob{25%{transform:rotate(-9deg)}55%{transform:rotate(6deg)}80%{transform:rotate(-3deg)}}@media print{#lhGrow{display:none}}@media(prefers-reduced-motion:reduce){#lhGrow,#lhGrow *{transition:none!important;animation:none!important}}';
    document.head.appendChild(st); var g = document.createElement('div'); g.id = 'lhGrow'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<div class="g"></div><svg viewBox="0 0 52 60"><g class="w"><g class="t"><path d="M10-6C7 8 5 18 6.500 29c1.200 9 4.500 16.500 10 16.500 4 0 5.500-3.500 9.500-3.500s5.500 3.500 9.500 3.500c5.500 0 8.800-7.500 10-16.500C47 18 45 8 42-6z" fill="#fff" stroke="#111" stroke-width="2.600" stroke-linejoin="round"/><path d="M12.500 17c-.8 5-.7 9 .3 13" fill="none" stroke="#dcdfe6" stroke-width="3" stroke-linecap="round"/><path class="h" d="M26 37.500C15.500 30 17.500 21.500 22 21.500c2 0 3.300 1.300 4 3 .7-1.700 2-3 4-3 4.500 0 6.500 8.500-4 16z" fill="#e2364a"/></g></g><path d="M0-2H52V5C46 5 45 11 39 11.500 34 12 32 9 26 9s-8 3-13 2.500C7 11 6 5 0 5z" fill="#e2364a"/></svg>';
    document.body.appendChild(g); var bar = $('.g', g), t = $('.t', g), q = 0;
    function draw() {
      q = 0; if (!bd.isConnected) return; var r = bd.getBoundingClientRect(), vh = innerHeight, len = r.height - vh * 0.85 + 40, p = len > 0 ? Math.min(1, Math.max(0, (40 - r.top) / len)) : 0;
      g.classList.toggle('on', r.height > vh * 1.1 && r.top < 40 && r.bottom > 90); g.classList.toggle('done', p >= 1);
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')'; t.setAttribute('transform', 'translate(0 ' + ((p - 1) * 41).toFixed(1) + ')');
    }
    function soon() { if (!q) q = requestAnimationFrame(draw); }
    window.addEventListener('scroll', soon, { passive: true }); window.addEventListener('resize', soon); if (window.ResizeObserver) new ResizeObserver(soon).observe(bd); draw();
  }
  function postEnd(p) { if (p.is_notice || /prompt|프롬프트/i.test(p.category || '')) return; eyeChip(art); eyeSet(eyeGet()); toothRead(art); neighbours(art, noteLink(p.id), new Date(p.created_at).getTime()); }
  if (NOTE == null) { var oldPost = function () { /* 티스토리 옛 글 */
    var a = $('main.main article.chart:not(.protected):not(.notice):not(.lh-post)'), P = pathOf(location.href); if (!a || !/^\/(\d+|entry\/.+)$/.test(P) || /^\/entry\/prompt$/i.test(P) || document.documentElement.classList.contains('is-prompt')) return;
    eyeChip(a); eyeSet(eyeGet()); toothRead(a); neighbours(a, P, null);
  }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', oldPost); else oldPost(); }

  /* ================================================================
     원장실: 새 진료 상담 · 의료 폐기물 통 · 전체 백업
     ================================================================ */
  function cmtBadge(n) { var f = $('#lhFab'); if (!f) return; var s = $('i', f); if (!n) { if (s) s.remove(); return; } if (!s) { s = document.createElement('i'); f.appendChild(s); } s.textContent = n > 99 ? '99+' : n; f.setAttribute('aria-label', '관리자 메뉴, 새 진료 상담 ' + n + '개'); }
  function cmtCheck() { if (!isAdmin() || PV) return; rpc('new_comments').then(function (r) { newN = r && r.n || 0; cmtBadge(newN); }).catch(function () {}); }
  function win(t, tip) { return modal('<div class="lh-bh"><b>' + t + '</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb">' + (tip ? '<p class="lh-tip" style="margin:0">' + tip + '</p>' : '') + '<div class="lh-al">불러오는 중…</div></div>'); }
  function openCmts() {
    var d = win('진료 상담', ''), al = $('.lh-al', d);
    rpc('new_comments').then(function (r) {
      var v = r && r.items || [], sn = new Date(r.seen).getTime();
      al.innerHTML = v.length ? v.map(function (c) { return '<a href="' + noteLink(c.post_id) + '"><b>' + (new Date(c.created_at).getTime() > sn ? '<i>NEW</i>' : '') + esc(c.name) + (c.is_secret ? ' <u>비밀</u>' : '') + '</b><span>' + esc(c.body) + '</span><small>' + esc(c.title || '(제목 없음)') + ' · ' + fmt(c.created_at) + '</small></a>'; }).join('') : '<p>아직 진료 상담이 없어요</p>';
      if (v.length) rpc('new_comments', { p_seen: v[0].created_at }).then(function () { newN = 0; cmtBadge(0); }).catch(function () {});
    }).catch(function () { al.textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; });
  }
  /* 유입 경로: 들어온 사이트 이름, 처음 연 글, 기기 종류만 적어요. IP·이름·방문자 번호는 안 적어요 */
  var SRC = [['(^|\\.)(twitter\\.com|x\\.com|t\\.co)$|^app:x$|twitter\\.android', '트위터 (X)'], ['google\\.', '구글 검색'], ['search\\.naver\\.com$', '네이버 검색'], ['blog\\.naver\\.com$', '네이버 블로그'], ['cafe\\.naver\\.com$', '네이버 카페'], ['naver\\.|^app:naver$', '네이버'], ['daum\\.net$', '다음 검색'], ['bing\\.com$', '빙 검색'], ['altairwith\\.me$', '알테어 블로그'], ['tomycommander\\.github\\.io$', '발췌 사이트'], ['kakao|^app:kakao$', '카카오톡'], ['instagram|^app:instagram$', '인스타그램'], ['facebook|^app:facebook$', '페이스북'], ['discord', '디스코드'], ['postype', '포스타입'], ['youtube|youtu\\.be', '유튜브'], ['tumblr', '텀블러'], ['pinterest', '핀터레스트'], ['bsky', '블루스카이'], ['threads\\.', '스레드'], ['crepe', '크레페'], ['tistory\\.com$', '다른 티스토리']];
  function srcName(k) {
    if (!k) return '주소 직접 · 모름'; if (k.indexOf('from:') === 0) return k.slice(5);
    for (var i = 0; i < SRC.length; i++) if (new RegExp(SRC[i][0]).test(k)) return SRC[i][1] + (SRC[i][1] === '다른 티스토리' ? ' (' + k.replace('.tistory.com', '') + ')' : ''); return k.replace(/^www\./, '');
  }
  function visitLog() {
    try {
      var ua = navigator.userAgent, q = new URLSearchParams(location.search); if (isAdmin() || PV || NOTE === 'preview' || window.top !== window || navigator.webdriver || /bot|crawl|spider|slurp|preview|lighthouse|facebookexternalhit|kakaotalk-scrap/i.test(ua) || q.has('admin') || /^\/manage/.test(location.pathname)) return;
      var h = '', fr = (q.get('from') || q.get('utm_source') || '').trim().slice(0, 40); try { h = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (e) {}
      var own = h === location.hostname || /(^|\.)viper\.kr$|^(m\.)?tomycommander\.tistory\.com$/.test(h), last = sessionStorage.getItem('lh_vs'); if (own && !fr) return;
      var app = /KAKAOTALK/i.test(ua) ? 'app:kakao' : /Instagram/i.test(ua) ? 'app:instagram' : /FBAN|FBAV/.test(ua) ? 'app:facebook' : /Twitter/i.test(ua) ? 'app:x' : /NAVER\(/i.test(ua) ? 'app:naver' : '';
      var src = fr ? 'from:' + fr : h || app, pid = /^\d+$/.test(NOTE || '') ? +NOTE : null, page = pid ? '' : location.pathname, key = src + '|' + (pid || page);
      if (last === key || (last && !h && !fr)) return; sessionStorage.setItem('lh_vs', key);
      if (!pid && page !== '/') try { page = decodeURIComponent(page); } catch (e) {}
      var tab = /iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
      setTimeout(function () { rpc('log_visit', { p_src: src, p_post: pid, p_page: page, p_dev: tab ? '패드' : /Mobi|iPhone|Android/i.test(ua) ? '폰' : '컴' }).catch(function () {}); }, 1500);
    } catch (e) {}
  }
  function openVisits() {
    var d = win('유입 경로', ''), al = $('.lh-al', d), days = 7; al.classList.add('lh-vs');
    function pg(v) { return v.post_id ? v.title || '(제목 없음)' : !v.page || v.page === '/' ? '메인 화면' : v.page.replace(/^\/category\/?(.*)$/, function (m, c) { return '분류: ' + catN(c); }).replace(/^\/(\d+)$/, '티스토리 글 $1'); }
    function load() {
      rpc('visit_stats', { p_days: days }).then(function (r) {
        var m = {}, L = []; (r.src || []).forEach(function (x) { var n = srcName(x.src); if (!(n in m)) { m[n] = 0; L.push(n); } m[n] += +x.n; }); L.sort(function (a, b) { return m[b] - m[a]; });
        var mx = L.length ? m[L[0]] : 1;
        al.innerHTML = '<div class="lh-seg">' + [[1, '오늘'], [7, '7일'], [30, '30일']].map(function (x) { return '<button type="button" data-d="' + x[0] + '"' + (x[0] === days ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>' +
          (+r.n ? '<p class="t"><b>' + r.n + '번</b> 들어왔어요</p><h4>어디서 왔나</h4>' + L.slice(0, 15).map(function (n) { return '<div class="b"><span>' + esc(n) + '</span><i><u style="width:' + Math.max(2, m[n] / mx * 100) + '%"></u></i><em>' + m[n] + '</em></div>'; }).join('') +
            '<h4>처음 연 화면</h4>' + r.pages.map(function (v) { return '<div class="p"><span>' + esc(pg(v)) + '</span><em>' + v.n + '</em></div>'; }).join('') +
            '<h4>최근에 들어온 순서</h4>' + r.recent.map(function (v) { return '<div class="v"><b>' + esc(srcName(v.src)) + '</b><span>' + esc(pg(v)) + '</span><small>' + fmt(v.at) + (v.dev ? ' ' + esc(v.dev) : '') + '</small></div>'; }).join('')
            : '<p class="t">' + (r.first ? '이 기간에는 들어온 사람이 없어요' : '아직 적힌 게 없어요. 지금부터 들어오는 사람부터 적혀요') + '</p>') +
          '<h4>링크마다 따로 세기</h4><p>주소 뒤에 <b>?from=이름</b>을 붙여서 걸면 그 이름으로 나와요.<br>예: viper.kr/?from=트위터프로필<br>글 주소는 viper.kr/?note=5&amp;from=홍보</p>';
      }).catch(function () { al.textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; });
    }
    al.onclick = function (e) { var b = e.target.closest('[data-d]'); if (b && +b.dataset.d !== days) { days = +b.dataset.d; load(); } }; load();
  }
  function openTrash() {
    var d = win('의료 폐기물 통', '지운 글이 30일 동안 있어요. 댓글이랑 욱신도 같이 되살아나요.'), al = $('.lh-al', d);
    function load() { return rpc('trash_list').then(function (v) {
      al.innerHTML = v && v.length ? v.map(function (p) { var left = Math.max(1, 30 - Math.floor((Date.now() - new Date(p.deleted_at)) / 864e5)); return '<div class="tr" data-id="' + p.id + '"><b>' + esc(p.title || '(제목 없음)') + '</b><small>' + left + '일 남았어요' + (p.comment_count ? ' · 댓글 ' + p.comment_count : '') + '</small><p><button type="button" class="lh-btn r" data-k="r">되살리기</button><button type="button" class="lh-btn" data-k="x">영영 지우기</button></p></div>'; }).join('') : '<p>통이 비어 있어요</p>';
    }).catch(function () { al.textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; }); }
    al.onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var id = +b.closest('.tr').dataset.id, t = $('b', b.closest('.tr')).textContent;
      function run(fn, ok) { $$('button', al).forEach(function (x) { x.disabled = true; }); rpc(fn, { p_id: id }).then(function (r) { if (!r) throw new Error('x'); try { localStorage.removeItem(LIST_KEY); } catch (er) {} listP = null; alertBox(ok); }).catch(function () { alertBox('못 했어요. 잠시 뒤에 다시 해 주세요'); }).then(load); }
      if (b.dataset.k === 'r') run('trash_restore', '「' + t + '」 되살렸어요'); else confirmBox('「' + t + '」 영영 지울까요? 이건 되돌릴 수 없어요.', function () { run('trash_purge', '영영 지웠어요'); });
    }; load();
  }
  function allRows(path) { var out = []; return (function go(o) { return call(path + '&limit=500&offset=' + o).then(function (v) { out = out.concat(v || []); return v && v.length === 500 ? go(o + 500) : out; }); })(0); }
  function backup() {
    var d = modal('<div class="lh-bh"><b>전체 백업</b><button class="x" type="button" aria-label="닫기">✕</button></div><div class="lh-bb"><p class="lh-bkm" style="margin:0" aria-live="polite">글을 모으는 중…</p><p class="lh-tip" style="margin:0">개인홈 글, 댓글, 사진을 파일 하나에 담아요. 보호글도 <b>잠금 없이</b> 들어 있으니까 혼자만 갖고 있어 주세요.</p></div><div class="lh-bf"><button type="button" class="lh-btn r lh-bks" disabled>파일로 저장</button></div>', 'sm'), ms = $('.lh-bkm', d), bt = $('.lh-bks', d);
    Promise.all([allRows('/rest/v1/posts?select=id,blog,title,category,body,visibility,hint,is_draft,is_notice,tags,thumb_url,src_no,created_at,updated_at&blog=eq.lovedental&order=created_at.desc,id.desc'),
      allRows('/rest/v1/comments?select=id,post_id,parent_id,name,body,tag,is_secret,by_admin,created_at,posts!inner(blog)&posts.blog=eq.lovedental&order=id'), schedAll()]).then(function (r) {
      var P = r[0], C = r[1].map(function (c) { delete c.posts; return c; }), docs = P.map(function (p) { return new DOMParser().parseFromString('<body>' + (p.body || ''), 'text/html').body; }), U = {}, list = [], big = 0, miss = 0, n = 0;
      if (!P.length) throw new Error('none');
      docs.forEach(function (b) { $$('script', b).forEach(function (x) { x.remove(); }); $$('img', b).forEach(function (i) { var s = i.getAttribute('data-src') || i.getAttribute('src') || ''; if (/^https?:/.test(s) && !(s in U)) { U[s] = null; list.push(s); } }); });
      function one() { var u = list.shift(); if (!u) return Promise.resolve(); if (!d.isConnected) return Promise.reject(new Error('closed'));
        return (big > 9e7 ? Promise.reject() : fetch(u).then(function (x) { if (!x.ok) throw 0; return x.blob(); }).then(function (b) { if (!/^image\//.test(b.type)) throw 0; big += b.size; return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { U[u] = f.result; ok(); }; f.onerror = no; f.readAsDataURL(b); }); })).catch(function () { miss++; })
          .then(function () { ms.textContent = '사진을 담는 중… ' + (++n) + ' / ' + Object.keys(U).length; return one(); }); }
      return Promise.all([one(), one(), one()]).then(function () {
        var now = new Date(), day = now.getFullYear() + '-' + p2(now.getMonth() + 1) + '-' + p2(now.getDate());
        var html = '<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LOVE DENTAL 백업 ' + day + '</title><style>body{max-width:680px;margin:0 auto;padding:24px 18px 80px;font:15px/1.85 sans-serif;color:#111;word-break:keep-all;overflow-wrap:anywhere}h1{font-size:22px}summary{padding:14px 0;border-top:1.5px solid #111;font-weight:800;cursor:pointer}summary small,.c small{color:#666;font-weight:400;margin-left:6px}img,video,iframe{max-width:100%!important;height:auto}.c{padding:8px 0 8px 12px;border-left:3px solid #e2364a;margin:10px 0}</style><h1>LOVE DENTAL 백업</h1><p>' + fmt(now) + '에 담았어요. 글 ' + P.length + '개, 댓글 ' + C.length + '개</p>';
        var parts = [html];
        P.forEach(function (p, i) {
          $$('img', docs[i]).forEach(function (m) { var s = m.getAttribute('data-src') || m.getAttribute('src') || ''; m.removeAttribute('data-src'); m.removeAttribute('srcset'); m.setAttribute('src', U[s] || s); });
          var st = p.is_draft ? '임시저장' : p.visibility === 'protected' ? '보호' : p.visibility === 'private' ? '비공개' : '';
          parts.push('<details><summary>' + esc(p.title || '(제목 없음)') + '<small>' + esc([fmt(p.created_at), p.category, p.is_notice ? '공지' : '', st].filter(Boolean).join(' / ')) + '</small></summary><div>', docs[i].innerHTML, '</div>' + C.filter(function (c) { return c.post_id === p.id; }).map(function (c) { return '<div class="c"><b>' + esc(c.name) + '</b><small>' + fmt(c.created_at) + (c.is_secret ? ' 비밀' : '') + '</small><br>' + esc(c.body).replace(/\n/g, '<br>') + '</div>'; }).join('') + '</details>');
        });
        parts.push('<script type="application/json" id="lh-backup">' + JSON.stringify({ v: 1, blog: 'lovedental', at: now.toISOString(), posts: P, comments: C, schedule: r[2] }).replace(/</g, '\\u003c') + '</' + 'script></html>');
        var file = new File(parts, 'LOVE DENTAL 백업 ' + day + '.html', { type: 'text/html' }), mb = file.size / 1048576;
        ms.innerHTML = '다 모았어요! 글 <b>' + P.length + '개</b>, 댓글 <b>' + C.length + '개</b>, 사진 <b>' + (Object.keys(U).length - miss) + '장</b> (' + (mb < 0.1 ? '0.1' : mb.toFixed(1)) + 'MB)' + (miss ? '<br>사진 ' + miss + '장은 못 담아서 주소만 넣었어요.' : ''); bt.disabled = false;
        bt.onclick = function () {
          function done() { try { localStorage.setItem('lh_bak', day); } catch (e) {} ms.innerHTML = '저장했어요 ✓'; }
          function down() { var a = document.createElement('a'), u = URL.createObjectURL(file); a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); done(); }
          var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
          if (ios && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).then(done, function (e) { if (e && e.name !== 'AbortError') down(); }); else down();
        };
      });
    }).catch(function (e) { ms.textContent = e && e.message === 'none' ? '백업할 글을 못 찾았어요. 다시 로그인하고 해 주세요.' : '글을 다 모으지 못했어요. 다시 로그인하고 해 주세요.'; });
  }
  (function () {
    var st = document.createElement('style'); st.textContent =
      '.lh-lk{margin:8px 0 0;font-size:13px;color:#666}.lh-lk b{color:#e2364a}.lh-lk[hidden]{display:none}html.is-prompt .lh-lk{display:none}' +
      '.lh-nb{display:grid;grid-template-columns:1fr 1fr;margin:22px 0 6px;border-top:2px solid #111;border-bottom:2px solid #111}.lh-nb>*{min-width:0;padding:13px 12px 13px 2px;color:#111;text-decoration:none;display:block;box-sizing:border-box}.lh-nb>.n{padding:13px 2px 13px 12px;border-left:2px solid #111;text-align:right}.lh-nb small{display:block;font-size:12px;font-weight:800;color:#e2364a}.lh-nb b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:3px 0;font-size:15px;line-height:1.45;font-weight:900;overflow-wrap:anywhere}.lh-nb em{font-style:normal;font-size:12px;color:#e2364a}.lh-nb i{font-style:normal;font-size:12px;color:#777}.lh-nb span small,.lh-nb span b{color:#777}.lh-nb span b{font-weight:600;font-size:14px}.lh-nb a:hover b{color:#e2364a}html.is-prompt .lh-nb{display:none}' +
      '.lh-eyb{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:6px;width:max-content;min-height:36px;margin:12px 0 8px auto;padding:0 2px;font:800 12.5px/1 var(--font,sans-serif);color:#666;cursor:pointer}.lh-eyb svg{width:11px;height:11px;fill:#e2364a}.lh-eyb:focus-visible{outline:2px solid #e2364a}html.is-prompt .lh-eyb,html.is-notice .lh-eyb,html.lh-pv .lh-eyb{display:none}' +
      EYE.map(function (r, i) { var z = 1 + r[1] / 100, s = 'html.lh-z' + i + ':not(.is-prompt):not(.is-notice) article.chart:not(.lh-sheet)>.article-content'; return s + '{zoom:' + z + ';-webkit-text-size-adjust:auto!important;text-size-adjust:auto!important}' + s + ' pre{zoom:' + (1 / z).toFixed(4) + '}' + s.replace('html', 'html.lh-zt') + '{-webkit-text-size-adjust:' + Math.round(z * 100) + '%!important}' + s.replace('html', 'html.lh-zt') + ' pre{-webkit-text-size-adjust:100%!important}'; }).join('') +
      '.lh-eye{margin-left:30px;padding:10px 8px 8px;border:1.5px solid #111;background:#fff}.lh-eye button{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;width:100%;min-height:30px;padding:3px 0;cursor:pointer;color:#111;-webkit-tap-highlight-color:transparent}.lh-eye button.one{padding:0 0 4px}.lh-eye .ln{border-bottom:2px solid #111;padding-bottom:7px;margin-bottom:4px}.lh-eye i{position:absolute;left:-38px;top:50%;width:26px;transform:translateY(-50%);font:500 12px/1 var(--font,sans-serif);text-align:right;color:#666}.lh-eye span{display:grid;grid-template-columns:repeat(5,1fr);align-items:center;width:100%;line-height:1.05}.lh-eye .one span{grid-template-columns:repeat(3,1fr)}.lh-eye b{display:flex;align-items:center;justify-content:center;font-weight:900}.lh-eye svg{display:block;width:.94em;height:.94em;fill:currentColor}.lh-eye .on{color:#e2364a}.lh-eye .on i{color:#e2364a;font-weight:900}.lh-eye button:focus-visible{outline:2px solid #e2364a;outline-offset:1px}.lh-eyr{margin:0;font-size:14.5px;line-height:1.5}.lh-eyr b{color:#e2364a}' +
      '#lhFab i{position:absolute;right:-8px;top:-8px;min-width:22px;height:22px;padding:0 5px;box-sizing:border-box;border:2px solid #fff;border-radius:11px;background:#111;color:#fff;font:800 12px/18px var(--font,sans-serif);text-align:center}#lhMenu{max-height:calc(100vh - 165px);overflow-y:auto}#lhMenu button em{font-style:normal;color:#e2364a}#lhMenu button u{text-decoration:none;font-weight:500;font-size:12px;color:#777}' +
      '.lh-vs .lh-seg{margin:0 0 14px}.lh-vs h4{margin:20px 0 6px;font-size:14px;font-weight:900}.lh-vs p.t{color:#111;font-size:15px}.lh-vs p.t b{font-size:24px;color:#e2364a}.lh-vs p{font-size:13px;line-height:1.7}.lh-vs p b{font-size:13px}.lh-vs .b,.lh-vs .p{display:flex;align-items:center;gap:10px;min-height:32px;font-size:14px}.lh-vs .b span{flex:0 0 40%;display:block!important;font-weight:700;overflow-wrap:anywhere}.lh-vs .b i{flex:1;height:12px;background:#f1f1f1;border-radius:6px;overflow:hidden}.lh-vs .b u{display:block;height:100%;background:#e2364a;border-radius:6px}.lh-vs em{flex:none;min-width:26px;text-align:right;font-style:normal;font-weight:900}.lh-vs .p{border-top:1px solid #e2e2e2}.lh-vs .p span{flex:1;min-width:0;display:block!important;overflow-wrap:anywhere}.lh-vs .v{padding:9px 0;border-top:1px solid #e2e2e2}.lh-vs .v b{font-size:14px}.lh-vs .v span{display:block!important;font-size:13px}.lh-vs .v small{color:#777;font-size:12px}' +
      '.lh-al p{margin:0;color:#666}.lh-al>a,.lh-al>.tr{display:block;padding:12px 0;border-top:1.5px solid #111;color:#111;text-decoration:none}.lh-al>a:first-child,.lh-al>.tr:first-child{border-top:0}.lh-al b{font-size:15px;font-weight:900;overflow-wrap:anywhere}.lh-al b i{font:800 11px/1 var(--font,sans-serif);color:#e2364a;margin-right:6px}.lh-al b u{text-decoration:none;font-size:11.5px;color:#777}.lh-al span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin:3px 0;font-size:14px;line-height:1.6;color:#333;overflow-wrap:anywhere}.lh-al small{display:block;font-size:12px;color:#777}.lh-al .tr p{display:flex;gap:8px;margin-top:9px}.lh-al .tr .lh-btn{height:38px;padding:0 15px;font-size:13.5px}';
    document.head.appendChild(st); zoomFix(); cmtCheck(); visitLog();
  })();
  window.LH = { xBox: xBox, exPick: exPick, skShow: skShow, openMine: openMine, openCmts: openCmts, openTrash: openTrash, openVisits: openVisits, backup: backup, doorMenu: doorMenu, importNotice: importNotice, cleanAll: cleanAll, confirmBox: confirmBox, alertBox: alertBox, decoPost: decoPost, fonts: fonts, openEditor: openEditor, openLogin: openLogin, accMerge: accMerge, call: call, upload: upload, isAdmin: isAdmin };
})();

/* the post skins of the old blog, unchanged */
(function(){'use strict';function chPhotos(){}
  /* ---------- 일반 글 꾸미기 (공지·프롬프트 제외)
     · 로그: '*지문*' 줄과 '이름: 대사' 줄을 자동으로 꾸밈 — 기본은 대본, 태그 '기록지' = 진료 대화 기록지, 태그 '소설' = 소설/편지지
     · 종이: 태그 '차트지' / '팔찌' / '일지'
     · 프사: 글에 사진을 넣고 사진 설명(캡션)에 '프사: 이름' 이라고 쓰면 그 사진이 그 사람 프로필이 되고, 사진은 글에서 숨겨져요
             (사진 여러 장을 한 줄로 넣었으면 '프사: 미나진, 바이퍼' 처럼 순서대로) ---------- */
  var LG_SKIN = { '바이퍼': 'viper', 'viper': 'viper', '미나진': 'minajin', 'minajin': 'minajin' };
  function lgEsc(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lgInl(h) { return h.replace(/\*([^*]+)\*/g, '<em class="lg-act">$1</em>'); }
  function lgProfiles(ac) {
    var pf = {}, kill = [];
    var take = function (fig, names) {
      var ims = fig.querySelectorAll('img');
      names.split(/[,，\/]+/).forEach(function (nm, i) { nm = nm.trim(); var im = ims[i] || ims[0]; if (nm && im) pf[nm.toLowerCase()] = im.currentSrc || im.getAttribute('src') || im.src; });
      kill.push(fig);
    };
    [].forEach.call(ac.querySelectorAll('figure'), function (fig) {
      var cap = fig.querySelector('figcaption'), t = cap ? (cap.textContent || '').trim() : '', m = t.match(/^프사\s*[:：]?\s*(.+)$/);
      if (m) { take(fig, m[1]); return; }
      var nx = fig.nextElementSibling, nt = nx ? (nx.textContent || '').trim() : '', m2 = nt.match(/^프사\s*[:：]?\s*(.+)$/);
      if (nx && nx.tagName === 'P' && m2) { take(fig, m2[1]); kill.push(nx); }
    });
    kill.forEach(function (e) { e.remove(); });
    return pf;
  }
  function lgParse(ac, pf) {
    var order = [], found = 0;
    var lineOf = function (html) {
      var tmp = document.createElement('div'); tmp.innerHTML = html; var txt = (tmp.textContent || '').replace(/ /g, ' ').trim(); if (!txt) return null;
      if (/^\*/.test(txt)) return { k: 'n', h: lgInl(lgEsc(txt)).replace(/^<em class="lg-act">([\s\S]*)<\/em>$/, '$1').replace(/^\*|\*$/g, '') };
      var m = txt.match(/^([^:：*\n]{1,12})\s*[:：]\s*([\s\S]*)$/);
      if (m && !/^https?$/i.test(m[1].trim())) { var nm = m[1].trim(), i = order.indexOf(nm); if (i < 0) { order.push(nm); i = order.length - 1; } return { k: 'd', n: nm, idx: i, h: lgInl(lgEsc(m[2])) }; }
      return null;
    };
    /* 먼저 세어 보고, 진짜 로그처럼 보일 때만 꾸밈 (대사 2줄 이상 + 같은 사람이 2번 이상, 또는 지문 1줄 이상 + 대사 1줄 이상) */
    var cnt = {}, nd = 0, nn = 0;
    [].forEach.call(ac.children, function (p) { if (p.tagName !== 'P') return; p.innerHTML.split(/<br\s*\/?>/i).forEach(function (h) { var L = lineOf(h); if (!L) return; if (L.k === 'n') nn++; else { nd++; cnt[L.n] = (cnt[L.n] || 0) + 1; } }); });
    order = [];
    var mx = 0; for (var k in cnt) mx = Math.max(mx, cnt[k]);
    if (!((nd >= 2 && mx >= 2) || (nn >= 1 && nd >= 1))) return;
    [].slice.call(ac.children).forEach(function (p) {
      if (p.tagName !== 'P') return;
      var out = [], ok = false;
      p.innerHTML.split(/<br\s*\/?>/i).forEach(function (h) { var L = lineOf(h); if (L) { ok = true; out.push(L); } else if (h.replace(/<[^>]*>/g, '').trim()) out.push({ k: 't', h: h }); });
      if (!ok) return; found++;
      var frag = document.createDocumentFragment();
      out.forEach(function (L) {
        var d = document.createElement('div');
        if (L.k === 'n') { d.className = 'lg-n'; d.innerHTML = '<span>' + L.h + '</span>'; }
        else if (L.k === 't') { d.className = 'lg-t'; d.innerHTML = L.h; }
        else {
          var key = L.n.toLowerCase(), src = pf[key], av;
          if (src) av = '<i class="lg-av lg-own"><img alt="" src="' + lgEsc(src) + '"></i>';
          /* 프사는 글에 사진을 올리고 사진 설명에 '프사: 이름'을 단 사람만 나와요. 안 달면 프사 없이 이름만 */
          else av = Object.keys(pf).length ? '<i class="lg-av lg-none" aria-hidden="true"></i>' : '';
          d.className = 'lg-d lg-' + (L.idx % 2 ? 'r' : 'l') + ' lg-c' + (L.idx % 4) + (/바이퍼|viper/i.test(L.n) ? ' lg-vp' : /미나진|minajin/i.test(L.n) ? ' lg-mj' : '');
          d.innerHTML = av + '<div class="lg-b"><b class="lg-nm">' + lgEsc(L.n) + '</b><div class="lg-tx">' + (L.h || '…') + '</div></div>';
        }
        frag.appendChild(d);
      });
      p.replaceWith(frag);
    });
    if (found) { ac.classList.add('lg'); if (Object.keys(pf).length) ac.classList.add('lg-hasav'); chPhotos(ac); }
  }
  /* ========== 글 종이 6~10: 약봉투 / 영수증 / 처방전 / 심박 모니터 / 수액팩 ==========
     ↓ 종이에 찍히는 글자들. 여기 글자만 바꾸면 블로그 글 전체에 바뀌어요 */
  var PZ = { ivH: '絶対常数 病院 · 약제부', ivN: 'LOVE 0413 주', ivV: '500 mL', iv1l: '환자', iv1v: 'VIPER (0413호)', iv2l: '속도', iv2v: '한 방울씩, 천천히 ♡', ivF: '처방: RN MINAJIN · 차갑게 두지 말 것',
    rxT: '処方箋', rxE: 'PRESCRIPTION · LOVE WARD', rxNo: 'No. 0413', rx1l: '환자', rx1v: 'VIPER', rx2l: '병동', rx2v: '0413호', rx3l: '처방의', rx3v: 'RN MINAJIN', rxHl: '용법', rxHv: '하루 세 번, 식후 30분 · 입맞춤과 함께', rxSl: '처방의 서명', rxSv: 'Minajin',
    mnBed: 'BED 0413 · VIPER', mnHr: '128', mnSp: '99', mnBp: '130/85', mnAl: 'LOVE SICK',
    bagT: '약 봉 투', bagS: 'LOVE WARD PHARMACY · 0413', bw1l: '환자', bw1v: 'VIPER 님', bw2l: '조제', bw2v: 'RN MINAJIN ♡', bw3l: '날짜', d1: '아침', d2: '점심', d3: '저녁', d4: '자기 전 ♡', memoH: '복약 안내',
    warn: '※ 이 약은 단 한 사람에게만 효과가 있습니다. 복용 후 심박수가 오를 수 있음.', band: '絶対常数 病院 약제부',
    rcN: '絶対常数 病院', rcS: 'LOVE WARD 0413 · 원무과', rcS2: 'TEL 0413-0413', rc1l: 'BED', rc1v: '0413', rc2l: 'CASHIER', rc2v: 'RN MINAJIN', rcTl: 'TOTAL', rcTv: '♡ ∞', rc3l: '결제', rc3v: '입맞춤 1회 (일시불)', rcThx: '— 감사합니다 · 또 입원하세요 —', rcNo: 'No. 0413-2026-♡' };
  function paper2(ac, n, title) {
    var E = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var z = function (k) { return E(PZ[k] || ''); }, T = E(title || ' ');
    var art = ac.closest('article'), dt = ((art && art.querySelector('.rec dd:not(.t)')) || {}).textContent || '';
    var d = new Date(), p2 = function (x) { return ('0' + x).slice(-2); };
    var m = dt.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/), dd = m ? m[1] + '.' + p2(m[2]) + '.' + p2(m[3]) : d.getFullYear() + '.' + p2(d.getMonth() + 1) + '.' + p2(d.getDate());
    var tm = p2(d.getHours()) + ':' + p2(d.getMinutes());
    var mk = function (tag, cls, html) { var e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
    if (n === 6) {
      ac.insertBefore(mk('div', 'bag-hd', '<span class="bag-cross"></span><div class="bag-t">' + z('bagT') + '</div><div class="bag-s">' + z('bagS') + '</div>' +
        '<dl class="bag-who"><dt>' + z('bw1l') + '</dt><dd>' + z('bw1v') + '</dd><dt>' + z('bw2l') + '</dt><dd>' + z('bw2v') + '</dd><dt>' + z('bw3l') + '</dt><dd>' + dd + '</dd></dl>' +
        '<div class="bag-dose"><span>' + z('d1') + '</span><span>' + z('d2') + '</span><span>' + z('d3') + '</span><span>' + z('d4') + '</span></div>' +
        '<div class="bag-memo"><b>' + z('memoH') + '</b><span>' + T + '</span></div>'), ac.firstChild);
      ac.appendChild(mk('div', 'bag-ft', '<p class="bag-warn">' + z('warn') + '</p><div class="bag-band"><span>' + z('band') + '</span></div>'));
    }
    if (n === 7) {
      ac.insertBefore(mk('div', 'rc-hd', '<div class="rc-logo">✚</div><div class="rc-name">' + z('rcN') + '</div><div class="rc-sub">' + z('rcS') + '</div><div class="rc-sub">' + z('rcS2') + '</div>' +
        '<div class="rc-hr"></div><div class="rc-row"><span>DATE</span><span>' + dd + ' ' + tm + '</span></div><div class="rc-row"><span>' + z('rc1l') + '</span><span>' + z('rc1v') + '</span></div><div class="rc-row"><span>' + z('rc2l') + '</span><span>' + z('rc2v') + '</span></div>' +
        '<div class="rc-hr"></div><div class="rc-item">' + T + '</div>'), ac.firstChild);
      ac.appendChild(mk('div', 'rc-ft', '<div class="rc-hr"></div><div class="rc-tot"><span>' + z('rcTl') + '</span><span>' + z('rcTv') + '</span></div><div class="rc-row"><span>' + z('rc3l') + '</span><span>' + z('rc3v') + '</span></div><div class="rc-hr"></div><p class="rc-thx">' + z('rcThx') + '</p><div class="rc-bar"></div><div class="rc-no">' + z('rcNo') + '</div>'));
      ac.style.fontFamily = '"Nanum Gothic Coding","DotGothic16",monospace';
    }
    if (n === 8) {
      ac.insertBefore(mk('div', 'rx2-hd', '<div class="rx2-top"><div><b class="rx2-t">' + z('rxT') + '</b><small>' + z('rxE') + '</small></div><span class="rx2-no">' + z('rxNo') + '</span></div>' +
        '<dl class="rx2-info"><dt>' + z('rx1l') + '</dt><dd>' + z('rx1v') + '</dd><dt>' + z('rx2l') + '</dt><dd>' + z('rx2v') + '</dd><dt>' + z('rx3l') + '</dt><dd>' + z('rx3v') + '</dd><dt>날짜</dt><dd>' + dd + '</dd></dl>' +
        '<div class="rx2-rx"><i>℞</i><span>' + T + '</span></div>'), ac.firstChild);
      ac.appendChild(mk('div', 'rx2-ft', '<div class="rx2-how"><b>' + z('rxHl') + '</b><span>' + z('rxHv') + '</span></div><div class="rx2-sign"><span>' + z('rxSl') + '</span><i>' + z('rxSv') + '</i></div><div class="rx2-stamp"><small>絶対</small><b>常数</b><small>病院</small></div>'));
    }
    if (n === 9) {
      ac.insertBefore(mk('div', 'mon2-hd', '<div class="mon2-bar"><span>' + z('mnBed') + '</span><span class="mon2-bat"></span><span>' + tm + '</span></div>' +
        '<svg class="mon2-ecg" viewBox="0 0 300 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30h40l6-14 6 26 6-34 6 22h40l6-10 6 20 6-28 6 18h40l6-14 6 26 6-34 6 22h40l6-10 6 20 6-28 6 18h28" fill="none" stroke="#7ff0a6" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
        '<div class="mon2-v"><div class="hr"><b>HR ♥</b><em>' + z('mnHr') + '</em></div><div class="sp"><b>SpO₂</b><em>' + z('mnSp') + '</em></div><div class="bp"><b>NIBP</b><em>' + z('mnBp') + '</em></div></div>' +
        '<div class="mon2-ti"><span class="mon2-al">' + z('mnAl') + '</span><span>' + T + '</span></div>'), ac.firstChild);
    }
    if (n === 10) {
      ac.insertBefore(mk('div', 'iv-lb', '<div class="iv-band">✚ <span>' + z('ivH') + '</span></div><div class="iv-nm"><b>' + z('ivN') + '</b><em>' + z('ivV') + '</em></div>' +
        '<dl class="iv-info"><dt>' + z('iv1l') + '</dt><dd>' + z('iv1v') + '</dd><dt>' + z('iv2l') + '</dt><dd>' + z('iv2v') + '</dd><dt>시작</dt><dd>' + dd + ' ' + tm + '</dd></dl><div class="iv-ti">' + T + '</div>'), ac.firstChild);
      ac.appendChild(mk('div', 'iv-scale', '<span>100</span><span>200</span><span>300</span><span>400</span><span>500</span>'));
      ac.appendChild(mk('div', 'iv-ft', '<span>' + z('ivF') + '</span>'));
    }
  }

  /* 티스토리 글쓰기는 본문을 <div class="tt_article_useless_p_margin contents_style"> 상자로 한 번 더 감싸요.
     그 상자를 풀어서 문단들이 .article-content 바로 아래에 오게 해야 로그·종이 꾸밈이 모두 먹어요. (상자의 class는 그대로 옮겨 붙여요) */
  function unwrapBody(ac) {
    /* 티스토리 본문 상자를 찾아서 풀기: 뒤에 공감 버튼·광고·관련 글 칸이 같이 붙어 있어도 상자만 골라서 풀어요 */
    for (var k = 0; k < 3; k++) {
      var w = null;
      [].some.call(ac.children, function (c) { if (c.tagName === 'DIV' && (c.classList.contains('tt_article_useless_p_margin') || c.classList.contains('contents_style'))) { w = c; return true; } });
      if (!w) {
        var hasP = [].some.call(ac.children, function (c) { return /^(P|FIGURE|H2|H3|H4|BLOCKQUOTE)$/.test(c.tagName); });
        if (hasP) return;
        [].some.call(ac.children, function (c) { if (c.tagName === 'DIV' && !c.matches('.container_postbtn,.another_category,.revenue_unit_wrap,.bedcard,figure,.imageblock') && c.querySelector(':scope > p')) { w = c; return true; } });
      }
      if (!w) return;
      [].forEach.call(w.classList, function (c) { ac.classList.add(c); });
      while (w.firstChild) ac.insertBefore(w.firstChild, w);
      w.remove();
    }
  }
  function postTheme() {
    if (window.SubLock && SubLock.isPrompt && SubLock.isPrompt()) return;
    [].forEach.call(document.querySelectorAll('article.chart:not(.notice):not(.protected) .article-content'), function (ac) {
      if (ac.dataset.th) return;
      unwrapBody(ac);
      var art = ac.closest('article'), cat = ((art.querySelector('.rec dd a') || {}).textContent || '').trim();
      if (/프롬프트|prompt|공지/i.test(cat)) return;
      var paper = { '차트지': 1, '차트': 1, '팔찌': 4, '병상카드': 4, '일지': 5, '간호일지': 5, '다이어리': 5, '약봉투': 6, '영수증': 7, '처방전': 8, '모니터': 9, '심박모니터': 9, '심박 모니터': 9, '수액팩': 10, '수액': 10, '링거': 10 }, logs = { '대본': 2, '기록지': 3, '대화기록지': 3, '소설': 5, '편지지': 5 }, n = 0, lg = 2, lgTag = false;
      [].forEach.call(art.querySelectorAll('.tags a'), function (a) {
        var t = (a.textContent || '').replace(/^#+/, '').trim(), hit = false;
        if (paper[t]) { n = paper[t]; hit = true; } if (logs[t]) { lg = logs[t]; hit = true; lgTag = true; }
        if (hit) { var nx = a.nextSibling, pv = a.previousSibling;
          if (nx && nx.nodeType === 3 && /^[\s,]*$/.test(nx.nodeValue)) nx.remove(); else if (pv && pv.nodeType === 3 && /^[\s,]*$/.test(pv.nodeValue)) pv.remove();
          a.remove(); }
      });
      if (!n && !lgTag) lg = 3; /* 태그 없는 글은 관찰 기록지(진료 대화 기록지), 종이 태그 글은 원래대로 */
      var tg = art.querySelector('.tags'); if (tg && !tg.querySelector('a')) tg.style.display = 'none';
      ac.dataset.th = n || 'log';
      if (n) ac.classList.add('th' + n);
      if (n === 4) {
        var title = ((art.querySelector('.rec dd.t') || {}).textContent || '').trim();
        var bc = document.createElement('dl'); bc.className = 'bedcard';
        bc.innerHTML = '<dt>환자</dt><dd>VIPER · 0413호</dd><dt>기록</dt><dd></dd><dt>담당</dt><dd>RN MINAJIN ♡</dd><dt>상태</dt><dd style="color:#e2364a">절대 안정 · 면회사절</dd>';
        bc.querySelectorAll('dd')[1].textContent = title; ac.insertBefore(bc, ac.firstChild);
      }
      if (n >= 6) paper2(ac, n, ((art.querySelector('.rec dd.t') || {}).textContent || '').trim());
      ac.classList.add('lg' + lg); if (!n) ac.classList.add('lg-box');
      if (lgTag || !n) ac.classList.add('lg'); /* 태그를 직접 달았으면 대사가 없는 글(줄글)도 그 모양 상자로 */
      lgParse(ac, lgProfiles(ac));
      /* 태그 없는 줄글: 표시(*, 이름:) 없이 써도 관찰 기록지로. 따옴표로 시작하는 문단은 대사, 나머지는 ※ 관찰 */
      if (!n && !ac.querySelector('.lg-n,.lg-d')) {
        [].slice.call(ac.children).forEach(function (p) {
          if (p.tagName !== 'P' || p.querySelector('img,iframe,video')) return;
          var tx = (p.textContent || '').replace(/[\u00a0\u200b]/g, ' ').trim(); if (!tx) { p.remove(); return; }
          var d = document.createElement('div'), q = tx.match(/^["“”'‘]([\s\S]*?)["”“'’]?$/), nm = tx.match(/^([^:：*\n"“]{1,12})\s*[:：]\s*([\s\S]+)$/), who = null, say = '';
          if (nm && !/^https?$/i.test(nm[1].trim())) { who = nm[1].trim(); say = nm[2].replace(/^["“]|["”]$/g, ''); }
          else if (q && /^["“]/.test(tx)) { who = '바이퍼'; say = q[1]; }
          if (who) { d.className = 'lg-d lg-l lg-c0' + (/바이퍼|viper/i.test(who) ? ' lg-vp' : /미나진|minajin/i.test(who) ? ' lg-mj' : ''); d.innerHTML = '<div class="lg-b"><b class="lg-nm"></b><div class="lg-tx"></div></div>'; d.querySelector('.lg-nm').textContent = who; d.querySelector('.lg-tx').textContent = say.trim() || '…'; }
          else { d.className = 'lg-n'; d.innerHTML = '<span>' + p.innerHTML + '</span>'; }
          p.replaceWith(d);
        });
        ac.classList.add('lg');
      }
      /* 로그 글: 티스토리가 넣는 빈 줄(&nbsp; 문단)은 지워서 대사 사이가 너무 벌어지지 않게 */
      if (ac.classList.contains('lg')) [].slice.call(ac.children).forEach(function (p) { if (p.tagName === 'P' && !p.querySelector('img,iframe,video') && !p.textContent.replace(/[\s\u00a0\u200b]/g, '')) p.remove(); });
    });
  }
window.postTheme=postTheme;})();
