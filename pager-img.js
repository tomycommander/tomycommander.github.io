/* 삐삐 넣기 — 숫자를 적으면 삐삐 그림을 만들어 글에 사진처럼 넣어요. 그림은 개인홈 rq-pager.js 와 같은 모양.
   만드는 법: /home/claude/idea/pager/mkimg.py 가 rq-pager.js 에서 그리는 부분을 가져와 이 파일을 만듦 */
(function () {
var D = document;
var SG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function lcd(m, who) {
  var c = D.createElement('canvas'), x = c.getContext('2d'), HH = who === 12 ? 1024 : 512; c.width = 1800; c.height = HH; x.fillStyle = '#000'; x.fillRect(0, 0, 1800, HH);
  if (who === 12) { x.fillStyle = '#fff'; x.font = '900 150px "Noto Serif KR","Nanum Myeongjo",Georgia,serif'; x.fillText('12', 30, 690); x.font = '700 74px Helvetica,Arial,"Liberation Sans",sans-serif'; var lx = 34; 'ROSALIE'.split('').forEach(function (h) { x.fillText(h, lx, 800); lx += x.measureText(h).width + 14; }); }
  x.globalCompositeOperation = 'lighter';
  function poly(a) { x.beginPath(); a.forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.closePath(); x.fill(); }
  function digit(ch, X, Y, w, h) {
    var t = h * .125, g = h * .007, q = h / 2; x.save(); x.transform(1, 0, -.09, 1, X + h * .09, Y);
    function H_(y) { var a = t / 2 + g, k = t / 2; return [[a, y], [a + k, y - k], [w - a - k, y - k], [w - a, y], [w - a - k, y + k], [a + k, y + k]]; }
    function V_(u, y) { var a = t / 2 + g, k = t / 2; return [[u, y + a], [u + k, y + a + k], [u + k, y + q - t / 2 - a - k + t / 2], [u, y + q - a], [u - k, y + q - t / 2 - a - k + t / 2], [u - k, y + a + k]]; }
    var k = t / 2, S = { a: H_(k), g: H_(q), d: H_(h - k), f: V_(k, 0), b: V_(w - k, 0), e: V_(k, q), c: V_(w - k, q) }, on = SG[ch];
    if (on === undefined) { x.fillStyle = '#f00'; if (ch === ':') { x.fillRect(w / 2 - k, h * .28, t, t); x.fillRect(w / 2 - k, h * .64, t, t); } else for (var i = -1; i < 2; i++) { x.save(); x.translate(w / 2, q); x.rotate(i * 1.05); x.fillRect(-w * .38, -k * .7, w * .76, t * .7); x.restore(); } }
    else for (var s in S) { x.fillStyle = on.indexOf(s) >= 0 ? '#f00' : '#0f0'; poly(S[s]); }
    x.restore();
  }
  function text(t, X, Y, h, p) { t.split('').forEach(function (ch) { digit(ch, X, Y, h * .54, h); X += (ch === ':' ? .5 : 1) * p; }); }
  if (m.L) { var q = m.L.length, gp = 512 / q, sh = Math.min(124, gp * .8), nw = Math.min(98, 1000 / Math.max.apply(0, m.L.map(function (l) { return l.n.length; }))); m.L.forEach(function (l, k) { var y = k * gp + (gp - sh) / 2; if (l.t) text(l.t, 70, y, sh, sh * .742); text(l.n, 1730 - l.n.length * nw, y, sh, nw); }); return c; }
  var n = m.n.slice(0, 15), N = Math.max(7, n.length), p = 1690 / N, hh = Math.min(292, p * 1.42); 
  /* 숫자가 8칸보다 짧으면 남는 칸은 꺼진 채로 */
  while (n.length < N) n += ' ';
  x.save(); x.translate(56, (m.t ? 178 : 110) + (292 - hh) / 2); n.split('').forEach(function (ch, i) { digit(ch, i * p, 0, hh * .55, hh); }); x.restore();
  if (m.t) { var th = 104, tp = 78, W = m.t.split('').reduce(function (a, ch) { return a + (ch === ':' ? .62 : 1) * tp; }, 0), X = 1740 - W; m.t.split('').forEach(function (ch) { digit(ch, X - (ch === ':' ? 5 : 0), 46, 57, th); X += (ch === ':' ? .62 : 1) * tp; });
    /* 종 그림 */ x.save(); x.translate(108, 92); x.scale(1.5, 1.5); x.fillStyle = '#f00'; x.beginPath(); x.moveTo(-30, 24); x.quadraticCurveTo(-20, 14, -20, -4); x.bezierCurveTo(-20, -34, 20, -34, 20, -4); x.quadraticCurveTo(20, 14, 30, 24); x.closePath(); x.fill(); x.beginPath(); x.arc(0, 30, 7, 0, 7); x.fill(); x.restore(); }
  return c;
}

/* ---------- 그리기: 검은 무광 플라스틱 + 유리 액정. 하나의 WebGL 을 여러 삐삐가 같이 씀 ---------- */
var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS = `precision highp float;
uniform vec2 R;uniform mat3 M;uniform float N,A;uniform sampler2D T;
float r2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ex(float d,float z,float h,float r){vec2 w=vec2(d,abs(z)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
const float Z=.35;
const vec2 LC=vec2(.02,.33),LS=vec2(1.16,.43),DS=vec2(.95,.27);
float body(vec2 p){return r2(p,vec2(1.5,1.),.27);}
float lens(vec2 p){vec2 q=p-LC;q.y+=q.x*q.x*.035;return r2(q,LS,.2);}
float btn(vec2 p){vec2 q=p-vec2(.02,-.335);q.y+=q.x*q.x*.035;float x=q.x-.68*clamp(floor(q.x/.68+.5),-1.,1.);return r2(vec2(x,q.y),vec2(.322,.092),.045);}
float leaf(vec2 p){vec2 q=p-vec2(.22,-.7);float k=mix(.115,.045,smoothstep(-.8,.8,q.x));return r2(q,vec2(.82,k),k);}
float slot(vec2 p){vec2 g=p-vec2(-1.08,-.66);g.x-=g.y*.3+g.y*g.y*1.2;g.x-=.115*clamp(floor(g.x/.115+.5),-1.,1.);return r2(g,vec2(.02,.13),.02);}
float map(vec3 p){
 float o=body(p.xy);
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8)));
 float d=ex(o,p.z,Z+(p.z>0.?dome:0.),.17);
 if(p.z>.1){float f=p.z-Z-dome;
  float l=lens(p.xy);d=smx(d,-ex(l,f,.03,.015),.03);d=min(d,ex(l+.022,f+.03,.022,.012));
  float b=btn(p.xy);d=max(d,-ex(b-.02,f,.05,.01));d=min(d,ex(b,f+.03,.058,.028));
  d=smx(d,-ex(leaf(p.xy),f,.022,.02),.035);
  d=max(d,-ex(slot(p.xy),f,.07,.012));}
 d=max(d,-ex(abs(p.z+.06)-.011,o,.022,.006));
 if(p.z<-.1){
  float k=r2(p.xy-vec2(.95,-.1),vec2(.3,.62),.06);d=max(d,-ex(abs(k)-.01,p.z+Z,.02,.005));
  float c=ex(r2(p.xy-vec2(-.25,.02),vec2(.5,.74),.12),p.z+.5+.05*smoothstep(-.7,.7,p.y),.035,.03);c=min(c,ex(r2(p.xy-vec2(-.25,.56),vec2(.36,.12),.05),p.z+.4,.12,.02));d=min(d,c);}
 return d;}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gr(vec3 p){return ns(p*78.)*.6+ns(p*150.+9.)*.4;}
/* 사진관 조명: 위쪽 큰 창 + 오른쪽 긴 창 + 바닥 반사 (보는 쪽에 고정) */
float env(vec3 r,float b){vec3 v=r*M;float e=.05+.10*smoothstep(-1.,1.,v.y);
 vec2 q=v.xy/max(.25,v.z+1.);
 e+=2.6*smoothstep(.10+b,-.02-b,r2(q-vec2(-.34,.62),vec2(.40,.17),.05))*(1.-.55*b);
 e+=1.3*smoothstep(.06+b,-.02-b,r2(q-vec2(.86,.0),vec2(.07,.5),.05))*(1.-.4*b);
 e+=.5*smoothstep(.1+b,-.05-b,r2(q-vec2(-.2,-.95),vec2(.7,.1),.05));return e;}
vec4 shade(vec2 fc){vec2 q=(fc-.5*R)/R.y;vec3 ro=M*vec3(0.,0.,12.),rd=normalize(M*vec3(q*.268,-1.));
 float t=9.8,md=9.,h=0.;vec3 p;for(int i=0;i<90;i++){p=ro+rd*t;float d=map(p);md=min(md,d/t);if(d<.0008){h=1.;break;}t+=d*.88;if(t>14.2)break;}
 if(h<.5)return vec4(0.);
 vec2 e=vec2(.0016,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8))),f=p.z-Z-dome;
 bool fr=p.z>.2&&n.z>.3;bool gl=fr&&lens(p.xy)<-.018&&f>-.06;bool bt=p.z>.2&&btn(p.xy)<.002&&f>-.045;bool in_=p.z>.2&&slot(p.xy)<.0;
 vec3 L=normalize(M*vec3(-.42,.72,.62)),L2=normalize(M*vec3(.95,.05,.35));
 float ao=clamp(map(p+n*.05)/.05,0.,1.)*.55+clamp(map(p+n*.16)/.16,0.,1.)*.45;
 float c;
 if(gl){
  /* 유리 아래 한 단 깊은 액정 */
  vec3 gd=refract(rd,vec3(0.,0.,1.),.68);vec2 u=p.xy+gd.xy/max(.3,-gd.z)*.05-LC-vec2(0.,-.015);
  float ed=r2(u,DS,.03);c=.006;
  if(ed<0.){vec2 v=u/DS*.5+.5;v.y=1.-v.y;vec3 g=texture2D(T,v).rgb;float s=texture2D(T,v-vec2(.007,.022)).r;
   float bs=.40+.10*(1.-v.y)+.05*v.x;bs*=.62+.38*smoothstep(0.,-.05,ed);bs*=mix(.82,1.,smoothstep(.0,.16,v.y));
   bs*=.985+.03*hs(vec3(floor(p.xy*130.),1.));
   bs*=1.-.16*s;bs*=1.-.045*g.g;c=mix(bs,.004,g.r*.99);c*=.55+.45*max(-rd.z,0.);}
  else c+=.05*smoothstep(.018,.0,abs(ed-.012));
  float F=.045+.955*pow(1.-max(dot(n,-rd),0.),5.);if(ed<0.)F*=.42;vec3 gm=normalize(n+vec3(p.xy-LC,0.)*vec3(.10,.16,0.));vec3 gr_=reflect(rd,gm)*M;float sb=gr_.x+gr_.y*.55;c+=env(reflect(rd,gm),.02)*F*.8+(2.1*smoothstep(.05,.09,sb)*smoothstep(.40,.34,sb)+1.2*smoothstep(.45,.48,sb)*smoothstep(.56,.52,sb))*F*(.35+.65*smoothstep(-.4,.3,p.y-LC.y));
 }else{
  /* 오돌토돌한 무광 플라스틱 */
  float am=bt?.0025:.0085;vec2 k=vec2(.0035,0.);float g0=gr(p);vec3 gn=vec3(gr(p+k.xyy),gr(p+k.yxy),gr(p+k.yyx))-g0;
  vec3 m=normalize(n-gn/k.x*am);
  float al=bt?.021:.0135;al*=.7+.6*g0;
  float df=.16+1.05*max(dot(m,L),0.)+.35*max(dot(m,L2),0.);
  float nv=max(dot(m,-rd),0.);float F=.04+.55*pow(1.-nv,4.);
  c=al*df+env(reflect(rd,m),.20)*F*.50+env(reflect(rd,n),.10)*F*.16;
  vec3 hv=normalize(L-rd);float hb=max(dot(m,hv),0.);c+=.10*pow(hb,18.)+.05*pow(hb,70.);
  c*=mix(.16,1.,ao);if(in_)c*=.35;
  if(bt&&n.z>.9){vec2 a=p.xy-vec2(.02,-.335);a.y+=a.x*a.x*.035;
   float i1=max(abs(a.y)*1.5-(a.x+.68)-.035,(a.x+.68)-.045);
   float i2=max(abs(a.x)*.9+a.y-.032,-a.y-.026);
   vec2 z=abs(a-vec2(.68,0.))-vec2(.062,.011);float i3=max(z.x,z.y);
   c=mix(c,.42*(.4+.6*df),smoothstep(.004,-.004,min(i1,min(i2,i3))));}
 }
 if(N>.5)c=c*1.18+.004+.09*pow(1.-max(dot(n,-rd),0.),3.);
 c=1.-exp(-c*1.55);c=pow(c,1./2.2);
 return vec4(vec3(c),1.);}
void main(){vec4 s=shade(gl_FragCoord.xy);
 if(A>1.5){s=shade(gl_FragCoord.xy+vec2(-.125,-.375))+shade(gl_FragCoord.xy+vec2(.375,-.125))+shade(gl_FragCoord.xy+vec2(.125,.375))+shade(gl_FragCoord.xy+vec2(-.375,.125));s*=.25;}
 gl_FragColor=s;}`;
/* 12 로잘리 삐삐: 검은 몸통 + 은색 앞판 + 연두 액정 + 십자가 열쇠고리 (영상 '둘의 삐삐' 와 같은 모양. 원본 idea/pager/two/rosalie.glsl) */
var FS2 = `precision highp float;
uniform vec2 R;uniform mat3 M;uniform float N,A,G,S,F;
#define K 1.
uniform vec2 O;uniform vec3 C[9];uniform mat3 Q;uniform sampler2D T;
float r2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ex(float d,float z,float h,float r){vec2 w=vec2(d,abs(z)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
const float Z=.35;

#define LC (K<.5?vec2(.02,.33):vec2(-.25,.33))
const vec2 LS=vec2(1.16,.43),DS=vec2(.95,.27);
float body(vec2 p){return r2(p,vec2(1.5,1.),K<.5?.27:.24);}
float plate(vec2 p){float o=r2(p-vec2(0.,.20),vec2(1.38,.69),.17);return max(o,-(length(p-vec2(1.55,-.95))-.62));}
float lens(vec2 p){if(K>.5)return r2(p-LC,vec2(1.01,.335),.06);vec2 q=p-LC;q.y+=q.x*q.x*.035;return r2(q,LS,.2);}
float btn(vec2 p){if(K>.5){vec2 g=p-vec2(-.92,-.275);g.x-=.67*clamp(floor(g.x/.67+.5),0.,2.);return min(r2(g,vec2(.318,.105),.035),r2(vec2(p.x-1.07,abs(p.y-.33)-.172),vec2(.185,.155),.045));}
 vec2 q=p-vec2(.02,-.335);q.y+=q.x*q.x*.035;float x=q.x-.68*clamp(floor(q.x/.68+.5),-1.,1.);return r2(vec2(x,q.y),vec2(.322,.092),.045);}
float led(vec2 p){return r2(p-vec2(.98,-.74),vec2(.17,.036),.036);}
float leaf(vec2 p){return 1.;vec2 q=p-vec2(.22,-.7);float k=mix(.115,.045,smoothstep(-.8,.8,q.x));return r2(q,vec2(.82,k),k);}
float crs(vec2 p){vec2 g=p-vec2(-.68,-.52);return min(r2(g,vec2(.026,.17),.01),r2(g-vec2(0.,.05),vec2(.105,.026),.01));}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float ros(vec3 p){vec3 mc=(C[0]+C[7])*.5;float bd=length(p-mc)-1.15;if(bd>.25)return bd;
 vec3 t=p-C[0];float d=length(vec2(length(t.xy)-.115,t.z))-.017;
 for(int i=1;i<7;i++)d=min(d,length(p-C[i])-.040);
 for(int i=1;i<6;i++){vec3 a=p-C[i],c=C[i+1]-C[i];d=min(d,length(a-c*clamp(dot(a,c)/dot(c,c),0.,1.))-.011);}
 vec3 q=Q*(p-C[7]);
 vec3 u=q-vec3(0.,.37,0.);d=min(d,length(vec2(length(u.xy)-.05,u.z))-.013);
 float th=.036;
 float w1=.036+.034*smoothstep(.10,.33,abs(q.y+.0));float w2=.036+.034*smoothstep(.05,.21,abs(q.x));
 vec2 h=q.xy-vec2(0.,.08);
 float up=max(abs(q.x)-w1,abs(q.y)-.32),ar=max(abs(h.y)-w2,abs(h.x)-.215);float c2=min(up,ar);
 float z=abs(q.z)-th+max(0.,c2+.03)*.75;
 d=min(d,max(c2,z)*.8);d=min(d,(length(vec3(h,q.z*1.0))-.062));return d;}
float slot(vec2 p){if(K>.5)return 1.;vec2 g=p-vec2(-1.08,-.66);g.x-=g.y*.3+g.y*g.y*1.2;g.x-=.115*clamp(floor(g.x/.115+.5),-1.,1.);return r2(g,vec2(.02,.13),.02);}
float map(vec3 p){
 float o=body(p.xy);
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8)));
 float d=ex(o,p.z,Z+(p.z>0.?dome:0.),.17);
 if(p.z>.1){float f=p.z-Z-dome;
  if(K>.5)d=min(d,ex(plate(p.xy),f,.028,.022));float l=lens(p.xy);d=smx(d,-ex(l,f,.03,.015),.03);d=min(d,ex(l+.022,f+.03,.022,.012));
  float b=btn(p.xy);d=max(d,-ex(b-.02,f,.05,.01));d=min(d,ex(b,f+.03,.058,.028));
  d=smx(d,-ex(leaf(p.xy),f,.022,.02),.035);
  d=max(d,-ex(slot(p.xy),f,K>.5?.03:.07,.012));}
 d=max(d,-ex(abs(p.z+.06)-.011,o,.022,.006));
 if(p.z<-.1){
  float k=r2(p.xy-vec2(.95,-.1),vec2(.3,.62),.06);d=max(d,-ex(abs(k)-.01,p.z+Z,.02,.005));
  float c=ex(r2(p.xy-vec2(-.25,.02),vec2(.5,.74),.12),p.z+.5+.05*smoothstep(-.7,.7,p.y),.035,.03);c=min(c,ex(r2(p.xy-vec2(-.25,.56),vec2(.36,.12),.05),p.z+.4,.12,.02));d=min(d,c);}
 if(F>.5){vec2 g=vec2(p.x-1.13,p.y+1.0);d=min(d,length(vec2(length(g)-.05,p.z))-.026);d=min(d,ros(p));}return d;}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gr(vec3 p){return ns(p*118.)*.6+ns(p*215.+9.)*.4;}
float seg_(vec2 p,vec2 a,vec2 b){vec2 q=p-a,c=b-a;float h=clamp(dot(q,c)/dot(c,c),0.,1.);return length(q-c*h)-.0045*(1.-abs(h-.5)*1.7);}
float scr(vec2 p){float d=9.;for(int i=0;i<7;i++){float k=float(i);vec2 a=vec2(hs(vec3(k,1.3,2.7))*2.8-1.4,hs(vec3(k,7.1,4.2))*1.9-.95);float t=hs(vec3(k,3.3,9.1))*1.6-.35;float l=.08+.42*pow(hs(vec3(k,5.7,.4)),2.);d=min(d,seg_(p,a,a+l*vec2(cos(t),sin(t))));}return smoothstep(.003,-.003,d);}
/* 사진관 조명: 위쪽 큰 창 + 오른쪽 긴 창 + 바닥 반사 (보는 쪽에 고정) */
float env(vec3 r,float b){vec3 v=r*M;float e=.05+.10*smoothstep(-1.,1.,v.y);
 vec2 q=v.xy/max(.25,v.z+1.);
 e+=2.6*smoothstep(.10+b,-.02-b,r2(q-vec2(-.34,.62),vec2(.40,.17),.05))*(1.-.55*b);
 e+=1.3*smoothstep(.06+b,-.02-b,r2(q-vec2(.86,.0),vec2(.07,.5),.05))*(1.-.4*b);
 e+=.5*smoothstep(.1+b,-.05-b,r2(q-vec2(-.2,-.95),vec2(.7,.1),.05));return e;}
vec4 shade(vec2 fc){vec2 q=(fc-.5*R-O)/S;vec3 ro=M*vec3(0.,0.,12.),rd=normalize(M*vec3(q,-1.));
 float t=9.8,md=9.,h=0.;vec3 p;for(int i=0;i<100;i++){p=ro+rd*t;float d=map(p);md=min(md,d/t);if(d<.0008){h=1.;break;}t+=d*.88;if(t>14.2)break;}
 if(h<.5)return vec4(0.);
 vec2 e=vec2(.0016,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8))),f=p.z-Z-dome;
 bool fr=p.z>.2&&n.z>.3;bool gl=fr&&lens(p.xy)<-.018&&f>-.06;bool bt=p.z>.2&&btn(p.xy)<.002&&f>-.045;bool in_=p.z>.2&&slot(p.xy)<.0;
 vec3 L=normalize(M*vec3(-.42,.72,.62)),L2=normalize(M*vec3(.95,.05,.35));
 float ao=clamp(map(p+n*.05)/.05,0.,1.)*.55+clamp(map(p+n*.16)/.16,0.,1.)*.45;
 vec3 c;bool rs=F>.5&&(ros(p)<.004);if(rs){gl=false;bt=false;in_=false;}
 if(gl){
  /* 유리 아래 한 단 깊은 액정 */
  vec3 gd=refract(rd,vec3(0.,0.,1.),.68);vec2 u=p.xy+gd.xy/max(.3,-gd.z)*.05-LC-vec2(0.,-.015);
  float ed=r2(u,DS,.03);c=vec3(.006);
  if(ed<0.){vec2 v=u/DS*.5+.5;v.y=1.-v.y;vec3 g=texture2D(T,v*vec2(1.,.5)).rgb;float s=texture2D(T,(v-vec2(.007,.022))*vec2(1.,.5)).r;
   float bs=.40+.10*(1.-v.y)+.05*v.x;bs*=.62+.38*smoothstep(0.,-.05,ed);bs*=mix(.82,1.,smoothstep(.0,.16,v.y));
   bs*=.985+.03*hs(vec3(floor(p.xy*130.),1.));
   bs*=1.-.16*s;bs*=1.-.045*g.g;vec3 bc=K<.5?vec3(bs):mix(vec3(.11,.125,.10)*bs*1.6,vec3(.44,.86,.12)*(bs*1.5+.12),G);c=mix(bc,K<.5?vec3(.004):mix(vec3(.004),vec3(.012,.03,.004),G),g.r*.985);c*=.55+.45*max(-rd.z,0.);}
  else c+=.05*smoothstep(.018,.0,abs(ed-.012))+G*vec3(.10,.22,.02)*exp(-ed*9.);
  float F=.045+.955*pow(1.-max(dot(n,-rd),0.),5.);if(ed<0.)F*=.42;vec3 gm=normalize(n+vec3(p.xy-LC,0.)*vec3(.10,.16,0.));vec3 gr_=reflect(rd,gm)*M;float sb=gr_.x+gr_.y*.55;c+=env(reflect(rd,gm),.02)*F*.8+(2.1*smoothstep(.05,.09,sb)*smoothstep(.40,.34,sb)+1.2*smoothstep(.45,.48,sb)*smoothstep(.56,.52,sb))*F*(.35+.65*smoothstep(-.4,.3,p.y-LC.y));
 }else{
  /* 오돌토돌한 무광 플라스틱 */
  float am=bt?.0025:.0085;am*=.55;bool pl=K>.5&&p.z>.2&&(plate(p.xy)<.004||bt);if(pl)am=.0006;if(rs)am=0.;vec2 k=vec2(.0023,0.);float g0=gr(p);vec3 gn=vec3(gr(p+k.xyy),gr(p+k.yxy),gr(p+k.yyx))-g0;
  vec3 m=normalize(n-gn/k.x*am);
  float al=bt?.021:.0135;al*=.7+.6*g0;if(pl)al=bt?.135:.105;if(rs)al=.045;float sc_=0.;if(K<.5&&!bt&&!rs){sc_=scr(p.xy)*step(.2,abs(n.z));float ew=smoothstep(.55,.8,gr(p*.12)+.15*g0)*smoothstep(.93,.75,abs(n.z))*smoothstep(.35,.6,abs(n.z));al+=.07*sc_;}
  float df=.16+1.05*max(dot(m,L),0.)+.35*max(dot(m,L2),0.);
  float nv=max(dot(m,-rd),0.);float F=.04+.55*pow(1.-nv,4.);
  c=vec3(al*df)+env(reflect(rd,m),.20)*F*.50+env(reflect(rd,n),.10)*F*.16;
  vec3 hv=normalize(L-rd);float hb=max(dot(m,hv),0.);c+=.10*pow(hb,18.)+.05*pow(hb,70.);if(pl){vec3 rn=reflect(rd,m);float pv=(rn*M).y;c=c*.75+vec3(.075+.20*smoothstep(-.7,.75,pv+(rn*M).x*.25)+env(rn,.24)*.085)*(bt?1.12:1.);}if(rs){vec3 er=reflect(rd,n);float ev=env(er,.04);c+=.42*ev*(.55+.45*smoothstep(-.6,.6,(er*M).y))+1.3*pow(hb,60.);}c+=G*vec3(.10,.22,.02)*exp(-max(lens(p.xy),0.)*14.)*step(.1,p.z)*.35;
  c*=mix(.16,1.,ao);if(in_)c*=.35;
  if(p.z>.2&&!rs&&n.z>.9){vec2 dv=(K<.5?(p.xy-vec2(-.70,-.86)):(p.xy-vec2(-1.30,-.83)))/vec2(.95*1.1,.27*1.1*2.)*.5;dv=vec2(dv.x,.5+.30-dv.y);
   if(dv.x>0.&&dv.x<1.&&dv.y>.52&&dv.y<.82)c=mix(c,vec3(.50)*(.4+.6*df),texture2D(T,dv).b*.95);
   if(K>.5){float ld=led(p.xy);c=mix(c,mix(vec3(.02,.03,.015),vec3(.45,1.0,.12),G),smoothstep(.006,-.006,ld));c+=G*vec3(.05,.12,.01)*exp(-max(ld,0.)*22.);
    vec2 a=p.xy-vec2(-.92,-.275);float i=9.;i=min(i,max(abs(a.y)*1.5-(a.x)-.045,a.x-.055));vec2 b_=a-vec2(.67,0.);i=min(i,max(abs(b_.y)*1.5+b_.x-.045,-b_.x-.055));i=min(i,length(a-vec2(1.34,0.))-.028);
    vec2 u_=p.xy-vec2(1.07,.502);i=min(i,max(abs(u_.x)*1.5+u_.y-.045,-u_.y-.05));vec2 w_=p.xy-vec2(1.07,.158);i=min(i,max(abs(w_.x)*1.5-w_.y-.045,w_.y-.05));
    c=mix(c,vec3(.012),smoothstep(.004,-.004,i)*.92);}}
  if(bt&&n.z>.9&&K<.5){vec2 a=p.xy-vec2(.02,-.335);a.y+=a.x*a.x*.035;
   float i1=max(abs(a.y)*1.5-(a.x+.68)-.035,(a.x+.68)-.045);
   float i2=max(abs(a.x)*.9+a.y-.032,-a.y-.026);
   vec2 z=abs(a-vec2(.68,0.))-vec2(.062,.011);float i3=max(z.x,z.y);
   c=mix(c,vec3(.42*(.4+.6*df)),smoothstep(.004,-.004,min(i1,min(i2,i3))));}
 }
 if(N>.5)c=c*1.12+.05*pow(1.-max(dot(n,-rd),0.),3.);
 c=1.-exp(-c*1.55);c=pow(c,vec3(1./2.2));
 return vec4(c,1.);}
void main(){vec4 s=shade(gl_FragCoord.xy);
 if(A>1.5){s=shade(gl_FragCoord.xy+vec2(-.125,-.375))+shade(gl_FragCoord.xy+vec2(.375,-.125))+shade(gl_FragCoord.xy+vec2(.125,.375))+shade(gl_FragCoord.xy+vec2(-.375,.125));s*=.25;}
 gl_FragColor=s;}`;
var G = null;
function gl() {
  if (G) return G; G = { ok: 0 };
  try {
    var c = D.createElement('canvas'), g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) return G;
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(function (p) { g.texParameteri(g.TEXTURE_2D, p[0], p[1]); });
    G = { ok: 1, c: c, g: g, P: {}, tx: null }; c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G = null; });
  } catch (e) { G = { ok: 0, err: String(e) }; window.console && console.warn('rq-pager', e); }
  return G;
}
/* 삐삐 종류마다 그리는 프로그램 하나 (처음 쓸 때 만듦) */
function prog(X, who) {
  if (X.P[who]) return X.P[who]; var g = X.g, P = g.createProgram(), U = { P: P };
  [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, who === 12 ? FS2 : FS]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(P, o); });
  g.bindAttribLocation(P, 0, 'a'); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P));
  ['R', 'M', 'N', 'A', 'G', 'S', 'F', 'O', 'C', 'Q'].forEach(function (k) { U[k] = g.getUniformLocation(P, k); }); return X.P[who] = U;
}
/* 화면 → 삐삐 좌표 (Rz·Ry·Rx 의 거꾸로). r[k] = 화면의 k 축을 삐삐 좌표로 */
function mat(ry, rx, bz) {
  var a = -ry, b = -rx, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cz = Math.cos(bz), sz = Math.sin(bz), m = [[ca, 0, -sa], [sa * sb, cb, ca * sb], [sa * cb, -sb, ca * cb]];
  return [[cz * m[0][0] - sz * m[1][0], cz * m[0][1] - sz * m[1][1], cz * m[0][2] - sz * m[1][2]], [sz * m[0][0] + cz * m[1][0], sz * m[0][1] + cz * m[1][1], sz * m[0][2] + cz * m[1][2]], m[2]];
}
/* 십자가 열쇠고리: 사슬 8점을 화면 좌표에서 흔들어요 */
var CL = [.160, .098, .098, .098, .098, .098, .415], AN = [1.13, -1.15, 0];
function anchor(r) { return r.map(function (v) { return v[0] * AN[0] + v[1] * AN[1] + v[2] * AN[2]; }); }
function chain(r, yaw) {
  var a = anchor(r), P = [a], i; CL.forEach(function (l) { var q = P[P.length - 1]; P.push([q[0], q[1] - l, q[2]]); });
  return { P: P, O: P.map(function (p) { return p.slice(); }), y: yaw };
}
function swing(h, r, yaw, ms) {
  var n = Math.max(1, Math.min(14, Math.round(ms / 4))), dt = 1 / 250, a1 = anchor(r), a0 = h.P[0].slice(), mv = 0, s, i, k, j;
  for (s = 1; s <= n; s++) {
    var A = a1.map(function (v, q) { return a0[q] + (v - a0[q]) * s / n; });
    for (i = 1; i < 8; i++) { var p = h.P[i], o = h.O[i], v = [p[0] - o[0], p[1] - o[1], p[2] - o[2]]; h.O[i] = p; h.P[i] = [p[0] + v[0] * .994, p[1] + v[1] * .994 - 24 * dt * dt, p[2] + v[2] * .994]; }
    for (k = 0; k < 14; k++) { h.P[0] = A; for (i = 0; i < 7; i++) { var u = h.P[i], w = h.P[i + 1], d = [w[0] - u[0], w[1] - u[1], w[2] - u[2]], q = Math.hypot(d[0], d[1], d[2]) || 1e-6, e = (q - CL[i]) / q, m = i === 0 ? 0 : i < 6 ? .5 : .8; h.P[i] = [u[0] + d[0] * e * m, u[1] + d[1] * e * m, u[2] + d[2] * e * m]; h.P[i + 1] = [w[0] - d[0] * e * (1 - m), w[1] - d[1] * e * (1 - m), w[2] - d[2] * e * (1 - m)]; } }
  }
  for (j = 0; j < 3; j++) mv = Math.max(mv, Math.abs(h.P[7][j] - h.O[7][j]), Math.abs(h.P[3][j] - h.O[3][j]));
  h.y += (yaw - h.y) * (1 - Math.pow(.88, ms / 16.7)); return mv > .00035 || Math.abs(yaw - h.y) > .01;
}
function charm(g, U, h, r) {
  var C = [], Q = [], i, j; for (i = 0; i < 9; i++) { var p = h.P[Math.min(i, 7)]; for (j = 0; j < 3; j++) C.push(r[0][j] * p[0] + r[1][j] * p[1] + r[2][j] * p[2]); }
  var a = h.P[6], b = h.P[7], Y = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(Y[0], Y[1], Y[2]) || 1, X = [Math.cos(h.y), 0, -Math.sin(h.y)], d; Y = Y.map(function (v) { return v / l; }); d = X[0] * Y[0] + X[2] * Y[2]; X = X.map(function (v, k) { return v - Y[k] * d; }); l = Math.hypot(X[0], X[1], X[2]) || 1; X = X.map(function (v) { return v / l; });
  var Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
  for (j = 0; j < 3; j++) [X, Y, Z].forEach(function (v) { Q.push(v[0] * r[0][j] + v[1] * r[1][j] + v[2] * r[2][j]); });
  g.uniform3fv(U.C, new Float32Array(C)); g.uniformMatrix3fv(U.Q, false, new Float32Array(Q));
}
/* 한 장 그리기. o = {who, tx, r:mat(), night, fine, lit, h:사슬} · w = 폭(px). 돌려주는 것 = 그려진 canvas */
function ratio(who, bare) { return who === 12 && !bare ? 286 / 290 : 208 / 290; }
function paint(o, w) {
  var X = gl(); if (!X.ok) return null; var g = X.g, U, bare = o.who === 12 && !o.h, h = Math.round(w * ratio(o.who, bare)); try { U = prog(X, o.who); } catch (e) { window.console && console.warn('rq-pager', e); return null; }
  if (X.c.width !== w || X.c.height !== h) { X.c.width = w; X.c.height = h; } g.viewport(0, 0, w, h); g.useProgram(U.P);
  if (X.tx !== o.tx) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, o.tx); X.tx = o.tx; }
  g.uniformMatrix3fv(U.M, false, new Float32Array(o.r[0].concat(o.r[1], o.r[2]))); g.uniform1f(U.A, o.fine ? 2 : 1); g.uniform1f(U.N, o.night ? 1 : 0); g.uniform2f(U.R, w, h);
  if (o.who === 12) { g.uniform1f(U.S, w * 2.677); g.uniform2f(U.O, 0, bare ? 0 : w * .158); g.uniform1f(U.G, o.lit == null ? 1 : o.lit); g.uniform1f(U.F, bare ? 0 : 1); if (!bare) charm(g, U, o.h, o.r); }
  g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); return X.c;
}

/* 숫자만: 창 미리보기와 쓰기 칸에 보일 그림 (카드에는 viper.html 의 pgSeg 가 글자색으로 다시 그림) */
function nums(ms, dark, W) {
  var c = D.createElement('canvas'), x = c.getContext('2d'), q = ms.length; c.width = W; c.height = Math.round(W * .2); x.fillStyle = D.documentElement.dataset.room === '1' ? '#2b1d20' : '#f1efe9';
  var L = ms.map(function (m) { return m.n.length * 66 - 8; }), sm = L.reduce(function (a, b) { return a + b; }, 0), sc = Math.min(W * .1 / 92, W * (q > 1 ? .82 : 1) / sm), gp = q > 1 ? (W - sm * sc) / (q - 1) : 0, X = q > 1 ? 0 : (W - sm * sc) / 2;
  ms.forEach(function (m, i) { var d = window.pgSeg(m.n).match(/ d="([^"]*)"/)[1]; x.save(); x.translate(X + 8 * sc, W * .015); x.scale(sc, sc); x.transform(1, 0, Math.tan(-5 * Math.PI / 180), 1, 0, 0); x.fill(new Path2D(d)); x.restore(); x.globalAlpha = .65; x.font = W * .032 + 'px "Noto Serif KR","Nanum Myeongjo",serif'; x.textBaseline = 'top'; x.fillText(m.k || '', X, W * .015 + 92 * sc + W * .025, i < q - 1 ? L[i] * sc + gp - 8 : W - X); x.globalAlpha = 1; X += L[i] * sc + gp; });
  return c;
}
/* ms = [{t,n,k}], zoom = 화면만 크게, dark = 어두운 바탕용, W = 완성 폭 */
function make(ms, zoom, dark, W, who) {
  who = who === 12 ? 12 : 3;
  if (zoom === 2) return nums(ms, dark, W);
  var r_ = mat(.10, .05, 0), w = Math.round(W / (zoom ? .56 : .69)), pic = paint({ who: who, tx: lcd(ms.length > 1 ? { L: ms } : ms[0], who), r: r_, night: dark, fine: 1, h: who === 12 && !zoom ? chain(r_, .10) : null }, w); if (!pic) throw Error('webgl'); var h = pic.height;
  var t = D.createElement('canvas'), x = t.getContext('2d'); t.width = w; t.height = h; x.drawImage(pic, 0, 0); var d = x.getImageData(0, 0, w, h).data, l = w, r = 0, u = h, v = 0;
  for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 20) { if (i < l) l = i; if (i > r) r = i; if (j < u) u = j; if (j > v) v = j; }
  var bw = r - l + 1, bh = v - u + 1, sx = l, sy = u; if (zoom) { if (who === 12) { sx += bw * .072; sy += bh * .11; bw *= .702; bh *= .45; } else { sx += bw * .105; sy += bh * .10; bw *= .81; bh *= .485; } }
  var o = D.createElement('canvas'), y = o.getContext('2d'); o.width = W; o.height = Math.round(W * bh / bw);
  if (zoom) { var q = o.height * (who === 12 ? .1 : .2); y.beginPath(); y.moveTo(q, 0); y.arcTo(W, 0, W, o.height, q); y.arcTo(W, o.height, 0, o.height, q); y.arcTo(0, o.height, 0, 0, q); y.arcTo(0, 0, W, 0, q); y.clip(); }
  y.drawImage(t, sx, sy, bw, bh, 0, 0, W, o.height); return o;
}

/* ---------- 창 ---------- */
var css = '.pgd{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;background:rgba(0,0,0,.62)}.pgd *{box-sizing:border-box}.pgd .bx{--i:#f1efe9;--p:#0c0c0c;--l:#ffffff55;width:100%;max-width:430px;max-height:100%;overflow:auto;padding:16px 18px 18px;background:var(--p);color:var(--i);border:1px solid var(--l);font:14px/1.6 "Pretendard","Noto Sans KR",sans-serif}html[data-room="1"] .pgd .bx{--i:#2b1d20;--p:#fff;--l:#2b1d2044}.pgd b.h{display:block;font-size:17px}.pgd .pv{height:180px;display:flex;align-items:center;justify-content:center;margin:8px 0 10px}.pgd .pv canvas{display:block;max-width:100%;max-height:100%;height:auto;object-fit:contain}.pgd .sz{display:flex;align-items:center;gap:12px;margin:0 0 8px}.pgd .sz span{flex:none}.pgd .sz b{flex:none;width:44px;text-align:right}.pgd .sz input{flex:1;height:34px;padding:0;border:0;accent-color:var(--i);-webkit-appearance:auto;appearance:auto}.pgd .r{display:grid;grid-template-columns:64px 92px 1fr 30px;gap:8px;margin-bottom:6px}.pgd input{width:100%;height:38px;margin:0;padding:0 2px;border:0;border-bottom:1px solid var(--l);border-radius:0;background:none;color:inherit;font:16px "Pretendard","Noto Sans KR",sans-serif;outline:0}.pgd input:focus{border-color:var(--i)}.pgd input::placeholder{color:inherit;opacity:.35}.pgd button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}.pgd button:focus-visible{outline:2px solid var(--i);outline-offset:-2px}.pgd .x{height:38px;line-height:38px;opacity:.6}.pgd .f{display:flex;gap:8px;margin-top:10px}.pgd .f button{flex:1;height:42px;line-height:40px;border:1px solid var(--l)}.pgd .f .on,.pgd .f .ok{background:var(--i);color:var(--p);border-color:var(--i);font-weight:700}.pgd .f .ok{flex:2}.pgd.z2 .r{grid-template-columns:110px 1fr 30px}.pgd.z2 .t,.pgd.z2 .wh{display:none}.pgd .er{min-height:20px;margin:6px 0 0;font-size:12.5px}';
function fromText(ed) { var m = ed.innerText.match(/<ChatLogWidget[\s\S]*?liveLog=["“”]([\s\S]*?)["“”]\s*(?:room|\/>)/i); return m ? m[1].split(/\n+/).map(function (l) { var a = l.trim().match(/^(?:you|me)\|(\d{1,2}:\d{2})\|\s*([0-9][0-9 *#-]*)\s*(?:\(([^)]*)\))?/i); return a && { t: a[1], n: a[2].trim(), k: (a[3] || '').split('/').pop().trim() }; }).filter(Boolean).slice(0, 4) : []; }
function open(ed, put, E) {
  if (!D.getElementById('pgd-css')) { var s = D.createElement('style'); s.id = 'pgd-css'; s.textContent = css; D.head.appendChild(s); }
  var ms = E ? E.m.slice() : fromText(ed), z = E ? E.z : 0, who = E ? E.w === 12 ? 12 : 3 : 0, size = E ? E.s : 0; if (!ms.length) try { var o = JSON.parse(localStorage.getItem('excerpt-pager') || 'null'); if (o) { ms = o.m; z = o.z; } if (o && !who) who = o.w; } catch (e) {} if (!ms.length) ms = [{ t: '22:14', n: '486', k: '사랑해' }, { t: '23:10', n: '0486', k: '영원히 사랑해' }, { t: '23:42', n: '8282', k: '빨리빨리' }];
  if (who !== 12) who = 3;
  var tc = getComputedStyle(D.querySelector('#card .bible,#card .bs-root,#card>*') || D.body).color.match(/[\d.]+/g) || [0, 0, 0], dark = (+tc[0] + +tc[1] + +tc[2]) > 380;
  var w = D.createElement('div'); w.className = 'pgd'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '삐삐 넣기');
  w.innerHTML = '<div class="bx"><b class="h">' + (E ? '삐삐 고치기' : '삐삐 넣기') + '</b><div class="f wh" style="margin-top:8px"><button type="button" data-w="3">3 알테어 삐삐</button><button type="button" data-w="12">12 로잘리 삐삐</button></div><div class="pv"></div><label class="sz"><span>크기</span><input type="range" step="5" aria-label="크기"><b></b></label><div class="ls"></div><div class="f" style="margin-top:4px"><button type="button" class="ad">＋ 숫자 더하기</button></div><div class="f"><button type="button" data-z="0">삐삐 전체</button><button type="button" data-z="1">화면만 크게</button><button type="button" data-z="2">숫자만</button></div>' + (E ? '<div class="f"><button type="button" data-a="up">↑ 위로</button><button type="button" data-a="down">↓ 아래로</button><button type="button" data-a="del">지우기</button></div>' : '') + '<p class="er" role="alert"></p><div class="f" style="margin-top:2px"><button type="button" class="no">' + (E ? '닫기' : '취소') + '</button><button type="button" class="ok">' + (E ? '고치기' : '넣기') + '</button></div></div>';
  var ls = w.querySelector('.ls'), er = w.querySelector('.er'), tm = 0, sl = w.querySelector('.sz input'), last = '';
  var LIM = [[30, 100, 65], [40, 100, 100], [60, 180, 100]];
  function lim(v) { var L = LIM[z]; sl.min = L[0]; sl.max = L[1]; size = Math.max(L[0], Math.min(L[1], v || L[2])); sl.value = size; }
  function sized() { w.querySelector('.sz b').textContent = size + '%'; var c = w.querySelector('.pv canvas'); if (c) c.style.width = z === 2 ? size / 1.8 + '%' : size + '%'; }
  function row(m) { var d = D.createElement('div'); d.className = 'r'; d.innerHTML = '<input class="t" maxlength="5" placeholder="22:14" aria-label="시간" autocomplete="off"><input class="n" maxlength="12" inputmode="tel" placeholder="8282" aria-label="숫자" autocomplete="off"><input class="k" maxlength="40" placeholder="뜻 (빼도 돼요)" aria-label="뜻" autocomplete="off"><button type="button" class="x" aria-label="이 줄 빼기">✕</button>'; ['t', 'n', 'k'].forEach(function (c) { d.querySelector('.' + c).value = m[c] || ''; }); ls.appendChild(d); return d; }
  function read() { var bad = '', out = [].map.call(ls.children, function (d) { var v = {}; ['t', 'n', 'k'].forEach(function (c) { v[c] = d.querySelector('.' + c).value.trim(); }); v.t = v.t.replace(/：/g, ':'); if (!v.t && !v.n && !v.k) return null; if (!/^[0-9*# -]+$/.test(v.n)) bad = v.n ? '숫자 칸에는 숫자만 넣어 주세요' : '숫자 칸이 비었어요'; else if (v.t && !/^\d{1,2}:\d{2}$/.test(v.t)) bad = '시간은 22:14 처럼 적어 주세요'; return v; }).filter(Boolean); return { bad: bad || (out.length ? '' : '숫자를 하나는 넣어 주세요'), m: out }; }
  function pv() { w.classList.toggle('z2', z === 2); [].forEach.call(w.querySelectorAll('[data-z]'), function (b) { b.classList.toggle('on', +b.dataset.z === z); }); [].forEach.call(w.querySelectorAll('[data-w]'), function (b) { var y = +b.dataset.w === who; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); w.querySelector('.ad').parentNode.style.display = ls.children.length > 3 ? 'none' : ''; sized(); var v = read(), key = JSON.stringify([v.m, z, who]); if (v.bad || key === last) return; try { w.querySelector('.pv').replaceChildren(make(v.m, z, dark, 520, who)); last = key; er.textContent = ''; sized(); } catch (e) { er.textContent = '이 기기에서는 삐삐를 그리지 못했어요'; } }
  ms.forEach(row); lim(size); w.addEventListener('input', function (e) { if (e.target === sl) { size = +sl.value; sized(); return; } clearTimeout(tm); tm = setTimeout(pv, 250); });
  w.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { if (e.target === w) w.remove(); return; }
    if (b.className === 'x') { b.parentNode.remove(); if (!ls.children.length) row({}); pv(); } else if (b.className === 'ad') { row({}).querySelector('.n').focus(); pv(); } else if (b.dataset.w) { who = +b.dataset.w; pv(); } else if (b.dataset.z) { if (z !== +b.dataset.z) { z = +b.dataset.z; lim(0); } pv(); } else if (b.dataset.a) { if (b.dataset.a === 'del') { if (!b.dataset.y) { b.dataset.y = 1; b.textContent = '정말 지우기'; return; } w.remove(); } put({ act: b.dataset.a }); } else if (b.className === 'no') w.remove();
    else if (b.className === 'ok') { var v = read(); if (v.bad) { er.textContent = v.bad; return; } var c; try { c = make(v.m, z, dark, 640, who); } catch (x) { er.textContent = '이 기기에서는 삐삐를 그리지 못했어요'; return; } try { localStorage.setItem('excerpt-pager', JSON.stringify({ m: v.m, z: z, w: who })); } catch (x) {} w.remove(); put({ src: c.toDataURL('image/png'), cap: v.m.map(function (m) { return m.k; }).filter(Boolean).join(' · '), z: z, m: v.m, size: size, w: who }); } });
  w.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); w.remove(); } });
  D.body.appendChild(w); pv();
}
window.PGIMG = { make: make, open: open };
})();
