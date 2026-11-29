<script>
(function(){
const J=id=>JSON.parse(document.getElementById(id).textContent);
const D=J('data'), LK=J('lek'), NODES=J('nodes'), COV=J('cov'), SVGS=J('svgs');
const N=Object.fromEntries(NODES.map(n=>[n.id,n]));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const panel=$('#panel'), box=$('#box'), stage=$('#stage');
const ROOT=NODES.find(n=>n.poziom===1).id;

/* ---------- drzewo: cele w poddrzewie ---------- */
const kids=id=>NODES.filter(n=>n.rodzice.includes(id)).map(n=>n.id);
const own=h=>h.c||[];
const drugsOf=c=>(D[c]?.d||[]).map(x=>x[0]);
const subCache={};
function subtree(id,seen=new Set()){ // wszystkie cele/tkanki w węźle i poniżej
  if(subCache[id])return subCache[id]; if(seen.has(id))return new Set(); seen.add(id);
  const s=new Set(); for(const h of N[id].hs){own(h).forEach(c=>s.add(c)); if(h.o&&N[h.o])subtree(h.o,seen).forEach(c=>s.add(c));}
  return subCache[id]=s;}
function aggOf(nid,h){const s=new Set(own(h)); if(h.o&&N[h.o])subtree(h.o).forEach(c=>s.add(c)); return s;}
const hitsDrug=(cset,lid)=>{if(!LK[lid])return false;for(const c of cset){if(drugsOf(c).includes(lid))return true}return false};
function places(lid){ // [{nid,h,path}]
  const out=[];for(const n of NODES)for(const h of n.hs)if(hitsDrug(new Set(own(h)),lid))out.push({nid:n.id,h});return out;}
function pathTo(id){const p=[id];let cur=id;while(N[cur].rodzice.length){cur=N[cur].rodzice[0];p.unshift(cur)}return p;}

/* ---------- stan ---------- */
let mode=store.get('mapa.mode','nauka'), drug=null, path=[ROOT], svg=null, HS=[], VB0=[], vb=[], moved=false;
const node=()=>N[path[path.length-1]];
const hsMeta=el=>node().hs.find(h=>h.id===el.id)||{c:(el.dataset.cel||'').split(/\s+/).filter(Boolean),n:el.dataset.nazwa,t:el.dataset.typ,o:el.dataset.otworz};
$('#stat').textContent=`FARMAKOLOGIA · ${NODES.length} WĘZŁÓW · ${Object.keys(LK).length} LEKÓW NA MAPIE`;

/* ---------- render węzła ---------- */
/* leniwe ładowanie: SVG osadzone (wersja offline) albo pobierane z svg/<plik> (wersja online) */
const SVGLOAD={};
function load(id){if(SVGS[id])return Promise.resolve(SVGS[id]);
  return SVGLOAD[id]??=fetch(N[id].svg).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).then(t=>{SVGS[id]=t;return t}).catch(e=>{delete SVGLOAD[id];throw e});}
function prefetch(id){(N[id]?.hs||[]).forEach(h=>{if(h.o&&N[h.o])load(h.o).catch(()=>{})});}
function mount(id,vbStart){
  const layer=document.createElement('div');layer.className='layer';layer.innerHTML=SVGS[id];
  const s=layer.querySelector('svg');
  return {layer,s,vb0:s.getAttribute('viewBox').split(/\s+/).map(Number)};}
function attach(m,id){
  svg=m.s;VB0=m.vb0;vb=[...VB0];HS=[...svg.querySelectorAll('#hotspots .hs')];
  $('#attr').innerHTML=N[id].atrybucja;
  HS.forEach(h=>{h.addEventListener('click',()=>{if(moved)return;onHS(h)});h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onHS(h)}})});
  bindSvg();crumbs();prefetch(id);try{history.replaceState(null,'','#'+id)}catch(e){}}
async function show(id,opts={}){
  stage.classList.add('loading');try{await load(id)}catch(e){stage.innerHTML='<p class="err">Nie udało się wczytać ilustracji. Odśwież stronę.</p>';return}finally{stage.classList.remove('loading')}
  const m=mount(id);stage.innerHTML='';stage.appendChild(m.layer);attach(m,id);
  if(opts.vb){setVB(opts.vb);tween([...VB0],420);}
  refresh();}
async function crossTo(id,fromVB){ // przenikanie do nowego węzła
  await load(id);const m=mount(id);
  if(reduce){stage.innerHTML='';stage.appendChild(m.layer);attach(m,id);if(fromVB)setVB([...VB0]);refresh();return}
  const old=stage.querySelector('.layer');m.layer.classList.add('next');stage.appendChild(m.layer);
  if(fromVB){m.s.setAttribute('viewBox',fromVB.join(' '));}
  requestAnimationFrame(()=>{m.layer.classList.remove('next');m.layer.style.position='absolute';m.layer.style.inset='0';m.layer.style.opacity='1';if(old)old.classList.add('fade')});
  await new Promise(r=>setTimeout(r,210));
  m.layer.style.position='';m.layer.style.inset='';stage.innerHTML='';stage.appendChild(m.layer);attach(m,id);
  if(fromVB){setVB(fromVB);await tween([...VB0],420);}
  refresh();}
function bboxOf(el){const sh=[...el.querySelectorAll('.ov-f,.ov-s')];const els=sh.length?sh:[el];
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const R=svg.getScreenCTM().inverse();
  els.forEach(e=>{const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;[[r.left,r.top],[r.right,r.bottom]].forEach(([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(R);x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)})});
  return [x0,y0,x1-x0,y1-y0];}
function fitBox(b,pad=.35){const ar=VB0[2]/VB0[3];let w=b[2]*(1+pad*2),h=b[3]*(1+pad*2);if(w/h>ar)h=w/ar;else w=h*ar;w=Math.max(w,VB0[2]/8);h=w/ar;return [b[0]+b[2]/2-w/2,b[1]+b[3]/2-h/2,w,h];}
async function enter(el){ // klik w hotspot z data-otworz
  const to=el.dataset.otworz;if(!N[to])return;
  const ld=load(to);await tween(fitBox(bboxOf(el)),400);
  try{await ld}catch(e){return}
  const child=mount(to); // start dziecka z „ciasnego” kadru
  path.push(to);
  const v=child.vb0;const start=[v[0]+v[2]*.3,v[1]+v[3]*.3,v[2]*.4,v[3]*.4];
  await crossTo(to,start);}
async function goTo(i){ // okruszki: wróć do path[i]
  if(i>=path.length-1)return;
  const childId=path[i+1];path=path.slice(0,i+1);
  await load(path[i]);const m=mount(path[i]);stage.appendChild(m.layer);m.layer.style.position='absolute';m.layer.style.visibility='hidden';
  const h=[...m.s.querySelectorAll('#hotspots .hs')].find(x=>x.dataset.otworz===childId);
  let from=null;if(h){const prev=svg;svg=m.s;VB0=m.vb0;from=fitBox(bboxOf(h));svg=prev;}
  m.layer.remove();
  await crossTo(path[i],from);}
async function jump(nid,hid){ // skok do miejsca (tryb leku)
  path=pathTo(nid);show(nid);
  if(hid){const el=document.getElementById(hid);if(el){el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3000);if(mode==='nauka')learn(el)}}}

/* ---------- okruszki ---------- */
function crumbs(){const c=$('#crumbs');c.innerHTML='';
  path.forEach((id,i)=>{if(i){const s=document.createElement('span');s.className='sep';s.textContent='›';c.appendChild(s)}
    const b=document.createElement('button');b.textContent=N[id].krotko;if(i===path.length-1)b.setAttribute('aria-current','page');else b.onclick=()=>goTo(i);c.appendChild(b);});
  const l=document.createElement('span');l.className='lvl mono';l.textContent='poziom '+node().poziom;c.appendChild(l);
  if(path.length>1){const b=document.createElement('button');b.textContent='← Wstecz';b.onclick=()=>goTo(path.length-2);c.appendChild(b)}}

/* ---------- zoom i przesuwanie ---------- */
const setVB=v=>{vb=v;svg.setAttribute('viewBox',v.join(' '))};
function tween(to,ms=400){return new Promise(res=>{if(reduce){setVB(to);return res()}const from=[...vb],t0=performance.now();
  const step=t=>{let k=Math.min(1,(t-t0)/ms);k=1-Math.pow(1-k,3);setVB(from.map((f,i)=>f+(to[i]-f)*k));if(k<1)requestAnimationFrame(step);else res()};requestAnimationFrame(step)})}
function zoom(f,cx,cy){const w=Math.min(VB0[2],Math.max(VB0[2]/8,vb[2]*f));const h=w*VB0[3]/VB0[2];
  cx??=vb[0]+vb[2]/2;cy??=vb[1]+vb[3]/2;const rx=(cx-vb[0])/vb[2],ry=(cy-vb[1])/vb[3];
  let x=cx-rx*w,y=cy-ry*h;x=Math.min(Math.max(x,VB0[0]),VB0[0]+VB0[2]-w);y=Math.min(Math.max(y,VB0[1]),VB0[1]+VB0[3]-h);setVB([x,y,w,h]);}
function pt(e){const r=svg.getBoundingClientRect();return [vb[0]+(e.clientX-r.left)/r.width*vb[2],vb[1]+(e.clientY-r.top)/r.height*vb[3]];}
$('#zin').onclick=()=>zoom(.7);$('#zout').onclick=()=>zoom(1/.7);$('#zre').onclick=()=>tween([...VB0],300);
function bindSvg(){let pan=null;const pts=new Map();
  svg.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=pt(e);zoom(e.deltaY<0?.85:1/.85,x,y)},{passive:false});
  svg.addEventListener('pointerdown',e=>{pts.set(e.pointerId,e);pan={x:e.clientX,y:e.clientY,vb:[...vb]};moved=false;});
  svg.addEventListener('pointermove',e=>{
    if(pts.size===2&&pts.has(e.pointerId)){const [a,b]=[...pts.values()];const d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);pts.set(e.pointerId,e);const [c,d]=[...pts.values()];const d1=Math.hypot(c.clientX-d.clientX,c.clientY-d.clientY);if(d0&&d1)zoom(d0/d1);moved=true;return;}
    if(!pan)return;const dx=e.clientX-pan.x,dy=e.clientY-pan.y;if(Math.abs(dx)+Math.abs(dy)>5){moved=true;stage.classList.add('drag')}
    if(!moved)return;const r=svg.getBoundingClientRect();let x=pan.vb[0]-dx/r.width*vb[2],y=pan.vb[1]-dy/r.height*vb[3];
    x=Math.min(Math.max(x,VB0[0]),VB0[0]+VB0[2]-vb[2]);y=Math.min(Math.max(y,VB0[1]),VB0[1]+VB0[3]-vb[3]);setVB([x,y,vb[2],vb[3]]);});
  const end=e=>{pts.delete(e.pointerId);pan=null;stage.classList.remove('drag')};
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);svg.addEventListener('pointerleave',end);}

/* ---------- tryby ---------- */
$$('header .seg button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
function setMode(m){mode=m;store.set('mapa.mode',m);$$('header .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
  if(m!=='quiz')qz=null;refresh();}
function clearMarks(){HS.forEach(h=>h.classList.remove('on','dim','good','wrong','show','hit'));svg&&svg.querySelectorAll('.hsbox,.ovl,.badanc').forEach(e=>e.remove());}
function refresh(){clearMarks();box.classList.toggle('qa',mode==='studio');
  if(mode==='nauka')home();
  else if(mode==='lek'){if(drug)markDrug();else lekHome();}
  else if(mode==='quiz')quizView();
  else if(mode==='studio')studio();}
function onHS(h){
  if(mode==='quiz')return answer(h);
  if(mode==='studio')return studioFocus(h);
  learn(h);}

/* ---------- Nauka ---------- */
function home(){const n=node();
  panel.innerHTML=`<div class="kind">${esc(n.tytul)} · poziom ${n.poziom}</div><h2>${esc(n.intro.h)}</h2><p>${esc(n.intro.p)}</p><div class="why" style="background:var(--soft);border-radius:6px;padding:10px 12px;font-size:.93rem">${esc(n.intro.lancuch)}</div>
  <div class="sec"><span>Elementy</span><span>${n.hs.length}</span></div>${n.hs.map(h=>`<button class="place" data-h="${h.id}"><span>${esc(h.n)}</span>${h.o?'<span class="p">›</span>':''}</button>`).join('')}`;
  $$('[data-h]').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.h);if(el)learn(el)});}
const drugRow=(id,a,extra='')=>{const d=LK[id];if(!d)return'';return `<div class="drug"><button class="chip${d.B?' B':''}" data-d="${id}">${esc(d.n)}</button> ${d.B?'<span class="bdg">B</span>':''} ${a?`<span class="act">${esc(a)}</span>`:''}<br><span class="hint">${esc(extra||d.m)}</span></div>`};
function learn(h){HS.forEach(x=>x.classList.toggle('on',x===h));const m=hsMeta(h);const cs=m.c;
  const deeper=h.dataset.otworz&&N[h.dataset.otworz]?`<p class="deeper"><button class="btn" id="deep">Wejdź głębiej: ${esc(N[h.dataset.otworz].tytul)} ›</button></p>`:'';
  const wip=node().poziom===1&&!h.dataset.otworz?'<p><span class="wip">schemat w przygotowaniu</span> <span class="hint">Na razie lista celów z atlasu.</span></p>':'';
  let body='';
  if(h.dataset.typ==='tkanka'){body=cs.map(c=>{const t=D[c];if(!t)return'';return `<p>${esc(t.e)}</p><div class="kind" style="margin-top:8px">${t.d.length} leków</div>${t.d.map(([i])=>drugRow(i,'')).join('')}`}).join('');}
  else{const list=cs.filter(c=>D[c]).sort((a,b)=>D[b].d.filter(x=>LK[x[0]]?.B).length-D[a].d.filter(x=>LK[x[0]]?.B).length);
    const missing=cs.filter(c=>!D[c]);
    body=list.map((c,i)=>{const t=D[c];return `<details class="tg"${i===0&&list.length<6?' open':''}><summary>${esc(t.n)} <span class="act">${t.d.length} leków</span></summary>${t.e?`<p class="hint">${esc(t.e)}</p>`:''}${t.d.map(([id,a])=>drugRow(id,a)).join('')||'<p class="hint">Brak leków w atlasie.</p>'}</details>`}).join('')+
      (missing.length?`<p class="hint">Brak w atlasie: ${missing.map(esc).join(', ')}</p>`:'');}
  panel.innerHTML=`<div class="kind">${esc(node().krotko)} › ${h.dataset.typ==='tkanka'?'tkanka':cs.length+' celów'}</div><h2>${esc(h.dataset.nazwa)}</h2>${deeper}${wip}${body}`;
  const dp=$('#deep');if(dp)dp.onclick=()=>enter(h);
  bindDrugs();}
function bindDrugs(){$$('#panel [data-d]').forEach(b=>b.onclick=()=>pickDrug(b.dataset.d))}

/* ---------- Tryb leku ---------- */
function lekHome(){panel.innerHTML=`<div class="kind">Tryb leku</div><h2>Gdzie działa lek?</h2><p>Wpisz nazwę leku u góry. Mapa podświetli każde miejsce na wszystkich poziomach, gdzie lek ma cel. Na poziomie ciała świeci narząd, jeśli cel jest w nim albo głębiej.</p><p class="hint">Każde miejsce poza celem leczenia to kandydat na działanie niepożądane.</p>`;}
function pickDrug(id){drug=id;$('#q').value=LK[id]?.n||'';if(mode!=='lek')setMode('lek');else refresh();}
function markDrug(){const l=LK[drug];if(!l){lekHome();return}
  HS.forEach(h=>{const on=hitsDrug(aggOf(node().id,hsMeta(h)),drug);h.classList.toggle('hit',on);h.classList.toggle('dim',!on)});
  const pl=places(drug);
  const byNode=NODES.map(n=>[n,pl.filter(p=>p.nid===n.id)]).filter(x=>x[1].length);
  panel.innerHTML=`<div class="kind">${esc(l.g)} ${l.B?'<span class="bdg">B</span>':''}</div><h2>${esc(l.n)}</h2><p>${esc(l.m)}</p>
  <div class="sec"><span>Miejsca na mapie</span><span>${pl.length}</span></div>
  ${byNode.map(([n,ps])=>`<div class="kind" style="margin:8px 0 4px">${esc(pathTo(n.id).map(x=>N[x].krotko).join(' › '))}</div>`+ps.map(p=>`<button class="place" data-n="${p.nid}" data-hh="${p.h.id}"><span>${esc(p.h.n)}</span><span class="p">poziom ${n.poziom}</span></button>`).join('')).join('')||'<p class="hint">Ten lek nie ma jeszcze miejsca na mapie (cel w atlasie bez narządu albo schemat w przygotowaniu).</p>'}
  <p style="margin-top:10px"><button class="btn" id="clr">Wyczyść lek</button></p>`;
  $$('[data-hh]').forEach(b=>b.onclick=()=>jump(b.dataset.n,b.dataset.hh));
  $('#clr').onclick=()=>{drug=null;$('#q').value='';refresh()};}
/* wyszukiwarka */
const ids=Object.keys(LK).sort((a,b)=>LK[a].n.localeCompare(LK[b].n,'pl'));
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');
const q=$('#q'),res=$('#res');let sel=0,cur=[];
q.addEventListener('input',()=>{const v=fold(q.value.trim());if(v.length<2){res.hidden=true;return}
  cur=ids.filter(i=>fold(LK[i].n).includes(v)).sort((a,b)=>fold(LK[a].n).indexOf(v)-fold(LK[b].n).indexOf(v)||LK[b].B-LK[a].B).slice(0,14);sel=0;
  res.innerHTML=cur.map((i,k)=>`<button class="${k?'':'on'}" data-i="${i}">${esc(LK[i].n)}${LK[i].B?' <span class="bdg">B</span>':''}<small>${esc(LK[i].g)}</small></button>`).join('')||'<button disabled>Brak leku na mapie</button>';
  res.hidden=false;res.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{res.hidden=true;pickDrug(b.dataset.i)});});
q.addEventListener('keydown',e=>{if(res.hidden)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+cur.length)%cur.length;res.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===sel))}
  if(e.key==='Enter'&&cur[sel]){e.preventDefault();res.hidden=true;pickDrug(cur[sel])}if(e.key==='Escape')res.hidden=true;});
document.addEventListener('click',e=>{if(!e.target.closest('.find'))res.hidden=true});

/* ---------- Quiz ---------- */
let sc=store.get('mapa.quiz',{ok:0,all:0}),qz=null;
function poolFor(nid){const s=new Set();for(const h of N[nid].hs)aggOf(nid,h).forEach(c=>drugsOf(c).forEach(d=>s.add(d)));return [...s].filter(d=>LK[d]);}
function quizView(){if(!qz)return quizMenu();quizAsk();}
function quizMenu(){panel.innerHTML=`<div class="kind">Quiz</div><h2>Wskaż na mapie</h2><p class="score">wynik: ${sc.ok}/${sc.all}</p>
  <p><button class="btn" id="q1">Na tym poziomie</button></p><p class="hint">Losuje lek z bieżącego schematu (częściej [B]) i pyta, gdzie działa.</p>
  <p><button class="btn" id="q2">Ścieżka od człowieka</button></p><p class="hint">Zaczynasz od sylwetki i schodzisz poziom po poziomie do właściwego celu. Punkt za każdy dobry poziom.</p>`;
  $('#q1').onclick=()=>{qz={t:'lvl'};pick();};$('#q2').onclick=async()=>{qz={t:'path',pts:0,max:0};if(path.length>1){path=[ROOT];show(ROOT)}pick();};}
function pick(){const nid=qz.t==='path'?ROOT:node().id;let pool=poolFor(nid);
  if(qz.t==='path'){const deep=pool.filter(d=>places(d).some(p=>N[p.nid].poziom>1));if(deep.length)pool=deep;}
  if(!pool.length){panel.innerHTML='<p class="hint">Brak leków na tym schemacie.</p>';return}
  const b=pool.filter(d=>LK[d].B);const src=b.length&&Math.random()<.75?b:pool;qz.d=src[Math.floor(Math.random()*src.length)];qz.done=false;refresh();}
function quizAsk(){const l=LK[qz.d];
  panel.innerHTML=`<div class="kind">Quiz · ${qz.t==='path'?'ścieżka':'ten poziom'}</div><div class="score">wynik: ${sc.ok}/${sc.all}${qz.t==='path'?` · ścieżka ${qz.pts}/${qz.max}`:''}</div>
  <p class="q">${esc(node().quiz).replace('{lek}',`<span style="color:var(--accent)">${esc(l.n)}</span>`)}</p><p class="hint">${esc(l.g)}</p>
  <p class="hint">Kliknij obszar albo podpis. Jeśli pasuje kilka miejsc, wystarczy jedno.</p><div id="qres"></div><p><button class="chip" id="qend">Zakończ quiz</button></p>`;
  $('#qend').onclick=()=>{qz=null;refresh()};}
async function answer(h){if(!qz||qz.done)return;const l=LK[qz.d];
  const hit=x=>hitsDrug(aggOf(node().id,hsMeta(x)),qz.d);const ok=hit(h);sc.all++;if(ok)sc.ok++;store.set('mapa.quiz',sc);
  if(qz.t==='path'){qz.max++;if(ok)qz.pts++;}
  h.classList.add(ok?'good':'wrong');if(!ok)HS.filter(hit).forEach(x=>x.classList.add('show','good'));
  const where=HS.filter(hit).map(x=>x.dataset.nazwa).join(', ');
  const nextLvl=ok&&qz.t==='path'&&h.dataset.otworz&&N[h.dataset.otworz]&&[...subtree(h.dataset.otworz)].some(c=>hitsDrug(new Set([c]),qz.d));
  qz.done=true;
  $('#qres').innerHTML=`<div class="res ${ok?'ok':'no'}"><b>${ok?'Dobrze.':'Nie tutaj.'}</b> ${esc(l.n)} → ${esc(where||'—')}<br><span class="hint">${esc(l.m)}</span></div>
  <p style="margin-top:10px">${nextLvl?'<button class="btn" id="qdeep">Poziom niżej: gdzie dokładnie? ›</button> ':''}<button class="btn" id="qn">Następny lek</button></p>`;
  $('.score').textContent=`wynik: ${sc.ok}/${sc.all}${qz.t==='path'?` · ścieżka ${qz.pts}/${qz.max}`:''}`;
  $('#qn').onclick=async()=>{if(qz.t==='path'&&path.length>1){path=[ROOT];show(ROOT)}pick()};
  const dq=$('#qdeep');if(dq)dq.onclick=async()=>{qz.done=false;await enter(h)};}

/* ---------- Studio ---------- */
function shapeBoxLocal(h){const b=bboxOf(h);return{x:b[0],y:b[1],width:b[2],height:b[3]}}
function inter(a,b,t=1){return a.x+t<b.x+b.width&&b.x+t<a.x+a.width&&a.y+t<b.y+b.height&&b.y+t<a.y+a.height}
function anchorIn(h){ // kotwica circle.anc należąca do hotspotu (po kolejności) leży w kształcie
  const anc=[...svg.querySelectorAll('#labels .anc')];const a=anc.find(x=>x.dataset.hs===h.id)||(anc.some(x=>x.dataset.hs)?null:anc[HS.indexOf(h)]);if(!a)return{ok:null};
  const p=new DOMPoint(+a.getAttribute('cx'),+a.getAttribute('cy')).matrixTransform(a.getCTM());
  for(const e of h.querySelectorAll('.ov-f,.ov-s')){const q=p.matrixTransform(e.getCTM().inverse());const P=new DOMPoint(q.x,q.y);
    if(e.classList.contains('ov-f')&&e.isPointInFill(P))return{ok:true};if(e.classList.contains('ov-s')&&e.isPointInStroke(P))return{ok:true};}
  return{ok:false,a};}
function checks(){const r={},servier=svg.dataset.baza==='servier';r.servier=servier;
  r.layers=['base','hotspots','labels','pins'].map(id=>[id,!!svg.querySelector('#'+id)]);
  r.hs=HS.map(h=>{const m=hsMeta(h);const rows=m.c.map(c=>{const t=D[c];const names=t?t.d.map(x=>x[0]):[];const dup=[...new Set(names.filter((n,i)=>names.indexOf(n)!==i))];
      let st='ok',msg='';if(!t){st='bad';msg=c.startsWith('tk-')?'brak listy tkanki':'brak celu w atlasie'}else if(!t.d.length){st='bad';msg='bez leków'}else if(dup.length){st='warn';msg='duplikaty: '+dup.map(d=>LK[d]?.n||d).join(', ')}
      return{c,cnt:t?t.d.length:0,st,msg}});
    let st=rows.some(x=>x.st==='bad')?'bad':rows.some(x=>x.st==='warn')?'warn':'ok';if(!rows.length)st='bad';
    const a11y=!!h.getAttribute('aria-label')&&h.hasAttribute('tabindex');if(!a11y)st='bad';
    const an=anchorIn(h);if(an.ok===false)st='bad';
    const ot=h.dataset.otworz;const otOk=!ot||!!N[ot];if(!otOk)st='bad';
    return{h,rows,st,a11y,an,ot,otOk}});
  const T=[...svg.querySelectorAll('#labels text')].map(e=>({e,b:e.getBBox()}));r.ov=[];
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(inter(T[i].b,T[j].b))r.ov.push([T[i],T[j]]);
  const scan=servier?['#hotspots','#labels','#pins'].map(s=>svg.querySelector(s)).filter(Boolean):[svg.querySelector('#hotspots'),svg.querySelector('#labels'),svg.querySelector('#pins')].filter(Boolean);
  const txt=scan.map(e=>new XMLSerializer().serializeToString(e)).join('');
  r.lit=[...txt.matchAll(/(?:fill|stroke|stop-color)="(#[0-9a-fA-F]{3,8}|rgb[^"]*|(?!none|transparent|url|var|currentColor)[a-z]+)"/g)].map(m=>m[1]);
  r.attr=!servier||(!!svg.dataset.atrybucja&&/Servier/.test($('#attr').textContent)&&/CC BY/.test($('#attr').textContent));
  r.parent=node().poziom===1||node().rodzice.every(p=>N[p]);
  return r;}
let stTab='wezel';
function studio(){const r=checks();
  HS.forEach(h=>{const b=shapeBoxLocal(h);const x=document.createElementNS(NS,'rect');x.setAttribute('class','hsbox');x.setAttribute('x',b.x-3);x.setAttribute('y',b.y-3);x.setAttribute('width',b.width+6);x.setAttribute('height',b.height+6);svg.appendChild(x);});
  r.ov.forEach(([a,b])=>[a,b].forEach(({b:bb})=>{const x=document.createElementNS(NS,'rect');x.setAttribute('class','ovl');x.setAttribute('x',bb.x);x.setAttribute('y',bb.y);x.setAttribute('width',bb.width);x.setAttribute('height',bb.height);svg.appendChild(x);}));
  const bad=r.hs.filter(x=>x.st!=='ok').length+r.ov.length+r.lit.length+r.layers.filter(l=>!l[1]).length+(r.attr?0:1)+(r.parent?0:1);
  const tabs=`<div class="tabs"><button class="chip" data-tab="wezel" ${stTab==='wezel'?'style="border-color:var(--accent);color:var(--accent)"':''}>Ten węzeł</button><button class="chip" data-tab="drzewo" ${stTab==='drzewo'?'style="border-color:var(--accent);color:var(--accent)"':''}>Całe drzewo</button></div>`;
  if(stTab==='drzewo'){tree(tabs);return}
  const rev=store.get('mapa.rev.'+node().id,{});
  panel.innerHTML=`<div class="kind">Studio · ${esc(node().tytul)}</div>${tabs}<h2>${bad?`${bad} do sprawdzenia`:'Wszystkie kontrole OK'}</h2>
  <div class="row"><span class="kind">Podgląd:</span><button class="chip" data-prev="">motyw aplikacji</button><button class="chip" data-prev="jasny">jasny</button><button class="chip" data-prev="ziemny">ziemny</button><button class="chip" data-theme="dark">ciemny</button>
   <button class="chip" data-w="380">telefon</button><button class="chip" data-w="">pełna</button></div>
  <div class="sec"><span>Kontrakt</span><span>${r.layers.every(l=>l[1])&&!r.lit.length&&r.attr&&r.parent?'<span class="st ok">OK</span>':'<span class="st bad">DO POPRAWY</span>'}</span></div>
  <p class="hint">Warstwy: ${r.layers.map(([n,o])=>`${n} ${o?'✓':'✗'}`).join(' · ')}.<br>Kolory spoza tokenów w warstwach interaktywnych: <b>${r.lit.length}</b>${r.lit.length?` (${esc([...new Set(r.lit)].slice(0,6).join(', '))})`:''}.<br>
  ${r.servier?`Baza Servier: kolory oryginalne tylko w #base. Atrybucja CC BY 4.0: <b>${r.attr?'jest':'BRAK'}</b>.<br>`:'Baza własna.<br>'}Rodzic węzła: <b>${node().poziom===1?'— (poziom 1)':r.parent?node().rodzice.map(p=>N[p].krotko).join(', '):'BRAK'}</b>.</p>
  <div class="sec"><span>Punkty aktywne ↔ atlas</span><span>${r.hs.length}</span></div>
  <table><thead><tr><th>Element</th><th>Cele / leki</th><th>Status</th></tr></thead><tbody>
  ${r.hs.map(x=>`<tr><td><b>${esc(x.h.dataset.nazwa)}</b>${x.h.dataset.typ?'<br><span class="hint">tkanka</span>':''}${x.ot?`<br><span class="hint">› ${esc(x.ot)}${x.otOk?'':' (BRAK WĘZŁA)'}</span>`:''}</td><td>${x.rows.slice(0,8).map(y=>`<code>${esc(y.c)}</code> ${y.cnt}${y.msg?` <span class="hint">· ${esc(y.msg)}</span>`:''}`).join('<br>')}${x.rows.length>8?`<br><span class="hint">+${x.rows.length-8} celów</span>`:''}</td><td><span class="st ${x.st}">${x.st==='ok'?'OK':x.st==='warn'?'UWAGA':'BŁĄD'}</span>${x.an.ok===false?'<br><span class="hint">kotwica poza kształtem</span>':x.an.ok===null?'<br><span class="hint">bez kotwicy</span>':''}${x.a11y?'':'<br><span class="hint">brak dostępności</span>'}</td></tr>`).join('')}</tbody></table>
  <div class="sec"><span>Nachodzące napisy</span><span>${r.ov.length}</span></div>
  ${r.ov.length?`<p class="hint">${r.ov.map(([a,b])=>`„${esc(a.e.textContent)}” × „${esc(b.e.textContent)}”`).join('<br>')}</p>`:'<p class="hint">Brak kolizji.</p>'}
  <div class="sec"><span>Recenzja merytoryczna</span><span>${HS.filter((h,i)=>rev[i]?.ok).length}/${HS.length}</span></div>
  ${HS.map((h,i)=>{const v=rev[i]||{};return `<div class="rv"><label><input type="checkbox" id="rv-${i}" data-i="${i}" ${v.ok?'checked':''}> ${esc(h.dataset.nazwa)}: merytorycznie OK</label><textarea data-i="${i}" placeholder="Uwagi do poprawy…">${esc(v.t||'')}</textarea></div>`}).join('')}
  <p class="hint" style="margin-top:8px">Tu recenzja zapisuje się w tej przeglądarce. W aplikacji trafia do wspólnej tabeli z autorem i datą.</p>`;
  bindStudio();}
function tree(tabs){const pB=Math.round(100*COV.B_osiagalne/COV.B_wszystkie),pC=Math.round(100*COV.cele_przypiete/COV.cele_atlas);
  const rows=NODES.map(n=>{const prob=[];if(n.poziom>1&&!n.rodzice.every(p=>N[p]))prob.push('brak rodzica');n.hs.forEach(h=>{if(h.o&&!N[h.o])prob.push('› '+h.o+' nie istnieje');h.c.forEach(c=>{if(!D[c])prob.push(c+' poza atlasem');else if(!D[c].d.length)prob.push(c+' bez leków')})});
    return `<tr><td><button class="chip" data-go="${n.id}">${esc(n.krotko)}</button></td><td class="mono">${n.poziom}</td><td class="mono">${n.hs.length}</td><td>${prob.length?`<span class="st bad">${prob.length}</span> <span class="hint">${esc(prob.slice(0,3).join('; '))}</span>`:'<span class="st ok">OK</span>'}</td></tr>`}).join('');
  panel.innerHTML=`<div class="kind">Studio · całe drzewo</div>${tabs}<h2>Pokrycie atlasu</h2>
  <p>Leki [B] osiągalne z mapy: <b>${COV.B_osiagalne}/${COV.B_wszystkie}</b> (${pB}%; cel ≥ 85%).</p><div class="bar"><i style="width:${pB}%"></i></div>
  <p>Leki [B] na schematach szczegółowych (poziom 2–3): <b>${COV.B_glebiej}/${COV.B_wszystkie}</b> (${Math.round(100*COV.B_glebiej/COV.B_wszystkie)}%). To liczba, która rośnie z każdą partią.</p><div class="bar"><i style="width:${Math.round(100*COV.B_glebiej/COV.B_wszystkie)}%"></i></div>
  <p>Cele atlasu przypięte do ≥ 1 punktu: <b>${COV.cele_przypiete}/${COV.cele_atlas}</b> (${pC}%).</p><div class="bar"><i style="width:${pC}%"></i></div>
  <p class="hint">Na poziomie ciała narząd zbiera wszystkie cele zlokalizowane w nim w atlasie, więc liczby rosną wraz z kolejnymi schematami szczegółowymi, a nie tylko z sylwetką.</p>
  <div class="sec"><span>Węzły</span><span>${NODES.length}</span></div><table><thead><tr><th>Węzeł</th><th>Poz.</th><th>Pkt</th><th>Kontrola danych</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="sec"><span>Cele z lekami [B] bez miejsca</span><span>${COV.B_bez_miejsca.length}</span></div>
  ${COV.B_bez_miejsca.length?`<table><tbody>${COV.B_bez_miejsca.map(([c,n,k])=>`<tr><td>${esc(n)}<br><code>${esc(c)}</code></td><td class="mono">${k} B</td></tr>`).join('')}</tbody></table>`:'<p class="hint">Każdy cel z lekiem [B] ma miejsce.</p>'}`;
  bindStudio();$$('[data-go]').forEach(b=>b.onclick=()=>{path=pathTo(b.dataset.go);stTab='wezel';show(b.dataset.go)});}
function bindStudio(){
  $$('[data-tab]').forEach(b=>b.onclick=()=>{stTab=b.dataset.tab;refresh()});
  $$('[data-prev]').forEach(b=>b.onclick=()=>{document.documentElement.removeAttribute('data-theme');b.dataset.prev?box.dataset.prev=b.dataset.prev:delete box.dataset.prev});
  $$('[data-theme]').forEach(b=>b.onclick=()=>{delete box.dataset.prev;document.documentElement.setAttribute('data-theme','dark')});
  $$('[data-w]').forEach(b=>b.onclick=()=>{box.style.maxWidth=b.dataset.w?b.dataset.w+'px':''});
  const K='mapa.rev.'+node().id;
  $$('.rv input').forEach(i=>i.onchange=()=>{const v=store.get(K,{});(v[i.dataset.i]??={}).ok=i.checked;store.set(K,v)});
  $$('.rv textarea').forEach(t=>t.oninput=()=>{const v=store.get(K,{});(v[t.dataset.i]??={}).t=t.value;store.set(K,v)});}
function studioFocus(h){HS.forEach(x=>x.classList.toggle('on',x===h));const el=$('#rv-'+HS.indexOf(h));if(el)el.closest('.rv').scrollIntoView({block:'center',behavior:'smooth'});}

/* ---------- start ---------- */
const h0=location.hash.slice(1);
const start=N[h0]?h0:ROOT;path=pathTo(start);
$$('header .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
show(start);
window.__mapa={checks,N,path:()=>path,go:id=>{path=pathTo(id);return show(id)},mode:setMode,pick:pickDrug};
})();
</script>
