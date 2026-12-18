function amShMk(){


 if(AMSH.mkApi)return AMSH.mkApi;
 const LIM=1024,SM=512,SES=new Map();let busy=false;
 const node=()=>{const L=AMSH.ly;return L&&L.cur>=0&&L.nodes[L.cur]||null;};
  
  
 const cy=()=>AMSH.eng==='candy',eArt=()=>{const T=AMSH.T;return cy()?T.art():T.editArt();};
 const can=()=>{const T=AMSH.T;if(!T)return false;if(cy())return!!T.art();return!!(AMSH.eng==='tank'&&T.editArt()&&T.mode()!=='cube'&&!AMSH.vf);};
  
 const rec=()=>{const n=node();return n?n.mask||null:AMSH.ly?null:AMSH.mk||null;};
  
 function base(){const a=eArt(),k=Math.min(1,LIM/Math.max(a.w,a.h)),w=Math.max(2,Math.round(a.w*k)),h=Math.max(2,Math.round(a.h*k)),c=amArtCanvas(w,h);let im=a.layers[0].img;try{im=amArtFlat(a);}catch(e){}c.getContext('2d').drawImage(im,0,0,w,h);return c;}
  
 async function curMask(){const T=AMSH.T,m=rec();if(!m||!T.hasMask()||(!cy()&&T.getCfg().sel!=='mask'))return null;let img=null;if(m.src){try{img=await amPdArt(m.src);}catch(e){return null;}}
  const n=node();return n?amShMaskCanvas(AMSH.art,amShLyBox(n),m,img):amShMaskCanvas(eArt(),null,m,img);}
  
 function edMask(w,h,bs){const ED=AMSH.ed;if(!ED)return null;if(ED.t==='alpha')return amShMaskCov(w,h,z=>z.drawImage(bs,0,0,w,h),'',false);
  const c=amArtCanvas(w,h),x=c.getContext('2d'),q=ED.q;x.fillStyle='#000';
  const poly=P=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.closePath();x.fill();},pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i]*w,a[i+1]*h]);return o;};
  if(ED.t==='wand'){if(!ED.pv)return null;x.drawImage(ED.pv.canvas,0,0,w,h);return c;}
  if(ED.t==='ellipse'){x.beginPath();x.ellipse((q[0]+q[2])/2*w,(q[1]+q[5])/2*h,Math.abs(q[2]-q[0])/2*w,Math.abs(q[5]-q[1])/2*h,0,0,7);x.fill();return c;}
  if(ED.t==='rev'&&ED.r){ 
   const ec=amShEq('c'),W=ec.width,Hh=ec.height,r=ED.r,g=amShEdRevH(),rot=Math.atan2(-g.dx,g.dy);x.save();x.scale(w/W,h/Hh);
   const side=s=>[[r.top[0]*W+s*g.n[0]*r.top[2]*W,r.top[1]*Hh+s*g.n[1]*r.top[2]*W]].concat([...r.prof].sort((a,b)=>a[0]-b[0]).map(m=>[g.A[0]+g.dx*m[0]+s*g.n[0]*m[1]*W,g.A[1]+g.dy*m[0]+s*g.n[1]*m[1]*W]),[[r.bot[0]*W+s*g.n[0]*r.bot[2]*W,r.bot[1]*Hh+s*g.n[1]*r.bot[2]*W]]);
   poly(side(1).concat(side(-1).reverse()));for(const k of['top','bot']){const e=r[k];x.beginPath();x.ellipse(e[0]*W,e[1]*Hh,e[2]*W,Math.max(1,e[3]*Hh),rot,0,7);x.fill();}x.restore();return c;}
  const Q=pts(q);poly(Q);
  if(ED.t==='persp'&&ED.b&&ED.b.length===8&&Q.length===4){ const B=pts(ED.b);poly(B);for(let i=0;i<4;i++){const j=(i+1)%4;poly([Q[i],Q[j],B[j],B[i]]);}}
  return c;}
  
 function others(w,h){const n=node(),A=AMSH.art;if(!n||!A||!A.layers)return[];const b=amShLyBox(n);if(!b||!b[2]||!b[3])return[];const kx=w/b[2],ky=h/b[3];
  return A.layers.filter(l=>l.img&&l.x<b[0]+b[2]&&l.x+l.w>b[0]&&l.y<b[1]+b[3]&&l.y+l.h>b[1]).reverse().map(l=>{const k=amShLyKey(l);
   return{key:'ly:'+k,label:'圖層「'+(l.name||k)+'」'+((n.on||[]).includes(k)?'（這一層）':''),mode:'alpha',src:()=>amShMaskCov(w,h,x=>x.drawImage(l.img,(l.x-b[0])*kx,(l.y-b[1])*ky,l.w*kx,l.h*ky),'alpha',false)};});}
 const tip=t=>{if(cy()){amShMsg(t);return;}const e=AMSH.ed&&amShEq('tip');if(e)e.textContent=t;};
  
 async function open(){if(busy||!can())return false;busy=true;try{
   const T=AMSH.T,n=node(),bs=base(),w=bs.width,h=bs.height,cm=await curMask();if(AMSH.T!==T||node()!==n)return false;
   const m0=rec(),old=cm&&m0.ed&&m0.ed.k&&!m0.inv&&m0.fit==='node'?SES.get(m0.ed.k):null, keep=old&&old.w===w&&old.h===h,init=keep?old.init:cm||(cy()?amShMaskCov(w,h,z=>z.drawImage(bs,0,0,w,h),'alpha',false):edMask(w,h,bs));
   const r=await mkEd().open({base:bs,title:(cy()?'鼓起來的形狀':'注水的區域')+(n?'・'+(n.on||[]).map(amShScName).join('＋'):''),mask:init,maskMode:'alpha',others:others(w,h),steps:keep?old.steps:null,z:1500});
   if(!r||AMSH.T!==T||node()!==n)return false;
   let cnt=0;for(let i=0;i<r.data.length;i++)if(r.data[i]>127)cnt++;if(cnt<9){tip(cy()?'畫的遮罩是空的，沒有套用':'畫的遮罩是空的，沒有套用（要拿掉蒙版：在這裡框好按「確定」）');return false;}
   const url=r.canvas.toDataURL('image/png'),id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),m={v:1,src:{t:'img',img:{data:url},name:'畫的遮罩'},layer:'',fit:'node',inv:false,mode:'alpha',mem:1,ed:{v:1,w,h,k:id}};
   SES.set(id,{init,steps:r.steps,w,h});while(SES.size>6)SES.delete(SES.keys().next().value);
   if(Math.max(w,h)>SM){ const q=SM/Math.max(w,h),c5=amArtCanvas(Math.round(w*q),Math.round(h*q)),x5=c5.getContext('2d');x5.imageSmoothingQuality='high';x5.drawImage(r.canvas,0,0,c5.width,c5.height);const M5=AMSH.mk5||(AMSH.mk5=new Map());M5.set(id,{url:c5.toDataURL('image/png'),w:c5.width,h:c5.height});while(M5.size>12)M5.delete(M5.keys().next().value);}
   if(!cy()&&T.getCfg().persp)T.setCfg({persp:false});  
   if(n)await amShScMaskSet(m);else{AMSH.mk=m;await T.setMask(r.canvas,{mode:'alpha'});}
   if(AMSH.T!==T)return false;if(!T.hasMask()){tip('這張遮罩套不上去（範圍太小）');return false;}
   if(!cy())amShEdClose();amShSync();return true;}
  catch(e){console.error(e);tip('畫遮罩失敗：'+e.message);return false;}finally{busy=false;}}
 return AMSH.mkApi={open,can,base,curMask,edMask,others,SES,LIM};}
function mkEd(){


if(window.MKED)return window.MKED;
 const LIM=1024,R5=v=>Math.round(v*1e5)/1e5;
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 const dim=s=>s?[s.naturalWidth||s.videoWidth||s.w||s.width||0,s.naturalHeight||s.videoHeight||s.h||s.height||0]:[0,0];
  
 function drawable(s){if(typeof s==='function')s=s(); if(!s)return null;if(typeof ImageData!=='undefined'&&s instanceof ImageData){const c=cv(s.width,s.height);c.getContext('2d').putImageData(s,0,0);return c;}
  if(s.data&&s.w&&s.h){const c=cv(s.w,s.h),x=c.getContext('2d'),d=x.createImageData(s.w,s.h);for(let i=0;i<s.w*s.h;i++)d.data[i*4+3]=s.data[i];x.putImageData(d,0,0);c.__alpha=1;return c;}return s;}
 function rgba(s,w,h){const c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';const d=drawable(s);if(d)x.drawImage(d,0,0,w,h);return x.getImageData(0,0,w,h).data;}
  
 function toMask(s,w,h,mode){const d=drawable(s),px=rgba(d,w,h),n=w*h,M=new Uint8ClampedArray(n);
  if(!mode){if(d&&d.__alpha)mode='alpha';else{let tr=0;for(let i=3;i<px.length;i+=4)if(px[i]<250)tr++;mode=tr>n*.01?'alpha':'dark';}}
  for(let i=0,j=0;i<n;i++,j+=4){const a=px[j+3],l=(px[j]*.299+px[j+1]*.587+px[j+2]*.114)/255;M[i]=mode==='alpha'?a:mode==='dark'?a*(1-l):a*l;}return M;}
  
 function blur(src,w,h,r){r=Math.round(r);if(r<1)return src;let a=Float32Array.from(src),b=new Float32Array(src.length);const D=2*r+1;
  for(let p=0;p<3;p++){for(let y=0;y<h;y++){const row=y*w;let acc=0;for(let x=-r;x<=r;x++)acc+=a[row+(x<0?0:x>w-1?w-1:x)];
    for(let x=0;x<w;x++){b[row+x]=acc/D;const xa=x+r+1,xs=x-r;acc+=a[row+(xa>w-1?w-1:xa)]-a[row+(xs<0?0:xs)];}}
   [a,b]=[b,a];
   const acc=new Float32Array(w);for(let y=-r;y<=r;y++){const row=(y<0?0:y>h-1?h-1:y)*w;for(let x=0;x<w;x++)acc[x]+=a[row+x];}
   for(let y=0;y<h;y++){const row=y*w,ya=y+r+1,ys=y-r,ra=(ya>h-1?h-1:ya)*w,rs=(ys<0?0:ys)*w;for(let x=0;x<w;x++){b[row+x]=acc[x]/D;acc[x]+=a[ra+x]-a[rs+x];}}
   [a,b]=[b,a];}
  return a;}
  
 function grow(f,w,h,g){const r=Math.abs(g);if(Math.round(r)<1)return f;const b=blur(f,w,h,r),t=g>0?.12:.88,o=new Float32Array(f.length);for(let i=0;i<f.length;i++){const v=(b[i]-t)/.06+.5;o[i]=v<0?0:v>1?1:v;}return o;}
  
 function colorSel(px,w,h,u,v,tol,contig){const x=Math.max(0,Math.min(w-1,Math.floor(u*w))),y=Math.max(0,Math.min(h-1,Math.floor(v*h))),i0=(y*w+x)*4;
  const r0=px[i0],g0=px[i0+1],b0=px[i0+2],a0=px[i0+3],t2=tol*tol*3,n=w*h,sel=new Float32Array(n);
  const m=a0<10?(i=>px[i*4+3]<10+tol):(i=>{const j=i*4;if(px[j+3]<10)return false;const dr=px[j]-r0,dg=px[j+1]-g0,db=px[j+2]-b0,da=px[j+3]-a0;return dr*dr+dg*dg+db*db+da*da*.5<=t2;});
  if(contig){const st=new Int32Array(n);let sp=0;st[sp++]=y*w+x;sel[y*w+x]=1;
   while(sp){const i=st[--sp],qx=i%w;if(qx>0&&!sel[i-1]&&m(i-1)){sel[i-1]=1;st[sp++]=i-1;}if(qx<w-1&&!sel[i+1]&&m(i+1)){sel[i+1]=1;st[sp++]=i+1;}if(i>=w&&!sel[i-w]&&m(i-w)){sel[i-w]=1;st[sp++]=i-w;}if(i<n-w&&!sel[i+w]&&m(i+w)){sel[i+w]=1;st[sp++]=i+w;}}}
  else for(let i=0;i<n;i++)if(m(i))sel[i]=1;
  return sel;}
  
 function fromBase(px,n,k){const s=new Float32Array(n);for(let i=0,j=0;i<n;i++,j+=4){const a=px[j+3]/255,l=(px[j]*.299+px[j+1]*.587+px[j+2]*.114)/255;s[i]=k==='alpha'?a:k==='dark'?a*(1-l):a*l;}return s;}
  
 function mkState(o,k){const [W,H]=dim(o.base),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k));
  return{W,H,w,h,k,px:rgba(o.base,w,h),M:o.mask?toMask(o.mask,w,h,o.maskMode||''):new Uint8ClampedArray(w*h),oth:o.others||[],oc:{},rc:null,carry:0};}
 function othOf(S,key){const o=S.oth.find(x=>x.key===key);if(!o)return null;return S.oc[key]||(S.oc[key]=toMask(o.src,S.w,S.h,o.mode||''));}
  
 function rawOf(S,op,base){const n=S.w*S.h;let key;
  if(op.t==='color')key=['c',op.u,op.v,op.tol,op.contig].join('|');else if(op.t==='from')key='f|'+op.src;else if(op.t==='other')key='o|'+op.key;else key=null;
  if(key&&S.rc&&S.rc.key===key)return S.rc.v;let v;
  if(op.t==='color')v=colorSel(S.px,S.w,S.h,op.u,op.v,op.tol,op.contig);else if(op.t==='from')v=fromBase(S.px,n,op.src);
  else if(op.t==='other'){const m=othOf(S,op.key);v=new Float32Array(n);if(m)for(let i=0;i<n;i++)v[i]=m[i]/255;}
  else{v=new Float32Array(n);for(let i=0;i<n;i++)v[i]=base[i]/255;}
  if(key)S.rc={key,v};return v;}
  
 function selApply(S,op,base){let s=rawOf(S,op,base);if(op.grow)s=grow(s,S.w,S.h,op.grow*S.k);if(op.feather>0)s=blur(s,S.w,S.h,op.feather*S.k);
  const md=op.t==='adjust'?'replace':op.mode||'add',n=S.w*S.h,M=new Uint8ClampedArray(n);
  for(let i=0;i<n;i++){const sv=s[i]*255,c=base[i];M[i]=md==='add'?(sv>c?sv:c):md==='sub'?c-sv:sv;}return M;}
  
 function dab(S,x,y,r,hard,flow,val){const M=S.M,w=S.w,h=S.h,r0=r*hard*.98,x0=Math.max(0,Math.floor(x-r)),x1=Math.min(w-1,Math.ceil(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(h-1,Math.ceil(y+r));
  for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){const dx=px+.5-x,dy=py+.5-y,d=Math.sqrt(dx*dx+dy*dy);if(d>=r)continue;const a=(d<=r0?1:(r-d)/(r-r0))*flow,i=py*w+px;M[i]=M[i]+(val-M[i])*a;}}
 const bR=(S,op)=>Math.max(.5,op.size*S.k/2),bStep=(S,op)=>Math.max(1,op.size*S.k*.15);
 function strokeAt(S,op,i){const r=bR(S,op),val=op.erase?0:255;
  if(i===0){dab(S,op.pts[0]*S.w,op.pts[1]*S.h,r,op.hard,op.flow,val);S.carry=bStep(S,op);return;}
  const ax=op.pts[i-2]*S.w,ay=op.pts[i-1]*S.h,bx=op.pts[i]*S.w,by=op.pts[i+1]*S.h,d=Math.hypot(bx-ax,by-ay),st=bStep(S,op);let t=S.carry;
  for(;t<=d;t+=st)dab(S,ax+(bx-ax)*t/(d||1),ay+(by-ay)*t/(d||1),r,op.hard,op.flow,val);S.carry=t-d;}
  
 function applyOp(S,op){const n=S.w*S.h,M=S.M;
  switch(op.t){case'stroke':for(let i=0;i<op.pts.length;i+=2)strokeAt(S,op,i);break;
   case'color':case'from':case'other':case'adjust':S.M=selApply(S,op,M);S.rc=null;break;
   case'fill':M.fill(op.v?255:0);break;case'invert':for(let i=0;i<n;i++)M[i]=255-M[i];break;
   case'hard':for(let i=0;i<n;i++)M[i]=M[i]>=128?255:0;break;}}
 function maskCanvas(M,w,h){const c=cv(w,h),x=c.getContext('2d'),d=x.createImageData(w,h);for(let i=0;i<w*h;i++)d.data[i*4+3]=M[i];x.putImageData(d,0,0);return c;}
 const normOth=a=>(a||[]).map((x,i)=>({key:x.key!=null?String(x.key):String(i),label:x.label||('圖層 '+(i+1)),src:x.src||x.canvas||x.mask,mode:x.mode||''}));
 function replay(base,steps,o){o=o||{};const [W,H]=dim(base),k=o.size?Math.min(1,o.size/Math.max(W,H)):1;const S=mkState({base,mask:o.mask,maskMode:o.maskMode,others:normOth(o.others)},k);
  for(const op of steps||[])applyOp(S,op);return{w:S.w,h:S.h,data:S.M,canvas:maskCanvas(S.M,S.w,S.h)};}
 const clean=op=>{const o=JSON.parse(JSON.stringify(op));if(o.t!=='color'){delete o.tol;delete o.contig;if(o.t!=='other')delete o.key;}if(o.t==='adjust')delete o.mode;return o;};

  
 function editor(o){const [W,H]=dim(o.base);if(!W||!H)throw new Error('遮罩編輯器：底圖沒有尺寸');const k=Math.min(1,LIM/Math.max(W,H)),oth=normOth(o.others);
  const S=mkState({base:o.base,mask:o.mask,maskMode:o.maskMode,others:oth},k),ops=(o.steps||[]).map(clean),undo=[]; ops.forEach((op,i)=>{undo.push({M:S.M.slice(),n:i});if(undo.length>30)undo.shift();applyOp(S,op);});
  const L=Math.max(W,H);const E={S,W,H,k,oth,ops,undo,pend:null,base:null,cur:null,dirty:false,on:()=>{},
   st:{tool:'brush',size:Math.max(4,Math.round(L*.03)),hard:.7,flow:1,tol:32,contig:true,mode:'add',grow:0,feather:0}};
  const PK={color:['tol','contig','mode','grow','feather'],from:['mode','grow','feather'],other:['mode','grow','feather'],adjust:['grow','feather']};
  E.pushUndo=()=>{E.undo.push({M:S.M.slice(),n:E.ops.length});if(E.undo.length>30)E.undo.shift();};
  E.recompute=()=>{if(!E.pend)return;S.M=selApply(S,E.pend,E.base);E.on('mask');};
  E.commit=()=>{const p=E.pend;if(!p)return;E.pend=null;E.base=null;if(p.t==='adjust'&&!p.grow&&!(p.feather>0)){const u=E.undo.pop();if(u)S.M=u.M;}else E.ops.push(clean(p));S.rc=null;E.on('pend');};
  E.startPend=op=>{E.commit();E.pushUndo();E.base=S.M.slice();E.pend=Object.assign({},op);E.dirty=true;E.recompute();E.on('pend');};
  E.set=(key,v)=>{E.st[key]=v;const p=E.pend;if(p&&PK[p.t].includes(key)){p[key]=v;E.recompute();}
   else if(!p&&(key==='grow'||key==='feather')&&v)E.startPend({t:'adjust',grow:E.st.grow,feather:E.st.feather});};
  E.click=(u,v)=>E.startPend({t:'color',u:R5(u),v:R5(v),tol:E.st.tol,contig:E.st.contig,mode:E.st.mode,grow:E.st.grow,feather:E.st.feather});
  E.fromBase=src=>E.startPend({t:'from',src,mode:E.st.mode,grow:E.st.grow,feather:E.st.feather});
  E.other=key=>{if(!oth.some(x=>x.key===String(key)))return;E.startPend({t:'other',key:String(key),mode:E.st.mode,grow:E.st.grow,feather:E.st.feather});};
  const simple=op=>{E.commit();E.pushUndo();E.ops.push(op);applyOp(S,op);E.dirty=true;E.on('mask');};
  E.fill=v=>simple({t:'fill',v:v?1:0});E.invert=()=>simple({t:'invert'});E.hard=()=>simple({t:'hard'});
  E.down=(u,v)=>{E.commit();E.pushUndo();const s=E.st;E.cur={t:'stroke',erase:s.tool==='erase',size:s.size,hard:s.hard,flow:s.flow,pts:[R5(u),R5(v)]};E.ops.push(E.cur);strokeAt(S,E.cur,0);E.dirty=true;E.on('mask');};
  E.move=(u,v)=>{const c=E.cur;if(!c)return;u=R5(u);v=R5(v);if(u===c.pts[c.pts.length-2]&&v===c.pts[c.pts.length-1])return;c.pts.push(u,v);strokeAt(S,c,c.pts.length-2);E.on('mask');};
  E.up=()=>{E.cur=null;};
  E.stroke=pts=>{E.down(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)E.move(pts[i],pts[i+1]);E.up();};
  E.undoOne=()=>{if(E.cur)return;if(E.pend){E.pend=null;S.M=E.base;E.base=null;E.undo.pop();S.rc=null;E.on('pend');return;}const u=E.undo.pop();if(!u)return false;S.M=u.M;E.ops.length=u.n;S.rc=null;E.on('mask');return true;};
   
  E.result=()=>{E.commit();const t0=performance.now();let F=S;if(k<1){F=mkState({base:o.base,mask:o.mask,maskMode:o.maskMode,others:oth},1);for(const op of E.ops)applyOp(F,op);}
   return{w:F.w,h:F.h,data:F.M,canvas:maskCanvas(F.M,F.w,F.h),steps:E.ops.map(clean),preview:{w:S.w,h:S.h,data:S.M.slice()},scale:k,ms:Math.round(performance.now()-t0)};};
  return E;}

  
 function css(){if(document.getElementById('mked-css'))return;const s=document.createElement('style');s.id='mked-css';s.textContent=`
.mked{z-index:60}.mked .mbox{max-width:1180px}
.mked-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}.mked-head b{font:700 14px var(--f-mono)}
.mked-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;align-items:start}@media(max-width:760px){.mked-body{grid-template-columns:1fr}}
.mked-stage{overflow:auto;max-height:74vh;border:1px solid var(--line);background:repeating-conic-gradient(color-mix(in srgb,var(--ink) 14%,transparent) 0 25%,transparent 0 50%) 0 0/16px 16px}
.mked-stage canvas{display:block;margin:0 auto;max-width:100%;max-height:72vh;touch-action:none;cursor:none}.mked-stage canvas[data-t=select]{cursor:crosshair}
.mked-side{display:flex;flex-direction:column;gap:7px;font-size:12.5px;min-width:0}.mked-side h4{margin:8px 0 0;font:700 12px var(--f-mono);letter-spacing:.04em}
.mked-row{display:flex;align-items:center;gap:6px}.mked-row>span:first-child{min-width:5.6em}.mked-row input[type=range]{flex:1;min-width:0}.mked-row output{min-width:3.2em;text-align:right;font-family:var(--f-mono)}
.mked-btns{display:flex;flex-wrap:wrap;gap:4px}.mked-pend{border:1px dashed var(--accent);padding:6px 8px;display:flex;flex-direction:column;gap:5px}.mked-pend[hidden]{display:none}
.mked-cur{position:fixed;pointer-events:none;border:1px solid #fff;box-shadow:0 0 0 1px #000;border-radius:50%;z-index:100;display:none}
.mked-foot{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:10px;flex-wrap:wrap}.mked-foot .tiny{margin-right:auto}`;document.head.appendChild(s);}
 const TIP={brush:'在圖上拖曳：畫到的地方加進遮罩（紅色＝遮罩裡面）。硬度＝邊緣多清楚，流量＝每一筆加多少；[ ] 調大小。',
  erase:'在圖上拖曳：擦掉遮罩。大小、硬度、流量和筆刷共用。',
  select:'在圖上點一下：選取顏色相近的地方。選完還可以調容許色差、只選相連、模式、外擴內縮、羽化，畫面會即時更新；按「固定這個選區」或做別的操作（畫一筆、再點一次、從底圖建立…）才固定。',
  from:'用底圖本身建立：有圖案的地方＝不透明的部分；依深色／依淺色＝越深（越淺）越算在裡面。建立後一樣可以調模式、外擴內縮、羽化。',
  other:'直接用別的圖層的遮罩（照目前的模式加入／減去／取代），建立後一樣可以再調。',
  adj:'外擴（正）／內縮（負）、羽化：有待定的選區時調那個選區；沒有時調整張遮罩（也是待定，可以再調）。單位是原圖的像素。',
  all:'全部填滿＝整張都在裡面；清除＝整張都不在；反轉＝裡外對調；硬邊化＝半透明的邊變成全有或全無。'};
 function open(o){o=o||{};css();const E=editor(o),S=()=>E.S;
  return new Promise(res=>{
   const H_=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const st=E.st,L=Math.max(E.W,E.H),big=E.k<1;
   const rg=(k,lab,min,max,step,tip)=>`<label class="mked-row" title="${H_(tip||'')}"><span>${lab}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${st[k]}" data-k="${k}"><output data-o="${k}">${st[k]}</output></label>`;
   const ov=document.createElement('div');ov.className='modal mked';ov.setAttribute('data-mked','');
   ov.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-label="編輯遮罩">
 <div class="mked-head"><b>編輯遮罩${o.title?'：'+H_(o.title):''}</b><span class="tiny muted">${E.W}×${E.H}${big?`・預覽 ${S().w}×${S().h}`:''}</span></div>
 <div class="mked-body"><div class="mked-stage" data-stage><canvas data-c width="${S().w}" height="${S().h}"></canvas></div>
 <div class="mked-side">
  <h4>工具</h4><div class="seg" data-tools><button type="button" data-tool="brush" title="${TIP.brush}">筆刷（加）</button><button type="button" data-tool="erase" title="${TIP.erase}">橡皮擦</button><button type="button" data-tool="select" title="${TIP.select}">依顏色選區</button></div>
  <div class="tiny muted" data-tip></div>
  <div data-g="brush">${rg('size','筆刷大小',1,Math.max(400,Math.round(L/4)),1)}${rg('hard','硬度',0,1,.05,'1＝邊緣清楚，0＝很柔')}${rg('flow','流量',.05,1,.05,'每一筆加多少')}</div>
  <div data-g="select">${rg('tol','容許色差',0,160,1,'越大選得越多')}<label class="mked-row"><input type="checkbox" data-k="contig" ${st.contig?'checked':''}><span>只選相連的地方</span></label></div>
  <label class="mked-row" title="新的選區怎麼和原本的遮罩合併"><span>模式</span><select data-k="mode"><option value="add">加入</option><option value="sub">從遮罩減去</option><option value="replace">取代</option></select></label>
  <h4>從底圖建立</h4><div class="mked-btns" title="${TIP.from}"><button type="button" class="g mini" data-a="from" data-v="alpha">有圖案的地方</button><button type="button" class="g mini" data-a="from" data-v="dark">依深色</button><button type="button" class="g mini" data-a="from" data-v="light">依淺色</button></div>
  ${E.oth.length?`<select data-a="other" title="${TIP.other}"><option value="">— 沿用其他圖層 —</option>${E.oth.map(x=>`<option value="${H_(x.key)}">${H_(x.label)}</option>`).join('')}</select>`:''}
  <h4>調整</h4>${rg('grow','外擴／內縮',-60,60,1,TIP.adj)}${rg('feather','羽化',0,60,1,TIP.adj)}
  <div class="mked-pend" data-pend hidden><span class="tiny">這個選區還沒固定：調上面的參數會即時重算。</span><button type="button" class="g mini" data-a="commit">固定這個選區</button></div>
  <h4>整張</h4><div class="mked-btns" title="${TIP.all}"><button type="button" class="g mini" data-a="fill1">全部填滿</button><button type="button" class="g mini" data-a="fill0">清除</button><button type="button" class="g mini" data-a="invert">反轉</button><button type="button" class="g mini" data-a="hard">硬邊化</button></div>
  <h4>檢視</h4><div class="mked-row"><div class="seg" data-views><button type="button" data-view="overlay">疊在底圖上</button><button type="button" data-view="mask">只看遮罩</button></div></div>
  <div class="mked-row"><span>縮放</span><button type="button" class="g mini" data-a="zo">−</button><output data-zoom>100%</output><button type="button" class="g mini" data-a="zi">＋</button></div>
 </div></div>
 <div class="mked-foot"><span class="tiny muted" data-msg>⌘Z 復原・[ ] 筆刷大小・⌘＋滾輪縮放。${big?'圖比較大：編輯時用縮小的版本預覽，按「確定」才用原尺寸照同樣的步驟重算。':''}「取消」不改任何東西。</span>
  <button type="button" class="g" data-a="undo">復原</button><button type="button" class="g" data-a="no">取消</button><button type="button" class="b" data-a="ok">確定</button></div></div>`;
   const cur=document.createElement('div');cur.className='mked-cur';if(o.z){ ov.style.zIndex=o.z;cur.style.zIndex=o.z+1;}document.body.append(ov,cur);document.body.classList.add('noscroll');
   const q=s=>ov.querySelector(s),c=q('[data-c]'),x=c.getContext('2d'),w=S().w,h=S().h;
   const bc=cv(w,h);bc.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(S().px),w,h),0,0);const tc=cv(w,h),tx=tc.getContext('2d'),tid=tx.createImageData(w,h);
   let view='overlay',zoom=1,raf=0,baseW=0;
   function draw(){raf=0;const M=S().M,d=tid.data;
    if(view==='mask'){for(let i=0,j=0;i<M.length;i++,j+=4){d[j]=d[j+1]=d[j+2]=M[i];d[j+3]=255;}x.putImageData(tid,0,0);return;}
    for(let i=0,j=0;i<M.length;i++,j+=4){d[j]=255;d[j+1]=45;d[j+2]=85;d[j+3]=M[i]*.8;}tx.putImageData(tid,0,0);
    x.clearRect(0,0,w,h);x.drawImage(bc,0,0);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,0,w,h);x.drawImage(tc,0,0);}
   const redraw=()=>{if(!raf)raf=requestAnimationFrame(draw);};
   function sync(){const t=st.tool;ov.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===t)));ov.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    q('[data-g=brush]').hidden=t==='select';q('[data-g=select]').hidden=t!=='select';q('[data-tip]').textContent=TIP[t];c.dataset.t=t;q('[data-pend]').hidden=!E.pend;
    for(const k of['size','hard','flow','tol','grow','feather']){const i=q(`input[data-k=${k}]`),ou=q(`[data-o=${k}]`);if(i&&+i.value!==st[k])i.value=st[k];if(ou)ou.textContent=k==='size'?Math.round(st[k]):st[k];}
    q('select[data-k=mode]').value=st.mode;q('input[data-k=contig]').checked=st.contig;q('[data-zoom]').textContent=Math.round(zoom*100)+'%';}
   E.on=k=>{redraw();if(k==='pend')sync();};
   const setZoom=z=>{if(!baseW)baseW=c.getBoundingClientRect().width;zoom=Math.max(.25,Math.min(8,z));if(Math.abs(zoom-1)<.01){c.style.width='';c.style.maxWidth='';c.style.maxHeight='';}else{c.style.maxWidth='none';c.style.maxHeight='none';c.style.width=baseW*zoom+'px';}sync();};
   let done=false;const close=r=>{if(done)return;done=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey,true);ov.remove();cur.remove();if(!document.querySelector('.modal:not([hidden])'))document.body.classList.remove('noscroll');window.MKED.cur=null;res(r);};
   const finish=()=>{const m=q('[data-msg]');m.textContent=big?'用原尺寸重算中…':'套用中…';ov.querySelectorAll('button').forEach(b=>b.disabled=true);setTimeout(()=>close(E.result()),30);};
   ov.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ov.contains(b))return;
    if(b.dataset.tool){st.tool=b.dataset.tool;sync();return;}if(b.dataset.view){view=b.dataset.view;sync();redraw();return;}
    switch(b.dataset.a){case'from':E.fromBase(b.dataset.v);break;case'commit':E.commit();break;case'fill1':E.fill(1);break;case'fill0':E.fill(0);break;case'invert':E.invert();break;case'hard':E.hard();break;
     case'zo':setZoom(zoom/1.25);break;case'zi':setZoom(zoom*1.25);break;case'undo':E.undoOne();break;case'no':close(null);break;case'ok':finish();break;}});
   ov.addEventListener('input',e=>{const t=e.target,k=t.dataset&&t.dataset.k;if(!k)return;E.set(k,t.type==='checkbox'?t.checked:t.tagName==='SELECT'?t.value:+t.value);sync();});
   const os=q('select[data-a=other]');if(os)os.addEventListener('change',()=>{if(os.value!=='')E.other(os.value);os.value='';});
   const pos=e=>{const r=c.getBoundingClientRect();return[Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))];};
   const showCur=e=>{if(st.tool==='select'){cur.style.display='none';return;}const r=c.getBoundingClientRect(),d=st.size*E.k*r.width/w;cur.style.display='block';cur.style.width=cur.style.height=d+'px';cur.style.left=e.clientX-d/2+'px';cur.style.top=e.clientY-d/2+'px';};
   c.addEventListener('pointerdown',e=>{if(e.button)return;const p=pos(e);if(st.tool==='select'){E.click(p[0],p[1]);return;}c.setPointerCapture(e.pointerId);E.down(p[0],p[1]);});
   c.addEventListener('pointermove',e=>{showCur(e);if(E.cur){const p=pos(e);E.move(p[0],p[1]);}});
   c.addEventListener('pointerup',()=>E.up());c.addEventListener('pointercancel',()=>E.up());c.addEventListener('pointerleave',()=>{cur.style.display='none';});
   q('[data-stage]').addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(zoom*(e.deltaY<0?1.1:.9));}},{passive:false});
   function onKey(e){const k=e.key,mod=e.metaKey||e.ctrlKey,t=e.target,typing=t&&/^(input|textarea|select)$/i.test(t.tagName||'')&&t.type!=='range'&&t.type!=='checkbox';
    if(mod&&String(k).toLowerCase()==='z'&&!e.shiftKey){E.undoOne();}else if(k==='Escape'){if(E.dirty)q('[data-msg]').textContent='有修改：要放棄請按「取消」，要套用請按「確定」。';else close(null);}
    else if(!typing&&!mod&&(k==='['||k===']')){st.size=Math.max(1,Math.min(+q('input[data-k=size]').max,Math.round(st.size*(k==='['?.85:1.18))));sync();}else return;e.preventDefault();e.stopPropagation();}
   window.addEventListener('keydown',onKey,true);
   window.MKED.cur={E,ov,ok:finish,cancel:()=>close(null),draw};sync();draw();});}
 return window.MKED={open,replay,editor,colorSel,fromBase,blur,grow,toMask,maskCanvas,LIM,cur:null};}
;GH_PK["mked"].ok=1;