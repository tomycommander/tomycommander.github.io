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

/* 크리스마스 오븐 버튼 불러오기 (블로그에서만, 1월 1일부터는 저절로 꺼짐) — 지워도 노래에는 영향 없음 */
if (/(^|\.)viper\.kr$|^tomycommander\.tistory\.com$/.test(location.hostname)) {
  (function () { var s = document.createElement('script'); s.src = 'https://tomycommander.github.io/xmas.js?v=2'; document.head.appendChild(s); })();
}
