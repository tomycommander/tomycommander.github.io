/* 絶対常数 · 방명록 "수납" 줄 + 진료비 영수증(배너) 창
   배너 목록은 banners/list.js 에서 읽어요. */
(function () {
  if (window.__lhReceipt) return; window.__lhReceipt = 1;
  var BASE = 'https://tomycommander.github.io/';
  var R = '#e2364a';

  function abs(u) { return /^https?:/.test(u) ? u : BASE + String(u).replace(/^\.?\//, ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var css = ''
    + '.lhr-row{cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.lhr-row dd a{display:inline-flex;align-items:center;gap:8px;color:inherit!important;text-decoration:none!important;font-weight:900}'
    + '.lhr-row dd a i{font-style:normal;color:' + R + '}'
    + '.lhr-dim{position:fixed;inset:0;z-index:10000;background:rgba(17,17,17,.55);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(14px + env(safe-area-inset-top)) 12px calc(40px + env(safe-area-inset-bottom));opacity:0;transition:opacity .25s}'
    + '.lhr-dim.on{opacity:1}'
    + '.lhr-wrap{position:relative;max-width:640px;margin:0 auto;padding-top:46px}'
    + '.lhr-slot{position:relative;z-index:2;height:22px;margin:0 -6px;background:#111;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,.35)}'
    + '.lhr-slot:after{content:"";position:absolute;left:14px;right:14px;top:9px;height:4px;border-radius:4px;background:#000}'
    + '.lhr-slot i{position:absolute;right:12px;top:7px;width:8px;height:8px;border-radius:50%;background:' + R + ';box-shadow:0 0 6px ' + R + '}'
    + '.lhr-cut{position:relative;z-index:1;margin-top:-11px;overflow:hidden}'
    + '.lhr-x{position:absolute;z-index:3;right:-2px;top:0;width:34px;height:34px;border-radius:50%;border:2px solid #fff;background:#111;color:#fff;font:900 16px/30px sans-serif;text-align:center;cursor:pointer;padding:0}'
    + '.lhr-rc{position:relative;background:#fff;color:#111;padding:26px 18px 30px;font-family:"Noto Sans KR","Apple SD Gothic Neo",sans-serif;transform:translateY(-100%);transition:transform 1.1s steps(18,end);'
    + '-webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 9px) no-repeat,radial-gradient(circle 6px at 8px 0,transparent 5.5px,#000 6px) bottom/16px 9px repeat-x;'
    + 'mask:linear-gradient(#000,#000) top/100% calc(100% - 9px) no-repeat,radial-gradient(circle 6px at 8px 0,transparent 5.5px,#000 6px) bottom/16px 9px repeat-x}'
    + '.lhr-dim.on .lhr-rc{transform:none}'
    + '.lhr-rc *{box-sizing:border-box}'
    + '.lhr-lg{display:flex;justify-content:center;margin-bottom:8px}'
    + '.lhr-lg span{width:36px;height:36px;border-radius:10px;background:' + R + ';display:flex;align-items:center;justify-content:center}'
    + '.lhr-lg svg{width:21px;height:23px}'
    + '.lhr-t{text-align:center;font-size:16px;font-weight:900;letter-spacing:1px;margin:0}'
    + '.lhr-t small{display:block;font-size:9.5px;color:#999;letter-spacing:3px;font-weight:700;margin-top:3px}'
    + '.lhr-stamp{position:absolute;right:14px;top:18px;width:58px;height:58px;border:2.5px solid ' + R + ';border-radius:50%;color:' + R + ';display:flex;align-items:center;justify-content:center;text-align:center;font:900 11px/1.15 "Noto Sans KR",sans-serif;transform:rotate(12deg);opacity:.85;pointer-events:none}'
    + '.lhr-info{width:100%;border-collapse:collapse;margin-top:14px;font-size:11px;table-layout:fixed}'
    + '.lhr-info td{border:1.2px solid #111;padding:6px 7px;word-break:keep-all}'
    + '.lhr-info td.h{background:#fbe5e8;color:' + R + ';font-weight:900;width:58px}'
    + '.lhr-cap{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 6px;font-size:13.5px;font-weight:900}'
    + '.lhr-cap span{font:700 10px ui-monospace,Menlo,monospace;color:#999}'
    + '.lhr-tb{width:100%;border-collapse:collapse;font-size:11.5px}'
    + '.lhr-tb th{background:#111;color:#fff;font-weight:900;padding:6px 7px;text-align:left}'
    + '.lhr-tb th:last-child{text-align:right}'
    + '.lhr-tb td{border-bottom:1px dashed #bbb;padding:8px 7px;vertical-align:middle}'
    + '.lhr-tb .tn{font:900 12px ui-monospace,Menlo,monospace;color:' + R + ';width:42px}'
    + '.lhr-tb .rt{text-align:right;white-space:nowrap;color:#999;font-weight:700}'
    + '.lhr-tb .rt a{color:' + R + '!important;font-weight:900;text-decoration:none!important}'
    + '.lhr-tb .bn td{padding:6px 0 12px;border-bottom:1.5px solid #111}'
    + '.lhr-tb .bn img{display:block;width:100%;height:auto}'
    + '.lhr-tb .bn img.tall{width:auto;max-width:100%;max-height:440px;margin:0 auto}'
    + '.lhr-acts .lhr-del{all:unset;margin-right:auto;color:#999;font:700 11.5px "Noto Sans KR",sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.lhr-acts .lhr-del.sure{color:' + R + '}'
    + '.lhr-pk{all:unset;box-sizing:border-box;display:flex;align-items:center;width:100%;height:50px;padding:0 16px;border:2px solid #111;border-radius:14px;background:#fff;color:#111;font:900 14px "Noto Sans KR",sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}.lhr-pk.r{background:' + R + ';border-color:' + R + ';color:#fff;justify-content:center;gap:8px}.lhr-pk small{margin-left:auto;font-size:11.5px;font-weight:800;color:' + R + '}'
    + '.lhr-op{border:2px solid #111;border-radius:14px;overflow:hidden}.lhr-op button{all:unset;box-sizing:border-box;display:flex;align-items:center;width:100%;color:#111;font:800 13.5px "Noto Sans KR",sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}.lhr-op .hd{justify-content:space-between;background:#111;color:#fff;font-weight:900;font-size:13px;padding:11px 16px}.lhr-op .hd svg{transform:rotate(180deg)}.lhr-op .o{gap:14px;min-height:44px;padding:9px 16px;border-top:1px dashed #bbb}.lhr-op .o:nth-child(2){border-top:0}.lhr-op .o.on{color:' + R + '}.lhr-op i{display:block;width:78px;flex:none}.lhr-op u{display:block;box-sizing:border-box;border:2px solid ' + R + ';border-radius:3px;background:#fbe4e8}.lhr-op .o span{margin-left:auto;color:#999;font-size:11.5px}'
    + '.lhr-pk:focus-visible,.lhr-op button:focus-visible{outline:2px solid ' + R + ';outline-offset:2px}'
    + '.lhr-tb .bn a{display:block;-webkit-tap-highlight-color:transparent}'
    + '.lhr-acts{display:flex;gap:12px;align-items:center;justify-content:flex-end;margin-top:10px}'
    + '.lhr-acts button{font:900 12px "Noto Sans KR",sans-serif;border:2px solid #111;border-radius:99px;padding:7px 14px;background:#fff;color:#111;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.lhr-acts button.r{background:' + R + ';border-color:' + R + ';color:#fff}'
    + '.lhr-acts button.ok{background:#111;border-color:#111;color:#fff}'
    + '.lhr-add{display:block;width:100%;margin-top:10px;padding:11px;border:2px dashed #111;border-radius:12px;background:#fff;color:#111;font:900 13px "Noto Sans KR",sans-serif;cursor:pointer}'
    + '.lhr-del{border:0;background:none;padding:6px 0 0;color:#999;font:700 11.5px "Noto Sans KR",sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;float:right}.lhr-del.sure{color:' + R + ';font-weight:900}'
    + '.lhr-f{margin-top:10px;border:2px solid #111;border-radius:14px;padding:14px;text-align:left}.lhr-f label{display:block;font-size:11.5px;font-weight:900;margin:10px 0 4px}.lhr-f label:first-child{margin-top:0}'
    + '.lhr-f input[type=text],.lhr-f input[type=url]{width:100%;height:42px;padding:0 12px;border:2px solid #111;border-radius:10px;background:#fff;color:#111;font:500 16px "Noto Sans KR",sans-serif}'
    + '.lhr-pick{display:flex;align-items:center;justify-content:center;width:100%;min-height:84px;border:2px dashed #bbb;border-radius:10px;color:#888;font-size:12.5px;font-weight:700;cursor:pointer;overflow:hidden;position:relative}.lhr-pick img{display:block;width:100%;height:auto}.lhr-pick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}'
    + '.lhr-nm{position:relative}.lhr-f .lhr-nm input{padding-right:38px!important}.lhr-nm i{position:absolute;right:13px;top:0;height:42px;display:flex;align-items:center;font:700 12px "Noto Sans KR",sans-serif;color:#999}'
    + '.lhr-tl{display:flex;align-items:center;gap:6px;flex:none}.lhr-acts .lhr-tl{margin-right:auto}.lhr-tl .lhr-del{margin:0 0 0 4px!important}.lhr-acts .lhr-mv,.lhr-mv{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border:2px solid #111;border-radius:50%;color:#111;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.lhr-acts .lhr-mv:disabled,.lhr-mv:disabled{border-color:#ddd;color:#ccc;cursor:default}'
    + 'body:has(>.lhr-dim) #lhFab{display:none!important}'
    + '.lhr-pt{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:10px;margin-top:7px;font-size:11px;font-weight:700;color:#111}.lhr-pt span{text-align:right;word-break:break-word}.lhr-pt i{margin-right:7px;font-style:normal;font-weight:900;color:' + R + '}.lhr-pt em{font-style:normal;color:#999;font-weight:500;margin-left:3px}.lhr-pt .lhr-del{float:none;padding:0;flex:none}'
    + '.lhr-f .m{min-height:16px;margin:8px 0 0;font-size:11.5px;font-weight:700;color:' + R + '}'
    + '.lhr-empty td{text-align:center;color:#999;font-weight:700;padding:14px 0!important}'
    + '.lhr-sum{margin-top:16px;border:2px solid #111}'
    + '.lhr-sum div{display:flex;justify-content:space-between;padding:7px 10px;font-size:11.5px;font-weight:700;border-bottom:1px solid #111}'
    + '.lhr-sum div:last-child{border:none;background:' + R + ';color:#fff;font-size:14px;font-weight:900}'
    + '.lhr-bar{height:36px;margin:16px 10px 4px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 13px)}'
    + '.lhr-bc{text-align:center;font:400 9.5px ui-monospace,Menlo,monospace;letter-spacing:4px;color:#777}'
    + '.lhr-note{font-size:10px;color:#999;margin:10px 0 0;line-height:1.6}'
    + '@media(min-width:700px){.lhr-rc{padding:34px 30px 36px}.lhr-t{font-size:20px}.lhr-info,.lhr-tb{font-size:13px}.lhr-cap{font-size:15px}}'
    + '@media(prefers-reduced-motion:reduce){.lhr-rc{transition:none}}';

  var TOOTH = '<svg viewBox="0 0 22 24"><path d="M3 3c2-2 5-1 8 0 3-1 6-2 8 0 2 3 0 8-1 11-1 4-1 8-3 8s-2-6-4-6-2 6-4 6-2-4-3-8C3 11 1 6 3 3z" fill="#fff"/></svg>';

  function addStyle() {
    if (document.getElementById('lhrCss')) return;
    var st = document.createElement('style'); st.id = 'lhrCss'; st.textContent = css; document.head.appendChild(st);
  }

  var listP = null;
  function loadList() {
    if (listP) return listP;
    listP = new Promise(function (ok) {
      if (window.MY_BANNERS) return ok();
      var s = document.createElement('script');
      s.src = BASE + 'banners/list.js?v=' + Math.floor(Date.now() / 60000);
      s.onload = function () { ok(); }; s.onerror = function () { ok(); };
      document.head.appendChild(s);
    });
    return listP;
  }

  /* 관리자가 폰에서 추가한 배너 (Supabase) */
  function LHx() { return window.LH && window.LH.call ? window.LH : null; }
  function admin() { var L = LHx(); return !!(L && L.isAdmin()); }
  var DB = { my: [], friend: [] };
  function loadDb() {
    var L = LHx(); if (!L) return Promise.resolve();
    return Promise.race([L.call('/rest/v1/banners?select=*&order=sort.asc.nullslast,id.asc').then(function (v) {
      DB = { my: [], friend: [] }; (v || []).forEach(function (b) { if (DB[b.kind]) DB[b.kind].push(b); });
    }), new Promise(function (ok) { setTimeout(ok, 5000); })]).catch(function () {});
  }
  function addBtn(kind) { return admin() ? '<button type="button" class="lhr-add" data-add="' + kind + '">＋ ' + (kind === 'my' ? '내 배너' : '환자') + ' 추가</button>' : ''; }
  /* 관리자: 위·아래로 옮기기 + 지우기. 내 배너는 같은 크기끼리 옮겨요 */
  function peers(b) { return (DB[b.kind] || []).filter(function (x) { return b.kind === 'friend' || key(x) === key(b); }); }
  function delBtn(b) {
    if (!admin() || !b.id) return '';
    var g = peers(b), n = g.indexOf(b), ar = function (d, off) { return '<button type="button" class="lhr-mv" data-mv="' + b.id + '" data-d="' + d + '" aria-label="' + (d < 0 ? '위로' : '아래로') + '"' + (off ? ' disabled' : '') + '><svg viewBox="0 0 12 12" width="12" height="12"><path d="' + (d < 0 ? 'M2 8l4-4 4 4' : 'M2 4l4 4 4-4') + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'; };
    return '<div class="lhr-tl">' + (g.length > 1 ? ar(-1, n === 0) + ar(1, n === g.length - 1) : '') + '<button type="button" class="lhr-del lhr-ed" data-ed="' + b.id + '">고치기</button><button type="button" class="lhr-del" data-del="' + b.id + '">지우기</button></div>';
  }
  /* 메타데이터 지우기: 그림만 새로 그려서 저장 (촬영 정보·위치·AI 프롬프트·투명층에 숨긴 정보까지 사라짐). 움직이는 그림은 멈추니까 그대로 둠 */
  function clean(file) {
    return file.slice(0, 64).arrayBuffer().then(function (a) { return String.fromCharCode.apply(null, new Uint8Array(a)); }).then(function (hd) {
      if (/^GIF8/.test(hd) || (/^RIFF/.test(hd) && /ANIM/.test(hd))) return file;
      return new Promise(function (ok, no) {
        var im = new Image(), u = URL.createObjectURL(file);
        im.onerror = function () { URL.revokeObjectURL(u); no(new Error('img')); };
        im.onload = function () {
          try {
            var s = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'), g = c.getContext('2d'), see = false;
            c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
            if (!/^\xff\xd8/.test(hd)) { var d = g.getImageData(0, 0, c.width, c.height), p = d.data, i; for (i = 3; i < p.length; i += 4) { if (p[i] < 250) see = true; else p[i] = 255; } if (see) for (i = 0; i < p.length; i++) if (i % 4 < 3) p[i] &= 254; g.putImageData(d, 0, 0); }
            if (!see) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
            c.toBlob(function (b) { if (b) ok(new File([b], see ? 'b.png' : 'b.jpg', { type: b.type })); else no(new Error('blob')); }, see ? 'image/png' : 'image/jpeg', 0.94);
          } catch (e) { no(e); }
        };
        im.src = u;
      });
    });
  }

  /* b 가 있으면 이미 붙인 배너 고치기 (사진은 새로 안 고르면 그대로) */
  function openForm(btn, redo, b) {
    var kind = b ? b.kind : btn.getAttribute('data-add'), host = b ? btn.closest('.lhr-pt,.lhr-acts') || btn : btn, fr = kind === 'friend', f = document.createElement('div'), file = null, size = null, busy = false;
    f.className = 'lhr-f';
    f.innerHTML = '<label>배너 이미지</label><div class="lhr-pick">' + (b ? '<img alt="" src="' + esc(abs(b.img)) + '">' : '<span>눌러서 사진 고르기</span>') + '<input type="file" accept="image/*"></div>'
      + '<label>' + (fr ? '친구 이름' : '배너 이름') + '</label><div class="lhr-nm"><input type="text" class="n" maxlength="60" aria-label="이름"' + ' value="' + esc(b ? b.name : fr ? '' : '絶対常数') + '"' + '>' + (fr ? '<i>님</i>' : '') + '</div>'
      + (fr ? '<label>친구 블로그 주소</label><input type="url" class="l" placeholder="예: friend.tistory.com" autocapitalize="off" autocorrect="off" value="' + esc(b ? b.link : '') + '">' : '')
      + '<p class="m"></p><div class="lhr-acts"><button type="button" class="no">취소</button><button type="button" class="r go">' + (b ? '저장' : '붙이기') + '</button></div>';
    host.style.display = 'none'; host.after(f); if (b) f.insertAdjacentHTML('afterbegin', '<p style="margin:0;font-weight:900">배너 고치기</p>');
    var q = function (x) { return f.querySelector(x); }, msg = q('.m');
    q('input[type=file]').onchange = function () {
      var x = this.files && this.files[0]; if (!x) return; msg.textContent = '';
      var u = URL.createObjectURL(x), im = new Image();
      im.onload = function () {
        if (!fr && im.naturalWidth <= im.naturalHeight) { msg.textContent = '내 배너는 가로로 긴 이미지만 돼요. 예: 2000×900, 2000×400'; return; }
        file = x; size = [im.naturalWidth, im.naturalHeight]; var old = q('.lhr-pick span,.lhr-pick img'); im.alt = ''; old.replaceWith(im); };
      im.onerror = function () { msg.textContent = '이 사진은 열 수 없어요. 다른 사진으로 골라 주세요.'; }; im.src = u;
    };
    q('.no').onclick = function () { if (busy) return; f.remove(); host.style.display = ''; };
    q('.go').onclick = function () {
      if (busy) return; var nm = q('.n').value.trim(), lk = fr ? q('.l').value.trim() : 'https://viper.kr';
      if (!file && !b) { msg.textContent = '배너 이미지를 골라 주세요.'; return; }
      if (!nm) { msg.textContent = '이름을 적어 주세요.'; return; }
      if (!/^https?:\/\//i.test(lk)) lk = 'https://' + lk;
      try { if (!/\./.test(new URL(lk).hostname) || /\s/.test(lk)) throw 0; } catch (e) { msg.textContent = '주소를 다시 봐 주세요. 예: friend.tistory.com'; return; }
      busy = true; msg.textContent = b ? '저장하는 중…' : '붙이는 중…'; var L = LHx();
      (!file ? Promise.resolve(null) : clean(file).then(function (f2) { return L.upload(f2, 2400, true); }).then(function (url) {
        return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok([url, im.naturalWidth, im.naturalHeight]); }; im.onerror = function () { ok([url, size[0], size[1]]); }; im.src = url; });
      })).then(function (a) {
        if (b) {
          var up = { name: nm }; if (fr) up.link = lk; if (a) { up.img = a[0]; up.w = a[1]; up.h = a[2]; }
          return L.call('/rest/v1/banners?id=eq.' + b.id, { method: 'PATCH', prefer: 'return=representation', body: up }).then(function (v) { if (!v || !v.length) throw new Error('none'); if (!fr && a) { cat = a[1] + '×' + a[2]; szOpen = false; } });
        }
        return L.call('/rest/v1/banners', { method: 'POST', prefer: 'return=minimal', body: { kind: kind, name: nm, link: lk, img: a[0], w: a[1], h: a[2] } }).then(function () { if (!fr) { cat = a[1] + '×' + a[2]; szOpen = false; } });
      }).then(function () { return redo(); }).catch(function () { busy = false; msg.textContent = admin() ? '저장하지 못했어요. 잠시 후 다시 해 주세요.' : '로그인이 풀렸어요. 다시 로그인하고 붙여 주세요.'; });
    };
  }

  function copy(text, btn, label) {
    function ok() { btn.textContent = '복사 완료 ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = label; btn.classList.remove('ok'); }, 1600); }
    function old() {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(t); t.focus(); t.select(); try { t.setSelectionRange(0, text.length); } catch (e) {}
      var done = false; try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t);
      if (done) ok(); else window.prompt('길게 눌러서 복사해 주세요', text);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, old); else old();
  }

  var cat = null, szOpen = false; /* 고른 사이즈 · 사이즈 목록 펼침 */
  function key(b) { return b.w && b.h ? b.w + '×' + b.h : '기타'; }
  /* 배너마다 병명을 랜덤으로 (영수증을 새로 열 때마다 바뀜) */
  var DX = ['사랑니', '상사병', '심쿵', '과몰입', '짝사랑', '두근거림', '설탕 중독', '귀여움 과다', '고양이 부족', '보고 싶음', '덕통사고', '질투', '불면', '입덕 초기', '애정 과다', '콩깍지', '중증 콩깍지', '첫눈에 반함', '사랑의 열병', '심박수 초과', '얼굴 빨개짐', '손잡고 싶음', '안아줘 증후군', '칭찬 부족', '당 부족', '카페인 중독', '밤샘 후유증', '이불 밖 위험', '잠투정', '꾀병', '엄살', '치과 공포증', '주사 공포증', '간호사 의존증', '퇴원 거부', '최애 앓이', '덕질 과로', '현실 도피', '집에 가고 싶음', '멍때림', '망상 과다', '쓰담쓰담 결핍', '혼자 못 잠', '사탕 몰래 먹음'], dxM = {}, dxP = [];
  function dx(b) { var k = b.img; if (!dxM[k]) { if (!dxP.length) dxP = DX.slice(); dxM[k] = dxP.splice(Math.floor(Math.random() * dxP.length), 1)[0]; } return dxM[k]; }
  function wh(b) { return b.w && b.h ? ' width="' + (+b.w) + '" height="' + (+b.h) + '"' : ''; } /* 자리 미리 잡기 */
  function tall(b) { return b.w && b.h && b.w / b.h < 1.15 ? ' class="tall"' : small(b); }
  function small(b) { return b.w && b.w <= 300 ? ' style="width:' + (+b.w) + 'px;max-width:100%;margin:0 auto"' : ''; } /* 200×40 같은 작은 배너는 안 늘리고 원래 크기로 */

  function build() {
    var my = (window.MY_BANNERS || []).concat(DB.my), fr = (window.FRIEND_BANNERS || []).concat(DB.friend);
    var d = new Date(), ds = d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
    var h = '<div class="lhr-stamp">LOVE<br>치과<br>수납</div>'
      + '<div class="lhr-lg"><span>' + TOOTH + '</span></div>'
      + '<p class="lhr-t">진료비 계산서 · 영수증<small>LOVE DENTAL CLINIC</small></p>'
      + '<table class="lhr-info"><tr><td class="h">환자명</td><td>絶対常数</td><td class="h">등록번호</td><td>0413</td></tr>'
      + '<tr><td class="h">진료과</td><td>구강외과</td><td class="h">담당</td><td>Minajin</td></tr>'
      + '<tr><td class="h">발행일</td><td colspan="3">' + ds + '</td></tr></table>';

    var HD = '<table class="lhr-tb"><tr><th>치아</th><th>항목</th><th>크기</th></tr>';
    h += '<div class="lhr-cap">✚ 내 배너 <span>사랑니 발치</span></div>' + HD;
    if (!my.length) h += '<tr class="lhr-empty"><td colspan="3">— 준비 중 —</td></tr>';
    var T = [38, 48, 28, 18, 37, 47, 27, 17];
    /* 사이즈를 먼저 고르면 그 사이즈 배너만 나와요 (사이즈가 하나뿐이면 바로) */
    var sizes = [], cnt = {}, mw = 1; my.forEach(function (b) { var k = key(b); if (!cnt[k]) { cnt[k] = 0; sizes.push(k); } cnt[k]++; if (b.w > mw) mw = +b.w; });
    if (sizes.indexOf(cat) < 0) cat = null; if (sizes.length === 1) cat = sizes[0];
    var hide = sizes.length > 1 && (szOpen || !cat);
    if (sizes.length > 1) {
      var AR = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5l4.5 4.5L11.5 5"/></svg>', pk;
      if (szOpen) pk = '<div class="lhr-op"><button type="button" class="hd" data-szo aria-expanded="true">어떤 사이즈로 드릴까요?' + AR + '</button>' + sizes.map(function (k) { var a = k.split('×'), w = Math.max(8, Math.round(78 * a[0] / mw)); return '<button type="button" class="o' + (k === cat ? ' on' : '') + '" data-sz="' + k + '"><i>' + (a[1] ? '<u style="width:' + w + 'px;height:' + Math.min(60, Math.max(6, Math.round(w * a[1] / a[0]))) + 'px"></u>' : '') + '</i>' + k + '<span>' + cnt[k] + '장</span></button>'; }).join('') + '</div>';
      else if (cat) pk = '<button type="button" class="lhr-pk" data-szo aria-expanded="false">' + cat + '<small>사이즈 바꾸기</small></button>';
      else pk = '<button type="button" class="lhr-pk r" data-szo aria-expanded="false">사이즈 먼저 고르기 ' + AR + '</button>';
      h = h.replace(HD, pk + (hide ? '' : '<div style="height:12px"></div>' + HD));
    }
    var show = hide ? [] : my.map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return key(x.b) === cat; });
    show.forEach(function (x, n) {
      var b = x.b, i = x.i, last = n === show.length - 1;
      h += '<tr><td class="tn">#' + (T[i] || i + 1) + '</td><td><b>' + esc(b.name) + '</b> · ' + dx(b) + '</td><td class="rt">' + (b.w && b.h ? b.w + '×' + b.h : '') + '</td></tr>'
        + '<tr class="bn"><td colspan="3"><img' + wh(b) + small(b) + ' src="' + esc(abs(b.img)) + '" alt="">'
        + (delBtn(b) || last ? '<div class="lhr-acts">' + delBtn(b) + (last ? '<button type="button" class="r" data-cp="src">주소 복사</button>' : '') + '</div>' : '') + '</td></tr>';
    });
    h += (hide ? '' : '</table>') + addBtn('my');

    h += '<div class="lhr-cap">♡ 입원 환자 <span>' + (fr.length ? fr.length + '명' : '') + '</span></div><table class="lhr-tb">';
    if (!fr.length) h += '<tr class="lhr-empty"><td colspan="3">— 아직 입원한 환자가 없어요 —</td></tr>';
    fr.forEach(function (b, i) {
      var lk = esc(b.link);
      h += '<tr class="bn"><td colspan="3"><a href="' + lk + '" target="_blank" rel="noopener"><img' + wh(b) + tall(b) + ' src="' + esc(abs(b.img)) + '" alt=""></a><div class="lhr-pt"><span><i>환자 ' + pad(i + 1) + '</i>' + esc(b.name) + '<em>님</em></span>' + delBtn(b) + '</div></td></tr>';
    });
    h += '</table>' + addBtn('friend');

    h += '<div class="lhr-sum"><div><span>본인부담금</span><span>사랑 1회</span></div><div><span>비급여</span><span>♡ 무한</span></div><div><span>합계</span><span>♥ ' + (my.length + fr.length) + '</span></div></div>'
      + '<div class="lhr-bar"></div><div class="lhr-bc">0413 ' + d.getFullYear() + ' ' + pad(d.getMonth() + 1) + pad(d.getDate()) + '</div>'
      + '<p class="lhr-note">※ 이 영수증은 경과 관찰용이에요. 사랑니가 다시 아프면 내원해 주세요.</p>';
    return h;
  }

  var dim = null;
  function close() {
    if (!dim) return; var d0 = dim; dim = null;
    d0.classList.remove('on'); document.documentElement.style.overflow = '';
    setTimeout(function () { d0.remove(); }, 260);
  }
  function open() {
    addStyle();
    if (dim) return;
    dxM = {}; dxP = []; cat = null; szOpen = false;
    dim = document.createElement('div'); dim.className = 'lhr-dim';
    dim.innerHTML = '<div class="lhr-wrap"><button type="button" class="lhr-x" aria-label="닫기">✕</button><div class="lhr-slot"><i></i></div><div class="lhr-cut"><div class="lhr-rc"><p class="lhr-t" style="padding:40px 0">수납 중…</p></div></div></div>';
    document.body.appendChild(dim);
    document.documentElement.style.overflow = 'hidden';
    dim.addEventListener('click', function (e) { if (e.target === dim || e.target.closest('.lhr-x')) close(); });
    var d0 = dim;
    var mvQ = Promise.resolve();
    function note(t) { var o = document.createElement('div'); o.textContent = t; o.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:10001;padding:11px 18px;border-radius:99px;background:#111;color:#fff;font:700 12.5px "Noto Sans KR",sans-serif;white-space:nowrap'; document.body.appendChild(o); setTimeout(function () { o.remove(); }, 2600); }
    function fill() {
      var rc = d0.querySelector('.lhr-rc'); rc.innerHTML = build();
      function redo() { return loadDb().then(function () { if (dim === d0) fill(); }); }
      rc.querySelectorAll('[data-cp]').forEach(function (b) { b.addEventListener('click', function () { copy('https://viper.kr', b, '주소 복사'); }); });
      rc.querySelectorAll('[data-sz]').forEach(function (b) { b.addEventListener('click', function () { cat = b.getAttribute('data-sz'); szOpen = false; keep(); }); });
      rc.querySelectorAll('[data-szo]').forEach(function (b) { b.addEventListener('click', function () { szOpen = !szOpen; keep(); }); });
      function keep() { var y = d0.scrollTop; fill(); d0.scrollTop = y; }
      rc.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', function () { openForm(b, redo); }); });
      rc.querySelectorAll('[data-ed]').forEach(function (x) { x.addEventListener('click', function () { var b = DB.friend.concat(DB.my).filter(function (y) { return String(y.id) === x.getAttribute('data-ed'); })[0]; if (b) openForm(x, redo, b); }); });
      rc.querySelectorAll('[data-mv]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-mv'), d = +b.getAttribute('data-d'), y = b.getBoundingClientRect().top, all = DB.friend.concat(DB.my), me = all.filter(function (x) { return String(x.id) === id; })[0]; if (!me) return;
          var g = peers(me), to = g[g.indexOf(me) + d]; if (!to) return;
          var L = DB[me.kind], i = L.indexOf(me), j = L.indexOf(to); L[i] = to; L[j] = me; fill();
          var nb = rc.querySelector('[data-mv="' + id + '"][data-d="' + d + '"]'); if (nb) d0.scrollTop += nb.getBoundingClientRect().top - y; /* 옮긴 배너가 손가락 밑에 그대로 있게 */
          var ids = L.map(function (x) { return x.id; });
          mvQ = mvQ.then(function () { return LHx().call('/rest/v1/rpc/reorder_banners', { method: 'POST', body: { ids: ids } }); }).catch(function () { return redo().then(function () { note('순서를 저장하지 못했어요. 다시 해 주세요.'); }); });
        });
      });
      rc.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = '한 번 더 누르면 지워져요'; setTimeout(function () { b.classList.remove('sure'); b.textContent = '지우기'; }, 3500); return; }
          LHx().call('/rest/v1/banners?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }).then(redo).catch(function () { b.textContent = '못 지웠어요'; });
        });
      });
    }
    Promise.all([loadList(), loadDb()]).then(function () {
      if (dim !== d0) return;
      fill();
      requestAnimationFrame(function () { requestAnimationFrame(function () { d0.classList.add('on'); }); });
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.lhReceipt = open;

  function mount() {
    var rec = document.querySelector('#visitor .rec');
    if (!rec || rec.querySelector('.lhr-row')) return;
    addStyle();
    var dt = document.createElement('dt'); dt.textContent = '수납'; dt.className = 'lhr-row';
    var dd = document.createElement('dd'); dd.className = 'lhr-row';
    dd.innerHTML = '<a href="#receipt">진료비 영수증 · 배너 <i>→</i></a>';
    [dt, dd].forEach(function (el) { el.addEventListener('click', function (e) { e.preventDefault(); open(); }); });
    rec.appendChild(dt); rec.appendChild(dd);
    if (location.hash === '#receipt') open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
