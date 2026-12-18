function heroPst(a,...x){const L=HERO_L||(HERO_L=(()=>{
  
 function heroCfg(o){const p=(o&&o.pst)||{};const th=PST_TH[p.theme]?p.theme:HERO_DEF.theme;const T=PST_TH[th];let ratio=PST_RATIO.some(r=>r[0]===p.ratio)?p.ratio:HERO_DEF.ratio;
 if(HERO_WIDE.has(ratio)&&HERO_NOWIDE.has(th))ratio='16x9';const ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?JSON.parse(JSON.stringify(v)):null;
 return{theme:th,lay:T.lays.some(l=>l[0]===p.lay)?p.lay:T.lays[0][0],ratio,opt:ob(p.opt)||{},fx:ob(p.fx),am:ob(p.am),tf:ob(p.tf)||{},t:ob(p.t)||{},ink:typeof p.ink==='string'&&/^(#[0-9a-f]{6})?$/i.test(p.ink)?p.ink:''};}
 
 function heroInfo(m){const t=String((m&&m.title)||'').trim()||'SPECIMEN';const key=String((m&&m.key)||'');
 return{id:'',nick:t,fid:key,sp:t,variant:String((m&&m.sub)||''),tier:null,sex:'',trZh:'',trEn:'',worn:[],serial:'01',letters:key.replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,2)||'SP',kit:false,seed:hashStr('hero|'+key)>>>0,hab:'',habName:''};}
 
 function heroInkOf(o,th,ink){return o&&RAW_MODES.has(o.mode)?'raw':ink||HERO_INK[th]||'#121211';}
 function heroArt(mask,col){if(!mask)return null;let m=HERO_ART.get(mask);if(!m){m=new Map();HERO_ART.set(mask,m);}
 if(!m.has(col)){const t=col==='raw'?mask:decorTint(mask,col);const c=pstCv(t.naturalWidth||t.width,t.naturalHeight||t.height);c.getContext('2d').drawImage(t,0,0);m.set(col,c);}return m.get(col);}
 
 function heroLayer(art){const c=art||pstCv(8,8);return pstRoomSnap({frames:[c],w:c.width,h:c.height,dur:100},{px:false});}
 function heroSnap(mask,o,c,info){const col=heroInkOf(o,c.theme,c.ink);const s=heroLayer(heroArt(mask,col));
 return{src:'hero',mask,o,ink:c.ink,col,info,perm:{full:true,shop:true,who:'OFFICIAL',code:'',id:'',why:''},hasHab:false,hasInd:true,part:'ind',px:false,off:[],L:{room:s,ind:s},P:{},gen:0,k:0,view:'',yaw:null,hab:'',habName:'',from:TERMS.mainImg,accs:[],
  get main(){return this.L.ind;},get frames(){return this.L.ind.frames;},get w(){return this.L.ind.w;},get h(){return this.L.ind.h;},get dur(){return 100;}};}
 
 function heroSync(){const R=PST.room;if(!R||R.src!=='hero')return;const col=heroInkOf(R.o,PST.theme,R.ink);if(R.col===col)return;R.col=col;const s=heroLayer(heroArt(R.mask,col));R.L.room=R.L.ind=s;PST.art=null;}
 
 function heroState(c,snap){const th=c.theme,ak=th+'|room',tk=`${th}|${c.lay}|${c.ratio}|room`;
 const fx={...PST.fx};if(c.fx)fx[th]={...c.fx};else delete fx[th];const am={...PST.am};if(c.am)am[ak]={...c.am};else delete am[ak];
 return{theme:th,lay:c.lay,ratio:c.ratio,opt:{...PST.opt,[th]:{...c.opt}},fx,am,tf:{...PST.tf,[tk]:JSON.parse(JSON.stringify(c.tf||{}))},t:{...c.t},sk:[],sel:'',room:snap,src:'room',art:null,artK:'',fk:null,wm:'full',fmt:'png'};}
 
 function heroCap(){const th=PST.theme;const R=PST.room||{};const t={};Object.entries(PST.t||{}).forEach(([k,v])=>{if(typeof v==='string'&&v.trim())t[k]=v;});
 return heroCfg({pst:{theme:th,lay:PST.lay,ratio:PST.ratio,opt:PST.opt[th]||{},fx:PST.fx[th]||null,am:PST.am[th+'|room']||null,tf:PST.tf[pstKey()]||{},t,ink:R.ink||''}});}
 
 function heroRender(cv,mask,o,meta){const run=async()=>{ if(typeof GH_REST!=='undefined'&&!GH_REST.ok){for(let i=0;i<40&&!GH_REST.ok;i++)await new Promise(r=>setTimeout(r,200));if(!GH_REST.ok)ghRestLoad();}
  if(PST.on)return false;const c=heroCfg(o);const snap=heroSnap(mask,o,c,heroInfo(meta));const keep={};HERO_KEYS.forEach(k=>keep[k]=PST[k]);
  let r=null;try{Object.assign(PST,heroState(c,snap));r=await pstRender_f0940(cv.width,cv.height,true);}finally{Object.assign(PST,keep);}
  if(!r||!r.c)return false;const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.drawImage(r.c,0,0,cv.width,cv.height);return true;};
 const p=HERO_Q.then(run);HERO_Q=p.catch(()=>{});return p;}
 
 async function heroOpen(){if(typeof S==='undefined'||!S)return;if(PST.on){toast('拍照介面正在使用中，先關掉再編輯主視覺');return;}const o=decorCfg();
 let mask=UI.dcMask||null;if(!mask&&o.mask){try{mask=await decorImg(imgSrc(o.mask));}catch(e){}}if(!mask){toast(`先在「${TERMS.mainImg}與標題」上傳圖片並套用`);return;}
 const c=heroCfg(o);const keep={};HERO_KEYS.forEach(k=>keep[k]=PST[k]);const snap=heroSnap(mask,UI.dcMask?decorOpts():o,c,heroInfo(decorMeta()));snap.keep=keep;
 heroCss();Object.assign(PST,heroState(c,snap));PST.ptab='style';PST.pop='';PST.back={tryon:false,on:false};snap.c0=JSON.stringify(heroCap());await pstRoomOpen(snap);document.body.classList.add('noscroll');}
 
 function heroPeek(){const R=PST.room;if(R&&R.src==='hero')R.cur=R.drop?null:JSON.stringify(heroCap());return R;}
 function heroLeave(R){if(!R||!R.keep)return;const cur=R.cur||null;if(cur&&cur!==R.c0&&typeof confirm==='function'&&confirm('這次的修改還沒套用到主視覺，要套用嗎？（取消＝不套用）'))heroSave(JSON.parse(cur));
 const k=R.keep;R.keep=null;Object.assign(PST,k);setTimeout(()=>{try{renderDecor(true);decorPreview();}catch(e){}},0);}
 function heroSave(c){decorEdit(d=>{d.layout='pst';d.pst=c;UI.dcSel=null;});toast('已套用為主視覺');}
 async function heroApply(){const R=PST.room;if(!pstHero())return;const c=heroCap();R.c0=JSON.stringify(c);heroSave(c);pubTryClose();}
 
 function heroCss(){if(typeof document==='undefined'||document.getElementById('hero-css'))return;const st=document.createElement('style');st.id='hero-css';
 st.textContent='.hero-bar>.pod-shot{flex:1 1 auto;min-width:0;white-space:nowrap}.hero-bar2{display:flex;flex-direction:column;gap:6px;justify-content:center;flex:none}.hero-bar2 .mini{white-space:nowrap}'
  +'.pst-herot{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}.hero-sw{display:inline-block;width:10px;height:10px;border:1px solid currentColor;margin-right:5px;vertical-align:-1px}'
  +'.hero-inkc{display:inline-flex;align-items:center;gap:4px;cursor:pointer}.hero-inkc input{width:22px;height:16px;padding:0;border:0;background:none}';document.head.appendChild(st);}
 function heroStepsHtml(){const i=(PST.room||{}).info||{};return`<div class="pst-herot"><b>主視覺模式</b><span class="tiny muted">${H(i.sp||'')} · 拍照自己的設定不會被改到</span></div>`;}
 function heroRailHtml(){return`<div class="pod-rail pst-rail" role="toolbar" aria-label="顯示設定"><span class="pod-rl">${H(TERMS.mainImg)}</span><span class="tiny muted">用「${H(TERMS.mainImg)}與標題」處理好的圖；要換圖或換${H(TERMS.fx)}，關掉這裡回到物種管理</span></div>`;}
 function heroInkHtml(){const R=PST.room||{};const raw=R.o&&RAW_MODES.has(R.o.mode);if(raw)return`<p class="tiny muted pst-note">這個${H(TERMS.fx)}保留原本的顏色，不另外上色。</p>`;const v=R.ink||'';
 return`<div class="pst-rrow"><span class="tiny">${H(TERMS.mainImg)}顏色</span><div class="pst-lays" role="group" aria-label="${H(TERMS.mainImg)}顏色">${HERO_INKS.map(([k,n])=>`<button type="button" class="g mini" data-hero="ink|${k}" aria-pressed="${v===k}">${k?`<i class="hero-sw" style="background:${k}"></i>`:''}${H(n)}</button>`).join('')}<label class="g mini hero-inkc" title="自訂顏色"><input type="color" data-hero-ink="1" value="${H(v||HERO_INK[PST.theme]||'#121211')}" aria-label="自訂${H(TERMS.mainImg)}顏色">自訂</label></div></div>`;}
 function heroBarHtml(){return`<div class="pod-shootbar pst-dlbar hero-bar"><button type="button" class="b pod-shot" data-hero="apply">套用為主視覺 <small>Apply</small></button><span class="hero-bar2"><button type="button" class="g mini" data-pst="dl">下載 PNG</button><button type="button" class="g mini" data-hero="cancel">不套用，關閉</button></span></div>`;}
 function heroThemeWhy(k){return pstHero()&&HERO_WIDE.has(PST.ratio)&&HERO_NOWIDE.has(k)?'這個風格還沒有很寬的版面，先選 16:9 或更窄的比例':'';}
 function heroRatioWhy(r){return pstHero()&&HERO_WIDE.has(r)&&HERO_NOWIDE.has(PST.theme)?`「${(PST_TH[PST.theme]||{}).n||PST.theme}」還沒有很寬的版面`:'';}
  
 function dcHeroSum(d){const c=heroCfg(d);const T=PST_TH[c.theme]||{};const ly=((T.lays||[]).find(l=>l[0]===c.lay)||[])[1]||c.lay;const r=(PST_RATIO.find(x=>x[0]===c.ratio)||[])[3]||c.ratio;const ink=(HERO_INKS.find(x=>x[0]===c.ink)||[,c.ink?'自訂':''])[1];
  return`<dl class="tiny dc-herosum" style="padding:0 10px;margin:0 0 10px;display:grid;grid-template-columns:auto 1fr;gap:4px 12px"><dt>風格</dt><dd>${H(T.n||c.theme)}</dd><dt>版面</dt><dd>${H(ly)}</dd><dt>尺寸</dt><dd>${H(r)}</dd>${RAW_MODES.has(d.mode)?'':`<dt>${H(TERMS.mainImg)}顏色</dt><dd>${H(ink)}</dd>`}</dl><div style="padding:0 10px 10px"><button class="g mini" data-act="dcHeroEdit">在拍照介面編輯</button></div>`;}
 return{dcHeroSum,heroCfg,heroInfo,heroInkOf,heroArt,heroLayer,heroSnap,heroSync,heroState,heroCap,heroRender,heroOpen,heroPeek,heroLeave,heroSave,heroApply,heroCss,heroStepsHtml,heroRailHtml,heroInkHtml,heroBarHtml,heroThemeWhy,heroRatioWhy};})());
 switch(a){case'render':return L.heroRender(...x);case'open':return L.heroOpen();case'apply':return L.heroApply();case'sync':return L.heroSync();case'peek':return L.heroPeek();case'leave':return L.heroLeave(x[0]);
  case'cfg':return L.heroCfg(x[0]);case'why':return x[1]==='ratio'?L.heroRatioWhy(x[0]):L.heroThemeWhy(x[0]);
  case'ui':{const k=x[0];return k==='rail'?L.heroRailHtml():k==='steps'?L.heroStepsHtml():k==='ink'?L.heroInkHtml():k==='bar'?L.heroBarHtml():k==='sum'?L.dcHeroSum(x[1]):'';}}}
function odlSt(){if(!window.ODL)window.ODL={px:typeof POD!=='undefined'?!!POD.live:true,fmt:'png',busy:''};return window.ODL;}
function odlAdm(){const d=okCur();return!!(d&&d.test&&d.owner&&d.owner.id==='__admtest__');}
function odlAll(){return podShop()||odlAdm();}
function odlList(){const all=odlAll();const out=[];const b=ptryBody();
 if(b&&(all||podMine()))out.push({k:'ind',id:b.id||'',name:b.nick||b.id||'生物',ok:true});
 const hn=podHab();podHabList().filter(h=>all||h.held).forEach(h=>out.push({k:'hab',id:h.code,name:h.name||h.code,ok:!!(hn&&hn.code===h.code&&h.data),why:!h.data?'這個棲息地還沒有立體資料':hn&&hn.code===h.code?'':'到步驟「2 棲息地」換成這個再下載'}));
 pubTryAccs().filter(a=>all||a.own).forEach(a=>out.push({k:'acc',id:a.id,name:a.name||a.id,ok:true}));
 const sp=PUB.sp||{};(podShop()?(typeof S!=='undefined'&&S.items)||[]:sp.items||[]).filter(x=>all||ownHas('item',x)).forEach(x=>out.push({k:'item',id:x.id,name:x.name||x.id,ok:!!odlItemSrc(x),why:'這個道具沒有圖'}));
 return out;}
function odlItemSrc(x){return x?(typeof x.img==='string'?x.img:imgSrc(x.img))||'':'';}
function odlItem(id){const L=podShop()?(typeof S!=='undefined'&&S.items)||[]:(PUB.sp||{}).items||[];return L.find(x=>x.id===id)||null;}
function odlHtml(){const s=odlSt();const L=odlList();const grp=k=>{const R=L.filter(x=>x.k===k);if(!R.length)return'';return`<div class="odl-g"><div class="pod-rl">${ODL_KN[k]}</div>${R.map(x=>`<div class="odl-row"><span class="odl-n">${H(x.name)}</span>${x.ok?`<button type="button" class="g mini" data-odl="dl|${x.k}|${H(x.id)}"${s.busy?' disabled':''}>${s.busy===x.k+'|'+x.id?'輸出中…':'下載'}</button>`:`<span class="tiny muted">${H(x.why||'')}</span>`}</div>`).join('')}</div>`;};
 const seg=(k,v,n)=>`<button type="button" data-odl="${k}|${v}" aria-pressed="${s[k]===v}">${n}</button>`;
 return`<div class="odl-box" role="dialog" aria-modal="true" aria-label="下載物資原圖"><div class="odl-h"><b>下載物資原圖</b><button type="button" class="x" data-odl="close" aria-label="關閉">✕</button></div>
 <p class="tiny muted">去背的單件圖。像素版＝養殖艙裡 100% 的大小；原圖版最大 ${ODL_MAX}px，不會比素材本身放大。${pstPerm().code?'每張會蓋上你的'+TERMS.owner+'戳記。':''}生物照目前的穿搭；棲息地是拍照裡的這一個。</p>
 <div class="odl-opt"><div class="seg pod-seg" role="group" aria-label="畫風">${seg('px',true,'像素版')}${seg('px',false,'原圖版')}</div><div class="seg pod-seg" role="group" aria-label="格式">${seg('fmt','png','PNG')}${seg('fmt','gif','GIF')}</div></div>
 <div class="odl-list">${['ind','hab','acc','item'].map(grp).join('')||`<p class="tiny muted">目前沒有可以下載的東西。</p>`}</div></div>`;}
function odlCss(){if(document.getElementById('odl-css'))return;const st=document.createElement('style');st.id='odl-css';st.textContent=`
#odl-dlg{position:fixed;inset:0;z-index:1300;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35)}
#odl-dlg .odl-box{background:var(--panel,#fff);color:var(--ink,#222);border-radius:10px;padding:14px 16px;width:min(440px,calc(100vw - 24px));max-height:calc(100vh - 40px);overflow:auto;box-shadow:0 10px 30px rgba(0,0,0,.25)}
#odl-dlg .odl-h{display:flex;align-items:center;justify-content:space-between;gap:8px}
#odl-dlg .odl-opt{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#odl-dlg .odl-g{margin-top:8px}
#odl-dlg .odl-row{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid var(--line,rgba(127,127,127,.2))}
#odl-dlg .odl-n{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;document.head.appendChild(st);}
function odlShow(){odlCss();let d=document.getElementById('odl-dlg');if(!d){d=document.createElement('div');d.id='odl-dlg';(document.getElementById('tryon')||document.body).appendChild(d);}d.innerHTML=odlHtml();}
function odlClose(){const d=document.getElementById('odl-dlg');if(d)d.remove();}
function odlOsz(src,ratio){const r=+ratio||1;return Math.max(64,Math.min(ODL_MAX,Math.floor((+src||ODL_MAX)/r)));}
async function odlRoomInfo(kind){const h=podHab();return podCtx(async()=>{const R=rmCfg();const c=kind==='hab'?h&&h.code:AM_SOLO;return{sc:+R.box.scale||.7,hw:+((R.hab[c]||{}).w)||0};},{code:kind==='hab'?h&&h.code:AM_SOLO,kind,noTpl:true});}
function odlBodyW(lk){let a=1e9,b=-1e9;(lk&&lk.parts||[]).forEach(p=>{if(p.acc)return;a=Math.min(a,p.x);b=Math.max(b,p.x+p.w);});return b>a?b-a:+(lk&&lk.w)||0;}
async function odlFrames(k,id,px){
 if(k==='ind'){const o={live:px,anim:px?POD.anim:false};if(!px){const lk=await podLook(true);const I=await odlRoomInfo('ind');o.osz=odlOsz(odlBodyW(lk),I.sc);}return podFrames('ind',o);}
 if(k==='hab'){const o={live:px,anim:px?POD.anim:false,off:PST_TANK_OFF};if(!px){const I=await odlRoomInfo('hab');o.osz=odlOsz(I.hw,1);}return podFrames('hab',o);}
 if(k==='acc'){const a=pubTryAccs().find(x=>x.id===id);if(!a)throw new Error('找不到這件飾品');if(!px)return{frames:[await odlAccOrig(a)],dur:100};return odlAccPx(a);}
 if(k==='item'){const x=odlItem(id);const src=odlItemSrc(x);if(!src)throw new Error('這個道具沒有圖');const im=await decorImg(src);const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;const s=Math.min(1,ODL_MAX/Math.max(w,h,1));
  const c=pstCv(w*s,h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);if(!px)return{frames:[c],dur:100};return odlRig({w:c.width,h:c.height,pose:'',anchors:{},parts:[{k:'body',n:'道具',x:0,y:0,w:c.width,h:c.height,cv:c,sig:'odl-item:'+id+'|'+src}]},[]);}
 throw new Error('不支援');}
async function odlAccOrig(a){const art=(a.arts||[])[0];const P=art&&art.pieces||[];if(!P.length)throw new Error('這件飾品沒有圖層');let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(q=>{x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x+q.w);y1=Math.max(y1,q.y+q.h);});
 const ims=await Promise.all(P.map(q=>decorImg(q.u).catch(()=>null))); let nat=1;P.forEach((q,i)=>{const im=ims[i];if(im&&q.w>0)nat=Math.min(nat,(im.naturalWidth||im.width)/q.w);});
 const s=Math.min(nat,ODL_MAX/Math.max(1,x1-x0,y1-y0));const c=pstCv((x1-x0)*s,(y1-y0)*s);const x=c.getContext('2d');x.imageSmoothingQuality='high';const col=accColorOf(a,'');const pal={};
 P.forEach((q,i)=>{const im=ims[i];if(!im)return;const hex=q.ck&&col&&col.v?col.v[q.ck]:'';if(isHex(hex)){pal.__t=hex;x.drawImage(lookLayerCanvas({w:q.w,h:q.h,role:['tint','hue','fill'].includes(q.role)?q.role:'tint',pk:'__t'},im,pal,s),(q.x-x0)*s,(q.y-y0)*s);return;}
  x.globalAlpha=q.op==null?1:q.op;x.drawImage(im,(q.x-x0)*s,(q.y-y0)*s,q.w*s,q.h*s);x.globalAlpha=1;});return c;}
async function odlAccPx(a){const lk=await podLook(false);if(!lk)throw new Error('像素版要先在步驟「1 個體」選一隻生物（飾品照戴在牠身上的大小畫）');
 const slot=(a.slots||[])[0]||'';const acc=await amAccRigParts(lk,[{a,slot,color:''}],ptryWear(),PUB.cur);if(!acc.length)throw new Error('這件飾品戴不上目前的生物，沒辦法畫像素版');
  const top=(lk.parts||[]).length?lk.parts[lk.parts.length-1].k:'';acc.forEach(p=>{p.after=top;});
 const mag=pstCv(8,8);{const x=mag.getContext('2d');x.fillStyle='#ff00ff';x.fillRect(0,0,8,8);}const M={...lk,parts:(lk.parts||[]).map(p=>({...p,cv:mag,sig:'odl-mag:'+p.k}))};
 const f0=async L=>{const F=await odlRig(L);const c=F.frames[0];const o=pstCv(c.width,c.height);o.getContext('2d').drawImage(c,0,0);return o;};
 const A=await f0({look:lk,acc}),A0=await f0({look:lk,acc:[]}),B=await f0({look:M,acc}),B0=await f0({look:M,acc:[]});const W=A.width,Hh=A.height;if(B.width!==W||B0.width!==W)throw new Error('畫布大小不一致');
 const ga=c=>c.getContext('2d').getImageData(0,0,W,Hh);const ia=ga(A),a0=ga(A0).data,b=ga(B).data,b0=ga(B0).data;const d=ia.data;
 const N=W*Hh,m=new Uint8Array(N);for(let i=0;i<N;i++){const k=i*4;m[i]=b[k+3]>=8&&!(b[k]===b0[k]&&b[k+1]===b0[k+1]&&b[k+2]===b0[k+2]&&b[k+3]===b0[k+3])?1:0;}
  
 const er=new Uint8Array(N);for(let y=1;y<Hh-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;er[i]=m[i]&&m[i-1]&&m[i+1]&&m[i-W]&&m[i+W]?1:0;}
 let dl=er;for(let t=0;t<2;t++){const n=new Uint8Array(N);for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const i=y*W+x;n[i]=dl[i]||(x>0&&dl[i-1])||(x<W-1&&dl[i+1])||(y>0&&dl[i-W])||(y<Hh-1&&dl[i+W])?1:0;}dl=n;}
  for(let i=0;i<N;i++){const k=i*4;if(!(m[i]&&dl[i])||(d[k]===a0[k]&&d[k+1]===a0[k+1]&&d[k+2]===a0[k+2]&&d[k+3]===a0[k+3]))d[k+3]=0;}
 const o=pstCv(W,Hh);o.getContext('2d').putImageData(ia,0,0);return{frames:[o],dur:100};}
async function odlRig(L,acc){const look=L.look||L;acc=L.acc||acc||[];const ind=Object.create({id:'odl',nick:'',room:{hab:AM_SOLO,plate:'',dx:0,dy:0,cz:null}});ind.__look=look;ind.__acc=acc;
 return podCtx(()=>amRoomFrames(ind,'px',true,'',{off:['owner'],allowOrig:1,still:1,solo:1}),{code:AM_SOLO,kind:'ind',noTpl:true});}
function odlCrop(frames){let a=1e9,b=1e9,e=-1,f=-1;const W=frames[0].width,Hh=frames[0].height;
 frames.forEach(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>8){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y;}});
 if(e<0)throw new Error('畫出來是空的');if(a===0&&b===0&&e===W-1&&f===Hh-1)return frames;return frames.map(c=>{const o=pstCv(e-a+1,f-b+1);o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);return o;});}
async function odlMake(k,id,px,fmt){const F=await odlFrames(k,id,px);if(!F||!F.frames||!F.frames.length)throw new Error('沒有可以輸出的畫面');
 let fr=fmt==='png'?[F.frames[0]]:F.frames.slice();fr=odlCrop(fr.map(c=>{const o=pstCv(c.width,c.height);o.getContext('2d').drawImage(c,0,0);return o;}));
 const perm=pstPerm();if(perm.code){const nm=(odlList().find(x=>x.k===k&&x.id===id)||{}).name||id;const lines=['Algarance Bio-Enhancement & Breeding Center · 養殖艙',`${nm} · ${perm.id} · ${todayISO()}`,`驗證 ${perm.id} · ${perm.code}`];fr=fr.map(c=>ofStamp(c,lines,true));}
 return{frames:fr,dur:F.dur||100,blob:fmt==='png'?await cvBlob(fr[0]):await amGif({frames:fr,dur:F.dur||100},1,true)};}
async function odlDownload(k,id){const s=odlSt();if(s.busy)return null;const perm=pstPerm();if(!perm.full){toast(perm.why||'只能預覽');return null;}
 const it=odlList().find(x=>x.k===k&&x.id===id);if(!it||!it.ok){toast(it&&it.why||'不能下載這一項');return null;}
 s.busy=k+'|'+id;odlShow();try{const r=await odlMake(k,id,s.px,s.fmt);await dlSave(`${lookFileName(it.name)}_${ODL_KN[k]}_${s.px?'像素':'原圖'}.${s.fmt}`,r.blob);return r;}
 catch(e){toast('輸出失敗：'+((e&&e.message)||e),6000);return null;}finally{s.busy='';if(document.getElementById('odl-dlg'))odlShow();}}
function odlAct(a,b,c){const s=odlSt();if(a==='open'){PST.pop='';odlShow();return;}if(a==='close'){odlClose();return;}
 if(a==='px'){s.px=b==='true';odlShow();return;}if(a==='fmt'){s.fmt=b==='gif'?'gif':'png';odlShow();return;}if(a==='dl')return odlDownload(b,c);}
;GH_PK["odl"].ok=1;