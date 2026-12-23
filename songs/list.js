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
  if (on && /(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) { var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/songs/xmas-rx.js?v=3'; document.head.appendChild(s); }   /* 초록 처방전 */
  /* 듣던 곡 번호가 밀리지 않게: 크리스마스 플리가 켜지거나 꺼질 때 한 번만 첫 곡부터 */
  try {
    var key = on ? window.MP_XMAS.map(function (x) { return x.file; }).join() : '', old = localStorage.getItem('mpXmas') || '';
    if (key !== old) { localStorage.setItem('mpXmas', key); localStorage.setItem('mpSaved', JSON.stringify({ i: 0, t: 0, r: 'all', s: false })); localStorage.removeItem('mpMode'); }
    /* 크리스마스 기간엔 새로 들어올 때마다 성탄 플리부터 (평소 노래는 직접 눌렀을 때만) */
    var sv = JSON.parse(localStorage.getItem('mpSaved') || 'null');
    if (on && sv && sv.i >= window.MP_XMAS.length && sessionStorage.getItem('mpXg') !== 'o') { sv.i = 0; sv.t = 0; localStorage.setItem('mpSaved', JSON.stringify(sv)); }
  } catch (e) {}
})();

/* 크리스마스 오븐 버튼 불러오기 (블로그에서만, 1월 1일부터는 저절로 꺼짐) — 지워도 노래에는 영향 없음 */
if (/(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) {
  (function () { var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/xmas.js?v=2'; document.head.appendChild(s); })();
}
