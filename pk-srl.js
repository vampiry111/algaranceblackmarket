function srLoopRun(cv,L,o){

 const st={img:null,raf:0,vis:true,t0:0,k:-1,dead:false},x=cv.getContext('2d'),rm=imxRM(),im=new Image();im.decoding='async';im.src=L.u;
 const draw=k=>{const r=cv.getBoundingClientRect(),d=Math.min((typeof devicePixelRatio==='number'&&devicePixelRatio)||1,2),W=Math.max(2,Math.round(r.width*d)),H=Math.max(2,Math.round(r.height*d));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  const s=(o.fit==='contain'?Math.min:Math.max)(W/L.w,H/L.h),w=L.w*s,h=L.h*s,p=o.pos||[.5,.5];x.clearRect(0,0,W,H);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(st.img,(k%L.cols)*L.w,Math.floor(k/L.cols)*L.h,L.w,L.h,(W-w)*p[0],(H-h)*p[1],w,h);st.k=k;};
 const tick=now=>{st.raf=0;if(st.dead||!st.img)return;if(!st.t0)st.t0=now;const k=Math.floor((now-st.t0)/(L.dur||100))%L.n;if(k!==st.k)draw(k);if(!rm&&st.vis&&!document.hidden)st.raf=requestAnimationFrame(tick);};
 const go=()=>{if(!st.dead&&!st.raf&&st.img&&!rm)st.raf=requestAnimationFrame(tick);};
 const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(es=>{st.vis=es.some(e=>e.isIntersecting);go();}):null;if(io)io.observe(cv);
 const vis=()=>{if(!document.hidden)go();};document.addEventListener('visibilitychange',vis);
 (im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b;})).then(()=>{if(st.dead)return;st.img=im;draw(0);if(o.first)o.first();go();},e=>{if(!st.dead&&o.fail)o.fail(e);});
 return{st,stop(){st.dead=true;cancelAnimationFrame(st.raf);st.raf=0;if(io)io.disconnect();document.removeEventListener('visibilitychange',vis);st.img=null;im.src='';}};}
function srHomeGo(code){ 
 const box=document.getElementById('hm'),v=box&&box.querySelector('.hm-ow-view'),r=srRecOf(code,'loop');if(!v||!r)return;srHomeOff();
 const cv=document.createElement('canvas');cv.className='hm-ow-gl sr-hm';cv.setAttribute('aria-hidden','true');v.appendChild(cv);
 const P=srLoopRun(cv,r.loop,{fit:'cover',pos:[.5,.62],first:()=>{const h=window.srH;if(h&&h.cv===cv)hmwMode(1);},fail:()=>{const h=window.srH;if(h&&h.cv===cv)srHomeOff();}});window.srH={code,cv,P};}
function srHomeOff(){ const h=window.srH;if(!h)return;window.srH=null;h.P.stop();h.cv.remove();hmwMode(0);}
function srHomeAttach(box){ const h=window.srH;if(!h)return false;const v=box&&box.querySelector('.hm-ow-view');
 if(!v||h.code!==HM.code){srHomeOff();return false;}if(h.cv.parentNode!==v)v.appendChild(h.cv);hmwMode(1);return true;}
function srCardPlay(c,code){ const r=srRecOf(code,'card'),box=c.querySelector('.rl-img');if(!r||!box||c.querySelector('.sr-cv'))return;
 const cv=document.createElement('canvas');cv.className='sr-cv';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;left:4%;top:4%;width:92%;height:92%;pointer-events:none';box.appendChild(cv);const img=box.querySelector('img');
 const P=srLoopRun(cv,r.card,{fit:'contain',first:()=>{if(img)img.style.opacity='0';}});
 const end=()=>{c.removeEventListener('pointerleave',end);P.stop();cv.remove();if(img)img.style.opacity='';};c.addEventListener('pointerleave',end);}
;GH_PK["srl"].ok=1;