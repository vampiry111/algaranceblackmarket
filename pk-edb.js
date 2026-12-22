function edbOpen(box){const F=EDB.f||(EDB.f=(()=>{
 const doc=()=>EDB.d||(EDB.d=edbDoc());
  
 const CH=[['00','凡例'],['01','行星概況'],['02','生物地理區'],['03','植物相與共生體'],['04','可馴化生物'],['05','異常現象'],['06','探勘與登錄史'],['07','名詞表'],['08','物種名錄']];
  
 const B=[{img:'img/biome-alpine-poster.jpg',vid:'img/biome-alpine.mp4',st:'ST.1 高山',n:'雪嚎稜線',t:'2 °C',l:'0.9',h:'0.4',f:'0.7'},
  {img:'img/biome-rain-poster.jpg',vid:'img/biome-rain.mp4',st:'ST.2 雨林',n:'綠幕林冠',t:'22 °C',l:'0.4',h:'0.95',f:'0.1'},
  {img:'img/biome-water-poster.jpg',vid:'img/biome-water.mp4',st:'ST.3 水域邊緣',n:'紗潮淺灘',t:'22 °C',l:'0.8',h:'1',f:'0.6'},
  {img:'img/biome-bone-poster.jpg',vid:'img/biome-bone.mp4',st:'ST.4 草原',n:'鯨骨丘陵',t:'18 °C',l:'0.75',h:'0.35',f:'0.7'},
  {img:'img/biome-trench-poster.jpg',vid:'img/biome-trench.mp4',st:'ST.5 深淵',n:'溺影海溝',t:'2 °C',l:'0.02',h:'1',f:'0.15'}];
 const LAND={img:'img/biome-land-poster.jpg',vid:'img/biome-land.mp4',st:'登陸點',n:'紗潮淺灘',t:'22 °C',l:'0.8',h:'1',f:'0.6'};
  
 const src=p=>{const r=String(p||'').replace(/^img\//,'').replace(/\.png$/i,'.webp'); if(EDB.base)return EDB.base+r;return window.GL_STATIC?'eco/'+r:'';};
  
 const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><pattern id="p" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#d8d7d0"/><rect width="1" height="12" fill="#b9b8b1"/></pattern></defs><rect width="400" height="300" fill="url(#p)"/><rect x="128" y="138" width="144" height="24" fill="#121211"/><text x="200" y="155" fill="#f2f1ec" font-family="monospace" font-size="12" text-anchor="middle">影像在公開站</text></svg>');
 const imgs=el=>{el.querySelectorAll('img[data-es]').forEach(i=>{const u=src(i.dataset.es);if(i.dataset.on===u&&i.getAttribute('src'))return;i.dataset.on=u;i.onerror=()=>{i.onerror=null;i.src=PH;};i.src=u||PH;});
  el.querySelectorAll('video[data-ep]').forEach(v=>{v.poster=src(v.dataset.ep)||PH;});};
  
 const arrows=box=>{const thv=box.querySelector('#edb-thv');if(!thv)return;const a=box.querySelectorAll('#edb-ths .ar-b');if(a.length<2)return;const max=thv.scrollWidth-thv.clientWidth;a[0].disabled=thv.scrollLeft<=1;a[1].disabled=max<=1||thv.scrollLeft>=max-1;};
  
 const setC=(box,c,scroll)=>{if(!CH.some(x=>x[0]===c))c='04';EDB.ch=c;const pg=box.querySelector('#edb-pages');if(!pg)return;
  if(pg.dataset.ch!==c){pg.dataset.ch=c;edbMedia().turnsOff();pg.innerHTML=`<section class="ch on" data-ch="${c}">${doc().ch[c]||''}</section>`;imgs(pg);
    
   pg.querySelectorAll('.id').forEach(e=>{const m=e.textContent.match(/ED-\d\d-\d\d[a-c]?/),bl=e.closest('.wb,.kb,.eco');if(m&&bl&&!bl.id&&!document.getElementById(m[0]))bl.id=m[0];});
   edbMedia().turns(pg); }
  box.querySelectorAll('#edb-idx [data-c],.cn-m button').forEach(b=>b.setAttribute('aria-current',b.dataset.c===c));
  const k=CH.find(x=>x[0]===c),ixc=box.querySelector('#edb-idx .ix-cur');if(ixc){ixc.querySelector('.n').textContent='0'+c;ixc.querySelector('.t').textContent=k[1];}
  const cm=box.querySelector('.cn-m'),cb=cm&&cm.querySelector('[data-c="'+c+'"]');if(cb&&cm.clientWidth)cm.scrollLeft=cb.offsetLeft-(cm.clientWidth-cb.offsetWidth)/2;
  if(scroll)pg.scrollIntoView({block:'start'});};
  
 const go=(box,h)=>{let m=h.match(/^ch-(\d\d)$/);if(m){setC(box,m[1],true);return true;}
  m=h.match(/^ED-(\d\d)-/);if(m&&CH.some(x=>x[0]===m[1])){setC(box,m[1],false);const el=box.querySelector('#'+CSS.escape(h));(el||box.querySelector('#edb-pages')).scrollIntoView({block:'start'});return true;}return false;};
  
 const setB=(box,i)=>{const b=B[i]||LAND;EDB.b=B[i]?i:-1;
  const land=box.querySelector('#edb-land');if(land){land.dataset.es=b.img;imgs(land.parentNode);}
  box.querySelectorAll('#edb-rd [data-k]').forEach(e=>e.textContent=b[e.dataset.k]);
  const fc=box.querySelector('#edb-fcap');if(fc)fc.textContent='圖版 01 ｜ '+b.st;
  const thv=box.querySelector('#edb-thv'),ths=[...box.querySelectorAll('#edb-trk .th')];ths.forEach((t,j)=>t.setAttribute('aria-pressed',j===EDB.b));
  const t=ths[EDB.b];if(t&&thv){const trk=t.parentNode,l=t.offsetLeft-trk.offsetLeft,r=l+t.offsetWidth;if(l<thv.scrollLeft)thv.scrollTo({left:l});else if(r>thv.scrollLeft+thv.clientWidth)thv.scrollTo({left:r-thv.clientWidth});}
  arrows(box);edbMedia().hero(box); };
 const open=box=>{if(!document.getElementById('edb-css')){const s=document.createElement('style');s.id='edb-css';s.textContent=doc().css;document.head.appendChild(s);}
  box.innerHTML=doc().hero+'<div id="edb-pages" role="main"></div>'+doc().foot; 
  const idx=box.querySelector('#edb-idx'),cnav=box.querySelector('#edb-cnav');
  idx.innerHTML=`<button type="button" class="ix-cur" aria-expanded="false" aria-controls="edb-ixl"><span class="n"></span><span class="t"></span><span class="ar" aria-hidden="true">▾</span></button><div class="ix-w"><div class="ix-l" id="edb-ixl">`+CH.map((c,i)=>`<button type="button" data-c="${c[0]}" style="--i:${i}"><span class="n">0${c[0]}</span><span class="t">${H(c[1])}</span></button>`).join('')+`</div></div>`;
  cnav.innerHTML=`<div class="cn-m">`+CH.map(c=>`<button type="button" data-c="${c[0]}"><span class="n">0${c[0]}</span>${H(c[1])}</button>`).join('')+`</div>`;
  box.querySelector('#edb-trk').innerHTML=B.map((b,i)=>`<button class="th" type="button" data-b="${i}" aria-pressed="false"><img data-es="${H(b.img)}" alt=""><span>${H(b.st)}</span></button>`).join('');
  const thv=box.querySelector('#edb-thv');thv.addEventListener('scroll',()=>arrows(box),{passive:true});
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>arrows(box)).observe(thv);
  const ixOpen=o=>{idx.classList.toggle('open',o);idx.querySelector('.ix-cur').setAttribute('aria-expanded',o);};
  box.addEventListener('click',e=>{const t=e.target;
   const c=t.closest('[data-c]');if(c&&box.contains(c)){const inIdx=!!c.closest('#edb-idx');setC(box,c.dataset.c,true);if(inIdx){ixOpen(false);c.blur();}return;}
   if(t.closest('#edb-idx .ix-cur')){if(!matchMedia('(hover:hover)').matches)ixOpen(!idx.classList.contains('open'));return;}
   const th=t.closest('.th[data-b]');if(th){setB(box,+th.dataset.b);return;}
   const ar=t.closest('.ar-b');if(ar){const ths=thv.querySelectorAll('.th');const st=ths.length>1?ths[1].offsetLeft-ths[0].offsetLeft:thv.clientWidth;thv.scrollBy({left:st*(+ar.dataset.d)});return;}
   if(t.closest('[data-go]')){e.preventDefault();box.querySelector('#edb-pages').scrollIntoView({block:'start'});return;}
   const a=t.closest('a[href^="#"]');if(a){e.preventDefault();const h=decodeURIComponent(a.getAttribute('href').slice(1));if(h)go(box,h);}});
  box.addEventListener('pointerdown',e=>{if(!idx.contains(e.target))ixOpen(false);});
  edbMedia().stop();imgs(box);setC(box,EDB.ch,false);setB(box,EDB.b);edbMedia().init(box);};
 return{open,setC,setB,src,imgs,go,PH,vid:()=>(B[EDB.b]||LAND).vid};})());
 F.open(box);}
function edbDoc(){return{
css:`.edb{position:relative}
.edb,.edb *,.edb *::before,.edb *::after{box-sizing:border-box}
.edb h1{font-size:2em;margin:.67em 0}
.edb h2{font-family:inherit;font-size:1.5em;margin:.83em 0;text-wrap:wrap}
.edb h3{display:block;font-family:inherit;font-size:1.17em;font-weight:700;margin:1em 0;gap:normal}
.edb h3::before{content:none;display:none}
.edb table{border-collapse:separate;width:auto;font-size:inherit}
.edb th,.edb td{text-align:inherit;padding:1px;border-bottom:0;vertical-align:inherit;white-space:normal;letter-spacing:normal;color:inherit;font:inherit}
.edb th{font-weight:700;text-align:-webkit-match-parent}
.edb svg text{fill:#000;font-family:inherit;font-size:inherit}
.edb .edb-pl{cursor:default}
@media (min-width:701px){.edb .hab>.rd{min-width:346px}}
html.edb-on{overflow-x:clip}
.edb *{border-radius:0}
.edb .mono{font-family:var(--f-mono)}
.edb .hw{position:relative}
.edb .hero{position:relative;height:min(76vh,660px);min-height:560px;overflow:hidden;background:#08080a;color:#f2f1ec}
.edb .sky{position:absolute;inset:0;overflow:hidden}
.edb .hero .land{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
.edb .hero video.land{opacity:0;transition:opacity .5s}
.edb .hero video.land.on{opacity:1}
.edb .hero .intro{position:absolute;inset:0;z-index:6;background:#08080a;opacity:0;transition:opacity .9s}
.edb .hero .intro.in{opacity:1}
.edb .hero .intro iframe{width:100%;height:100%;border:0;display:block}
.edb .hero .intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}
.edb .hero .intro video.on{opacity:1}
.edb .hero .intro .skip{position:absolute;right:16px;bottom:16px;font:700 11px var(--f-mono);letter-spacing:.06em;color:#f2f1ec;background:#08080a;border:1px solid #f2f1ec66;padding:8px 12px;cursor:pointer}
.edb .hero .intro .wait{position:absolute;left:16px;bottom:16px;font:700 11px var(--f-mono);letter-spacing:.06em;color:#f2f1ec;background:#08080a;padding:8px 12px}
.edb .hero .intro.in .wait{display:none}
.edb .bk{position:absolute;background:#08080a;color:#f2f1ec;z-index:2}
.edb .vtag{left:16px;top:16px;width:44px;height:190px;writing-mode:vertical-rl;font:700 10px var(--f-mono);letter-spacing:.02em;padding:34px 0 0;text-align:left;white-space:nowrap;display:flex;align-items:flex-start;justify-content:center}
.edb .vtag::before{content:"";position:absolute;left:16px;top:10px;width:12px;height:12px;background:#f2f1ec}
.edb .ttag{left:60px;top:16px;font:400 10px var(--f-mono);letter-spacing:.08em;padding:7px 10px;border-left:1px solid #f2f1ec59;white-space:nowrap}
.edb .idx{position:absolute;right:16px;top:16px;width:164px;z-index:3;display:flex;flex-direction:column}
.edb .idx button{all:unset;box-sizing:border-box;cursor:pointer;height:30px;width:164px;background:#08080a;color:#f2f1ec;display:flex;align-items:center;gap:10px;padding:0 10px}
.edb .idx button .n{font:700 12px var(--f-mono);letter-spacing:.04em}
.edb .idx button .t{font:500 12px var(--f-serif);white-space:nowrap}
.edb .idx button:hover{background:#1c1c20}
.edb .idx button[aria-current="true"],.edb .idx .ix-cur{background:#f2f1ec;color:#08080a}
.edb .idx .ix-cur:hover{background:#f2f1ec}
.edb .idx .ix-cur .ar{margin-left:auto;font:700 10px var(--f-mono);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.edb .idx button:focus-visible{outline:2px solid #f2f1ec;outline-offset:-4px}
.edb .idx .ix-cur:focus-visible{outline-color:#08080a}
.edb .ix-w{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s cubic-bezier(.2,.8,.2,1)}
.edb .ix-l{min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:2px}
.edb .ix-l button{opacity:0;transform:translateY(-6px);transition:opacity .16s ease-in,transform .16s ease-in}
.edb .ix-l button:first-child{margin-top:2px}
.edb .idx.open .ix-w,.edb .idx:has(:focus-visible) .ix-w{grid-template-rows:1fr;transition-duration:.45s}
.edb .idx.open .ix-l button,.edb .idx:has(:focus-visible) .ix-l button{opacity:1;transform:none;transition:opacity .3s cubic-bezier(.2,.8,.2,1),transform .45s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*25ms + 60ms)}
.edb .idx.open .ix-cur .ar,.edb .idx:has(:focus-visible) .ix-cur .ar{transform:rotate(180deg)}
@media (hover:hover){.edb .idx:hover .ix-w{grid-template-rows:1fr;transition-duration:.45s}
.edb .idx:hover .ix-l button{opacity:1;transform:none;transition:opacity .3s cubic-bezier(.2,.8,.2,1),transform .45s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*25ms + 60ms)}
.edb .idx:hover .ix-cur .ar{transform:rotate(180deg)}
}
@media (prefers-reduced-motion:reduce){.edb .ix-w,.edb .ix-l button,.edb .idx .ix-cur .ar{transition:none!important}
}
.edb .stack{display:contents}
.edb .lab{left:16px;bottom:16px;width:380px;padding:14px 18px 16px}
.edb .lab .k{font:400 10px var(--f-mono);letter-spacing:.3em}
.edb .lab h1{margin:8px 0 6px;font:800 44px/.92 var(--f-display);letter-spacing:-.01em}
.edb .lab h1 span{display:block}
.edb .lab h1 .out{color:transparent;-webkit-text-stroke:1.2px #f2f1ec}
.edb .lab .zh{font:700 18px var(--f-serif);letter-spacing:.12em;margin-bottom:12px}
.edb .lab .r{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #f2f1ec59;padding:5px 0;font:400 11px var(--f-mono);letter-spacing:.08em}
.edb .lab .r b{font-weight:700;font-size:13px}
.edb .lab .r small{font:400 10px var(--f-serif);color:#f2f1ecbf;margin-left:8px;letter-spacing:0}
.edb .bar{display:block;height:12px;width:60%;margin-top:10px;background:repeating-linear-gradient(90deg,#f2f1ec 0 2px,transparent 2px 4px,#f2f1ec 4px 5px,transparent 5px 8px,#f2f1ec 8px 11px,transparent 11px 12px)}
.edb .hab{position:absolute;right:16px;bottom:16px;z-index:3;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.edb .rd{background:#08080a;color:#f2f1ec;display:flex;align-items:flex-end;gap:14px;padding:8px 12px}
.edb .rd .f{display:flex;flex-direction:column;gap:1px}
.edb .rd .f i{font:400 10px var(--f-mono);font-style:normal;color:#f2f1ecbf;letter-spacing:.06em;white-space:nowrap}
.edb .rd .f b{font:700 13px var(--f-mono);white-space:nowrap}
.edb .rd a,.edb #edb-replay{font:700 11px var(--f-mono);color:#f2f1ec;text-decoration:none;border:0;border-left:1px solid #f2f1ec59;background:none;padding:0 0 0 12px;white-space:nowrap;align-self:center;cursor:pointer}
.edb .rd a:hover,.edb #edb-replay:hover{text-decoration:underline}
.edb .hab>.rd{align-self:stretch}
.edb .ths{display:flex;gap:6px;align-self:stretch;contain:inline-size;align-items:stretch}
.edb .ths .ar-b{all:unset;box-sizing:border-box;flex:0 0 24px;cursor:pointer;background:#08080a;color:#f2f1ec;display:flex;align-items:center;justify-content:center;font:700 16px var(--f-mono)}
.edb .ths .ar-b:hover:not(:disabled){background:#1c1c20}
.edb .ths .ar-b:disabled{cursor:default;color:#f2f1ec4d}
.edb .ths .ar-b:focus-visible,.edb .th:focus-visible{outline:2px solid #f2f1ec;outline-offset:-2px}
.edb .thv{flex:1;min-width:0;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;overscroll-behavior-x:contain}
.edb .thv::-webkit-scrollbar{display:none}
.edb .trk{display:flex;gap:6px}
.edb .th{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:stretch;flex:0 0 calc((100% - 12px)/3);min-width:0;scroll-snap-align:start}
.edb .th img{display:block;width:100%;aspect-ratio:4/3;height:auto;object-fit:cover;border:1px solid #f2f1ec;box-sizing:border-box}
@media (prefers-reduced-motion:reduce){.edb .thv{scroll-behavior:auto}
}
.edb .th[aria-pressed="true"] img{border-width:3px}
.edb .th span{background:#08080a;color:#f2f1ec;font:400 10px var(--f-mono);padding:3px 6px;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edb .th[aria-pressed="true"] span{font-weight:700}
.edb .frame{position:absolute;left:56%;top:44%;width:40%;height:44%;transform:translate(-50%,-50%);z-index:4;pointer-events:none}
.edb .frame i{position:absolute;width:14px;height:14px}
.edb .frame i::before,.edb .frame i::after{content:"";position:absolute;background:#f2f1ec}
.edb .frame i::before{width:14px;height:1px}
.edb .frame i::after{width:1px;height:14px}
.edb .frame .a{left:0;top:0}
.edb .frame .b{right:0;top:0}
.edb .frame .c{left:0;bottom:0}
.edb .frame .d{right:0;bottom:0}
.edb .frame .b::before{right:0}
.edb .frame .b::after{right:0}
.edb .frame .c::before{bottom:0}
.edb .frame .c::after{bottom:0}
.edb .frame .d::before,.edb .frame .d::after{right:0;bottom:0}
.edb .frame .x{position:absolute;left:50%;top:50%;width:10px;height:10px;transform:translate(-50%,-50%)}
.edb .frame .x::before,.edb .frame .x::after{content:"";position:absolute;background:#f2f1ec}
.edb .frame .x::before{left:0;right:0;top:4.5px;height:1px}
.edb .frame .x::after{top:0;bottom:0;left:4.5px;width:1px}
.edb .frame .cap{position:absolute;left:50%;top:calc(100% + 8px);transform:translateX(-50%);background:#08080a;color:#f2f1ec;font:400 10px var(--f-mono);letter-spacing:.06em;padding:4px 8px;white-space:nowrap}
.edb .cross{position:absolute;width:10px;height:10px;z-index:3}
.edb .cross::before,.edb .cross::after{content:"";position:absolute;background:#f2f1ec}
.edb .cross::before{left:0;right:0;top:4.5px;height:1px}
.edb .cross::after{top:0;bottom:0;left:4.5px;width:1px}
.edb .cross.l{left:16px;top:50%}
.edb .cross.t{top:16px;left:50%}
.edb .down{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:3;background:#08080a;color:#f2f1ec;font:400 11px var(--f-mono);letter-spacing:.1em;padding:6px 12px;text-decoration:none;white-space:nowrap}
.edb .down:hover{background:#f2f1ec;color:#08080a}
.edb .cnav{position:sticky;top:0;z-index:20;height:36px;background:var(--bg);border-bottom:2px solid var(--ink);overflow:hidden}
.edb .cn-m{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;height:34px}
.edb .cn-m::-webkit-scrollbar{display:none}
.edb .cn-m button{all:unset;box-sizing:border-box;cursor:pointer;flex:1 0 auto;justify-content:center;height:34px;display:flex;align-items:center;gap:7px;padding:0 10px;font:400 12px var(--f-mono);color:var(--muted);white-space:nowrap}
.edb .cn-m button .n{font-weight:700}
.edb .cn-m button:hover{color:var(--ink);text-decoration:underline}
.edb .cn-m button:focus-visible{outline:2px solid var(--ink);outline-offset:-3px}
.edb .cn-m button[aria-current="true"]{font-weight:700;color:var(--bg);background:var(--ink);text-decoration:none}
.edb .cn-m button[aria-current="true"]:focus-visible{outline-color:var(--bg)}
.edb #edb-pages{scroll-margin-top:44px;padding-top:30px}
.edb .ch{display:none}
.edb .ch.on{display:block}
.edb .ttl{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.edb .ttl h2{min-width:0;margin:0;font:800 clamp(44px,7vw,92px)/.9 var(--f-display);letter-spacing:-.015em;text-transform:lowercase}
.edb .ttl .w{white-space:nowrap}
.edb .ttl h2.lg{font-size:clamp(40px,5.4vw,74px)}
.edb .ttl .rt{text-align:right;padding-top:6px;flex:0 0 auto;max-width:34%}
.edb .ttl .rt b{display:block;font:700 24px/1.3 var(--f-serif)}
.edb .ttl .rt span{font:400 12px var(--f-mono);letter-spacing:.1em;color:var(--muted)}
.edb .pair{margin-top:22px;border-top:6px solid var(--ink);padding-top:4px}
.edb .pair::after{content:"";display:block;border-top:1px solid var(--ink)}
.edb .flds{display:grid;grid-template-columns:repeat(5,1fr) auto;gap:14px;margin:14px 0 18px;align-items:end}
.edb .flds div{min-width:0}
.edb .flds i{display:block;font:400 10px var(--f-mono);font-style:normal;color:var(--muted);letter-spacing:.08em}
.edb .flds b{display:block;font:700 13px/1.4 var(--f-body)}
.edb .flds .ar{font:700 22px/1 var(--f-mono);align-self:end}
.edb .big{margin-bottom:14px}
.edb .cap2{margin-top:8px;font:400 11px var(--f-mono);color:var(--muted);letter-spacing:.04em}
.edb .plate-img{display:block;width:100%;aspect-ratio:1651/497;object-fit:cover;border:1px solid var(--ink)}
.edb .pls{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.edb .pfig{background:var(--crop),linear-gradient(var(--panel),var(--panel));padding:14px 14px 10px;display:grid;grid-template-columns:1fr 1fr;gap:10px 12px}
.edb .pfig figure{margin:0;display:flex;flex-direction:column;min-width:0}
.edb .pfig figure:first-child{grid-column:1/-1}
.edb .pfig img{display:block;width:100%;height:120px;object-fit:contain}
.edb .pfig figure:first-child img{height:190px}
.edb .pfig figcaption{margin-top:6px;border-top:1px solid var(--ink);padding-top:4px;display:grid;grid-template-columns:auto 1fr;gap:0 6px;font:500 12px/1.35 var(--f-serif)}
.edb .pfig figcaption b{font:700 10px var(--f-mono);background:var(--ink);color:var(--bg);width:16px;height:16px;display:grid;place-items:center;grid-row:1/3}
.edb .pfig figcaption i{font:400 10px var(--f-mono);font-style:normal;color:var(--muted);letter-spacing:.03em}
.edb .cap2 em{font-style:normal;opacity:.75}
.edb .pls .box{aspect-ratio:auto;height:180px}
.edb .box{aspect-ratio:3/2;background:var(--crop),linear-gradient(var(--panel),var(--panel));display:flex;align-items:center;justify-content:center;font:12px var(--f-mono);color:var(--muted);letter-spacing:.14em}
.edb .big3{display:flex;gap:14px;height:380px}
.edb .box.pr{aspect-ratio:auto}
.edb figure.w3d{margin:0}
.edb .ecoph .tbd{position:absolute;right:8px;bottom:8px;z-index:2;font:10px var(--f-mono);font-style:normal;letter-spacing:.06em;color:#d8d7d0;border:1px dashed #d8d7d0;background:#07080acc;padding:2px 6px}
.edb .ecoph.ph0{min-height:220px}
.edb .turn{background:#f6f5f1;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.edb .turn:active{cursor:grabbing}
.edb .turn video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}
.edb .turn span{background:#f6f5f1;color:#121211;border-color:#121211}
.edb .turn.dk{background:#0b0d12}
.edb .turn.dk span{background:#0b0d12;color:#f6f5f1;border-color:#f6f5f1}
.edb .turn.dk .go3d{background:#f6f5f1;color:#121211}
.edb .turn .go3d{left:auto;right:0;top:auto;bottom:0;transform:none;background:#121211;color:#f6f5f1;border:0;font-size:11px;padding:7px 10px}
.edb .turn .tpl{position:absolute;left:0;bottom:0;z-index:2;background:#f6f5f1;color:#121211;border-top:1px solid #121211;border-right:1px solid #121211;font:700 10px var(--f-mono);letter-spacing:.06em;padding:6px 9px;text-decoration:none}
.edb .slot{position:relative;border:1px dashed var(--ink);background:repeating-linear-gradient(135deg,transparent 0 11px,color-mix(in srgb,var(--ink) 7%,transparent) 11px 12px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;padding:18px 22px;margin-bottom:14px;min-height:150px}
.edb .slot b{font:700 11px var(--f-mono);letter-spacing:.1em;background:var(--ink);color:var(--bg);padding:3px 8px}
.edb .slot p{margin:0;font:13px/1.7 var(--f-serif);max-width:64ch}
.edb .slot.s12{grid-column:1/-1;margin-bottom:0}
.edb .slot.art{min-height:260px}
.edb .slot.dk{background-color:#07080a;color:#d8d7d0;border-color:#8a8983}
.edb .slot.dk b{background:#d8d7d0;color:#07080a}
.edb .slot.map{min-height:460px}
.edb .slot.bleed{width:100vw;margin-left:calc(50% - 50vw);border-left:0;border-right:0;min-height:440px;padding-inline:max(22px,calc(50vw - 580px));margin-top:14px;margin-bottom:0}
.edb .slot.tbl table{width:100%;border-collapse:collapse;font:11px var(--f-mono)}
.edb .slot.tbl th,.edb .slot.tbl td{border:1px dashed var(--ink);padding:7px 9px;text-align:left}
.edb .slot.tbl th{letter-spacing:.06em}
.edb .pth{position:relative;text-decoration:none;color:inherit;padding:14px 14px 34px}
.edb .pth img{width:100%;height:100%;min-height:0;object-fit:contain;display:block}
.edb .pth span{position:absolute;left:0;bottom:0;background:var(--ink);color:var(--bg);font:700 10px var(--f-mono);letter-spacing:.06em;padding:6px 9px}
.edb .pidx{display:grid!important;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px;padding:6px;align-items:stretch}
.edb .pidx a{position:relative;display:block;min-height:0;min-width:0;text-decoration:none;color:inherit}
.edb .pidx img{position:absolute;inset:0 0 15px;width:100%;height:calc(100% - 15px);object-fit:contain}
.edb .pidx span{position:absolute;left:2px;bottom:0;font:700 10px var(--f-mono);letter-spacing:.04em;color:var(--muted)}
.edb .big3 .box{width:30%;aspect-ratio:auto;flex:0 0 30%;order:-1}
.edb .big3 .w3d{flex:1;min-width:0}
.edb .w3d{position:relative;background:#07080a;border:1px solid var(--ink);overflow:hidden}
.edb .w3d img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
.edb .pr{min-height:360px}
.edb .note{border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:6px 0;font:400 11px var(--f-mono);letter-spacing:.04em}
.edb .w3d span{position:absolute;left:8px;top:8px;font:10px var(--f-mono);color:#d8d7d0;background:#07080a;border:1px solid #d8d7d0;padding:2px 6px;letter-spacing:.06em}
.edb .thick{height:14px;background:var(--ink)}
.edb .mos{display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:14px}
.edb .mos>*{min-width:0}
.edb .s3{grid-column:span 3}
.edb .s4{grid-column:span 4}
.edb .s5{grid-column:span 5}
.edb .s6{grid-column:span 6}
.edb .s7{grid-column:span 7}
.edb .s8{grid-column:span 8}
.edb .s12{grid-column:1/-1}
.edb .wb{border-top:2px solid var(--ink);padding-top:10px}
.edb .wb .id{font:400 11px var(--f-mono);letter-spacing:.04em;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.edb .wb h3,.edb .kb h3{margin:8px 0 6px;font:700 18px/1.5 var(--f-serif)}
.edb .wb p,.edb .wb li{font:500 15px/1.95 var(--f-serif)}
.edb .wb p{margin:0 0 4px}
.edb .wb ul{margin:6px 0 0;padding:0;list-style:none}
.edb .wb li{margin:0 0 6px}
.edb .wb li b,.edb .wb p b,.edb .kb p b{font-weight:700}
.edb .wb .sub{font:700 10px var(--f-mono);letter-spacing:.12em;color:var(--muted);display:block;margin-top:8px}
.edb .draft{font:400 10px var(--f-mono);color:var(--danger);border:1px solid var(--danger);padding:0 6px;letter-spacing:.06em}
.edb .kb{background:var(--ink);color:var(--bg);padding:18px 20px}
.edb .kb .id{font:400 11px var(--f-mono);letter-spacing:.04em;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.edb .kb .draft{color:var(--bg);border-color:var(--bg)}
.edb .kb .arrows{font:700 18px var(--f-mono);letter-spacing:.1em;margin-bottom:6px}
.edb .kb h3{font-size:17px;margin:4px 0 8px}
.edb .kb p{margin:0;font:500 14px/1.85 var(--f-serif)}
.edb .kb a{color:var(--bg)}
.edb .kb .lk{display:inline-block;margin-top:12px;font:700 11px var(--f-mono);text-decoration:none;border-bottom:1px solid var(--bg);letter-spacing:.04em}
.edb .kb .hd{font:700 10px var(--f-mono);letter-spacing:.2em;margin-bottom:10px}
.edb .lc{border-top:1px solid color-mix(in srgb,var(--bg) 35%,transparent);padding:8px 0}
.edb .lc:first-of-type{border-top:0}
.edb .lc .sy{font:800 30px/1 var(--f-display)}
.edb .lc .nm{font:700 13px/1.5 var(--f-serif);margin-top:4px}
.edb .lc .mt{font:400 10px var(--f-mono);letter-spacing:.06em;opacity:.78}
.edb .sp{border-top:1px solid color-mix(in srgb,var(--bg) 35%,transparent);padding:8px 0}
.edb .sp .cd{font:800 26px/1 var(--f-display)}
.edb .sp .nm{font:700 13px var(--f-mono);margin:3px 0 2px}
.edb .sp .ln{font:500 13px/1.7 var(--f-serif)}
.edb .nums{display:flex;gap:18px;margin:10px 0 12px;flex-wrap:wrap}
.edb .nums div{min-width:0}
.edb .nums b{display:block;font:800 30px/1 var(--f-display)}
.edb .nums i{font:400 10px var(--f-mono);font-style:normal;letter-spacing:.06em;opacity:.75}
.edb .kb .meta{font:400 11px var(--f-mono);letter-spacing:.06em;opacity:.85}
.edb .big-t{font:700 26px/1.3 var(--f-serif);margin:6px 0 2px}
.edb .kb .big-t{font:700 26px/1.3 var(--f-serif);margin:6px 0 2px}
.edb .kb .sm{font:500 13px/1.8 var(--f-serif);margin-top:8px}
.edb .kb .sm b{font:700 10px var(--f-mono);letter-spacing:.12em;display:block;opacity:.78}
.edb .val{font:800 clamp(40px,5vw,64px)/.95 var(--f-display);letter-spacing:-.01em}
.edb .mos>.v2 .val{font-size:clamp(30px,3.4vw,48px);white-space:nowrap}
.edb .val small{font:400 10px var(--f-mono);display:block;letter-spacing:.06em;margin-top:10px;opacity:.8}
.edb .gh{font:700 10px var(--f-mono);letter-spacing:.12em;color:var(--muted);margin-bottom:6px}
.edb .gt{width:100%;border-collapse:collapse;border-top:2px solid var(--ink);table-layout:fixed}
.edb .gt th:nth-child(1){width:64px}
.edb .gt th:nth-child(2){width:140px}
.edb .gt th:nth-child(3){width:130px}
.edb .gt th{font:700 10px var(--f-mono);letter-spacing:.12em;text-align:left;padding:8px 10px 8px 0;border-bottom:1px solid var(--ink);color:var(--muted)}
.edb .gt td{padding:12px 10px 12px 0;border-bottom:1px solid var(--line);vertical-align:top;font:500 13px/1.5 var(--f-serif)}
.edb .gt td.sym{font:700 16px var(--f-mono);white-space:nowrap}
.edb .gt td.sm small{display:block;color:var(--muted);font-size:11px}
.edb .al{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px}
.edb .al span{border:1px solid var(--ink);padding:4px 8px;font:500 12px/1.3 var(--f-serif);display:block;white-space:nowrap}
.edb .al span b{font:700 12px var(--f-mono);margin-right:4px}
.edb .al span small{display:block;font:10px var(--f-mono);color:var(--muted);min-height:13px}
.edb .more{display:inline-block;margin-top:12px;font:700 12px var(--f-mono);color:var(--marine);text-decoration:none;border-bottom:1px solid var(--marine)}
.edb .tail{display:flex;align-items:center;gap:20px;border-top:2px solid var(--ink);padding-top:12px}
.edb .tail .bc{flex:1;height:26px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 4px,var(--ink) 4px 5px,transparent 5px 8px,var(--ink) 8px 11px,transparent 11px 12px)}
.edb .tail a{font:700 12px var(--f-mono);text-decoration:none;border:1px solid var(--ink);padding:6px 12px;white-space:nowrap}
.edb .tail a:hover{background:var(--ink);color:var(--bg)}
.edb .eco{display:flex;gap:12px;border-top:2px solid var(--ink);padding-top:10px}
.edb .eco img{width:96px;height:96px;object-fit:cover;flex:0 0 96px;border:1px solid var(--ink);background:#07080a}
.edb .eco .id{font:400 11px var(--f-mono)}
.edb .eco b{display:block;font:700 16px/1.4 var(--f-serif)}
.edb .eco p{margin:2px 0 0;font:500 13px/1.7 var(--f-serif)}
.edb .eco p i{font:700 10px var(--f-mono);font-style:normal;color:var(--muted);letter-spacing:.1em;margin-right:4px}
.edb .stub{margin-top:18px;font:400 12px var(--f-mono);color:var(--muted);letter-spacing:.04em;border:1px dashed var(--line);padding:8px 12px}
.edb .foot{margin-top:60px;border-top:2px solid var(--ink);padding-top:12px;font:11px var(--f-mono);color:var(--muted);letter-spacing:.04em;line-height:1.8}
.edb .habl{color:inherit;text-decoration:underline}
.edb .bh{font:400 11px var(--f-mono);letter-spacing:.04em;display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:20px}
.edb .five{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:10px}
.edb .five b{display:block;font:800 30px/1 var(--f-display);margin-bottom:6px}
.edb .five span{display:block;font:500 13px/1.6 var(--f-serif)}
.edb .qg{display:grid;grid-template-columns:1fr 1fr;margin-top:10px}
.edb .qg div{border-top:1px solid var(--ink);padding:8px 10px 10px 0;min-width:0}
.edb .qg div:nth-child(even){border-left:1px solid var(--ink);padding-left:12px}
.edb .qg i{display:block;font:400 10px var(--f-mono);font-style:normal;color:var(--muted);letter-spacing:.06em;margin-bottom:3px}
.edb .qg span{font:500 14px/1.6 var(--f-serif)}
.edb .tg{display:inline-block;background:var(--ink);color:var(--bg);font:700 11px/1.6 var(--f-mono);font-style:normal;padding:2px 8px}
.edb .w3d iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#07080a;z-index:1}
.edb .w3d span{z-index:2}
.edb .go3d{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;background:#07080a;color:#f2f1ec;border:1px solid #f2f1ec;font:700 12px var(--f-mono);letter-spacing:.08em;padding:8px 14px;cursor:pointer;border-radius:0}
.edb .go3d:hover{background:#f2f1ec;color:#07080a}
.edb .go-eco{margin-top:6px;font:700 10px var(--f-mono);letter-spacing:.04em;background:none;color:var(--ink);border:1px solid var(--ink);padding:3px 8px;cursor:pointer;border-radius:0}
.edb .go-eco:hover{background:var(--ink);color:var(--bg)}
.edb .wb,.edb .kb,.edb .eco{scroll-margin-top:48px}
.edb .lg3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.edb .lt{border:2px solid var(--ink);padding:18px 20px;min-height:300px;display:flex;flex-direction:column;justify-content:flex-end}
.edb .lt.kb{border-color:var(--ink)}
.edb .lt.dash{border-style:dashed}
.edb .lt b{font:800 clamp(120px,17vw,210px)/.78 var(--f-display);margin-bottom:14px;display:block}
.edb .lt b.out{color:transparent;-webkit-text-stroke:2px var(--ink)}
.edb .lt h3{margin:0 0 4px;font:700 22px var(--f-serif)}
.edb .lt p{margin:0;font:500 15px/1.8 var(--f-serif)}
.edb .kb .val{font:800 clamp(44px,5vw,64px)/.95 var(--f-display)}
.edb .kv{margin-bottom:4px}
.edb .kv div{display:flex;justify-content:space-between;gap:8px;border-top:1px solid color-mix(in srgb,currentColor 30%,transparent);padding:4px 0;font:400 12px var(--f-mono)}
.edb .kv b{font-weight:700}
.edb .v1 .id{min-height:22px}
.edb .v1 .big-t{min-height:34px}
.edb .gh2{font:700 10px var(--f-mono);letter-spacing:.14em;margin:14px 0 6px;opacity:.78}
.edb .sel{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 12px}
.edb .sel div{border-top:1px solid currentColor;padding-top:4px}
.edb .sel b{display:block;font:800 18px/1.1 var(--f-display)}
.edb .sel i{font:400 10px var(--f-serif);font-style:normal;opacity:.8}
.edb .pl{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;border-top:1px solid color-mix(in srgb,currentColor 30%,transparent);padding:6px 0;font:700 13px var(--f-serif)}
.edb .pl img{width:40px;height:40px;object-fit:cover;flex:0 0 40px;border:1px solid currentColor}
.edb .pl span{flex:1}
.edb .pl small{display:block;font:400 10px var(--f-mono);opacity:.78}
.edb .pl em{font:700 11px var(--f-mono);font-style:normal}
.edb .sub2{font:700 14px var(--f-mono);border-top:1px solid color-mix(in srgb,currentColor 30%,transparent);padding-top:6px}
.edb .svg-d{display:block;width:100%;height:auto}
.edb .svg-m{display:none;width:100%;height:auto}
.edb .svg-d .t,.edb .svg-m .t{font:11px var(--f-mono)}
.edb .rul{position:relative;padding:56px 8px 30px;margin-bottom:14px}
.edb .rul .bar6{height:6px;background:var(--ink)}
.edb .rul .mk{position:absolute;top:0;transform:translateX(-50%);z-index:1}
.edb .rul .mk span{display:block;background:var(--ink);color:var(--bg);font:700 11px var(--f-mono);padding:5px 10px;white-space:nowrap}
.edb .rul .mk::after{content:"";display:block;width:1px;height:20px;background:var(--ink);margin:0 auto}
.edb .rul .tk{position:relative;height:22px;margin-top:4px}
.edb .rul .tk i{position:absolute;transform:translateX(-50%);font:700 12px var(--f-mono);font-style:normal}
.edb .rul .tk i::before{content:"";position:absolute;left:50%;top:-8px;height:6px;width:1px;background:var(--ink)}
.edb .stg{display:flex;align-items:flex-end;gap:14px}
.edb .stg div{flex:1;min-width:0;border:2px solid var(--ink);padding:10px;font:400 11px var(--f-mono);display:flex;flex-direction:column;justify-content:flex-end;color:var(--ink)}
.edb .stg div.dk{color:var(--bg)}
.edb .stg b{font:700 18px var(--f-serif);margin-top:4px}
.edb .flow{display:flex;align-items:stretch;gap:14px}
.edb .flow>div{flex:1;padding:18px 20px;min-width:0}
.edb .flow .wb2{border:2px solid var(--ink)}
.edb .flow h3{margin:8px 0 0;font:700 22px/1.4 var(--f-serif)}
.edb .flow .id{font:400 11px var(--f-mono)}
.edb .ar3 u{display:none;text-decoration:none}
.edb .flow h3{text-wrap:balance}
.edb .ar3 i{font-style:normal}
.edb .ar3{align-self:center;font:700 22px var(--f-mono);letter-spacing:.1em}
.edb .gl{padding-top:10px}
.edb .gl.wb{border-top:2px solid var(--ink)}
.edb .tm{display:grid;grid-template-columns:1fr;gap:2px;border-top:1px solid color-mix(in srgb,currentColor 30%,transparent);padding:10px 0}
.edb .tm b{font:700 18px var(--f-serif)}
.edb .tm span{font:400 13px var(--f-mono)}
.edb .tm em{font:400 11px var(--f-mono);font-style:normal;opacity:.8}
.edb .tm a{color:inherit}
.edb .gl .gh{font:700 10px var(--f-mono);letter-spacing:.14em;opacity:.78;color:inherit;margin-bottom:6px}
.edb .kb.gl{padding:18px 20px}
.edb #ED-08-01,.edb #ED-08-02,.edb #ED-08-03{scroll-margin-top:48px}
.edb .nl-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.edb .tx{border-top:1px solid var(--ink);margin-top:8px}
.edb .tx details>summary{list-style:none;cursor:pointer}
.edb .tx details>summary::-webkit-details-marker{display:none}
.edb .tn-r{display:grid;grid-template-columns:16px 52px minmax(0,1fr) 64px;align-items:baseline;gap:0 8px;padding:6px 4px;border-bottom:1px solid var(--line)}
.edb .tn-r::before{content:"";font:700 10px var(--f-mono);color:var(--muted)}
.edb .tx summary.tn-r::before{content:"▸"}
.edb .tx details[open]>summary.tn-r::before{content:"▾"}
.edb .tx summary.tn-r:hover{background:color-mix(in srgb,var(--ink) 6%,transparent)}
.edb .tx summary:focus-visible,.edb .tx a:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
.edb .tn-r .rk{font:700 10px var(--f-mono);letter-spacing:.08em;color:var(--muted)}
.edb .tn-r .nm{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 12px;min-width:0}
.edb .tn-r .la{font:italic 500 14px var(--f-serif)}
.edb .tn-r .zh{font:700 14px var(--f-serif)}
.edb .tn-r .zh small{font:400 10px var(--f-mono);color:var(--muted);margin-left:6px;letter-spacing:.04em}
.edb .tn-r .zh a{color:inherit}
.edb .tn-r .ct{font:700 12px var(--f-mono);text-align:right;white-space:nowrap}
.edb .tn-r .ct small{font-weight:400;color:var(--muted);margin-left:3px}
.edb .tn-r.sp-r .zh{text-decoration:none}
.edb .tx .tk{margin-left:7px;padding-left:14px;border-left:1px solid var(--line)}
.edb .tx .lf{color:var(--muted)}
.edb .nfl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;border:1px dashed var(--ink);padding:8px 10px;margin:8px 0 10px}
.edb .nfl select,.edb .nfl input{font:400 11px var(--f-mono);color:var(--muted);background:var(--bg);border:1px solid var(--line);border-radius:0;padding:5px 8px;letter-spacing:.04em}
.edb .nfl input{flex:1 1 180px;min-width:0}
.edb .nfl .tg{margin-left:auto}
.edb .tw{overflow-x:auto;border-top:2px solid var(--ink)}
.edb .ntb{width:100%;min-width:900px;border-collapse:collapse}
.edb .ntb th{font:700 10px var(--f-mono);letter-spacing:.1em;text-align:left;padding:8px 10px 8px 0;border-bottom:1px solid var(--ink);color:var(--muted);white-space:nowrap}
.edb .ntb td{padding:10px 10px 10px 0;border-bottom:1px solid var(--line);vertical-align:top;font:500 13px/1.5 var(--f-serif)}
.edb .ntb td.c{font:700 12px var(--f-mono);white-space:nowrap}
.edb .ntb td.c a{color:inherit}
.edb .ntb td.la{font-style:italic}
.edb .ntb td small{display:block;font:400 10px var(--f-mono);color:var(--muted);letter-spacing:.04em}
.edb .ntb td .draft{white-space:nowrap}
.edb .rc{display:grid;grid-template-columns:240px minmax(0,1fr);gap:14px;margin-top:10px}
.edb .rc .txb{padding:14px 16px 16px}
.edb .txb .hd{margin-bottom:6px}
.edb .txb dl{margin:0}
.edb .txb dl>div{display:grid;grid-template-columns:34px minmax(0,1fr);gap:6px;border-top:1px solid color-mix(in srgb,var(--bg) 35%,transparent);padding:5px 0}
.edb .txb dt{font:700 10px var(--f-mono);letter-spacing:.06em;opacity:.78;padding-top:2px}
.edb .txb dd{margin:0;font:500 13px/1.45 var(--f-serif)}
.edb .txb dd i{font-style:italic}
.edb .txb dd small{display:block;font:400 10px var(--f-mono);opacity:.78;letter-spacing:.04em}
.edb .txb .st{margin-top:10px;font:400 11px var(--f-mono);display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.edb .rc-g{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-content:start}
.edb .rc-g section{border-top:2px solid var(--ink);padding-top:8px;min-width:0}
.edb .rc-g h4{margin:0 0 4px;font:700 10px var(--f-mono);letter-spacing:.14em;color:var(--muted)}
.edb .rc-g dl{margin:0}
.edb .rc-g dl>div{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:8px;border-top:1px solid var(--line);padding:5px 0}
.edb .rc-g dl>div:first-child{border-top:0}
.edb .rc-g dt{font:400 10px var(--f-mono);letter-spacing:.06em;color:var(--muted);padding-top:2px}
.edb .rc-g dd{margin:0;font:500 13px/1.5 var(--f-serif);min-width:0}
.edb .rc-g dd i{font-style:italic}
.edb .rc-g dd a{color:inherit}
.edb .rc-g dd.u{font:400 12px var(--f-mono);color:var(--muted)}
@media (max-width:700px){.edb .hero{height:auto;min-height:0}
.edb .sky{position:relative;inset:auto;height:300px}
.edb .frame{left:50%;top:50%;width:46%;height:46%}
.edb .idx{display:none}
.edb .stack{display:flex;flex-direction:column;align-items:stretch;gap:12px;position:static;padding:14px 16px 0}
.edb .stack .hab,.edb .stack .lab{position:static;width:auto}
.edb .hab{flex-direction:column-reverse;align-items:stretch;gap:0}
.edb .rd{justify-content:space-between;padding:8px 2px 0;gap:8px;background:transparent}
.edb .rd .f.x1,.edb .rd .f.x2{display:none}
.edb .ths{gap:6px}
.edb .ths .ar-b{display:none}
.edb .th img{width:100%}
.edb .lab{padding:14px 0 0;border-top:1px solid #f2f1ec59}
.edb .lab h1{font-size:34px;margin:6px 0 4px}
.edb .lab .zh{font-size:16px;margin-bottom:8px}
.edb .down{position:static;transform:none;display:block;text-align:center;margin:12px 16px 16px;border:1px solid #f2f1ec59}
.edb .cross,.edb .frame .x{display:none}
.edb .ttag{left:76px}
.edb .tn-r{grid-template-columns:12px 36px minmax(0,1fr) auto;gap:0 6px}
.edb .tn-r .nm{grid-template-columns:1fr;gap:0}
.edb .tx .tk{margin-left:5px;padding-left:7px}
.edb .rc{grid-template-columns:1fr}
.edb .rc-g{grid-template-columns:1fr}
.edb .rc-g dl>div{grid-template-columns:6.5em minmax(0,1fr)}
.edb .five{grid-template-columns:1fr;gap:10px}
.edb .five div{display:grid;grid-template-columns:40px 1fr;gap:8px;align-items:start}
.edb .five b{margin:0;font-size:26px}
.edb .mos>.pr{grid-column:span 6;min-height:0;aspect-ratio:1}
.edb .lg3{grid-template-columns:1fr}
.edb .lt{min-height:190px}
.edb .lt b{font-size:110px}
.edb .svg-d{display:none}
.edb .svg-m{display:block}
.edb .stg{gap:6px}
.edb .stg div{padding:4px;font-size:10px}
.edb .stg b{font-size:12px;white-space:nowrap}
.edb .flow{flex-direction:column;gap:0}
.edb .ar3{align-self:center;margin:8px 0}
.edb .ar3 i{display:none}
.edb .ar3 u{display:inline}
.edb .nums{flex-wrap:nowrap;gap:12px}
.edb .nums b{font-size:26px;white-space:nowrap}
.edb .ttl{flex-direction:column;gap:10px}
.edb .ttl h2,.edb .ttl h2.lg{font-size:clamp(30px,10.5vw,44px)}
.edb .ttl .rt{text-align:left;max-width:none;padding-top:0}
.edb .flds{grid-template-columns:1fr 1fr}
.edb .flds .ar{display:none}
.edb .pls{grid-template-columns:1fr}
.edb .pls .box{height:150px}
.edb .big3{flex-direction:row;height:auto;gap:12px}
.edb .big3 .w3d{flex:1 1 0;height:auto;aspect-ratio:1}
.edb .big3 .box{width:auto;flex:1 1 0;order:0;height:auto;aspect-ratio:1}
.edb .mos{gap:12px}
.edb .mos>*{grid-column:1/-1}
.edb .mos>.v2{grid-column:span 6}
.edb .val{font-size:44px}
.edb .mos>.v2 .val{font-size:clamp(22px,7vw,28px)}
.edb .gt thead{display:none}
.edb .gt,.edb .gt tbody,.edb .gt tr,.edb .gt td{display:block;width:100%}
.edb .gt tr{border-bottom:1px solid var(--line);padding:10px 0}
.edb .gt td{border:0;padding:3px 0}
.edb .tail{flex-wrap:wrap}
}
:root[data-theme="dark"] .edb .pfig{background:#ebeae5;color:#121211}
:root[data-theme="dark"] .edb .pfig figcaption{border-top-color:#121211}
:root[data-theme="dark"] .edb .pfig figcaption b{background:#121211;color:#ebeae5}
:root[data-theme="dark"] .edb .pfig figcaption i{color:#5f5e58}
:root[data-theme="dark"] .edb .pth{--ink:#121211;--bg:#ebeae5;--muted:#5f5e58;background:#ebeae5;color:#121211}
:root[data-theme="dark"] .edb .pidx{--ink:#121211;--bg:#ebeae5;--muted:#5f5e58;background:#ebeae5;color:#121211}
:root[data-theme="dark"] .edb{--muted:#c4c3bd}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .edb .pfig{background:#ebeae5;color:#121211}
:root:not([data-theme="light"]) .edb .pfig figcaption{border-top-color:#121211}
:root:not([data-theme="light"]) .edb .pfig figcaption b{background:#121211;color:#ebeae5}
:root:not([data-theme="light"]) .edb .pfig figcaption i{color:#5f5e58}
:root:not([data-theme="light"]) .edb .pth{--ink:#121211;--bg:#ebeae5;--muted:#5f5e58;background:#ebeae5;color:#121211}
:root:not([data-theme="light"]) .edb .pidx{--ink:#121211;--bg:#ebeae5;--muted:#5f5e58;background:#ebeae5;color:#121211}
:root:not([data-theme="light"]) .edb{--muted:#c4c3bd}}
`,
hero:`<div class="hw">
<section class="hero" id="edb-hero">
  <div class="sky"><img class="land" id="edb-land" data-es="img/biome-land-poster.jpg" alt=""><video class="land" id="edb-landv" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
  <div class="bk vtag">FIELD ARCHIVE／ED-00…ED-08</div>
  <div class="bk ttag">ALGARANCE 星域邊境生態圈</div>
  <i class="cross l"></i><i class="cross t"></i>
  <div class="frame"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><i class="x"></i>
    <div class="cap" id="edb-fcap">圖版 01 ｜ ST.3 水域邊緣</div></div>
  </div>
  <div class="stack">
    <div class="hab">
      <div class="rd" id="edb-rd">
        <div class="f x1"><i>暫名</i><b data-k="n">紗潮淺灘</b></div>
        <div class="f"><i>溫度</i><b data-k="t">22 °C</b></div>
        <div class="f"><i>光照強度</i><b data-k="l">0.8</b></div>
        <div class="f"><i>濕度</i><b data-k="h">1</b></div>
        <div class="f x2"><i>流動</i><b data-k="f">0.6</b></div>
      </div>
      <div class="ths" id="edb-ths">
        <button class="ar-b" type="button" data-d="-1" aria-label="上一個棲息地" disabled>‹</button>
        <div class="thv" id="edb-thv"><div class="trk" id="edb-trk"></div></div>
        <button class="ar-b" type="button" data-d="1" aria-label="下一個棲息地" disabled>›</button>
      </div>
    </div>
    <div class="bk lab">
      <div class="k">FIELD.ARCHIVE</div>
      <h1><span>FIELD</span><span class="out">ARCHIVE</span></h1>
      <div class="zh">生態資料庫</div>
      <div class="r"><span>CHAPTERS<small>章</small></span><b>09</b></div>
      <div class="r"><span>ENTRIES<small>條目</small></span><b>30</b></div>
      <div class="r"><span>PLATES<small>圖版</small></span><b>09</b></div>
      <span class="bar"></span>
    </div>
  </div>
  <a class="down" href="#pages" data-go>↓ 往下看資料</a>
</section>
<div role="navigation" class="idx" id="edb-idx"></div>
</div>
<div role="navigation" class="cnav" id="edb-cnav"></div>`,
foot:`<div class="foot">本頁為版面試排。行星名、植物名與世界觀文字為草案，尚未定案。</div>`,
ch:{
 '00':`<div class="ttl"><h2><span class="w">reading//</span><wbr><span class="w">legend</span></h2><div class="rt"><b>凡例</b><span>ED-00</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>${TERMS.code}規則</i><b>ED-章-條</b></div>
    <div><i>證據等級</i><b>A／B／C</b></div>
    <div><i>遺傳資料</i><b>基因庫</b></div>
    <div><i>環境數值</i><b>棲息地</b></div>
    <div><i>條目</i><b>ED-00-01…04</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="wb" style="margin-bottom:14px"><div class="id">■ ED-00-02　證據等級 <span class="draft">草案</span></div></div>
    <div class="lg3">
      <div class="lt kb"><b>A</b><h3>實測</h3><p>有量測或登錄資料。</p></div>
      <div class="lt"><b class="out">B</b><h3>推論</h3><p>由實測資料推定，尚無直接量測。</p></div>
      <div class="lt dash"><b>C</b><h3>未證實</h3><p>僅有目擊或單一來源。</p></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="kb s7"><div class="id">ED-00-01 ｜ <span class="draft">草案</span></div><h3>${TERMS.code}</h3><div class="val">ED-章-條</div><p style="margin-top:10px">每一條目有固定${TERMS.code} ED-章-條。引用時寫${TERMS.code}，不寫頁碼。</p></div>
    <div class="wb s5"><div class="id">■ ED-00-03　— <span class="draft">草案</span></div><h3>與其他分頁的關係</h3>
      <p>遺傳資料以「基因庫」為準，環境數值以「棲息地」為準；本資料庫只寫說明，不另存一份數值。</p></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-00-04　— <span class="draft">草案</span></div><h3>名稱</h3>
      <p>行星名、植物名為暫名，定名後舊名列入名詞表。</p></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '01':`<div class="ttl"><h2><span class="w">planet//</span><wbr><span class="w">survey</span></h2><div class="rt"><b>行星概況</b><span>ED-01</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>行星暫名</i><b>未定</b></div>
    <div><i>地表重力</i><b>1.0 g</b></div>
    <div><i>一日</i><b>約 26 標準時</b></div>
    <div><i>衛星</i><b>2</b></div>
    <div><i>環蝕季</i><b>數十日</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <img class="plate-img" data-es="img/plate-landing.jpg" alt="圖版 01">
    <div class="cap2">圖版 01 ｜ 水域邊緣，朝向同星系的氣態巨行星（開場最後一格）</div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="kb s3 v2"><div class="val">1.0 g<small>地表重力 ｜ A</small></div></div>
    <div class="kb s3 v2"><div class="val">≈26 h<small>一日（標準時）｜ B</small></div></div>
    <div class="kb s3 v2"><div class="val">2<small>衛星 ｜ A</small></div></div>
    <div class="kb s3 v2"><div class="val">有<small>行星環 ｜ A</small></div></div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-01-01　B 推論 <span class="draft">草案</span></div><h3>主星</h3>
      <p>偏橙的恆星，光譜峰值比太陽偏長波。到達地表的光偏紅橙、藍光少。</p></div>
    <div class="wb s6"><div class="id">■ ED-01-02　A 重力；B 自轉 <span class="draft">草案</span></div><h3>重力與自轉</h3>
      <p>地表重力約 1.0 g。一日約 26 標準時。</p></div>
    <div class="wb s6"><div class="id">■ ED-01-03　B 推論 <span class="draft">草案</span></div><h3>行星環與衛星</h3>
      <p>有行星環與兩顆衛星。環的影子隨季節掃過中低緯度，形成數十日昏暗的「環蝕季」。</p></div>
    <div class="wb s6"><div class="id">■ ED-01-04　A 實測 <span class="draft">草案</span></div><h3>夜空</h3>
      <p>可見同星系的氣態巨行星。</p></div>
  </div>
  <div class="slot bleed dk"><b>三維星系圖（預留）</b><p>左右無邊界的大橫幅：三維的星系，預設鎖定本行星的 3D 模型與重要衛星；可拖曳旋轉、拉近拉遠。之後有其他行星時，點了會拉遠、移動、再拉近飛過去。</p></div>`,
 '02':`<div class="ttl"><h2><span class="w">bio//</span><wbr><span class="w">regions</span></h2><div class="rt"><b>生物地理區</b><span>ED-02</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>測站</i><b>5</b></div>
    <div><i>ST.1 高山</i><b>雪嚎稜線</b></div>
    <div><i>ST.2 雨林</i><b>綠幕林冠</b></div>
    <div><i>ST.3 水域邊緣</i><b>紗潮淺灘</b></div>
    <div><i>條目</i><b>ED-02-01…06</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="slot dk map"><b>立體世界地圖（預留）</b><p>全像沙盤式的立體地圖：可旋轉、拉近拉遠、點選棲息地查看。之後與棲息地系統互通。</p></div>
  <div class="big">
<svg class="svg-d" viewBox="0 0 1160 300" role="img" aria-label="樣帶剖面圖" xmlns="http://www.w3.org/2000/svg">
<path d="M0,150 L60,112 L120,86 L185,70 L240,88 L290,115 L340,140 L400,158 L470,166 L580,170 L650,176 L720,190 L790,205 L860,218 L920,228 L975,235 L1040,246 L1100,252 L1160,258 L1160,300 L0,300 Z" style="fill:var(--soft)"/>
<g style="stroke:var(--ink)" stroke-width="1" fill="none"><line x1="0" x2="1160" y1="112" y2="112" stroke-dasharray="2 4"/><line x1="0" x2="1160" y1="135" y2="135" stroke-dasharray="2 4"/><line x1="0" x2="1160" y1="222" y2="222" stroke-dasharray="2 4"/></g>
<g class="t" style="fill:var(--muted)"><text x="4" y="108">雪線</text><text x="4" y="131">林冠</text><text x="4" y="218">大潮線</text></g>
<g style="stroke:var(--ink)" stroke-width="1"><line x1="185" x2="185" y1="26" y2="63"/><line x1="580" x2="580" y1="26" y2="163"/><line x1="975" x2="975" y1="26" y2="228"/></g>
<polyline points="0,157 60,119 120,93 185,77 240,95 290,122 340,147 400,165 470,173 580,177 650,183 720,197 790,212 860,225 920,235 975,242 1040,253 1100,259 1160,265" fill="none" style="stroke:var(--ink)" stroke-width="1" stroke-linejoin="round"/>
<polyline points="0,150 60,112 120,86 185,70 240,88 290,115 340,140 400,158 470,166 580,170 650,176 720,190 790,205 860,218 920,228 975,235 1040,246 1100,252 1160,258" fill="none" style="stroke:var(--ink)" stroke-width="5" stroke-linejoin="miter"/>
<g style="fill:var(--ink)"><rect x="185" y="4" width="172" height="22"/><rect x="580" y="4" width="172" height="22"/><rect x="975" y="4" width="178" height="22"/></g>
<g class="t" style="fill:var(--bg);font-weight:700"><text x="191" y="19">ST.1 高山 雪嚎稜線</text><text x="586" y="19">ST.2 雨林 綠幕林冠</text><text x="981" y="19">ST.3 水域邊緣 紗潮淺灘</text></g>
<g style="fill:var(--ink)"><rect x="177" y="62" width="16" height="16"/><rect x="572" y="162" width="16" height="16"/><rect x="967" y="227" width="16" height="16"/></g>
<g style="stroke:var(--ink)" stroke-width="1"><line x1="270" y1="102" x2="270" y2="62"/><line x1="700" y1="186" x2="700" y2="120"/><line x1="860" y1="218" x2="860" y2="182"/><line x1="1060" y1="248" x2="1060" y2="212"/></g>
<g style="stroke:var(--ink);fill:var(--bg)" stroke-width="1"><rect x="265" y="52" width="10" height="10"/><rect x="695" y="110" width="10" height="10"/><rect x="855" y="172" width="10" height="10"/><rect x="1055" y="202" width="10" height="10"/></g>
<g style="fill:var(--bg)"><rect x="706" y="106" width="106" height="18"/></g><g class="t" style="fill:var(--ink)"><text x="282" y="61">a_bowl 聚光盞</text><text x="712" y="119">r_veil 垂燈樹</text><text x="846" y="181" text-anchor="end">w_stilt 踩潮樹</text><text x="1047" y="211" text-anchor="end">w_joint 節潮筍</text></g>
<circle cx="1118" cy="62" r="14" fill="none" style="stroke:var(--ink)" stroke-width="2"/><circle cx="1118" cy="62" r="4" style="fill:var(--ink)"/>
<text class="t" x="1096" y="66" text-anchor="end" style="fill:var(--ink)">主星（偏橙）</text>
<line x1="1050" y1="88" x2="1148" y2="130" style="stroke:var(--ink)" stroke-width="6"/><line x1="1046" y1="96" x2="1144" y2="138" style="stroke:var(--ink)" stroke-width="1"/>
<text class="t" x="1148" y="166" text-anchor="end" style="fill:var(--ink)">行星環的影子＝環蝕季</text>
</svg><svg class="svg-m" viewBox="0 0 390 190" role="img" aria-label="樣帶剖面圖（手機）" xmlns="http://www.w3.org/2000/svg">
<path d="M0,84 L40,56 L70,36 L100,52 L140,80 L195,108 L240,116 L280,132 L310,148 L325,154 L390,162 L390,190 L0,190 Z" style="fill:var(--soft)"/>
<g style="stroke:var(--ink)" stroke-width="1" stroke-dasharray="2 4"><line x1="0" x2="390" y1="68" y2="68"/><line x1="0" x2="390" y1="92" y2="92"/><line x1="0" x2="390" y1="138" y2="138"/></g>
<g style="fill:var(--muted)" font-size="10" class="t"><text x="3" y="65">雪線</text><text x="3" y="89">林冠</text><text x="3" y="135">大潮線</text></g>
<g style="stroke:var(--ink)" stroke-width="1"><line x1="70" x2="70" y1="22" y2="30"/><line x1="195" x2="195" y1="22" y2="101"/><line x1="325" x2="325" y1="22" y2="147"/></g>
<polyline points="0,90 40,62 70,42 100,58 140,86 195,114 240,122 280,138 310,154 325,160 390,168" fill="none" style="stroke:var(--ink)" stroke-width="1"/>
<polyline points="0,84 40,56 70,36 100,52 140,80 195,108 240,116 280,132 310,148 325,154 390,162" fill="none" style="stroke:var(--ink)" stroke-width="4"/>
<g style="fill:var(--ink)"><rect x="40" y="4" width="60" height="16"/><rect x="165" y="4" width="60" height="16"/><rect x="278" y="4" width="94" height="16"/></g>
<g class="t" style="fill:var(--bg);font-weight:700" font-size="10"><text x="45" y="15">ST.1 高山</text><text x="170" y="15">ST.2 雨林</text><text x="283" y="15">ST.3 水域邊緣</text></g>
<g style="fill:var(--ink)"><rect x="64" y="30" width="12" height="12"/><rect x="189" y="102" width="12" height="12"/><rect x="319" y="148" width="12" height="12"/></g>
<g style="stroke:var(--ink)" stroke-width="1"><line x1="115" y1="40" x2="115" y2="62"/><line x1="235" y1="76" x2="235" y2="115"/><line x1="290" y1="112" x2="290" y2="140"/><line x1="355" y1="124" x2="355" y2="161"/></g>
<g style="stroke:var(--ink);fill:var(--bg)" stroke-width="1"><rect x="110" y="30" width="10" height="10"/><rect x="230" y="66" width="10" height="10"/><rect x="285" y="102" width="10" height="10"/><rect x="350" y="114" width="10" height="10"/></g>
<circle cx="362" cy="48" r="9" fill="none" style="stroke:var(--ink)" stroke-width="2"/><circle cx="362" cy="48" r="3" style="fill:var(--ink)"/>
<text class="t" x="362" y="68" text-anchor="middle" font-size="10" style="fill:var(--ink)">主星</text>
</svg>
    <div class="cap2">A ←——— 樣帶 A–A′（示意，未按比例）———→ A′</div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="kb s4 v1">
      <div class="id">ST.1 ｜ 雪嚎稜線 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">高山</div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>2 °C</b></div><div><span>光照強度</span><b>0.9</b></div><div><span>流動（水流／風）</span><b>0.7</b></div><div><span>食物豐度</span><b>0.3</b></div><div><span>濕度</span><b>0.4</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.3</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.65</b><i>冷</i></div><div><b>0.10</b><i>暗</i></div><div><b>0.70</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.70</b><i>貧瘠</i></div><div><b>0.50</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-03-12"><img data-es="img/plants/a_bowl.jpg" alt=""><span>聚光盞<small>a_bowl</small></span><em>→ ED-03-12</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Boreal ssp.</div>
    </div>
    <div class="wb s4 v1">
      <div class="id">ST.2 ｜ 綠幕林冠 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">雨林</div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>22 °C</b></div><div><span>光照強度</span><b>0.4</b></div><div><span>流動（水流／風）</span><b>0.1</b></div><div><span>食物豐度</span><b>0.9</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.60</b><i>暗</i></div><div><b>0.10</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.10</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-03-10"><img data-es="img/plants/r_veil.jpg" alt=""><span>垂燈樹<small>r_veil</small></span><em>→ ED-03-10</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Verdant ssp.</div>
    </div>
    <div class="kb s4 v1">
      <div class="id">ST.3 ｜ 紗潮淺灘 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">水域邊緣</div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>22 °C</b></div><div><span>光照強度</span><b>0.8</b></div><div><span>流動（水流／風）</span><b>0.6</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.20</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.60</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-03-11"><img data-es="img/plants/w_joint.jpg" alt=""><span>節潮筍<small>w_joint</small></span><em>→ ED-03-11</em></a><a class="pl" href="#ED-03-13"><img data-es="img/plants/w_stilt.jpg" alt=""><span>踩潮樹<small>w_stilt</small></span><em>→ ED-03-13</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Tidal Veil ssp.</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s6 v1">
      <div class="id">ST.4 ｜ 鯨骨丘陵 ｜ 已登錄的棲息地</div><div class="big-t" style="margin-top:2px">草原</div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>18 °C</b></div><div><span>光照強度</span><b>0.75</b></div><div><span>流動（水流／風）</span><b>0.7</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>0.35</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.12</b></div><div><span>日照</span><b>13 小時</b></div><div><span>異常度</span><b>2</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.25</b><i>暗</i></div><div><b>0.70</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.20</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-03-19"><img data-es="img/turn/b_grass.jpg" alt=""><span>伏風絲<small>b_grass</small></span><em>→ ED-03-19</em></a><a class="pl" href="#ED-03-22"><img data-es="img/turn/b_vine.jpg" alt=""><span>攀肋藤<small>b_vine</small></span><em>→ ED-03-22</em></a>
      <div class="gh2">備註</div><div class="sub2">Whale Bone Hill ｜ 異常度的來源（地下骸骨）未定案</div>
    </div>
    <div class="kb s6 v1">
      <div class="id">ST.5 ｜ 溺影海溝 ｜ 已登錄的棲息地</div><div class="big-t" style="margin-top:2px">深淵</div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>2 °C</b></div><div><span>光照強度</span><b>0.02</b></div><div><span>流動（水流／風）</span><b>0.15</b></div><div><span>食物豐度</span><b>0.12</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div><div><span>日照</span><b>0 小時</b></div><div><span>異常度</span><b>3.5</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.65</b><i>冷</i></div><div><b>0.98</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.15</b><i>潮</i></div><div><b>0.88</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-03-14"><img data-es="img/turn/t_veil.jpg" alt=""><span>溺紗帶<small>t_veil</small></span><em>→ ED-03-14</em></a><a class="pl" href="#ED-03-17"><img data-es="img/turn/t_lure.jpg" alt=""><span>釣燈<small>t_lure</small></span><em>→ ED-03-17</em></a>
      <div class="gh2">備註</div><div class="sub2">Drowned Trench ｜ 能量來源（裂隙滲出物）未定案</div>
    </div>
  </div>
  <div class="slot tbl"><b>棲息地參數表（動態，預留）</b><p>由棲息地系統帶入的參數放這裡，欄與列跟著資料增減。</p>
    <table><thead><tr><th>參數</th><th>ST.1 高山</th><th>ST.2 雨林</th><th>ST.3 水域邊緣</th><th>ST.4 草原</th><th>ST.5 深淵</th></tr></thead><tbody><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr></tbody></table></div>
  <div class="mos">
    <div class="wb s3"><div class="id">■ ED-02-01　B 推論 <span class="draft">草案</span></div><h3>高山</h3>
      <p>低溫、強風、雪線以上；環的影子造成晝夜溫差大。</p></div>
    <div class="wb s3"><div class="id">■ ED-02-02　A 林下光譜；B 其餘 <span class="draft">草案</span></div><h3>雨林</h3>
      <p>高濕、林下昏暗、冷光體密度高。</p></div>
    <div class="wb s3"><div class="id">■ ED-02-03　B 推論 <span class="draft">草案</span></div><h3>水域邊緣</h3>
      <p>潮間帶到高山湖泊與溪瀑；兩顆衛星與行星環使潮差大而節律複雜。</p></div>
    <div class="wb s3"><div class="id">■ ED-02-04　A 實測 <span class="draft">草案</span></div><h3>與「棲息地」分頁的對應</h3>
      <p>本章是自然分布區；商店販售的「棲息地」是養殖艙環境，兩者不同。</p></div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-02-05　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>草原</h3>
      <p>多風的緩丘，沒有樹；成排的巨大肋骨露出地面，丘間有青綠色的水窪。日照 13 小時，入夜有霧與星。</p></div>
    <div class="wb s6"><div class="id">■ ED-02-06　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>深淵</h3>
      <p>沒有日光的海溝底：冷、幾乎沒有水流、食物極少。光來自生物和一座碎裂發光的穹狀殼（裂殼穹，暫名）。</p></div>
  </div>`,
 '03':`<div class="ttl"><h2 class="lg"><span class="w">flora//</span><wbr><span class="w">symbionts</span></h2><div class="rt"><b>植物相與共生體</b><span>ED-03</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>類群</i><b>光軸植物</b></div>
    <div><i>繁殖器官</i><b>光囊</b></div>
    <div><i>共生體</i><b>冷光體</b></div>
    <div><i>逐種條目</i><b>14</b></div>
    <div><i>圖鑑圖</i><b>4</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big big3">
    <figure class="w3d ecoph"><img data-es="img/eco/head.jpg" alt="垂燈樹 生態照片"><span>野外攝影 ｜ ED-03-10 垂燈樹 ｜ ST.2 綠幕林冠</span></figure>
    <div class="box pidx"><a data-plate="r_veil" title="圖版 03-10 垂燈樹"><img data-es="img/plates/r_veil-full.png" alt="垂燈樹" loading="lazy"><span>03-10</span></a><a data-plate="w_joint" title="圖版 03-11 節潮筍"><img data-es="img/plates/w_joint-full.png" alt="節潮筍" loading="lazy"><span>03-11</span></a><a data-plate="a_bowl" title="圖版 03-12 聚光盞"><img data-es="img/plates/a_bowl-full.png" alt="聚光盞" loading="lazy"><span>03-12</span></a><a data-plate="w_stilt" title="圖版 03-13 踩潮樹"><img data-es="img/plates/w_stilt-full.png" alt="踩潮樹" loading="lazy"><span>03-13</span></a></div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s4"><div class="id">■ ED-03-01　B 推論 <span class="draft">草案</span></div><h3>光軸植物</h3>
      <p>當地植物只有「軸」一種器官：壓扁了行光合、膨大了儲存、往下長了當支柱。生長點在基部，尖端最老。分枝是二叉。</p></div>
    <div class="wb s4"><div class="id">■ ED-03-02　B 推論 <span class="draft">草案</span></div><h3>光囊</h3>
      <p>沒有花。繁殖器官是孢子囊外包一層養著冷光體的組織，用光引來傳播者。</p></div>
    <div class="wb s4"><div class="id">■ ED-03-03　A 林下光譜實測；B 共生關係 <span class="draft">草案</span></div><h3>冷光體</h3>
      <p>林下植物與部分動物體內同一類會發冷光的共生微生物。</p></div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/r_veil.jpg" alt="垂燈樹 生態照片"><span>野外攝影 ｜ ED-03-10 垂燈樹</span></figure>
    <div class="w3d turn pr s3" data-code="r_veil"><video muted loop playsinline preload="none" data-ep="img/turn/r_veil.jpg" data-vs="img/turn/r_veil.mp4" aria-label="垂燈樹 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="r_veil">圖版 03-10 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-10 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">垂燈樹</div>
      <div class="meta">r_veil ｜ <a class="habl" href="#ch-02">雨林（ST.2 綠幕林冠）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>暗</i></div><div><b>0.91</b><i>光器亮度</i></div><div><b>0.93</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>高處才分枝的喬木</div>
      <div class="sm"><b>演化理由</b>林冠層擋光，光器掛在枝下才看得到：枝端垂下成串的光珠絲，每顆光珠是一個光囊。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-10　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>高處才分枝的單幹</span></div><div><b>2</b><span>枝端垂下成串光珠絲</span></div><div><b>3</b><span>每顆光珠是一個光囊</span></div><div><b>4</b><span>光器掛在枝下、朝下發光</span></div><div><b>5</b><span>葉面大而薄，收林下弱光</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-10　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年，環蝕季最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-10 垂燈樹 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/w_joint.jpg" alt="節潮筍 生態照片"><span>野外攝影 ｜ ED-03-11 節潮筍</span></figure>
    <div class="w3d turn pr s3" data-code="w_joint"><video muted loop playsinline preload="none" data-ep="img/turn/w_joint.jpg" data-vs="img/turn/w_joint.mp4" aria-label="節潮筍 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="w_joint">圖版 03-11 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-11 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">節潮筍</div>
      <div class="meta">w_joint ｜ <a class="habl" href="#ch-02">水域邊緣（ST.3 紗潮淺灘）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.50</b><i>儲存</i></div></div>
      <div class="sm"><b>體制</b>節狀肉質軸，沒有葉</div>
      <div class="sm"><b>演化理由</b>每節是一個生長單位，鹽存滿了整節脫落。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-11　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>節狀肉質軸，沒有葉</span></div><div><b>2</b><span>每節是一個生長單位</span></div><div><b>3</b><span>鹽存滿了整節脫落</span></div><div><b>4</b><span>軸身儲水</span></div><div><b>5</b><span>成叢直立</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-11　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>大潮前後</span></div><div><i>毒性</i><em class="tg">脫落的鹽節有刺激性</em></div><div><i>繁殖方式</i><span>脫落的節隨潮漂走再生根</span></div><div><i>可否食用</i><em class="tg">嫩節可，需去鹽</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-11 節潮筍 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/a_bowl.jpg" alt="聚光盞 生態照片"><span>野外攝影 ｜ ED-03-12 聚光盞</span></figure>
    <div class="w3d turn pr s3" data-code="a_bowl"><video muted loop playsinline preload="none" data-ep="img/turn/a_bowl.jpg" data-vs="img/turn/a_bowl.mp4" aria-label="聚光盞 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="a_bowl">圖版 03-12 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-12 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">聚光盞</div>
      <div class="meta">a_bowl ｜ <a class="habl" href="#ch-02">高山（ST.1 雪嚎稜線）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.65</b><i>冷</i></div><div><b>0.70</b><i>風</i></div><div><b>0.81</b><i>蠟被</i></div></div>
      <div class="sm"><b>體制</b>蓮座＋一根短軸</div>
      <div class="sm"><b>演化理由</b>拋物面的反光苞把主星的光聚到中央的孢子囊，囊溫高於氣溫，孢子才熟得了。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-12　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>貼地蓮座＋一根短軸</span></div><div><b>2</b><span>拋物面反光苞</span></div><div><b>3</b><span>中央孢子囊溫度高於氣溫</span></div><div><b>4</b><span>表面厚蠟被</span></div><div><b>5</b><span>矮，貼地避風</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-12　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>短夏，晴日正午</span></div><div><i>毒性</i><em class="tg">無</em></div><div><i>繁殖方式</i><span>孢子靠風</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-12 聚光盞 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/w_stilt.jpg" alt="踩潮樹 生態照片"><span>野外攝影 ｜ ED-03-13 踩潮樹</span></figure>
    <div class="w3d turn pr s3" data-code="w_stilt"><video muted loop playsinline preload="none" data-ep="img/turn/w_stilt.jpg" data-vs="img/turn/w_stilt.mp4" aria-label="踩潮樹 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="w_stilt">圖版 03-13 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-13 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">踩潮樹</div>
      <div class="meta">w_stilt ｜ <a class="habl" href="#ch-02">水域邊緣（ST.3 紗潮淺灘）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>潮</i></div><div><b>1.00</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>支柱根把樹冠架在大潮線以上</div>
      <div class="sm"><b>演化理由</b>支柱根的數量跟著潮差走。樹腳一片朝天的吸氣軸，樹冠掛浮囊；潮間帶缺氧。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-13　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>支柱根把樹冠架高</span></div><div><b>2</b><span>樹腳朝天的吸氣軸</span></div><div><b>3</b><span>樹冠掛浮囊</span></div><div><b>4</b><span>支柱根數量跟著潮差</span></div><div><b>5</b><span>三種生態型<span style="white-space:nowrap">（13a～c）</span></span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-13　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年，小潮期較多</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>浮囊帶著幼株漂走</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-13 踩潮樹 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos">
    <div class="eco s4"><img data-es="img/plants/w_stiltT.jpg" alt="">
      <div><div class="id">ED-03-13a</div><b>高桿型</b><p><i>樹形</i>單桿拔高、樹冠窄而稀，枝上垂下氣生根</p><p><i>理由</i>站在最深的潮溝邊，要高過大潮線</p></div></div>
    <div class="eco s4"><img data-es="img/plants/w_stiltL.jpg" alt="">
      <div><div class="id">ED-03-13b</div><b>矮張型</b><p><i>樹形</i>矮、枝橫張成傘，浮囊又多又大</p><p><i>理由</i>站在高潮線附近，不必拔高</p></div></div>
    <div class="eco s4"><img data-es="img/plants/w_stiltB.jpg" alt="">
      <div><div class="id">ED-03-13c</div><b>枯立型</b><p><i>樹形</i>葉掉光，只剩軸、少數浮囊和光器</p><p><i>理由</i>被潮水淹過頭的老株</p></div></div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <figure class="w3d ecoph s8"><img data-es="img/biome-trench-poster.jpg" alt="溺影海溝" loading="lazy"><span>場景 ｜ ST.5 溺影海溝</span></figure>
    <div class="wb s4"><div class="id">■ ST.5 溺影海溝 <span class="draft">草案</span></div><h3>溺影海溝的植物相</h3><p>光照 0.02，捕光色素沒有收入，這裡的光軸植物都不留色素：白、淡藍、半透明。能量來自裂殼穹與裂隙的滲出物，由共生菌轉手（佔位，未定案）。五種：溺紗帶、叉骨枝、影扇、釣燈、沉壺。</p></div>
  </div>
  <div class="mos" id="ED-03-14">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_veil.jpg" alt="溺紗帶 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-14 溺紗帶</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_veil"><video muted loop playsinline preload="none" data-ep="img/turn/t_veil.jpg" data-vs="img/turn/t_veil.mp4" aria-label="溺紗帶 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_veil">圖版 03-14 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-14 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">溺紗帶</div>
      <div class="meta">t_veil ｜ <a class="habl" href="#ch-02">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.98</b><i>暗</i></div><div><b>0.71</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>從基部生長的長帶，成林，靠浮力直立</div>
      <div class="sm"><b>演化理由</b>沒有風浪，不必自己撐住身體，所以能長到十幾公尺。光照 0.02，捕光色素沒有收入：整株白到半透明。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-14　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>羽狀薄帶，左右互生</span></div><div><b>2</b><span>白色半透明，不留色素</span></div><div><b>3</b><span>靠浮力直立，成林</span></div><div><b>4</b><span>帶梢一顆小光囊</span></div><div><b>5</b><span>斷片能再長成一株</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-14　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>帶梢光囊散孢子；斷片再生</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-14 溺紗帶 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-15">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_fork.jpg" alt="叉骨枝 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-15 叉骨枝</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_fork"><video muted loop playsinline preload="none" data-ep="img/turn/t_fork.jpg" data-vs="img/turn/t_fork.mp4" aria-label="叉骨枝 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_fork">圖版 03-15 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-15 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">叉骨枝</div>
      <div class="meta">t_fork ｜ <a class="habl" href="#ch-02">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.65</b><i>冷</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>二叉分枝的鈣化硬枝</div>
      <div class="sm"><b>演化理由</b>水冷、食物少，長得慢，把軸鈣化防啃。每個枝端一分為二，是光軸植物共同的體制（ED-03-01）。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-15　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>每個枝端一分為二</span></div><div><b>2</b><span>軸鈣化，白色</span></div><div><b>3</b><span>約半數枝端有小光囊</span></div><div><b>4</b><span>長得慢</span></div><div><b>5</b><span>死後骨架留在溝底</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-15　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>枝端光囊散孢子</span></div><div><i>可否食用</i><em class="tg">不可（鈣化）</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-15 叉骨枝 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-16">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_fan.jpg" alt="影扇 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-16 影扇</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_fan"><video muted loop playsinline preload="none" data-ep="img/turn/t_fan.jpg" data-vs="img/turn/t_fan.mp4" aria-label="影扇 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_fan">圖版 03-16 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-16 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">影扇</div>
      <div class="meta">t_fan ｜ <a class="habl" href="#ch-02">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.98</b><i>暗</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>短軸上層層疊生的圓片</div>
      <div class="sm"><b>演化理由</b>圓片不是用來捕光，是養共生菌的面；面積越大，接到的裂隙滲出物越多（能量來源是佔位，未定案）。所以長成一疊圓片，不往高處長。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-16　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>灰藍色圓裂片，互生</span></div><div><b>2</b><span>片上養共生菌</span></div><div><b>3</b><span>片緣零星光點</span></div><div><b>4</b><span>不往高處長</span></div><div><b>5</b><span>成片鋪在溝底</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-16　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>片緣光點處散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-16 影扇 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-17">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_lure.jpg" alt="釣燈 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-17 釣燈</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_lure"><video muted loop playsinline preload="none" data-ep="img/turn/t_lure.jpg" data-vs="img/turn/t_lure.mp4" aria-label="釣燈 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_lure">圖版 03-17 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-17 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">釣燈</div>
      <div class="meta">t_lure ｜ <a class="habl" href="#ch-02">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>1.00</b><i>光器亮度</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>一根細軸吊一顆大光囊</div>
      <div class="sm"><b>演化理由</b>食物豐度 0.12：用光把游過的小動物引來，留下的殘渣當養分。光器亮度是資料庫裡最高的。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-17　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>細軸頂端彎垂</span></div><div><b>2</b><span>吊一顆大光囊</span></div><div><b>3</b><span>大光囊下掛幾顆小的</span></div><div><b>4</b><span>基部一圈短葉狀軸</span></div><div><b>5</b><span>資料庫裡最亮的光器</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-17　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>被引來的動物帶走孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-17 釣燈 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-18">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_urn.jpg" alt="沉壺 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-18 沉壺</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_urn"><video muted loop playsinline preload="none" data-ep="img/turn/t_urn.jpg" data-vs="img/turn/t_urn.mp4" aria-label="沉壺 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_urn">圖版 03-18 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-18 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">沉壺</div>
      <div class="meta">t_urn ｜ <a class="habl" href="#ch-02">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.94</b><i>儲存</i></div><div><b>0.65</b><i>冷</i></div></div>
      <div class="sm"><b>體制</b>貼底的膨大儲體，壺口朝上</div>
      <div class="sm"><b>演化理由</b>貧瘠 0.88 加上冷 0.65，儲存壓力是資料庫裡最高的：把養分存起來，等下一次滲出。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-18　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>有稜的球狀儲體</span></div><div><b>2</b><span>上面疊一個小的</span></div><div><b>3</b><span>壺口一圈短片</span></div><div><b>4</b><span>壺口弱光</span></div><div><b>5</b><span>基部長子球</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-18　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>子球脫落；壺口光囊散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-18 沉壺 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="thick"></div>
  <div class="mos">
    <figure class="w3d ecoph s8"><img data-es="img/biome-bone-poster.jpg" alt="鯨骨丘陵" loading="lazy"><span>場景 ｜ ST.4 鯨骨丘陵</span></figure>
    <div class="wb s4"><div class="id">■ ST.4 鯨骨丘陵 <span class="draft">草案</span></div><h3>鯨骨丘陵的植物相</h3><p>風 0.70，沒有樹：伏風絲鋪滿緩丘，骨星散在草間。高的東西只有成排的巨肋；攀肋藤借它上去，骨衣由下往上覆住它。水窪邊才有池盞。骸骨的來源未定案。</p></div>
  </div>
  <div class="mos" id="ED-03-19">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_grass.jpg" alt="伏風絲 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-19 伏風絲</span></figure>
    <div class="w3d turn pr s3" data-code="b_grass"><video muted loop playsinline preload="none" data-ep="img/turn/b_grass.jpg" data-vs="img/turn/b_grass.mp4" aria-label="伏風絲 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_grass">圖版 03-19 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-19 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">伏風絲</div>
      <div class="meta">b_grass ｜ <a class="habl" href="#ch-02">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.48</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>成片的細絲叢</div>
      <div class="sm"><b>演化理由</b>風 0.70，長不高，整片順著風向倒。高山絲旌草的近親。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-19　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>細絲狀的光合軸成叢</span></div><div><b>2</b><span>整片順風倒</span></div><div><b>3</b><span>從基部生長，啃了會再長</span></div><div><b>4</b><span>孢子穗高出草面</span></div><div><b>5</b><span>尖端偏黃</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-19　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>不發光；孢子穗全年</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>風散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-19 伏風絲 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-20">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_star.jpg" alt="骨星 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-20 骨星</span></figure>
    <div class="w3d turn pr s3" data-code="b_star"><video muted loop playsinline preload="none" data-ep="img/turn/b_star.jpg" data-vs="img/turn/b_star.mp4" aria-label="骨星 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_star">圖版 03-20 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-20 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">骨星</div>
      <div class="meta">b_star ｜ <a class="habl" href="#ch-02">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.53</b><i>光器亮度</i></div><div><b>0.70</b><i>風</i></div></div>
      <div class="sm"><b>體制</b>草間的低矮叢</div>
      <div class="sm"><b>演化理由</b>日照 13 小時，有明顯的夜：光囊白天只是草間的白點，入夜才亮。矮是因為風。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-20　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>短絲叢</span></div><div><b>2</b><span>細柄把光囊舉出草面</span></div><div><b>3</b><span>柄頂一簇白色小光囊</span></div><div><b>4</b><span>入夜才亮</span></div><div><b>5</b><span>散在草間成片</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-20　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年；入夜後發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-20 骨星 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-21">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_cup.jpg" alt="池盞 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-21 池盞</span></figure>
    <div class="w3d turn pr s3" data-code="b_cup"><video muted loop playsinline preload="none" data-ep="img/turn/b_cup.jpg" data-vs="img/turn/b_cup.mp4" aria-label="池盞 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_cup">圖版 03-21 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-21 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">池盞</div>
      <div class="meta">b_cup ｜ <a class="habl" href="#ch-02">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.40</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>水窪邊的蓮座，中央一只杯</div>
      <div class="sm"><b>演化理由</b>濕度 0.35 偏乾，只長在水窪邊。高山聚光盞（ED-03-12）的近親：把聚熱的杯改成接雨水。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-21　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>貼地的蓮座</span></div><div><b>2</b><span>短柄舉起一只杯</span></div><div><b>3</b><span>杯有兩層，內層青綠</span></div><div><b>4</b><span>杯心的光囊泡在水裡</span></div><div><b>5</b><span>只長在水窪邊</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-21　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>杯心光囊散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-21 池盞 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-22">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_vine.jpg" alt="攀肋藤 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-22 攀肋藤</span></figure>
    <div class="w3d turn pr s3" data-code="b_vine"><video muted loop playsinline preload="none" data-ep="img/turn/b_vine.jpg" data-vs="img/turn/b_vine.mp4" aria-label="攀肋藤 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_vine">圖版 03-22 →</a></div>
    <div class="kb s5">
      <div class="id">ED-03-22 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">攀肋藤</div>
      <div class="meta">b_vine ｜ <a class="habl" href="#ch-02">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.53</b><i>光器亮度</i></div></div>
      <div class="sm"><b>體制</b>沿著巨肋往上爬的帶狀軸</div>
      <div class="sm"><b>演化理由</b>風大，自己站不高：借骨頭上去，把光囊掛到高處。光珠絲和雨林的垂燈樹（ED-03-10）是同一種零件。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-22　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>繞著肋骨螺旋上爬</span></div><div><b>2</b><span>貼附的帶狀軸</span></div><div><b>3</b><span>互生的短葉狀軸</span></div><div><b>4</b><span>從高處垂下光珠絲</span></div><div><b>5</b><span>只長在巨肋上</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-22　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>全年；入夜後發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光珠引來傳播者</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-22 攀肋藤 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>
  <div class="mos" id="ED-03-23">
    <figure class="w3d ecoph pr s7"><img data-es="img/eco/b_crust.jpg" alt="骨衣 生態照片" loading="lazy"><span>野外攝影 ｜ ED-03-23 骨衣 ｜ 沒有單獨的模型：長在巨肋表面</span></figure>
    <div class="kb s5">
      <div class="id">ED-03-23 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">骨衣</div>
      <div class="meta">b_crust ｜ <a class="habl" href="#ch-02">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.40</b><i>貧瘠</i></div><div><b>0.70</b><i>風</i></div></div>
      <div class="sm"><b>體制</b>覆在肋骨下段的殼狀體</div>
      <div class="sm"><b>演化理由</b>取骨裡的礦物質；由下往上蔓延，讓巨肋的下半段帶青綠色。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-03-23　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>殼狀，緊貼骨面</span></div><div><b>2</b><span>由下往上蔓延</span></div><div><b>3</b><span>青綠色</span></div><div><b>4</b><span>不發光</span></div><div><b>5</b><span>碎片隨風散布</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-03-23　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>光囊期（開花期）</i><span>不發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>碎片隨風</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  <div class="mos"><div class="slot s12 art"><b>ED-03-23 骨衣 ｜ 生態設定正文（預留）</b><p>百科條目的正文放這裡：分布與棲地、形態、生活史、與其他物種的關係、引用。世界觀設定完成後填入。</p></div></div>`,
 '04':`<div class="ttl"><h2><span class="w">species//</span><wbr><span class="w">file</span></h2><div class="rt"><b>可馴化生物：Serval Puff</b><span>ED-04</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>學名</i><b>未定</b></div>
    <div><i>中文名</i><b>瑟瓦蓬芙</b></div>
    <div><i>性別決定</i><b>XY（基因庫）</b></div>
    <div><i>亞種</i><b>3</b></div>
    <div><i>條目</i><b>ED-04-01…04</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="pls">
      <div><div class="pfig"><figure><img data-es="img/parts/近翅-4-pale.png" alt="羽翼・近側" loading="lazy"><figcaption><b>A</b><span>羽翼・近側</span><i>Wbm +</i></figcaption></figure><figure><img data-es="img/parts/圖層-17-pale.png" alt="羽翼・近側（覆羽較厚）" loading="lazy"><figcaption><b>B</b><span>羽翼・近側（覆羽較厚）</span><i>Wbm +</i></figcaption></figure><figure><img data-es="img/parts/圖層-19-pale.png" alt="羽翼・遠側" loading="lazy"><figcaption><b>C</b><span>羽翼・遠側</span><i>Wbm +</i></figcaption></figure></div><div class="cap2">圖版 04-1 ｜ 翼（羽質，展開）　<em>已去個體色</em></div></div>
      <div><div class="pfig"><figure><img data-es="img/parts/近翅-2-pale.png" alt="薄膜翼：前後兩片" loading="lazy"><figcaption><b>A</b><span>薄膜翼：前後兩片</span><i>Wbm Mb</i></figcaption></figure><figure><img data-es="img/parts/近翅-3-pale.png" alt="薄膜翼：翅脈成列的型態" loading="lazy"><figcaption><b>B</b><span>薄膜翼：翅脈成列的型態</span><i>Wbm Mb</i></figcaption></figure><figure><img data-es="img/parts/近翅-pale.png" alt="標準翼（收合）" loading="lazy"><figcaption><b>C</b><span>標準翼（收合）</span><i>姿勢模板</i></figcaption></figure></div><div class="cap2">圖版 04-2 ｜ 翼（結構）　<em>已去個體色</em></div></div>
      <div><div class="pfig"><figure><img data-es="img/parts/尾巴-2-pale.png" alt="蓬尾輪廓" loading="lazy"><figcaption><b>A</b><span>蓬尾輪廓</span><i>Tsh +</i></figcaption></figure><figure><img data-es="img/parts/圖層-18-pale.png" alt="捲蓬尾毛質" loading="lazy"><figcaption><b>B</b><span>捲蓬尾毛質</span><i>Tcu Cf</i></figcaption></figure><figure><img data-es="img/parts/尾巴-3-pale.png" alt="葉芽尾＋薔薇刺尾" loading="lazy"><figcaption><b>C</b><span>葉芽尾＋薔薇刺尾</span><i>Tfr Ge・Tsp Ac</i></figcaption></figure></div><div class="cap2">圖版 04-3 ｜ 尾型　<em>已去個體色</em></div></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="kb s4">
      <div class="arrows">►►►</div>
      <div class="id">ED-04-01 ｜ A 實測</div>
      <h3>發現與登錄</h3>
      <p>由 <b>星盟探勘小隊</b> 於Algarance星域邊境生態圈發現，並由 <b>Algarance生物改良及育種中心</b> 建立完整遺傳登錄與人工養殖系統。</p>
    </div>
    <div class="wb s8"><div class="id">■ ED-04-02　A 實測</div><h3>俗名的由來</h3>
      <p>結合藪貓（Serval）般的靈敏大型耳廓、修長四肢與輕盈躍動姿態，以及受驚或心情愉悅時會瞬間蓬起如絨球（Puff）般的豐厚被毛與胸鬃，而被命名為「Serval Puff」。</p></div>
  </div>
  <div class="mos">
    <div class="wb s8"><div class="id">■ ED-04-03　A 實測</div><h3>生理構造與基因多樣性</h3>
      <p>Serval Puff 擁有高度可塑的孟德爾遺傳基因庫，從體色（水青系、綠系至隱性變異）、斑紋、生物發光、到特殊器官，皆會隨棲息地選汰而分化：</p>
      <ul>
        <li><b>雙翼構造：</b> 依亞種與基因表現，可能出現半透明、帶有葉脈或膜質光澤的 「薄膜翼」，或者覆有細密絨羽、適合低空滑翔與保溫的 「羽翼」。</li>
        <li><b>特化尾型：</b> 尾部可不只是裝飾品而已！各種特化的尾型用於飛行、移動、遊泳與跳躍平衡，或者擬態植物或極端環境的變異特徵。</li>
        <li><b>生物發光機制：</b> 攜帶生物發光相關基因的個體，在昏暗環境或情緒波動時，體表特定紋路與光帶會散發柔和冷光，最初用於同類間在密林與極夜中的遠距通訊。</li>
      </ul></div>
    <div class="kb s4">
      <div class="hd">LOCI ｜ 基因庫</div>
      <div class="lc"><div class="sy">Wbm</div><div class="nm">翼膜層型態</div><div class="mt">體染色體 ｜ 顯隱性（依等級）</div></div>
      <div class="lc"><div class="sy">Tsh</div><div class="nm">尾輪廓</div><div class="mt">體染色體 ｜ 顯隱性（依等級）</div></div>
      <div class="lc"><div class="sy">Bl</div><div class="nm">生物發光</div><div class="mt">母系 ｜ 顯隱性（依等級）</div></div>
      <a class="lk" href="#">到基因庫看完整資料 →</a>
    </div>
  </div>
  <div class="mos">
    <div class="s12">
      <div class="gh">型態描述 ｜ 基因庫</div>
      <table class="gt">
        <thead><tr><th>符號</th><th>基因座</th><th>作用方式</th><th>等位</th></tr></thead>
        <tbody>
        <tr><td class="sym">Wbm</td><td class="sm">翼膜層型態<small>體染色體</small></td><td class="sm">顯隱性（依等級）</td>
          <td><div class="al"><span><b>Mb</b>薄膜<small>Gossamer</small></span><span><b>Lf</b>葉片<small>Leafwing</small></span><span><b>Fm</b>水生鰭膜<small>Aquafin</small></span><span><b>+</b>羽質</span></div></td></tr>
        <tr><td class="sym">Tsh</td><td class="sm">尾輪廓<small>體染色體</small></td><td class="sm">顯隱性（依等級）</td>
          <td><div class="al"><span><b>Cr</b>層疊波浪尾<small>Crowntail</small></span><span><b>Mp</b>糰糰短尾<small>Pompom</small></span><span><b>Ru</b>荷葉薄紗尾<small>Ruffletail</small></span><span><b>Stm</b>莖蔓尾<small>Vinetail</small></span><span><b>Bt</b>短圓尾<small>Bobtail</small></span><span><b>+</b>蓬尾輪廓</span><span><b>vl</b>紗鰭尾<small>Veiltail</small></span></div></td></tr>
        <tr><td class="sym">Bl</td><td class="sm">生物發光<small>母系</small></td><td class="sm">顯隱性（依等級）</td>
          <td><div class="al"><span><b>Lm4</b>閃爍夜光<small>Flicker</small></span><span><b>lum</b>夜光<small>Lumen</small></span><span><b>+</b>不發光</span></div></td></tr>
        </tbody>
      </table>
      <a class="more" href="#">到基因庫看完整資料 →</a>
    </div>
  </div>
  <div class="mos">
    <div class="kb s5">
      <div class="hd">SUBSPECIES</div>
      <div class="sp"><div class="cd">BR</div><div class="nm">Boreal ssp.</div><div class="ln">棲息於寒帶針葉林與冰棚周邊的亞種，偏好寒冷的陸域環境。…</div></div>
      <div class="sp"><div class="cd">VR</div><div class="nm">Verdant ssp.</div><div class="ln">主要棲息於濕潤的溫帶雨林、苔原與水澤林冠層。…</div></div>
      <div class="sp"><div class="cd">TV</div><div class="nm">Tidal Veil ssp.</div><div class="ln">熱帶海域的亞種，水生，常帶生物螢光。…</div></div>
    </div>
    <div class="wb s7"><div class="id">■ ED-04-04　A 實測</div><h3>人工養殖與繁衍特性</h3>
      <ul>
        <li><b>溫馴親人的伴侶生物：</b> 經星盟探勘小隊馴化登錄的個體性情穩定、好奇心強，喜歡棲息在佈置有熟悉氣味的「養殖艙」中，也對穿戴人類設計的服飾、頸飾與小配件毫無排斥感。</li>
        <li><b>遺傳育種與配種次數：</b> 為維持基因庫健康與生態平衡，每隻登錄個體皆設有固定的 「剩餘配種次數」（初始 P 世代為 3 次）。${TERMS.owner}可透過實驗室的配種計算系統，根據親代基因推演並培育出帶有獨特雙重變異的子代。</li>
      </ul></div>
  </div>
  <div class="mos"><div class="slot s12"><b>預告物種（未公開）</b><p>後台可編輯：代稱、${TERMS.sil}或遮罩圖、一句預告、預計公開時間、公開後連到完整檔案。</p></div></div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span><a href="#">↗ 遺傳登錄 配種計算</a></div></div>`,
 '05':`<div class="ttl"><h2><span class="w">anomaly//</span><wbr><span class="w">index</span></h2><div class="rt"><b>異常現象</b><span>ED-05</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>異常度指數</i><b>0–5</b></div>
    <div><i>成因</i><b>未明</b></div>
    <div><i>溺影海溝</i><b>3.5</b></div>
    <div><i>深淵標記</i><b>5 階段</b></div>
    <div><i>條目</i><b>ED-05-01…03</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="rul"><div class="mk" style="left:70%"><span>溺影海溝 ｜ 異常度 3.5</span></div>
      <div class="bar6"></div>
      <div class="tk"><i style="left:0">0</i><i style="left:20%">1</i><i style="left:40%">2</i><i style="left:60%">3</i><i style="left:80%">4</i><i style="left:100%">5</i></div></div>
    <div class="stg">
      <div style="height:70px;background:var(--bg)">01<b>純淨</b></div>
      <div style="height:100px;background:color-mix(in srgb,var(--ink) 25%,var(--bg))">02<b>潛伏</b></div>
      <div style="height:130px;background:color-mix(in srgb,var(--ink) 50%,var(--bg))">03<b>侵蝕</b></div>
      <div class="dk" style="height:160px;background:color-mix(in srgb,var(--ink) 78%,var(--bg))">04<b>墮落</b></div>
      <div class="dk" style="height:190px;background:var(--ink)">05<b>深淵之子</b></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos"><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-05-01 異常度指數</span><em class="tbd">待拍：環境照片</em></figure><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-05-02 異界邊緣</span><em class="tbd">待拍：環境照片</em></figure><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-05-03 深淵標記</span><em class="tbd">待拍：環境照片</em></figure></div>
  <div class="mos">
    <div class="kb s4"><div class="id">ED-05-01 ｜ C 未證實 <span class="draft">草案</span></div><h3>異常度指數</h3><div class="val">0–5</div><p style="margin-top:10px">以 0–5 量測局部的「異常場」。成因未明。</p></div>
    <div class="wb s8"><div class="id">■ ED-05-02　A 登錄資料統計 <span class="draft">草案</span></div><h3>異界邊緣</h3>
      <p>異常度高的地帶，例如溺影海溝（異常度 3.5）。在這類環境出生的個體較常出現深淵突變。</p></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-05-03　A 表徵；C 本質 <span class="draft">草案</span></div><h3>深淵標記</h3>
      <p>階段：純淨、潛伏、侵蝕、墮落、深淵之子。本資料庫只記錄觀察到的表徵與繁殖代價。</p></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '06':`<div class="ttl"><h2 class="lg"><span class="w">survey//</span><wbr><span class="w">registry</span></h2><div class="rt"><b>探勘與登錄史</b><span>ED-06</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>探勘</i><b>星盟探勘小隊</b></div>
    <div><i>登錄</i><b>育種中心</b></div>
    <div><i>飼養環境</i><b>養殖艙</b></div>
    <div><i>配種次數</i><b>初始 P 世代 3 次</b></div>
    <div><i>條目</i><b>ED-06-01…04</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="flow">
      <div class="kb"><div class="id">ED-06-01</div><h3>星盟探勘小隊</h3></div><span class="ar3"><i>►►►</i><u>▼</u></span>
      <div class="wb2"><div class="id">ED-06-02</div><h3>Algarance 生物改良及育種中心</h3></div><span class="ar3"><i>►►►</i><u>▼</u></span>
      <div class="kb"><div class="id">ED-06-03</div><h3>養殖艙</h3></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s4"><div class="id">■ ED-06-01　A 實測 <span class="draft">草案</span></div><h3>星盟探勘小隊</h3>
      <p>於 Algarance 星域邊境生態圈發現 Serval Puff。</p></div>
    <div class="wb s4"><div class="id">■ ED-06-02　A 實測 <span class="draft">草案</span></div><h3>Algarance 生物改良及育種中心</h3>
      <p>建立遺傳登錄與人工養殖系統。</p></div>
    <div class="wb s4"><div class="id">■ ED-06-03　A 實測 <span class="draft">草案</span></div><h3>養殖艙</h3>
      <p>登錄個體的飼養環境。</p></div>
  </div>
  <div class="mos">
    <div class="kb s12"><div class="id">ED-06-04 ｜ A 實測 <span class="draft">草案</span></div><h3>配種次數制度</h3><div class="val">3</div><p style="margin-top:10px">每隻登錄個體有固定的剩餘配種次數，初始 P 世代為 3 次。</p></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '07':`<div class="ttl"><h2><span class="w">glossary//</span><wbr><span class="w">terms</span></h2><div class="rt"><b>名詞表</b><span>ED-07</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>詞條</i><b>8</b></div>
    <div><i>語言</i><b>中文／English</b></div>
    <div><i>暫譯</i><b>4</b></div>
    <div><i>見</i><b>ED／基因庫</b></div>
    <div><i>狀態</i><b>草案</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick" style="margin-top:6px"></div>
  <div class="mos">
    <div class="gl wb s6"><div class="gh">中文 ｜ ENGLISH ｜ 見</div><div class="tm"><b>瑟瓦蓬芙</b><span>Serval Puff</span><em><a href="#ch-04">ED-04</a></em></div><div class="tm"><b>光軸植物</b><span>Axiphyte（暫譯）</span><em><a href="#ED-03-01">ED-03-01</a></em></div><div class="tm"><b>光囊</b><span>Lumen sac（暫譯）</span><em><a href="#ED-03-02">ED-03-02</a></em></div><div class="tm"><b>冷光體</b><span>Cold-light symbiont（暫譯）</span><em><a href="#ED-03-03">ED-03-03</a></em></div></div>
    <div class="gl kb s6"><div class="gh">中文 ｜ ENGLISH ｜ 見</div><div class="tm"><b>環蝕季</b><span>Ring-eclipse season（暫譯）</span><em><a href="#ED-01-03">ED-01-03</a></em></div><div class="tm"><b>異常度</b><span>Anomaly index</span><em><a href="#ED-05-01">ED-05-01</a></em></div><div class="tm"><b>養殖艙</b><span>Pod</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>內化葉綠共生</b><span>Kleptoplasty</span><em>基因庫 Chl</em></div></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '08':`<div class="ttl"><h2><span class="w">species//</span><wbr><span class="w">index</span></h2><div class="rt"><b>物種名錄</b><span>ED-08</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>收錄</i><b>5 種</b></div>
    <div><i>界</i><b>2（未定）</b></div>
    <div><i>種下</i><b>亞種 3／生態型 3</b></div>
    <div><i>分類依據</i><b>界門綱目科屬種</b></div>
    <div><i>條目</i><b>ED-08-01…03</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s12"><div class="nl-h"><div class="id">■ ED-08-01　分類樹 <span class="draft">草案</span></div><span class="cap2" style="margin:0">樣張：中間階層尚未劃分，暫掛同一串；定案後各種可能分屬不同目、科、屬</span></div>
      <div class="tx"><div class="tn-r" aria-hidden="true" style="border-bottom-color:var(--ink)"><span class="rk">階層</span><span class="nm"><span class="rk">學名（拉丁）</span><span class="rk">中文名</span></span><span class="ct rk" style="font-size:10px">下屬種數</span></div><details open><summary class="tn-r"><span class="rk">界</span><span class="nm"><i class="la">未定</i><span class="zh">未定<small>光軸植物所屬</small></span></span><span class="ct">4</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">門</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">4</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">4</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">目</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">4</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">科</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">4</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">屬</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">4</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-10">垂燈樹</a><small>r_veil</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-11">節潮筍</a><small>w_joint</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-12">聚光盞</a><small>a_bowl</small></span></span><span class="ct">—</span></div><details><summary class="tn-r sp-r"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-13">踩潮樹</a><small>w_stilt</small></span></span><span class="ct">3<small>型</small></span></summary><div class="tk"><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-13a">高桿型</a><small>03-13a</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-13b">矮張型</a><small>03-13b</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-03-13c">枯立型</a><small>03-13c</small></span></span><span class="ct">—</span></div></div></details></div></details></div></details></div></details></div></details></div></details></div></details><details open><summary class="tn-r"><span class="rk">界</span><span class="nm"><i class="la">未定</i><span class="zh">未定<small>Serval Puff 所屬</small></span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">門</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">目</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">科</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">屬</span><span class="nm"><i class="la">未定</i><span class="zh">未定</span></span><span class="ct">1</span></summary><div class="tk"><details><summary class="tn-r sp-r"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-08-03">瑟瓦蓬芙</a><small>Serval Puff</small></span></span><span class="ct">3<small>亞種</small></span></summary><div class="tk"><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">未定</i><span class="zh">未定<small>BR ｜ Boreal ssp.</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">未定</i><span class="zh">未定<small>VR ｜ Verdant ssp.</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">未定</i><span class="zh">未定<small>TV ｜ Tidal Veil ssp.</small></span></span><span class="ct">—</span></div></div></details></div></details></div></details></div></details></div></details></div></details></div></details></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-08-02　名錄表 <span class="draft">草案</span></div>
      <div class="nfl" aria-label="篩選列（接主程式後啟用）">
        <select disabled aria-label="階層"><option>階層：全部 ▾</option></select>
        <select disabled aria-label="棲息地"><option>棲息地：全部 ▾</option></select>
        <select disabled aria-label="狀態"><option>狀態：全部 ▾</option></select>
        <input type="search" disabled placeholder="搜尋學名／中文名／條目${TERMS.code}" aria-label="搜尋">
        <em class="tg">接主程式後啟用</em>
      </div>
      <div class="tw"><table class="ntb">
        <thead><tr><th>條目${TERMS.code}</th><th>學名</th><th>中文名</th><th>科</th><th>生活型</th><th>棲息地</th><th>分類地位</th><th>登錄狀態</th></tr></thead>
        <tbody><tr><td class="c"><a href="#ED-08-03">ED-04</a></td><td class="la">未定</td><td>瑟瓦蓬芙<small>Serval Puff</small></td><td>未定</td><td>未定</td><td><a class="habl" href="#ch-02">ST.1／ST.2／ST.3</a><small>依亞種</small></td><td>未描述 <span class="draft">草案</span></td><td>已登錄</td></tr><tr><td class="c"><a href="#ED-03-10">ED-03-10</a></td><td class="la">未定</td><td>垂燈樹<small>r_veil</small></td><td>未定</td><td>高處才分枝的喬木</td><td><a class="habl" href="#ch-02">ST.2 綠幕林冠</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-11">ED-03-11</a></td><td class="la">未定</td><td>節潮筍<small>w_joint</small></td><td>未定</td><td>節狀肉質軸，沒有葉</td><td><a class="habl" href="#ch-02">ST.3 紗潮淺灘</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-12">ED-03-12</a></td><td class="la">未定</td><td>聚光盞<small>a_bowl</small></td><td>未定</td><td>蓮座＋一根短軸</td><td><a class="habl" href="#ch-02">ST.1 雪嚎稜線</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-13">ED-03-13</a></td><td class="la">未定</td><td>踩潮樹<small>w_stilt ｜ 生態型 13a～c</small></td><td>未定</td><td>支柱根喬木</td><td><a class="habl" href="#ch-02">ST.3 紗潮淺灘</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-14">ED-03-14</a></td><td class="la">未定</td><td>溺紗帶<small>t_veil</small></td><td>未定</td><td>從基部生長的長帶，成林，靠浮力直立</td><td><a class="habl" href="#ch-02">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-15">ED-03-15</a></td><td class="la">未定</td><td>叉骨枝<small>t_fork</small></td><td>未定</td><td>二叉分枝的鈣化硬枝</td><td><a class="habl" href="#ch-02">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-16">ED-03-16</a></td><td class="la">未定</td><td>影扇<small>t_fan</small></td><td>未定</td><td>短軸上層層疊生的圓片</td><td><a class="habl" href="#ch-02">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-17">ED-03-17</a></td><td class="la">未定</td><td>釣燈<small>t_lure</small></td><td>未定</td><td>一根細軸吊一顆大光囊</td><td><a class="habl" href="#ch-02">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-18">ED-03-18</a></td><td class="la">未定</td><td>沉壺<small>t_urn</small></td><td>未定</td><td>貼底的膨大儲體，壺口朝上</td><td><a class="habl" href="#ch-02">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-19">ED-03-19</a></td><td class="la">未定</td><td>伏風絲<small>b_grass</small></td><td>未定</td><td>成片的細絲叢</td><td><a class="habl" href="#ch-02">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-20">ED-03-20</a></td><td class="la">未定</td><td>骨星<small>b_star</small></td><td>未定</td><td>草間的低矮叢</td><td><a class="habl" href="#ch-02">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-21">ED-03-21</a></td><td class="la">未定</td><td>池盞<small>b_cup</small></td><td>未定</td><td>水窪邊的蓮座，中央一只杯</td><td><a class="habl" href="#ch-02">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-22">ED-03-22</a></td><td class="la">未定</td><td>攀肋藤<small>b_vine</small></td><td>未定</td><td>沿著巨肋往上爬的帶狀軸</td><td><a class="habl" href="#ch-02">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-03-23">ED-03-23</a></td><td class="la">未定</td><td>骨衣<small>b_crust</small></td><td>未定</td><td>覆在肋骨下段的殼狀體</td><td><a class="habl" href="#ch-02">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr></tbody>
      </table></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="nl-h"><div class="id">■ ED-08-03　物種記錄卡：瑟瓦蓬芙 <span class="draft">草案</span></div><span class="cap2" style="margin:0">欄位規格樣張：每筆物種資料都照這張的欄位</span></div>
      <div class="rc">
        <div class="kb txb"><div class="hd">02 分類 ｜ TAXONOMY</div><dl><div><dt>域</dt><dd><i>未定</i> 未定</dd></div><div><dt>界</dt><dd><i>未定</i> 未定</dd></div><div><dt>門</dt><dd><i>未定</i> 未定</dd></div><div><dt>綱</dt><dd><i>未定</i> 未定</dd></div><div><dt>目</dt><dd><i>未定</i> 未定</dd></div><div><dt>科</dt><dd><i>未定</i> 未定</dd></div><div><dt>屬</dt><dd><i>未定</i> 未定</dd></div><div><dt>種</dt><dd><i>未定</i> 瑟瓦蓬芙<small>Serval Puff</small></dd></div><div><dt>亞種</dt><dd><i>未定</i> 未定<small>BR Boreal ssp.</small><small>VR Verdant ssp.</small><small>TV Tidal Veil ssp.</small></dd></div><div><dt>變種</dt><dd>—</dd></div><div><dt>生態型</dt><dd>—</dd></div></dl><div class="st">分類地位 <em class="tg" style="background:var(--bg);color:var(--ink)">未描述</em> <span class="draft">草案</span></div></div>
        <div class="rc-g">
          <section><h4>01 命名</h4><dl><div><dt>條目${TERMS.code}</dt><dd><a href="#ch-04">ED-04</a></dd></div><div><dt>學名</dt><dd><i>未定</i>（屬名＋種小名）</dd></div><div><dt>命名者與年份</dt><dd class="u">未定</dd></div><div><dt>中文名</dt><dd>瑟瓦蓬芙</dd></div><div><dt>俗名／英文名</dt><dd>Serval Puff</dd></div><div><dt>異名（曾用名）</dt><dd class="u">—</dd></div><div><dt>語源</dt><dd>Serval（藪貓）＋ Puff（絨球）→ <a href="#ED-04-02">ED-04-02</a></dd></div><div><dt>名稱狀態</dt><dd>暫名 <span class="draft">草案</span></dd></div></dl></section>
          <section><h4>03 模式與鑑別</h4><dl><div><dt>模式產地</dt><dd class="u">未定</dd></div><div><dt>模式標本${TERMS.code}</dt><dd class="u">未定</dd></div><div><dt>鑑別特徵</dt><dd class="u">未定</dd></div><div><dt>體型尺寸</dt><dd class="u">未定</dd></div></dl></section>
          <section><h4>04 分布與生態</h4><dl><div><dt>生物地理區</dt><dd><a href="#ch-02">ED-02</a> ST.1／ST.2／ST.3（依亞種）</dd></div><div><dt>棲息地</dt><dd><a href="#ch-02">高山／雨林／水域邊緣</a></dd></div><div><dt>生活型</dt><dd class="u">未定</dd></div><div><dt>營養方式／食性</dt><dd class="u">未定</dd></div><div><dt>繁殖方式</dt><dd>有性生殖，XY 性別決定（基因庫）</dd></div><div><dt>共生與相互關係</dt><dd class="u">未定</dd></div><div><dt>活動時段／物候</dt><dd class="u">未定</dd></div></dl></section>
          <section><h4>05 登錄</h4><dl><div><dt>登錄狀態</dt><dd>已登錄</dd></div><div><dt>首次記錄</dt><dd>星盟探勘小隊 ｜ 日期未定 → <a href="#ED-06-01">ED-06-01</a></dd></div><div><dt>可否馴化</dt><dd>可 → <a href="#ch-04">ED-04 可馴化生物</a></dd></div><div><dt>保育／管制等級</dt><dd class="u">未定</dd></div><div><dt>圖版</dt><dd>圖版 04-1～04-3</dd></div><div><dt>相關條目</dt><dd><a href="#ED-04-01">ED-04-01</a>…04、<a href="#ED-06-01">ED-06-01</a></dd></div></dl></section>
        </div>
      </div></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`}};}
function edbMedia(){if(EDB.m)return EDB.m;
 const F=EDB.f,blob=EDB.blob||(EDB.blob={});
 const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const noVid=u=>!u||rm()||!!(navigator.connection&&navigator.connection.saveData)||matchMedia('(max-width:759px)').matches;
 let io=null,tio=null,inView=true,cur=null;const turnVs=new Set();
  
 const hero=box=>{const v=box&&box.querySelector('#edb-landv');if(!v)return;cur=v;const u=F.src(F.vid());if(noVid(u)){v.pause();return;}
  if(v.dataset.v!==u){v.classList.remove('on');v.dataset.v=u;v.src=u;}
  if(inView&&!document.hidden&&document.readyState==='complete'){const p=v.play();p&&p.catch(()=>{});}else v.pause();};
 const init=box=>{const v=box.querySelector('#edb-landv'),h=box.querySelector('#edb-hero');if(!v||!h)return;
  v.addEventListener('playing',()=>v.classList.add('on'));
  if(io)io.disconnect();inView=true;io=new IntersectionObserver(es=>{inView=es[0].isIntersecting;hero(box);},{threshold:.05});io.observe(h);
  if(document.readyState!=='complete')addEventListener('load',()=>{if(box.isConnected)hero(box);},{once:true});
  hero(box);};
 document.addEventListener('visibilitychange',()=>{const box=cur&&cur.isConnected&&cur.closest('#edb');if(box)hero(box);});
  
 const turns=el=>{if(tio)tio.disconnect();
  tio=new IntersectionObserver(es=>es.forEach(e=>{const c=e.target;if(e.isIntersecting)c._spin&&c._spin();else{c._want=false;c.querySelector('video').pause();}}),{threshold:.3});
  el.querySelectorAll('.turn').forEach(c=>{const v=c.querySelector('video');if(!v)return;const u=F.src(v.dataset.vs);if(!u)return;turnVs.add(v);let st=0,drag=null,tm=0;
   const load=()=>{if(st)return;st=1;const go=o=>{v.src=o;st=2;if(c._want)c._spin();};if(blob[u]){go(blob[u]);return;}
    fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{blob[u]=URL.createObjectURL(b);if(c.isConnected)go(blob[u]);}).catch(()=>{st=0;});};
   c._spin=()=>{c._want=true;if(rm())return;if(st<2){load();return;}v.playbackRate=.2;const p=v.play();p&&p.catch(()=>{});};
   c.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;load();v.pause();clearTimeout(tm);drag={x:e.clientX,t:v.currentTime||0};try{c.setPointerCapture(e.pointerId);}catch(_){}});
   c.addEventListener('pointermove',e=>{if(!drag||!v.duration)return;const d=v.duration;let t=(drag.t-(e.clientX-drag.x)/c.clientWidth*d)%d;if(t<0)t+=d;v.currentTime=Math.min(t,d-.03);});
   const up=()=>{if(!drag)return;drag=null;tm=setTimeout(()=>{if(c.isConnected&&c._want!==false)c._spin();},1500);};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
   tio.observe(c);});};
  
 const turnsOff=()=>{turnVs.forEach(v=>v.pause());turnVs.clear();if(tio){tio.disconnect();tio=null;}};
 const stop=()=>{turnsOff();if(io){io.disconnect();io=null;}if(cur){cur.pause();cur.removeAttribute('src');cur.load();cur=null;}};
 return EDB.m={init,hero,turns,turnsOff,stop};}
;GH_PK["edb"].ok=1;