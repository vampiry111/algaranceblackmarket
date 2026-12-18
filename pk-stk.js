async function stkPLoad(force){if(STK_P.list&&!force)return STK_P.list;if(STK_P.busy)return STK_P.busy;
 STK_P.busy=(async()=>{let L=[];try{if(typeof CLOUD==='undefined'||CLOUD.mode!=='visitor'){const d=typeof stkPubDoc==='function'?stkPubDoc():null;L=d?d.list:[];}
   else{const d=await CLOUD.db.doc('pub/stk').get();L=d.exists?((d.data()||{}).list||[]):[];}}catch(e){console.error(e);L=[];}STK_P.list=L;return L;})();
  const pr=STK_P.busy;pr.then(()=>{if(STK_P.busy===pr)STK_P.busy=null;});return pr;}
function stkCan(s,mine,shop,t){t=t||todayISO();if(s.win&&!stkInWin(s.win.a,s.win.b,t))return{ok:false,why:s.win.b&&t>s.win.b?'已過期':'還沒開始',tag:s.win.b&&t>s.win.b?'過期':'未開始'};
 if(s.kind!=='lim'||shop)return{ok:true};const h=(mine||[]).find(x=>x.id===s.id);if(!h)return{ok:false,why:'限定：持有才能用',tag:'限定'};
 if(!stkInWin(h.sa,h.sb,t))return{ok:false,why:h.sb&&t>h.sb?`已過期（到 ${h.sb}）`:`${h.sa} 才能用`,tag:h.sb&&t>h.sb?'過期':'未開始'};return{ok:true};}
function stkMine(){const perm=pstPerm();const OK=typeof okCur==='function'?okCur():null;return{shop:!!(perm.shop||(typeof CLOUD!=='undefined'&&CLOUD.mode!=='visitor'&&!(OK&&OK.owner))),mine:(OK&&OK.stk)||[]};}
function stkPanel(){const L=STK_P.list||[];const perm=pstPerm();const {shop,mine}=stkMine();const by=new Map(L.map(s=>[s.id,s]));
 const btn=(s,c)=>`<button type="button" class="${c.ok?'':'off'}" data-stk="padd|${H(s.id)}" title="${H(s.name+(c.ok?'：點一下貼到海報最上層':'：'+c.why))}"${c.ok?'':' aria-disabled="true"'}><img src="${H(s.url)}" alt="${H(s.name)}" loading="lazy">${c.ok?'':`<i>${H(c.tag)}</i>`}</button>`;
 const can=[],lock=[];L.forEach(s=>{const c=stkCan(s,mine,shop);(c.ok?can:lock).push([s,c]);});
 const on=(PST.sk||[]).map(k=>{const s=by.get(k.id);const id='sk:'+k.u;return`<span class="pst-chip"><button type="button" class="g mini" data-pst="sel|${H(id)}" aria-pressed="${PST.sel===id}">${H(s?s.name:k.id)}</button><button type="button" class="x mini" data-stk="pdel|${k.u}" aria-label="從海報拿掉 ${H(s?s.name:k.id)}">×</button></span>`;}).join('');
 const sel=(PST.sk||[]).find(k=>'sk:'+k.u===PST.sel);const ss=sel&&by.get(sel.id);const v=sel?(sel.v==null?(ss?+ss.ht||0:0):sel.v):0;
 const claim=lock.filter(([s])=>s.claim).map(([s])=>`<div class="row" style="align-items:center;gap:6px"><span class="tiny">${H(s.name)}</span>${typeof claimBtn==='function'?claimBtn({claim:s.claim}).replace(/data-cn="[^"]*"/,`data-cn="${H('貼紙 '+s.name)}"`):''}</div>`).join('');
 return`${L.length?'':'<p class="tiny muted">目前沒有貼紙。</p>'}
  ${on?`<div class="pst-rrow"><span class="tiny">海報上的貼紙</span><div class="pst-stkon">${on}</div></div>`:''}
  ${sel?`<label class="pst-fx" title="彩色網點：保留原色、點的大小照明暗；0＝不加"><span>網點</span><input type="range" min="0" max="100" step="5" value="${v}" data-stk="pht|${sel.u}"><output>${v||'關'}</output></label>`:''}
  ${can.length?`<div class="pst-stkg"><span class="tiny">可以用的（點一下貼到最上層）</span><div class="pst-stk">${can.map(([s,c])=>btn(s,c)).join('')}</div></div>`:''}
  ${lock.length?`<div class="pst-stkg"><span class="tiny">限定・過期</span><div class="pst-stk">${lock.map(([s,c])=>btn(s,c)).join('')}</div>${claim}</div>`:''}
  <p class="tiny muted" style="margin:4px 0 0">${perm.full?'貼上後在圖層選取它，拖曳預覽移動、滾輪縮放；網點在這裡調。':'預覽：貼紙固定在中間、不能下載。'}${lock.length?`限定的要持有才能用，取得方式請洽${TERMS.shop}。`:''}</p>`;}
function stkPRefresh(){const b=document.getElementById('pst-stkb');if(b)b.innerHTML=STK_P.list?stkPanel():'<p class="tiny muted">載入中…</p>';}
function stkPEv(e,el,a){const [act,v]=a.split('|');
 if(act==='pht'){if(e.type!=='change'&&e.type!=='input')return;e.stopImmediatePropagation();const k=(PST.sk||[]).find(x=>String(x.u)===v);if(!k)return;k.v=Math.max(0,Math.min(100,Math.round(+el.value||0)));const o=el.parentElement&&el.parentElement.querySelector('output');if(o)o.textContent=k.v||'關';if(e.type==='change')pstDraw();return;}
 if(e.type!=='click')return;e.preventDefault();e.stopImmediatePropagation();
 if(act==='padd'){const s=(STK_P.list||[]).find(x=>x.id===v);if(!s)return;const {shop,mine}=stkMine();const c=stkCan(s,mine,shop);if(!c.ok){toast(`${s.name}：${c.why}`);return;}
  PST.sk=PST.sk||[];const u=++STK_P.u;PST.sk.push({u,id:s.id,v:null});const id='sk:'+u;PST_EL[id]=s.name;
  if(pstPerm().full){const z=Math.max(-1,...(PST.lastE||[]).map(q=>+q.z||0))+1;pstTf()[id]={z};PST.sel=id;}pstShow();return;}
 if(act==='pdel'){PST.sk=(PST.sk||[]).filter(k=>String(k.u)!==v);const id='sk:'+v;Object.values(PST.tf||{}).forEach(t=>{delete t[id];});if(PST.sel===id)PST.sel='';pstShow();return;}}
function stkArt(s){if(STK_P.art.has(s.id))return STK_P.art.get(s.id);
 const p=(async()=>{if(s.gif){const buf=await(await fetch(String(s.url).replace(/#.*$/,''))).arrayBuffer();const G=gifDecode(buf,false);const n=G.frames.length;let k=Math.min(1,640/Math.max(G.w,G.h),Math.sqrt(64e6/(4*G.w*G.h*n)));
   const fr=G.frames.map(c=>{if(k>=.999&&c.width===G.w)return c;const o=document.createElement('canvas');o.width=Math.max(1,Math.round(G.w*k));o.height=Math.max(1,Math.round(G.h*k));o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o;});
   return{w:G.w,h:G.h,fr,dl:G.delays,total:G.total};}
  const im=await decorImg(s.url);return{w:im.naturalWidth,h:im.naturalHeight,fr:[im],dl:[100],total:100};})();
 STK_P.art.set(s.id,p);p.catch(()=>STK_P.art.delete(s.id));return p;}
function stkFi(A){if(A.fr.length<2)return 0;const R=PST.room;if(!(pstRoomOn()&&R&&PST.fk!=null))return 0;let m=((PST.fk*(+R.dur||100))%A.total+A.total)%A.total;for(let i=0;i<A.dl.length;i++){if(m<A.dl[i])return i;m-=A.dl[i];}return A.dl.length-1;}
async function stkEls(E,W,H){const K=PST.sk||[];if(!K.length)return;const L=await stkPLoad();const by=new Map(L.map(s=>[s.id,s]));const {shop,mine}=stkMine();const gone=[];
 for(const k of K.slice()){const s=by.get(k.id);const c=s?stkCan(s,mine,shop):{ok:false,why:'已下架'};if(!c.ok){gone.push((s&&s.name)||k.id);PST.sk=PST.sk.filter(x=>x!==k);continue;}
  let A;try{A=await stkArt(s);}catch(e){console.error(e);continue;}const fi=stkFi(A);const src=A.fr[fi]||A.fr[0];const m=Math.min(W,H)*.25;const a=A.w/A.h;const w=a>=1?m:m*a,h=a>=1?m/a:m;const off=((k.u-1)%5)*.04;
  const v=k.v==null?+s.ht||0:k.v;E.push({id:'sk:'+k.u,stk:1,x:W/2-w/2+off*W,y:H/2-h/2+off*H,w,h,r:0,draw:(x,ww,hh)=>{const t=x.getTransform();const sc=Math.hypot(t.a,t.b)||1;const img=typeof stkHt==='function'&&v>0?stkHt(s.id,fi,src,ww*sc,hh*sc,v):src;x.drawImage(img,0,0,ww,hh);}});}
 if(gone.length){toast(`貼紙「${gone.join('、')}」已過期或不能用，已從海報拿掉`,4000);setTimeout(stkPRefresh,0);}}
function stkHt(id,fi,src,pw,ph,v){const q=n=>Math.max(16,Math.min(2048,Math.ceil(n/16)*16));const bw=q(pw),bh=q(ph);const key=`${id}|${fi}|${bw}x${bh}|${v}`;
 const M=STK_P.ht;if(M.has(key)){const c=M.get(key);M.delete(key);M.set(key,c);return c;}STK_P.htN=(STK_P.htN||0)+1;
 const k=Math.max(0,Math.min(100,+v||0))/100;const c=document.createElement('canvas');c.width=bw;c.height=bh;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,bw,bh);
 let d;try{d=x.getImageData(0,0,bw,bh).data;}catch(e){return src;}
 const cs=Math.max(3,Math.round(Math.max(bw,bh)/48*(.75+.5*k)));const dots=document.createElement('canvas');dots.width=bw;dots.height=bh;const y=dots.getContext('2d');
 for(let row=0,y0=-cs;y0<bh+cs;row++,y0+=cs){const ox=row%2?cs/2:0;for(let x0=-cs+ox;x0<bw+cs;x0+=cs){let r=0,g=0,b=0,a=0,n=0;const xa=Math.max(0,Math.floor(x0)),xb=Math.min(bw,Math.floor(x0+cs)),ya=Math.max(0,y0),yb=Math.min(bh,y0+cs);
   for(let yy=ya;yy<yb;yy++)for(let xx=xa;xx<xb;xx++){const i=(yy*bw+xx)*4,al=d[i+3];if(!al)continue;r+=d[i]*al;g+=d[i+1]*al;b+=d[i+2]*al;a+=al;n++;}
   if(!n||a/(cs*cs*255)<.04)continue;r/=a;g/=a;b/=a;const lum=(.299*r+.587*g+.114*b)/255;const rad=cs/2*Math.min(1.3,(.35+.95*Math.sqrt(1-lum*.9)));const dk=1-.22*k;
   y.globalAlpha=Math.min(1,(a/(n*255))*(.55+.45*k));y.fillStyle=`rgb(${Math.round(r*dk)},${Math.round(g*dk)},${Math.round(b*dk)})`;y.beginPath();y.arc(x0+cs/2,y0+cs/2,rad,0,6.2832);y.fill();}}
 y.globalAlpha=1;y.globalCompositeOperation='destination-in';y.drawImage(c,0,0);
 x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(255,255,255,${.45*k})`;x.fillRect(0,0,bw,bh);x.globalCompositeOperation='source-over';x.drawImage(dots,0,0);
 M.set(key,c);STK_P.htB=(STK_P.htB||0)+bw*bh*4;for(const [kk,cc] of M){if(STK_P.htB<=48e6||M.size<=1)break;M.delete(kk);STK_P.htB-=cc.width*cc.height*4;}return c;}
;GH_PK["stk"].ok=1;