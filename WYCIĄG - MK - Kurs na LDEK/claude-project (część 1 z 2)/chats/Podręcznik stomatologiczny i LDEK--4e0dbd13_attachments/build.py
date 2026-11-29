import ui, mocks
from ui import LIGHT as L, logo, wordmark

F = '/home/claude/podr/package/files/'
fontface = ''.join("@font-face{font-family:'Hanken Grotesk';font-weight:%d;src:url('file://%shanken-grotesk-latin-ext-%d-normal.woff2') format('woff2');unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}"
                   "@font-face{font-family:'Hanken Grotesk';font-weight:%d;src:url('file://%shanken-grotesk-latin-%d-normal.woff2') format('woff2');}" % (w, F, w, w, F, w) for w in (400, 500, 600, 700, 800))
CSS = fontface + '''
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;font-family:'Hanken Grotesk',Inter,Arial,sans-serif;color:#173A2A;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;padding:12mm 15mm 13mm;position:relative;overflow:hidden;background:#F7F3E8;page-break-after:always;display:flex;flex-direction:column;gap:4mm}
.page:last-child{page-break-after:auto}
.foot{position:absolute;left:15mm;right:15mm;bottom:6mm;display:flex;justify-content:space-between;font-size:8pt;color:#6B7D70}
.sec{font-size:8pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#4A6E52;margin:0}
h1.t{margin:0;font-size:24pt;line-height:1.1;font-weight:800;letter-spacing:-.025em}
h2{margin:0 0 1.5mm;font-size:12.5pt;font-weight:800;letter-spacing:-.01em}
p,li,td,th{font-size:9.6pt;line-height:1.45}
p{margin:0 0 2mm}
ul,ol{margin:0 0 2mm;padding-left:5mm}
li{margin-bottom:.8mm}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm;flex:1;min-height:0}
.cols3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}
.card{background:#fff;border:1px solid #CFDBD1;border-radius:4mm;padding:4mm 5mm}
.dark{background:#2F5A33;color:#EFE4C6;border-radius:4mm;padding:4mm 5mm}
.dark p,.dark li{color:#EFE4C6}
.gold{border-left:3px solid #E9A53A;background:#EDE6D6;border-radius:0 3mm 3mm 0;padding:3mm 4mm}
.red{border-left:3px solid #8F2F22;background:#F3D9D2;border-radius:0 3mm 3mm 0;padding:3mm 4mm}
table.tb{width:100%;border-collapse:collapse;background:#fff;border-radius:3mm;overflow:hidden}
.tb th{text-align:left;font-size:7.6pt;letter-spacing:.06em;text-transform:uppercase;color:#4A6E52;background:#EDE6D6;padding:1.8mm 2.5mm}
.tb td{padding:1.6mm 2.5mm;border-top:1px solid #CFDBD1;vertical-align:top;font-size:8.8pt;line-height:1.38}
.kpi{background:#fff;border:1px solid #CFDBD1;border-radius:4mm;padding:3.5mm 4mm}
.kpi b{display:block;font-size:20pt;font-weight:800;letter-spacing:-.03em;line-height:1.05}
.kpi span{font-size:8.5pt;color:#4A6E52}
.tag{display:inline-block;padding:.4mm 2mm;border-radius:99px;font-size:7.6pt;font-weight:700;background:#F1ECDD;color:#4A6E52;margin-right:1mm;white-space:nowrap}
.e1{background:#2F5A33;color:#EFE4C6}.e2{background:#4A6E52;color:#EFE4C6}.e3{background:#E9A53A;color:#173A2A}.e4{background:#F6E7C4;color:#7A4E0E}
.mockbox{flex:1;min-height:0;display:flex;justify-content:center;align-items:flex-start}
.mockframe{border-radius:10px;overflow:hidden;box-shadow:0 6px 22px rgba(23,58,42,.18);border:1px solid #CFDBD1;background:#fff}
.chrome{height:26px;background:#E9E3D3;display:flex;align-items:center;gap:6px;padding:0 10px}
.chrome i{width:9px;height:9px;border-radius:50%;background:#CFC6B0;display:block}
.chrome span{margin-left:14px;flex:1;max-width:460px;height:16px;border-radius:8px;background:#F7F3E8;font-size:9.5px;color:#6B7D70;display:flex;align-items:center;padding:0 9px}
.cap{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}
.cap h4{margin:0 0 1mm;font-size:8pt;letter-spacing:.1em;text-transform:uppercase;color:#4A6E52}
.cap li,.cap p{font-size:8.6pt;line-height:1.38}
.app{display:flex;overflow:hidden;font-family:'Hanken Grotesk',Inter,Arial,sans-serif}
.phone{border-radius:34px;overflow:hidden;position:relative;border:8px solid #173A2A;font-family:'Hanken Grotesk',Inter,Arial,sans-serif;box-shadow:0 10px 30px rgba(23,58,42,.25)}
.app p,.app li,.app td,.app th,.phone p,.phone li{font-size:inherit;line-height:inherit;margin:0}
.app ul,.app ol,.phone ul{margin:0}
.eb{margin:0;font-size:10.5px;line-height:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.h1{margin:0;font-size:26px;line-height:1.15;font-weight:800;letter-spacing:-.025em;color:inherit}
.pl{display:inline-flex;align-items:center;padding:0 13px;border-radius:999px;font-size:12.5px;white-space:nowrap}
.ch{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}
.bt{display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:999px;font-size:13px;font-weight:700;white-space:nowrap}
.flow{display:flex;align-items:stretch;gap:0}
.fstep{flex:1;background:#fff;border:1px solid #CFDBD1;border-radius:3.5mm;padding:3mm 3.5mm;display:flex;flex-direction:column;gap:1mm}
.fstep b{font-size:9.6pt}.fstep span{font-size:8.4pt;line-height:1.35;color:#4A6E52}
.farr{flex:0 0 7mm;display:flex;align-items:center;justify-content:center;color:#E9A53A;font-weight:800;font-size:14pt}
.num{display:inline-flex;width:6mm;height:6mm;border-radius:50%;background:#2F5A33;color:#EFE4C6;font-size:8pt;font-weight:800;align-items:center;justify-content:center;margin-right:2mm;flex:none}
'''

pages = []
TITLE = 'Podręcznik Kurs na LDEK · studium wykonalności i koncepcja pełnej wersji'

def page(inner, cls='', style=''):
    pages.append('<section class="page %s" style="%s">%s<div class="foot"><span>%s</span><span>{PN}</span></div></section>' % (cls, style, inner, TITLE))

def head(sec, title, lead=None):
    return '<div><p class="sec">%s</p><h1 class="t">%s</h1>%s</div>' % (sec, title, ('<p style="margin:2mm 0 0;font-size:10.5pt;color:#4A6E52;max-width:230mm">%s</p>' % lead) if lead else '')

def table(headers, rows, widths=None):
    th = ''.join('<th%s>%s</th>' % ((' style="width:%s"' % widths[i]) if widths else '', h) for i, h in enumerate(headers))
    tr = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % c for c in r) for r in rows)
    return '<table class="tb"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (th, tr)

def flow(steps):
    out = []
    for i, (b, s) in enumerate(steps):
        if i:
            out.append('<div class="farr">→</div>')
        out.append('<div class="fstep"><b>%s</b><span>%s</span></div>' % (b, s))
    return '<div class="flow">%s</div>' % ''.join(out)

MOCKS = []
def mock(code, title, html, cap, url='kursnaldek.pl/podrecznik/chirurgia', w=1280, h=780):
    MOCKS.append((code, title))
    avail_w, avail_h = 1000, 520
    z = min(avail_w / w, (avail_h - 26) / h)
    frame = '<div class="mockframe" style="zoom:%.4f"><div class="chrome"><i></i><i></i><i></i><span>%s</span></div>%s</div>' % (z, url, html)
    capd = ''.join('<div><h4>%s</h4><ul>%s</ul></div>' % (k, ''.join('<li>%s</li>' % x for x in v)) for k, v in cap)
    page('<div style="display:flex;justify-content:space-between;align-items:flex-end"><div><p class="sec">Makieta %s</p><h1 class="t" style="font-size:18pt">%s</h1></div><span class="tag">pełna wersja</span></div><div class="mockbox">%s</div><div class="cap">%s</div>' % (code, title, frame, capd))

def phones(code, title, items, lead):
    MOCKS.append((code, title))
    cells = ''
    for html, t, d in items:
        cells += '<div style="display:flex;flex-direction:column;gap:3mm;align-items:center"><div style="zoom:.62">%s</div><div style="width:62mm"><b style="font-size:10pt">%s</b><p style="font-size:8.6pt;color:#4A6E52;margin:1mm 0 0">%s</p></div></div>' % (html, t, d)
    page('<div><p class="sec">Makieta %s</p><h1 class="t" style="font-size:18pt">%s</h1><p style="margin:1.5mm 0 0;font-size:9.5pt;color:#4A6E52">%s</p></div><div style="display:flex;justify-content:space-around;align-items:flex-start;flex:1">%s</div>' % (code, title, lead, cells))

# ============================================================ OKŁADKA
pages.append('''<section class="page" style="background:#173A2A;padding:18mm 20mm;justify-content:space-between">
<div style="display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:9pt;color:#9DB2A3;letter-spacing:.14em;text-transform:uppercase;font-weight:700">ZENIT LABS · dokument wewnętrzny</span></div>
<div style="display:flex;gap:16mm;align-items:center">
<div style="flex:1;display:flex;flex-direction:column;gap:6mm">
<p style="margin:0;font-size:10pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#E9A53A">Moduł Podręcznik</p>
<h1 style="margin:0;font-size:44pt;line-height:1.02;font-weight:800;letter-spacing:-.035em;color:#EFE4C6">Cała stomatologia<br>w jednym miejscu</h1>
<p style="margin:0;font-size:14pt;line-height:1.4;color:#D5E0D7;max-width:170mm">Studium wykonalności, koncepcja pełnej wersji, katalog funkcji, makiety ekranów, architektura i plan wdrożenia podręcznika Kurs na LDEK.</p>
</div>
<div style="flex:0 0 70mm">%s</div>
</div>
<div style="display:flex;justify-content:space-between;align-items:flex-end;color:#9DB2A3;font-size:9pt">
<span>Wersja 1.0 · 15 listopada 2026<br>Opracowanie: Miłosz Krysiak z Claude</span>
<span style="text-align:right">Źródła: audyt 38 wykładów, bazy Supabase, repozytorium aplikacji,<br>Google Drive i research rynku · szczegóły w rozdziale 17</span>
</div></section>''' % (wordmark('#173A2A', '#9DB2A3', 40), logo(260, '#173A2A')))

# ============================================================ SPIS
toc_items = [('1', 'W skrócie: werdykt, liczby, decyzje'), ('2', 'Wizja i zasady produktu'), ('3', 'Architektura treści'), ('4', 'Zakres: 10 części egzaminu'), ('5', 'Materiały z kursu: co mamy'), ('6', 'Źródła, książki i licencje'), ('7', 'Ilustracje: decyzja i pipeline'),
             ('8', 'Periodontologia i model haseł'), ('9', 'Fabryka treści'), ('10', 'Katalog funkcji pełnej wersji'), ('11', 'Makiety ekranów (29 makiet)'), ('12', 'Jak to działa: przepływy'), ('13', 'Backend i struktura kodu'), ('14', 'Wydajność, niezawodność, jakość'), ('15', 'Plan wdrożenia'), ('16', 'Koszty, ryzyka i decyzje'), ('17', 'Źródła')]
half = (len(toc_items) + 1) // 2
def tl(items):
    return ''.join('<div style="display:flex;gap:4mm;align-items:baseline;padding:2.6mm 0;border-bottom:1px solid #CFDBD1"><span style="font-size:16pt;font-weight:800;color:#E9A53A;width:12mm">%s</span><span style="font-size:12pt;font-weight:700">%s</span></div>' % (n, t) for n, t in items)
page(head('Spis treści', 'Co jest w tym dokumencie') + '<div class="cols"><div>%s</div><div>%s</div></div>' % (tl(toc_items[:half]), tl(toc_items[half:])))

# ============================================================ 1 W SKRÓCIE
kpis = [('6 300', 'slajdów treści w 38 wykładach'), ('843 tys.', 'słów notatek do prozy rozdziałów'), ('156 / 161', 'tematów klinicznych pokrytych'), ('~180', 'rozdziałów: rozdział = temat'), ('13 223', 'pytań z wyjaśnieniami UFO do pętli'), ('528 → 245', 'haseł perio po konsolidacji')]
page(head('1 · W skrócie', 'Da się. Tekst już mamy, wąskim gardłem są ryciny i redakcja.') +
     '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in kpis) +
     '''<div class="cols"><div>
<h2>Werdykt</h2>
<p>Podręcznika nie piszemy od zera. <b>Kompilujemy go</b> z plików <code>part*.mjs</code> 38 wykładów, w których każdy slajd ma notatkę (mediana 130 słów), źródło i podpis ryciny. Kompilator zamienia slajdy na sekcje, a agenci przerabiają mówione notatki na prozę podręcznikową. Hasła powstają z rozdziału, nie odwrotnie.</p>
<p>Moduł jest częścią jednego systemu z pytaniami, wyjaśnieniami UFO, fiszkami FSRS i farmakologią. Każda sekcja wie, które pytania jej dotyczą i jak Ci idzie. Tego nie da się dokleić do PDF-a, i to jest nasza przewaga nad LEPoLEK i resztą rynku.</p>
<h2>Trzy rzeczy, które blokują publikację</h2>
<ol><li><b>Ryciny.</b> 83% rycin w kursie pochodzi z chronionych podręczników. Rozwiązanie: rozdział 7.</li>
<li><b>Cztery przedmioty spoza kursu</b> (ratunkowa, bioetyka i prawo, zdrowie publiczne, orzecznictwo): 35 z 200 pytań LDEK, brak wykładów i aktualnych źródeł.</li>
<li><b>Błąd w edytorze pytań</b>, który przy pierwszej edycji kasuje powiązania pytań z hasłami. Naprawa przed wszystkim innym.</li></ol>
</div><div>
<h2>Decyzje podjęte 15.11.2026</h2>
<ul><li><b>Nazwa modułu:</b> Podręcznik. Rozdział = temat z bazy (1:1).</li>
<li><b>Wejście do podręcznika:</b> najpierw szukaj, potem czytaj. Karta odpowiedzi w czasie poniżej 150 ms.</li>
<li><b>Ryciny:</b> GPT jako ilustrator, ale tylko z domeny publicznej (ilustrator nie żyje od ponad 70 lat) albo z naszego opisu. Etykiety jako warstwa SVG, znak wodny © Kurs na LDEK. Konsultacja prawna: Alicja Oleksy.</li>
<li><b>Zakres:</b> wdrażamy pełną wersję, wszystkie funkcje z rozdziału 10, w czterech etapach.</li>
<li><b>Perio:</b> konsolidacja do ok. 245 haseł głównych, reszta jako podhasła. Nic nie kasujemy.</li></ul>
<div class="dark" style="margin-top:3mm"><p style="margin:0;font-size:10.5pt;font-weight:700">Czas: wersja 1 (wyszukiwarka i karty) ok. 3 tygodnie. Czytnik i pętla z testami ok. 2 miesiące. Treść całej stomatologii 4–5 miesięcy, przedmiot po przedmiocie, równolegle z kodem.</p></div>
</div></div>''')

# ============================================================ 2 WIZJA
page(head('2 · Wizja i zasady produktu', 'Najlepsze narzędzie do nauki stomatologii w Polsce, ale proste w użyciu', 'Siedem zasad, które rozstrzygają każdy spór projektowy. Jeśli funkcja łamie którąś z nich, nie wchodzi.') + '''<div class="cols"><div>
<ol style="padding-left:0;list-style:none">
<li style="display:flex;margin-bottom:2.5mm"><span class="num">1</span><span><b>Najpierw szukaj, potem czytaj.</b> Wchodzisz, wpisujesz pytanie, w sekundę masz odpowiedź, link do sekcji i pytanie na sprawdzenie.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">2</span><span><b>Odpowiedź tylko z naszej treści.</b> Gdy czegoś nie ma, mówimy „brak w podręczniku” i zapisujemy zapytanie. Nigdy nie zmyślamy.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">3</span><span><b>Rozdział warstwowy.</b> Esencja na jeden ekran, pełna sekcja, pogłębienie. Ty wybierasz głębokość, nie autor.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">4</span><span><b>Pętla z testami w obie strony.</b> Błąd w pytaniu prowadzi do § X, a przeczytany § X wraca jako pytania do powtórki.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">5</span><span><b>Waga egzaminacyjna widoczna wszędzie.</b> Kropki wagi i liczba trafień CEM przy każdym rozdziale i haśle.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">6</span><span><b>Szybkość to cecha produktu.</b> Wyszukiwanie p95 poniżej 150 ms, rozdział poniżej 1,5 s na słabym telefonie.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">7</span><span><b>Jakość mierzona, nie deklarowana.</b> Bramka solvera dla każdego rozdziału, przypisy przy faktach, eksperyment A/B na efekt nauki.</span></li>
</ol>
<div class="gold"><p style="margin:0"><b>Cel:</b> student wchodzi z pytaniem „czym się różni X od Y”, po 30 sekundach rozumie, po 2 minutach odpowiedział na pytanie, a za 3 dni system sam mu je przypomni.</p></div>
</div><div>
<h2>Czym różnimy się od konkurencji</h2>''' + table(['', 'Typowa konkurencja (np. LEPoLEK)', 'Podręcznik Kurs na LDEK'], [
        ['Forma', 'PDF lub długa strona przepisana z książki', 'Sekcje z kotwicami, trzy głębokości, karta odpowiedzi'],
        ['Szukanie', 'Ctrl+F po tekście albo brak', 'Wyszukiwarka z literówkami, aliasami, „X czy Y”'],
        ['Ryciny', 'Przerysowany Netter z wypalonymi podpisami', 'Własne ryciny, etykiety jako warstwa, tryb testu'],
        ['Testy', 'Osobny moduł bez związku z tekstem', 'Pytanie po sekcji, link z błędu do §, FSRS'],
        ['Personalizacja', 'Brak', 'Mapa opanowania, słabe miejsca, plan dnia'],
        ['Zaufanie', 'Brak źródeł, brak dat', 'Przypis przy fakcie, wersja, dziennik zmian, zgłoś błąd'],
        ['Prawo autorskie', 'Ryzyko procesu za ryciny', 'Rejestr pochodzenia każdej ryciny'],
        ['Mobile', 'Responsywny PDF', 'Aplikacja webowa, offline, audio Esencji']], ['20%', '38%', '42%']) + '</div></div>')

# ============================================================ 3 ARCHITEKTURA TREŚCI
def lvl(n, t, d, w):
    return '<div style="display:flex;gap:3mm;align-items:center"><div style="width:%dmm;background:%s;color:%s;border-radius:3mm;padding:2.5mm 3.5mm"><b style="font-size:10pt">%s</b><span style="display:block;font-size:8.2pt;opacity:.85">%s</span></div><span style="font-size:8.6pt;color:#4A6E52;flex:1">%s</span></div>' % (w, ['#173A2A', '#2F5A33', '#4A6E52', '#E9A53A', '#F6E7C4'][n], '#EFE4C6' if n < 3 else '#173A2A', t[0], t[1], d)
hier = ''.join([lvl(0, ('Część', '10 części = działy LDEK'), 'Np. Chirurgia stomatologiczna · 25 pytań na egzaminie', 92), lvl(1, ('Rozdział', '~180, rozdział = temat z bazy'), 'Np. Znieczulenie miejscowe · Esencja + 6–10 sekcji', 82), lvl(2, ('Sekcja §', 'kotwica, postęp, mapa opanowania'), 'Np. § 3 Blokada IANB · 9 min · 41% opanowania', 72), lvl(3, ('Blok treści', '11 typów, patrz tabela'), 'Zapamiętaj, łańcuch, rycina, pytanie, algorytm…', 62), lvl(4, ('Hasło', '~2 500–3 000 w całości'), 'Karta odpowiedzi, aliasy, powiązania, pytania', 52)])
page(head('3 · Architektura treści', 'Pięć poziomów, jeden format źródłowy', 'Źródłem jest ZENIT-MD v2: Markdown z dyrektywami. Ten sam plik zasila czytnik w aplikacji, eksport PDF, wyszukiwarkę i walidator.') +
     '<div class="cols"><div style="display:flex;flex-direction:column;gap:2.5mm">%s<div class="gold" style="margin-top:2mm"><p style="margin:0"><b>Zasada łączenia:</b> sekcja ma listę pojęć (<code>concept_ids</code>), pojęcie ma pytania (<code>question_concepts</code>). Dzięki temu pytanie wie, w którym § jest wyjaśnione, bez ręcznego linkowania 13 tys. pytań.</p></div></div><div>%s</div></div>' % (hier, table(['Blok', 'Do czego', 'Dyrektywa'], [
        ['Zapamiętaj', 'Jedno zdanie, które musi zostać w głowie', '<code>[!ZAPAMIETAJ]</code>'], ['Łańcuch', 'Przyczyna → mechanizm → skutek, krok po kroku', '<code>[!LANCUCH]</code>'], ['Pułapka', 'Typowy dystraktor egzaminacyjny z linkiem do pytań', '<code>[!PULAPKA]</code>'],
        ['Wytłumacz prościej', 'Wersja „jak dla 6-latka” z fachowymi nazwami', '<code>:::wytlumacz</code>'], ['Rycina', 'Raster lub SVG z warstwą etykiet i trybem testu', '<code>::rycina{id}</code>'], ['Pytanie', 'Pytanie z bazy osadzone po sekcji', '<code>::pytanie{id}</code>'],
        ['Algorytm', 'Klikalne drzewo decyzji klinicznej', '<code>::algorytm{id}</code>'], ['Kalkulator', 'Dawki, wskaźniki, przeliczenia', '<code>::widget{typ}</code>'], ['Tabela różnicowania', 'X vs Y, cechy z flagą „pytają o to”', 'tabela + <code>roznicuj</code>'],
        ['Rozszerzenie / Aktualizacja', 'Treść dla poziomu Pogłębienie, nowości z literatury', '<code>[!POZA]</code>, pigułki'], ['Przypis', 'Strona podręcznika lub wytyczne przy fakcie', '<code>(s. N)</code>, <code>[B]</code>']], ['26%', '50%', '24%'])))

# ============================================================ 4 ZAKRES
page(head('4 · Zakres', 'Dziesięć części według rozkładu pytań LDEK', 'Rozkład 200 pytań wg rozporządzenia (Dz.U. 2021 poz. 828). Co najmniej 25 pytań dotyczy onkologii, rozproszonej po działach klinicznych.') +
     table(['Część', 'Pytań LDEK', 'Rozdziałów', 'Źródło treści', 'Stan', 'Kolejność'], [
         ['Stomatologia zachowawcza z endodoncją', '<b>46</b>', '~47', 'Wykłady Z1–Z5 i E1–E4, Jańczuk, Arabska', 'Treść jest, rycinom brakuje licencji', '1'],
         ['Stomatologia dziecięca', '<b>29</b>', '~19', 'Wykłady D1–D5, Olczak-Kowalczyk', 'Najwięcej własnych schematów (154)', '2'],
         ['Chirurgia stomatologiczna', '<b>25</b>', '~24', 'Wykłady C1–C8, Rahnama t. 1–3', 'Onkologia do rozbudowy', '3'],
         ['Protetyka stomatologiczna', '<b>25</b>', '~28', 'Wykłady P1–P6, Majewski', 'Cienkie: PRO-01/02/08/16/18', '4'],
         ['Periodontologia i błona śluzowa', '<b>20</b>', '~30', 'Wykłady PE1–PE3, BS1–BS3, Górska', '528 haseł na produkcji, do konsolidacji', 'pilotaż'],
         ['Ortodoncja', '<b>20</b>', '~12', 'Wykłady O1–O4, Karłowska', 'Źródła to skany, tekst jest', '5'],
         ['Medycyna ratunkowa', '<b>10</b>', '~6', 'Do napisania: wytyczne ERC 2025', 'Brak materiałów', '6'],
         ['Bioetyka i prawo medyczne', '<b>10</b>', '~5', 'Do napisania: ustawy, Kodeks Etyki Lekarskiej', 'Brak materiałów', '6'],
         ['Zdrowie publiczne', '<b>8</b>', '~4', 'Do napisania: GUS, NFZ, MZ, NIZP PZH', 'Jedno źródło z 2002 r.', '7'],
         ['Orzecznictwo lekarskie', '<b>7</b>', '~3', 'Do napisania: przepisy o orzekaniu', 'Jeden skan bez tekstu', '7']], ['27%', '9%', '9%', '27%', '20%', '8%']) +
     '<div class="cols3"><div class="card"><h2>Kolejność</h2><p>Najpierw to, co daje najwięcej pytań. Perio idzie pierwsze tylko jako pilotaż fabryki, bo hasła już są.</p></div><div class="card"><h2>Przedmioty spoza kursu</h2><p>Krótkie, a źródła są publiczne (akty prawne, wytyczne). Najtańsza część: ok. 2–3 tygodnie na cztery części, z przypisem do artykułu ustawy przy każdym fakcie.</p></div><div class="card"><h2>Onkologia</h2><p>Rozbudowa CHS-12 do pełnego rozdziału: leczenie skojarzone, mięsaki, chłoniaki, przygotowanie do radioterapii. Dodatkowo indeks „onkologia” przez wszystkie części.</p></div></div>')

# ============================================================ 5 MATERIAŁY
page(head('5 · Materiały z kursu', 'Treść kliniczna jest prawie kompletna', 'Audyt wszystkich plików part*.mjs (tylko odczyt, 15.11.2026). Slajd = slajd z treścią, bez okładek i planów.') +
     '<div class="cols"><div>' + table(['Przedmiot', 'Wykł.', 'Slajdy', 'Słowa slajd', 'Słowa notatki', 'Złota kropka', 'Z ryciną'], [
         ['Chirurgia', '8', '1 597', '99 452', '199 308', '356', '412'], ['Pedodoncja', '5', '900', '58 083', '133 686', '207', '272'], ['Protetyka', '6', '893', '54 758', '119 530', '190', '239'], ['Zachowawcza', '5', '674', '42 351', '84 033', '181', '176'],
         ['Ortodoncja', '4', '606', '38 196', '83 898', '124', '216'], ['Endodoncja', '4', '604', '36 535', '83 111', '139', '213'], ['Periodontologia', '3', '574', '35 417', '77 038', '112', '212'], ['Błona śluzowa', '3', '452', '26 183', '62 460', '99', '178'],
         ['<b>Razem</b>', '<b>38</b>', '<b>6 300</b>', '<b>390 975</b>', '<b>843 064</b>', '<b>1 408</b>', '<b>1 918</b>']]) +
     '<p style="margin-top:3mm"><b>Jakość surowca:</b> każdy slajd ma notatkę (mediana 130 słów) i pole <code>ref</code>, każda rycina ma podpis. 598 pigułek „Aktualizacja”, 179 „Rozszerzenie”. W plikach kursu nie ma żadnej pułapki z książek Górskiej. Typy slajdów: 836 rycin, 758 tabel, 371 łańcuchów, 212 algorytmów, a 1 494 slajdy to natywne schematy wektorowe.</p></div><div>'
     '<h2>Pokrycie 161 tematów klinicznych</h2><ul><li><b>156 pokrytych.</b> Wykłady idą rozdział po rozdziale za podręcznikami bazowymi, mapowanie temat → blok jest prawie 1:1.</li><li><b>Brak (1):</b> CHS-01, rys historyczny, pominięty celowo.</li><li><b>Częściowo (4):</b> CHS-12 onkologia (ok. 6 slajdów), PED-15 stany przednowotworowe u dzieci, ZAC-03 komputer w ergonomii, ZAC-01/02 płytko.</li><li><b>Cienkie (poniżej 20 slajdów na temat):</b> PRO-01/02/08/16/18, PER-13/14/15, CHS-16–18 i 21/22, SLU-12/13, END-09–11, END-15–24.</li></ul>'
     '<h2>Do zrobienia przy kompilacji</h2><ul><li>Notatki są 2,2 raza dłuższe niż slajdy i pisane do mówienia: agent przerabia je na prozę.</li><li>Dublowania między wykładami: MRONJ (C3, C5), SDF (D2, D3, Z5), IZW (C1, C2).</li><li>Otwarte decyzje z <code>DECYZJE_DO_PRZEJRZENIA.md</code>: tabela dawek C2 wg ChPL, weryfikacja ESE 2019 i ISOO-MASCC-ASCO 2024.</li><li>Ok. 40 pytań w bazie z kluczem sprzecznym z podręcznikiem: rozstrzygnąć przed startem, bo podręcznik z linkami do pytań pokaże te sprzeczności.</li><li>Pliki <code>part*.mjs</code> przenieść do repo (<code>content/&lt;przedmiot&gt;/wyklad/</code>), żeby były jednym źródłem dla pptx, PDF i aplikacji.</li></ul></div></div>')

# ============================================================ 6 ŹRÓDŁA
page(head('6 · Źródła, książki i licencje', 'Książek do weryfikacji faktów mamy dość. Brakuje aktów prawnych i wytycznych.') + '<div class="cols"><div>'
     '<h2>Podręczniki bazowe (Drive: „Kurs na LDEW / Książki”)</h2><p>Każdy z 8 przedmiotów klinicznych ma podręcznik bazowy pocięty na rozdziały, z tekstem w plikach <code>CZYSTY_TEKST.txt</code>. OCR Majewskiego ma błędy, ortodoncja to skany: liczby i cytaty sprawdzamy na obrazie strony. W książkach Górskiej są celowe pułapki i fikcyjni autorzy, więc cytujemy wyłącznie „Górska R. (red.)”.</p>'
     '<h2>Książki uzupełniające (17 pozycji)</h2><p>Hupp (chirurgia), Torabinejad i Cohen (endo), Proffit 7. wyd. i Graber 2017 (orto), Lindhe 7. wyd., Zarb, Rosenstiel, Okeson 2020, McDonald 2021, Sturdevant 7. wyd., Neville, Oral Radiology, Pocket Atlas of Oral Diseases, Netter Head &amp; Neck, Różyło (radiologia, z tekstem), Rahnama t. 1–3.</p>'
     '<ul><li><b>Do czego:</b> weryfikacja faktów, pigułki „Aktualizacja” z nowszych wydań, pogłębienie cienkich tematów (onkologia z Neville’a i Huppa, END-15–24 z Cohena), radiologia.</li><li><b>Do czego nie:</b> ryciny. Żadna rycina z tych książek nie trafia do produktu, także jako wzór dla AI.</li><li>Anglojęzyczne PDF-y nie mają warstwy tekstu, więc agenci weryfikujący muszą je OCR-ować. To spowalnia, ale nie blokuje.</li></ul></div><div>'
     '<h2>Czego brakuje</h2>' + table(['Obszar', 'Czego potrzeba', 'Dostęp'], [
         ['Ratunkowa', 'Wytyczne ERC 2025: BLS, ALS, anafilaksja, zestaw ratunkowy w gabinecie', 'publiczne'], ['Bioetyka i prawo', 'Ustawa o zawodach lekarza i lekarza dentysty, prawa pacjenta, Kodeks Etyki Lekarskiej, dokumentacja medyczna', 'publiczne'],
         ['Zdrowie publiczne', 'GUS, NFZ, MZ, NIZP PZH, epidemiologia próchnicy w Polsce', 'publiczne'], ['Orzecznictwo', 'Przepisy o orzekaniu, zwolnieniach, uszczerbku na zdrowiu', 'publiczne'],
         ['Wytyczne kliniczne', 'EFP S3 (perio), ESE (endo), IADT (urazy), zalecenia PTS', 'większość otwarta']], ['22%', '58%', '20%']) +
     '<h2 style="margin-top:3mm">Zasady licencyjne tekstu</h2><ul><li>Fakty nie są chronione, sformułowania tak. Tekst podręcznika jest nasz, nie parafraza zdanie po zdaniu.</li><li>Kurs już jest pisany własnymi słowami, więc podręcznik dziedziczy ten stan.</li><li>Część PDF-ów na Drive to kopie bez licencji. Do nauki i weryfikacji tak, do publikacji nic z nich nie przenosimy dosłownie.</li><li>Każdy fakt prawny ma przypis do konkretnego artykułu w aktualnym brzmieniu, z datą weryfikacji.</li></ul></div></div>')

# ============================================================ 7 ILUSTRACJE
page(head('7 · Ilustracje', 'GPT jako ilustrator, ale lege artis', 'Decyzja z 15.11.2026 po konsultacji z radczynią prawną Alicją Oleksy. To nie jest opinia prawna, tylko zapis przyjętych zasad.') + '<div class="cols"><div>'
     '<h2>Co wolno, a czego nie</h2><table class="tb"><tbody>'
     '<tr><td style="width:40%;background:#E4ECE5"><b>Wolno</b></td><td>Opisać modelowi, co ma narysować, według naszej style bible. Fakt anatomiczny nie jest chroniony (art. 1 ust. 2¹ ustawy o prawie autorskim).</td></tr>'
     '<tr><td style="background:#E4ECE5"><b>Wolno</b></td><td>Przerysować planszę z domeny publicznej: ilustrator nie żyje od ponad 70 lat. Np. Gray 1918 (H.V. Carter, zm. 1897).</td></tr>'
     '<tr><td style="background:#F6E7C4"><b>Uwaga</b></td><td>Sobotta: późniejsze wydania zawierają ryciny Ericha Lepiera (zm. 1974), chronione do 2044 r. Bierzemy tylko wydania oznaczone przez Wellcome Collection jako Public Domain Mark i sprawdzamy ilustratora każdej planszy.</td></tr>'
     '<tr><td style="background:#F3D9D2"><b>Nie wolno</b></td><td>Podawać modelowi ryciny ze współczesnego podręcznika (Netter, Neville, Lindhe, Rahnama…) jako wzoru. To opracowanie cudzego utworu, a zmiana kolorów i etykiet nie wystarcza.</td></tr>'
     '<tr><td style="background:#F3D9D2"><b>Nie wolno</b></td><td>Etykiety renderowane przez model. Modele robią błędy w tekście na obrazie.</td></tr></tbody></table>'
     '<div class="gold" style="margin-top:3mm"><p style="margin:0"><b>Ochrona naszych rycin.</b> Sam obraz z AI w Polsce co do zasady nie jest utworem. Chronimy całość: kompozycję, warstwę etykiet, tryby interaktywne, opis i znak wodny © Kurs na LDEK. Zakres ochrony do potwierdzenia z prawnikiem.</p></div>'
     '</div><div><h2>Pipeline jednej ryciny</h2>' +
     ''.join('<div style="display:flex;gap:3mm;margin-bottom:2mm"><span class="num">%d</span><div><b style="font-size:9.6pt">%s</b><p style="margin:0;font-size:8.8pt;color:#4A6E52">%s</p></div></div>' % (i + 1, a, b) for i, (a, b) in enumerate([
         ('Style bible', 'Paleta marki, grubość linii, cieniowanie, kadr, tło #F7F3E8, 5–10 zatwierdzonych obrazów wzorcowych.'), ('Karta ryciny', 'Cel dydaktyczny, lista struktur, proporcje, wejście: plansza z domeny publicznej albo opis.'),
         ('Generowanie przez API', 'GPT Image, wsadowo, ok. 5 prób na rycinę. Ok. $0,05–0,21 za obraz, ok. $400–1 600 za 1 500 rycin.'), ('Etykiety: Claude', 'Claude rozpoznaje struktury i proponuje pinezki (JSON). Człowiek poprawia je w Etykieciarce.'),
         ('Kontrola podobieństwa', 'Porównanie wzrokowe z 2–3 rycinami podręcznikowymi. Łudząco podobna kompozycja = przeprojektować.'), ('Akceptacja merytoryczna', 'Lekarz lub Ty zatwierdzacie strukturę po strukturze.'), ('Rejestr i znak wodny', 'Źródło, model, prompt, recenzent, data. Znak wodny w rogu ryciny.')])) +
     '<h2 style="margin-top:2mm">Raster czy wektor</h2><p><b>Obraz to raster</b> (WebP/AVIF 2×), bo GPT nie robi czystego wektora. <b>Etykiety, linie i punkty to warstwa SVG</b> nad obrazem: można je ukryć, przetłumaczyć, przeszukać i zamienić w test. <b>Schematy</b> (łańcuchy, osie, pomiary) to czysty wektor z kodu, bez AI.</p></div></div>')

# ============================================================ 8 PERIO
page(head('8 · Periodontologia i model haseł', 'Perio jest przeskalowane mniej więcej dwukrotnie', 'To nie zarzut wobec jakości: hasła są dobre i działają na produkcji. Problemem jest proporcja do wagi egzaminacyjnej.') + '<div class="cols"><div>'
     '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in [('528', 'opublikowanych haseł'), ('66%', 'bez trafień w CEM'), ('94', 'bez żadnego pytania'), ('123', 'hasła na 4 pytania (PER-06/11/12/14/15)'), ('~2×', 'atlas vs podręcznik Górskiej'), ('~20', 'kandydatów do scalenia')]) +
     '<h2>Formuła docelowej liczby haseł na temat</h2><div class="dark"><p style="margin:0;font-size:12pt;font-weight:800;font-family:monospace">B = max(6, max(round(0,6·N_CEM + 0,4·S), H_cem))</p><p style="margin:1.5mm 0 0;font-size:8.8pt">N_CEM: pytania CEM w temacie · S: strony rozdziału · H_cem: hasła, które już mają trafienia</p></div><p style="margin-top:2mm">Dla perio wychodzi ok. <b>245 haseł głównych</b>. Dla całej stomatologii ok. <b>2 500–3 000</b>, a nie 5 000+.</p></div><div>'
     '<h2>Plan konsolidacji (nic nie kasujemy)</h2><ol><li>245 haseł zostaje głównymi: wyszukiwarka, karta odpowiedzi, spis.</li><li>Ok. 20 duplikatów scalamy, stary adres przekierowuje (<code>replacementSlug</code> już działa).</li><li>Ok. 260 haseł przechodzi w podhasła (<code>parent_id</code>). Treść trafia jako akapit do hasła nadrzędnego albo do sekcji rozdziału. Aliasy zostają.</li><li>Hasła w <code>question_concepts</code> jako <code>transfer</code> zamiast <code>primary</code>, żeby nie zawyżały opanowania pojedynczego pytania.</li></ol>'
     '<h2>Nowy model dla pozostałych przedmiotów</h2>' + flow([('Rozdział', 'skompilowany z wykładu'), ('Waga', 'CEM + LDEK + strony'), ('Hasła', 'formuła B'), ('Karty', 'z Zapamiętaj i pułapek')]) +
     '<p style="margin-top:2.5mm">Odwracamy kolejność „najpierw 500 haseł, potem rozdział”. Rozdział jest podstawą, a liczba haseł wynika z wagi egzaminacyjnej, nie z tego, ile da się wyciągnąć z książki.</p></div></div>')

# ============================================================ 9 FABRYKA
page(head('9 · Fabryka treści', 'Rozdział po rozdziale: od slajdów do publikacji', 'Każdy rozdział przechodzi tę samą ścieżkę. Agenci robią pracę, bramki ją sprawdzają, Ty zatwierdzasz.') +
     flow([('1. Kompilator', '<code>part*.mjs</code> → ZENIT-MD v2: sekcje, callouty, ryciny, przypisy stron, kotwice'), ('2. Redaktor', 'Agent: notatki mówione → proza, usuwa dublowania, pilnuje słownika zakazanych słów'), ('3. Weryfikator', 'Agent: fakty z CZYSTY_TEKST i wytycznych, oznacza sprzeczności z kluczem pytań'), ('4. Bramki', 'Solver ≥ 85%, walidator techniczny, licencje rycin, stabilne kotwice'), ('5. Akceptacja', 'Ty lub recenzent dziedzinowy: zatwierdź, odeślij, pokaż różnice'), ('6. Publikacja', 'Hasła z formuły B, karty, wyszukiwarka, cache, dziennik zmian')]) +
     '<div class="cols3" style="margin-top:2mm"><div class="card"><h2>Bramka solvera</h2><p>Agent, który zna tylko ten rozdział, odpowiada na odłożone pytania CEM z tematu (nie widział ich przy pisaniu). Próg 85%. Poniżej rozdział wraca do redakcji z listą pytań, na które treść nie odpowiada.</p></div><div class="card"><h2>Walidator techniczny</h2><ul><li>każde <code>::pytanie</code> istnieje i jest aktywne</li><li>każda rycina ma status licencji</li><li>kotwice stabilne względem poprzedniej wersji</li><li>każde hasło tematu ma <code>sectionAnchor</code></li><li>zero zakazanych słów</li></ul></div><div class="card"><h2>Czas</h2><p>Kompilacja i agenci: kilka godzin maszynowo na rozdział. Twoja akceptacja: <b>45–90 min na rozdział</b>, czyli 140–270 h na całość. To główne wąskie gardło po stronie treści. Rekomendacja: recenzenci dziedzinowi przynajmniej dla chirurgii i pedodoncji.</p></div></div>'
     '<div class="cols"><div class="card"><h2>Zasady redakcyjne</h2><ul><li>Zdania krótkie, czasowniki w 2. osobie („celujesz”, „podajesz”), fachowe nazwy zawsze, z tłumaczeniem przy pierwszym użyciu.</li><li>Każda sekcja zaczyna się od Zapamiętaj, kończy pytaniem.</li><li>Łańcuchy przyczynowe zamiast list faktów tam, gdzie jest mechanizm.</li><li>Waga: złota kropka maks. 30% sekcji w rozdziale.</li></ul></div><div class="card"><h2>Jedno źródło prawdy</h2><p>Plik ZENIT-MD v2 w repo zasila aplikację, eksport PDF i generator pptx. CI liczy hash źródła i porównuje z <code>notes.source_hash</code>. Rozjazd jest widoczny przed wdrożeniem. Historia wersji żyje w git.</p></div></div>')

# ============================================================ 10 KATALOG
E = lambda n: '<span class="tag e%d">E%d</span>' % (n, n)
feat = [
    ('Szukanie', [('Wyszukiwarka natychmiastowa (Ctrl+K)', 'Literówki, aliasy, skróty (PD, BOP, IANB), odmiana', 'RPC: alias → prefiks → trigram → pełny tekst', 1), ('Karta odpowiedzi', 'Zdanie, punkty, łańcuch, prościej, sprawdź się, linki', 'card jsonb liczona w imporcie', 1), ('Porównania „X czy Y”', 'Tabela różnicowania z flagą „pytają o to”', 'concept_links.diff', 1),
                  ('Brak w podręczniku', 'Uczciwa odmowa + zapis zapytania', 'search_log, widok pustych zapytań', 1), ('Mapa stomatologii', '10 części z wagą LDEK i opanowaniem', 'wagi z rozporządzenia + user_concept_state', 2), ('Zapytaj podręcznik', 'Odpowiedź tylko z treści, z przypisami do §', 'pgvector + bramka 95% trafności przypisów', 4)]),
    ('Czytanie', [('Rozdział = temat, sekcje §', 'Kotwice, postęp per sekcja, czas czytania', 'notes(kind=chapter) + chapter_sections', 2), ('Suwak głębokości', 'Esencja · Rozdział · Pogłębienie', 'essence_md + bloki Rozszerzenie', 2), ('Wytłumacz prościej', 'Przy trudnym akapicie, napisane z góry', 'dyrektywa :::wytlumacz', 1),
                  ('Terminy → mini-karta', 'Najechanie: hasło albo lek; klik: panel boczny', 'kompilator linkuje haslo i farmakologię', 2), ('Waga i licznik CEM', 'Kropki wagi, „było na CEM ×n”', 'cem_hits, is_frequent', 1), ('Pułapki', 'Dystraktor z linkiem do pytań', '[!PULAPKA] + question_ids', 2),
                  ('Tryb skupienia i ciemny', 'Bez menu, akapit po akapicie', 'tylko klient', 2), ('Audio Esencji', 'Synteza mowy, kolejka, pytanie na końcu', 'TTS w buildzie, pliki w storage', 4), ('Offline', 'Pobrane części, synchronizacja po powrocie sieci', 'PWA + Service Worker', 4), ('Dziennik zmian', 'Co się zmieniło od ostatniej wizyty', 'wersje sekcji + content_hash', 3)]),
    ('Aktywna nauka', [('Pretest', '2 pytania przed lekturą (efekt pretestowania)', 'sesja chapter_pretest', 2), ('Pytanie po sekcji', 'Odpowiedź od razu trafia do FSRS i mapy', '::pytanie + learning_events', 2), ('Test zamykający', '3–5 pytań, aktualizacja mapy opanowania', 'sesja chapter_closing', 2), ('Zakreśl → fiszka', 'Zaznaczenie tekstu jednym kliknięciem w kartę', 'user_highlights + flashcards', 3), ('Notatki przy akapicie', 'Prywatne, synchronizowane', 'user_highlights.comment', 3)]),
    ('Ryciny i narzędzia', [('Rycina warstwowa', 'Z podpisami · Odkrywaj · Zakryj podpisy (test)', 'raster + warstwa SVG z pinezkami', 2), ('Łańcuch krok po kroku', 'Przyczyna → skutek, przycisk Dalej', '[!LANCUCH] → komponent', 2), ('Symulacja błędu', 'Np. tor igły: prawidłowo, za dotylnie, za nisko', '::widget z wariantami ryciny', 3), ('Algorytm kliniczny', 'Klikalne drzewo decyzji + widok całości', '::algorytm{id}, JSON drzewa', 3), ('Kalkulatory', 'Dawki maksymalne, wskaźniki, przeliczenia', '::widget{typ}, dane z ChPL', 3)]),
    ('Personalizacja', [('Mapa opanowania', 'Kolor sekcji = skuteczność w pytaniach', 'user_concept_state × chapter_sections', 2), ('Link z błędu do §', 'Wyjaśnienie UFO → właściwy akapit', 'question_concepts → chapter_sections', 1), ('Słabe miejsca w marginesie', 'Znacznik przy akapicie', 'mastery < 0,5', 3), ('Plan dnia z czytaniem', 'Czytaj · powtórki · pytania · sprawdź', 'buildDailyPlan + nowy rationale', 3), ('Test diagnostyczny i ścieżka', '40 pytań na start, kolejność działów', 'waga LDEK × luka', 4)]),
    ('Zaufanie i społeczność', [('Przypisy i wersja', 'Strona źródła, wytyczne, data recenzji', '(s. N), [B], status reviewed', 2), ('Zgłoś błąd', 'Z akapitu, z kategorią, do kolejki redakcji', 'tabela zgłoszeń + panel', 2), ('Udostępnij akapit', 'Stabilny link do §, podgląd bez konta', 'kotwice deterministyczne', 3)]),
    ('Redakcja i jakość', [('Fabryka rozdziałów', 'Kanban od szkicu do publikacji, bramki', 'status + skrypty podrecznik:*', 2), ('Etykieciarka', 'Pinezki od Claude, poprawa przeciąganiem', 'katalog rycin + JSON pinezek', 3), ('Jakość wyszukiwania', 'Puste zapytania, p95, trafienie top-1', 'search_log, golden set 100 zapytań', 2), ('Pomiar efektu', 'A/B: czytający vs kontrola', 'learning_experiment_*', 3)])]
def ftable(groups):
    rows = ''
    for g, items in groups:
        rows += '<tr><td colspan="4" style="background:#173A2A;color:#EFE4C6;font-weight:800;font-size:8.6pt;letter-spacing:.06em;text-transform:uppercase;padding:1.4mm 2.5mm">%s</td></tr>' % g
        rows += ''.join('<tr><td style="width:27%%"><b>%s</b></td><td style="width:36%%">%s</td><td style="width:29%%;color:#4A6E52">%s</td><td style="width:8%%">%s</td></tr>' % (a, b, c, E(e)) for a, b, c, e in items)
    return '<table class="tb"><thead><tr><th>Funkcja</th><th>Co robi</th><th>Na czym stoi</th><th>Etap</th></tr></thead><tbody>%s</tbody></table>' % rows
legend = '<p style="margin:0;font-size:8.6pt">%s wersja 1 (grudzień) · %s czytnik (styczeń) · %s pętla i narzędzia (luty–marzec) · %s asystent, audio, offline, diagnostyka (kwiecień)</p>' % (E(1), E(2), E(3), E(4))
page(head('10 · Katalog funkcji', 'Pełna wersja: wszystko wdrażamy, w czterech etapach (1/2)') + legend + '<div class="cols"><div>%s</div><div>%s</div></div>' % (ftable(feat[:2][:1]), ftable(feat[1:2])))
page(head('10 · Katalog funkcji', 'Pełna wersja: wszystko wdrażamy, w czterech etapach (2/2)') + legend + '<div class="cols"><div>%s</div><div>%s</div></div>' % (ftable(feat[2:4]), ftable(feat[4:])) + '<div class="red"><p style="margin:0"><b>Czego świadomie nie robimy:</b> czatbota odpowiadającego bez źródeł, gamifikacji na siłę (odznaki za czytanie), modeli 3D i wideo. Drogie, wolne, mały zysk egzaminacyjny. Wracamy do tematu po pomiarze efektu.</p></div>')

# ============================================================ 11 MAKIETY
MLIST_POS = len(pages)
page('')  # placeholder for divider

mock('M01', 'Start podręcznika: wyszukiwarka jako wejście', mocks.m_start(), [
    ('Co widać', ['Hasło przewodnie i 5 gotowych zapytań', 'Kontynuuj czytanie z postępem', 'Słabe miejsca i tematy najczęstsze na egzaminie']),
    ('Jak działa', ['Kursor od razu w polu szukania, Ctrl+K z każdego ekranu', 'Słabe miejsca liczone z user_concept_state', 'Liczniki ×n z cem_hits']),
    ('Dlaczego', ['Zasada 1: najpierw szukaj, potem czytaj', 'Zero kliknięć do odpowiedzi', 'Personalizacja od pierwszego ekranu'])])
mock('M02', 'Podpowiedzi na żywo i wykrywanie porównań', mocks.m_dropdown(), [
    ('Co widać', ['Wyniki w trakcie pisania, z typem: hasło, porównanie, kalkulator, pytania', 'Etykieta „Wykryto porównanie”', 'Czas odpowiedzi i skróty klawiszowe']),
    ('Jak działa', ['Parser intencji: lookup, compare, question', 'Jedno RPC: alias → prefiks → trigram → pełny tekst', 'Debounce 120 ms, anulowanie poprzedniego zapytania']),
    ('Budżet', ['p95 poniżej 150 ms po stronie serwera', 'Autoryzacja przez getClaims (bez round-tripu)', 'Karta przychodzi gotowa z RPC'])])
mock('M03', 'Karta odpowiedzi: hasło', mocks.m_card(), [
    ('Co widać', ['Jedno zdanie odpowiedzi w zielonym polu', 'Punkty, łańcuch przyczynowy, pytanie sprawdzające', 'Powiązane hasła, źródło, wersja recenzji']),
    ('Jak działa', ['Karta prekompilowana w imporcie (card jsonb)', 'Pytanie sprawdzające z pytania_glowne', 'Przyciski: § w rozdziale, sesja pytań, karty FSRS']),
    ('Zaufanie', ['Przypis do strony podręcznika', 'Data recenzji i numer wersji', 'Zgłoś błąd bezpośrednio z karty'])], h=900)
mock('M04', 'Wytłumacz prościej i natychmiastowa informacja zwrotna', mocks.m_card_simple(), [
    ('Co widać', ['Przełącznik Fachowo / Wytłumacz prościej', 'Wyjaśnienie obrazowe z zachowaniem fachowych nazw', 'Odpowiedź błędna z poprawną i uzasadnieniem']),
    ('Jak działa', ['Wersja prostsza napisana z góry i zrecenzowana', 'Nie generujemy jej na żywo', 'Błędna odpowiedź trafia do powtórek']),
    ('Dla kogo', ['Pierwsze zetknięcie z tematem', 'Osoby z ADHD: krótko, obrazowo, schematem', 'Powtórka przed egzaminem'])], h=900)
mock('M05', 'Porównanie „X czy Y”: tabela różnicowania', mocks.m_compare(), [
    ('Co widać', ['Jedno zdanie istoty różnicy', 'Tabela cech z flagą „pytają o to”', 'Filtr cech i pułapka egzaminacyjna']),
    ('Jak działa', ['Relacja roznicuj w concept_links z kolumną diff', 'Brak diff → zestawienie z punktów obu haseł', 'Kalkulator i § pod tabelą']),
    ('Zakres', ['456 relacji roznicuj już w perio', 'Docelowo każde częste porównanie z CEM', 'Puste porównania trafiają do kolejki redakcji'])], h=860)
mock('M06', 'Brak w podręczniku: uczciwa odpowiedź', mocks.m_brak(), [
    ('Co widać', ['Jasny komunikat, że tego nie ma', 'Najbliższe tematy w treści', 'Bez zmyślonej odpowiedzi']),
    ('Jak działa', ['Zapytanie trafia do search_log', 'Powtarzające się puste zapytania → nowe hasło lub alias', 'Raport tygodniowy w panelu redakcji']),
    ('Dlaczego', ['Zasada 2: tylko nasza treść', 'Użytkownicy sami pokazują luki', 'Zaufanie ważniejsze niż „zawsze coś odpowiedzieć”'])], h=640)
mock('M07', 'Mapa całej stomatologii', mocks.m_mapa(), [
    ('Co widać', ['10 części z liczbą pytań LDEK i rozdziałów', 'Opanowanie każdej części', 'Rekomendacja: od czego zacząć dziś']),
    ('Jak działa', ['Waga z rozporządzenia, opanowanie z pytań', 'Rekomendacja = waga × luka', 'Klik otwiera spis części']),
    ('Dlaczego', ['„Cała stomatologia w jednym miejscu” jako ekran', 'Widać, gdzie są punkty do zdobycia', 'Motywuje, bo pokazuje postęp'])])
mock('M08', 'Spis treści części i mapa opanowania', mocks.m_spis(), [
    ('Co widać', ['Rozdziały z kropkami wagi', 'Pasek złożony z sekcji, kolor = skuteczność', 'Filtry: wszystkie, najczęstsze, moje słabe']),
    ('Jak działa', ['user_concept_state × chapter_sections.concept_ids', 'Szary = nie czytane, czerwony < 50%, złoty < 70%', 'Najechanie na segment pokazuje §']),
    ('Decyzje', ['Rozdział = temat z bazy (1:1)', 'Kolejność wg programu, nie wg wagi', 'Waga widoczna, ale nie zmienia układu'])], h=820)
mock('M09', 'Rozdział w trybie Esencja', mocks.m_esencja(), [
    ('Co widać', ['Suwak głębokości na Esencji', 'Zapamiętaj, 5 punktów, rycina', 'Spis rozdziału z kolorami opanowania']),
    ('Jak działa', ['essence_md generowany z calloutów Zapamiętaj', 'Ta sama rycina co w pełnej sekcji', 'Przycisk rozwinięcia bez przeładowania']),
    ('Kiedy', ['Powtórka tydzień przed egzaminem', 'Szybkie przypomnienie przed zajęciami', 'Wersja do słuchania (M24)'])], h=900)
mock('M10', 'Rozdział: pretest, terminy, zakreślenia', mocks.m_rozdzial(), [
    ('Co widać', ['2 pytania na rozgrzewkę przed lekturą', 'Podkreślone terminy z bazy haseł', 'Zakreślony akapit i fiszka w panelu']),
    ('Jak działa', ['Pretest jako sesja chapter_pretest, nie liczy się do statystyk', 'Terminy linkuje kompilator', 'user_highlights + flashcards']),
    ('Nauka', ['Efekt pretestowania (g ≈ 0,54)', 'Hasło otwiera się obok, bez gubienia wątku', 'Zakreślenie zamienia się w powtórkę FSRS'])], h=900)
mock('M11', 'Rycina interaktywna w trzech trybach', mocks.m_figure_modes(), [
    ('Co widać', ['Z podpisami: czytanie jak w książce', 'Odkrywaj: klik → nazwa i opis', 'Zakryj podpisy: test „wskaż strukturę”']),
    ('Jak działa', ['Obraz raster + warstwa SVG z pinezkami', 'Pinezki proponuje Claude, poprawia człowiek', 'Pomyłki w teście trafiają do powtórek']),
    ('Prawo', ['Rycina własna, znak wodny w rogu', 'Rejestr pochodzenia w bazie', 'Etykiety nigdy nie są częścią obrazu'])], h=720)
mock('M12', 'Symulacja błędu: tor igły i łańcuch skutków', mocks.m_needle(), [
    ('Co widać', ['Przełącznik: prawidłowo, za dotylnie, za nisko', 'Rycina pokazuje skutek wariantu', 'Łańcuch krok po kroku']),
    ('Jak działa', ['::widget z wariantami nakładek na rycinę', 'Wariant „za dotylnie” otwiera łańcuch', 'Przycisk Dalej odsłania kolejny krok']),
    ('Nauka', ['Mechanizm zamiast pojedynczego faktu', 'Odpowiada na pytania „dlaczego”', 'Ten sam wzorzec dla innych technik'])], h=700)
mock('M13', 'Klikalny algorytm kliniczny', mocks.m_algo(), [
    ('Co widać', ['Pytanie, odpowiedzi, ścieżka wyboru', 'Wynik z uzasadnieniem mechanizmu', 'Całe drzewo obok']),
    ('Jak działa', ['::algorytm{id}, drzewo w JSON w repo', 'Ścieżka zapisuje się jako zdarzenie nauki', 'Każdy liść ma link do §']),
    ('Źródło', ['212 slajdów typu algorytm w kursie', 'Kompilator zamienia je w drzewa', 'Mini-OSCE w tekście'])], h=640)
mock('M14', 'Kalkulator dawki maksymalnej', mocks.m_calc(), [
    ('Co widać', ['Wybór preparatu, suwak masy ciała', 'Dawka maks., liczba ampułek, wzór', 'Ostrzeżenie dla dziecka poniżej 4 lat']),
    ('Jak działa', ['Dane z ChPL z datą weryfikacji', 'mg/kg × masa, limit, mg w ampułce', 'Zadania rachunkowe do ćwiczeń']),
    ('Bezpieczeństwo', ['Narzędzie do nauki, nie do dawkowania', 'Wartości recenzowane przy każdej zmianie ChPL', 'Rozbieżność tabeli C2 do rozstrzygnięcia'])], h=640)
mock('M15', 'Pytanie po sekcji zamyka pętlę', mocks.m_inline_q(), [
    ('Co widać', ['Pytanie w stylu CEM po sekcji', 'Wyjaśnienie odpowiedzi', 'Cztery skutki odpowiedzi w systemie']),
    ('Jak działa', ['::pytanie{id} z bazy', 'learning_events + FSRS + user_concept_state', 'Plan dnia bierze to pod uwagę']),
    ('Nauka', ['Testowanie zamiast ponownego czytania', 'Natychmiastowa informacja zwrotna', 'Powtórka w optymalnym momencie'])], h=640)
mock('M16', 'Test zamykający i aktualizacja mapy', mocks.m_closing(), [
    ('Co widać', ['Wynik testu po sekcji', 'Mapa przed i po', 'Następny krok: najsłabsze miejsce']),
    ('Jak działa', ['Sesja chapter_closing', 'closing_score w note_progress', 'Rekomendacja z mapy opanowania']),
    ('Motywacja', ['Widać postęp w liczbach', 'Porównanie z pretestem', 'Jasna, krótka kolejna czynność'])], h=600)
mock('M17', 'Terminy w tekście: mini-karta hasła i leku', mocks.m_popover(), [
    ('Co widać', ['Najechanie na termin pokazuje kartę hasła', 'Lek pokazuje kartę z farmakologii', 'Link do hasła i kalkulatora']),
    ('Jak działa', ['Kompilator linkuje terminy z aliasów', 'Leki z modułu farmakologii (drugs)', 'Klik otwiera panel boczny']),
    ('Dlaczego', ['Czytasz bez gubienia wątku', 'Jedna baza wiedzy, nie trzy moduły', 'Działa też w wyjaśnieniach UFO'])], h=640)
mock('M18', 'Zaznaczenie tekstu: zakreśl, fiszka, udostępnij, zgłoś', mocks.m_share(), [
    ('Co widać', ['Pasek akcji nad zaznaczeniem', 'Stabilny link do akapitu', 'Formularz zgłoszenia błędu z kategorią']),
    ('Jak działa', ['user_highlights (RLS: tylko własne)', 'Kotwice deterministyczne między wersjami', 'Zgłoszenie trafia do kolejki redakcji']),
    ('Zysk', ['Tekst staje się materiałem do powtórek', 'Studenci polecają podręcznik linkiem', 'Błędy łapią użytkownicy'])], h=600)
mock('M19', 'Zapytaj podręcznik: odpowiedź z przypisami', mocks.m_ask(), [
    ('Co widać', ['Pytanie własnymi słowami', 'Odpowiedź z przypisami [1], [2] do §', 'Odmowa przy pytaniu spoza treści']),
    ('Jak działa', ['Wyszukiwanie hybrydowe: słowa + wektory (pgvector)', 'Model dostaje tylko znalezione fragmenty', 'Każde zdanie musi mieć źródło']),
    ('Bramka', ['200 pytań kontrolnych przed startem', 'Trafność przypisów ≥ 95%', 'Etap E4, po zebraniu danych z search_log'])], h=680)
mock('M20', 'Pętla z testami: z błędu prosto do akapitu', mocks.m_ufo(), [
    ('Co widać', ['Błędna odpowiedź w sesji', 'Wyjaśnienie z kartą „Doczytaj w podręczniku”', 'Hasła powiązane z pytaniem']),
    ('Jak działa', ['question_concepts → chapter_sections', 'Bez ręcznego linkowania 13 tys. pytań', 'Dodaj do planu na jutro']),
    ('Stan', ['Chipy haseł w UFO już działają na produkcji', 'Link do § dochodzi w etapie E3', 'Kotwice stabilne między wersjami'])], url='kursnaldek.pl/sesja', h=640)
mock('M21', 'Plan dnia z czytaniem', mocks.m_plan(), [
    ('Co widać', ['Czytaj · powtórki · pytania · sprawdź', 'Uzasadnienie planu', 'Prognoza gotowości do LDEK']),
    ('Jak działa', ['buildDailyPlan z nowym typem „przeczytaj § X”', 'Waga LDEK × luka × czas od ostatniej nauki', 'Esencja zamiast pełnej sekcji, gdy opanowanie > 60%']),
    ('Dla kogo', ['„Nie wiem, od czego zacząć” znika', 'Plan na 30–60 min dziennie', 'Przelicza się po każdej sesji'])], url='kursnaldek.pl/pulpit', h=640)
mock('M22', 'Test diagnostyczny i ścieżka do egzaminu', mocks.m_diag(), [
    ('Co widać', ['Wynik 40 pytań w podziale na działy', 'Ścieżka: kolejność działów z czasem', 'Uzasadnienie kolejności']),
    ('Jak działa', ['Pytania dobrane proporcjonalnie do wag LDEK', 'Priorytet = waga × luka', 'Przeliczanie co tydzień']),
    ('Moment', ['Pierwsze uruchomienie aplikacji', 'Powtarzalny co miesiąc', 'Etap E4'])], url='kursnaldek.pl/start', h=660)
mock('M23', 'Tryb skupienia', mocks.m_focus(), [
    ('Co widać', ['Bez menu i paneli', 'Bieżący akapit wyraźny, następny przygaszony', 'Szerszy, czytelniejszy tekst']),
    ('Jak działa', ['Tylko klient, bez zapytań do serwera', 'Postęp liczony jak zwykle', 'Esc wraca do widoku pełnego']),
    ('Dla kogo', ['Długie czytanie', 'Osoby z ADHD', 'Ekrany laptopów'])], h=720)
mock('M24', 'Podręcznik do słuchania', mocks.m_audio(), [
    ('Co widać', ['Odtwarzacz Esencji', 'Kolejka z Esencjami i fiszkami głosowymi', 'Pytanie na końcu nagrania']),
    ('Jak działa', ['Synteza mowy w buildzie z essence_md', 'Pliki w storage, cache offline', 'Prędkość 0,75–2×']),
    ('Kiedy', ['Dojazd, rower, siłownia', 'Powtórka bez ekranu', 'Etap E4'])], h=560)
mock('M25', 'Offline i dziennik zmian', mocks.m_offline(), [
    ('Co widać', ['Pobrane części i ich rozmiar', 'Synchronizacja aktualizacji', 'Co się zmieniło od ostatniej wizyty']),
    ('Jak działa', ['PWA, Service Worker, IndexedDB', 'Odpowiedzi offline wysyłane po powrocie sieci', 'Zmiany z content_hash sekcji']),
    ('Zaufanie', ['Widać, że treść żyje', 'Poprawki po zgłoszeniach z podziękowaniem', 'Nic nie znika bez śladu'])], h=600)
mock('M26', 'Tryb ciemny', mocks.m_dark(), [
    ('Co widać', ['Ten sam rozdział w palecie ciemnej', 'Kontrast zgodny z WCAG AA', 'Ryciny na jasnym tle dla czytelności']),
    ('Jak działa', ['Tokeny kolorów z rebrandu (jasny i ciemny)', 'Przełącznik w profilu i auto z systemu', 'Bez osobnych grafik']),
    ('Dla kogo', ['Nauka wieczorem', 'Długie sesje', 'Oszczędność baterii OLED'])], h=900)

theme_mob = [(mocks.mob_search(), 'Szukaj na telefonie', 'Wyszukiwarka i karta odpowiedzi w jednym ekranie, pytanie sprawdzające pod kciukiem.'), (mocks.mob_reader(), 'Rozdział na telefonie', 'Suwak głębokości, rycina na całą szerokość, hasło wysuwa się od dołu.'),
             (mocks.mob_quiz(), 'Test na rycinie', 'Zakryj podpisy na telefonie: tapnij strukturę, pomyłka pokazuje, co kliknąłeś.'), (mocks.mob_audio(), 'Słuchanie', 'Esencja do słuchania z pytaniem głosowym na końcu.')]
phones('M27', 'Telefon: szukanie, czytanie, ryciny, audio', theme_mob, 'Większość nauki do LDEK dzieje się na telefonie. Każda funkcja ma wersję mobilną, nie tylko responsywną.')

mock('M28', 'Panel redakcji: fabryka rozdziałów', mocks.m_admin_pipeline(), [
    ('Co widać', ['Kanban: szkic → redakcja → weryfikacja → solver → akceptacja → publikacja', 'Czerwone karty: bramka nie przeszła', 'Szczegóły rozdziału do akceptacji']),
    ('Jak działa', ['Skrypty podrecznik:compile, check, import, publish', 'Bramka solvera ≥ 85%, licencje rycin, kotwice, słownik', 'Zatwierdź publikuje i odświeża cache']),
    ('Twoja rola', ['45–90 min na rozdział', 'Pokaż różnice między wersjami', 'Odeślij z komentarzem'])], url='kursnaldek.pl/admin/podrecznik', h=640)
mock('M29', 'Panel redakcji: Etykieciarka i jakość wyszukiwania', mocks.m_admin_label(), [
    ('Co widać', ['Pinezki zaproponowane przez Claude', 'Lista struktur ze statusem', 'Rejestr pochodzenia ryciny']),
    ('Jak działa', ['Claude ogląda obraz i proponuje współrzędne', 'Człowiek przeciąga i zatwierdza', 'Rejestr: wejście, model, podobieństwo, recenzja']),
    ('Prawo', ['Dowód wkładu człowieka', 'Kontrola podobieństwa przed publikacją', 'Znak wodny i licencja w katalogu'])], url='kursnaldek.pl/admin/ryciny', h=700)
mock('M30', 'Panel redakcji: jakość wyszukiwania', mocks.m_admin_search(), [
    ('Co widać', ['p95, trafienie top-1, odsetek pustych wyników', 'Zapytania bez dobrej odpowiedzi', 'Akcja dla każdego zapytania']),
    ('Jak działa', ['search_log z retencją 90 dni', 'Golden set 100 zapytań w CI, próg 90% top-1', 'Alias dodany tu trafia do content/']),
    ('Pętla', ['Użytkownicy pokazują luki', 'Redakcja dopisuje w tydzień', 'Wyszukiwarka z czasem coraz lepsza'])], url='kursnaldek.pl/admin/wyszukiwanie', h=600)

# divider with list
ml = ''.join('<div style="display:flex;gap:3mm;padding:1.3mm 0;border-bottom:1px solid #CFDBD1;font-size:9.2pt"><b style="color:#E9A53A;width:10mm">%s</b><span>%s</span></div>' % m for m in MOCKS)
half = (len(MOCKS) + 1) // 2
pages[MLIST_POS] = ('<section class="page">' + head('11 · Makiety', 'Pełna wersja na przykładzie chirurgii', 'Temat przykładowy: blokada nerwu zębodołowego dolnego. Kolory i typografia z rebrandu. Treść merytoryczna przykładowa; dawki do weryfikacji wg ChPL. Prototyp klikalny: kanwa „Podręcznik Kurs na LDEK — makiety”.') +
                    '<div class="cols"><div>%s</div><div>%s</div></div><div class="foot"><span>%s</span><span>{PN}</span></div></section>' % (''.join(ml.split('</div>')[i] + '</div>' for i in range(half)), ''.join(ml.split('</div>')[i] + '</div>' for i in range(half, len(MOCKS))), TITLE))

# ============================================================ 12 JAK DZIAŁA
loop = flow([('Pytanie', 'Szukasz albo trafiasz z sesji'), ('Karta / §', 'Odpowiedź, prościej, rycina'), ('Sprawdź się', 'Pytanie po sekcji'), ('FSRS i mapa', 'Powtórka, opanowanie'), ('Plan dnia', 'Co czytać i ćwiczyć jutro')])
casc = flow([('Parser intencji', 'lookup · compare · question, zdjęcie fraz „co to jest”'), ('1. Alias / nazwa', 'aliases @> ARRAY[q] · score 100'), ('2. Prefiks', 'text_pattern_ops · score 80'), ('3. Trigram', 'word_similarity · 60×sim'), ('4. Pełny tekst', 'search_tsv + rdzenie · 40×rank'), ('Ranking', '+ częstość, ln(CEM), słabe miejsce')])
page(head('12 · Jak to działa', 'Trzy przepływy, które spinają moduł') + '<h2>Pętla nauki</h2>' + loop +
     '<p style="margin-top:1.5mm">Każde przejście zapisuje zdarzenie w <code>learning_events</code>. Mapa opanowania i plan dnia czytają te same dane co sesje pytań, więc podręcznik i testy nigdy się nie rozjeżdżają.</p><h2>Wyszukiwarka: kaskada w jednym zapytaniu</h2>' + casc +
     '<div class="cols" style="margin-top:2mm"><div class="card"><h2>Porównanie „X czy Y”</h2><p>Parser rozpoznaje „czy”, „vs”, „różnica między”, „czym różni się X od Y”. Dwa wyszukiwania (po jednym na stronę) idą równolegle, potem relacja <code>roznicuj</code> z gotową tabelą <code>diff</code>. Brak tabeli: zestawienie punktów obu haseł z etykietą „cechy z haseł”.</p></div><div class="card"><h2>Pytanie w sesji → akapit</h2><p><code>question_concepts</code> łączy pytanie z pojęciami, a <code>chapter_sections.concept_ids</code> pojęcia z sekcjami. Jedno złączenie daje link „Doczytaj w § 3” pod wyjaśnieniem UFO. Zmiana kotwicy w nowej wersji rozdziału jest blokowana przez walidator albo daje przekierowanie.</p></div></div>')

# ============================================================ 13 BACKEND
page(head('13 · Backend i struktura kodu', 'Nie budujemy drugiego systemu treści', 'Większość fundamentów działa na produkcji: hasła z RPC search_entries (25 ms), importer z dry-run, czytnik notatek z postępem per sekcja, chipy haseł w UFO, paleta Ctrl+K.') + '<div class="cols"><div>' +
     table(['Tabela', 'Zmiana', 'Po co'], [
         ['<code>notes</code>', 'kind, topic_id, format, essence_md, status, source_hash', 'Rozdział 1:1 z tematem, Esencja, rozjazd ze źródłem'],
         ['<code>chapter_sections</code> (nowa)', 'note_id, anchor, ord, title, strony, concept_ids[]', 'Most pytanie → pojęcie → §'],
         ['<code>concept_entries</code>', 'card jsonb, search_text, question_count, card_count', 'Karta liczona w imporcie'],
         ['<code>concept_links</code>', 'diff jsonb', 'Tabele różnicowania'],
         ['<code>concepts</code>', 'search_tsv (generowany), indeks prefiksowy', 'Pełny tekst z rdzeniami (brak polskiego FTS)'],
         ['<code>user_highlights</code> (nowa)', 'zakres, cytat, komentarz, RLS własne', 'Zakreślenia, notatki, fiszki'],
         ['<code>search_log</code> (nowa)', 'zapytanie, intencja, wynik, czas, klik', 'Puste zapytania, p95'],
         ['<code>concept_embeddings</code> (E4)', 'vector(1024), HNSW', 'Zapytaj podręcznik (pgvector)'],
         ['<code>figures</code> (nowa)', 'plik, pinezki JSON, licencja, rejestr, recenzent', 'Ryciny warstwowe i rejestr pochodzenia']], ['27%', '40%', '33%']) +
     '<p style="margin-top:2mm"><b>pgvector, nie Pinecone:</b> jest w projekcie, skala poniżej 20 tys. wektorów, filtr przedmiotu i ranking osobisty w tym samym SQL. Pretest i test zamykający bez nowych tabel: sesje z nowymi typami zdarzeń.</p></div><div>'
     '<h2>Struktura kodu</h2><pre style="margin:0;background:#173A2A;color:#EFE4C6;border-radius:3mm;padding:3mm 4mm;font-size:7.8pt;line-height:1.45">features/podrecznik/\n  lib/         parseQuery, rankHints, answerCard, sectionHref\n  server/      searchCore, loadAnswerCard, loadChapter,\n               loadChapterSections, loadWeakSpots, logSearch\n  api/         saveHighlight, saveSectionProgress, recordSearchClick\n  components/  SearchBox, AnswerCard, CompareTable, ChapterReader,\n               DepthSlider, LayeredFigure, ChainStepper, AlgorithmTree,\n               DoseCalculator, InlineQuestion, HighlightLayer\n  hooks/       useSearch, useSectionObserver\nfeatures/shared/concepts/   wspólne mapery haseł\nfeatures/shared/zenit/      renderer + dyrektywy ZENIT-MD v2\nscripts/podrecznik/         compile, check, import, publish\ncontent/&lt;przedmiot&gt;/wyklad/ part*.mjs (jedno źródło)</pre>'
     '<h2 style="margin-top:2mm">Trasy</h2><ul><li><code>/przedmioty/[id]/podrecznik</code>: wyszukiwarka i spis</li><li><code>/podrecznik/szukaj?q=</code>: karta odpowiedzi, linkowalna</li><li><code>/podrecznik/[topicId]#sekcja</code>: rozdział</li><li><code>/api/podrecznik/szukaj</code>: Route Handler GET dla podpowiedzi</li></ul>'
     '<p>Każdy plik do 150 linii, ESLint pilnuje granic między feature’ami. Strona to komponent serwerowy, treść w cache z tagiem hasha, warstwa osobista strumieniowana osobno. Next 16: przejście na <code>"use cache"</code> dopiero po lekturze dokumentacji z <code>node_modules</code>.</p></div></div>')

# ============================================================ 14 WYDAJNOŚĆ
page(head('14 · Wydajność, niezawodność, jakość', 'Liczby, które mierzymy od pierwszego dnia') + '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in [('< 150 ms', 'wyszukiwanie p95, serwer'), ('< 250 ms', 'pierwszy wynik w UI'), ('< 1,5 s', 'LCP rozdziału na słabym telefonie'), ('≤ 90 kB', 'JS strony rozdziału (gzip)'), ('≥ 90%', 'trafienie top-1 na golden set')]) +
     '<div class="cols3"><div class="card"><h2>Budżet zapytania</h2><ul><li>autoryzacja getClaims (lokalny JWT): do 10 ms</li><li>zakres przedmiotów z cache: do 5 ms</li><li>RPC wyszukiwania: ok. 30 ms</li><li>karta gotowa w wyniku RPC</li><li>liczniki jako kolumny, nie 4 osobne zapytania</li></ul></div><div class="card"><h2>Testy</h2><ul><li>node:test: parser, ranking, kompilator (snapshot kotwic), walidator, karta</li><li>golden set 100 zapytań na stagingu</li><li>Playwright desktop i mobile + axe (dostępność)</li><li>Lighthouse CI dla rozdziału</li></ul></div><div class="card"><h2>Wdrażanie</h2><ul><li>flaga podrecznik_v1 w learning_experiment_configs</li><li>admini → 10% → 50% → 100%</li><li>guardraile: p95, puste wyniki, błędy 5xx</li><li>eksperyment efektu: trafność na pojęciach po lekturze vs kontrola</li></ul></div></div>'
     '<div class="cols"><div class="red"><h2>Długi do spłaty przed startem</h2><ol style="margin:0"><li>Edytor pytań kasuje powiązania haseł (adminActions.ts:350–379).</li><li>record_concept_attempt nie sprawdza is_active.</li><li>Hasła jako primary zamiast transfer (480 wierszy).</li><li>force-dynamic i sekwencja zapytań o dostęp na stronach przedmiotu.</li><li>Staging z MIGRATIONS_FAILED.</li></ol></div><div class="gold"><h2>Niezawodność treści</h2><ul style="margin:0"><li>Upsert tylko przy zmianie hasha, bez DELETE.</li><li>Kotwice stabilne, raport zmian kotwic w CI.</li><li>Odczyt treści tylko przez service role po sprawdzeniu dostępu.</li><li>Historia wersji w git, dziennik zmian dla użytkownika.</li></ul></div></div>')

# ============================================================ 15 PLAN
weeks = ['16.11', '23.11', '30.11', '7.12', '14.12', '21.12', '4.01', '11.01', '18.01', '25.01', '1.02', 'luty', 'marzec', 'kwiecień']
def gantt(rows):
    n = len(weeks)
    head_ = '<div style="display:grid;grid-template-columns:52mm repeat(%d,1fr);gap:0;font-size:7.6pt;color:#4A6E52;font-weight:700"><span></span>%s</div>' % (n, ''.join('<span style="border-left:1px solid #CFDBD1;padding-left:1mm">%s</span>' % w for w in weeks))
    body = ''
    for track, items in rows:
        body += '<div style="font-size:8pt;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#4A6E52;margin-top:1.5mm">%s</div>' % track
        for name, a, b, col in items:
            body += '<div style="display:grid;grid-template-columns:52mm repeat(%d,1fr);align-items:center;height:6.2mm"><span style="font-size:8.4pt;padding-right:2mm">%s</span>%s<span style="grid-column:%d / %d;height:4.4mm;border-radius:2mm;background:%s"></span></div>' % (n, name, '', a + 2, b + 2, col)
    return head_ + body
G = gantt([('Kod', [('Etap 0: naprawy, granice modułów', 0, 1, '#173A2A'), ('E1: wyszukiwarka, karta, porównania', 1, 4, '#2F5A33'), ('E2: kompilator, czytnik, mapa, pretest', 4, 9, '#4A6E52'), ('E3: pętla UFO → §, plan dnia, narzędzia', 9, 12, '#E9A53A'), ('E4: Zapytaj, audio, offline, diagnostyka', 12, 14, '#F6E7C4')]),
           ('Treść', [('Konsolidacja perio, golden set zapytań', 1, 3, '#2F5A33'), ('Zachowawcza + endo, dziecięca', 3, 9, '#4A6E52'), ('Chirurgia z onkologią, protetyka', 6, 12, '#4A6E52'), ('Orto, perio, błona śluzowa', 10, 13, '#4A6E52'), ('4 przedmioty spoza kursu', 9, 12, '#E9A53A')]),
           ('Ryciny', [('Style bible, prawnik, pilotaż 20 rycin', 0, 3, '#E9A53A'), ('Etykieciarka i produkcja wsadowa', 3, 14, '#F6E7C4')]),
           ('Jakość', [('Recenzja rozdziałów, bramki solvera', 3, 14, '#CFDBD1'), ('Rollout 10% → 100%, eksperyment efektu', 4, 14, '#CFDBD1')])])
page(head('15 · Plan wdrożenia', 'Cztery etapy, trzy tory równolegle', 'Szacunek. Sesja zimowa LDEK 2027 (początek lutego): przed nią gotowe wyszukiwanie, czytnik i rozdziały z największą wagą.') + G +
     '<div class="cols3" style="margin-top:2mm"><div class="card"><h2>Kroki w Cursorze (E1)</h2><ol><li>Naprawa edytora pytań (0,5 d)</li><li>is_active, primary vs transfer (0,5 d)</li><li>Granice modułów, ESLint (1 d)</li><li>Migracja wyszukiwania + RPC (1,5 d)</li><li>Importer haseł v2 (2 d)</li><li>Parser i ranking + golden set (1,5 d)</li><li>Route Handler, logi (1,5 d)</li><li>UI: SearchBox, AnswerCard, CompareTable (3 d)</li><li>Testy i rollout 10% (1,5 d)</li></ol></div><div class="card"><h2>E2–E3</h2><ul><li>Kompilator part*.mjs → ZENIT-MD v2 i dyrektywy (4 d)</li><li>Walidator, import i publikacja rozdziałów (2,5 d)</li><li>Czytnik: sekcje, Esencja, zakreślenia, pretest (4 d)</li><li>Rycina warstwowa, łańcuch, algorytm, kalkulator (5 d)</li><li>Pętla UFO → §, plan dnia, słabe miejsca (3 d)</li><li>Panel redakcji, Etykieciarka (4 d)</li><li>Pomiar efektu (1,5 d)</li></ul></div><div class="card"><h2>E4</h2><ul><li>pgvector, embeddingi, Zapytaj podręcznik z bramką (5 d)</li><li>Audio Esencji, kolejka, TTS w buildzie (3 d)</li><li>PWA offline, synchronizacja (4 d)</li><li>Test diagnostyczny i ścieżka (3 d)</li><li>Mobile: dopracowanie (3 d)</li></ul><p style="margin-top:2mm"><b>Razem kod:</b> ok. 13 d (E1) + ok. 24 d (E2–E3) + ok. 18 d (E4).</p></div></div>')

# ============================================================ 16 KOSZTY RYZYKA DECYZJE
page(head('16 · Koszty, ryzyka i decyzje', 'Co nas to kosztuje i co może pójść źle') + '<div class="cols"><div>' +
     table(['Pozycja', 'Szacunek', 'Uwagi'], [['Generowanie rycin (API)', '$400–1 600', '1 500 rycin × ok. 5 prób'], ['Recenzenci dziedzinowi', 'do ustalenia', 'chirurgia, pedodoncja w pierwszej kolejności'], ['Konsultacja prawna', 'do ustalenia', 'ochrona rycin, AI Act art. 50, licencje'], ['Embeddingi i TTS', 'niskie, jednorazowo w buildzie', 'przeliczenie tylko przy zmianie treści'], ['Licencje pojedynczych zdjęć', 'opcjonalnie', 'rzadkie zmiany kliniczne'], ['Twój czas na akceptację', '140–270 h', 'główne wąskie gardło']], ['36%', '28%', '36%']) +
     '<h2 style="margin-top:3mm">Ryzyka</h2>' + table(['Ryzyko', 'Ograniczenie'], [['Za mało czasu na akceptację', 'Recenzenci dziedzinowi, kolejność wg wagi'], ['Błąd merytoryczny w rycinie z AI', 'Karta ryciny, Etykieciarka, akceptacja lekarza'], ['Podobieństwo do chronionej ryciny', 'Kontrola podobieństwa, rejestr, przeprojektowanie'], ['Rozjazd podręcznika z kluczem pytań', 'Weryfikator oznacza sprzeczności, 40 pytań do rozstrzygnięcia'], ['Wolne strony przez force-dynamic', 'Cache treści, getClaims, strumieniowanie'], ['Zmiany w Next 16', 'Wzorce już używane w repo, dokumentacja z node_modules']], ['45%', '55%']) +
     '</div><div><h2>Decyzje do podjęcia</h2><ul style="list-style:none;padding-left:0">%s</ul></div></div>' % ''.join('<li style="display:flex;gap:2.5mm;margin-bottom:2mm"><span style="flex:none;width:4mm;height:4mm;border:1.5px solid #2F5A33;border-radius:1mm;margin-top:.6mm"></span><span>%s</span></li>' % d for d in [
         '<b>Model treści:</b> rozdział podstawą, hasła z formuły B; perio konsolidacja do ok. 245.', '<b>Hasła w question_concepts</b> jako transfer.', '<b>Style bible rycin</b> i lista plansz z domeny publicznej do pilotażu.', '<b>Pilotaż 20 rycin perio:</b> kryteria i kto ocenia.', '<b>Recenzenci dziedzinowi:</b> kto akceptuje rozdziały poza Tobą.',
         '<b>Bank zdjęć klinicznych</b> z praktyki (zgoda pacjenta, anonimizacja).', '<b>Kto weryfikuje część prawną</b> czterech przedmiotów spoza kursu.', '<b>Ok. 40 pytań ze sprzecznym kluczem:</b> zgoda na poprawki przed startem.', '<b>Start:</b> etap 0 od naprawy edytora pytań i pilotaż kompilacji jednego rozdziału.']))

# ============================================================ 17 ŹRÓDŁA
page(head('17 · Źródła', 'Na czym opiera się ten dokument') + '<div class="cols"><div><h2>Dane własne</h2><ul><li>Pliki <code>part*.mjs</code> i raporty w <code>Claude prezentacje/KursLDEW_zrodla</code>: HANDOVER_2026-11-14, DECYZJE_DO_PRZEJRZENIA, SPEC, AUDYT_ZRODEL (audyt tylko do odczytu, 15.11.2026)</li><li>Google Drive: „Kurs na LDEW / Książki”, „Książki uzupełniające”</li><li>Baza Supabase projektu (wyłącznie odczyt)</li><li>Repozytorium aplikacji, commit 617b892</li><li>Studium wykonalności (dokument w Claude Docs) i prototyp klikalny makiet (kanwa „Podręcznik Kurs na LDEK — makiety”)</li></ul>'
     '<h2>Prawo</h2><ul><li>Ustawa o prawie autorskim i prawach pokrewnych, Dz.U. 2022 poz. 2509 (art. 1 ust. 2¹, art. 2)</li><li>Rozporządzenie w sprawie LDEK, Dz.U. 2021 poz. 828 (rozkład pytań)</li><li>PARP: wytwory powstałe przy udziale AI</li><li>Prawo.pl: obraz generowany przez AI a prawa autorskie</li><li>Elsevier: przerysowywanie rycin; Netter Images: zakaz modyfikacji</li><li>AI Act art. 50, porozumienie Digital Omnibus (William Fry); kodeks praktyk oznaczania treści AI (Jones Day)</li><li>Wikimedia Commons i Wellcome Collection: status rycin Sobotty (Hajek, Schmitson, Lepier, Endtresser)</li></ul></div><div>'
     '<h2>Modele i narzędzia</h2><ul><li>OpenAI GPT Image: modele i ceny; Gemini 3 Pro Image; Recraft V4 Styles; warunki Midjourney</li><li>MedBananaBench / IlluGenBench; FEPBench 2026; analiza rycin anatomicznych z AI (European Journal of Anatomy)</li><li>Servier Medical Art; cennik BioRender 2026; cennik ilustracji medycznych OSU</li></ul><h2>Jak pracują liderzy</h2><ul><li>AMBOSS: polityka treści</li><li>Osmosis: jak powstają materiały</li><li>Pixorize: anatomia jednej planszy</li></ul><h2>Nauka o uczeniu się</h2><ul><li>St. Hilaire i in. 2024: efekt pretestowania (g ≈ 0,54)</li><li>Algorytm FSRS (ts-fsrs) używany w aplikacji</li></ul>'
     '<div class="gold" style="margin-top:3mm"><p style="margin:0">Dokument nie jest opinią prawną. Punkty prawne do potwierdzenia z prawnikiem przed publikacją rycin.</p></div></div></div>')

html = '<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Podręcznik Kurs na LDEK</title><style>%s</style></head><body>%s</body></html>' % (CSS, ''.join(pages))
n = 0
out = []
for part in html.split('{PN}'):
    out.append(part)
    n += 1
html = ''.join(p + (str(i + 1) if i < len(out) - 1 else '') for i, p in enumerate(out))
open('/home/claude/podr/podrecznik.html', 'w').write(html)
print('pages', len(pages), 'mocks', len(MOCKS))
