# Atlas synchronizacji i ilustracje

## Human

CZAT 4 — Synchronizacja atlasu

* Porównać dane leków w atlasie z nowymi notatkami (atlas powstał z notatek z nocy 9/10.10, które przepadły), poprawić rozbieżności, podpiąć wszystkie 1388 kart (dziś 462 leki mają kartę), republikacja artefaktu XB3mYeMz9D5Lj7ZxXWqJzA + kopia na komputer.

## Assistant

Zaczynam od zebrania wszystkiego: atlas (artefakt), nowe notatki i 1388 kart. Potem porównanie i republikacja.

_[Claude used ToolSearch]_

_[Claude used Glob]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

Now let me look at the atlas structure.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `KARTA-AGENTA-SYNCHRO.md`**

```markdown
# Karta agenta: synchronizacja atlasu leków z notatką bloku

Atlas celów i leków (kurs farmakologii dla studentów stomatologii, podręcznik Olszanecki/Wołkow/Jawień, PZWL 2023) powstał z wcześniejszych, utraconych wersji notatek. Teraz istnieje **nowa, zweryfikowana merytorycznie notatka** bloku. Notatka jest **źródłem prawdy**. Twoje zadanie: porównać każdy wpis leku i celu z bloku z notatką i zwrócić listę poprawek.

## Wejście
- Notatka(-i) bloku: podane w poleceniu (`/home/claude/atlas/notatki/<KLUCZ>.md`). Przeczytaj CAŁĄ (czytaj w kawałkach, jeśli trzeba). Ramki `[!POZA]` (poza podręcznikiem: stan aktualny / korekta podręcznika) też są źródłem prawdy.
- Wpisy leków: `/home/claude/atlas/in/<BLOK>_leki.jsonl` — pola: id, nazwa, grupa, cele[{cel,dzialanie}], mechanizm, efekt, wskazania[], dn[], przeciwwskazania[], interakcje[], stomatologia, B, strony, bloki[].
- Wpisy celów: `/home/claude/atlas/in/<BLOK>_cele.jsonl` — pola: id, nazwa, rodzaj, lokalizacja, sygnal, efekt, ligand.
- Lista wszystkich id celów: `/home/claude/atlas/in/cele_wszystkie.json`.

## Co sprawdzasz (dla każdego leku)
1. **Błędy merytoryczne** względem notatki: mechanizm (kierunek działania, receptor, enzym, prolek/aktywacja), cele i rodzaj działania, wskazania, DN, przeciwwskazania, interakcje, gabinet stomatologiczny. To jest priorytet.
2. **Sprzeczności liczbowe**: dawki, stężenia, odsetki, czasy, strony.
3. **Nazwa** w formie z podręcznika (tak jak w notatce), np. simwastatyna, tykagrelor, haloperydol, sytagliptyna, denozumab, karwedylol, torazemid, rozuwastatyna, tiamazol, tetrakaina. Jeśli atlas ma inną formę niż notatka → popraw `nazwa` (id NIE zmieniaj).
4. **B** (bardzo często pytane): jeśli notatka oznacza lek/zagadnienie [B], a atlas ma `false` (lub odwrotnie, gdy notatka wyraźnie nie daje B lekowi, który w atlasie ma B) → zaproponuj zmianę. Przy wątpliwości nie zmieniaj.
5. **Braki ważne**: jeśli notatka podaje kluczową cechę leku (zwłaszcza [B]), której nie ma we wpisie (np. charakterystyczne DN, przeciwwskazanie, interakcja, znaczenie w stomatologii) → dopisz (zwróć pełną nową listę).
6. **Strony**: jeśli notatka przy leku podaje (s. N) wyraźnie inne niż `strony` → popraw.

Nie poprawiasz stylu ani długości, jeśli treść jest zgodna z notatką. Nie zmieniasz treści na podstawie własnej wiedzy, jeśli notatka mówi coś innego — ale jeśli wpis atlasu zawiera fakt, którego notatka nie zawiera, a jest oczywiście błędny (wg aktualnej wiedzy), zgłoś go jako poprawkę z `waga:"powazna"` i uzasadnieniem.
Lek z atlasu, którego notatka w ogóle nie omawia (należy głównie do innego bloku) → sprawdź tylko to, co notatka o nim mówi; jeśli nic — pomiń.

## Cele (lżej)
Sprawdź cele bloku: nazwa, lokalizacja, sygnał, efekt, ligand — tylko rażące błędy względem notatki.

## Leki brakujące
Jeśli notatka omawia lek oznaczony [B], którego nie ma w atlasie (sprawdź po nazwie i synonimach w CAŁYM atlasie: `grep -i` w `/home/claude/atlas/in/*_leki.jsonl`), zwróć pełny nowy wpis (`op:"nowy"`). Tylko [B] albo leki wyraźnie ważne w notatce; maksymalnie 15.

## Wyjście
Zapisz JSONL do `/home/claude/atlas/out/<BLOK>.jsonl` (zapisuj partiami, dopisuj w trakcie — nie trzymaj wszystkiego na koniec). Jeden rekord = jedna poprawka:

```json
{"op":"popraw","typ":"lek","id":"klopidogrel","pole":"mechanizm","stara":"<dokładna stara wartość>","nowa":"<nowa pełna wartość pola: string / lista / bool>","powod":"notatka s. 380: CYP2C19 aktywuje prolek (nie inaktywuje)","waga":"powazna"}
{"op":"popraw","typ":"cel","id":"cox-1","pole":"efekt","stara":"…","nowa":"…","powod":"…","waga":"drobna"}
{"op":"nowy","typ":"lek","id":"<id-ascii-z-myslnikami>","nowa":{pełny obiekt leku jak w wejściu, bez karty},"powod":"notatka [B] s. …","waga":"powazna"}
{"op":"uwaga","typ":"lek","id":"…","pole":"…","powod":"niepewne – do decyzji człowieka: …"}
```

Zasady pól:
- `nowa` to **pełna** nowa wartość pola (dla list: cała lista, nie tylko dopisek).
- `cele`: `[{"cel":"<id z cele_wszystkie.json>","dzialanie":"<jedno z: agonista, częściowy agonista, aktywator, otwieracz, modulator allosteryczny (+), modulator allosteryczny (−), antagonista, odwrotny agonista, bloker, inhibitor, substrat/prekursor, inny>"}]`. Nie wymyślaj nowych id celów; jeśli brakuje celu, użyj `op:"uwaga"`.
- `waga`: `powazna` = błąd merytoryczny, który mógłby kosztować punkt na egzaminie / sprzeczność z notatką; `drobna` = uzupełnienie, nazwa, strona, B.
- Styl: polski, zwięźle, jak we wpisach atlasu. Strzałki → ↑ ↓ dozwolone. Zero nazwisk prowadzących, zero emoji.
- Nazwy leków w formie z podręcznika/notatki.

Na końcu sprawdź plik: `python3 -c "import json;[json.loads(l) for l in open('/home/claude/atlas/out/<BLOK>.jsonl')]"`.

## Odpowiedź końcowa (krótko, max 15 linii)
Liczba sprawdzonych leków, liczba poprawek (powazna/drobna), liczba nowych, liczba uwag, 5 najważniejszych poprawek jednym zdaniem każda.

```

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Artifact]_

Now the report and copies on your computer.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Atlas jest zsynchronizowany z nowymi notatkami, ma podpięte wszystkie 1388 kart i jest już opublikowany pod tym samym linkiem (wersja 3). Kopię HTML zapisałem na komputerze w `Claude outputs/` (podmieniła starą). Raport i pełną listę zmian masz w `Claude outputs/atlas_synchro/`. Poprzednią wersję atlasu, sprzed synchronizacji, zostawiłem tam jako `atlas_v2_przed_synchro.html`.

**Rozbieżności z notatkami**
- Każdy blok porównałem z jego notatką (dla W01 z obiema). Notatka była źródłem prawdy.
- Zmieniłem 629 pól, z tego 67 to poważne błędy merytoryczne. Najczęstszy wzorzec: wpis opisywał lek tylko od jednej strony, bo atlas sklejano z różnych bloków. Przykłady:
  - **Fenytoina i karbamazepina:** był tylko opis indukcji CYP, brakowało blokady kanałów Na⁺.
  - **Paracetamol:** był tylko metabolizm do NAPQI, brakowało właściwego mechanizmu.
  - **Ryfampicyna i izoniazyd:** brakowało działania na prątki.
  - **Amantadyna:** był tylko opis działania na grypę.
  - **Nitrogliceryna:** opisana jako „uwalnia NO”, a to prolek, czyli pośredni donor NO.
  - **Karwedylol i labetalol:** miały skopiowaną z propranololu interakcję z adrenaliną.
- Większość drobnych zmian to:
  - strony z właściwego bloku,
  - 66 zmian flagi B, zgodnie z [B] w notatce,
  - nazwy w formie z podręcznika (karwedylol, torazemid, tamsulozyna, denozumab, kotrymoksazol).
- Usunąłem treści przeniesione z innych leków, np.:
  - DN nitrofurantoiny wpisane przy nifurtymoksie,
  - przeciwwskazanie amprenawiru (glikol propylenowy) wpisane przy emtrycytabinie,
  - „ciężką neutropenię” przy klopidogrelu (to cecha tyklopidyny).
- Scaliłem 6 zdublowanych leków i usunąłem 205 powtórzonych pozycji w listach.
- Dodałem 17 leków, które notatki omawiają, a których w atlasie nie było, np. irynotekan, nitrazepam, lormetazepam, kannabidiol i dasatynib. Doszły też 3 nowe cele: topoizomeraza I, cereblon i BCR-ABL.

**Kontrola**
Osobny weryfikator, który nie widział, jak powstawały poprawki, sprawdził z notatkami wszystkie 67 poważnych poprawek i 17 nowych leków. Wynik: 77 bez zastrzeżeń, 4 błędy i 3 wątpliwe, wszystkie poprawione. Najważniejsze z nich:
- propranolol miał samo „guz chromochłonny”, bez zastrzeżenia „po α-blokerze”;
- przy metronidazolu wersja z podręcznika dla I trymestru była przekręcona.

Pozostałych drobnych poprawek nikt już niezależnie nie sprawdzał. Nowych leków nie sprawdzałem w samym podręczniku, tylko w notatkach.

**Karty**
- Wszystkie 1388 kart są w atlasie. Nowy widok „Karty” ma filtry bloku, typu karty i B, a wyszukiwarka znajduje też karty.
- Lek ma teraz w opisie swoje karty („Sprawdź się”) oraz zwiniętą listę kart, w których tylko się pojawia.
- Kartę główną ma 712 leków (wcześniej 462), a jakąkolwiek kartę 1352 z 1478.
- 30 kart nie dotyczy żadnego leku (np. farmakokinetyka, EBM). Są dostępne w widoku „Karty”, ale nie są przypięte do żadnego leku.
- Powiązania kart z lekami dobiera skrypt po nazwach i grupach leków. W listach „pojawia się też w kartach” zdarzą się więc pojedyncze trafienia nie na temat.

**Do Twojej decyzji (23 pozycje, nie ruszałem)**
Pełna lista jest na końcu raportu. Głównie to:
- **Flaga B tam, gdzie notatka jej nie daje:** cytalopram, zyprazydon, sertyndol, zonisamid, acebutolol.
- **Podręcznik kontra aktualna wiedza:** pankuronium (dopisałem wersję z podręcznika), prymidon, perazyna.
- **Wskazania bez pokrycia w notatce:** nifuroksazyd w giardiozie, terlipresyna, chloramina.

Raport z sekcją o formacie danych zapisałem też w projekcie, więc czat z promptami dla Cursora może z niego skorzystać.

[attachment: KARTA-AGENTA-SYNCHRO.md]

## Human

Przeczytaj z projektu `claude/MAPA-HANDOFF-ILUSTRACJE.md` i realizuj go od partii 0. Folder z zestawami Servier: `/Users/miuoshk/Downloads/ServierMedicalArt-all-kits`. Wyniki zapisuj na bieżąco do `Claude outputs/mapa/` i do projektu. Po partii 0 zatrzymaj się i pokaż mi mapę.

[attachment: MAPA-HANDOFF-ILUSTRACJE.md]

## Assistant

Zaczynam partię 0: zbieram narzędzia pilota, gotowe SVG i atlas, potem szukam sylwetki w zestawach Servier.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `mapa.js`**

```javascript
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
const hitsDrug=(cset,lid)=>{const l=LK[lid];if(!l)return false;for(const c of cset){if(c.startsWith('tk-')){if(drugsOf(c).includes(lid))return true}else if(l.c.includes(c))return true}return false};
function places(lid){ // [{nid,h,path}]
  const out=[];for(const n of NODES)for(const h of n.hs)if(hitsDrug(new Set(own(h)),lid))out.push({nid:n.id,h});return out;}
function pathTo(id){const p=[id];let cur=id;while(N[cur].rodzice.length){cur=N[cur].rodzice[0];p.unshift(cur)}return p;}

/* ---------- stan ---------- */
let mode=store.get('mapa.mode','nauka'), drug=null, path=[ROOT], svg=null, HS=[], VB0=[], vb=[], moved=false;
const node=()=>N[path[path.length-1]];
const hsMeta=el=>node().hs.find(h=>h.id===el.id)||{c:(el.dataset.cel||'').split(/\s+/).filter(Boolean),n:el.dataset.nazwa,t:el.dataset.typ,o:el.dataset.otworz};
$('#stat').textContent=`FARMAKOLOGIA · ${NODES.length} WĘZŁÓW · ${Object.keys(LK).length} LEKÓW NA MAPIE`;

/* ---------- render węzła ---------- */
function mount(id,vbStart){
  const layer=document.createElement('div');layer.className='layer';layer.innerHTML=SVGS[id];
  const s=layer.querySelector('svg');
  return {layer,s,vb0:s.getAttribute('viewBox').split(/\s+/).map(Number)};}
function attach(m,id){
  svg=m.s;VB0=m.vb0;vb=[...VB0];HS=[...svg.querySelectorAll('#hotspots .hs')];
  $('#attr').innerHTML=N[id].atrybucja;
  HS.forEach(h=>{h.addEventListener('click',()=>{if(moved)return;onHS(h)});h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onHS(h)}})});
  bindSvg();crumbs();try{history.replaceState(null,'','#'+id)}catch(e){}}
function show(id,opts={}){
  const m=mount(id);stage.innerHTML='';stage.appendChild(m.layer);attach(m,id);
  if(opts.vb){setVB(opts.vb);tween([...VB0],420);}
  refresh();}
async function crossTo(id,fromVB){ // przenikanie do nowego węzła
  const m=mount(id);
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
  await tween(fitBox(bboxOf(el)),400);
  const child=mount(to); // start dziecka z „ciasnego” kadru
  path.push(to);
  const v=child.vb0;const start=[v[0]+v[2]*.3,v[1]+v[3]*.3,v[2]*.4,v[3]*.4];
  await crossTo(to,start);}
async function goTo(i){ // okruszki: wróć do path[i]
  if(i>=path.length-1)return;
  const childId=path[i+1];path=path.slice(0,i+1);
  const m=mount(path[i]);stage.appendChild(m.layer);m.layer.style.position='absolute';m.layer.style.visibility='hidden';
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
  const anc=[...svg.querySelectorAll('#labels .anc')];const i=HS.indexOf(h);const a=anc[i];if(!a)return{ok:null};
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
window.__mapa={checks,N,path:()=>path,go:id=>{path=pathTo(id);show(id)},mode:setMode,pick:pickDrug};
})();
</script>

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Artifact]_

_[Claude used Artifact]_

Now the report and the save to your computer and the project.

**Claude created `RAPORT-PARTIA-0.md`**

```markdown
# Mapa ciała — raport partii 0 (10.10.2026)

Artifact „Mapa ciała”: https://claude.ai/artifact/Go1FhmuH3Z5ZUKybLwJhMy (nowy; pilot Studio zostaje bez zmian).
Komputer: `Claude outputs/mapa/` (mapa_ciala.html, mapa.json, svg/, narzedzia/, review/).

## Co doszło
- **L1 `cialo`**: sylwetka złożona z 20 ilustracji Servier (People „Outlines 2”, mózg, płuca, serce, aorta, wątroba, żołądek, śledziona, trzustka, jelito cienkie i grube, nerki z moczowodami i pęcherzem, macica, tarczyca, kość udowa, mięsień) + 5 medalionów (oko, jama ustna, krew, odporność, patogeny). 20 hotspotów; narząd zbiera cele z atlasu po polu `lokalizacja` (regex + recenzja).
- **L2 `jama-ustna`** (Digestive 7): śluzówka, wargi (HSV), dziąsła, zęby › ząb, język.
- **L3 `zab`** przerobiony (Digestive 12): szkliwo, zębina (kształt zęba minus szkliwo i miazga), miazga i nerw, dziąsło i ozębna, kość wyrostka (z przegrodą międzykorzeniową), naczynia. Śluzówka/ślina przeniesione do jamy ustnej.
- Wpięte: `serce` (+ kanał Ca²⁺ L w węźle SA; NaV w pęczku Hisa przefiltrowany do leków przeciwarytmicznych), `nefron` (kotwica pętli przeniesiona na grube ramię wstępujące), `synapsa-adrenergiczna` (rodzice: ciało › naczynia oraz serce › mięsień).
- **Silnik drzewa**: `mapa.json` (wersja 1.1, węzły z `rodzice`), animacja viewBox → przenikanie, okruszki, „Wstecz”, głęboki link `#id`, tryby Nauka / Lek (podświetlenie na wszystkich poziomach, agregacja poddrzewa na L1, lista miejsc ze skokiem) / Quiz (ten poziom + ścieżka od człowieka) / Studio (kontrole węzła + zakładka „całe drzewo”).

## Kontrola jakości
- Studio: wszystkie 6 węzłów OK (warstwy, zero literałów kolorów poza #base, atrybucja CC BY, cele w atlasie z ≥1 lekiem, brak nachodzących napisów, **kotwica w kształcie** (isPointInFill/isPointInStroke), `data-otworz` → istniejący węzeł, rodzic węzła).
- Telefon 380 px: brak poziomego przewijania. Brak błędów JS.
- Pokrycie: leki [B] osiągalne z mapy 556/556 (przez listy narządów L1); **na schematach szczegółowych L2–L3: 205/556 (37%)** — to właściwa miara postępu kolejnych partii.

## Recenzja świeżych agentów (naniesione)
- Narządy L1 (agent B): fałszywe trafienia regexu usunięte (np. „kora” → enzymy kory nadnercza w mózgu, „jądro” → DAT/integraza w układzie rozrodczym, „kanalik” → pompa protonowa w nerce, szpik liczony jako kość); dodane braki (VKORC1 → krew, PDE5 → układ rozrodczy, receptor GKS → odporność/płuca/skóra/jelito/kość, D₂ → żołądek, β → oko, antyseptyki → jama ustna/skóra, sugammadeks → mięsień).
- Schematy i tkanki (agent A): zębina bez szkliwa, kość z przegrodą międzykorzeniową, kotwica pętli Henlego, Ca²⁺ L w węźle SA, filtr NaV, opis mannitolu; listy tkanek przycięte (tk-sluzowka 140→110, tk-kosc bez inhibitorów aromatazy, tk-miazga bez benzokainy/tetrakainy/kokainy, tk-naczynia 39→47), poprawione opisy (fluor działa głównie miejscowo; okno ryzyka tetracyklin).
- Zostaje jako uwaga: pas „dziąseł” w jamie ustnej ma boczne fragmenty przy kącikach ust (kształt z Servier); tk-sluzowka wciąż długa (110, głównie leki antycholinergiczne).

## Poprawki atlasu (republikacja v3.1)
- Dodany cel `hydroksylaza-tyrozyny` i lek **metyrozyna** (spoza podręcznika, guz chromochłonny).
- Amfetamina: usunięty podwójny wiersz `net`.
- Scalone `deuterotetrabenazyna` → `deutetrabenazyna`; dziurawiec bez MAO-A; tetracykliny: przebarwienia zębiny (nie szkliwa).

## Następna partia (wg pokrycia leków B)
Kolejność proponowana: płuca/oskrzela (mięśniówka oskrzeli β₂/M₃/CysLT₁), mózg (przekrój + synapsy DA/5-HT/GABA), naczynia (ściana tętnicy, śródbłonek), krew (płytka, kaskada krzepnięcia), żołądek (komórka okładzinowa), bakteria (ściana, rybosom, gyraza). Do tego: ślinianki pod jamą ustną, nadnercza, synapsa adrenergiczna na bazie Neural-cells.
Rozmiar strony: 2,4 MB (L1 ~1,1 MB). Przy ok. 15 węzłach przejście na osobne pliki SVG (`files`) z leniwym ładowaniem.

```

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Partia 0 jest gotowa i zgodnie z planem zatrzymuję się tu, żebyś ją obejrzał. Mapa jest opublikowana jako nowy artifact „Mapa ciała”, a pilot Studio został bez zmian.

**Co jest na mapie**
- **Sylwetka (poziom 1):** w zestawach Servier nie ma gotowego człowieka z narządami, więc złożyłem go z 20 ilustracji. Podstawą jest kobieca sylwetka z People, a na nią nałożyłem mózg, płuca, serce, aortę, wątrobę, żołądek, trzustkę, śledzionę, jelita, nerki z pęcherzem, macicę, tarczycę, kość udową i mięsień.
  - Oko, jamę ustną, krew, odporność i patogeny dałem jako okrągłe ilustracje z boku, bo w twarzy sylwetki nie ma oczu ani ust.
  - Wszystkie 20 obszarów jest klikalnych. Kobieca sylwetka, bo jest na niej macica.
- **Kolejne poziomy:**
  - Człowiek › Serce › synapsa adrenergiczna
  - Człowiek › Nerki › Nefron
  - Człowiek › Jama ustna › Ząb
  - Człowiek › Naczynia › synapsa adrenergiczna
- **Ząb przerobiony:**
  - Ma tylko tkanki zęba: szkliwo, zębinę (bez szkliwa i miazgi), miazgę z nerwem, dziąsło z ozębną, kość wyrostka razem z kością między korzeniami oraz naczynia.
  - Śluzówka, wargi, język i dziąsła są teraz na osobnym poziomie „jama ustna”.
- **Tryby:**
  - **Nauka:** klik w narząd pokazuje cele i leki, a przycisk „Wejdź głębiej” przybliża i otwiera kolejny poziom.
  - **Lek:** podświetla miejsca leku na wszystkich poziomach i daje listę miejsc z możliwością przejścia do każdego.
  - **Quiz:** pyta na bieżącym poziomie albo prowadzi ścieżką od człowieka w głąb.
  - **Studio:** sprawdza bieżący schemat i ma zakładkę z pokryciem całego drzewa.

**Kontrola**
- Wszystkie kontrole Studio przechodzą na każdym z 6 schematów. Nowy test, czy kropka podpisu leży w swojej strukturze, wyłapał 4 źle ustawione kropki: dwie w nefronie, jedną w sercu i jedną przy kości na sylwetce. Wszystkie poprawiłem. Na telefonie nie ma przewijania w bok, a w konsoli nie ma błędów.
- Dwóch niezależnych agentów zrobiło recenzję merytoryczną i wszystko naniosłem. Najważniejsze:
  - Przypisanie celów do narządów robione automatycznie po słowach miało sporo pomyłek. Na przykład słowo „kora” wciągnęło enzymy kory nadnercza do mózgu, a „jądro” wciągnęło transporter dopaminy i integrazę HIV do układu rozrodczego.
  - Nie było też kilku ważnych przypisań, m.in. VKORC1 (warfaryna) w krwi i PDE5 (sildenafil) w układzie rozrodczym.
  - Listy leków dla tkanek przyciąłem do leków, które naprawdę dają dany efekt.
- **Pokrycie:**
  - Do każdego z 556 leków [B] da się dojść z mapy, ale tylko przez listy na poziomie narządów.
  - Na szczegółowych schematach (poziom 2–3) jest 205 z 556 leków [B], czyli 37%. Ta liczba ma rosnąć z kolejnymi partiami.

**Poprawki w atlasie** (zaktualizowany pod tym samym linkiem, kopia na komputerze)
- Dodałem cel „hydroksylaza tyrozyny” i lek metyrozyna.
- Usunąłem podwójne przypisanie amfetaminy do transportera noradrenaliny (NET).
- Scaliłem zdublowaną deutetrabenazynę.
- Dziurawiec nie hamuje już MAO-A.
- Przy tetracyklinach jest teraz przebarwienie zębiny, a nie szkliwa.

**Co zostało do poprawy**
- Na poziomie jamy ustnej obszar „dziąsła” ma małe boczne fragmenty przy kącikach ust, bo tak jest narysowany na ilustracji Servier.
- Strona waży 2,4 MB, z czego sama sylwetka ok. 1,1 MB. Przy kilkunastu schematach rozbiję ją na osobne pliki ładowane na żądanie.
- Nadnercza i ślinianki nie mają jeszcze swoich schematów.

Wszystkie pliki są w `Claude outputs/mapa/` i w projekcie. Raport partii jest w `claude/mapa/RAPORT-PARTIA-0.md`.

Daj znać, czy sylwetka i nawigacja Ci pasują. Następna partia według liczby leków [B]: oskrzela, mózg z synapsami, ściana naczynia, płytka krwi z krzepnięciem, komórka okładzinowa żołądka i bakteria.

[attachment: RAPORT-PARTIA-0.md]

## Human

to czego nam brakuje do kompletnego atlasu?

## Assistant

_[Claude used Bash]_

Rozumiem, że chodzi o mapę ciała z atlasem w środku. Same dane atlasu są prawie kompletne. Brakuje głównie szczegółowych schematów: na razie są 4 z ok. 45 zaplanowanych w handoffie.

**Gdzie stoimy**
- Do każdego z 556 leków [B] da się dojść z mapy, ale dziś tylko przez listy przy narządach na sylwetce.
- Na szczegółowych schematach (narząd w przekroju, komórka, synapsa) jest 205 z 556 leków [B], czyli 37%. Celem jest co najmniej 85%.
- Gotowe schematy: serce, nefron, jama ustna, ząb i synapsa adrenergiczna. Szósty węzeł to sama sylwetka.

**Gdzie brakuje najwięcej** (leki [B] bez szczegółowego schematu; jeden lek może liczyć się w kilku miejscach)

| Obszar | Leki [B] | Czego brakuje |
|---|---|---|
| Patogeny | 105 | bakteria (ściana, rybosom 30S/50S, gyraza, foliany), cykl HIV, wirus grypy, grzyb (ergosterol) |
| Mózg | 96 | przekrój mózgu oraz synapsy dopaminergiczna, serotoninergiczna, GABA-ergiczna i cholinergiczna |
| Jelito | 61 | ściana jelita i kosmki |
| Wątroba | 53 | zrazik i hepatocyt (CYP, reduktaza HMG-CoA) |
| Naczynia | 53 | ściana tętnicy, śródbłonek, mięsień gładki naczynia |
| Płuca | 40 | oskrzele i mięśniówka oskrzeli (β₂, M₃, CysLT₁) |
| Żołądek | 40 | komórka okładzinowa (pompa protonowa, H₂, M₃) |
| Krew | 33 | płytka krwi i kaskada krzepnięcia |
| Nerki | 30 | komórki kanalików: proksymalnego, pętli, dystalnego i zbiorczego |
| Układ rozrodczy | 29 | macica (oksytocyna, prostaglandyny, tokolityki) |
| Serce | 28 | kardiomiocyt i komórka węzła zatokowego |
| Odporność | 27 | limfocyt T (kalcyneuryna, mTOR, IL-2) |
| Skóra, mięsień | po 25 | skóra, złącze nerwowo-mięśniowe |
| Trzustka, kość | 17 i 16 | wyspa trzustki z komórką β, przebudowa kości (osteoklast) |
| Oko, jama ustna, pęcherz, tarczyca | 6–9 każde | oko (jaskra), ślinianki, pęcherz, tarczyca |

Poza listą z handoffu na sylwetce nie ma jeszcze nadnerczy ani przysadki. Komórka nowotworowa z cyklem komórkowym też czeka na swój schemat.

**Inne braki**
- **Do przebudowy:**
  - synapsa adrenergiczna: dziś jest rysowana moim własnym generatorem, docelowo na grafice Servier;
  - nefron: warto sprawdzić, czy zestaw Servier ma ładniejszą wersję;
  - kształt dziąseł w jamie ustnej: ma boczne fragmenty przy kącikach ust.
- **Technicznie:** przy ok. 15 schematach strona robi się za ciężka. Wtedy rozbiję ją na osobne pliki, które ładują się dopiero po wejściu w dany schemat.
- **Wyjście dla aplikacji:** aneks do promptów dla Cursora. Ma objąć format danych mapy, komponent mapy w aplikacji, wymóg podpisu licencji Servier przy ilustracjach, zapis recenzji w bazie i testy akceptacyjne. Planowo robię go na końcu.
- **Atlas leków:**
  - Brakuje tylko jednego połączenia z celem: 1 lek z 1478 nie ma celu, a każdy lek [B] ma cel.
  - 31 kart dotyczy pojęć bez konkretnego leku (farmakokinetyka, EBM). Siedzą w widoku „Karty”, więc tak zostaje.
  - Po Twojej stronie zostały 23 punkty z synchronizacji atlasu, m.in. flaga B przy cytalopramie i zyprazydonie. Pełna lista jest w `claude/RAPORT-SYNCHRO-ATLASU-2026-10-10.md`.

**Ile pracy**
Przy ok. 6 schematach na partię to jakieś 6–7 partii. Kolejność według liczby leków [B]:
1. bakteria i patogeny
2. mózg z synapsami
3. jelito, wątroba i naczynia
4. oskrzela, żołądek i krew
5. reszta

Próg 85% leków [B] na szczegółowych schematach powinien paść po 3.–4. partii.

Mam ruszać z partią 1 w tej kolejności, czy wolisz najpierw coś zmienić w sylwetce albo nawigacji?

## Human

hm. chyba nie ma co. trzeba ruszać

## Assistant

Ruszam z partią 1: patogeny (bakteria, wirusy, grzyb) oraz mózg z synapsami. Najpierw przegląd zestawów pod te schematy.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_commit_files]_

Now the synapse. Let me look at the grid and the pieces.

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Launching the fresh-eyes review while I sync files.

_[Claude used Agent]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Studio is clean on all 13 nodes. Visual check of the fixed ones:

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Artifact]_

Now the report, then save everything to the computer and the project.

**Claude created `RAPORT-PARTIA-1.md`**

```markdown
# Mapa ciała: raport partii 1 (10.10.2026)

Artifact „Mapa ciała” (ten sam link co w partii 0), wersja 2. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia1/`.

## Co doszło (7 nowych węzłów, razem 13)
- **L2 `patogeny`**: siatka 9 medalionów Servier: bakteria ›, HIV ›, grypa, SARS-CoV-2 i wirusy RNA, herpeswirusy, wirusy hepatotropowe, grzyby, pierwotniaki, robaki. Każdy medalion ma listę celów z atlasu. Medalion „patogeny” na L1 otwiera teraz ten węzeł.
- **L3 `bakteria`** (Microbiology): ściana komórkowa (z maską: bez błony i cytoplazmy), błona cytoplazmatyczna, cytoplazma (foliany, prekursory peptydoglikanu), rybosomy 70S, nukleoid.
- **L3 `hiv`**: gp120 (CD4, CCR5), gp41 (fuzja), kapsyd i proteaza, RNA z RT i integrazą.
- **L2 `mozg`**: złożenie dwóch przekrojów (strzałkowy i czołowy). Hotspoty:
  - przekrój strzałkowy: kora ›, podwzgórze, przysadka, pień i rdzeń ›;
  - przekrój czołowy: jądra podstawy ›, wzgórze, hipokamp.
  - Hotspot L1 „mózg” otwiera ten węzeł.
- **L3 synapsy** (baza Servier Neural-cells z ikonami enzymów, transporterów, receptorów i kanałów z Receptors-channels):
  - `synapsa-dopaminergiczna`: TH, DDC, VMAT2, MAO-B, DAT, autoreceptor D₂, D₁, D₂/D₃, COMT;
  - `synapsa-serotoninergiczna`: TPH, AADC, VMAT2, MAO-A, SERT, autoreceptor 5-HT₁A, 5-HT₂A/₂C, 5-HT₁A/₄/₇, 5-HT₃ (kanał);
  - `synapsa-gaba`: GAD, kanał Na⁺ (filtr: leki przeciwpadaczkowe i ośrodkowe), kanał Ca²⁺ α₂δ, GABA-B (pre i post), SV2A, transaminaza GABA, GAT-1, GABA-A.
- **Narzędzia**:
  - `compbuild.py`: węzeł złożony z wielu ilustracji, kontrakt v1.1. Selektory działają na kawałek z jego transformacją; usuwa tło slajdów.
  - `nodebuild.finish()`: wspólne kotwice i podpisy.
  - Cele wirtualne `cel@filtr`:
    - `@oun`: bez leków działających tylko obwodowo;
    - `@agonisci`;
    - `@osrodkowe`;
    - `@lek1+lek2`: lista dozwolonych leków.

## Kontrola jakości
- Studio: 13/13 węzłów bez uwag. Sprawdzone: warstwy, literały kolorów, atrybucja, cele z lekami, nachodzenie podpisów, kotwica w kształcie, `data-otworz`, rodzic.
- Test nawigacji: Człowiek › Mózg › Synapsa DA oraz Człowiek › Patogeny › Bakteria.
- Telefon 380 px bez poziomego przewijania. Brak błędów JS.
- **Pokrycie leków [B] na schematach szczegółowych L2–L3: 390/556 (70%)**, w partii 0 było 205/556 (37%). Cel z handoffu to ≥85%.
- Rozmiar strony: 5,3 MB. Przed partią 2 trzeba przejść na osobne pliki SVG ładowane leniwie.

## Recenzja świeżego agenta (naniesione)
- **Kotwice i grafika**:
  - autoreceptory D₂, 5-HT₁A i GABA-B przeniesione na boczną błonę presynaptyczną (wcześniej wyglądały na postsynaptyczne);
  - kotwica gp41 na łodydze (nie na gp120), kapsyd na ścianie kapsydu;
  - ściana, cytoplazma i nukleoid bakterii;
  - jądra podstawy na skorupie;
  - rozplątane krzyżujące się linie (Na⁺/GAD, GABA-A/GABA-B, D₂/D₁).
- **Cele w węzłach**:
  - leki działające tylko obwodowo odfiltrowane w mózgu: H₁ (feksofenadyna, cetyryzyna…), M₁ (ipratropium, tiotropium…), μ (loperamid, metylnaltrekson…), AChE (neostygmina, pirydostygmina…);
  - przysadka dostała D₂ (agoniści: hiperprolaktynemia);
  - z wzgórza usunięty 5-HT₇;
  - w grzybach syntaza tymidylanowa pokazuje tylko flucytozynę.
- **Poprawki atlasu (republikacja, wersja 5)**:
  - dekstrometorfan bez receptora μ;
  - fenobarbital: NMDA → AMPA;
  - pregabalina bez GAD (zostaje α₂δ);
  - chlorchinaldol i kliochinol: z „redukcji grupy nitrowej” i LPS → denaturacja białek i błon;
  - dalbawancyna bez depolaryzacji błony;
  - prymachina i tafenochina na cytochromie bc1: działanie „inny” (nie inhibitor);
  - „nimezulid” → nimesulid;
  - DHPS bez notatki roboczej w nazwie;
  - nazwy „receptor GABA-A / GABA-B”.
- **Podpisy**: telotrystat, lewetyracetam/briwaracetam, kwas walproinowy, „MAO-B (głównie glej)”, „leki „Z””.
- **Zostaje jako uwaga**:
  - pirantel na cholinesterazie robaków (główny mechanizm to agonizm receptora nikotynowego);
  - amfetamina [B] na MAO-A;
  - ergotamina na 5-HT₂A (częściowy agonista);
  - kodeina „częściowy agonista” μ (lepiej: prolek morfiny);
  - pentazocyny brak na μ;
  - mykofenolan na IMPDH w medalionie wirusów;
  - „Inmazeb” to nazwa handlowa;
  - „tetracykliny” jako wpis klasy obok pojedynczych leków na 30S;
  - kotwice rybosomów i nukleoidu leżą blisko siebie.

## Następna partia
1. Przejście na leniwe ładowanie SVG (`files`).
2. Kolejne węzły według braków pokrycia: jelito (61 leków B), wątroba (53), naczynia: ściana tętnicy i śródbłonek (53), płuca/oskrzela (40), żołądek: komórka okładzinowa (40), krew: płytka i krzepnięcie (33).
3. Do dodania: synapsa cholinergiczna i NMJ (M₁, AChE, Nm), ślinianki, nadnercza.

```

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Now the project (report + tools + data, no big HTML).

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Partia 1 jest gotowa i opublikowana na tym samym linku co mapa z partii 0. W Studio wszystkie 13 węzłów przeszły bez uwag. Działa przejście Człowiek › Mózg › Synapsa DA i Człowiek › Patogeny › Bakteria, nie ma błędów, a na telefonie nic nie ucieka w bok 🧠🦠

**Co doszło (7 nowych węzłów):**
- **Patogeny** – siatka 9 medalionów: bakteria ›, HIV ›, grypa, SARS-CoV-2 i wirusy RNA, herpeswirusy, wirusy hepatotropowe, grzyby, pierwotniaki, robaki. Medalion „patogeny” i „mózg” na ciele w końcu coś otwierają.
- **Bakteria w przekroju** – ściana, błona, cytoplazma (foliany), rybosomy 70S, nukleoid.
- **Wirion HIV** – gp120 (CD4/CCR5), gp41 (fuzja), kapsyd i proteaza, RNA z odwrotną transkryptazą i integrazą.
- **Mózg** – dwa przekroje obok siebie:
  - strzałkowy: kora, podwzgórze, przysadka, pień i rdzeń;
  - czołowy: jądra podstawy, wzgórze, hipokamp.
- **Trzy synapsy** zbudowane z ilustracji Servier, z ikonami enzymów, transporterów, receptorów i kanałów:
  - **dopaminergiczna:** hydroksylaza tyrozyny → dekarboksylaza DOPA → VMAT2 → D₁/D₂, a na końcu DAT, MAO-B i COMT;
  - **serotoninergiczna:** SERT, MAO-A, 5-HT₁A jako autoreceptor, 5-HT₂A/₂C, 5-HT₃ jako kanał;
  - **GABA-ergiczna:** GABA-A, GABA-B, GAT-1, transaminaza GABA, SV2A, a do tego kanały Na⁺ i Ca²⁺ α₂δ, czyli cele leków przeciwpadaczkowych.

**Pokrycie:** leki [B] na szczegółowych schematach (poziom 2–3) to teraz **390/556, czyli 70%**. Po partii 0 było 37%, a celujemy w ≥85%.

**Recenzja świeżego agenta znalazła 6 twardych błędów, wszystkie poprawione:**
- Autoreceptory D₂ i 5-HT₁A wyglądały na postsynaptyczne. Przeniosłem je na błonę presynaptyczną.
- Kropka „gp41” wskazywała główkę gp120, teraz wskazuje łodygę.
- Dekstrometorfan nie jest już na receptorze μ.
- Pregabalina nie jest już na GAD, zostaje na α₂δ.
- Chlorchinaldol i kliochinol nie są już przy „redukcji grupy nitrowej”, bo jej nie mają.

Przy okazji poprawiłem też kilka rzeczy:
- **Leki działające tylko obwodowo** zniknęły z mózgu: loperamid, neostygmina, tiotropium, feksofenadyna i podobne.
- **Przysadka** dostała receptor D₂ z agonistami (bromokryptyna i kabergolina na hiperprolaktynemię).
- **Atlas:**
  - fenobarbital przeszedł z NMDA na AMPA, dalbawancyna nie jest już na błonie;
  - poprawiłem literówkę „nimezulid” → nimesulid;
  - nazwy ujednoliciłem do „GABA-A / GABA-B”.

  Atlas też był przez to opublikowany ponownie.

Kilka drobnych uwag zostawiłem na potem, m.in. pirantel na cholinesterazie robaków i kodeinę opisaną jako „częściowy agonista” μ. Są wypisane w raporcie.

**Jedna rzecz do ogarnięcia przed partią 2:** strona waży już 5,3 MB. Zanim dołożę następne narządy, przerobię ją tak, żeby każdy rysunek doczytywał się dopiero po kliknięciu. Inaczej telefon zacznie się dławić.

Następne w kolejce, według liczby leków [B] bez schematu: jelito (61), wątroba (53), naczynia (53), płuca (40), żołądek (40) i krew (33). Do tego synapsa cholinergiczna i płytka nerwowo-mięśniowa.

Mapę, atlas, rysunki, narzędzia, materiały do recenzji i `RAPORT-PARTIA-1.md` zapisałem w `Claude outputs/mapa/` na komputerze. Raport, narzędzia i `mapa.json` są też w projekcie w `claude/mapa/`.

[attachment: RAPORT-PARTIA-1.md]

## Assistant



## Human

super. to kolejna partia

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Bash]_

_[Claude used Artifact]_

Now the report, then saving everything.

**Claude created `RAPORT-PARTIA-2.md`**

```markdown
# Mapa ciała: raport partii 2 (10.10.2026)

Artifact „Mapa ciała” (ten sam link), wersja 3. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia2/`.

## Leniwe ładowanie (zrobione przed nowymi węzłami)
- **Wersja online (artefakt)**:
  - Strona waży ok. 0,6 MB, a każdy schemat SVG to osobny plik `svg/<węzeł>.svg`.
  - Schemat pobiera się dopiero przy wejściu w węzeł.
  - Dzieci bieżącego węzła ładują się w tle (prefetch).
- **Wersja offline** (`mapa_ciala_offline.html`):
  - Jeden plik z osadzonymi SVG (ok. 9,7 MB).
  - Działa po dwukliku z dysku, bez serwera.
- Ten sam silnik obsługuje obie wersje: SVG osadzony ma pierwszeństwo, a gdy go brak, silnik pobiera plik.

## Co doszło (7 nowych węzłów, razem 20)
- **L2 `zoladek`** (Digestive 15), hotspoty:
  - powierzchnia śluzówki (zobojętnianie, osłona, bariera);
  - komórka śluzowa (PGE₂, COX-1);
  - komórka okładzinowa (H₂, M₃, M₁, EP₃);
  - kanaliki z pompą protonową;
  - komórka główna.
- **L2 `jelito`** (kosmki + odcinek perystaltyczny), hotspoty:
  - światło (osmotyczne, wiążące, orlistat);
  - rąbek szczoteczkowy (α-glukozydaza, NPC1L1, enkefalinaza, GC-C, ClC-2);
  - enterocyt (CYP3A4, P-gp, wchłanianie, GLP-2);
  - blaszka właściwa (NChZJ: 5-ASA, GKS, anty-TNF, tiopuryny, JAK, α4β7, IL-12/23);
  - perystaltyka (M₃, μ, δ, 5-HT₄, 5-HT₃, motylina, D₂, spazmolityki).
- **L2 `watroba`** (zrazik), hotspoty: hepatocyty ›, zatoki i żyła wrotna (LOLA, NTCP), drogi żółciowe (UDCA, FXR).
- **L3 `hepatocyt`** (komórka z organellami), hotspoty:
  - błona (insulina, glukagon, PCSK9);
  - jądro (PPAR-α, TR, PXR, FXR);
  - siateczka gładka (CYP, UGT, HMG-CoA);
  - siateczka szorstka (VKORC1, γ-karboksylacja, apoB, MTP);
  - mitochondria (metformina);
  - cytoplazma (glutation, NAPQI).
- **L2 `krzepniecie`** (Blood-immunology 29), hotspoty:
  - płytki (P2Y₁₂, GP IIb/IIIa, ASA, PAR-1, cylostazol, dipirydamol);
  - skrzep (Xa, IIa, antytrombina, plazminogen, odtrutki);
  - erytrocyty (żelazo, B₁₂, foliany, EPO);
  - ściana naczynia (etamsylat, desmopresyna/vWF).
- **L2 `sciana-naczynia`** (Arteries 13), hotspoty:
  - śródbłonek (ACE, bradykinina, NO, ETB);
  - błona wewnętrzna (miażdżyca, mTOR w stentach);
  - mięśnie gładkie (Ca²⁺ L, NO/sGC, PDE5, AT₁, ETA, α₁…);
  - przydanka › synapsa adrenergiczna.
- **L2 `pluca`** (Respiratory 7 + 11), hotspoty:
  - mięśniówka oskrzela (β₂, M₃, CysLT₁, teofilina);
  - nabłonek i śluz (mukolityki, CFTR);
  - zapalenie (GKS, anty-IgE, anty-IL-5, roflumilast);
  - pęcherzyki i włóknienie;
  - naczynia płucne (PAH).
- **L1**: narządy żołądek, jelito, wątroba, płuca, naczynia i medalion „krew” otwierają nowe węzły.
- **Synapsa adrenergiczna** ma teraz ścieżkę: Człowiek › Ściana naczynia › Synapsa.
- **Narzędzia**:
  - `bbox.py`: obwiednie ścieżek w układzie kawałka;
  - selektory `box=(…)`, `poly=`, `raw` (pierścienie);
  - `anchor_geo.py`: kotwica w kształcie według geometrii;
  - filtry tkankowe celów `cel@a+b` (tylko te leki) i `cel@-a+b` (bez tych leków). Nie dopisują nic do nazwy celu.

## Kontrola jakości
- Studio: 20/20 węzłów bez uwag.
- Nawigacja i tryb leku działają, brak błędów JS, telefon 380 px bez poziomego przewijania.
- Test działa przez lokalny serwer HTTP, czyli w tym samym trybie leniwym co artefakt.
- **Pokrycie leków [B] na schematach L2–L3: 508/555 (92%)**. Po partii 1 było 70%, cel z handoffu (≥85%) osiągnięty.

## Recenzja świeżego agenta (naniesione)
- **Filtry tkankowe**, żeby długie listy celów nie wciągały leków działających gdzie indziej:
  - M₃: w żołądku atropina i butylobromek hioscyny; w oskrzelu cholinolityki wziewne; w jelicie również betanechol;
  - α₁ w naczyniach: tylko leki wazoaktywne;
  - COX-1: w płytkach tylko ASA; w żołądku bez paracetamolu, metamizolu i omega-3;
  - PDE: w płytkach cylostazol i dipirydamol; w oskrzelu metyloksantyny;
  - sGC w naczyniach płucnych: riocyguat i NO wziewny;
  - V₂ bez waptanów;
  - GR w jelicie i płucach bez fludrokortyzonu, mifeprystonu i wamorolonu;
  - TNF-α w jelicie bez etanerceptu, benzydaminy i pentoksyfiliny;
  - μ w jelicie bez bupropionu z naltreksonem, samidorfanu, tianeptyny i olicerydyny;
  - 5-HT₃ bez mirtazapiny i wortioksetyny;
  - H₁ w śródbłonku: tylko histamina.
- **Przeniesienia celów**:
  - sukralfat i bariera ochronna na powierzchnię śluzówki;
  - roflumilast do zapalenia, drotaweryna, papaweryna i mebeweryna do perystaltyki;
  - laktuloza i laktitol w świetle jelita, ornityna w wątrobie;
  - ALDH do mitochondriów, GLP-2 do enterocytu;
  - usunięte trypsyna, DPP-4 z rąbka i ANGPTL3 z RER.
- **Dodane**: pirenzepina (M₁), D₂ prokinetyki, tiopuryny, inhibitory JAK.
- **Kotwice**:
  - rąbek, enterocyt, blaszka i perystaltyka;
  - zatoki;
  - ściana naczynia i erytrocyty;
  - błona wewnętrzna;
  - pierścienie oskrzela (mięśniówka, nabłonek);
  - błona hepatocytu (dwuwarstwa);
  - etykieta komórki okładzinowej.
- **Atlas (republikacja, wersja 6)**:
  - 14 działań „aktywator” → „induktor” (CYP, UGT, P-gp);
  - kodeina: „agonista (prolek morfiny)”; butorfanol i nalbufina: „agonista-antagonista”;
  - heparyny i fondaparynuks na Xa/IIa: „inhibitor pośredni (przez antytrombinę)”;
  - scalone duplikaty: patiromer, acetylocysteina, izoprenalina, hioscyna (skopolamina);
  - pisownia: wonoprazan, ginkgolidy, „cyklaza guanylanowa”.
- **Zostaje jako uwaga**:
  - Flagi [B] przy soraprazanie, darapladibie, apafancie i chromie pochodzą z danych o częstości pytań, więc ich nie ruszałem. Do decyzji, czy je zdjąć.
  - Brak w atlasie: diazoksyd, sok grejpfrutowy, bewacyzumab i aflibercept.
  - Izoniazyd jako modulator CYP2E1 nie ma tego celu w atlasie.
  - Gliptyny działają głównie na krążącą DPP-4 (cel zostanie przy trzustce).
  - Ewinakumab wiąże krążące ANGPTL3.

## Następna partia
- Do dopięcia: trzustka (wyspa: K-ATP, sulfonylomoczniki, GLP-1, DPP-4, SGLT2 w nerce), skóra, mięsień szkieletowy z płytką nerwowo-mięśniową (synapsa cholinergiczna), kość (osteoklast), oko, tarczyca, nadnercza, ślinianki, układ rozrodczy, limfocyt T.
- Do 100% brakuje 47 leków [B].
- Na koniec: aneks do `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja 9).

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_commit_files]_

Project copies:

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Partia 2 jest gotowa: mapa ma teraz 20 węzłów, a w Studio wszystkie przechodzą bez uwag. **Leki [B] na szczegółowych schematach to 508/555 (92%)**, więc cel z handoffu (85%) jest przekroczony. Po partii 1 było 70%.

**Najpierw strona przestała się dławić.** Główna strona waży teraz ok. 0,6 MB, a każdy rysunek doczytuje się dopiero po wejściu w dany narząd. Lokalnie to przetestowałem, ale nie mogę z tego miejsca sprawdzić opublikowanej mapy. Jeśli któryś rysunek się nie wczyta, daj znać. Na komputerze jest też wersja jednoplikowa, `mapa_ciala.html` (ok. 9,7 MB), która działa po dwukliku bez internetu.

**Nowe węzły:**
- **Żołądek** (L2): powierzchnia śluzówki, komórka śluzowa, komórka okładzinowa (H₂, M₃, M₁, EP₃), kanaliki z pompą protonową, komórka główna.
- **Jelito** (L2): światło, rąbek szczoteczkowy, enterocyt, blaszka właściwa (NChZJ), odcinek perystaltyczny (M₃, μ, 5-HT₄, prokinetyki, spazmolityki).
- **Wątroba** (L2): zrazik, którego hepatocyty otwierają **Hepatocyt** (L3).
- **Hepatocyt**:
  - siateczka gładka (CYP, UGT, statyny) i szorstka (VKORC1, apoB);
  - jądro (PPAR-α), mitochondria (metformina);
  - cytoplazma (glutation, NAPQI), błona (insulina, PCSK9).
- **Krzepnięcie** (L2, z medalionu „krew”): płytki (ASA, P2Y₁₂, GP IIb/IIIa), skrzep (Xa, IIa, fibrynoliza), erytrocyty (żelazo, B₁₂, EPO), ściana naczynia.
- **Ściana naczynia** (L2): śródbłonek, błona wewnętrzna, mięśnie gładkie, przydanka. Przydanka otwiera synapsę adrenergiczną.
- **Płuca** (L2): mięśniówka oskrzela, nabłonek i śluz, zapalenie (astma), pęcherzyki, naczynia płucne.

**Recenzja świeżego agenta była ostra i wszystkie twarde uwagi poprawiłem:**
- **Filtry tkankowe.** Wcześniej np. receptor M₃ wciągał do żołądka neuroleptyki i leki urologiczne. Teraz w każdym miejscu zostają tylko leki, które tam faktycznie działają.
- **Przeniesione leki**, m.in.:
  - roflumilast do zapalenia;
  - drotaweryna do perystaltyki;
  - laktuloza do światła jelita;
  - sukralfat na powierzchnię śluzówki.
- **Kotwice.** Poprawiłem kilkanaście kropek, które wskazywały złą strukturę.
- **Atlas** (opublikowany ponownie):
  - induktory CYP mają teraz działanie „induktor” zamiast „aktywator”;
  - heparyny są opisane jako inhibitor pośredni przez antytrombinę;
  - poprawione działanie kodeiny, butorfanolu i nalbufiny;
  - scalone 4 duplikaty, np. N-acetylocysteina i acetylocysteina.

**Jedna decyzja dla Ciebie:** recenzent chciał zdjąć oznaczenie [B] z soraprazanu, darapladibu, apafantu i chromu, bo nie są zarejestrowane albo są marginalne. Tych oznaczeń nie ruszałem, bo pochodzą z danych o tym, jak często lek pojawia się w pytaniach. Zdjąć je?

**Do 100% brakuje 47 leków [B].** Kandydaci na partię 3: trzustka (wyspa: pochodne sulfonylomocznika, GLP-1, DPP-4), płytka nerwowo-mięśniowa z synapsą cholinergiczną, skóra, kość (osteoklast), oko, tarczyca, nadnercza, ślinianki.

Pliki są na komputerze w `Claude outputs/mapa/` (wersja jednoplikowa, wersja online z rysunkami, narzędzia, recenzja, `RAPORT-PARTIA-2.md`), atlas leży w `Claude outputs/`. Raport i narzędzia są też w projekcie w `claude/mapa/partia2/`.

[attachment: RAPORT-PARTIA-2.md]

## Human

ile nam zostalo partów do zrobienia?

## Assistant

_[Claude used Bash]_

Zostały **2 partie** i na koniec aneks do `PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja 9).

Brakuje jeszcze **47 leków [B] (8%)**. Rozbiłem je według tego, gdzie powinny trafić, i z tego wychodzi podział:

**Partia 3 (6 węzłów, ok. 30 leków [B])**
- **Trzustka, wyspa β:** pochodne sulfonylomocznika (glibenklamid, gliklazyd, glikwidon, glimepiryd), glinidy (nateglinid, repaglinid), gliptyny (sytagliptyna, linagliptyna, wildagliptyna), pioglitazon. To największy pojedynczy blok, 10 leków.
- **Płytka nerwowo-mięśniowa / synapsa cholinergiczna:** tubokuraryna, edrofonium, dantrolen.
- **Skóra i mastocyt:** cetyryzyna, loratadyna, desloratadyna, feksofenadyna. Celowo usunąłem je z mózgu, bo nie przechodzą do OUN, więc potrzebują własnego miejsca.
- **Odporność (limfocyt, szpik):** natalizumab, teplizumab, anakinra, filgrastym, pleryksafor, dasatynib.
- **Oko:** latanoprost, tropikamid, retinol.
- **Kość (osteoklast/osteoblast):** teryparatyd, kalcytonina, ranelinian strontu.

**Partia 4 (4–5 węzłów + domknięcie, ok. 17 leków [B])**
- **Nadnercza:** metyrapon, aminoglutetymid.
- **Układ rozrodczy (jajnik, macica, prostata):** anastrozol, letrozol, eksemestan, fulwestrant, uliprystal, finasteryd.
- **Tarczyca:** jodek potasu.
- **Ślinianki:** na liście brakujących nie ma tu leków [B], ale to ważne miejsce dla dentysty (suchość w ustach, pilokarpina).
- **Rozproszone pojedyncze leki, które dopnę do istniejących węzłów:**
  - aliskiren → renina przy nefronie;
  - gwajafenezyna, lewodropropizyna → odruch kaszlowy w płucach;
  - tiamina, nikotynamid, kwas nikotynowy → hepatocyt / mitochondria;
  - trymetazydyna → serce;
  - kolchicyna, peglotykaza → przy kwasie moczowym.

Potem aneks i robota zamknięta: około 30 węzłów i blisko 100% leków [B] na szczegółowych schematach.

Ruszyć z partią 3?

## Human

supi dupi. ruszaj

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Artifact]_

_[Claude used Bash]_

**Claude created `RAPORT-PARTIA-3.md`**

```markdown
# Mapa ciała: raport partii 3 (10.10.2026)

Artifact „Mapa ciała” (ten sam link), wersja 4. Atlas: wersja 7. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia3/`.

## Co doszło (6 nowych węzłów, razem 26)
- **L2 `trzustka`** (Endocrinology 12):
  - komórki β: K-ATP (tylko sulfonylomoczniki i glinidy), GLP-1R, GIP, SST;
  - naczynia wyspy: DPP-4;
  - pęcherzyki zewnątrzwydzielnicze: enzymy, orlistat, CFTR.
- **L2 `plytka-nm`** (Neural-cells 20, mięśnie na L1):
  - zakończenie nerwowe: SNAP-25, VAMP, amifamprydyna;
  - pęcherzyki ACh;
  - szczelina: AChE bez leków ośrodkowych; pralidoksym i obidoksym jako reaktywatory;
  - receptor Nm: zwiotczające i sugammadeks;
  - włókno mięśniowe: RyR1, czyli dantrolen.
- **L2 `skora`** (Blood-immunology 29, panel 1, plus bazofil jako mastocyt):
  - naskórek: retinoidy, kalcypotriol, BRAF, antyseptyki;
  - skóra właściwa: GKS miejscowe, IL-23, IL-4/13, apremilast;
  - mastocyt: tylko leki przeciwhistaminowe H₁ (filtr grupy), degranulacja;
  - naczynia: HCA₂, DP1;
  - tkanka podskórna: pioglitazon, rozyglitazon, insulina.
- **L2 `odpornosc`**:
  - komórka macierzysta: CXCR4, BCR-ABL, JAK2, TPO, GM-CSF;
  - neutrofil: G-CSF, kolchicyna;
  - makrofag: anty-TNF, IL-1, IL-6, IL-12/23, NLRP3, chlorochina;
  - limfocyt T: kalcyneuryna, mTOR, CD3, CD25, CD52, α4, S1P₁, MMF, metotreksat, JAK1/3, GKS ogólne;
  - limfocyt B: CD20, FcRn, SYK, cereblon;
  - komórka dendrytyczna: TLR7, CD80/86.
- **L2 `oko`** (gałka oczna + odcinek przedni z Glaucoma):
  - siatkówka;
  - tęczówka: M₃, α₁;
  - ciało rzęskowe: β-blokery, α₂, inhibitory anhydrazy węglanowej;
  - odpływ cieczy: FP, EP₂, pilokarpina.
- **L2 `kosc`** (Bones 29: staw zdrowy i RZS):
  - kość, resorpcja (bisfosfoniany, denozumab, MRONJ);
  - kość, tworzenie (teryparatyd, romosozumab, wit. D);
  - chrząstka (doksycyklina na MMP, wosorytyd);
  - jama stawowa (dna);
  - błona maziowa w RZS.
- **L1**: trzustka, mięśnie, skóra, odporność, oko i kości otwierają nowe węzły.
- **Narzędzia**:
  - `compbuild`: przycinanie kawałka (`clip`);
  - `resolve` pomija tła slajdów (w > 900);
  - filtr `@antyhistaminowe` (grupa leku zawiera „H₁”/„antyhistamin”).

## Kontrola jakości
- Studio: 26/26 węzłów bez uwag. Nawigacja działa, brak błędów JS, telefon 380 px bez poziomego przewijania.
- **Pokrycie leków [B] na schematach L2–L3: 540/555 (97%)**. Po partii 2 było 92%.
- **Zostało 15 leków [B]**, wszystkie zaplanowane na partię 4:
  - nadnercza: metyrapon, aminoglutetymid;
  - układ rozrodczy: anastrozol, letrozol, eksemestan, fulwestrant, uliprystal, finasteryd;
  - tarczyca: jodek potasu;
  - doczepki: aliskiren, gwajafenezyna, lewodropropizyna, tiamina, nikotynamid, trymetazydyna.

## Recenzja świeżego agenta (naniesione)
- **Atlas (wersja 7)**:
  - kwas nikotynowy bez PPAR-γ; scalony duplikat „niacyna” → „kwas nikotynowy”;
  - setmelanotyd bez MC1 (cel MC1 zostaje bez leku, więc zniknął z mapy);
  - pralidoksym i obidoksym: „reaktywator”;
  - fingolimod: „modulator (funkcjonalny antagonista)”;
  - doksycyklina: MMP (dawka subantymikrobowa, periodontologia);
  - pisownia: „omidenepag izopropylu”, „lipaza żołądkowa i trzustkowa”, „hydroksylaza prolilowa i lizylowa”.
- **Filtry w węzłach**:
  - laktaza i krofelemer usunięte z trzustki;
  - z płytki n-m usunięte BChE (rywastygmina) i famprydyna;
  - w skórze: paracetamol poza TRPV1, metenamina i jodofory poza „denaturacją”, pitrakinra usunięta, GKS tylko miejscowe i ogólne;
  - w limfocycie T: rybawiryna poza IMPDH, stenty poza mTOR, usunięte NOS-2, cel „kinazy JAK” i S1P₅;
  - tofacytynib poza JAK2;
  - CD20 w RZS tylko rytuksymab, DHODH tylko leflunomid;
  - topiramat, zonisamid i mafenid poza ciałem rzęskowym.
- **Podpisy**: sugammadeks przy receptorze Nm (nie AChE); „sulfonylomoczniki” zamiast „SM”; „zaczerwienienie” zamiast „flush”; MRONJ przy resorpcji.
- **Kotwice**: komórki β, naczynia wyspy, pęcherzyki trzustki, pęcherzyki ACh, szczelina (tylko ACh w szczelinie), receptor Nm, skóra właściwa, siatkówka, odpływ, RZS, jama stawowa. Rozplątane linie w płytce n-m i skórze.
- **Zostaje jako uwaga** (brak w atlasie): afamelanotyd, sekukinumab/iksekizumab, guselkumab, ruksolitynib, imatynib przy BCR-ABL, inhibitory punktów kontrolnych, anty-VEGF w oku, netarsudil, wezamikol, diazoksyd, klobetazol. Brak też COX-1/COX-2 i GKS dostawowych w stawie. Do decyzji, czy dopisywać do atlasu.

## Następnie
Partia 4 (nadnercza, układ rozrodczy, tarczyca, ślinianki i doczepki do istniejących węzłów), potem aneks do `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja 9).

```

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Partia 3 jest gotowa: mapa ma 26 węzłów i wszystkie przechodzą Studio bez uwag. **Na szczegółowych schematach jest już 540 z 555 leków [B] (97%)**, po partii 2 było 92%.

**Nowe węzły:**
- **Trzustka** – wyspa Langerhansa:
  - komórki β: kanał K-ATP (sulfonylomoczniki, glinidy), GLP-1;
  - naczynia wyspy: DPP-4, czyli gliptyny;
  - pęcherzyki zewnątrzwydzielnicze.
- **Płytka nerwowo-mięśniowa** (otwiera się z „mięśni” na sylwetce):
  - zakończenie nerwowe (toksyna botulinowa), pęcherzyki z ACh;
  - szczelina z acetylocholinoesterazą (neostygmina, edrofonium);
  - receptor Nm (rokuronium, sukcynylocholina, sugammadeks);
  - włókno mięśniowe (dantrolen).
- **Skóra**:
  - naskórek (retinoidy, kalcypotriol), skóra właściwa (sterydy miejscowe, leki biologiczne);
  - mastocyt: tu w końcu trafiły leki przeciwhistaminowe II generacji;
  - naczynia skóry, tkanka podskórna (pioglitazon, insulina podskórna).
- **Odporność** – 6 komórek:
  - komórka macierzysta: pleryksafor, dasatynib;
  - neutrofil: filgrastym, kolchicyna;
  - makrofag: anty-TNF, anakinra;
  - limfocyt T: cyklosporyna, teplizumab, natalizumab;
  - limfocyt B: rytuksymab;
  - komórka dendrytyczna.
- **Oko** – gałka oczna i powiększony przedni odcinek:
  - tęczówka (tropikamid, fenylefryna);
  - ciało rzęskowe (β-blokery, brymonidyna, dorzolamid);
  - odpływ cieczy (latanoprost, pilokarpina);
  - siatkówka.
- **Kość i staw** – staw zdrowy obok stawu w RZS:
  - kość w dwóch rolach: resorpcja (bisfosfoniany, denozumab, z dopiskiem o martwicy kości szczęk – MRONJ) i tworzenie (teryparatyd, romosozumab);
  - chrząstka (doksycyklina w dawce subantymikrobowej), jama stawowa (dna);
  - błona maziowa w RZS.

**Recenzja świeżego agenta: 15 twardych błędów, wszystkie poprawione:**
- **Leki w złym miejscu**:
  - paracetamol na TRPV1 w skórze;
  - kwas nikotynowy na PPAR-γ;
  - setmelanotyd na MC1;
  - rybawiryna w limfocycie T;
  - topiramat w leczeniu jaskry;
  - leki na SM (stwardnienie rozsiane) przy RZS;
  - laktaza w trzustce.
- **Podpisy**: sugammadeks był podpisany przy AChE (szczelina), a działa przy receptorze Nm.
- **Kotwice**: przestawiłem kilkanaście kropek, które wskazywały złą strukturę, i rozplątałem krzyżujące się linie.
- **Atlas** (opublikowany ponownie):
  - pralidoksym i obidoksym mają teraz działanie „reaktywator”;
  - scaliłem duplikat niacyna / kwas nikotynowy;
  - doksycyklina dostała cel MMP (periodontologia).

**Jedna decyzja dla Ciebie:** recenzent wskazał leki, których w ogóle nie ma w atlasie, więc nie mogłem ich podpiąć. Chodzi m.in. o imatynib, inhibitory IL-17, inhibitory punktów kontrolnych (niwolumab itp.), leki anty-VEGF w oku, ruksolitynib, afamelanotyd i diazoksyd. Brakuje też NLPZ i sterydów dostawowych przy stawie. Dopisać je do atlasu w partii 4?

**Do końca zostało 15 leków [B], wszystkie w planie partii 4:**
- nadnercza: metyrapon, aminoglutetymid;
- układ rozrodczy: anastrozol, letrozol, eksemestan, fulwestrant, uliprystal, finasteryd;
- tarczyca: jodek potasu;
- pojedyncze leki dopięte do istniejących węzłów: aliskiren, gwajafenezyna, lewodropropizyna, tiamina, nikotynamid, trymetazydyna.

Potem zostaje tylko aneks do `PROMPTY-CURSOR-FARMA-KAFEL.md`.

Pliki są na komputerze w `Claude outputs/mapa/`, a raport, specyfikacje i skrypty także w projekcie w `claude/mapa/partia3/`. Pliku `RAPORT-PARTIA-3.md` warto zajrzeć po pełną listę poprawek.

[attachment: RAPORT-PARTIA-3.md]

## Human

tak jest, napierdalaj partie nr 4 i poprawki

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Artifact]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the annex text.

**Claude created `ANEKS-MAPA.md`**

```markdown

---

## Aneks — Mapa ciała (KROKI 16–19, 10.10.2026)

Źródło: czat wykonawczy „Mapa ciała + ilustracje premium” (handoff `claude/MAPA-HANDOFF-ILUSTRACJE.md`, raporty `claude/mapa/RAPORT-PARTIA-0…4.md`). Gotowy prototyp działa jako artifact „Mapa ciała” (`https://claude.ai/artifact/Go1FhmuH3Z5ZUKybLwJhMy`). Silnik referencyjny: `claude/mapa/partia2/mapa.js` + `mapa_template.html`.

**Te kroki idą PO KROKACH 13–14 (atlas).** Mapa czyta te same tabele `drug_targets` / `drugs` / `drug_target_links` i jest czwartym widokiem atlasu — tym, dla którego KROK 13 zostawił miejsce w typie `AtlasView`.

### Co jest gotowe (policzone, nie deklarowane)

- **30 węzłów:** 1 × L1 (sylwetka), 19 × L2 (narządy i układy), 10 × L3 (komórki, synapsy, ząb, ślinianki, bakteria, HIV). **176 hotspotów.**
- **Pokrycie atlasu:** 489 z 491 celów jest przypiętych do ≥1 hotspotu.
  - Leki [B]: **555/555 osiągalne ze schematów L2–L3**.
  - Wszystkie leki z celami: 1405/1487 na schematach L2–L3; resztę widać w listach narządów na L1.
- **Kontrola Studio dla każdego węzła:** 30/30 bez uwag. Sprawdzane:
  - warstwy;
  - zero literałów koloru poza `#base`;
  - atrybucja;
  - każdy cel w atlasie z ≥1 lekiem;
  - brak nachodzących napisów;
  - kotwica wewnątrz kształtu (`isPointInFill` / `isPointInStroke`);
  - `data-otworz` wskazuje istniejący węzeł;
  - węzeł ma rodzica.
- **Recenzja merytoryczna:** każda partia przeszła recenzję świeżego agenta. Poprawki są naniesione, a uwagi otwarte wypisane w raportach partii.
- **Atlas:** w trakcie prac poprawiony i rozszerzony (wersja 8: 491 celów, 1487 leków). **Plik `content/farmakologia/atlas.json` w repo jest nieaktualny** — podmień go na nowy z paczki niżej, zanim odpalisz importer z KROKU 4 (liczby w KROKU 5 zmienią się na: cele 491, leki 1487).

### Paczka do repo

Na komputerze: `Claude outputs/_repo_content/farmakologia/`. Przeciągnij do `content/farmakologia/`:
```
content/farmakologia/atlas.json        ← podmiana (wersja 8)
content/farmakologia/mapa/mapa.json    ← drzewo węzłów, hotspoty, cele wirtualne, tkanki
content/farmakologia/mapa/svg/*.svg    ← 30 plików, kontrakt SVG v1.1
content/farmakologia/mapa/LICENCJA.md  ← atrybucja Servier
```

**`mapa.json` (wersja 1.2)**:
```jsonc
{
  "wersja": "1.2",
  "atrybucja": "Servier Medical Art (Servier), CC BY 4.0, …",
  "wezly": [{
    "id": "serce", "poziom": 2, "rodzice": ["cialo"], "tytul": "Serce · układ przewodzący",
    "krotko": "Serce", "svg": "svg/serce.svg", "atrybucja": "servier" | "wlasna",
    "intro": {"h": "…", "p": "…", "lancuch": "…"}, "quiz": "Gdzie w sercu działa {lek}?",
    "kolejnosc": 2,
    "hotspoty": [{"id": "sr-hs-sa", "nazwa": "…", "cele": ["kanal-hcn", "kanal-na-bramkowany-napieciem@antyarytmiczne"],
                  "typ": null | "tkanka", "otworz": null | "<id węzła>"}]
  }],
  "cele_wirtualne": {"receptor-m3@atropina+butylobromek-hioscyny": {
      "nazwa": "…", "cel_bazowy": "receptor-m3", "filtr": "atropina+butylobromek-hioscyny",
      "leki": [{"lek": "atropina", "dzialanie": "antagonista"}]}},
  "tkanki": {"tk-szkliwo": {"nazwa": "…", "opis": "…", "leki": ["fluorek-sodu", …]}},
  "pokrycie": {…}
}
```

**Cel wirtualny** (`cel@filtr`) to ten sam cel z atlasu, ograniczony do leków, które działają w danej tkance. Przykład: M₃ w żołądku to tylko atropina i butylobromek hioscyny, a nie 48 leków z listy M₃. Listy leków są **już rozwiązane** w `cele_wirtualne` — importer ich nie liczy, tylko przepisuje. Rozwiązuje je skrypt mapy po stronie treści. Jeśli zmienisz atlas, odśwież paczkę z czatu mapy, nie poprawiaj ręcznie.

**Rozmiar.** Najcięższe pliki SVG: hepatocyt i sylwetka (ok. 1,1 MB), nadnercza 0,9 MB, patogeny 0,8 MB. Całość po gzip ok. 2,9 MB. Ładowanie leniwe, węzeł po węźle (KROK 17). **Nie wkładaj SVG do bundla.**

---

## KROK 16 — migracja + import mapy

```
Zadanie: tabele i importer mapy ciała. Wymaga KROKÓW 2–5 (atlas w bazie,
z podmienionym atlas.json z aneksu). ZERO zmian w UI.

1. scripts/2026-10-1X-body-map.sql (+ -down.sql):

BEGIN;
CREATE TABLE public.body_map_nodes (
  id            text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  level         smallint NOT NULL CHECK (level BETWEEN 1 AND 3),
  parents       text[] NOT NULL DEFAULT '{}',   -- pierwszy rodzic = ścieżka okruszków
  title         text NOT NULL,
  short_title   text NOT NULL,
  svg_path      text NOT NULL,                  -- ścieżka w buckecie body-map
  svg_hash      text NOT NULL,
  attribution   text NOT NULL CHECK (attribution IN ('servier','wlasna')),
  intro         jsonb NOT NULL,                 -- {h,p,lancuch}
  quiz_template text NOT NULL,                  -- zawiera {lek}
  display_order integer NOT NULL,
  is_active     boolean NOT NULL DEFAULT true
);
CREATE TABLE public.body_map_hotspots (
  id        text PRIMARY KEY,                   -- id z SVG, np. sr-hs-sa
  node_id   text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  name      text NOT NULL,
  kind      text CHECK (kind IN ('tkanka')),
  opens     text REFERENCES public.body_map_nodes(id),
  targets   text[] NOT NULL                     -- surowe id z data-cel (z @filtrem)
);
-- Rozwiązane powiązania hotspot → lek. Jedno źródło prawdy dla trybu leku,
-- quizu i panelu. Liczone importerem, odświeżalne (tu wolno DELETE+INSERT).
CREATE TABLE public.body_map_hotspot_drugs (
  hotspot_id text NOT NULL REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  target_key text NOT NULL,                     -- 'receptor-m3@atropina+…' albo 'tk-szkliwo' albo id celu
  drug_id    text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  action     text NOT NULL DEFAULT '',
  PRIMARY KEY (hotspot_id, target_key, drug_id)
);
CREATE INDEX body_map_hotspot_drugs_drug_idx ON public.body_map_hotspot_drugs (drug_id);
CREATE TABLE public.body_map_tissues (
  id text PRIMARY KEY CHECK (id ~ '^tk-'), name text NOT NULL, description text,
  drug_ids text[] NOT NULL
);
-- Studio w aplikacji: recenzja i pinezki. Wspólna tabela z autorem i datą,
-- NIE localStorage (wymóg z handoffu).
CREATE TABLE public.body_map_reviews (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  node_id     text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  hotspot_id  text REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  author_id   uuid NOT NULL REFERENCES auth.users(id),
  status      text NOT NULL CHECK (status IN ('ok','uwaga','blad')),
  comment     text CHECK (length(comment) <= 2000),
  pin_x       real, pin_y real,                 -- współrzędne viewBox węzła (pinezka)
  svg_hash    text NOT NULL,                    -- recenzja dotyczy tej wersji pliku
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz, resolved_by uuid REFERENCES auth.users(id)
);
ALTER TABLE public.body_map_nodes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspots       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspot_drugs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_tissues        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_reviews        ENABLE ROW LEVEL SECURITY;
-- treść: zero polityk (czyta serwer po assertSubjectAccess), jak w KROKU 2
CREATE POLICY body_map_reviews_staff ON public.body_map_reviews
  FOR ALL TO authenticated
  USING (private.is_admin_or_moderator((SELECT auth.uid())))
  WITH CHECK (private.is_admin_or_moderator((SELECT auth.uid())) AND author_id = (SELECT auth.uid()));
COMMIT;

2. scripts/farma/import-map.ts (dopisz do import-all PO atlasie):
   - waliduje mapa.json Zod-em
   - SVG: sanitizacja DOMPurify (jsdom, devDependency) profilem svg+svgFilters
     z ALLOWED_ATTR uzupełnionym o: class, data-cel, data-typ, data-otworz,
     data-nazwa, data-hs, data-schemat, data-poziom, data-wersja, data-baza,
     data-atrybucja, tabindex, role, aria-label, clip-path, mask, fill-rule,
     clip-rule, transform. Po sanitizacji sprawdź, że liczba <g class="hs …">
     i <circle class="anc"> się nie zmieniła — jeśli DOMPurify coś wyciął,
     importer przerywa (cicho zgubiony hotspot = zepsuta mapa).
   - upload do PRYWATNEGO bucketu body-map: {node_id}.svg, contentType
     image/svg+xml, upsert; svg_hash = sha1 pliku po sanitizacji
   - body_map_nodes, body_map_hotspots (id hotspotu z SVG), body_map_tissues
   - body_map_hotspot_drugs: dla każdego hotspotu i każdego target_key:
       tk-…        → tkanki[tk].leki (action '')
       cel@filtr   → cele_wirtualne[cel@filtr].leki
       zwykły cel  → drug_target_links WHERE target_id = cel AND drug is_active
     Lek, którego nie ma w drugs → do raportu (nie błąd krytyczny)
   - każdy targets[] musi istnieć: zwykły w drug_targets, wirtualny w
     cele_wirtualne, tkanka w tkanki — inaczej TWARDY błąd
   - opens musi wskazywać węzeł; węzeł L2/L3 musi mieć ≥1 rodzica; każdy
     rodzic musi mieć hotspot z opens = ten węzeł (inaczej węzeł nieosiągalny)
   - rekord, który zniknął z pliku → is_active = false (węzły); hotspoty
     i powiązania można przeliczyć od zera

RAPORT (wklej): nodes 30 | hotspots 176 | virtual targets 97 | tissues 8 |
hotspot_drug rows N | leki [B] osiągalne ze schematów L2–L3: 555/555 |
bucket body-map: 30 plików, łączny rozmiar.
Test idempotencji: drugi przebieg = „bez zmian”.
```

---

## KROK 17 — komponent `<BodyMap>`

```
Zadanie: widok „Mapa” w atlasie (/przedmioty/[subjectId]/atlas?widok=mapa)
z komponentem <BodyMap>. Wymaga KROKÓW 13 i 16.
Referencja zachowania: artifact „Mapa ciała” i silnik
claude/mapa/partia2/mapa.js — przenieś LOGIKĘ, nie styl kodu. Komponenty
w features/body-map/{components,server,hooks,lib}; max 150 linii na plik.

DANE
- features/body-map/server/loadMapTree.ts (assertSubjectAccess → service
  role): węzły (id, level, parents, title, short_title, intro, quiz_template,
  svg_hash, attribution) + hotspoty (id, node_id, name, kind, opens) +
  dla trybu leku: Map<drug_id, hotspot_id[]> z body_map_hotspot_drugs.
  Lekki JSON, cache po svg_hash-ach (revalidateTag 'body-map:farmakologia').
- SVG węzła: route handler /api/body-map/[subjectId]/[nodeId] → assertSubjectAccess
  → pobranie z bucketu service role → odpowiedź text/svg+xml, Cache-Control
  private, max-age=86400, ETag = svg_hash. Klient pobiera fetch-em PRZY
  WEJŚCIU w węzeł i prefetchuje dzieci bieżącego węzła (hotspoty z opens).
  NIE <img>: SVG wstawiasz INLINE (dangerouslySetInnerHTML po sanitizacji
  z importera), bo hotspoty muszą być klikalne, a kolory warstw idą z
  var(--d-*) — tak jak ryciny w notatkach (KROK 9).
- Panel hotspotu: leki pobierane na żądanie (server action
  getHotspotDrugs(hotspotId) → body_map_hotspot_drugs + drugs, [B] najpierw,
  potem alfabetycznie; tkanka: opis + leki). Klik w lek → karta leku (KROK 14).

NAWIGACJA (semantyczny zoom, jak w prototypie)
- klik w hotspot z data-otworz: tween viewBox do bboxa hotspotu (≈400 ms,
  ease-out cubic), potem crossfade (≈200 ms) do SVG dziecka startującego
  z ciasnego kadru (środek 40% viewBoxa) i rozwinięcie do pełnego
- okruszki „Człowiek › Wątroba › Hepatocyt” + „Wstecz” (animacja odwrotna:
  rodzic startuje z kadru na hotspot dziecka)
- stan w URL: ?wezel=hepatocyt (głęboki link; odświeżenie = ten sam węzeł,
  ścieżka z pierwszego rodzica)
- zoom: kółko (wokół kursora), szczypanie dwoma palcami, przeciąganie,
  przyciski + / − / „Cały widok”; zoom ograniczony do 1/8 viewBoxa;
  przeciąganie nie odpala kliknięcia (próg 4 px)
- prefers-reduced-motion: bez tweenów i crossfade, natychmiastowa podmiana
- węzeł, którego pobranie się nie udało: komunikat „Nie udało się wczytać
  ilustracji” + „Spróbuj ponownie”, okruszki działają

TRYBY (przełącznik w nagłówku mapy)
- Nauka: klik w hotspot → panel (intro węzła, gdy nic nie wybrane; po
  wyborze: nazwa, cele z rozwijanymi listami leków, „Wejdź głębiej” jeśli
  opens)
- Lek: pole z podpowiedziami (normalizePl po nazwie i aliasach, jak
  wyszukiwarka atlasu) → podświetlenie hotspotów z tym lekiem na bieżącym
  poziomie; hotspot z opens podświetla się, jeśli lek jest gdziekolwiek
  w jego poddrzewie; lista „Gdzie działa” (węzeł › hotspot) ze skokiem
- Quiz: „Gdzie działa {lek}?” na bieżącym węźle (losuj lek [B] z hotspotów
  węzła; poprawne = każdy hotspot z tym lekiem) + wariant „ścieżka” od L1
  (punkt za każdy dobry poziom). Wyniki quizu NIE idą do FSRS ani do
  statystyk pytań.
- Studio: tylko admin/moderator (patrz KROK 18)

PUSTE STANY
- hotspot bez leków po filtrach aktywności (lek wyłączony z atlasu) →
  panel „Brak aktywnych leków dla tego miejsca”, hotspot dalej klikalny
- węzeł is_active = false → link z rodzica nie renderuje się jako „wejdź
  głębiej”; bezpośredni URL → powrót do rodzica z toastem

ATRYBUCJA (wymóg licencji CC BY 4.0)
- pod każdym węzłem z attribution = 'servier' stała stopka:
  „Ilustracja bazowa: Servier Medical Art (Servier), licencja CC BY 4.0.
   Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.”
  z linkami do https://smart.servier.com i licencji. Nie w tooltipie,
  nie zwinięta — zawsze widoczna. Węzeł 'wlasna' — bez stopki Servier.

MOTYWY
- tokeny warstw interaktywnych (--d-hs, --d-hs-hover, --d-hit, --d-lbl,
  --d-ldr, --d-anc …) z mapa_template.html przenieś do
  features/body-map/styles/body-map.css, ZAWĘŻONE do .body-map[data-theme],
  w trzech motywach: aplikacji (ciemny), jasnym i ziemnym. Podstawa
  ilustracji (#base) ma kolory oryginalne i NIE zmienia się z motywem.

DOSTĘPNOŚĆ
- hotspoty mają tabindex=0, role=button, aria-label (z pliku) → Tab
  przechodzi po hotspotach w kolejności z SVG, Enter/Spacja = klik,
  Escape = wróć poziom wyżej, aria-live w panelu
- focus po wejściu do dziecka trafia na pierwszy hotspot; po powrocie —
  na hotspot, z którego się weszło

Z KARTY LEKU (KROK 14): przycisk „Pokaż na mapie”, gdy lek ma ≥1 wiersz
w body_map_hotspot_drugs → mapa w trybie leku z tym lekiem.
```

---

## KROK 18 — Studio w aplikacji

```
Zadanie: tryb Studio mapy dla admina i moderatora. Recenzja zapisuje się
do public.body_map_reviews (autor, data, wersja pliku), nie do localStorage.

1. Kontrole automatyczne bieżącego węzła (port funkcji checks() z
   prototypu, liczone w przeglądarce na wstawionym SVG):
   - warstwy base / hotspots / labels / pins
   - zero literałów koloru poza #base (fill/stroke inne niż var(--…),
     none, currentColor w warstwach interaktywnych)
   - atrybucja dla data-baza="servier"
   - każdy data-cel ma ≥1 lek (z loadMapTree)
   - nachodzące napisy (getBBox, tolerancja 1 px)
   - kotwica circle.anc wewnątrz kształtu swojego hotspotu:
     isPointInFill dla .ov-f, isPointInStroke dla .ov-s, punkt przeliczony
     przez getCTM() kształtu; dopasowanie kotwicy po data-hs
   - data-otworz wskazuje aktywny węzeł; węzeł L2/L3 ma rodzica
   Wynik: lista hotspotów z OK / UWAGA / BŁĄD.
2. Zakładka „Całe drzewo”: % celów atlasu przypiętych do hotspotów,
   leki [B] osiągalne ze schematów L2–L3 (dziś 555/555), lista celów
   z lekami [B] bez miejsca.
3. Recenzja ręczna: przy każdym hotspocie status (OK / uwaga / błąd)
   + komentarz; pinezka = klik w ilustrację z wciśniętym Alt zapisuje
   pin_x/pin_y w układzie viewBox. Zapis server action → body_map_reviews
   (author_id z sesji, svg_hash bieżącego pliku). Recenzje do starszego
   svg_hash wyświetlają się wyszarzone z dopiskiem „dotyczy poprzedniej
   wersji ilustracji”.
4. Lista otwartych uwag (resolved_at IS NULL) na stronie /admin/mapa
   z filtrem po węźle i „Oznacz jako rozwiązane”.
Student nie widzi przełącznika Studio, a server actions Studio odrzucają
nie-admina (test).
```

---

## KROK 19 — testy akceptacyjne mapy

```
Zadanie kontrolne. Dowody, nie opis. Playwright (jest w projekcie albo
uruchom testy lokalnie skryptem, bez dodawania zależności do produkcji).

1. KOTWICA W KSZTAŁCIE — dla WSZYSTKICH 30 węzłów: wejdź w węzeł, uruchom
   kontrole Studio, oczekiwane 0 błędów. Wklej tabelę węzeł | hotspoty | błędy.
2. NAWIGACJA: Człowiek › Wątroba › Hepatocyt i Człowiek › Mózg ›
   Synapsa DA klikami; okruszki poprawne; „Wstecz” wraca o poziom;
   odświeżenie na ?wezel=hepatocyt otwiera hepatocyt z pełnymi okruszkami.
3. TELEFON 375 px (emulacja dotyku): szczypanie przybliża ilustrację, nie
   stronę; przeciąganie przesuwa; tap w hotspot otwiera panel; brak
   poziomego przewijania strony (document.scrollingElement.scrollWidth
   ≤ 375). Screen L1 i jednego L3.
4. KLAWIATURA: od L1 tylko Tab/Enter dojdź do synapsy GABA i otwórz panel
   receptora GABA-A; Escape wraca do mózgu; focus wraca na hotspot
   „kora mózgu”. Nagranie albo seria screenów.
5. MOTYW ZIEMNY i jasny: screen tego samego węzła (serce) — warstwy
   interaktywne zmieniają kolory, #base nie.
6. TRYB LEKU: „lewodopa” → podświetlone mózg (L1), jądra podstawy (L2),
   dekarboksylaza DOPA i D₂ (L3 synapsa DA); lista „Gdzie działa” zawiera
   te miejsca. „propranolol” → serce i synapsa adrenergiczna.
7. ATRYBUCJA: na każdym węźle 'servier' stopka CC BY widoczna (30 − węzły
   'wlasna'). Zapytanie po body_map_nodes + screen dwóch węzłów.
8. LENIWE ŁADOWANIE: pierwsze wejście na mapę pobiera wyłącznie
   cialo.svg (Network); wejście w węzeł pobiera jego plik; druga wizyta
   w tym samym węźle — 304 albo z cache. Rozmiar transferu L1 (gzip).
9. DOSTĘP: student bez roku 3 → /api/body-map/… zwraca 403/redirect;
   (await supabase.from('body_map_nodes').select('id')).data → [].
10. WYDAJNOŚĆ (Fast 4G, mobile): TTFB i LCP widoku mapy, czas od kliknięcia
    „wejdź głębiej” do pełnego węzła dziecka (cel < 800 ms z cache).
```

**Pułapki mapy (dopisz do Załącznika B):**

| Pułapka | Gdzie | Co robić |
|---|---|---|
| `<img src="x.svg">` — hotspoty nieklikalne, tokeny `--d-*` nie działają | 17 | SVG inline po sanitizacji z importera |
| DOMPurify wycina `data-*`, `tabindex`, `role`, `mask` | 16 | jawne ALLOWED_ATTR + test liczby hotspotów po sanitizacji |
| Cel wirtualny `cel@filtr` traktowany jak id celu | 16, 17 | rozwiązany w `body_map_hotspot_drugs`; klient nie parsuje `@` |
| Kliknięcie po przeciągnięciu otwiera hotspot | 17 | próg 4 px, flaga `moved` jak w prototypie |
| Pinch-zoom przybliża całą stronę zamiast ilustracji | 17 | `touch-action: none` na kontenerze SVG + własna obsługa wskaźników |
| Ten sam lek w 40 hotspotach zalewa listę „Gdzie działa” | 17 | grupowanie po węźle, L1 zwinięte |
| Recenzje Studio w localStorage giną i są niewspólne | 18 | `body_map_reviews` z autorem i `svg_hash` |
| Atrybucja w tooltipie albo tylko na L1 | 17 | stała stopka przy każdym węźle Servier |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `RAPORT-PARTIA-4.md`**

```markdown
# Mapa ciała: raport partii 4 i zamknięcie (10.10.2026)

- Artifact „Mapa ciała” (ten sam link): wersja 5.
- Atlas: wersja 8.
- Komputer: `Claude outputs/mapa/` i `Claude outputs/_repo_content/farmakologia/` (paczka do repo).
- Projekt: `claude/mapa/partia4/`; aneks w `claude/PROMPTY-CURSOR-FARMA-KAFEL.md`.

## Wynik końcowy
- **30 węzłów, 176 hotspotów.** Studio 30/30 bez uwag; brak błędów JS; telefon 380 px bez poziomego przewijania.
- **Leki [B] na schematach L2–L3: 555/555 (100%).**
- Cele atlasu przypięte do hotspotów: 489/491. Wszystkie leki z celami na schematach L2–L3: 1405/1487.

## Co doszło w partii 4
- **L2 `nadnercza`** (Endocrinology 7, pasma warstw):
  - kłębkowata: CYP11B2, AT₁;
  - pasmowata: CYP11B1, CYP11A1, 3β-HSD, MC2R — metyrapon, aminoglutetymid, etomidat;
  - siatkowata: CYP17, abirateron;
  - rdzeń: hydroksylaza tyrozyny, Nn.
  - Na L1 doszedł medalion „nadnercza”.
- **L2 `uklad-rozrodczy`** (Reproduction 4 + Endocrinology 4 + Reproduction 3):
  - jajnik: aromataza, FSH/LH;
  - endometrium: PR, ER, z tamoksyfenem;
  - mięśniówka macicy: oksytocyna, PG, β₂;
  - pierś: tamoksyfen, fulwestrant, inhibitory aromatazy;
  - prostata: finasteryd, tamsulozyna, antyandrogeny, GnRH w raku prostaty;
  - jądro.
- **L2 `tarczyca`** (Endocrinology 5, widok tylny):
  - tyreocyty: TPO, NIS, synteza i uwalnianie, TSH, dejodynaza;
  - przytarczyce: CaSR.
- **L3 `slinianki`** (Digestive 10) pod jamą ustną. Śluzówka „suchość ›” otwiera ten węzeł. Hotspot: M₃ (pilokarpina, cholinolityki → kserostomia), toksyna botulinowa.
- **Doczepki do istniejących węzłów**:
  - nefron → kłębuszek: renina (aliskiren);
  - serce → kardiomiocyt: trymetazydyna;
  - płuca → nabłonek: lewodropropizyna, gwajafenezyna;
  - hepatocyt → mitochondria: tiamina, nikotynamid.

## Poprawki z partii 3 (zrobione w tej partii)
- **Atlas (15 nowych leków, oznaczonych „spoza podręcznika”, bez [B])**:
  - imatynib;
  - ruksolitynib;
  - sekukinumab, iksekizumab (nowy cel IL-17A);
  - guselkumab;
  - niwolumab, pembrolizumab (nowy cel PD-1);
  - ipilimumab (CTLA-4);
  - ranibizumab, aflibercept, bewacyzumab (VEGF-A);
  - netarsudil (ROCK);
  - afamelanotyd (MC1);
  - diazoksyd (K-ATP);
  - klobetazol.
- **Podpięcia na mapie**:
  - IL-17 w skórze; anty-PD-1 i CTLA-4 w limfocycie T; imatynib i ruksolitynib w szpiku;
  - anty-VEGF w siatkówce; ROCK w odpływie cieczy; diazoksyd w komórce β; afamelanotyd w naskórku;
  - NLPZ, hydroksychlorochina i sulfasalazyna przy RZS;
  - GKS dostawowo i kanakinumab przy dnie.

## Recenzja świeżego agenta (naniesione)
- **Nadnercza**:
  - kotwice na komórkach, nie na naczyniach;
  - podpis kłębkowatej: „sartany (AT₁)” zamiast osilodrostatu;
  - scalone duplikaty CYP11B1 (etomidat przeniesiony);
  - „tetrakozaktyd (ACTH 1–24)”;
  - galantamina usunięta z Nn.
- **Układ rozrodczy**:
  - klomifen poza jajnikiem (działa w podwzgórzu i przysadce);
  - GnRH przy prostacie tylko leki z raka prostaty;
  - tamoksyfen w endometrium (rozrost);
  - uliprystal i azopryznil: „SPRM (modulator)”; raloksyfen: „SERM”;
  - kotwica piersi na płacikach gruczołu.
- **Tarczyca**:
  - jod [B] bez „inhibitora TPO” (dawka zwykła to substrat; efekt Wolffa-Chaikoffa zostaje przy jodzie w dużej dawce);
  - selen: kofaktor dejodynazy.
- **Ślinianki**: klozapina usunięta z listy „suchości” (paradoksalnie wywołuje ślinotok). Usunięte też krople do oczu, metacholina, muskaryna i karbachol.
- **Nowe wpisy**:
  - ruksolitynib działa niezależnie od mutacji JAK2;
  - diazoksyd: wskazania i działania niepożądane;
  - klobetazol: klasa IV wg klasyfikacji europejskiej, kandydoza;
  - notki stomatologiczne przy imatynibie i afliberceptcie;
  - netarsudil hamuje też NET.
- **Zostaje jako uwaga** (brak w atlasie, do ewentualnego dopisania):
  - mitotan, cewimelina;
  - metylergometryna, nifedypina i MgSO₄ jako tokolityki;
  - lit (uwalnianie hormonów tarczycy);
  - receptor FSH w jądrze.

## Aneks dla Cursora
Dopisany na końcu `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (wersja 1.2), tabela kroków uzupełniona o 16–19:
- **KROK 16** — migracja `body_map_*`, importer z sanitizacją SVG i rozwiązywaniem celów wirtualnych, prywatny bucket `body-map`.
- **KROK 17** — `<BodyMap>`: leniwe ładowanie węzłów, inline SVG, semantyczny zoom, okruszki, tryby Nauka / Lek / Quiz, puste stany, stopka CC BY, trzy motywy, klawiatura.
- **KROK 18** — Studio z recenzją i pinezkami w `body_map_reviews` (autor, data, `svg_hash`), nie w localStorage.
- **KROK 19** — testy akceptacyjne: kotwica w kształcie na 30 węzłach, zoom i pinch na telefonie, Tab / Enter / Escape, motyw ziemny, tryb leku, atrybucja, leniwe ładowanie, dostęp, wydajność.
- **Pułapki mapy** dopisane w formacie załącznika B.
- **Uwaga do KROKU 4–5**: `atlas.json` w repo trzeba podmienić na wersję 8 z paczki (491 celów, 1487 leków).

## Pliki
- `Claude outputs/_repo_content/farmakologia/`:
  - `atlas.json`;
  - `mapa/mapa.json` (wersja 1.2: węzły, hotspoty, 97 celów wirtualnych, 8 tkanek);
  - `mapa/svg/*.svg` (30);
  - `mapa/LICENCJA.md`.
- `Claude outputs/mapa/`:
  - `mapa_ciala.html` (offline, jeden plik, 13,9 MB);
  - `online/` (strona + `svg/`);
  - narzędzia, recenzje, raporty partii 0–4.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Partia 4 i poprawki są zrobione. Mapa ma teraz 30 węzłów i pokrywa **wszystkie 555 leków [B] (100%)**. Studio przechodzi na 30/30 węzłach, nie ma błędów JS, a na telefonie (380 px) nic się nie rozjeżdża.

**Nowe węzły:**
- **Nadnercza**: medalion na sylwetce. Trzy warstwy kory plus rdzeń, przy nich metyrapon, aminoglutetymid, etomidat, abirateron i tetrakozaktyd.
- **Układ rozrodczy**: jajnik, endometrium, macica, pierś, prostata i jądro. Są tam inhibitory aromatazy, tamoksyfen, fulwestrant, SPRM-y, finasteryd, tamsulozyna, oksytocyna i β₂.
- **Tarczyca**: TPO, NIS, TSH i dejodynaza. Przytarczyce z CaSR.
- **Ślinianki**: wchodzisz z jamy ustnej przez „suchość ›”. Pilokarpina, cholinolityki dające kserostomię i toksyna botulinowa.
- **Doczepki do starych węzłów**: aliskiren przy kłębuszku, trymetazydyna w sercu, lewodropropizyna i gwajafenezyna w płucach, tiamina i nikotynamid w hepatocycie.

**Atlas (wersja 8):**
- Doszło 15 leków z dopiskiem „spoza podręcznika” i bez [B], a mapa je pokazuje:
  - inhibitory kinaz: imatynib, ruksolitynib;
  - przeciwciała: anty-IL-17, guselkumab, anty-PD-1, anty-CTLA-4, anty-VEGF;
  - pozostałe: netarsudil, afamelanotyd, diazoksyd, klobetazol.
- Doszło też 5 nowych celów: IL-17A, PD-1, CTLA-4, VEGF-A i ROCK.
- W stawie są teraz NLPZ, hydroksychlorochina i sulfasalazyna przy RZS oraz GKS dostawowo i kanakinumab przy dnie.

**Najważniejsze poprawki z recenzji świeżego agenta:**
- Jod w zwykłej dawce nie figuruje już jako „inhibitor TPO”, bo jest substratem. Efekt Wolffa-Chaikoffa został tylko przy dużej dawce.
- Klomifen wyleciał z jajnika (działa w podwzgórzu i przysadce), a klozapina z listy „suchości”, bo paradoksalnie daje ślinotok.
- Uliprystal jest teraz opisany jako SPRM, raloksyfen jako SERM, a selen jako kofaktor dejodynazy.
- Scaliłem zdublowany cel 11β-hydroksylaza z CYP11B1.
- Kotwice w nadnerczach siedzą teraz na komórkach, nie na naczyniach.

**Aneks dla Cursora** jest dopisany do `PROMPTY-CURSOR-FARMA-KAFEL.md` jako KROKI 16–19 plus tabela pułapek:
- **KROK 16**: migracja tabel `body_map_*` i importer z czyszczeniem SVG.
- **KROK 17**: komponent `<BodyMap>`.
- **KROK 18**: Studio zapisujące recenzje do bazy.
- **KROK 19**: testy akceptacyjne.

⚠️ **Jedna rzecz po Twojej stronie:** `atlas.json` w repo musisz podmienić na wersję 8 z `Claude outputs/_repo_content/farmakologia/`. Bez tego mapa będzie się odwoływać do celów, których stary atlas nie ma.

**Gdzie co leży:**
- **Artifact „Mapa ciała”**: wersja 5 pod tym samym linkiem. Atlas też jest zaktualizowany.
  - Nie sprawdziłem, czy opublikowana strona poprawnie doczytuje rysunki na claude.ai. Jak coś się nie załaduje, otwórz offline'owy plik `mapa_ciala.html` (13,9 MB, wszystko w środku).
- **Na komputerze**: `Claude outputs/mapa/` (wersja offline, online, narzędzia i raporty partii 0–4) oraz paczka do repo w `_repo_content/farmakologia/`.
- **W projekcie**: `claude/mapa/RAPORT-PARTIA-4.md` i `claude/mapa/partia4/`.

**Otwarte sprawy** (nic nie blokują):
- Nadal czeka moje pytanie, czy soraprazan, darapladib, apafant i chrom mają mieć znacznik [B].
- Leki, których brakuje w atlasie: mitotan, cewimelina, metylergometryna, tokolityki (nifedypina, MgSO₄), lit przy tarczycy. Do tego receptor FSH w jądrze.

Daj znać, czy dopisać te braki, czy bierzemy się za coś innego. 🫀

[attachment: ANEKS-MAPA.md]

[attachment: RAPORT-PARTIA-4.md]

## Assistant



## Human

supi dupi. dwa pytania
1) jak to designersko zunifikować z platformą? chyba mam wytyczne designerskie ogolnie do prezentacji (więc wyciagnij sobie z tego styl, design etc) - wruzcam plik
2) jak to wszystko wgrac?

[attachment: INSTRUKCJA_PREZENTACJE_KURS_NA_LDEK_LDEW.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Odpowiedź na oba pytania i od razu przestawię mapę i atlas na styl platformy. Zaczynam od tokenów.

**Claude created `brand.py`**

```python
"""Przestawia mapę ciała i atlas na identyfikację Kurs na LDEK.
Chrome (nagłówek, panel, przyciski) idzie za motywem: aplikacji (ciemna zieleń) albo jasny (krem).
Plansza z ryciną (--d-*) jest zawsze biała, niezależnie od motywu (zasada z prezentacji: rycina = białe tło).
Fonty: DM Serif Display (tytuły, tylko 400) + DM Sans (reszta; DM Mono wycofane)."""
import re, sys

FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display'
         '&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap">')

FONT_VARS = ('--f-disp:"DM Serif Display",Georgia,"Times New Roman",serif;\n'
             '  --f-body:"DM Sans","Segoe UI",system-ui,sans-serif;\n'
             '  --f-mono:"DM Sans","Segoe UI",system-ui,sans-serif;\n')

# chrome — jasny (krem, jak jasne slajdy) i aplikacji (ciemna zieleń)
LIGHT = ('--bg:#F4F0E8; --panel:#FFFFFF; --ink:#002A27; --muted:#5E776E; --line:#DDD5C4; --soft:#ECE6D8;\n'
         '  --accent:#002A27; --accent-ink:#F4F0E8; --link:#2B6157; --gold:#C9A84C;\n'
         '  --ok:#2E6B4F; --bad:#A8432A; --warn:#8A6A1C; --b:#7A5C14; --b-bg:#F3E7C4;\n')
DARK = ('--bg:#002A27; --panel:#0A2322; --ink:#E8E0D0; --muted:#A6B9AB; --line:#1E4541; --soft:#163B39;\n'
        '  --accent:#C9A84C; --accent-ink:#241A05; --link:#D9B45B; --gold:#C9A84C;\n'
        '  --ok:#7FD6B4; --bad:#F19A90; --warn:#EED9A0; --b:#D9B45B; --b-bg:#2A3A27;\n')

# plansza z ryciną — stała, biała
PLATE = ('--d-bg:#FFFFFF; --d-ink:#002A27; --d-ink2:#367368; --d-cap:#647E75;\n'
         '  --d-cell:#E4EEEA; --d-cell-hi:#F2F7F5; --d-cell2:#F1E6D6; --d-cell2-hi:#F8F1E6;\n'
         '  --d-mem:#9DB5AB; --d-ves:#EFDDA9; --d-ves-hi:#F8EED3; --d-ves-line:#B08E3A;\n'
         '  --d-na:#D9663F; --d-na-line:#A8432A; --d-mito:#E8D7EE; --d-mito-line:#9A74AD;\n'
         '  --d-enz:#367368; --d-trans:#0F7B84; --d-rec-a1:#B03A2E; --d-rec-a2:#8A3A6B; --d-rec-b:#1F5F8B; --d-rec-b2:#5A7FB0;\n'
         '  --d-inhib:#8A3A6B; --d-hit:#C9A84C; --d-hit-line:#8A6A1C; --d-on:#FFFFFF;\n')

# atlas: kolory rodzajów celów i działań zostają semantyczne; tylko „stoma” na sage
ATLAS_LIGHT_EXTRA = '  --stoma:#E4EEEA; --stoma-line:#367368;\n'
ATLAS_DARK_EXTRA = '  --stoma:#0F3A35; --stoma-line:#367368;\n'

THEME_JS = ('<script>try{var t=localStorage.getItem("kn-theme");document.documentElement.dataset.theme=t||"dark"}'
            'catch(e){document.documentElement.dataset.theme="dark"}</script>\n')

BRAND_CSS = """
/* identyfikacja Kurs na LDEK */
body{font-feature-settings:"tnum" 0;-webkit-font-smoothing:antialiased;font-synthesis:none}
h1{letter-spacing:0}
.eyebrow{font:600 .68rem var(--f-body);letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.themeb{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:6px 12px;cursor:pointer;font-size:.85rem;color:var(--muted)}
.themeb:hover{color:var(--ink);border-color:var(--gold)}
:root[data-theme="dark"] header,:root[data-theme="dark"] .top{border-bottom-color:var(--line)}
"""

def fix_disp_weights(s):
    # DM Serif Display ma tylko 400 — bez sztucznego pogrubienia
    return re.sub(r'font:\s*(\d{3})\s+([^;{}]*var\(--f-disp\))', r'font:400 \2', s)

def common(s):
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]*">', FONTS, s, count=1)
    s = fix_disp_weights(s)
    return s

def tokens_block(light, dark, extra_l='', extra_d='', plate=True):
    p = PLATE if plate else ''
    return (':root{\n  ' + light + extra_l + '  ' + FONT_VARS + ('  ' + p if p else '') + '  color-scheme:light;\n}\n'
            '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){\n  ' + dark + extra_d + '  color-scheme:dark}}\n'
            ':root[data-theme="dark"]{\n  ' + dark + extra_d + '  color-scheme:dark}\n')

def patch_map(path):
    s = open(path, encoding='utf-8').read()
    s = common(s)
    # zastąp blok :root … :root[data-theme="dark"]{…} (do komentarza o podglądzie Studio)
    s = re.sub(r':root\{.*?(?=/\* podgląd motywu)', tokens_block(LIGHT, DARK), s, count=1, flags=re.S)
    # obrys podświetlenia ciemniejszym złotem (kontrast na bieli)
    s = s.replace('.hs.ov .ov-f{fill:var(--d-hit);fill-opacity:0;stroke:var(--d-hit);',
                  '.hs.ov .ov-f{fill:var(--d-hit);fill-opacity:0;stroke:var(--d-hit-line);')
    s = s.replace('.hs.ov.hit .ov-f{fill:var(--d-hit);fill-opacity:.42;stroke:var(--d-hit);',
                  '.hs.ov.hit .ov-f{fill:var(--d-hit);fill-opacity:.42;stroke:var(--d-hit-line);')
    s = s.replace('.crumbs button{border:0;background:none;padding:2px 6px;border-radius:4px;cursor:pointer;color:var(--accent);',
                  '.crumbs button{border:0;background:none;padding:2px 6px;border-radius:4px;cursor:pointer;color:var(--link);')
    s = s.replace('.schem button[aria-pressed="true"]{border-color:var(--accent);color:var(--accent);',
                  '.schem button[aria-pressed="true"]{border-color:var(--gold);color:var(--ink);')
    s = s.replace('.btn{border:1px solid var(--accent);color:var(--accent);', '.btn{border:1px solid var(--gold);color:var(--ink);')
    s = s.replace('.btn:hover{background:var(--accent);color:var(--accent-ink)}', '.btn:hover{background:var(--gold);color:#241A05}')
    s = s.replace('.chip.B{border-color:var(--b);color:var(--b)}', '.chip.B{border-color:var(--gold);color:var(--b)}')
    s = s.replace('.place:hover{border-color:var(--accent)}', '.place:hover{border-color:var(--gold)}')
    s = s.replace('#stage .err{padding:24px;color:var(--ink-2,#555)}', '#stage .err{padding:24px;color:var(--d-ink2)}')
    # stała rama planszy (biała karta z ryciną w ciemnym chrome)
    s = s.replace('.stage{position:relative;touch-action:none;cursor:grab;background:var(--d-bg)}',
                  '.stage{position:relative;touch-action:none;cursor:grab;background:var(--d-bg);color:var(--d-ink)}')
    s = s.replace('</style><style>', BRAND_CSS + '</style><style>', 1)
    s = s.replace('<div><h1>Mapa ciała</h1><div class="sub" id="stat">FARMAKOLOGIA · MAPA CIAŁA</div></div>',
                  '<div><div class="eyebrow">Kurs na LDEK · Farmakologia</div><h1>Mapa ciała</h1><div class="sub" id="stat">FARMAKOLOGIA · MAPA CIAŁA</div></div>')
    s = s.replace('    <button data-m="studio" aria-pressed="false">Studio</button>\n  </div>',
                  '    <button data-m="studio" aria-pressed="false">Studio</button>\n  </div>\n'
                  '  <button class="themeb" id="themeb" type="button" aria-label="Przełącz motyw">Motyw jasny</button>')
    s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + THEME_JS, 1)
    s = s.replace('__JS__', THEME_TOGGLE + '__JS__')
    open(path, 'w', encoding='utf-8').write(s)

THEME_TOGGLE = """<script>(function(){const b=document.getElementById('themeb');if(!b)return;
const lab=()=>{b.textContent=document.documentElement.dataset.theme==='light'?'Motyw aplikacji':'Motyw jasny'};lab();
b.addEventListener('click',()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='light'?'dark':'light';
try{localStorage.setItem('kn-theme',r.dataset.theme)}catch(e){}lab()})})();</script>
"""

def patch_atlas(head):
    s = open(head, encoding='utf-8').read()
    s = common(s)
    m = re.search(r':root\{.*?--t-gpcr:[^\n]*\n\s*(--a-ago:[^\n]*)\n', s, re.S)
    tl = re.search(r'(--t-gpcr:[^\n]*)\n', s).group(1); al = m.group(1)
    dm = re.search(r'@media \(prefers-color-scheme: dark\)\{:root:not\(\[data-theme="light"\]\)\{.*?(--t-gpcr:[^\n]*)\n\s*(--a-ago:[^\n]*)\n', s, re.S)
    td, ad = dm.group(1), dm.group(2)
    blk = tokens_block(LIGHT, DARK, '  ' + tl + '\n  ' + al + '\n' + ATLAS_LIGHT_EXTRA + '  --r:6px;\n',
                       '  ' + td + '\n  ' + ad + '\n' + ATLAS_DARK_EXTRA, plate=False)
    s = re.sub(r':root\{.*?:root\[data-theme="dark"\]\{.*?\}\n', blk, s, count=1, flags=re.S)
    s = s.replace('.letter{font:400 1.2rem var(--f-disp);color:var(--accent);', '.letter{font:400 1.3rem var(--f-disp);color:var(--gold);')
    s = s.replace('.tog input{accent-color:var(--b)}', '.tog input{accent-color:var(--gold)}')
    s = s.replace('</style>', BRAND_CSS + '</style>', 1)
    s = s.replace('<title>', THEME_JS + '<title>', 1) if not s.startswith('<meta') else s
    open(head, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    kind, path = sys.argv[1], sys.argv[2]
    {'map': patch_map, 'atlas': patch_atlas}[kind](path)
    print('ok', kind, path)

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Artifact]_

_[Claude used Artifact]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_commit_files]_

Mapa i atlas mają teraz styl platformy: ciemna zieleń, krem, złoto, DM Serif Display i DM Sans. Oba artifacty są zaktualizowane pod tymi samymi linkami. Studio przechodzi na 30/30 węzłach, nie ma błędów JS, a na telefonie (380 px) nic się nie rozjeżdża.

## 1. Jak to zunifikowałem z platformą

Wziąłem tokeny z Twojej instrukcji do prezentacji i z UI aplikacji. Zasada jest jedna: **ramka w kolorach aplikacji, rycina na białej planszy.**

- **Ramka** (nagłówek, panel, przyciski, okruszki) idzie za motywem.
  - **Motyw aplikacji (domyślny):**
    - tło `#002A27`, karty `#0A2322`;
    - tekst `#E8E0D0`, tekst pomocniczy `#A6B9AB`;
    - aktywny tryb i przyciski złote `#C9A84C`.
  - **Motyw jasny:**
    - kremowe tło `#F4F0E8`, białe karty;
    - ciemnozielony tekst;
    - aktywny tryb `#002A27`.
  - Przełącznik jest w prawym górnym rogu.
- **Plansza z ryciną jest zawsze biała**, również w ciemnym motywie. To Twoja zasada z prezentacji (rycina = białe tło) i do tego wymóg samych ilustracji Servier, bo są malowane pod biel i na zieleni tracą kontrast. Efekt: biała tablica anatomiczna w zielonej ramie.
  - Podpisy na planszy są ciemnozielone `#002A27`, podtytuły i linie szałwiowe `#367368`.
  - Podświetlenie klikniętego miejsca jest złote. Obrys dałem ciemniejszym złotem `#8A6A1C`, bo zwykłe złoto na bieli ma za mały kontrast.
- **Typografia:**
  - DM Serif Display tylko w tytułach, w wadze 400 (ten font nie ma pogrubienia, więc go nie podrabiam);
  - cała reszta, łącznie z podpisami na ilustracjach, w DM Sans;
  - IBM Plex Mono wyrzuciłem, tak jak DM Mono z aplikacji.
- **Detale:**
  - nad tytułem mały złoty napis „KURS NA LDEK · FARMAKOLOGIA” w stylu etykiet z prezentacji;
  - znaczek [B] to złoty chip zamiast czerwonego;
  - w interfejsie nie ma emoji.
- **W prompcie dla Cursora (KROK 17)** sekcję o motywach zastąpiłem sekcją „Wygląd”:
  - Cursor ma użyć **istniejących tokenów aplikacji** z `globals.css`, bez dodawania nowych kolorów i fontów;
  - tokeny planszy kopiuje 1:1 z nowego szablonu `claude/mapa/brand/mapa_template.html`;
  - motyw ziemny dla mapy wyleciał;
  - test nr 5 w KROKU 19 sprawdza teraz właśnie ten wygląd.

Zobacz na żywo przede wszystkim jedno: czy biała plansza w ciemnym motywie wieczorem nie razi. Gdyby raziła, mogę dać kremową `#F4F0E8`, ale wtedy łamiemy zasadę z prezentacji.

## 2. Jak to wszystko wgrać

1. **Paczka do repo.** Przeciągnij zawartość `Claude outputs/_repo_content/farmakologia/` do `content/farmakologia/` w repo KursNaLDEK. Nadpisz `atlas.json`, bo to nowa wersja z 491 celami i 1487 lekami.
2. **Pliki referencyjne dla Cursora.** Cursor nie widzi projektu na claude.ai, więc wrzuć do repo, np. do `docs/farmakologia/mapa-ref/`:
   - `mapa.js` z projektu (`claude/mapa/partia2/mapa.js`);
   - `mapa_template.html` z `Claude outputs/mapa/narzedzia/` (już w nowym stylu).
   
   Zrób commit.
3. **Atlas przed mapą.** Kroki mapy (16–19) wymagają gotowego atlasu w aplikacji, czyli KROKÓW 13–14 z `PROMPTY-CURSOR-FARMA-KAFEL.md`.
   - Jeśli są już zrobione: uruchom jeszcze raz importer atlasu z KROKU 4 na nowym `atlas.json` i sprawdź, czy raport pokazuje 491 celów i 1487 leków.
   - Jeśli nie są zrobione: idź po kolei od kroku, na którym skończyłeś.
4. **KROK 16 (baza i import mapy).** Nowy czat w Cursorze na Opusie, wklejasz prompt w całości.
   - Cursor tworzy tabele `body_map_*` i prywatny bucket `body-map`, potem importuje 30 ilustracji.
   - Migrację puszczasz w Supabase SQL Editor.
   - Raport importu porównaj z liczbami w prompcie: 30 węzłów, 176 hotspotów, 555/555 leków [B]. Drugi przebieg importera ma pokazać „bez zmian”.
5. **KROK 17 (komponent mapy)**, potem **KROK 18 (Studio dla admina)**, potem **KROK 19 (testy akceptacyjne)**. Każdy krok w osobnym czacie, commit po każdym.
6. **Na końcu przyciski „Pokaż na mapie”.** Dochodzą na kartach leków, w ramach KROKU 17.

Supabase jest podpięty do tej sesji, więc migrację z KROKU 16 mogę puścić stąd: najpierw `list_tables`, żeby sprawdzić, czy niczego nie nadpisze, potem `apply_migration`. Dać znać?

**Gdzie co leży:**
- **Na komputerze** (`Claude outputs/`):
  - `mapa/mapa_ciala.html` (wersja offline) i `mapa/online/`;
  - `atlas_celow_i_lekow.html`;
  - `PROMPTY-CURSOR-FARMA-KAFEL.md` z poprawionym KROKIEM 17;
  - skrypt podmieniający kolory i fonty (`mapa/narzedzia/brand.py`).
- **W projekcie:** `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` oraz `claude/mapa/brand/`.
