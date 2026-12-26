function edbOpen(box){const F=EDB.f||(EDB.f=(()=>{
 const doc=()=>EDB.d||(EDB.d=LANG.en?LANG.en.doc(edbDoc()):edbDoc()); 
  
 const CH=[['00','凡例'],['01','星系與主星'],['02','行星、月亮與天象'],['03','地質、大氣與氣候'],['04','生命史'],['05','生物地理區'],['06','植物相'],['07','動物相與可馴化生物'],['08','共生體'],['09','異常現象'],['10','探勘與登錄史'],['11','名詞表'],['12','物種名錄與親緣樹'],['13','現實對照與參考文獻']];
  
 const B=[{img:'img/biome-alpine-poster.jpg',vid:'img/biome-alpine.mp4',st:'ST.1 高山',n:'雪嚎稜線',t:'2 °C',l:'0.9',h:'0.4',f:'0.7'},
  {img:'img/biome-rain-poster.jpg',vid:'img/biome-rain.mp4',st:'ST.2 雨林',n:'綠幕林冠',t:'22 °C',l:'0.4',h:'0.95',f:'0.1'},
  {img:'img/biome-water-poster.jpg',vid:'img/biome-water.mp4',st:'ST.3 水域邊緣',n:'紗潮淺灘',t:'22 °C',l:'0.8',h:'1',f:'0.6'},
  {img:'img/biome-bone-poster.jpg',vid:'img/biome-bone.mp4',st:'ST.4 草原',n:'鯨骨丘陵',t:'18 °C',l:'0.75',h:'0.35',f:'0.7'},
  {img:'img/biome-trench-poster.jpg',vid:'img/biome-trench.mp4',st:'ST.5 深淵',n:'溺影海溝',t:'2 °C',l:'0.02',h:'1',f:'0.15'},
   
  {img:'img/biome-canopy-poster.jpg',vid:'img/biome-canopy.mp4',st:'ST.6 熱帶森林',n:'赤道低地林',t:'26 °C',l:'0.3',h:'0.95',f:'0.15'},
  {img:'img/biome-dune-poster.jpg',vid:'img/biome-dune.mp4',st:'ST.7 沙漠',n:'霧岸沙漠',t:'30 °C',l:'0.95',h:'0.1',f:'0.5'},
  {img:'img/biome-ice-poster.jpg',vid:'img/biome-ice.mp4',st:'ST.8 冰原',n:'極冠冰原',t:'−18 °C',l:'0.5',h:'0.3',f:'0.8'},
  {img:'img/biome-reef-poster.jpg',vid:'img/biome-reef.mp4',st:'ST.9 礁',n:'彩骨礁',t:'25 °C',l:'0.75',h:'1',f:'0.7'},
   
  {img:'img/biome-falls-poster.jpg',vid:'img/biome-falls.mp4',st:'ST.10 溪瀑',n:'霧瀑谷',t:'14 °C',l:'0.45',h:'0.95',f:'0.75'},
  {img:'img/biome-terrace-poster.jpg',vid:'img/biome-terrace.mp4',st:'ST.11 熱泉',n:'熱泉臺地',t:'16 °C',l:'0.8',h:'0.7',f:'0.4'},
  {img:'img/biome-spring-poster.jpg',vid:'img/biome-spring.mp4',st:'ST.12 鹼性泉',n:'氫泉白林',t:'20 °C',l:'0.8',h:'0.5',f:'0.2'},
  {img:'img/biome-tide-poster.jpg',vid:'img/biome-tide.mp4',st:'ST.13 潮灘',n:'正時潮原',t:'23 °C',l:'0.85',h:'0.9',f:'0.6'},
  {img:'img/biome-frost-poster.jpg',vid:'img/biome-frost.mp4',st:'ST.14 寒帶森林',n:'霜刺林',t:'−4 °C',l:'0.35',h:'0.6',f:'0.25'},
  {img:'img/biome-fade-poster.jpg',vid:'img/biome-fade.mp4',st:'ST.15 溫帶森林',n:'褪青林',t:'14 °C',l:'0.4',h:'0.95',f:'0.1'},
  {img:'img/biome-shelf-poster.jpg',vid:'img/biome-shelf.mp4',st:'ST.16 冰棚',n:'垂園冰棚',t:'−1 °C',l:'0.5',h:'1',f:'0.3'},
  {img:'img/biome-cave-poster.jpg',vid:'img/biome-cave.mp4',st:'ST.17 洞窟',n:'響燈洞窟',t:'10 °C',l:'0.1',h:'0.95',f:'0.1'},
  {img:'img/biome-dream-poster.jpg',vid:'img/biome-dream.mp4',st:'異常 夢境域',n:'夢境域',t:'14 °C',l:'0.4',h:'0.5',f:'0.5'},
  {img:'img/biome-night-poster.jpg',vid:'img/biome-night.mp4',st:'異常 夜晚之書',n:'夜晚之書',t:'15 °C',l:'0.4',h:'0.5',f:'0.5'}];
 const LAND={img:'img/biome-land-poster.jpg',vid:'img/biome-land.mp4',st:'登陸點',n:'紗潮淺灘',t:'22 °C',l:'0.8',h:'1',f:'0.6'};
  
 const src=p=>{const r=String(p||'').replace(/^img\//,'').replace(/\.png$/i,'.webp'); return(EDB.base||'eco/')+r;};
  
 const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><pattern id="p" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#d8d7d0"/><rect width="1" height="12" fill="#b9b8b1"/></pattern></defs><rect width="400" height="300" fill="url(#p)"/><rect x="128" y="138" width="144" height="24" fill="#121211"/><text x="200" y="155" fill="#f2f1ec" font-family="monospace" font-size="12" text-anchor="middle">影像在公開站</text></svg>');
 const phU=()=>document.documentElement.dataset.lang==='en'?PH.replace(encodeURIComponent('影像在公開站'),encodeURIComponent('Image on public site')).replace(encodeURIComponent('x="128"'),encodeURIComponent('x="118"')).replace(encodeURIComponent('width="144"'),encodeURIComponent('width="164"')):PH; 
 const imgs=el=>{el.querySelectorAll('img[data-es]').forEach(i=>{const u=src(i.dataset.es);if(i.dataset.on===u&&i.getAttribute('src'))return;i.dataset.on=u;i.onerror=()=>{i.onerror=null;i.src=phU();};i.src=u||phU();});
  el.querySelectorAll('video[data-ep]').forEach(v=>{v.poster=src(v.dataset.ep)||phU();});};
  
 const arrows=box=>{const thv=box.querySelector('#edb-thv');if(!thv)return;const a=box.querySelectorAll('#edb-ths .ar-b');if(a.length<2)return;const max=thv.scrollWidth-thv.clientWidth;a[0].disabled=thv.scrollLeft<=1;a[1].disabled=max<=1||thv.scrollLeft>=max-1;};
  
 const setC=(box,c,scroll)=>{if(!CH.some(x=>x[0]===c))c='07';EDB.ch=c;const pg=box.querySelector('#edb-pages');if(!pg)return;
  if(pg.dataset.ch!==c){pg.dataset.ch=c;edbMedia().turnsOff();pg.innerHTML=`<section class="ch on" data-ch="${c}">${doc().ch[c]||''}</section>`;imgs(pg);
    
   pg.querySelectorAll('.id').forEach(e=>{const m=e.textContent.match(/ED-\d\d-\d\d[a-c]?/),bl=e.closest('.wb,.kb,.eco');if(m&&bl&&!bl.id&&!document.getElementById(m[0]))bl.id=m[0];});
   edbMedia().turns(pg); }
  box.querySelectorAll('#edb-idx [data-c],.cn-m button').forEach(b=>b.setAttribute('aria-current',b.dataset.c===c));
  const k=CH.find(x=>x[0]===c),ixc=box.querySelector('#edb-idx .ix-cur');if(ixc){ixc.querySelector('.n').textContent='0'+c;ixc.querySelector('.t').textContent=k[1];}
  const cm=box.querySelector('.cn-m'),cb=cm&&cm.querySelector('[data-c="'+c+'"]');if(cb&&cm.clientWidth)cm.scrollLeft=cb.offsetLeft-(cm.clientWidth-cb.offsetWidth)/2;
  if(scroll)pg.scrollIntoView({block:'start'});};
  
 const go=(box,h)=>{let m=h.match(/^ch-(\d\d)$/);if(m){setC(box,m[1],true);return true;}
  m=h.match(/^ED-(\d\d)-/);if(m&&CH.some(x=>x[0]===m[1])){setC(box,m[1],false);const el=box.querySelector('#'+CSS.escape(h));(el||box.querySelector('#edb-pages')).scrollIntoView({block:'start'});return true;}return false;};
  
 const setB=(box,i)=>{const b=B[i]||LAND;if(i>=0&&EDB.im)EDB.im.end(true); EDB.b=B[i]?i:-1;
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
   if(t.closest('#edb-replay')){edbIntro().play(box);return;} 
   if(t.closest('[data-go]')){e.preventDefault();box.querySelector('#edb-pages').scrollIntoView({block:'start'});return;}
   const a=t.closest('a[href^="#"]');if(a){e.preventDefault();const h=decodeURIComponent(a.getAttribute('href').slice(1));if(h)go(box,h);}});
  box.addEventListener('pointerdown',e=>{if(!idx.contains(e.target))ixOpen(false);});
  edbMedia().stop();imgs(box);setC(box,EDB.ch,false);setB(box,EDB.b);edbMedia().init(box);edbIntro().btn(box);edbIntro().auto(box); };
 return{open,setC,setB,src,imgs,go,PH,vid:()=>(B[EDB.b]||LAND).vid};})());
 F.open(box);}
function edbDoc(){
 
const art=(c,rows,r)=>`<div class="mos"><div class="wb s12"><div class="bh"><span>■ ${c}　生態設定正文</span><span class="draft">草案</span></div><div class="ac">${rows.map(r=>`<section><h4>${r[0]}</h4><p>${r[1]}</p></section>`).join('')}</div>${r||''}</div></div>`;
 
const RF={R6:'Domingos 等 2006',R7:'Cuntz、Guinan 2016',R8:'Arney 2019',R9:'Lineweaver 等 2004',R10:'Fischer、Valenti 2005',R11:'Pecaut、Mamajek 2013',R12:'Kopparapu 等 2013、2014',R15:'Rimmer 等 2018',R16:'Lane、Martin 2010',R17:'Kiang 等 2007',R18:'Arp 等 2020',R19:'Collier、Grossman 1992',R20:'Kevan 1975',R21:'Oliveira 等 2015',R22:'Tomescu 2009、Boyce、Knoll 2002',R23:'Beatty 等 2005',R24:'Kelley 等 2005',R25:'Dubilier 等 2008',R26:'Merckx 2013',R27:'Kerney 等 2011',R29:'Suutari 等 2010、Pauli 等 2014',R30:'Buffa 等 2022、Pritchard 等 2021',R31:'Sansom 等 2013',R32:'Bachtrog 等 2014',R33:'Mou 等 2011',R34:'Cooper、Milinkovitch 2023',R35:'Küpper 等 2016、Lamichhaney 等 2016',R36:'Colosimo 等 2005',R37:'Wilkins 等 2014',R38:'Baker 等 2019',R39:'Pyenson 等 2014',R40:'Smith、Baco 2003',R41:'Chandler 2007、Rutherford、Lindquist 1998',R42:'Taboada 等 2022',R44:'Davies、Davies 2010',R45:'Skinner、Nelson 1995、Steinbiß、Schmitz 1974',R46:'Egbert 等 2008、Martin 等 2013',R47:'Berger 等 2021、Koga 等 2012',R48:'Yang 等 2019、Unwin、Martill 2020',R49:'Sallembien 等 2022',R50:'Gaillard 等 2011、Lyons 等 2014',R53:'Nürnberg 等 2018、Kühl 等 2020',R54:'Rodriguez-Caballero 等 2018',R55:'Nørgaard、Dacke 2010',R56:'Joshi、Haberle 2012、Shields 等 2013',R57:'Williamson 等 2020、Peter 等 2024',R58:'Cook 等 2016',R59:'Salih 等 2000',R60:'Smith 等 2013',R61:'Hovi、Rautiainen 2020',R62:'Grossman 2003',R63:'Nugent 等 2015',R64:'Kraus 等 2021',R65:'Rock 等 2022',R69:'Daly 等 2013',R70:'Arrigo 2014',R71:'Sarbu 等 1996',R72:'Hoch 等 2001',R73:'Valiadi、Iglesias-Rodriguez 2013',R74:'Millard、Hedges 1996',R75:'Huntley 等 1985',R76:'Cigna 2005'};
const rx=(k,e,f)=>`<div class="rx"><span class="sub">設定類別</span>${k.map(x=>`<div><em class="tg">${x[0]}</em><span>${x[1]}</span></div>`).join('')}<details><summary class="sub">現實對照</summary><p>${e}</p><p>文獻：${f.length?f.map(x=>x+' '+RF[x]).join('；')+'（<a href="#ch-13">ED-13</a>）':'未附'}</p></details></div>`;
const rxNote=`<div class="cap2" style="margin-top:14px">設定類別＝現實科學支持的程度，與證據等級（A／B／C／X）分開標示。確立：已確立的科學；外推：由已確立的科學推出；假設：為本星設定，不違反已知科學；異常：沒有常規解釋。見 <a href="#ED-00-07">ED-00-07</a>。</div>`;
return{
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
/* 第 545 版：英文地名長，讀數框會蓋到圖說和「往下看資料」：地名折行、縮圖矮一點、按鈕往左靠（只有英文版、桌機） */
@media (min-width:701px){:root[data-lang="en"] .edb .rd{gap:10px}
:root[data-lang="en"] .edb .rd [data-k="n"]{white-space:normal;max-width:118px;line-height:1.15}
:root[data-lang="en"] .edb .th img{aspect-ratio:auto;height:72px}
}
@media (min-width:1001px){:root[data-lang="en"] .edb .down{left:408px;transform:none}}
/* 平板寬度：標題塊縮窄、讀數框收掉暫名與流動（和手機一樣）、按鈕移到讀數框上方，彼此不重疊 */
@media (min-width:701px) and (max-width:1000px){.edb .hab>.rd{min-width:0;width:346px;box-sizing:border-box}
.edb .rd .f.x1,.edb .rd .f.x2{display:none}
.edb .hw .lab{width:290px}
.edb .hw .lab h1{font-size:32px}
.edb .hw .down{left:auto;right:16px;bottom:182px;transform:none}}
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
.edb .vtag{left:16px;top:16px;width:44px;height:max-content;min-height:190px;writing-mode:vertical-rl;font:700 10px var(--f-mono);letter-spacing:.02em;padding:34px 0 10px;text-align:left;white-space:nowrap;display:flex;align-items:flex-start;justify-content:center}
.edb .vtag::before{content:"";position:absolute;left:16px;top:10px;width:12px;height:12px;background:#f2f1ec}
.edb .ttag{left:60px;top:16px;font:400 10px var(--f-mono);letter-spacing:.08em;padding:7px 10px;border-left:1px solid #f2f1ec59;white-space:nowrap}
.edb .idx{position:absolute;right:16px;top:16px;width:max-content;min-width:164px;z-index:3;display:flex;flex-direction:column}
.edb .idx button{all:unset;box-sizing:border-box;cursor:pointer;height:30px;width:100%;background:#08080a;color:#f2f1ec;display:flex;align-items:center;gap:10px;padding:0 10px}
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
.edb .idx .ix-l button{padding-right:30px}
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
.edb .ecoph.scn{aspect-ratio:16/9}
@media (max-width:700px){.edb .ecoph.s8{aspect-ratio:16/9}}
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
.edb .ac{columns:2;column-gap:36px;margin-top:10px}
.edb .ac section{break-inside:avoid;border-top:1px solid var(--line);padding:10px 0 14px}
.edb .ac h4{margin:0 0 4px;font:700 10px var(--f-mono);letter-spacing:.14em;color:var(--muted)}
.edb .wb p a,.edb .wb li a{color:inherit}
.edb .slot.dk{background-color:#07080a;color:#d8d7d0;border-color:#8a8983}
.edb .slot.dk b{background:#d8d7d0;color:#07080a}
.edb .slot.map{min-height:460px}
.edb .slot.bleed{width:100vw;margin-left:calc(50% - 50vw);border-left:0;border-right:0;min-height:440px;padding-inline:max(22px,calc(50vw - 580px));margin-top:14px;margin-bottom:0}
/* 星系圖（S9）：左右滿版的深色橫幅；手機把圖放大置中、裁掉左右空白，編號對照下方清單 */
.edb .smap{width:100vw;margin:14px 0 0 calc(50% - 50vw);background:#07080a;color:#d8d7d0;padding:18px max(22px,calc(50vw - 580px)) 20px;box-sizing:border-box;overflow:hidden}
.edb .smap svg{display:block;width:100%;height:auto;font-family:var(--f-mono)}
.edb .smap ol{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 22px}
.edb .smap li{border-top:1px solid #8a8983;padding-top:6px;display:grid;grid-template-columns:auto 1fr;gap:0 8px;font:500 14px/1.5 var(--f-serif)}
.edb .smap li b{font:700 11px/18px var(--f-mono);width:18px;height:18px;text-align:center;background:#d8d7d0;color:#07080a;grid-row:1/3}
.edb .smap li i{font:400 11px/1.6 var(--f-mono);color:#b5b4ad}
.edb .smap a{color:inherit}
.edb .smap p{margin:14px 0 0;font:400 11px/1.6 var(--f-mono);color:#b5b4ad;letter-spacing:.04em}
@media (max-width:700px){.edb .smap svg{width:820px;max-width:none;margin-left:calc(50% - 410px)}
.edb .smap ol{grid-template-columns:1fr}}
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
.edb .draft{font:400 10px var(--f-mono);color:var(--danger);border:1px solid var(--danger);padding:0 6px;letter-spacing:.06em;white-space:nowrap}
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
.edb .gt{display:table;width:100%;border-collapse:collapse;border-top:2px solid var(--ink);table-layout:fixed}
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
.edb .ntb td a,.edb .rx a,.edb .cap2 a{color:inherit}
.edb .rx{margin-top:12px;border-top:1px solid var(--line)}
.edb .rx>div{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;margin-top:6px;font:500 13px/1.7 var(--f-serif)}
.edb .rx summary{cursor:pointer}
.edb .rx summary::before{content:"▸ "}
.edb .rx details[open] summary::before{content:"▾ "}
.edb .rx p{font-size:13px;line-height:1.7;margin-top:4px}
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
.edb .kv{display:block;min-width:0;margin-bottom:4px}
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
.edb .svg-d text,.edb .svg-m text{fill:inherit}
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
.edb #ED-12-01,.edb #ED-12-02,.edb #ED-12-03{scroll-margin-top:48px}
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
.edb .ac{columns:1}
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
  <div class="bk vtag">FIELD ARCHIVE／ED-00…ED-13</div>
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
      <div class="r"><span>CHAPTERS<small>章</small></span><b>14</b></div>
      <div class="r"><span>ENTRIES<small>條目</small></span><b>127</b></div>
      <div class="r"><span>PLATES<small>圖版</small></span><b>09</b></div>
      <span class="bar"></span>
    </div>
  </div>
  <a class="down" href="#pages" data-go>↓ 往下看資料</a>
</section>
<div role="navigation" class="idx" id="edb-idx"></div>
</div>
<div role="navigation" class="cnav" id="edb-cnav"></div>`,
foot:`<div class="foot">植物名與世界觀文字為草案，尚未定案。</div>`,
ch:{
 '00':`<div class="ttl"><h2><span class="w">reading//</span><wbr><span class="w">legend</span></h2><div class="rt"><b>凡例</b><span>ED-00</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>${TERMS.code}規則</i><b>ED-章-條</b></div>
    <div><i>證據等級</i><b>A／B／C／X</b></div>
    <div><i>遺傳資料</i><b>基因庫</b></div>
    <div><i>環境數值</i><b>棲息地</b></div>
    <div><i>條目</i><b>ED-00-01…07</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="wb" style="margin-bottom:14px"><div class="id">■ ED-00-02　證據等級 <span class="draft">草案</span></div></div>
    <div class="lg3">
      <div class="lt kb"><b>A</b><h3>實測</h3><p>有量測或登錄資料。條目只有一部分經過量測時，等級分開標示，例如「A 重力；B 自轉」。</p></div>
      <div class="lt"><b class="out">B</b><h3>推論</h3><p>由實測資料推定，尚無直接量測。取得量測後改列 A，或修訂內容。</p></div>
      <div class="lt dash"><b>C</b><h3>未證實</h3><p>僅有目擊或單一來源。其他條目引用時一併寫出等級。</p></div>
      <div class="lt" style="grid-column:1/-1;min-height:0;flex-direction:row;align-items:center;justify-content:flex-start;gap:24px"><b style="margin:0">X</b><div><h3>異常</h3><p>現象有記錄，試過的常規解釋都不成立。條目寫明試過哪些解釋，本質一律寫「未證實」。日後找到常規解釋，就改列其他等級。</p></div></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="kb s7"><div class="id">ED-00-01 ｜ <span class="draft">草案</span></div><h3>${TERMS.code}</h3><div class="val">ED-章-條</div><p style="margin-top:10px">每一條目有固定${TERMS.code} ED-章-條。引用時寫${TERMS.code}，不寫頁碼。同一種之下的生態型在末尾加小寫字母，例如 ED-06-13a。</p></div>
    <div class="wb s5"><div class="id">■ ED-00-03　— <span class="draft">草案</span></div><h3>與其他分頁的關係</h3>
      <p>遺傳資料以「基因庫」為準，環境數值以「棲息地」為準；本資料庫只寫說明，不另存一份數值。兩邊的數字不一致時，以該分頁為準。</p></div>
  </div>
  <div class="mos">
    <div class="wb s4"><div class="id">■ ED-00-04　— <span class="draft">草案</span></div><h3>名稱</h3>
      <p>植物名為暫名，定名後舊名列入名詞表。物種的名稱是俗名加學名。學名依外形暫擬，尚未正式發表；屬名的字尾表示它屬於哪一綱，近親放在同一屬。一整類的生物與資料不足的物種，學名欄寫「未定」。</p></div>
    <div class="wb s4"><div class="id">■ ED-00-05　— <span class="draft">草案</span></div><h3>選汰壓力</h3>
      <p>寫成 0–1，由棲息地的環境因子推算：冷取自溫度，暗取自光照強度，貧瘠取自食物豐度，輻射取自輻射量；流動在陸上算作風，在水域算作潮。0 表示該因子不造成篩選，1 為上限。植物條目的蠟被、儲存、光器亮度與高度再由這幾項推出。</p></div>
    <div class="wb s4"><div class="id">■ ED-00-06　— <span class="draft">草案</span></div><h3>標記用語</h3>
      <p>草案：內容可能修改。預留：位置已定，資料尚未填入。未定：還沒有結論。未查到：查過現有資料，沒有記錄。未證實：有說法，缺乏佐證。</p></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-00-07　— <span class="draft">草案</span></div><h3>設定類別</h3>
      <p>證據等級說明探勘小隊掌握多少資料，設定類別說明現實科學支持到什麼程度。兩者分開標示，互不換算：一條可以是 A 實測，同時屬於假設。</p>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>類別</th><th>意思</th><th>依據</th></tr></thead><tbody><tr><td><em class="tg">確立</em></td><td>現實中已確立的科學</td><td>附文獻；一般知識註明「未附」</td></tr><tr><td><em class="tg">外推</em></td><td>由已確立的科學推出，或由設定值算得</td><td>寫出由什麼推得</td></tr><tr><td><em class="tg">假設</em></td><td>為本星設定，不違反已知科學</td><td>無法論證，照實標示</td></tr><tr><td><em class="tg">異常</em></td><td>沒有常規解釋</td><td>只用於異常度大於 0 的區域，見 <a href="#ch-09">ED-09</a></td></tr></tbody></table></div>
      <p style="margin-top:8px">一條有多個部分時，各部分分開標類別。「現實對照」列出地球上的對應例子與文獻${TERMS.code}，點開可看。第 10～13 章是登錄史與索引，只在需要時標示。</p></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '01':`<div class="ttl"><h2><span class="w">stellar//</span><wbr><span class="w">system</span></h2><div class="rt"><b>星系與主星</b><span>ED-01</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>光譜型</i><b>K2 V</b></div>
    <div><i>主星質量</i><b>0.80 太陽質量</b></div>
    <div><i>有效溫度</i><b>5050 K</b></div>
    <div><i>年齡</i><b>46 億年</b></div>
    <div><i>條目</i><b>ED-01-01…03</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-01-01　B 推論 <span class="draft">草案</span></div><h3>主星</h3>
      <p>偏橙的恆星，光譜型 K2 V（橙矮星），年齡與太陽系同級。名稱未定。</p>
      <div class="kv" style="display:block;margin:6px 0 8px"><div><span>質量</span><b>0.80 太陽質量</b></div><div><span>半徑</span><b>0.78 太陽半徑</b></div><div><span>有效溫度</span><b>5050 K</b></div><div><span>光度</span><b>0.356 太陽光度</b></div><div><span>年齡</span><b>46 億年</b></div></div>
      ${rx([['確立','K 型矮星的壽命比太陽長，紫外線與閃焰比 M 型矮星溫和。'],['假設','光譜型、質量、半徑、有效溫度與年齡。'],['外推','光度，由半徑與有效溫度算得。']],'K2 V 恆星的有效溫度在 4900–5207 K 之間。K 型矮星被認為是對生命最有利的一類恆星。在比 K5（4400 K）熱的恆星周圍，生命起源所需的紫外光化學速率足夠。',['R7','R8','R11','R15'])}</div>
    <div class="wb s6"><div class="id">■ ED-01-02　B 推論 <span class="draft">草案</span></div><h3>光譜</h3>
      <p>光子通量最多的波長約 727 nm，太陽約 636 nm。到達地表的光偏紅橙、藍光少。</p>
      <p>當地植物的主要捕光色素吸收紅橙光，植被因此呈水青到藍綠色，見 <a href="#ED-06-04">ED-06-04</a>。</p>
      ${rx([['確立','恆星的溫度越低，光譜峰值越偏長波。'],['外推','峰值波長，由有效溫度算得。']],'上列波長是光子數分布的峰值。以能量計，主星的峰值在 574 nm。',[])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-01-03　B 推論 <span class="draft">草案</span></div><h3>星系中的位置與金屬量</h3>
      <p>位於盤狀星系的薄盤，在距星系中心約 7–9 千秒差距的環帶內，遠離核球與最密的恆星形成區。星系名稱未定。</p>
      <p>主星的金屬量 [Fe/H] 約 +0.1，重元素比太陽略多。系內有一顆外側的氣態巨行星，見 <a href="#ED-02-07">ED-02-07</a>。</p>
      ${rx([['確立','恆星的金屬量越高，巨行星的出現率越高。'],['假設','本星系的位置與主星的金屬量。']],'銀河系的星系適居帶估計在距中心 7–9 千秒差距，由 80–40 億年前形成的恆星組成：金屬量足以形成類地行星，超新星又不至於太頻繁。巨行星的出現率約正比於 10^(2[Fe/H])，+0.1 時約是太陽金屬量的 1.6 倍。',['R9','R10'])}</div>
  </div>
  <div class="smap"><svg viewBox="0 0 1200 460" role="img" aria-label="星系圖：主星、本星與月亮、適居帶、雪線、小行星帶、外側巨行星"><defs><radialGradient id="edb-ss"><stop offset="0" stop-color="#fff3dc"/><stop offset=".2" stop-color="#ffc070"/><stop offset=".45" stop-color="#e8842e" stop-opacity=".45"/><stop offset="1" stop-color="#e8842e" stop-opacity="0"/></radialGradient></defs><path d="M370 226a230 69 0 1 0 461 0a230 69 0 1 0 -461 0M472 226a128 38 0 1 0 255 0a128 38 0 1 0 -255 0" fill="#3fb6b2" fill-opacity=".2" fill-rule="evenodd"/><g fill="none" stroke="#8a8983"><ellipse cx="600" cy="226" rx="138" ry="41" stroke="#d8d7d0" stroke-width="1.4"/><ellipse cx="600" cy="226" rx="346" ry="104" stroke="#9cc7e8" stroke-dasharray="7 6"/><g stroke="#b9b4a6" stroke-linecap="round"><ellipse cx="600" cy="226" rx="372" ry="111" stroke-dasharray="0 9" stroke-dashoffset="0" stroke-width="2.2"/><ellipse cx="600" cy="226" rx="384" ry="115" stroke-dasharray="0 13" stroke-dashoffset="5" stroke-width="1.6"/><ellipse cx="600" cy="226" rx="397" ry="119" stroke-dasharray="0 7" stroke-dashoffset="2" stroke-width="2.6"/><ellipse cx="600" cy="226" rx="410" ry="123" stroke-dasharray="0 11" stroke-dashoffset="8" stroke-width="1.8"/><ellipse cx="600" cy="226" rx="423" ry="127" stroke-dasharray="0 15" stroke-dashoffset="3" stroke-width="2"/></g><ellipse cx="600" cy="226" rx="518" ry="156" stroke="#d8d7d0" stroke-width="1.4"/></g><circle cx="600" cy="226" r="54" fill="url(#edb-ss)"/><circle cx="491" cy="252" r="9" fill="#5cc4c8"/><path d="M491 243a9 9 0 0 0 0 18a14 14 0 0 1 0-18" fill="#1d4d63"/><ellipse cx="491" cy="252" rx="19" ry="6" fill="none" stroke="#d8d7d0" stroke-width=".8"/><circle cx="474" cy="255" r="2.6" fill="#f2f1ec"/><g transform="translate(843 363) rotate(-14)"><path d="M-40 0a40 10 0 0 1 80 0" fill="none" stroke="#cdbd9c" stroke-width="5"/><circle r="21" fill="#c9a878"/><path d="M-20-6q20 5 40 0M-21 3q21 6 42 0M-17 12q17 4 34 0" fill="none" stroke="#8d6a45" stroke-width="3"/><path d="M-40 0a40 10 0 0 0 80 0" fill="none" stroke="#e0d2b2" stroke-width="5"/></g><path d="M604 216L640 96" stroke="#d8d7d0" stroke-width="1"/><rect x="627" y="83" width="26" height="26" fill="#d8d7d0"/><text x="640" y="102" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">1</text><path d="M485 260L372 356" stroke="#d8d7d0" stroke-width="1"/><rect x="359" y="343" width="26" height="26" fill="#d8d7d0"/><text x="372" y="362" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">2</text><path d="M729 177L790 72" stroke="#d8d7d0" stroke-width="1"/><rect x="777" y="59" width="26" height="26" fill="#d8d7d0"/><text x="790" y="78" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">3</text><path d="M402 141L400 52" stroke="#d8d7d0" stroke-width="1"/><rect x="387" y="39" width="26" height="26" fill="#d8d7d0"/><text x="400" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">4</text><path d="M669 343L730 400" stroke="#d8d7d0" stroke-width="1"/><rect x="717" y="387" width="26" height="26" fill="#d8d7d0"/><text x="730" y="406" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">5</text><path d="M859 377L866 430" stroke="#d8d7d0" stroke-width="1"/><rect x="853" y="417" width="26" height="26" fill="#d8d7d0"/><text x="866" y="436" text-anchor="middle" font-size="17" font-weight="700" fill="#07080a">6</text><path d="M492 440v-8m0 4h216m0-4v8" fill="none" stroke="#d8d7d0"/><text x="600" y="428" text-anchor="middle" font-size="15" style="fill:#d8d7d0">1 AU</text></svg><ol><li><b>1</b><span>主星</span><i>K2 V，5050 K　<a href="#ED-01-01">ED-01-01</a></i></li><li><b>2</b><span>本星與月亮</span><i>0.64 AU，一年 193 本地日　<a href="#ED-02-05">ED-02-05</a></i></li><li><b>3</b><span>適居帶</span><i>約 0.59–1.07 AU　<a href="#ED-02-05">ED-02-05</a></i></li><li><b>4</b><span>雪線</span><i>約 1.6 AU　<a href="#ED-02-07">ED-02-07</a></i></li><li><b>5</b><span>小行星帶</span><i>本星與巨行星之間　<a href="#ED-02-07">ED-02-07</a></i></li><li><b>6</b><span>氣態巨行星</span><i>2.4 AU，有環　<a href="#ED-02-07">ED-02-07</a></i></li></ol>
    <p>圖 01 ｜ 星系圖（草案）。軌道半徑照比例，天體大小不照比例；小行星帶的位置與寬度為示意，各天體的方位沒有意義</p></div>`,
 '02':`<div class="ttl"><h2><span class="w">planet//</span><wbr><span class="w">survey</span></h2><div class="rt"><b>行星、月亮與天象</b><span>ED-02</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>行星名</i><b>青洋 Glaumere</b></div>
    <div><i>地表重力</i><b>1.0 g</b></div>
    <div><i>一日</i><b>26 標準時</b></div>
    <div><i>一年</i><b>193 本地日</b></div>
    <div><i>月亮</i><b>1</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <img class="plate-img" data-es="img/plate-landing.jpg" alt="圖版 01">
    <div class="cap2">圖版 01 ｜ 水域邊緣，主星低垂時（開場最後一格）</div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="kb s3 v2"><div class="val">1.0 g<small>地表重力 ｜ A</small></div></div>
    <div class="kb s3 v2"><div class="val">26 h<small>一日（標準時）｜ B</small></div></div>
    <div class="kb s3 v2"><div class="val">193<small>一年（本地日）｜ B</small></div></div>
    <div class="kb s3 v2"><div class="val">1<small>月亮 ｜ A</small></div></div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-02-01　A 重力；B 其餘 <span class="draft">草案</span></div><h3>重力與自轉</h3>
      <p>本星名為青洋（Glaumere），取自拉丁文的藍綠色（glaucus）與海（mare），指水青色的植被與海洋。</p>
      <p>地表重力約 1.0 g。質量約 1.0 地球質量，半徑約 1.0 地球半徑。一日 26 標準時。</p>
      <p>各測站的重力都是 1 g。自轉週期由日照時數推定：鯨骨丘陵的日照為 13 小時，約合半日。自轉沒有被主星鎖定。</p>
      <p>各地重力相同，植物的高矮差異因此主要歸因於風與低溫。</p>
      ${rx([['假設','質量、半徑與一日的長度。主星對本星的潮汐煞車力矩約為太陽對地球的 9 倍，另加月亮的部分；一日要停在 26 標準時，初始自轉須比地球快，或海洋的潮汐耗散須比地球低。牽強程度低到中。'],['外推','自轉沒有被鎖定。']],'地球的一日在 45 億年間由數小時慢到 24 小時。鎖定所需的時間與距離的六次方成正比，M 型矮星適居帶的行星距離近，才會被鎖定。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-02-02　A 視直徑與盈虧；B 其餘 <span class="draft">草案</span></div><h3>月亮</h3>
      <p>一顆月亮，名稱未定。視直徑 0.52°，和地球的月亮一樣大。</p>
      <div class="kv" style="display:block;margin:6px 0 8px"><div><span>質量</span><b>地球月亮的 0.275 倍</b></div><div><span>距離</span><b>250,000 公里</b></div><div><span>繞行一圈</span><b>13.2 本地日（14.3 地球日）</b></div><div><span>盈虧一輪</span><b>14.2 本地日（15.4 地球日）</b></div><div><span>滿月亮度</span><b>地球滿月的約 0.87 倍</b></div></div>
      <p>主星的視直徑為 0.65°，月亮蓋不住主星，日食只有日環食。月亮推定來自行星形成末期的巨大撞擊。</p>
      ${rx([['假設','月亮的數目、質量、距離與來源。質量與距離取視直徑等於地球月亮的一組值。'],['外推','繞行與盈虧的週期、滿月亮度、日環食。']],'月亮的距離為希爾半徑的 24%，穩定上限約 49%。地球的月亮同樣來自巨大撞擊。',['R6'])}</div>
    <div class="wb s6"><div class="id">■ ED-02-03　A 實測 <span class="draft">草案</span></div><h3>夜空</h3>
      <p>主星呈橙黃色，圓面比地球上的太陽大四分之一。</p>
      <p>夜晚 13 小時。月亮 14 個本地日盈虧一輪，月光只有半個月，其餘的夜晚全黑。</p>
      <p>外側的氣態巨行星是夜空中最亮的一顆星，看不出圓面，用望遠鏡才看得到環，見 <a href="#ED-02-07">ED-02-07</a>。高緯的夜空有極光，見 <a href="#ED-03-06">ED-03-06</a>。</p>
      ${rx([['外推','主星、月亮與巨行星的外觀，由大小與距離推得。']],'木星在地球的夜空也是一顆亮星，不用望遠鏡看不出圓面。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-02-04　B 推論 <span class="draft">草案</span></div><h3>季節與極夜</h3>
      <p>自轉軸傾角 20°，季節比地球略溫和。四季各約 48 個本地日，起訖未定。</p>
      <p>極圈在緯度 70°，極圈內有極夜。極夜中的個體以發光遠距通訊，見 <a href="#ED-07-03">ED-07-03</a>。</p>
      ${rx([['假設','自轉軸傾角。'],['外推','四季的長度與極圈的緯度，由一年的長度與傾角推得。']],'地球的自轉軸傾角為 23.4°，同樣有四季與極夜。',[])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-02-05　B 推論 <span class="draft">草案</span></div><h3>軌道與日照</h3>
      <div class="kv" style="display:block;margin:6px 0 8px"><div><span>軌道半長軸</span><b>0.64 AU，近圓</b></div><div><span>收到的星光</span><b>1185 W/m²</b></div><div><span>與地球相比</span><b>0.87 倍</b></div><div><span>一年</span><b>193 本地日（209 地球日）</b></div></div>
      <p>主星的光偏紅，冰雪與雲對紅光的反射較弱，水氣的吸收較強，同樣的日照下地表較暖。本星位在適居帶內，靠近溫暖的一側。</p>
      ${rx([['確立','主星越偏紅，適居帶越往日照較少的方向移。'],['假設','軌道半長軸。'],['外推','收到的星光與一年的長度，由主星與軌道算得。']],'以有效溫度 5050 K 計算，適居帶的內緣為地球日照的 1.02 倍，外緣為 0.31 倍。',['R12'])}</div>
    <div class="wb s6"><div class="id">■ ED-02-06　B 推論 <span class="draft">草案</span></div><h3>潮汐</h3>
      <p>主星潮比月潮強。滿潮大致跟著主星走，每天在差不多的時刻漲潮，前後最多偏 1.6 小時。大潮與小潮每 7 個本地日一輪。依潮時分工的生態系見 <a href="#ED-05-15">ED-05-15</a>。</p>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>地球的月潮＝1</th><th>地球</th><th>本星</th></tr></thead><tbody><tr><td>月潮</td><td>1.00</td><td>1.00</td></tr><tr><td>主星潮</td><td>0.46</td><td>1.40</td></tr><tr><td>大潮（相加）</td><td>1.46</td><td>2.40</td></tr><tr><td>小潮（相減）</td><td>0.54</td><td>0.40</td></tr><tr><td>大潮比小潮</td><td>2.7 倍</td><td>6 倍</td></tr></tbody></table></div>
      <p style="margin-top:8px">大潮為地球的 1.6 倍，小潮為 0.7 倍。小潮期間海面幾乎不動，大潮期間潮間帶很寬，見 <a href="#ED-05-03">ED-05-03</a>。</p>
      ${rx([['確立','引潮力正比於質量除以距離的三次方。'],['外推','各項潮高的比例、漲潮時刻與大小潮的節律。']],'地球的月潮比太陽潮強，漲潮時刻每天往後延 50 分鐘。',[])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-02-07　B 推論 <span class="draft">草案</span></div><h3>行星系的其他成員</h3>
      <p>外側 2.4 AU 有一顆氣態巨行星，約 2 倍木星質量，有環，名稱未定。它在雪線（約 1.6 AU）之外，替內側擋掉一部分彗星。棲息地分類的「行星環帶」指它的環；本星沒有環。</p>
      <p>本星與巨行星之間有一條小行星帶。</p>
      ${rx([['假設','巨行星、它的環與小行星帶。'],['外推','雪線的位置，由太陽系的 2.7 AU 按光度的平方根換算。']],'金屬量比太陽略高的恆星，巨行星的出現率較高，見 <a href="#ED-01-03">ED-01-03</a>。',['R10'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-02-08　B 推論 <span class="draft">草案</span></div><h3>天象曆</h3>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>項目</th><th>數值</th><th>說明</th><th>條目</th></tr></thead><tbody><tr><td>一日</td><td>26 標準時</td><td>地球為 24 小時</td><td class="c"><a href="#ED-02-01">ED-02-01</a></td></tr><tr><td>夜晚</td><td>13 小時</td><td>月光只有半個月</td><td class="c"><a href="#ED-02-03">ED-02-03</a></td></tr><tr><td>一年</td><td>193 本地日</td><td>209 地球日</td><td class="c"><a href="#ED-02-05">ED-02-05</a></td></tr><tr><td>四季</td><td>各約 48 本地日</td><td>起訖未定</td><td class="c"><a href="#ED-02-04">ED-02-04</a></td></tr><tr><td>月相</td><td>14.2 本地日一輪</td><td>15.4 地球日</td><td class="c"><a href="#ED-02-02">ED-02-02</a></td></tr><tr><td>大潮與小潮</td><td>每 7 本地日一輪</td><td>大潮為小潮的 6 倍</td><td class="c"><a href="#ED-02-06">ED-02-06</a></td></tr><tr><td>漲潮時刻</td><td>每天大致相同</td><td>地球每天往後延 50 分鐘</td><td class="c"><a href="#ED-02-06">ED-02-06</a></td></tr><tr><td>極夜範圍</td><td>緯度 70° 以上</td><td>自轉軸傾角 20°</td><td class="c"><a href="#ED-02-04">ED-02-04</a></td></tr><tr><td>日食</td><td>只有日環食</td><td>月亮的視直徑小於主星</td><td class="c"><a href="#ED-02-02">ED-02-02</a></td></tr></tbody></table></div>
      <p style="margin-top:8px">曆法的起算日與月份名稱未定。</p>
      ${rx([['外推','全表由各條目的參數推得，參數的類別見各條目。']],'地球的對應值列在說明欄。',[])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '03':`<div class="ttl"><h2 class="lg"><span class="w">geology//</span><wbr><span class="w">climate</span></h2><div class="rt"><b>地質、大氣與氣候</b><span>ED-03</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>大氣</i><b>氮氧為主</b></div>
    <div><i>地表氣壓</i><b>約 1–1.3 巴</b></div>
    <div><i>板塊運動</i><b>活躍</b></div>
    <div><i>海底熱液</i><b>有</b></div>
    <div><i>條目</i><b>ED-03-01…06</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-03-01　A 測站數值；B 其餘 <span class="draft">草案</span></div><h3>氣候與水</h3>
      <p>十七處測站的氣溫介於 −18 °C 與 30 °C 之間。極冠冰原終年結冰，霜刺林的地表水在冬季結冰，其餘各區都有液態水。濕度最低的是霧岸沙漠（0.1），綠幕林冠、赤道低地林、褪青林、霧瀑谷與響燈洞窟達 0.95，水域邊緣、彩骨礁、垂園冰棚與溺影海溝為 1。</p>
      <p>海洋覆蓋大部分表面，有深海溝。推定水氣主要來自海面，遇山地抬升後在林冠帶降下，越過山脊的空氣偏乾。大氣成分見 <a href="#ED-03-02">ED-03-02</a>。</p>
      ${rx([['假設','海洋的範圍與海溝。'],['外推','水氣的來源與降水的分布。']],'地球的山地同樣是迎風坡多雨、背風坡偏乾。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-03-02　B 推論 <span class="draft">草案</span></div><h3>大氣</h3>
      <p>氮氧為主，氧約兩成，地表氣壓約 1–1.3 巴。瑟瓦蓬蓬能在人類環境的養殖艙生活，與此相符。氣壓偏高有利滑翔。</p>
      <p>二氧化碳約 0.3%，是地球工業化前的十倍左右。本星收到的星光只有地球的 0.87 倍（<a href="#ED-02-05">ED-02-05</a>），氣溫卻與地球相近，靠兩件事補足：主星的光偏紅，水氣與冰雪吸收得較多；二氧化碳較多，保溫較強。這個濃度對人類與瑟瓦蓬蓬都沒有妨礙。</p>
      <p>白天的天空為藍色，比地球略淡；日出與日落偏橙粉。</p>
      ${rx([['確立','天空的藍色來自瑞利散射。'],['假設','大氣的成分與氣壓。'],['外推','二氧化碳的濃度，由星光的缺口概算；天空的色調，主星偏橙使整體略暖。']],'地球的大氣同樣以氮氧為主，工業化前的二氧化碳約 0.028%。',['R12'])}</div>
    <div class="wb s6"><div class="id">■ ED-03-03　B 推論 <span class="draft">草案</span></div><h3>地質與板塊</h3>
      <p>板塊運動活躍，與地球同級。本星的年齡與地球相近，不需要額外的熱源。</p>
      <p>溺影海溝位在板塊邊界，鯨骨丘陵是抬升的海岸平原，見 <a href="#ED-03-05">ED-03-05</a>。</p>
      ${rx([['假設','板塊運動的強度與測站的地質背景。']],'地球的地熱平均為 0.092 W/m²。',['R44'])}</div>
    <div class="wb s6"><div class="id">■ ED-03-04　B 推論 <span class="draft">草案</span></div><h3>海底熱液</h3>
      <p>海底有熱液，包括蛇紋岩化的鹼性熱液區。</p>
      <p>溺影海溝的溝壁上有這一類熱液區，是當地生態系的能量來源，見 <a href="#ED-05-06">ED-05-06</a>。</p>
      ${rx([['確立','地球的海底有蛇紋岩化的鹼性熱液區。'],['假設','溺影海溝的熱液區。']],'地球的例子是「失落之城」熱液區：煙囪高 30–60 公尺，流體 pH 9–11。',['R24'])}</div>
    <div class="wb s6"><div class="id">■ ED-03-05　B 推論 <span class="draft">草案</span></div><h3>氣候帶</h3>
      <p>寒帶、溫帶、亞熱帶、熱帶俱全。十七處測站的位置如下。</p>
      <div class="kv" style="display:block;margin:6px 0 8px"><div><span>ST.1 雪嚎稜線</span><b>高緯山地</b></div><div><span>ST.2 綠幕林冠</span><b>低緯迎風坡的雨林</b></div><div><span>ST.3 紗潮淺灘</span><b>開闊的潮汐海岸</b></div><div><span>ST.4 鯨骨丘陵</span><b>溫帶抬升的海岸平原</b></div><div><span>ST.5 溺影海溝</span><b>板塊邊界的深海</b></div><div><span>ST.6 赤道低地林</span><b>赤道的沖積低地</b></div><div><span>ST.7 霧岸沙漠</span><b>副熱帶大陸西岸</b></div><div><span>ST.8 極冠冰原</span><b>極圈內的冰蓋邊緣</b></div><div><span>ST.9 彩骨礁</span><b>熱帶的硬底淺海</b></div><div><span>ST.10 霧瀑谷</span><b>低緯山地的雲霧帶</b></div><div><span>ST.11 熱泉臺地</span><b>火山活動區</b></div><div><span>ST.12 氫泉白林</span><b>蛇紋岩露出地表的谷地</b></div><div><span>ST.13 正時潮原</span><b>寬平的泥質海岸</b></div><div><span>ST.14 霜刺林</span><b>極圈外側的低地</b></div><div><span>ST.15 褪青林</span><b>溫帶多雨的低山</b></div><div><span>ST.16 垂園冰棚</span><b>冰蓋浮在海上的部分</b></div><div><span>ST.17 響燈洞窟</span><b>溫帶的石灰岩地下</b></div></div>
      ${rx([['外推','氣候帶的分布。自轉軸傾角 20°、一日 26 標準時，大氣環流與地球同類。'],['假設','測站的位置。']],'地球的自轉軸傾角為 23.4°，一日 24 小時，氣候帶的種類相同。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-03-06　B 推論 <span class="draft">草案</span></div><h3>極光</h3>
      <p>兩極常見，比地球頻繁。本星有磁場，強度與地球同級。</p>
      <p>基因庫裡 Boreal ssp. 有以極光命名的性狀：極光耐寒、極光熒耐寒、極光紋。</p>
      ${rx([['假設','磁場，來自液態鐵核與自轉。'],['外推','極光的頻率。K 型矮星的磁活動比太陽強，本星離主星又較近。']],'地球的極光同樣集中在兩極附近。',[])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '04':`<div class="ttl"><h2><span class="w">life//</span><wbr><span class="w">history</span></h2><div class="rt"><b>生命史</b><span>ED-04</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>生命起源</i><b>約 41 億年前</b></div>
    <div><i>登陸</i><b>約 4.8 億年前</b></div>
    <div><i>大滅絕</i><b>2 次</b></div>
    <div><i>條目</i><b>ED-04-01…07</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-04-01　B 推論 <span class="draft">草案</span></div><h3>生化基礎</h3>
      <p>以碳為骨架、水為溶劑。遺傳物質是線狀的聚合物，催化靠蛋白質類的分子，細胞膜由脂質類構成。</p>
      <p>動植物為二倍體，以減數分裂產生配子，行有性生殖。瑟瓦蓬蓬的性狀因此依孟德爾遺傳，見 <a href="#ED-07-03">ED-07-03</a>。</p>
      ${rx([['外推','以碳與水為基礎。碳、氫、氧、氮是宇宙中最豐富的活性元素，地表溫度又在液態水的範圍內。'],['假設','遺傳物質、蛋白質與膜的種類，以及二倍體與有性生殖。生命是否必然走到這一套，無法論證。']],'地球的生命使用同一套基礎。隕石裡找得到胺基酸，但不足以證明別處的生命會用同樣的分子。有性生殖在地球只起源過一次。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-04-02　B 推論 <span class="draft">草案</span></div><h3>分子的手性</h3>
      <p>胺基酸與糖的手性和地球生物相反：胺基酸為右旋型，糖為左旋型。</p>
      <p>本星與地球的病原體因此難以在對方的宿主體內增殖，瑟瓦蓬蓬與人類不會互相傳染。兩邊的食物也有大部分不能互相消化。</p>
      ${rx([['確立','地球生物的胺基酸幾乎都是左旋型，糖是右旋型，酵素只認得其中一種。'],['假設','本星的手性與地球相反。'],['外推','兩邊的病原體難以互相感染，食物大部分不能互相消化。']],'地球的生命為什麼選了這一邊，成因還沒有定論。相反的一邊在化學上同樣成立。',['R49'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-04-03　C 未證實 <span class="draft">草案</span></div><h3>生命起源</h3>
      <p>約 41 億年前。地點有兩種說法：海底的鹼性熱液區，或潮間帶乾濕交替的水池。</p>
      <p>本星兩種環境都有：熱液區見 <a href="#ED-03-04">ED-03-04</a>；大潮與小潮相差 6 倍，潮間帶反覆乾濕，見 <a href="#ED-02-06">ED-02-06</a>。目前無法分辨。</p>
      ${rx([['確立','鹼性熱液區會產生氫與甲烷；主星的紫外光足以推動起源所需的光化學。'],['假設','起源的時間與地點。']],'兩種環境都是地球生命起源的候選。「失落之城」熱液區的流體 pH 9–11。在比 K5（4400 K）熱的恆星周圍，起源所需的紫外光化學速率足夠。',['R15','R24'])}</div>
    <div class="wb s6"><div class="id">■ ED-04-04　B 推論 <span class="draft">草案</span></div><h3>胞器的來源</h3>
      <p>細胞內有兩種胞器來自被吞入的細菌：呼吸胞器（約 19 億年前）與光合胞器（約 15 億年前）。兩者各帶自己的小型基因組。</p>
      <p>胞器隨卵傳給子代，只由母親傳遞，由胞器基因組決定的性狀因此走母系遺傳。瑟瓦蓬蓬的發光也是母系遺傳，但來源是共生體，見 <a href="#ED-08-01">ED-08-01</a>。</p>
      ${rx([['確立','地球的呼吸胞器與光合胞器來自內共生。有論證指出，細胞沒有這類胞器就供不起大型基因組，複雜生命因此需要一次內共生。'],['假設','本星同樣發生過兩次。'],['外推','胞器由母親傳遞：卵大、精子小，胞器幾乎都來自卵。']],'對應粒線體與葉綠體。地球的複雜細胞只起源過一次，別處是否也會發生沒有證據。胞器的母系遺傳在地球很普遍，但有例外。',['R16'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-04-05　B 推論 <span class="draft">草案</span></div><h3>年表</h3>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>距今</th><th>事件</th><th>說明</th></tr></thead><tbody><tr><td class="c">46 億年前</td><td>主星與行星形成；巨大撞擊產生月亮</td><td>地球為 45.7</td></tr><tr><td class="c">44 億年前</td><td>海洋穩定存在</td><td>—</td></tr><tr><td class="c">41 億年前</td><td>生命起源</td><td>地球在海洋穩定後數億年內出現生命</td></tr><tr><td class="c">37 億年前</td><td>不產氧的光合細菌，利用紅光與近紅外光</td><td>主星的光子在 727 nm 最多</td></tr><tr><td class="c">32 億年前</td><td>產氧光合作用；主要的捕光色素吸收橙紅光</td><td>植被顏色的來源，見 <a href="#ED-06-04">ED-06-04</a></td></tr><tr><td class="c">25–22 億年前</td><td>大氧化</td><td>地球約為 24</td></tr><tr><td class="c">19 億年前</td><td>第一次內共生：呼吸胞器</td><td>見 <a href="#ED-04-04">ED-04-04</a></td></tr><tr><td class="c">15 億年前</td><td>第二次內共生：光合胞器</td><td>見 <a href="#ED-04-04">ED-04-04</a></td></tr><tr><td class="c">12 億年前</td><td>有性生殖固定下來</td><td>—</td></tr><tr><td class="c">9–7.5 億年前</td><td>多細胞化，至少四條支系各自發生</td><td>地球的多細胞化也發生過多次</td></tr><tr><td class="c">6.0 億年前</td><td>動物輻射演化；六鰭類出現</td><td>六鰭類：有三對偶鰭的脊索類比動物</td></tr><tr><td class="c">4.8 億年前</td><td>光軸植物登陸</td><td>地球的陸生植物約為 4.7</td></tr><tr><td class="c">4.4 億年前</td><td>節肢類比動物登陸</td><td>—</td></tr><tr><td class="c">3.6 億年前</td><td>六鰭類上岸，成為四足背翼類</td><td>兩對鰭變成腿，背側一對留作翼</td></tr><tr><td class="c">2.6 億年前</td><td>第一次大滅絕</td><td>見 <a href="#ED-04-06">ED-04-06</a></td></tr><tr><td class="c">0.9 億年前</td><td>第二次大滅絕</td><td>見 <a href="#ED-04-07">ED-04-07</a></td></tr><tr><td class="c">0.9–0.3 億年前</td><td>有絲被的恆溫背翼類輻射演化；瑟瓦蓬蓬的屬出現</td><td>填補滅絕後的空位</td></tr><tr><td class="c">80–30 萬年前</td><td>冰期循環把瑟瓦蓬蓬的祖先族群隔在寒帶、森林與海岸</td><td>三個亞種的由來，見 <a href="#ED-07-08">ED-07-08</a></td></tr><tr><td class="c">數千年前</td><td>巨肋獸在鯨骨丘陵擱淺；海岸抬升</td><td>見 <a href="#ED-05-05">ED-05-05</a></td></tr><tr><td class="c">現在</td><td>星盟探勘小隊抵達</td><td>見 <a href="#ED-07-01">ED-07-01</a></td></tr></tbody></table></div>
      <p style="margin-top:8px">年代為推定值，誤差未定。</p>
      ${rx([['假設','全表的年代與順序，依地球的紀錄排定。主星的年齡與太陽相近，見 <a href="#ED-01-01">ED-01-01</a>。']],'大氧化的快慢受火山氣體的成分影響，成因有多種假說。其餘的地球對應值列在說明欄。',['R50'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-04-06　B 推論 <span class="draft">草案</span></div><h3>第一次大滅絕</h3>
      <p>約 2.6 億年前，大規模火山作用造成。板塊運動活躍，見 <a href="#ED-03-03">ED-03-03</a>。</p>
      <p>光軸植物的五個綱與四足背翼類都延續到現在。滅絕的種類未定。</p>
      ${rx([['外推','大規模的火山噴發足以造成全球性的滅絕。'],['假設','發生的時間。']],'地球二疊紀末的大滅絕與西伯利亞的大規模火山噴發同期。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-04-07　B 推論 <span class="draft">草案</span></div><h3>第二次大滅絕</h3>
      <p>約 0.9 億年前，小行星撞擊造成。來源推定是本星與外側巨行星之間的小行星帶，見 <a href="#ED-02-07">ED-02-07</a>。</p>
      <p>之後，有絲被的恆溫背翼類輻射演化，瑟瓦蓬蓬的屬在這段期間出現。</p>
      ${rx([['假設','撞擊的時間與來源。'],['外推','倖存的類群在滅絕後的空位上輻射演化。']],'地球白堊紀末有同類的撞擊事件，之後哺乳類與鳥類輻射演化。',[])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '05':`<div class="ttl"><h2><span class="w">bio//</span><wbr><span class="w">regions</span></h2><div class="rt"><b>生物地理區</b><span>ED-05</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>測站</i><b>17</b></div>
    <div><i>ST.1 高山</i><b>雪嚎稜線</b></div>
    <div><i>ST.2 雨林</i><b>綠幕林冠</b></div>
    <div><i>ST.3 水域邊緣</i><b>紗潮淺灘</b></div>
    <div><i>條目</i><b>ED-05-01…19</b></div>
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
<circle cx="1118" cy="92" r="11" style="fill:var(--ink)"/>
<text class="t" x="1096" y="96" text-anchor="end" style="fill:var(--ink)">月亮</text>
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
  ${rxNote}
  <div class="mos">
    <div class="kb s4 v1">
      <div class="id">ST.1 ｜ 雪嚎稜線 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">高山</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>高緯</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>山地</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>2 °C</b></div><div><span>光照強度</span><b>0.9</b></div><div><span>流動（水流／風）</span><b>0.7</b></div><div><span>食物豐度</span><b>0.3</b></div><div><span>濕度</span><b>0.4</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.3</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.65</b><i>冷</i></div><div><b>0.10</b><i>暗</i></div><div><b>0.70</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.70</b><i>貧瘠</i></div><div><b>0.50</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-12"><img data-es="img/plants/a_bowl.jpg" alt=""><span>聚光盞<small>a_bowl</small></span><em>→ ED-06-12</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Boreal ssp.</div>
    </div>
    <div class="wb s4 v1">
      <div class="id">ST.2 ｜ 綠幕林冠 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">雨林</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>低緯</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>迎風坡</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>22 °C</b></div><div><span>光照強度</span><b>0.4</b></div><div><span>流動（水流／風）</span><b>0.1</b></div><div><span>食物豐度</span><b>0.9</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.60</b><i>暗</i></div><div><b>0.10</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.10</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-10"><img data-es="img/plants/r_veil.jpg" alt=""><span>垂燈樹<small>r_veil</small></span><em>→ ED-06-10</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Verdant ssp.</div>
    </div>
    <div class="kb s4 v1">
      <div class="id">ST.3 ｜ 紗潮淺灘 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">水域邊緣</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>未定</b></div><div><span>潮型</span><b>主星潮為主，大潮為小潮的 6 倍</b></div><div><span>地質背景</span><b>開闊的海岸</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>22 °C</b></div><div><span>光照強度</span><b>0.8</b></div><div><span>流動（水流／風）</span><b>0.6</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.20</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.60</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-11"><img data-es="img/plants/w_joint.jpg" alt=""><span>節潮筍<small>w_joint</small></span><em>→ ED-06-11</em></a><a class="pl" href="#ED-06-13"><img data-es="img/plants/w_stilt.jpg" alt=""><span>踩潮樹<small>w_stilt</small></span><em>→ ED-06-13</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Tidal Veil ssp.</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s6 v1">
      <div class="id">ST.4 ｜ 鯨骨丘陵 ｜ 已登錄的棲息地</div><div class="big-t" style="margin-top:2px">草原</div>
      <div class="gh2">位置 <span class="draft">草案</span></div><div class="kv"><div><span>緯度帶</span><b>溫帶</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>抬升的海岸平原</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>18 °C</b></div><div><span>光照強度</span><b>0.75</b></div><div><span>流動（水流／風）</span><b>0.7</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>0.35</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.12</b></div><div><span>日照</span><b>13 小時</b></div><div><span>異常度</span><b>1.5</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.25</b><i>暗</i></div><div><b>0.70</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.20</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-19"><img data-es="img/turn/b_grass.jpg" alt=""><span>伏風絲<small>b_grass</small></span><em>→ ED-06-19</em></a><a class="pl" href="#ED-06-22"><img data-es="img/turn/b_vine.jpg" alt=""><span>攀肋藤<small>b_vine</small></span><em>→ ED-06-22</em></a>
      <div class="gh2">備註</div><div class="sub2">Whale Bone Hill ｜ 異常度為晝夜平均，見 <a href="#ED-09-05">ED-09-05</a></div>
    </div>
    <div class="kb s6 v1">
      <div class="id">ST.5 ｜ 溺影海溝 ｜ 已登錄的棲息地</div><div class="big-t" style="margin-top:2px">深淵</div>
      <div class="gh2">位置 <span class="draft">草案</span></div><div class="kv"><div><span>緯度帶</span><b>未定</b></div><div><span>潮型</span><b>未定</b></div><div><span>地質背景</span><b>板塊邊界的海溝</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>2 °C</b></div><div><span>光照強度</span><b>0.02</b></div><div><span>流動（水流／風）</span><b>0.15</b></div><div><span>食物豐度</span><b>0.12</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div><div><span>日照</span><b>0 小時</b></div><div><span>異常度</span><b>3.5</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.65</b><i>冷</i></div><div><b>0.98</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.15</b><i>潮</i></div><div><b>0.88</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-14"><img data-es="img/turn/t_veil.jpg" alt=""><span>溺紗帶<small>t_veil</small></span><em>→ ED-06-14</em></a><a class="pl" href="#ED-06-17"><img data-es="img/turn/t_lure.jpg" alt=""><span>釣燈<small>t_lure</small></span><em>→ ED-06-17</em></a>
      <div class="gh2">備註</div><div class="sub2">Drowned Trench ｜ 能量來自熱液，見 <a href="#ED-05-07">ED-05-07</a></div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s6 v1">
      <div class="id">ST.6 ｜ 赤道低地林 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">熱帶森林</div><div class="sub2">Equatorial Lowland Forest（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>赤道，緯度 0–10°</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>沖積平原</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>26 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.3</b></div><div><span>流動（水流／風）</span><b>0.15</b></div><div><span>食物豐度</span><b>0.9</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.70</b><i>暗</i></div><div><b>0.15</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.10</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-24"><span>突冠樹<small>Crownbreaker tree</small></span><em>→ ED-06-24</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Verdant ssp.</div>
      <div class="gh2">備註</div><div class="sub2">光照 0.3 是林下的數值，樹冠頂層約 0.9</div>
    </div>
    <div class="kb s6 v1">
      <div class="id">ST.7 ｜ 霧岸沙漠 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">沙漠</div><div class="sub2">Fogshore Desert（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>副熱帶，緯度約 25°</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>大陸西岸的沙丘</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>30 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.95</b></div><div><span>流動（水流／風）</span><b>0.5</b></div><div><span>食物豐度</span><b>0.15</b></div><div><span>濕度</span><b>0.1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.15</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.05</b><i>暗</i></div><div><b>0.50</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.85</b><i>貧瘠</i></div><div><b>0.25</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-25"><span>窗節<small>Windowed joint</small></span><em>→ ED-06-25</em></a><a class="pl" href="#ED-06-26"><span>霧絲<small>Fogcomb</small></span><em>→ ED-06-26</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">沒有記錄</div>
      <div class="gh2">備註</div><div class="sub2">日夜溫約 8–42 °C。乾旱沒有列入選汰壓力</div>
    </div>
  </div>
  <div class="mos">
    <div class="kb s6 v1">
      <div class="id">ST.8 ｜ 極冠冰原 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">冰原</div><div class="sub2">Polar Crown Icefield（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>極圈內，緯度 75° 以上</b></div><div><span>潮型</span><b>主星潮，經冰下傳入</b></div><div><span>地質背景</span><b>冰蓋伸入海面的邊緣</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>−18 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.5</b></div><div><span>流動（水流／風）</span><b>0.8</b></div><div><span>食物豐度</span><b>0.1</b></div><div><span>濕度</span><b>0.3</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.3</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>1</b><i>冷</i></div><div><b>0.50</b><i>暗</i></div><div><b>0.80</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.90</b><i>貧瘠</i></div><div><b>0.50</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-27"><span>絲旌草<small>Silk-pennant grass</small></span><em>→ ED-06-27</em></a><a class="pl" href="#ED-06-28"><span>冰燈壺<small>Ice-lantern urn</small></span><em>→ ED-06-28</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Boreal ssp.，只到冰緣</div>
      <div class="gh2">備註</div><div class="sub2">夏季約 −6 °C、冬季約 −35 °C。日照為年平均，夏至 26 小時、冬至 0 小時</div>
    </div>
    <div class="wb s6 v1">
      <div class="id">ST.9 ｜ 彩骨礁 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">礁</div><div class="sub2">Painted-Bone Reef（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>熱帶</b></div><div><span>潮型</span><b>主星潮為主，流向固定</b></div><div><span>地質背景</span><b>紗潮淺灘外側的硬底，深 0–30 公尺</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>25 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.75</b></div><div><span>流動（水流／風）</span><b>0.7</b></div><div><span>食物豐度</span><b>0.8</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.25</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.70</b><i>潮</i></div><div><b>0.20</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-29"><span>叉骨藻<small>Forkbone weed</small></span><em>→ ED-06-29</em></a><a class="pl" href="#ED-06-30"><span>珠簾<small>Bead-curtain ribbon</small></span><em>→ ED-06-30</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Tidal Veil ssp.，推定到此進食</div>
      <div class="gh2">備註</div><div class="sub2">造礁的是動物，見 <a href="#ED-07-13">ED-07-13</a></div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s6 v1">
      <div class="id">ST.10 ｜ 霧瀑谷 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">溪瀑</div><div class="sub2">Mistfall Valley（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>低緯山地</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>急流切出的窄谷</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>14 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.45</b></div><div><span>流動（水流／風）</span><b>0.75</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.05</b><i>冷</i></div><div><b>0.55</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.75</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-31"><span>瀑簾<small>Cascade veil</small></span><em>→ ED-06-31</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Tidal Veil ssp.；Verdant ssp. 可能出現</div>
      <div class="gh2">備註</div><div class="sub2">急流的壓力記在「潮」一欄</div>
    </div>
    <div class="kb s6 v1">
      <div class="id">ST.11 ｜ 熱泉臺地 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">熱泉</div><div class="sub2">Hot Spring Terraces（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>未定</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>火山活動區的石灰華臺階</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>16 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.8</b></div><div><span>流動（水流／風）</span><b>0.4</b></div><div><span>食物豐度</span><b>0.5</b></div><div><span>濕度</span><b>0.7</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.20</b><i>暗</i></div><div><b>0.40</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.50</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-32"><span>泉緣星<small>Springrim star</small></span><em>→ ED-06-32</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">沒有記錄</div>
      <div class="gh2">備註</div><div class="sub2">溫度為氣溫，水溫 25–80 °C。高溫沒有列入選汰壓力</div>
    </div>
  </div>
  <div class="mos">
    <div class="kb s6 v1">
      <div class="id">ST.12 ｜ 氫泉白林 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">鹼性泉</div><div class="sub2">Hydrogen-Spring White Grove（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>未定</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>露出地表的蛇紋岩</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>20 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.8</b></div><div><span>流動（水流／風）</span><b>0.2</b></div><div><span>食物豐度</span><b>0.4</b></div><div><span>濕度</span><b>0.5</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.20</b><i>暗</i></div><div><b>0.20</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.60</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-33"><span>白枝<small>Whitebranch</small></span><em>→ ED-06-33</em></a><a class="pl" href="#ED-06-34"><span>泉盞<small>Spring chalice</small></span><em>→ ED-06-34</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">沒有記錄</div>
      <div class="gh2">備註</div><div class="sub2">能量來自泉水中的氫。鹼性沒有列入環境因子</div>
    </div>
    <div class="wb s6 v1">
      <div class="id">ST.13 ｜ 正時潮原 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">潮灘</div><div class="sub2">Fixed-Hour Tideflat（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>未定</b></div><div><span>潮型</span><b>主星潮為主，每天在正午與午夜前後退潮</b></div><div><span>地質背景</span><b>寬平的泥灘</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>23 °C</b></div><div><span>日照</span><b>13 小時</b></div><div><span>光照強度</span><b>0.85</b></div><div><span>流動（水流／風）</span><b>0.6</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>0.9</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0</b><i>冷</i></div><div><b>0.15</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.60</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-35"><span>午盞<small>Noon cup</small></span><em>→ ED-06-35</em></a><a class="pl" href="#ED-06-36"><span>夜珠<small>Night bead</small></span><em>→ ED-06-36</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Tidal Veil ssp.，推定可到</div>
      <div class="gh2">備註</div><div class="sub2">地球沒有相同的生態系</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s6 v1">
      <div class="id">ST.14 ｜ 霜刺林 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">寒帶森林</div><div class="sub2">Frostspine Forest（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>寒帶，極圈外側</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>平緩的低地</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>−4 °C</b></div><div><span>日照</span><b>9 小時</b></div><div><span>光照強度</span><b>0.35</b></div><div><span>流動（水流／風）</span><b>0.25</b></div><div><span>食物豐度</span><b>0.45</b></div><div><span>濕度</span><b>0.6</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.95</b><i>冷</i></div><div><b>0.65</b><i>暗</i></div><div><b>0.25</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.55</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-37"><span>刺葉樹<small>Spineleaf tree</small></span><em>→ ED-06-37</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Boreal ssp.</div>
      <div class="gh2">備註</div><div class="sub2">日照 9 小時是冬半年的數值</div>
    </div>
    <div class="kb s6 v1">
      <div class="id">ST.15 ｜ 褪青林 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">溫帶森林</div><div class="sub2">Fading-Teal Forest（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>溫帶</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>多雨的低山</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>14 °C</b></div><div><span>日照</span><b>12 小時</b></div><div><span>光照強度</span><b>0.4</b></div><div><span>流動（水流／風）</span><b>0.1</b></div><div><span>食物豐度</span><b>0.9</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.05</b><i>冷</i></div><div><b>0.60</b><i>暗</i></div><div><b>0.10</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.10</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-38"><span>換葉樹<small>Turnleaf tree</small></span><em>→ ED-06-38</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Verdant ssp.；可能是指名亞種的原分布區</div>
      <div class="gh2">備註</div><div class="sub2">光照 0.4 是林下的數值</div>
    </div>
  </div>
  <div class="mos">
    <div class="kb s6 v1">
      <div class="id">ST.16 ｜ 垂園冰棚 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">冰棚</div><div class="sub2">Hanging-Garden Ice Shelf（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>極區海域</b></div><div><span>潮型</span><b>主星潮，推動冰下的水流</b></div><div><span>地質背景</span><b>冰蓋浮在海上的部分</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>−1 °C</b></div><div><span>日照</span><b>20 小時</b></div><div><span>光照強度</span><b>0.5</b></div><div><span>流動（水流／風）</span><b>0.3</b></div><div><span>食物豐度</span><b>0.4</b></div><div><span>濕度</span><b>1</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.80</b><i>冷</i></div><div><b>0.50</b><i>暗</i></div><div><b>0</b><i>風</i></div><div><b>0.30</b><i>潮</i></div><div><b>0.60</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表動物</div><a class="pl" href="#ED-07-14"><span>冰垂類<small>Ice pendants</small></span><em>→ ED-07-14</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">Boreal ssp.，只在冰面上</div>
      <div class="gh2">備註</div><div class="sub2">溫度為冰下的水溫。日照 20 小時是夏季的數值</div>
    </div>
    <div class="wb s6 v1">
      <div class="id">ST.17 ｜ 響燈洞窟 <span class="draft">草案</span></div><div class="big-t" style="margin-top:2px">洞窟</div><div class="sub2">Sounding-Lamp Cavern（暫定英文名）</div>
      <div class="gh2">位置</div><div class="kv"><div><span>緯度帶</span><b>溫帶</b></div><div><span>潮型</span><b>無</b></div><div><span>地質背景</span><b>石灰岩地下，有地下河</b></div></div>
      <div class="gh2">環境因子</div><div class="kv"><div><span>溫度</span><b>10 °C</b></div><div><span>日照</span><b>0 小時</b></div><div><span>光照強度</span><b>0.1</b></div><div><span>流動（水流／風）</span><b>0.1</b></div><div><span>食物豐度</span><b>0.6</b></div><div><span>濕度</span><b>0.95</b></div><div><span>重力</span><b>1 g</b></div><div><span>輻射</span><b>0.1</b></div><div><span>異常度</span><b>0.1</b></div></div>
      <div class="gh2">選汰壓力（0–1）</div><div class="sel"><div><b>0.25</b><i>冷</i></div><div><b>0.90</b><i>暗</i></div><div><b>0.10</b><i>風</i></div><div><b>0</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.17</b><i>輻射</i></div></div>
      <div class="gh2">代表植物</div><a class="pl" href="#ED-06-39"><span>響燈<small>Sounding lamp</small></span><em>→ ED-06-39</em></a>
      <div class="gh2">對應亞種</div><div class="sub2">沒有記錄</div>
      <div class="gh2">備註</div><div class="sub2">光照 0.1 來自洞口的散射光與光囊</div>
    </div>
  </div>
  <div class="slot tbl"><b>棲息地參數表（動態，預留）</b><p>由棲息地系統帶入的參數放這裡，欄與列跟著資料增減。</p>
    <table><thead><tr><th>參數</th><th>ST.1 高山</th><th>ST.2 雨林</th><th>ST.3 水域邊緣</th><th>ST.4 草原</th><th>ST.5 深淵</th></tr></thead><tbody><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr></tbody></table></div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-01　B 推論 <span class="draft">草案</span></div><h3>高山</h3>
      <p>高緯的山地，位在雪線以上，低溫、強風。</p>
      <p>溫度 2 °C、流動 0.7，植株多貼地生長。光照 0.9 加上輻射 0.3，照進組織的光超過低溫下所能利用的量，表面的厚蠟被與反光組織把多餘的光反射掉，也減少散熱。食物豐度只有 0.3，儲存器官普遍膨大。</p>
      <p>代表種為聚光盞（<a href="#ED-06-12">ED-06-12</a>）。Boreal ssp. 的分布推定與本區重疊。</p>
      ${rx([['外推','植株的形態由環境因子推得。'],['假設','測站的位置與環境因子。']],'地球的高山植物同樣多貼地生長，表面有蠟被或密毛。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-05-02　A 林下光譜；B 其餘 <span class="draft">草案</span></div><h3>雨林</h3>
      <p>高濕、林下昏暗、冷光體密度高。</p>
      <p>光照 0.4，日光多在林冠層被截去，林下植物的捕光色素加濃，葉色由藍綠加深到靛黑。食物豐度 0.9、流動 0.1，喬木得以長高。夜間，林下可見冷光體的藍綠色冷光。</p>
      <p>代表種為垂燈樹（<a href="#ED-06-10">ED-06-10</a>）。Verdant ssp. 分布於熱帶到溫帶的山區與森林，對應的測站是本區與赤道低地林（<a href="#ED-05-08">ED-05-08</a>）。</p>
      ${rx([['外推','葉色、樹高與林下的發光由環境因子推得。'],['假設','測站的位置與環境因子。']],'地球雨林的林下植物同樣把捕光色素加濃，以利用微弱的光。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-05-03　B 推論 <span class="draft">草案</span></div><h3>水域邊緣</h3>
      <p>潮間帶到高山湖泊與溪瀑。主星潮比月潮強，大潮是小潮的 6 倍，每 7 個本地日一輪：大潮時潮間帶很寬，小潮時海面幾乎不動，見 <a href="#ED-02-06">ED-02-06</a>。</p>
      <p>潮間帶的植物要承受反覆淹沒、底泥缺氧與鹽分。支柱根、朝天的吸氣軸、能脫落的儲鹽節都見於本區。鹽度尚未列入環境因子，本條只作定性描述。</p>
      <p>代表種為節潮筍（<a href="#ED-06-11">ED-06-11</a>）與踩潮樹（<a href="#ED-06-13">ED-06-13</a>）。Tidal Veil ssp. 的分布推定與本區重疊。</p>
      ${rx([['確立','支柱根與吸氣根是植物適應缺氧底泥的構造。'],['外推','潮間帶的寬度與節律，由主星潮和月潮推得。'],['假設','測站的位置與環境因子。']],'對應地球的紅樹林。地球的大潮約為小潮的 2.7 倍。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-05-04　A 實測 <span class="draft">草案</span></div><h3>與「棲息地」分頁的對應</h3>
      <p>本章是自然分布區；商店販售的「棲息地」是養殖艙環境，兩者不同。</p>
      <p>ST.4 與 ST.5 的環境因子取自「棲息地」分頁已登錄的鯨骨丘陵與溺影海溝。ST.1 至 ST.3 採用該類型的代表值，沒有對應的單一登錄棲息地。ST.6 至 ST.13 的環境因子是設定值，尚未登錄為棲息地。ST.14 至 ST.17 的環境因子取自棲息地系統的資料，名稱為本章暫定。</p></div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-05　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>草原</h3>
      <p>多風的緩丘，沒有樹；成排的巨大肋骨露出地面，丘間有青綠色的水窪。日照 13 小時，入夜有霧與星。</p>
      <p>肋骨高約 5 公尺，是丘陵上最高的物體；水窪邊另有一列脊椎骨，部分沉在水裡。流動 0.7，植物多在膝蓋以下，只有攀附在骨上的種類能把光囊送到高處。</p>
      <p>骸骨推定屬於海生的六鰭類（暫稱巨肋獸）。數千年前在大潮時擱淺，小潮時回不到海裡，之後海岸抬升成為丘陵；水窪是殘留的潟湖。見 <a href="#ED-04-05">ED-04-05</a> 與 <a href="#ED-09-05">ED-09-05</a>。</p>
      <p>異常度平均 1.5，來自埋藏過的骸骨，見 <a href="#ED-09-05">ED-09-05</a>。</p>
      ${rx([['確立','地球有海獸反覆集體擱淺、骨骼埋在近海地層的例子。'],['外推','擱淺的經過與海岸抬升。肋骨直立排成兩排是牽強處，擱淺的骨架通常會散開。'],['假設','肋骨的高度與擱淺的年代。']],'智利阿塔卡馬的「鯨魚山」埋有四十多具鯨與其他海獸的骨骼，成因是反覆擱淺在有沙洲保護的潮上帶平地。',['R39'])}</div>
    <div class="wb s6"><div class="id">■ ED-05-06　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>深淵</h3>
      <p>沒有日光的海溝底：冷、幾乎沒有水流、食物極少。光來自生物和一座碎裂發光的穹狀殼（裂殼穹，暫名）。</p>
      <p>水流 0.15，長帶狀的植物不受拉扯，靠浮力直立成林。光照 0.02，植株不留捕光色素，由白到淡藍。食物豐度 0.12，底棲種類以大型儲體度過缺少養分的時期。</p>
      <p>生態系的能量來自熱液，不靠日光，見 <a href="#ED-05-07">ED-05-07</a>。成群的白色魚影推定是海生的六鰭類。</p>
      ${rx([['確立','不靠日光的深海生態系存在。'],['外推','植株的顏色與形態由環境因子推得。'],['假設','海溝的環境因子與海生六鰭類。']],'地球的深海熱液區有完全不靠日光的生態系。',['R25'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-05-07　B 推論；X 過亮的部分 <span class="draft">草案</span></div><h3>熱液區與裂殼穹</h3>
      <p>溺影海溝的溝壁有蛇紋岩化的鹼性熱液區（<a href="#ED-03-04">ED-03-04</a>），滲出氫與甲烷。光軸植物體內的化能菌以此為能源，供應宿主養分（<a href="#ED-08-02">ED-08-02</a>）。水中上升的氣泡是熱液區釋出的氣體。</p>
      <p>影扇（<a href="#ED-06-16">ED-06-16</a>）的圓片是接觸熱液流體的表面。沉壺（<a href="#ED-06-18">ED-06-18</a>）的大型儲體用來應付滲出量的起伏。</p>
      <p>裂殼穹推定是熱液沉積的碳酸鹽丘：白色、多孔、會崩裂。裂縫裡長著發光的菌膜，光由此透出。穹的亮度超過菌膜所能發出的光，超出的部分沒有常規解釋。</p>
      ${rx([['確立','地球的蛇紋岩化熱液區會產生氫與甲烷，並堆出白色的碳酸鹽構造。'],['外推','海溝的能量來源、裂殼穹的成因與發光的菌膜。穹的外形像薄殼，不像煙囪，是牽強處。'],['異常','裂殼穹超出菌膜亮度的部分。']],'對應「失落之城」熱液區，煙囪高 30–60 公尺。熱液口本身有微弱的光，有一種綠硫菌只靠這種光行光合作用；裂殼穹的亮度遠高於地球的任何熱液口。',['R23','R24'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-canopy-poster.jpg" alt="赤道低地林" loading="lazy"><span>場景 ｜ ST.6 赤道低地林</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-dune-poster.jpg" alt="霧岸沙漠" loading="lazy"><span>場景 ｜ ST.7 霧岸沙漠</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-08　B 推論 <span class="draft">草案</span></div><h3>熱帶森林</h3>
      <p>赤道兩側的沖積低地。全年日照都是 13 小時，沒有冷季，樹冠連成一片，鋪到地平線。清晨的霧積在河道與低處。</p>
      <p>同一片林子有兩套顏色。樹冠頂層光照約 0.9，小葉有蠟被，呈淡水青色；往下光照降到 0.3，捕光色素加濃，葉色加深到靛黑。葉子吸走大部分可見光，照到地面的光以遠紅光為主。林地鋪著一層近黑色的薄膜（墨膜，暫名），推定靠遠紅光行光合作用。</p>
      <p>代表種為突冠樹（<a href="#ED-06-24">ED-06-24</a>），高出樹冠，枝端捲曲。與綠幕林冠（<a href="#ED-05-02">ED-05-02</a>）的差別在地形：那裡是多雨的迎風坡，這裡是平坦的低地。落葉由絲菌類比分解。</p>
      <p>Verdant ssp. 的分布包含本區。26 °C 是牠適溫 8–26 °C 的上限，推定多在清晨與夜間活動。樹冠上空有成對的滑翔動物，見 <a href="#ED-07-12">ED-07-12</a>。</p>
      ${rx([['確立','樹冠濾過的光偏遠紅。地球有些藍綠菌能利用波長超過 700 奈米的光。'],['外推','樹冠的兩套顏色與墨膜。墨膜的能量很少，不足以支撐另一個生態系。'],['假設','測站的位置與環境因子。']],'對應亞馬遜的低地雨林。',['R53','R61'])}</div>
    <div class="wb s6"><div class="id">■ ED-05-09　B 推論 <span class="draft">草案</span></div><h3>沙漠</h3>
      <p>副熱帶大陸西岸。下沉的空氣乾燥，全年少雨；岸外有冷水湧升，入夜後霧由海上漫進沙丘之間。霧是主要的水源。</p>
      <p>沙含鐵質，呈赭紅色。沙丘的緩坡朝海、陡坡背海，沙紋的谷裡積著紫黑色的重礦物。丘間低地覆著龜裂的深水青色結皮，由殼衣組成（<a href="#ED-08-04">ED-08-04</a>），平時乾縮，霧到了才吸水轉亮。</p>
      <p>植物靠兩種辦法取水。窗節（<a href="#ED-06-25">ED-06-25</a>）把水存在節裡，大半株埋在沙下；霧絲（<a href="#ED-06-26">ED-06-26</a>）成排橫在風口，用長絲攔下霧滴。光囊只在有霧的夜裡亮，這時濕度夠，孢子才活得下來。</p>
      <p>瑟瓦蓬蓬在本區沒有記錄。</p>
      ${rx([['確立','地球的副熱帶大陸西岸有靠霧維持的沙漠；乾旱地的表面有藍綠菌、地衣與苔構成的結皮。'],['外推','結皮的顏色，以及植物的取水方式。'],['假設','測站的位置與環境因子。']],'對應納米比沙漠，當地有一種甲蟲在沙丘頂上攔霧取水。這類地表結皮估計約占地球陸地的 12%。',['R54','R55'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-ice-poster.jpg" alt="極冠冰原" loading="lazy"><span>場景 ｜ ST.8 極冠冰原</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-reef-poster.jpg" alt="彩骨礁" loading="lazy"><span>場景 ｜ ST.9 彩骨礁</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-10　B 推論 <span class="draft">草案</span></div><h3>冰原</h3>
      <p>極圈內的冰蓋，測站設在冰蓋伸入海面的邊緣，附近有露出冰面的黑色岩柱。冬季約有 44 個本地日，主星整天不露出地平線；夏季則整天不落。極夜裡的光來自極光（<a href="#ED-03-06">ED-03-06</a>）與生物。</p>
      <p>大潮時，海水每天在同一時刻從冰的裂縫湧上來，濺在洞口結冰，一年年堆成潮井丘（暫名），沿裂縫排列。海水帶來冰面上少有的養分，植物因此圍著潮井生長。</p>
      <p>夏季的冰面有藻類，以紫褐色的色素遮擋強光，在融水上形成條帶。這是遮光的色素，不是捕光的色素。深色的塵粒吸熱，在冰面融出小圓洞，洞裡有自己的微生物群落。冬季，這些生物停止活動，植物靠夏季的儲備度過。代表種為冰燈壺（<a href="#ED-06-28">ED-06-28</a>）與絲旌草（<a href="#ED-06-27">ED-06-27</a>）。</p>
      <p>Boreal ssp. 的適溫為 −15 到 5 °C，推定只到冰緣，不進入冰蓋內部。</p>
      ${rx([['確立','冰面藻的深色色素使冰變暗；塵粒融出的小洞裡有微生物。恆星越紅，冰雪吸收的光越多，冰越難維持。'],['外推','極夜的日數，由傾角與緯度算得。潮井丘由主星潮的固定時刻推得，地球沒有相同的地形。'],['假設','測站的位置與環境因子。']],'對應格陵蘭與南極的冰蓋邊緣。冰與恆星顏色的研究以更紅的 M 型星為主，套用到 K2 型星時效果較小。',['R56','R57','R58'])}</div>
    <div class="wb s6"><div class="id">■ ED-05-11　B 推論 <span class="draft">草案</span></div><h3>礁</h3>
      <p>紗潮淺灘外側的硬底淺海，深 0–30 公尺。礁由固著的群體動物造成（造礁類，<a href="#ED-07-13">ED-07-13</a>），不是植物。主星潮每天在同一時刻漲退，水流的方向固定，礁順著水流長成平行的牆，牆間是沖刷出來的潮溝；兩道牆在高處相連，成為潮拱。</p>
      <p>礁有四種顏色來源。組織裡的光合共生體呈水青色。造礁類自製的色素蛋白有粉、紫、藍、黃，淺處光強，顏色最濃。紅光在水裡很快被吸收，深處的光合生物改用吸收綠光的色素，呈酒紅到紫。入夜後，有冷光體的種類發出藍綠光。同一塊礁在白天、深處與夜裡是三種配色。</p>
      <p>造礁類把色素留在骨骼裡。水流沖開礁面後，露出一層層有顏色的老骨骼，稱為彩骨層，礁名由此而來。</p>
      <p>植物有叉骨藻（<a href="#ED-06-29">ED-06-29</a>）與珠簾（<a href="#ED-06-30">ED-06-30</a>），小型魚群在礁間活動。溫度與流動都在 Tidal Veil ssp. 能適應的範圍內，推定牠到這裡進食，沒有實測。</p>
      ${rx([['確立','造礁動物體內有光合共生體，並自製色素蛋白。有些藍綠菌會隨光色更換捕光色素。'],['外推','礁牆的走向、色層與深處的顏色。以主星光譜估算，10 公尺深處的可見光裡，波長 650 奈米以上的只剩約 2%。'],['假設','色素留在骨骼裡，以及顏色型的數量，牽強程度中。']],'對應地球的熱帶珊瑚礁。珊瑚的色素蛋白能減輕強光傷害，但是否都有這個功能仍有爭論。',['R59','R60','R62'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-falls-poster.jpg" alt="霧瀑谷" loading="lazy"><span>場景 ｜ ST.10 霧瀑谷</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-terrace-poster.jpg" alt="熱泉臺地" loading="lazy"><span>場景 ｜ ST.11 熱泉臺地</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-12　B 推論 <span class="draft">草案</span></div><h3>溪瀑</h3>
      <p>低緯山地的雲霧帶，急流在岩層中切出窄谷，瀑布一段接一段。谷裡終日有水霧，日光被雲和谷壁擋去一半以上。本區是第一處流動的淡水測站。</p>
      <p>急流會沖走細小的植株，枝幹也容易折斷。這裡以帶葉綱為主：生長帶在基部，尖端斷了仍能繼續長。代表種為瀑簾（<a href="#ED-06-31">ED-06-31</a>）。岩壁上附生著盞葉綱的植物，接住水霧，推定與池盞（<a href="#ED-06-21">ED-06-21</a>）相近，尚未記錄。</p>
      <p>Tidal Veil ssp. 的分布包含霧林與溪瀑，本區是對應的測站。氣溫與地形也合於 Verdant ssp. 的範圍，推定可能出現。植物的外形為草案。</p>
      ${rx([['外推','地形雨與雲霧帶，由水氣受山地抬升推得；植物的組成由水流推得。'],['假設','測站的位置與環境因子。']],'對應地球的熱帶山地雲霧林。急流裡也有一科植物緊貼岩石生長，即川苔草科。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-05-13　B 推論 <span class="draft">草案</span></div><h3>熱泉</h3>
      <p>地下水受火山活動加熱後湧出，水溫由泉眼的 80 °C 往外降到 25 °C。礦物沉澱成白色的石灰華臺階，薄水沿階流下。</p>
      <p>泉池的顏色排成同心環，每一環是一個水溫帶。由內而外：中央水深，呈深藍；近泉眼處太熱，沒有光合生物，露出乳白的池底；接著是黃橙，來自類胡蘿蔔素；再往外是水青，來自藻膽素類；最外緣乾濕交替，色素最濃，近於黑色。有顏色的各環是微生物墊，稱為色環墊（暫名）。</p>
      <p>植物只長在水溫降到 40 °C 以下的外緣與臺階縫隙，代表種為泉緣星（<a href="#ED-06-32">ED-06-32</a>）。熱泉在地表，和深海的熱液口同樣是地殼活動的結果，見 <a href="#ED-03-04">ED-03-04</a>。</p>
      <p>瑟瓦蓬蓬在本區沒有記錄。植物的外形為草案。</p>
      ${rx([['確立','黃石淺水熱泉的顏色主要來自微生物墊，深水處的藍色主要來自水的吸收與散射。'],['外推','色環的順序，由各類色素與水溫推得。'],['假設','測站的位置與環境因子。']],'對應黃石國家公園的大稜鏡泉。那裡的外環為橙到褐色，沒有寬闊的水青環。',['R63'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-spring-poster.jpg" alt="氫泉白林" loading="lazy"><span>場景 ｜ ST.12 氫泉白林</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-tide-poster.jpg" alt="正時潮原" loading="lazy"><span>場景 ｜ ST.13 正時潮原</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-14　B 推論 <span class="draft">草案</span></div><h3>鹼性泉</h3>
      <p>蛇紋岩露出地表的谷地。水與岩石反應，產生氫與強鹼性的泉水；泉水遇到空氣中的二氧化碳，沉澱出白色的碳酸鹽臺階。化學反應與溺影海溝的熱液區相同，見 <a href="#ED-03-04">ED-03-04</a>。</p>
      <p>泉邊的林子全白。代表種白枝（<a href="#ED-06-33">ED-06-33</a>）與泉盞（<a href="#ED-06-34">ED-06-34</a>）在日光下生長，但不行光合作用，養分來自體內的化能菌（<a href="#ED-08-02">ED-08-02</a>）。沒有捕光色素，所以是白色；反射日光也減少水分散失。</p>
      <p>白林只長在泉水流過的範圍，外圍是一般的水青色植被，界線分明。</p>
      <p>有日光可用卻放棄光合作用，推定是因為強鹼的水使磷與鐵難以溶解，製造捕光色素與葉片的代價太高，氫的供應則終年穩定。</p>
      <p>瑟瓦蓬蓬在本區沒有記錄。植物的外形為草案。</p>
      ${rx([['確立','阿曼的蛇綠岩有強鹼性、含氫的地下水，裡面有活躍的產甲烷微生物。'],['外推','光軸植物養化能菌的能力由海溝帶到陸上，或在陸上重新演化。牽強程度中：最弱的一環是放棄日光的理由。'],['假設','測站的位置與環境因子。']],'地球有這樣的泉水與微生物，沒有靠化能菌維生的植物，所以沒有這樣的林子。',['R64'])}</div>
    <div class="wb s6"><div class="id">■ ED-05-15　B 推論 <span class="draft">草案</span></div><h3>潮灘</h3>
      <p>寬平的泥灘，每天在正午與午夜前後各露出一次。主星潮比月潮強（<a href="#ED-02-06">ED-02-06</a>），潮時被主星鎖住，14 個本地日裡最多前後偏 1.6 小時。海盆的形狀會使各地的潮時不同，但同一段海岸的落後固定，別處也有每天在晨昏退潮的灘地。</p>
      <p>潮汐的節律與晝夜幾乎重合，生物因此能按時刻分工。同一塊泥地，正午歸耐曬的光合植物，代表種為午盞（<a href="#ED-06-35">ED-06-35</a>）；午夜歸發光的植物，代表種為夜珠（<a href="#ED-06-36">ED-06-36</a>）。</p>
      <p>大潮每 7 個本地日一次，最外側的灘地這時才露出；小潮時海面幾乎不動。灘面依露出的時間長短，排成與海岸平行的水青、金、紫色帶，顏色來自泥面的微生物墊。</p>
      <p>溫度與流動合於 Tidal Veil ssp. 的範圍，推定牠可到本區。植物的外形為草案。</p>
      ${rx([['確立','地球的潮間帶動物有約 12.4 小時的潮汐時鐘，與晝夜時鐘並存。'],['外推','潮時的偏移量，由兩種潮的高度比算得；正午與午夜的分工。'],['假設','測站的位置與環境因子。']],'地球的月潮比太陽潮強，多數海岸的潮時每天往後延約 50 分鐘，生物無法固定在某個時刻利用同一片灘地。',['R65'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-frost-poster.jpg" alt="霜刺林" loading="lazy"><span>場景 ｜ ST.14 霜刺林</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-fade-poster.jpg" alt="褪青林" loading="lazy"><span>場景 ｜ ST.15 褪青林</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-16　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>寒帶森林</h3>
      <p>極圈外側的低地，冬季漫長，積雪期占去大半年，生長季短。樹冠擋住低斜的日光，林下昏暗而安靜。</p>
      <p>代表種為刺葉樹（<a href="#ED-06-37">ED-06-37</a>）。葉縮成短刺，減少失水與積雪，全年不落：生長季太短，每年重長一次葉並不划算。樹形是窄錐，雪會順著枝滑下。葉的捕光色素濃，呈深青色。</p>
      <p>落葉與枯枝在低溫下分解得慢，地面積成厚層。節肢類比多在雪下活動。</p>
      <p>Boreal ssp. 的適溫為 −15 到 5 °C，本區是對應的測站。植物的外形為草案。</p>
      ${rx([['確立','地球寒帶的樹木多為常綠、葉小、樹形窄。'],['外推','刺葉與窄錐的樹形，由低溫、積雪與短生長季推得。'],['假設','測站的位置。']],'對應西伯利亞與北美的寒帶針葉林。本區的樹是木軸綱，與地球的針葉樹沒有親緣關係，相似處是趨同。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-05-17　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>溫帶森林</h3>
      <p>溫帶多雨的低山，四季分明，食物豐度 0.9。冬季光弱而冷，樹木在秋末落葉，春季重長。</p>
      <p>藻膽素類含有大量的氮。代表種換葉樹（<a href="#ED-06-38">ED-06-38</a>）在落葉前先把它分解，將氮收回枝幹，葉色因此由水青褪成黃綠，再轉為橙黃，區名由此而來。這和鯨骨丘陵的植物偏黃綠是同一種化學變化，見 <a href="#ED-06-04">ED-06-04</a>。</p>
      <p>落葉鋪成厚層，由絲菌類比分解，養著大量的節肢類比。這是食物豐度高的原因。</p>
      <p>Verdant ssp. 的分布包含本區。指名亞種留在溫帶的原分布區（<a href="#ED-07-08">ED-07-08</a>），推定也在這一類森林。植物的外形為草案。</p>
      ${rx([['確立','地球的落葉樹在落葉前分解葉中的色素，把養分收回枝幹。'],['外推','藻膽素類分解後的葉色變化。'],['假設','測站的位置。']],'對應東亞與北美東部的落葉林。地球的葉由綠轉黃，是葉綠素分解後露出類胡蘿蔔素；部分種類的紅色則是秋天新製造的色素。',['R72'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-shelf-poster.jpg" alt="垂園冰棚" loading="lazy"><span>場景 ｜ ST.16 垂園冰棚</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-cave-poster.jpg" alt="響燈洞窟" loading="lazy"><span>場景 ｜ ST.17 響燈洞窟</span></figure>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-05-18　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>冰棚</h3>
      <p>冰蓋伸出海岸、浮在海面上的部分，與極冠冰原（<a href="#ED-05-10">ED-05-10</a>）相連。測站設在冰的底面，水溫約 −1 °C。</p>
      <p>冰的底面是一片倒過來的底棲群落。夏季的日光透過冰層與裂縫，冰底長出一層藻（冰底藻，暫名）；固著的動物由冰面往下垂，濾食水中的顆粒，見 <a href="#ED-07-14">ED-07-14</a>。海生的六鰭類在其間進食。</p>
      <p>冬季沒有日光，冰底藻停止生長，群落靠夏季沉積在冰上的有機物與潮流帶來的顆粒度過。</p>
      <p>Boreal ssp. 只在冰面上活動，不下水。動物的外形為草案。</p>
      ${rx([['確立','地球的南極冰棚底面有埋在冰裡的海葵；海冰裡的藻類支撐極區的食物網。'],['外推','倒垂的群落，由冰底的光照與水流推得。'],['假設','測站的位置。']],'對應南極的羅斯冰棚。',['R69','R70'])}</div>
    <div class="wb s6"><div class="id">■ ED-05-19　A 環境因子（棲息地系統）；B 其餘 <span class="draft">草案</span></div><h3>洞窟</h3>
      <p>溫帶石灰岩地下的大廳，地下河在底部流過。洞廣而空，回聲很強，動物多靠聲音辨位，也有以模仿聲音狩獵的種類。</p>
      <p>岩壁上附生著響燈（<a href="#ED-06-39">ED-06-39</a>）。它的光囊平時不亮，空氣或岩壁一震動便發光；一滴水落下，光由近到遠一圈圈亮起，再依序熄滅。推定發光的目的是照出靠近的小動物，或引來其他動物。</p>
      <p>食物豐度 0.6，對沒有日光的洞窟偏高。推定有兩個來源：地下河帶進的有機物，以及以硫化物為能源的化能菌墊。</p>
      <p>異常度 0.1，是背景的異常在洞口的光照不到、空氣幾乎不動的深處積存的結果，見 <a href="#ED-09-09">ED-09-09</a>。</p>
      <p>瑟瓦蓬蓬在本區沒有記錄。植物的外形為草案。</p>
      ${rx([['確立','地球有不靠日光的洞窟生態系，由化能菌支撐。有些海洋單細胞生物受到水流擾動便發光。'],['外推','光囊改由震動觸發。牽強程度中。'],['假設','測站的位置。']],'對應羅馬尼亞的莫維勒洞，洞中的無脊椎動物靠化能菌墊維生。',['R71','R73'])}</div>
  </div>`,
 '06':`<div class="ttl"><h2 class="lg"><span class="w">flora//</span><wbr><span class="w">index</span></h2><div class="rt"><b>植物相</b><span>ED-06</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>類群</i><b>光軸植物</b></div>
    <div><i>繁殖器官</i><b>光囊</b></div>
    <div><i>共生體</i><b>冷光體、化能菌</b></div>
    <div><i>逐種條目</i><b>30</b></div>
    <div><i>圖鑑圖</i><b>4</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big big3">
    <figure class="w3d ecoph"><img data-es="img/eco/head.jpg" alt="垂燈樹 生態照片"><span>野外攝影 ｜ ED-06-10 垂燈樹 ｜ ST.2 綠幕林冠</span></figure>
    <div class="box pidx"><a data-plate="r_veil" title="圖版 06-10 垂燈樹"><img data-es="img/plates/r_veil-full.png" alt="垂燈樹" loading="lazy"><span>06-10</span></a><a data-plate="w_joint" title="圖版 06-11 節潮筍"><img data-es="img/plates/w_joint-full.png" alt="節潮筍" loading="lazy"><span>06-11</span></a><a data-plate="a_bowl" title="圖版 06-12 聚光盞"><img data-es="img/plates/a_bowl-full.png" alt="聚光盞" loading="lazy"><span>06-12</span></a><a data-plate="w_stilt" title="圖版 06-13 踩潮樹"><img data-es="img/plates/w_stilt-full.png" alt="踩潮樹" loading="lazy"><span>06-13</span></a></div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-06-01　B 推論 <span class="draft">草案</span></div><h3>光軸植物</h3>
      <p>當地光合植物的主幹類群。一切器官都由「軸」演變而來：軸壓扁、軸間長出薄膜成為葉，膨大成為儲體，往下長成為支柱。原始的類群仍只有軸，沒有葉。</p>
      <p>分枝是二叉，每次一分為二。木軸綱的分叉一強一弱，強的一支連成主幹。帶葉綱的生長帶在基部，尖端被風、啃食或潮水磨掉後仍能繼續生長。本章所稱的葉、幹、根、藤都由軸變成，沿用這些字只為描述外形。</p>
      ${rx([['確立','地球的葉由分枝的軸演變而來，闊葉至少在四個類群裡各自出現。'],['外推','光軸植物走過同樣的路。']],'地球最早的陸生植物只有二叉分枝的軸，沒有葉也沒有根。禾草的葉與海帶的葉片都由基部的居間生長帶延長。',['R22','R45'])}</div>
    <div class="wb s6"><div class="id">■ ED-06-02　B 推論 <span class="draft">草案</span></div><h3>光囊</h3>
      <p>沒有花。繁殖器官是孢子囊，外包一層養著冷光體的組織，用光引來傳播者。各綱的光囊同源，來自共同的祖先。</p>
      <p>光囊的位置因棲息地而異：林下的掛在枝下，海溝的懸在軸端，草原的舉出草面。靠風散布的伏風絲已失去光囊。骨衣不是光軸植物，沒有光囊。傳播者推定是節肢類比等小型動物，種類未定。</p>
      <p>夜晚 13 小時、林下昏暗，環境中藍綠光又少，冷光因此容易看見，見 <a href="#ED-02-03">ED-02-03</a> 與 <a href="#ED-08-01">ED-08-01</a>。</p>
      ${rx([['確立','有些發光真菌只在夜間發光，引來昆蟲，推定有助於散布孢子。'],['外推','光囊的構造與功能。幾乎整個類群都發光是牽強處，地球沒有這樣的例子。']],'地球的陸生植物沒有天然會發光的種類。另一種發光菇的實驗沒有引來昆蟲，這個功能並非所有發光真菌都有。',['R21'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-06-03　B 推論 <span class="draft">草案</span></div><h3>五個綱</h3>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>綱</th><th>特徵</th><th>種類</th></tr></thead><tbody><tr><td style="white-space:nowrap">原軸綱<br><i>Protocladopsida</i></td><td>只有二叉的軸，沒有葉</td><td>叉骨枝（<a href="#ED-06-15">ED-06-15</a>）、叉骨藻（<a href="#ED-06-29">ED-06-29</a>）、白枝（<a href="#ED-06-33">ED-06-33</a>）</td></tr><tr><td style="white-space:nowrap">帶葉綱<br><i>Taeniopsida</i></td><td>由基部推出帶或絲，尖端最老</td><td>溺紗帶（<a href="#ED-06-14">ED-06-14</a>）、伏風絲（<a href="#ED-06-19">ED-06-19</a>）、骨星（<a href="#ED-06-20">ED-06-20</a>）、霧絲（<a href="#ED-06-26">ED-06-26</a>）、絲旌草（<a href="#ED-06-27">ED-06-27</a>）、珠簾（<a href="#ED-06-30">ED-06-30</a>）、瀑簾（<a href="#ED-06-31">ED-06-31</a>）、泉緣星（<a href="#ED-06-32">ED-06-32</a>）</td></tr><tr><td style="white-space:nowrap">節儲綱<br><i>Tamiarthropsida</i></td><td>軸分節或起稜，膨大成儲體</td><td>節潮筍（<a href="#ED-06-11">ED-06-11</a>）、沉壺（<a href="#ED-06-18">ED-06-18</a>）、窗節（<a href="#ED-06-25">ED-06-25</a>）、冰燈壺（<a href="#ED-06-28">ED-06-28</a>）、夜珠（<a href="#ED-06-36">ED-06-36</a>）</td></tr><tr><td style="white-space:nowrap">盞葉綱<br><i>Cyathopsida</i></td><td>羽狀脈的葉，一圈苞圍成盞</td><td>聚光盞（<a href="#ED-06-12">ED-06-12</a>）、影扇（<a href="#ED-06-16">ED-06-16</a>）、釣燈（<a href="#ED-06-17">ED-06-17</a>）、池盞（<a href="#ED-06-21">ED-06-21</a>）、泉盞（<a href="#ED-06-34">ED-06-34</a>）、午盞（<a href="#ED-06-35">ED-06-35</a>）、響燈（<a href="#ED-06-39">ED-06-39</a>）</td></tr><tr><td style="white-space:nowrap">木軸綱<br><i>Dendropsida</i></td><td>軸木質化，小葉</td><td>垂燈樹（<a href="#ED-06-10">ED-06-10</a>）、踩潮樹（<a href="#ED-06-13">ED-06-13</a>）、攀肋藤（<a href="#ED-06-22">ED-06-22</a>）、突冠樹（<a href="#ED-06-24">ED-06-24</a>）、刺葉樹（<a href="#ED-06-37">ED-06-37</a>）、換葉樹（<a href="#ED-06-38">ED-06-38</a>）</td></tr></tbody></table></div>
      <p style="margin-top:8px">依形態安排，名稱均為暫名。骨衣（<a href="#ED-06-23">ED-06-23</a>）屬於殼衣，不在五個綱之內，見 <a href="#ED-08-04">ED-08-04</a>。溺影海溝的五種分屬四個綱，各自失去捕光色素，白色是趨同的結果。氫泉白林的白枝與泉盞、響燈洞窟的響燈也是白色，原因相同。</p>
      ${rx([['假設','分類的安排與名稱，依各種的形態推定，沒有遺傳資料。'],['外推','海溝植物的白色為趨同。']],'地球的植物放棄光合作用、改由真菌供養，發生過 40 次以上，各自變成白色或淡色。',['R26'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-06-04　B 推論 <span class="draft">草案</span></div><h3>植被的顏色</h3>
      <p>主星的光偏紅、藍光少。主要的捕光色素是吸收橙紅光的藻膽素類，不另外製造吸收藍光的色素，反射出來的藍光與綠光合成水青色。各區的深淺如下：</p>
      <p>雨林光照 0.4，捕光色素加到最多，葉色偏深青到靛藍。高山光強而低溫，色素很少，厚蠟被把光散射，呈淡冰藍。溺影海溝的植物不行光合作用，不留色素，由白到淡藍，見 <a href="#ED-08-02">ED-08-02</a>。</p>
      <p>鯨骨丘陵的植物偏黃綠。藻膽素類與蛋白質結合，製造時很耗氮。草原光照 0.75，光線充足，植物又要在啃食後快速重長，缺的是氮。植物因此把藻膽素類減到最少，露出其餘色素的黃綠色。</p>
      <p>赤道低地林的樹冠頂層有蠟被，呈淡水青色。霧岸沙漠與極冠冰原的植物色素濃，呈深水青色，在有霧或日照的短時間內盡量捕光。彩骨礁的植物維持水青色；礁上的粉、紫、黃是動物的顏色，見 <a href="#ED-05-11">ED-05-11</a>。</p>
      <p>氫泉白林的植物在強光下仍是白色，因為它們不行光合作用，見 <a href="#ED-05-14">ED-05-14</a>。熱泉臺地與正時潮原的色帶是微生物墊的顏色，不是植物的顏色。</p>
      <p>霜刺林的植物終年深青色。褪青林的換葉樹是唯一隨季節變色的種類：秋季收回藻膽素類裡的氮，葉由水青褪成黃綠，再轉橙黃，見 <a href="#ED-05-17">ED-05-17</a>。</p>
      ${rx([['確立','捕光色素的吸收範圍與環境光譜有關。地球的藍綠菌缺氮時會分解藻膽素類，顏色由藍綠轉為黃綠。'],['外推','各區的顏色。牽強程度中：高山與草原同為強光環境，前者靠蠟被、後者減少色素，差別推定來自溫度與啃食。']],'地球的藍綠菌以藻膽素類吸收橙紅光，因此呈藍綠色。有研究者認為植物不太可能呈藍色，因為藍光能量高、值得利用；本星的藍光太少，是不同之處。',['R17','R18','R19'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-06-05　B 推論 <span class="draft">草案</span></div><h3>儲存器官</h3>
      <p>除了森林、溪瀑、熱泉、氫泉、洞窟、冰棚與彩骨礁，各區都有把軸的某一段膨大成儲體的種類：節潮筍存在節裡，沉壺幾乎整株都是儲體。用途依棲息地而不同：高山度過寒冷的季節，水域邊緣應付潮位與鹽分，草原供啃食後重長，海溝應付熱液滲出量的起伏。</p>
      <p>霧岸沙漠的窗節用儲體存水，極冠冰原的冰燈壺用來度過極夜。ST.1 至 ST.5 之中，推算的儲存壓力以溺影海溝最高（0.94），其次為高山（0.84）。</p>
      ${rx([['外推','儲體的用途，由各區的環境因子推得。']],'地球的植物同樣以膨大的莖或根度過寒冷、乾旱與啃食。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-06-06　B 推論 <span class="draft">草案</span></div><h3>體形與環境</h3>
      <p>風大的高山與草原，植株貼地或順風倒伏。雨林與水域邊緣有喬木，前者分枝高，後者以支柱根把樹冠架在大潮線以上。海溝水流緩，長帶由浮力支撐，可達十幾公尺。沙漠的植物大半埋在沙下，冰原的植物聚在潮井邊，礁上的植物順著潮流的方向彎，溪瀑的長帶貼著岩壁垂下。</p>
      <p>同一種零件也會在不同棲息地重複出現，光珠絲即見於垂燈樹與攀肋藤。</p>
      ${rx([['外推','體形由風、潮水與浮力推得。']],'地球的高山植物多貼地，紅樹有支柱根，巨藻靠浮力直立。',[])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/r_veil.jpg" alt="垂燈樹 生態照片"><span>野外攝影 ｜ ED-06-10 垂燈樹</span></figure>
    <div class="w3d turn pr s3" data-code="r_veil"><video muted loop playsinline preload="none" data-ep="img/turn/r_veil.jpg" data-vs="img/turn/r_veil.mp4" aria-label="垂燈樹 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="r_veil">圖版 06-10 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-10 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">垂燈樹</div>
      <div class="meta"><i>Lychnodendron velatum</i></div>
      <div class="meta">r_veil ｜ <a class="habl" href="#ch-05">雨林（ST.2 綠幕林冠）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>暗</i></div><div><b>0.91</b><i>光器亮度</i></div><div><b>0.93</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>高處才分枝的喬木</div>
      <div class="sm"><b>演化理由</b>林冠層擋光，光器掛在枝下才看得到：枝端垂下成串的光珠絲，每顆光珠是一個光囊。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-10　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>高處才分枝的單幹</span></div><div><b>2</b><span>枝端垂下成串光珠絲</span></div><div><b>3</b><span>每顆光珠是一個光囊</span></div><div><b>4</b><span>光器掛在枝下、朝下發光</span></div><div><b>5</b><span>小葉密布枝端，色深，收林下弱光</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-10　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類，量最多</span></div><div><i>光囊期（開花期）</i><span>全年，夜間最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-10',[['分布與棲地','綠幕林冠（ST.2），成片生長，是構成林冠的喬木。林下光照 0.4，幼株長期生活在樹蔭裡。水域邊緣沒有記錄。'],
   ['形態','單幹直立，基部略粗，離地高處才開始分枝，每次一分為二，一強一弱，沒有一根到頂的中軸。小葉密布枝端，藍綠到靛黑。枝下垂著細絲，絲上成串的光珠各是一個光囊，光朝下。'],
   ['生活史','光囊全年都有，夜間最亮。孢子成熟後由傳播者帶走，落在林下萌發。幼株先長高、後分枝，枝條伸進林冠層以後才垂出光珠絲。舊絲整條脫落，枝端再長出新絲。'],
   ['與其他物種的關係','光珠的光來自冷光體（<a href="#ED-08-01">ED-08-01</a>）。光珠絲與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）的是同一種零件。是否為 Verdant ssp. 採食樹液的樹種，尚未證實。'],
   ['同源器官','光珠絲與攀肋藤的同源。小葉由軸壓扁而成。'],
   ['相關條目','<a href="#ED-05-02">ED-05-02</a>、<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-06-22">ED-06-22</a>、<a href="#ED-07-07">ED-07-07</a>']],rx([['外推','主幹與葉由軸演變而來；光珠掛在林冠下，讓林下的傳播者看見。']],'地球的樹木也由沒有主幹的二叉植物演變而來。有些發光真菌在夜間以光引來昆蟲。',['R21','R22']))}
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/w_joint.jpg" alt="節潮筍 生態照片"><span>野外攝影 ｜ ED-06-11 節潮筍</span></figure>
    <div class="w3d turn pr s3" data-code="w_joint"><video muted loop playsinline preload="none" data-ep="img/turn/w_joint.jpg" data-vs="img/turn/w_joint.mp4" aria-label="節潮筍 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="w_joint">圖版 06-11 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-11 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">節潮筍</div>
      <div class="meta"><i>Halarthrum surgens</i></div>
      <div class="meta">w_joint ｜ <a class="habl" href="#ch-05">水域邊緣（ST.3 紗潮淺灘）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>潮</i></div><div><b>0.40</b><i>貧瘠</i></div><div><b>0.50</b><i>儲存</i></div></div>
      <div class="sm"><b>體制</b>節狀肉質軸，沒有葉</div>
      <div class="sm"><b>演化理由</b>每節是一個生長單位，鹽存滿了整節脫落。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-11　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>節狀肉質軸，沒有葉</span></div><div><b>2</b><span>每節是一個生長單位</span></div><div><b>3</b><span>鹽存滿了整節脫落</span></div><div><b>4</b><span>軸身儲水</span></div><div><b>5</b><span>成叢直立</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-11　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>節儲綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>大潮前後</span></div><div><i>毒性</i><em class="tg">脫落的鹽節有刺激性</em></div><div><i>繁殖方式</i><span>脫落的節隨潮漂走再生根</span></div><div><i>可否食用</i><em class="tg">嫩節可，需去鹽</em></div></div></div>
  </div>
  ${art('ED-06-11',[['分布與棲地','紗潮淺灘（ST.3）的潮間帶泥灘，多在踩潮樹林的外緣，退潮時整叢露出。'],
   ['形態','數根軸成叢直立，由深色細柄托起一段段相疊的肉質節，往頂端收細。表面青綠到藍綠，每節有成排的橢圓淺色斑。沒有葉，光合由節進行。淺斑推定是沒有色素的窗，讓光進入較厚的組織，功能未定。'],
   ['生活史','基部不斷長出新節，舊節被往上推。鹽逐漸存進節裡，存滿後整節脫落。大潮前後光囊成熟，脫落的節隨潮漂走，擱淺後再生根。'],
   ['與其他物種的關係','叢間水流變慢，泥沙沉積，推定有利於踩潮樹（<a href="#ED-06-13">ED-06-13</a>）的幼株擱淺。脫落的鹽節有刺激性；嫩節含鹽較少，去鹽後可食。'],
   ['同源器官','肉質節與沉壺的球狀儲體同源。'],
   ['相關條目','<a href="#ED-05-03">ED-05-03</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-06-13">ED-06-13</a>']],rx([['外推','以脫落的節排鹽。'],['假設','淺斑是透光的窗。']],'地球的鹽角草同樣把鹽存在肉質節裡。生石花等「窗植物」有同樣的透光構造，但實測沒有提高光合作用，反而使葉溫升高。',['R46']))}
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/a_bowl.jpg" alt="聚光盞 生態照片"><span>野外攝影 ｜ ED-06-12 聚光盞</span></figure>
    <div class="w3d turn pr s3" data-code="a_bowl"><video muted loop playsinline preload="none" data-ep="img/turn/a_bowl.jpg" data-vs="img/turn/a_bowl.mp4" aria-label="聚光盞 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="a_bowl">圖版 06-12 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-12 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">聚光盞</div>
      <div class="meta"><i>Heliocyathus montanus</i></div>
      <div class="meta">a_bowl ｜ <a class="habl" href="#ch-05">高山（ST.1 雪嚎稜線）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.65</b><i>冷</i></div><div><b>0.70</b><i>風</i></div><div><b>0.81</b><i>蠟被</i></div></div>
      <div class="sm"><b>體制</b>蓮座＋一根短軸，頂上一圈苞</div>
      <div class="sm"><b>演化理由</b>拋物面的反光苞把主星的光聚到中央的光囊，囊溫高於氣溫，孢子才熟得了。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-12　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>貼地蓮座＋一根短軸</span></div><div><b>2</b><span>拋物面反光苞</span></div><div><b>3</b><span>中央光囊的溫度高於氣溫</span></div><div><b>4</b><span>表面厚蠟被</span></div><div><b>5</b><span>矮，貼地避風</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-12　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊），發光與否未定</span></div><div><i>主要色素</i><span>藻膽素類，量少，外覆厚蠟被</span></div><div><i>光囊期（開花期）</i><span>短夏，晴日正午</span></div><div><i>毒性</i><em class="tg">無</em></div><div><i>繁殖方式</i><span>孢子靠風</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-12',[['分布與棲地','雪嚎稜線（ST.1）雪線附近的開闊坡面，日照充足、風大。成片散生，株與株之間多有空隙。'],
   ['形態','貼地的蓮座托起一根短軸，軸頂一圈反光苞圍成淺碗，中央是卵形的光囊。葉有羽狀脈，與苞都覆有厚蠟被，淡青到銀白。苞是變形的葉，不是花瓣。'],
   ['生活史','短夏的晴日正午，苞把日光聚到光囊，囊溫高於氣溫，孢子才能成熟，再由風帶走。其餘時間靠儲存的養分度過寒冷。從萌發到第一次結孢子的年數未定。'],
   ['與其他物種的關係','孢子靠風散布，不依賴傳播者。鯨骨丘陵的池盞（<a href="#ED-06-21">ED-06-21</a>）是姊妹種，同一形狀的杯改為承接雨水。Boreal ssp. 是否利用本種，沒有記錄。'],
   ['同源器官','苞盞與池盞的杯、釣燈基部的一圈苞同源。'],
   ['相關條目','<a href="#ED-05-01">ED-05-01</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-06-21">ED-06-21</a>']],rx([['確立','拋物面形的花能把日光聚到中央，使花心比氣溫高。'],['外推','苞盞以同樣的原理使孢子成熟。']],'北極的仙女木與極地罌粟，花心比氣溫高出數度；風大或多雲時效果消失。',['R20']))}
  <div class="mos">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/w_stilt.jpg" alt="踩潮樹 生態照片"><span>野外攝影 ｜ ED-06-13 踩潮樹</span></figure>
    <div class="w3d turn pr s3" data-code="w_stilt"><video muted loop playsinline preload="none" data-ep="img/turn/w_stilt.jpg" data-vs="img/turn/w_stilt.mp4" aria-label="踩潮樹 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="w_stilt">圖版 06-13 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-13 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">踩潮樹</div>
      <div class="meta"><i>Bathrodendron gradiens</i></div>
      <div class="meta">w_stilt ｜ <a class="habl" href="#ch-05">水域邊緣（ST.3 紗潮淺灘）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.60</b><i>潮</i></div><div><b>1.00</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>支柱根把樹冠架在大潮線以上</div>
      <div class="sm"><b>演化理由</b>支柱根的數量跟著潮差走。樹腳一片朝天的吸氣軸，樹冠掛浮囊；潮間帶缺氧。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-13　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>支柱根把樹冠架高</span></div><div><b>2</b><span>樹腳朝天的吸氣軸</span></div><div><b>3</b><span>樹冠掛浮囊</span></div><div><b>4</b><span>支柱根數量跟著潮差</span></div><div><b>5</b><span>三種生態型<span style="white-space:nowrap">（13a～c）</span></span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-13　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>全年，小潮期較多</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>浮囊帶著幼株漂走</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-13',[['分布與棲地','紗潮淺灘（ST.3）的高潮線到潮溝邊，成林。三種生態型各占不同潮位：高桿型在最深的潮溝邊，矮張型在高潮線附近，枯立型散見於長期淹水處。'],
   ['形態','支柱根從幹的下段斜伸入泥，把樹冠架在大潮線以上；樹腳有一片朝天的吸氣軸。枝條一分為二，樹冠疏，掛有浮囊。'],
   ['生活史','浮囊帶著幼株脫落，隨潮漂走，擱淺後才長出支柱根。支柱根的數量隨當地潮差而定。被淹過頭的老株落葉，只留下軸、少數浮囊與光器。'],
   ['與其他物種的關係','支柱根之間水流減緩，泥沙容易留下。節潮筍（<a href="#ED-06-11">ED-06-11</a>）長在林的外緣。吸氣軸讓根部在缺氧的底泥裡仍能換氣。'],
   ['同源器官','浮囊是不育的光囊：沒有共生體，內部充氣。'],
   ['相關條目','<a href="#ED-05-03">ED-05-03</a>、<a href="#ED-06-06">ED-06-06</a>、<a href="#ED-06-13a">ED-06-13a</a>、<a href="#ED-06-13b">ED-06-13b</a>、<a href="#ED-06-13c">ED-06-13c</a>']],rx([['確立','支柱根與吸氣根是適應缺氧底泥的構造。'],['外推','三種生態型是同一種在不同潮位長成的樹形，不是不同的種。']],'對應地球的紅樹林。',[]))}
  <div class="mos">
    <div class="eco s4"><img data-es="img/plants/w_stiltT.jpg" alt="">
      <div><div class="id">ED-06-13a</div><b>高桿型</b><p><i>樹形</i>單桿拔高、樹冠窄而稀，枝上垂下氣生根</p><p><i>理由</i>站在最深的潮溝邊，要高過大潮線</p></div></div>
    <div class="eco s4"><img data-es="img/plants/w_stiltL.jpg" alt="">
      <div><div class="id">ED-06-13b</div><b>矮張型</b><p><i>樹形</i>矮、枝橫張成傘，浮囊又多又大</p><p><i>理由</i>站在高潮線附近，不必拔高</p></div></div>
    <div class="eco s4"><img data-es="img/plants/w_stiltB.jpg" alt="">
      <div><div class="id">ED-06-13c</div><b>枯立型</b><p><i>樹形</i>葉掉光，只剩軸、少數浮囊和光器</p><p><i>理由</i>被潮水淹過頭的老株</p></div></div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <figure class="w3d ecoph s8"><img data-es="img/biome-trench-poster.jpg" alt="溺影海溝" loading="lazy"><span>場景 ｜ ST.5 溺影海溝</span></figure>
    <div class="wb s4"><div class="id">■ ST.5 溺影海溝 <span class="draft">草案</span></div><h3>溺影海溝的植物相</h3><p>光照 0.02，這裡的光軸植物不行光合作用，也不留色素：白、淡藍、半透明。能量來自熱液，由體內的化能菌轉成養分，見 <a href="#ED-05-07">ED-05-07</a> 與 <a href="#ED-08-02">ED-08-02</a>。五種：溺紗帶、叉骨枝、影扇、釣燈、沉壺。</p></div>
  </div>
  <div class="mos" id="ED-06-14">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_veil.jpg" alt="溺紗帶 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-14 溺紗帶</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_veil"><video muted loop playsinline preload="none" data-ep="img/turn/t_veil.jpg" data-vs="img/turn/t_veil.mp4" aria-label="溺紗帶 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_veil">圖版 06-14 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-14 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">溺紗帶</div>
      <div class="meta"><i>Byssotaenia submersa</i></div>
      <div class="meta">t_veil ｜ <a class="habl" href="#ch-05">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.98</b><i>暗</i></div><div><b>0.71</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>從基部生長的長帶，成林，靠浮力直立</div>
      <div class="sm"><b>演化理由</b>沒有風浪，不必自己撐住身體，所以能長到十幾公尺。光照 0.02，不行光合作用，養分來自體內的化能菌：整株白到半透明。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-14　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>羽狀薄帶，左右互生</span></div><div><b>2</b><span>白色半透明，不留色素</span></div><div><b>3</b><span>靠浮力直立，成林</span></div><div><b>4</b><span>帶梢一顆小光囊</span></div><div><b>5</b><span>斷片能再長成一株</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-14　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>帶梢光囊散孢子；斷片再生</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-14',[['分布與棲地','溺影海溝（ST.5）溝底，成林，是溝中最高的植物，可達十幾公尺。水流 0.15，林中水體近乎靜止。'],
   ['形態','細長的軸兩側排滿小葉片，整株看似羽狀。白色、半透明，沒有捕光色素。植株沒有支撐組織，靠浮力直立，隨緩流擺動；帶梢有一顆小光囊。'],
   ['生活史','由基部持續生長，梢端最老，磨損後斷落。斷片沉到溝底能再長成一株，成片的林推定有一部分來自同一株。帶梢的光囊散放孢子，沒有季節之分。'],
   ['與其他物種的關係','林緣常見影扇（<a href="#ED-06-16">ED-06-16</a>）與沉壺（<a href="#ED-06-18">ED-06-18</a>）。落下的斷片與碎屑推定是溝底養分的來源之一。'],
   ['同源器官','長帶與伏風絲、骨星的帶與絲同源。'],
   ['相關條目','<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-06-04">ED-06-04</a>、<a href="#ED-05-07">ED-05-07</a>']],rx([['確立','有的大型藻類由基部延長，靠浮力直立。'],['外推','由化能菌供應養分。牽強程度中。']],'對應地球的巨藻與海帶，但兩者都行光合作用。地球上靠化能菌供養的宿主是動物。',['R25','R45']))}
  <div class="mos" id="ED-06-15">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_fork.jpg" alt="叉骨枝 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-15 叉骨枝</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_fork"><video muted loop playsinline preload="none" data-ep="img/turn/t_fork.jpg" data-vs="img/turn/t_fork.mp4" aria-label="叉骨枝 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_fork">圖版 06-15 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-15 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">叉骨枝</div>
      <div class="meta"><i>Osteocladus profundus</i></div>
      <div class="meta">t_fork ｜ <a class="habl" href="#ch-05">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.65</b><i>冷</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>二叉分枝的鈣化硬枝</div>
      <div class="sm"><b>演化理由</b>水冷、食物少，長得慢，把軸鈣化防啃；熱液區的水富含碳酸鹽，鈣化容易。每個枝端一分為二，保留光軸植物最原始的體制（<a href="#ED-06-01">ED-06-01</a>）。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-15　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>每個枝端一分為二</span></div><div><b>2</b><span>軸鈣化，白色</span></div><div><b>3</b><span>約半數枝端有小光囊</span></div><div><b>4</b><span>長得慢</span></div><div><b>5</b><span>死後骨架留在溝底</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-15　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>原軸綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>枝端光囊散孢子</span></div><div><i>可否食用</i><em class="tg">不可（鈣化）</em></div></div></div>
  </div>
  ${art('ED-06-15',[['分布與棲地','溺影海溝（ST.5）溝底與溝壁，單株或數株相鄰，不成林。'],
   ['形態','自基部起反覆一分為二，枝端再分，形成開展的樹枝狀。軸鈣化，白色、堅硬；約半數枝端有一顆小光囊。'],
   ['生活史','水溫 2 °C、食物豐度 0.12，生長緩慢，年齡沒有可靠的判讀方法。枝端的光囊散放孢子。死後骨架不倒，長期留在溝底。'],
   ['與其他物種的關係','現存種類中體制最原始，只有二叉的軸，沒有葉。鈣化推定能減少啃食，啃食者的種類未定。留在溝底的骨架是否為其他生物的附著處，沒有記錄。'],
   ['同源器官','全株都是未變形的軸，是其他各綱器官的原型。'],
   ['相關條目','<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-05-07">ED-05-07</a>']],rx([['確立','地球最早的陸生植物只有二叉分枝的軸。'],['外推','在海溝保留原始的體制，軸由熱液區的碳酸鹽鈣化。']],'「失落之城」熱液區的煙囪由碳酸鹽堆成，附近的水容易沉澱碳酸鹽。',['R22','R24']))}
  <div class="mos" id="ED-06-16">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_fan.jpg" alt="影扇 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-16 影扇</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_fan"><video muted loop playsinline preload="none" data-ep="img/turn/t_fan.jpg" data-vs="img/turn/t_fan.mp4" aria-label="影扇 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_fan">圖版 06-16 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-16 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">影扇</div>
      <div class="meta"><i>Sciocyathus flabellatus</i></div>
      <div class="meta">t_fan ｜ <a class="habl" href="#ch-05">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.98</b><i>暗</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>斜伸的柄上互生圓片</div>
      <div class="sm"><b>演化理由</b>圓片不是用來捕光，是接觸熱液流體、養化能菌的面；面積越大，接到的氫與甲烷越多。圓片沿柄錯開，不往高處長。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-16　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>淡藍白色圓片，互生，有葉脈</span></div><div><b>2</b><span>片內養化能菌</span></div><div><b>3</b><span>片緣零星光點</span></div><div><b>4</b><span>不往高處長</span></div><div><b>5</b><span>成片鋪在溝底</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-16　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（圓片）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>片緣光點處散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-16',[['分布與棲地','溺影海溝（ST.5）溝底，成片鋪展，多在溺紗帶林緣與裂殼穹周圍。'],
   ['形態','斜伸的柄上互生淡藍到白色的圓片，前後錯開，片上有葉脈，片緣有零星光點。圓片薄而寬，植株低矮。'],
   ['生活史','新圓片由柄的頂端長出，舊片在下方，較大。片緣光點處散放孢子，沒有季節之分。'],
   ['與其他物種的關係','圓片是化能菌的居所，接觸熱液滲出的氫與甲烷，養分由化能菌轉給植株，見 <a href="#ED-05-07">ED-05-07</a> 與 <a href="#ED-08-02">ED-08-02</a>。圓片朝向滲出處的排列尚未量測。'],
   ['同源器官','圓片與聚光盞、池盞的葉同源，保留羽狀脈。'],
   ['相關條目','<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-05-07">ED-05-07</a>、<a href="#ED-08-02">ED-08-02</a>']],rx([['確立','深海熱液的動物以大面積的體表或鰓接觸流體，供體內的化能菌使用。'],['外推','圓片有相同的功能。牽強程度中。']],'對應地球熱液口的管蟲。',['R25']))}
  <div class="mos" id="ED-06-17">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_lure.jpg" alt="釣燈 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-17 釣燈</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_lure"><video muted loop playsinline preload="none" data-ep="img/turn/t_lure.jpg" data-vs="img/turn/t_lure.mp4" aria-label="釣燈 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_lure">圖版 06-17 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-17 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">釣燈</div>
      <div class="meta"><i>Lychnocyathus illecebrosus</i></div>
      <div class="meta">t_lure ｜ <a class="habl" href="#ch-05">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>1.00</b><i>光器亮度</i></div><div><b>0.88</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>基部一圈苞，一根長柄吊一顆大光囊</div>
      <div class="sm"><b>演化理由</b>食物豐度 0.12：能量來自化能菌，缺的是氮與磷。用光把游過的小動物引來，留下的殘渣補充這兩樣。光器亮度是資料庫裡最高的。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-17　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>細軸頂端彎垂</span></div><div><b>2</b><span>吊一顆大光囊</span></div><div><b>3</b><span>大光囊下掛幾顆小的</span></div><div><b>4</b><span>基部一圈白色的苞</span></div><div><b>5</b><span>資料庫裡最亮的光器</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-17　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>化能共生，另由動物殘渣取得氮與磷</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>被引來的動物帶走孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-17',[['分布與棲地','溺影海溝（ST.5）溝底的開闊處，單株散生，彼此相隔較遠。'],
   ['形態','一圈白色的苞貼著溝底，中央立起一根長柄，頂端彎垂，吊著一顆大光囊，下方再掛幾顆小的。光器亮度 1.00，為本資料庫最高。'],
   ['生活史','光囊沒有晝夜或季節變化。被光引來的動物帶走孢子。細軸折斷後推定由基部重新長出。'],
   ['與其他物種的關係','光引來游動的小動物，留下的殘渣落在基部，補充氮與磷。沒有直接捕食的記錄。單株散生可能與避免互相分走來訪的動物有關。'],
   ['同源器官','基部的苞與聚光盞的苞盞同源。'],
   ['相關條目','<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-08-01">ED-08-01</a>、<a href="#ED-08-02">ED-08-02</a>']],rx([['確立','有些深海動物以發光的構造引來獵物。'],['外推','以光引來動物補充氮與磷。牽強程度中。']],'深海鮟鱇以養著發光細菌的釣餌誘捕。地球的食蟲植物同樣為了補充氮與磷，能量另有來源。',['R38']))}
  <div class="mos" id="ED-06-18">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/t_urn.jpg" alt="沉壺 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-18 沉壺</span></figure>
    <div class="w3d turn dk pr s3" data-code="t_urn"><video muted loop playsinline preload="none" data-ep="img/turn/t_urn.jpg" data-vs="img/turn/t_urn.mp4" aria-label="沉壺 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="t_urn">圖版 06-18 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-18 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">沉壺</div>
      <div class="meta"><i>Pitharthrum abyssale</i></div>
      <div class="meta">t_urn ｜ <a class="habl" href="#ch-05">深淵（ST.5 溺影海溝）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.94</b><i>儲存</i></div><div><b>0.65</b><i>冷</i></div></div>
      <div class="sm"><b>體制</b>貼底的膨大儲體，壺口朝上</div>
      <div class="sm"><b>演化理由</b>貧瘠 0.88 加上冷 0.65，儲存壓力是資料庫裡最高的：熱液滲出量有起伏，滲出多時把養分存起來。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-18　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>有稜的球狀儲體</span></div><div><b>2</b><span>上面疊一個小的</span></div><div><b>3</b><span>壺口一圈短苞</span></div><div><b>4</b><span>壺口弱光</span></div><div><b>5</b><span>基部長子球</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-18　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>節儲綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜）</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>子球脫落；壺口光囊散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-18',[['分布與棲地','溺影海溝（ST.5）溝底，貼底生長，常數個大小不一的個體聚在一處。'],
   ['形態','有稜的球狀儲體，上方疊一個較小的球，頂端是一圈短苞圍成的壺口，壺口發出弱光。儲存壓力 0.94，為本資料庫最高。'],
   ['生活史','養分充足時儲體鼓起，稜溝變淺；缺乏時收縮。基部長出的子球脫落後在原地附近長大，壺口的光囊則散放孢子。'],
   ['與其他物種的關係','儲體用來度過熱液滲出量少的時期，起伏的週期未定（<a href="#ED-05-07">ED-05-07</a>）。成群的個體推定多由子球形成。'],
   ['同源器官','球狀儲體與節潮筍的肉質節同源。'],
   ['相關條目','<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-05-07">ED-05-07</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-08-02">ED-08-02</a>']],rx([['外推','儲體的用途。牽強程度中。']],'地球的仙人掌同樣以起稜的莖儲水，稜溝隨儲量張開或收縮。熱液的滲出量會變化。',[]))}
  <div class="thick"></div>
  <div class="mos">
    <figure class="w3d ecoph s8"><img data-es="img/biome-bone-poster.jpg" alt="鯨骨丘陵" loading="lazy"><span>場景 ｜ ST.4 鯨骨丘陵</span></figure>
    <div class="wb s4"><div class="id">■ ST.4 鯨骨丘陵 <span class="draft">草案</span></div><h3>鯨骨丘陵的植物相</h3><p>風 0.70，沒有樹：伏風絲鋪滿緩丘，骨星散在草間。高的東西只有成排的巨肋；攀肋藤借它上去，骨衣由下往上覆住它。水窪邊才有池盞。骸骨的來歷見 <a href="#ED-05-05">ED-05-05</a>。</p></div>
  </div>
  <div class="mos" id="ED-06-19">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_grass.jpg" alt="伏風絲 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-19 伏風絲</span></figure>
    <div class="w3d turn pr s3" data-code="b_grass"><video muted loop playsinline preload="none" data-ep="img/turn/b_grass.jpg" data-vs="img/turn/b_grass.mp4" aria-label="伏風絲 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_grass">圖版 06-19 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-19 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">伏風絲</div>
      <div class="meta"><i>Anemotaenia procumbens</i></div>
      <div class="meta">b_grass ｜ <a class="habl" href="#ch-05">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.48</b><i>能長多高</i></div></div>
      <div class="sm"><b>體制</b>成片的細絲叢</div>
      <div class="sm"><b>演化理由</b>風 0.70，長不高，整片順著風向倒。極冠冰原絲旌草的近親。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-19　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>細絲狀的光合軸成叢</span></div><div><b>2</b><span>整片順風倒</span></div><div><b>3</b><span>從基部生長，啃了會再長</span></div><div><b>4</b><span>孢子穗高出草面</span></div><div><b>5</b><span>尖端偏黃</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-19　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>無</span></div><div><i>主要色素</i><span>藻膽素類減到最少，露出黃綠色</span></div><div><i>光囊期（開花期）</i><span>不發光；孢子穗全年</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>風散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-19',[['分布與棲地','鯨骨丘陵（ST.4）的緩丘，連續鋪滿坡面，是草原的主要植被。水窪邊緣較稀。'],
   ['形態','細絲狀的光合軸成叢，黃綠色，尖端偏黃，整片順著風向倒伏。孢子穗的細稈高出草面。'],
   ['生活史','生長帶在基部，折斷或被啃過後能再長。孢子穗全年都有，孢子由風帶走。祖先有光囊，本種改靠風散布後失去，不發光。'],
   ['與其他物種的關係','覆蓋地表，骨星（<a href="#ED-06-20">ED-06-20</a>）散生其間。與極冠冰原的絲旌草（<a href="#ED-06-27">ED-06-27</a>）為近親。'],
   ['同源器官','細絲與骨星的寬帶、溺紗帶的長帶同源。'],
   ['相關條目','<a href="#ED-05-05">ED-05-05</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-04">ED-06-04</a>']],rx([['確立','禾草的葉由基部的生長帶延長，被啃食後能再長。'],['外推','顏色偏黃綠是缺氮的結果，見 <a href="#ED-06-04">ED-06-04</a>。']],'對應地球的禾草。地球的藍綠菌缺氮時同樣由藍綠轉為黃綠。',['R19','R45']))}
  <div class="mos" id="ED-06-20">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_star.jpg" alt="骨星 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-20 骨星</span></figure>
    <div class="w3d turn pr s3" data-code="b_star"><video muted loop playsinline preload="none" data-ep="img/turn/b_star.jpg" data-vs="img/turn/b_star.mp4" aria-label="骨星 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_star">圖版 06-20 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-20 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">骨星</div>
      <div class="meta"><i>Asterotaenia ossicola</i></div>
      <div class="meta">b_star ｜ <a class="habl" href="#ch-05">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.53</b><i>光器亮度</i></div><div><b>0.70</b><i>風</i></div></div>
      <div class="sm"><b>體制</b>草間的低矮叢</div>
      <div class="sm"><b>演化理由</b>日照 13 小時，有明顯的夜：光囊白天只是草間的白點，入夜才亮。矮是因為風。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-20　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>寬帶成叢，黃綠色</span></div><div><b>2</b><span>細柄把光囊舉出草面</span></div><div><b>3</b><span>柄頂一簇白色小光囊</span></div><div><b>4</b><span>入夜才亮</span></div><div><b>5</b><span>散在草間成片</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-20　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類減到最少，露出黃綠色</span></div><div><i>光囊期（開花期）</i><span>全年；入夜後發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-20',[['分布與棲地','鯨骨丘陵（ST.4），散生在伏風絲之間，常成小片，坡面與水窪邊都有。'],
   ['形態','低矮的寬帶成叢，黃綠色。深色細柄把一簇白色小光囊舉出草面。白天看來是草間的白點。'],
   ['生活史','全年都有光囊，入夜才發亮。日照 13 小時，夜晚長度足以讓傳播者活動。孢子由傳播者帶走，在草間的空隙萌發。'],
   ['與其他物種的關係','與伏風絲（<a href="#ED-06-19">ED-06-19</a>）混生，柄的長度略高於草面。傳播者推定為夜間活動的小型動物，種類未定。'],
   ['同源器官','寬帶與伏風絲的細絲、溺紗帶的長帶同源。'],
   ['相關條目','<a href="#ED-05-05">ED-05-05</a>、<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-06-19">ED-06-19</a>']],rx([['確立','有些發光真菌的發光受生物時鐘控制，只在夜間亮。'],['外推','光囊入夜才亮，是同樣的節律。']],'一種巴西的發光菇只在夜間發光，引來甲蟲、蠅、蜂與蟻。',['R21']))}
  <div class="mos" id="ED-06-21">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_cup.jpg" alt="池盞 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-21 池盞</span></figure>
    <div class="w3d turn pr s3" data-code="b_cup"><video muted loop playsinline preload="none" data-ep="img/turn/b_cup.jpg" data-vs="img/turn/b_cup.mp4" aria-label="池盞 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_cup">圖版 06-21 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-21 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">池盞</div>
      <div class="meta"><i>Heliocyathus pluvialis</i></div>
      <div class="meta">b_cup ｜ <a class="habl" href="#ch-05">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.40</b><i>貧瘠</i></div></div>
      <div class="sm"><b>體制</b>水窪邊的蓮座，中央一只杯</div>
      <div class="sm"><b>演化理由</b>濕度 0.35 偏乾，只長在水窪邊。高山聚光盞（<a href="#ED-06-12">ED-06-12</a>）的姊妹種：把聚熱的杯改成接雨水。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-21　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>貼地的蓮座</span></div><div><b>2</b><span>短柄舉起一只杯</span></div><div><b>3</b><span>杯有兩層，內層青綠</span></div><div><b>4</b><span>杯心的光囊泡在水裡</span></div><div><b>5</b><span>只長在水窪邊</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-21　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類減到最少，露出綠色</span></div><div><i>光囊期（開花期）</i><span>全年</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>杯心光囊散孢子</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-21',[['分布與棲地','鯨骨丘陵（ST.4）的水窪邊，離開水窪就少見。丘陵濕度 0.35，偏乾。'],
   ['形態','貼地的蓮座托起一根短柄，柄頂一只兩層的杯，內層青綠。葉與苞都有羽狀脈。杯心的光囊泡在積水裡。'],
   ['生活史','杯承接雨水，乾燥時靠杯中的積水維持。光囊全年都有，在杯心散放孢子，推定隨溢出的水落到窪邊。'],
   ['與其他物種的關係','高山聚光盞（<a href="#ED-06-12">ED-06-12</a>）的姊妹種：聚光盞的杯用來聚熱，本種的杯用來儲水。小型動物是否到杯中飲水，沒有記錄。'],
   ['同源器官','杯與聚光盞的苞盞同源。'],
   ['相關條目','<a href="#ED-05-05">ED-05-05</a>、<a href="#ED-06-12">ED-06-12</a>']],rx([['外推','苞盞由聚熱改為接水。']],'地球的積水鳳梨同樣以葉圍成杯，承接雨水。',[]))}
  <div class="mos" id="ED-06-22">
    <figure class="w3d ecoph pr s4"><img data-es="img/eco/b_vine.jpg" alt="攀肋藤 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-22 攀肋藤</span></figure>
    <div class="w3d turn pr s3" data-code="b_vine"><video muted loop playsinline preload="none" data-ep="img/turn/b_vine.jpg" data-vs="img/turn/b_vine.mp4" aria-label="攀肋藤 可轉動的模型"></video><span>3D ｜ 拖曳轉動</span><a class="tpl" data-plate="b_vine">圖版 06-22 →</a></div>
    <div class="kb s5">
      <div class="id">ED-06-22 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">攀肋藤</div>
      <div class="meta"><i>Costidendron scandens</i></div>
      <div class="meta">b_vine ｜ <a class="habl" href="#ch-05">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.70</b><i>風</i></div><div><b>0.53</b><i>光器亮度</i></div></div>
      <div class="sm"><b>體制</b>纏著巨肋往上爬的細藤</div>
      <div class="sm"><b>演化理由</b>風大，自己站不高：借骨頭上去，把光囊掛到高處。光珠絲和雨林的垂燈樹（ED-06-10）是同一種零件。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-22　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>繞著肋骨螺旋上爬</span></div><div><b>2</b><span>貼附骨面的細軸</span></div><div><b>3</b><span>互生的綠色小葉</span></div><div><b>4</b><span>從高處垂下光珠絲</span></div><div><b>5</b><span>只長在巨肋上</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-22　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類減到最少，露出綠色</span></div><div><i>光囊期（開花期）</i><span>全年；入夜後發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光珠引來傳播者</span></div><div><i>可否食用</i><em class="tg">未證實</em></div></div></div>
  </div>
  ${art('ED-06-22',[['分布與棲地','鯨骨丘陵（ST.4），只見於巨肋上，不在地面獨立生長。並非每根肋骨都有。'],
   ['形態','細軸貼著骨面螺旋上爬，沿途互生綠色小葉。到高處後垂下光珠絲。'],
   ['生活史','幼株在肋骨腳邊附著，往上生長；光珠絲只出現在高處的段落。光珠全年都有，入夜後發光，孢子由傳播者帶走。如何散布到另一根肋骨，尚無觀察。'],
   ['與其他物種的關係','借骨頭的高度避開地面的競爭與草的遮蔽。光珠絲與雨林的垂燈樹（<a href="#ED-06-10">ED-06-10</a>）是同一種零件。骨面下段常與骨衣（<a href="#ED-06-23">ED-06-23</a>）相鄰。'],
   ['同源器官','光珠絲與垂燈樹的同源。'],
   ['相關條目','<a href="#ED-05-05">ED-05-05</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-09-05">ED-09-05</a>']],rx([['外推','借骨頭的高度把光囊掛到風中較高處。']],'地球的藤本植物同樣借別的物體攀高，不自己長出粗壯的幹。',[]))}
  <div class="mos" id="ED-06-23">
    <figure class="w3d ecoph pr s7"><img data-es="img/eco/b_crust.jpg" alt="骨衣 生態照片" loading="lazy"><span>野外攝影 ｜ ED-06-23 骨衣 ｜ 沒有單獨的模型：長在巨肋表面</span></figure>
    <div class="kb s5">
      <div class="id">ED-06-23 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">骨衣</div>
      <div class="meta"><i>Osteocrusta costarum</i></div>
      <div class="meta">b_crust ｜ <a class="habl" href="#ch-05">草原（ST.4 鯨骨丘陵）</a></div>
      <div class="meta" style="margin-top:12px">選汰壓力（0–1）</div>
      <div class="nums" style="margin-top:4px"><div><b>0.40</b><i>貧瘠</i></div><div><b>0.70</b><i>風</i></div></div>
      <div class="sm"><b>體制</b>覆在肋骨下段的殼狀複合體</div>
      <div class="sm"><b>演化理由</b>草原缺養分，骨頭是養分的島：分解骨質取得磷與鈣。由下往上蔓延，讓巨肋的下半段帶青綠色。</div>
    </div>
  </div>
  <div class="mos">
    <div class="wb s7"><div class="bh"><span>■ ED-06-23　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>殼狀，緊貼骨面</span></div><div><b>2</b><span>由下往上蔓延</span></div><div><b>3</b><span>青綠色</span></div><div><b>4</b><span>不發光</span></div><div><b>5</b><span>碎片隨風散布</span></div></div></div>
    <div class="wb s5"><div class="bh"><span>■ ED-06-23　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>殼衣（不是光軸植物）</span></div><div><i>營養方式</i><span>光合，另分解骨質</span></div><div><i>共生體</i><span>絲菌與單細胞光合生物合成一體</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>不發光</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>碎片隨風</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-23',[['分布與棲地','鯨骨丘陵（ST.4）的巨肋下段，靠近地面與水窪的部分較多。'],
   ['形態','薄殼狀，緊貼骨面，青綠色。沒有直立的軸，也沒有光囊。'],
   ['生活史','由肋腳往上蔓延，速度沒有量測。殼片乾裂後碎片隨風散布，落在骨面上再生長。'],
   ['與其他物種的關係','絲菌與單細胞光合生物的共生複合體，見 <a href="#ED-08-04">ED-08-04</a>。分解骨質取得磷與鈣，骨面受蝕的程度沒有量測。常與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）同在一根肋骨上，兩者的部位略有上下之分。'],
   ['同源器官','與光軸植物的器官沒有同源關係。'],
   ['相關條目','<a href="#ED-05-05">ED-05-05</a>、<a href="#ED-06-22">ED-06-22</a>、<a href="#ED-08-04">ED-08-04</a>、<a href="#ED-09-05">ED-09-05</a>']],rx([['確立','深海鯨骨上有靠分解骨骼維生的群落，可維持數十年。'],['外推','陸地上的殼衣有相同的能力。']],'對應地球的地衣與深海鯨落。',['R40']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-24 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">突冠樹</div>
      <div class="meta"><i>Hypsidendron emergens</i></div>
      <div class="meta">Crownbreaker tree（暫定英文名） ｜ <a class="habl" href="#ch-05">熱帶森林（ST.6 赤道低地林）</a></div>
      <div class="sm"><b>體制</b>高出樹冠的巨木</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-24　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>主幹一折一折往上，高出周圍樹冠</span></div><div><b>2</b><span>側枝向外上揚，末端捲曲</span></div><div><b>3</b><span>小葉排在枝的上緣</span></div><div><b>4</b><span>枝的下緣垂著成串光珠</span></div><div><b>5</b><span>樹皮有直向溝紋，附著淡色殼衣</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-24　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類；頂層的葉有蠟被</span></div><div><i>光囊期（開花期）</i><span>全年，夜間最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-24',[['分布與棲地','赤道低地林（ST.6），散生，幹從周圍的樹冠之間穿出。綠幕林冠沒有記錄。'],
   ['形態','每次分叉一強一弱：強枝接成主幹，所以幹是一折一折的；弱枝成為側枝。側枝的末端捲曲，是未展開的生長點。小葉有蠟被，呈淡水青色。'],
   ['生活史','幼株在樹蔭下生長緩慢，葉色靛黑。高過樹冠後才長出側枝與光珠絲，葉色轉淡。壽命未定。'],
   ['與其他物種的關係','光珠的光來自冷光體（<a href="#ED-08-01">ED-08-01</a>）。高出樹冠的枝是滑翔動物起降的地方，為推定，見 <a href="#ED-07-12">ED-07-12</a>。'],
   ['同源器官','光珠絲與垂燈樹、攀肋藤的同源。捲曲的枝端是原軸綱祖先留下的生長方式。'],
   ['相關條目','<a href="#ED-05-08">ED-05-08</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-22">ED-06-22</a>']],rx([['確立','地球的雨林也有高出樹冠的巨木。'],['外推','折線狀的主幹，由一強一弱的分枝推得；枝端的光囊朝開闊處，讓傳播者從遠處看見。']],'地球的蕨類幼葉同樣以捲曲的形式展開。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-25 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">窗節</div>
      <div class="meta"><i>Phanarthrum fenestratum</i></div>
      <div class="meta">Windowed joint（暫定英文名） ｜ <a class="habl" href="#ch-05">沙漠（ST.7 霧岸沙漠）</a></div>
      <div class="sm"><b>體制</b>埋在沙中的節狀儲體，只露出頂端</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-25　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>軸在沙下橫走，一列是同一株</span></div><div><b>2</b><span>節起稜，膨大儲水</span></div><div><b>3</b><span>露出的節肩有一圈透光窗</span></div><div><b>4</b><span>細柄頂著一顆光囊</span></div><div><b>5</b><span>越老的節越大</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-25　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>節儲綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類，濃</span></div><div><i>光囊期（開花期）</i><span>有霧的夜晚</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子；橫走的軸也會長成新株</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-25',[['分布與棲地','霧岸沙漠（ST.7）的丘間低地與沙丘坡腳，成列生長。'],
   ['形態','橫走的軸埋在沙下，每隔一段向上長出一疊節，形狀像芽。節肩的窗沒有色素，光穿過窗照到沙下的組織。稜在吸水時撐開，缺水時收攏。'],
   ['生活史','起霧時由節的表面與淺根吸水，乾季停止生長。沙丘移動時，被埋住的一端死去，另一端繼續前進。光囊在有霧的夜裡依序亮起。'],
   ['與其他物種的關係','生長在結皮的縫隙之間。結皮減少水分蒸發，窗節擋住流沙，兩者互利為推定。'],
   ['同源器官','節與節潮筍的同源，窗與節潮筍的淺斑同源。'],
   ['相關條目','<a href="#ED-05-09">ED-05-09</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-06-11">ED-06-11</a>、<a href="#ED-08-04">ED-08-04</a>']],rx([['確立','地球有植物埋在土裡，只露出透光的葉端，讓光照進地下的組織。'],['外推','節潮筍的近親進入乾旱地後，儲鹽的節改為儲水。']],'對應南非與納米比亞的窗葉植物，例如生石花。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-26 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">霧絲</div>
      <div class="meta"><i>Homichlotaenia pectinata</i></div>
      <div class="meta">Fogcomb（暫定英文名） ｜ <a class="habl" href="#ch-05">沙漠（ST.7 霧岸沙漠）</a></div>
      <div class="sm"><b>體制</b>成排的弓形長帶，背風緣裂成細絲</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-26　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>成排橫在霧來的方向上</span></div><div><b>2</b><span>帶向背風側彎成弓形</span></div><div><b>3</b><span>背風緣裂成流蘇狀細絲</span></div><div><b>4</b><span>水珠順著帶流到基部</span></div><div><b>5</b><span>從基部生長，磨損的尖端隨時脫落</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-26　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>未查到</span></div><div><i>主要色素</i><span>藻膽素類，量中等</span></div><div><i>光囊期（開花期）</i><span>未記錄光囊</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>未定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-26',[['分布與棲地','霧岸沙漠（ST.7）的迎風坡與丘頂，成排生長。'],
   ['形態','每株由基部推出數條窄帶，向背風側彎。迎風的一側厚而光滑，背風的一側裂成細絲。霧滴附在絲上，聚成水珠後往下流。'],
   ['生活史','帶全年從基部延長，尖端被風沙磨掉，長度大致不變。繁殖的時期未定。'],
   ['與其他物種的關係','滴下的水濕潤基部的沙，附近的結皮較厚。排列的方向與彩骨礁的潮篩（<a href="#ED-07-13">ED-07-13</a>）是同一個道理：攔截的面橫對著流動的方向，兩者沒有親緣關係。'],
   ['同源器官','帶與溺紗帶、伏風絲的同源。'],
   ['相關條目','<a href="#ED-05-09">ED-05-09</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-19">ED-06-19</a>']],rx([['確立','納米比沙漠的一種甲蟲以身體攔霧取水。'],['外推','帶葉綱以細絲攔霧。成排生長由風向固定推得。']],'地球的霧漠也有靠葉面攔霧取水的禾草。',['R55']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-27 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">絲旌草</div>
      <div class="meta"><i>Anemotaenia vexillaris</i></div>
      <div class="meta">Silk-pennant grass（暫定英文名） ｜ <a class="habl" href="#ch-05">冰原（ST.8 極冠冰原）</a></div>
      <div class="sm"><b>體制</b>貼近冰面的細絲叢</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-27　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>細絲叢生，順風倒向一側</span></div><div><b>2</b><span>絲的尖端有光囊</span></div><div><b>3</b><span>叢心有一顆儲存球</span></div><div><b>4</b><span>長在潮井邊與岩縫</span></div><div><b>5</b><span>絲從基部生長</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-27　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合，限夏季</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類，濃</span></div><div><i>光囊期（開花期）</i><span>極夜</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者；傳播者的種類未定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-27',[['分布與棲地','極冠冰原（ST.8）的潮井邊緣與露岩的縫隙，叢生。'],
   ['形態','數十條細絲從同一個基部長出，順風倒伏，像一面旗。叢心的儲存球一半埋在碎冰或岩屑裡。'],
   ['生活史','夏季行光合作用，把養分存進儲存球。極夜期間停止生長，只維持尖端的光囊。隔年夏季由球重新長出細絲。'],
   ['與其他物種的關係','養分來自潮井濺出的海水，常與冰燈壺（<a href="#ED-06-28">ED-06-28</a>）長在一起。'],
   ['同源器官','細絲與伏風絲的同源。儲存球由軸的基部膨大而成。'],
   ['相關條目','<a href="#ED-05-10">ED-05-10</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-06-19">ED-06-19</a>']],rx([['確立','地球的高緯植物同樣以地下的儲存器官度過冬季。'],['外推','極夜期間維持發光。環境最暗時，少量的光就能被看見。牽強程度中：冬季的傳播者種類未定。']],'地球的極地冰面上沒有維管束植物，它們只長在無冰的岩地。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-28 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">冰燈壺</div>
      <div class="meta"><i>Pitharthrum glaciale</i></div>
      <div class="meta">Ice-lantern urn（暫定英文名） ｜ <a class="habl" href="#ch-05">冰原（ST.8 極冠冰原）</a></div>
      <div class="sm"><b>體制</b>圍著潮井生長的壺形儲體</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-28　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>壺形，由五節上下疊成</span></div><div><b>2</b><span>每節腰上有一圈橢圓的透光窗</span></div><div><b>3</b><span>窗裡透出藍綠光，亮度不一</span></div><div><b>4</b><span>圍著潮井成群生長</span></div><div><b>5</b><span>基部凍在濺冰裡</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-28　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>節儲綱</span></div><div><i>營養方式</i><span>光合，限夏季</span></div><div><i>共生體</i><span>冷光體（壺內的光囊）</span></div><div><i>主要色素</i><span>藻膽素類，濃</span></div><div><i>光囊期（開花期）</i><span>極夜</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者；基部也會長出子株</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-28',[['分布與棲地','極冠冰原（ST.8）的潮井背風側，大小不一的個體聚成一群。離開潮井便少見。'],
   ['形態','壺身深青近黑，吸收日光使內部比氣溫高。窗在夏季讓光照進內部，在極夜則讓內部光囊的光透出。'],
   ['生活史','夏季由濺出的海水取得養分，存在壺裡。極夜期間靠儲備維持，窗的亮度隨儲備減少而變暗。潮井封閉後，整群逐年死去。'],
   ['與其他物種的關係','壺內養著冷光體（<a href="#ED-08-01">ED-08-01</a>）。與絲旌草（<a href="#ED-06-27">ED-06-27</a>）共用潮井的養分。'],
   ['同源器官','壺與沉壺的儲體同源，窗與窗節的同源。與沉壺列在同一屬，依儲體的外形推定。'],
   ['相關條目','<a href="#ED-05-10">ED-05-10</a>、<a href="#ED-06-05">ED-06-05</a>、<a href="#ED-06-18">ED-06-18</a>、<a href="#ED-06-25">ED-06-25</a>']],rx([['確立','深色的表面吸收較多日光。'],['外推','同一扇窗夏季進光、冬季出光。牽強程度中。'],['假設','在 −18 °C 的環境裡保持組織不結冰，推定靠體內的抗凍物質與鹽分。']],'地球的一些極地生物以抗凍蛋白防止體液結冰，沒有大型植物長在冰上。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-29 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">叉骨藻</div>
      <div class="meta"><i>Osteocladus recifalis</i></div>
      <div class="meta">Forkbone weed（暫定英文名） ｜ <a class="habl" href="#ch-05">礁（ST.9 彩骨礁）</a></div>
      <div class="sm"><b>體制</b>叢生的鈣化硬枝</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-29　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>只有二叉的軸，沒有葉</span></div><div><b>2</b><span>從基部分成三到五枝</span></div><div><b>3</b><span>每次分叉轉九十度</span></div><div><b>4</b><span>枝端與部分岔口有光囊或浮囊</span></div><div><b>5</b><span>整叢順著潮流倒向一側</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-29　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>原軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>全年，夜間最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子；斷枝也能重新附著</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-29',[['分布與棲地','彩骨礁（ST.9）的潮溝底部與礁牆腳，成叢生長。'],
   ['形態','枝有碳酸鹽沉積，硬而易斷。基部以短的附著器抓住礁面，分叉可達六級。'],
   ['生活史','斷枝被潮流帶走，落在硬底上便重新附著。溝底的彩色碎石裡常見半埋的斷枝。'],
   ['與其他物種的關係','枝叢是幼魚藏身的地方，為推定。'],
   ['同源器官','與溺影海溝的叉骨枝（<a href="#ED-06-15">ED-06-15</a>）是近親。叉骨藻保留捕光色素，行光合作用。浮囊是不再產生孢子的光囊。'],
   ['相關條目','<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-15">ED-06-15</a>']],rx([['確立','地球有枝體鈣化、二叉分枝的紅藻。'],['外推','同一個綱在淺水行光合作用，在海溝改由化能菌供養。']],'名稱裡的「藻」描述外形；它屬於光軸植物，不是藻類。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-30 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">珠簾</div>
      <div class="meta"><i>Margarotaenia catenata</i></div>
      <div class="meta">Bead-curtain ribbon（暫定英文名） ｜ <a class="habl" href="#ch-05">礁（ST.9 彩骨礁）</a></div>
      <div class="sm"><b>體制</b>靠浮囊直立的帶叢</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-30　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>帶從基部往上長，中央有粗肋</span></div><div><b>2</b><span>中肋兩側有成串浮囊</span></div><div><b>3</b><span>邊緣薄而透光，有波褶</span></div><div><b>4</b><span>尖端最老，常有缺口</span></div><div><b>5</b><span>指狀的附著器抓住礁面</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-30　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>未查到</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>未記錄光囊</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>孢子由潮流散布，為推定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-30',[['分布與棲地','彩骨礁（ST.9）的潮溝底部，數條成叢，附著在礁塊上。'],
   ['形態','帶呈水青色，高矮不一。浮囊大小不同，充滿氣體，使帶在水中直立。氣體的成分未定。'],
   ['生活史','帶全年從基部延長，老的尖端被啃食或磨掉，也有小型生物附著。強流時整叢倒向下游，平潮時豎直。'],
   ['與其他物種的關係','供小型動物啃食與附著，種類未定。'],
   ['同源器官','帶與溺紗帶（<a href="#ED-06-14">ED-06-14</a>）的同源。浮囊是不再產生孢子的光囊，與踩潮樹幼株的同源。'],
   ['相關條目','<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-13">ED-06-13</a>、<a href="#ED-06-14">ED-06-14</a>']],rx([['確立','地球的大型藻類靠充氣的囊在水中直立。'],['外推','與溺紗帶的關係。前者靠日光，後者靠化能菌。']],'對應地球的巨藻，葉片同樣由基部的生長帶延長。',['R45']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-31 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">瀑簾</div>
      <div class="meta"><i>Margarotaenia cataractae</i></div>
      <div class="meta">Cascade veil（暫定英文名） ｜ <a class="habl" href="#ch-05">溪瀑（ST.10 霧瀑谷）</a></div>
      <div class="sm"><b>體制</b>貼著瀑布垂掛的長帶</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-31　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>帶從基部往下垂，成排如簾</span></div><div><b>2</b><span>基部以指狀附著器抓住岩壁</span></div><div><b>3</b><span>帶面光滑，水貼著流過</span></div><div><b>4</b><span>尖端磨損成鬚</span></div><div><b>5</b><span>水青色，迎光的一側較深</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-31　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>未查到</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>未記錄光囊</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>孢子由水流與水霧散布，為推定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-31',[['分布與棲地','霧瀑谷（ST.10）的瀑布兩側與水霧能到的岩壁，成排垂掛。'],
   ['形態','帶窄而長，柔軟，順著水流的方向。生長帶在基部，附著器伸進岩縫。'],
   ['生活史','帶全年從基部延長，尖端被水流磨掉，長度大致不變。水量大的季節斷得較多，之後由基部補回。'],
   ['與其他物種的關係','帶與岩壁之間的空隙保持潮濕，推定有小型節肢類比棲息。'],
   ['同源器官','帶與珠簾、溺紗帶的同源。附著器與珠簾的相同，本種沒有浮囊。'],
   ['相關條目','<a href="#ED-05-12">ED-05-12</a>、<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-14">ED-06-14</a>、<a href="#ED-06-30">ED-06-30</a>']],rx([['確立','由基部生長的葉片，尖端受損後仍能延長。'],['外推','帶葉綱在急流中的優勢。與珠簾的親緣由附著器推定。']],'地球的海帶同樣由基部生長，在強流中磨損尖端。',['R45']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-32 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">泉緣星</div>
      <div class="meta"><i>Asterotaenia thermalis</i></div>
      <div class="meta">Springrim star（暫定英文名） ｜ <a class="habl" href="#ch-05">熱泉（ST.11 熱泉臺地）</a></div>
      <div class="sm"><b>體制</b>臺階縫隙裡的低矮叢</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-32　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>寬帶成叢，貼地展開</span></div><div><b>2</b><span>長在水溫 40 °C 以下的外緣</span></div><div><b>3</b><span>葉厚，表面有蠟被</span></div><div><b>4</b><span>叢心有白色小光囊</span></div><div><b>5</b><span>沿著臺階的邊緣排成線</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-32　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>帶葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類，外覆蠟被</span></div><div><i>光囊期（開花期）</i><span>全年，夜間最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-32',[['分布與棲地','熱泉臺地（ST.11）最外圈與石灰華臺階的縫隙，沿著邊緣成線生長。'],
   ['形態','寬帶由中心往外展開，比骨星（<a href="#ED-06-20">ED-06-20</a>）厚，貼著地面。蠟被擋住蒸氣中的礦物質，也使葉色偏淡。'],
   ['生活史','泉水改道時，被熱水淹到的一側枯死，另一側繼續往外長。因此植株的排列記錄了泉水過去的邊界。'],
   ['與其他物種的關係','根部接觸色環墊的外緣，由分解的墊取得氮，為推定。'],
   ['同源器官','寬帶與骨星的同源，光囊的位置相同。'],
   ['相關條目','<a href="#ED-05-13">ED-05-13</a>、<a href="#ED-06-04">ED-06-04</a>、<a href="#ED-06-20">ED-06-20</a>']],rx([['確立','地球的熱泉外緣有耐熱的植物，水溫更高處只有微生物。'],['外推','骨星的近親適應溫熱的地面；以植株的排列推知泉水的舊邊界。']],'黃石的地熱區有一種禾草，靠體內的真菌與病毒共生而耐熱。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-33 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">白枝</div>
      <div class="meta"><i>Leucocladus silvestris</i></div>
      <div class="meta">Whitebranch（暫定英文名） ｜ <a class="habl" href="#ch-05">鹼性泉（ST.12 氫泉白林）</a></div>
      <div class="sm"><b>體制</b>雪白的二叉枝，成林</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-33　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>只有二叉的軸，沒有葉</span></div><div><b>2</b><span>全株白色，沒有捕光色素</span></div><div><b>3</b><span>基部浸在鹼性泉水裡</span></div><div><b>4</b><span>枝面有碳酸鹽薄殼</span></div><div><b>5</b><span>枝端有小光囊</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-33　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>原軸綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年，夜間最亮</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-33',[['分布與棲地','氫泉白林（ST.12）的池邊與臺階上，是林子的主要種類。離開泉水便沒有。'],
   ['形態','軸一再二叉，往上伸成樹形，高度未定。基部膨大，內有培養腔，枝裡的管道把養分往上送。'],
   ['生活史','終年生長，速度由泉水的氫量決定。泉水乾涸後整株死去，留下碳酸鹽的外殼，立在原地。'],
   ['與其他物種的關係','養分由化能菌（<a href="#ED-08-02">ED-08-02</a>）供應，植株提供棲所與泉水。林下有殼衣生長，為推定。'],
   ['同源器官','與溺影海溝的叉骨枝（<a href="#ED-06-15">ED-06-15</a>）是近親，培養腔的構造相同。兩者由海溝上岸，或各自得到化能菌，尚未確定。'],
   ['相關條目','<a href="#ED-05-14">ED-05-14</a>、<a href="#ED-06-15">ED-06-15</a>、<a href="#ED-06-29">ED-06-29</a>、<a href="#ED-08-02">ED-08-02</a>']],rx([['確立','不行光合作用的植物多為白色或淡色。'],['外推','靠化能菌在陸上成林。牽強程度中：地球沒有植物靠化能菌維生。']],'地球的水晶蘭全株雪白，養分來自真菌。',['R26']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-34 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">泉盞</div>
      <div class="meta"><i>Crenocyathus candidus</i></div>
      <div class="meta">Spring chalice（暫定英文名） ｜ <a class="habl" href="#ch-05">鹼性泉（ST.12 氫泉白林）</a></div>
      <div class="sm"><b>體制</b>固定在池邊的白色盞</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-34　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>一圈白色的苞圍成淺盞</span></div><div><b>2</b><span>盞裡盛著流動的泉水</span></div><div><b>3</b><span>盞壁內側有細密的褶</span></div><div><b>4</b><span>短柄固定在臺階上</span></div><div><b>5</b><span>沒有捕光色素</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-34　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>化能共生</span></div><div><i>共生體</i><span>化能菌（盞壁的褶）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>未記錄光囊</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>未定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-34',[['分布與棲地','氫泉白林（ST.12）的淺池與臺階邊緣，水流緩慢的地方。'],
   ['形態','盞的邊緣有缺口，泉水由一側流進、另一側流出。褶增加接觸泉水的面積，化能菌住在褶裡。'],
   ['生活史','碳酸鹽逐年在盞底沉積，老的盞被填平後，由柄側長出新盞。'],
   ['與其他物種的關係','盞裡的水較靜，推定有小型動物棲息。與白枝（<a href="#ED-06-33">ED-06-33</a>）爭取同一股泉水。'],
   ['同源器官','盞與聚光盞、池盞的苞盞同源。聚光盞用來聚熱，池盞接水，本種用來讓泉水流過。'],
   ['相關條目','<a href="#ED-05-14">ED-05-14</a>、<a href="#ED-06-12">ED-06-12</a>、<a href="#ED-06-16">ED-06-16</a>、<a href="#ED-06-21">ED-06-21</a>']],rx([['外推','苞盞改為接觸泉水的表面，功能與影扇的圓片相同。牽強程度中。']],'地球熱液口的動物同樣以大面積的體表接觸流體，供體內的化能菌使用。',['R25']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-35 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">午盞</div>
      <div class="meta"><i>Mesembrocyathus litoralis</i></div>
      <div class="meta">Noon cup（暫定英文名） ｜ <a class="habl" href="#ch-05">潮灘（ST.13 正時潮原）</a></div>
      <div class="sm"><b>體制</b>貼著泥面的盞，正午張開</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-35　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>一圈寬苞，退潮時張開</span></div><div><b>2</b><span>漲潮前合攏</span></div><div><b>3</b><span>合攏時留住一點海水</span></div><div><b>4</b><span>根莖橫走，成片生長</span></div><div><b>5</b><span>苞面水青，邊緣較深</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-35　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>未查到</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>未記錄光囊</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>根莖蔓生；孢子的散布未定</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-35',[['分布與棲地','正時潮原（ST.13）的中段灘面，成片生長。'],
   ['形態','苞厚而有彈性，靠基部組織的膨壓開合。合攏時像一顆圓芽，把海水包在裡面，減少正午的失水。'],
   ['生活史','每天正午退潮時張開，照光約三小時，漲潮前合攏。開合由體內的時鐘控制，水來之前就開始動作。'],
   ['與其他物種的關係','與夜珠（<a href="#ED-06-36">ED-06-36</a>）長在同一片泥地，活動的時刻相反，為推定的分工。'],
   ['同源器官','盞與池盞、聚光盞的苞盞同源。'],
   ['相關條目','<a href="#ED-02-06">ED-02-06</a>、<a href="#ED-05-15">ED-05-15</a>、<a href="#ED-06-12">ED-06-12</a>、<a href="#ED-06-21">ED-06-21</a>']],rx([['確立','地球有許多植物依晝夜時鐘開合葉與花。'],['外推','潮時固定，同一個時鐘就能兼顧晝夜與潮汐。三小時為估計值。']],'地球的潮時每天往後延，靠晝夜時鐘無法預知潮水。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-36 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">夜珠</div>
      <div class="meta"><i>Nyctarthrum margaritiferum</i></div>
      <div class="meta">Night bead（暫定英文名） ｜ <a class="habl" href="#ch-05">潮灘（ST.13 正時潮原）</a></div>
      <div class="sm"><b>體制</b>半埋在泥裡的成串圓節</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-36　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>圓節相連，像一串珠</span></div><div><b>2</b><span>大半埋在泥裡，露出節頂</span></div><div><b>3</b><span>節頂有透光窗</span></div><div><b>4</b><span>午夜退潮時發出藍綠光</span></div><div><b>5</b><span>同一串由一端往另一端亮起</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-36　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>節儲綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（節內的光囊）</span></div><div><i>主要色素</i><span>藻膽素類</span></div><div><i>光囊期（開花期）</i><span>全年，午夜退潮時</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子；脫落的節也能長成新株</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-36',[['分布與棲地','正時潮原（ST.13）的中段到外側灘面，散布在午盞之間。'],
   ['形態','圓節儲存養分與水。窗在白天讓光照進節內，在夜裡讓光囊的光透出。'],
   ['生活史','白天在淺水下行光合作用。午夜退潮時節頂露出水面，光囊亮起，漲潮後熄滅。孢子在露出的時候才放出。'],
   ['與其他物種的關係','傳播者推定是夜裡到灘面進食的節肢類比，種類未定。與午盞（<a href="#ED-06-35">ED-06-35</a>）共用灘面。'],
   ['同源器官','節與節潮筍（<a href="#ED-06-11">ED-06-11</a>）的同源，窗與窗節、冰燈壺的同源。'],
   ['相關條目','<a href="#ED-05-15">ED-05-15</a>、<a href="#ED-06-11">ED-06-11</a>、<a href="#ED-06-25">ED-06-25</a>、<a href="#ED-06-28">ED-06-28</a>']],rx([['確立','有些發光真菌只在夜間發光，由晝夜時鐘控制。'],['外推','發光的時刻同時配合晝夜與潮汐。']],'地球的潮間帶動物有潮汐時鐘，沒有已知的植物在退潮時發光。',['R21']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-37 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">刺葉樹</div>
      <div class="meta"><i>Acanthodendron hiemale</i></div>
      <div class="meta">Spineleaf tree（暫定英文名） ｜ <a class="habl" href="#ch-05">寒帶森林（ST.14 霜刺林）</a></div>
      <div class="sm"><b>體制</b>窄錐形的常綠樹</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-37　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>葉縮成短刺，密生</span></div><div><b>2</b><span>樹形窄錐，枝略下垂</span></div><div><b>3</b><span>葉面有厚蠟被</span></div><div><b>4</b><span>葉色深青，終年不落</span></div><div><b>5</b><span>光囊藏在枝的下側</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-37　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類，濃</span></div><div><i>光囊期（開花期）</i><span>夏末到初冬</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-37',[['分布與棲地','霜刺林（ST.14）的主要樹種，成片生長。'],
   ['形態','主幹直，側枝一層層往下斜，枝端捲曲，與突冠樹（<a href="#ED-06-24">ED-06-24</a>）相同。小葉捲成短刺，切面近圓，表面積小。積雪超過枝的承重時順著枝滑落。'],
   ['生活史','夏季生長，冬季停止光合作用，但保留葉與色素，日照回升後立刻恢復。樹齡未定。'],
   ['與其他物種的關係','厚層的落枝由絲菌類比緩慢分解。樹冠下的無雪處是 Boreal ssp. 避風的地方，為推定。'],
   ['同源器官','刺葉與垂燈樹（<a href="#ED-06-10">ED-06-10</a>）的小葉同源。光珠絲在本種縮短，只剩貼著枝的光囊。'],
   ['相關條目','<a href="#ED-05-16">ED-05-16</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-24">ED-06-24</a>、<a href="#ED-06-38">ED-06-38</a>']],rx([['確立','葉小、有蠟被的樹在寒冷地區失水較少。'],['外推','木軸綱的小葉縮成刺，樹形變窄。']],'外形與地球的針葉樹相似，兩者沒有親緣關係，是趨同。',[]))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-38 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">換葉樹</div>
      <div class="meta"><i>Ameibodendron autumnale</i></div>
      <div class="meta">Turnleaf tree（暫定英文名） ｜ <a class="habl" href="#ch-05">溫帶森林（ST.15 褪青林）</a></div>
      <div class="sm"><b>體制</b>秋季變色落葉的闊冠喬木</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-38　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>樹冠寬圓，分枝密</span></div><div><b>2</b><span>小葉薄，沒有蠟被</span></div><div><b>3</b><span>春夏水青，秋季黃綠到橙黃</span></div><div><b>4</b><span>冬季無葉，枝端留著光囊</span></div><div><b>5</b><span>葉柄基部有脫落的斷面</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-38　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>木軸綱</span></div><div><i>營養方式</i><span>光合，限春到秋</span></div><div><i>共生體</i><span>冷光體（光囊）</span></div><div><i>主要色素</i><span>藻膽素類；秋季分解</span></div><div><i>光囊期（開花期）</i><span>落葉後到初春</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-38',[['分布與棲地','褪青林（ST.15）的主要樹種。同一片林子的個體變色有先後。'],
   ['形態','小葉薄而大量，春季一次長齊。葉柄基部有一層細胞，秋末斷開。'],
   ['生活史','秋季日照變短時，葉裡的藻膽素類先分解，氮收回枝幹，露出類胡蘿蔔素的黃與橙，之後落葉。冬季無葉時光囊最容易被看見，散布多在這段時間。'],
   ['與其他物種的關係','落葉養著地面的節肢類比與絲菌類比，間接供養 Verdant ssp.，見 <a href="#ED-07-07">ED-07-07</a>。'],
   ['同源器官','小葉、光囊與垂燈樹、突冠樹的同源。'],
   ['相關條目','<a href="#ED-05-17">ED-05-17</a>、<a href="#ED-06-04">ED-06-04</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-24">ED-06-24</a>']],rx([['確立','地球的落葉樹在落葉前把葉中的氮收回枝幹。'],['外推','藻膽素類分解後的顏色順序。冬季散布孢子由無葉時的能見度推得。']],'地球的藍綠菌缺氮時也會分解藻膽素類，由藍綠轉為黃綠。',['R19','R72']))}
  <div class="mos">
    <div class="kb s5">
      <div class="id">ED-06-39 ｜ B 推論 ｜ <span class="draft">草案</span></div>
      <div class="big-t">響燈</div>
      <div class="meta"><i>Lychnocyathus resonans</i></div>
      <div class="meta">Sounding lamp（暫定英文名） ｜ <a class="habl" href="#ch-05">洞窟（ST.17 響燈洞窟）</a></div>
      <div class="sm"><b>體制</b>附生在岩壁的垂燈</div>
    </div>
    <div class="wb s7"><div class="bh"><span>■ ED-06-39　五種性狀</span></div>
      <div class="five"><div><b>1</b><span>一圈白色的苞貼著岩壁</span></div><div><b>2</b><span>細柄垂著一顆光囊</span></div><div><b>3</b><span>受震動才發光，隨即熄滅</span></div><div><b>4</b><span>成群附生，間隔均勻</span></div><div><b>5</b><span>沒有捕光色素</span></div></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="bh"><span>■ ED-06-39　檔案欄位</span><span class="draft">草案</span></div>
      <div class="qg"><div><i>類群</i><span>盞葉綱</span></div><div><i>營養方式</i><span>化能共生，另由動物殘渣取得氮與磷</span></div><div><i>共生體</i><span>化能菌（培養腔）、冷光體（光囊）</span></div><div><i>主要色素</i><span>無</span></div><div><i>光囊期（開花期）</i><span>全年（沒有晝夜），受震動時</span></div><div><i>毒性</i><em class="tg">未查到</em></div><div><i>繁殖方式</i><span>光囊引來傳播者帶走孢子</span></div><div><i>可否食用</i><em class="tg">不可</em></div></div></div>
  </div>
  ${art('ED-06-39',[['分布與棲地','響燈洞窟（ST.17）的岩壁與洞頂，近地下河處最多。'],
   ['形態','苞貼著岩壁，接住滲出的水。柄細而有彈性，聲音或氣流使光囊晃動，光囊隨即發光數秒。'],
   ['生活史','沒有季節。發光消耗大，連續受震動時亮度逐次降低，靜置後恢復。壽命未定。'],
   ['與其他物種的關係','化能菌（<a href="#ED-08-02">ED-08-02</a>）由滲水取得硫化物，供應養分。被光引來的小動物留下殘渣，補充氮與磷。'],
   ['同源器官','苞與聚光盞、池盞的苞盞同源。與溺影海溝的釣燈（<a href="#ED-06-17">ED-06-17</a>）是近親，兩者都以一根柄懸著光囊。'],
   ['相關條目','<a href="#ED-05-19">ED-05-19</a>、<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-06-17">ED-06-17</a>、<a href="#ED-08-02">ED-08-02</a>']],rx([['確立','地球的渦鞭毛藻受到擾動便發光。'],['外推','光囊由震動觸發，以及由化能菌供應養分。牽強程度中。']],'紐西蘭洞穴裡的一種發光昆蟲幼蟲，也用光引來小蟲。',['R73']))}`,
 '07':`<div class="ttl"><h2><span class="w">species//</span><wbr><span class="w">file</span></h2><div class="rt"><b>動物相與可馴化生物：瑟瓦蓬蓬 Serval Puff</b><span>ED-07</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>學名</i><b><i style="font:inherit;font-style:italic;color:inherit;letter-spacing:0">Aeluropteryx serval</i></b></div>
    <div><i>中文名</i><b>瑟瓦蓬蓬</b></div>
    <div><i>性別決定</i><b>XY（基因庫）</b></div>
    <div><i>亞種</i><b>3＋指名亞種</b></div>
    <div><i>條目</i><b>ED-07-01…14</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="pls">
      <div><div class="pfig"><figure><img data-es="img/parts/近翅-4-pale.png" alt="羽翼・近側" loading="lazy"><figcaption><b>A</b><span>羽翼・近側</span><i>Wbm +</i></figcaption></figure><figure><img data-es="img/parts/圖層-17-pale.png" alt="羽翼・近側（覆羽較厚）" loading="lazy"><figcaption><b>B</b><span>羽翼・近側（覆羽較厚）</span><i>Wbm +</i></figcaption></figure><figure><img data-es="img/parts/圖層-19-pale.png" alt="羽翼・遠側" loading="lazy"><figcaption><b>C</b><span>羽翼・遠側</span><i>Wbm +</i></figcaption></figure></div><div class="cap2">圖版 07-1 ｜ 翼（羽質，展開）　<em>已去個體色</em></div></div>
      <div><div class="pfig"><figure><img data-es="img/parts/近翅-2-pale.png" alt="薄膜翼：前後兩片" loading="lazy"><figcaption><b>A</b><span>薄膜翼：前後兩片</span><i>Wbm Mb</i></figcaption></figure><figure><img data-es="img/parts/近翅-3-pale.png" alt="薄膜翼：翅脈成列的型態" loading="lazy"><figcaption><b>B</b><span>薄膜翼：翅脈成列的型態</span><i>Wbm Mb</i></figcaption></figure><figure><img data-es="img/parts/近翅-pale.png" alt="標準翼（收合）" loading="lazy"><figcaption><b>C</b><span>標準翼（收合）</span><i>姿勢模板</i></figcaption></figure></div><div class="cap2">圖版 07-2 ｜ 翼（結構）　<em>已去個體色</em></div></div>
      <div><div class="pfig"><figure><img data-es="img/parts/尾巴-2-pale.png" alt="蓬尾輪廓" loading="lazy"><figcaption><b>A</b><span>蓬尾輪廓</span><i>Tsh +</i></figcaption></figure><figure><img data-es="img/parts/圖層-18-pale.png" alt="捲蓬尾毛質" loading="lazy"><figcaption><b>B</b><span>捲蓬尾毛質</span><i>Tcu Cf</i></figcaption></figure><figure><img data-es="img/parts/尾巴-3-pale.png" alt="葉芽尾＋薔薇刺尾" loading="lazy"><figcaption><b>C</b><span>葉芽尾＋薔薇刺尾</span><i>Tfr Ge・Tsp Ac</i></figcaption></figure></div><div class="cap2">圖版 07-3 ｜ 尾型　<em>已去個體色</em></div></div>
    </div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="kb s4">
      <div class="arrows">►►►</div>
      <div class="id">ED-07-01 ｜ A 實測</div>
      <h3>發現與登錄</h3>
      <p>由<b>星盟探勘小隊</b>於 Algarance 星域邊境的生態圈發現，由 <b>Algarance 生物改良及育種中心</b>建立遺傳登錄與人工養殖系統。</p>
    </div>
    <div class="wb s8"><div class="id">■ ED-07-02　A 實測</div><h3>俗名與學名的由來</h3>
      <p>Serval 取自地球的藪貓：兩者都有大而靈敏的耳廓、修長的四肢與輕盈的躍動姿態。Puff 指受驚或愉悅時，被毛與胸鬃瞬間蓬起如絨球。兩者的體型也相近：成體肩高約 54–62 公分，體重約 7–18 公斤。相似只在外形，瑟瓦蓬蓬與藪貓沒有親緣關係。</p>
      <p>學名 <i>Aeluropteryx serval</i>：屬名取自希臘文的貓（ailouros）與翼（pteryx），種小名取自藪貓。同樣只指外形。</p>
      ${rx([['外推','與藪貓相似是趨同，見 <a href="#ED-07-11">ED-07-11</a>。']],'藪貓是非洲的貓科動物，以大耳定位獵物，長腿適合跳躍撲擊。',[])}</div>
  </div>
  <div class="mos">
    <div class="wb s8"><div class="id">■ ED-07-03　A 實測；發光的起源為 B 推論</div><h3>生理構造與基因多樣性</h3>
      <p>瑟瓦蓬蓬的體色（水青系、綠系與隱性變異）、斑紋、發光與特殊器官依孟德爾遺傳，變異豐富。各棲息地的選汰不同，各族群常見的等位也不同。發光的有無另依母系遺傳（<a href="#ED-07-06">ED-07-06</a>）。</p>
      <ul>
        <li><b>雙翼構造</b>：翼由鰭條支撐。薄膜翼的翼膜裸露、半透明，翅脈即鰭條，部分個體呈葉脈狀紋理或膜質光澤。羽翼覆有細密絨羽，用於低空滑翔與保溫。</li>
        <li><b>特化尾型</b>：尾部在滑翔、跳躍與移動時維持平衡，水生個體也用於游泳。部分尾型擬態植物，或為適應極端環境的變異。</li>
        <li><b>生物發光</b>：體內帶有冷光體的個體，在昏暗環境或情緒波動時，紋路與光帶發出柔和冷光。亮度由自身的基因調節。推定最初用於密林與極夜中的同類遠距通訊。</li>
      </ul>
      ${rx([['假設','性狀依孟德爾遺傳，與地球的有性生殖生物相同。'],['外推','翼的構造見 <a href="#ED-07-10">ED-07-10</a>，發光見 <a href="#ED-07-06">ED-07-06</a>。']],'地球的二倍體有性生殖生物，多數單基因性狀依孟德爾遺傳。',[])}</div>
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
      <div class="sp"><div class="cd">＋</div><div class="nm">指名亞種（模式型）</div><div class="ln">溫帶。各基因座皆為野生型；基因庫沒有另立亞種，見 <a href="#ED-07-08" style="color:inherit">ED-07-08</a>。</div></div>
      <div class="sp"><div class="cd">BR</div><div class="nm">Boreal ssp.</div><div class="ln">棲息於霜刺林與垂園冰棚周邊的亞種，偏好寒冷的陸域環境。…</div></div>
      <div class="sp"><div class="cd">VR</div><div class="nm">Verdant ssp.</div><div class="ln">分布於熱帶到溫帶的山區與森林，與植物季節性共生，可以進行光合作用。…</div></div>
      <div class="sp"><div class="cd">TV</div><div class="nm">Tidal Veil ssp.</div><div class="ln">熱帶海域的亞種，水生，常帶生物螢光。…</div></div>
    </div>
    <div class="wb s7"><div class="id">■ ED-07-04　A 實測</div><h3>人工養殖與繁衍特性</h3>
      <ul>
        <li><b>伴侶生物</b>：登錄個體為育種中心歷代選育的後代，性情穩定、好奇心強、親近人。偏好有熟悉氣味的養殖艙，對服飾、頸飾與小配件沒有排斥反應。</li>
        <li><b>配種次數</b>：每隻登錄個體設有固定的剩餘配種次數，初始 P 世代為 3 次，用於避免少數個體的後代占比過高、維持基因庫的多樣性。${TERMS.owner}可用實驗室的配種計算，依親代基因推演子代，培育兼具兩種變異的個體。</li>
      </ul>
      ${rx([['確立','馴化是族群經過多代選育的改變，會連帶改變性情、毛色與臉型。']],'地球馴化的哺乳類有一組共同的變化：性情溫馴、毛色改變、臉變短、耳與尾的形狀改變。',['R37'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-07-05　B 推論 <span class="draft">草案</span></div><h3>體色與植被</h3>
      <p>體色基因座以綠系、水青系與藍系為主，與植被的藍綠色調相近（<a href="#ED-06-04">ED-06-04</a>），推定是偽裝受到選汰的結果。</p>
      <p>各亞種的主要體色也與分布區相符：Boreal ssp. 偏灰白，對應雪地；Tidal Veil ssp. 偏藍紫，對應水面與霧氣。</p>
      ${rx([['外推','體色由植被與環境的顏色推得。']],'地球寒帶的動物有不少在冬季換上白毛，與雪地同色。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-07-06　A 遺傳方式；B 成因 <span class="draft">草案</span></div><h3>發光的母系遺傳</h3>
      <p>生物發光（Bl）只由母親傳給子代。除了突變，子代的發光型與母親相同，與父親無關。</p>
      <p>發光來自皮膚光帶細胞內的冷光體（<a href="#ED-08-01">ED-08-01</a>）。這一支冷光體不能獨立生活，只隨卵的細胞質進入子代。「夜光」與「閃爍夜光」是兩個品系，「不發光」是體內沒有冷光體。發光的強度由宿主自身的基因調節，依孟德爾遺傳。</p>
      <p>光點沿體側、尾與翼前緣成列，推定沿著祖先的側線分布。夜晚長達 13 小時，林下昏暗，極圈內另有極夜，能以光通訊的個體可能較容易留下後代。</p>
      ${rx([['確立','有些動物的共生菌隨卵傳給子代。'],['外推','發光的共生菌隨卵傳遞，以及光點沿側線分布。牽強程度中。']],'蚜蟲的共生菌隨卵傳遞，但不發光。深海鮟鱇的發光細菌每一代從環境取得。發光細菌隨卵傳遞在地球沒有確證的例子，只有火體蟲被推論可能如此。',['R38','R47'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-07-07　B 推論 <span class="draft">草案</span></div><h3>食性與光合共生</h3>
      <p>Verdant ssp. 伏擊小型的節肢類比，也舔食含糖樹液。樹液來自哪一種植物未證實。</p>
      <p>Boreal ssp. 捕食在雪下活動的小型節肢類比，以大耳聽出位置再撲擊。Tidal Veil ssp. 捕食小型的水生六鰭類，也吃小型的濾食動物。兩者都是由棲息地與體型推定，沒有實測。</p>
      <p>Verdant ssp. 的毛被與皮膚細胞內住著光合共生體（<a href="#ED-08-03">ED-08-03</a>），體表因此出現苔蘚狀的披覆或葉脈狀的綠紋。共生體每年雨季從環境取得，旱季減少。能不能接納由宿主自身的基因決定（基因庫 Chl），依孟德爾遺傳。</p>
      <p>光合作用最多補充基礎代謝的兩成，而且只在白天，個體仍須進食。</p>
      ${rx([['確立','地球的動物有毛被與細胞內的共生藻。'],['外推','兩種共生方式見於同一個亞種，以及補充能量的比例。牽強程度低到中。'],['外推','Boreal ssp. 與 Tidal Veil ssp. 的食性。以約 10 公斤的體型只吃小型節肢類比，需要獵物數量很多，牽強程度中。']],'藪貓靠聽覺找出草叢下的獵物再跳起撲擊。土狼體重約 10 公斤，幾乎只吃白蟻。樹懶的毛有溝槽，裡面長著綠藻。斑點鈍口螈的胚胎細胞內有綠藻，幼體長大後減少。',['R27','R29'])}</div>
    <div class="wb s6"><div class="id">■ ED-07-08　B 推論 <span class="draft">草案</span></div><h3>亞種的分布與來歷</h3>
      <p>三個亞種的分布不同：Boreal ssp. 對應雪嚎稜線（ST.1）與霜刺林（ST.14），為推定；Verdant ssp. 分布於熱帶到溫帶的山區與森林，目前對應的測站是綠幕林冠（ST.2）、赤道低地林（ST.6）與褪青林（ST.15）；Tidal Veil ssp. 推定對應紗潮淺灘（ST.3）。Tidal Veil ssp. 也出現在霧林與溪瀑，對應的測站是霧瀑谷（ST.10）；高山湖泊與正時潮原（ST.13）也可能有，彩骨礁（ST.9）推定是牠進食的地方。Verdant ssp. 也可能出現在霧瀑谷。Boreal ssp. 也可能到極冠冰原（ST.8）的冰緣與垂園冰棚（ST.16）的冰面。鯨骨丘陵、溺影海溝、霧岸沙漠、熱泉臺地、氫泉白林與響燈洞窟目前沒有對應的亞種。</p>
      <p>模式型為指名亞種：羽翼、蓬尾、沒有斑紋。推定是祖先族群留在溫帶原分布區的後代，原分布區可能是褪青林（ST.15）一類的森林。約 80–30 萬年前的冰期把廣布的祖先族群隔開，三個亞種由此分出。</p>
      <p>三名法的學名：指名亞種為 <i>A. serval serval</i>，Boreal ssp. 為 <i>A. serval borealis</i>，Verdant ssp. 為 <i>A. serval viridis</i>，Tidal Veil ssp. 為 <i>A. serval nebulosa</i>。</p>
      <p>亞種的差異集中在少數效果很大的基因座，其餘基因組幾乎相同，所以外形差別大，仍能互相配種、後代可育。Tidal Veil ssp. 的水生生活是回到祖先的方式，鰭膜與紗鰭尾是重新放大的鰭。</p>
      ${rx([['確立','能互相交配、後代可育的族群屬於同一個生物種。少數基因就能造成很大的外形差別。'],['假設','隔離的年代，以及模式型為指名亞種。'],['外推','三個亞種的來歷。']],'三刺魚進入淡水後骨板大減，主要由一個基因決定。流蘇鷸的三種雄鳥外形差別很大，由一段倒位的染色體決定。',['R35','R36'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-07-09　B 推論 <span class="draft">草案</span></div><h3>六鰭類</h3>
      <p>本星的脊索類比動物，祖先有三對偶鰭：腹側兩對、背側一對。上岸的一支，腹側兩對變成腿，背側一對先用於展示與散熱，後來用於滑翔。瑟瓦蓬蓬因此有四條腿，另有一對翼。</p>
      <p>留在海裡的各支仍保有鰭，見 <a href="#ED-07-12">ED-07-12</a>。</p>
      ${rx([['確立','偶鰭有幾對是演化的歷史造成的，不是物理上的限制。'],['假設','祖先有三對偶鰭。'],['外推','背側的一對由鰭變成翼。牽強程度中。']],'地球的脊椎動物最多兩對附肢，鳥與蝙蝠的翼都由前肢變成。泥盆紀的一種無頜魚有成對的臀鰭，卻沒有胸鰭與腹鰭。二疊紀的一種爬行動物體側有一對滑翔翼，與四肢無關。',['R30','R31'])}</div>
    <div class="wb s6"><div class="id">■ ED-07-10　B 推論 <span class="draft">草案</span></div><h3>薄膜翼與羽翼</h3>
      <p>兩種翼是同一個器官，骨架都是鰭條。薄膜翼是原始的狀態，鰭條之間張著膜，分前後兩片，各有主鰭條。羽翼在鰭條上再長出羽狀的絲被。鰭條的基部有關節，翼可以收攏。</p>
      <p>羽質是野生型，薄膜是顯性（基因庫 Wbm）：該等位抑制翼上的羽被，露出底下的膜。葉片等型態是膜的增厚與邊緣的變形。</p>
      <p>翼用於滑翔，沒有拍翅飛行的記錄。以體重 10 公斤估算，需要約 1 平方公尺的升力面：兩片翼各約 85×45 公分，其餘由軀幹與尾分擔。翼長與體長相當。這個體重在滑翔動物中偏重，所以只適合由高處往下的短距離低空滑翔。翼面積沒有實測。</p>
      ${rx([['確立','少數基因的調控就能改變皮膚附屬物的種類，或讓一整區不長羽毛。'],['外推','兩種翼的關係與滑翔所需的翼面。牽強程度中。'],['假設','體重 10 公斤，取藪貓的中間值。']],'雞胚短暫加強一種發育訊號，腳上的鱗片就永久變成羽毛。裸頸雞的頸部不長羽毛，由一個基因的調控突變造成。',['R33','R34'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-07-11　B 推論 <span class="draft">草案</span></div><h3>與地球哺乳類的相似</h3>
      <p>大耳、長腿與蓬鬆的被毛各有功能：定位聲音、跳躍撲擊、保溫。功能相同的構造可以在沒有親緣關係的生物身上各自出現。登錄個體又經過歷代選育，外形不代表野生型。</p>
      <p>以上仍不足以解釋臉部相似的程度，原因未定。這一點不列為異常現象。</p>
      ${rx([['確立','馴化會連帶改變哺乳類的毛色、臉型、耳與尾。'],['外推','相似來自趨同與選育。這是全部設定裡最牽強的一條。']],'絲狀的保溫被覆在地球上至少出現兩次：哺乳類的毛，以及恐龍與鳥的羽。翼龍的絲狀體是否與羽同源，還沒有定論。',['R37','R48'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-07-12　B 推論 <span class="draft">草案</span></div><h3>動物一覽</h3>
      <div class="tw"><table class="ntb"><thead><tr><th>動物</th><th>體制</th><th>被覆</th><th>食性</th><th>共生體</th><th>遺傳特徵</th><th>分布與關係</th></tr></thead><tbody><tr><td style="white-space:nowrap">瑟瓦蓬蓬</td><td>六鰭類；四條腿、一對翼</td><td>絲狀被毛；翼為膜或羽</td><td>依亞種：Verdant 食節肢類比與樹液；Boreal 食雪下的節肢類比；Tidal Veil 食小型水生六鰭類與濾食動物</td><td>冷光體、光合共生體</td><td>二倍體、XY；發光為母系遺傳</td><td><a href="#ED-05-01">ED-05-01</a>、<a href="#ED-05-02">ED-05-02</a>、<a href="#ED-05-03">ED-05-03</a></td></tr><tr><td style="white-space:nowrap">節肢類比</td><td>體外有分節的硬殼</td><td>硬殼</td><td>未定</td><td>未定</td><td>未定</td><td>Verdant ssp. 與 Boreal ssp. 的獵物；推定是光囊的傳播者，見 <a href="#ED-06-02">ED-06-02</a></td></tr><tr><td style="white-space:nowrap">巨肋獸（暫名）</td><td>六鰭類；海生，軀幹直徑推定 6–8 公尺</td><td>未定</td><td>未定</td><td>未定</td><td>未定</td><td>只有骸骨，見 <a href="#ED-05-05">ED-05-05</a></td></tr><tr><td style="white-space:nowrap">海溝魚群</td><td>六鰭類；海生，白色</td><td>未定</td><td>未定</td><td>未定</td><td>未定</td><td>溺影海溝，見 <a href="#ED-05-06">ED-05-06</a></td></tr><tr><td style="white-space:nowrap">礁區魚群</td><td>六鰭類；海生，小型</td><td>未定</td><td>未定</td><td>未定</td><td>未定</td><td>彩骨礁，成群，見 <a href="#ED-05-11">ED-05-11</a></td></tr><tr><td style="white-space:nowrap">樹冠滑翔類（暫名）</td><td>六鰭類；每側三片鰭，鰭間連著薄膜，尾細長</td><td>薄膜半透明，其餘未定</td><td>未定</td><td>未定</td><td>未定</td><td>赤道低地林的樹冠上空，見 <a href="#ED-05-08">ED-05-08</a>。上岸的經過未定</td></tr><tr><td style="white-space:nowrap">造礁類（潮篩、螺階）</td><td>固著的群體動物，有碳酸鹽骨骼</td><td>軟組織覆在骨骼上</td><td>濾食，兼行光合共生</td><td>光合共生體；部分有冷光體</td><td>未定</td><td>彩骨礁，見 <a href="#ED-07-13">ED-07-13</a></td></tr><tr><td style="white-space:nowrap">冰垂類（暫名）</td><td>固著的單體動物，由冰底往下垂</td><td>半透明的軟組織</td><td>濾食</td><td>部分有冷光體</td><td>未定</td><td>垂園冰棚，見 <a href="#ED-07-14">ED-07-14</a></td></tr></tbody></table></div>
      ${rx([['確立','地球動物的性別決定方式種類繁多，XY 是其中一種。'],['假設','各類動物的存在與體制。'],['外推','巨肋獸的體型，由肋骨高約 5 公尺推得。']],'推定的軀幹直徑超過藍鯨，這樣的體型只有在水裡才撐得住。',['R32'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-07-13　B 推論 <span class="draft">草案</span></div><h3>造礁類</h3>
      <p>固著在硬底上的群體動物，分泌碳酸鹽骨骼，一代代疊成礁。體內有光合共生體（<a href="#ED-08-03">ED-08-03</a>），同時濾食水中的浮游生物。沒有鰭、足或分節的外殼，與脊索類比、節肢類比都沒有近緣關係。</p>
      <p>已知兩型，都是暫名。<b>潮篩</b>（<i>Rheethmus transversus</i>，暫定英文名 Tide sieve）是一排直立的齒，齒間張著細絲濾膜；潮流只沿一個方向來回，所以全部橫對著潮流、彼此平行。<b>螺階</b>（<i>Helicobathmus obliquus</i>，暫定英文名 Helix stair）是一根柱子，外側繞著斜盤往上轉；盤面錯開，上層不會完全遮住下層的光。</p>
      <p>體色有粉、紫、藍、黃幾型，來自自製的色素蛋白，推定用來減輕強光的傷害。兩型依外形暫列為不同的屬，是否其實是同一種的不同形態，尚未確定。</p>
      ${rx([['確立','地球的珊瑚有光合共生體與自製的色素蛋白；許多濾食的群體橫對著水流生長。'],['外推','兩型的外形，由固定的潮流方向與水中的光推得。'],['假設','造礁類的存在、分類與顏色型的數量。']],'對應地球的造礁珊瑚與柳珊瑚，兩邊沒有親緣關係。',['R59','R60'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-07-14　B 推論 <span class="draft">草案</span></div><h3>冰垂類</h3>
      <p>固著在冰棚底面的動物（Ice pendants，暫定英文名）。身體的一端埋進冰裡，另一端往下垂，末端有一圈細長的觸手，濾食水中的顆粒。個體半透明，長度由數公分到數十公分，為推定。</p>
      <p>冰的底面會融化也會結冰，固著的位置因此不斷改變。推定牠們能慢慢鑽進新結的冰，或在冰融時鬆開，隨水流換到別處。</p>
      <p>沒有碳酸鹽骨骼，與造礁類（<a href="#ED-07-13">ED-07-13</a>）的親緣關係未定。部分個體有冷光體，冬季在冰下發出藍綠光。</p>
      ${rx([['確立','地球有海葵把身體埋進南極冰棚的底面，觸手垂在水裡。'],['外推','鑽進冰裡與更換位置的方式。'],['假設','冰垂類的存在與分類。']],'地球那種海葵如何鑽進冰裡，目前也還不清楚。',['R69'])}</div>
  </div>
  <div class="mos"><div class="slot s12"><b>預告物種（未公開）</b><p>後台可編輯：代稱、${TERMS.sil}或遮罩圖、一句預告、預計公開時間、公開後連到完整檔案。</p></div></div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span><a href="#">↗ 遺傳登錄 配種計算</a></div></div>`,
 '08':`<div class="ttl"><h2><span class="w">symbiont//</span><wbr><span class="w">index</span></h2><div class="rt"><b>共生體</b><span>ED-08</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>共生體</i><b>4 類</b></div>
    <div><i>宿主</i><b>光軸植物、絲菌、瑟瓦蓬蓬、造礁類</b></div>
    <div><i>條目</i><b>ED-08-01…05</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  ${rxNote}
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-08-01　A 光譜實測；B 共生關係 <span class="draft">草案</span></div><h3>冷光體</h3>
      <p>會發藍綠色冷光的細菌類比，住在宿主體內。宿主供應養分與棲所，冷光體供應光。主星的光偏紅，環境中藍綠光最少，冷光因此容易看見。</p>
      <p>已知兩支。自由生活的一支住在植物的光囊裡（<a href="#ED-06-02">ED-06-02</a>），每一代從環境取得。專性的一支住在瑟瓦蓬蓬皮膚光帶的細胞內，已不能獨立生活，只隨卵傳給子代，所以發光與否跟著母親（<a href="#ED-07-06">ED-07-06</a>）。</p>
      <p>瑟瓦蓬蓬的「夜光」與「閃爍夜光」是冷光體的兩個品系，「不發光」是體內沒有冷光體。發光的強度由宿主自身的基因調節。</p>
      ${rx([['確立','動物體內養發光細菌、細菌隨卵傳給子代，在地球上各有實例。'],['外推','兩支冷光體的分化，以及專性的一支隨卵傳遞。牽強程度中。']],'深海鮟鱇體內的發光細菌基因組已大幅縮減，仍是每一代從環境取得。發光細菌隨卵傳遞在地球沒有確證的例子，只有火體蟲被推論可能如此。蚜蟲的共生菌則確定隨卵傳遞，但不發光。有些真菌只在夜間發光並引來昆蟲。',['R21','R38','R47'])}</div>
    <div class="wb s6"><div class="id">■ ED-08-02　B 推論 <span class="draft">草案</span></div><h3>化能菌</h3>
      <p>以氫、甲烷或硫化物為能源的細菌類比，不需要日光。</p>
      <p>溺影海溝的五種光軸植物體內養著化能菌，由它供應養分：溺紗帶（<a href="#ED-06-14">ED-06-14</a>）、叉骨枝（<a href="#ED-06-15">ED-06-15</a>）、影扇（<a href="#ED-06-16">ED-06-16</a>）、釣燈（<a href="#ED-06-17">ED-06-17</a>）、沉壺（<a href="#ED-06-18">ED-06-18</a>）。能量來自溝壁熱液區滲出的氫與甲烷，見 <a href="#ED-03-04">ED-03-04</a>。</p>
      <p>這五種不行光合作用，也不製造捕光色素，所以由白到淡藍。養化能菌的培養腔原本用來養冷光體。</p>
      <p>陸上另有三種：氫泉白林的白枝（<a href="#ED-06-33">ED-06-33</a>）與泉盞（<a href="#ED-06-34">ED-06-34</a>），能量來自鹼性泉水中的氫，見 <a href="#ED-05-14">ED-05-14</a>；響燈洞窟的響燈（<a href="#ED-06-39">ED-06-39</a>），能量來自滲水中的硫化物，見 <a href="#ED-05-19">ED-05-19</a>。三種都沒有捕光色素。</p>
      ${rx([['確立','地球的深海熱液生態系不靠日光，化能菌與動物的共生在許多動物門各自演化出來。'],['外推','光軸植物改養化能菌。牽強程度中。']],'地球上靠化能菌供養的宿主是動物，沒有已知的植物靠它維生。放棄光合作用的植物則有約 580 種，例如全株雪白的水晶蘭，養分來自真菌。',['R25','R26'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-08-03　B 推論 <span class="draft">草案</span></div><h3>光合共生體</h3>
      <p>單細胞的光合生物，是光軸植物的近親。住在瑟瓦蓬蓬 Verdant ssp. 的毛被與皮膚的細胞內，體表因此出現苔蘚狀的披覆或葉脈狀的綠紋。</p>
      <p>每年雨季從環境取得，旱季減少。能不能接納由宿主自身的基因決定（基因庫 Chl），依孟德爾遺傳。</p>
      <p>光合作用最多補充基礎代謝的兩成，個體仍須進食，見 <a href="#ED-07-07">ED-07-07</a>。</p>
      <p>彩骨礁的造礁類（<a href="#ED-07-13">ED-07-13</a>）體內也有光合共生體，推定是另一支，全年都在，是宿主主要的能量來源。</p>
      ${rx([['確立','地球的動物有毛被與細胞內的共生藻。'],['外推','共生體的來源、季節變化，以及補充能量的比例：以體重 10 公斤估算，基礎代謝約 19 瓦，光合作用最多約 3.8 瓦。']],'樹懶的毛有溝槽，裡面長著綠藻。斑點鈍口螈的胚胎細胞內有綠藻，幼體長大後減少。',['R27','R29'])}</div>
    <div class="wb s6"><div class="id">■ ED-08-04　B 推論 <span class="draft">草案</span></div><h3>殼衣</h3>
      <p>絲菌與單細胞光合生物組成的複合體，呈殼狀，附著在骨、岩石或地面上。不是光軸植物。</p>
      <p>已知兩種。骨衣（<i>Osteocrusta costarum</i>，<a href="#ED-06-23">ED-06-23</a>）長在鯨骨丘陵的肋骨上，分解骨質取得磷與鈣。結皮（<i>Psammocrusta glauca</i>，暫定英文名 Teal crust）覆在霧岸沙漠的丘間低地，深水青色，乾時龜裂翹起，吸了霧水才轉亮並行光合作用，見 <a href="#ED-05-09">ED-05-09</a>。</p>
      ${rx([['外推','真菌類比與光合生物的共生，以及分解骨質的能力。']],'對應地球的地衣。深海鯨骨上也有靠分解骨骼維生的生物群落。',['R40'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-08-05　B 推論 <span class="draft">草案</span></div><h3>共生關係總表</h3>
      <div class="tw"><table class="ntb"><thead><tr><th>共生體</th><th>宿主</th><th>位置</th><th>共生體供應</th><th>宿主供應</th><th>取得方式</th><th>條目</th></tr></thead><tbody><tr><td>冷光體：自由生活的一支</td><td>有光囊的光軸植物</td><td>光囊</td><td>藍綠光，引來傳播者</td><td>養分與棲所</td><td>每一代從環境取得</td><td class="c"><a href="#ED-08-01">ED-08-01</a></td></tr><tr><td>冷光體：專性的一支</td><td>瑟瓦蓬蓬</td><td>皮膚光帶的細胞內</td><td>藍綠光，用於通訊</td><td>養分與棲所</td><td>由母親經卵傳遞</td><td class="c"><a href="#ED-08-01">ED-08-01</a></td></tr><tr><td>化能菌</td><td>溺影海溝的五種、氫泉白林的兩種與響燈洞窟的一種光軸植物</td><td>體內的培養腔或盞壁</td><td>養分</td><td>棲所，以及接觸熱液、泉水或滲水的表面</td><td>未定</td><td class="c"><a href="#ED-08-02">ED-08-02</a></td></tr><tr><td>光合共生體</td><td>瑟瓦蓬蓬 Verdant ssp.</td><td>毛被；皮膚的細胞內</td><td>少量養分</td><td>棲所</td><td>每年雨季從環境取得</td><td class="c"><a href="#ED-08-03">ED-08-03</a></td></tr><tr><td>光合共生體：另一支（推定）</td><td>造礁類</td><td>軟組織的細胞內</td><td>大部分養分</td><td>棲所、養分</td><td>未定</td><td class="c"><a href="#ED-08-03">ED-08-03</a></td></tr><tr><td>單細胞的光合生物</td><td>絲菌</td><td>殼狀的菌體內</td><td>養分</td><td>棲所、水分、礦物質</td><td>未定</td><td class="c"><a href="#ED-08-04">ED-08-04</a></td></tr></tbody></table></div>
      ${rx([['外推','全表由各條目整理，各項的類別見各條目。']],'地球的對應例子見各條目。',[])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '09':`<div class="ttl"><h2><span class="w">anomaly//</span><wbr><span class="w">index</span></h2><div class="rt"><b>異常現象</b><span>ED-09</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>異常度指數</i><b>0–5</b></div>
    <div><i>成因</i><b>滲出與累積</b></div>
    <div><i>溺影海溝</i><b>3.5</b></div>
    <div><i>深淵標記</i><b>5 階段</b></div>
    <div><i>條目</i><b>ED-09-01…09</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="rul"><div class="mk" style="left:30%"><span>鯨骨丘陵 ｜ 1.5</span></div><div class="mk" style="left:70%"><span>溺影海溝 ｜ 異常度 3.5</span></div>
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
  ${rxNote}
  <div class="mos"><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-09-01 異常度指數</span><em class="tbd">待拍：環境照片</em></figure><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-09-02 異界邊緣</span><em class="tbd">待拍：環境照片</em></figure><figure class="w3d ecoph ph0 s4"><span>野外攝影 ｜ ED-09-03 深淵標記</span><em class="tbd">待拍：環境照片</em></figure></div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-09-01　A 讀數 <span class="draft">草案</span></div><h3>異常度指數</h3>
      <p>局部「異常場」的讀數，0 為沒有，5 為上限。讀數越高，異常的效應越強；沒有發現低於某個數值就完全無效的界線。</p>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>地點</th><th>異常度</th><th>突變等級</th></tr></thead><tbody><tr><td style="white-space:nowrap">亞熱帶開闊海域</td><td>0</td><td>0</td></tr><tr><td style="white-space:nowrap">響燈洞窟</td><td>0.1</td><td>0</td></tr><tr><td style="white-space:nowrap">夢境域</td><td>0.9</td><td>1</td></tr><tr><td style="white-space:nowrap">鯨骨丘陵</td><td>1.5</td><td>2</td></tr><tr><td style="white-space:nowrap">夜晚之書</td><td>3</td><td>3</td></tr><tr><td style="white-space:nowrap">溺影海溝</td><td>3.5</td><td>4</td></tr></tbody></table></div>
      <p style="margin-top:8px">試過的解釋：<b>輻射</b>，高異常度地區的輻射只有 0.1 左右，沒有高於其他地區；<b>重力</b>，各地都是 1 g；<b>磁場</b>，沒有相符的變化。三者都不成立。讀數的高低如何形成，見 <a href="#ED-09-09">ED-09-09</a>。</p>
      ${rx([['假設','指數的刻度。'],['外推','各地的讀數，由滲出與清除的關係算得。']],'地球沒有對應的現象。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-09-08　— <span class="draft">草案</span></div><h3>觀察守則</h3>
      <p>異常只用來記錄試過常規解釋而不成立的現象。引用本章時遵守以下各條：</p>
      <ul>
        <li><b>範圍：</b> 只適用於異常度大於 0 的地點。</li>
        <li><b>效應：</b> 已知三種。改變生物的遺傳標記；造成沒有光源的光與影像；使某些地點成為異常棲息地。</li>
        <li><b>不得用來解釋：</b> 生態系的能量來源、物種的來歷與親緣、一般棲息地的地質與氣候、過去的演化。</li>
        <li><b>寫法：</b> 列出試過的解釋、不成立的理由與觀察到的規律。本質寫「未證實」。</li>
        <li><b>修訂：</b> 找到常規解釋，就移出本章。</li>
      </ul></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-09-09　B 推論；X 滲出物的本質 <span class="draft">草案</span></div><h3>異常度的形成</h3>
      <p>異常度是滲出與清除互相抵銷之後，留在當地的量。每個地點的讀數由三件事決定：</p>
      <ul>
        <li><b>滲源：</b> 異常從哪裡進來、有多強，寫成 0–1。板塊邊界的深裂縫最強，為 1；埋藏過的大型骸骨會吸收並儲存，為 0.65；夢境域有一處來歷不明的微弱滲出，為 0.17；其他地方只有極弱的背景，為 0.005。</li>
        <li><b>清除：</b> 星光最有效，其次是流動的風與水。生物光沒有清除作用。</li>
        <li><b>滯留：</b> 在黑暗而靜止的地方留得最久。完全沒有星光與流動時仍會自行衰減，各地的速度相同。</li>
      </ul>
      <p><b>異常度 ＝ 5 × 滲源 ÷（滲源 ＋ 2 × 星光 ＋ 流動 ＋ 0.28）</b></p>
      <p>星光取當地的光照強度，夜間與日照 0 小時的地點為 0。有晝夜的地點，按白天與夜間的時數取平均。不到 0.05 的記為 0。</p>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>地點</th><th>滲源</th><th>星光</th><th>流動</th><th>異常度</th></tr></thead><tbody><tr><td style="white-space:nowrap">溺影海溝</td><td>1</td><td>0</td><td>0.15</td><td>3.5</td></tr><tr><td style="white-space:nowrap">鯨骨丘陵（夜間）</td><td>0.65</td><td>0</td><td>0.7</td><td>2.0</td></tr><tr><td style="white-space:nowrap">鯨骨丘陵（白天）</td><td>0.65</td><td>0.75</td><td>0.7</td><td>1.0</td></tr><tr><td style="white-space:nowrap">夢境域</td><td>0.17</td><td>0</td><td>0.5</td><td>0.9</td></tr><tr><td style="white-space:nowrap">響燈洞窟（深處）</td><td>0.005</td><td>0</td><td>0.1</td><td>0.1</td></tr><tr><td style="white-space:nowrap">氫泉白林（白天）</td><td>0.005</td><td>0.8</td><td>0.2</td><td>0</td></tr></tbody></table></div>
      <p style="margin-top:8px">鯨骨丘陵晝夜平均為 1.5。兩個地點可以用來對照。氫泉白林的化學反應與海溝的熱液區相同，讀數卻是 0，所以異常不是熱液造成的。響燈洞窟的深處同樣沒有星光，讀數只有 0.1，所以黑暗只能留住異常，不會產生異常。</p>
      <p>沒有解釋的部分只剩滲出物本身：它是什麼、裂縫的另一側是什麼，未證實。</p>
      ${rx([['確立','埋藏的骨骼會從地下水吸收鈾。埋在黑暗中的礦物顆粒會累積能量，照到陽光便歸零。氡氣由岩石滲出，會積在不通風的洞穴裡。'],['外推','滲出、累積與清除的關係，比照以上三例。'],['假設','算式的係數與各地的滲源。'],['異常','滲出物的本質。']],'三個例子只是規律相似。本星的異常不是鈾、礦物的蓄能，也不是氡：輻射的讀數沒有跟著升高。',['R74','R75','R76'])}</div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-09-02　A 異常度；C 倒影；X 倒影的來歷 <span class="draft">草案</span></div><h3>異界邊緣</h3>
      <p>異常度在 2.5 以上的地帶。依 <a href="#ED-09-09">ED-09-09</a> 的算式，2.5 是滲出剛好等於清除的界線；超過這條線，異常留在當地的部分就多於散去的部分。目前的測站只有溺影海溝（3.5）屬於這一類；鯨骨丘陵（1.5）與夢境域（0.9）未列入。在這類環境出生的個體較常出現深淵突變，見 <a href="#ED-09-03">ED-09-03</a>。</p>
      <p>溺影海溝有兩項記錄沒有常規解釋。其一是目擊：水中漂浮著不屬於此地的倒影，未能取樣。海溝沒有日光，水面也遠在上方，附近沒有可供映照的景物。其二是裂殼穹的亮度，超過裂縫裡的菌膜所能發出的光，見 <a href="#ED-05-07">ED-05-07</a>。</p>
      <p>海溝的生態系不需要異常來維持，能量由熱液供應，見 <a href="#ED-08-02">ED-08-02</a>。</p>
      ${rx([['外推','界線的位置。'],['異常','倒影，以及裂殼穹多出來的亮度。']],'地球的深海有生物發光，但不會成像。',[])}</div>
    <div class="wb s6"><div class="id">■ ED-09-05　A 讀數；B 成因 <span class="draft">草案</span></div><h3>鯨骨丘陵的異常讀數</h3>
      <p>丘陵的異常度平均為 1.5，白天約 1.0，夜間約 2.0。舊記錄寫 2，是夜間量到的讀數。草原由風、日照與啃食維持，見 <a href="#ED-05-05">ED-05-05</a>，與異常無關。</p>
      <p>讀數來自骸骨。巨肋獸擱淺後，遺骨埋在近海的地層裡，在黑暗中吸收並儲存滲入地下水的異常。海岸抬升、風蝕露出肋骨之後，儲存的部分才慢慢放出。骨質本身與一般骸骨相同，異常是後來吸進去的。日照與長風不斷清除，所以丘陵有很強的滲源，讀數卻不高。推定再過數千年會降到 0。</p>
      <p>攀肋藤（<a href="#ED-06-22">ED-06-22</a>）與骨衣（<a href="#ED-06-23">ED-06-23</a>）直接長在骨上，目前沒有形態異常的記錄。</p>
      ${rx([['確立','埋藏的骨骼會從地下水吸收鈾。'],['外推','骸骨以相同的方式儲存異常，以及晝夜讀數的差別。'],['異常','被吸收的是什麼。']],'骸骨的現實對照見 <a href="#ED-05-05">ED-05-05</a>。',['R74'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-09-03　A 表徵與遺傳；B 誘因；X 作用方式 <span class="draft">草案</span></div><h3>深淵標記</h3>
      <p>階段：純淨、潛伏、侵蝕、墮落、深淵之子。本資料庫只記錄觀察到的表徵與繁殖代價。</p>
      <p>標記附在個體的基因座位置上，不改變基因本身，隨該位置遺傳給子代，也可能擴及同一基因座的另一個位置，或在傳代時消失。與純淨個體連續配種，標記通常逐代減少。</p>
      <ul>
        <li><b>純淨：</b> 沒有標記。</li>
        <li><b>潛伏：</b> 帶有少量標記，外觀與純淨個體沒有差別，經檢定才能確認。</li>
        <li><b>侵蝕：</b> 標記增多，已有的深淵突變較容易表現出來。</li>
        <li><b>墮落：</b> 母本每窩的子代減少，在一般棲息地的存活率下降。</li>
        <li><b>深淵之子：</b> 標記遍及大部分基因座。每窩子代更少，並可能整窩失敗。</li>
      </ul>
      <p>標記的傳遞與消退有常規的對應，不列為異常。誘因是出生地的異常度：讀數越高，胚胎期接觸的量越多，出生的個體標記也越多；溫度、輻射與食物都沒有對應的關係。異常如何作用在標記上，未證實。各階段的實際數值以基因庫的設定為準。</p>
      ${rx([['確立','不改變基因序列的標記可以傳給子代，也可以影響同一基因座的另一個等位，稱為副突變。'],['外推','深淵標記的傳遞方式與副突變相同。'],['異常','異常作用在標記上的方式。']],'副突變最早在玉米發現，小鼠也有類似的例子。',['R41'])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-09-07　A 表徵；B、X 成因 <span class="draft">草案</span></div><h3>深淵突變</h3>
      <p>帶有標記的個體較容易表現出來的突變，多為器官的數量、位置或結構改變。依能不能以常規的發育過程解釋，分成兩類：</p>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>突變</th><th>解釋</th><th>分類</th></tr></thead><tbody><tr><td style="white-space:nowrap">透明體腔</td><td>色素與反光層缺失，組織透光。</td><td style="white-space:nowrap">常規</td></tr><tr><td style="white-space:nowrap">多眼多翼畸變</td><td>決定器官位置的基因在錯誤的地方表現，器官重複。</td><td style="white-space:nowrap">常規</td></tr><tr><td style="white-space:nowrap">蛛肢畸生</td><td>同上，附肢的數量與長度改變。</td><td style="white-space:nowrap">常規</td></tr><tr><td style="white-space:nowrap">骨骼外露</td><td>骨骼露在體表而沒有感染，個體能存活。傷口與皮膚缺損都不成立。</td><td style="white-space:nowrap">異常</td></tr><tr><td style="white-space:nowrap">虛空臍帶</td><td>帶狀構造的另一端找不到連接處。</td><td style="white-space:nowrap">異常</td></tr><tr><td style="white-space:nowrap">溺影之瞳</td><td>眼部像是空洞，個體仍有視覺反應。</td><td style="white-space:nowrap">異常</td></tr><tr><td style="white-space:nowrap">潮蝕腐面</td><td>組織呈腐蝕狀，既不擴大也不癒合。</td><td style="white-space:nowrap">異常</td></tr></tbody></table></div>
      <p style="margin-top:8px">四項異常只指外觀的成因。突變的遺傳方式與其他基因座相同，見基因庫。</p>
      ${rx([['確立','有些動物的組織天生透明。發育受到壓力時，平常隱藏的遺傳變異會表現出來。'],['外推','前三項的成因。'],['假設','後四項的表徵細節，依名稱擬定。'],['異常','後四項的成因。']],'玻璃蛙休息時把紅血球收進肝臟，身體因此更透明。果蠅的一種保護蛋白受到抑制時，會出現平常看不到的畸形，之後可以遺傳。',['R41','R42'])}</div>
  </div>
  <div class="mos">
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-dream-poster.jpg" alt="夢境域" loading="lazy"><span>場景 ｜ ED-09-04 夢境域</span></figure>
    <figure class="w3d ecoph scn s6"><img data-es="img/biome-night-poster.jpg" alt="夜晚之書" loading="lazy"><span>場景 ｜ ED-09-06 夜晚之書</span></figure>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-09-04　A 環境因子（棲息地系統）；X 光源 <span class="draft">草案</span></div><h3>夢境域</h3>
      <p>常設的異常棲息地，登錄於溫帶，異常度 0.9。溫度 14 °C，流動 0.5，食物豐度 0.6，濕度 0.5，重力 1 g，輻射 0.1。</p>
      <p>兩側立著白色的細柱與鏤空構造，柱間以橫桿相連，下段鼓起成卵形，嵌著圓形與菱形的孔。地面平坦，白色，散著黑色的不規則紋路，材質未定。</p>
      <p>一列白色的鳥形影像懸在半空，每一隻帶著一片錯開的黑影。影像上下起伏，隊形不變，也沒有前進。本星沒有鳥類的記錄，這些影像不視為生物。空中另有淡藍灰色的光點，並不時有細長的光痕由右上往左下劃過。天空由灰藍漸變到淡紫。</p>
      <p>日照為 0 小時，光照卻有 0.4，與白天的雨林林下相同。試過的解釋：<b>月光</b>，比日光弱數十萬倍；<b>生物發光</b>，溺影海溝以生物光為主，只有 0.02。兩者都不成立，光源未證實。</p>
      <p>這裡沒有星光，異常只靠流動帶走，見 <a href="#ED-09-09">ED-09-09</a>。它不在任何已知的裂縫上，滲源由讀數反推約為 0.17，屬於微弱的滲出；同樣的滲出若在有日照的地方，白天的讀數會降到 0.5 左右。</p>
      ${rx([['確立','滿月的照度約為直射日光的四十萬分之一。'],['假設','各項環境因子。'],['異常','光源、鳥形影像與柱狀構造的來歷。']],'地球沒有對應的環境。',[])}</div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-09-06　A 環境因子（棲息地系統）；X 全部 <span class="draft">草案</span></div><h3>夜晚之書</h3>
      <p>暫時形成的異常棲息地，異常度 3，之後不會再出現。不屬於任何生物地理區，也不適用本資料庫的天文、地質與演化設定。</p>
      <p>溫度 15 °C，日照 0 小時，光照 0.4，流動 0.5，食物豐度 0.6，濕度 0.5，重力 1 g，輻射 0.1。</p>
      <p>入口是一座黑色的雕花拱門，中央垂下一根短柱。拱門立在一本攤開的手寫日記上，書頁就是地面。拱門後方是兩層針葉狀的樹影，樹影後面立著一排書，樹影間露出幾座亮著金黃燈火的尖塔建築，其中一座有圓形花窗。林間飄著黃綠色的光團。</p>
      <p>天空可見三個盈虧不同的月形，本星只有一顆月亮（<a href="#ED-02-02">ED-02-02</a>）。空中飄著許多寫了字的信紙，其間散著帶橙色反光的暗褐色小點，內容與來歷未定。天空為深靛藍色。建造者未定。</p>
      ${rx([['假設','各項環境因子。'],['異常','整個棲息地。']],'不求對應，屬於規則之外的特例。',[])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '10':`<div class="ttl"><h2 class="lg"><span class="w">survey//</span><wbr><span class="w">registry</span></h2><div class="rt"><b>探勘與登錄史</b><span>ED-10</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>探勘</i><b>星盟探勘小隊</b></div>
    <div><i>登錄</i><b>育種中心</b></div>
    <div><i>飼養環境</i><b>養殖艙</b></div>
    <div><i>配種次數</i><b>初始 P 世代 3 次</b></div>
    <div><i>條目</i><b>ED-10-01…06</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="big">
    <div class="flow">
      <div class="kb"><div class="id">ED-10-01</div><h3>星盟探勘小隊</h3></div><span class="ar3"><i>►►►</i><u>▼</u></span>
      <div class="wb2"><div class="id">ED-10-02</div><h3>Algarance 生物改良及育種中心</h3></div><span class="ar3"><i>►►►</i><u>▼</u></span>
      <div class="kb"><div class="id">ED-10-03</div><h3>養殖艙</h3></div>
    </div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s4"><div class="id">■ ED-10-01　A 實測 <span class="draft">草案</span></div><h3>星盟探勘小隊</h3>
      <p>於 Algarance 星域邊境的生態圈發現瑟瓦蓬蓬。</p>
      <p>第 01～03 章與第 05 章的測站資料歸於小隊的探勘記錄。登陸日期、人員與登陸次數未定。</p></div>
    <div class="wb s4"><div class="id">■ ED-10-02　A 實測 <span class="draft">草案</span></div><h3>Algarance 生物改良及育種中心</h3>
      <p>建立遺傳登錄與人工養殖系統。</p>
      <p>登錄以個體為單位，記錄亞種、基因型、親代與世代，資料見「遺傳登錄」各分頁。成立日期未定。</p></div>
    <div class="wb s4"><div class="id">■ ED-10-03　A 實測 <span class="draft">草案</span></div><h3>養殖艙</h3>
      <p>登錄個體的飼養環境。</p>
      <p>艙內環境可更換為不同的棲息地。個體偏好有熟悉氣味的艙室（<a href="#ED-07-04">ED-07-04</a>）。與自然分布區的差別見 <a href="#ED-05-04">ED-05-04</a>。</p></div>
  </div>
  <div class="mos">
    <div class="kb s12"><div class="id">ED-10-04 ｜ A 實測 <span class="draft">草案</span></div><h3>配種次數制度</h3><div class="val">3</div><p style="margin-top:10px">每隻登錄個體有固定的剩餘配種次數，初始 P 世代為 3 次。每配種一次，雙親各扣一次；次數為 0 的個體不能再配種。設限是為了避免少數個體的後代占比過高，維持基因庫的多樣性（<a href="#ED-07-04">ED-07-04</a>）。</p></div>
  </div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-10-05　A 登錄資料 <span class="draft">草案</span></div><h3>個體${TERMS.code}與世代</h3>
      <p>個體${TERMS.code}由亞種縮寫、登錄日期與流水號組成。亞種縮寫為 BR（Boreal ssp.）、VR（Verdant ssp.）與 TV（Tidal Veil ssp.）。</p>
      <p>世代記號中，P 與 W 是創始或野生個體，F1、F2 是同一品系內的第幾代，N1、N2 是回交到背景品系的第幾代。</p></div>
    <div class="wb s6"><div class="id">■ ED-10-06　A 順序；日期未定 <span class="draft">草案</span></div><h3>沿革</h3>
      <ul><li><b>發現：</b> 星盟探勘小隊記錄到瑟瓦蓬蓬。</li><li><b>命名：</b> 依外形與受驚時蓬起的被毛取俗名，見 <a href="#ED-07-02">ED-07-02</a>。</li><li><b>登錄：</b> 育種中心建立遺傳登錄。</li><li><b>養殖：</b> 育種中心歷代選育的個體進入養殖艙，並訂定配種次數。</li></ul></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '11':`<div class="ttl"><h2><span class="w">glossary//</span><wbr><span class="w">terms</span></h2><div class="rt"><b>名詞表</b><span>ED-11</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>詞條</i><b>88</b></div>
    <div><i>語言</i><b>中文／English</b></div>
    <div><i>暫譯</i><b>66</b></div>
    <div><i>舊稱</i><b>3</b></div>
    <div><i>狀態</i><b>草案</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick" style="margin-top:6px"></div>
  <div class="mos">
    <div class="gl wb s6"><div class="gh">星球與環境 ｜ ENGLISH ｜ 見</div><div class="tm"><b>青洋</b><span>Glaumere</span><em><a href="#ED-02-01">ED-02-01</a></em></div><div class="tm"><b>潮汐週期</b><span>Tidal cycle</span><em><a href="#ED-02-06">ED-02-06</a></em></div><div class="tm"><b>大潮／小潮</b><span>Spring／neap tide</span><em><a href="#ED-02-06">ED-02-06</a></em></div><div class="tm"><b>行星環</b><span>Planetary ring</span><em><a href="#ED-02-07">ED-02-07</a></em></div><div class="tm"><b>鹼性熱液區</b><span>Alkaline vent field</span><em><a href="#ED-03-04">ED-03-04</a></em></div><div class="tm"><b>林冠</b><span>Canopy</span><em><a href="#ED-05-02">ED-05-02</a></em></div><div class="tm"><b>裂殼穹</b><span>Shattered dome（暫譯）</span><em><a href="#ED-05-07">ED-05-07</a></em></div><div class="tm"><b>選汰壓力</b><span>Selective pressure</span><em><a href="#ED-00-05">ED-00-05</a></em></div><div class="tm"><b>設定類別</b><span>Setting category（暫譯）</span><em><a href="#ED-00-07">ED-00-07</a></em></div><div class="tm"><b>赤道低地林</b><span>Equatorial Lowland Forest（暫譯）</span><em><a href="#ED-05-08">ED-05-08</a></em></div><div class="tm"><b>霧岸沙漠</b><span>Fogshore Desert（暫譯）</span><em><a href="#ED-05-09">ED-05-09</a></em></div><div class="tm"><b>極冠冰原</b><span>Polar Crown Icefield（暫譯）</span><em><a href="#ED-05-10">ED-05-10</a></em></div><div class="tm"><b>彩骨礁</b><span>Painted-Bone Reef（暫譯）</span><em><a href="#ED-05-11">ED-05-11</a></em></div><div class="tm"><b>墨膜</b><span>Ink film（暫譯）</span><em><a href="#ED-05-08">ED-05-08</a></em></div><div class="tm"><b>冰面藻</b><span>Ice-surface algae（暫譯）</span><em><a href="#ED-05-10">ED-05-10</a></em></div><div class="tm"><b>潮井丘</b><span>Tide-well mound（暫譯）</span><em><a href="#ED-05-10">ED-05-10</a></em></div><div class="tm"><b>彩骨層</b><span>Painted-bone layers（暫譯）</span><em><a href="#ED-05-11">ED-05-11</a></em></div><div class="tm"><b>霧瀑谷</b><span>Mistfall Valley（暫譯）</span><em><a href="#ED-05-12">ED-05-12</a></em></div><div class="tm"><b>熱泉臺地</b><span>Hot Spring Terraces（暫譯）</span><em><a href="#ED-05-13">ED-05-13</a></em></div><div class="tm"><b>氫泉白林</b><span>Hydrogen-Spring White Grove（暫譯）</span><em><a href="#ED-05-14">ED-05-14</a></em></div><div class="tm"><b>正時潮原</b><span>Fixed-Hour Tideflat（暫譯）</span><em><a href="#ED-05-15">ED-05-15</a></em></div><div class="tm"><b>色環墊</b><span>Ring mat（暫譯）</span><em><a href="#ED-05-13">ED-05-13</a></em></div><div class="tm"><b>霜刺林</b><span>Frostspine Forest（暫譯）</span><em><a href="#ED-05-16">ED-05-16</a></em></div><div class="tm"><b>褪青林</b><span>Fading-Teal Forest（暫譯）</span><em><a href="#ED-05-17">ED-05-17</a></em></div><div class="tm"><b>垂園冰棚</b><span>Hanging-Garden Ice Shelf（暫譯）</span><em><a href="#ED-05-18">ED-05-18</a></em></div><div class="tm"><b>響燈洞窟</b><span>Sounding-Lamp Cavern（暫譯）</span><em><a href="#ED-05-19">ED-05-19</a></em></div><div class="tm"><b>冰底藻</b><span>Under-ice algae（暫譯）</span><em><a href="#ED-05-18">ED-05-18</a></em></div></div>
    <div class="gl kb s6"><div class="gh">異常與登錄 ｜ ENGLISH ｜ 見</div><div class="tm"><b>異常度</b><span>Anomaly index</span><em><a href="#ED-09-01">ED-09-01</a></em></div><div class="tm"><b>異界邊緣</b><span>Otherworld margin（暫譯）</span><em><a href="#ED-09-02">ED-09-02</a></em></div><div class="tm"><b>深淵標記</b><span>Abyss mark（暫譯）</span><em><a href="#ED-09-03">ED-09-03</a></em></div><div class="tm"><b>深淵突變</b><span>Abyssal mutation（暫譯）</span><em><a href="#ED-09-07">ED-09-07</a></em></div><div class="tm"><b>夢境域</b><span>Dreamscape</span><em><a href="#ED-09-04">ED-09-04</a></em></div><div class="tm"><b>夜晚之書</b><span>Book of the Nights</span><em><a href="#ED-09-06">ED-09-06</a></em></div><div class="tm"><b>副突變</b><span>Paramutation</span><em><a href="#ED-09-03">ED-09-03</a></em></div><div class="tm"><b>養殖艙</b><span>Pod</span><em><a href="#ED-10-03">ED-10-03</a></em></div><div class="tm"><b>配種次數</b><span>Breeding allowance（暫譯）</span><em><a href="#ED-10-04">ED-10-04</a></em></div></div>
  </div>
  <div class="mos">
    <div class="gl kb s6"><div class="gh">植物 ｜ ENGLISH ｜ 見</div><div class="tm"><b>光軸植物</b><span>Axiphyte（暫譯）</span><em><a href="#ED-06-01">ED-06-01</a></em></div><div class="tm"><b>居間生長</b><span>Intercalary growth</span><em><a href="#ED-06-01">ED-06-01</a></em></div><div class="tm"><b>二叉分枝</b><span>Dichotomous branching</span><em><a href="#ED-06-01">ED-06-01</a></em></div><div class="tm"><b>光囊</b><span>Lumen sac（暫譯）</span><em><a href="#ED-06-02">ED-06-02</a></em></div><div class="tm"><b>原軸綱</b><span>Axis class（暫譯）</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>帶葉綱</b><span>Ribbon class（暫譯）</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>節儲綱</b><span>Node-store class（暫譯）</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>盞葉綱</b><span>Bowl-leaf class（暫譯）</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>木軸綱</b><span>Wood-axis class（暫譯）</span><em><a href="#ED-06-03">ED-06-03</a></em></div><div class="tm"><b>藻膽素類</b><span>Bilin pigments</span><em><a href="#ED-06-04">ED-06-04</a></em></div><div class="tm"><b>儲體</b><span>Storage body（暫譯）</span><em><a href="#ED-06-05">ED-06-05</a></em></div><div class="tm"><b>光珠絲</b><span>Lumen strand（暫譯）</span><em><a href="#ED-06-10">ED-06-10</a></em></div><div class="tm"><b>反光苞</b><span>Reflective bract（暫譯）</span><em><a href="#ED-06-12">ED-06-12</a></em></div><div class="tm"><b>吸氣軸</b><span>Breathing axis（暫譯）</span><em><a href="#ED-06-13">ED-06-13</a></em></div><div class="tm"><b>浮囊</b><span>Float bladder（暫譯）</span><em><a href="#ED-06-13">ED-06-13</a></em></div><div class="tm"><b>生態型</b><span>Ecotype</span><em><a href="#ED-06-13">ED-06-13</a></em></div><div class="tm"><b>培養腔</b><span>Culture chamber（暫譯）</span><em><a href="#ED-08-02">ED-08-02</a></em></div><div class="tm"><b>突冠樹</b><span>Crownbreaker tree（暫譯）</span><em><a href="#ED-06-24">ED-06-24</a></em></div><div class="tm"><b>窗節</b><span>Windowed joint（暫譯）</span><em><a href="#ED-06-25">ED-06-25</a></em></div><div class="tm"><b>霧絲</b><span>Fogcomb（暫譯）</span><em><a href="#ED-06-26">ED-06-26</a></em></div><div class="tm"><b>絲旌草</b><span>Silk-pennant grass（暫譯）</span><em><a href="#ED-06-27">ED-06-27</a></em></div><div class="tm"><b>冰燈壺</b><span>Ice-lantern urn（暫譯）</span><em><a href="#ED-06-28">ED-06-28</a></em></div><div class="tm"><b>叉骨藻</b><span>Forkbone weed（暫譯）</span><em><a href="#ED-06-29">ED-06-29</a></em></div><div class="tm"><b>珠簾</b><span>Bead-curtain ribbon（暫譯）</span><em><a href="#ED-06-30">ED-06-30</a></em></div><div class="tm"><b>瀑簾</b><span>Cascade veil（暫譯）</span><em><a href="#ED-06-31">ED-06-31</a></em></div><div class="tm"><b>泉緣星</b><span>Springrim star（暫譯）</span><em><a href="#ED-06-32">ED-06-32</a></em></div><div class="tm"><b>白枝</b><span>Whitebranch（暫譯）</span><em><a href="#ED-06-33">ED-06-33</a></em></div><div class="tm"><b>泉盞</b><span>Spring chalice（暫譯）</span><em><a href="#ED-06-34">ED-06-34</a></em></div><div class="tm"><b>午盞</b><span>Noon cup（暫譯）</span><em><a href="#ED-06-35">ED-06-35</a></em></div><div class="tm"><b>夜珠</b><span>Night bead（暫譯）</span><em><a href="#ED-06-36">ED-06-36</a></em></div><div class="tm"><b>刺葉樹</b><span>Spineleaf tree（暫譯）</span><em><a href="#ED-06-37">ED-06-37</a></em></div><div class="tm"><b>換葉樹</b><span>Turnleaf tree（暫譯）</span><em><a href="#ED-06-38">ED-06-38</a></em></div><div class="tm"><b>響燈</b><span>Sounding lamp（暫譯）</span><em><a href="#ED-06-39">ED-06-39</a></em></div></div>
    <div class="gl wb s6"><div class="gh">動物與共生體 ｜ ENGLISH ｜ 見</div><div class="tm"><b>瑟瓦蓬蓬</b><span>Serval Puff</span><em><a href="#ED-07-02">ED-07-02</a></em></div><div class="tm"><b>指名亞種</b><span>Nominate subspecies</span><em><a href="#ED-07-08">ED-07-08</a></em></div><div class="tm"><b>六鰭類</b><span>Hexapterygian（暫譯）</span><em><a href="#ED-07-09">ED-07-09</a></em></div><div class="tm"><b>鰭條</b><span>Fin ray</span><em><a href="#ED-07-10">ED-07-10</a></em></div><div class="tm"><b>薄膜翼</b><span>Membrane wing（暫譯）</span><em><a href="#ED-07-10">ED-07-10</a></em></div><div class="tm"><b>羽翼</b><span>Feathered wing（暫譯）</span><em><a href="#ED-07-10">ED-07-10</a></em></div><div class="tm"><b>節肢類比</b><span>Arthropod analogue（暫譯）</span><em><a href="#ED-07-12">ED-07-12</a></em></div><div class="tm"><b>巨肋獸</b><span>Great-rib beast（暫譯）</span><em><a href="#ED-07-12">ED-07-12</a></em></div><div class="tm"><b>母系遺傳</b><span>Maternal inheritance</span><em><a href="#ED-07-06">ED-07-06</a></em></div><div class="tm"><b>冷光體</b><span>Cold-light symbiont（暫譯）</span><em><a href="#ED-08-01">ED-08-01</a></em></div><div class="tm"><b>化能菌</b><span>Chemosynthetic bacteria</span><em><a href="#ED-08-02">ED-08-02</a></em></div><div class="tm"><b>光合共生</b><span>Photosymbiosis</span><em><a href="#ED-08-03">ED-08-03</a></em></div><div class="tm"><b>殼衣</b><span>Crust lichen analogue（暫譯）</span><em><a href="#ED-08-04">ED-08-04</a></em></div><div class="tm"><b>結皮</b><span>Teal crust（暫譯）</span><em><a href="#ED-08-04">ED-08-04</a></em></div><div class="tm"><b>造礁類</b><span>Reef builders（暫譯）</span><em><a href="#ED-07-13">ED-07-13</a></em></div><div class="tm"><b>潮篩</b><span>Tide sieve（暫譯）</span><em><a href="#ED-07-13">ED-07-13</a></em></div><div class="tm"><b>螺階</b><span>Helix stair（暫譯）</span><em><a href="#ED-07-13">ED-07-13</a></em></div><div class="tm"><b>冰垂類</b><span>Ice pendants（暫譯）</span><em><a href="#ED-07-14">ED-07-14</a></em></div><div class="tm"><b>樹冠滑翔類</b><span>Canopy glider（暫譯）</span><em><a href="#ED-07-12">ED-07-12</a></em></div></div>
  </div>
  <div class="mos">
    <div class="gl wb s12"><div class="gh">舊稱 ｜ 現在的說法</div><div class="tm"><b>內化葉綠共生</b><span>光合共生，見 <a href="#ED-08-03">ED-08-03</a>。基因庫 Chl 仍用此名</span></div><div class="tm"><b>環蝕季</b><span>已撤銷。本星沒有環，見 <a href="#ED-02-07">ED-02-07</a></span></div><div class="tm"><b>裂隙滲出物</b><span>熱液與化能菌，見 <a href="#ED-03-04">ED-03-04</a>、<a href="#ED-08-02">ED-08-02</a></span></div></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '12':`<div class="ttl"><h2><span class="w">species//</span><wbr><span class="w">index</span></h2><div class="rt"><b>物種名錄與親緣樹</b><span>ED-12</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>收錄</i><b>32 種，另列 11 類</b></div>
    <div><i>主幹</i><b>4</b></div>
    <div><i>種下</i><b>亞種 4／生態型 3</b></div>
    <div><i>分類依據</i><b>形態</b></div>
    <div><i>條目</i><b>ED-12-01…04</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s12"><div class="nl-h"><div class="id">■ ED-12-01　分類樹 <span class="draft">草案</span></div><span class="cap2" style="margin:0">依形態安排，名稱均為暫名，沒有遺傳資料；目、科尚未劃分</span></div>
      <div class="tx"><div class="tn-r" aria-hidden="true" style="border-bottom-color:var(--ink)"><span class="rk">階層</span><span class="nm"><span class="rk">學名（拉丁）</span><span class="rk">中文名</span></span><span class="ct rk" style="font-size:10px">下屬種數</span></div><details open><summary class="tn-r"><span class="rk">主幹</span><span class="nm"><i class="la">未定</i><span class="zh">細菌類比</span></span><span class="ct">未定</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-08-01">冷光體</a><small>兩支</small></span></span><span class="ct">未定</span></div><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-08-02">化能菌</a><small></small></span></span><span class="ct">未定</span></div></div></details><details open><summary class="tn-r"><span class="rk">主幹</span><span class="nm"><i class="la">未定</i><span class="zh">絲菌類比</span></span><span class="ct">2</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh">殼衣<small>與光合生物共生</small></span></span><span class="ct">2</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Osteocrusta costarum</i><span class="zh"><a href="#ED-06-23">骨衣</a><small>b_crust</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Psammocrusta glauca</i><span class="zh"><a href="#ED-08-04">結皮</a><small>沙漠</small></span></span><span class="ct">—</span></div></div></details></div></details><details open><summary class="tn-r"><span class="rk">主幹</span><span class="nm"><i class="la">未定</i><span class="zh">光軸植物與近親</span></span><span class="ct">29</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-08-03">單細胞與薄層類</a><small>含光合共生體</small></span></span><span class="ct">未定</span></div><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">Protocladopsida</i><span class="zh">原軸綱</span></span><span class="ct">3</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Osteocladus profundus</i><span class="zh"><a href="#ED-06-15">叉骨枝</a><small>t_fork</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Osteocladus recifalis</i><span class="zh"><a href="#ED-06-29">叉骨藻</a><small>彩骨礁</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Leucocladus silvestris</i><span class="zh"><a href="#ED-06-33">白枝</a><small>氫泉白林</small></span></span><span class="ct">—</span></div></div></details><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">Taeniopsida</i><span class="zh">帶葉綱</span></span><span class="ct">8</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Byssotaenia submersa</i><span class="zh"><a href="#ED-06-14">溺紗帶</a><small>t_veil</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Anemotaenia procumbens</i><span class="zh"><a href="#ED-06-19">伏風絲</a><small>b_grass</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Asterotaenia ossicola</i><span class="zh"><a href="#ED-06-20">骨星</a><small>b_star</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Homichlotaenia pectinata</i><span class="zh"><a href="#ED-06-26">霧絲</a><small>霧岸沙漠</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Anemotaenia vexillaris</i><span class="zh"><a href="#ED-06-27">絲旌草</a><small>極冠冰原</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Margarotaenia catenata</i><span class="zh"><a href="#ED-06-30">珠簾</a><small>彩骨礁</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Margarotaenia cataractae</i><span class="zh"><a href="#ED-06-31">瀑簾</a><small>霧瀑谷</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Asterotaenia thermalis</i><span class="zh"><a href="#ED-06-32">泉緣星</a><small>熱泉臺地</small></span></span><span class="ct">—</span></div></div></details><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">Tamiarthropsida</i><span class="zh">節儲綱</span></span><span class="ct">5</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Halarthrum surgens</i><span class="zh"><a href="#ED-06-11">節潮筍</a><small>w_joint</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Pitharthrum abyssale</i><span class="zh"><a href="#ED-06-18">沉壺</a><small>t_urn</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Phanarthrum fenestratum</i><span class="zh"><a href="#ED-06-25">窗節</a><small>霧岸沙漠</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Pitharthrum glaciale</i><span class="zh"><a href="#ED-06-28">冰燈壺</a><small>極冠冰原</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Nyctarthrum margaritiferum</i><span class="zh"><a href="#ED-06-36">夜珠</a><small>正時潮原</small></span></span><span class="ct">—</span></div></div></details><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">Cyathopsida</i><span class="zh">盞葉綱</span></span><span class="ct">7</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Heliocyathus montanus</i><span class="zh"><a href="#ED-06-12">聚光盞</a><small>a_bowl</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Sciocyathus flabellatus</i><span class="zh"><a href="#ED-06-16">影扇</a><small>t_fan</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Lychnocyathus illecebrosus</i><span class="zh"><a href="#ED-06-17">釣燈</a><small>t_lure</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Heliocyathus pluvialis</i><span class="zh"><a href="#ED-06-21">池盞</a><small>b_cup</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Crenocyathus candidus</i><span class="zh"><a href="#ED-06-34">泉盞</a><small>氫泉白林</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Mesembrocyathus litoralis</i><span class="zh"><a href="#ED-06-35">午盞</a><small>正時潮原</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Lychnocyathus resonans</i><span class="zh"><a href="#ED-06-39">響燈</a><small>響燈洞窟</small></span></span><span class="ct">—</span></div></div></details><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">Dendropsida</i><span class="zh">木軸綱</span></span><span class="ct">6</span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Lychnodendron velatum</i><span class="zh"><a href="#ED-06-10">垂燈樹</a><small>r_veil</small></span></span><span class="ct">—</span></div><details><summary class="tn-r sp-r"><span class="rk">種</span><span class="nm"><i class="la">Bathrodendron gradiens</i><span class="zh"><a href="#ED-06-13">踩潮樹</a><small>w_stilt</small></span></span><span class="ct">3<small>型</small></span></summary><div class="tk"><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-06-13a">高桿型</a><small>06-13a</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-06-13b">矮張型</a><small>06-13b</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">生態型</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-06-13c">枯立型</a><small>06-13c</small></span></span><span class="ct">—</span></div></div></details><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Costidendron scandens</i><span class="zh"><a href="#ED-06-22">攀肋藤</a><small>b_vine</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Hypsidendron emergens</i><span class="zh"><a href="#ED-06-24">突冠樹</a><small>赤道低地林</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Acanthodendron hiemale</i><span class="zh"><a href="#ED-06-37">刺葉樹</a><small>霜刺林</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Ameibodendron autumnale</i><span class="zh"><a href="#ED-06-38">換葉樹</a><small>褪青林</small></span></span><span class="ct">—</span></div></div></details></div></details><details open><summary class="tn-r"><span class="rk">主幹</span><span class="nm"><i class="la">未定</i><span class="zh">動物</span></span><span class="ct">1<small>＋7 暫名</small></span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-12">節肢類比</a><small></small></span></span><span class="ct">未定</span></div><details open><summary class="tn-r"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh">造礁類<small>固著群體</small></span></span><span class="ct">2<small>暫名</small></span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Rheethmus transversus</i><span class="zh"><a href="#ED-07-13">潮篩</a><small>彩骨礁</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">Helicobathmus obliquus</i><span class="zh"><a href="#ED-07-13">螺階</a><small>彩骨礁</small></span></span><span class="ct">—</span></div></div></details><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-14">冰垂類</a><small>垂園冰棚</small></span></span><span class="ct">—</span></div><details open><summary class="tn-r"><span class="rk">門</span><span class="nm"><i class="la">未定</i><span class="zh">脊索類比</span></span><span class="ct">1<small>＋4 暫名</small></span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">綱</span><span class="nm"><i class="la">未定</i><span class="zh">六鰭類<small>三對偶鰭</small></span></span><span class="ct">1<small>＋4 暫名</small></span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh">海生的各支</span></span><span class="ct">3<small>暫名</small></span></summary><div class="tk"><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-12">巨肋獸</a><small>只有骸骨</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-12">海溝魚群</a><small>影像記錄</small></span></span><span class="ct">—</span></div><div class="tn-r sp-r lf0"><span class="rk">種</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-12">礁區魚群</a><small>影像記錄</small></span></span><span class="ct">—</span></div></div></details><div class="tn-r sp-r lf0"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh"><a href="#ED-07-12">樹冠滑翔類</a><small>影像記錄</small></span></span><span class="ct">—</span></div><details open><summary class="tn-r"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh">四足背翼類</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r"><span class="rk">類</span><span class="nm"><i class="la">未定</i><span class="zh">絲被恆溫類</span></span><span class="ct">1</span></summary><div class="tk"><details open><summary class="tn-r sp-r"><span class="rk">種</span><span class="nm"><i class="la">Aeluropteryx serval</i><span class="zh"><a href="#ED-12-03">瑟瓦蓬蓬</a><small>Serval Puff</small></span></span><span class="ct">4<small>亞種</small></span></summary><div class="tk"><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">Aeluropteryx serval serval</i><span class="zh">指名亞種<small>模式型</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">Aeluropteryx serval borealis</i><span class="zh">未定<small>BR ｜ Boreal ssp.</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">Aeluropteryx serval viridis</i><span class="zh">未定<small>VR ｜ Verdant ssp.</small></span></span><span class="ct">—</span></div><div class="tn-r lf"><span class="rk">亞種</span><span class="nm"><i class="la">Aeluropteryx serval nebulosa</i><span class="zh">未定<small>TV ｜ Tidal Veil ssp.</small></span></span><span class="ct">—</span></div></div></details></div></details></div></details></div></details></div></details></div></details></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-12-02　名錄表 <span class="draft">草案</span></div>
      <div class="nfl" aria-label="篩選列（接主程式後啟用）">
        <select disabled aria-label="階層"><option>階層：全部 ▾</option></select>
        <select disabled aria-label="棲息地"><option>棲息地：全部 ▾</option></select>
        <select disabled aria-label="狀態"><option>狀態：全部 ▾</option></select>
        <input type="search" disabled placeholder="搜尋學名／中文名／條目${TERMS.code}" aria-label="搜尋">
        <em class="tg">接主程式後啟用</em>
      </div>
      <div class="tw"><table class="ntb">
        <thead><tr><th>條目${TERMS.code}</th><th>學名</th><th>中文名</th><th>類群</th><th>生活型</th><th>棲息地</th><th>分類地位</th><th>登錄狀態</th></tr></thead>
        <tbody><tr><td class="c"><a href="#ED-12-03">ED-07</a></td><td class="la">Aeluropteryx serval</td><td>瑟瓦蓬蓬<small>Serval Puff</small></td><td>六鰭類<small>絲被恆溫類</small></td><td>依亞種：陸生、林棲、水生</td><td><a class="habl" href="#ch-05">ST.1／ST.2／ST.3／ST.6／ST.10／ST.14／ST.15</a><small>依亞種</small></td><td>未描述 <span class="draft">草案</span></td><td>已登錄</td></tr><tr><td class="c"><a href="#ED-06-10">ED-06-10</a></td><td class="la">Lychnodendron velatum</td><td>垂燈樹<small>r_veil</small></td><td>木軸綱</td><td>高處才分枝的喬木</td><td><a class="habl" href="#ch-05">ST.2 綠幕林冠</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-11">ED-06-11</a></td><td class="la">Halarthrum surgens</td><td>節潮筍<small>w_joint</small></td><td>節儲綱</td><td>節狀肉質軸，沒有葉</td><td><a class="habl" href="#ch-05">ST.3 紗潮淺灘</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-12">ED-06-12</a></td><td class="la">Heliocyathus montanus</td><td>聚光盞<small>a_bowl</small></td><td>盞葉綱</td><td>蓮座＋一根短軸，頂上一圈苞</td><td><a class="habl" href="#ch-05">ST.1 雪嚎稜線</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-13">ED-06-13</a></td><td class="la">Bathrodendron gradiens</td><td>踩潮樹<small>w_stilt ｜ 生態型 13a～c</small></td><td>木軸綱</td><td>支柱根喬木</td><td><a class="habl" href="#ch-05">ST.3 紗潮淺灘</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-14">ED-06-14</a></td><td class="la">Byssotaenia submersa</td><td>溺紗帶<small>t_veil</small></td><td>帶葉綱</td><td>從基部生長的長帶，成林，靠浮力直立</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-15">ED-06-15</a></td><td class="la">Osteocladus profundus</td><td>叉骨枝<small>t_fork</small></td><td>原軸綱</td><td>二叉分枝的鈣化硬枝</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-16">ED-06-16</a></td><td class="la">Sciocyathus flabellatus</td><td>影扇<small>t_fan</small></td><td>盞葉綱</td><td>斜伸的柄上互生圓片</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-17">ED-06-17</a></td><td class="la">Lychnocyathus illecebrosus</td><td>釣燈<small>t_lure</small></td><td>盞葉綱</td><td>基部一圈苞，一根長柄吊一顆大光囊</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-18">ED-06-18</a></td><td class="la">Pitharthrum abyssale</td><td>沉壺<small>t_urn</small></td><td>節儲綱</td><td>貼底的膨大儲體，壺口朝上</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-19">ED-06-19</a></td><td class="la">Anemotaenia procumbens</td><td>伏風絲<small>b_grass</small></td><td>帶葉綱</td><td>成片的細絲叢</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-20">ED-06-20</a></td><td class="la">Asterotaenia ossicola</td><td>骨星<small>b_star</small></td><td>帶葉綱</td><td>草間的低矮叢</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-21">ED-06-21</a></td><td class="la">Heliocyathus pluvialis</td><td>池盞<small>b_cup</small></td><td>盞葉綱</td><td>水窪邊的蓮座，中央一只杯</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-22">ED-06-22</a></td><td class="la">Costidendron scandens</td><td>攀肋藤<small>b_vine</small></td><td>木軸綱</td><td>纏著巨肋往上爬的細藤</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-23">ED-06-23</a></td><td class="la">Osteocrusta costarum</td><td>骨衣<small>b_crust</small></td><td>殼衣</td><td>覆在肋骨下段的殼狀複合體</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-24">ED-06-24</a></td><td class="la">Hypsidendron emergens</td><td>突冠樹<small>Crownbreaker tree</small></td><td>木軸綱</td><td>高出樹冠的巨木</td><td><a class="habl" href="#ch-05">ST.6 赤道低地林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-25">ED-06-25</a></td><td class="la">Phanarthrum fenestratum</td><td>窗節<small>Windowed joint</small></td><td>節儲綱</td><td>埋在沙中的節狀儲體</td><td><a class="habl" href="#ch-05">ST.7 霧岸沙漠</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-26">ED-06-26</a></td><td class="la">Homichlotaenia pectinata</td><td>霧絲<small>Fogcomb</small></td><td>帶葉綱</td><td>成排的弓形長帶</td><td><a class="habl" href="#ch-05">ST.7 霧岸沙漠</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-27">ED-06-27</a></td><td class="la">Anemotaenia vexillaris</td><td>絲旌草<small>Silk-pennant grass</small></td><td>帶葉綱</td><td>貼近冰面的細絲叢</td><td><a class="habl" href="#ch-05">ST.8 極冠冰原</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-28">ED-06-28</a></td><td class="la">Pitharthrum glaciale</td><td>冰燈壺<small>Ice-lantern urn</small></td><td>節儲綱</td><td>潮井邊的壺形儲體</td><td><a class="habl" href="#ch-05">ST.8 極冠冰原</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-29">ED-06-29</a></td><td class="la">Osteocladus recifalis</td><td>叉骨藻<small>Forkbone weed</small></td><td>原軸綱</td><td>叢生的鈣化硬枝</td><td><a class="habl" href="#ch-05">ST.9 彩骨礁</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-30">ED-06-30</a></td><td class="la">Margarotaenia catenata</td><td>珠簾<small>Bead-curtain ribbon</small></td><td>帶葉綱</td><td>靠浮囊直立的帶叢</td><td><a class="habl" href="#ch-05">ST.9 彩骨礁</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-31">ED-06-31</a></td><td class="la">Margarotaenia cataractae</td><td>瀑簾<small>Cascade veil</small></td><td>帶葉綱</td><td>貼著瀑布垂掛的長帶</td><td><a class="habl" href="#ch-05">ST.10 霧瀑谷</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-32">ED-06-32</a></td><td class="la">Asterotaenia thermalis</td><td>泉緣星<small>Springrim star</small></td><td>帶葉綱</td><td>臺階縫隙裡的低矮叢</td><td><a class="habl" href="#ch-05">ST.11 熱泉臺地</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-33">ED-06-33</a></td><td class="la">Leucocladus silvestris</td><td>白枝<small>Whitebranch</small></td><td>原軸綱</td><td>雪白的二叉枝，成林</td><td><a class="habl" href="#ch-05">ST.12 氫泉白林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-34">ED-06-34</a></td><td class="la">Crenocyathus candidus</td><td>泉盞<small>Spring chalice</small></td><td>盞葉綱</td><td>池邊的白色盞</td><td><a class="habl" href="#ch-05">ST.12 氫泉白林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-35">ED-06-35</a></td><td class="la">Mesembrocyathus litoralis</td><td>午盞<small>Noon cup</small></td><td>盞葉綱</td><td>正午張開的盞</td><td><a class="habl" href="#ch-05">ST.13 正時潮原</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-36">ED-06-36</a></td><td class="la">Nyctarthrum margaritiferum</td><td>夜珠<small>Night bead</small></td><td>節儲綱</td><td>半埋在泥裡的成串圓節</td><td><a class="habl" href="#ch-05">ST.13 正時潮原</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-37">ED-06-37</a></td><td class="la">Acanthodendron hiemale</td><td>刺葉樹<small>Spineleaf tree</small></td><td>木軸綱</td><td>窄錐形的常綠樹</td><td><a class="habl" href="#ch-05">ST.14 霜刺林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-38">ED-06-38</a></td><td class="la">Ameibodendron autumnale</td><td>換葉樹<small>Turnleaf tree</small></td><td>木軸綱</td><td>秋季變色的落葉喬木</td><td><a class="habl" href="#ch-05">ST.15 褪青林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-06-39">ED-06-39</a></td><td class="la">Lychnocyathus resonans</td><td>響燈<small>Sounding lamp</small></td><td>盞葉綱</td><td>附生在岩壁的垂燈</td><td><a class="habl" href="#ch-05">ST.17 響燈洞窟</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-08-04">ED-08-04</a></td><td class="la">Psammocrusta glauca</td><td>結皮<small>Teal crust</small></td><td>殼衣</td><td>覆在地面的殼狀複合體</td><td><a class="habl" href="#ch-05">ST.7 霧岸沙漠</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-08-01">ED-08-01</a></td><td class="la">未定</td><td>冷光體<small>自由生活、專性各一支</small></td><td>細菌類比</td><td>住在光囊，或瑟瓦蓬蓬的皮膚光帶</td><td>隨宿主</td><td>未描述 <span class="draft">草案</span></td><td>共生體</td></tr><tr><td class="c"><a href="#ED-08-02">ED-08-02</a></td><td class="la">未定</td><td>化能菌</td><td>細菌類比</td><td>住在海溝植物的培養腔</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>共生體</td></tr><tr><td class="c"><a href="#ED-08-03">ED-08-03</a></td><td class="la">未定</td><td>光合共生體</td><td>單細胞與薄層類</td><td>住在 Verdant ssp. 的毛被與皮膚</td><td><a class="habl" href="#ch-05">ST.2 綠幕林冠</a></td><td>未描述 <span class="draft">草案</span></td><td>共生體</td></tr><tr><td class="c"><a href="#ED-07-12">ED-07-12</a></td><td class="la">未定</td><td>節肢類比</td><td>節肢類比</td><td>小型，體外有分節的硬殼</td><td><a class="habl" href="#ch-05">ST.2 綠幕林冠</a><small>其餘未定</small></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-12">ED-07-12</a></td><td class="la">未定</td><td>巨肋獸<small>暫名</small></td><td>六鰭類</td><td>海生，大型</td><td><a class="habl" href="#ch-05">ST.4 鯨骨丘陵</a><small>只有骸骨</small></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-12">ED-07-12</a></td><td class="la">未定</td><td>海溝魚群<small>暫名</small></td><td>六鰭類</td><td>海生，成群</td><td><a class="habl" href="#ch-05">ST.5 溺影海溝</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-12">ED-07-12</a></td><td class="la">未定</td><td>礁區魚群<small>暫名</small></td><td>六鰭類</td><td>海生，成群</td><td><a class="habl" href="#ch-05">ST.9 彩骨礁</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-12">ED-07-12</a></td><td class="la">未定</td><td>樹冠滑翔類<small>Canopy glider</small></td><td>六鰭類</td><td>在樹冠上空滑翔</td><td><a class="habl" href="#ch-05">ST.6 赤道低地林</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-13">ED-07-13</a></td><td class="la">Rheethmus transversus</td><td>潮篩<small>Tide sieve</small></td><td>造礁類</td><td>固著，橫對潮流濾食</td><td><a class="habl" href="#ch-05">ST.9 彩骨礁</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-13">ED-07-13</a></td><td class="la">Helicobathmus obliquus</td><td>螺階<small>Helix stair</small></td><td>造礁類</td><td>固著，螺旋斜盤</td><td><a class="habl" href="#ch-05">ST.9 彩骨礁</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr><tr><td class="c"><a href="#ED-07-14">ED-07-14</a></td><td class="la">未定</td><td>冰垂類<small>Ice pendants</small></td><td>冰垂類</td><td>固著在冰底，往下垂</td><td><a class="habl" href="#ch-05">ST.16 垂園冰棚</a></td><td>未描述 <span class="draft">草案</span></td><td>草案</td></tr></tbody>
      </table></div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="nl-h"><div class="id">■ ED-12-03　物種記錄卡：瑟瓦蓬蓬 <span class="draft">草案</span></div><span class="cap2" style="margin:0">欄位規格樣張：每筆物種資料都照這張的欄位</span></div>
      <div class="rc">
        <div class="kb txb"><div class="hd">02 分類 ｜ TAXONOMY</div><dl><div><dt>域</dt><dd><i>未定</i> 未定</dd></div><div><dt>界</dt><dd><i>未定</i> 動物</dd></div><div><dt>門</dt><dd><i>未定</i> 脊索類比</dd></div><div><dt>綱</dt><dd><i>未定</i> 六鰭類</dd></div><div><dt>目</dt><dd><i>未定</i> 未定</dd></div><div><dt>科</dt><dd><i>未定</i> 未定</dd></div><div><dt>屬</dt><dd><i>Aeluropteryx</i> 未定</dd></div><div><dt>種</dt><dd><i>Aeluropteryx serval</i> 瑟瓦蓬蓬<small>Serval Puff</small></dd></div><div><dt>亞種</dt><dd><i>未定</i> 未定<small>指名亞種（模式型）</small><small>BR Boreal ssp.</small><small>VR Verdant ssp.</small><small>TV Tidal Veil ssp.</small></dd></div><div><dt>變種</dt><dd>—</dd></div><div><dt>生態型</dt><dd>—</dd></div></dl><div class="st">分類地位 <em class="tg" style="background:var(--bg);color:var(--ink)">未描述</em> <span class="draft">草案</span></div></div>
        <div class="rc-g">
          <section><h4>01 命名</h4><dl><div><dt>條目${TERMS.code}</dt><dd><a href="#ch-07">ED-07</a></dd></div><div><dt>學名</dt><dd><i>Aeluropteryx serval</i> <span class="draft">草案</span></dd></div><div><dt>命名者與年份</dt><dd class="u">未定</dd></div><div><dt>中文名</dt><dd>瑟瓦蓬蓬</dd></div><div><dt>俗名／英文名</dt><dd>Serval Puff</dd></div><div><dt>異名（曾用名）</dt><dd class="u">—</dd></div><div><dt>語源</dt><dd>Serval（藪貓）＋ Puff（絨球）→ <a href="#ED-07-02">ED-07-02</a></dd></div><div><dt>名稱狀態</dt><dd>暫名 <span class="draft">草案</span></dd></div></dl></section>
          <section><h4>03 模式與鑑別</h4><dl><div><dt>模式產地</dt><dd class="u">未定</dd></div><div><dt>模式標本${TERMS.code}</dt><dd class="u">未定</dd></div><div><dt>鑑別特徵</dt><dd>大型耳廓、修長四肢，受驚或愉悅時蓬起的被毛與胸鬃 → <a href="#ED-07-02">ED-07-02</a> <span class="draft">草案</span></dd></div><div><dt>體型尺寸</dt><dd>與藪貓相近：肩高約 54–62 公分，體重約 7–18 公斤；亞種間的差異未定</dd></div></dl></section>
          <section><h4>04 分布與生態</h4><dl><div><dt>生物地理區</dt><dd><a href="#ch-05">ED-05</a> ST.1／ST.2／ST.3／ST.6／ST.10／ST.14／ST.15（依亞種）</dd></div><div><dt>棲息地</dt><dd><a href="#ch-05">高山／雨林／水域邊緣／熱帶森林／溪瀑／寒帶森林／溫帶森林</a></dd></div><div><dt>生活型</dt><dd>依亞種：Boreal 陸生、Verdant 棲於山區與森林、Tidal Veil 水生 <span class="draft">草案</span></dd></div><div><dt>營養方式／食性</dt><dd>Verdant ssp. 食節肢類比與樹液，兼行光合共生；Boreal ssp. 食雪下的節肢類比；Tidal Veil ssp. 食小型水生六鰭類與濾食動物 → <a href="#ED-07-07">ED-07-07</a> <span class="draft">草案</span></dd></div><div><dt>繁殖方式</dt><dd>有性生殖，XY 性別決定（基因庫）</dd></div><div><dt>共生與相互關係</dt><dd>冷光體 → <a href="#ED-07-06">ED-07-06</a>；光合共生體 → <a href="#ED-08-03">ED-08-03</a> <span class="draft">草案</span></dd></div><div><dt>活動時段／物候</dt><dd class="u">未定</dd></div></dl></section>
          <section><h4>05 登錄</h4><dl><div><dt>登錄狀態</dt><dd>已登錄</dd></div><div><dt>首次記錄</dt><dd>星盟探勘小隊 ｜ 日期未定 → <a href="#ED-10-01">ED-10-01</a></dd></div><div><dt>可否馴化</dt><dd>可 → <a href="#ch-07">ED-07 可馴化生物</a></dd></div><div><dt>保育／管制等級</dt><dd class="u">未定</dd></div><div><dt>圖版</dt><dd>圖版 07-1～07-3</dd></div><div><dt>相關條目</dt><dd><a href="#ED-07-01">ED-07-01</a>…14、<a href="#ED-10-01">ED-10-01</a></dd></div></dl></section>
        </div>
      </div></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-12-04　B 推論 <span class="draft">草案</span></div><h3>同源與趨同</h3>
      <p><b>同源</b>，由同一個祖先器官變成：</p>
      <ul>
        <li><b>光囊：</b> 垂燈樹的光珠、骨星的白色小球、釣燈的大燈、沉壺壺口的一圈，都是光囊。踩潮樹的浮囊是充氣的不育光囊。</li>
        <li><b>光珠絲：</b> 垂燈樹（<a href="#ED-06-10">ED-06-10</a>）與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）同屬木軸綱，垂絲是同一種構造。</li>
        <li><b>苞盞：</b> 聚光盞（<a href="#ED-06-12">ED-06-12</a>）與池盞（<a href="#ED-06-21">ED-06-21</a>）是近親，前者在高山聚熱，後者在水窪邊接水。</li>
        <li><b>翼：</b> 瑟瓦蓬蓬的薄膜翼與羽翼是同一個器官，見 <a href="#ED-07-10">ED-07-10</a>。</li>
      </ul>
      <p><b>趨同</b>，來源不同而長成相似的樣子：</p>
      <ul>
        <li><b>海溝的白色：</b> 溺影海溝的五種植物分屬四個綱，各自失去色素。</li>
        <li><b>儲體：</b> 節儲綱以外的綱也有膨大的儲體，見 <a href="#ED-06-05">ED-06-05</a>。</li>
        <li><b>與地球生物的相似：</b> 瑟瓦蓬蓬與哺乳類、木軸綱與地球的喬木，都沒有親緣關係。</li>
      </ul>
      ${rx([['假設','親緣的安排。'],['外推','同源與趨同的判斷，依形態推定。']],'地球的闊葉至少在四個類群裡各自演化出來。',['R22'])}</div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`,
 '13':`<div class="ttl"><h2 class="lg"><span class="w">reference//</span><wbr><span class="w">sources</span></h2><div class="rt"><b>現實對照與參考文獻</b><span>ED-13</span></div></div>
  <div class="pair"></div>
  <div class="flds">
    <div><i>文獻</i><b>62 筆</b></div>
    <div><i>核對</i><b>多數只到書目</b></div>
    <div><i>條目</i><b>ED-13-01…03</b></div>
    <div class="ar">↘</div>
  </div>
  <div class="thick"></div>
  <div class="mos">
    <div class="wb s6"><div class="id">■ ED-13-01　— <span class="draft">草案</span></div><h3>引用與核對</h3>
      <p>各條目的「現實對照」列出地球上的對應例子與文獻${TERMS.code}（R 加數字），書目見 <a href="#ED-13-03">ED-13-03</a>。設定類別的定義見 <a href="#ED-00-07">ED-00-07</a>。</p>
      <p>文獻支持的是地球上的事實，不是本星的設定。一篇文獻能說明某種現象存在，不能證明本星也如此。</p>
      <p>多數文獻只核對到書目：確認該文存在，主題與結論符合引用的方向，沒有讀全文。例外標在各筆下方。${TERMS.code}不連續，缺號是查過而沒有採用的文獻。寫「文獻：未附」的條目，依據是一般知識或由本星的數值推算。</p></div>
    <div class="wb s6"><div class="id">■ ED-13-02　— <span class="draft">草案</span></div><h3>解釋最牽強的設定</h3>
      <p>以下各項有解釋，但解釋不完整。它們不列為異常，因為異常只用於 <a href="#ED-09-08">ED-09-08</a> 所列的範圍。</p>
      <ul>
        <li><b>與哺乳類的相似：</b> 趨同與選育不足以說明臉部相似的程度，見 <a href="#ED-07-11">ED-07-11</a>。</li>
        <li><b>一日 26 小時：</b> 需要假設自轉的減速比預期慢，見 <a href="#ED-02-01">ED-02-01</a>。</li>
        <li><b>孟德爾遺傳：</b> 外星生物剛好是二倍體並依孟德爾遺傳，只能設定，見 <a href="#ED-07-03">ED-07-03</a>。</li>
        <li><b>裂殼穹的外形：</b> 像薄殼，不像熱液煙囪，見 <a href="#ED-05-07">ED-05-07</a>。</li>
        <li><b>葉與苞：</b> 與地球植物的葉與花很像，以趨同解釋，見 <a href="#ED-06-01">ED-06-01</a>。</li>
        <li><b>幾乎都會發光的植物：</b> 地球沒有整個類群都發光的例子，見 <a href="#ED-06-02">ED-06-02</a>。</li>
        <li><b>冰上的植物：</b> 地球沒有大型植物長在冰上，見 <a href="#ED-06-28">ED-06-28</a>。</li>
        <li><b>陸上的化能林：</b> 有日光可用卻不行光合作用，理由最弱，見 <a href="#ED-05-14">ED-05-14</a>。</li>
        <li><b>礁的顏色層：</b> 色素要留在骨骼裡很久才看得到，見 <a href="#ED-05-11">ED-05-11</a>。</li>
      </ul></div>
  </div>
  <div class="mos">
    <div class="wb s12"><div class="id">■ ED-13-03　— <span class="draft">草案</span></div><h3>文獻清單</h3>
      <div class="tw"><table class="ntb" style="min-width:0"><thead><tr><th>${TERMS.code}</th><th>文獻</th></tr></thead><tbody><tr><td class="c">R6</td><td style="overflow-wrap:anywhere">Domingos R. C., Winter O. C., Yokoyama T. (2006). Stable satellites around extrasolar giant planets. MNRAS 373:1227–1234.<small>核對：全文（部分）　｜　引用：<a href="#ED-02-02">ED-02-02</a></small></td></tr><tr><td class="c">R7</td><td style="overflow-wrap:anywhere">Cuntz M., Guinan E. F. (2016). About exobiology: the case for dwarf K stars. ApJ 827:79. https://arxiv.org/abs/1606.09580<small>核對：書目　｜　引用：<a href="#ED-01-01">ED-01-01</a></small></td></tr><tr><td class="c">R8</td><td style="overflow-wrap:anywhere">Arney G. N. (2019). The K dwarf advantage for biosignatures on directly imaged exoplanets. ApJL 873:L7. https://doi.org/10.3847/2041-8213/ab0651<small>核對：書目　｜　引用：<a href="#ED-01-01">ED-01-01</a></small></td></tr><tr><td class="c">R9</td><td style="overflow-wrap:anywhere">Lineweaver C. H., Fenner Y., Gibson B. K. (2004). The Galactic habitable zone and the age distribution of complex life in the Milky Way. Science 303:59–62. https://arxiv.org/abs/astro-ph/0401024<small>核對：書目　｜　引用：<a href="#ED-01-03">ED-01-03</a></small></td></tr><tr><td class="c">R10</td><td style="overflow-wrap:anywhere">Fischer D. A., Valenti J. (2005). The planet–metallicity correlation. ApJ 622:1102–1117.<small>核對：全文（部分）　｜　引用：<a href="#ED-01-03">ED-01-03</a>、<a href="#ED-02-07">ED-02-07</a></small></td></tr><tr><td class="c">R11</td><td style="overflow-wrap:anywhere">Pecaut M. J., Mamajek E. E. (2013). 矮星的色溫序列；Mamajek 的 K2V 筆記。https://www.pas.rochester.edu/~emamajek/spt/K2V.txt<small>核對：數值部分為二手　｜　引用：<a href="#ED-01-01">ED-01-01</a></small></td></tr><tr><td class="c">R12</td><td style="overflow-wrap:anywhere">Kopparapu R. K. 等 (2013). Habitable zones around main-sequence stars: new estimates. ApJ 765:131. https://arxiv.org/abs/1301.6674；係數用 Kopparapu 等 (2014) ApJL 787:L29. https://arxiv.org/abs/1404.5292<small>核對：書目　｜　引用：<a href="#ED-02-05">ED-02-05</a>、<a href="#ED-03-02">ED-03-02</a></small></td></tr><tr><td class="c">R15</td><td style="overflow-wrap:anywhere">Rimmer P. B. 等 (2018). The origin of RNA precursors on exoplanets. Science Advances 4:eaar3302. https://arxiv.org/abs/1808.02718<small>核對：書目　｜　引用：<a href="#ED-01-01">ED-01-01</a>、<a href="#ED-04-03">ED-04-03</a></small></td></tr><tr><td class="c">R16</td><td style="overflow-wrap:anywhere">Lane N., Martin W. (2010). The energetics of genome complexity. Nature 467:929–934. https://doi.org/10.1038/nature09486<small>核對：書目　｜　引用：<a href="#ED-04-04">ED-04-04</a></small></td></tr><tr><td class="c">R17</td><td style="overflow-wrap:anywhere">Kiang N. Y. 等 (2007). Spectral signatures of photosynthesis. I／II. Astrobiology 7(1):222–251、252–274. https://arxiv.org/abs/astro-ph/0701391<small>核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a></small></td></tr><tr><td class="c">R18</td><td style="overflow-wrap:anywhere">Arp T. B. 等 (2020). Quieting a noisy antenna reproduces photosynthetic light-harvesting spectra. Science 368:1490–1495. https://arxiv.org/abs/1912.12281<small>核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a></small></td></tr><tr><td class="c">R19</td><td style="overflow-wrap:anywhere">Collier J. L., Grossman A. R. (1992). Chlorosis induced by nutrient deprivation in Synechococcus sp. strain PCC 7942: not all bleaching is the same. J. Bacteriol. 174:4718–4726. https://pmc.ncbi.nlm.nih.gov/articles/PMC206268<small>核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a>、<a href="#ED-06-19">ED-06-19</a>、<a href="#ED-06-38">ED-06-38</a></small></td></tr><tr><td class="c">R20</td><td style="overflow-wrap:anywhere">Kevan P. G. (1975). Sun-tracking solar furnaces in high arctic flowers: significance for pollination and insects. Science 189:723–726.<small>核對：摘要　｜　引用：<a href="#ED-06-12">ED-06-12</a></small></td></tr><tr><td class="c">R21</td><td style="overflow-wrap:anywhere">Oliveira A. G. 等 (2015). Circadian control sheds light on fungal bioluminescence. Current Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC4382382；反例：Omphalotus nidiformis 的研究（IMA Fungus, 2016）<small>核對：書目　｜　引用：<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-20">ED-06-20</a>、<a href="#ED-08-01">ED-08-01</a>、<a href="#ED-06-36">ED-06-36</a></small></td></tr><tr><td class="c">R22</td><td style="overflow-wrap:anywhere">Tomescu A. M. F. (2009). Megaphylls, microphylls and the evolution of leaf development. Trends in Plant Science 14:5–12；Boyce C. K., Knoll A. H. (2002). Paleobiology 28:70–100；頂枝學說：Zimmermann W. (1930) Die Phylogenie der Pflanzen、(1952) Palaeobotanist 1:456–470<small>核對：書目　｜　引用：<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-15">ED-06-15</a>、<a href="#ED-12-04">ED-12-04</a></small></td></tr><tr><td class="c">R23</td><td style="overflow-wrap:anywhere">Beatty J. T. 等 (2005). An obligately photosynthetic bacterial anaerobe from a deep-sea hydrothermal vent. PNAS 102:9306–9310. https://pmc.ncbi.nlm.nih.gov/articles/PMC1166624<small>核對：書目　｜　引用：<a href="#ED-05-07">ED-05-07</a></small></td></tr><tr><td class="c">R24</td><td style="overflow-wrap:anywhere">Kelley D. S. 等 (2005). A serpentinite-hosted ecosystem: the Lost City hydrothermal field. Science 307:1428–1434.<small>核對：全文（部分）　｜　引用：<a href="#ED-03-04">ED-03-04</a>、<a href="#ED-04-03">ED-04-03</a>、<a href="#ED-05-07">ED-05-07</a>、<a href="#ED-06-15">ED-06-15</a></small></td></tr><tr><td class="c">R25</td><td style="overflow-wrap:anywhere">Dubilier N., Bergin C., Lott C. (2008). Symbiotic diversity in marine animals: the art of harnessing chemosynthesis. Nature Reviews Microbiology 6:725–740. https://doi.org/10.1038/nrmicro1992<small>核對：書目　｜　引用：<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-06-14">ED-06-14</a>、<a href="#ED-06-16">ED-06-16</a>、<a href="#ED-08-02">ED-08-02</a>、<a href="#ED-06-34">ED-06-34</a></small></td></tr><tr><td class="c">R26</td><td style="overflow-wrap:anywhere">Merckx V.（編）(2013). Mycoheterotrophy: The Biology of Plants Living on Fungi. Springer。種數出自 Jacquemyn、Merckx (2019)，由 2020 年的回顧轉述<small>核對：書目；種數為二手　｜　引用：<a href="#ED-06-03">ED-06-03</a>、<a href="#ED-08-02">ED-08-02</a>、<a href="#ED-06-33">ED-06-33</a></small></td></tr><tr><td class="c">R27</td><td style="overflow-wrap:anywhere">Kerney R. 等 (2011). Intracellular invasion of green algae in a salamander host. PNAS 108:6497–6502. https://pmc.ncbi.nlm.nih.gov/articles/PMC3080989<small>核對：書目　｜　引用：<a href="#ED-07-07">ED-07-07</a>、<a href="#ED-08-03">ED-08-03</a></small></td></tr><tr><td class="c">R29</td><td style="overflow-wrap:anywhere">Suutari M. 等 (2010). BMC Evolutionary Biology 10:86（樹懶毛的綠藻）；Pauli J. N. 等 (2014). A syndrome of mutualism reinforces the lifestyle of a sloth. Proc. R. Soc. B 281:20133006<small>核對：書目　｜　引用：<a href="#ED-07-07">ED-07-07</a>、<a href="#ED-08-03">ED-08-03</a></small></td></tr><tr><td class="c">R30</td><td style="overflow-wrap:anywhere">Buffa V., Frey E., Steyer J.-S., Laurin M. (2022). Journal of Vertebrate Paleontology 42(1):e2108713；Pritchard 等 (2021). PeerJ 9:e11413<small>核對：書目　｜　引用：<a href="#ED-07-09">ED-07-09</a></small></td></tr><tr><td class="c">R31</td><td style="overflow-wrap:anywhere">Sansom R. S., Gabbott S. E., Purnell M. A. (2013). Unusual anal fin in a Devonian jawless vertebrate reveals complex origins of paired appendages. Biology Letters 9:20130002.<small>核對：書目　｜　引用：<a href="#ED-07-09">ED-07-09</a></small></td></tr><tr><td class="c">R32</td><td style="overflow-wrap:anywhere">Bachtrog D. 等 (2014). Sex determination: why so many ways of doing it? PLoS Biology 12:e1001899. https://pmc.ncbi.nlm.nih.gov/articles/PMC4077654<small>核對：書目　｜　引用：<a href="#ED-07-12">ED-07-12</a></small></td></tr><tr><td class="c">R33</td><td style="overflow-wrap:anywhere">Mou C. 等 (2011). Cryptic patterning of avian skin confers a developmental facility for loss of neck feathering. PLoS Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC3057954<small>核對：書目　｜　引用：<a href="#ED-07-10">ED-07-10</a></small></td></tr><tr><td class="c">R34</td><td style="overflow-wrap:anywhere">Cooper R. L., Milinkovitch M. C. (2023). Transient agonism of the sonic hedgehog pathway triggers a permanent transition of skin appendage fate in the chicken embryo. Science Advances 9:eadg9619.<small>核對：書目　｜　引用：<a href="#ED-07-10">ED-07-10</a></small></td></tr><tr><td class="c">R35</td><td style="overflow-wrap:anywhere">Küpper C. 等 (2016). A supergene determines highly divergent male reproductive morphs in the ruff. Nature Genetics 48:79–83；Lamichhaney S. 等 (2016) 同期 84–88<small>核對：書目　｜　引用：<a href="#ED-07-08">ED-07-08</a></small></td></tr><tr><td class="c">R36</td><td style="overflow-wrap:anywhere">Colosimo P. F. 等 (2005). Widespread parallel evolution in sticklebacks by repeated fixation of Ectodysplasin alleles. Science 307:1928–1933<small>核對：摘要　｜　引用：<a href="#ED-07-08">ED-07-08</a></small></td></tr><tr><td class="c">R37</td><td style="overflow-wrap:anywhere">Wilkins A. S., Wrangham R. W., Fitch W. T. (2014). The "domestication syndrome" in mammals. Genetics 197:795–808. https://pmc.ncbi.nlm.nih.gov/articles/PMC4096361<small>核對：書目　｜　引用：<a href="#ED-07-04">ED-07-04</a>、<a href="#ED-07-11">ED-07-11</a></small></td></tr><tr><td class="c">R38</td><td style="overflow-wrap:anywhere">Baker L. J. 等 (2019). Diverse deep-sea anglerfishes share a genetically reduced luminous symbiont that is acquired from the environment. eLife 8:e47606.<small>核對：書目　｜　引用：<a href="#ED-06-17">ED-06-17</a>、<a href="#ED-07-06">ED-07-06</a>、<a href="#ED-08-01">ED-08-01</a></small></td></tr><tr><td class="c">R39</td><td style="overflow-wrap:anywhere">Pyenson N. D. 等 (2014). Repeated mass strandings of Miocene marine mammals from Atacama Region of Chile point to sudden death at sea. Proc. R. Soc. B 281:20133316. https://pmc.ncbi.nlm.nih.gov/articles/PMC3953850<small>核對：書目　｜　引用：<a href="#ED-05-05">ED-05-05</a></small></td></tr><tr><td class="c">R40</td><td style="overflow-wrap:anywhere">Smith C. R., Baco A. R. (2003). Ecology of whale falls at the deep-sea floor. Oceanography and Marine Biology: An Annual Review 41:311–354.<small>核對：書目　｜　引用：<a href="#ED-06-23">ED-06-23</a>、<a href="#ED-08-04">ED-08-04</a></small></td></tr><tr><td class="c">R41</td><td style="overflow-wrap:anywhere">Chandler V. L. (2007). Paramutation: from maize to mice. Cell 128:641–645；Rutherford S. L., Lindquist S. (1998). Hsp90 as a capacitor for morphological evolution. Nature 396:336–342<small>核對：書目　｜　引用：<a href="#ED-09-03">ED-09-03</a>、<a href="#ED-09-07">ED-09-07</a></small></td></tr><tr><td class="c">R42</td><td style="overflow-wrap:anywhere">Taboada C. 等 (2022). Glassfrogs conceal blood in their liver to maintain transparency. Science. https://doi.org/10.1126/science.abl6620<small>核對：書目　｜　引用：<a href="#ED-09-07">ED-09-07</a></small></td></tr><tr><td class="c">R44</td><td style="overflow-wrap:anywhere">Davies J. H., Davies D. R. (2010). Earth's surface heat flux. Solid Earth 1:5–24<small>核對：摘要　｜　引用：<a href="#ED-03-03">ED-03-03</a></small></td></tr><tr><td class="c">R45</td><td style="overflow-wrap:anywhere">Skinner R. H., Nelson C. J. (1995). Crop Science 35:4–10（禾草）；Steinbiß 與 Schmitz (1974). Helgoländer wiss. Meeresunters. 26:134–152（海帶）<small>核對：摘要　｜　引用：<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-14">ED-06-14</a>、<a href="#ED-06-19">ED-06-19</a>、<a href="#ED-06-30">ED-06-30</a>、<a href="#ED-06-31">ED-06-31</a></small></td></tr><tr><td class="c">R46</td><td style="overflow-wrap:anywhere">Egbert K. J., Martin C. E., Vogelmann T. C. (2008). J. Exp. Bot. 59:1863；Martin C. E. 等 (2013). Plant Biology 15:243<small>核對：摘要　｜　引用：<a href="#ED-06-11">ED-06-11</a></small></td></tr><tr><td class="c">R47</td><td style="overflow-wrap:anywhere">Berger A. 等 (2021). 火體蟲發光共生菌，Frontiers in Marine Science, doi:10.3389/fmars.2021.606818；Koga R. 等 (2012). PNAS 109:E1230（蚜蟲 Buchnera 傳給胚胎）<small>核對：全文或摘要　｜　引用：<a href="#ED-07-06">ED-07-06</a>、<a href="#ED-08-01">ED-08-01</a></small></td></tr><tr><td class="c">R48</td><td style="overflow-wrap:anywhere">Yang Z. 等 (2019). Nature Ecology &amp; Evolution 3:24–30；反方：Unwin D. M., Martill D. M. (2020). 同刊 4:1590<small>核對：摘要　｜　引用：<a href="#ED-07-11">ED-07-11</a></small></td></tr><tr><td class="c">R49</td><td style="overflow-wrap:anywhere">Sallembien Q. 等 (2022). Chem. Soc. Rev. 51:3436–3476<small>核對：摘要　｜　引用：<a href="#ED-04-02">ED-04-02</a></small></td></tr><tr><td class="c">R50</td><td style="overflow-wrap:anywhere">Gaillard F., Scaillet B., Arndt N. T. (2011). Nature 478:229；Lyons T. W. 等 (2014). Nature 506:307–315<small>核對：摘要　｜　引用：<a href="#ED-04-05">ED-04-05</a></small></td></tr><tr><td class="c">R53</td><td style="overflow-wrap:anywhere">Nürnberg D. J. 等 (2018). Photochemistry beyond the red limit in chlorophyll f–containing photosystems. Science 360:1210–1213；Kühl M. 等 (2020). eLife 9:e50871<small>核對：摘要　｜　引用：<a href="#ED-05-08">ED-05-08</a></small></td></tr><tr><td class="c">R54</td><td style="overflow-wrap:anywhere">Rodriguez-Caballero E. 等 (2018). Dryland photoautotrophic soil surface communities endangered by global change. Nature Geoscience 11:185–189<small>核對：書目；12% 為他文轉引　｜　引用：<a href="#ED-05-09">ED-05-09</a></small></td></tr><tr><td class="c">R55</td><td style="overflow-wrap:anywhere">Nørgaard T., Dacke M. (2010). Fog-basking behaviour and water collection efficiency in Namib Desert Darkling beetles. Frontiers in Zoology 7:23<small>核對：摘要　｜　引用：<a href="#ED-05-09">ED-05-09</a>、<a href="#ED-06-26">ED-06-26</a></small></td></tr><tr><td class="c">R56</td><td style="overflow-wrap:anywhere">Joshi M. M., Haberle R. M. (2012). Astrobiology 12:3–8；Shields A. L. 等 (2013). Astrobiology 13:715–739<small>核對：摘要；主題為 M 型星　｜　引用：<a href="#ED-05-10">ED-05-10</a></small></td></tr><tr><td class="c">R57</td><td style="overflow-wrap:anywhere">Williamson C. J. 等 (2020). Algal photophysiology drives darkening and melt of the Greenland Ice Sheet. PNAS 117:5694–5705；Peter E. K. 等 (2024). Metabolomics 20:98<small>核對：摘要　｜　引用：<a href="#ED-05-10">ED-05-10</a></small></td></tr><tr><td class="c">R58</td><td style="overflow-wrap:anywhere">Cook J. 等 (2016). Cryoconite: the dark biological secret of the cryosphere. Progress in Physical Geography 40:66–111<small>核對：摘要　｜　引用：<a href="#ED-05-10">ED-05-10</a></small></td></tr><tr><td class="c">R59</td><td style="overflow-wrap:anywhere">Salih A. 等 (2000). Fluorescent pigments in corals are photoprotective. Nature 408:850–853<small>核對：書目　｜　引用：<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-07-13">ED-07-13</a></small></td></tr><tr><td class="c">R60</td><td style="overflow-wrap:anywhere">Smith E. G. 等 (2013). Coral Reefs 32:463–474<small>核對：摘要　｜　引用：<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-07-13">ED-07-13</a></small></td></tr><tr><td class="c">R61</td><td style="overflow-wrap:anywhere">Hovi A., Rautiainen M. (2020). Spectral composition of shortwave radiation transmitted by forest canopies. Trees 34:1499–1506<small>核對：摘要　｜　引用：<a href="#ED-05-08">ED-05-08</a></small></td></tr><tr><td class="c">R62</td><td style="overflow-wrap:anywhere">Grossman A. R. (2003). A molecular understanding of complementary chromatic adaptation. Photosynthesis Research 76:207–215<small>核對：摘要　｜　引用：<a href="#ED-05-11">ED-05-11</a></small></td></tr><tr><td class="c">R63</td><td style="overflow-wrap:anywhere">Nugent P. W., Shaw J. A., Vollmer M. (2015). Colors of thermal pools at Yellowstone National Park. Applied Optics 54:B128–B139<small>核對：摘要　｜　引用：<a href="#ED-05-13">ED-05-13</a></small></td></tr><tr><td class="c">R64</td><td style="overflow-wrap:anywhere">Kraus E. A. 等 (2021). Molecular evidence for an active microbial methane cycle in subsurface serpentinite-hosted groundwaters in the Samail Ophiolite, Oman. Applied and Environmental Microbiology 87:e02068-20<small>核對：摘要　｜　引用：<a href="#ED-05-14">ED-05-14</a></small></td></tr><tr><td class="c">R65</td><td style="overflow-wrap:anywhere">Rock A., Wilcockson D., Last K. S. (2022). Towards an understanding of circatidal clocks. Frontiers in Physiology 13:830107<small>核對：摘要　｜　引用：<a href="#ED-05-15">ED-05-15</a></small></td></tr><tr><td class="c">R69</td><td style="overflow-wrap:anywhere">Daly M., Rack F., Zook R. (2013). Edwardsiella andrillae, a new species of sea anemone from Antarctic ice. PLoS ONE 8:e83476<small>核對：摘要　｜　引用：<a href="#ED-05-18">ED-05-18</a>、<a href="#ED-07-14">ED-07-14</a></small></td></tr><tr><td class="c">R70</td><td style="overflow-wrap:anywhere">Arrigo K. R. (2014). Sea ice ecosystems. Annual Review of Marine Science 6:439–467<small>核對：摘要　｜　引用：<a href="#ED-05-18">ED-05-18</a></small></td></tr><tr><td class="c">R71</td><td style="overflow-wrap:anywhere">Sarbu S. M., Kane T. C., Kinkle B. K. (1996). A chemoautotrophically based cave ecosystem. Science 272:1953–1955<small>核對：摘要　｜　引用：<a href="#ED-05-19">ED-05-19</a></small></td></tr><tr><td class="c">R72</td><td style="overflow-wrap:anywhere">Hoch W. A., Zeldin E. L., McCown B. H. (2001). Physiological significance of anthocyanins during autumnal leaf senescence. Tree Physiology 21:1–8<small>核對：摘要　｜　引用：<a href="#ED-05-17">ED-05-17</a>、<a href="#ED-06-38">ED-06-38</a></small></td></tr><tr><td class="c">R73</td><td style="overflow-wrap:anywhere">Valiadi M., Iglesias-Rodriguez D. (2013). Understanding bioluminescence in dinoflagellates—How far have we come? Microorganisms 1:3–25<small>核對：摘要　｜　引用：<a href="#ED-05-19">ED-05-19</a>、<a href="#ED-06-39">ED-06-39</a></small></td></tr><tr><td class="c">R74</td><td style="overflow-wrap:anywhere">Millard A. R., Hedges R. E. M. (1996). A diffusion-adsorption model of uranium uptake by archaeological bone. Geochimica et Cosmochimica Acta 60:2139–2152<small>核對：摘要　｜　引用：<a href="#ED-09-05">ED-09-05</a>、<a href="#ED-09-09">ED-09-09</a></small></td></tr><tr><td class="c">R75</td><td style="overflow-wrap:anywhere">Huntley D. J., Godfrey-Smith D. I., Thewalt M. L. W. (1985). Optical dating of sediments. Nature 313:105–107<small>核對：書目　｜　引用：<a href="#ED-09-09">ED-09-09</a></small></td></tr><tr><td class="c">R76</td><td style="overflow-wrap:anywhere">Cigna A. A. (2005). Radon in caves. International Journal of Speleology 34:1–18<small>核對：摘要　｜　引用：<a href="#ED-09-09">ED-09-09</a></small></td></tr></tbody></table></div></div>
  </div>
  <div class="mos"><div class="s12 tail"><span class="bc"></span></div></div>`}};}
function edbMedia(){if(EDB.m)return EDB.m;
 const F=EDB.f,blob=EDB.blob||(EDB.blob={});
 const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const noVid=u=>!u||rm()||!!(navigator.connection&&navigator.connection.saveData)||matchMedia('(max-width:759px)').matches;
 let io=null,tio=null,inView=true,cur=null;const turnVs=new Set();
  
 const hero=box=>{const v=box&&box.querySelector('#edb-landv');if(!v)return;cur=v;const u=F.src(F.vid());if(noVid(u)){v.pause();return;}
  if(v.dataset.v!==u){v.classList.remove('on');v.dataset.v=u;v.src=u;}
  if(EDB.im&&EDB.im.busy()){v.pause();return;} 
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
 const stop=()=>{if(EDB.im)EDB.im.end(true); turnsOff();if(io){io.disconnect();io=null;}if(cur){cur.pause();cur.removeAttribute('src');cur.load();cur=null;}};
 return EDB.m={init,hero,turns,turnsOff,stop};}
function edbIntro(){if(EDB.im)return EDB.im;
 const F=EDB.f,CHAIN=['img/intro/alpine-first.mp4','img/intro/rain-mid.mp4','img/intro/water-last.mp4'],LEAD=.15;
 let it=null;
 const can=()=>!!F.src(CHAIN[0]);
 const busy=()=>!!(it&&!it.done);
 const end=fast=>{const x=it;if(!x||x.done)return;x.done=true;clearInterval(x.tick);x.el.classList.remove('in');x.el.querySelectorAll('video').forEach(v=>v.pause());
  const rm=()=>{x.el.remove();if(it===x)it=null;};if(fast)rm();else setTimeout(rm,950);
  if(x.box.isConnected)edbMedia().hero(x.box);};
 const play=box=>{if(busy()||!can())return;const hero=box.querySelector('#edb-hero');if(!hero)return;
  edbMedia().turnsOff();EDB.f.setB(box,-1);
  const el=document.createElement('div');el.className='intro';
  el.innerHTML='<video muted playsinline preload="auto"></video><video muted playsinline preload="auto"></video><span class="wait">開場載入中…</span><button type="button" class="skip">跳過 ▸</button>';
  hero.appendChild(el);const x=it={el,box,done:false,t0:Date.now()},vs=el.querySelectorAll('video');
  el.querySelector('.skip').onclick=()=>end(false);
  const lm=box.querySelector('#edb-landv');if(lm)lm.pause();
  let i=0,cur=vs[0],nxt=vs[1],seamBusy=false,old=null,fadeAt=-1;
  const sm=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t);};
  const seam=()=>{if(seamBusy||x.done||!nxt)return;seamBusy=true;const p=nxt.play();(p||Promise.resolve()).then(()=>{if(x.done)return;old=cur;fadeAt=-1;old.style.zIndex=2;nxt.style.zIndex=1;nxt.classList.add('on');cur=nxt;nxt=null;i++;seamBusy=false;}).catch(()=>end(false));};
  const loop=()=>{if(x.done)return;
   if(old){if(fadeAt<0&&(old.ended||old.currentTime>=old.duration-.03))fadeAt=cur.currentTime;
    if(fadeAt>=0){const a=1-sm(0,.8,cur.currentTime-fadeAt),o=a*a;old.style.opacity=o;
     if(o<=.001){old.classList.remove('on');old.style.opacity='';old.style.zIndex='';nxt=old;old=null;if(i+1<CHAIN.length){nxt.src=F.src(CHAIN[i+1]);nxt.load();}else nxt=null;}}}
   else if(cur.duration){const left=cur.duration-cur.currentTime;if(i<CHAIN.length-1){if(left<=LEAD)seam();}else if(left<=.03||cur.ended)end(false);}
   requestAnimationFrame(loop);};
  vs.forEach(v=>{v.addEventListener('ended',()=>{if(v===cur&&i>=CHAIN.length-1)end(false);});v.addEventListener('error',()=>end(false));});
  cur.src=F.src(CHAIN[0]);nxt.src=F.src(CHAIN[1]);nxt.load();
  cur.addEventListener('playing',()=>{cur.classList.add('on');el.classList.add('in');},{once:true});
  const p=cur.play();if(p)p.catch(()=>end(false));requestAnimationFrame(loop);
  x.tick=setInterval(()=>{if(!box.isConnected||Date.now()-x.t0>60000)end(true);},500);};
  
 const auto=box=>{let seen=false;try{seen=sessionStorage.getItem('edbIntro')==='1';sessionStorage.setItem('edbIntro','1');}catch(e){}
  if(seen||!can()||matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData)||matchMedia('(max-width:759px)').matches)return;play(box);};
  
 const btn=box=>{const rd=box.querySelector('#edb-rd');if(!rd||!can()||rd.querySelector('#edb-replay'))return;rd.insertAdjacentHTML('beforeend','<button type="button" id="edb-replay">↻ 重播登陸</button>');};
 return EDB.im={play,end,busy,auto,btn,CHAIN};}
;GH_PK["edb"].ok=1;