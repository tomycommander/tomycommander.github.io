/* 絶対常数 · LOVE DENTAL — 개인 홈 글 (Supabase)
   티스토리 글 사이에 개인 홈 글(제한 없음)을 섞어 보여 주고, 관리자 모드로 글을 써요.
   글 주소: /?note=번호  ·  관리자 로그인: 맨 아래 "© 絶対常数 · LOVE DENTAL"을 5번 빠르게 누르기 (또는 /?admin) */
(function () {
  'use strict';
  if (window.LH_LOADED) return; window.LH_LOADED = true;
  try { if (window.frameElement && window.frameElement.getAttribute('data-sl-check')) return; } catch (e) {}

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
  function catLink(c) { return '/category/' + String(c).split('/').map(encodeURIComponent).join('/'); }
  function noteLink(id) { return '/?note=' + id; }
  function q(name) { var m = location.search.match(new RegExp('[?&]' + name + '(?:=([^&]*))?(?:&|$)')); return m ? (m[1] == null ? '' : decodeURIComponent(m[1])) : null; }
  function parseDt(s) { var n = (s || '').match(/\d+/g); if (!n || n.length < 3) return 0; return new Date(+n[0], +n[1] - 1, +n[2], +(n[3] || 0), +(n[4] || 0)).getTime(); }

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
    var rows = $$(':scope > li', ol), times = rows.map(function (li) { return parseDt((($('.dt', li) || {}).textContent)); }).filter(Boolean);
    var pg = q('page'), page = pg ? +pg : 1;
    var nx = origPager ? /no-more-next/.test(((new DOMParser().parseFromString(origPager, 'text/html').querySelector('a:last-child')) || {}).className || '') : true;
    var newest = times.length ? Math.max.apply(null, times) : Infinity, oldest = times.length ? Math.min.apply(null, times) : -Infinity;
    var show = mine.filter(function (p) {
      var t = new Date(p.created_at).getTime();
      if (!times.length) return page === 1;
      var hi = page === 1 ? Infinity : newest, lo = nx ? -Infinity : oldest;
      return t <= hi && t > lo;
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
      var mm = $('main.main'); mm.insertBefore(s, mm.firstChild);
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
     2) 개인 홈 글 보기 (/?note=번호)
     ================================================================ */
  var main = $('main.main'), art = null, prot = null, POSTPW = null, POST = null;

  function cmtFormHtml() {
    return '<div class="tt-area-write lh-write">' +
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
      '<div class="postbtns"><button type="button" class="pb pb-like cap"><i class="a">♥ 욱신</i><i class="b"><b class="n" data-like-n>♥</b></i></button><button type="button" class="pb pb-cmt cap c"><i class="a">✚ 진료 상담</i><i class="b"><b class="n" data-cmt-n>✚</b></i></button></div>' +
      '<div class="container_postbtn lh-fake" hidden><button type="button" class="btn_post uoc-icon"></button><span class="uoc-count">0</span></div>' +
      '<div class="cmts"><div class="tt-comment-cont"><div class="tt-box-total"><span>댓글 <b class="lh-cnt">0</b></span></div><ul class="tt-list-reply lh-list"></ul>' + cmtFormHtml() + '</div></div>' +
      '<div class="nav2"><a href="#" class="lh-prev">PREV</a><a href="#" class="lh-next">NEXT</a></div>';
    main.insertBefore(art, main.firstChild);
    /* 욱신: 이 브라우저에만 기억 */
    var fake = $('.lh-fake .btn_post', art);
    fake.addEventListener('click', function () {
      var k = 'lh_like_' + NOTE, on = !localStorage.getItem(k);
      try { if (on) localStorage.setItem(k, '1'); else localStorage.removeItem(k); } catch (e) {}
      likeSync();
    });
  }
  function likeSync() {
    var on = false; try { on = !!localStorage.getItem('lh_like_' + NOTE); } catch (e) {}
    var b = $('.lh-fake .btn_post', art); if (b) b.classList.toggle('like_on', on);
    var c = $('.lh-fake .uoc-count', art); if (c) c.textContent = on ? '1' : '0';
  }

  function fillPost(p, body) {
    POST = p;
    $('.lh-title', art).textContent = p.title || '(제목 없음)';
    var d = new Date(p.created_at); $('.lh-date', art).textContent = d.getFullYear() + '년 ' + p2(d.getMonth() + 1) + '월 ' + p2(d.getDate()) + '일';
    if (p.is_notice) { $('.lh-h2', art).textContent = 'NOTICE'; art.classList.add('notice'); }
    var cd = $('.lh-cat', art);
    if (p.category) cd.innerHTML = '<a href="' + catLink(p.category) + '">' + esc(p.category.split('/').pop()) + '</a>';
    else { cd.style.display = 'none'; $('.lh-cat-dt', art).style.display = 'none'; }
    var bd = $('.lh-body', art); bd.className = 'article-content lh-body'; delete bd.dataset.th; /* 빈 칸일 때 붙은 글 스킨 떼기 */
    bd.innerHTML = body || '';
    var tg = String(p.tags || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean), tw = $('.lh-tags', art);
    if (tg.length) { tw.innerHTML = tg.map(function (t) { return '<a href="/tag/' + encodeURIComponent(t) + '" rel="tag">' + esc(t) + '</a>'; }).join(', '); tw.style.display = ''; }
    /* 공지·프롬프트는 티스토리처럼 (댓글 없이) */
    if (p.is_notice) document.documentElement.classList.add('is-notice');
    if (/prompt/i.test(p.category || '')) document.documentElement.classList.add('is-prompt');
    foldInit();
    if (window.postTheme) try { window.postTheme(); } catch (e) {}
    $$('.lh-body img[data-src]', art).forEach(function (i) { i.src = i.getAttribute('data-src'); });
    document.title = (p.title || '') + ' :: ' + (document.title.split('::').pop() || '').trim();
    if (isAdmin()) $('.lh-admin', art).style.display = '';
    if (p.visibility === 'private' || p.is_draft) { var t = $('.lh-title', art); t.insertAdjacentHTML('beforeend', ' <small class="lh-badge">' + (p.is_draft ? '임시저장' : '비공개') + '</small>'); }
    likeSync();
    if (window.promptCopy) try { window.promptCopy(); } catch (e) {}
    /* 앞뒤 글 */
    getList().then(function (v) {
      var i = -1; v.forEach(function (x, k) { if (String(x.id) === String(p.id)) i = k; });
      var pv = $('.lh-prev', art), nx = $('.lh-next', art);
      if (i > -1 && v[i + 1]) pv.href = noteLink(v[i + 1].id); else pv.removeAttribute('href');
      if (i > 0) nx.href = noteLink(v[i - 1].id); else nx.removeAttribute('href');
    }).catch(function () {});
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

  function loadPost() {
    var id = parseInt(NOTE, 10); if (!id) { notFound(); return; }
    var p1 = isAdmin()
      ? call('/rest/v1/posts?select=*&id=eq.' + id).then(function (r) { var p = r && r[0]; return p ? { post: p, body: p.body } : null; })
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
      confirmBox('「' + POST.title + '」 진료 기록을 지울까요? 되돌릴 수 없어요.', function () {
        call('/rest/v1/posts?id=eq.' + POST.id, { method: 'DELETE' }).then(function () { try { localStorage.removeItem(LIST_KEY); } catch (er) {} location.href = '/'; }).catch(function () { alertBox('지우지 못했어요'); });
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
    '.lh-bb input[type=text],.lh-bb input[type=password],.lh-bb input[type=email],.lh-bb select{height:40px;padding:0 10px;border:2px solid #111;border-radius:10px;font:inherit;font-size:15px;color:#111;background:#fff;box-sizing:border-box;width:100%}' +
    '.lh-row{display:flex;gap:8px;flex-wrap:wrap}.lh-row > *{flex:1 1 140px}' +
    '.lh-seg{display:flex;border:2px solid #111;border-radius:10px;overflow:hidden}.lh-seg button{all:unset;flex:1;text-align:center;padding:9px 4px;font-weight:900;font-size:13px;cursor:pointer;border-left:2px solid #111}.lh-seg button:first-child{border-left:0}.lh-seg button.on{background:#111;color:#fff}' +
    '.lh-tools{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;background:#fff;padding:4px 0;z-index:1}.lh-tools button{all:unset;min-width:34px;height:34px;padding:0 8px;box-sizing:border-box;text-align:center;border:2px solid #111;border-radius:9px;font-weight:900;cursor:pointer;line-height:30px;font-size:14px}.lh-tools button:active{background:#f4f4f4}' +
    '.lh-ed{min-height:260px;max-height:60vh;overflow:auto;padding:12px;border:2px solid #111;border-radius:12px;font-size:15px;line-height:1.7;outline:none}.lh-ed:empty::before{content:"진료 기록을 적어 주세요…";color:#888}.lh-ed img{max-width:100%;height:auto}' +
    '.lh-chk{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700}' +
    '.lh-tip{margin:0;font-size:11.5px;color:#888}.lh-tip b{color:#e2364a}' +
    '.lh-door{display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:10px 14px;border:2px dashed #111;border-radius:14px;background:#fff;color:#111;cursor:pointer;-webkit-appearance:none;font-family:inherit;text-align:left}.lh-door b{font:800 13.5px "Noto Sans KR",sans-serif}.lh-door small{font:600 11px "Noto Sans KR",sans-serif;color:#888}.lh-door i{margin-left:auto;font-style:normal;font-weight:900;color:#e2364a}' +
    '.lh-ed h3{font-size:17px;font-weight:900;margin:10px 0 4px}.lh-ed blockquote{margin:8px 0;padding:8px 12px;border-left:4px solid #e2364a;background:#f4f4f4}.lh-ed hr{border:0;border-top:2px dashed #e2e2e2;margin:14px 0}' +
    '.lh-ed figure{margin:10px 0;text-align:center}.lh-ed figure img{max-width:100%}.lh-ed figcaption{min-height:1.4em;margin-top:4px;padding:2px 6px;border:1.5px dashed #e2e2e2;border-radius:8px;font-size:12px;color:#888}.lh-ed figcaption:empty::before{content:"사진 설명 (없으면 비워 두기)";color:#bbb}' +
    '.lh-ed div[data-ke-type=moreLess]{margin:10px 0;padding:8px 10px;border:2px dashed #111;border-radius:10px}.lh-ed .btn-toggle-moreless{display:block;font-weight:900;color:#e2364a;font-size:12px}.lh-ed .moreless-content{display:block!important}' +
    '.lh-bf{display:flex;gap:8px;justify-content:flex-end;padding:12px 16px;border-top:2.5px solid #111;flex-wrap:wrap}' +
    '.lh-btn{all:unset;box-sizing:border-box;height:42px;padding:0 18px;border:2.5px solid #111;border-radius:22px;font-weight:900;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;background:#fff;color:#111}.lh-btn.r{background:#e2364a;color:#fff}.lh-btn.k{background:#111;color:#fff}.lh-btn[disabled]{opacity:.5}' +
    '.lh-msg{font-size:13px;color:#e2364a;min-height:1em}' +
    '.lh-ls{display:flex;flex-direction:column}.lh-ls a{display:flex;gap:8px;align-items:center;padding:10px 4px;border-bottom:1.5px dashed #e2e2e2;color:#111;text-decoration:none}.lh-ls a small{color:#888;font-size:11px;margin-left:auto;white-space:nowrap}.lh-ls a i{font-style:normal;font-size:10px;padding:1px 6px;border-radius:8px;background:#f4f4f4;color:#111}.lh-ls a i.r{background:#e2364a;color:#fff}';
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

  function openLogin() {
    if (isAdmin()) { fab(); return; }
    var d = modal('<div class="lh-bh"><b>원장실 출입</b><span>ADMIN</span><button class="x" type="button">✕</button></div>' +
      '<div class="lh-bb"><label class="f">이메일<input type="email" class="lh-em" autocomplete="username"></label><label class="f">비밀번호<input type="password" class="lh-pw2" autocomplete="current-password"></label><p class="lh-msg"></p></div>' +
      '<div class="lh-bf"><button class="lh-btn r lh-go" type="button">들어가기</button></div>', 'sm');
    var go = $('.lh-go', d), msg = $('.lh-msg', d);
    function doLogin() {
      go.disabled = true; msg.textContent = '';
      login($('.lh-em', d).value.trim(), $('.lh-pw2', d).value).then(function () { d.remove(); location.reload(); })
        .catch(function () { msg.textContent = '이메일이나 비밀번호가 달라요'; go.disabled = false; });
    }
    go.onclick = doLogin; $('.lh-pw2', d).onkeydown = function (e) { if (e.key === 'Enter') doLogin(); };
  }
  function fab() {
    if (!isAdmin() || $('#lhFab')) return;
    var b = document.createElement('button'); b.id = 'lhFab'; b.type = 'button'; b.textContent = '✚'; b.title = '관리자';
    document.body.appendChild(b);
    b.onclick = function () {
      var m = $('#lhMenu'); if (m) { m.remove(); return; }
      m = document.createElement('div'); m.id = 'lhMenu';
      m.innerHTML = '<small>원장실 · ADMIN</small><button type="button" data-a="new">✚ 새 진료 기록 쓰기</button><button type="button" data-a="list">📋 내 진료 기록 목록</button><button type="button" data-a="out">🚪 로그아웃</button>';
      document.body.appendChild(m);
      m.onclick = function (e) { var a = e.target.closest('[data-a]'); if (!a) return; m.remove();
        var k = a.getAttribute('data-a');
        if (k === 'new') openEditor(null); else if (k === 'list') openMine(); else { setSess(null); location.reload(); } };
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
  function openMine() {
    var d = modal('<div class="lh-bh"><b>내 진료 기록</b><span>MY CHARTS</span><button class="x" type="button">✕</button></div><div class="lh-bb"><div class="lh-ls">불러오는 중…</div></div>');
    call('/rest/v1/posts?select=id,title,visibility,is_draft,is_notice,created_at&order=created_at.desc').then(function (v) {
      var ls = $('.lh-ls', d);
      if (!v || !v.length) { ls.textContent = '아직 쓴 기록이 없어요'; return; }
      ls.innerHTML = v.map(function (p) {
        var tg = p.is_draft ? '<i class="r">임시저장</i>' : p.visibility === 'private' ? '<i>비공개</i>' : p.visibility === 'protected' ? '<i>보호</i>' : '';
        return '<a href="#" data-id="' + p.id + '">' + (p.is_notice ? '<i class="r">공지</i>' : '') + tg + '<span>' + esc(p.title || '(제목 없음)') + '</span><small>' + fmt(p.created_at) + '</small></a>';
      }).join('');
      ls.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); d.remove(); openEditor(+a.getAttribute('data-id')); };
    }).catch(function () { $('.lh-ls', d).textContent = '불러오지 못했어요. 다시 로그인해 주세요.'; });
  }

  /* 사진: 크기 줄여서 올리기 */
  function shrink(file) {
    return new Promise(function (res) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return res(file);
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var M = 1600, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, M / Math.max(w, h));
        if (s === 1 && file.size < 900000) { URL.revokeObjectURL(u); return res(file); }
        var c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { URL.revokeObjectURL(u); res(b || file); }, 'image/jpeg', 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  function upload(file) {
    return shrink(file).then(function (b) {
      var ext = b.type === 'image/jpeg' ? 'jpg' : (file.name.split('.').pop() || 'png').toLowerCase();
      var d = new Date(), path = d.getFullYear() + p2(d.getMonth() + 1) + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.' + ext;
      return token().then(function (t) {
        return fetch(SB + '/storage/v1/object/images/' + path, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': b.type || 'application/octet-stream' }, body: b });
      }).then(function (r) { if (!r.ok) throw new Error('upload'); return SB + '/storage/v1/object/public/images/' + path; });
    });
  }

  function openEditor(id) {
    var cats = categories();
    var d = modal('<div class="lh-bh"><b>' + (id ? '진료 기록 고치기' : '새 진료 기록') + '</b><span>NEW CHART</span><button class="x" type="button">✕</button></div>' +
      '<div class="lh-bb">' +
      '<label class="f">제목<input type="text" class="e-title" maxlength="200"></label>' +
      '<div class="lh-row"><label class="f">진료과 (카테고리)<select class="e-cat"><option value="">없음</option>' + cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c.replace(/\//g, ' › ')) + '</option>'; }).join('') + '</select></label>' +
      '<label class="f">공개 설정<div class="lh-seg e-vis"><button type="button" data-v="public" class="on">공개</button><button type="button" data-v="protected">보호</button><button type="button" data-v="private">비공개</button></div></label></div>' +
      '<div class="lh-row e-pwrow" style="display:none"><label class="f">글 비밀번호<input type="text" class="e-pw" placeholder="새 비밀번호" autocomplete="off"></label><label class="f">힌트<input type="text" class="e-hint" placeholder="예: 계정 생일"></label></div>' +
      '<label class="f">태그 <small style="font-weight:700;letter-spacing:0">쉼표로 나눠요 · 글 스킨: 차트지 팔찌 일지 약봉투 영수증 처방전 모니터 수액팩 / 대본 기록지 소설</small><input type="text" class="e-tags" placeholder="예: 일지, 대본"></label>' +
      '<label class="lh-chk"><input type="checkbox" class="e-notice"> 공지로 올리기</label>' +
      '<div class="lh-tools"><button type="button" data-c="bold"><b>B</b></button><button type="button" data-c="red" style="color:#e2364a">A</button><button type="button" data-c="black">A</button><button type="button" data-c="gray" style="color:#888">A</button><button type="button" data-c="h3">제목</button><button type="button" data-c="quote">❝ 인용</button><button type="button" data-c="fold">▾ 접은글</button><button type="button" data-c="hr">— 구분선</button><button type="button" data-c="img">📷 사진</button><button type="button" data-c="clear">지우개</button></div><p class="lh-tip">사진 아래 칸에 설명을 쓸 수 있어요. 로그 글에서 설명을 <b>프사: 이름</b>으로 쓰면 그 사람 프사가 돼요.</p>' +
      '<input type="file" accept="image/*" multiple class="e-file" hidden>' +
      '<div class="lh-ed" contenteditable="true"></div><p class="lh-msg"></p></div>' +
      '<div class="lh-bf">' + (id ? '<button type="button" class="lh-btn e-del" style="margin-right:auto">삭제</button>' : '') + '<button type="button" class="lh-btn e-draft">임시저장</button><button type="button" class="lh-btn r e-pub">발행</button></div>');
    var ed = $('.lh-ed', d), msg = $('.lh-msg', d), vis = 'public', hadPw = false, cur = null;
    function setVis(v) { vis = v; $$('.e-vis button', d).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === v); }); $('.e-pwrow', d).style.display = v === 'protected' ? '' : 'none'; }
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
        .then(function () { msg.textContent = ''; }).catch(function () { msg.textContent = '사진을 올리지 못했어요'; });
    }
    $('.e-file', d).onchange = function () { if (this.files.length) addImgs(this.files); this.value = ''; };
    $('.lh-tools', d).addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
    $('.lh-tools', d).onclick = function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return; var c = b.getAttribute('data-c');
      if (c === 'img') { $('.e-file', d).click(); return; }
      restore();
      if (c === 'bold') document.execCommand('bold');
      else if (c === 'red') document.execCommand('foreColor', false, '#e2364a');
      else if (c === 'black') document.execCommand('foreColor', false, '#111111');
      else if (c === 'gray') document.execCommand('foreColor', false, '#888888');
      else if (c === 'hr') document.execCommand('insertHTML', false, '<hr><p><br></p>');
      else if (c === 'clear') { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, 'p'); }
      else if (c === 'h3') document.execCommand('formatBlock', false, 'h3');
      else if (c === 'quote') document.execCommand('formatBlock', false, 'blockquote');
      else if (c === 'fold') document.execCommand('insertHTML', false, '<div data-ke-type="moreLess" data-text-more="더보기" data-text-less="닫기"><a class="btn-toggle-moreless">더보기</a><div class="moreless-content"><p># 접은글 제목</p><p>접힌 내용을 써요</p></div></div><p><br></p>');
    };
    if (id) {
      msg.textContent = '불러오는 중…';
      call('/rest/v1/posts?select=*&id=eq.' + id).then(function (r) {
        cur = r && r[0]; if (!cur) { msg.textContent = '기록을 찾지 못했어요'; return; }
        $('.e-title', d).value = cur.title; $('.e-cat', d).value = cur.category;
        if (cur.category && $('.e-cat', d).value !== cur.category) { $('.e-cat', d).insertAdjacentHTML('beforeend', '<option value="' + esc(cur.category) + '">' + esc(cur.category) + '</option>'); $('.e-cat', d).value = cur.category; }
        setVis(cur.visibility); $('.e-hint', d).value = cur.hint || ''; $('.e-tags', d).value = cur.tags || ''; $('.e-notice', d).checked = cur.is_notice; ed.innerHTML = cur.body; hadPw = !!cur.pw_hash;
        $('.e-pw', d).placeholder = hadPw ? '바꿀 때만 적기' : '새 비밀번호';
        msg.textContent = cur.is_draft ? '임시저장된 기록이에요' : '';
      }).catch(function () { msg.textContent = '불러오지 못했어요'; });
    } else { $('.e-pw', d).placeholder = '새 비밀번호'; }
    function save(draft) {
      var title = $('.e-title', d).value.trim(), pw = $('.e-pw', d).value;
      if (!title) { msg.textContent = '제목을 적어 주세요'; return; }
      if (!draft && vis === 'protected' && !pw && !hadPw) { msg.textContent = '보호글은 비밀번호가 필요해요'; return; }
      var tmp = document.createElement('div'); tmp.innerHTML = ed.innerHTML;
      $$('figcaption', tmp).forEach(function (f) { if (!f.textContent.trim()) f.remove(); });
      $$("div[data-ke-type='moreLess']", tmp).forEach(function (x) { x.classList.remove('open'); x.removeAttribute('data-lh'); });
      var tags = $('.e-tags', d).value.split(/[,，]/).map(function (t) { return t.replace(/^#/, '').trim(); }).filter(Boolean).join(', ');
      var row = { title: title, category: $('.e-cat', d).value, body: tmp.innerHTML, tags: tags, visibility: vis, is_notice: $('.e-notice', d).checked, is_draft: !!draft, hint: $('.e-hint', d).value.trim() || null, updated_at: new Date().toISOString() };
      if (!draft && cur && cur.is_draft) row.created_at = new Date().toISOString(); /* 임시저장 글을 발행하면 발행한 때로 */
      $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = true; }); msg.textContent = draft ? '임시저장 중…' : '발행 중…';
      var pr = cur ? call('/rest/v1/posts?id=eq.' + cur.id, { method: 'PATCH', body: row, prefer: 'return=representation' }) : call('/rest/v1/posts', { method: 'POST', body: row, prefer: 'return=representation' });
      pr.then(function (r) {
        var p = r && r[0]; if (!p) throw new Error('save'); cur = p;
        if (vis === 'protected' && pw) return rpc('set_post_password', { p_id: p.id, p_pw: pw }).then(function () { hadPw = true; return p; });
        return p;
      }).then(function (p) {
        try { localStorage.removeItem(LIST_KEY); } catch (e) {}
        if (draft) { msg.textContent = '임시저장했어요 ✓'; $('.e-pw', d).value = ''; $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); return; }
        location.href = noteLink(p.id);
      }).catch(function () { msg.textContent = '저장하지 못했어요. 다시 해 주세요'; $$('.lh-bf .lh-btn', d).forEach(function (b) { b.disabled = false; }); });
    }
    $('.e-draft', d).onclick = function () { save(true); };
    $('.e-pub', d).onclick = function () { save(false); };
    var del = $('.e-del', d);
    if (del) del.onclick = function () { confirmBox('이 진료 기록을 지울까요? 되돌릴 수 없어요.', function () { call('/rest/v1/posts?id=eq.' + id, { method: 'DELETE' }).then(function () { try { localStorage.removeItem(LIST_KEY); } catch (e) {} location.href = '/'; }); }); };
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
  window.LH = { openEditor: openEditor, openLogin: openLogin, accMerge: accMerge };
})();
