function hmCss(){if(document.getElementById('hm-css'))return;const st=document.createElement('style');st.id='hm-css';st.textContent=hmCssText();document.head.appendChild(st);}
function hmFrame(){ if(HM.src)return HM.src;if(HM.fu)return HM.fu;let u=hmFrameUrl();
 if(/^data:/.test(u)){try{const b=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);u=URL.createObjectURL(new Blob([a],{type:'image/webp'}));}catch(e){}}return HM.fu=u;}
function hmTabSet(){const T={};pubTabs().forEach(t=>T[t[0]]=1);return T;}
function hmRecs(sp,T){const R=[];
 if(T.catalog)(PUB.inds||[]).forEach((x,i)=>R.push({t:'ind',id:x.id,ix:i,at:hmDay(x)||String(x.born||'').slice(0,10),x,name:x.nick||x.id,en:x.variant||'',code:x.id,
  sub:String(x.zhC||x.zh||'').split('·').map(s=>s.trim()).filter(Boolean).slice(0,3).join(' · '),hab:((x.birthHab||x.hab)||{}).name||'',img:(x.ca&&x.ca.u)||(x.imgs&&x.imgs[0])||x.img||x.sil||''}));
 if(T.hab)(sp.habitats||[]).forEach((h,i)=>R.push({t:'hab',id:h.code,ix:i,at:hmDay(h),x:h,name:h.name||h.code,en:h.en||'',code:h.code,sub:[h.zone,h.type].filter(Boolean).join(' · '),img:h.img||''}));
 if(T.items)(sp.items||[]).forEach((it,i)=>R.push({t:'item',id:it.id,ix:i,at:hmDay(it),x:it,name:it.name||it.id,en:it.en||'',code:it.id,sub:it.kind||'',img:it.img||it.sil||''}));
 if(T.acc)pubAccFor(sp).forEach((a,i)=>R.push({t:'acc',id:a.id,ix:i,at:hmDay(a),x:a,name:a.name||a.id,en:a.en||'',code:a.id,sub:a.kind||'',img:a.img||a.sil||''}));
 const pri={ind:0,hab:1,item:2,acc:3};return R.sort((a,b)=>(b.at||'').localeCompare(a.at||'')||pri[a.t]-pri[b.t]||a.ix-b.ix);}
function hmRows(recs){const rows=[];for(const r of recs){const p=rows[rows.length-1];if(p&&r.t==='acc'&&p.t==='acc'&&p.at&&p.at===r.at){p.more=(p.more||0)+1;continue;}rows.push({...r});}
 return rows.slice(0,8);}
function hmData(sp){const site=PUB.site||{},T=hmTabSet(),recs=hmRecs(sp,T);const habs=T.hab?(sp.habitats||[]):[];
 return{T,recs,rows:hmRows(recs),win:hmWinSel(habs),guy:recs.find(r=>r.t==='ind')||null,title:site.title||'Algarance Bio-Enhancement & Breeding Center',sub:site.sub||'新物種收容及育種研究中心',
  n:{ind:T.catalog?(PUB.inds||[]).length:0,hab:habs.length,acc:T.acc?pubAccFor(sp).length:0},pd:hmPdSel(sp,T) ,last:recs[0]?recs[0].at:'',shop:sp.shop||{},
  gates:[['hab','棲息地','EXPLORATION TERMINAL'],['catalog','個體圖鑑','FIELD GUIDE'],['acc','飾品','ATELIER'],['items','育種道具','CATALYST'],['farm','模擬養殖','OBSERVATION DECK']].filter(g=>T[g[0]]).slice(0,4)};}
function hmWinSel(habs){const L=habs||[];const on=L.filter(h=>h.homeWin==='on'||(h.homeWin!=='off'&&isNewX(h)));if(on.length)return on;
 const last=a=>a.slice().sort((x,y)=>hmDay(y).localeCompare(hmDay(x))).slice(0,1);const ok=L.filter(h=>h.homeWin!=='off');return last(ok.length?ok:L);}
function hmRowHtml(r,i){const more=r.more?`　等 ${r.more+1} 件`:'';
 return`<li style="--i:${i}"><a class="hm-row" href="#" data-hmgo="${H(r.t+'|'+r.id)}" data-hmrow="${H(r.t+':'+r.id)}">
  <time datetime="${H(r.at)}">${H((r.at||'').slice(5)||'—')}</time><span class="hm-tg ${r.t}">${HM_KIND[r.t]}</span>
  <span class="hm-th${r.t==='hab'?' cover':''}">${r.img?`<img src="${H(r.img)}" alt="" width="32" height="32" loading="lazy" decoding="async">`:''}</span>
  <span class="hm-nm"><b>${H(r.name)}${H(more)}</b><small>${H([r.en,r.sub,r.hab&&('出生於 '+r.hab)].filter(Boolean).join(' · '))}</small></span>
  <span class="hm-cd">${isNewX(r.x)?'<span class="hm-new">NEW</span>':''}${H(r.code)}</span><span class="hm-go" aria-hidden="true">→</span></a></li>`;}
function hmHtml(d){const h=d.win[HM.wi%Math.max(1,d.win.length)]||null,rows=d.rows,g=d.guy,tw=String(d.title).split(' '),t1=tw.shift(),t2=tw.join(' ');
 return`<div class="hm-top hm-a" style="--t:.05s;--an:hmFade"><span class="hm-brand">${H(d.title)}</span><span><i></i>STATION ONLINE</span>${d.last?`<span>LAST ENTRY <b>${H(d.last)}</b></span>`:''}<span class="hm-cnt">個體 <b>${hmPad(d.n.ind,3)}</b> · 棲息地 <b>${hmPad(d.n.hab,3)}</b> · 飾品 <b>${hmPad(d.n.acc,3)}</b></span></div>
 <div class="hm-hv">
  <section class="hm-ow${HMW.ready&&h&&HMW.code===h.code?' live':''}" aria-label="${H('觀察窗'+(h?'：'+h.name:''))}">
   <div class="hm-ow-view">${h&&h.img?`<img class="hm-ow-still" src="${H(h.img)}" alt="" decoding="async">`:''}</div>
   <img class="hm-ow-frame" src="${H(hmFrame())}" alt="" width="880" height="1112" loading="lazy" decoding="async">
   <span class="hm-ow-hud tl hm-a" style="--t:.9s;--an:hmFade"><i></i>OBS-01 · <b class="hm-ow-md">${HMW.ready&&h&&HMW.code===h.code?'LIVE':'STILL'}</b><br><span class="hm-ow-en">${H(String(h?(h.en||h.code):'NO SIGNAL').toUpperCase())}</span></span>
   <i class="hm-ow-ret hm-a" style="--t:.9s;--an:hmFade" aria-hidden="true"></i>
   ${h?`<a class="hm-ow-plate hm-a" style="--t:.95s;--an:hmFade" href="#" data-hmgo="${H('hab|'+h.code)}"><small>${isNewX(h)?'新發表的棲息地':'棲息地'}</small><b>${H(h.name||h.code)}</b><span>${H(h.code)}${hmDay(h)?' · '+H(hmDay(h)):''}</span></a>`:''}
   ${d.win.length>1?`<div class="hm-ow-nav hm-a" style="--t:.95s;--an:hmFade"><button type="button" data-hmwin="-1" aria-label="上一個棲息地">◀</button><span>${hmPad(HM.wi%d.win.length+1,2)}/${hmPad(d.win.length,2)}</span><button type="button" data-hmwin="1" aria-label="下一個棲息地">▶</button></div>`:''}
   <h2 class="hm-ow-title"><span style="--t:.5s"><b>${H(t1)}</b></span>${t2?`<span class="o" style="--t:.6s"><b>${H(t2)}</b></span>`:''}<small class="hm-a" style="--t:.8s;--an:hmFade">${H(d.sub)}</small></h2>
  </section>
  <section class="hm-fd ${d.pd?'w2':'w1'}" aria-label="登錄與展示">
   <span class="hm-fd-k hm-a" style="--t:.7s;--an:hmFade" aria-hidden="true">REGISTRY</span>
   <span class="hm-fd-n hm-a" style="--t:.7s;--an:hmFade" aria-hidden="true">VOL.${H(String(new Date().getFullYear()).slice(2))} — No.${hmPad(d.recs.length,3)}</span>
   ${HM_STARS.map(s=>`<i class="hm-star ${s[2]}" style="left:${s[0]}%;top:${s[1]}%;animation-delay:-${(s[0]%7/3).toFixed(2)}s" aria-hidden="true"></i>`).join('')}
   <div class="hm-gw hm-logw" style="--t:.74s" tabindex="-1" aria-labelledby="hm-logh">
    <div class="hm-gw-h"><i></i><b id="hm-logh">【登錄簿】最近發表</b><em>${hmPad(rows.length,2)} / ${hmPad(d.recs.length,2)}</em></div>
    <div class="hm-gw-b">${rows.length?`<ol class="hm-log">${rows.map(hmRowHtml).join('')}</ol>`:`<p class="hm-empty">目前還沒有公開的登錄。</p>`}</div>
    <div class="hm-gw-f"><span>依公開登錄日期 · NEW＝${NEW_DAYS} 天內</span>${d.T.catalog?`<a href="#" data-hmgo="tab|catalog">查看全部登錄</a>`:''}</div>
   </div>
   ${hmPdHtml(d.pd)}${hmSubHtml()}
   ${g?`<a class="hm-guy hm-a" style="--t:1.36s;--an:hmFade" href="#" data-hmguy="${H('ind:'+g.id)}" title="跳到登錄簿的這一筆">${g.img?`<img src="${H(g.img)}" alt="" width="56" height="56" decoding="async">`:''}<span class="ch" aria-hidden="true"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></span><span class="tx"><b>NEW ENTRY</b>${H(g.name)}</span></a>`:''}
  </section>
 </div>
 ${d.gates.length?`<nav class="hm-gates" aria-label="入口">${d.gates.map((x,i)=>`<a class="hm-gt hm-a" style="--t:${(1.2+i*.07).toFixed(2)}s;--an:hmRise;--d:.5s" href="#" data-hmgo="${H('tab|'+x[0])}">
   <span class="stub"><span>GATE</span><b>${hmPad(i+1,2)}</b></span><span class="bd"><small>${x[2]}</small><strong>${H(x[1])}</strong><i class="bar" aria-hidden="true"></i></span><span class="ar" aria-hidden="true">→</span></a>`).join('')}</nav>`:''}
 <footer class="hm-ft hm-a" style="--t:1.45s;--an:hmFade"><span>© ${H(d.title)}</span>${d.shop.buyLink?`<a href="${H(d.shop.buyLink)}" target="_blank" rel="noopener">如何購買 · 聯絡${TERMS.shop}</a>`:''}${d.T.farm?`<span>${TERMS.owner}鑰匙請到「模擬養殖」</span>`:''}</footer>`;}
function hmFill(box){hmCss();hmLis();const d=hmData(PUB.sp||{});HM.d=d;if(HM.code&&d.win.some(h=>h.code===HM.code))HM.wi=d.win.findIndex(h=>h.code===HM.code);else HM.wi=0;
 const fresh=HM.at!==HM.enterAt;if(fresh){hmStop();HM.at=HM.enterAt;}
 box.className='hm';box.style.setProperty('--ho',HM.done||!HM.t0?'0s':(-(performance.now()-HM.t0)/1000).toFixed(3)+'s');box.innerHTML=hmHtml(d);
 const h=d.win[HM.wi];HM.code=h?h.code:''; hmwAttach(box); hmpAttach(box,fresh);if(!fresh&&HM.done&&HM.tReady)hmsOn(); nrAttach(box);
  const m=fresh?hmPick():'';if(m!=='off'&&!(!fresh&&HM.done&&HM.tReady))hmsDraw();
 if(fresh)hmIntro(m);}
function hmPick(){if(imxRM())return'off';let seen=false;try{seen=!!sessionStorage.getItem('abm-hm-intro');}catch(e){}
 if(seen||imxPhone()||(typeof innerWidth==='number'&&innerWidth<=900))return'again';return'cine';}
function hmIntro(mode){const R=document.documentElement;HM.mode=mode;HM.done=false;HM.t0=0;HM.tStart=performance.now();clearTimeout(HM.tm);
 if(mode==='off'){hmFinish();return;}
 try{sessionStorage.setItem('abm-hm-intro','1');}catch(e){}
 hmSkipOn();
 if(mode==='again'){const k=.28;R.style.setProperty('--hk',k);R.classList.add('hm-intro');HM.t0=performance.now();HM.tm=setTimeout(()=>hmFinish(),HM_TOTAL*k+60);return;}
  
 R.style.setProperty('--hk',1);const z=document.createElement('div');z.className='hm-vz';z.id='hm-vz';z.setAttribute('aria-hidden','true');const h=HM.d&&HM.d.win[HM.wi];
 z.innerHTML=`<i class="hm-vz-v"></i><i class="hm-vz-c"></i><i class="hm-vz-r"></i><p class="hm-vz-s l">O2 98%　SUIT OK\nOBS-01 · ${H(String(h?(h.en||h.code):'—').toUpperCase())}</p><p class="hm-vz-s r">ALGARANCE EXPEDITION\nRESEARCHER · ON DUTY</p><b class="hm-vz-ok">READY · 開始工作</b><i class="hm-vz-t"></i><i class="hm-vz-b"></i>
  <p class="hm-vz-tx"><span>EXPEDITION OS 26.11 <em>BOOT</em></span><span>${TERMS.shop}身分確認 …… <em>OK</em></span><span>觀察窗 OBS-01 連線 …… <em>LIVE</em></span></p>`;document.body.appendChild(z);R.classList.add('hm-hold');
 const tk=HM.tStart;hmPrep(600).then(ok=>{if(HM.done||HM.tStart!==tk)return;R.classList.remove('hm-hold');
  if(!ok){z.remove();HM.mode='again';const k=.28;R.style.setProperty('--hk',k);R.classList.add('hm-intro');HM.t0=performance.now();HM.tm=setTimeout(()=>hmFinish(),HM_TOTAL*k+60);return;}
  hmCam(); if(HMW.ready)hmwCine(1);HM.t0=performance.now();const box=document.getElementById('hm');if(box)box.style.setProperty('--ho','0s');void R.offsetWidth;R.classList.add('hm-cine');HM.tm=setTimeout(()=>hmFinish(),HM_CINE+80);});}
function hmPrep(ms){ const L=[...document.querySelectorAll('#hm .hm-ow-frame,#hm .hm-ow-still')];
 const one=im=>{const i=new Image();i.decoding='async';i.src=im.currentSrc||im.src;return(i.decode?i.decode():new Promise((a,b)=>{i.onload=a;i.onerror=b;})).then(()=>true,()=>false);};
 return Promise.race([Promise.all(L.map(one)).then(a=>a.every(Boolean)),new Promise(r=>setTimeout(()=>r(false),ms))]);}
function hmCam(){ 
 const box=document.getElementById('hm'),v=box&&box.querySelector('.hm-ow-view');if(!v)return;const a=box.getBoundingClientRect(),r=v.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,S=document.documentElement.style;
 S.setProperty('--hox',(cx-a.left).toFixed(1)+'px');S.setProperty('--hoy',(cy-a.top).toFixed(1)+'px');S.setProperty('--hcx',(innerWidth/2-cx).toFixed(1)+'px');S.setProperty('--hcy',(innerHeight/2-cy).toFixed(1)+'px');
 S.setProperty('--hcs',Math.min(3.4,Math.max(innerWidth/Math.max(1,r.width),innerHeight/Math.max(1,r.height))*.9).toFixed(3));}
function hmSkipOn(){ 
 HM.down=e=>{if(HM.done)return;const R=document.documentElement;

  const nb=e.target&&e.target.closest&&e.target.closest('#pubview nav.pubnav [data-pubtab]')||[...document.querySelectorAll('#pubview nav.pubnav [data-pubtab]')].find(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;});if(nb){const to=nb.dataset.pubtab;const go=ev=>{removeEventListener('click',go,true);if(ev.target&&ev.target.closest&&ev.target.closest('[data-pubtab]'))return;ev.preventDefault();ev.stopPropagation();PUB.tab=to;renderPublic();};addEventListener('click',go,{capture:true});setTimeout(()=>removeEventListener('click',go,true),600);}
  if(!nb&&(R.classList.contains('hm-cine')||R.classList.contains('hm-hold'))){const eat=ev=>{ev.preventDefault();ev.stopPropagation();};HM.eat=eat;addEventListener('click',eat,{capture:true,once:true});setTimeout(()=>{removeEventListener('click',eat,true);if(HM.eat===eat)HM.eat=null;},600);}hmFinish();};
 HM.key=e=>{if(!HM.done&&!['Shift','Control','Alt','Meta','Tab'].includes(e.key))hmFinish();};addEventListener('pointerdown',HM.down,true);addEventListener('keydown',HM.key,true);}
function hmFinish(quiet){if(HM.done)return;HM.done=true;clearTimeout(HM.tm);const R=document.documentElement;
 if(HM.down)removeEventListener('pointerdown',HM.down,true);if(HM.key)removeEventListener('keydown',HM.key,true);HM.down=HM.key=null;
 const z=document.getElementById('hm-vz');if(z)z.remove();R.classList.remove('hm-intro','hm-cine','hm-hold');if(HMW.boost>1||HMW.craf)hmwCine(0);['--hk','--hox','--hoy','--hcx','--hcy','--hcs'].forEach(n=>R.style.removeProperty(n));
 const box=document.getElementById('hm');if(box)box.style.setProperty('--ho','0s');HM.t0=0;
 if(!quiet){HM.tReady=performance.now();hmReady();}}
function hmReady(){try{document.dispatchEvent(new CustomEvent('hm:ready'));}catch(e){}HM.on.forEach(f=>{try{f(HM.d);}catch(e){console.error(e);}});}
function hmWin(dir){const d=HM.d,box=document.getElementById('hm');if(!d||!box||d.win.length<2)return;HM.wi=(HM.wi+dir+d.win.length)%d.win.length;const h=d.win[HM.wi];HM.code=h.code;
 const v=box.querySelector('.hm-ow-view'),swap=()=>{const ow=box.querySelector('.hm-ow');const f=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.hmwin;
  const tmp=document.createElement('div');tmp.innerHTML=hmHtml(d);const nw=tmp.querySelector('.hm-ow');nw.querySelectorAll('.hm-a').forEach(e=>e.classList.remove('hm-a'));ow.replaceWith(nw); hmwAttach(box);
  if(f){const b=nw.querySelector(`[data-hmwin="${f}"]`);if(b)b.focus();}return nw.querySelector('.hm-ow-view');};
 const K='inset(0 0 0 0 round 11% / 8.6%)',C='inset(50% 0 50% 0 round 11% / 8.6%)';if(imxRM()||!v||!v.animate){swap();return;}
 v.animate([{clipPath:K},{clipPath:C}],{duration:210,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished.then(()=>{const v2=swap();if(v2)v2.animate([{clipPath:C},{clipPath:K}],{duration:330,easing:'cubic-bezier(.7,0,.2,1)'});},()=>swap());}
function hmFlash(id){const el=document.querySelector(`#hm .hm-row[data-hmrow="${CSS.escape(id)}"]`);if(!el)return false;el.scrollIntoView({block:'nearest',behavior:imxRM()?'auto':'smooth'});
 el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');el.focus({preventScroll:true});return true;}
function hmGo(t,id){const sp=PUB.sp||{},T=hmTabSet();const tab=t==='tab'?id:{ind:'catalog',hab:'hab',item:'items',acc:'acc'}[t];if(!tab||!T[tab])return;
 if(t==='ind'){openIndPoster(id);return;}
 if(t!=='tab'){const cat={hab:'hab',item:'item',acc:'acc'}[t],L=t==='hab'?(sp.habitats||[]):t==='item'?(sp.items||[]):pubAccFor(sp);const ix=L.findIndex(x=>(t==='hab'?x.code:x.id)===id);
  if(ix>=0){UI.pubOpen=UI.pubOpen||{};UI.pubOpen['pub'+cat]=String(ix);}PUB.tab=tab;renderPublic();
  requestAnimationFrame(()=>{const el=document.getElementById('pubopen-pub'+cat)||document.querySelector('#pubview nav.pubnav');if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest'});const f=el&&el.querySelector('button,a,[tabindex]');if(f)f.focus({preventScroll:true});});return;}
 PUB.tab=tab;renderPublic();requestAnimationFrame(()=>{const n=document.querySelector('#pubview nav.pubnav');if(n&&n.getBoundingClientRect().top<0)n.scrollIntoView({block:'start'});const b=n&&n.querySelector(`[data-pubtab="${tab}"]`);if(b)b.focus({preventScroll:true});});}
function hmLis(){if(HM.lis)return;HM.lis=1;document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('#hm [data-hmgo],#hm [data-hmwin],#hm [data-hmguy],#hm [data-hmpdgo],#hm [data-hmpdx],#hm [data-hmsub]');if(!t)return;e.preventDefault();
 if(t.dataset.hmpdgo)hmpGo();else if(t.dataset.hmpdx)hmpX();else if(t.dataset.hmsub)hmsNext();else if(t.dataset.hmwin)hmWin(+t.dataset.hmwin);else if(t.dataset.hmguy)hmFlash(t.dataset.hmguy);else{const s=t.dataset.hmgo,i=s.indexOf('|');hmGo(s.slice(0,i),s.slice(i+1));}});}
function hmFrameUrl(){return"img/embed-3788412467-163548.webp";}
function hmCssText(){return`
.hm{--h-ink:#f2f1ec;--h-mut:#8b8a92;--h-line:#2c2c36;--h-klein:#2a2fd6;--h-klein2:#5a5eff;--h-rec:#ff3b2f;--h-mint:#9ff3e0;--h-paper:#0c0c12;--h-pink:#f2f1ec;--h-pmut:#8b8a92;--h-pline:#2a2a33;
 --h-mono:'Space Mono',ui-monospace,'SF Mono',Menlo,monospace;--h-serif:'Noto Serif TC','Songti TC',serif;--h-wide:'Syne','Avenir Next','Noto Sans TC','PingFang TC',sans-serif;--h-ease:cubic-bezier(.2,.8,.2,1);
 position:relative;color:var(--h-ink);font-family:var(--h-mono);font-size:13px;line-height:1.5;margin:0 0 10px;min-width:0}
html[data-theme=light] .hm{--h-ink:#121211;--h-mut:#6c6b65;--h-line:#bdbbb3;--h-klein2:#2a2fd6}
.hm *{box-sizing:border-box}:where(.hm) a{color:inherit;text-decoration:none}:where(.hm) button{font:inherit;color:inherit;cursor:pointer}
.hm :focus-visible{outline:2px solid var(--h-klein2);outline-offset:2px}
.hm-top{display:flex;align-items:center;gap:18px;height:34px;border-bottom:1px solid var(--h-line);font-size:10px;letter-spacing:.16em;color:var(--h-mut);white-space:nowrap;overflow:hidden}
.hm-top i{display:inline-block;width:6px;height:6px;background:#3ddc84;margin-right:7px;vertical-align:1px}
.hm-top b{color:var(--h-ink);font-weight:400}
.hm-brand{font-family:var(--h-wide);font-weight:800;letter-spacing:.08em;font-size:12px;text-transform:uppercase;color:var(--h-ink);margin-right:auto;overflow:hidden;text-overflow:ellipsis}
.hm-hv{--H:clamp(480px,calc(100vh - 236px),660px);display:grid;grid-template-columns:calc(var(--H)*.7914) minmax(0,1fr);height:var(--H);margin-top:12px}
.hm-ow{position:relative;height:100%;background:#06070b;overflow:hidden;isolation:isolate}
.hm-ow-view{position:absolute;left:13.4%;right:13.4%;top:9.8%;bottom:14%;border-radius:11% / 8.6%;overflow:hidden;background:radial-gradient(120% 80% at 50% 8%,#27406e 0,#0d1a36 46%,#03060e 100%)}
.hm-ow-view::before{content:'';position:absolute;inset:0;background:linear-gradient(104deg,#0000 30%,#bfe1ff14 38%,#0000 47%,#0000 58%,#bfe1ff0c 63%,#0000 70%);pointer-events:none;z-index:2}
.hm-ow-view::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 46px 10px #000c,inset 0 0 0 1px #0008;border-radius:inherit;pointer-events:none;z-index:3}
.hm-ow-still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%;opacity:.85}
.hm-ow-frame{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:4;user-select:none}
.hm-ow-gl{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1;opacity:0;transition:opacity .45s;pointer-events:none}
.hm-ow.live .hm-ow-gl{opacity:1}.hm-ow-still{transition:opacity .45s}.hm-ow.live .hm-ow-still{opacity:0}
.hm-ow-hud{position:absolute;z-index:5;font-size:10px;letter-spacing:.2em;color:#dff6ff;text-shadow:0 0 6px #000;pointer-events:none;line-height:1.5}
.hm-ow-hud.tl{left:19%;top:14%}
.hm-ow-hud i{display:inline-block;width:6px;height:6px;background:var(--h-rec);margin-right:6px;animation:hmBlink 1.2s steps(1) infinite}
.hm-ow-ret{position:absolute;left:50%;top:48%;width:34px;height:34px;margin:-17px;z-index:5;pointer-events:none;opacity:.7;
 background:linear-gradient(#dff6ff,#dff6ff) 50% 0/1px 9px no-repeat,linear-gradient(#dff6ff,#dff6ff) 50% 100%/1px 9px no-repeat,linear-gradient(#dff6ff,#dff6ff) 0 50%/9px 1px no-repeat,linear-gradient(#dff6ff,#dff6ff) 100% 50%/9px 1px no-repeat}
.hm-ow-nav{position:absolute;left:50%;bottom:21.5%;transform:translateX(-50%);z-index:6;display:flex;align-items:center;gap:6px;font-size:10px;color:#dff6ff;letter-spacing:.1em}
.hm-ow-nav button{width:24px;height:22px;border:1px solid #dff6ff;background:#000a;color:#dff6ff;font-size:10px;line-height:1;padding:0}
.hm-ow-nav button:hover,.hm-ow-nav button:focus-visible{background:var(--h-klein)}
.hm-ow-plate{position:absolute;right:4.5%;top:3.2%;z-index:6;writing-mode:vertical-rl;background:#08080ae6;color:#f2f1ec;border:1px solid #f2f1ec80;padding:10px 7px 12px;font-family:var(--h-serif);white-space:nowrap;max-height:80%;overflow:hidden}
.hm-ow-plate small{font-family:var(--h-mono);font-size:10px;letter-spacing:.3em;color:var(--h-mint)}
.hm-ow-plate b{font-size:19px;letter-spacing:.2em;font-weight:700;margin:0 3px}
.hm-ow-plate span{font-family:var(--h-mono);font-size:10px;letter-spacing:.14em;opacity:.8}
.hm-ow-plate:hover,.hm-ow-plate:focus-visible{background:var(--h-klein)}
.hm-ow-title{position:absolute;left:0;bottom:0;z-index:6;margin:0;padding:9px 14px 9px 12px;background:#08080af0;color:#f2f1ec;border:1px solid #f2f1ec4d;border-left:3px solid var(--h-klein);font-family:var(--h-wide);font-weight:800;text-transform:uppercase;line-height:.94;letter-spacing:-.02em;font-size:calc(var(--H)*.052)}
.hm-ow-title span{display:block;overflow:hidden}.hm-ow-title span>b{display:block;font-weight:inherit}
.hm-ow-title .o>b{color:transparent;-webkit-text-stroke:1.2px #f2f1ec;font-size:.8em}
.hm-ow-title small{display:flex;align-items:center;gap:8px;margin-top:5px;font-family:var(--h-serif);font-weight:500;font-size:11px;letter-spacing:.2em;text-transform:none}
.hm-ow-title small::before{content:'';width:34px;height:9px;flex:none;background:repeating-linear-gradient(90deg,#f2f1ec 0 2px,#0000 2px 3px,#f2f1ec 3px 4px,#0000 4px 7px)}
.hm-fd{position:relative;height:100%;background:#08080a;color:#f2f1ec;overflow:hidden;border:1px solid #f2f1ec2e;border-left:0}
.hm-fd::before{content:'';position:absolute;inset:0;background:linear-gradient(#f2f1ec14 1px,#0000 1px) 0 0/100% 44px,linear-gradient(90deg,#f2f1ec14 1px,#0000 1px) 0 0/44px 100%;mask:radial-gradient(100% 90% at 70% 20%,#000 0,#0000 85%);-webkit-mask:radial-gradient(100% 90% at 70% 20%,#000 0,#0000 85%)}
.hm-fd::after{content:'';position:absolute;right:-8%;top:-18%;width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--h-klein) 0,#2a2fd600 66%);opacity:.32;pointer-events:none}
.hm-fd-k{position:absolute;left:2.4%;top:1.6%;font-size:10px;letter-spacing:.7em;opacity:.7;z-index:1}
.hm-fd-n{position:absolute;left:24%;top:1.7%;font-size:10px;letter-spacing:.1em;opacity:.5;z-index:1}
.hm-star{position:absolute;width:15px;height:15px;z-index:1;pointer-events:none;color:#f2f1ec;opacity:.55;background:linear-gradient(currentColor,currentColor) 50% 50%/1px 100% no-repeat,linear-gradient(currentColor,currentColor) 50% 50%/100% 1px no-repeat;animation:hmFade2 4s ease-in-out infinite}
.hm-star.k{color:var(--h-klein2);opacity:.9}.hm-star.b{width:9px;height:9px}
.hm-gw{position:absolute;z-index:2;display:flex;flex-direction:column;background:#0c0c12f2;color:var(--h-pink);border:1px solid #f2f1ec4d;box-shadow:0 18px 48px #000b;min-width:0}
.hm-gw::before{content:'';position:absolute;inset:-6px;pointer-events:none;opacity:.7;
 background:linear-gradient(#f2f1ec,#f2f1ec) 0 0/10px 1px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 0 0/1px 10px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 100% 0/10px 1px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 100% 0/1px 10px no-repeat,
  linear-gradient(#f2f1ec,#f2f1ec) 0 100%/10px 1px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 0 100%/1px 10px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 100% 100%/10px 1px no-repeat,linear-gradient(#f2f1ec,#f2f1ec) 100% 100%/1px 10px no-repeat}
.hm-gw-h{display:flex;align-items:center;gap:8px;height:25px;flex:none;padding:0 9px 0 8px;background:var(--h-klein);color:#f2f1ec;font-size:10px;letter-spacing:.16em;white-space:nowrap;overflow:hidden}
.hm-gw-h i{flex:none;width:6px;height:6px;border-radius:50%;background:var(--h-mint);animation:hmBlink 1.6s steps(1) infinite}
.hm-gw-h b{font-weight:400}.hm-gw-h em{font-style:normal;color:#f2f1ec;opacity:.8;font-size:10px;margin-left:auto;letter-spacing:.12em}
.hm-gw-b{position:relative;flex:1;min-height:0;overflow:hidden}
.hm-gw-f{display:flex;align-items:center;gap:6px;flex:none;height:24px;padding:0 9px;border-top:1px solid #2a2a33;color:var(--h-pmut);font-size:10px;letter-spacing:.14em;white-space:nowrap;overflow:hidden}
.hm-gw-f::after{content:'';margin-left:auto;width:5px;height:5px;flex:none;background:var(--h-mint);animation:hmBlink 1.6s steps(1) infinite}
.hm-gw-f a{color:#f2f1ec;border-bottom:1px solid currentColor}.hm-gw-f a:hover{color:var(--h-mint)}
.hm-logw{left:2.4%;top:7%;width:58.2%;height:73%}
.hm-pdw{left:63%;top:7%;width:34.6%;height:46%}
.hm-subw{left:63%;top:57%;width:34.6%;height:23%}.hm-fd.w1 .hm-subw{top:7%;height:73%}
.hm-pdw .hm-gw-b,.hm-subw .hm-gw-b{background:#101018}
.hm-pdw .hm-gw-b::after,.hm-subw .hm-gw-b::after{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0000001f 2px 3px);z-index:3}
.hm-pdw.live .hm-gw-b::after{display:none}
.hm-pdw-pv{position:absolute;inset:0}.hm-pdw .pdv{border-radius:0}.hm-pdw .pdl>img{object-fit:contain}
.hm-pdw-go{position:absolute;inset:0;z-index:4;border:0;background:#0000;display:grid;place-items:end center;padding:0 0 12px}
.hm-pdw-go span{background:#0c0c12e6;border:1px solid #f2f1ec;color:#f2f1ec;letter-spacing:.16em;font-size:10px;padding:5px 12px}
.hm-pdw-go:hover span,.hm-pdw-go:focus-visible span{background:var(--h-klein);border-color:var(--h-klein)}
.hm-pdw.busy .hm-gw-b{cursor:progress}
.hm-pdw.no .hm-pdw-go{cursor:default}.hm-pdw.no .hm-pdw-go span{border-style:dashed;color:var(--h-pmut);border-color:var(--h-pmut);background:#0c0c12cc}
.hm-pdw.no .hm-pdw-go:hover span,.hm-pdw.no .hm-pdw-go:focus-visible span{background:#0c0c12cc;border-color:#f2f1ec;color:#f2f1ec}
.hm-pdw.no .hm-gw-h{background:#3a3a46}.hm-pdw.no .hm-gw-h i{background:var(--h-rec);animation:none}
.hm-pdw .hm-gw-f button{border:1px solid #f2f1ec80;background:none;color:#f2f1ec;padding:0 7px;font-size:10px;line-height:16px;letter-spacing:.12em}.hm-pdw .hm-gw-f button:hover{background:#f2f1ec;color:#0c0c12}
.hm-pdw-tx,.hm-gw-f>span{overflow:hidden;text-overflow:ellipsis}
.hm-subw-sw{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;display:block;background:#101018;overflow:hidden}
.hm-subw-sw canvas{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
.hm-log{list-style:none;margin:0;padding:0;height:100%;display:flex;flex-direction:column}
.hm-log li{flex:0 0 12.5%;display:flex;border-bottom:1px solid var(--h-pline);min-height:0}.hm-log li:last-child{border-bottom:0}
.hm-row{position:relative;flex:1;display:grid;grid-template-columns:44px 56px 32px minmax(0,1fr) auto 14px;align-items:center;gap:10px;padding:0 10px;min-width:0}
.hm-row time{font-size:11px;font-variant-numeric:tabular-nums}
.hm-tg{justify-self:start;border:1px solid currentColor;padding:0 4px;font-size:10px;letter-spacing:.12em;line-height:16px;white-space:nowrap}
.hm-tg.ind{background:var(--h-pink);color:var(--h-paper);border-color:var(--h-pink)}
.hm-th{width:32px;height:32px;background:#16161e;overflow:hidden;display:grid;place-items:center}
.hm-th img{width:100%;height:100%;object-fit:contain;display:block}.hm-th.cover img{object-fit:cover}
.hm-nm{min-width:0}
.hm-nm b{display:block;font-family:var(--h-serif);font-weight:700;font-size:13px;line-height:1.25;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-nm small{display:block;font-size:10px;line-height:1.3;letter-spacing:.06em;color:var(--h-pmut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-cd{font-size:10px;letter-spacing:.08em;color:var(--h-pmut);text-align:right;white-space:nowrap}
.hm-new{display:inline-block;background:var(--h-klein);color:#f2f1ec;padding:0 4px;margin-right:6px;font-size:10px;letter-spacing:.16em;line-height:14px}
.hm-go{font-size:12px}
.hm-row:hover,.hm-row:focus-visible{background:#f2f1ec;color:#0c0c12}
.hm-row:hover .hm-nm small,.hm-row:hover .hm-cd,.hm-row:focus-visible .hm-nm small,.hm-row:focus-visible .hm-cd{color:inherit;opacity:.7}
.hm-row:hover .hm-tg.ind,.hm-row:focus-visible .hm-tg.ind{background:#0c0c12;color:#f2f1ec;border-color:#0c0c12}
.hm-row.flash{animation:hmFlash 1.4s steps(1) 1}
@keyframes hmFlash{0%,24%,48%{background:var(--h-klein);color:#f2f1ec}12%,36%,60%,100%{background:none;color:inherit}}
.hm-empty{margin:0;padding:18px 14px;font-size:12px;letter-spacing:.1em;color:var(--h-pmut)}
.hm-guy{position:absolute;left:2.6%;top:83.5%;height:14.5%;z-index:2;display:flex;align-items:center;gap:8px;max-width:95%}
.hm-guy img{height:100%;aspect-ratio:1;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(2px 0 0 #f2f1ec) drop-shadow(-2px 0 0 #f2f1ec) drop-shadow(0 2px 0 #f2f1ec) drop-shadow(0 -2px 0 #f2f1ec);animation:hmBob 1.2s steps(2) infinite}
.hm-guy .tx{font-family:'DotGothic16','Space Mono','PingFang TC',monospace;font-size:10px;letter-spacing:.08em;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-guy .tx b{display:block;color:var(--h-mint);font-weight:400}
.hm-guy .ch{display:flex;gap:2px}.hm-guy .ch i{width:9px;height:14px;background:var(--h-mint);clip-path:polygon(0 0,45% 0,100% 50%,45% 100%,0 100%,55% 50%);animation:hmChev 1.2s steps(1) infinite;animation-delay:calc(var(--i)*.2s)}
.hm-guy:hover .tx b,.hm-guy:focus-visible .tx b{color:#fff}
.hm-gates{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:12px 0 0}
.hm-gt{position:relative;display:grid;grid-template-columns:56px 1fr;min-height:64px;border:1px solid var(--h-ink);transition:background .2s,color .2s,transform .3s var(--h-ease)}
.hm-gt .stub{display:flex;flex-direction:column;justify-content:space-between;padding:6px 0 6px 9px;border-right:1px dashed var(--h-ink);font-size:10px;letter-spacing:.2em}
.hm-gt .stub b{font-family:var(--h-wide);font-weight:800;font-size:18px;letter-spacing:0;line-height:1}
.hm-gt .bd{display:flex;flex-direction:column;justify-content:center;padding:5px 30px 5px 12px;min-width:0}
.hm-gt .bd small{font-size:10px;letter-spacing:.22em;color:var(--h-mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-gt .bd strong{font-family:var(--h-serif);font-weight:700;font-size:18px;letter-spacing:.18em;line-height:1.3;white-space:nowrap}
.hm-gt .bar{height:7px;margin-top:3px;background:repeating-linear-gradient(90deg,currentColor 0 2px,#0000 2px 4px,currentColor 4px 5px,#0000 5px 9px,currentColor 9px 12px,#0000 12px 14px);width:56%;opacity:.85}
.hm-gt .ar{position:absolute;right:10px;top:50%;margin-top:-10px;font-size:14px}
.hm-gt:hover,.hm-gt:focus-visible{background:var(--h-klein);color:#f2f1ec;border-color:var(--h-klein);transform:translateY(-3px)}
.hm-gt:hover .stub,.hm-gt:focus-visible .stub{border-right-color:#f2f1ec}.hm-gt:hover .bd small,.hm-gt:focus-visible .bd small{color:inherit}
.hm-ft{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center;padding:12px 220px 4px 0;font-size:10px;letter-spacing:.18em;color:var(--h-mut)}
.hm-ft a{color:var(--h-ink);border-bottom:1px solid currentColor}.hm-ft a:hover{color:var(--h-klein2)}
@keyframes hmBlink{50%{opacity:0}}
@keyframes hmFade2{50%{opacity:.15}}
@keyframes hmBob{50%{transform:translateY(-4px)}}
@keyframes hmChev{0%,49%{opacity:1}50%,100%{opacity:.25}}
@keyframes hmSpin{to{transform:rotate(360deg)}}
html.hm-intro .hm .hm-a{animation:var(--an,hmUp) calc(var(--d,.5s)*var(--hk,1)) var(--h-ease) calc(var(--t,0s)*var(--hk,1) + var(--ho,0s)) both}
html.hm-intro .hm .hm-ow-view{animation:hmShut calc(.7s*var(--hk,1)) cubic-bezier(.7,0,.2,1) calc(.2s*var(--hk,1) + var(--ho,0s)) both}
html.hm-intro .hm .hm-ow-title span>b{animation:hmPrint calc(.6s*var(--hk,1)) var(--h-ease) calc(var(--t)*var(--hk,1) + var(--ho,0s)) both}
html.hm-intro .hm .hm-gw{animation:hmRise calc(.55s*var(--hk,1)) var(--h-ease) calc(var(--t)*var(--hk,1) + var(--ho,0s)) both}
html.hm-intro .hm .hm-row::after{content:'';position:absolute;inset:0;background:var(--h-pink);transform-origin:right;animation:hmWipe calc(.36s*var(--hk,1)) cubic-bezier(.7,0,.2,1) calc((.86s + var(--i)*.06s)*var(--hk,1) + var(--ho,0s)) both;pointer-events:none}
html.hm-intro .hm .hm-log li{animation:hmFade .01s linear calc((.86s + var(--i)*.06s)*var(--hk,1) + var(--ho,0s)) both}
@keyframes hmUp{from{opacity:0;transform:translateY(14px)}}
@keyframes hmFade{from{opacity:0}}
@keyframes hmRise{from{opacity:0;transform:translateY(26px)}}
@keyframes hmPrint{from{transform:translateY(108%)}}
@keyframes hmWipe{0%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes hmShut{from{clip-path:inset(50% 0 50% 0 round 11% / 8.6%)}to{clip-path:inset(0 0 0 0 round 11% / 8.6%)}}
html.hm-cine,html.hm-cine body,html.hm-hold,html.hm-hold body{overflow:hidden}
html.hm-hold .hm{visibility:hidden}
html.hm-cine .hm{transform-origin:var(--hox,25%) var(--hoy,40%);animation:hmCam 4.3s linear var(--ho,0s) both;will-change:transform,filter;z-index:3}
@keyframes hmCam{
 0%{transform:translate(var(--hcx),var(--hcy)) perspective(1400px) scale(var(--hcs)) rotateY(-9deg) rotateX(4deg);filter:blur(5px) brightness(.45);animation-timing-function:cubic-bezier(.3,0,.3,1)}
 13%{transform:translate(var(--hcx),var(--hcy)) perspective(1400px) scale(var(--hcs)) rotateY(-8deg) rotateX(3deg);filter:blur(5px) brightness(.6);animation-timing-function:cubic-bezier(.4,0,.2,1)}
 30%{transform:translate(var(--hcx),var(--hcy)) perspective(1400px) scale(calc(var(--hcs)*.94)) rotateY(6deg) rotateX(-2deg);filter:blur(0px) brightness(1);animation-timing-function:cubic-bezier(.4,0,.4,1)}
 43%{transform:translate(var(--hcx),var(--hcy)) perspective(1400px) scale(calc(var(--hcs)*.9)) rotateY(0deg) rotateX(0deg);filter:none;animation-timing-function:cubic-bezier(.7,0,.15,1)}
 66%{transform:translate(0,0) perspective(1400px) scale(1) rotateY(0deg) rotateX(7deg);filter:none;animation-timing-function:cubic-bezier(.3,0,.2,1)}
 100%{transform:translate(0,0) perspective(1400px) scale(1) rotateY(0deg) rotateX(0deg);filter:none}}
html.hm-cine .hm .hm-ow-still{animation:hmLook 2s cubic-bezier(.4,0,.3,1) calc(.4s + var(--ho,0s)) both}
@keyframes hmLook{0%{transform:scale(1.08) translate(-3%,2%)}40%{transform:scale(1.08) translate(3%,-1.5%)}100%{transform:scale(1) translate(0,0)}}
html.hm-cine .hm .hm-a{animation:var(--can,hmFade) calc(var(--cd,.5s)) cubic-bezier(.2,.8,.2,1) calc(var(--ct,2.9s) + var(--ho,0s)) both}
html.hm-cine .hm .hm-ow-hud,html.hm-cine .hm .hm-ow-ret{--ct:.95s;--cd:.3s;--can:hmType}
html.hm-cine .hm .hm-ow-plate,html.hm-cine .hm .hm-ow-nav{--ct:2.75s}
html.hm-cine .hm .hm-top{--ct:2.7s;--can:hmDown}
html.hm-cine .hm .hm-fd-k,html.hm-cine .hm .hm-fd-n{--ct:3s}html.hm-cine .hm .hm-guy{--ct:3.55s;--can:hmSlide}
html.hm-cine .hm .hm-ft{--ct:3.8s}
html.hm-cine .hm .hm-ow-title span>b{animation:hmPrint .6s cubic-bezier(.2,.8,.2,1) calc(2.55s + var(--t)*.4 + var(--ho,0s)) both}
html.hm-cine .hm .hm-ow-title{animation:hmFade .01s linear calc(2.5s + var(--ho,0s)) both}
html.hm-cine .hm .hm-ow-title small{--ct:3s}
html.hm-cine .hm .hm-fd{animation:hmScreen .5s cubic-bezier(.2,.8,.2,1) calc(2.45s + var(--ho,0s)) both}
html.hm-cine .hm .hm-star{animation:hmFade .3s steps(3) calc(3.5s + var(--ho,0s)) both}
html.hm-cine .hm .hm-gw{animation:hmPanel .7s cubic-bezier(.16,.9,.2,1) calc(1.95s + var(--t)*1.15 + var(--ho,0s)) both}
html.hm-cine .hm .hm-gw::after{content:'';position:absolute;inset:0;background:#fff;pointer-events:none;z-index:5;animation:hmFlashIn .45s ease-out calc(2.45s + var(--t)*1.15 + var(--ho,0s)) both}
html.hm-cine .hm .hm-row::after{content:'';position:absolute;inset:0;background:var(--h-pink);transform-origin:right;animation:hmWipe .34s cubic-bezier(.7,0,.2,1) calc(3.15s + var(--i)*.05s + var(--ho,0s)) both;pointer-events:none}
html.hm-cine .hm .hm-log li{animation:hmFade .01s linear calc(3.15s + var(--i)*.05s + var(--ho,0s)) both}
html.hm-cine .hm .hm-gates{perspective:900px}
html.hm-cine .hm .hm-gt{--cd:.6s;--can:hmFlip;transform-origin:50% 100%;animation-delay:calc(3.3s + (var(--t) - 1.2s)*1.1 + var(--ho,0s))}
@keyframes hmType{0%{opacity:0;clip-path:inset(0 100% 0 0)}1%{opacity:1}100%{opacity:1;clip-path:inset(0 0 0 0)}}
@keyframes hmDown{from{opacity:0;transform:translateY(-100%)}}
@keyframes hmSlide{from{opacity:0;transform:translateX(-24px)}}
@keyframes hmScreen{0%{opacity:0;clip-path:inset(49% 0 49% 0)}30%{opacity:1;clip-path:inset(49% 0 49% 0)}100%{opacity:1;clip-path:inset(0)}}
@keyframes hmPanel{0%{opacity:0;transform:perspective(1000px) translate3d(90px,34px,-420px) rotateY(-34deg) rotateX(8deg)}30%{opacity:1}100%{opacity:1;transform:perspective(1000px) translate3d(0,0,0) rotateY(0deg) rotateX(0deg)}}
@keyframes hmFlashIn{0%{opacity:0}2%{opacity:.5}100%{opacity:0}}
@keyframes hmFlip{from{opacity:0;transform:rotateX(-78deg) translateY(18px)}}
.hm-vz{position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden;font-family:'Space Mono',ui-monospace,Menlo,monospace;color:#dff6ff}
.hm-vz i,.hm-vz b,.hm-vz p{position:absolute;margin:0}
.hm-vz-t,.hm-vz-b{left:0;right:0;height:51%;background:#030407}
.hm-vz-t{top:0;border-bottom:1px solid #9ff3e0}.hm-vz-b{bottom:0;border-top:1px solid #9ff3e0}
html.hm-cine .hm-vz-t{animation:hmLidT .85s cubic-bezier(.7,0,.2,1) .5s both}html.hm-cine .hm-vz-b{animation:hmLidB .85s cubic-bezier(.7,0,.2,1) .5s both}
@keyframes hmLidT{to{transform:translateY(-102%)}}@keyframes hmLidB{to{transform:translateY(102%)}}
.hm-vz-v{inset:-10%;background:radial-gradient(ellipse 46% 52% at 50% 50%,#0000 58%,#000a 78%,#000 100%)}
html.hm-cine .hm-vz-v{animation:hmVig 4.3s linear both}
@keyframes hmVig{0%,40%{opacity:1;transform:scale(1)}68%{opacity:.5;transform:scale(1.5)}88%,100%{opacity:0;transform:scale(1.9)}}
.hm-vz-tx{left:8vw;top:calc(50% - 52px);font-size:13px;letter-spacing:.24em;line-height:2;z-index:2;white-space:nowrap}
html.hm-cine .hm-vz-tx{animation:hmOut .25s linear .62s both}
.hm-vz-tx span{display:block;overflow:hidden;animation:hmType .22s steps(14) both}
.hm-vz-tx span:nth-child(1){animation-delay:.04s}.hm-vz-tx span:nth-child(2){animation-delay:.2s}.hm-vz-tx span:nth-child(3){animation-delay:.36s}
.hm-vz-tx em{font-style:normal;color:#9ff3e0}
@keyframes hmOut{to{opacity:0}}
.hm-vz .hm-vz-r{left:calc(50% - min(23vh,23vw));top:calc(50% - min(23vh,23vw));width:min(46vh,46vw);aspect-ratio:1;border:1px solid #dff6ffb3;border-radius:50%;opacity:0}
html.hm-cine .hm-vz .hm-vz-r{animation:hmRing 1.9s cubic-bezier(.2,.8,.2,1) .8s both}
.hm-vz-r::before{content:'';position:absolute;inset:-14px;border-radius:50%;border:1px dashed #dff6ff66;animation:hmSpin 6s linear infinite}
@keyframes hmRing{0%{opacity:0;transform:scale(1.7)}22%{opacity:1;transform:scale(1)}32%{transform:scale(.94)}40%{transform:scale(1)}78%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.5)}}
.hm-vz-c{inset:22px;opacity:0;background:linear-gradient(#dff6ff,#dff6ff) 0 0/26px 1px no-repeat,linear-gradient(#dff6ff,#dff6ff) 0 0/1px 26px no-repeat,linear-gradient(#dff6ff,#dff6ff) 100% 0/26px 1px no-repeat,linear-gradient(#dff6ff,#dff6ff) 100% 0/1px 26px no-repeat,
  linear-gradient(#dff6ff,#dff6ff) 0 100%/26px 1px no-repeat,linear-gradient(#dff6ff,#dff6ff) 0 100%/1px 26px no-repeat,linear-gradient(#dff6ff,#dff6ff) 100% 100%/26px 1px no-repeat,linear-gradient(#dff6ff,#dff6ff) 100% 100%/1px 26px no-repeat}
.hm-vz-s{font-size:10px;letter-spacing:.22em;white-space:pre;line-height:1.7;opacity:0}
html.hm-cine .hm-vz-c,html.hm-cine .hm-vz-s{animation:hmHud 4.3s linear both}
@keyframes hmHud{0%,14%{opacity:0}20%,80%{opacity:.8}96%,100%{opacity:0}}
.hm-vz-s.l{left:38px;bottom:34px}.hm-vz-s.r{right:38px;top:34px;text-align:right}
.hm-vz-ok{left:50%;top:50%;transform:translate(-50%,-50%);font-size:12px;letter-spacing:.6em;padding:8px 18px 8px 24px;border:1px solid #9ff3e0;color:#9ff3e0;background:#03040799;white-space:nowrap;opacity:0}
html.hm-cine .hm-vz-ok{animation:hmOk .75s steps(1) 3.55s both}
@keyframes hmOk{0%{opacity:0}1%,30%{opacity:1}40%{opacity:0}50%,85%{opacity:1}100%{opacity:0}}
@media(max-width:900px){
 .hm-top{gap:10px}.hm-top>span:not(.hm-brand){display:none}
 .hm-hv{--H:calc((100vw - 32px)/.7914);display:block;height:auto}
 .hm-ow{height:min(var(--H),130vw)}
 .hm-ow-title{font-size:calc(min(var(--H),130vw)*.052)}
 .hm-fd{height:auto;border:1px solid #f2f1ec2e;border-top:0;padding:40px 12px 16px;display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
 .hm-gw{position:relative;left:auto!important;top:auto!important;width:auto!important;height:auto!important}
 .hm-log{height:auto}.hm-log li{flex:none;min-height:50px}
 .hm-row{grid-template-columns:36px minmax(0,1fr) auto;gap:9px;padding:4px 8px}
 .hm-th{width:36px;height:36px;grid-row:1/3}.hm-nm{grid-column:2;grid-row:1/3}
 .hm-row time{grid-column:3;grid-row:1;text-align:right}.hm-tg{grid-column:3;grid-row:2;justify-self:end}
 .hm-cd,.hm-go{display:none}
 .hm-guy{position:relative;left:auto;top:auto;height:56px}
 .hm-pdw{aspect-ratio:4/3;height:auto!important}.hm-subw{aspect-ratio:2/1;height:auto!important}.hm-pdw .hm-gw-b,.hm-subw .hm-gw-b{flex:1 1 auto}
 .hm-gates{grid-template-columns:repeat(2,minmax(0,1fr));padding-top:16px}.hm-gt{grid-template-columns:46px minmax(0,1fr)}.hm-gt .bd{padding:5px 22px 5px 9px}.hm-gt .bd strong{font-size:15px;letter-spacing:.04em}.hm-gt .ar{right:6px}
 .hm-ft{padding:16px 0 8px}
}
@media(prefers-reduced-motion:reduce){.hm,.hm *,.hm *::before,.hm *::after,.hm-vz,.hm-vz *,.hm-vz *::before,.hm-vz *::after{animation:none!important;transition:none!important}}
`;}
function hmwCfg(){

 return{rng:30,pit:.667,dy:-.1,zoom:1.1,zmax:1.8,edge:1.12,dof:.075,dpr:2,maxW:1400,low:.6,slow:25,warm:8,probe:12,narrow:760};}
function hmwNo(){ 
 if(imxPhone())return'phone';if(typeof innerWidth==='number'&&innerWidth<=hmwCfg().narrow)return'narrow';const q=gqGpu();if(!q.gl2||q.soft)return'gpu';
 const C=hmwCfg();if(!HMW.G)HMW.G=gqNew('home',{n:2,slow:C.slow,warm:C.warm,probe:C.probe});if(HMW.G.out)return HMW.G.why==='kill'?'kill':'slow';
 if(!GLQ.kinds.home)glqKind('home',{max:1,yield:['pod','product','imx','nr'] });if(!glqCan('home'))return'quota';return'';}
function hmwGo(){

 const code=HM.code;if(!code||HMW.g||!document.getElementById('hm'))return; if(srRecOf(code,'loop')&&!imxPhone()){if(window.srH&&window.srH.code===code)return;HMW.why='rec';const go=()=>{if(HM.code===code&&document.getElementById('hm')&&!(window.srH&&window.srH.code===code))srHomeGo(code);};if(pkWant('srl'))go();else pkOn('srl',go);return;}const why=hmwNo();HMW.why=why;if(why)return;
 if(typeof GH_REST!=='undefined'&&!GH_REST.ok){clearTimeout(HMW.wt);HMW.wt=setTimeout(()=>{if(HM.done&&PUB.tab==='home')hmwGo();},400);return;}
 const tk=++HMW.tk;HMW.tGo=performance.now();HMW.why='wait';
 (async()=>{try{await podPubRoomLoad();}catch(e){}if(tk!==HMW.tk||HM.code!==code||!document.getElementById('hm'))return;if(!imxHabHas(code)){HMW.why='nolayers';return;}
  const go=()=>{if(tk===HMW.tk&&HM.code===code&&document.getElementById('hm'))hmwStart(code);};if(pkWant('imx'))go();else pkOn('imx',go);})();}
function hmwAttach(box){  if(window.srH){if(srHomeAttach(box))return;if(HM.done&&HM.tReady)hmwGo();return;}if(HM.code&&srRecOf(HM.code,'loop')&&!imxPhone()){if(HMW.cv)hmwOff('rec');if(HM.done&&HM.tReady)hmwGo();return;}
 if(!HMW.cv){if(HM.done&&HM.tReady&&HMW.why==='nolayers'&&HM.code)hmwGo();return;}
 const v=box&&box.querySelector('.hm-ow-view');if(!v||!HM.code){hmwOff('gone');return;}if(HMW.cv.parentNode!==v)v.appendChild(HMW.cv);
  if(HMW.code!==HM.code||HMW.own!==hmwOwn(HM.code))hmwLoad(HM.code);else{hmwMode(HMW.ready);if(HMW.ready)hmwKick();}}
function hmwMode(on){ const ow=document.querySelector('#hm .hm-ow');if(!ow)return;ow.classList.toggle('live',!!on);const m=ow.querySelector('.hm-ow-md');if(m)m.textContent=on?'LIVE':'STILL';}
function hmSubs(){ return[['moss','苔蘚'],['snow','雪'],['sand','沙'],['leaf','落葉'],['soil','土壤']];}
function hmPdList(sp,T){ const L=[];
 if(T.items)(sp.items||[]).forEach((x,i)=>{if(x.pd&&x.pd.p)L.push({k:'item:'+x.id,t:'item',id:x.id,ix:i,name:x.name||x.id,pd:x.pd,at:hmDay(x)});});
 if(T.acc)pubAccFor(sp).forEach((x,i)=>{if(x.pd&&x.pd.p)L.push({k:'acc:'+x.id,t:'acc',id:x.id,ix:1000+i,name:x.name||x.id,pd:x.pd,at:hmDay(x)});});return L;}
function hmPdSel(sp,T){ 
 const L=hmPdList(sp,T);if(!L.length)return null;const w=String(sp.homePd||'');const f=w&&L.find(x=>x.k===w);if(f)return f;
 return L.slice().sort((a,b)=>(b.at||'').localeCompare(a.at||'')||a.ix-b.ix)[0];}
function hmPdHtml(p){if(!p)return'';const lay=p.pd.mode==='layer'; 
 const card=amPdCard(p.pd,p.name).replace('<img src=','<img data-hmsrc=');
 return`<div class="hm-gw hm-pdw${lay?' no':''}" style="--t:.98s" data-hmpd="${H(p.k)}" aria-labelledby="hm-pdh">
  <div class="hm-gw-h"><i></i><b id="hm-pdh">【成品】${H(p.name)}</b><em>3D</em></div>
  <div class="hm-gw-b"><div class="hm-pdw-pv">${card}</div><button type="button" class="hm-pdw-go" data-hmpdgo="1" aria-label="${H((lay?'這一件只有循環：':'啟動可以互動的 3D 成品：')+p.name)}"${lay?' disabled':''}><span>${lay?'現在不能玩 · 先看循環':'▶ 點一下，拖曳試玩'}</span></button></div>
  <div class="hm-gw-f"><span class="hm-pdw-tx">${lay?'這一件只有循環':'還沒啟動 · 靜態預覽'}</span><button type="button" data-hmpdx="1" hidden>收起</button></div></div>`;}
function hmSubHtml(){const s=hmSubs()[HMP.i%hmSubs().length];
 return`<div class="hm-gw hm-subw" style="--t:1.2s" aria-labelledby="hm-subh">
  <div class="hm-gw-h"><i></i><b id="hm-subh">【鋪料】</b><em class="hm-subw-n">${HMP.i%hmSubs().length+1}/${hmSubs().length}</em></div>
  <div class="hm-gw-b"><button type="button" class="hm-subw-sw" data-hmsub="1" aria-label="鋪料示意，點一下換下一種"><canvas width="44" height="40"></canvas></button></div>
  <div class="hm-gw-f"><span><span class="hm-subw-tx">${H(s[1])}</span> · 即將推出</span></div></div>`;}
function hmpEl(){return document.querySelector('#hm .hm-pdw');}
function hmpNo(pd){ if(!pd)return'data';if(pd.mode==='layer')return'layer';
 if(!HM.done||!HM.tReady||typeof GH_PK!=='undefined'&&!pkOk('imx'))return'';try{return amPdvCan(pd);}catch(e){return'';}}
function hmpTx(why){const t=why==='layer'?['這一件只有循環']:amPdvTxt(why);return t?t[0]:'現在不能玩';}
function hmpUi(){ const w=hmpEl();if(!w)return;const P=HMP.P,st=P?P.st:'still',why=P?P.why:hmpNo(hmpPick()&&hmpPick().pd);
 const go=w.querySelector('[data-hmpdgo]'),x=w.querySelector('[data-hmpdx]'),tx=w.querySelector('.hm-pdw-tx'),no=st==='still'&&!!why;
 w.classList.toggle('live',st==='live');w.classList.toggle('busy',st==='loading');w.classList.toggle('no',no);
 if(go){go.hidden=st!=='still';go.disabled=why==='layer';const s=go.firstChild;if(s)s.textContent=no?'現在不能玩 · 先看循環':'▶ 點一下，拖曳試玩';}
 if(x)x.hidden=st==='still';if(tx)tx.textContent=st==='live'?'拖曳試玩 · 互動版本':st==='loading'?'載入互動版本…':no?hmpTx(why):'還沒啟動 · 靜態預覽';}
function hmpPick(){const d=HM.d;return d&&d.pd||null;}
function hmpGo(){

 const p=hmpPick(),w=hmpEl();if(!p||!w||p.pd.mode==='layer')return;if(HMP.P&&HMP.k===p.k&&HMP.P.st!=='still')return;
 const tk=++HMP.tk;w.classList.add('busy');const tx=w.querySelector('.hm-pdw-tx');if(tx)tx.textContent='載入互動版本…';const go0=w.querySelector('[data-hmpdgo]');if(go0)go0.hidden=true;const x0=w.querySelector('[data-hmpdx]');if(x0){x0.hidden=false;x0.focus({preventScroll:true});}
 const run=()=>{const w2=hmpEl();if(tk!==HMP.tk||!w2||w2.dataset.hmpd!==p.k)return;const host=w2.querySelector('.hm-pdw-pv');
  if(!HMP.P||HMP.P.dead||HMP.k!==p.k||HMP.P.host!==host){if(HMP.P)amPdvKill(HMP.P);HMP.k=p.k;HMP.P=amPdvNew(host,p.pd,{name:p.name,onState:hmpState});}
  const P=HMP.P;amPdvStart(P).then(()=>{hmpUi();const x=w2.querySelector('[data-hmpdx]');if(P.st==='still'){const g=w2.querySelector('[data-hmpdgo]');if(g&&w2.contains(document.activeElement))g.focus({preventScroll:true});}else if(x&&!x.hidden&&w2.contains(document.activeElement))x.focus({preventScroll:true});});};
 if(typeof GH_PK==='undefined'||pkWant('imx'))run();else pkOn('imx',run);}
function hmpState(P){if(P!==HMP.P)return;hmpUi(); if(P.st==='still')hmpResume();}
function hmpResume(){if(HMW.g||HMW.why!=='quota'||!HM.done||PUB.tab!=='home')return;HMW.why='';setTimeout(()=>{if(!HMW.g&&HM.done&&PUB.tab==='home'&&!(HMP.P&&HMP.P.st!=='still'))hmwGo();},0);}
function hmpX(){ HMP.tk++;const w=hmpEl();if(HMP.P)amPdvStop(HMP.P,'');else{if(w)w.classList.remove('busy');}hmpUi();const g=w&&w.querySelector('[data-hmpdgo]');if(g)g.focus({preventScroll:true});hmpResume();}
function hmpOff(){ HMP.tk++;if(HMP.P){const P=HMP.P;HMP.P=null;amPdvKill(P);}HMP.k='';}
function hmpAttach(box,fresh){ 
 const w=box.querySelector('.hm-pdw');if(HMP.P){const P=HMP.P;if(w&&w.dataset.hmpd===HMP.k&&P.host){const pv=w.querySelector('.hm-pdw-pv');if(pv&&pv!==P.host)pv.replaceWith(P.host);}else hmpOff();}
 if(w)hmpUi();if(!fresh&&HM.done&&HM.tReady)hmpCover();}
function hmpCover(){document.querySelectorAll('#hm .hm-pdw img[data-hmsrc]').forEach(im=>{const u=im.dataset.hmsrc;im.removeAttribute('data-hmsrc');if(u)im.src=u;});}
function hmpReady(){ hmpCover();hmpUi();hmsOn();}
function hmsH(x,y,s){let n=Math.imul(x*374761393+y*668265263+s*982451653|0,1274126177);n^=n>>>15;return((n>>>0)%1000)/1000;}
function hmSubPal(k){return({moss:['#2f5d3a','#3f7a48','#5c9a55','#8fc46a','#24452c'],snow:['#e9f1fa','#ffffff','#cfdcec','#f6fbff','#b9c9de'],sand:['#d9c08a','#e7d3a3','#c9ab72','#f1e2bb','#b8975d'],leaf:['#a5542a','#c9772f','#e0a23b','#7d3b22','#d98c3a'],soil:['#4a3526','#5d4330','#3a281c','#6f5440','#2d1f16']})[k];}
function hmsTop(k,px,Hh){return Math.round(Hh*.42+Math.sin(px*.31+HMP.i)*2.2+hmsH(px,0,HMP.i)*3);}
function hmsBase(k,W,Hh){ const P=hmSubPal(k),b=document.createElement('canvas');b.width=W;b.height=Hh;const x=b.getContext('2d');
 x.fillStyle=k==='snow'?'#8fa6c4':'#1a2232';x.fillRect(0,0,W,Hh);const s=k==='leaf'?1:0;
 for(let px=0;px<W;px++){const top=hmsTop(k,px,Hh);for(let py=top;py<Hh;py++){const d=(py-top)/(Hh-top),n=hmsH(px>>s,py>>s,HMP.i);x.fillStyle=P[d<.12?(n>.5?3:2):n>.72?1:n>.3?0:4];x.fillRect(px,py,1,1);}}return b;}
function hmsDraw(){ const c=document.querySelector('#hm .hm-subw canvas');if(!c){hmsOff();return;}
 const r=c.getBoundingClientRect(),Hh=40,W=Math.max(20,Math.min(120,Math.round(Hh*(r.width||44)/(r.height||40)))),k=hmSubs()[HMP.i%hmSubs().length][0],P=hmSubPal(k),t=HMP.t++,key=k+W+'|'+HMP.i;
 if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh;}if(HMP.bk!==key){HMP.base=hmsBase(k,W,Hh);HMP.bk=key;}const x=c.getContext('2d');x.drawImage(HMP.base,0,0);
 if(k==='moss')for(let px=0;px<W;px++)if(hmsH(px,7,1)>.7&&(t+px)%9===0){x.fillStyle=P[3];x.fillRect(px,hmsTop(k,px,Hh)-2,1,1);}
 if(k==='snow'||k==='leaf')for(let i=0;i<Math.round(9*W/44);i++){const sx=(hmsH(i,1,2)*W+Math.sin((t+i*5)*.25)*2+W)%W,sy=(hmsH(i,2,3)*Hh+t*(k==='snow'?.9:.6)*(.6+hmsH(i,3,4)))%(Hh*.5);x.fillStyle=k==='snow'?'#fff':P[i%4];x.fillRect(Math.floor(sx),Math.floor(sy),k==='leaf'?2:1,1);}
 if(k==='sand')for(let i=0;i<5;i++){x.fillStyle='#fff8';x.fillRect((i*11+t*2)%W,Math.round(Hh*.42)+2+i*4,3,1);}}
function hmsRun(){ 
 clearInterval(HMP.iv);HMP.iv=0;const c=document.querySelector('#hm .hm-subw canvas');if(!c||!HM.done||!HM.tReady)return;if(HMP.seen!==false)hmsDraw();
 if(imxRM()||document.hidden||HMP.seen===false)return;HMP.iv=setInterval(()=>{if(document.hidden||HMP.seen===false||!c.isConnected){hmsRun();return;}hmsDraw();},140);}
function hmsOn(){const c=document.querySelector('#hm .hm-subw canvas');if(!c){hmsOff();return;}
 if(!HMP.vis){HMP.vis=1;document.addEventListener('visibilitychange',()=>{if(document.getElementById('hm'))hmsRun();else hmsOff();});}
 if(HMP.io)HMP.io.disconnect();HMP.seen=true;if(typeof IntersectionObserver!=='undefined'){HMP.io=new IntersectionObserver(es=>{const v0=HMP.seen;for(const e of es)if(e.target===c)HMP.seen=e.isIntersecting;if(HMP.seen!==v0)hmsRun();});HMP.io.observe(c);}hmsRun();}
function hmsOff(){clearInterval(HMP.iv);HMP.iv=0;if(HMP.io){HMP.io.disconnect();HMP.io=null;}}
function hmsNext(){HMP.i=(HMP.i+1)%hmSubs().length;HMP.t=0;const w=document.querySelector('#hm .hm-subw');if(!w)return;const s=hmSubs()[HMP.i];
 w.querySelector('.hm-subw-tx').textContent=s[1];w.querySelector('.hm-subw-n').textContent=`${HMP.i+1}/${hmSubs().length}`;if(HM.done&&HM.tReady)hmsDraw();}
function nrPick(sp,recs){
const L=(recs||[]).filter(r=>r.t==='ind'||r.t==='hab');if(!L.length)return null;
 const w=String(sp&&sp.homeNr||'');const f=w&&L.find(r=>r.t+':'+r.id===w);return f||L[0];}
function nrSeenL(){ try{const a=JSON.parse(localStorage.getItem('abm-nr-seen')||'[]');return Array.isArray(a)?a:[];}catch(e){return NR.mem||[];}}
function nrSeen(k){return!!k&&nrSeenL().includes(k);}
function nrMark(k){const a=nrSeenL().filter(x=>x!==k);a.push(k);const b=a.slice(-40);NR.mem=b;try{localStorage.setItem('abm-nr-seen',JSON.stringify(b));}catch(e){}}
function nrReady(d){

 clearTimeout(NR.t);NR.t=0;nrSync(d);const r=NR.rec,k=NR.k;if(!r||nrSeen(k))return;
 NR.t=setTimeout(()=>{NR.t=0;if(NR.k===k&&!NR.open&&nrHere())nrGo(1);},900);}
function nrHere(){return typeof PUB!=='undefined'&&PUB.tab==='home'&&HM.done&&!!document.getElementById('hm');}
function nrSync(d){ const r=nrPick(PUB.sp||{},(d||HM.d||{}).recs);const k=r?r.t+':'+r.id:'';
 if(k!==NR.k){if(NR.open)nrOff();NR.dir='';}NR.rec=r;NR.k=k;nrDock();}
function nrGo(auto){ if(!NR.rec||NR.open)return;
 if(typeof GH_REST!=='undefined'&&!GH_REST.ok){clearTimeout(NR.t);NR.t=setTimeout(()=>{NR.t=0;nrGo(auto);},400);return;}
 const k=NR.k,go=()=>{NR.pk=0;if(NR.k===k&&!NR.open&&nrHere())nrOpen(auto);};if(pkWant('nr'))go();else if(!NR.pk){NR.pk=1;pkOn('nr',go);}}
function nrDockCss(){if(document.getElementById('nr-dk-css'))return;const st=document.createElement('style');st.id='nr-dk-css';
 st.textContent='#hm .hm-ft{position:relative}.nr-dock{position:absolute;right:0;bottom:0;display:flex;align-items:center;gap:8px;max-width:210px;height:36px;background:#000;color:#f2f1ec;border:1px solid #f2f1ec;padding:0 12px 0 10px;font:11px/1 var(--f-mono,ui-monospace,monospace);letter-spacing:.12em;box-shadow:3px 3px 0 #2a2fd6;cursor:pointer;animation:nrDkIn .4s cubic-bezier(.2,.8,.2,1)}'+
  '.nr-dock span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nr-dock i{flex:none;width:8px;height:8px;border-radius:50%;background:#ff3b2f}.nr-dock:hover{background:#2a2fd6}'+
  '@keyframes nrDkIn{from{transform:translateY(12px);opacity:0}}@media(max-width:900px){.nr-dock{position:relative;margin-left:auto}}@media(prefers-reduced-motion:reduce){.nr-dock{animation:none}}';document.head.appendChild(st);}
function nrDock(){ 
 const ft=document.querySelector('#hm .hm-ft');if(!ft)return;let b=ft.querySelector('.nr-dock');const r=NR.rec,on=!!r&&HM.done&&HM.tReady>0&&!NR.open&&nrSeen(NR.k);
 if(!on){if(b)b.remove();return;}nrDockCss();const pv=typeof CLOUD!=='undefined'&&!!CLOUD.preview,lab=(pv?'重播插播':'新紀錄')+' · '+r.name;
 if(!b){b=document.createElement('button');b.type='button';b.className='nr-dock';b.dataset.nrdock='1';b.innerHTML='<i aria-hidden="true"></i><span></span>';ft.appendChild(b);}
 if(b.lastChild.textContent!==lab){b.lastChild.textContent=lab;b.setAttribute('aria-label',(pv?'重播新紀錄插播：':'重看新紀錄插播：')+r.name);}
 if(!NR.lis){NR.lis=1;document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('#hm [data-nrdock]');if(!t)return;e.preventDefault();nrGo(0);});}}
function nrAttach(box){ if(HM.done&&HM.tReady)nrSync(HM.d);}
function nrOff(){ clearTimeout(NR.t);NR.t=0;NR.pk=0;if(NR.open&&typeof nrShut==='function')nrShut();}
;GH_PK["home"].ok=1;