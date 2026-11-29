<script>
(function(){
const D=JSON.parse(document.getElementById('data').textContent);
const SCH=JSON.parse(document.getElementById('sch').textContent);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const panel=$('#panel'), box=$('#box'), stage=$('#stage');
const NS='http://www.w3.org/2000/svg';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const cels=h=>h.dataset.cel.split(/\s+/).filter(Boolean);
let mode='nauka', S=null, svg=null, HS=[], VB0=[], vb=[], moved=false, pool=[];

/* ---------- przełącznik schematów ---------- */
$('#schem').innerHTML=SCH.map(s=>`<button data-s="${s.id}" aria-pressed="false">${esc(s.t)}<span class="lvl">poziom ${s.poziom}</span></button>`).join('');
$$('#schem button').forEach(b=>b.onclick=()=>load(b.dataset.s));

function load(id){
  S=SCH.find(s=>s.id===id)||SCH[0];store.set('studio.schem',S.id);
  $$('#schem button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===S.id));
  stage.innerHTML=S.svg;svg=stage.querySelector('svg');HS=[...svg.querySelectorAll('#hotspots .hs')];
  VB0=svg.getAttribute('viewBox').split(/\s+/).map(Number);vb=[...VB0];
  const at=$('#attr');at.hidden=!S.attr;at.innerHTML=S.attr||'';
  bindSvg();
  HS.forEach(h=>{h.addEventListener('click',()=>{if(moved)return;onHS(h)});h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onHS(h)}})});
  const m=new Map();HS.forEach(h=>cels(h).forEach(c=>(D[c]?.d||[]).forEach(d=>{const x=m.get(d.id);if(x){d.cele.forEach(c2=>x.cele.includes(c2)||x.cele.push(c2))}else m.set(d.id,{...d,cele:[...d.cele]})})));
  pool=[...m.values()];
  setMode(mode);}

/* ---------- zoom i przesuwanie ---------- */
const setVB=v=>{vb=v;svg.setAttribute('viewBox',v.join(' '))};
function zoom(f,cx,cy){const w=Math.min(VB0[2],Math.max(VB0[2]/6,vb[2]*f));const h=w*VB0[3]/VB0[2];
  cx??=vb[0]+vb[2]/2;cy??=vb[1]+vb[3]/2;const rx=(cx-vb[0])/vb[2],ry=(cy-vb[1])/vb[3];
  let x=cx-rx*w,y=cy-ry*h;x=Math.min(Math.max(x,VB0[0]),VB0[0]+VB0[2]-w);y=Math.min(Math.max(y,VB0[1]),VB0[1]+VB0[3]-h);setVB([x,y,w,h]);}
function pt(e){const r=svg.getBoundingClientRect();return [vb[0]+(e.clientX-r.left)/r.width*vb[2],vb[1]+(e.clientY-r.top)/r.height*vb[3]];}
$('#zin').onclick=()=>zoom(.7);$('#zout').onclick=()=>zoom(1/.7);$('#zre').onclick=()=>setVB([...VB0]);
function bindSvg(){
  let pan=null;const pts=new Map();
  svg.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=pt(e);zoom(e.deltaY<0?.85:1/.85,x,y)},{passive:false});
  svg.addEventListener('pointerdown',e=>{if(e.target.closest('.pin'))return;pts.set(e.pointerId,e);pan={x:e.clientX,y:e.clientY,vb:[...vb]};moved=false;});
  svg.addEventListener('pointermove',e=>{
    if(pts.size===2&&pts.has(e.pointerId)){const [a,b]=[...pts.values()];const d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);pts.set(e.pointerId,e);const [c,d]=[...pts.values()];const d1=Math.hypot(c.clientX-d.clientX,c.clientY-d.clientY);if(d0&&d1)zoom(d0/d1);moved=true;return;}
    if(!pan)return;const dx=e.clientX-pan.x,dy=e.clientY-pan.y;if(Math.abs(dx)+Math.abs(dy)>4){moved=true;stage.classList.add('drag')}
    if(!moved)return;const r=svg.getBoundingClientRect();let x=pan.vb[0]-dx/r.width*vb[2],y=pan.vb[1]-dy/r.height*vb[3];
    x=Math.min(Math.max(x,VB0[0]),VB0[0]+VB0[2]-vb[2]);y=Math.min(Math.max(y,VB0[1]),VB0[1]+VB0[3]-vb[3]);setVB([x,y,vb[2],vb[3]]);});
  const endPan=e=>{pts.delete(e.pointerId);pan=null;stage.classList.remove('drag')};
  svg.addEventListener('pointerup',endPan);svg.addEventListener('pointercancel',endPan);svg.addEventListener('pointerleave',endPan);}

/* ---------- tryby ---------- */
$$('header .seg button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
function setMode(m){mode=m;$$('header .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
  clearMarks();box.classList.toggle('qa',m==='studio');svg.querySelector('#pins').innerHTML='';
  if(m==='nauka')learnHome();if(m==='quiz')quizNext();if(m==='studio')studio();}
function clearMarks(){HS.forEach(h=>h.classList.remove('on','dim','good','wrong','show'));$$('.hsbox,.ovl').forEach(e=>e.remove());}
function onHS(h){if(mode==='nauka')learn(h);else if(mode==='quiz')answer(h);else if(mode==='studio')studioFocus(h);}

/* ---------- Nauka ---------- */
function learnHome(){panel.innerHTML=`<div class="kind">${esc(S.t)}</div><h2>${esc(S.intro.h)}</h2><p>${esc(S.intro.p)}</p><p class="hint">${esc(S.intro.hint)}</p>`;}
const drugRow=d=>`<div class="drug"><b>${esc(d.n)}</b> ${d.B?'<span class="bdg">B</span>':''} ${d.a?`<span class="act">${esc(d.a)}</span>`:''}<br><span class="hint">${esc(d.m)}</span></div>`;
function learn(h){HS.forEach(x=>x.classList.toggle('on',x===h));const cs=cels(h);
  if(h.dataset.typ==='tkanka'){const t=D[cs[0]]||{d:[]};
    panel.innerHTML=`<div class="kind">tkanka · soczewka stomatologiczna</div><h2>${esc(h.dataset.nazwa)}</h2><p>${esc(t.e)}</p>
    <div class="kind" style="margin-top:8px">${t.d.length} leków</div>${t.d.map(drugRow).join('')}`;return;}
  panel.innerHTML=`<div class="kind">${cs.length>1?cs.length+' cele z atlasu':'cel z atlasu'}</div><h2>${esc(h.dataset.nazwa)}</h2>`+
   cs.map((c,i)=>{const t=D[c];if(!t||!t.n)return `<details class="tg"><summary>${esc(c)} <span class="st bad">brak w atlasie</span></summary></details>`;
     return `<details class="tg"${i===0?' open':''}><summary>${esc(t.n)}<span class="act">${t.d.length} leków</span></summary>${t.e?`<p class="hint">${esc(t.e)}</p>`:''}${t.d.map(drugRow).join('')||'<p class="hint">Atlas nie ma jeszcze leków dla tego celu.</p>'}</details>`}).join('');}

/* ---------- Quiz ---------- */
let sc=store.get('studio.quiz',{ok:0,all:0}),cur=null;
function quizNext(){clearMarks();if(!pool.length){panel.innerHTML='<p class="hint">Brak leków na tym schemacie.</p>';return}
  const b=pool.filter(d=>d.B);const src=b.length&&Math.random()<.75?b:pool;cur=src[Math.floor(Math.random()*src.length)];
  panel.innerHTML=`<div class="kind">Quiz · wskaż na schemacie</div><div class="score">wynik: ${sc.ok}/${sc.all}</div>
  <p class="q">${esc(S.q).replace('{lek}',`<span style="color:var(--accent)">${esc(cur.n)}</span>`)}</p><p class="hint">${esc(cur.g)}</p>
  <p class="hint">Kliknij obszar albo podpis. Jeśli pasuje kilka miejsc, wystarczy jedno.</p><div id="qres"></div>`;}
function answer(h){if(!cur||$('#qres').dataset.done)return;const hit=x=>cels(x).some(c=>cur.cele.includes(c));const ok=hit(h);sc.all++;if(ok)sc.ok++;store.set('studio.quiz',sc);
  h.classList.add(ok?'good':'wrong');if(!ok)HS.filter(hit).forEach(x=>x.classList.add('show','good'));
  const r=$('#qres');r.dataset.done=1;const where=HS.filter(hit).map(x=>x.dataset.nazwa).join(', ');
  r.innerHTML=`<div class="res ${ok?'ok':'no'}"><b>${ok?'Dobrze.':'Nie tutaj.'}</b> ${esc(cur.n)} → ${esc(where)}<br><span class="hint">${esc(cur.m)}</span></div>
  <p style="margin-top:12px"><button class="btn" id="qn">Następny lek</button></p>`;$('#qn').onclick=quizNext;
  $('.score').textContent=`wynik: ${sc.ok}/${sc.all}`;}

/* ---------- Studio ---------- */
const REV=()=>'studio.review.'+S.id;
function shapeBox(h){const sh=[...h.querySelectorAll('.ov-f,.ov-s')];if(!sh.length)return h.getBBox();
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;sh.forEach(e=>{const b=e.getBBox();const m=e.getCTM(),M=svg.querySelector('#hotspots').getCTM().inverse().multiply(m);
    [[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].forEach(([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(M);x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)})});
  return{x:x0,y:y0,width:x1-x0,height:y1-y0};}
function inter(a,b,t=1){return a.x+t<b.x+b.width&&b.x+t<a.x+a.width&&a.y+t<b.y+b.height&&b.y+t<a.y+a.height}
function checks(){
  const r={},servier=svg.dataset.baza==='servier';r.servier=servier;
  r.layers=['base','hotspots','labels','pins'].map(id=>[id,!!svg.querySelector('#'+id)]);
  r.hs=HS.map(h=>{const rows=cels(h).map(c=>{const t=D[c];const names=t?t.d.map(d=>d.n):[];const dup=[...new Set(names.filter((n,i)=>names.indexOf(n)!==i))];
      let st='ok',msg='';if(!t||!t.n){st='bad';msg=h.dataset.typ==='tkanka'?'brak listy tkanki':'brak celu w atlasie'}else if(!t.d.length){st='warn';msg='bez leków'}else if(dup.length){st='warn';msg='duplikaty: '+dup.join(', ')}
      return{c,n:t&&t.n,cnt:t?t.d.length:0,st,msg}});
    let st=rows.some(x=>x.st==='bad')?'bad':rows.some(x=>x.st==='warn')?'warn':'ok';
    const a11y=!!h.getAttribute('aria-label')&&h.hasAttribute('tabindex');if(!a11y)st='bad';
    return{h,rows,st,a11y}});
  const T=[...svg.querySelectorAll('text')].map(e=>({e,b:e.getBBox()}));r.ov=[];
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(inter(T[i].b,T[j].b))r.ov.push([T[i],T[j]]);
  const scan=servier?['#hotspots','#labels','#pins'].map(s=>svg.querySelector(s)).filter(Boolean):[svg];
  const txt=scan.map(e=>new XMLSerializer().serializeToString(e)).join('');
  r.lit=[...txt.matchAll(/(?:fill|stroke|stop-color)="(#[0-9a-fA-F]{3,8}|rgb[^"]*|(?!none|transparent|url|var|currentColor)[a-z]+)"/g)].map(m=>m[1]);
  r.attr=!servier||(!!svg.dataset.atrybucja&&!$('#attr').hidden&&/Servier/.test($('#attr').textContent));
  return r;}
function studio(){
  const r=checks();
  HS.forEach(h=>{const b=shapeBox(h);const x=document.createElementNS(NS,'rect');x.setAttribute('class','hsbox');
    x.setAttribute('x',b.x-3);x.setAttribute('y',b.y-3);x.setAttribute('width',b.width+6);x.setAttribute('height',b.height+6);svg.appendChild(x);});
  r.ov.forEach(([a,b])=>[a,b].forEach(({b:bb})=>{const x=document.createElementNS(NS,'rect');x.setAttribute('class','ovl');
    x.setAttribute('x',bb.x);x.setAttribute('y',bb.y);x.setAttribute('width',bb.width);x.setAttribute('height',bb.height);svg.appendChild(x);}));
  const rev=store.get(REV(),{});
  const bad=r.hs.filter(x=>x.st!=='ok').length+r.ov.length+r.lit.length+r.layers.filter(l=>!l[1]).length+(r.attr?0:1);
  panel.innerHTML=`<div class="kind">Studio · ${esc(S.t)}</div><h2>${bad?`${bad} do sprawdzenia`:'Wszystkie kontrole OK'}</h2>
  <div class="row"><span class="kind">Podgląd:</span>
   <button class="chip" data-prev="">motyw aplikacji</button><button class="chip" data-prev="jasny">jasny</button><button class="chip" data-prev="ziemny">ziemny</button>
   <button class="chip" data-w="380">telefon</button><button class="chip" data-w="768">tablet</button><button class="chip" data-w="">pełna</button></div>
  <div class="sec"><span>Kontrakt</span><span>${r.layers.every(l=>l[1])&&!r.lit.length&&r.attr?'<span class="st ok">OK</span>':'<span class="st bad">DO POPRAWY</span>'}</span></div>
  <p class="hint">Warstwy: ${r.layers.map(([n,o])=>`${n} ${o?'✓':'✗'}`).join(' · ')}.<br>
  Kolory spoza tokenów${r.servier?' (warstwy interaktywne)':''}: <b>${r.lit.length}</b>${r.lit.length?` (${esc([...new Set(r.lit)].slice(0,6).join(', '))})`:''}.
  ${r.servier?`<br>Baza: Servier Medical Art, kolory oryginalne dopuszczone w #base. Atrybucja CC BY 4.0: <b>${r.attr?'jest':'BRAK'}</b>.`:''}</p>
  <div class="sec"><span>Punkty aktywne ↔ atlas</span><span>${r.hs.length}</span></div>
  <table><thead><tr><th>Element</th><th>Cele / leki</th><th>Status</th></tr></thead><tbody>
  ${r.hs.map(x=>`<tr><td><b>${esc(x.h.dataset.nazwa)}</b>${x.h.dataset.typ?'<br><span class="hint">tkanka</span>':''}</td><td>${x.rows.map(y=>`<code>${esc(y.c)}</code> ${y.cnt}${y.msg?` <span class="hint">· ${esc(y.msg)}</span>`:''}`).join('<br>')}</td><td><span class="st ${x.st}">${x.st==='ok'?'OK':x.st==='warn'?'UWAGA':'BŁĄD'}</span>${x.a11y?'':'<br><span class="hint">brak dostępności</span>'}</td></tr>`).join('')}</tbody></table>
  <div class="sec"><span>Nachodzące napisy</span><span>${r.ov.length}</span></div>
  ${r.ov.length?`<p class="hint">${r.ov.map(([a,b])=>`„${esc(a.e.textContent)}” × „${esc(b.e.textContent)}”`).join('<br>')}</p><p class="hint">Zaznaczone na czerwono na schemacie.</p>`:'<p class="hint">Brak kolizji.</p>'}
  <div class="sec"><span>Recenzja merytoryczna</span><span>${HS.filter((h,i)=>rev[i]?.ok).length}/${HS.length}</span></div>
  ${HS.map((h,i)=>{const v=rev[i]||{};return `<div class="rv"><label><input type="checkbox" id="rv-${i}" data-i="${i}" ${v.ok?'checked':''}> ${esc(h.dataset.nazwa)}: merytorycznie OK</label><textarea data-i="${i}" placeholder="Uwagi do poprawy…">${esc(v.t||'')}</textarea></div>`}).join('')}
  <p class="hint" style="margin-top:8px">Pilot zapisuje recenzję w tej przeglądarce. W produkcji trafia do wspólnej bazy z autorem i datą.</p>
  <div class="sec"><span>Redakcja pinezek leków</span></div>
  <p class="hint">Przeciągnij pinezkę na schemacie. Pozycje zapisują się poniżej jako dane dla aplikacji.</p>
  <button class="btn" id="pinsOn">Pokaż pinezki</button><pre id="pinjson" hidden></pre>`;
  $$('[data-prev]').forEach(b=>b.onclick=()=>{b.dataset.prev?box.dataset.prev=b.dataset.prev:delete box.dataset.prev});
  $$('[data-w]').forEach(b=>b.onclick=()=>{box.style.maxWidth=b.dataset.w?b.dataset.w+'px':''});
  $$('.rv input').forEach(i=>i.onchange=()=>{const v=store.get(REV(),{});(v[i.dataset.i]??={}).ok=i.checked;store.set(REV(),v)});
  $$('.rv textarea').forEach(t=>t.oninput=()=>{const v=store.get(REV(),{});(v[t.dataset.i]??={}).t=t.value;store.set(REV(),v)});
  $('#pinsOn').onclick=pins;}
function studioFocus(h){HS.forEach(x=>x.classList.toggle('on',x===h));const el=$('#rv-'+HS.indexOf(h));if(el)el.closest('.rv').scrollIntoView({block:'center',behavior:'smooth'});}
function pins(){const g=svg.querySelector('#pins');g.innerHTML='';const PK='studio.pins.'+S.id;const saved=store.get(PK,{});const out={};
  HS.forEach(h=>{const b=shapeBox(h);const seen=new Set();let i=0;
    cels(h).forEach(c=>(D[c]?.d||[]).filter(d=>d.B&&!seen.has(d.id)).slice(0,2).forEach(d=>{if(i>=3)return;seen.add(d.id);const key=c+'|'+d.id;
      const p=saved[key]||{x:Math.round(b.x+b.width/2-30),y:Math.round(b.y+b.height/2+i*20)};i++;
      out[key]=p;const w=d.n.length*6.4+14;const el=document.createElementNS(NS,'g');el.setAttribute('class','pin');el.setAttribute('transform',`translate(${p.x} ${p.y})`);
      el.innerHTML=`<rect width="${w}" height="18" rx="9"/><text x="7" y="13">${esc(d.n)}</text>`;g.appendChild(el);
      el.addEventListener('pointerdown',e=>{e.stopPropagation();el.setPointerCapture(e.pointerId);const s=pt(e),o={...out[key]};
        const mv=ev=>{const c2=pt(ev);out[key]={x:Math.round(o.x+c2[0]-s[0]),y:Math.round(o.y+c2[1]-s[1])};el.setAttribute('transform',`translate(${out[key].x} ${out[key].y})`)};
        const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);store.set(PK,out);dump()};
        el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});}));});
  function dump(){const j=$('#pinjson');j.hidden=false;j.textContent=JSON.stringify(out,null,1)}dump();}

load(store.get('studio.schem',SCH[1]?.id||SCH[0].id));
})();
</script>
