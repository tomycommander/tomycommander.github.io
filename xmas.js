/* 絶対常数 · 크리스마스 오븐 버튼 (조제실 옆). 블로그 배경·디자인은 안 바꿈.
   나오는 때: 12월 20일 ~ 12월 31일 (한국 시간). 1월 1일이 되면 저절로 사라져요. songs/list.js 맨 아래 줄이 불러와요 */
(function(){
var k=new Date(Date.now()+324e5),on=k.getUTCMonth()===11&&k.getUTCDate()>=20;
document.documentElement.classList.remove('xnight');
if(!on||window.__xoven)return;window.__xoven=1;
var st=document.createElement('style');st.textContent=String.raw`.nw-oven{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:24px;border:2.5px solid #111;background:#fff;color:#111;font:700 15px "Noto Sans KR",sans-serif;cursor:pointer;white-space:nowrap}
.nw-oven i{width:18px;height:18px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M2 10h16v7H2z' fill='%23fff' stroke='%23111' stroke-width='2' stroke-linejoin='round'/%3E%3Cpath d='M2 10q2 4 4 0q2 4 4 0q2 4 4 0q2 4 4 0V9H2z' fill='%23e2364a' stroke='%23111' stroke-width='1.4'/%3E%3Ccircle cx='10' cy='5' r='2.8' fill='%23e2364a' stroke='%23111' stroke-width='1.4'/%3E%3C/svg%3E") center/contain no-repeat}
@media(max-width:699px){.nw-bar{gap:6px!important;padding-left:12px!important;padding-right:12px!important}.nw-bar button{padding:0 8px!important;font-size:14px!important;gap:5px!important;white-space:nowrap}.nw-bar .nw-oven{flex:.9}}`;document.head.appendChild(st);
function open(){if(document.getElementById('xoFrame'))return;var w=document.createElement('div');w.id='xoFrame';w.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#121738';w.innerHTML='<iframe title="성탄 오븐" src="https://tomycommander.github.io/games/xmas-oven.html?embed=1" style="border:0;width:100%;height:100%;display:block" allow="autoplay; web-share"></iframe>';document.body.appendChild(w);function cl(e){if(e.origin==='https://tomycommander.github.io'&&e.data==='lr-close'){w.remove();removeEventListener('message',cl)}}addEventListener('message',cl)}
function put(){[].forEach.call(document.querySelectorAll('.nw-btns,.nw-bar'),function(b){if(b.querySelector('.nw-oven'))return;var r=b.querySelector('.nw-rx'),o=document.createElement('button');o.type='button';o.className='nw-oven';o.innerHTML='<i></i>오븐';o.onclick=open;if(r)r.insertAdjacentElement('afterend',o);else b.appendChild(o)});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
setTimeout(put,800);addEventListener('load',function(){put();setTimeout(put,800)});
})();
