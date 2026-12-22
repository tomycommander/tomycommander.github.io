/* 絶対常数 · 성탄절 야간 진료 (블로그 스킨은 안 고쳐도 됨 — songs/list.js 맨 아래 한 줄이 불러와요)
   켜지는 때: 12월 20일 ~ 12월 31일 (한국 시간). 1월 1일이 되면 저절로 꺼져요.
   미리 보기 주소 끝에 ?xmas=1 / 끄고 보기 ?xmas=0 */
(function(){
var q=/[?&]xmas=([01])/.exec(location.search),k=new Date(Date.now()+324e5),on=q?q[1]==='1':(k.getUTCMonth()===11&&k.getUTCDate()>=20);
var old=document.getElementById('xnCss');if(old)old.remove();
if(!on){document.documentElement.classList.remove('xnight');return}
if(window.__xnight)return;window.__xnight=1;
var st=document.createElement('style');st.id='xnCss';st.textContent=String.raw`.nw-oven{display:none}
html.xnight,html.xnight body{background:#121738!important}
html.xnight .nw-oven{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:24px;border:2.5px solid #111;background:#fff;color:#111;font:700 15px "Noto Sans KR",sans-serif;cursor:pointer;white-space:nowrap}
.nw-oven i{width:18px;height:18px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M2 10h16v7H2z' fill='%23fff' stroke='%23111' stroke-width='2' stroke-linejoin='round'/%3E%3Cpath d='M2 10q2 4 4 0q2 4 4 0q2 4 4 0q2 4 4 0V9H2z' fill='%23e2364a' stroke='%23111' stroke-width='1.4'/%3E%3Ccircle cx='10' cy='5' r='2.8' fill='%23e2364a' stroke='%23111' stroke-width='1.4'/%3E%3C/svg%3E") center/contain no-repeat}
/* 바탕 위에 바로 놓인 글씨만 밝게 — 상자·종이는 불 켜진 것처럼 흰색 그대로 */
html.xnight .nw-top span:first-child,html.xnight .title2 a,html.xnight .title2 a span{color:#fff!important}
html.xnight .nw-top span:last-child{color:#ff5468!important}
html.xnight .title2 a{text-shadow:0 0 26px rgba(255,214,150,.4)}
html.xnight .main>.plist,html.xnight .side>.ward2{background:none!important}
html.xnight .nw-sec{border-color:#fff!important}html.xnight .nw-sec b,html.xnight .nw-sec>b{color:#fff!important}html.xnight .nw-sec span{color:#aab2dc!important}
html.xnight .player{background:#fff!important;border:0!important;border-radius:18px!important;padding:2px 16px!important;margin-top:18px}
html.xnight .plist .rows li{border-color:#333c74!important}
html.xnight .plist .rows .tt,html.xnight .plist .rows a{color:#fff!important}
html.xnight .plist .rows .bn,html.xnight .plist .rows .dt{color:#aab2dc!important}
html.xnight .plist .pager,html.xnight .plist .pager>a,html.xnight .plist .list-empty{color:#aab2dc}
html.xnight .plist .nw-acc,html.xnight #cat2 .nw-acc{background:#fff;border-radius:0 0 14px 14px}
html.xnight .main>article,html.xnight .main>section:not(.plist):not(.td-card){background:#fff!important;border-radius:18px!important;padding:22px 24px!important}
html.xnight .foot{border-color:#fff!important}html.xnight .foot .copy,html.xnight .foot .cf-bot{color:#aab2dc!important}
html.xnight #sickBanner{background:#070a1c!important}
/* 꼬마전구 */
.xn-lt{display:none}html.xnight .xn-lt{display:flex;justify-content:space-around;position:absolute;left:0;right:0;top:0;height:30px;pointer-events:none;overflow:hidden;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='26'%3E%3Cpath d='M0 3Q30 15 60 3T120 3' fill='none' stroke='%23566099' stroke-width='1.5'/%3E%3C/svg%3E") repeat-x 0 0;z-index:1}
.xn-lt i{width:9px;height:13px;border-radius:50% 50% 55% 55%;margin-top:9px;background:#ffe3ae;box-shadow:0 0 12px 3px rgba(255,214,140,.55);animation:xnb 2.8s ease-in-out infinite}
.xn-lt i:nth-child(2n){background:#e2364a;box-shadow:0 0 12px 3px rgba(226,54,74,.6);animation-delay:-1.4s}
@keyframes xnb{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.xn-lt i{animation:none}}
@media(max-width:699px){html.xnight .nw-bar{gap:6px;padding-left:12px;padding-right:12px}html.xnight .nw-bar button{padding:0 8px!important;font-size:14px!important;gap:5px!important;white-space:nowrap}html.xnight .nw-bar .nw-oven{flex:.9}html.xnight .main>article,html.xnight .main>section:not(.plist):not(.td-card){padding:16px 14px!important;border-radius:14px!important}.xn-lt i:nth-child(n+11){display:none}}
`;document.head.appendChild(st);
document.documentElement.classList.add('xnight');
function open(){if(document.getElementById('xoFrame'))return;var w=document.createElement('div');w.id='xoFrame';w.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#121738';w.innerHTML='<iframe title="성탄 오븐" src="https://tomycommander.github.io/games/xmas-oven.html?embed=1" style="border:0;width:100%;height:100%;display:block" allow="autoplay; web-share"></iframe>';document.body.appendChild(w);function cl(e){if(e.origin==='https://tomycommander.github.io'&&e.data==='lr-close'){w.remove();removeEventListener('message',cl)}}addEventListener('message',cl)}
function put(){[].forEach.call(document.querySelectorAll('.nw-btns,.nw-bar'),function(b){if(b.querySelector('.nw-oven'))return;var r=b.querySelector('.nw-rx'),o=document.createElement('button');o.type='button';o.className='nw-oven';o.innerHTML='<i></i>오븐';o.onclick=open;if(r)r.insertAdjacentElement('afterend',o);else b.appendChild(o)});
 if(!document.querySelector('.xn-lt')){var l=document.createElement('div');l.className='xn-lt';l.innerHTML=new Array(19).join('<i></i>');document.body.insertBefore(l,document.body.firstChild)}}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
setTimeout(put,800);addEventListener('load',function(){put();setTimeout(put,800)});
})();
