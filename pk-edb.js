function edbOpen(box){const F=EDB.f||(EDB.f=(()=>{
  
 const doc=()=>{const o=typeof PUB!=='undefined'&&PUB.site&&PUB.site.ecoHide||{},h={ch:o.ch||[],hab:o.hab||[]},k=JSON.stringify(h);if(EDB.d&&EDB.hk===k)return EDB.d;
  const z=edbDoc(),e=LANG.en?LANG.en.doc(z):z,d=z.cut?z.cut(e,h,z,e!==z):Object.assign({},z,e);CH=d.chs;B=d.b;LAND=d.land;if(EDB.hk!==k)EDB.b=-1;EDB.hk=k;return EDB.d=d;};
  
 let CH=[],B=[],LAND={};
  
 const src=p=>{const r=String(p||'').replace(/^img\//,'').replace(/\.png$/i,'.webp'); return(EDB.base||'eco/')+r;};
  
 const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><pattern id="p" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#d8d7d0"/><rect width="1" height="12" fill="#b9b8b1"/></pattern></defs><rect width="400" height="300" fill="url(#p)"/><rect x="128" y="138" width="144" height="24" fill="#121211"/><text x="200" y="155" fill="#f2f1ec" font-family="monospace" font-size="12" text-anchor="middle">影像在公開站</text></svg>');
 const phU=()=>document.documentElement.dataset.lang==='en'?PH.replace(encodeURIComponent('影像在公開站'),encodeURIComponent('Image on public site')).replace(encodeURIComponent('x="128"'),encodeURIComponent('x="118"')).replace(encodeURIComponent('width="144"'),encodeURIComponent('width="164"')):PH; 
 const imgs=el=>{el.querySelectorAll('img[data-es]').forEach(i=>{const u=src(i.dataset.es);if(i.dataset.on===u&&i.getAttribute('src'))return;i.dataset.on=u;i.onerror=()=>{i.onerror=null;i.src=phU();};i.src=u||phU();});
  el.querySelectorAll('video[data-ep]').forEach(v=>{v.poster=src(v.dataset.ep)||phU();});};
  
 const arrows=box=>{const thv=box.querySelector('#edb-thv');if(!thv)return;const a=box.querySelectorAll('#edb-ths .ar-b');if(a.length<2)return;const max=thv.scrollWidth-thv.clientWidth;a[0].disabled=thv.scrollLeft<=1;a[1].disabled=max<=1||thv.scrollLeft>=max-1;};
  
 const setC=(box,c,scroll)=>{doc();if(!CH.length)return;if(!CH.some(x=>x[0]===c))c=CH.some(x=>x[0]==='07')?'07':CH[0][0];EDB.ch=c;const pg=box.querySelector('#edb-pages');if(!pg)return;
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
 return{open,setC,setB,src,imgs,go,PH,hab:id=>{doc();return B.findIndex(b=>b.id===id);},clip:(id,k)=>{doc();const b=B.find(x=>x.id===id);return b&&b.intro&&b.intro[k]||'';}, vid:()=>(B[EDB.b]||LAND).vid};})());
 F.open(box);}
function edbDoc(){return {"css":"","hero":"","foot":"","ch":{},"chs":[],"b":[],"land":{}};}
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
 const F=EDB.f,LEAD=.15,ids=()=>{const a=typeof PUB!=='undefined'&&PUB.site&&PUB.site.ecoIntro;return Array.isArray(a)&&a.length===3?a.map(String):['1','2','3'];},chain=()=>ids().map((id,k)=>F.clip(id,k));
 let it=null;
 const can=()=>chain().every(Boolean); 
 const busy=()=>!!(it&&!it.done);
 const end=fast=>{const x=it;if(!x||x.done)return;x.done=true;clearInterval(x.tick);x.el.classList.remove('in');x.el.querySelectorAll('video').forEach(v=>v.pause());
  const rm=()=>{x.el.remove();if(it===x)it=null;};if(fast)rm();else setTimeout(rm,950);
  if(x.box.isConnected)edbMedia().hero(x.box);};
 const play=box=>{if(busy()||!can())return;const hero=box.querySelector('#edb-hero');if(!hero)return;
  const CHAIN=chain(),to=ids()[2];edbMedia().turnsOff();F.setB(box,to==='3'?-1:F.hab(to));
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
 return EDB.im={play,end,busy,auto,btn,chain};}
;GH_PK["edb"].ok=1;