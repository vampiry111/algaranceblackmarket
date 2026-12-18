function imxDom(){
 if(IMX.el&&IMX.el.isConnected)return IMX.el;const el=document.createElement('div');el.className='imx';el.id='imx';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','沈浸式展開');
 el.innerHTML='<div class="imx-sc"></div><div class="imx-hud"><div class="imx-tl"><span></span><b></b></div><div class="imx-pg" aria-hidden="true"><i></i><span></span></div><button type="button" class="imx-skip" data-imx="skip">跳過</button><button type="button" class="imx-x" data-imx="x">關閉 ESC</button><div class="imx-hint" aria-hidden="true">自動前進中 · 滾動或拖曳可以自己控制 · 點一下直接抵達</div><div class="imx-ld" role="status" aria-live="polite"></div></div>';
 document.body.appendChild(el);IMX.el=el;IMX.scEl=el.firstChild;
 el.addEventListener('wheel',e=>{if(!IMX.open||IMX.arr)return;e.preventDefault();IMX.p=imxCl(IMX.p+e.deltaY*.0011);if(e.deltaY<0)IMX.hold=performance.now()+1500;imxWake();},{passive:false});
 el.addEventListener('pointerdown',e=>{if(!IMX.open||IMX.arr||e.target.closest('button,a,input'))return;IMX.dr={y:e.clientY,p:IMX.p,mv:0};});
 el.addEventListener('pointermove',e=>{if(!IMX.open)return;IMX.tx=e.clientX/innerWidth*2-1;IMX.ty=e.clientY/innerHeight*2-1;const d=IMX.dr;if(d&&!IMX.arr){const k=(d.y-e.clientY)/innerHeight;d.mv=Math.max(d.mv,Math.abs(k));IMX.p=imxCl(d.p+k*1.2);IMX.hold=performance.now()+1500;}const sc=IMX.sc;if(sc&&sc.move)sc.move(e);imxWake();});
 el.addEventListener('pointerleave',()=>{if(!IMX.open)return;IMX.tx=IMX.ty=0;const sc=IMX.sc;if(sc&&sc.leave)sc.leave();imxWake();});
 el.addEventListener('pointerup',()=>{const d=IMX.dr;IMX.dr=null;if(d&&d.mv<.01&&IMX.open&&!IMX.arr)imxSkip();});
 el.addEventListener('pointercancel',()=>{IMX.dr=null;});
 el.addEventListener('click',e=>{if(!IMX.open)return;const b=e.target.closest('[data-imx]');if(b){const a=b.dataset.imx;if(a==='x')imxClose();else if(a==='skip')imxSkip(true);else if(a==='nav'&&IMX.arr&&IMX.sc&&IMX.sc.nav)IMX.sc.nav(+b.dataset.d||1);return;}const sc=IMX.sc;if(sc&&sc.click)sc.click(e);});
 document.addEventListener('keydown',e=>{if(!IMX.open)return;const k=e.key;
  if(k==='Escape'){e.preventDefault();e.stopPropagation();imxClose();return;}
  if(k==='Tab'){ const f=[...IMX.el.querySelectorAll('button,a[href],input,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const i=f.indexOf(document.activeElement);if(i<0||(e.shiftKey&&i===0)||(!e.shiftKey&&i===f.length-1)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus({preventScroll:true});}return;}
  if(!IMX.arr){if(k==='ArrowDown'||(k===' '&&!(e.target&&e.target.closest&&e.target.closest('button')))){e.preventDefault();IMX.p=imxCl(IMX.p+.08);imxWake();}else if(k==='ArrowUp'){e.preventDefault();IMX.p=imxCl(IMX.p-.08);IMX.hold=performance.now()+1500;imxWake();}}
  else if((k==='ArrowLeft'||k==='ArrowRight')&&IMX.sc&&IMX.sc.nav){e.preventDefault();IMX.sc.nav(k==='ArrowRight'?1:-1);}},true);
  
 window.addEventListener('popstate',()=>{if(IMX.backing){IMX.backing=0;if(IMX.open&&IMX.histLater){IMX.histLater=0;try{history.pushState({imx:IMX.kind},'');IMX.hist=true;}catch(e){}}return;}if(IMX.open){IMX.hist=false;imxClose(true);}});
 window.addEventListener('resize',()=>imxWake());
 document.addEventListener('visibilitychange',()=>{IMX.t=performance.now();if(!document.hidden)imxWake();});
 return el;}
function imxRect(from){ const el=IMX.el;const r=from&&from.isConnected?from.getBoundingClientRect():{top:innerHeight*.4,left:innerWidth*.4,bottom:innerHeight*.6,right:innerWidth*.6};
 el.style.setProperty('--it',Math.max(0,r.top)+'px');el.style.setProperty('--il',Math.max(0,r.left)+'px');el.style.setProperty('--ib',Math.max(0,innerHeight-r.bottom)+'px');el.style.setProperty('--ir',Math.max(0,innerWidth-r.right)+'px');}
function imxSeen(kind){ let s=false;try{s=sessionStorage.getItem('abm-imx-'+kind)==='1';sessionStorage.setItem('abm-imx-'+kind,'1');}catch(e){s=!!IMX['seen_'+kind];IMX['seen_'+kind]=1;}return s;}
function imxMount(sc,kind,idx){ IMX.sc=sc;IMX.kind=kind;IMX.idx=idx;const el=IMX.el;el.className='imx imx-'+kind;IMX.scEl.innerHTML=sc.html?sc.html(idx):'';el.querySelector('.imx-tl span').textContent=sc.k||'';el.querySelector('.imx-tl b').textContent=sc.t||'';if(sc.init)sc.init(idx);}
function imxOpen(kind,idx,from,o){ o=o||{};if(IMX.open)return false;const M=IMX_SC[kind];if(!M||typeof M.make!=='function')return false; if(IMX.fin)IMX.fin();
 const gl=M.gl!==0;if(gl){if(!imxCan(kind))return false;if(!glqAsk('imx',{id:'imx',free:()=>imxClose(),alive:()=>IMX.open}))return false;gqGuardArm('imx');}
 let sc=null;try{sc=M.make();}catch(e){console.error(e);}if(!sc){if(gl){glqDrop('imx');gqGuardPass('imx');}return false;}
 const el=imxDom();IMX.open=true;IMX.arr=false;IMX.p=IMX.ps=IMX.pv=0;IMX.hold=0;IMX.from=from||null;IMX.back=o.focus||null;IMX.mx=IMX.my=IMX.tx=IMX.ty=IMX.vx=IMX.vy=0;IMX.dr=null;IMX.rm=imxRM();IMX.dts=[];IMX.slowN=0;IMX.n=0;IMX.opens++;IMX.gw=0;IMX.wt=false;
 const sec=+sc.sec>0?+sc.sec:IMX_CFG.sec;IMX.rate=1/(imxSeen(kind)?sec*(+sc.again>0?+sc.again:IMX_CFG.again):sec);
 try{imxMount(sc,kind,idx);}catch(e){console.error(e);IMX.open=false;IMX.sc=null;IMX.scEl.innerHTML='';if(gl){glqDrop('imx');gqGuardPass('imx');}return false;}
 el.style.transition='none';imxRect(IMX.from);el.hidden=false;void el.offsetWidth;el.style.transition='';['--it','--il','--ib','--ir'].forEach(v=>el.style.setProperty(v,'0px'));
 document.documentElement.classList.add('imx-on');IMX.hist=false;IMX.histLater=0;if(!o.nohist){if(IMX.backing)IMX.histLater=1;else try{history.pushState({imx:kind},'');IMX.hist=true;}catch(e){}}
 IMX.t=performance.now();cancelAnimationFrame(IMX.raf);IMX.run=true;IMX.raf=requestAnimationFrame(imxLoop);imxStep(0);const x=el.querySelector('.imx-x');if(x)x.focus({preventScroll:true});return true;}
function imxStep(dt){  const sc=IMX.sc;if(!sc)return;
 if(!IMX.arr){const gate=sc.gate?imxCl(+sc.gate()):1;imxWaitTick(gate);if(IMX.rm&&gate>=1){IMX.p=IMX.ps=1;IMX.pv=0;}else{if(performance.now()>IMX.hold)IMX.p=Math.min(1,IMX.p+dt*IMX.rate);if(IMX.p>gate)IMX.p=gate;
   IMX.pv+=((IMX.p-IMX.ps)*IMX_CFG.k-IMX.pv*IMX_CFG.c)*dt;IMX.ps=imxCl(IMX.ps+IMX.pv*dt);if(IMX.p>=1&&IMX.ps>.997){IMX.ps=1;IMX.pv=0;}}}
 IMX.vx+=((IMX.tx-IMX.mx)*IMX_CFG.mk-IMX.vx*IMX_CFG.mc)*dt;IMX.mx+=IMX.vx*dt;IMX.vy+=((IMX.ty-IMX.my)*IMX_CFG.mk-IMX.vy*IMX_CFG.mc)*dt;IMX.my+=IMX.vy*dt;
 const el=IMX.el;el.style.setProperty('--p',IMX.ps.toFixed(4));if(sc.unit){const u=el.querySelector('.imx-pg span');const s=sc.unit(IMX.ps);if(u&&u.textContent!==s)u.textContent=s;}
 if(sc.tick)sc.tick(IMX.ps,dt);IMX.n++;
 if(IMX.ps>=1&&!IMX.arr){IMX.arr=true;el.classList.add('arrived');if(sc.arrive)sc.arrive();}}
function imxWaitTick(gate){ const now=performance.now(),at=gate<1&&IMX.p>=gate-1e-6;if(!at)IMX.gw=0;else if(!IMX.gw)IMX.gw=now;const w=!!IMX.gw&&now-IMX.gw>IMX_CFG.wait;if(w===IMX.wt)return;IMX.wt=w;const el=IMX.el;if(!el)return;el.classList.toggle('imx-wait',w);const l=el.querySelector('.imx-ld');if(l)l.textContent=w?'載入中...':'';if(w)IMX.wn++;}
function imxLoop(now){IMX.raf=0;if(!IMX.open)return;const raw=now-IMX.t;const dt=Math.min(.05,Math.max(0,raw)/1000);IMX.t=now;
  
 if(!IMX.arr&&IMX.n>12&&raw<1000&&IMX.p>.15){const a=IMX.dts;a.push(raw);if(a.length>IMX_CFG.probe)a.shift();if(a.length>=IMX_CFG.probe&&gqMed(a)>IMX_CFG.slow){IMX.slowN++;IMX.dts=[];imxSkip(true);}}
 try{imxStep(dt);}catch(e){console.error(e);imxClose();return;}
 const sc=IMX.sc;const rest=IMX.arr&&Math.abs(IMX.tx-IMX.mx)<.002&&Math.abs(IMX.vx)<.004&&Math.abs(IMX.ty-IMX.my)<.002&&Math.abs(IMX.vy)<.004&&!(sc&&sc.busy&&sc.busy());
 if(IMX.open&&!rest)IMX.raf=requestAnimationFrame(imxLoop);else IMX.run=false;}
function imxWake(){ if(IMX.open&&!IMX.raf){IMX.run=true;IMX.t=performance.now();IMX.raf=requestAnimationFrame(imxLoop);}}
function imxSkip(now){ if(!IMX.open||IMX.arr)return;IMX.p=1;IMX.hold=0;if(now){IMX.ps=1;IMX.pv=0;const sc=IMX.sc;if(!sc||!sc.gate||sc.gate()>=1)imxStep(0);}else IMX.rate=Math.max(IMX.rate,1.2);imxWake();}
function imxSet(p){ if(!IMX.open)return;IMX.p=IMX.ps=imxCl(p);IMX.pv=0;IMX.hold=1e15;if(p<1&&IMX.arr){IMX.arr=false;IMX.el.classList.remove('arrived');}imxStep(0);}
function imxSwap(idx){ if(!IMX.open||IMX.swapping)return;const M=IMX_SC[IMX.kind],old=IMX.sc,kind=IMX.kind,el=IMX.scEl;IMX.swapping=1;
 const go=()=>{IMX.swapping=0;if(!IMX.open||IMX.sc!==old)return;try{old.done&&old.done();}catch(e){console.error(e);}let sc=null;try{sc=M.make();}catch(e){console.error(e);}if(!sc){imxClose();return;}
  IMX.el.classList.remove('arrived');IMX.arr=false;imxMount(sc,kind,idx);IMX.p=1;IMX.ps=1;IMX.pv=0;IMX.hold=0;imxStep(0);if(el.animate&&!IMX.rm)el.animate([{opacity:0},{opacity:1}],{duration:260});imxWake();};
 if(el.animate&&!IMX.rm)el.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'}).onfinish=function(){this.cancel();go();};else go();}
function imxClose(nohist){ if(!IMX.open)return;IMX.open=false;cancelAnimationFrame(IMX.raf);IMX.raf=0;IMX.run=false;IMX.dr=null;IMX.swapping=0;const sc=IMX.sc,el=IMX.el,from=IMX.from&&IMX.from.isConnected?IMX.from:null,back=IMX.back&&IMX.back.isConnected?IMX.back:from,gl=!IMX_SC[IMX.kind]||IMX_SC[IMX.kind].gl!==0;
 imxRect(from);el.classList.add('closing');
 const fin=()=>{clearTimeout(IMX.finT);IMX.finT=0;IMX.fin=null;try{sc&&sc.done&&sc.done();}catch(e){console.error(e);}if(gl){glqDrop('imx');gqGuardPass('imx');}el.hidden=true;IMX.scEl.innerHTML='';el.classList.remove('arrived','closing');el.style.background='';document.documentElement.classList.remove('imx-on');IMX.sc=null;IMX.from=null;
  IMX.back=null;if(back&&back.focus)try{back.focus({preventScroll:true});}catch(e){}};
 IMX.fin=fin;if(IMX.rm)fin();else IMX.finT=setTimeout(fin,IMX_CFG.close);
 IMX.histLater=0;if(!nohist&&IMX.hist){IMX.hist=false;try{if(history.state&&history.state.imx){IMX.backing=1;history.back();}}catch(e){IMX.backing=0;}}}
function imxGlNew(cv,o){
 o=o||{};let gl=null;try{gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:o.aa!==0});}catch(e){}if(!gl)return null;
 const g={gl,cv,w:1,h:1,up:0,bytes:0,tex:[],prog:[],lost:false,dead:false};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();g.lost=true;if(o.onLost)try{o.onLost();}catch(err){console.error(err);}});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);IMX_GL.live++;IMX_GL.made++;return g;}
function imxGlProg(g,vs,fs){ const gl=g.gl;const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)&&!gl.isContextLost()){console.error(gl.getShaderInfoLog(sh));return null;}gl.attachShader(p,sh);gl.deleteShader(sh);}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()){console.error(gl.getProgramInfoLog(p));return null;}const U={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const u=gl.getActiveUniform(p,i);U[u.name.replace('[0]','')]=gl.getUniformLocation(p,u.name);}g.prog.push(p);return{p,U};}
function imxGlTex(g,src,o){ o=o||{};const gl=g.gl;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 const mip=o.mip!==0&&!o.px;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.px?gl.NEAREST:mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,o.px?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const b=(src.width||0)*(src.height||0)*4*(mip?4/3:1);g.tex.push(t);g.up++;g.bytes+=b;IMX_GL.up++;IMX_GL.bytes+=b;return t;}
function imxGlFit(g,max){ const cv=g.cv,d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,max||1.5),w=Math.max(2,Math.round(cv.clientWidth*d)),h=Math.max(2,Math.round(cv.clientHeight*d));if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;}g.w=w;g.h=h;g.gl.viewport(0,0,w,h);return g;}
function imxGlKill(g){ if(!g||g.dead)return;g.dead=true;const gl=g.gl;try{g.tex.forEach(t=>gl.deleteTexture(t));g.prog.forEach(p=>gl.deleteProgram(p));const e=gl.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){}g.tex=[];g.prog=[];IMX_GL.bytes-=g.bytes;g.bytes=0;IMX_GL.live=Math.max(0,IMX_GL.live-1);g.cv.width=g.cv.height=1;}
function imxHabList(){ return hxPubList(PUB.sp).map(x=>x.code).filter(imxHabHas);}
function imxHabCtx(code,fn){ if(podShop())return Promise.resolve().then(fn);if(!mrRoomAll())return Promise.resolve(null);return mrWith(fn,{code,kind:'hab',noTpl:true, show:1});}
function imxHabSize(){  const w=innerWidth,h=innerHeight,pw=w>760?Math.min(470,w*.46)/w:0,fit=.9*Math.min(1,w/h*(1-pw)),d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,1.5),mem=(typeof navigator!=='undefined'&&+navigator.deviceMemory)||8;return Math.round(Math.max(320,Math.min(mem<=4?IMX_HAB.maxLow:IMX_HAB.max,h*fit*d)));}
function imxHabFog(c){ try{const s=rmCanvas(4,4);const x=s.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,4,4);const d=x.getImageData(0,0,4,4).data;let r=0,g=0,b=0,a=0;for(let k=0;k<64;k+=4){const w=d[k+3]/255;r+=d[k]*w;g+=d[k+1]*w;b+=d[k+2]*w;a+=w;}if(a>0)return[r/a/255,g/a/255,b/a/255];}catch(e){}return[.03,.04,.07];}
async function imxHabRig(code,size){ return imxHabCtx(code,async()=>{const had=new Set(AM_WALLRIG.keys());const G=amGeo(size,code);const tb=amV3Base(G);if(!tb)return null;const WR=await rmWallRig(code,size,'orig');if(!WR)return null;
  let fl=null;try{const c=await amFloorCanvas(code,'orig',null,WR.W_,G);fl=c&&(c.flat||c);}catch(e){console.warn(e);}
  const W=WR.rig.W,Hh=WR.rig.H,PAD=12;const L=[];for(const q of WR.plan){const t=q.t;if(q.clip||!t||!t.d||!t.n)continue; const x0=Math.max(0,t.bb[0]-PAD),y0=Math.max(0,t.bb[1]-PAD),x1=Math.min(W,t.bb[2]+1+PAD),y1=Math.min(Hh,t.bb[3]+1+PAD);if(x1<=x0||y1<=y0)continue;
    const c=rmCanvas(x1-x0,y1-y0);c.getContext('2d').putImageData(t.d,-x0,-y0,x0,y0,x1-x0,y1-y0);const Z=amV3Zof(G,Math.min(1,q.v!=null?q.v:amFootV(q.z))); L.push({id:q.lid,z:q.z,Z,r:[x0,y0,x1,y1],c,rect:[q.rect.x,q.rect.y,q.rect.w,q.rect.h],tex:null,rot:imxHabRot(code,WR,q,tb,Z)});}
   for(const [k,v] of AM_WALLRIG)if(v===WR&&!had.has(k))AM_WALLRIG.delete(k);
  if(!L.length)return null;L.sort((a,b)=>a.z-b.z);return{code,size,W,H:Hh,tb,th:amV3Theta(tb,amV3Box(code).kst),floor:fl,L,fog:imxHabFog(L[0].c)};});}
function imxHabShaders(){ return['uniform vec4 uR,uTb,uCam,uScr;uniform vec3 uTb2,uPos,uFw,uRt,uUp;uniform vec2 uFr;uniform float uZ,uFl,uStz;out vec3 vT;out float vF;'+
 'void main(){vec2 q=vec2(gl_VertexID&1,(gl_VertexID>>1)&1);vec3 P;if(uFl>.5)P=vec3(q.x*uTb2.y,0.,q.y*uTb2.z);else{vec2 f=mix(uR.xy,uR.zw,q);float k=(uZ+uTb.y)/uTb.x;P=vec3((f.x-uTb2.x)*k+uTb2.y*.5,uTb.z-(f.y-uTb.w)*k,uZ);}'+
 'float qd=P.z+uTb.y;vT=vec3(uTb2.x*qd+uTb.x*(P.x-uTb2.y*.5),uTb.w*qd+uTb.x*(uTb.z-P.y),qd);vec3 d=vec3(P.x,P.y,P.z*uStz)-uPos;float zc=dot(d,uFw);vF=zc;'+
 'float fx=uCam.y*zc+uCam.x*dot(d,uRt),fy=uCam.z*zc-uCam.x*dot(d,uUp);gl_Position=vec4((fx-uFr.x*zc)*uScr.x+uScr.z*zc,-(fy-uFr.y*zc)*uScr.y+uScr.w*zc,0.,zc);}',
 'uniform sampler2D uT;uniform vec4 uTx;uniform vec3 uFogC;uniform vec2 uFg;uniform float uLod,uA,uFog,uMb,uFl;in vec3 vT;in float vF;out vec4 o;'+
 'void main(){vec2 uv=(vT.xy/vT.z-uTx.xy)/uTx.zw;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)discard;vec4 c;'+
 'if(uFl>.5){c=texture(uT,uv);c.rgb=mix(c.rgb,uFogC*c.a,clamp((vF-uFg.x)/9.*.85,0.,1.)*uFg.y);}'+
  
 'else{vec2 ts=uTx.zw;float lod=max(uLod,log2(max(1.,uMb*.0875*max(ts.x,ts.y))));vec2 d=(uv-.5)*uMb;c=vec4(0.);for(int i=0;i<5;i++)c+=textureLod(uT,uv-d*float(i)*.25,lod);c*=.2;vec2 e=vec2(exp2(lod)*1.5)/ts,m=smoothstep(vec2(0.),e,uv)*smoothstep(vec2(0.),e,1.-uv);c*=m.x*m.y;c.rgb=mix(c.rgb,uFogC*c.a,uFog);}o=c*uA;}'];}
function imxHabScene(){
return{k:'EXPEDITION TERMINAL',t:'探勘航站 → 降落',sec:IMX_HAB.sec,again:IMX_HAB.again,code:'',g:null,P:null,R:null,q:null,ready:false,dead:false,A0:0,mb:0,pw:-1,vw:0,fog:[.03,.04,.07],cam:null,
 unit:p=>'ALT '+String(Math.round(imxMix(12000,0,imxSm(imxSeg(p,.14,.84))))).padStart(5,'0')+' M',
 html(code){return imxHabHtml(code);},init(code){imxHabInit(this,code);},gate(){return this.ready?1:IMX_HAB.gate;},tick(p,dt){imxHabTick(this,p,dt);},busy(){return imxHabBusy(this);},done(){imxHabDone(this);},nav(d){imxHabNav(this,d);}};}
function imxHabHtml(code,nav){ const L=hxPubList(PUB.sp),i=L.findIndex(x=>x.code===code),x=L[i]||{code,name:code},no=String(i+1).padStart(2,'0'),C=String(code||'').toUpperCase(),N=nav||imxHabList(),at=N.indexOf(code);
 return`<canvas class="imx-gl"></canvas><div class="imx-vig"></div>
 <div class="imx-hb-tk" aria-hidden="true"><div class="imx-hb-a"><div class="imx-hb-k"><span>BOARDING PASS</span><span>ALGARANCE PORT → ${H(C)}</span></div><div class="imx-hb-n">${no}</div><h3>${H(x.name)}</h3>
   <dl><dt>GATE</dt><dt>CLASS</dt><dt>SEAT</dt><dd>T1-${H(C)}</dd><dd>${H(x.cat||x.zone||'EXPLORER')}</dd><dd>${String.fromCharCode(65+(Math.max(0,i)%26))}-${no}</dd></dl><div class="imx-hb-st">CLEARED</div></div>
  <div class="imx-hb-b"><div class="imx-hb-k"><span>STUB</span></div><div class="imx-hb-n">${H(code)}</div><span class="imx-hb-bc" style="background:${hxBar(gaHash(x.code||x.name))}"></span></div></div>
 <div class="imx-hb-read" aria-hidden="true">ALTITUDE<b>12000</b>DESCENDING · ${H(String(x.en||x.code||'').toUpperCase())}</div>
 <aside class="imx-hb-pn imx-arr" aria-label="${H(x.name)}"><div class="hx-r">${i>=0?hxPanel(L,i,'pub'):''}</div>${N.length>1&&at>=0?`<div class="imx-hb-nav"><button type="button" data-imx="nav" data-d="-1" aria-label="上一個棲息地">←</button><span>${at+1} / ${N.length}</span><button type="button" data-imx="nav" data-d="1" aria-label="下一個棲息地">→</button><span class="imx-hb-tip">游標帶動鏡頭與缸體</span></div>`:''}</aside>`;}
function imxHabInit(sc,code){sc.code=code;const root=IMX.scEl,$=s=>root.querySelector(s);sc.tk=$('.imx-hb-tk');sc.ta=$('.imx-hb-a');sc.sb=$('.imx-hb-b');sc.sp=$('.imx-hb-st');sc.rd=$('.imx-hb-read');sc.rb=$('.imx-hb-read b');sc.pn=$('.imx-hb-pn');HX.visited.add(code);hxFlatFill(root);
 const bail=()=>{if(sc.dead||IMX.sc!==sc)return;imxClose();hxGoPod(code);};
 const g=sc.g=imxGlNew($('canvas.imx-gl'),{onLost:()=>{if(!sc.dead&&IMX.sc===sc)imxClose();}});if(!g){setTimeout(bail,0);return;}const SH=imxHabShaders();sc.P=imxGlProg(g,SH[0],SH[1]);if(!sc.P){setTimeout(bail,0);return;}
 imxHabRig(code,imxHabSize()).then(R=>{if(sc.dead)return;if(!R){bail();return;}sc.R=R; sc.P=imxHabRotProg(g,R,'s1',sc.P);sc.fog=R.fog;IMX.el.style.background='rgb('+R.fog.map(v=>Math.round(v*255*.28)).join(',')+')';
   sc.q=[...(R.floor?[{f:1,c:R.floor}]:[]),...R.L];imxWake();},e=>{console.error(e);bail();});}
function imxHabCam(sc,p){ const R=sc.R,b=R.tb,g=sc.g,fly=imxSm(imxSeg(p,.22,.86)),set=imxSm(imxSeg(p,.74,1));const par=podLvPar(),yaw=PLV.x*par||1e-3 ;
  const cf=podLvCamOf(b,yaw,0,par,R.th);
  const stz=imxMix(7,1,set),A=imxMix(-9,b.D+3,fly)*(1-set),a=yaw*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),Zp=b.Za*stz;
 const pos=[b.dw/2+(b.D+Zp)*sa+IMX.mx*.1*(1-set),b.E-IMX.my*.05*(1-set),Zp-(b.D+Zp)*ca+A];
  const asp=g.w/g.h,wide=sc.vw>760,pw=wide?sc.pw:0,fit=imxMix(.92*Math.min(1,asp),.9*Math.min(1,asp*(1-pw)),set),sN=fit/(Math.max(R.W,R.H)/2);
 return{pos,f:cf.f,r:cf.r,u:cf.u,sF:imxMix(1,cf.s,set)*b.F,cx0:imxMix(b.ox,cf.cx0,set),cy0:imxMix(b.hz,cf.cy0,set),stz,A,set,fly,scr:[sN/asp,sN,-set*pw,wide?0:set*.42]};}
function imxHabTick(sc,p,dt){const set=imxSm(imxSeg(p,.74,1)),fin=imxSeg(p,.14,.32),fly=imxSm(imxSeg(p,.22,.86));
  
 if(sc.tkP!==p){sc.tkP=p;const s1=imxSeg(p,.02,.1),tr=imxSm(imxSeg(p,.11,.19)),fall=imxSeg(p,.19,.4),f2=fall*fall,out=imxSeg(p,.24,.35),o3=out*out*out,W=innerWidth,Hh=innerHeight;
  sc.sp.style.transform='scale('+imxMix(2.6,1,s1).toFixed(3)+')';sc.sp.style.opacity=s1.toFixed(3);
  sc.sb.style.transform='translate('+(tr*12+f2*W*.1+o3*W*.6).toFixed(1)+'px,'+(tr*5+f2*Hh*.95).toFixed(1)+'px) rotate('+(tr*8+f2*58).toFixed(1)+'deg)';
  sc.ta.style.transform='translateX('+(-o3*W*.95).toFixed(1)+'px)';sc.tk.style.display=p>.41?'none':'';
  sc.rd.style.opacity=(imxSeg(p,.3,.4)*(1-imxSeg(p,.72,.84))).toFixed(3);const alt=String(Math.round(imxMix(12000,0,fly))).padStart(5,'0');if(sc.rb.textContent!==alt)sc.rb.textContent=alt;}
 const g=sc.g;if(!g||g.lost||!sc.P)return;
  if(sc.q&&sc.q.length){const it=sc.q.shift();it.tex=imxGlTex(g,it.c);if(!it.f){amCvFree(it.c);it.c=null;}else sc.ftex=it.tex;if(!sc.q.length)sc.ready=true;}
 const R=sc.R;if(!R)return;const cw=g.cv.clientWidth,ch=g.cv.clientHeight;if(sc.vw!==cw||sc.vh!==ch||sc.pw<0){sc.vw=cw;sc.vh=ch;sc.pw=sc.pn.offsetWidth/Math.max(1,cw);imxGlFit(g);}
  
 if(dt>0&&!PLV.raf)podLvSpring(IMX.tx*set,IMX.ty*set,dt);
 const b=R.tb,C=sc.cam=imxHabCam(sc,p),gl=g.gl,U=sc.P.U,D=b.D,A=C.A,stz=C.stz;
 if(dt>0){const spd=Math.abs(A-sc.A0)/dt;sc.mb+=(imxCl(spd*.01,0,.09)-sc.mb)*.25;}sc.A0=A;const foc=Math.max(.8,D+.6*stz-A),dofK=imxMix(2.2,.35,set);
  const cs=g.cv.style;if(set>0&&!PLV.raf){cs.transformOrigin=((1+C.scr[2])*50).toFixed(2)+'% 50%';podLvShake(g.cv);sc.shk=1;}else if(sc.shk){cs.translate='';cs.rotate='';sc.shk=0;}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(sc.P.p);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.uT,0);gl.uniform3fv(U.uFogC,sc.fog);
 gl.uniform4f(U.uTb,b.F,b.D,b.E,b.hz);gl.uniform3f(U.uTb2,b.ox,b.dw,b.dd);gl.uniform1f(U.uStz,stz);gl.uniform3fv(U.uPos,C.pos);gl.uniform3fv(U.uFw,C.f);gl.uniform3fv(U.uRt,C.r);gl.uniform3fv(U.uUp,C.u);
 gl.uniform4f(U.uCam,C.sF,C.cx0,C.cy0,0);gl.uniform2f(U.uFr,R.W/2,R.H/2);gl.uniform4fv(U.uScr,C.scr);
 const fogK=.55*(1-.8*set);
  if(sc.P.ro){gl.uniform1f(U.uRo,0);gl.uniform1f(U.uFoc,foc);gl.uniform1f(U.uDk,dofK);}
 if(sc.ftex){ gl.bindTexture(gl.TEXTURE_2D,sc.ftex);gl.uniform1f(U.uFl,1);gl.uniform4f(U.uTx,0,0,R.W,R.H);gl.uniform2f(U.uFg,D-A,fogK);gl.uniform1f(U.uA,fin);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 gl.uniform1f(U.uFl,0);
 for(const l of R.L){if(!l.tex)continue;const r=l.r,k0=(l.Z+D)/b.F,X=((r[0]+r[2])/2-b.ox)*k0+b.dw/2,Y=b.E-((r[1]+r[3])/2-b.hz)*k0,Zw=l.Z*stz,Q=l.rot?imxHabRotP(l.rot,[X,Y,l.Z],stz):null,zc=Q?(Q[0]-C.pos[0])*C.f[0]+(Q[1]-C.pos[1])*C.f[1]+(Q[2]-C.pos[2])*C.f[2]:(X-C.pos[0])*C.f[0]+(Y-C.pos[1])*C.f[1]+(Zw-C.pos[2])*C.f[2];if(zc<.15)continue;
   if(l.rot)imxHabRotU(gl,U,l.rot);gl.bindTexture(gl.TEXTURE_2D,l.tex);gl.uniform4f(U.uR,r[0],r[1],r[2],r[3]);gl.uniform4f(U.uTx,r[0],r[1],r[2]-r[0],r[3]-r[1]);gl.uniform1f(U.uZ,l.Z);gl.uniform1f(U.uLod,Math.min(6,Math.abs(zc-foc)/Math.max(zc,.3)*dofK));
  gl.uniform1f(U.uA,imxCl((zc-.15)/1.1)*fin);gl.uniform1f(U.uFog,imxCl((zc-(D-A))/Math.max(stz,.01))*fogK);gl.uniform1f(U.uMb,sc.mb*Math.min((l.Z+D)/zc,3));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(l.rot)gl.uniform1f(U.uRo,0);}
 sc.n=(sc.n||0)+1;}
function imxHabBusy(sc){ if(sc.q&&sc.q.length)return true;if(PLV.raf)return false;return Math.abs(IMX.tx-PLV.x)>.002||Math.abs(PLV.vx)>.004||Math.abs(IMX.ty-PLV.y)>.002||Math.abs(PLV.vy)>.004;}
function imxHabDone(sc){sc.dead=true;if(sc.g){imxGlKill(sc.g);sc.g=null;}sc.q=null;sc.R=null;sc.ftex=null;if(!PLV.raf)PLV.x=PLV.vx=PLV.y=PLV.vy=0;}
function imxHabNav(sc,d){ const L=imxHabList();if(L.length<2)return;const i=L.indexOf(sc.code);imxSwap(L[((i<0?0:i)+d+L.length)%L.length]);}
function imxAccLampFs(){ return imxLampFs(
  
 'if(uZ<.999){vec3 kl=vec3(.165,.184,.84);float s=exp(uZ*7.2)*.011;vec2 c=fract(p/s+.5)-.5;float r=length(c),aa=fwidth(r)*1.5,dm=1.-smoothstep(.34-aa,.34+aa,r),w=1.-smoothstep(.34,.66,uZ);vec4 it=mix(vec4(kl,1.),vec4(vec3(w),w),dm);ov=it+ov*(1.-it.a);}');}
function imxLampFs(pre){
const S=typeof POD_LG_FP==='string'?POD_LG_FP:'',i=S.indexOf('float lit1('),j=i<0?-1:S.indexOf('\n',S.indexOf('vec3 litC(',i));
 const lit=i>=0&&j>i?S.slice(i,j):'float lit1(vec2 fc,vec2 L,vec2 res,float k){float r=length((fc-L)/res.y)*k;return smoothstep(.4,.1,r);}\nvec3 litC(vec2 fc,vec2 L,vec2 res){return vec3(lit1(fc,L,res,1.));}';
 const m=/mix\(m,\s*(vec3\([\d.,\s]+\))\s*\+\s*litC/.exec(S),amb=m?m[1]:'vec3(.07,.09,.13)';
 return'uniform vec2 uRes,uL;uniform float uZ,uDk,uV;out vec4 o;\n'+lit+'\n'+
 'void main(){vec2 fc=gl_FragCoord.xy,p=(fc-.5*uRes)/uRes.y;vec4 ov=vec4(0.);'+
 'if(uDk>0.){vec3 m;if(uV<.5)m='+amb+'+litC(fc,uL,uRes);else if(uV<1.5){float r=length((fc-uL)/uRes.y);m=vec3(.34)+vec3(1.,.98,.94)*(smoothstep(.36,.07,r)+.3*exp(-r*4.5));}else m=vec3(.24,.26,.32)+litC(fc,uL,uRes);'+
 'm=mix(vec3(1.),m,uDk);float g=dot(m,vec3(1./3.)),a=1.-clamp(g,0.,1.);ov=vec4(max(m-vec3(g),0.)*.22+max(m-1.,0.)*.1,a);}'+
 (pre||'')+'o=ov;}';}
function imxLampDraw(sc,g,PG,W,H,hx,hy,z,dt,v){
const gl=g.gl,U=PG.U,on=z<.999||sc.dkv>.002;if(!on&&sc.off)return false;sc.off=!on;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!on)return false;gl.useProgram(PG.p);gl.uniform2f(U.uRes,g.w,g.h);
 const tx=sc.mv?(IMX.tx*.5+.5)*W:hx,ty=sc.mv?(IMX.ty*.5+.5)*H:hy;if(sc.lx==null){sc.lx=tx;sc.ly=ty;}else if(dt>0){const a=Math.min(1,dt*9);sc.lx+=(tx-sc.lx)*a;sc.ly+=(ty-sc.ly)*a;}sc.lrest=Math.abs(tx-sc.lx)+Math.abs(ty-sc.ly)<.5;gl.uniform2f(U.uL,sc.lx/W*g.w,(1-sc.ly/H)*g.h);if(U.uZ)gl.uniform1f(U.uZ,z);gl.uniform1f(U.uDk,sc.dkv<.002?0:sc.dkv);gl.uniform1f(U.uV,v);gl.drawArrays(gl.TRIANGLES,0,3);return true;}
function imxAccScene(){
return{k:'ACCESSOIRE · ATELIER',t:'飾品 Atelier → 展示艙',sec:IMX_ACC.sec,again:IMX_ACC.again,L:[],V:[],cur:-1,rot:0,rv:0,tg:0,dr:null,stt:0,lk:false,dk:IMX_ACC.dk,dkv:IMX_ACC.dk,P:null,g:null,PG:null,key:'',vw:0,vh:0,dead:false,
 unit:p=>'DOT ×'+Math.round(Math.exp(imxSeg(p,0,.44)*7)),
 html(id){return imxAccHtml(this,id);},init(id){imxAccInit(this,id);},tick(p,dt){imxAccTick(this,p,dt);},busy(){return imxAccBusy(this);},arrive(){imxAccLock(this);},move(){this.mv=1;},leave(){this.mv=0;},nav(d){imxAccSel(this,this.tg+d);},click(e){imxAccClick(this,e);},done(){imxAccDone(this);}};}
function imxAccCss(){ if(document.getElementById('imx-ac-css'))return;const st=document.createElement('style');st.id='imx-ac-css';st.textContent=".imx.imx-acc{background:#0c0c10}\n.imx-ac-room{position:absolute;top:0;left:0;height:100%;display:block}\n.imx-ac-st{position:absolute;left:0;top:0;width:0;height:0;--B:320px;user-select:none;-webkit-user-select:none;touch-action:none}\n.imx canvas.imx-ac-lamp{pointer-events:none}\n.imx-ac-orb{position:absolute;overflow:visible;pointer-events:none;fill:none;stroke:#8f95ff;stroke-width:1;opacity:.5}\n.imx-ac-star{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2) 0 0 calc(var(--s)/-2);background:#fff;clip-path:polygon(50% 0,57% 43%,100% 50%,57% 57%,50% 100%,43% 57%,0 50%,43% 43%);animation:imxAcTw 3.4s var(--d) infinite ease-in-out;pointer-events:none}\n@keyframes imxAcTw{50%{opacity:.25;transform:scale(.6)}}\n.imx-ac-it{position:absolute;left:0;top:0;width:var(--B);height:var(--B);margin:calc(var(--B)/-2) 0 0 calc(var(--B)/-2);cursor:pointer;outline:0;will-change:transform}\n.imx-ac-it.on{cursor:default}\n.imx-ac-im{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}\n.imx-ac-im>img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}\n.imx-ac-im>.pdl{border-radius:14px}\n.imx-ac-sil{display:block;width:78%;height:78%;background:#e9ebff;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}\n.imx-ac-none{font-size:calc(var(--B)*.3);color:#8f95ff}\n.imx-ac-sh{position:absolute;left:10%;right:10%;bottom:-6%;height:12%;background:radial-gradient(closest-side,#000b,#0000);pointer-events:none}\n.imx-ac-it.b1 .imx-ac-im{filter:blur(2.5px)}.imx-ac-it.b2 .imx-ac-im{filter:blur(9px)}\n.imx-ac-af{position:absolute;pointer-events:none;z-index:8;opacity:0;transition:opacity .25s;font:700 9px var(--f-mono);letter-spacing:.22em;color:#fff}\n.imx-ac-af i{position:absolute;width:16px;height:16px;border:1.5px solid #fff;transition:transform .45s cubic-bezier(.2,.8,.2,1)}\n.imx-ac-af i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0;transform:translate(-16px,-16px)}\n.imx-ac-af i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0;transform:translate(16px,-16px)}\n.imx-ac-af i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0;transform:translate(-16px,16px)}\n.imx-ac-af i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0;transform:translate(16px,16px)}\n.imx-ac-af b{position:absolute;left:0;top:calc(100% + 8px);font-weight:700;opacity:0}\n.imx-ac-af em{position:absolute;right:0;top:calc(100% + 8px);font-style:normal;opacity:.75;white-space:nowrap}\n.imx-ac-ui{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}\n.imx-ac-ui.lk .imx-ac-af{opacity:1}.imx-ac-ui.lk .imx-ac-af i{transform:none}\n.imx-ac-ui.lk .imx-ac-af b{animation:imxAcFo .9s steps(1) forwards}\n@keyframes imxAcFo{0%,33%,66%{opacity:1}16%,50%,83%{opacity:0}100%{opacity:.75}}\n.imx-ac-ti{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;pointer-events:none;font:italic 400 clamp(52px,8vw,112px)/.95 'Bodoni Moda','Noto Serif TC',serif;color:#fff}\n.imx-ac-ti small{font:700 14px var(--f-display);letter-spacing:.5em;color:#d9dafc}\n.imx-ac-tx{position:absolute;right:max(28px,4vw);top:50%;width:min(360px,30vw);translate:0 -50%;color:#fff;font:13px/1.6 var(--f-body);display:flex;flex-direction:column;gap:10px}\n.imx.arrived .imx-ac-tx{transform:none}\n.imx-ac-no{font:700 10.5px var(--f-mono);letter-spacing:.3em;color:#a9abff}\n.imx-ac-tx h2{margin:0;font:italic 400 clamp(30px,3.4vw,46px)/1 'Bodoni Moda','Noto Serif TC',serif;overflow-wrap:anywhere}\n.imx-ac-tx h3{margin:0;font:700 17px var(--f-display);letter-spacing:.12em}.imx-ac-tx h2::before,.imx-ac-tx h3::before{content:none}\n.imx-ac-tx dl{margin:4px 0 0;display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:12px}\n.imx-ac-tx dt{font:700 10px var(--f-mono);letter-spacing:.2em;color:#a9abff;padding-top:2px}.imx-ac-tx dd{margin:0}\n.imx-ac-desc{margin:0;font-size:12.5px;color:#d9dafc;max-height:7.2em;overflow:auto}.imx-ac-pr{margin:0;font:700 14px var(--f-mono)}\n.imx-ac-pl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:12px;border-top:1px solid #fff3;border-bottom:1px solid #fff3;padding:8px 0}.imx-ac-pl[hidden]{display:none}\n.imx-ac-k{font:700 10px var(--f-mono);letter-spacing:.2em;color:#a9abff}\n.imx-ac-act,.imx-ac-nav{display:flex;flex-wrap:wrap;align-items:center;gap:10px}\n.imx-ac-tx button{font:700 11px var(--f-mono);letter-spacing:.08em;min-height:32px;cursor:pointer}\n.imx-ac-pl button,.imx-ac-nav button,.imx-ac-act .g{border:1px solid #fff;background:none;color:#fff;padding:4px 12px}\n.imx-ac-pl button:hover,.imx-ac-nav button:hover,.imx-ac-act .g:hover{background:#fff;color:#0c0c10}\n.imx-ac-nav>button{min-width:38px}\n.imx-ac-lt{display:inline-flex;align-items:center;gap:0;margin-left:auto}.imx-ac-lt[hidden]{display:none}.imx-ac-lt>span{font:700 10px var(--f-mono);letter-spacing:.2em;color:#a9abff;margin-right:8px}\n.imx-ac-lt button+button{border-left:0}.imx-ac-lt button[aria-pressed=\"true\"]{background:#fff;color:#0c0c10}\n.imx-ac-tx button:focus-visible{outline:2px solid #fff;outline-offset:3px}\n.imx-ac-hint{font:10px var(--f-mono);letter-spacing:.12em;color:#fff9}\n@media (max-width:760px){.imx-ac-tx{right:0;left:0;top:auto;bottom:0;width:auto;translate:none;padding:12px 18px 16px;max-height:44%;overflow:auto;background:linear-gradient(#0c0c1000,#0c0c10 18%);gap:6px;touch-action:pan-y}.imx-ac-hint,.imx-ac-desc{display:none}}\n@media (prefers-reduced-motion:reduce){.imx-ac-star,.imx-ac-ui.lk .imx-ac-af b{animation:none}.imx-ac-af i{transition:none}}";document.head.appendChild(st);}
function imxAccArt(x,v){ if(x.pd)return amPdCard(x.pd,v.name);const u=v.img||v.raw;if(u)return`<img src="${H(u)}" alt="" decoding="async" draggable="false">`;if(v.sil)return`<span class="imx-ac-sil" style="--m:url('${H(v.sil)}')"></span>`;return'<span class="imx-ac-none">✦</span>';}
function imxAccHtml(sc,id){const sp=PUB.sp,L=sc.L=pubAccFor(sp)||[];sc.V=L.map(x=>pubCatView('acc',x,sp));const st=[[-1.25,-2.6,34,0],[.85,-3.2,22,.6],[-.55,-3.5,16,1.1],[-1.45,-.9,18,.3],[1,-2.3,14,1.6]];
 return`<canvas class="imx-ac-room"></canvas><div class="imx-ac-st"><svg class="imx-ac-orb" aria-hidden="true"><ellipse></ellipse><ellipse stroke-dasharray="3 6"></ellipse></svg>
 ${st.map(([x,y,s,d])=>`<i class="imx-ac-star" data-x="${x}" data-y="${y}" style="--s:${s}px;--d:${d}s" aria-hidden="true"></i>`).join('')}
 ${L.map((x,j)=>`<div class="imx-ac-it" data-j="${j}" role="button" tabindex="-1" aria-label="${H(sc.V[j].name)}"><i class="imx-ac-sh"></i><span class="imx-ac-im">${imxAccArt(x,sc.V[j])}</span></div>`).join('')}
</div>
 <canvas class="imx-gl imx-ac-lamp"></canvas><div class="imx-ac-ui" aria-hidden="true"><div class="imx-ac-af"><i></i><i></i><i></i><i></i><b>● FOCUS</b><em></em></div></div><div class="imx-ac-ti" aria-hidden="true">Atelier<small>飾 品 圖 鑑</small></div><aside class="imx-ac-tx imx-arr"></aside>`;}
function imxAccInit(sc,id){imxAccCss();amPdvCss();const root=IMX.scEl,$=s=>root.querySelector(s),N=sc.L.length;let i=sc.L.findIndex(x=>String(x.id)===String(id));if(i<0)i=0;sc.rot=sc.tg=i;sc.room=$('.imx-ac-room');sc.st=$('.imx-ac-st');sc.orb=$('.imx-ac-orb');sc.its=[...root.querySelectorAll('.imx-ac-it')];sc.stars=[...root.querySelectorAll('.imx-ac-star')];sc.af=$('.imx-ac-af');sc.ui=$('.imx-ac-ui');sc.ti=$('.imx-ac-ti');sc.tx=$('.imx-ac-tx');
 if(!N){setTimeout(()=>{if(!sc.dead&&IMX.sc===sc)imxClose();},0);return;}
 const g=sc.g=imxGlNew($('canvas.imx-ac-lamp'),{aa:0,onLost:()=>{if(!sc.dead&&IMX.sc===sc)imxClose();}});if(g)sc.PG=imxGlProg(g,IMX_GL_FSQ,imxAccLampFs());if(!g||!sc.PG){setTimeout(()=>{if(!sc.dead&&IMX.sc===sc)imxClose();},0);return;}
  
 const st=root,ac=sc.ac=new AbortController(),sg={signal:ac.signal};st.addEventListener('pointerdown',e=>{if(!IMX.arr||e.button>0||e.target.closest('.pdv-cv,.pdv-msg,.imx-ac-tx,button,a'))return;sc.dr={x:e.clientX,r:sc.rot,lx:e.clientX,lt:performance.now(),mv:0,el:e.target.closest('.imx-ac-it'),id:e.pointerId};try{st.setPointerCapture(e.pointerId);}catch(_){}},sg);
 st.addEventListener('pointermove',e=>{const d=sc.dr;if(!d||d.id!==e.pointerId)return;const now=performance.now(),k=1/(sc.rx*.62);d.mv=Math.max(d.mv,Math.abs(e.clientX-d.x));if(d.mv<5)return;sc.rot=d.r-(e.clientX-d.x)*k;sc.rv=-(e.clientX-d.lx)*k/Math.max(8,now-d.lt)*1000;d.lx=e.clientX;d.lt=now;imxWake();},sg);
 const up=e=>{const d=sc.dr;if(!d||d.id!==e.pointerId)return;sc.dr=null;if(d.mv<5){if(d.el&&e.type==='pointerup')imxAccSel(sc,imxAccNear(sc,+d.el.dataset.j));return;}sc.tg=Math.round(sc.rot+imxCl(sc.rv,-6,6)*.22);imxWake();};st.addEventListener('pointerup',up,sg);st.addEventListener('pointercancel',up,sg);
  st.addEventListener('error',e=>{const im=e.target,h=im&&im.parentNode;if(im&&im.tagName==='IMG'&&h&&h.classList&&h.classList.contains('imx-ac-im'))h.innerHTML='<span class="imx-ac-none">✦</span>';},{capture:true,signal:ac.signal});
  
 sc.vis=()=>{if(sc.dead)return;if(document.hidden){if(sc.P)amPdvStop(sc.P,'');}else if(sc.lk)imxAccPlay(sc);};document.addEventListener('visibilitychange',sc.vis);
 imxAccInfo(sc);}
function imxAccNear(sc,j){ const n=sc.L.length;let d=((j-sc.tg)%n+n)%n;if(d>n/2)d-=n;return sc.tg+d;}
function imxAccSel(sc,t){ if(!IMX.arr)return;sc.tg=Math.round(t);imxWake();}
function imxAccInfo(sc){ const n=sc.L.length,i=((sc.tg%n)+n)%n;if(sc.cur===i)return;const old=sc.cur;sc.cur=i;const x=sc.L[i],v=sc.V[i],no=String(i+1).padStart(2,'0'),nn=String(n).padStart(2,'0');
 if(sc.P){const P=sc.P;sc.P=null;amPdvKill(P);if(old>=0&&sc.its[old])sc.its[old].querySelector('.imx-ac-im').innerHTML=imxAccArt(sc.L[old],sc.V[old]);}
 sc.its.forEach((b,j)=>b.classList.toggle('on',j===i));sc.af.querySelector('em').textContent='LOCK '+no+' / '+nn;
 const rows=[['部位',(x.slots||[]).map(s=>s.n||s.k||s).join('、')],['類別',x.kind],['稀有度',v.tier?v.tier.zh+' '+v.tier.en:'']].filter(r=>r[1]);const ix=pubAccFor(PUB.sp).indexOf(x);
 sc.tx.innerHTML=`<div class="imx-ac-no">No. ${no} / ${nn}${v.isNew?' · NEW':''}</div>${v.en?`<h2>${H(v.en)}</h2>`:''}<h3>${H(v.name)}</h3>${rows.length?`<dl>${rows.map(r=>`<dt>${H(r[0])}</dt><dd>${H(r[1])}</dd>`).join('')}</dl>`:''}
  ${v.desc?`<p class="imx-ac-desc">${H(v.desc)}</p>`:''}${v.price?`<p class="imx-ac-pr">${H(v.price)}</p>`:''}<div class="imx-ac-pl" hidden></div>
  <div class="imx-ac-act">${ptryAccBtn(x,true)}<button class="g mini" type="button" data-pubcat="acc|${ix}">${TERMS.detail} ↗</button></div>
  <div class="imx-ac-nav">${n>1?`<button type="button" data-imx="nav" data-d="-1" aria-label="上一件">←</button><button type="button" data-imx="nav" data-d="1" aria-label="下一件">→</button>`:''}<span class="imx-ac-lt" role="group" aria-label="燈光"><span>燈光</span><button type="button" data-imxacc="lt|1" aria-pressed="${sc.dk?'false':'true'}">開燈</button><button type="button" data-imxacc="lt|0" aria-pressed="${sc.dk?'true':'false'}">關燈</button></span></div>
  <div class="imx-ac-hint">拖曳空白處可以轉 · 放手滑到最近的一件並鎖定 · 關燈時游標是燈</div>`;imxAccPl(sc);}
function imxAccPl(sc){ const pl=sc.tx.querySelector('.imx-ac-pl'),lt=sc.tx.querySelector('.imx-ac-lt');if(!pl)return;const r=imxPdRow(sc.L[sc.cur],sc.P,'imx-ac','imxacc');pl.innerHTML=r.h;pl.hidden=!r.h;if(lt)lt.hidden=r.lt;}
function imxPdRow(x,P,cls,da){
const pd=P&&P.pd;let h='',lt=false;
 if(x&&x.pd){if(P&&P.st==='live'&&pd){const ix=amPdIx(pd.ix),a=amPdIxList(pd).filter(([k])=>k!=='light'&&ix[k]).map(([k,n])=>n);h=`<span class="${cls}-k">互動版本</span><span>${a.length?'可以：'+H(a.join(' · ')):'這一件只能看'}</span><button type="button" data-${da}="redo">重來</button>`;lt=!ix.light;}
  else{ const t=P&&P.st==='still'&&P.why?amPdvTxt(P.why):null;h=`<span class="${cls}-k">互動版本</span><span>${x.pd.mode==='layer'?'這一件先看循環':P&&P.st==='loading'?'載入中…':t?H(t[0]):'鎖定之後可以玩'}</span>${t&&t[1]?`<button type="button" data-${da}="retry">再試一次</button>`:''}`;}}
 return{h,lt};}
function imxAccPlay(sc){ const x=sc.L[sc.cur],b=sc.its[sc.cur];if(!x||!x.pd||!b||sc.dead||document.hidden)return;if(!sc.P)sc.P=amPdvNew(b.querySelector('.imx-ac-im'),x.pd,{name:sc.V[sc.cur].name,onState:()=>{if(!sc.dead)imxAccPl(sc);}});amPdvStart(sc.P);imxAccPl(sc);}
function imxAccLock(sc){ const still=IMX.arr&&!sc.dr&&Math.abs(sc.tg-sc.rot)<.012&&Math.abs(sc.rv)<.09,lk=still&&sc.stt>=IMX_ACC.lock;if(lk===sc.lk)return;sc.lk=lk;sc.ui.classList.toggle('lk',lk);if(lk){sc.rot=sc.tg;sc.rv=0;imxAccPlay(sc);}}
function imxAccClick(sc,e){const t=e.target,b=t.closest('[data-imxacc]');if(b){const a=b.dataset.imxacc.split('|');if(a[0]==='lt'){sc.dk=IMX_ACC.dk=a[1]==='1'?0:1;sc.tx.querySelectorAll('[data-imxacc^="lt|"]').forEach(q=>q.setAttribute('aria-pressed',String(q.dataset.imxacc==='lt|'+(sc.dk?'0':'1'))));imxWake();}else if(a[0]==='redo'&&sc.P)amPdvRedo(sc.P);else if(a[0]==='retry'&&sc.P)amPdvRetry(sc.P);return;}
  if(t.closest('[data-ptry-acc],[data-pubcat]'))imxClose();}
function imxAccRoom(sc,W0,H,cx0,hy,sh){ const cv=sc.room,d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,1.5),W=W0+sh,cx=cx0+sh;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv.style.width=W+'px';cv.style.left=-sh+'px';const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
 c.fillStyle='#0c0c10';c.fillRect(0,0,W,H);const ds=Math.min(1,W/H*1.05),R=.27*H*ds,dy=hy-.235*H*ds;
 let gr=c.createRadialGradient(cx,dy,R,cx,dy,R*2.2);gr.addColorStop(0,'rgba(42,47,214,.28)');gr.addColorStop(1,'rgba(42,47,214,0)');c.fillStyle=gr;c.fillRect(0,0,W,hy);
 c.save();c.beginPath();c.rect(0,0,W,hy);c.clip();c.beginPath();c.arc(cx,dy,R,0,7);c.fillStyle='#2a2fd6';c.fill();c.clip();c.fillStyle='rgba(120,128,255,.55)';const cell=H/46,r0=cell*.2;for(let y=dy-R;y<Math.min(hy,dy+R)+cell;y+=cell)for(let x=cx-R;x<cx+R+cell;x+=cell){c.beginPath();c.arc(Math.round(x/cell)*cell,Math.round(y/cell)*cell,r0,0,7);c.fill();}c.restore();
  c.fillStyle='#09090c';c.fillRect(0,hy,W,H-hy);gr=c.createRadialGradient(cx,hy+.13*H,0,cx,hy+.13*H,H*.5);gr.addColorStop(0,'rgba(42,47,214,.42)');gr.addColorStop(1,'rgba(42,47,214,0)');c.save();c.translate(0,hy);c.scale(1,.42);c.translate(0,-hy);c.fillStyle=gr;c.fillRect(0,hy,W,(H-hy)/.42);c.restore();
 for(let n=0;n<90;n++){const dd=1.1/(n+.5)-.05;if(dd<=0)break;const y=hy+dd*H;if(y>H+10)continue;const kx=(dd+.05)/2.2*H,rr=Math.max(.5,.1*kx),m0=Math.ceil((W+80)/kx);c.fillStyle='rgba(150,156,255,'+Math.min(.22,3.2/kx).toFixed(3)+')';for(let m=-m0;m<=m0;m++){c.beginPath();c.ellipse(cx+(m+.5)*kx,y,rr,rr*.42,0,0,7);c.fill();}}}
function imxAccTick(sc,p,dt){const g=sc.g;if(!g||g.lost||!sc.PG)return;const root=IMX.scEl,W=root.clientWidth,H=root.clientHeight,wide=W>760,N=sc.L.length,z=imxSeg(p,0,.44),t=imxSeg(p,.03,.3),k=imxSm(imxSeg(p,.46,.98)),set=IMX.arr?1:imxSm(imxSeg(p,.86,1));
  if(!sc.dr&&dt>0&&!sc.lk){sc.rv+=((sc.tg-sc.rot)*IMX_ACC.k-sc.rv*IMX_ACC.c)*dt;sc.rot+=sc.rv*dt;}if(dt>0){sc.dkv+=(sc.dk-sc.dkv)*Math.min(1,dt*6);if(Math.abs(sc.dk-sc.dkv)<.004)sc.dkv=sc.dk;}
 imxAccInfo(sc);const still=IMX.arr&&!sc.dr&&Math.abs(sc.tg-sc.rot)<.012&&Math.abs(sc.rv)<.09;sc.stt=still?sc.stt+dt:0;imxAccLock(sc);
  
 const B=Math.round(imxCl(Math.min(H*(wide?.46:.34),W*(wide?.32:.62)),150,460)),rx=sc.rx=Math.min(W*(wide?.27:.4),400),ry=rx*.25,sh=wide?Math.round(W*.15):0,cxF=Math.round(W/2-sh),cx=Math.round(W/2-sh*set),cy=Math.round(H/2+(wide?H*.17:-H*.04)),resz=sc.vw!==W||sc.vh!==H;
 if(resz){imxGlFit(g,1.5);sc.st.style.setProperty('--B',B+'px');imxAccRoom(sc,W,H,cxF,Math.round(cy-ry*1.3),sh);}
 if(resz||sc.cx!==cx){sc.vw=W;sc.vh=H;sc.cx=cx;sc.cy=cy;sc.st.style.transform=sc.ui.style.transform='translate('+cx+'px,'+cy+'px)';sc.room.style.transform='translateX('+(cx-cxF)+'px)';
  sc.orb.setAttribute('style',`left:${-rx*1.2}px;top:${-ry*1.4}px;width:${rx*2.4}px;height:${ry*2.8}px`);sc.stars.forEach(s=>{s.style.left=(s.dataset.x*rx).toFixed(1)+'px';s.style.top=(s.dataset.y*ry).toFixed(1)+'px';});if(resz&&sc.P&&sc.P.T&&sc.P.eng==='candy')requestAnimationFrame(()=>{if(sc.P&&sc.P.T&&sc.P.T._.fit)sc.P.T._.fit();});}
  
 const key=p.toFixed(4)+'|'+sc.rot.toFixed(4)+'|'+B+'|'+rx.toFixed(1)+(sc.lk?'L':'');if(key!==sc.key){sc.key=key;sc.ti.style.transform='scale('+imxMix(1,3.2,t*t).toFixed(3)+')';sc.ti.style.opacity=(1-t).toFixed(3);sc.st.style.opacity=sc.ui.style.opacity=imxSeg(p,.42,.6).toFixed(3);
  const E=sc.orb.children;E[0].setAttribute('cx',rx*1.2);E[0].setAttribute('cy',ry*1.4);E[0].setAttribute('rx',rx*k);E[0].setAttribute('ry',ry*k);E[1].setAttribute('cx',rx*1.2);E[1].setAttribute('cy',ry*1.4);E[1].setAttribute('rx',rx*1.16*k);E[1].setAttribute('ry',ry*1.2*k);
  const na=Math.min(N,IMX_ACC.ring), ex=na>2?imxCl(Math.log(.3)/Math.log((Math.cos(1.55*2*Math.PI/(na+1.1))+1)/2),3,26):4;sc.its.forEach((b,j)=>{let d=((j-sc.rot)%N+N)%N;if(d>N/2)d-=N;const hid=Math.abs(d)>na/2+.01;if(hid){if(b.style.display!=='none')b.style.display='none';return;}if(b.style.display)b.style.display='';
    const d2=d-(1-k)*2.4,a=(d2+.55*imxCl(d2,-1,1))*2*Math.PI/(na+1.1),dp=Math.cos(a),f=(dp+1)/2,f4=Math.pow(f,ex),s=j===sc.cur&&sc.lk?1:imxMix(.13,1,f4)*imxMix(.4,1,k),x=Math.sin(a)*rx*k,y=dp*ry*k-B*s/2-12*f4*k;
   b.style.transform='translate('+(s===1?Math.round(x):x.toFixed(1))+'px,'+(s===1?Math.round(y):y.toFixed(1))+'px) scale('+s.toFixed(4)+')'; const zi=j===sc.cur?9:dp>0?7:3,op=imxMix(.5,1,f).toFixed(2);if(b.__z!==zi){b.__z=zi;b.style.zIndex=zi;}if(b.__o!==op){b.__o=op;b.style.opacity=op;}const bl=s<.2?2:s<.6?1:0;if(b.__bl!==bl){b.__bl=bl;b.classList.toggle('b1',bl===1);b.classList.toggle('b2',bl===2);}});
  const fs=B*k+34;sc.af.style.cssText='left:'+(-fs/2).toFixed(1)+'px;top:'+(ry*k-B/2-12*k-fs/2).toFixed(1)+'px;width:'+fs.toFixed(1)+'px;height:'+fs.toFixed(1)+'px';}
  
 if(imxLampDraw(sc,g,sc.PG,W,H,cx,cy+ry-B/2-12,z,dt,IMX_ACC.lamp))sc.n=(sc.n||0)+1;}
function imxAccBusy(sc){ return!!sc.dr||Math.abs(sc.tg-sc.rot)>.002||Math.abs(sc.rv)>.004||Math.abs(sc.dk-sc.dkv)>.004||(IMX.arr&&!sc.lk)||(sc.dkv>.002&&sc.lrest===false);}
function imxAccDone(sc){sc.dead=true;if(sc.ac)sc.ac.abort();if(sc.vis)document.removeEventListener('visibilitychange',sc.vis);if(sc.P){const P=sc.P;sc.P=null;amPdvKill(P);}if(sc.g){imxGlKill(sc.g);sc.g=null;}if(sc.room)sc.room.width=sc.room.height=1;sc.dr=null;}
function imxItmFs(){
return`uniform vec2 uRes,uC;uniform float uR,uG,uYaw,uFly,uTun,uSt,uBand,uK,uHalo;uniform vec3 uC1,uC2;out vec4 o;
float h1(float n){return fract(sin(n*91.7)*43758.5453);}float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;float asp=uRes.x/uRes.y;vec3 col=vec3(.03,.03,.042);
 float y=abs(p.y)+.03,d=.42/y;vec2 g=vec2(p.x*d*1.7,d*1.3+uFly);float lx=1.-smoothstep(0.,fwidth(g.x)*1.3+.012,abs(fract(g.x+.5)-.5));float lz=1.-smoothstep(0.,fwidth(g.y)*1.3+.012,abs(fract(g.y+.5)-.5));
 float fade=smoothstep(.015,.26,abs(p.y))*exp(-d*.11);col+=vec3(.5,.46,1.)*max(lx,lz)*fade*.4*uTun;col+=vec3(.32,.28,.95)*exp(-abs(p.y)*24.)*.22*uTun;
 for(int i=0;i<6;i++){float fi=float(i);float ph=clamp((uSt-.05-fi*.055)/.46,0.,1.);if(ph<=0.||ph>=1.)continue;float dir=mod(fi,2.)<.5?1.:-1.;float w=.2+.24*h1(fi+2.);float yy=(h1(fi+7.)-.5)*.8;
  vec2 b=vec2((p.x-dir*mix(-1.,1.,ph)*(asp*.5+w))*dir,p.y-yy);float hh=.014;
  float m=step(0.,b.y)*step(b.y,hh)*step(-w*.5,b.x)*step(b.x,w*.2)+step(-hh,b.y)*step(b.y,0.)*step(-w*.26,b.x)*step(b.x,w*.5);float u=clamp(b.x/w+.5,0.,1.);
  vec3 gc=mix(mix(vec3(.24,.21,.9),vec3(.73,.66,1.),smoothstep(0.,.6,u)),vec3(1.,.62,.85),smoothstep(.55,1.,u));col=mix(col,gc,min(m,1.)*sin(ph*3.14159));}
 vec2 q=p-uC;float ay=abs(q.y);
 if(ay>uG*.5){float sg=sign(q.y);vec2 qq=vec2(q.x,q.y-sg*uG*.5);float r=length(qq)/uR;if(r<1.){vec3 n=vec3(qq/uR,sqrt(1.-r*r));float cy=cos(uYaw),sy=sin(uYaw);vec3 m=vec3(n.x*cy+n.z*sy,n.y,-n.x*sy+n.z*cy);
   float sp=smoothstep(.5,.66,n3(m*2.4+3.)),sp2=smoothstep(.58,.7,n3(m*5.2+9.));vec3 L=normalize(vec3(-.45,.55,.7));float df=max(dot(n,L),0.);
   vec3 base=mix(uC2*.5,uC1,pow(df,.75));base=mix(base,base*.64,sp*.85);base=mix(base,base*.82,sp2*.5);float rim=pow(1.-n.z,2.4);base*=mix(1.,.3,uHalo*(1.-rim));base+=rim*uC1*.45;base+=pow(max(reflect(-L,n).z,0.),36.)*.5*(1.-uHalo);
   base*=mix(.6,1.,smoothstep(0.,.07*uR,abs(qq.y)));float a=1.-smoothstep(1.-fwidth(r)*1.5,1.,r);col=mix(col,base,a);}}
 else{float wd=uR;float inb=(1.-smoothstep(wd-.006,wd,abs(q.x)))*uBand;float cell=uR*.16;float gx=1.-smoothstep(0.,.0035,abs(fract(q.x/cell+.5)-.5)*cell);float ed=1.-smoothstep(0.,.004,uG*.5-ay);
  col=mix(col,vec3(.04,.04,.055)+vec3(.72,.68,1.)*max(gx*.4,ed*.9)+uC1*.5*uK,inb);}
 col+=uC1*exp(-length(q)/max(uR,.01)*2.2)*.06*uBand;
 col+=(h3(vec3(gl_FragCoord.xy,1.))-.5)*.02;o=vec4(col,1.);}`;}
function imxItmScene(){
return{k:'ALGARANCE LAB × ITEMS',t:'CATALYST → 反應艙',sec:IMX_ITM.sec,again:IMX_ITM.again,L:[],V:[],cur:-1,yaw:.4,yv:0,K:0,kv:0,dr:null,c1:[.55,.5,1],c2:[.2,.18,.6],t1:[.55,.5,1],t2:[.2,.18,.6],hv:0,stt:0,Pon:0,P:null,g:null,PG:null,lg:null,LG:null,dk:IMX_ITM.dk,dkv:IMX_ITM.dk,vw:0,vh:0,key:'',dead:false,mv:0,
 unit:p=>'CORE '+Math.round(imxSeg(p,.02,.52)*100)+'%',
 html(id){return imxItmHtml(this,id);},init(id){imxItmInit(this,id);},tick(p,dt){imxItmTick(this,p,dt);},busy(){return imxItmBusy(this);},arrive(){this.stt=0;imxWake();},move(){this.mv=1;},leave(){this.mv=0;},nav(d){imxItmPick(this,this.cur+d);},click(e){imxItmClick(this,e);},done(){imxItmDone(this);}};}
function imxItmCss(){ if(document.getElementById('imx-it-css'))return;const st=document.createElement('style');st.id='imx-it-css';st.textContent=".imx.imx-itm{background:#08080b}\n.imx-it-ti{position:absolute;left:0;right:0;top:50%;text-align:center;font:800 clamp(56px,11.5vw,170px)/.9 'Syne','Noto Sans TC',sans-serif;margin-top:-.45em;pointer-events:none;color:#fff}\n.imx-it-ti span{display:block;will-change:transform,opacity}.imx-it-ti span+span{position:absolute;inset:0;clip-path:inset(50% 0 0 0)}.imx-it-ti span:first-child{clip-path:inset(0 0 50% 0)}\n.imx-it-core{position:absolute;left:0;top:0;width:54%;height:100%;cursor:grab;touch-action:none}.imx-it-core.dr{cursor:grabbing}\n.imx-it-pd{position:absolute;left:0;top:0}.imx-it-pd[hidden]{display:none}.imx-it-pd>.pdl{border-radius:14px}\n.imx canvas.imx-it-lamp{pointer-events:none}\n.imx-it-cap{position:absolute;left:0;top:0;translate:-50% 0;font:700 10px var(--f-mono);letter-spacing:.3em;color:#fff;white-space:nowrap;pointer-events:none}.imx.arrived .imx-it-cap{opacity:.6}\n.imx-it-tx{position:absolute;right:max(28px,5vw);top:50%;width:min(400px,34vw);translate:0 -50%;color:#fff;font:13px/1.6 var(--f-body);display:flex;flex-direction:column;gap:10px;max-height:calc(100% - 120px);overflow:auto}\n.imx.arrived .imx-it-tx{transform:none}\n.imx-it-no{font:700 10.5px var(--f-mono);letter-spacing:.3em;opacity:.7}\n.imx-it-tx h2{margin:0;font:800 clamp(26px,3.2vw,48px)/.95 'Syne','Noto Sans TC',sans-serif;text-transform:uppercase;overflow-wrap:anywhere}\n.imx-it-tx h3{margin:0;font:500 19px var(--f-display);letter-spacing:.2em}.imx-it-tx h2::before,.imx-it-tx h3::before{content:none}\n.imx-it-tx dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:12px}.imx-it-tx dt{font:700 10px var(--f-mono);letter-spacing:.2em;color:#b9b2ff;padding-top:2px}.imx-it-tx dd{margin:0}\n.imx-it-desc{margin:0;font-size:12.5px;opacity:.85;max-height:7.2em;overflow:auto}.imx-it-pr{margin:0;font:700 14px var(--f-mono)}\n.imx-it-g{display:flex;justify-content:space-between;align-items:baseline;font:700 10px var(--f-mono);letter-spacing:.2em;color:#b9b2ff}.imx-it-g b{font:800 22px 'Syne',sans-serif;letter-spacing:.1em;color:#fff}\n.imx-it-bars{display:flex;gap:3px;align-items:flex-end;height:36px}\n.imx-it-bars i{flex:1;background:#ffffff1f;height:calc(24% + var(--k)*76%);transform-origin:50% 100%}\n.imx-it-bars i.on{background:linear-gradient(#ff9ed8,#7d72ff 60%,#3d35e6);animation:imxItBar .4s cubic-bezier(.2,1.5,.4,1) both;animation-delay:calc(var(--k)*.32s)}\n@keyframes imxItBar{from{transform:scaleY(0)}}\n.imx-it-pl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:12px;border-top:1px solid #fff3;border-bottom:1px solid #fff3;padding:8px 0}.imx-it-pl[hidden]{display:none}\n.imx-it-k{font:700 10px var(--f-mono);letter-spacing:.2em;color:#b9b2ff}\n.imx-it-ls{list-style:none;margin:0;padding:0;border-top:1px solid #fff5;max-height:9.6em;overflow:auto}\n.imx-it-ls button{display:flex;width:100%;justify-content:space-between;gap:10px;border:0;border-bottom:1px solid #fff2;background:none;color:#fff;padding:7px 0;font:12px var(--f-body);letter-spacing:.1em;opacity:.55;cursor:pointer;transition:opacity .2s,padding .25s;text-align:left}\n.imx-it-ls button:hover{opacity:1;padding-left:8px}.imx-it-ls button[aria-current=\"true\"]{opacity:1;font-weight:700}\n.imx-it-act,.imx-it-nav{display:flex;flex-wrap:wrap;align-items:center;gap:10px}\n.imx-it-pl button,.imx-it-nav button,.imx-it-act .g{font:700 11px var(--f-mono);letter-spacing:.08em;min-height:32px;cursor:pointer;border:1px solid #fff;background:none;color:#fff;padding:4px 12px}\n.imx-it-pl button:hover,.imx-it-nav button:hover,.imx-it-act .g:hover{background:#fff;color:#08080b}\n.imx-it-nav>button{min-width:38px}\n.imx-it-lt{display:inline-flex;align-items:center;margin-left:auto}.imx-it-lt[hidden]{display:none}.imx-it-lt>span{font:700 10px var(--f-mono);letter-spacing:.2em;color:#b9b2ff;margin-right:8px}\n.imx-it-lt button+button{border-left:0}.imx-it-lt button[aria-pressed=\"true\"]{background:#fff;color:#08080b}\n.imx-it-tx button:focus-visible{outline:2px solid #fff;outline-offset:3px}\n.imx-it-hint{font:10px var(--f-mono);letter-spacing:.12em;color:#fff9}\n@media (max-width:760px){.imx-it-tx{right:0;left:0;top:auto;bottom:0;width:auto;translate:none;padding:12px 18px 16px;max-height:44%;background:linear-gradient(#08080b00,#08080b 18%);gap:6px;touch-action:pan-y}.imx-it-core{width:100%;height:56%}.imx-it-hint,.imx-it-desc,.imx-it-ls{display:none}}\n@media (prefers-reduced-motion:reduce){.imx-it-bars i.on{animation:none}.imx-it-ls button{transition:none}}";document.head.appendChild(st);}
function imxItmHtml(sc,id){const sp=PUB.sp,L=sc.L=(sp&&sp.items)||[];sc.V=L.map(x=>pubCatView('item',x,sp));
 return`<canvas class="imx-gl imx-it-gl"></canvas><div class="imx-it-ti" aria-hidden="true"><span>CATALYST</span><span>CATALYST</span></div><div class="imx-it-core" aria-hidden="true"></div><div class="imx-it-pd imx-arr" hidden></div><div class="imx-it-cap imx-arr" aria-hidden="true">拖曳轉動核心</div><aside class="imx-it-tx imx-arr"></aside>`;}
function imxItmInit(sc,id){imxItmCss();amPdvCss();const root=IMX.scEl,$=s=>root.querySelector(s),N=sc.L.length;let i=sc.L.findIndex(x=>String(x.id)===String(id));if(i<0)i=0;sc.ti=[...root.querySelectorAll('.imx-it-ti span')];sc.core=$('.imx-it-core');sc.host=$('.imx-it-pd');sc.cap=$('.imx-it-cap');sc.tx=$('.imx-it-tx');
 const bye=()=>setTimeout(()=>{if(!sc.dead&&IMX.sc===sc)imxClose();},0);if(!N){bye();return;}
 const g=sc.g=imxGlNew($('canvas.imx-it-gl'),{aa:0,onLost:()=>{if(!sc.dead&&IMX.sc===sc)imxClose();}});if(g)sc.PG=imxGlProg(g,IMX_GL_FSQ,imxItmFs());if(!g||!sc.PG){bye();return;}
  
 const c=sc.core,ac=sc.ac=new AbortController(),sg={signal:ac.signal};c.addEventListener('pointerdown',e=>{if(!IMX.arr||e.button>0)return;sc.dr={x:e.clientX,lt:performance.now(),id:e.pointerId};c.classList.add('dr');try{c.setPointerCapture(e.pointerId);}catch(_){}imxWake();},sg);
 c.addEventListener('pointermove',e=>{const d=sc.dr;if(!d||d.id!==e.pointerId)return;const now=performance.now(),dx=(e.clientX-d.x)/innerHeight*5;sc.yaw+=dx;sc.yv=dx/Math.max(8,now-d.lt)*1000;d.x=e.clientX;d.lt=now;imxWake();},sg);
 const up=e=>{const d=sc.dr;if(!d||d.id!==e.pointerId)return;sc.dr=null;c.classList.remove('dr');imxWake();};c.addEventListener('pointerup',up,sg);c.addEventListener('pointercancel',up,sg);
  
 sc.vis=()=>{if(sc.dead)return;if(document.hidden){if(sc.P)amPdvStop(sc.P,'');sc.Pon=0;}else if(IMX.arr){sc.stt=IMX_ITM.lock;imxWake();}};document.addEventListener('visibilitychange',sc.vis);
 imxItmPick(sc,i,1);}
function imxItmPal(s){ let h=7;for(const ch of String(s||''))h=(h*31+ch.charCodeAt(0))>>>0;const hu=((h%360)/360+.68)%1,f=(H0,S0,L0)=>{const q=L0<.5?L0*(1+S0):L0+S0-L0*S0,pp=2*L0-q,t2=t=>{t=(t+1)%1;return t<1/6?pp+(q-pp)*6*t:t<.5?q:t<2/3?pp+(q-pp)*(2/3-t)*6:pp;};return[t2(H0+1/3),t2(H0),t2(H0-1/3)];};return[f(hu,.78,.64),f((hu+.06)%1,.7,.3)];}
function imxItmColOf(v){ return v.img||v.raw||'';}
async function imxItmCol(src){ const C=IMX_ITM.col;if(C.has(src))return C.get(src);
 const pr=(async()=>{const im=await new Promise((res,rej)=>{const m=new Image();if(!/^data:/.test(src))m.crossOrigin='anonymous';m.onload=()=>res(m);m.onerror=()=>rej(new Error('load'));m.src=src;});const n=40,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,n,n);const d=x.getImageData(0,0,n,n).data;
  const P=[];for(let i=0;i<n*n;i++)if(d[i*4+3]>140)P.push([d[i*4]/255,d[i*4+1]/255,d[i*4+2]/255]);if(P.length<8)return null;let K=[0,1,2,3].map(j=>P[Math.floor((j+.5)/4*P.length)].slice());const near=q=>{let bi=0,bd=1e9;K.forEach((k,j)=>{const e=(q[0]-k[0])**2*.3+(q[1]-k[1])**2*.59+(q[2]-k[2])**2*.11;if(e<bd){bd=e;bi=j;}});return bi;};
  let cnt=[];for(let it=0;it<8;it++){const s=K.map(()=>[0,0,0,0]);P.forEach(q=>{const t=s[near(q)];t[0]+=q[0];t[1]+=q[1];t[2]+=q[2];t[3]++;});K=K.map((k,j)=>s[j][3]?[s[j][0]/s[j][3],s[j][1]/s[j][3],s[j][2]/s[j][3]]:k);cnt=s.map(t=>t[3]);}
  const hsl=([r,g,b])=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const dd=mx-mn;s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=(mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4)/6;}return[h,s,l];},rgb=(h,s,l)=>{const q=l<.5?l*(1+s):l+s-l*s,pp=2*l-q,t2=t=>{t=(t+1)%1;return t<1/6?pp+(q-pp)*6*t:t<.5?q:t<2/3?pp+(q-pp)*(2/3-t)*6:pp;};return s?[t2(h+1/3),t2(h),t2(h-1/3)]:[l,l,l];};
  const Hs=K.map(hsl),sc=Hs.map((h,j)=>cnt[j]*(.15+h[1])*(h[2]>.06&&h[2]<.97?1:.1));let a=0;sc.forEach((v,j)=>{if(v>sc[a])a=j;});let b=-1;Hs.forEach((h,j)=>{if(j!==a&&cnt[j]&&h[2]<Hs[a][2]&&(b<0||cnt[j]>cnt[b]))b=j;});
  const A=Hs[a],c1=rgb(A[0],Math.min(1,A[1]*1.35+.04),imxCl(.5+(A[2]-.5)*1.18,.55,.82)),B=b<0?[A[0],A[1],A[2]*.45]:Hs[b],c2=rgb(B[0],Math.min(1,B[1]*1.35+.04),imxCl(.5+(B[2]-.5)*1.18,.12,.38));return[c1,c2];})().catch(()=>null);C.set(src,pr);return pr;}
function imxItmPick(sc,j,first){ const n=sc.L.length,i=((j%n)+n)%n;if(i===sc.cur)return;sc.cur=i;const x=sc.L[i],v=sc.V[i];
 if(sc.P){const P=sc.P;sc.P=null;amPdvKill(P);}sc.Pon=0;sc.stt=0;sc.host.innerHTML='';sc.host.hidden=!x.pd;if(x.pd)sc.P=amPdvNew(sc.host,x.pd,{name:v.name,onState:()=>{if(!sc.dead)imxItmPl(sc);}});
 const pal=imxItmPal(v.name+'|'+(x.kind||''));sc.t1=pal[0];sc.t2=pal[1];if(first){sc.c1=pal[0].slice();sc.c2=pal[1].slice();}const src=imxItmColOf(v);
 if(src)imxItmCol(src).then(c=>{if(!c||sc.dead||sc.cur!==i)return;sc.t1=c[0];sc.t2=c[1];if(first&&!IMX.arr&&IMX.ps<.56){sc.c1=c[0].slice();sc.c2=c[1].slice();}imxWake();});
 if(!first){sc.kv+=5;sc.yv+=3.5;}imxItmInfo(sc);imxWake();}
function imxItmInfo(sc){const n=sc.L.length,i=sc.cur,x=sc.L[i],v=sc.V[i],no=String(i+1).padStart(2,'0'),nn=String(n).padStart(2,'0'),ix=i;const st=Math.max(0,Math.min(5,+v.stars||0)),on=Math.round(st/5*14);
 const rows=[['類別',x.kind],['稀有度',v.tier?v.tier.zh+' '+v.tier.en:'']].filter(r=>r[1]);
 sc.tx.innerHTML=`<div class="imx-it-no">VOL — ${no} / ${nn}${v.isNew?' · NEW':''}</div>${v.en?`<h2>${H(v.en)}</h2>`:''}<h3>${H(v.name)}</h3>${rows.length?`<dl>${rows.map(r=>`<dt>${H(r[0])}</dt><dd>${H(r[1])}</dd>`).join('')}</dl>`:''}
  ${v.desc?`<p class="imx-it-desc">${H(v.desc)}</p>`:''}${st?`<div class="imx-it-g"><span>稀有度</span><b>${'✦'.repeat(st)}</b></div><div class="imx-it-bars" aria-hidden="true">${Array.from({length:14},(_,j)=>`<i class="${j<on?'on':''}" style="--k:${(j/13).toFixed(2)}"></i>`).join('')}</div>`:''}${v.price?`<p class="imx-it-pr">${H(v.price)}</p>`:''}<div class="imx-it-pl" hidden></div>
  ${n>1?`<ul class="imx-it-ls">${sc.V.map((b,j)=>`<li><button type="button" data-imxitm="pick|${j}" aria-current="${j===i}"><span>${String(j+1).padStart(2,'0')}　${H(b.name)}</span><span>${H(b.en||'')}</span></button></li>`).join('')}</ul>`:''}
  <div class="imx-it-act"><button class="g mini" type="button" data-pubcat="item|${ix}">${TERMS.detail} ↗</button></div>
  <div class="imx-it-nav">${n>1?`<button type="button" data-imx="nav" data-d="-1" aria-label="上一件">←</button><button type="button" data-imx="nav" data-d="1" aria-label="下一件">→</button>`:''}<span class="imx-it-lt" role="group" aria-label="燈光"><span>燈光</span><button type="button" data-imxitm="lt|1" aria-pressed="${sc.dk?'false':'true'}">開燈</button><button type="button" data-imxitm="lt|0" aria-pressed="${sc.dk?'true':'false'}">關燈</button></span></div>
  <div class="imx-it-hint">拖曳球可以轉 · ←／→ 或清單換道具 · 關燈時游標是燈</div>`;imxItmPl(sc);}
function imxItmPl(sc){ const pl=sc.tx.querySelector('.imx-it-pl'),lt=sc.tx.querySelector('.imx-it-lt');if(!pl)return;const r=imxPdRow(sc.L[sc.cur],sc.P,'imx-it','imxitm');pl.innerHTML=r.h;pl.hidden=!r.h;if(lt)lt.hidden=r.lt;}
function imxItmPlay(sc){ const x=sc.L[sc.cur];if(document.hidden)return; sc.Pon=1;if(!x||!x.pd||!sc.P||sc.dead)return;amPdvStart(sc.P);imxItmPl(sc);}
function imxItmLamp(sc){ if(sc.lg)return true;const cv=document.createElement('canvas');cv.className='imx-gl imx-it-lamp';sc.host.after(cv);const g=imxGlNew(cv,{aa:0,onLost:()=>{if(!sc.dead){sc.dk=sc.dkv=0;imxWake();}}});const PG=g&&imxGlProg(g,IMX_GL_FSQ,imxLampFs(''));
 if(!g||!PG){if(g)imxGlKill(g);cv.remove();sc.dk=sc.dkv=IMX_ITM.dk=0;const lt=sc.tx.querySelector('.imx-it-lt');if(lt)lt.remove();return false;}sc.lg=g;sc.LG=PG;imxGlFit(g,1.5);return true;}
function imxItmClick(sc,e){const t=e.target,b=t.closest('[data-imxitm]');if(b){const a=b.dataset.imxitm.split('|');if(a[0]==='pick')imxItmPick(sc,+a[1]);else if(a[0]==='lt'){const dk=a[1]==='1'?0:1;if(dk&&!imxItmLamp(sc))return;sc.dk=IMX_ITM.dk=dk;sc.tx.querySelectorAll('[data-imxitm^="lt|"]').forEach(q=>q.setAttribute('aria-pressed',String(q.dataset.imxitm==='lt|'+(sc.dk?'0':'1'))));imxWake();}else if(a[0]==='redo'&&sc.P)amPdvRedo(sc.P);else if(a[0]==='retry'&&sc.P)amPdvRetry(sc.P);return;}
  if(t.closest('[data-pubcat]'))imxClose();}
function imxItmTick(sc,p,dt){const g=sc.g;if(!g||g.lost||!sc.PG)return;const root=IMX.scEl,W=root.clientWidth,H=root.clientHeight,wide=W>760,x=sc.L[sc.cur];
 if(sc.dk&&!sc.lg&&!imxItmLamp(sc))sc.dk=0;
 if(dt>0){if(!sc.dr){sc.yaw+=sc.yv*dt;sc.yv*=Math.exp(-dt*2.4);if(Math.abs(sc.yv)<.01)sc.yv=0;}sc.kv+=(-sc.K*110-sc.kv*9)*dt;sc.K+=sc.kv*dt;if(Math.abs(sc.K)<.003&&Math.abs(sc.kv)<.02)sc.K=sc.kv=0;
  const f=Math.min(1,dt*5);for(let j=0;j<3;j++){sc.c1[j]+=(sc.t1[j]-sc.c1[j])*f;sc.c2[j]+=(sc.t2[j]-sc.c2[j])*f;}const ht=x&&x.pd&&IMX.arr?1:0;sc.hv+=(ht-sc.hv)*Math.min(1,dt*6);if(Math.abs(ht-sc.hv)<.004)sc.hv=ht;
  sc.dkv+=(sc.dk-sc.dkv)*Math.min(1,dt*6);if(Math.abs(sc.dk-sc.dkv)<.004)sc.dkv=sc.dk;if(IMX.arr&&!sc.dr)sc.stt+=dt;}
 if(IMX.arr&&!sc.Pon&&sc.stt>=IMX_ITM.lock)imxItmPlay(sc);
  
 const Rp=Math.round(Math.min(H*.27,wide?W*.2:W*.36)),cxp=Math.round(wide?W*.27:W/2),cyp=Math.round(wide?H/2:H*.3),B=Math.round(imxCl(Rp*1.5,150,460)),resz=sc.vw!==W||sc.vh!==H;
 if(resz){sc.vw=W;sc.vh=H;imxGlFit(g,1.5);if(sc.lg)imxGlFit(sc.lg,1.5);sc.host.style.cssText='left:'+(cxp-B/2)+'px;top:'+(cyp-B/2)+'px;width:'+B+'px;height:'+B+'px';sc.cap.style.left=cxp+'px';sc.cap.style.top=(cyp+Math.round(Math.max(Rp,B/2))+18)+'px';if(sc.P&&sc.P.T&&sc.P.eng==='candy')requestAnimationFrame(()=>{if(sc.P&&sc.P.T&&sc.P.T._.fit)sc.P.T._.fit();});}
  const t=imxSm(imxSeg(p,.02,.32)),key=t.toFixed(4);if(key!==sc.key){sc.key=key;sc.ti[0].style.transform='translateY('+(-t*46).toFixed(2)+'vh)';sc.ti[1].style.transform='translateY('+(t*46).toFixed(2)+'vh)';sc.ti[0].style.opacity=sc.ti[1].style.opacity=(1-imxSeg(p,.16,.32)).toFixed(3);}
  let cx=0,cy=0,R,G,band;
 if(p<.56){const e=Math.pow(imxSm(imxSeg(p,.08,.54)),1.6);R=imxMix(.3,2.6,e);G=imxMix(0,.075,imxSm(imxSeg(p,.01,.09)))+e*3;band=1-imxSeg(p,.2,.42);}
 else{const e=imxSm(imxSeg(p,.6,.97));cx=(cxp-W/2)/H;cy=(H/2-cyp)/H;R=Rp/H*e*(1+sc.K*.12);G=.02*e;band=e;}
 const gl=g.gl,U=sc.PG.U;gl.useProgram(sc.PG.p);gl.uniform2f(U.uRes,g.w,g.h);gl.uniform2f(U.uC,cx-IMX.mx*.012,cy+IMX.my*.008);gl.uniform1f(U.uR,Math.max(R,.0001));gl.uniform1f(U.uG,G);gl.uniform1f(U.uYaw,sc.yaw+p*2.2+IMX.mx*.25);gl.uniform1f(U.uFly,11*imxSm(imxSeg(p,.08,.96)));
 gl.uniform1f(U.uTun,imxSeg(p,.12,.4)*(1-.5*imxSeg(p,.8,1)));gl.uniform1f(U.uSt,p);gl.uniform1f(U.uBand,band);gl.uniform1f(U.uK,Math.abs(sc.K));gl.uniform1f(U.uHalo,sc.hv);gl.uniform3fv(U.uC1,sc.c1);gl.uniform3fv(U.uC2,sc.c2);gl.drawArrays(gl.TRIANGLES,0,3);sc.n=(sc.n||0)+1;
  if(sc.lg&&!sc.lg.lost)imxLampDraw(sc,sc.lg,sc.LG,W,H,cxp,cyp,1,dt,IMX_ACC.lamp);}
function imxItmBusy(sc){ const d=Math.abs(sc.t1[0]-sc.c1[0])+Math.abs(sc.t1[1]-sc.c1[1])+Math.abs(sc.t1[2]-sc.c1[2])+Math.abs(sc.t2[0]-sc.c2[0])+Math.abs(sc.t2[1]-sc.c2[1])+Math.abs(sc.t2[2]-sc.c2[2]),x=sc.L[sc.cur],ht=x&&x.pd&&IMX.arr?1:0;
 return!!sc.dr||Math.abs(sc.yv)>.01||Math.abs(sc.K)>.003||Math.abs(sc.kv)>.02||d>.01||sc.hv!==ht||Math.abs(sc.dk-sc.dkv)>.004||(IMX.arr&&!sc.Pon&&!document.hidden)||(!!sc.lg&&sc.dkv>.002&&sc.lrest===false);}
function imxItmDone(sc){sc.dead=true;if(sc.ac)sc.ac.abort();if(sc.vis)document.removeEventListener('visibilitychange',sc.vis);if(sc.P){const P=sc.P;sc.P=null;amPdvKill(P);}if(sc.lg){imxGlKill(sc.lg);sc.lg=null;}if(sc.g){imxGlKill(sc.g);sc.g=null;}sc.dr=null;}
function imxIndAst(){ return[[IMX_IND.av,'imx/book.mp4'],[IMX_IND.ae,'imx/book-end.jpg']];}
function imxIndSrc(){ if(IMX_IND.src)return IMX_IND.src;const A=imxIndAst();
 return typeof window!=='undefined'&&window.GL_STATIC?{v:A[0][1],e:A[1][1]}:{v:'/_blob/'+A[0][0],e:'/_blob/'+A[1][0]};}
function imxIndBlob(){ if(IMX_IND.blob)return IMX_IND.blob;const u=imxIndSrc().v;
 return IMX_IND.blob=fetch(u).then(r=>{if(!r.ok)throw new Error('圖鑑影片 '+r.status);return r.blob();}).then(b=>URL.createObjectURL(/^video\//.test(b.type)?b:new Blob([b],{type:'video/mp4'}))).catch(e=>{IMX_IND.blob=null;throw e;});}
function imxIndWide(){ const g=gqGpu();return innerWidth>760&&g.gl2&&!g.soft&&!imxRM();}
function imxIndWarm(){ if(imxIndWide()&&!IMX_IND.direct)imxIndBlob().catch(()=>{});}
function imxIndScene(){
return{k:'ALGARANCE FIELD GUIDE',t:'個體圖鑑 · 翻開',sec:IMX_IND.sec,again:IMX_IND.again,L:[],i:0,tab:'基本',mode:'',rdy:false,still:false,v:null,box:null,b2:null,g:null,PG:null,T:null,turn:null,vw:0,vh:0,vl:0,vp:0,vs:0,vt:0,vtry:0,dead:false,n:0,
 unit:p=>'PAGE '+String(Math.round(imxSeg(p,.1,.82)*3)).padStart(2,'0')+' / 03',
 html(id){return imxIndHtml(this,id);},init(id){imxIndInit(this,id);},gate(){return this.rdy?1:0;},tick(p,dt){imxIndTick(this,p,dt);},busy(){return!!this.turn;},move(e){imxIndMove(this,e);},nav(d){imxIndPick(this,this.i+d);},click(e){imxIndClick(this,e);},done(){imxIndDone(this);}};}
function imxIndCss(){ if(document.getElementById('imx-in-css'))return;const st=document.createElement('style');st.id='imx-in-css';
 const M='linear-gradient(90deg,#0000,#000 5%,#000 95%,#0000)',N='linear-gradient(#0000,#000 5%,#000 95%,#0000)',ink='#121211',mut='#6f6e68',se="'Noto Serif TC','Songti TC',serif",ty="'Special Elite','Courier Prime',monospace";
 st.textContent=`.imx.imx-ind{background:var(--desk,#cbc9c2)}
.imx-in-box{position:absolute;left:50%;top:50%;translate:-50% -50%;width:calc(min(1120px,92vw,82vh*1.70732)*1.142857);aspect-ratio:16/10;pointer-events:none;opacity:0}
.imx-in-box.on{opacity:1}.imx-in-box.mx{-webkit-mask-image:${M};mask-image:${M}}.imx-in-box.my{-webkit-mask-image:${N};mask-image:${N}}
.imx-in-box.mx.my{-webkit-mask-image:${M},${N};-webkit-mask-composite:source-in;mask-image:${M},${N};mask-composite:intersect}
.imx-in-box video,.imx-in-box img{position:absolute;inset:0;width:100%;height:100%;display:block}
.imx-in-box img{opacity:0;transition:opacity .3s}.imx.arrived .imx-in-box img,.imx-in-box.still img{opacity:1}
.imx-in-b2{position:absolute;left:50%;top:50%;width:min(1120px,92vw,calc(82vh*1.70732));aspect-ratio:1120/656;translate:-50% -50%;opacity:0;font:10px/1.5 var(--f-mono);color:${ink};text-align:left}
.imx:not(.arrived) .imx-in-b2{pointer-events:none}
.imx-in-pg{position:absolute;top:0;bottom:0;width:50%}.imx-in-pg.l{left:0}.imx-in-pg.r{right:0}
.imx-in-pg>div{transition:opacity .16s}.imx-in-b2.swap .imx-in-pg>div{opacity:0}
.imx-in-b2.flat .imx-in-pg{background:#f6f5f1;border:1px solid #bdbbb3;box-sizing:border-box}
.imx-in-pl,.imx-in-dt{position:absolute}.imx-in-pl{inset:0}
.imx-in-top{position:absolute;left:7%;right:9%;top:6%;height:5.1%;box-sizing:border-box;display:flex;justify-content:space-between;align-items:flex-end;font-size:.9em;letter-spacing:.24em;border-bottom:1px solid ${ink};padding-bottom:.6em}
.imx-in-top b{font-size:2.9em;letter-spacing:0;line-height:1}
.imx-in-win{position:absolute;left:6.96%;width:84.1%;top:12.96%;height:71.2%;overflow:hidden;background:#3d4245}
.imx-in-b2.video .imx-in-win{background:none}
.imx-in-win::before{content:'';position:absolute;inset:0;background:linear-gradient(#fff1 1px,#0000 1px) 0 0/100% 2.4em,linear-gradient(90deg,#fff1 1px,#0000 1px) 0 0/2.4em 100%}
.imx-in-art{position:absolute;inset:7%;display:flex;align-items:center;justify-content:center}
.imx-in-art img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 .6em 1.4em #0007)}
.imx-in-art .sil{width:100%;height:100%;background:#e9e8e4;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
.imx-in-art .blk{width:58%;aspect-ratio:1;border-radius:50%;position:relative;overflow:hidden}.imx-in-art .blk i{position:absolute;left:22%;top:22%;width:34%;height:34%;border-radius:50%}
.imx-in-win.mono .imx-in-art{filter:grayscale(1) contrast(1.4) brightness(1.15)}
.imx-in-scan{position:absolute;left:0;right:0;height:22%;top:-30%;background:linear-gradient(#0000,#9fd0ff55 80%,#fff);pointer-events:none}
.imx.arrived .imx-in-scan{animation:imxInScan 1.5s .2s ease-in-out both}@keyframes imxInScan{from{top:-30%}to{top:110%}}
.imx-in-cm{position:absolute;left:.8em;top:.8em;width:1.4em;height:1.4em;border:1px solid #fff;border-right:0;border-bottom:0}.imx-in-cm+.imx-in-cm{left:auto;right:.8em;rotate:90deg}
.imx-in-tag{position:absolute;left:1em;bottom:.8em;color:#fff;font-size:.9em;letter-spacing:.2em}
.imx-in-mode{position:absolute;right:.8em;bottom:.8em;display:flex;gap:.4em}
.imx-in-mode button{border:1px solid #fff;background:none;color:#fff;font:inherit;font-size:.9em;padding:.2em .7em;letter-spacing:.1em;cursor:pointer}.imx-in-mode button[aria-pressed=true]{background:#fff;color:#3d4245}
.imx-in-bot{position:absolute;left:7%;right:9%;top:86%;bottom:6%;display:flex;gap:1.2em;align-items:flex-end;justify-content:space-between}
.imx-in-lb{background:#fff;border:1px solid ${ink};padding:.5em .8em;font-size:.9em;line-height:1.4;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.imx-in-lb b{font-family:${ty};font-size:1.2em;display:block;font-weight:400}
.imx-in-sw{display:flex;gap:.4em}.imx-in-sw i{width:2.2em;height:2.2em;border:1px solid ${ink}}
.imx-in-bar{flex:none;height:2.2em;width:8.6em;background:repeating-linear-gradient(90deg,${ink} 0 1px,#0000 1px 3px,${ink} 3px 5px,#0000 5px 6px,${ink} 6px 7px,#0000 7px 10px)}
.imx-in-tape{position:absolute;left:3%;top:19.5%;rotate:-4deg;z-index:2;font:1.2em ${ty};background:#e9dfc8;padding:.3em 1.2em;max-width:40%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;clip-path:polygon(0 0,97% 0,100% 30%,98% 60%,100% 100%,3% 100%,0 70%,2% 35%)}
.imx-in-b2.video .imx-in-tape{background:none;clip-path:none;left:7.3%;top:20.1%;width:13.4%;max-width:none;padding:0;text-align:center;rotate:-2.6deg;font-size:1em}
.imx-in-dt{inset:6% 7% 6% 9%;display:flex;flex-direction:column;min-height:0}
.imx-in-dt h2{font:700 3em/1.2 ${se};margin:0;padding:0;border:0;display:flex;align-items:baseline;gap:.35em;flex-wrap:wrap;color:${ink};letter-spacing:0}.imx-in-dt h2::before{content:none;display:none}
.imx-in-dt h2 small{font:400 .37em var(--f-mono);letter-spacing:.12em;color:${mut}}
.imx-in-ph{font:1.5em/1.45 ${se};margin:.4em 0 0}.imx-in-ph em{display:block;font:italic 500 .87em 'Bodoni Moda',${se};color:${mut}}
.imx-in-tabs{display:flex;gap:.4em;margin:1.4em 0 0;border-bottom:1px solid ${ink}}
.imx-in-tabs button{border:1px solid ${ink};border-bottom:0;background:#e6e4dd;color:${ink};padding:.4em 1.2em;font:inherit;font-size:1.1em;letter-spacing:.14em;translate:0 1px;cursor:pointer}.imx-in-tabs button[aria-selected=true]{background:${ink};color:#fff}
.imx-in-body{flex:1;min-height:0;overflow:auto;padding-top:1.1em;position:relative;font-size:1.1em;touch-action:pan-y}
.imx-in-body.flip{animation:imxInFlip .45s cubic-bezier(.2,.8,.2,1)}@keyframes imxInFlip{from{opacity:0;transform:perspective(60em) rotateX(-18deg)}to{opacity:1;transform:none}}
.imx-in-body{transform-origin:50% 0}.imx-in-body p{margin:0 0 .9em;font-family:${se};font-size:1.1em;line-height:1.6;white-space:pre-wrap}
.imx-in-kv{display:grid;grid-template-columns:auto 1fr;gap:.45em 1.45em;margin:0}.imx-in-kv dt{color:${mut};letter-spacing:.14em;font-size:.91em;white-space:nowrap}.imx-in-kv dd{margin:0;border-bottom:1px dotted #c9c7c0;overflow-wrap:anywhere}
.imx-in-pal{display:flex;flex-wrap:wrap;gap:.5em 1.1em;margin-top:1em;font-size:.91em}.imx-in-pal span{display:flex;align-items:center;gap:.4em}.imx-in-pal i{width:1.2em;height:1.2em;border:1px solid ${ink}}
.imx-in-foot{display:flex;justify-content:space-between;align-items:center;gap:.8em;border-top:1px solid ${ink};padding-top:1em;margin-top:1em;flex-wrap:wrap}
.imx-in-nav{display:flex;gap:.8em;align-items:center;font-size:1.1em;white-space:nowrap}.imx-in-nav button{border:1px solid ${ink};background:none;color:${ink};width:3.1em;height:2.7em;min-width:30px;min-height:28px;font:inherit;cursor:pointer}.imx-in-nav button:hover{background:${ink};color:#fff}
.imx-in-act{display:flex;gap:.6em;align-items:center;flex-wrap:wrap;justify-content:flex-end}.imx-in-pr{font-weight:700;font-size:1.1em;white-space:nowrap}
.imx-in-stamp{position:absolute;right:1%;top:5.4em;font:1.3em ${ty};color:#1c22c9;border:2px solid;padding:.15em .8em;letter-spacing:.14em;rotate:-9deg;opacity:0;mix-blend-mode:multiply;pointer-events:none}
.imx.arrived .imx-in-stamp{animation:imxInStamp .35s .9s cubic-bezier(.3,1.6,.5,1) both}@keyframes imxInStamp{from{opacity:0;scale:2.2}to{opacity:.85;scale:1}}
.imx-in-edge{position:absolute;left:100%;top:0;bottom:0;width:4%}
.imx-in-edge button{position:absolute;left:10%;width:66%;writing-mode:vertical-rl;border:0;background:none;color:${ink};font:inherit;font-size:.9em;letter-spacing:.2em;cursor:pointer;overflow:hidden;white-space:nowrap;padding:0;display:flex;align-items:center;justify-content:center}
.imx-in-edge button:nth-child(1){top:10.1%;height:14%;color:#fff;cursor:default}.imx-in-edge button:nth-child(2){top:25.5%;height:11.2%}.imx-in-edge button:nth-child(3){top:37%;height:8%}
.imx-in-edge button:focus-visible,.imx-in-b2 button:focus-visible{outline:2px solid #1c22c9;outline-offset:2px}
.imx-in-b2:not(.video) .imx-in-edge button{left:0;width:80%;border:1px solid ${ink};border-left:0;background:#9fb8aa}.imx-in-b2:not(.video) .imx-in-edge button:nth-child(1){background:${ink}}.imx-in-b2:not(.video) .imx-in-edge button:nth-child(3){background:#b9c0c6}
.imx-in-rings{position:absolute;left:50%;top:0;bottom:0;width:6em;margin-left:-3em;pointer-events:none}.imx-in-rings svg{position:absolute;left:0;width:6em;height:3em;margin-top:-1.5em;overflow:visible}
.imx-in-b2.video .imx-in-rings{display:none}
@media (max-width:760px){.imx-in-b2{width:92vw;height:86vh;aspect-ratio:auto}.imx-in-pg.l,.imx-in-pg.r{width:100%}.imx-in-pg.l{bottom:52%}.imx-in-pg.r{top:48%}.imx-in-rings,.imx-in-edge{display:none}.imx-in-dt h2{font-size:2.2em}.imx-in-ph{font-size:1.2em}}
@media (prefers-reduced-motion:reduce){.imx-in-scan,.imx-in-body.flip{animation:none!important}.imx.arrived .imx-in-stamp{animation:none;opacity:.85}}
.imx-in-film{position:absolute;inset:0;overflow:hidden;--fx:0;--fy:0}
.imx-in-film i{position:absolute;display:block}
.imx-in-film .gl{inset:0;background:linear-gradient(152deg,#ffffff2b,#fff0 38%,#fff0 66%,#0a141c38)}
.imx-in-film .gl::after{content:'';position:absolute;left:-20%;right:-20%;top:-20%;bottom:-20%;background:linear-gradient(90deg,#fff0 55.5%,#eaf5ff4d 55.7%,#eaf5ff33 70%,#fff0 70.2%,#fff0 71.6%,#eaf5ff3d 71.8%,#eaf5ff1f 84%,#fff0 84.2%);-webkit-mask:linear-gradient(#000,#000 30%,#0005 78%,#0000);mask:linear-gradient(#000,#000 30%,#0005 78%,#0000);transform:translate(calc(var(--fx)*-5%),calc(var(--fy)*-3%)) rotate(11deg)}
.imx-in-film .ho{inset:0;background:linear-gradient(100deg,#bfe9ee,#f1e6b8 17%,#e9b3cf 34%,#c3bbea 50%,#bfe9ee 67%,#c4ead0 84%,#bfe9ee) calc(50% + var(--fx)*38%) 0/260% 100%;-webkit-mask:var(--r) 50% 50%/90% auto no-repeat;mask:var(--r) 50% 50%/90% auto no-repeat;opacity:.78}
.imx-in-film .sh{left:-20%;right:-20%;top:-35%;bottom:-35%;background:linear-gradient(90deg,#fff0 36.6%,#ffffffe6 37.1%,#ffffffa3 38.3%,#ffffff4f 40.6%,#c9f0ff29 44%,#ffc4e614 47.5%,#fff0 51%);-webkit-mask:radial-gradient(ellipse 60% 44% at 44% 50%,#000 50%,#0000);mask:radial-gradient(ellipse 60% 44% at 44% 50%,#000 50%,#0000);transform:translate(calc(var(--fx)*7%),calc(var(--fy)*5%)) rotate(15deg);will-change:transform}
.imx-in-win.mono .imx-in-film .ho{opacity:.6}
@media (max-width:760px){.imx-in-film .ho{-webkit-mask-position:50% 50%;mask-position:50% 50%}}`;document.head.appendChild(st);}
function imxIndList(id){ const A=PUB.inds||[],q=String(PUB.q||'').trim().toLowerCase();let L=A.filter(x=>(PUB.st==='mine'?!!okMineInd(x.id):PUB.st==='all'||x.status!=='sold')&&(!q||[x.id,x.nick,x.traits,x.zh,x.rare].join(' ').toLowerCase().includes(q)));
 try{L=L.filter(pubCatMatch);}catch(e){}L=[...L.filter(x=>x.status!=='sold'),...L.filter(x=>x.status==='sold')]; return L.some(x=>x.id===id)?L:A.slice();}
function imxIndHtml(sc,id){sc.L=imxIndList(id);let i=sc.L.findIndex(x=>x.id===id);sc.i=i<0?0:i;const x=sc.L[sc.i];
 const rings=[14,38,62,86].map(y=>`<svg viewBox="0 0 60 30" style="top:${y}%"><defs><linearGradient id="imx-in-mt${y}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbf9"/><stop offset=".3" stop-color="#c2c3c1"/><stop offset=".58" stop-color="#6e7071"/><stop offset=".82" stop-color="#a5a6a4"/><stop offset="1" stop-color="#dededc"/></linearGradient></defs><ellipse cx="8" cy="15" rx="5.2" ry="6.6" fill="#26282a"/><ellipse cx="52" cy="15" rx="5.2" ry="6.6" fill="#26282a"/><rect x="8" y="16" width="46" height="8" rx="4" fill="#000" opacity=".16"/><rect x="6" y="10" width="48" height="9.5" rx="4.75" fill="url(#imx-in-mt${y})"/><rect x="11" y="11.6" width="38" height="1.5" rx=".75" fill="#fff" opacity=".9"/></svg>`).join('');
 return`<div class="imx-in-box" aria-hidden="true"></div><canvas class="imx-gl imx-in-gl" aria-hidden="true"></canvas><div class="imx-in-b2"><div class="imx-in-pg l"><div>${x?imxIndPlate(sc,x):''}</div></div><div class="imx-in-pg r"><div>${x?imxIndData(sc,x):''}</div></div><div class="imx-in-rings" aria-hidden="true">${rings}</div><div class="imx-in-edge imx-arr">${imxIndEdge(sc)}</div></div>`;}
function imxIndPlate(sc,x){ const sp=PUB.sp||{},ps=sp.palSlots||[],pal=x.pal||null,mask=x.sil||(sp.decor&&sp.decor.mask)||'',img=(x.imgs&&x.imgs[0])||x.img||'';
 const c=k=>pal&&pal[(ps[k]||{}).k],c0=c(0)||'#55695f',c1=c(4)||c(0)||'#74684f',c2=c(6)||c(1)||'#e9e8e4';
 const art=img?`<img src="${H(img)}" alt="${H(x.nick||x.id)} 的圖片" draggable="false">`:mask?`<span class="sil" style="--m:url('${H(mask)}')"></span>`:`<span class="blk" style="background:linear-gradient(135deg,${H(c0)},${H(c1)})"><i style="background:${H(c2)}"></i></span>`;
 

 let film='';if(img){ const id=String(x.id||'').replace(/[^\w\-. ]/g,''),enc=s=>`url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
  
 let mk='';for(const [px,sx] of [[52,-1],[348,1]])for(const [py,sy] of [[70,-1],[330,1]])mk+=`<path d="M${px+sx*7} ${py}H${px+sx*30}M${px} ${py+sy*7}V${py+sy*30}"/>`;
 let tk='';for(let t=0;t<=20;t++){const v=52+t*14.8;tk+=`<path d="M${v.toFixed(1)} 392v${t%5?-5:-10}"/>`;}
 const r=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><g fill="none" stroke="#fff"><g stroke-width="1.1"><path d="M0 200H176M224 200H400M200 0V176M200 224V400"/><rect x="52" y="70" width="296" height="260"/>${tk}</g><rect x="76" y="96" width="248" height="208" stroke-width="1.2" stroke-dasharray="5 5"/><rect x="84" y="112" width="232" height="176" stroke-width="2.6" transform="rotate(-9 200 200)"/><g stroke-width="3.4">${mk}</g><circle cx="200" cy="200" r="11" stroke-width="1.8"/><path d="M168 200H190M210 200H232M200 168V190M200 210V232" stroke-width="2.2"/><rect x="214" y="160" width="50" height="17" stroke-width="1.5"/></g><g fill="#fff" font-family="monospace"><text x="221" y="173" font-size="12" font-weight="700" letter-spacing="2">LOCK</text><text x="52" y="62" font-size="9" letter-spacing="1.4">TARGET  ${id}</text><text x="348" y="345" font-size="7" letter-spacing="1.2" text-anchor="end">ALGARANCE FIELD GUIDE · ${id}</text></g></svg>`;
 film=`<div class="imx-in-film" aria-hidden="true" style="--r:${enc(r)}"><i class="gl"></i><i class="ho"></i><i class="sh"></i></div>`;}
 return`<div class="imx-in-pl">${x.variant?`<div class="imx-in-tape">${H(x.variant)}</div>`:''}<div class="imx-in-top"><span>PLATE · 標本圖版<br>ALGARANCE FIELD GUIDE</span><b>${H(String(x.id).split('-')[0].slice(0,3))}</b></div>
  <div class="imx-in-win"><i class="imx-in-cm"></i><i class="imx-in-cm"></i><div class="imx-in-art">${art}</div>${film}<div class="imx-in-scan"></div><span class="imx-in-tag">LIVE · ${H(x.id)}</span>${img?`<div class="imx-in-mode" role="group" aria-label="圖版的顯示"><button type="button" data-imxind="mode|c" aria-pressed="true">原色</button><button type="button" data-imxind="mode|m" aria-pressed="false">線稿</button></div>`:''}</div>
  <div class="imx-in-bot"><div class="imx-in-lb"><b>No. ${H(x.id)}</b>${H(x.variant||'')}${x.gen?' · '+H(x.gen):''}</div>${pal?`<div class="imx-in-sw">${ps.slice(0,5).map(s=>pal[s.k]?`<i style="background:${H(pal[s.k])}" title="${H(s.n)}"></i>`:'').join('')}</div>`:''}<div class="imx-in-bar" aria-hidden="true"></div></div></div>`;}
function imxIndRows(x){ return(x.dc&&x.dc.length?x.dc:pubFallbackRows(x)).concat([x.rights?['育種權',x.rights]:null]).filter(r=>r&&r[1]);}
function imxIndBody(sc,x){const sp=PUB.sp||{},st=String((sp.status||{})[x.status]||'').replace(/（.*）/,''),rows=imxIndRows(x),kv=L=>`<dl class="imx-in-kv">${L.filter(r=>r[1]).map(r=>`<dt>${H(r[0])}</dt><dd>${H(r[1])}</dd>`).join('')}</dl>`;
 if(sc.tab==='資料')return rows.length?kv(rows):'<p>沒有其他公開的資料。</p>';
 const pal=x.pal?`<div class="imx-in-pal">${(sp.palSlots||[]).map(s=>x.pal[s.k]?`<span><i style="background:${H(x.pal[s.k])}"></i>${H(s.n)}</span>`:'').join('')}</div>`:'';
 return(x.desc&&!rows.some(r=>r[0]==='說明')?`<p>${H(x.desc)}</p>`:'')+kv([[TERMS.code,x.fid||x.id],['亞種',x.variant],['狀態',st],['世代',x.gen],['稀有度',x.tier?`${x.tier.zh} ${x.tier.en} 前 ${pct(x.tier.top)}`:''],['價格',x.price?'✦ '+x.price:x.nfs?'非賣品':'']])+pal;}
function imxIndData(sc,x){ const t=indTr(x),n=sc.L.length;
 return`<div class="imx-in-dt"><div class="imx-in-stamp" aria-hidden="true">REGISTERED</div><h2>${H(x.nick||'（未命名）')} <span class="sex">${sexSym(x.sex)}</span>${newB(x)}<small>${H(x.fid||x.id)}</small></h2>${t.zh||t.en?`<div class="imx-in-ph">${H(t.zh||'')}<em>${H(t.en||'')}</em></div>`:''}
  <div class="imx-in-tabs" role="tablist">${['基本','資料'].map(k=>`<button type="button" role="tab" data-imxind="tab|${k}" aria-selected="${k===sc.tab}">${k}</button>`).join('')}</div><div class="imx-in-body" role="tabpanel">${imxIndBody(sc,x)}</div>
  <div class="imx-in-foot"><div class="imx-in-nav">${n>1?`<button type="button" data-imx="nav" data-d="-1" aria-label="上一隻">←</button>`:''}<span>${sc.i+1} / ${n}</span>${n>1?`<button type="button" data-imx="nav" data-d="1" aria-label="下一隻">→</button>`:''}</div>
  <div class="imx-in-act">${x.price?`<span class="imx-in-pr">✦ ${H(x.price)}</span>`:''}${ptryCanInd(x)?`<button class="g mini" type="button" data-ptry-open="${H(x.id)}">到養殖艙換裝</button>`:''}<button class="g mini" type="button" data-pubind="${H(x.id)}">${TERMS.detail} ↗</button></div></div></div>`;}
function imxIndEdge(sc){ const n=sc.L.length,x=sc.L[sc.i];if(!x)return'';const nm=y=>String(y.nick||y.id).slice(0,7),at=d=>sc.L[((sc.i+d)%n+n)%n];
 return`<button type="button" aria-current="true" tabindex="-1" title="${H(x.nick||x.id)}">${H(nm(x))}</button>${n>1?`<button type="button" data-imx="nav" data-d="1" title="下一隻：${H(at(1).nick||at(1).id)}">下一隻</button><button type="button" data-imx="nav" data-d="-1" title="上一隻：${H(at(-1).nick||at(-1).id)}">上一隻</button>`:''}`;}
function imxIndRender(sc){const x=sc.L[sc.i],b=sc.b2;if(!x||!b)return;b.querySelector('.imx-in-pg.l>div').innerHTML=imxIndPlate(sc,x);b.querySelector('.imx-in-pg.r>div').innerHTML=imxIndData(sc,x);b.querySelector('.imx-in-edge').innerHTML=imxIndEdge(sc);}
function imxIndSetMode(sc,m){ if(sc.dead)return;if(m==='book'&&!sc.g)m='flat';sc.mode=m;const b=sc.b2;['video','book','flat'].forEach(k=>b.classList.toggle(k,k===m));
 if(m!=='video'){if(sc.v){try{sc.v.pause();sc.v.removeAttribute('src');sc.v.load();}catch(e){}sc.v=null;}sc.box.classList.remove('on','still');sc.box.innerHTML='';sc.still=false;if(IMX.el)IMX.el.style.removeProperty('--desk');}
 if(m==='flat')imxIndGlOff(sc);
 if(m==='book'){ const go=()=>{if(sc.dead||sc.mode!=='book')return;sc.T=null;sc.rdy=true;imxWake();};let f=null;try{f=Promise.all(["italic 500 60px 'Bodoni Moda'","500 26px 'Noto Serif TC'","18px 'Space Mono'","24px 'Special Elite'"].map(s=>document.fonts.load(s,'Field 個體')));}catch(e){}
  if(f)Promise.race([f,new Promise(r=>setTimeout(r,1200))]).then(go,go);else go();}
 else{sc.rdy=true;imxWake();}}
function imxIndGlAsk(sc){ const q=gqGpu();if(!q.gl2||q.soft)return false;if(!GLQ.kinds.imx)glqKind('imx',{max:1,yield:['pod']});if(!IMX.G)IMX.G=gqNew('imx',{n:1});if(IMX.G.out)return false;
 if(!glqAsk('imx',{id:'imx',free:()=>{if(sc.dead)return;if(sc.mode==='book')imxIndSetMode(sc,'flat');else imxIndGlOff(sc);},alive:()=>!sc.dead&&!!sc.g}))return false;gqGuardArm('imx');sc.q=1;return true;}
function imxIndGlOff(sc){ if(sc.g){imxGlKill(sc.g);sc.g=null;}sc.PG=null;sc.T=null;if(sc.turn){sc.turn=null;sc.b2.classList.remove('swap');imxIndRender(sc);}if(sc.q){sc.q=0;glqDrop('imx');gqGuardPass('imx');}}
function imxIndInit(sc,id){imxIndCss();const root=IMX.scEl,$=s=>root.querySelector(s);sc.box=$('.imx-in-box');sc.b2=$('.imx-in-b2');const cv=$('canvas.imx-in-gl');
 if(!sc.L.length){setTimeout(()=>{if(!sc.dead&&IMX.sc===sc)imxClose();},0);return;}
 const q=gqGpu(),W=root.clientWidth||innerWidth;if(W<=760||!q.gl2||q.soft){cv.remove();imxIndSetMode(sc,'flat');return;}
 if(IMX.rm){ cv.remove();sc.mode='video';sc.still=true;sc.b2.classList.add('video');const im=new Image();im.alt='';im.decoding='async';im.onload=()=>{if(sc.dead||!sc.still)return;sc.box.classList.add('on','still');imxIndDesk(sc,1);sc.rdy=true;imxWake();};im.onerror=()=>{if(!sc.dead)imxIndSetMode(sc,'flat');};sc.box.appendChild(im);im.src=imxIndSrc().e;sc.tm=setTimeout(()=>{if(!sc.dead&&!sc.rdy)imxIndSetMode(sc,'flat');},IMX_IND.wait);return;}
 if(imxIndGlAsk(sc)){const g=sc.g=imxGlNew(cv,{aa:1,onLost:()=>{if(sc.dead)return;if(sc.mode==='book')imxIndSetMode(sc,'flat');else imxIndGlOff(sc);}});if(g)sc.PG=imxGlProg(g,imxIndVs(),imxIndFs());
  if(!g||!sc.PG)imxIndGlOff(sc);else{const gl=g.gl,a=[];for(let k=0;k<=24;k++)a.push(k/24,0,k/24,1);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);}}
 if(!sc.g)cv.remove();imxIndVideo(sc);}
function imxIndVideo(sc){ sc.mode='video';sc.b2.classList.add('video');sc.box.innerHTML='<video muted playsinline preload="auto"></video><img alt="" decoding="async">';const v=sc.v=sc.box.firstChild,S=imxIndSrc();sc.box.lastChild.src=S.e;imxIndDesk(sc,0);
 const bad=()=>{clearTimeout(sc.tm);if(sc.dead||sc.v!==v)return;imxIndSetMode(sc,'book');},direct=()=>{if(sc.dead||sc.v!==v)return;if(sc.vtry){bad();return;}sc.vtry=1;IMX_IND.direct=1;v.src=S.v;};
 v.addEventListener('loadeddata',()=>{clearTimeout(sc.tm);if(sc.dead||sc.v!==v)return;sc.box.classList.add('on');sc.rdy=true;imxWake();},{once:true});v.addEventListener('seeked',()=>{if(sc.v===v)imxWake();});v.addEventListener('error',()=>{if(sc.rdy)bad();else direct();});
 sc.tm=setTimeout(bad,IMX_IND.wait);if(IMX_IND.direct){sc.vtry=1;v.src=S.v;}else imxIndBlob().then(u=>{if(!sc.dead&&sc.v===v)v.src=u;},direct);}
function imxIndDesk(sc,p){ const K=[[131,130,124],[158,156,147],[175,173,163],[189,186,176]],x=imxCl(p)*3,i=Math.min(2,Math.floor(x)),t=x-i,c='rgb('+K[i].map((a,j)=>Math.round(a+(K[i+1][j]-a)*t)).join(',')+')';if(c!==sc.dk){sc.dk=c;IMX.el.style.setProperty('--desk',c);}}
function imxIndSeek(sc,p){ const v=sc.v,now=performance.now(),N=IMX_IND.N,F=IMX_IND.fps,D=N/F,tg=Math.min(D-.5/F,(Math.round(p*(N-1))+.5)/F),dt=(now-(sc.vl||now))/1000,sp=dt>0&&dt<.2?(p-sc.vp)/dt*D:0;sc.vl=now;sc.vp=p;sc.vs=sc.vs*.7+sp*.3;sc.vt=tg;
 const er=tg-v.currentTime;
 if(p<1&&tg<D-2/F&&sc.vs>.08&&Math.abs(er)<.4){v.playbackRate=Math.max(.07,Math.min(4,sc.vs*(1+er*4)));if(v.paused){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{});}}
 else{if(!v.paused)v.pause();if(Math.abs(er)>.4/F&&!v.seeking)v.currentTime=tg;}}
function imxIndVs(){return`layout(location=0) in vec2 aUV;uniform mat4 uP,uMV;uniform float uTh,uLag,uW,uH,uZ0,uX0;out vec2 vUv;out vec3 vN;
void main(){float u=aUV.x,x=0.,z=0.,ds=uW/24.;for(int i=0;i<24;i++){float f=clamp(u*24.-float(i),0.,1.);float s=(float(i)+.5)/24.;float ph=uTh-uLag*pow(s,1.5);x+=cos(ph)*ds*f;z+=sin(ph)*ds*f;}
 float ph=uTh-uLag*pow(u,1.5);vN=mat3(uMV)*vec3(-sin(ph),0.,cos(ph));vUv=aUV;gl_Position=uP*uMV*vec4(uX0+x,(aUV.y-.5)*uH,uZ0+z,1.);}`;}
function imxIndFs(){ return`uniform sampler2D uTf,uTb;uniform vec4 uCol;uniform float uUse,uShade,uGut;in vec2 vUv;in vec3 vN;out vec4 o;
void main(){vec3 n=normalize(vN);bool fr=n.z>0.;if(!fr)n=-n;vec4 c=uUse>.5?(fr?texture(uTf,vec2(vUv.x,1.-vUv.y)):texture(uTb,vec2(1.-vUv.x,1.-vUv.y))):uCol;
 float df=max(dot(n,normalize(vec3(-.3,.45,.84))),0.);float sh=min(1.,.6+.4*df/.84)*mix(1.,mix(.84,1.,smoothstep(0.,.11,vUv.x)),uGut)*uShade;o=vec4(c.rgb*sh,c.a);}`;}
function imxIndM4(){ if(IMX_IND.m4)return IMX_IND.m4;const F=a=>new Float32Array(a);return IMX_IND.m4={mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;},
 persp(f,asp,n,fa){const t=1/Math.tan(f/2);return F([t/asp,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]);},T(x,y,z){return F([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]);},
 RX(a){const c=Math.cos(a),s=Math.sin(a);return F([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]);},RZ(a){const c=Math.cos(a),s=Math.sin(a);return F([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]);}};}
function imxIndCv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c;}
function imxIndPaper(x,w,h,o){ o=o||{};x.fillStyle='#f6f5f1';x.fillRect(0,0,w,h);let s=7;for(let i=0;i<2600;i++){s=(s*16807)%2147483647;const a=s/2147483647;s=(s*16807)%2147483647;const b=s/2147483647;x.fillStyle=i%3?'rgba(0,0,0,.035)':'rgba(255,255,255,.5)';x.fillRect(a*w,b*h,1.3,1.3);}
 if(o.ln){x.fillStyle='rgba(0,0,0,.06)';for(let y=60;y<h-40;y+=34)x.fillRect(50,y,w-100,1);}
 if(o.aged){x.fillStyle='rgba(228,216,184,.16)';x.fillRect(0,0,w,h);const gr=x.createRadialGradient(w/2,h/2,h*.28,w/2,h/2,h*.78);gr.addColorStop(0,'rgba(212,194,148,0)');gr.addColorStop(1,'rgba(212,194,148,.42)');x.fillStyle=gr;x.fillRect(0,0,w,h);}}
function imxIndSetup(sc){ const g=sc.g,W=768,Hh=Math.round(W*sc.H),tx=d=>imxGlTex(g,imxIndCv(W,Hh,d),{mip:0});
 if(sc.mode==='video'){sc.T={pa:tx((c,w,h)=>imxIndPaper(c,w,h,{aged:1}))};return;}
 const it='italic 500 ',bo="'Bodoni Moda',serif",se="'Noto Serif TC',serif",mo="'Space Mono',monospace",name=String((PUB.sp&&PUB.sp.name)||''),n=sc.L.length;
 sc.T={pa:tx((c,w,h)=>imxIndPaper(c,w,h)),ln:tx((c,w,h)=>imxIndPaper(c,w,h,{ln:1})),
  cv:tx((c,w,h)=>{c.fillStyle='#3a3f42';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.07)';for(let yy=3;yy<h;yy+=6)for(let xx=3;xx<w;xx+=6)c.fillRect(xx,yy,1.4,1.4);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(34,0,3,h);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(44,0,2,h);
   c.fillStyle='#eceae4';c.font='18px '+mo;c.fillText('A L G A R A N C E   B L A C K   M A R K E T',84,104);c.font=it+'150px '+bo;c.fillText('Field',78,290);c.fillText('Guide',78,430);c.font='500 30px '+se;c.fillText('個　體　圖　鑑',84,500);
   c.strokeStyle='#eceae4';c.lineWidth=2;c.strokeRect(84,h-190,w-168,104);c.font='18px '+mo;c.fillText('VOL.',104,h-150);c.font='500 30px '+se;c.fillText(name.slice(0,16),104,h-106);}),
  ti:tx((c,w,h)=>{imxIndPaper(c,w,h);c.fillStyle='#121211';c.textAlign='center';c.font='500 40px '+se;c.fillText(name.slice(0,14),w/2,h*.44,w-120);c.font=it+'30px '+bo;c.fillText('Field Guide',w/2,h*.44+58);
   c.strokeStyle='#1c22c9';c.fillStyle='#1c22c9';c.lineWidth=3;c.translate(w/2,h*.44+150);c.rotate(-.12);c.strokeRect(-130,-26,260,52);c.font="24px 'Special Elite',monospace";c.fillText('ALGARANCE LAB',0,9);}),
  ix:tx((c,w,h)=>{imxIndPaper(c,w,h);c.fillStyle='#121211';c.font='700 34px '+se;c.fillText('收錄索引',70,120);c.fillRect(70,140,w-140,2);['#55695f','#74684f','#4c535c'].forEach((k,j)=>{c.fillStyle=k;c.fillRect(70+j*216,180,196,196);});c.fillStyle='#121211';c.font='20px '+mo;c.fillText('REGISTERED INDIVIDUALS  '+String(n).padStart(3,'0'),70,440);}),
  sh:imxGlTex(g,imxIndCv(256,256,(c,w,h)=>{const gr=c.createRadialGradient(128,128,40,128,128,128);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.55,'rgba(0,0,0,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);}),{mip:0})};}
function imxIndQuad(sc,o){const gl=sc.g.gl,U=sc.PG.U;gl.uniform1f(U.uTh,o.th||0);gl.uniform1f(U.uLag,o.lag||0);gl.uniform1f(U.uW,o.w);gl.uniform1f(U.uH,o.h);gl.uniform1f(U.uZ0,o.z||0);gl.uniform1f(U.uX0,o.x||0);gl.uniform1f(U.uShade,o.sh==null?1:o.sh);gl.uniform1f(U.uGut,o.gut?1:0);
 if(o.tf){gl.uniform1f(U.uUse,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.tf);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,o.tb||o.tf);}else{gl.uniform1f(U.uUse,0);gl.uniform4fv(U.uCol,o.c);}gl.drawArrays(gl.TRIANGLE_STRIP,0,50);}
function imxIndTick(sc,p,dt){const b=sc.b2,root=IMX.scEl;if(!b||sc.dead||!sc.mode)return;const W=root.clientWidth,Hv=root.clientHeight,sm=imxSm,seg=imxSeg,mix=imxMix,PI=Math.PI;
 if(W!==sc.vw||Hv!==sc.vh){ sc.vw=W;sc.vh=Hv;b.style.fontSize=W<=760?'10px':(b.clientWidth/112).toFixed(3)+'px';const bx=sc.box;bx.classList.toggle('mx',bx.offsetWidth<W-1);bx.classList.toggle('my',bx.offsetHeight<Hv-1);sc.ppu=b.clientWidth/2;sc.H=b.clientHeight/Math.max(1,sc.ppu);sc.key='';}
 if(!sc.rdy)return;sc.n++;
 if(sc.mode==='flat'){const k='f'+p.toFixed(3);if(k!==sc.key){sc.key=k;b.style.transform='scale('+mix(.92,1,sm(p)).toFixed(3)+')';b.style.opacity=sm(seg(p,0,.6)).toFixed(3);}return;}
 const op=seg(p,.9,1).toFixed(3);if(op!==sc.op){sc.op=op;b.style.opacity=op;}
 if(sc.turn){const tn=sc.turn;tn.t=Math.min(1,tn.t+dt/IMX_IND.turn);if(tn.t>=.5&&!tn.sw){tn.sw=1;imxIndRender(sc);}if(tn.t>=.8)b.classList.remove('swap');if(tn.t>=1)sc.turn=null;}
 if(sc.mode==='video'){if(sc.still){b.style.opacity='1';}else if(sc.v){imxIndDesk(sc,p);const bx=sc.box,cov=Math.max(1,W/(bx.offsetWidth||1),Hv/(bx.offsetHeight||1))*1.12,s=mix(cov,1,sm(seg(p,.66,.97))).toFixed(4);if(s!==sc.bs){sc.bs=s;bx.style.scale=s;}imxIndSeek(sc,p);}}
 const g=sc.g;if(!g||g.lost||!sc.PG)return;if(sc.mode==='video'&&!sc.turn){ if(!sc.cl){sc.cl=1;g.gl.clearColor(0,0,0,0);g.gl.clear(g.gl.COLOR_BUFFER_BIT|g.gl.DEPTH_BUFFER_BIT);}return;}
 sc.cl=0;imxGlFit(g,1.5);if(!sc.T)imxIndSetup(sc);const gl=g.gl,U=sc.PG.U,T=sc.T,H=sc.H,M4=imxIndM4();
 const k=sm(seg(p,.04,.62)),sx=mix(-.5,0,sm(seg(p,.1,.5))),fov=.5,dFit=(g.cv.clientHeight/2)/Math.tan(fov/2)/sc.ppu+.05,dist=mix(dFit*2.5,dFit,sm(seg(p,.44,1))),lift=Math.sin(seg(p,0,.3)*PI)*.12,rx=mix(-1,0,k)+IMX.my*.07*(1-k),rz=mix(-.42,0,k)+IMX.mx*.09*(1-k);
 const MV=M4.mul(M4.T(0,lift,-dist),M4.mul(M4.RX(rx),M4.mul(M4.RZ(rz),M4.T(sx,0,0))));
 gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(sc.PG.p);gl.uniformMatrix4fv(U.uP,false,M4.persp(fov,g.w/g.h,.2,60));gl.uniformMatrix4fv(U.uMV,false,MV);gl.uniform1i(U.uTf,0);gl.uniform1i(U.uTb,1);
 const tn=sc.turn,te=tn?sm(tn.t):0,ta=tn?(tn.fw?te:1-te)*PI:0;
 if(sc.mode==='video'){gl.enable(gl.DEPTH_TEST);imxIndQuad(sc,{tf:T.pa,tb:T.pa,w:1,h:H,th:ta,lag:1.05*Math.sin(ta),z:mix(.066,.016,te),gut:1,sh:.96});return;}
 const th=[sm(seg(p,.1,.48))*PI,sm(seg(p,.36,.68))*PI,sm(seg(p,.5,.82))*PI],t=.05,open=th[0]/PI;
 gl.disable(gl.DEPTH_TEST);imxIndQuad(sc,{tf:T.sh,x:-1.2*open-.2,w:1.4+1.2*open,h:H+.4,z:-.02,sh:1});
 gl.enable(gl.DEPTH_TEST);imxIndQuad(sc,{c:[.2,.22,.235,1],x:-.03,w:1.06,h:H+.05,z:0});imxIndQuad(sc,{c:[.2,.22,.235,1],x:0,w:1.03,h:H+.05,z:-.002,th:th[0],lag:.12*Math.sin(th[0])});
 for(let j=1;j<=6;j++)imxIndQuad(sc,j<6?{c:j%2?[.86,.855,.83,1]:[.93,.925,.9,1],x:0,w:1-.004*(6-j),h:H-.004*(6-j),z:t*j/6}:{tf:T.pa,x:0,w:1,h:H,z:t,gut:1,sh:1-.1*Math.max(...th.map(a=>a<PI-.02?Math.sin(a):0),tn?Math.sin(tn.t*PI):0)});
 const zl=[.004,.008,.012],zr=[t+.012,t+.008,t+.004],lv=[{tf:T.cv,tb:T.ln,w:1.03,h:H+.05,lag:.12},{tf:T.ti,tb:T.ln,w:1,h:H,lag:.85},{tf:T.ix,tb:T.pa,w:1,h:H,lag:.85}];
 lv.forEach((l,j)=>{const a=th[j];imxIndQuad(sc,{...l,th:a,lag:l.lag*Math.sin(a),z:mix(zr[j],zl[j],sm(a/PI)),gut:j>0});});
 if(tn)imxIndQuad(sc,{tf:T.pa,tb:T.pa,w:1,h:H,th:ta,lag:1.05*Math.sin(ta),z:mix(t+.016,.016,te),gut:1});}
function imxIndPick(sc,j){ const n=sc.L.length;if(!n||!IMX.arr)return;j=((j%n)+n)%n;if(j===sc.i||sc.turn)return;const fw=j>sc.i?j-sc.i<=n/2:sc.i-j>n/2;sc.i=j;sc.tab='基本';
 if(IMX.rm||!sc.g||sc.g.lost||!sc.PG||sc.mode==='flat'){imxIndRender(sc);return;}sc.b2.classList.add('swap');sc.turn={t:0,fw};imxWake();}
function imxIndMove(sc,e){ if(!IMX.arr||!sc.b2||imxRM())return;const w=sc.b2.querySelector('.imx-in-win');if(!w)return;const r=w.getBoundingClientRect(),v=sc.lv||(sc.lv={x:0,y:0,vx:0,vy:0,tx:0,ty:0,last:0,raf:0});v.tx=imxCl((e.clientX-r.left)/r.width*2-1,-1,1);v.ty=imxCl((e.clientY-r.top)/r.height*2-1,-1,1);if(!v.raf)v.raf=requestAnimationFrame(t=>imxIndSpring(sc,t));}
function imxIndSpring(sc,now){ const v=sc.lv;v.raf=0;if(sc.dead||!sc.b2||document.hidden){v.last=0;return;}const a=sc.b2.querySelector('.imx-in-art');if(!a){v.last=0;return;}
 const dt=v.last?Math.min(.05,(now-v.last)/1000):1/60;v.last=now;v.vx+=((v.tx-v.x)*POD_LV.k-v.vx*POD_LV.c)*dt;v.x+=v.vx*dt;v.vy+=((v.ty-v.y)*POD_LV.k-v.vy*POD_LV.c)*dt;v.y+=v.vy*dt;
 const rl=Math.max(-POD_LV.rollMax,Math.min(POD_LV.rollMax,-v.vx*POD_LV.roll));a.style.transform=`perspective(900px) translate(${(-v.x*POD_LV.sx).toFixed(2)}px,${(-v.y*POD_LV.sy).toFixed(2)}px) rotateY(${(v.x*POD_LV.par).toFixed(2)}deg) rotateX(${(-v.y*POD_LV.par*.5).toFixed(2)}deg) rotate(${rl.toFixed(3)}deg)`;
  const fm=sc.b2.querySelector('.imx-in-film');if(fm){fm.style.setProperty('--fx',v.x.toFixed(3));fm.style.setProperty('--fy',v.y.toFixed(3));}
 if(Math.abs(v.tx-v.x)>.002||Math.abs(v.vx)>.004||Math.abs(v.ty-v.y)>.002||Math.abs(v.vy)>.004)v.raf=requestAnimationFrame(t=>imxIndSpring(sc,t));else v.last=0;}
function imxIndClick(sc,e){const t=e.target,b=t.closest('[data-imxind]');if(b){const a=b.dataset.imxind.split('|');
  if(a[0]==='tab'&&a[1]!==sc.tab){sc.tab=a[1];const x=sc.L[sc.i],bd=sc.b2.querySelector('.imx-in-body');sc.b2.querySelectorAll('[data-imxind^="tab|"]').forEach(q=>q.setAttribute('aria-selected',String(q.dataset.imxind==='tab|'+sc.tab)));if(bd&&x){bd.innerHTML=imxIndBody(sc,x);bd.scrollTop=0;bd.classList.remove('flip');void bd.offsetWidth;bd.classList.add('flip');}}
  else if(a[0]==='mode'){const w=sc.b2.querySelector('.imx-in-win');if(w){w.classList.toggle('mono',a[1]==='m');w.querySelectorAll('[data-imxind^="mode|"]').forEach(q=>q.setAttribute('aria-pressed',String(q===b)));}}return;}
  if(t.closest('[data-pubind],[data-ptry-open]'))imxClose();}
function imxIndDone(sc){sc.dead=true;clearTimeout(sc.tm);if(sc.lv&&sc.lv.raf)cancelAnimationFrame(sc.lv.raf);imxIndGlOff(sc);if(sc.v){try{sc.v.pause();sc.v.removeAttribute('src');sc.v.load();}catch(e){}sc.v=null;}if(IMX.el)IMX.el.style.removeProperty('--desk');sc.turn=null;}
function hmwStart(code){

 if(HMW.g||hmwNo())return;const box=document.getElementById('hm'),v=box&&box.querySelector('.hm-ow-view');if(!v)return;
 if(!glqAsk('home',{id:'home',free:()=>hmwOff('quota'),alive:()=>!!HMW.cv&&HMW.cv.isConnected}))return;gqGuardArm('home');
 const cv=document.createElement('canvas');cv.className='hm-ow-gl';cv.setAttribute('aria-hidden','true');v.appendChild(cv);
  let g=null;g=imxGlNew(cv,{aa:0,onLost:()=>{if(g&&HMW.g===g)hmwOff('lost');}});const SH=g&&hmwShaders(),P=g&&imxGlProg(g,SH[0],SH[1]);
 if(!g||!P){if(g)imxGlKill(g);cv.remove();glqDrop('home');gqGuardPass('home');HMW.why=g?'shader':'gl';return;}
 HMW.g=g;HMW.cv=cv;HMW.P=P;HMW.lv.x=HMW.lv.y=HMW.lv.vx=HMW.lv.vy=HMW.tx=HMW.ty=0;
 if(typeof ResizeObserver!=='undefined'){HMW.ro=new ResizeObserver(()=>hmwKick());HMW.ro.observe(cv);}
 if(!HMW.lis){HMW.lis=1;addEventListener('pointermove',hmwPtr,{passive:true});document.addEventListener('pointerleave',()=>hmwAim(0,0));addEventListener('blur',()=>hmwAim(0,0));}
 hmwLoad(code);}
function hmwSize(){ const v=document.querySelector('#hm .hm-ow-view'),h=v?v.clientHeight:480,d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,1.5),mem=(typeof navigator!=='undefined'&&+navigator.deviceMemory)||8;
 return Math.round(Math.max(320,Math.min(mem<=4?IMX_HAB.maxLow:IMX_HAB.max,h*d*1.15)));}
async function hmwLoad(code){ const tk=++HMW.lt;hmwFree();HMW.code=code; HMW.own=hmwOwn(code);HMW.ready=0;hmwMode(0);
 if(!code||!imxHabHas(code)){HMW.why='nolayers';return;}HMW.why='load';let R=null;try{R=await imxHabRig(code,hmwSize());}catch(e){console.warn(e);}
 if(tk!==HMW.lt||!HMW.g)return;if(!R){HMW.why='nolayers';return;}HMW.R=R; HMW.P=imxHabRotProg(HMW.g,R,'hw',HMW.P);HMW.q=[...(R.floor?[{f:1,c:R.floor}]:[]),...R.L];hmwUp(tk);}
function hmwUp(tk){requestAnimationFrame(()=>{if(tk!==HMW.lt||!HMW.g||HMW.g.lost||!HMW.q)return;const it=HMW.q.shift();
  if(it){it.tex=imxGlTex(HMW.g,it.c);if(it.f)HMW.ft={tex:it.tex};else{amCvFree(it.c);it.c=null;}}
 if(HMW.q.length)hmwUp(tk);else hmwOn();});}
function hmwOn(){const R=HMW.R;HMW.q=null;const Z=R.L.map(l=>l.Z).sort((a,b)=>a-b);HMW.foc=R.tb.D+(Z.length?Z[Math.floor(Z.length*.35)]:.3);hmwFit();
 HMW.ready=1;HMW.why='';HMW.tLive=performance.now();if(HMW.G)gqWarm(HMW.G);hmwMode(1);HMW.last=0;hmwKick();}
function hmwCam(b,x,y){ const C=hmwCfg(),rg=C.rng/2*Math.PI/180,yaw=x*rg,pit=-y*rg*C.pit,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const f=[-sy*cp,-sp,cy*cp],r=[cy,0,sy],u=[f[1]*r[2]-f[2]*r[1],f[2]*r[0]-f[0]*r[2],f[0]*r[1]-f[1]*r[0]],c=[b.dw/2,b.E,b.dd/2],Rr=b.D+b.dd/2;return{pos:[c[0]-Rr*f[0],c[1]-Rr*f[1],c[2]-Rr*f[2]],f,r,u,yaw,pit};}
function hmwNdc(R,cam,P,asp,zoom){ const b=R.tb,C=hmwCfg(),sN=zoom/(Math.max(R.W,R.H)/2),K=b.F*sN,d=[P[0]-cam.pos[0],P[1]-cam.pos[1],P[2]-cam.pos[2]],dt=(a,c)=>a[0]*c[0]+a[1]*c[1]+a[2]*c[2],zc=dt(d,cam.f);
 return[dt(d,cam.r)*K/asp/zc+(b.ox-R.W/2)*sN/asp,dt(d,cam.u)*K/zc+(R.H/2-b.hz)*sN+C.dy,zc];}
function hmwLq(R,l){ const b=R.tb,r=l.r,k=(l.Z+b.D)/b.F,X=u=>(u-b.ox)*k+b.dw/2,Y=v=>b.E-(v-b.hz)*k;const Q=[[X(r[0]),Y(r[1]),l.Z],[X(r[2]),Y(r[1]),l.Z],[X(r[2]),Y(r[3]),l.Z],[X(r[0]),Y(r[3]),l.Z]];return l.rot?Q.map(P=>imxHabRotP(l.rot,P,1)):Q;}
function hmwFit(){ 
 const R=HMW.R,C=hmwCfg(),cv=HMW.cv,asp=Math.max(.2,(cv.clientWidth||3)/(cv.clientHeight||4)),l=R.L[0];HMW.zoom=C.zoom;if(!l)return;const r=l.r;if((r[2]-r[0])*(r[3]-r[1])<R.W*R.H*.5)return;
 const Q=[];const e=C.edge;for(const [x,y] of [[-e,-e],[e,-e],[e,e],[-e,e],[0,e],[0,-e],[e,0],[-e,0],[0,0]]){const cam=hmwCam(R.tb,x,y);Q.push(hmwLq(R,l).map(P=>hmwNdc(R,cam,P,asp,1)));}
 const inside=(q,p)=>{let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);if(!s)s=Math.sign(c);else if(Math.sign(c)!==s&&c!==0)return false;}return true;};
 const fits=z=>Q.every(q=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([x,y])=>inside(q,[x/z,(y-C.dy)/z])));if(fits(C.zoom))return;let lo=C.zoom,hi=C.zmax;if(!fits(hi)){HMW.zoom=hi;return;}
 for(let i=0;i<18;i++){const m=(lo+hi)/2;if(fits(m))hi=m;else lo=m;}HMW.zoom=hi;}
function hmwShaders(){ return[
 'uniform vec3 uPos,uFw,uRt,uUp,uTb2;uniform vec4 uR,uTb;uniform vec2 uOff;uniform float uZ,uFl,uK,uAsp;out vec3 vT;out float vZ;'+
 'void main(){vec2 q=vec2(gl_VertexID&1,(gl_VertexID>>1)&1);vec3 P;if(uFl>.5)P=vec3(q.x*uTb2.y,0.,q.y*uTb2.z);else{vec2 f=mix(uR.xy,uR.zw,q);float k=(uZ+uTb.y)/uTb.x;P=vec3((f.x-uTb2.x)*k+uTb2.y*.5,uTb.z-(f.y-uTb.w)*k,uZ);}'+
 'float qd=P.z+uTb.y;vT=vec3(uTb2.x*qd+uTb.x*(P.x-uTb2.y*.5),uTb.w*qd+uTb.x*(uTb.z-P.y),qd);vec3 d=P-uPos;float zc=dot(d,uFw);vZ=zc;gl_Position=vec4(dot(d,uRt)*uK/uAsp+uOff.x*zc,dot(d,uUp)*uK+uOff.y*zc,0.,zc);}',
 'uniform sampler2D uT;uniform vec4 uTx;uniform vec3 uFogC;uniform vec2 uInv,uSz;uniform float uFoc,uDof,uA,uNear,uN;in vec3 vT;in float vZ;out vec4 o;'+
 'void main(){vec2 uv=(vT.xy/vT.z-uTx.xy)/uTx.zw;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)discard;vec4 c=vec4(0.);'+
 'if(uN<1.5)c=texture(uT,uv);else{float coc=abs(vZ-uFoc)/max(vZ,.3)*uDof;vec2 r=coc*uInv;float lod=max(0.,log2(max(r.x*uSz.x,r.y*uSz.y)*.6+1e-4));'+
 'for(int i=0;i<12;i++){float a=float(i)*2.39996,rr=sqrt((float(i)+.5)/12.);c+=textureLod(uT,uv+vec2(cos(a),sin(a))*rr*r,lod);}c/=12.;}'+
 'float fog=clamp((vZ-uNear-.3)/1.2,0.,1.)*.38;c.rgb=mix(c.rgb,uFogC*c.a,fog);o=c*uA;}'];}
function hmwKick(){if(HMW.ready&&HMW.g&&!HMW.raf)HMW.raf=requestAnimationFrame(hmwDraw);}
function hmwAim(x,y){HMW.tx=x;HMW.ty=y;hmwKick();}
function hmwPtr(e){ if(!HMW.ready||e.pointerType==='touch'||imxRM()||HMW.craf)return;hmwAim(Math.max(-1,Math.min(1,e.clientX/innerWidth*2-1)),Math.max(-1,Math.min(1,e.clientY/innerHeight*2-1)));}
function hmwDraw(now){HMW.raf=0;const g=HMW.g,R=HMW.R;if(!g||g.lost||!R||!HMW.ready)return;
  if(!gqSeen(HMW.cv,'home')){HMW.last=0;return;}
 const t0=performance.now(),C=hmwCfg(),G=HMW.G,rm=imxRM();let dt=HMW.last?Math.min(.05,(now-HMW.last)/1000):0;
  if(dt>0&&G&&HMW.boost===1&&hmwNote(now-HMW.last)==='bottom')return;HMW.last=now;
 const lv=HMW.lv;if(rm){lv.x=lv.y=lv.vx=lv.vy=0;dt=0;}if(dt>0){lv.vx+=((HMW.tx-lv.x)*POD_LV.k-lv.vx*POD_LV.c)*dt;lv.x+=lv.vx*dt;lv.vy+=((HMW.ty-lv.y)*POD_LV.k-lv.vy*POD_LV.c)*dt;lv.y+=lv.vy*dt;}
 const on=G?G.on:[0,0],cv=g.cv,bo=HMW.boost||1,cw=cv.clientWidth,ch=cv.clientHeight;if(!cw||!ch)return;
  const d=Math.min(Math.min(C.dpr,(typeof devicePixelRatio==='number'&&devicePixelRatio)||1)*bo*(on[0]?C.low:1),C.maxW/cw),w=Math.max(2,Math.round(cw*d)),h=Math.max(2,Math.round(ch*d));
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}g.w=w;g.h=h;const gl=g.gl;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(HMW.P.p);
 const U=HMW.P.U,b=R.tb,asp=cw/ch,cam=hmwCam(b,lv.x,lv.y),sN=HMW.zoom/(Math.max(R.W,R.H)/2);
 gl.uniform1f(U.uAsp,asp);gl.uniform3fv(U.uPos,cam.pos);gl.uniform3fv(U.uFw,cam.f);gl.uniform3fv(U.uRt,cam.r);gl.uniform3fv(U.uUp,cam.u);gl.uniform1f(U.uK,b.F*sN);gl.uniform2f(U.uOff,(b.ox-R.W/2)*sN/asp,(R.H/2-b.hz)*sN+C.dy);
 gl.uniform4f(U.uTb,b.F,b.D,b.E,b.hz);gl.uniform3f(U.uTb2,b.ox,b.dw,b.dd);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.uT,0);gl.uniform1f(U.uFoc,HMW.foc);gl.uniform1f(U.uDof,C.dof/bo);gl.uniform1f(U.uN,on[1]?1:12);
 gl.uniform1f(U.uNear,b.D);gl.uniform3fv(U.uFogC,R.fog);gl.uniform1f(U.uA,1);
  if(HMW.P.ro)gl.uniform1f(U.uRo,0);
 if(HMW.ft){ gl.bindTexture(gl.TEXTURE_2D,HMW.ft.tex);gl.uniform1f(U.uFl,1);gl.uniform4f(U.uTx,0,0,R.W,R.H);gl.uniform2f(U.uInv,1/b.dw,1/b.dd);gl.uniform2f(U.uSz,R.W,R.H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 gl.uniform1f(U.uFl,0);for(const l of R.L){if(!l.tex)continue;const r=l.r,k=(l.Z+b.D)/b.F;gl.bindTexture(gl.TEXTURE_2D,l.tex);gl.uniform4f(U.uR,r[0],r[1],r[2],r[3]);gl.uniform4f(U.uTx,r[0],r[1],r[2]-r[0],r[3]-r[1]);gl.uniform1f(U.uZ,l.Z);
  gl.uniform2f(U.uInv,1/Math.max(1e-4,(r[2]-r[0])*k),1/Math.max(1e-4,(r[3]-r[1])*k));gl.uniform2f(U.uSz,r[2]-r[0],r[3]-r[1]);if(l.rot)imxHabRotU(gl,U,l.rot);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(l.rot)gl.uniform1f(U.uRo,0);}
 HMW.n++;HMW.ms.push(performance.now()-t0);if(HMW.ms.length>600)HMW.ms.shift();
  if(!rm&&(HMW.craf||Math.abs(HMW.tx-lv.x)>.002||Math.abs(lv.vx)>.004||Math.abs(HMW.ty-lv.y)>.002||Math.abs(lv.vy)>.004))HMW.raf=requestAnimationFrame(hmwDraw);else HMW.last=0;}
function hmwNote(ms){ 
 const G=HMW.G;if(!G)return'';const s=gqNote(G,ms);if(s==='bottom'){gqOut(G,'slow');hmwOff('slow');}return s;}
function hmwLook(x,y){ const lv=HMW.lv;lv.x=HMW.tx=x;lv.y=HMW.ty=y;lv.vx=lv.vy=0;HMW.last=0;if(HMW.raf){cancelAnimationFrame(HMW.raf);HMW.raf=0;}hmwDraw(performance.now());if(HMW.raf){cancelAnimationFrame(HMW.raf);HMW.raf=0;}}
function hmwCine(on){ 
 cancelAnimationFrame(HMW.craf);HMW.craf=0;if(!on){HMW.boost=1;HMW.last=0;hmwKick();return;}if(!HMW.ready||imxRM())return;
 HMW.boost=Math.max(1,+document.documentElement.style.getPropertyValue('--hcs')||1);const K=[[.55,-.8,.4],[1.15,.6,-.25],[1.75,0,0]],t0=performance.now();HMW.lv.x=HMW.tx=-.8;HMW.lv.y=HMW.ty=.4;HMW.lv.vx=HMW.lv.vy=0;
 const tick=now=>{const t=(now-t0)/1000;let p=K[0];for(const q of K)if(t>=q[0])p=q;if(t>=K[0][0]){HMW.tx=p[1];HMW.ty=p[2];}HMW.craf=t<2.2?requestAnimationFrame(tick):0;if(!HMW.craf){HMW.boost=1;HMW.last=0;}hmwKick();};HMW.craf=requestAnimationFrame(tick);}
function hmwFree(){ const g=HMW.g;HMW.q=null;HMW.ft=null;HMW.R=null;HMW.ready=0;if(!g||g.dead)return;const gl=g.gl;try{g.tex.forEach(t=>gl.deleteTexture(t));}catch(e){}g.tex=[];IMX_GL.bytes-=g.bytes;g.bytes=0;
 try{gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);}catch(e){}}
function hmwOff(why){ HMW.lt++;HMW.tk++;cancelAnimationFrame(HMW.raf);HMW.raf=0;cancelAnimationFrame(HMW.craf);HMW.craf=0;HMW.boost=1;
 hmwFree();if(HMW.g)imxGlKill(HMW.g);if(HMW.ro){HMW.ro.disconnect();HMW.ro=null;}if(HMW.cv)HMW.cv.remove();HMW.g=HMW.cv=HMW.P=null;HMW.code='';HMW.ready=0;HMW.why=why||'';glqDrop('home');gqGuardPass('home');hmwMode(0);}
function imxHabRot(code,WR,q,tb,Z){if(!WR||!WR.plan||!q||q.clip||q.lid==null||typeof amLayerRotM!=='function')return null;
 const Ls=amHabLayers(code),lc=Ls.find(l=>l&&l.id===q.lid);if(!lc||lc.full)return null;
 const root=typeof amLayerFlatRoot==='function'?amLayerFlatRoot(code,q.lid):null,src=root||lc;if(!(+src.yw||+src.pt||+src.rl))return null;
  const A=root||+src.pt||+src.rl?amLayerRotAng(src):{yw:+src.yw||0,pt:0,rl:0};if(!A.yw&&!A.pt&&!A.rl)return null;
 const P=root?WR.plan.find(o=>o.lid===root.id):q,bb=P&&P.t&&P.t.bb;if(!bb||bb[2]<0)return null;
  const W=(WR.rig&&WR.rig.W)||Infinity,mg=Math.max(4,.15*Math.max(bb[2]-bb[0],bb[3]-bb[1])),cx=(Math.max(0,bb[0]-mg)+Math.min(W,bb[2]+mg))/2;
 const u=amV3Un(tb,cx,bb[3],Z),f=amLayerRotM(A);return{A:{yw:A.yw,pt:A.pt,rl:A.rl},c:[u[0],u[1],Z],m:[...f(1,0,0),...f(0,1,0),...f(0,0,1)]};}
function imxHabRotP(rot,P,stz){const m=rot.m,c=rot.c,x=P[0]-c[0],y=P[1]-c[1],z=P[2]-c[2];return[c[0]+m[0]*x+m[3]*y+m[6]*z,c[1]+m[1]*x+m[4]*y+m[7]*z,c[2]*stz+m[2]*x+m[5]*y+m[8]*z];}
function imxHabRotSh(S,kind){const r=(s,a,b)=>s&&s.includes(a)?s.replace(a,b):null;let v=S[0],f=S[1];
 if(kind==='s1'){v=r(v,'uniform vec4 uR,','uniform mat3 uRm;uniform vec3 uRc;uniform float uRo;uniform vec4 uR,');v=r(v,'vec3 d=vec3(P.x,P.y,P.z*uStz)-uPos;','vec3 d=(uRo>.5?vec3(uRc.xy,uRc.z*uStz)+uRm*(P-uRc):vec3(P.x,P.y,P.z*uStz))-uPos;');
   f=r(f,'uniform sampler2D uT;','uniform float uRo,uFoc,uDk;uniform sampler2D uT;');f=r(f,'float lod=max(uLod,','float lod=max(uRo>.5?min(6.,abs(vF-uFoc)/max(vF,.3)*uDk):uLod,');}
 else{v=r(v,'uniform vec3 uPos,','uniform mat3 uRm;uniform vec3 uRc;uniform float uRo;uniform vec3 uPos,');v=r(v,'vec3 d=P-uPos;','vec3 d=(uRo>.5?uRc+uRm*(P-uRc):P)-uPos;');}
 return v&&f?[v,f]:null;}
function imxHabRotProg(g,R,kind,P){if(!g||!R)return P;const k0='__p0'+kind,k1='__p1'+kind;if(!g[k0])g[k0]=P&&!P.ro?P:null;const P0=g[k0]||P;if(!R.L.some(l=>l.rot))return P0;
 if(g[k1]===undefined){const S=imxHabRotSh(kind==='s1'?imxHabShaders():hmwShaders(),kind),Q=S&&imxGlProg(g,S[0],S[1]);if(Q)Q.ro=1;else console.warn('圖層角度的著色器編不過，照原本畫');g[k1]=Q||null;}
 if(!g[k1]){R.L.forEach(l=>{l.rot=null;});return P0;}return g[k1];}
function imxHabRotU(gl,U,rot){gl.uniformMatrix3fv(U.uRm,false,rot.m);gl.uniform3fv(U.uRc,rot.c);gl.uniform1f(U.uRo,1);}
function srRecList(){ return hxPubList(PUB.sp).map(x=>x.code).filter(c=>!!srRecOf(c));}
function srPlayScene(){

 return{k:'EXPEDITION TERMINAL',t:'探勘航站 → 降落',sec:IMX_HAB.sec,again:IMX_HAB.again,code:'',rec:null,img:null,ready:false,dead:false,f:0,ft:0,fv:0,dr:null,vw:0,vh:0,pw:-1,n:0,
  unit:p=>'ALT '+String(Math.round(imxMix(12000,0,imxSm(imxSeg(p,.14,.84))))).padStart(5,'0')+' M',
  html(code){return imxHabHtml(code,srRecList());},init(code){srPlayInit(this,code);},gate(){return this.ready?1:IMX_HAB.gate;},tick(p,dt){srPlayTick(this,p,dt);},
  busy(){return!!this.dr||!!this.tp||Math.abs(this.ft-this.f)>.002||Math.abs(this.fv)>.002;},done(){srPlayDone(this);},nav(d){const L=srRecList();if(L.length<2)return;const i=L.indexOf(this.code);imxSwap(L[((i<0?0:i)+d+L.length)%L.length]);}};}
function srPlayInit(sc,code){sc.code=code;const root=IMX.scEl,$=s=>root.querySelector(s);IMX.el.classList.add('imx-hab');sc.tk=$('.imx-hb-tk');sc.ta=$('.imx-hb-a');sc.sb=$('.imx-hb-b');sc.sp=$('.imx-hb-st');sc.rd=$('.imx-hb-read');sc.rb=$('.imx-hb-read b');sc.pn=$('.imx-hb-pn');HX.visited.add(code);hxFlatFill(root);
 sc.cv=$('canvas.imx-gl');sc.x=sc.cv.getContext('2d');const R=sc.rec=srRecOf(code);const o=R&&R.orb;if(!o){setTimeout(()=>{if(!sc.dead&&IMX.sc===sc){imxClose();hxGoPod(code);}},0);return;}
 sc.f=sc.ft=(o.n-1)/2;const im=new Image();im.decoding='async';im.src=o.u;const ok=()=>{if(sc.dead)return;sc.img=im;sc.ready=true;imxWake();};
 (im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b;})).then(ok,e=>{console.error(e);if(!sc.dead&&IMX.sc===sc){imxClose();hxGoPod(code);}});
  const pos=e=>e.clientX;
 sc.on={down:e=>{if(!IMX.arr||sc.dead||sc.tp||e.button>0||e.target.closest('button,a,input,.imx-hb-pn'))return;sc.dr={x:pos(e),y:e.clientY,f:sc.ft,id:e.pointerId,mv:0};try{root.setPointerCapture(e.pointerId);}catch(x){}sc.cv.style.cursor='grabbing';imxWake();},
  move:e=>{const d=sc.dr;if(!d||e.pointerId!==d.id)return;d.mv=Math.max(d.mv,Math.hypot(pos(e)-d.x,e.clientY-d.y));const o=sc.rec.orb,w=Math.max(1,sc.bw||sc.cv.clientWidth);sc.ft=imxCl(d.f-(pos(e)-d.x)/w*(o.n-1)*1.4,0,o.n-1);imxWake();},
  up:e=>{const d=sc.dr;if(!d||e.pointerId!==d.id)return;sc.dr=null;sc.cv.style.cursor='grab';  if(d.mv<6&&e.type==='pointerup'&&sc.cl&&sc.cl.some(q=>q.img)){const B=sc.box,r=sc.cv.getBoundingClientRect(),k=sc.cv.width/Math.max(1,r.width),u=B?((e.clientX-r.left)*k-B[0])/B[2]:.5,v=B?((e.clientY-r.top)*k-B[1])/B[3]:.5;let c=-1,best=1e9;sc.cl.forEach((q,i)=>{if(!q.img)return;const a=q.T.pos||[.5,.5],dd=Math.hypot(a[0]-u,a[1]-v);if(dd<best){best=dd;c=i;}});sc.ft=d.f;sc.tp={t0:0,s:performance.now(),c};}imxWake();}};
 root.addEventListener('pointerdown',sc.on.down);root.addEventListener('pointermove',sc.on.move);root.addEventListener('pointerup',sc.on.up);root.addEventListener('pointercancel',sc.on.up);}
function srPlayFrame(sc,k,a,Q){ const o=Q?Q.T:sc.rec.orb,B=sc.box;if(!B||a<=0)return;const x=sc.x;x.globalAlpha=a;x.drawImage(Q?Q.img:sc.img,(k%o.cols)*o.w,Math.floor(k/o.cols)*o.h,o.w,o.h,B[0],B[1],B[2],B[3]);}
function srPlayTick(sc,p,dt){ imxHabTick(sc,p,dt);if(!sc.img||sc.dead)return;const cv=sc.cv,x=sc.x,o=sc.rec.orb;
 const set=imxSm(imxSeg(p,.74,1)),fin=imxSeg(p,.14,.32),fly=imxSm(imxSeg(p,.22,.86)),cw=cv.clientWidth,ch=cv.clientHeight,d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,1.5);
 if(sc.vw!==cw||sc.vh!==ch||sc.pw<0){sc.vw=cw;sc.vh=ch;sc.pw=sc.pn.offsetWidth/Math.max(1,cw);cv.width=Math.max(2,Math.round(cw*d));cv.height=Math.max(2,Math.round(ch*d));}
  const wide=cw>760,aw=cw*(1-(wide?sc.pw*set:0)),ah=ch*(1-(wide?0:.42*set)),fit=.9*Math.min(aw/o.w,ah/o.h)*imxMix(.35,1,fly),w=o.w*fit,h=o.h*fit;
 sc.bw=w;sc.box=[((aw-w)/2)*d,((ah-h)/2+(1-fly)*ch*.06)*d,w*d,h*d];
  if(dt>0&&!sc.dr){sc.fv+=((sc.ft-sc.f)*90-sc.fv*16)*dt;sc.f=imxCl(sc.f+sc.fv*dt,0,o.n-1);if(Math.abs(sc.ft-sc.f)<.002&&Math.abs(sc.fv)<.002){sc.f=sc.ft;sc.fv=0;}}else if(sc.dr){sc.f=sc.ft;sc.fv=0;}
 if(IMX.arr&&!sc.dr&&cv.style.cursor!=='grab')cv.style.cursor='grab';
  if(IMX.arr&&!sc.cl){sc.cl=['c0','c1','c2','c3'].map(k=>sc.rec[k]).filter(Boolean).map(T=>({T,img:null}));sc.cl.reduce((p,q)=>p.then(()=>{if(sc.dead)return;const im=new Image();im.decoding='async';im.src=q.T.u;return(im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b;})).then(()=>{if(!sc.dead)q.img=im;},e=>console.warn(e));}),Promise.resolve());}const T=sc.tp&&sc.cl&&sc.cl[sc.tp.c]&&sc.cl[sc.tp.c].T;if(sc.tp&&!T)sc.tp=null;
 let tf=-1;if(sc.tp){const mid=(o.n-1)/2,now=performance.now();sc.ft=mid;if(!sc.tp.t0&&(Math.abs(sc.f-mid)<.08||now-sc.tp.s>600)){sc.tp.t0=now;sc.f=mid;sc.fv=0;}if(sc.tp.t0){tf=Math.floor((now-sc.tp.t0)/(T.dur||100));if(tf>=T.n){sc.tp=null;tf=-1;}}}
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,cv.width,cv.height);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 if(tf>=0)srPlayFrame(sc,tf,fin,sc.cl[sc.tp.c]);else{const k0=Math.floor(sc.f),u=sc.f-k0;srPlayFrame(sc,k0,fin);if(u>.001&&k0+1<o.n)srPlayFrame(sc,k0+1,fin*u);}x.globalAlpha=1;sc.tf=tf;sc.n++;}
function srPlayDone(sc){sc.dead=true;const root=IMX.scEl;if(sc.on&&root){root.removeEventListener('pointerdown',sc.on.down);root.removeEventListener('pointermove',sc.on.move);root.removeEventListener('pointerup',sc.on.up);root.removeEventListener('pointercancel',sc.on.up);}sc.on=null;
 if(sc.img){sc.img.src='';sc.img=null;}(sc.cl||[]).forEach(q=>{if(q.img)q.img.src='';q.img=null;});sc.cl=null;sc.tp=null;if(sc.cv){sc.cv.width=sc.cv.height=0;}sc.x=null;sc.rec=null;}
function amPdvNew(host,stub,o){
 o=o||{};amPdvCss();const P={id:'pdv'+(++AM_PDV.seq),host,stub:stub||null,o,T:null,cv:null,pd:null,st:'still',why:'',seq:0,dead:false,raf:0,lt:0,seen:true,ms:0,win:[],n:0};
 host.innerHTML='<div class="pdv">'+amPdCard(stub,o.name||'')+'<div class="pdv-msg" hidden></div></div>';P.box=host.firstChild;P.still=P.box.firstChild;P.msg=P.box.lastChild;
 P.msg.addEventListener('click',e=>{if(e.target.closest('[data-pdv="retry"]')){e.stopPropagation();amPdvRetry(P);}});return P;}
function amPdvCss(){ if(document.getElementById('pdv-css'))return;const st=document.createElement('style');st.id='pdv-css';st.textContent=".pdv{position:relative;width:100%;height:100%;border-radius:14px;overflow:hidden}\n.pdv>.pdl{position:absolute;inset:0}\n.pdv-cv{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .26s;touch-action:none;cursor:grab}\n.pdv.live .pdv-cv{opacity:1}.pdv-cv.drag{cursor:grabbing}\n.pdv-msg{position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;font:700 11px var(--f-mono);letter-spacing:.06em;color:#fff;background:#000b;padding:6px 10px;border-radius:14px}\n.pdv-msg[hidden],.imx-ac-it .pdv-msg{display:none}.pdv-msg button{border:1px solid #fff;background:none;color:#fff;font:inherit;padding:2px 8px;min-height:24px;cursor:pointer}\n.pdv-ly{position:absolute;right:8px;top:8px;z-index:2;font:700 11px var(--f-mono);letter-spacing:.06em;color:#fff;background:#000b;border:1px solid #fff8;border-radius:14px;padding:4px 10px;min-height:28px;cursor:pointer}\n@media (prefers-reduced-motion:reduce){.pdv-cv{transition:none}}";document.head.appendChild(st);}
function amPdvTxt(k){ return({loading:['載入互動版本…',0],gpu:['這台裝置先看循環',0],quota:['養殖艙的水正在動，這裡先看循環',1],slow:['這台裝置畫互動版本會卡，先看循環',1],kill:['上次開到這裡網頁被關掉了，先看循環',1],lost:['畫面被系統收回了',1],data:['互動版本讀不到',1],pack:['互動版本載入失敗',1],build:['互動版本建不起來',1]})[k]||null;}
function amPdvKey(eng){return'product-'+(eng==='candy'?'candy':'tank');}
function amPdvGrade(eng){ const k=amPdvKey(eng);return AM_PDV.G[k]||(AM_PDV.G[k]=gqNew(k,{n:5,sure:[2,4],slow:AM_PDV_CFG.slow,warm:30,warmMs:2500,probe:30}));}
function amPdvCan(stub){ if(!stub||!stub.p)return'data';if(stub.mode==='layer')return'layer';const g=gqGpu();if(!g.gl1||g.soft)return'gpu';const G=amPdvGrade(stub.eng);if(G.out)return G.why==='kill'?'kill':'slow';return glqCan('product')?'':'quota';}
function amPdvSet(P,st,why){ P.st=st;P.why=why||'';const m=P.msg,t=amPdvTxt(st==='loading'?'loading':P.why);if(P.still)amPdCardOn(P.still,st!=='live'&&P.o.loop!==false);
 if(m){if(t&&st!=='live'){m.hidden=false;m.innerHTML='<span>'+H(t[0])+'</span>'+(t[1]?'<button type="button" data-pdv="retry">再試一次</button>':'');}else{m.hidden=true;m.innerHTML='';}}
 P.box.classList.toggle('live',st==='live');if(typeof P.o.onState==='function')try{P.o.onState(P);}catch(e){console.error(e);}}
function amPdvGest(pd,eng){ const ix=amPdIx(pd&&pd.ix);return eng==='candy'?{shake:ix.shake,turn:ix.turn,flip:ix.flip,tilt:ix.tilt}:{tap:ix.tap,shake:ix.shake,turn:ix.turn,grab:ix.grab,tilt:ix.tilt,zoom:false};}
async function amPdvBuild(cv,pd,onLost,ni){ if(pd.mode==='layer')return amPdLyBuild(cv,pd,onLost,ni);const al=amShShellAlias(pd.shell),sh=al.shell,eng=amShEng(sh);let T=null;
 const fitW=(k,a,f)=>{if(!a){T.setWall(k,null);return;}const G=T._.GEO,W=2*G.w,Hh=G.H,D=2*G.d,d=k==='floor'?[W,D]:k==='back'?[W,Hh]:[D,Hh];T.setWall(k,amShFitArt(a,d[0],d[1],f||'cover'));};
 try{if(eng==='tank'){T=amTank(cv,{art:null,cfg:null,onLost});if(sh==='fill'){const a=await amPdArt(pd.art);if(!a)throw new Error(TERMS.mainImg+'讀不到');T.setArt(a);}else T.setCfg(amShBase(sh),true);
   const f=pd.nodes[0]&&pd.nodes[0].form,R=f&&amShRegGet('form',f.k),vf=al.vf||(R&&R.vf?f.k:'');if(vf&&(sh==='tank'||sh==='sphere')&&amShRegGet('form',vf)){T.setArt(amShVfArt(vf));T.setCfg(amShVfCfg(vf),true);}
   T.__miss=await amPdApply(T,pd,{wall:fitW});}
  else{T=amCandy(cv,{onLost});T.setCfg(amShBase(sh),true);const a=await amPdArt(pd.art);if(!a)throw new Error(TERMS.mainImg+'讀不到');await T.setArt(a);T.__miss=await amPdApply(T,pd,{back:(b,f)=>T.setBack(b?amShFitArt(b,a.w,a.h,f||'cover'):null)});}
  T.__eng=eng;return T;}catch(e){if(T)try{T.destroy();}catch(_){}throw e;}}
async function amPdvStart(P){ if(!P||P.dead||P.st==='live'||P.st==='loading')return P&&P.st==='live';const seq=++P.seq,st=P.stub;const no=why=>{if(seq===P.seq&&!P.dead)amPdvSet(P,'still',why);return false;};
 const c0=amPdvCan(st);if(c0)return no(c0);amPdvSet(P,'loading','');
 let pd=null,ok=false;try{[pd,ok]=await Promise.all([amPdPubGet(st),amEngNeed()]);}catch(e){console.warn(e);}if(seq!==P.seq||P.dead)return false;if(!pd)return no('data');if(!ok)return no('pack');if(pd.mode==='layer'&&!amPdLyNodes(pd).length)return no('layer');
 if(!glqAsk('product',{id:P.id,free:()=>amPdvStop(P,'quota'),alive:()=>!P.dead&&P.host.isConnected&&P.st!=='still'}))return no('quota');
 const gk=amPdvKey(st.eng);gqGuardArm(gk);const cv=document.createElement('canvas');cv.className='pdv-cv';P.box.insertBefore(cv,P.msg);let T=null;AM_PDV.made++;
 try{T=await amPdvBuild(cv,pd,()=>{if(P.T===T)amPdvStop(P,'lost');},P.ni||0);}catch(e){console.warn(e);}
 if(seq!==P.seq||P.dead||!T){if(T){try{T.destroy();}catch(e){}}AM_PDV.dead++;cv.width=cv.height=1;cv.remove();glqDrop('product',P.id);gqGuardPass(gk);return no('build');}
 P.T=T;P.cv=cv;P.pd=pd;P.eng=T.__eng;P.gk=gk;P.t0=performance.now();T.gest(amPdvGest(pd,P.eng));T.quality({lazy:true});const G=amPdvGrade(P.eng);gqWarm(G);if(AM_PDV_CFG.grade)amPdvApply(P);
 AM_PDV.live++;AM_PDV.last=P;P.lt=0;P.win=[];P.n=0;P.seen=true;amPdvSet(P,'live',''); if(pd.mode==='layer'){amPdvWm(P,true);amPdvLyBtn(P);}cancelAnimationFrame(P.raf);P.raf=requestAnimationFrame(t=>amPdvLoop(P,t));return true;}
function amPdvApply(P){ const G=amPdvGrade(P.eng),T=P.T;if(!T)return;T.quality({scale:G.on[1]?.5:G.on[0]?.75:1,step:G.on[2]?2:1,caus:G.on[3]?0:1,foam:G.on[3]?0:1,still:!!G.on[4]});if(P.eng==='candy'&&T._&&T._.fit)T._.fit();}
function amPdvLoop(P,t){ if(P.dead||P.st!=='live'||!P.T)return;P.raf=requestAnimationFrame(t2=>amPdvLoop(P,t2));const T=P.T;
 const seen=gqSeen(P.host,'product');if(seen!==P.seen){P.seen=seen;T.quality({hold:!seen});P.lt=0;}if(!seen)return;if(T.lost()){amPdvStop(P,'lost');return;}
 if(P.lt){const dt=t-P.lt;P.n++;if(dt<1000){const a=P.win;a.push(dt);if(a.length>60)a.shift(); 
   if((P.eng==='candy'||!AM_PDV_CFG.grade)&&a.length>=AM_PDV_CFG.win&&t-P.t0>AM_PDV_CFG.warmMs&&gqMed(a.slice(-AM_PDV_CFG.win))>AM_PDV_CFG.bad){gqOut(amPdvGrade(P.eng),'slow');amPdvStop(P,'slow');return;}
   if(AM_PDV_CFG.grade){const G=amPdvGrade(P.eng),r=gqNote(G,dt);if(r==='down')amPdvApply(P);else if(r==='bottom'){ amPdvApply(P);gqOut(G,'slow');amPdvStop(P,'slow');return;}}}}P.lt=t;}
function amPdvStop(P,why){ if(!P)return;P.seq++;cancelAnimationFrame(P.raf);P.raf=0;const T=P.T;P.T=null;P.pd=null;if(T){try{T.destroy();}catch(e){console.warn(e);}AM_PDV.dead++;AM_PDV.live=Math.max(0,AM_PDV.live-1);}
 if(P.cv){P.cv.width=P.cv.height=1;P.cv.remove();P.cv=null;} if(P.lyb){P.lyb.remove();P.lyb=null;}if(AM_PDV.wm&&AM_PDV.wm.has(P.id))amPdvWm(P,false);glqDrop('product',P.id);if(P.gk)gqGuardPass(P.gk);gqSeen(null,'product');if(!P.dead)amPdvSet(P,'still',why||'');}
function amPdvRetry(P){ const eng=P.stub&&P.stub.eng,G=amPdvGrade(eng);if(G.out)gqReset(amPdvKey(eng),G);amPdvStop(P,'');return amPdvStart(P);}
function amPdvRedo(P){ if(!P||P.dead)return false;amPdvStop(P,'');return amPdvStart(P);}
function amPdvKill(P){ if(!P||P.dead)return;amPdvStop(P,'');P.dead=true;if(AM_PDV.last===P)AM_PDV.last=null;if(P.host)P.host.innerHTML='';}
function amPdLyNodes(pd){return((pd&&pd.nodes)||[]).map((n,i)=>amShLyEng(n)?i:-1).filter(i=>i>=0);}
async function amPdLyMake(cv,A,n,o){o=o||{};const eng=amShLyEng(n);if(!eng)throw new Error('這個節點沒有引擎');const art=amShLyArt(n.on||A.layers.map(amShLyKey),A);if(!art)throw new Error('這個節點的圖層找不到了');let T=null;
 try{if(eng==='tank'){T=amTank(cv,{art:null,cfg:null,onLost:o.onLost});T.setArt(art);T.setCfg(amShBase('fill'));}else{T=amCandy(cv,{onLost:o.onLost});T.setCfg(amShBase('candy'),true);await T.setArt(art);}
  T.__miss=await amPdNodeApply(T,n,eng,null,{}); const fl=art.meta&&art.meta.floor;await amShMaskApply(T,A,amShLyBox(n,A),fl?null:n.mask||null);T.__eng=eng;return T;}
 catch(e){if(T)try{T.destroy();}catch(_){}throw e;}}
async function amPdLyBuild(cv,pd,onLost,ni){const L=amPdLyNodes(pd);if(!L.length)throw new Error('沒有可以玩的節點');const A=await amPdArt(pd.art);if(!A||!A.layers||!A.layers.length)throw new Error(TERMS.mainImg+'讀不到');
 return amPdLyMake(cv,A,pd.nodes[L[((+ni||0)%L.length+L.length)%L.length]],{onLost});}
async function amPdLyLoop(A,nodes){const n=(nodes||[]).find(x=>amShLyEng(x));if(!A||!n)return null;const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;left:-2400px;top:0;width:480px;height:480px;pointer-events:none';document.body.appendChild(cv);let T=null;
 try{T=await amPdLyMake(cv,A,n);await new Promise(r=>setTimeout(r,500));return await amPdLoop(T,T.__eng);}catch(e){console.warn(e);return null;}
 finally{if(T)try{T.destroy();}catch(e){}cv.width=cv.height=1;cv.remove();}}
function amPdvLyBtn(P){if(P.lyb){P.lyb.remove();P.lyb=null;}const N=P.pd?amPdLyNodes(P.pd).length:0;if(P.st!=='live'||N<2)return;const b=document.createElement('button');b.type='button';b.className='pdv-ly';
 b.textContent='換一個（'+((P.ni||0)%N+1)+'／'+N+'）';b.title='這件成品加工了好幾個地方，換下一個來玩';b.addEventListener('click',e=>{e.stopPropagation();P.ni=((P.ni||0)+1)%N;amPdvRedo(P);});P.box.appendChild(b);P.lyb=b;}
function amPdvWm(P,on){const S=AM_PDV.wm||(AM_PDV.wm=new Set());if(on)S.add(P.id);else S.delete(P.id);let c=document.getElementById('pdv-wm');
 if(!S.size){if(c){c.remove();removeEventListener('resize',amPdvWmFit);}return;}
 if(!c){c=document.createElement('canvas');c.id='pdv-wm';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000';document.body.appendChild(c);addEventListener('resize',amPdvWmFit);amPdvWmFit();}}
function amPdvWmFit(){const c=document.getElementById('pdv-wm');if(!c||typeof tpvOverlay!=='function')return;const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight),C=tpvPubCfg(),tk=c.__tk=(c.__tk||0)+1;
 tpvOverlay(Object.assign({},C,{opP:+C.opP>0?C.opP:.16}),w,h).then(s=>{if(!c.isConnected||tk!==c.__tk||!s)return;c.width=w;c.height=h;const x=c.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(s,0,0);}).catch(e=>console.warn(e));}
;GH_PK["imx"].ok=1;