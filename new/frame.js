(function(){if(!/\bfr\b/.test(document.documentElement.className))return;
/* Tistory keeps its comment settings in window.T; the skin used that name too, so hand it back before Tistory's comment program starts */
if(typeof window.T==='string'){var L=[].filter.call(document.scripts,function(x){return !x.src&&/window\.T\.config\s*=/.test(x.textContent)});window.T={};L.forEach(function(x){var n=document.createElement('script');n.textContent=x.textContent;document.head.appendChild(n)})}
var m=document.getElementById('fr'),f=null;try{f=window.frameElement}catch(e){}
/* 칸 높이를 내용에 맞추기 */
function fit(){if(f)f.style.height=Math.max(60,Math.ceil(m.getBoundingClientRect().height)+16)+'px'}
if(window.ResizeObserver)new ResizeObserver(fit).observe(m);setInterval(fit,700);fit();
/* 비밀글 문구, 댓글 쓴 날짜 */
function tidy(){[].forEach.call(document.querySelectorAll('.tt_desc'),function(p){p.classList.toggle('sec',/^\s*(비밀\s*(댓글|방명록|글)|보호된\s*글)\s*입니다\.?\s*$/.test(p.textContent))});
[].forEach.call(document.querySelectorAll('.tt-btn_register'),function(b){b.classList.toggle('en',b.textContent.trim()==='등록')});
[].forEach.call(document.querySelectorAll('.tt-link-comment'),function(b){b.classList.toggle('en',/^(답글|댓글)$/.test(b.textContent.trim()))})}
new MutationObserver(tidy).observe(m,{childList:true,subtree:true});tidy();
/* 로그인·글 고치기처럼 다른 화면으로 가는 링크는 큰 화면에서 열기 */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^javascript/i.test(h))return;e.preventDefault();var u=new URL(h,location.href);if(u.origin===location.origin&&!/^\/manage/.test(u.pathname))return void(window.top.location.href=u.href);/auth|login|manage/.test(u.href)?window.top.location.href=u.href:window.open(u.href,'_blank','noopener')});
})();
