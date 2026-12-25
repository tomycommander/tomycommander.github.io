/* ===== 아스키 엔진 ===== */
/* 발췌 노트 · 아스키 아트 엔진 (시험판)
   asciiArt(img, opt) → canvas
   opt.mode : ramp | text | braille | stamp | wave | block | line | heart | korean
   opt.cols : 가로 글자 수
   opt.text : 문장 모드에서 채울 문장
   opt.ink  : 글자색 (없으면 #1e1812), opt.color=true 면 원래 사진 색
   opt.bg   : 배경색 ('none' 이면 투명)
   opt.contrast, opt.gamma, opt.invert, opt.cell(글자 칸 px), opt.font
*/
(function(){
const RAMPS={
 ramp:' .:-=+*#%@',
 wave:' .,-~~≈≈≋≋',
 block:' ░░▒▒▓▓██',
 heart:'  ·.♡♡♥♥♥',
 korean:'  ˙ㆍㅡㅅㅇㅁㅂ■',
};
const STAMP='#3%+&7*2#4+?o.%3';
function sample(img,cols,rows,blur){
 const c=document.createElement('canvas');c.width=cols;c.height=rows;
 const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,cols,rows);if(blur)x.filter=`blur(${blur}px)`;x.drawImage(img,0,0,cols,rows);
 return x.getImageData(0,0,cols,rows).data;}
function lumArr(d,o){const n=d.length/4,L=new Float32Array(n),A=new Float32Array(n);
 /* 밝기 자동 맞춤: 가장 어두운 2% ~ 가장 밝은 2% 를 0~1 로 늘려요 */
 let lo=0,hi=1;if(o.auto!==false){const h=new Uint32Array(256);for(let i=0;i<n;i++)h[Math.round(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)]++;
  let c=0;for(let k=0;k<256;k++){c+=h[k];if(c>n*.02){lo=k/255;break;}}c=0;for(let k=255;k>=0;k--){c+=h[k];if(c>n*.02){hi=k/255;break;}}if(hi-lo<.1){lo=0;hi=1;}}
 for(let i=0;i<n;i++){let v=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;v=(v-lo)/(hi-lo);
  v=(v-.5)*(o.contrast||1)+.5;v=Math.min(1,Math.max(0,v));v=Math.pow(v,o.gamma||1);
  let dark=1-v;if(o.invert)dark=1-dark;
  /* 배경 비우기: 이 값보다 옅은 곳은 아예 비워요 */
  if(o.cut&&dark<o.cut)dark=0;
  /* 투명한 부분은 비워요 */
  const a=d[i*4+3]/255;L[i]=dark*a;A[i]=a;}
 return L;}
function rnd(seed){let s=seed||7;return()=>(s=(s*9301+49297)%233280)/233280;}
window.asciiArt=function(img,o){
 o=Object.assign({mode:'ramp',cols:90,ink:'#1e1812',bg:'#ffffff',contrast:1.25,gamma:1,cell:12,font:'"DejaVu Sans Mono","Nanum Gothic Coding",monospace'},o);
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 let wr=.6;
 /* 한글처럼 넓은 글자가 섞이면 칸을 넓혀요 */
 if(o.mode=='text'||o.mode=='korean'||o.mode=='stamp'){const m=document.createElement('canvas').getContext('2d');m.font=`${o.cell*1.05}px ${o.tfont||'"DejaVu Sans","Noto Sans CJK KR",sans-serif'}`;
  const src=o.mode=='korean'?(o.ramp||RAMPS.korean):(o.text||'I');let mx=0;for(const ch of src)if(ch!=' ')mx=Math.max(mx,m.measureText(ch).width);wr=Math.max(.6,Math.min(1.15,mx/o.cell*1.02));}
 const cw=o.cell*wr,chh=o.cell*1.0; /* 글자 칸: 가로 0.6 : 세로 1 */
 let cols=o.cols,rows=Math.round(cols*ih/iw*cw/chh);
 if(o.mode=='braille'){rows=Math.round(cols*ih/iw*(cw/chh));}
 const out=document.createElement('canvas');out.width=Math.round(cols*cw);out.height=Math.round(rows*chh);
 const g=out.getContext('2d');
 if(o.bg!='none'){g.fillStyle=o.bg;g.fillRect(0,0,out.width,out.height);}
 g.textBaseline='middle';g.textAlign='center';
 const R=rnd(o.seed||11);
 const colAt=(d,i,dark)=>o.color?`rgb(${d[i*4]},${d[i*4+1]},${d[i*4+2]})`:o.ink;

 if(o.mode=='braille'){
  /* 점자: 글자 하나에 2×4 점, 플로이드-스타인버그로 점 찍기 */
  const W=cols*2,H=rows*4,d=sample(img,W,H),L=lumArr(d,o),thr=o.thr||.5;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,old=L[i],nv=old>thr?1:0,e=old-nv;L[i]=nv;
   if(x+1<W)L[i+1]+=e*7/16;if(y+1<H){if(x>0)L[i+W-1]+=e*3/16;L[i+W]+=e*5/16;if(x+1<W)L[i+W+1]+=e/16;}}
  const B=[[0,0,1],[0,1,2],[0,2,4],[1,0,8],[1,1,16],[1,2,32],[0,3,64],[1,3,128]];
  g.font=`${o.cell*1.05}px ${o.font}`;
  const dd=sample(img,cols,rows);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){let m=0;B.forEach(([dx,dy,b])=>{if(L[(r*4+dy)*W+c*2+dx]>=.5)m|=b;});
   if(!m)continue;g.fillStyle=colAt(dd,r*cols+c);g.fillText(String.fromCharCode(0x2800+m),c*cw+cw/2,r*chh+chh/2);}
  return out;}

 const d=sample(img,cols,rows,o.mode=='line'?.7:0),L=lumArr(d,o);

 if(o.mode=='outline'){
  /* 겉선만: 사진을 4배로 촘촘히 보고 밝기가 바뀌는 경계만 글자로. 칸마다 가장 센 경계값을 써요 */
  const S=4,W2=cols*S,H2=rows*S,d2=sample(img,W2,H2,.8),L2=lumArr(d2,Object.assign({},o,{cut:0}));
  const at=(x,y)=>L2[Math.min(H2-1,Math.max(0,y))*W2+Math.min(W2-1,Math.max(0,x))];
  const E=new Float32Array(cols*rows),A=new Float32Array(cols*rows);
  for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){
   const gx=at(x+1,y-1)+2*at(x+1,y)+at(x+1,y+1)-at(x-1,y-1)-2*at(x-1,y)-at(x-1,y+1);
   const gy=at(x-1,y+1)+2*at(x,y+1)+at(x+1,y+1)-at(x-1,y-1)-2*at(x,y-1)-at(x+1,y-1);
   const m=Math.hypot(gx,gy),c=((y/S)|0)*cols+((x/S)|0);if(m>E[c]){E[c]=m;A[c]=Math.atan2(gy,gx);}}
  /* 얼마나 많은 칸을 선으로 쓸지(density): 센 순서로 위쪽 몇 %만 */
  const srt=Array.from(E).sort((a,b)=>b-a),thr=Math.max(.15,srt[Math.floor(srt.length*(o.density||.16))]||0),top=srt[Math.floor(srt.length*.01)]||1;
  const set=o.set||'mix';const t=[...(o.text||'I LOVE YOU ')];let k=0;
  const MIX=[...(o.ramp||" .:^~-!?7JYP5G#@")];
  g.font=`${o.weight||500} ${o.cell}px ${o.font}`;
  if(set=='braille'){
   /* 점자 윤곽: 2×4 작은 점마다 경계면 점 찍기 */
   const S2=2,S4=4,W3=cols*S2,H3=rows*S4,d3=sample(img,W3,H3,.6),L3=lumArr(d3,Object.assign({},o,{cut:0}));
   const a3=(x,y)=>L3[Math.min(H3-1,Math.max(0,y))*W3+Math.min(W3-1,Math.max(0,x))];
   const M3=new Float32Array(W3*H3);let mx=0;for(let y=0;y<H3;y++)for(let x=0;x<W3;x++){const gx=a3(x+1,y)-a3(x-1,y),gy=a3(x,y+1)-a3(x,y-1);const m=Math.hypot(gx,gy);M3[y*W3+x]=m;}
   const s3=Array.from(M3).sort((a,b)=>b-a),t3=Math.max(.12,s3[Math.floor(s3.length*(o.density||.16)*.9)]||0);
   const B=[[0,0,1],[0,1,2],[0,2,4],[1,0,8],[1,1,16],[1,2,32],[0,3,64],[1,3,128]];g.font=`${o.cell*1.05}px ${o.font}`;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){let m=0;B.forEach(([dx,dy,b])=>{if(M3[(r*4+dy)*W3+c*2+dx]>=t3)m|=b;});if(!m)continue;g.fillStyle=o.ink;g.fillText(String.fromCharCode(0x2800+m),c*cw+cw/2,r*chh+chh/2);}
   return out;}
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=y*cols+x,m=E[i];if(m<thr)continue;
   const q=Math.min(1,(m-thr)/(top-thr+1e-6));let ch;
   if(set=='text'){ch=t[k++%t.length];if(ch==' ')ch=t[k++%t.length];g.globalAlpha=.45+q*.55;}
   else if(set=='line'){const a=((A[i]*180/Math.PI)+180)%180;ch=a<22.5||a>=157.5?'|':a<67.5?'/':a<112.5?'-':'\\';g.globalAlpha=.8+q*.2;}
   else{ch=MIX[Math.min(MIX.length-1,1+Math.floor(q*(MIX.length-1)))];g.globalAlpha=1;}
   g.fillStyle=o.color?colAt(d,i):o.ink;g.fillText(ch,x*cw+cw/2,y*chh+chh/2);}
  g.globalAlpha=1;return out;}

 if(o.mode=='line'){
  /* 선 따라 그리기 (2ch AA 느낌): 밝기 경계의 방향에 맞는 글자 */
  g.font=`${o.cell}px ${o.font}`;
  const at=(x,y)=>L[Math.min(rows-1,Math.max(0,y))*cols+Math.min(cols-1,Math.max(0,x))];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const gx=at(x+1,y-1)+2*at(x+1,y)+at(x+1,y+1)-at(x-1,y-1)-2*at(x-1,y)-at(x-1,y+1);
   const gy=at(x-1,y+1)+2*at(x,y+1)+at(x+1,y+1)-at(x-1,y-1)-2*at(x,y-1)-at(x+1,y-1);
   const m=Math.hypot(gx,gy);let ch='';
   if(m>(o.thr||.9)){const a=(Math.atan2(gy,gx)*180/Math.PI+180)%180;
    ch=a<22.5||a>=157.5?'|':a<67.5?'/':a<112.5?(gy>0?'_':'‾'):'\\';
    if(R()<.12)ch={'|':'l','/':'ノ','\\':'ヽ','_':'＿','‾':'⌒'}[ch];}
   else if(L[y*cols+x]>.72&&R()<.5)ch=':';
   if(ch){g.fillStyle=o.ink;g.fillText(ch,x*cw+cw/2,y*chh+chh/2);}}
  return out;}

 if(o.mode=='text'){
  /* 문장 채우기: 문장을 차례로 깔고, 어두운 곳만 진하게 */
  const t=[...(o.text||'I LOVE YOU ')];let k=0;
  g.font=`${o.weight||500} ${o.cell*1.05}px ${o.tfont||'"DejaVu Sans","Noto Sans CJK KR",sans-serif'}`;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const ch=t[k++%t.length],v=L[y*cols+x];
   if(v<(o.thr||.28)||ch==' ')continue;g.globalAlpha=Math.min(1,.25+v*1.1);g.fillStyle=colAt(d,y*cols+x);
   g.fillText(ch,x*cw+cw/2,y*chh+chh/2);}
  g.globalAlpha=1;return out;}

 if(o.mode=='stamp'){
  /* 도장·손글씨 숫자: 진할수록 크게, 살짝 비뚤게 */
  const set=[...(o.text||STAMP)];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const v=L[y*cols+x];if(v<(o.thr||.35))continue;
   const s=o.cell*(.55+v*.9),ch=v>.75?set[Math.floor(R()*4)]:set[Math.floor(R()*set.length)];
   g.save();g.translate(x*cw+cw/2+(R()-.5)*cw*.5,y*chh+chh/2+(R()-.5)*chh*.4);g.rotate((R()-.5)*.5);
   g.font=`700 ${s}px ${o.sfont||'"Courier New","DejaVu Sans Mono",monospace'}`;g.fillStyle=colAt(d,y*cols+x);g.fillText(ch,0,0);g.restore();}
  return out;}

 /* 나머지: 밝기 사다리 */
 const ramp=[...(o.ramp||RAMPS[o.mode]||RAMPS.ramp)];
 g.font=`${o.cell}px ${o.font}`;
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const v=L[y*cols+x],ch=ramp[Math.min(ramp.length-1,Math.floor(v*ramp.length))];
  if(ch==' ')continue;g.fillStyle=colAt(d,y*cols+x);g.fillText(ch,x*cw+cw/2,y*chh+chh/2);}
 return out;};
})();


/* 모양 글 엔진: 그림(인물 사진·기본 모양) → 모양 틀(mask) → 본문 글자를 그 모양대로 깔기 */
(function(){
/* 사진에서 인물 모양 뽑기: 테두리에서 시작해 배경색(흰색·단색)을 지워 나가요 */
function maskFromImage(img,W,tol){const ih=img.naturalHeight||img.height,iw=img.naturalWidth||img.width,H=Math.round(W*ih/iw);
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,W,H);
 const d=g.getImageData(0,0,W,H).data,n=W*H,bg=new Uint8Array(n);tol=tol||26;
 /* 배경색 = 네 모서리 평균 */
 const cs=[0,W-1,(H-1)*W,n-1];let br=0,bgc=0,bb=0;cs.forEach(i=>{br+=d[i*4];bgc+=d[i*4+1];bb+=d[i*4+2];});br/=4;bgc/=4;bb/=4;
 const isBg=i=>d[i*4+3]<40||Math.abs(d[i*4]-br)+Math.abs(d[i*4+1]-bgc)+Math.abs(d[i*4+2]-bb)<tol*3;
 const st=[];for(let x=0;x<W;x++){st.push(x,(H-1)*W+x);}for(let y=0;y<H;y++){st.push(y*W,y*W+W-1);}
 while(st.length){const i=st.pop();if(bg[i]||!isBg(i))continue;bg[i]=1;const x=i%W,y=(i/W)|0;if(x>0)st.push(i-1);if(x<W-1)st.push(i+1);if(y>0)st.push(i-W);if(y<H-1)st.push(i+W);}
 const m=new Uint8Array(n),L=new Float32Array(n),C=new Uint8Array(n*3);
 for(let i=0;i<n;i++){m[i]=bg[i]?0:1;L[i]=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;C[i*3]=d[i*4];C[i*3+1]=d[i*4+1];C[i*3+2]=d[i*4+2];}
 let lo=1,hi=0;{const v=[];for(let i=0;i<n;i+=3)if(m[i])v.push(L[i]);v.sort((p,q)=>p-q);if(v.length){lo=v[Math.floor(v.length*.03)];hi=v[Math.floor(v.length*.97)];}}
 return{w:W,h:H,m,L,C,lo,hi};}
/* 기본 모양 */
const SHAPES={
 latin:{r:1.38,draw(g,W,H){const t=W*.2;g.fillRect(W/2-t/2,0,t,H);g.fillRect(W*.08,H*.24,W*.84,t*.95);}},
 ornate:{r:1.5,draw(g,W,H){/* 장식 십자가: 끝으로 갈수록 넓어지는 팔 + 마름모 끝 + 양옆 동그란 봉오리 + 끝 구슬 */
  const cx=W/2,cy=H*.37,t=W*.1,s=W*.12;
  const arm=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=-uy,py=ux,w0=t/2,w1=t*.95;
   g.beginPath();g.moveTo(x1+px*w0,y1+py*w0);g.lineTo(x2+px*w1,y2+py*w1);g.lineTo(x2-px*w1,y2-py*w1);g.lineTo(x1-px*w0,y1-py*w0);g.closePath();g.fill();
   /* 마름모 */g.beginPath();g.moveTo(x2-ux*s*.3+px*s*.95,y2-uy*s*.3+py*s*.95);g.lineTo(x2+ux*s*1.25,y2+uy*s*1.25);g.lineTo(x2-ux*s*.3-px*s*.95,y2-uy*s*.3-py*s*.95);g.lineTo(x2-ux*s*.6,y2-uy*s*.6);g.closePath();g.fill();
   /* 봉오리 둘 + 끝 구슬 */[1,-1].forEach(k=>{g.beginPath();g.arc(x2-ux*s*.55+px*s*1.05*k,y2-uy*s*.55+py*s*1.05*k,s*.4,0,7);g.fill();});
   g.beginPath();g.arc(x2+ux*s*1.3,y2+uy*s*1.3,s*.26,0,7);g.fill();};
  arm(cx,cy,cx,H*.09);arm(cx,cy,cx,H*.9);arm(cx,cy,W*.13,cy);arm(cx,cy,W*.87,cy);
  /* 가운데 둥근 판 */g.beginPath();g.arc(cx,cy,t*.95,0,7);g.fill();
  /* 안쪽 가는 십자 선(보내주신 그림의 안쪽 십자가 느낌) */g.globalCompositeOperation='destination-out';const k=t*.16;g.fillRect(cx-k,H*.2,k*2,H*.58);g.fillRect(W*.25,cy-k,W*.5,k*2);g.globalCompositeOperation='source-over';
  g.fillRect(cx-k*.45,H*.22,k*.9,H*.54);g.fillRect(W*.27,cy-k*.45,W*.46,k*.9);}},
 celtic:{r:1.4,draw(g,W,H){const t=W*.16,cy=H*.33;g.fillRect(W/2-t/2,0,t,H);g.fillRect(W*.1,cy-t/2,W*.8,t);g.lineWidth=W*.08;g.strokeStyle='#000';g.beginPath();g.arc(W/2,cy,W*.27,0,7);g.stroke();}},
 lorraine:{r:1.45,draw(g,W,H){const t=W*.15;g.fillRect(W/2-t/2,0,t,H);g.fillRect(W*.24,H*.16,W*.52,t*.85);g.fillRect(W*.06,H*.4,W*.88,t*.9);}},
 orthodox:{r:1.45,draw(g,W,H){const t=W*.14;g.fillRect(W/2-t/2,0,t,H);g.fillRect(W*.3,H*.12,W*.4,t*.7);g.fillRect(W*.08,H*.3,W*.84,t*.9);g.save();g.translate(W/2,H*.72);g.rotate(-.35);g.fillRect(-W*.3,-t*.4,W*.6,t*.8);g.restore();}},
 heart:{r:.92,draw(g,W,H){g.beginPath();g.moveTo(W*.5,H*.97);g.bezierCurveTo(W*.02,H*.62,-W*.02,H*.2,W*.25,H*.08);g.bezierCurveTo(W*.4,0,W*.49,H*.1,W*.5,H*.22);g.bezierCurveTo(W*.51,H*.1,W*.6,0,W*.75,H*.08);g.bezierCurveTo(W*1.02,H*.2,W*.98,H*.62,W*.5,H*.97);g.fill();}},
 circle:{r:1,draw(g,W,H){g.beginPath();g.arc(W/2,H/2,W*.48,0,7);g.fill();}},
 cross:{r:1.35,draw(g,W,H){const t=W*.2;g.fillRect(W/2-t/2,0,t,H);g.fillRect(W*.1,H*.22,W*.8,t*.95);}},
 star:{r:.95,draw(g,W,H){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?W*.2:W*.5;g.lineTo(W/2+Math.cos(a)*r,H*.53+Math.sin(a)*r);}g.closePath();g.fill();}},
 moon:{r:1,draw(g,W,H){g.beginPath();g.arc(W/2,H/2,W*.48,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(W*.7,H*.4,W*.4,0,7);g.fill();g.globalCompositeOperation='source-over';}},
 tear:{r:1.3,draw(g,W,H){g.beginPath();g.moveTo(W/2,0);g.bezierCurveTo(W*.55,H*.25,W*.95,H*.45,W*.95,H*.68);g.arc(W/2,H*.68,W*.45,0,Math.PI);g.bezierCurveTo(W*.05,H*.45,W*.45,H*.25,W/2,0);g.fill();}},
 pill:{r:.55,draw(g,W,H){const r=H/2;g.beginPath();g.arc(r,r,r,Math.PI/2,Math.PI*1.5);g.lineTo(W-r,0);g.arc(W-r,r,r,-Math.PI/2,Math.PI/2);g.closePath();g.fill();}},
 diamond:{r:1.2,draw(g,W,H){g.beginPath();g.moveTo(W/2,0);g.lineTo(W,H/2);g.lineTo(W/2,H);g.lineTo(0,H/2);g.closePath();g.fill();}},
 keyhole:{r:1.3,draw(g,W,H){g.beginPath();g.arc(W/2,H*.3,W*.3,0,7);g.fill();g.beginPath();g.moveTo(W*.38,H*.42);g.lineTo(W*.62,H*.42);g.lineTo(W*.78,H);g.lineTo(W*.22,H);g.closePath();g.fill();}},
};
function presetMask(kind,W){const s=SHAPES[kind],H=Math.round(W*s.r),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';s.draw(g,W,H);
 const d=g.getImageData(0,0,W,H).data,n=W*H,m=new Uint8Array(n),L=new Float32Array(n);for(let i=0;i<n;i++){m[i]=d[i*4+3]>100?1:0;L[i]=.2;}return{w:W,h:H,m,L,C:null};}
/* 모양대로 글자 깔기 */
function calligram(host,segs,M,o){o=Object.assign({lo:M.lo||0,hi:M.hi||1,fs:11,lhK:1.32,shade:'none',ink:null,minRun:1.3},o);
 const W=host.clientWidth||o.width,fam=o.font||getComputedStyle(host).fontFamily,fs=o.fs,lh=fs*o.lhK;
 const k=W/M.w,H=M.h*k,rows=Math.floor(H/lh);
 const cv=document.createElement('canvas').getContext('2d');cv.font=`${o.weight||400} ${fs}px ${fam}`;const cw0=cv.measureText('가').width;
 const chars=[];segs.forEach(s=>{for(const c of s.t)chars.push({c,red:s.red});});
 const box=document.createElement('div');box.className='cg';box.style.cssText=`position:relative;width:${W}px;height:${rows*lh}px;font:${o.weight||400} ${fs}px/${lh}px ${fam};margin:${o.margin||'8px 0'}`;
 const at=(x,y)=>{const X=Math.min(M.w-1,Math.max(0,Math.round(x/k))),Y=Math.min(M.h-1,Math.max(0,Math.round(y/k)));return Y*M.w+X;};
 let ci=0;
 for(let r=0;r<rows;r++){const y0=r*lh;const ins=x=>{let v=0;for(const f of [.25,.5,.75])v+=M.m[at(x,y0+lh*f)];return v>=2;};
  /* 줄에서 안쪽 구간 찾기 */
  const runs=[];let s=null;for(let x=0;x<=W;x+=1){const v=x<W&&ins(x);if(v&&s==null)s=x;if(!v&&s!=null){runs.push([s,x]);s=null;}}
  /* 아주 좁은 틈은 이어 붙이기 */
  const mg=[];runs.forEach(rn=>{const L=mg[mg.length-1];if(L&&rn[0]-L[1]<cw0*.45)L[1]=rn[1];else mg.push(rn.slice());});
  mg.forEach(([a,b])=>{if(b-a<cw0*o.minRun)return;
   /* 글자마다 자리 잡기: 밝은 곳(하이라이트·흰 털)은 비워 두고 글은 그대로 이어서 */
   let x=a;const tr=o.track||0;
   while(x<b){const ch=chars[ci%chars.length],w=cv.measureText(ch.c).width;if(x+w>b+w*.25)break;
    const cx=x+w/2,cy=y0+lh/2;let sum=0,mn=1,cnt=0,rr=0,gg=0,bb=0;
    for(const fx of [-.35,0,.35])for(const fy of [-.3,0,.3]){const i=at(cx+fx*w,cy+fy*lh);if(!M.m[i])continue;const l=M.L[i];sum+=l;mn=Math.min(mn,l);cnt++;if(M.C){rr+=M.C[i*3];gg+=M.C[i*3+1];bb+=M.C[i*3+2];}}
    if(!cnt){x+=w*.6;continue;}
    let lum=sum/cnt*.6+mn*.4;lum=Math.min(1,Math.max(0,(lum-(o.lo||0))/((o.hi||1)-(o.lo||0))));
    if(o.shade!='none'&&lum>(o.skip||.9)){x+=w*.7;continue;}
    const sp=document.createElement('span');sp.textContent=ch.c;sp.style.cssText=`position:absolute;left:${x}px;top:${y0}px`;ci++;
    if(ch.red)sp.style.color='var(--rd,#8a1c1c)';
    if(o.shade=='tone'){const dark=1-lum;sp.style.opacity=(.2+Math.pow(dark,.75)*.85).toFixed(2);if(dark<.3)sp.style.fontWeight='400';}
    if(o.shade=='color'&&M.C){let R=rr/cnt,G=gg/cnt,B=bb/cnt;const mx=Math.max(R,G,B),mnn=Math.min(R,G,B),av=(R+G+B)/3;
     /* 색을 조금 진하게: 채도 올리고, 너무 밝으면 회색 쪽으로 */
     R=av+(R-av)*1.5;G=av+(G-av)*1.5;B=av+(B-av)*1.5;const l=(R*.299+G*.587+B*.114)/255;if(l>.7){const f=.7/l;R*=f;G*=f;B*=f;}
     sp.style.color=`rgb(${Math.max(0,Math.min(255,R))|0},${Math.max(0,Math.min(255,G))|0},${Math.max(0,Math.min(255,B))|0})`;}
    box.appendChild(sp);x+=w+tr;}});}
 host.replaceChildren(box);return box;}
function presetCanvas(kind,W){const s=SHAPES[kind],H=Math.round(W*s.r),c=document.createElement('canvas');c.width=W+40;c.height=H+40;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.translate(20,20);g.fillStyle='#000';s.draw(g,W,H);return c;}
window.SHAPE={maskFromImage,presetMask,presetCanvas,calligram,SHAPES};
})();

/* ===== 모양 글 (캔버스) ===== */
window.shapeArt=function(img,o){const cols=+o.cols||70,OW=1000,fs=Math.max(10,Math.round(OW/(cols*.55))),MW=220,photo=o.shape=='photo';
 let M;try{M=photo&&img?SHAPE.maskFromImage(img,MW,o.tol||42):SHAPE.presetMask(o.shape=='photo'?'heart':(o.shape||'heart'),MW);}catch(e){M=SHAPE.presetMask('heart',MW);}
 if(photo){const w=M.w,h=M.h,a=new Float32Array(w*h),r=2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let t=0,n=0;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h){t+=M.m[Y*w+X];n++;}}a[y*w+x]=t/n;}const m2=new Uint8Array(w*h);for(let i=0;i<w*h;i++)m2[i]=a[i]>.5?1:0;M.m=m2;}
 let vs=1;if(o.over=='tall'&&o._vs)vs=o._vs;const sx=OW/M.w,OH=Math.round(M.h*sx*vs),P=Math.round(fs*.4),c=document.createElement('canvas');c.width=OW+P*2;c.height=OH+P*2;const g=c.getContext('2d');if(o.bg&&o.bg!='none'){g.fillStyle=o.bg;g.fillRect(0,0,c.width,c.height);}
 const mi=(x,y)=>{const X=x/sx|0,Y=y/(sx*vs)|0;return X<0||Y<0||X>=M.w||Y>=M.h?-1:Y*M.w+X;},on=(x,y)=>{const i=mi(x,y);return i>=0&&M.m[i];};
 let lo=1,hi=0;if(photo&&M.L){for(let i=0;i<M.m.length;i++)if(M.m[i]){lo=Math.min(lo,M.L[i]);hi=Math.max(hi,M.L[i]);}if(o.shade&&o.shade!='none'){const m3=new Uint8Array(M.m);for(let i=0;i<m3.length;i++)if(m3[i]&&(M.L[i]-lo)/Math.max(.01,hi-lo)>.94)m3[i]=0;M.m=m3;}}
 const src=(o.text||'사랑').replace(/\s+/g,' ').trim(),T=[...(src+' ')],NT=[...src].length,ink=o.ink||'#241a12';const QF=[];{let q=0;T.forEach((c,i)=>{if(/[“"「『]/.test(c)&&!q){q=1;QF[i]=1;return;}if(/[”"」』]/.test(c)&&q){QF[i]=1;q=0;return;}QF[i]=q;});}const QC=o.qc||'#c0283a';
 const pass=(fs,draw,lim)=>{let k=0;g.font=`${o.weight||700} ${fs}px ${o.font||'sans-serif'}`;g.textBaseline='middle';const W=ch=>Math.max(fs*.28,g.measureText(ch).width),lh=fs*1.06;
  for(let y=lh/2;y<OH;y+=lh){const runs=[];let a=-1;for(let x=0;x<=OW;x+=2){const ok=x<OW&&on(x,y)&&on(x,y-lh*.32)&&on(x,y+lh*.32);if(ok&&a<0)a=x;else if(!ok&&a>=0){if(x-a>=fs*.9)runs.push([a,x]);a=-1;}}
   for(const [ra,rb] of runs){if(lim&&k>=lim){if(draw){g.globalAlpha=.32;g.fillStyle=ink;for(let x=ra+fs*.3;x<rb-fs*.2;x+=fs*.62)g.fillText('·',P+x,P+y);}continue;}const rw=rb-ra,chs=[];let sw=0;while(T[k%T.length]==' '&&chs.length==0){k++;if(k>T.length*4)break;}
    while(true){if(lim&&k>=lim)break;const ch=T[k%T.length],w=W(ch);if(sw+w>rw&&chs.length)break;chs.push([ch,w,k%T.length]);sw+=w;k++;if(chs.length>400)break;}
    if(!draw)continue;const gap=chs.length>1&&!(lim&&k>=lim)?Math.min(fs*.5,(rw-sw)/(chs.length-1)):0;let x=ra+(chs.length>1?0:(rw-sw)/2);
    for(const [ch,w,ti] of chs){const cx=x+w/2,i=mi(cx,y);let al=1,col=QF[ti]&&o.shade!='color'?QC:ink;
     if(photo&&o.shade!='none'&&i>=0&&M.L){let v=(M.L[i]-lo)/Math.max(.01,hi-lo);if(o.invert)v=1-v;if(o.shade=='tone')al=Math.min(1,.32+(1-v)*.9);if(o.shade=='color'&&M.C)col=`rgb(${M.C[i*3]},${M.C[i*3+1]},${M.C[i*3+2]})`;}
     else if(!photo&&o.shade=='tone'){al=.55+.45*Math.sin((y/OH)*Math.PI);}
     g.globalAlpha=al;g.fillStyle=col;g.fillText(ch,P+x,P+y);x+=w+gap;}}}return k;};
 let FS=fs;let cap=pass(FS,false,0);
 if(NT>cap&&o.over=='tall'&&!o._vs){o._vs=Math.min(4,NT/cap*1.05);return shapeArt(img,o);}
 if(NT>cap&&(o.over=='shrink'||!o.over)){for(let t=0;t<5;t++){FS=Math.max(fs*.45,FS*Math.sqrt(cap/NT)*.97);cap=pass(FS,false,0);if(cap>=NT)break;}}
 else if(NT<cap&&o.fit=='grow'){FS=Math.min(fs*2.2,Math.max(fs,FS*Math.sqrt(cap/NT)));while(FS>fs&&pass(FS,false,0)<Math.min(NT,cap)*.9)FS*=.9;}
 const lim=(o.fit=='once'||(NT>cap&&(o.over=='cut'||o.over=='next')))?NT+1:0;
 window.__ascCap={cap:pass(fs,false,0),n:NT,fs:FS/fs};const used=pass(FS,true,lim);
 if(NT>cap&&(o.over=='cut'||o.over=='next')){o._rest=[...src].slice(Math.max(0,used-1)).join('');if(o.over=='cut'){g.globalAlpha=1;g.fillStyle=ink;g.font=`${o.weight||700} ${FS}px sans-serif`;g.fillText('…',c.width-P-FS,c.height-P-FS*.6);}}
 c._rest=o._rest||'';
 g.globalAlpha=1;return c;};
/* ===== 아스키 새 형식 14가지 ===== */
(()=>{const X=['hatch','spiral','engrave','stipple','halftone','stars','cross','petal','matrix','glitch','typewriter','mosaic','ecg','stitch'];
const base=window.asciiArt;
window.asciiArt=function(img,o){if(!X.includes(o.mode))return base(img,o);
 const cols=+o.cols||70,cell=o.cell||8,OW=Math.round(cols*cell*.62),iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,OH=Math.round(OW*ih/iw),k=OW/(270*(o.fine||1));
 const sc=document.createElement('canvas');sc.width=OW;sc.height=OH;const sg=sc.getContext('2d',{willReadFrequently:true});sg.fillStyle='#fff';sg.fillRect(0,0,OW,OH);sg.drawImage(img,0,0,OW,OH);const d=sg.getImageData(0,0,OW,OH).data;
 const N=OW*OH,L=new Float32Array(N);const h=new Uint32Array(256);for(let i=0;i<N;i++){const v=Math.round(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114);L[i]=v;h[v]++;}
 let lo=0,hi=255,c=0;for(;lo<255&&(c+=h[lo])<N*.01;lo++);c=0;for(;hi>0&&(c+=h[hi])<N*.01;hi--);
 const ct=o.contrast||1.3,cut=o.cut||0;for(let i=0;i<N;i++){let v=1-Math.min(1,Math.max(0,(L[i]-lo)/Math.max(1,hi-lo)));v=Math.min(1,Math.max(0,(v-.5)*ct+.5));if(o.invert)v=1-v;if(v<cut)v=0;L[i]=v;}
 const dens=o.dens!=null?o.dens:.6,dk=1.3-dens*.6;
 const at=(x,y)=>{x=Math.max(0,Math.min(OW-1,x|0));y=Math.max(0,Math.min(OH-1,y|0));return L[y*OW+x];};
 const rgb=(x,y)=>{x=Math.max(0,Math.min(OW-1,x|0));y=Math.max(0,Math.min(OH-1,y|0));const i=(y*OW+x)*4;return `rgb(${d[i]},${d[i+1]},${d[i+2]})`;};
 const out=document.createElement('canvas');out.width=OW;out.height=OH;const g=out.getContext('2d');
 const BG={stars:'#0d1230',matrix:'#050a06'};const bg=o.bg&&o.bg!='none'?o.bg:(BG[o.mode]&&o.bg!=='none'?null:null);if(o.bg&&o.bg!='none'){g.fillStyle=o.bg;g.fillRect(0,0,OW,OH);}
 g.textAlign='center';g.textBaseline='middle';let sd=7;const R=()=>(sd=(sd*9301+49297)%233280)/233280;
 const ink=o.ink||'#241a12',pc=(x,y)=>o.color?rgb(x,y):ink,F=o.font||'monospace',st=4.5*k,T=[...(o.text||'I LOVE YOU ')];let ti=0;
 const m=o.mode,th=v=>v>.15*dk;
 if(m=='hatch'){g.lineWidth=.8*k;const s=4*k;for(let y=0;y<OH;y+=s)for(let x=0;x<OW;x+=s){const v=at(x,y);if(!th(v))continue;g.strokeStyle=pc(x,y);g.beginPath();g.moveTo(x,y+s);g.lineTo(x+s,y);if(v>.4*dk){g.moveTo(x,y);g.lineTo(x+s,y+s);}if(v>.65*dk){g.moveTo(x,y+s/2);g.lineTo(x+s,y+s/2);}g.stroke();}}
 if(m=='spiral'){const cx=OW/2,cy=OH*.45,mx=Math.hypot(OW,OH)*.6;let a=0,r=3*k;while(r<mx){const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,v=at(x,y);if(x>0&&x<OW&&y>0&&y<OH&&v>.1*dk){g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.fillStyle=pc(x,y);g.font=`${(4+v*7)*k}px ${F}`;g.fillText(T[ti++%T.length],0,0);g.restore();}a+=5.5*k/r;r+=2.2*k*(5.5*k/r)/(Math.PI*2)*4.5;}}
 if(m=='engrave'){const s=5*k;for(let y=s/2;y<OH;y+=s)for(let x=0;x<OW;x+=1){const v=at(x,y),hh=v*s*.95*(1.2-dk*.3);if(hh>.3){g.fillStyle=pc(x,y);g.fillRect(x,y-hh/2,1.05,hh);}}}
 if(m=='stipple'){const n=Math.round(OW*OH*.5);const r=1.1*k;for(let i=0;i<n;i++){const x=R()*OW,y=R()*OH;if(R()<Math.pow(at(x,y),1.15)*(1.05-dk*.25)){g.fillStyle=pc(x,y);g.fillRect(x,y,r,r);}}}
 if(m=='halftone'){const s=6*k;let row=0;for(let y=s/2;y<OH;y+=s,row++)for(let x=(row%2)*s/2+s/2;x<OW;x+=s){const r=Math.sqrt(at(x,y))*s*.58;if(r>.35*k*dk){g.fillStyle=pc(x,y);g.beginPath();g.arc(x,y,r,0,7);g.fill();}}}
 if(m=='stars'){if(!o.bg||o.bg=='none'){}const s=8*k;for(let y=s/2;y<OH;y+=s)for(let x=s/2;x<OW;x+=s){const v=at(x+R()*3*k,y+R()*3*k);if(v<.18*dk)continue;g.fillStyle=o.color?rgb(x,y):(v>.6?'#c9a03a':ink);g.font=`${(5+v*6)*k}px serif`;g.fillText(v>.7?'✦':v>.45?'✧':v>.3?'*':'·',x,y);}}
 if(m=='cross'){const s=7.5*k;g.font=`${8*k}px serif`;for(let y=s/2;y<OH;y+=s)for(let x=s/2;x<OW;x+=s*.9){const v=at(x,y);if(!th(v))continue;g.globalAlpha=Math.min(1,.3+v);g.fillStyle=pc(x,y);g.fillText(v>.65?'✠':v>.4?'†':'+',x,y);}g.globalAlpha=1;}
 if(m=='petal'){const s=8*k;for(let y=s/2;y<OH;y+=s)for(let x=s/2;x<OW;x+=s){const v=at(x,y);if(!th(v))continue;g.fillStyle=o.ink&&!o.color&&o.inkSet?ink:rgb(x,y);g.font=`${(6+v*5)*k}px serif`;g.fillText(v>.6?'❀':v>.35?'✿':'·',x,y);}}
 if(m=='matrix'){g.font=`${7*k}px monospace`;const cs='ｱｲｳｴｵｶｷｸｹｺ0413♥';for(let x=3*k;x<OW;x+=6*k){const h0=R()*OH;for(let y=4*k;y<OH;y+=7*k){const v=at(x,y);if(v<.12*dk)continue;const f=1-((y-h0+OH)%OH)/OH;g.fillStyle=o.color?rgb(x,y):`rgba(${80+f*170|0},255,${120+f*100|0},${.3+v*.7})`;g.fillText(cs[(R()*cs.length)|0],x,y);}}}
 if(m=='glitch'){g.font=`${7*k}px monospace`;const rp=' .:-=+*#%@';for(let y=3*k;y<OH;y+=7*k){const sh=R()<.18?(R()-.5)*40*k:0,cc=R()<.12?['#ff2a6d','#05d9e8'][R()*2|0]:null;for(let x=3*k;x<OW;x+=4.5*k){const v=at(x-sh,y);if(v<.08*dk)continue;g.fillStyle=cc||pc(x,y);g.fillText(rp[Math.min(9,v*10|0)],x,y);}}}
 if(m=='typewriter'){g.font=`bold ${7.5*k}px "Courier New",monospace`;const rp=' .,:;ox%#@';for(let y=4*k;y<OH;y+=7*k)for(let x=3*k;x<OW;x+=4.4*k){const v=at(x,y);if(v<.1*dk)continue;g.globalAlpha=.5+R()*.5;g.fillStyle=pc(x,y);const ch=rp[Math.min(9,v*11|0)];g.fillText(ch,x+(R()-.5)*k,y+(R()-.5)*k);if(v>.6)g.fillText(ch,x+.7*k,y+.4*k);}g.globalAlpha=1;}
 if(m=='mosaic'){g.font=`bold ${8*k}px ${F}`;const s=8*k;for(let y=s/2;y<OH;y+=s)for(let x=s/2;x<OW;x+=s*.88){if(at(x,y)<.08*dk){ti++;continue;}g.fillStyle=o.color===false?ink:rgb(x,y);g.fillText(T[ti++%T.length],x,y);}}
 if(m=='ecg'){g.lineWidth=1.1*k;const s=6*k;for(let y=s/2;y<OH;y+=s){g.beginPath();g.strokeStyle=o.color?rgb(OW/2,y):ink;for(let x=0;x<OW;x+=1.2*k){const v=at(x,y);let a=0;if(v>.12*dk){const ph=(x/(14*k)+y*.37)%1;a=ph<.08?-v*s*1.1:ph<.14?v*s*.9:Math.sin(x*.9/k)*v*s*.18;}g.lineTo(x,y+a);}g.stroke();}}
 if(m=='stitch'){g.lineWidth=1.3*k;g.lineCap='round';g.setLineDash([2.6*k,2*k]);const s=4.5*k;for(let y=s/2;y<OH;y+=s){let on=false,sx=0;for(let x=0;x<=OW;x+=2*k){const v=at(x,y)>.33*dk&&x<OW;if(v&&!on){sx=x;on=true;}else if(!v&&on){g.strokeStyle=pc(sx,y);g.beginPath();g.moveTo(sx,y);g.lineTo(x,y);g.stroke();on=false;}}}g.setLineDash([]);}
 return out;};})();

/* ===== 블로그 글쓰기용 아스키 창 =====
   위쪽 엔진은 발췌 사이트(viper.html)에서 그대로 가져온 거예요. love-home-v3.js 의 넣기 › ✦ 아스키 가 불러요 */
(function () {
  var TABS = [
    ['fill', '채우기', [['braille', '점자'], ['ramp', '기본'], ['text', '문장'], ['body', '이 글로'], ['heart', '하트'], ['stamp', '숫자·기호'], ['wave', '물결'], ['block', '블록'], ['korean', '한글 자모'], ['custom', '내 기호']]],
    ['x', '무늬', [['hatch', '빗금'], ['spiral', '소용돌이 글'], ['engrave', '판화'], ['stipple', '점묘'], ['halftone', '망점'], ['stars', '별자리'], ['cross', '십자'], ['petal', '꽃잎'], ['matrix', '매트릭스'], ['glitch', '글리치'], ['typewriter', '타자기'], ['mosaic', '글자 모자이크'], ['ecg', '심전도'], ['stitch', '바느질']]],
    ['line', '겉선', [['o-mix', '기호'], ['o-braille', '점자'], ['o-text', '문장'], ['o-line', '선']]],
    ['shape', '모양 글', [['s-photo', '사진 실루엣'], ['s-heart', '하트'], ['s-circle', '원'], ['s-cross', '✚ 십자'], ['s-pill', '알약'], ['s-star', '별'], ['s-moon', '달'], ['s-tear', '눈물'], ['s-diamond', '다이아'], ['s-keyhole', '열쇠구멍'], ['s-latin', '십자가'], ['s-ornate', '장식 십자가'], ['s-celtic', '켈틱'], ['s-lorraine', '로렌'], ['s-orthodox', '정교회']]]
  ];
  var FONT = { mono: ['고정폭', '"DejaVu Sans Mono","Nanum Gothic Coding",monospace'], serif: ['명조', '"Nanum Myeongjo","Noto Serif KR",serif'], dot: ['도트', '"DotGothic16",monospace'], hand: ['손글씨', '"Nanum Pen Script",cursive'] };
  var INK = [['#111111', '검정'], ['#e2364a', '빨강'], ['#1f2d6e', '군청'], ['#e86a8a', '분홍'], ['photo', '사진 색'], ['custom', '직접']], BG = [['#ffffff', '흰색'], ['none', '투명'], ['#111111', '검정'], ['#fbe4e8', '연분홍'], ['#1f2d6e', '군청']];
  var SL = [['cols', '촘촘함', 30, 140], ['contrast', '대비', 6, 26], ['cut', '배경 비우기', 0, 60], ['dens', '진하기', 0, 100], ['weight', '겉선 굵기', 3, 9]];
  var KEY = 'lh_asc', X14 = TABS[1][2].map(function (a) { return a[0]; });
  var DEF = { tab: 'fill', mode: 'braille', cols: 70, contrast: 14, cut: 20, dens: 60, weight: 5, ink: '#111111', custom: '#6b2b2b', bg: '#ffffff', inv: 0, text: '사랑니 ', ramp: ' .:-=+*#%@', font: 'mono' };
  var CSS = '.la-rp[hidden]{display:none!important}.la-pv{position:sticky;top:-10px;box-shadow:0 -13px 0 #fff,0 6px 0 #fff;z-index:3;display:flex;align-items:center;justify-content:center;min-height:120px;margin:0 0 12px;padding:8px;border:1.5px solid #111;border-radius:12px;background:repeating-conic-gradient(#f0f0f0 0 25%,#fff 0 50%) 0 0/14px 14px}.la-pv canvas[hidden],.la-pv p[hidden]{display:none}.la-pv canvas{display:block;max-width:100%;max-height:36vh}.la-pv p{margin:0;color:#888;font-size:13px}' +
    '.la-h{margin:14px 0 7px;font-size:13px;font-weight:900}.la-c{display:flex;flex-wrap:wrap;gap:6px}.la-c button,.la-t button{all:unset;box-sizing:border-box;min-height:36px;display:inline-flex;align-items:center;padding:0 12px;border:1.5px solid #ccc;border-radius:18px;background:#fff;font-size:13px;font-weight:700;color:#333;cursor:pointer}.la-c button.on{background:#111;border-color:#111;color:#fff}' +
    '.la-t{display:grid;grid-template-columns:repeat(4,1fr);margin-bottom:9px;border:1.5px solid #111;border-radius:10px;overflow:hidden}.la-t button{justify-content:center;padding:0;border:0;border-radius:0;font-weight:900;color:#111}.la-t button.on{background:#111;color:#fff}.la-c button:focus-visible,.la-t button:focus-visible{outline:2px solid #e2364a;outline-offset:-2px}' +
    '.la-c i{width:14px;height:14px;margin-right:6px;border-radius:50%;border:1px solid #bbb}.la-th{display:flex;gap:7px;overflow-x:auto;padding:2px}.la-th button{all:unset;box-sizing:border-box;flex:none;width:58px;height:58px;border:2px solid #ddd;border-radius:10px;background:#fafafa center/cover;text-align:center;font-size:12px;font-weight:900;cursor:pointer}.la-th button.on{border-color:#e2364a}' +
    '.la-s{display:flex;align-items:center;gap:10px;min-height:36px;font-size:13px}.la-s span{width:76px;flex:none}.la-s input{flex:1;min-width:0;accent-color:#e2364a}.la-s b{width:28px;text-align:right}.la-in{width:100%;box-sizing:border-box;margin-top:9px;padding:10px 12px;border:1.5px solid #111;border-radius:10px;font:inherit;font-size:16px;resize:vertical}';
  function needText(m) { return /^(text|stamp|spiral|mosaic|o-text)$/.test(m) || /^s-/.test(m); }

  /* api: { modal, esc, pics:[img…], body:글 전체, put(file, img|null) → Promise } */
  window.lhAscii = function (api) {
    if (!document.getElementById('laCss')) { var st = document.createElement('style'); st.id = 'laCss'; st.textContent = CSS; document.head.appendChild(st); var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=DotGothic16&family=Nanum+Gothic+Coding&family=Nanum+Myeongjo:wght@400;700&family=Nanum+Pen+Script&display=swap'; document.head.appendChild(lk); }
    var A = Object.assign({}, DEF), im = null, from = null, tm = 0, busy = false; try { Object.assign(A, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
    var d = api.modal('<div class="lh-bh"><b>✦ 아스키 아트</b><button class="x" type="button">✕</button></div><div class="lh-bb"><div class="la-pv"><canvas hidden></canvas><p>사진을 고르면 여기에 바로 보여요</p></div><div class="la-h">사진</div><div class="la-th"></div><input type="file" accept="image/*" hidden>' +
      '<div class="la-h">모양</div><div class="la-t"></div><div class="la-c la-m"></div><div class="la-tx"></div><div class="la-h">조절</div><div class="la-sl"></div><div class="la-h">글자색</div><div class="la-c la-ink"></div><div class="la-h">배경</div><div class="la-c la-bg"></div><div class="lh-msg"></div></div>' +
      '<div class="lh-bf"><button class="lh-btn la-rp" type="button" hidden>이 사진과 바꾸기</button><button class="lh-btn r la-go" type="button" disabled>글에 넣기</button></div>');
    var q = function (s) { return d.querySelector(s); }, cv = q('canvas'), file = q('input[type=file]'), msg = q('.lh-msg');
    function chips(L, k) { return L.map(function (a) { return '<button type="button" data-k="' + k + '" data-v="' + a[0] + '" class="' + (String(A[k]) === String(a[0]) ? 'on' : '') + '">' + (/^#/.test(a[0]) ? '<i style="background:' + a[0] + '"></i>' : '') + a[1] + '</button>'; }).join(''); }
    function ui() {
      var T = TABS.filter(function (t) { return t[0] === A.tab; })[0] || TABS[0], m = A.mode;
      q('.la-t').innerHTML = TABS.map(function (t) { return '<button type="button" data-tab="' + t[0] + '" class="' + (t === T ? 'on' : '') + '">' + t[1] + '</button>'; }).join(''); q('.la-m').innerHTML = chips(T[2], 'mode');
      q('.la-tx').innerHTML = (needText(m) ? '<textarea class="la-in" rows="2" maxlength="6000" data-in="text" placeholder="채울 글" aria-label="채울 글">' + api.esc(A.text) + '</textarea>' : '') + (m === 'custom' ? '<input class="la-in" maxlength="40" data-in="ramp" aria-label="옅은 기호부터 진한 기호까지" value="' + api.esc(A.ramp) + '"><p class="lh-tip">옅은 기호 → 진한 기호 순서예요</p>' : '') + (needText(m) || m === 'body' ? '<div class="la-c" style="margin-top:8px">' + Object.keys(FONT).map(function (k) { return '<button type="button" data-k="font" data-v="' + k + '" class="' + (A.font === k ? 'on' : '') + '">' + FONT[k][0] + '</button>'; }).join('') + '</div>' : '');
      q('.la-sl').innerHTML = SL.filter(function (s) { return s[0] !== 'weight' || /^(o-|s-)/.test(m); }).map(function (s) { return '<label class="la-s"><span>' + s[1] + '</span><input type="range" data-s="' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" value="' + A[s[0]] + '"><b>' + A[s[0]] + '</b></label>'; }).join('') + '<div class="la-c" style="margin-top:4px"><button type="button" data-k="inv" data-v="' + (A.inv ? 0 : 1) + '" class="' + (A.inv ? 'on' : '') + '">밝기 뒤집기</button><button type="button" data-k="reset" data-v="1">처음 값으로</button></div>';
      q('.la-ink').innerHTML = chips(INK, 'ink') + (A.ink === 'custom' ? '<input type="color" data-in="custom" value="' + api.esc(A.custom) + '" aria-label="글자색 직접 고르기" style="width:44px;height:36px;padding:0;border:0;background:none">' : ''); q('.la-bg').innerHTML = chips(BG, 'bg');
      q('.la-th').innerHTML = '<button type="button" data-add="1">＋<br>고르기</button>' + (im && !from ? '<button type="button" class="on" style="background-image:url(' + im.src + ')" aria-label="고른 사진"></button>' : '') + api.pics.map(function (p, i) { return '<button type="button" data-pic="' + i + '" class="' + (from === p ? 'on' : '') + '" style="background-image:url(&quot;' + api.esc(p.src) + '&quot;)" aria-label="글 속 사진 ' + (i + 1) + '"></button>'; }).join('');
      q('.la-rp').hidden = !from; draw();
    }
    function free() { return /^s-/.test(A.mode) && A.mode !== 's-photo'; }
    /* 옆으로 긴 사진(배너)은 줄이 너무 적어지지 않게 글자를 더 촘촘히 */
    function colsNow() { var r = im ? im.naturalWidth / im.naturalHeight : 1; return Math.round(A.cols * Math.min(5, Math.max(1, r / 1.5))); }
    /* 완성본: 원본 사진과 가로·세로가 똑같게. 작은 사진은 몇 배로 또렷하게 그리고 보이는 크기만 원본에 맞춰요 */
    function final() {
      if (!im || free()) return { cv: make(12), w: 0 };
      var W = im.naturalWidth, H = im.naturalHeight, cap = A.bg === 'none' ? 6e6 : 12e6, k = Math.max(1, Math.ceil(1200 / Math.max(W, H * .6)));
      k = Math.min(k, Math.sqrt(cap / (W * H)), 15000 / Math.max(W, H)); var w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
      var t = make(6), r = make(Math.min(60, Math.max(3, 6 * w / t.width))), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h;
      if (A.bg !== 'none') { g.fillStyle = A.bg; g.fillRect(0, 0, w, h); }
      if (A.mode === 's-photo') { var s = Math.min(w / r.width, h / r.height), rw = r.width * s, rh = r.height * s; g.drawImage(r, (w - rw) / 2, (h - rh) / 2, rw, rh); } else g.drawImage(r, 0, 0, w, h);
      return { cv: c, w: W };
    }
    function make(cell) {
      var m = A.mode, f = FONT[A.font][1], ink = A.ink === 'custom' ? A.custom : A.ink === 'photo' ? '#111111' : A.ink, k = 1.5 - A.dens / 100;
      var o = { cols: colsNow(), fine: colsNow() / 70, contrast: A.contrast / 10, cut: A.cut / 100, weight: A.weight * 100, cell: cell || 6, font: f, tfont: f, sfont: f, ink: ink, bg: A.bg, invert: !!+A.inv, color: A.ink === 'photo' }, tx = A.text.trim() ? A.text : DEF.text;
      if (/^s-/.test(m)) { o.shape = m.slice(2); o.shade = A.ink === 'photo' ? 'color' : 'tone'; o.text = tx; o.over = 'shrink'; o.fit = 'repeat'; return shapeArt(im, o); }
      if (m === 'body') { o.mode = 'text'; o.text = api.body || tx; } else if (m === 'custom') { o.mode = 'ramp'; o.ramp = A.ramp || DEF.ramp; }
      else if (/^o-/.test(m)) { o.mode = 'outline'; o.set = m.slice(2); o.text = tx; o.density = .04 + A.dens / 100 * .24; }
      else if (X14.indexOf(m) >= 0) { o.mode = m; o.text = tx; o.dens = A.dens / 100; if (m === 'mosaic') o.color = A.ink === 'photo'; if (m === 'petal' && A.ink !== 'photo') o.inkSet = 1; }
      else { o.mode = m; if (m === 'text') o.text = tx; if (m === 'stamp') o.text = /[0-9#*†♥+]/.test(tx) ? tx : '0413♥†+*'; }
      if (!/^o-/.test(m)) o.thr = ({ braille: .5, text: .28, body: .28, korean: .28, stamp: .3 }[m] || .35) * k;
      return asciiArt(im, o);
    }
    function draw() {
      clearTimeout(tm); tm = setTimeout(function () {
        if (!d.isConnected) return; var ok = im || free(); cv.hidden = !ok; q('.la-pv p').hidden = !!ok; q('.la-go').disabled = q('.la-rp').disabled = !ok || busy; if (!ok) return;
        try { var r = make(0); cv.width = r.width; cv.height = r.height; cv.getContext('2d').drawImage(r, 0, 0); } catch (e) { msg.textContent = '이 모양은 못 그렸어요. 다른 걸 골라 주세요'; }
      }, 110);
    }
    function load(src, p) { var x = new Image(); if (p) x.crossOrigin = 'anonymous'; msg.textContent = '사진 여는 중…'; x.onload = function () { im = x; from = p; msg.textContent = ''; ui(); }; x.onerror = function () { msg.textContent = '사진을 열지 못했어요'; }; x.src = src; }
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || busy) return;
      if (b.dataset.add) file.click(); else if (b.dataset.pic) { var p = api.pics[+b.dataset.pic]; load(p.src + (/^data:|^blob:/.test(p.src) ? '' : (p.src.indexOf('?') < 0 ? '?' : '&') + 'asc=1'), p); }
      else if (b.dataset.tab) { A.tab = b.dataset.tab; ui(); }
      else if (b.dataset.k === 'reset') { SL.forEach(function (s) { A[s[0]] = DEF[s[0]]; }); A.inv = 0; ui(); }
      else if (b.dataset.k) { var v = b.dataset.v; A[b.dataset.k] = b.dataset.k === 'inv' ? +v : v; if (b.dataset.k === 'bg' && A.bg === '#111111' && A.ink === '#111111') A.ink = '#e2364a'; if (b.dataset.k === 'font') document.fonts.load('16px ' + FONT[v][1], '사랑ABC').then(draw, draw); ui(); }
      else if (b.classList.contains('la-go')) go(null); else if (b.classList.contains('la-rp')) go(from);
    });
    d.addEventListener('input', function (e) { var t = e.target; if (t.dataset.s) { A[t.dataset.s] = +t.value; t.nextElementSibling.textContent = t.value; draw(); } else if (t.dataset.in) { A[t.dataset.in] = t.value; draw(); } });
    file.onchange = function () { var f = this.files[0]; this.value = ''; if (f) load(URL.createObjectURL(f), null); };
    function go(rep) {
      if (busy) return; busy = true; q('.la-go').disabled = q('.la-rp').disabled = true; msg.textContent = '그려서 올리는 중…';
      try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {}
      setTimeout(function () {
        var F, jpg = A.bg !== 'none';
        new Promise(function (ok, no) { F = final(); F.cv.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, jpg ? 'image/jpeg' : 'image/png', .93); })
          .then(function (b) { return api.put(new File([b], jpg ? 'ascii.jpg' : 'ascii.png', { type: b.type }), rep, F.w); })
          .then(function () { d.remove(); }, function () { busy = false; msg.textContent = '올리지 못했어요. 다시 눌러 주세요'; draw(); });
      }, 40);
    }
    ui();
  };
})();
