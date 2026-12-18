function fxEnter(){const t=FXI.enterAt||0;const d=Date.now()-t;if(!t||d>2200)return'';return` fx-enter" style="--fx-o:-${Math.max(0,d)}ms`;}
function fxCss(){if(typeof document==='undefined'||document.getElementById('fx-css'))return;const st=document.createElement('style');st.id='fx-css';const ink='#121211',se="'Noto Serif TC','Songti TC',serif",ty="'Special Elite','Courier Prime',monospace",o='var(--fx-o,0ms)';
 st.textContent=`.fx-hero{position:relative;overflow:hidden;border:2px solid ${ink};height:min(62vh,520px);min-height:400px;margin:0 0 16px;background:#dcdad3 radial-gradient(circle,#0000000d 1px,#0000 1.2px) 0 0/5px 5px;color:${ink};font:13px/1.5 var(--f-mono);text-align:left}
.fx-hero>*{position:absolute}.fx-hero b,.fx-hero small,.fx-hero em{color:inherit}
.fx-binder{left:5%;top:9%;width:58%;height:80%;background:#f4f3ef;border:1px solid #b9b7af;box-shadow:0 14px 30px -18px #000a,0 1px 0 #fff inset;rotate:-1.2deg}
.fx-binder::before{content:'';position:absolute;left:14px;top:12%;bottom:12%;width:18px;background:radial-gradient(circle at 50% 50%,#0000 5px,#8d8c86 5.5px 7px,#0000 7.5px) 0 0/18px 33.3%}
.fx-plate{left:11%;top:14%;width:26%;aspect-ratio:.8;max-height:66%;background:#3d4245;overflow:hidden;rotate:-1.2deg;display:flex;align-items:center;justify-content:center}
.fx-plate img{max-width:86%;max-height:86%;object-fit:contain;filter:grayscale(1) contrast(1.1) brightness(1.45)}
.fx-plate .sil,.fx-idx .sil{width:84%;height:84%;background:#e9e8e4;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
.fx-plate .blk{width:52%;aspect-ratio:1;border-radius:50%;filter:grayscale(1)}
.fx-pass{left:39%;top:12%;width:21%;background:#fff;border:1px solid #1a1a1a;padding:8px 10px 10px;rotate:1.4deg;text-align:center;box-shadow:0 6px 14px -8px #0008}
.fx-pass::before{content:'';display:block;width:34px;height:8px;border:1px solid #777;border-radius:5px;margin:0 auto 8px}
.fx-pass b{display:block;font:800 20px/1 'Syne','Noto Sans TC',sans-serif;letter-spacing:.02em}
.fx-pass small{display:block;font-size:8px;letter-spacing:.24em;margin-top:5px;border-top:1px solid;padding-top:4px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fx-pass em{display:block;font-style:normal;font-size:30px;font-weight:700;line-height:1.1}
.fx-title{right:5%;top:10%;width:30%;background:${ink};color:#fff;padding:14px 16px;rotate:.8deg}
.fx-title b{font:italic 500 30px/1.05 'Bodoni Moda',${se};display:block}.fx-title small{font-family:${se};letter-spacing:.4em;font-size:11px}
.fx-sheet{right:4%;top:36%;width:38%;height:50%;background:#fbfaf7;border:1px solid #c9c7c0;rotate:-.6deg;padding:14px 16px;box-shadow:0 10px 22px -14px #0009;box-sizing:border-box;overflow:hidden}
.fx-sheet h4{margin:0 0 8px;padding:0 0 5px;font:700 15px ${se};border:0;border-bottom:1px solid ${ink};display:flex;justify-content:space-between;align-items:baseline;color:${ink}}.fx-sheet h4::before{content:none}
.fx-sheet h4 span{font:400 9px var(--f-mono);letter-spacing:.2em}
.fx-idx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.fx-idx div{border:1px solid #c9c7c0;background:#55695f;aspect-ratio:1;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.fx-idx div:nth-child(2){background:#74684f}.fx-idx div:nth-child(3){background:#4c535c}
.fx-idx img{max-width:88%;max-height:88%;object-fit:contain;filter:grayscale(1) contrast(1.2)}
.fx-idx i{position:absolute;left:3px;top:3px;font-style:normal;font-size:8px;background:#fff;border:1px solid ${ink};padding:0 3px;color:${ink}}
.fx-list{margin-top:10px;font-size:10px;display:grid;grid-template-columns:auto 1fr auto;gap:2px 10px;color:#6f6e68}.fx-list>*{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fx-list b{color:${ink};font:500 12px ${se}}
.fx-tape{font:12px ${ty};background:#e9dfc8;padding:3px 12px;clip-path:polygon(0 0,97% 0,100% 30%,98% 60%,100% 100%,3% 100%,0 70%,2% 35%)}
.fx-clip{width:16px;height:52px;border:2px solid #8a8a86;border-radius:9px;border-bottom-color:#0000;box-sizing:border-box}
.fx-clip::after{content:'';position:absolute;left:2px;top:8px;width:8px;height:36px;border:2px solid #8a8a86;border-radius:6px;border-top-color:#0000;box-sizing:border-box}
.fx-stamp{left:42%;bottom:22%;font:13px ${ty};color:#1c22c9;border:2px solid #1c22c9;padding:2px 10px;letter-spacing:.14em;rotate:-9deg;opacity:.85;mix-blend-mode:multiply}
.fx-label{left:11%;bottom:13%;rotate:-1.2deg;background:#fff;border:1px solid ${ink};padding:5px 8px;font-size:9px;line-height:1.4;max-width:24%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.fx-label b{font:400 11px ${ty};display:block}
.fx-bar{left:38%;bottom:15%;height:22px;width:86px;background:repeating-linear-gradient(90deg,${ink} 0 1px,#0000 1px 3px,${ink} 3px 5px,#0000 5px 6px,${ink} 6px 7px,#0000 7px 10px)}
.fx-go{right:18px;bottom:16px;z-index:9;border:1px solid ${ink};background:#dcdad3;color:${ink};padding:8px 14px;letter-spacing:.14em;font:700 11px var(--f-mono);display:flex;gap:10px;align-items:center;cursor:pointer;min-height:34px}
.fx-go i{width:26px;height:1px;background:currentColor;position:relative;transition:width .3s}.fx-go i::after{content:'';position:absolute;right:0;top:-3px;width:7px;height:7px;border-top:1px solid;border-right:1px solid;transform:rotate(45deg)}
.fx-go:hover{background:${ink};color:#fff}.fx-go:hover i{width:44px}.fx-go:focus-visible{outline:2px solid #1c22c9;outline-offset:3px}
.fx-enter .fx-drop{animation:fxDrop .55s cubic-bezier(.3,1.3,.5,1) calc(var(--i)*.11s + ${o}) both}
.fx-enter .fx-stamp{animation:fxStamp .35s cubic-bezier(.3,1.6,.5,1) calc(1.3s + ${o}) both}
.fx-enter .fx-plate::after{content:'';position:absolute;left:0;right:0;height:26%;top:-30%;background:linear-gradient(#0000,#9fd0ff66 80%,#fff);animation:fxScan 1.4s ease-in-out calc(1.1s + ${o}) both}
@keyframes fxDrop{from{opacity:0;translate:0 -46px;scale:1.08}to{opacity:1;translate:0 0;scale:1}}
@keyframes fxStamp{from{opacity:0;scale:2.4}to{opacity:.85;scale:1}}@keyframes fxScan{from{top:-30%}to{top:110%}}
@media (max-width:760px){.fx-sheet,.fx-bar{display:none}.fx-binder{width:90%}.fx-title{width:44%}.fx-plate{width:40%}.fx-pass{left:54%;top:34%;width:36%}.fx-pass b{font-size:14px}.fx-label{max-width:44%}.fx-stamp{left:50%;bottom:26%}}
@media (prefers-reduced-motion:reduce){.fx-hero *,.fx-hero *::after{animation:none!important}}`;document.head.appendChild(st);}
function fxPubData(sp){const A=PUB.inds||[];let L=A.filter(x=>PUB.st==='mine'?!!okMineInd(x.id):PUB.st==='all'||x.status!=='sold');if(!L.length)L=A;L=[...L.filter(x=>x.status!=='sold'),...L.filter(x=>x.status==='sold')]; 
 return{n:A.length,L:L.slice(0,3),name:String((sp&&sp.name)||''),vars:[...new Set(A.map(x=>x.variant).filter(Boolean))],mask:(sp&&sp.decor&&sp.decor.mask)||'',ps:(sp&&sp.palSlots)||[]};}
function fxArt(x,d){const img=(x.imgs&&x.imgs[0])||x.img||'',m=x.sil||d.mask,pal=x.pal||{},c=k=>pal[(d.ps[k]||{}).k];
 return img?`<img src="${H(img)}" alt="" loading="lazy" decoding="async">`:m?`<span class="sil" style="--m:url('${H(m)}')"></span>`:`<span class="blk" style="background:linear-gradient(135deg,${H(c(0)||'#e9e8e4')},${H(c(4)||c(0)||'#9fb8aa')})"></span>`;}
function fxHero(d){fxCss();const x=d.L[0],go=x&&typeof imxIndBtn==='function'&&imxIndBtn(x)?`<button type="button" class="fx-go imx-in-go" data-imxind="go|${H(x.id)}">翻開圖鑑<i aria-hidden="true"></i></button>`:'';
 return`<section class="fx-hero${fxEnter()}" aria-label="個體圖鑑總覽">
  <div class="fx-binder fx-drop" style="--i:0" aria-hidden="true"></div>
  <div class="fx-plate fx-drop" style="--i:1" aria-hidden="true">${x?fxArt(x,d):''}</div>
  <div class="fx-pass fx-drop" style="--i:2"><b>SPECIMEN</b><small>REGISTERED INDIVIDUALS</small><em>${String(d.n).padStart(3,'0')}</em><small>${H(d.name)}</small></div>
  <div class="fx-title fx-drop" style="--i:3"><b>Field Guide</b><small>個 體 圖 鑑</small></div>
  <div class="fx-sheet fx-drop" style="--i:4"><h4>收錄索引<span>INDEX${d.vars.length?' · '+d.vars.length+' VAR.':''}</span></h4><div class="fx-idx" aria-hidden="true">${d.L.map(y=>`<div><i>${H(String(y.id).split('-')[0].slice(0,3))}</i>${fxArt(y,d)}</div>`).join('')}</div>
   <div class="fx-list">${d.L.map(y=>`<span>${H(y.id)}</span><b>${H(y.nick||'（未命名）')}</b><span>${H(y.variant||'')}</span>`).join('')}</div></div>
  <div class="fx-label fx-drop" style="--i:5"><b>No. ${H(x?x.id:'—')}</b>${H(d.name)}${d.vars.length?'<br>'+H(d.vars.slice(0,3).join(' / ')):''}</div>
  <div class="fx-bar fx-drop" style="--i:5" aria-hidden="true"></div>
  <div class="fx-tape fx-drop" style="--i:6;left:3%;top:22%;rotate:-6deg" aria-hidden="true">標本 · 活體</div>
  <div class="fx-tape fx-drop" style="--i:7;right:30%;top:31%;rotate:3deg" aria-hidden="true">閱後歸檔</div>
  <div class="fx-clip fx-drop" style="--i:6;left:33%;top:6%" aria-hidden="true"></div>
  <div class="fx-stamp" aria-hidden="true">REGISTERED</div>${go}</section>`;}
;GH_PK["fx"].ok=1;