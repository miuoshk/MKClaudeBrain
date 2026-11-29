# SVG schematy medyczne

## Human

CZAT 2 — Schematy SVG (notatki + mapa szlaków)

* 15–20 schematów mechanizmów wspólnych dla notatek i atlasu: synapsa adrenergiczna i cholinergiczna, RAA, krzepnięcie + płytka, kaskada kwasu arachidonowego, steroidogeneza, nefron (punkty działania diuretyków), ściana komórkowa bakterii + rybosom, replikacja HIV/HCV, tarczyca, wydzielanie insuliny, GABA/dopamina/serotonina, potencjał czynnościowy serca (klasy leków antyarytmicznych), lipidy (statyny, ezetymib, PCSK9).
* Plus 3–6 schematów na notatkę (ok. 70). Własne SVG, kolory jako `var(--d-*, fallback)`, wzór: ryciny W02 (rycina_raa.svg, rycina_no.svg, rycina_eikozanoidy.svg).
* Każdy schemat renderowany i sprawdzony wzrokowo (W02 v1 miał błędną strzałkę ACE2) + weryfikacja merytoryczna.
* Wstawienie do notatek (`![podpis](plik.svg)`), przebudowa PDF, zapis na komputer.

## Assistant

Zbieram kontekst z projektu i poprzednich czatów (gdzie są notatki, ryciny W02, jak budowany jest PDF), potem ruszam ze schematami.

_[Claude used ToolSearch]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zsvg.py`**

```python
"""zsvg — biblioteka rycin ZENIT (styl jak ryciny W02: rycina_raa/no/eikozanoidy).

Kolory WYŁĄCZNIE przez klasy CSS z var(--d-*, fallback) -> plik przełącza się z motywem aplikacji.
Współrzędne podajesz ręcznie (siatka ~8 px). Szerokość tekstu szacuje tw(); QA mierzy prawdziwe bboxy.

Użycie:
    from zsvg import D
    d = D(780, 430, 'Tytuł (dostępność)', 'Opis pełnym zdaniem: co, skąd, dokąd, gdzie działają leki.')
    d.zone(14, 10, 330, 410, 'KOMÓRKA ŚRÓDBŁONKA')
    d.box(104, 126, 150, 34, ['↑ Ca²⁺ – kalmodulina'])            # bx = struktura/substrat (biały)
    d.box(74, 194, 210, 54, ['eNOS', 'opis'], 'en')               # en = enzym/receptor/kanał/transporter (zielony)
    d.box(129, 278, 100, 34, ['NO'], 'pr')                        # pr = produkt/efekt (złoty)
    d.arrow(179, 160, 179, 192)                                   # strzałka (grot na końcu)
    d.arrow(179, 248, 179, 276, 'L-arginina', lx=187, ly=266)     # z etykietą
    d.drug(370, 150, 'syldenafil (PDE5-i)', leki='syldenafil')    # pigułka leku; leki = ';'-lista nazw do atlasu
    d.block(424, 174, 424, 192)                                   # czerwona linia zakończona poprzeczką = HAMOWANIE
    d.stim(648, 340, 648, 320)                                    # czerwona linia z grotem = lek POBUDZA
    d.write('W03', 'rycina_cox.svg')

Zasady: grot ciemny = przemiana/przepływ/skutek; czerwona poprzeczka = lek hamuje/blokuje;
czerwony grot = lek pobudza/aktywuje; linia przerywana (dashed=True) = hamowanie fizjologiczne/sprzężenie zwrotne.
"""
import html, os, re

STYLE = """<style>
.bx{fill:var(--d-box,#FFFFFF);stroke:var(--d-line,#15314B);stroke-width:1.2}
.en{fill:var(--d-enz,#E3F4F2);stroke:var(--d-enz-line,#2E8C85);stroke-width:1.2}
.pr{fill:var(--d-prod,#FBF1DC);stroke:var(--d-prod-line,#B8892A);stroke-width:1.2}
.dr{fill:var(--d-drug,#F6E3DE);stroke:var(--d-drug-line,#B85042);stroke-width:1.2}
.zone{fill:var(--d-zone,#EFEBE2);stroke:none}
.zl{fill:none;stroke:var(--d-ink-2,#4A5A68);stroke-width:1;stroke-dasharray:3 3}
.t{fill:var(--d-ink,#1C2A37);font:13px Carlito,Calibri,'Segoe UI',sans-serif}
.tb{fill:var(--d-ink,#1C2A37);font:600 13px Carlito,Calibri,'Segoe UI',sans-serif}
.ts{fill:var(--d-ink-2,#4A5A68);font:11.5px Carlito,Calibri,'Segoe UI',sans-serif}
.td{fill:var(--d-drug-line,#B85042);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif}
.tz{fill:var(--d-ink-2,#4A5A68);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif;letter-spacing:.06em}
.ln{stroke:var(--d-line,#15314B);stroke-width:1.3;fill:none}
.lb{stroke:var(--d-drug-line,#B85042);stroke-width:1.6;fill:none}
.ld{stroke:var(--d-line,#15314B);stroke-width:1.2;fill:none;stroke-dasharray:4 3}
.lbd{stroke:var(--d-drug-line,#B85042);stroke-width:1.4;fill:none;stroke-dasharray:4 3}
.mem{fill:none;stroke:var(--d-prod-line,#B8892A);stroke-width:5;stroke-opacity:.45}
.cur{fill:none;stroke:var(--d-enz-line,#2E8C85);stroke-width:2.2}
.ax{stroke:var(--d-ink-2,#4A5A68);stroke-width:1;fill:none}
</style>
<defs>
<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-line,#15314B)"/></marker>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-drug-line,#B85042)"/></marker>
<marker id="tb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M5,0 L5,10" style="stroke:var(--d-drug-line,#B85042);stroke-width:2.4"/></marker>
</defs>"""

# szacunkowa szerokość znaku (Carlito) dla klas
CW = {'t': 6.4, 'tb': 6.8, 'ts': 5.7, 'td': 6.3, 'tz': 6.9}


def tw(s, cls='t'):
    """Szacowana szerokość tekstu w px (do doboru szerokości pudełek)."""
    return len(s) * CW.get(cls, 6.4)


def esc(s):
    return html.escape(s, quote=False)


class D:
    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc = w, h, title, desc
        self.parts = []

    # ---- tło / strefy
    def zone(self, x, y, w, h, label=None, dashed=False):
        self.parts.append(f'<rect class="{"zl" if dashed else "zone"}" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>')
        if label:
            self.parts.append(f'<text class="tz" x="{x + 12}" y="{y + 20}">{esc(label)}</text>')

    # ---- pudełka
    def box(self, x, y, w, h, lines, kind='bx', bold_first=True, align='middle', rx=7):
        """lines: lista linii; pierwsza pogrubiona (tb), kolejne mniejsze (ts)."""
        self.parts.append(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>')
        n = len(lines)
        lh = [17 if (i == 0 and bold_first) else 15 for i in range(n)]
        total = sum(lh)
        cy = y + (h - total) / 2
        tx = x + w / 2 if align == 'middle' else x + 10
        for i, ln in enumerate(lines):
            cls = 'tb' if (i == 0 and bold_first) else 'ts'
            base = cy + lh[i] - 4.5
            self.parts.append(f'<text class="{cls}" x="{tx:.1f}" y="{base:.1f}" text-anchor="{"middle" if align == "middle" else "start"}">{esc(ln)}</text>')
            cy += lh[i]
        return (x, y, w, h)

    def drug(self, x, y, label, w=None, leki=None, h=24):
        """Pigułka leku. x,y = lewy górny róg. Szerokość domyślnie dopasowana do tekstu."""
        if w is None:
            w = round(tw(label, 'td') + 22)
        data = f' data-leki="{esc(leki if leki else label)}"'
        self.parts.append(f'<g class="lek"{data}><rect class="dr" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2}"/>'
                          f'<text class="td" x="{x + w / 2:.1f}" y="{y + h / 2 + 4.3:.1f}" text-anchor="middle">{esc(label)}</text></g>')
        return (x, y, w, h)

    # ---- tekst
    def text(self, x, y, s, cls='ts', anchor='start'):
        self.parts.append(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{esc(s)}</text>')

    def lines(self, x, y, arr, cls='ts', anchor='start', lh=15):
        for i, s in enumerate(arr):
            self.text(x, y + i * lh, s, cls, anchor)

    # ---- linie
    def arrow(self, x1, y1, x2, y2, label=None, lx=None, ly=None, anchor='start', dashed=False, both=False):
        cls = 'ld' if dashed else 'ln'
        st = ' marker-start="url(#ah)"' if both else ''
        self.parts.append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"{st} marker-end="url(#ah)"/>')
        if label:
            if lx is None:
                lx, ly = (x1 + x2) / 2 + 8, (y1 + y2) / 2 + 4
            self.text(lx, ly, label, 'ts', anchor)

    def path(self, d_, arrow=True, cls='ln'):
        m = ' marker-end="url(#ah)"' if arrow else ''
        if arrow and cls in ('lb', 'lbd'):
            m = ' marker-end="url(#ar)"'
        self.parts.append(f'<path class="{cls}" d="{d_}"{m}/>')

    def line(self, x1, y1, x2, y2, cls='ln'):
        self.parts.append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    def block(self, x1, y1, x2, y2, path=None):
        """Lek HAMUJE: czerwona linia z poprzeczką na końcu (x2,y2 = miejsce blokady)."""
        if path:
            self.parts.append(f'<path class="lb" d="{path}" marker-end="url(#tb)"/>')
        else:
            self.parts.append(f'<line class="lb" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#tb)"/>')

    def stim(self, x1, y1, x2, y2, path=None):
        """Lek POBUDZA / AKTYWUJE: czerwona linia z czerwonym grotem."""
        if path:
            self.parts.append(f'<path class="lb" d="{path}" marker-end="url(#ar)"/>')
        else:
            self.parts.append(f'<line class="lb" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#ar)"/>')

    def inhib(self, x1, y1, x2, y2, label=None, lx=None, ly=None):
        """Hamowanie FIZJOLOGICZNE (nie lek): przerywana ciemna linia z grotem; dopisz etykietę '(−)'."""
        self.parts.append(f'<line class="ld" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#ah)"/>')
        if label:
            self.text(lx if lx is not None else (x1 + x2) / 2 + 6, ly if ly is not None else (y1 + y2) / 2, label)

    def membrane(self, x1, y1, x2, y2):
        """Gruba półprzezroczysta linia = błona komórkowa."""
        self.parts.append(f'<line class="mem" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    def raw(self, s):
        self.parts.append(s)

    # ---- wyjście
    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" role="img" aria-labelledby="t d" '
                f'style="max-width:100%;height:auto">\n<title id="t">{esc(self.title)}</title><desc id="d">{esc(self.desc)}</desc>\n'
                + STYLE + '\n' + '\n'.join(self.parts) + '\n</svg>\n')

    def write(self, folder, name):
        os.makedirs(folder, exist_ok=True)
        p = os.path.join(folder, name)
        s = self.svg()
        assert '#' not in re.sub(r'var\(--d-[a-z0-9-]+,#[0-9A-Fa-f]{6}\)|url\(#\w+\)|id="\w+"', '', s.split('</defs>', 1)[1]), \
            'kolor zapisany na sztywno poza var(--d-*)'
        open(p, 'w', encoding='utf-8').write(s)
        print('zapisano', p)
        return p

```

**Claude created `qa.py`**

```python
"""QA rycin: render (jasny + ziemny) do PNG + automatyczna kontrola geometrii.
Użycie: python3 qa.py plik1.svg [plik2.svg ...]  -> plikN.png (jasny), plikN.ziemny.png, raport na stdout.
Kontrole (prawdziwe bboxy z Chromium):
  - tekst wychodzi poza viewBox
  - tekst nachodzi na inny tekst
  - tekst przecina krawędź pudełka/pigułki (częściowo w środku, częściowo poza)
  - pudełka (nie strefy) nachodzą na siebie
Wynik 'OK' = brak problemów geometrycznych. Wzrokowa kontrola PNG nadal obowiązkowa (strzałki, sens).
"""
import sys, asyncio, os, json
from playwright.async_api import async_playwright

ZIEMNY = ('--d-box:#2E261F;--d-line:#CDBB98;--d-enz:#2C3A33;--d-enz-line:#8DB3A0;--d-prod:#3A3122;--d-prod-line:#E3C77A;'
          '--d-drug:#43291F;--d-drug-line:#E09A72;--d-zone:#2A231C;--d-ink:#EAE0CC;--d-ink-2:#BFB29A;')

JS = r"""() => {
const svg = document.querySelector('svg'); const out = [];
const vb = svg.viewBox.baseVal; const ctm = svg.getScreenCTM(); const k = ctm.a;
const R = el => { const b = el.getBoundingClientRect(); return {x:(b.left-ctm.e)/k, y:(b.top-ctm.f)/k, w:b.width/k, h:b.height/k}; };
const texts = [...svg.querySelectorAll('text')].map(t => ({el:t, s:t.textContent, b:R(t)}));
const rects = [...svg.querySelectorAll('rect')].filter(r => !r.classList.contains('zone') && !r.classList.contains('zl'))
   .map(r => ({x:+r.getAttribute('x'), y:+r.getAttribute('y'), w:+r.getAttribute('width'), h:+r.getAttribute('height'), c:r.getAttribute('class')}));
const inter = (a,b) => Math.max(0, Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)) * Math.max(0, Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
const shrink = (b, dx, dy) => ({x:b.x+dx, y:b.y+dy, w:b.w-2*dx, h:b.h-2*dy});
for (const t of texts) {
  const b = shrink(t.b, 0.5, 2.5);
  if (b.x < vb.x-0.5 || b.y < vb.y-0.5 || b.x+b.w > vb.x+vb.width+0.5 || b.y+b.h > vb.y+vb.height+0.5)
    out.push(`POZA KADREM: "${t.s}"`);
  for (const r of rects) {
    const a = inter(b, r), full = b.w*b.h;
    if (a > 1 && a < full - 1) out.push(`TEKST PRZECINA KRAWĘDŹ ${r.c} (${r.x},${r.y},${r.w}x${r.h}): "${t.s}"`);
  }
}
for (let i=0;i<texts.length;i++) for (let j=i+1;j<texts.length;j++) {
  const a = inter(shrink(texts[i].b,0.5,2.5), shrink(texts[j].b,0.5,2.5));
  if (a > 2) out.push(`NAKŁADANIE TEKSTÓW: "${texts[i].s}" × "${texts[j].s}"`);
}
for (let i=0;i<rects.length;i++) for (let j=i+1;j<rects.length;j++) {
  const A=rects[i], B=rects[j]; const a = inter(A,B);
  const contained = (P,Q) => P.x>=Q.x && P.y>=Q.y && P.x+P.w<=Q.x+Q.w && P.y+P.h<=Q.y+Q.h;
  if (a > 2 && !contained(A,B) && !contained(B,A)) out.push(`NAKŁADANIE PUDEŁEK: ${A.c}(${A.x},${A.y}) × ${B.c}(${B.x},${B.y})`);
}
return out;
}"""


async def main(files):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 900, 'height': 700}, device_scale_factor=1.6)
        allok = True
        for f in files:
            f = os.path.abspath(f)
            svg = open(f, encoding='utf-8').read()
            for theme, bg, style in [('jasny', '#F4F1EA', ''), ('ziemny', '#241E18', ZIEMNY)]:
                html = (f'<html><body style="margin:0;padding:10px;background:{bg};width:880px">'
                        f'<div style="{style}">{svg}</div></body></html>')
                await pg.set_content(html)
                await pg.wait_for_timeout(150)
                out = f[:-4] + ('.png' if theme == 'jasny' else '.ziemny.png')
                await pg.locator('svg').first.screenshot(path=out)
                if theme == 'jasny':
                    probs = await pg.evaluate(JS)
                    print(('OK  ' if not probs else 'BŁĘDY ') + os.path.basename(f))
                    for x in probs:
                        print('   - ' + x)
                    allok &= not probs
        await b.close()
        sys.exit(0 if allok else 1)

asyncio.run(main(sys.argv[1:]))

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz piszę jeden wspólny brief dla agentów-rysowników, żeby wszystkie ~80 rycin miało identyczny styl i tę samą kontrolę jakości.

**Claude created `BRIEF-RYCINY.md`**

```markdown
# Brief: ryciny SVG do notatek z farmakologii (ZENIT LABS)

Rysujesz własne schematy SVG mechanizmów do notatek ZENIT-MD z farmakologii (podręcznik: Olszanecki, Wołkow, Jawień, *Farmakologia*, PZWL 2023). Odbiorca: student stomatologii III roku przed wejściówką i egzaminem. Schemat ma w 10 sekund pokazać **logikę szlaku i gdzie wchodzą leki** – nie zastępuje tekstu, tylko go spina.

## Środowisko (wszystko już jest)

- Notatki: `/home/claude/w/notatki/<BLOK>/<plik>.md` (W02 to wzór, nie ruszasz go).
- Biblioteka: `/home/claude/w/tools/zsvg.py` – PRZECZYTAJ docstring w całości przed rysowaniem. Klasa `D` (box, drug, arrow, block, stim, inhib, zone, membrane, text, lines, path, line, raw, write).
- QA: `python3 /home/claude/w/tools/qa.py plik1.svg plik2.svg` → renderuje `plik.png` (motyw jasny) i `plik.ziemny.png` (ciemny) obok SVG i raportuje problemy geometryczne (tekst poza kadrem, nakładające się teksty, tekst przecinający krawędź pudełka, nachodzące pudełka). Uruchamiaj z `timeout 150`.
- Wzorce stylu (obejrzyj PNG przed startem, Read na plikach PNG):
  `/home/claude/w/notatki/W02/farm-w02-autakoidy/rycina_raa.png`, `rycina_no.png`, `rycina_eikozanoidy.png` (odpowiadające SVG obok). Twoje ryciny mają wyglądać jak z tej samej książki.
- Gotowe ryciny do ponownego użycia (NIE rysuj ich od nowa, tylko skopiuj plik do folderu notatki, jeśli pasuje): `/home/claude/w/schematy/szlak_raa.svg`, `szlak_arachidonowy.svg` (kaskada kwasu arachidonowego z NLPZ, ASA, zyleutonem, GKS), `szlak_no.svg` (NO → sGC → cGMP, azotany, syldenafil, riocyguat).

## Co produkujesz dla każdej przydzielonej notatki

1. **Skrypt** `/home/claude/w/src/<BLOK>.py` (importuje `sys.path.insert(0,'/home/claude/w/tools'); from zsvg import D`), który generuje wszystkie ryciny tej notatki do `/home/claude/w/notatki/<BLOK>/`. Ryciny muszą dać się odtworzyć jednym poleceniem.
2. **Ryciny**: łącznie 3–6 na notatkę (licząc skopiowane wspólne). Nazwy plików:
   - `szlak_<nazwa>.svg` – schemat „mapy szlaków” (wymienione w Twoim przydziale jako SZLAK); dodatkowo skopiuj go do `/home/claude/w/schematy/`.
   - `rycina_<nazwa>.svg` – pozostałe, specyficzne dla notatki.
   - nazwy: małe litery, bez polskich znaków, podkreślniki.
3. **Wstawienie do notatki**: w miejscu, gdzie rycina najbardziej pomaga (zwykle zaraz po pierwszym akapicie/tabeli sekcji, którą ilustruje, przed callouty `[!SPRAWDZ]`), osobny akapit z pustą linią przed i po:
   `![Podpis: co pokazuje rycina, jednym zdaniem](szlak_nefron.svg)`
   - NIGDY wewnątrz blockquote (callout `> ...`), tabeli ani listy.
   - Nie zmieniaj żadnego innego tekstu notatki. Jeśli przy rysowaniu znajdziesz błąd merytoryczny w notatce, NIE poprawiaj – zapisz go w raporcie.
   - Po wstawieniu sprawdź build: `cd /home/claude/w/notatki && python3 ../tools/build_zmd.py <BLOK> <plik>.md --no-pdf` (musi wypisać `built ...`).
4. **Manifest** `/home/claude/w/manifest/<BLOK>.jsonl` – jedna linia JSON na rycinę:
   `{"plik":"szlak_nefron.svg","blok":"W06","typ":"szlak|rycina","tytul":"...","podpis":"... (taki jak w notatce)","sekcja":"## nagłówek sekcji, przy której wstawiona","leki":["furosemid","hydrochlorotiazyd",...],"cele":["NKCC2","NCC","ENaC",...]}`
   `leki` = dokładnie te nazwy, które są na rycinie w pigułkach (forma z podręcznika), `cele` = enzymy/receptory/transportery na rycinie. To posłuży do podpięcia rycin pod atlas („klik w lek → podświetl punkt uchwytu”).

## Zasady rysowania (twarde)

- **Kolory tylko przez klasy z zsvg** (var(--d-*, fallback)); zero kolorów wpisanych na sztywno. `write()` to sprawdza.
- Klasy pudełek: `bx` (biały) = substrat, struktura, narząd, stan; `en` (zielony) = enzym, receptor, kanał, transporter, cel molekularny; `pr` (złoty) = produkt, mediator, efekt końcowy; pigułka `drug()` = lek/grupa leków.
- Strzałki: ciemny grot = przemiana / przepływ / skutek; `block()` czerwona poprzeczka = lek HAMUJE/blokuje; `stim()` czerwony grot = lek POBUDZA/aktywuje; `inhib()` / `dashed=True` = hamowanie fizjologiczne lub sprzężenie zwrotne (z etykietą „(−)”).
- Każda pigułka leku musi być połączona linią `block`/`stim` z DOKŁADNYM punktem uchwytu (enzym, receptor, przejście między etapami). Linia blokady kończy się NA strzałce/pudełku, które lek hamuje, nie w powietrzu. Wiele leków na jeden cel → jedna pigułka z kilkoma nazwami („furosemid, torazemid”) albo kilka pigułek, każda z własną linią.
- Szerokość viewBox: 780–820 px (tak jak W02), wysokość wg potrzeby (zwykle 360–620). Tekst ≥ 11,5 px (klasy zsvg), nie skaluj w dół.
- Siatka ~8 px, równe odstępy, wyrównane osie. Strzałki krótkie i proste, z łamaniem pod kątem prostym (`path('M.. L.. L..')`), bez przecinania tekstu i pudełek. Strzałka zaczyna się na krawędzi pudełka i kończy grotem dokładnie na krawędzi następnego (grot nie wchodzi w pudełko, nie wisi 10 px przed nim).
- Strefy (`zone`) do grupowania: komórka, światło kanalika, synapsa, narząd. Etykieta strefy WIELKIMI LITERAMI.
- Indeksy i symbole Unicode: Na⁺, K⁺, Ca²⁺, Cl⁻, HCO₃⁻, β₁, α₂, D₂, 5-HT₃, H₂, GABA-A, P2Y₁₂, PGE₂, TXA₂.
- Tekst po polsku, nazwy leków w formie podręcznika (np. **torazemid**, **karwedylol**, **haloperydol**), nazwy w pigułkach małą literą (jak w W02). Bez nazwisk prowadzących, bez źródeł egzaminacyjnych.
- `title` = krótki tytuł; `desc` = 2–4 zdania opisu pełnym tekstem (dostępność, czytnik ekranu, wyszukiwarka) – co płynie skąd dokąd i gdzie działają leki.
- Treść **zgodna z notatką** (to jest źródło prawdy dla tego, co student ma umieć) i z aktualną farmakologią. Rycina nie wprowadza leków ani faktów, których nie ma w notatce, chyba że są oczywistą częścią szlaku (np. nazwa enzymu). Zbyt wiele na jednej rycinie = rozbij na dwie.
- Wykresy (np. potencjał czynnościowy, krzywa dawka–odpowiedź, stężenie w czasie) rysuj `path()` z klasą `cur` (krzywa) i `ax` (osie) przez `d.raw()`/`d.path(..., arrow=False, cls='cur')`; opisz osie.

## Kontrola jakości (obowiązkowa dla KAŻDEJ ryciny)

1. `qa.py` musi zwrócić `OK` (zero błędów geometrycznych). Nie obchodź kontroli (np. przez wyrzucanie tekstu z pudełek do pustej przestrzeni bez sensu) – popraw układ.
2. **Obejrzyj PNG** (Read na `plik.png`) – zawsze po każdej zmianie. Sprawdź po kolei KAŻDĄ strzałkę: skąd wychodzi, dokąd wchodzi, czy kierunek jest merytorycznie poprawny (W02 v1 miał strzałkę ACE2 wskazującą zły substrat – to jest typ błędu, którego szukasz). Sprawdź, czy każda linia leku kończy się w dobrym punkcie, czy nic nie wisi, nic się nie dotyka, czy odstępy są równe, czy jest czytelne w skali notatki.
3. Raz obejrzyj `plik.ziemny.png`, żeby upewnić się, że motyw ciemny jest czytelny.
4. **Weryfikacja merytoryczna**: przejdź rycinę element po elemencie i porównaj z tekstem notatki (grep po nazwie leku/enzymu). Każdy lek: czy cel i kierunek działania (hamuje/pobudza) są zgodne z notatką? Każdy enzym/receptor: czy jest w dobrym miejscu szlaku/komórki?
5. Iteruj, aż wszystko jest czyste. Zwykle 2–4 rundy na rycinę. Nie oddawaj ryciny, której nie obejrzałeś po ostatniej zmianie.

## Raport końcowy (Twoja ostatnia wiadomość)

Krótko, po polsku:
- lista rycin per notatka: plik, sekcja wstawienia, 1 zdanie co pokazuje;
- potwierdzenie: qa OK dla wszystkich, PNG obejrzane, build OK;
- wątpliwości merytoryczne (w rycinie albo w notatce), których nie rozstrzygnąłeś sam.

Pracujesz samodzielnie, nikt nie odpowie na pytania. Nie publikuj niczego, nie ruszaj plików spoza swojego przydziału (poza dopisaniem do `/home/claude/w/schematy/`).

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Read]_

_[Claude used Read]_

**Claude created `BRIEF-RECENZJA.md`**

```markdown
# Brief: niezależna recenzja rycin SVG (farmakologia, ZENIT LABS)

Ryciny narysował inny agent. Ty ich nie robiłeś – Twoim zadaniem jest znaleźć błędy, których autor nie zauważył, i je naprawić. Zakładaj, że błędy są (w poprzedniej serii rycina RAA miała strzałkę ACE2 wskazującą zły substrat – wyszło dopiero na obrazku).

Najpierw przeczytaj `/home/claude/w/BRIEF-RYCINY.md` (zasady rysowania, konwencje strzałek, klasy) i docstring `/home/claude/w/tools/zsvg.py`.

## Dla każdej ryciny z przydziału

1. Obejrzyj `plik.png` (Read). Jeśli nie istnieje lub jest starszy niż SVG: `timeout 150 python3 /home/claude/w/tools/qa.py plik.svg`.
2. **Kontrola wzrokowa**, element po elemencie:
   - każda strzałka: skąd → dokąd, kierunek merytorycznie poprawny? grot dotyka celu? nic nie wisi w powietrzu, nie przecina tekstu/pudełek, nie myli się z sąsiednią?
   - każda pigułka leku: linia trafia w DOKŁADNY punkt uchwytu? typ linii poprawny (poprzeczka = hamuje/blokuje, czerwony grot = pobudza/aktywuje)?
   - czytelność: tekst nie ściśnięty, równe odstępy, układ logiczny (przepływ z góry na dół / z lewej na prawo), czy student zrozumie bez czytania notatki.
3. **Kontrola merytoryczna**: dla każdego leku i każdego enzymu/receptora sprawdź cel i kierunek działania z notatką (`grep -n` w `.md` tej notatki) i z aktualną wiedzą farmakologiczną. Szukaj: zły cel, zły kierunek (agonista narysowany jako bloker), lek w złej grupie, brakujący kluczowy element szlaku, element w złym przedziale (np. enzym jądrowy w cytoplazmie), błędne liczby, literówki w nazwach (forma nazw = jak w notatce, z podręcznika).
4. Sprawdź wstawienie w notatce: linia `![podpis](plik.svg)` stoi w sensownym miejscu (sekcja, której dotyczy), jako osobny akapit, nie w calloucie/tabeli/liście; podpis odpowiada temu, co jest na rycinie.

## Naprawa

- Błędy **naprawiasz sam** w skrypcie źródłowym `/home/claude/w/src/<BLOK>.py` (nie edytuj SVG ręcznie – skrypt musi pozostać źródłem prawdy), uruchamiasz skrypt, potem `qa.py` (musi być OK), potem oglądasz PNG ponownie.
- Jeśli skrypt danej notatki generuje też inne ryciny lub kopiuje pliki – uruchomienie go jest w porządku (ryciny są deterministyczne). Uwaga: `src/W12.py` kopiuje cykl witaminy K z W05 – uruchamiaj W05.py przed W12.py, jeśli zmieniasz cykl.
- Jeśli zmieniasz rycinę `szlak_*`, skrypt powinien skopiować ją też do `/home/claude/w/schematy/` (sprawdź, że kopia jest aktualna: `cmp`).
- Jeśli zmieniasz pigułki – zaktualizuj `leki`/`cele` w `/home/claude/w/manifest/<BLOK>.jsonl` (część skryptów generuje manifest sama – wtedy przez skrypt).
- Jeśli zmieniasz podpis – zmień go też w notatce i manifeście.
- **Tekstu notatek nie zmieniasz** (poza linią ryciny). Rycina ma być zgodna z notatką. Jeśli notatka zawiera błąd merytoryczny, rycina może go nie powtarzać tylko wtedy, gdy da się to zrobić neutralnie (np. pominąć) – a błąd notatki zgłaszasz w raporcie.
- Pliki `szlak_raa.svg`, `szlak_arachidonowy.svg`, `szlak_no.svg` (z W02) nie są w Twoim zakresie.
- Po zmianach: `cd /home/claude/w/notatki && python3 ../tools/build_zmd.py <BLOK> <plik>.md --no-pdf` musi wypisać `built`.

## Raport (ostatnia wiadomość, po polsku, zwięźle)

Dla każdej ryciny: `plik – OK` albo `plik – naprawione: …` (konkretnie co było źle). Potem: błędy w notatkach (do decyzji właściciela) i wątpliwości, których nie rozstrzygnąłeś. Potwierdź: qa OK dla wszystkich, PNG obejrzane po ostatniej zmianie, build OK.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko spójne: 74 ryciny, każda wstawiona i z wpisem w manifeście. Buduję PDF-y (jasny + ziemny) dla 17 notatek.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Skill]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Działa: wyszukanie leku podświetla jego punkt uchwytu na każdej rycinie. Publikuję podgląd i zapisuję kopię na komputer.

_[Claude used Artifact]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Schematy SVG są zrobione i zapisane na Twoim komputerze. Każda z 17 notatek ma teraz 3–6 rycin (74 nowe plus 3 z W02). Wszystkie notatki mają przebudowane PDF-y, jasny i ziemny. Sprawdziłem stronę PDF z ryciną w obu motywach: kolory przełączają się poprawnie.

**Jak sprawdzałem:**
- **Automat:** każdą rycinę renderuje skrypt kontrolny i wyłapuje tekst poza kadrem, nakładające się napisy, linie przecinające tekst i pudełka. Wszystkie 74 przechodzą bez błędu.
- **Wzrok i merytoryka:** każdy rysownik oglądał PNG po każdej zmianie. Potem rycinę sprawdzał drugi agent, który jej nie rysował, i porównywał ją z notatką.
- **Ta druga kontrola znalazła i poprawiła ok. 25 błędów**, na obrazku niewidocznych bez wczytania się, np.:
  - blokada neuroleptyku stała na strzałce „szlak → objaw”, czyli wyglądało, jakby lek *zapobiegał* objawom pozapiramidowym;
  - tetracykliny wyglądały na lek działający na 50S;
  - metyldopa była narysowana jako lek działający obwodowo;
  - alfakalcydol na osi wapniowej omijał wątrobę;
  - ¹³¹I był narysowany jako lek „pobudzający”;
  - antidotum witaminą K przeczyło samo sobie na cyklu VKORC1.

**Mapa szlaków:** 21 rycin to wspólne schematy dla notatek i atlasu: synapsy, RAA, krzepnięcie i płytka, nefron, potencjał serca, lipidy, HIV, HCV/HBV, tarczyca, steroidogeneza, komórka β, rybosom, ściana bakterii, GABA, dopamina, serotonina i inne. Każda pigułka leku ma w pliku przypisaną nazwę leku, więc Cursor może od razu zrobić „klik w lek → podświetl jego punkt uchwytu”. Podgląd tego masz w galerii „Mapa szlaków”: wpisujesz lek albo enzym i widzisz wszystkie ryciny, na których występuje, z zaznaczonym miejscem działania.

**Błędy w samych notatkach.** Tekstu notatek nie ruszałem, dopisałem tylko linie z rycinami. Przy rysowaniu wyszły błędy, które trzeba poprawić ręcznie:
- **W12:** „alfakalcydiol” zamiast poprawnego „alfakalcydol”. Po poprawce trzeba też zmienić nazwę na rycinie W12.
- **L02:** sulfonamidy hamują syntazę dihydropteroinianową, a nie „syntazę dihydrofolianu”.
- **W07:** w tabeli digoksyny jest „↑cGMP”, co jest nieaktualne i sprzeczne z inną linią tej samej notatki (M₂ → ↓cAMP).
- **L04:** prostacyklina (PGI₂) działa przez receptor IP, nie EP₃.
- **Drobniejsze w W08, W04, W01b, L03 i L05.** Pełna lista z numerami linii jest w dokumencie stanu w projekcie (`claude/STAN-FARMA-2026-10-10.md`), który zaktualizowałem.

Jeśli chcesz, mogę przy okazji wprowadzić te poprawki w notatkach i przebudować PDF-y.

Pliki są w folderze **Claude outputs** na Twoim komputerze:
- `notatki/<blok>/` — notatki (`.md`, `.html`) i PDF-y jasny/ziemny, a obok ryciny `*.svg`
- `schematy/` — wspólne schematy szlaków, `manifest_rycin.json` (77 rycin z listą leków i celów) i `mapa_szlakow.html`
- `_narzedzia_ryciny/` — biblioteka rysująca, kontrola jakości i osobny skrypt dla każdej notatki, który odtwarza jej ryciny jednym poleceniem

[attachment: BRIEF-RYCINY.md]

[attachment: BRIEF-RECENZJA.md]
