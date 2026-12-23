/* 크리스마스 초록 처방전 (聖誕處方箋) — songs/list.js 가 12월에만 불러와요 */
(function(){
var N=(window.MP_XMAS||[]).length,tab=0;if(!N)return;
var HAT='<svg class="xm-hat" viewBox="0 0 60 44"><path d="M8 34C12 14 26 3 40 7c8 2 12 9 13 17l-6 1c-1-5-3-7-6-8 3 6 5 11 5 17z" fill="#e2364a" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><rect x="4" y="31" width="46" height="10" rx="5" fill="#fff" stroke="#111" stroke-width="2.5"/><circle cx="51" cy="27" r="6" fill="#fff" stroke="#111" stroke-width="2.5"/></svg>';
var c=document.createElement('style');c.textContent=
'.xm-hat{position:absolute;width:40px;left:-20px;top:-19px;transform:rotate(-14deg)}.rx-paper h3 .xm-c{position:relative;display:inline-block}'+
'.xm-tabs{position:absolute;left:44px;top:-33px;display:flex;gap:5px}.xm-tabs button{height:33px;padding:0 15px;border:0;border-radius:8px 8px 0 0;background:#d9d9d9;color:#555;font:800 13px "Noto Sans KR",sans-serif;cursor:pointer}.xm-tabs button.on{background:#fff;color:#e2364a}.xm-on .xm-tabs button.on{color:#1b6b45}'+
'.rx-dim.rx-dim.rx-dim.xm-dim{padding-top:calc(46px + env(safe-area-inset-top))!important}.xm-on .rx-band{background:#1b6b45}'+
'.xm-on h3,.xm-on .rx-top b,.xm-on .rx-list th,.xm-on .rx-list td.n,.xm-on .rx-meta th,.xm-on .rx-stub b,.xm-on .rx-sig b,.xm-on .rx-note span{color:#1b6b45!important}'+
'.xm-on .rx-list th,.xm-on .rx-list td,.xm-on .rx-list td.t i,.xm-on .rx-meta,.xm-on .rx-meta th,.xm-on .rx-meta td,.xm-on .rx-ecg,.xm-on .rx-note,.xm-on .rx-stub,.xm-on .rx-ctl button{border-color:#1b6b45!important}'+
'@media(max-width:600px){.xm-hat{width:27px;left:-15px;top:-9px}}.rx-dim .rx-paper.xm-on .rx-ctl #rxRep.on,.rx-dim .rx-paper.xm-on .rx-ctl #rxShf.on{background:#1b6b45!important;border-color:#1b6b45!important;color:#fff!important}'+
'.xm-on .rx-ctl button{color:#1b6b45!important}.xm-on .rx-ctl button.pp,.xm-on .rx-ctl button.on{background:#1b6b45!important;color:#fff!important}.xm-on .rx-list tr.on td{background:#f1f8f4!important}';
document.head.appendChild(c);
function rows(p){var b=p.querySelector('#rxRows');if(!b||0)return;var r=[].slice.call(b.querySelectorAll('tr[data-i]'));
 r.forEach(function(x,i){x.style.display=(i<N)===!tab?'':'none';if(tab&&i>=N)x.querySelector('.n').textContent=('0'+(i-N+1)).slice(-2)});
 var k=r.findIndex(function(x){return x.classList.contains('on')}),q=p.querySelector('#rxNo'),z=function(n){return ('0'+n).slice(-2)};if(q&&k>=0)q.textContent='Rx '+(k<N?z(k+1)+' / '+z(N):z(k-N+1)+' / '+z(r.length-N));}
function dress(p){if(p.xm)return;p.xm=1;var h=p.querySelector('h3');h.dataset.o=h.textContent;
 function title(){var on=!tab;h.innerHTML=on?'<span class="xm-c">'+HAT+'聖'+'</span>'+'誕處方箋':h.dataset.o;p.classList.toggle('xm-on',!tab)}
 {var on=[].findIndex.call(p.querySelectorAll('#rxRows tr'),function(x){return x.classList.contains('on')});tab=on>=N?1:0;
  p.classList.add('xm-t');p.parentNode.classList.add('xm-dim');var t=document.createElement('div');t.className='xm-tabs';t.innerHTML='<button type="button">성탄 특별 처방</button><button type="button">평소 처방</button>';p.appendChild(t);
  [].forEach.call(t.children,function(x,i){x.classList.toggle('on',i===tab);x.onclick=function(){tab=i;[].forEach.call(t.children,function(y,j){y.classList.toggle('on',j===i)});title();rows(p)}});}
 title();rows(p);new MutationObserver(function(){rows(p)}).observe(p.querySelector('#rxRows'),{childList:true});}
function go(){new MutationObserver(function(){var p=document.querySelector('.rx-dim .rx-paper');if(p)dress(p)}).observe(document.body,{childList:true})}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
/* 성탄 플리만 돌기: 다음 곡·이전 곡·셔플이 평소 노래로 넘어가면 성탄 노래로 되돌림.
   평소 노래를 직접 누르면 그때부터는 평소 노래끼리 돌고, 다시 성탄 노래를 누르면 돌아옴 */
var S=window.MP_SONGS||[],L=S.length,want=null,last=-1,fix=false;
function at(){var f=window.mpNow&&window.mpNow.file;for(var i=0;i<L;i++)if(S[i].file===f)return i;return -1}
function G(){try{return sessionStorage.getItem('mpXg')==='o'?'o':'x'}catch(e){return 'x'}}
function setG(g){try{sessionStorage.setItem('mpXg',g)}catch(e){}}
['click','dblclick'].forEach(function(ev){document.addEventListener(ev,function(e){
 if(!e.isTrusted||!e.target.closest)return;var r=e.target.closest('#rxRows tr[data-i]'),l=r?null:e.target.closest('#mpList li');
 var i=r?+r.getAttribute('data-i'):l?[].indexOf.call(l.parentNode.children,l):-1;if(i>=0)want={i:i,t:Date.now()};},true)});
window.__mpWant=function(i){want={i:i,t:Date.now()}}; /* 글 속 노래 버튼 */
document.addEventListener('mp:track',function(){
 if(fix)return;var j=at();if(j<0||(j===last&&!want))return;var g=j<N?'x':'o';
 if(want&&want.i===j&&Date.now()-want.t<900){want=null;setG(g);last=j;return}
 var w=G(),a=w==='x'?0:N,b=w==='x'?N-1:L-1;if(g===w||L===N){last=j;return}
 var sh=false;try{sh=!!(JSON.parse(localStorage.getItem('mpMode')||'null')||{}).s}catch(e){}
 var n;if(!sh&&last===b)n=a;else if(!sh&&last===a)n=b;else{do{n=a+Math.floor(Math.random()*(b-a+1))}while(n===last&&b>a)}
 var li=document.querySelectorAll('#mpList li')[n];if(!li)return;last=n;fix=true;try{li.dispatchEvent(new MouseEvent('dblclick',{bubbles:false}))}finally{fix=false}
});
last=at();if(last>=0)setG(last<N?'x':'o'); /* 지금 나오는 노래 쪽에 맞춰 시작 */
})();
