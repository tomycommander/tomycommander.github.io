/* 絶対常数 · LOVE DENTAL 처방전 노래 목록
   file = songs 폴더 안 파일 이름, title = 목록에 보이는 제목 (순서대로 1번, 2번 …) */
window.MP_SONGS = [
  { file: 'song1.mp3', title: '君色に染まる' },
  { file: 'song2.mp3', title: 'おじゃま虫' },
  { file: 'song11.mp3', title: 'おじゃま虫Ⅱ' },
  { file: 'song3.mp3', title: 'メランコリック' },
  { file: 'song4.mp3', title: '恋スル VOC@LOID' },
  { file: 'song5.mp3', title: 'どりーみんチュチュ' },
  { file: 'song6.mp3', title: '夜もすがら君想ふ' },
  { file: 'song7.mp3', title: 'ハッピーシンセサイザー' },
  { file: 'song8.mp3', title: '恋はきっと急上昇☆-Rock Buster- / のぼる↑' },
  { file: 'song9.mp3', title: 'トリノコシティ' },
  { file: 'song10.mp3', title: 'キミペディア' },
  { file: 'song12.mp3', title: '可愛くなりたい' }
];

/* 크리스마스 플리: 여기 적은 노래가 12월 31일까지 맨 앞에 나와요. 1월 1일(한국 시간)부터는 저절로 빠지고 원래 목록만 나와요.
   비어 있으면 아무 일도 없어요.  예) { file: 'xmas1.mp3', title: '제목' }, */
window.MP_XMAS = [
  { file: 'xmas1.mp3', title: 'パルピテクリスマス' },
  { file: 'xmas2.mp3', title: 'みっくりすます' },
  { file: 'xmas3.mp3', title: 'あわてんぼうのクリスマス' },
  { file: 'xmas4.mp3', title: 'ユキソラ' },
  { file: 'xmas5.mp3', title: 'メタモルヒロイン' }
];
(function () {
  var k = new Date(Date.now() + 324e5), on = window.MP_XMAS.length && k.getUTCMonth() === 11 && k.getUTCDate() >= 20;
  if (on) window.MP_SONGS = window.MP_XMAS.concat(window.MP_SONGS);
  if (on && /(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) { var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/songs/xmas-rx.js?v=4'; document.head.appendChild(s); }   /* 초록 처방전 */
  /* 듣던 곡 번호가 밀리지 않게: 크리스마스 플리가 켜지거나 꺼질 때 한 번만 첫 곡부터 */
  try {
    var key = on ? window.MP_XMAS.map(function (x) { return x.file; }).join() : '', old = localStorage.getItem('mpXmas') || '';
    if (key !== old) { localStorage.setItem('mpXmas', key); localStorage.setItem('mpSaved', JSON.stringify({ i: 0, t: 0, r: 'all', s: false })); localStorage.removeItem('mpMode'); }
    /* 크리스마스 기간엔 새로 들어올 때마다 성탄 플리부터 (평소 노래는 직접 눌렀을 때만) */
    var sv = JSON.parse(localStorage.getItem('mpSaved') || 'null');
    if (on && sv && sv.i >= window.MP_XMAS.length && sessionStorage.getItem('mpXg') !== 'o') { sv.i = 0; sv.t = 0; localStorage.setItem('mpSaved', JSON.stringify(sv)); }
  } catch (e) {}
})();

/* ===== 재생 버튼 고침 (블로그에서만) =====
   1) 처방전 ▶ 첫 누름이 '재생됐다가 바로 멈춤' 되던 것   2) 멈춰 뒀는데 화면을 만지거나 옮기면 저절로 다시 나오던 것
   3) 아이폰·아이패드가 잠겼다 켜진 뒤 재생 중인데 소리가 안 나던 것   6) 정지해도 소리가 뚝뚝 남던 것   4) 불러오다 끊기면 한 번 다시 시도   5) ▶/❚❚ 글씨가 실제와 다르던 것 */
if (/(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) (function () {
  var CTRL = '#miniPlayer,.rx-dim,#mpList,#nwList', cur = null;
  function hold(v) { try { if (v == null) return sessionStorage.getItem('mpHold') === '1'; if (v) sessionStorage.setItem('mpHold', '1'); else sessionStorage.removeItem('mpHold'); } catch (e) {} return false; }
  function ctl(e) { return e.target && e.target.closest && e.target.closest(CTRL); }
  /* 재생 조작 칸을 만질 땐 '화면 처음 만지면 자동 재생'이 끼어들지 않게 */
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (n) {
    window.addEventListener(n, function (e) { wake(); if (cur && cur.paused && n !== 'keydown' && e.target.closest && e.target.closest('.rx-dim,.lh-cd [data-song]')) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  });
  window.addEventListener('click', function (e) {
    if (!e.isTrusted || !cur || !cur.__fx) return;
    if (ctl(e)) cur.__fx.tap = Date.now();
  }, true);
  /* 소리 길(AudioContext)이 잠들어 있으면 깨우기 */
  function wake() {
    if (!cur || cur.paused) return;
    [window, window.top].forEach(function (w) { try { var m = w.mpAnalyser && w.mpAnalyser(), c = m && m.a.context; if (c && c.state !== 'running') c.resume().catch(function () {}); } catch (e) {} });
  }
  /* 멈추면 스피커로 가는 길을 끊고, 틀면 다시 이어요 (아이폰에서 정지해도 마지막 소리가 뚝뚝 되풀이되던 것) */
  function pipe(on) {
    [window, window.top].forEach(function (w) { try { var m = w.mpAnalyser && w.mpAnalyser(); if (!m) return; if (on) m.a.connect(m.a.context.destination); else m.a.disconnect(); } catch (e) {} });
  }
  function label() { var b = document.getElementById('rxPP'); if (b && cur) b.textContent = cur.paused ? '▶ 투약 시작' : '❚❚ 투약 중'; }
  function hook(a) {
    cur = a;
    ['play', 'playing', 'pause'].forEach(function (n) { a.addEventListener(n, function () { try { label(); } catch (e) {} }); });
    if (a.__fx) return;
    var fx = a.__fx = { tap: 0, bad: '' }, play = a.play;
    a.play = function () {
      if (hold() && Date.now() - fx.tap > 1500) return Promise.reject(new Error('hold')); /* 직접 멈춰 둔 상태 */
      var p = play.call(a); wake(); if (p && p.catch) p.catch(function () {}); return p;
    };
    a.addEventListener('play', function () { pipe(true); hold(false); wake(); });
    a.addEventListener('playing', function () { pipe(true); fx.on = true; fx.bad = ''; wake(); });
    a.addEventListener('pause', function () { if (a.paused) pipe(false); });
    a.addEventListener('pause', function () { if (Date.now() - fx.tap < 800 && a.paused && !a.ended) { fx.on = false; hold(true); } });
    a.addEventListener('timeupdate', function () { if (!a.paused && a.currentTime) fx.t = a.currentTime; });
    a.addEventListener('loadstart', function () { if (a.currentSrc !== fx.bad) fx.t = 0; });
    a.addEventListener('error', function () {
      var s = a.currentSrc || a.src; if (!s || fx.bad === s || !fx.on || hold()) return; fx.bad = s; var t = fx.t || 0;
      setTimeout(function () { if ((a.currentSrc || a.src) !== s) return; a.src = s; if (t) a.addEventListener('loadedmetadata', function one() { a.removeEventListener('loadedmetadata', one); try { a.currentTime = t; } catch (e) {} }); play.call(a).catch(function () {}); }, 800);
    });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  window.addEventListener('pageshow', wake);
  var keep; try { Object.defineProperty(window, 'RQ_MP_AUDIO', { configurable: true, get: function () { return keep; }, set: function (a) { keep = a; if (a && a.addEventListener) hook(a); } }); } catch (e) {}
})();

/* 크리스마스 오븐 버튼 불러오기 (블로그에서만, 1월 1일부터는 저절로 꺼짐) — 지워도 노래에는 영향 없음 */
if (/(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) {
  (function () { var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/xmas.js?v=2'; document.head.appendChild(s); })();
}

/* 처방전 심전도를 노래 음정대로 (처방전을 열 때 불러와요) — 지우면 예전 심전도로 돌아가요 */
if (/(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) (function () {
  function go() {
    new MutationObserver(function () {
      if (!document.querySelector('.rx-dim #rxCv')) return; if (window.rxPitch) return window.rxPitch();
      if (go.on) return; go.on = 1; var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/songs/ecg.js?v=1'; s.onerror = function () { go.on = 0; }; document.head.appendChild(s);
    }).observe(document.body, { childList: true });
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
