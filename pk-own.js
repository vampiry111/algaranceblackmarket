function ownCssText(){return`.owndrw{position:fixed;inset:0;z-index:1250;display:flex;justify-content:flex-end}
.owndrw .own-bk{position:absolute;inset:0;background:color-mix(in srgb,var(--ink) 28%,transparent)}
.owndrw .own-pn{position:relative;width:min(400px,100vw);height:100%;overflow:auto;background:var(--panel);color:var(--ink);border-left:2px solid var(--ink);padding:18px 18px 28px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;animation:ownIn .22s ease-out}
@keyframes ownIn{from{transform:translateX(24px);opacity:0}}
@media (prefers-reduced-motion:reduce){.owndrw .own-pn{animation:none}}
.owndrw .own-h{display:flex;align-items:flex-start;gap:10px;border-bottom:2px solid var(--ink);padding-bottom:10px}
.owndrw .own-h>div{flex:1;min-width:0}.owndrw .own-k{font:700 11px var(--f-mono);letter-spacing:.08em;color:var(--muted);text-transform:uppercase}
.owndrw h3{margin:2px 0 0;font-size:20px}.owndrw .own-who{margin:2px 0 0;font-size:13px;color:var(--muted)}
.owndrw section h4{margin:0 0 6px;font:700 12px var(--f-mono);letter-spacing:.04em;display:flex;gap:6px;align-items:baseline}
.owndrw section h4 small{font-weight:400;color:var(--muted)}
.owndrw ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.owndrw li{display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 0;border-bottom:1px solid var(--line)}
.owndrw li .own-th{width:36px;height:36px;flex:none;background:var(--soft);display:grid;place-items:center;overflow:hidden}
.owndrw li .own-th img{width:100%;height:100%;object-fit:contain}
.owndrw li .own-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
.owndrw li .own-t b{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.owndrw li .own-t small{font-size:11.5px;color:var(--muted)}
.owndrw li .own-a{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}
.owndrw li .own-a button{min-height:32px}
.owndrw .own-soon{color:var(--danger)}.owndrw .own-err{color:var(--danger);margin:6px 0 0}
.owndrw .own-none{margin:0;color:var(--muted);font-size:12.5px}
.owndrw .own-ft{margin-top:auto;border-top:1px solid var(--line);padding-top:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
@media (max-width:520px){.owndrw .own-pn{border-left:0;padding:14px 14px 24px}.owndrw li .own-a button{min-height:40px}}`;}
function ownCss(){if(document.getElementById('own-css'))return;const st=document.createElement('style');st.id='own-css';st.textContent=ownCssText();document.head.appendChild(st);}
function ownOpen(){ownCss();let m=document.getElementById('owndrw');if(!m){m=document.createElement('div');m.id='owndrw';m.className='owndrw';document.body.appendChild(m);}
 ownRender();document.body.classList.add('noscroll');requestAnimationFrame(()=>{const f=m.querySelector('[data-ownk]')||m.querySelector('.own-x');if(f)f.focus();});ownStk();}
function ownClose(){const m=document.getElementById('owndrw');if(m)m.remove();const t=document.getElementById('tryon');if(!(t&&!t.hidden))document.body.classList.remove('noscroll');const b=document.getElementById('ownpill');if(b)b.focus();}
async function ownStk(){const d=okCur();if(!d||!(d.stk||[]).length||(typeof STK_P!=='undefined'&&STK_P.list))return;try{if(await pkNeed('stk')){await stkPLoad();ownRender();}}catch(e){console.error(e);}}
function ownDays(sb){if(!sb)return null;const a=new Date(todayISO()+'T00:00:00'),b=new Date(sb+'T00:00:00');return Math.round((b-a)/864e5);}
function ownRow(th,name,sub,acts){return`<li><span class="own-th">${th?`<img src="${H(th)}" alt="" loading="lazy">`:''}</span><span class="own-t"><b>${H(name)}</b>${sub?`<small>${sub}</small>`:''}</span>${acts?`<span class="own-a">${acts}</span>`:''}</li>`;}
function ownSec(n,list,none){return`<section><h4>${n}<small>${list.length}</small></h4>${list.length?`<ul>${list.join('')}</ul>`:`<p class="own-none">${none}</p>`}</section>`;}
function ownBody(){const d=okCur();const sp=PUB.sp||{};const spk=PUB.cur;const o=(d.own||{})[spk]||{};const tabs=pubTabs().map(x=>x[0]);const farm=tabs.includes('farm'),calc=tabs.includes('calc');
 const inds=ownInds().map(x=>{const pi=(PUB.inds||[]).find(y=>y.id===x.id)||{};const acts=[farm&&okMineInd(x.id)?`<button type="button" class="g mini" data-own="pod|${H(x.id)}">進養殖艙</button>`:'',calc&&x.cg?`<button type="button" class="g mini" data-own="calc|${H(x.id)}">配種試算</button>`:''].join('');
  return ownRow(pi.img||'',`${sexSym(x.sex)} ${x.nick||x.id}`,`<span class="mono">${H(x.id)}</span>`,acts);});
 const habs=(sp.habitats||[]).filter(h=>ownHas('hab',h)).map(h=>{const v=pubCatView('hab',h,sp);return ownRow(podMineThumb(h.code)||v.img,v.name,`<span class="mono">${H(h.code)}</span>${(o.habs||[]).includes(h.code)?'':'・初始贈送'}`,farm&&mrHeld().includes(h.code)?`<button type="button" class="g mini" data-own="hab|${H(h.code)}">進養殖艙</button>`:'');});
 const accL=pubAccFor(sp);const accs=Object.values(d.accs||{}).filter(a=>!a.species||!a.species.length||a.species.includes(spk)).map(a=>{const p=accL.find(y=>y.id===a.id)||{};return ownRow(p.img||'',a.name||a.id,`${a.n>1?`× ${a.n}・`:''}${H((a.slots||[]).map(s=>s.n).join('、'))}`,'');});
 const items=Object.entries(o.items||{}).map(([id,q])=>{const it=(sp.items||[]).find(y=>y.id===id)||{};return ownRow(it.img||'',it.name||id,`× ${q}`,'');});
 const SL=(typeof STK_P!=='undefined'&&STK_P.list)||[];
 const stk=(d.stk||[]).map(h=>{const s=SL.find(y=>y.id===h.id)||{};const n=ownDays(h.sb);const t=todayISO();
  const sub=h.sa&&h.sa>t?`${H(h.sa)} 起可以用`:n==null?'不限期':n<0?'已過期':`<span class="${n<=7?'own-soon':''}">剩 ${n} 天</span>（到 ${H(h.sb)}）`;return ownRow(s.url||'',s.name||h.id,sub,'');});
 const done=new Set(d.claimDone||[]);const gifts=[];const gift=(cat,x)=>{const c=x&&x.claim;if(!c||!c.r||done.has(c.r)|| x.lim&&limState(x).no||(cat?ownHas(cat,x):(d.stk||[]).some(h=>h.id===x.id)))return;const v=cat?pubCatView(cat,x,sp):{name:x.name||x.id,img:x.url,claim:c};gifts.push(ownRow(v.img||'',v.name,c.left!=null?`剩 ${c.left} 份`:'',claimBtn({...v,own:false})));};
 (sp.habitats||[]).forEach(x=>gift('hab',x));(sp.items||[]).forEach(x=>gift('item',x));accL.forEach(x=>gift('acc',x));SL.forEach(x=>gift('',x));
 return ownSec('名下個體',inds,'這個物種還沒有名下的個體。')+ownSec('棲息地',habs,'還沒有持有的棲息地。')+ownSec('飾品',accs,'還沒有持有的飾品。')+ownSec('育種道具',items,o.items||d.own?'還沒有育種道具。':`這把鑰匙的內容還沒更新（${TERMS.shop}同步一次後重新整理）。`)
  +ownSec('貼紙',stk,'還沒有限定貼紙。')+ownSec('可以領取的贈品',gifts,'目前沒有開放領取的贈品。');}
function ownRender(){const m=document.getElementById('owndrw');if(!m)return;const d=okCur();const who=d&&(d.owner&&(d.owner.name||d.owner.id))||'';
 const sp=(PUB.site&&PUB.site.species||[]).length>1&&PUB.sp?`・${H(PUB.sp.name||PUB.cur)}`:'';
 const head=`<div class="own-h"><div><span class="own-k">Owner Pass · ${TERMS.owner}</span><h3>${d?'我的收藏':`${TERMS.owner}鑰匙`}</h3>${d?`<p class="own-who">${H(who)}${sp}</p>`:''}</div><button type="button" class="g mini own-x" data-own="close" aria-label="關閉">✕</button></div>`;
 const body=d?`${ownBody()}<div class="own-ft"><span class="tiny muted" style="flex:1">鑰匙只記在這個瀏覽器。</span><button type="button" class="g mini" data-own="lock">登出鑰匙</button></div>`
  :`<p class="tiny" style="margin:0">輸入${TERMS.shop}在 DC 私訊給你的鑰匙：每個分頁都會標出你已持有的項目，可以用自己的個體進養殖艙、帶進配種試算，也看得到貼紙的期限。鑰匙只記在這個瀏覽器。</p>
  <label class="f">鑰匙<input data-ownk="1" class="mono" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX"></label>
  <div><button type="button" class="b" data-own="unlock"${OKV.busy?' disabled':''}>${OKV.busy?'解鎖中…':'解鎖'}</button></div>${OKV.err?`<p class="tiny own-err" role="alert">${H(OKV.err)}</p>`:''}`;
 m.innerHTML=`<div class="own-bk" data-own="close"></div><aside class="own-pn" role="dialog" aria-modal="true" aria-label="${d?'我的收藏':TERMS.owner+'鑰匙'}">${head}${body}</aside>`;}
async function ownAct(a,t){const [k,v]=String(a).split('|');
 if(k==='close'){ownClose();return;}
 if(k==='unlock'){if(OKV.busy)return;const m=document.getElementById('owndrw');const inp=m&&m.querySelector('[data-ownk]');OKV.busy=true;OKV.err='';ownRender();const ok=await okUnlock(inp?inp.value:(t&&t.value)||'');OKV.busy=false;
  if(ok)toast('已解鎖');if(PUB.site)renderPublic();ownRender();if(!ok){const f=document.querySelector('#owndrw [data-ownk]');if(f){f.value=inp?inp.value:'';f.focus();}}else ownStk();return;}
 if(k==='lock'){okLock();PTRY.B.mine=null;PTRY.psd=null;PTRY.B.json=null;if(['mine','json'].includes(PTRY.src))PTRY.src='';if(PUB.site)renderPublic();ownRender();return;}
 const d=okCur();if(!d)return;
 if(k==='calc'){const x=ownInds().find(y=>y.id===v);ownClose();PUB.tab='calc';calcLoadOwn();if(x){CALC[x.sex==='F'?'dam':'sire']='k:'+v;CALC.res=null;CALC.err='';}renderPublic();requestAnimationFrame(()=>{const e=document.querySelector('#pubview .calcbox');if(e)e.scrollIntoView({block:'start'});});return;}
 if(k==='pod'||k==='hab'){ownClose();const go=async()=>{PUB.tab='farm';renderPublic();await podEnter();
  if(k==='pod'){const m=okMineInd(v);if(m){PTRY.src='mine';PTRY.B.mine=okBody(m);okWear(m);}POD.tab='ind';}else{POD.hab=v;POD.tab='hab';podSave();}pubTryShow();};
   await go();}}
;GH_PK["own"].ok=1;