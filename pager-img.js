/* 삐삐 넣기 — 숫자를 적으면 삐삐 그림을 만들어 글에 사진처럼 넣어요. 그림은 개인홈 rq-pager.js 와 같은 모양.
   만드는 법: /home/claude/idea/pager/mkimg.py 가 rq-pager.js 에서 그리는 부분을 가져와 이 파일을 만듦 */
(function () {
var D = document;
var SG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function lcd(m) {
  var c = D.createElement('canvas'), x = c.getContext('2d'); c.width = 1800; c.height = 512; x.fillStyle = '#000'; x.fillRect(0, 0, 1800, 512); x.globalCompositeOperation = 'lighter';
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

var G = null;
function gl() {
  if (G) return G; var c = D.createElement('canvas'), g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) throw Error('webgl');
  var P = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(P, o); });
  g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(function (p) { g.texParameteri(g.TEXTURE_2D, p[0], p[1]); });
  c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G = null; }); return G = { c: c, g: g, u: function (k) { return g.getUniformLocation(P, k); } };
}
/* 숫자만: 창 미리보기와 쓰기 칸에 보일 그림 (카드에는 viper.html 의 pgSeg 가 글자색으로 다시 그림) */
function nums(ms, dark, W) {
  var c = D.createElement('canvas'), x = c.getContext('2d'), q = ms.length; c.width = W; c.height = Math.round(W * .2); x.fillStyle = D.documentElement.dataset.room === '1' ? '#2b1d20' : '#f1efe9';
  var L = ms.map(function (m) { return m.n.length * 66 - 8; }), sm = L.reduce(function (a, b) { return a + b; }, 0), sc = Math.min(W * .1 / 92, W * (q > 1 ? .82 : 1) / sm), gp = q > 1 ? (W - sm * sc) / (q - 1) : 0, X = q > 1 ? 0 : (W - sm * sc) / 2;
  ms.forEach(function (m, i) { var d = window.pgSeg(m.n).match(/ d="([^"]*)"/)[1]; x.save(); x.translate(X + 8 * sc, W * .015); x.scale(sc, sc); x.transform(1, 0, Math.tan(-5 * Math.PI / 180), 1, 0, 0); x.fill(new Path2D(d)); x.restore(); x.globalAlpha = .65; x.font = W * .032 + 'px "Noto Serif KR","Nanum Myeongjo",serif'; x.textBaseline = 'top'; x.fillText(m.k || '', X, W * .015 + 92 * sc + W * .025, i < q - 1 ? L[i] * sc + gp - 8 : W - X); x.globalAlpha = 1; X += L[i] * sc + gp; });
  return c;
}
/* ms = [{t,n,k}], zoom = 화면만 크게, dark = 어두운 바탕용, W = 완성 폭 */
function make(ms, zoom, dark, W) {
  if (zoom === 2) return nums(ms, dark, W);
  var X = gl(), g = X.g, w = Math.round(W / (zoom ? .56 : .69)), h = Math.round(w * 208 / 290), a = -.10, b = -.05, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  X.c.width = w; X.c.height = h; g.viewport(0, 0, w, h); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, lcd(ms.length > 1 ? { L: ms } : ms[0]));
  g.uniformMatrix3fv(X.u('M'), false, new Float32Array([ca, 0, -sa, sa * sb, cb, ca * sb, sa * cb, -sb, ca * cb])); g.uniform1f(X.u('A'), 2); g.uniform1f(X.u('N'), dark ? 1 : 0); g.uniform2f(X.u('R'), w, h);
  g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3);
  var t = D.createElement('canvas'), x = t.getContext('2d'); t.width = w; t.height = h; x.drawImage(X.c, 0, 0); var d = x.getImageData(0, 0, w, h).data, l = w, r = 0, u = h, v = 0;
  for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 20) { if (i < l) l = i; if (i > r) r = i; if (j < u) u = j; if (j > v) v = j; }
  var bw = r - l + 1, bh = v - u + 1, sx = l, sy = u; if (zoom) { sx += bw * .105; sy += bh * .10; bw *= .81; bh *= .485; }
  var o = D.createElement('canvas'), y = o.getContext('2d'); o.width = W; o.height = Math.round(W * bh / bw);
  if (zoom) { var q = o.height * .2; y.beginPath(); y.moveTo(q, 0); y.arcTo(W, 0, W, o.height, q); y.arcTo(W, o.height, 0, o.height, q); y.arcTo(0, o.height, 0, 0, q); y.arcTo(0, 0, W, 0, q); y.clip(); }
  y.drawImage(t, sx, sy, bw, bh, 0, 0, W, o.height); return o;
}

/* ---------- 창 ---------- */
var css = '.pgd{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;background:rgba(0,0,0,.62)}.pgd *{box-sizing:border-box}.pgd .bx{--i:#f1efe9;--p:#0c0c0c;--l:#ffffff55;width:100%;max-width:430px;max-height:100%;overflow:auto;padding:16px 18px 18px;background:var(--p);color:var(--i);border:1px solid var(--l);font:14px/1.6 "Pretendard","Noto Sans KR",sans-serif}html[data-room="1"] .pgd .bx{--i:#2b1d20;--p:#fff;--l:#2b1d2044}.pgd b.h{display:block;font-size:17px}.pgd .pv{height:170px;display:flex;align-items:center;justify-content:center;margin:8px 0 10px}.pgd .pv canvas{display:block;max-width:100%;max-height:100%;height:auto;object-fit:contain}.pgd .sz{display:flex;align-items:center;gap:12px;margin:0 0 8px}.pgd .sz span{flex:none}.pgd .sz b{flex:none;width:44px;text-align:right}.pgd .sz input{flex:1;height:34px;padding:0;border:0;accent-color:var(--i);-webkit-appearance:auto;appearance:auto}.pgd .r{display:grid;grid-template-columns:64px 92px 1fr 30px;gap:8px;margin-bottom:6px}.pgd input{width:100%;height:38px;margin:0;padding:0 2px;border:0;border-bottom:1px solid var(--l);border-radius:0;background:none;color:inherit;font:16px "Pretendard","Noto Sans KR",sans-serif;outline:0}.pgd input:focus{border-color:var(--i)}.pgd input::placeholder{color:inherit;opacity:.35}.pgd button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}.pgd button:focus-visible{outline:2px solid var(--i);outline-offset:-2px}.pgd .x{height:38px;line-height:38px;opacity:.6}.pgd .f{display:flex;gap:8px;margin-top:10px}.pgd .f button{flex:1;height:42px;line-height:40px;border:1px solid var(--l)}.pgd .f .on,.pgd .f .ok{background:var(--i);color:var(--p);border-color:var(--i);font-weight:700}.pgd .f .ok{flex:2}.pgd.z2 .r{grid-template-columns:110px 1fr 30px}.pgd.z2 .t{display:none}.pgd .er{min-height:20px;margin:6px 0 0;font-size:12.5px}';
function fromText(ed) { var m = ed.innerText.match(/<ChatLogWidget[\s\S]*?liveLog=["“”]([\s\S]*?)["“”]\s*(?:room|\/>)/i); return m ? m[1].split(/\n+/).map(function (l) { var a = l.trim().match(/^(?:you|me)\|(\d{1,2}:\d{2})\|\s*([0-9][0-9 *#-]*)\s*(?:\(([^)]*)\))?/i); return a && { t: a[1], n: a[2].trim(), k: (a[3] || '').split('/').pop().trim() }; }).filter(Boolean).slice(0, 4) : []; }
function open(ed, put, E) {
  if (!D.getElementById('pgd-css')) { var s = D.createElement('style'); s.id = 'pgd-css'; s.textContent = css; D.head.appendChild(s); }
  var ms = E ? E.m.slice() : fromText(ed), z = E ? E.z : 0, size = E ? E.s : 0; if (!ms.length) try { var o = JSON.parse(localStorage.getItem('excerpt-pager') || 'null'); if (o) { ms = o.m; z = o.z; } } catch (e) {} if (!ms.length) ms = [{ t: '22:14', n: '486', k: '사랑해' }, { t: '23:10', n: '0486', k: '영원히 사랑해' }, { t: '23:42', n: '8282', k: '빨리빨리' }];
  var tc = getComputedStyle(D.querySelector('#card .bible,#card .bs-root,#card>*') || D.body).color.match(/[\d.]+/g) || [0, 0, 0], dark = (+tc[0] + +tc[1] + +tc[2]) > 380;
  var w = D.createElement('div'); w.className = 'pgd'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '삐삐 넣기');
  w.innerHTML = '<div class="bx"><b class="h">' + (E ? '삐삐 고치기' : '삐삐 넣기') + '</b><div class="pv"></div><label class="sz"><span>크기</span><input type="range" step="5" aria-label="크기"><b></b></label><div class="ls"></div><div class="f" style="margin-top:4px"><button type="button" class="ad">＋ 숫자 더하기</button></div><div class="f"><button type="button" data-z="0">삐삐 전체</button><button type="button" data-z="1">화면만 크게</button><button type="button" data-z="2">숫자만</button></div>' + (E ? '<div class="f"><button type="button" data-a="up">↑ 위로</button><button type="button" data-a="down">↓ 아래로</button><button type="button" data-a="del">지우기</button></div>' : '') + '<p class="er" role="alert"></p><div class="f" style="margin-top:2px"><button type="button" class="no">' + (E ? '닫기' : '취소') + '</button><button type="button" class="ok">' + (E ? '고치기' : '넣기') + '</button></div></div>';
  var ls = w.querySelector('.ls'), er = w.querySelector('.er'), tm = 0, sl = w.querySelector('.sz input'), last = '';
  var LIM = [[30, 100, 65], [40, 100, 100], [60, 180, 100]];
  function lim(v) { var L = LIM[z]; sl.min = L[0]; sl.max = L[1]; size = Math.max(L[0], Math.min(L[1], v || L[2])); sl.value = size; }
  function sized() { w.querySelector('.sz b').textContent = size + '%'; var c = w.querySelector('.pv canvas'); if (c) c.style.width = z === 2 ? size / 1.8 + '%' : size + '%'; }
  function row(m) { var d = D.createElement('div'); d.className = 'r'; d.innerHTML = '<input class="t" maxlength="5" placeholder="22:14" aria-label="시간" autocomplete="off"><input class="n" maxlength="12" inputmode="tel" placeholder="8282" aria-label="숫자" autocomplete="off"><input class="k" maxlength="40" placeholder="뜻 (빼도 돼요)" aria-label="뜻" autocomplete="off"><button type="button" class="x" aria-label="이 줄 빼기">✕</button>'; ['t', 'n', 'k'].forEach(function (c) { d.querySelector('.' + c).value = m[c] || ''; }); ls.appendChild(d); return d; }
  function read() { var bad = '', out = [].map.call(ls.children, function (d) { var v = {}; ['t', 'n', 'k'].forEach(function (c) { v[c] = d.querySelector('.' + c).value.trim(); }); v.t = v.t.replace(/：/g, ':'); if (!v.t && !v.n && !v.k) return null; if (!/^[0-9*# -]+$/.test(v.n)) bad = v.n ? '숫자 칸에는 숫자만 넣어 주세요' : '숫자 칸이 비었어요'; else if (v.t && !/^\d{1,2}:\d{2}$/.test(v.t)) bad = '시간은 22:14 처럼 적어 주세요'; return v; }).filter(Boolean); return { bad: bad || (out.length ? '' : '숫자를 하나는 넣어 주세요'), m: out }; }
  function pv() { w.classList.toggle('z2', z === 2); [].forEach.call(w.querySelectorAll('[data-z]'), function (b) { b.classList.toggle('on', +b.dataset.z === z); }); w.querySelector('.ad').parentNode.style.display = ls.children.length > 3 ? 'none' : ''; sized(); var v = read(), key = JSON.stringify([v.m, z]); if (v.bad || key === last) return; try { w.querySelector('.pv').replaceChildren(make(v.m, z, dark, 520)); last = key; er.textContent = ''; sized(); } catch (e) { er.textContent = '이 기기에서는 삐삐를 그리지 못했어요'; } }
  ms.forEach(row); lim(size); w.addEventListener('input', function (e) { if (e.target === sl) { size = +sl.value; sized(); return; } clearTimeout(tm); tm = setTimeout(pv, 250); });
  w.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { if (e.target === w) w.remove(); return; }
    if (b.className === 'x') { b.parentNode.remove(); if (!ls.children.length) row({}); pv(); } else if (b.className === 'ad') { row({}).querySelector('.n').focus(); pv(); } else if (b.dataset.z) { if (z !== +b.dataset.z) { z = +b.dataset.z; lim(0); } pv(); } else if (b.dataset.a) { if (b.dataset.a === 'del') { if (!b.dataset.y) { b.dataset.y = 1; b.textContent = '정말 지우기'; return; } w.remove(); } put({ act: b.dataset.a }); } else if (b.className === 'no') w.remove();
    else if (b.className === 'ok') { var v = read(); if (v.bad) { er.textContent = v.bad; return; } var c; try { c = make(v.m, z, dark, 640); } catch (x) { er.textContent = '이 기기에서는 삐삐를 그리지 못했어요'; return; } try { localStorage.setItem('excerpt-pager', JSON.stringify({ m: v.m, z: z })); } catch (x) {} w.remove(); put({ src: c.toDataURL('image/png'), cap: v.m.map(function (m) { return m.k; }).filter(Boolean).join(' · '), z: z, m: v.m, size: size }); } });
  w.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); w.remove(); } });
  D.body.appendChild(w); pv();
}
window.PGIMG = { make: make, open: open };
})();
