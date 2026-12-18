function ftLfAst(){ return[[FT_LF.av,'imx/lift.mp4'],[FT_LF.ae,'imx/lift-end.jpg'],[FT_LF.ad,'imx/lift-depth.png']];}
function ftLfSrc(){ if(FT_LF.src)return FT_LF.src;const A=ftLfAst();
 return typeof window!=='undefined'&&window.GL_STATIC?{v:A[0][1],e:A[1][1],d:A[2][1]}:{v:'/_blob/'+A[0][0],e:'/_blob/'+A[1][0],d:'/_blob/'+A[2][0]};}
function ftLfBlob(){ if(FT_LF.blob)return FT_LF.blob;
 return FT_LF.blob=fetch(ftLfSrc().v).then(r=>{if(!r.ok)throw new Error('電梯影片 '+r.status);return r.blob();}).then(b=>URL.createObjectURL(/^video\//.test(b.type)?b:new Blob([b],{type:'video/mp4'}))).catch(e=>{FT_LF.blob=null;throw e;});}
function ftLfImg(u){return new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=()=>no(new Error('圖載不到：'+u));i.src=u;});}
function ftLfSeen(){ FT_LF.seen=1;try{sessionStorage.setItem(FT_LF.ss,'1');}catch(e){}}
function ftLfCss(){ 
 if(document.getElementById('ft-lf-css'))return;const st=document.createElement('style');st.id='ft-lf-css';const m='#6ef2cf';
 st.textContent=`.ft-lf{position:absolute;grid-row:1/2;grid-column:1/-1;inset:-26px -28px -12px -62px;z-index:-1;overflow:hidden;pointer-events:none;-webkit-mask:linear-gradient(#000 calc(100% - 44px),#0000);mask:linear-gradient(#000 calc(100% - 44px),#0000)}
.ft-lf-pl,.ft-lf canvas,.ft-lf video,.ft-lf-sh{position:absolute;inset:0;width:100%;height:100%;display:block}
.ft-lf-pl{background:center/cover no-repeat;opacity:0;transition:opacity .6s}.ft-lf.on .ft-lf-pl{opacity:1}
.ft-lf canvas{opacity:0}.ft-lf.gl canvas{opacity:1}
.ft-lf video{object-fit:cover;opacity:0}.ft-lf.ride.rdy video{opacity:1}
.ft-lf-sh{opacity:0;transition:opacity .8s;background:linear-gradient(90deg,#071314e6 0,#071314b8 36%,#07131466 64%,#07131424 100%),linear-gradient(180deg,#07131400 48%,#091113 100%)}.ft-lf.deck .ft-lf-sh{opacity:1}
.ft-lf.ride{z-index:9;pointer-events:auto;cursor:pointer;background:#0b1719}.ft-lf.ride .ft-lf-pl{opacity:0}
.ft-lf-hud{position:absolute;left:84px;bottom:46px;display:none;color:#eafff7;font:10px/1.4 var(--f-mono,monospace);letter-spacing:.24em;text-shadow:0 0 12px #000}
.ft-lf.ride .ft-lf-hud{display:block}.ft-lf-hud span{display:block;color:${m}}
.ft-lf-hud b{display:block;font:800 54px/1.05 var(--f-wide,'Syne',sans-serif);letter-spacing:0;font-variant-numeric:tabular-nums}
.ft-lf-hud i{display:block;width:180px;height:3px;background:#ffffff2e;margin:4px 0 8px}.ft-lf-hud u{display:block;height:100%;background:${m};transform-origin:0 50%;transform:scaleX(0)}.ft-lf-hud em{font-style:normal}
.ft-lf-skip{position:absolute;right:46px;bottom:46px;display:none;background:#06100fb3;border:1px solid ${m}88;color:#e4f0ec;font:10px var(--f-mono,monospace);letter-spacing:.2em;padding:8px 14px;min-height:32px;cursor:pointer}
.ft-lf.ride .ft-lf-skip{display:block}.ft-lf-skip:hover{background:${m};color:#06100f}.ft-lf-skip:focus-visible{outline:2px solid ${m};outline-offset:3px}
.farm-tank.ft-lf-ride .ft-l,.farm-tank.ft-lf-ride .ft-r{visibility:hidden}
.farm-tank.ft-lf-in .ft-l,.farm-tank.ft-lf-in .ft-r{animation:ftLfUp .8s cubic-bezier(.2,.8,.2,1) both}.farm-tank.ft-lf-in .ft-r{animation-delay:.12s}
@keyframes ftLfUp{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
@media (max-width:760px){.ft-lf{grid-row:1/3;inset:-20px -14px -12px -40px}.ft-lf-sh{background:linear-gradient(180deg,#071314cc 0,#071314b3 55%,#091113 100%)}.ft-lf-hud{left:56px}.ft-lf-skip{right:20px}}
@media (prefers-reduced-motion:reduce){.farm-tank.ft-lf-in .ft-l,.farm-tank.ft-lf-in .ft-r{animation:none}.ft-lf-pl,.ft-lf-sh{transition:none}}`;document.head.appendChild(st);}
function ftLfRun(){ const el=FT_LF.el;if(!el)return;ftLfCss();el.removeAttribute('style');const S=ftLfSrc(),vid=FT_LF.mode==='video';
 el.innerHTML=`<div class="ft-lf-pl" aria-hidden="true"></div>${vid?'<video muted playsinline preload="auto" aria-hidden="true"></video>':''}<div class="ft-lf-sh" aria-hidden="true"></div>${vid?'<div class="ft-lf-hud" aria-hidden="true"><span>LIFT 07 ▲ OBSERVATION DECK</span><b>LV 00</b><i><u></u></i><em>SEALED TUBE · 封閉段</em></div><button type="button" class="ft-lf-skip">跳過 ›</button>':''}`;
 (FT_LF.img||(FT_LF.img=ftLfImg(S.e))).then(()=>{if(FT_LF.el!==el)return;el.querySelector('.ft-lf-pl').style.backgroundImage=`url("${S.e}")`;el.classList.add('on');}).catch(e=>{FT_LF.img=null;console.warn(e);});
 if(!vid){el.classList.add('deck');ftLfParOn(true);return;}
 FT_LF.st='ride';el.classList.add('ride');el.addEventListener('click',e=>{if(FT_LF.st!=='ride')return;e.preventDefault();e.stopPropagation();ftLfLand();});
 const v=FT_LF.v=el.querySelector('video'),fail=e=>{if(FT_LF.v!==v)return;console.warn('電梯影片播不了，直接到甲板',e);ftLfLand();};
 FT_LF.tm=setTimeout(()=>fail(new Error('等太久')),FT_LF.wait);
 v.addEventListener('error',()=>{if(FT_LF.v!==v)return;if(!FT_LF.direct&&String(v.src).startsWith('blob:')){FT_LF.direct=1;v.src=S.v;return;}fail(v.error);});
 v.addEventListener('ended',()=>{if(FT_LF.v===v)ftLfLand();});
 v.addEventListener('loadeddata',()=>{if(FT_LF.v!==v)return;clearTimeout(FT_LF.tm);v.playbackRate=FT_LF.rate;
  v.play().then(()=>{if(FT_LF.v!==v)return;el.classList.add('rdy'); if(ftLfParCan()&&!FT_LF.dimg)FT_LF.dimg=ftLfImg(S.d).catch(e=>{FT_LF.dimg=null;throw e;});FT_LF.tm=setTimeout(()=>{if(FT_LF.v===v)ftLfLand();},FT_LF.cap);ftLfWake();},fail);},{once:true});
 if(FT_LF.direct)v.src=S.v;else ftLfBlob().then(u=>{if(FT_LF.v===v)v.src=u;},()=>{if(FT_LF.v!==v)return;FT_LF.direct=1;v.src=S.v;});}
function ftLfWake(){if(!FT_LF.raf)FT_LF.raf=requestAnimationFrame(ftLfTick);}
function ftLfResume(){ const v=FT_LF.v;if(FT_LF.st!=='ride'||!v||!FT_LF.el.classList.contains('rdy'))return;if(v.paused&&!v.ended){const p=v.play();if(p&&p.catch)p.catch(()=>{});}ftLfWake();}
function ftLfTick(){ FT_LF.raf=0;const v=FT_LF.v,el=FT_LF.el;if(!v||!el||FT_LF.st!=='ride')return;const d=v.duration||2.6,u=Math.min(1,v.currentTime/d);
 ftLfHud(el,u);const k=Math.max(0,Math.min(1,(u-FT_LF.slowAt)/(1-FT_LF.slowAt))),r=FT_LF.rate*(1-(1-FT_LF.slow)*k*k*(3-2*k));if(Math.abs(v.playbackRate-r)>.004)v.playbackRate=r;
 if(v.ended||u>=.998){ftLfLand();return;}FT_LF.raf=requestAnimationFrame(ftLfTick);}
function ftLfHud(el,u){ const e=x=>(1-Math.pow(1-x,3.2))*Math.pow(x,.55),h=el.querySelector('.ft-lf-hud');if(!h)return;const sp=Math.min(1,(e(Math.min(1,u+.02))-e(Math.max(0,u-.02)))/.04/1.75);
 h.querySelector('b').textContent='LV '+String(Math.round(e(u)*12)).padStart(2,'0');h.querySelector('u').style.transform=`scaleX(${sp.toFixed(3)})`;h.querySelector('em').textContent=u<.2?'SEALED TUBE · 封閉段':u<.78?'CANOPY · 樹冠層':'ARRIVING · 觀測甲板';}
function ftLfLand(){ const el=FT_LF.el;if(!el||FT_LF.st==='deck')return;clearTimeout(FT_LF.tm);cancelAnimationFrame(FT_LF.raf);FT_LF.raf=0;FT_LF.st='deck';ftLfSeen();
 ftLfVidOff();el.classList.remove('ride','rdy');el.classList.add('deck');const t=el.closest('.farm-tank');if(t){t.classList.remove('ft-lf-ride');void t.offsetWidth;t.classList.add('ft-lf-in','ft-lf-deck');}ftLfParOn(true);}
function ftLfVidOff(){const v=FT_LF.v;FT_LF.v=null;if(!v)return;try{v.pause();v.removeAttribute('src');v.load();}catch(e){}v.remove();}
function ftLfOff(){ clearTimeout(FT_LF.tm);cancelAnimationFrame(FT_LF.raf);FT_LF.raf=0;ftLfVidOff();ftLfParKill();if(FT_LF.el)FT_LF.el.remove();FT_LF.el=null;FT_LF.st='';}
function ftLfParCan(){ if(imxRM()||imxPhone())return false;const g=gqGpu();return g.gl1&&!g.soft;}
function ftLfParOn(kick){ const el=FT_LF.el;if(!el||!ftLfParCan())return;
 if(!GLQ.kinds.lift)glqKind('lift',{max:1,yield:['pod','product','imx']});const S=ftLfSrc();
 Promise.all([FT_LF.img||(FT_LF.img=ftLfImg(S.e)),FT_LF.dimg||(FT_LF.dimg=ftLfImg(S.d))]).then(([a,b])=>{if(FT_LF.el!==el||FT_LF.st!=='deck')return;
  if(!glqAsk('lift',{free:()=>ftLfParKill(),alive:()=>!!FT_LF.P&&FT_LF.P.el===FT_LF.el}))return;
  const s=FT_LF.P||(FT_LF.P=ftLfParBuild(el,a,b));if(!s){glqDrop('lift');return;}s.x=s.y=s.vx=s.vz=0;s.z=kick?0:1;s.vy=kick?-FT_LF.kick:0;s.last=0;ftLfParFit(s);ftLfParDraw(s);el.classList.add('gl');ftLfParWake(s);
 }).catch(e=>{FT_LF.dimg=null;console.warn('透視阻尼用不了，維持靜止的底圖',e);});}
function ftLfParBuild(el,a,b){ const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');let gl=null;
 try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}if(!gl)return null;
 const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',FS=`precision mediump float;varying vec2 v;uniform sampler2D uI,uD;uniform vec2 uM,uC;uniform float uZ;
void main(){vec2 uv=(v-.5)*uC/uZ+.5;vec2 q=uv;for(int i=0;i<8;i++){float d=texture2D(uD,q).r;q=uv+uM*(d-${FT_LF.focus.toFixed(2)});}gl_FragColor=texture2D(uI,clamp(q,.001,.999));}`;
 const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);[a,b].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([k,x])=>gl.texParameteri(gl.TEXTURE_2D,k,x));});
 gl.uniform1i(gl.getUniformLocation(pr,'uI'),0);gl.uniform1i(gl.getUniformLocation(pr,'uD'),1);
 const s={el,cv,gl,ar:a.naturalWidth/Math.max(1,a.naturalHeight),uM:gl.getUniformLocation(pr,'uM'),uC:gl.getUniformLocation(pr,'uC'),uZ:gl.getUniformLocation(pr,'uZ'),x:0,y:0,z:1,vx:0,vy:0,vz:0,tx:0,ty:0,raf:0,last:0,draws:0,cx:1,cy:1};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(FT_LF.P===s)ftLfParKill();});
 if(typeof ResizeObserver==='function'){s.ro=new ResizeObserver(()=>{if(FT_LF.P===s){ftLfParFit(s);ftLfParDraw(s);}});s.ro.observe(el);}
 if(!FT_LF.pm){FT_LF.pm=1;document.addEventListener('pointermove',ftLfPtr,{passive:true});document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&FT_LF.P){FT_LF.P.tx=FT_LF.P.ty=0;ftLfParWake(FT_LF.P);}},{passive:true});}
 el.querySelector('.ft-lf-pl').after(cv);return s;}
function ftLfParFit(s){ const r=s.el.getBoundingClientRect(),d=Math.min(1.5,devicePixelRatio||1),w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));
 if(s.cv.width!==w||s.cv.height!==h){s.cv.width=w;s.cv.height=h;s.gl.viewport(0,0,w,h);}const ah=r.width/Math.max(1,r.height);s.cx=ah>s.ar?1:ah/s.ar;s.cy=ah>s.ar?s.ar/ah:1;}
function ftLfParDraw(s){const g=s.gl,A=FT_LF.amp;g.uniform2f(s.uM,s.x*A[0],-s.y*A[1]);g.uniform2f(s.uC,s.cx,s.cy);g.uniform1f(s.uZ,1+FT_LF.zoom*s.z);g.drawArrays(g.TRIANGLE_STRIP,0,4);s.draws++;}
function ftLfParWake(s){if(!s.raf)s.raf=requestAnimationFrame(t=>ftLfParTick(s,t));}
function ftLfParTick(s,t){ s.raf=0;const on=FT_LF.P===s&&FT_LF.st==='deck'&&s.cv.isConnected&&!document.hidden&&s.el.offsetParent!==null;if(!on){s.last=0;return;}
 const dt=Math.min(.05,s.last?(t-s.last)/1000:.016),k=POD_LV.k,c=POD_LV.c;s.last=t;
 s.vx+=((s.tx-s.x)*k-s.vx*c)*dt;s.x+=s.vx*dt;s.vy+=((s.ty-s.y)*k-s.vy*c)*dt;s.y+=s.vy*dt;s.vz+=((1-s.z)*k*.35-s.vz*c*.8)*dt;s.z+=s.vz*dt;ftLfParDraw(s);
 if(Math.abs(s.tx-s.x)+Math.abs(s.ty-s.y)+Math.abs(1-s.z)<.002&&Math.abs(s.vx)+Math.abs(s.vy)+Math.abs(s.vz)<.004){s.last=0;return;}s.raf=requestAnimationFrame(t2=>ftLfParTick(s,t2));}
function ftLfPtr(e){ const s=FT_LF.P;if(!s||e.pointerType==='touch')return;const r=s.el.getBoundingClientRect(),inn=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
 const tx=inn?Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2)):0,ty=inn?Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2)):0;if(tx===s.tx&&ty===s.ty)return;s.tx=tx;s.ty=ty;ftLfParWake(s);}
function ftLfParKill(){const s=FT_LF.P;FT_LF.P=null;if(!s)return;cancelAnimationFrame(s.raf);try{if(s.ro)s.ro.disconnect();}catch(e){}s.el.classList.remove('gl');s.cv.remove();try{const x=s.gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();}catch(e){}glqDrop('lift');}
;GH_PK["lift"].ok=1;