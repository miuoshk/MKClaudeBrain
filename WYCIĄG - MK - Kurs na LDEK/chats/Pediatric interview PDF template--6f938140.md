# Pediatric interview PDF template

## Human

No to co. Zgodnie z tym, co jest w książce i nie tylko - przygotuj mi ładnego, pewnie dwustronicowego PDFa (bo na 1 się nie zmieści jak stawiam xd ) do goodnotes w stylu estetycznym Kursu na LDEK jasnym. (W ogóle, zapisz w pamięci, że jak robimy coś ważnego to zamiast złotej literki B - dajemy złotą dużą kropeczkę, chyba 10px:), sprawdź w ostatnim czacie przerabiającym notatkę z farmy do aplikacji, tam powinno być.)

Co mnie interesuje z tego wywiadu pediatrycznego? Żeby było tam wszytsko + rubryczki na wiek rodziców, dziadków, na co zeszli i tak dalej. Dodatkowo, pogłębić wywiad społeczny. Co dalej - mamy głównie zajęcia na gastroentero - więc tam też można jakieś smaczki dorzucić pod kątem pokarmu, diety, historii.

[attachment: IMG_6345.jpeg]

[attachment: IMG_6344.jpeg]

## Assistant

Robię dwustronicową kartę wywiadu pediatrycznego z rubrykami. Najpierw sprawdzę estetykę i tę złotą kropkę w ostatnim czacie o farmie.

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__memory__memory_str_replace]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `wywiad.html`**

```html
<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><title>Wywiad pediatryczny</title>
<style>
@page { size: A4; margin: 10mm 11mm 9mm 11mm; background: #FBF8F1;
  @bottom-left { content: "Kurs na LDEK · Pediatria · Badanie podmiotowe"; font: 6.2pt "DM Sans"; color: #8A9B95; }
  @bottom-right { content: counter(page) " / 2"; font: 6.2pt "DM Sans"; color: #8A9B95; } }
:root { --ink:#002A27; --gold:#C9A84C; --sage:#367368; --line:#CFC6B0; --soft:#F2EDE0; --mute:#5E726C; }
* { box-sizing: border-box; }
body { font-family: "DM Sans"; font-size: 7.4pt; line-height: 1.32; color: var(--ink); margin: 0; }
h1 { font-family: "DM Serif Display"; font-weight: 400; font-size: 23pt; margin: 0; line-height: 1; letter-spacing: -0.2pt; }
.sub { font-size: 7.6pt; color: var(--sage); margin-top: 2.5pt; letter-spacing: .3pt; }
.top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.4pt solid var(--ink); padding-bottom: 4pt; margin-bottom: 5pt; }
.brand { text-align: right; font-size: 6.6pt; color: var(--mute); line-height: 1.35; }
.brand b { font-family: "DM Serif Display"; font-weight: 400; font-size: 11pt; color: var(--ink); }
.legend { font-size: 6.6pt; color: var(--mute); margin-top: 2pt; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--gold); vertical-align: -1.6pt; margin-right: 3pt; }
.dot.s { width: 7px; height: 7px; vertical-align: -.6pt; margin-right: 2pt; }

h2 { font-family: "DM Serif Display"; font-weight: 400; font-size: 12pt; margin: 6pt 0 3pt; display: flex; align-items: baseline; gap: 5pt; }
h2 .n { font-family: "DM Sans"; font-size: 6.6pt; font-weight: 700; color: #fff; background: var(--sage); border-radius: 2pt; padding: 1pt 3.5pt; letter-spacing: .5pt; position: relative; top: -1.5pt; }
h2 .hint { font-family: "DM Sans"; font-size: 6.6pt; color: var(--mute); font-weight: 400; }
h3 { font-size: 6.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .7pt; color: var(--sage); margin: 4pt 0 2pt; }

.row { display: flex; gap: 7pt; margin-bottom: 3.2pt; }
.f { display: flex; align-items: flex-end; gap: 3pt; flex: 1; min-width: 0; }
.f > i { font-style: normal; white-space: nowrap; color: var(--mute); }
.f > u { flex: 1; text-decoration: none; border-bottom: .6pt solid var(--line); height: 11pt; min-width: 14pt; }
.w2 { flex: 2; } .w3 { flex: 3; } .w05 { flex: .55; }
.ln { border-bottom: .6pt solid var(--line); height: 12pt; }
.ck { white-space: nowrap; margin-right: 6pt; }
.ck::before { content: ""; display: inline-block; width: 6.5pt; height: 6.5pt; border: .7pt solid var(--sage); border-radius: 1.2pt; margin-right: 2.5pt; vertical-align: -1pt; background: #fff; }
.cks { line-height: 1.75; }

.cols { display: flex; gap: 9pt; }
.cols > div { flex: 1; min-width: 0; }

table { width: 100%; border-collapse: collapse; font-size: 6.9pt; }
th { text-align: left; font-weight: 700; color: var(--sage); font-size: 6.3pt; text-transform: uppercase; letter-spacing: .4pt; padding: 2pt 3pt; border-bottom: .9pt solid var(--ink); }
td { border-bottom: .6pt solid var(--line); padding: 1.5pt 3pt; height: 14pt; vertical-align: middle; }
td.lab { font-weight: 600; white-space: nowrap; }
td.nm { color: var(--mute); font-size: 6.5pt; white-space: nowrap; }
tr.grp td { background: var(--soft); height: auto; font-size: 6.2pt; font-weight: 700; color: var(--sage); text-transform: uppercase; letter-spacing: .5pt; padding: 1.5pt 3pt; }

.box { background: var(--soft); border-radius: 3pt; padding: 4pt 6pt; margin-top: 4pt; }
.box.dark { background: var(--ink); color: #EDE6D3; }
.box.dark b { color: var(--gold); }
.box .t { font-family: "DM Serif Display"; font-size: 9.5pt; margin-bottom: 1.5pt; }
.box ul { margin: 0; padding-left: 9pt; } .box li { margin: .6pt 0; }
.note { font-size: 6.5pt; color: var(--mute); margin-top: 1.5pt; }
.page2 { page-break-before: always; }
.chip { display:inline-block; border:.6pt solid var(--sage); color: var(--sage); border-radius: 6pt; padding: 0 4pt; font-size: 6.2pt; margin-right: 2pt; }
</style></head><body>

<!-- ===================== STRONA 1 ===================== -->
<div class="top">
  <div>
    <h1>Wywiad pediatryczny</h1>
    <div class="sub">Karta badania podmiotowego · moduł gastroenterologiczny</div>
    <div class="legend"><span class="dot"></span>= kluczowe / sygnał alarmowy — tego nie pomijasz</div>
  </div>
  <div class="brand"><b>Kurs na LDEK</b><br>Rozdz. 5 · Badanie pediatryczne dziecka<br>na podst. M. Kaczmarski + uzupełnienia</div>
</div>

<div class="row">
  <div class="f"><i>Data</i><u></u></div>
  <div class="f w2"><i>Badający (przedstaw się + funkcja)</i><u></u></div>
  <div class="f"><i>Oddział / poradnia</i><u></u></div>
</div>
<div class="row">
  <div class="f w3"><i>Informator:</i>&nbsp;<span class="ck">matka</span><span class="ck">ojciec</span><span class="ck">opiekun prawny</span><span class="ck">pacjent (&gt;16 r.ż.)</span><span class="ck">inny</span><u></u></div>
  <div class="f"><i>Wiarygodność</i><u></u></div>
</div>

<h2><span class="n">01</span>Dane osobowe dziecka</h2>
<div class="row">
  <div class="f w2"><i>Imię i nazwisko</i><u></u></div>
  <div class="f"><i>Data ur.</i><u></u></div>
  <div class="f w05"><i>Wiek</i><u></u></div>
  <div class="f w05"><i>Płeć</i>&nbsp;<span class="ck">K</span><span class="ck">M</span></div>
</div>
<div class="row">
  <div class="f w2"><i>Adres</i><u></u></div>
  <div class="f"><i>Opiekun prawny / kontakt</i><u></u></div>
</div>
<div class="row">
  <div class="f"><i>Masa ciała</i><u></u></div><div class="f"><i>Długość / wzrost</i><u></u></div>
  <div class="f"><i>Centyle (m / wz / BMI)</i><u></u></div><div class="f"><i>Skierowanie od</i><u></u></div>
</div>

<h2><span class="n">02</span>Aktualne dolegliwości <span class="hint">— zacznij od słów rodzica, potem doprecyzuj</span></h2>
<div class="row"><div class="f"><i><span class="dot s"></span>Główna skarga (powód zgłoszenia)</i><u></u></div></div>
<div class="cols">
<div>
 <div class="row"><div class="f"><i>Od kiedy / początek (nagły? stopniowy?)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Lokalizacja / charakter</i><u></u></div></div>
 <div class="row"><div class="f"><i>Przebieg w czasie (stały, napadowy, narasta?)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Co nasila / co łagodzi</i><u></u></div></div>
</div>
<div>
 <div class="row"><div class="f"><i>Objawy towarzyszące (gorączka? apetyt?)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Dotychczasowe leczenie i efekt</i><u></u></div></div>
 <div class="row"><div class="f"><i>Wpływ na sen / przedszkole / szkołę</i><u></u></div></div>
 <div class="row"><div class="f"><i>Czego rodzic się boi?</i><u></u></div></div>
</div>
</div>
<div class="note">Rozdzielaj: <b>rzeczywiste</b> (objaw widoczny u dziecka, potwierdzalny) vs <b>subiektywne</b> (obserwowane tylko przez informatora). Epizody „mało widoczne” zgłaszane przez uważną matkę — bladość, sinienie, bezdechy, poty — traktuj poważnie.</div>

<h2><span class="n">03</span>Wywiad rozwojowy</h2>
<div class="cols">
<div>
 <h3>Ciąża i poród</h3>
 <div class="row"><div class="f"><i>Ciąża nr / poród nr (G / P)</i><u></u></div><div class="f w05"><i>Hbd</i><u></u></div></div>
 <div class="row"><div class="f"><i>Przebieg:</i>&nbsp;<span class="ck">prawidłowy</span><span class="ck">powikłany</span><u></u></div></div>
 <div class="row"><div class="f"><i>Choroby / leki / infekcje matki w ciąży</i><u></u></div></div>
 <div class="row"><div class="f"><i>Używki w ciąży (papierosy, alkohol)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Poród:</i>&nbsp;<span class="ck">SN</span><span class="ck">CC</span><span class="ck">kleszcze / VE</span><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Apgar 1′ / 5′ / 10′</i><u></u></div></div>
 <div class="row"><div class="f"><i>Masa ur.</i><u></u></div><div class="f"><i>Długość</i><u></u></div><div class="f"><i>Obw. głowy</i><u></u></div></div>
 <h3>Okres noworodkowo-niemowlęcy</h3>
 <div class="row"><div class="f"><i>Przebieg:</i>&nbsp;<span class="ck">prawidłowy</span><span class="ck">powikłany</span><u></u></div></div>
 <div class="row"><div class="f"><i>Żółtaczka (kiedy, jak długo, fototerapia)</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Smółka w pierwszych 48 h?</i>&nbsp;<span class="ck">tak</span><span class="ck">nie</span><u></u></div></div>
 <div class="row"><div class="f"><i>OIOMN / tlenoterapia / przesiewy</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Przyrosty masy:</i>&nbsp;<span class="ck">prawidłowe</span><span class="ck">nieprawidłowe</span><u></u></div></div>
</div>
<div>
 <h3>Kamienie milowe</h3>
 <table>
  <tr><th>Umiejętność</th><th>Norma (ok.)</th><th style="width:30%">U dziecka</th></tr>
  <tr><td class="lab">Uśmiech społeczny</td><td class="nm">6–8 tydz.</td><td></td></tr>
  <tr><td class="lab">Unosi głowę na brzuchu</td><td class="nm">2–3 mż</td><td></td></tr>
  <tr><td class="lab">Siada samodzielnie</td><td class="nm">6–8 mż</td><td></td></tr>
  <tr><td class="lab">Raczkuje</td><td class="nm">8–10 mż</td><td></td></tr>
  <tr><td class="lab">Chodzi samodzielnie</td><td class="nm">12–15 mż <span class="dot s"></span>alarm &gt;18 mż</td><td></td></tr>
  <tr><td class="lab">Pierwsze słowa</td><td class="nm">~12 mż</td><td></td></tr>
  <tr><td class="lab">Zdania 2-wyrazowe</td><td class="nm">~24 mż</td><td></td></tr>
  <tr><td class="lab">Pierwszy ząb</td><td class="nm">~6 mż (zakres 4–12)</td><td></td></tr>
 </table>
 <h3>Działania profilaktyczne</h3>
 <div class="row"><div class="f"><i>Szczepienia:</i>&nbsp;<span class="ck">wg PSO, komplet</span><span class="ck">niekompletne</span><u></u></div></div>
 <div class="row"><div class="f"><i>Szczepienia zalecane (rota, pneumo…)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Witamina D (dawka, od kiedy)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Bilanse zdrowia / uwagi</i><u></u></div></div>
</div>
</div>

<h2><span class="n">04</span>Żywienie <span class="hint">— w gastro to często połowa diagnozy</span></h2>
<div class="cols">
<div>
 <h3>Okres niemowlęcy</h3>
 <div class="row"><div class="f"><i>Karmienie piersią — wyłącznie do</i><u></u></div><div class="f"><i>łącznie do</i><u></u></div></div>
 <div class="row"><div class="f"><i>Mieszanka:</i>&nbsp;<span class="ck">początkowa</span><span class="ck">HA</span><span class="ck">hydrolizat</span><span class="ck">AA</span><span class="ck">inna</span></div></div>
 <div class="row"><div class="f"><i>Od kiedy / powód zmiany mieszanki</i><u></u></div></div>
 <div class="row"><div class="f"><i>Rozszerzanie diety — start (norma 17.–26. tydz.)</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Gluten — kiedy wprowadzony, ile</i><u></u></div></div>
 <div class="row"><div class="f"><i>Alergeny (jajo, orzeszki, ryba) — kiedy, reakcja?</i><u></u></div></div>
 <div class="row"><div class="f"><i>Ulewania / kolka / problemy z ssaniem</i><u></u></div></div>
</div>
<div>
 <h3>Obecnie</h3>
 <div class="row"><div class="f"><i>Posiłki / dobę, przekąski</i><u></u></div><div class="f"><i>Apetyt</i><u></u></div></div>
 <div class="row"><div class="f"><i>Mleko krowie (ml/dobę)</i><u></u></div><div class="f"><i>Soki / słodkie napoje</i><u></u></div></div>
 <div class="row"><div class="f"><i>Dieta eliminacyjna (jaka, kto zlecił, efekt)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Wybiórczość, unikane pokarmy, tekstury</i><u></u></div></div>
 <div class="row"><div class="f"><i>Związek objawów z konkretnym pokarmem</i><u></u></div></div>
 <div class="row"><div class="f"><i>Suplementy / probiotyki / zioła</i><u></u></div></div>
 <div class="row"><div class="f"><i>Kto karmi, gdzie, przy ekranie?</i><u></u></div></div>
</div>
</div>
<div class="note">Odruch myślenia: dużo mleka krowiego (&gt;500 ml/d u malucha) → mało żelaza w diecie + mikrokrwawienia → niedokrwistość z niedoboru Fe. Dużo soków → biegunka osmotyczna („biegunka maluchów”) i próchnica.</div>

<!-- ===================== STRONA 2 ===================== -->
<div class="page2"></div>

<h2 style="margin-top:0"><span class="n">05</span>Wywiad rodzinny <span class="hint">— trzy pokolenia, z wiekiem i przyczyną zgonu</span></h2>
<table>
 <tr><th style="width:15%">Osoba</th><th style="width:7%">Wiek</th><th style="width:8%">Żyje?</th><th>Choroby przewlekłe / ważne rozpoznania</th><th style="width:22%">Przyczyna i wiek zgonu</th></tr>
 <tr class="grp"><td colspan="5">Rodzice</td></tr>
 <tr><td class="lab">Matka</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Ojciec</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr class="grp"><td colspan="5">Rodzeństwo</td></tr>
 <tr><td class="lab">Rodzeństwo 1</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Rodzeństwo 2</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr class="grp"><td colspan="5">Dziadkowie</td></tr>
 <tr><td class="lab">Babcia (ze str. matki)</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Dziadek (ze str. matki)</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Babcia (ze str. ojca)</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Dziadek (ze str. ojca)</td><td></td><td class="nm">T / N</td><td></td><td></td></tr>
 <tr><td class="lab">Inni krewni</td><td></td><td></td><td></td><td></td></tr>
</table>
<div class="cks" style="margin-top:3pt">
 <b>Choroby w rodzinie:</b>&nbsp;
 <span class="dot s"></span><span class="ck">celiakia</span><span class="dot s"></span><span class="ck">IBD (Crohn / WZJG)</span><span class="ck">alergia / atopia / astma</span><span class="ck">mukowiscydoza</span><span class="ck">cukrzyca t. 1</span><span class="ck">choroby tarczycy</span><span class="ck">inne autoimmunologiczne</span><span class="ck">choroby wątroby / dróg żółciowych</span><span class="ck">wrzód / H. pylori</span><span class="ck">nowotwory przew. pokarmowego (wiek!)</span><span class="ck">polipowatość</span><span class="ck">padaczka</span><span class="ck">wady wrodzone / genetyczne</span><span class="ck">nagłe zgony w dzieciństwie</span><span class="ck">choroby psychiczne / uzależnienia</span>
 <span class="dot s"></span><span class="ck">pokrewieństwo rodziców</span>
</div>

<h2><span class="n">06</span>Wywiad społeczny <span class="hint">— pogłębiony; trudne pytania na koniec, w intymnych warunkach</span></h2>
<div class="cols">
<div>
 <h3>Rodzina i opieka</h3>
 <div class="row"><div class="f"><i>Kto mieszka z dzieckiem (skład)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Kto opiekuje się na co dzień</i><u></u></div></div>
 <div class="row"><div class="f"><i>Sytuacja rodzinna:</i>&nbsp;<span class="ck">pełna</span><span class="ck">rozwód / rozłąka</span><span class="ck">zastępcza</span><u></u></div></div>
 <div class="row"><div class="f"><i>Rodzice — zawód / praca zmianowa / wyjazdy</i><u></u></div></div>
 <div class="row"><div class="f"><i>Sytuacja materialna / wsparcie (MOPS)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Atmosfera w domu, ostatnie zmiany, stresory</i><u></u></div></div>
 <h3>Warunki mieszkaniowe i sanitarne</h3>
 <div class="row"><div class="f"><i>Mieszkanie / dom (m², liczba osób, pokój)</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Woda:</i>&nbsp;<span class="ck">wodociąg</span><span class="ck">studnia własna</span><u></u></div></div>
 <div class="row"><div class="f"><i>Wilgoć / pleśń / ogrzewanie (piec węglowy?)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Palenie w domu:</i>&nbsp;<span class="ck">papierosy</span><span class="ck">e-papierosy</span><span class="ck">nie</span></div></div>
 <div class="row"><div class="f"><i>Zwierzęta (jakie, kontakt, odrobaczanie)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Higiena, mycie rąk, gospodarstwo rolne?</i><u></u></div></div>
</div>
<div>
 <h3>Dziecko — instytucje i zachowanie</h3>
 <div class="row"><div class="f"><i></i><span class="ck">dom</span><span class="ck">żłobek</span><span class="ck">przedszkole</span><span class="ck">szkoła — klasa</span><u></u></div></div>
 <div class="row"><div class="f"><i>Wyniki w nauce, absencja (ile dni?)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Relacje z rówieśnikami, przemoc szkolna</i><u></u></div></div>
 <div class="row"><div class="f"><i>Zachowanie:</i>&nbsp;<span class="ck">spokojne</span><span class="ck">nadruchliwe</span><span class="ck">agresywne</span></div></div>
 <div class="row"><div class="f"><i></i><span class="ck">apatyczne</span><span class="ck">odważne</span><span class="ck">nieśmiałe</span><u></u></div></div>
 <div class="row"><div class="f"><i>Sen (godziny, wybudzenia, chrapanie)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Czas przed ekranem / aktywność fizyczna</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Podróże zagraniczne (gdzie, kiedy)</i><u></u></div></div>
 <h3>Nastolatek — HEADSSS (rozmowa bez rodzica)</h3>
 <div class="cks"><span class="ck">Home</span><span class="ck">Education</span><span class="ck">Activities</span><span class="ck">Drugs</span><span class="ck">Sexuality</span><span class="ck">Suicide / mood</span><span class="ck">Safety</span></div>
 <div class="ln"></div>
 <div class="note"><span class="dot s"></span>Niespójny wywiad, opóźnione zgłoszenie, urazy niepasujące do wieku/mechanizmu → myśl o krzywdzeniu dziecka.</div>
</div>
</div>

<h2><span class="n">07</span>Wywiad dotyczący chorób</h2>
<div class="cols">
<div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Kontakt z chorobą zakaźną (ost. 3 tyg.)</i><u></u></div></div>
 <div class="cks"><b>Przebyte zakaźne:</b>&nbsp;<span class="ck">ospa</span><span class="ck">odra</span><span class="ck">świnka</span><span class="ck">różyczka</span><span class="ck">płonica</span><span class="ck">krztusiec</span><span class="ck">rumień zakaźny</span><span class="ck">gorączka trzydniowa</span><span class="ck">WZW</span><span class="ck">rotawirus / inne biegunki</span></div>
 <div class="row"><div class="f"><i>Inne choroby przewlekłe</i><u></u></div></div>
 <div class="row"><div class="f"><i><span class="dot s"></span>Uczulenia (lek / pokarm → jaka reakcja)</i><u></u></div></div>
</div>
<div>
 <div class="row"><div class="f"><i>Pobyty w szpitalu (kiedy, dlaczego)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Urazy, wypadki, operacje</i><u></u></div></div>
 <div class="row"><div class="f"><i>Leki obecnie (dawki) / antybiotyki ost. 3 mies.</i><u></u></div></div>
 <div class="row"><div class="f"><i>Choroby jamy ustnej / leczenie stomat.</i><u></u></div></div>
</div>
</div>

<h2><span class="n">08</span>Moduł gastroenterologiczny</h2>
<div class="cols">
<div>
 <div class="row"><div class="f"><i>Stolce: ile / dobę</i><u></u></div><div class="f"><i>Bristol 1–7</i><u></u></div></div>
 <div class="row"><div class="f"><i>Kolor:</i>&nbsp;<span class="ck">typowy</span><span class="dot s"></span><span class="ck">odbarwiony / gliniasty</span><span class="ck">czarny</span><u></u></div></div>
 <div class="row"><div class="f"><i>Domieszki:</i>&nbsp;<span class="dot s"></span><span class="ck">krew</span><span class="ck">śluz</span><span class="ck">tłuszcz / niestrawione</span></div></div>
 <div class="row"><div class="f"><i>Zaparcia (ból, parcie, brudzenie bielizny)</i><u></u></div></div>
 <div class="row"><div class="f"><i>Wymioty: kiedy, treść (żółć?), chlustające?</i><u></u></div></div>
 <div class="row"><div class="f"><i>Ból brzucha: gdzie, kiedy, związek z posiłkiem</i><u></u></div></div>
 <div class="row"><div class="f"><i>Wzdęcia / zgaga / dysfagia / odbijania</i><u></u></div></div>
</div>
<div>
 <div class="box dark">
  <div class="t"><span class="dot"></span>Red flags — tu zwalniasz</div>
  <ul>
   <li>zahamowanie przyrostu masy / wzrostu, spadek o ≥2 centyle</li>
   <li>krew w stolcu, smoliste stolce, niedokrwistość</li>
   <li>biegunka lub ból <b>budzące w nocy</b>; gorączka bez infekcji</li>
   <li><b>wymioty z żółcią</b> (niedrożność!); chlustające u 3–6-tyg. → pylorostenoza</li>
   <li><b>odbarwione stolce + żółtaczka</b> u noworodka → cholestaza (atrezja dróg żółciowych)</li>
   <li>dysfagia, opóźnione dojrzewanie, zmiany okołoodbytnicze</li>
   <li>dodatni wywiad rodzinny IBD / celiakii</li>
  </ul>
 </div>
 <div class="box">
  <div class="t">Okiem dentysty</div>
  <ul>
   <li><b>Celiakia</b>: symetryczna hipoplazja szkliwa zębów stałych, nawracające afty</li>
   <li><b>Crohn</b>: brukowanie śluzówki, obrzęk warg, owrzodzenia</li>
   <li><b>GERD</b>: erozje na podniebiennych powierzchniach zębów</li>
   <li>Opóźnione ząbkowanie → krzywica, niedoczynność tarczycy</li>
  </ul>
 </div>
</div>
</div>

<div class="box" style="margin-top:5pt">
 <div class="t">Zasady, które warto mieć w głowie</div>
 <ul>
  <li>Dobrze zebrany wywiad daje więcej niż badanie fizykalne i dodatkowe — myśl przewodnia rozdziału (A. Bier).</li>
  <li>Informacje o dziecku są <b>pośrednie</b> (od opiekuna); od &gt;16 r.ż. pytaj też samego pacjenta. Krótki okres choroby → mniej zniekształceń pamięci niż u dorosłych.</li>
  <li><span class="dot s"></span>Stan nagły, zagrożenie życia, próba samobójcza, trudności wychowawcze → odstąp od schematu, braki uzupełnij później.</li>
 </ul>
</div>
</body></html>

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: Wywiad-pediatryczny.pdf**

Jest: **Wywiad-pediatryczny.pdf**. Weszło na dwie strony, Twoja intuicja była dobra 😄 Złota kropka 10 px już siedzi w karcie jako znacznik „kluczowe / red flag”. Zapisałem też tę zasadę na przyszłość.

**Strona 1**
- **Nagłówek:** data, badający (z przypomnieniem „przedstaw się + funkcja”), informator do odhaczenia (matka / ojciec / opiekun / pacjent >16 r.ż.), wiarygodność.
- **01 Dane osobowe:** imię i nazwisko, data urodzenia, wiek, płeć, adres, kontakt, masa, wzrost i centyle.
- **02 Aktualne dolegliwości:** rozpisane jak OLDCARTS. Dorzuciłem pole „czego rodzic się boi?”, bo to często prawdziwy powód wizyty. Pod spodem jest przypominajka o informacjach rzeczywistych i subiektywnych z książki.
- **03 Wywiad rozwojowy:**
  - Ciąża: G/P, Hbd, używki.
  - Poród: Apgar 1′/5′/10′.
  - Okres noworodkowy: smółka w 48 h jako trop gastro (Hirschsprung, mukowiscydoza).
  - Kamienie milowe w tabeli z normami i kolumną „u dziecka”, łącznie z pierwszym zębem.
  - Profilaktyka: szczepienia i witamina D.
- **04 Żywienie (gastro):**
  - Pierś i mieszanki (HA / hydrolizat / AA).
  - Okno rozszerzania diety 17.–26. tydzień, gluten, alergeny.
  - Obecnie: ilość mleka krowiego, soki, diety eliminacyjne.
  - Mini-łańcuch: dużo mleka → niedobór żelaza; dużo soków → biegunka maluchów i próchnica.
- **Zasady z rozdziału**, bez cytowania Biera dosłownie.

**Strona 2**
- **05 Wywiad rodzinny:** tabela trzech pokoleń. Matka, ojciec, dwoje rodzeństwa i czworo dziadków, rozbici na linię matki i ojca. Kolumny: wiek, żyje T/N, choroby, przyczyna i wiek zgonu. Pod tabelą checklista chorób z akcentem na gastro: celiakia, IBD, polipowatość, nowotwory przewodu pokarmowego, a do tego pokrewieństwo rodziców.
- **06 Wywiad społeczny (pogłębiony):**
  - Skład rodziny, praca zmianowa, sytuacja materialna, stresory.
  - Woda: studnia czy wodociąg (azotany, biegunki).
  - Wilgoć, pleśń, piec, palenie (też e-papierosy), zwierzęta.
  - Szkoła i absencje, rówieśnicy, sen, ekrany, podróże zagraniczne.
  - HEADSSS dla nastolatka i flaga krzywdzenia dziecka.
- **07 Wywiad chorobowy:** kontakt z chorobą zakaźną w ostatnich 3 tygodniach, checklista chorób zakaźnych wieku dziecięcego, alergie z typem reakcji, szpitale, operacje, antybiotyki w ostatnich 3 miesiącach.
- **08 Moduł gastro:**
  - Stolce w skali Bristol.
  - Kolor: kropka przy odbarwionych.
  - Wymioty: żółciowe albo chlustające.
  - Ciemna ramka **red flags**.
  - Ramka **„Okiem dentysty”**: hipoplazja szkliwa w celiakii, zmiany w jamie ustnej w Crohnie, erozje w GERD, opóźnione ząbkowanie.

Normy kamieni milowych są orientacyjne, bo różne źródła podają trochę inne widełki. Jeśli Wasza katedra ma swoją tabelkę, podeślij, to podmienię.

## Human

A nie chcesz mi go ułożyć tak jak w książce po kolei? Nasza asystentka mega mocno to ciśnie xd

## Assistant

Jasne, przestawiam na kolejność z książki: dane → rodzinny → społeczny → rozwojowy → choroby → aktualne dolegliwości. Na górze dorzucam pasek z kolejnością i mnemotechnikę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: Wywiad-pediatryczny.pdf**

Masz **Wywiad-pediatryczny.pdf** ułożony 1:1 jak w książce, nadal na dwóch stronach.

**Kolejność**
- **Strona 1:**
  - 1 Dane osobowe dziecka
  - 2 Wywiad rodzinny, z tabelą trzech pokoleń
  - 3 Wywiad społeczny
  - zasady na dole
- **Strona 2:**
  - 4 Wywiad rozwojowy, z podpunktami a–f w kolejności z podręcznika:
    - a: ciąża, poród, masa, Apgar
    - b: okres noworodkowo-niemowlęcy
    - c: przyrosty masy
    - d: rozwój psychomotoryczny
    - e: profilaktyka
    - f: żywienie
  - 5 Wywiad dotyczący chorób, w kolejności: epidemiologiczny → przebyte zakaźne → inne choroby i uczulenia → szpital → urazy i operacje
  - 6 Aktualne dolegliwości kliniczne, a pod nimi pogłębienie gastro, red flags i „Okiem dentysty”

**Na asystentkę**
- Pod nagłówkiem jest pasek z kolejnością 1 › 6.
- Do tego mnemotechnika: **D**ziecko **R**odzi **S**ię, **R**ośnie, **C**horuje — **D**olega (Dane, Rodzinny, Społeczny, Rozwojowy, Choroby, Dolegliwości).
- Obok dopisek, że w stanie nagłym zaczynasz od 6, a resztę uzupełniasz później. To też jest w książce, więc warto to umieć powiedzieć.

Wszystko, co dodałem od siebie (gastro, HEADSSS, ramka dentystyczna), siedzi w środku książkowych punktów albo na końcu szóstki, więc nie rozwala porządku.

## Human

Rozpisz mi w osobnym pliku jak osłuchać i co + gdzie + czego słuchamy. Taki Basic z jakimś schematem gdzie przyłożyć i czego szukać. Mam jeszcze po lekarskim pieknego Litmanna, chętnie wykorzystam xd

## Assistant

Robię drugą kartę w tym samym stylu: technika i Littmann, serce, płuca i brzuch, ze schematami miejsc przyłożenia.

_[Claude used Bash]_

**Claude created `osl_body.html`**

```html
<div class="top">
  <div>
    <h1>Osłuchiwanie dziecka</h1>
    <div class="sub">Badanie przedmiotowe · basic · serce, płuca, brzuch</div>
    <div class="legend"><span class="dot"></span>= kluczowe / sygnał alarmowy — tego nie pomijasz</div>
  </div>
  <div class="brand"><b>Kurs na LDEK</b><br>Pediatria · Badanie fizykalne<br>karta do kieszeni (i do GoodNotes)</div>
</div>

<div class="road"><span class="rt">Kolejność u dziecka</span>
<span class="st"><b>1</b>Obserwacja oddechu</span><span class="ar">›</span><span class="st"><b>2</b>Serce i płuca, póki spokojne</span><span class="ar">›</span><span class="st"><b>3</b>Brzuch, przed palpacją</span><span class="ar">›</span><span class="st"><b>4</b>Na koniec gardło i uszy</span>
<div class="mn"><span class="dot s"></span>Od tego, co nic nie kosztuje, do tego, co nieprzyjemne. Płaczące dziecko = osłuchiwanie serca na nic (ale płacz daje głęboki wdech do oceny płuc).</div></div>

<h2><span class="n">01</span>Sprzęt i technika</h2>
<div class="cols">
<div>
 <h3>Głowica Littmanna — co do czego</h3>
 <ul class="ul">
  <li><b>Membrana</b> (mocny docisk) → dźwięki <b>wysokie</b>: S1, S2, szmery niedomykalności, szmer oddechowy, perystaltyka.</li>
  <li><b>Lejek</b> (lekko, tylko uszczelnić) → dźwięki <b>niskie</b>: S3, S4, mruk stenozy mitralnej.</li>
  <li><b>Membrana strojona</b> (Classic III, Cardiology): lekki nacisk = tryb lejka, mocny = tryb membrany. Jedna głowica, dwa tryby.</li>
  <li><b>Mała strona</b> głowicy: niemowlęta i szczupłe dzieci, żeby zmieścić się między żebrami.</li>
  <li>Obróć głowicę do kliknięcia i stuknij palcem: słychać tylko aktywną stronę.</li>
 </ul>
</div>
<div>
 <h3>Technika</h3>
 <ul class="ul">
  <li><b>Oliwki do przodu</b>, w stronę nosa, zgodnie z przewodem słuchowym.</li>
  <li>Ogrzej głowicę w dłoni. Zimna głowica = płacz = koniec badania.</li>
  <li>Zawsze <b>na skórze</b>, nigdy przez ubranie. Palce z dala od drenu (szum tarcia).</li>
  <li>Niemowlę na rękach rodzica; starszakowi daj potrzymać stetoskop i „posłuchać misia”.</li>
  <li>Cisza, w każdym punkcie kilka cykli, strony porównuj symetrycznie.</li>
  <li>Między pacjentami przetrzyj głowicę 70% alkoholem.</li>
 </ul>
</div>
</div>

<h2><span class="n">02</span>Serce <span class="hint">— 5 punktów, „po literkach” A → P → E → T → M</span></h2>
<div class="cols">
<div style="flex:.72">
<svg viewBox="0 0 200 205" width="100%">
 <path d="M68,10 Q100,24 132,10 L166,22 Q186,30 186,62 L182,200 L18,200 L14,62 Q14,30 34,22 Z" fill="#fff" stroke="#CFC6B0" stroke-width="1"/>
 <g fill="none" stroke="#DCD4C2" stroke-width=".8">
  <path d="M107,50 Q140,48 172,66"/><path d="M107,66 Q140,64 172,82"/><path d="M107,82 Q140,80 172,98"/><path d="M107,98 Q140,96 172,114"/><path d="M107,114 Q140,112 172,130"/><path d="M107,130 Q140,128 172,146"/>
  <path d="M93,50 Q60,48 28,66"/><path d="M93,66 Q60,64 28,82"/><path d="M93,82 Q60,80 28,98"/><path d="M93,98 Q60,96 28,114"/><path d="M93,114 Q60,112 28,130"/><path d="M93,130 Q60,128 28,146"/>
 </g>
 <path d="M97,36 Q70,26 38,30 M103,36 Q130,26 162,30" stroke="#002A27" stroke-width="1.8" fill="none" stroke-linecap="round"/>
 <rect x="93" y="36" width="14" height="112" rx="5" fill="#F2EDE0" stroke="#CFC6B0" stroke-width=".8"/>
 <line x1="140" y1="34" x2="140" y2="185" stroke="#367368" stroke-width=".8" stroke-dasharray="3 2.5"/>
 <text x="142" y="190" font-size="6.5" fill="#367368" font-family="DM Sans">l. środk.-obojcz.</text>
 <line x1="107" y1="50" x2="122" y2="44" stroke="#5E726C" stroke-width=".5"/>
 <text x="104" y="42" font-size="6" fill="#5E726C" font-family="DM Sans">kąt Louisa = II żebro</text>
 <g font-family="DM Sans" font-size="7" font-weight="700" text-anchor="middle" fill="#fff">
  <circle cx="85" cy="58" r="6.5" fill="#002A27"/><text x="85" y="60.5">A</text>
  <circle cx="115" cy="58" r="6.5" fill="#002A27"/><text x="115" y="60.5">P</text>
  <circle cx="115" cy="74" r="6.5" fill="#367368"/><text x="115" y="76.5">E</text>
  <circle cx="113" cy="98" r="6.5" fill="#002A27"/><text x="113" y="100.5">T</text>
  <circle cx="140" cy="109" r="6.5" fill="#002A27"/><text x="140" y="111.5">M</text>
 </g>
 <text x="22" y="196" font-size="6.5" fill="#5E726C" font-family="DM Sans">prawa str. pacjenta</text>
 <text x="178" y="178" font-size="6.5" fill="#5E726C" font-family="DM Sans" text-anchor="end">lewa</text>
</svg>
</div>
<div>
 <table>
  <tr><th style="width:23%">Punkt</th><th style="width:33%">Gdzie</th><th>Słyszysz tu najlepiej</th></tr>
  <tr><td class="lab">A · aortalny</td><td>II mż, prawy brzeg mostka</td><td>S2, stenoza aortalna (promieniuje do szyi)</td></tr>
  <tr><td class="lab">P · płucny</td><td>II mż, lewy brzeg mostka</td><td>rozdwojenie S2, szmery wyrzutowe (niewinny, ASD, stenoza płucna)</td></tr>
  <tr><td class="lab">E · punkt Erba</td><td>III mż, lewy brzeg mostka</td><td>„centrala” — słychać większość szmerów; niedomykalność aortalna (rozkurczowy)</td></tr>
  <tr><td class="lab">T · trójdzielny</td><td>IV–V mż, lewy brzeg mostka</td><td>S1, <b>VSD</b> (holosystoliczny, szorstki), szmer Stilla</td></tr>
  <tr><td class="lab">M · mitralny</td><td>V mż w l. środk.-obojcz.; <span class="dot s"></span>u niemowląt IV mż, bardziej bocznie</td><td>S1, S3/S4 (lejek, dziecko na lewym boku), szmery mitralne → pacha</td></tr>
 </table>
 <div class="note">Dodatkowo: pod lewym obojczykiem (PDA — szmer ciągły, „maszynowy”) i na plecach między łopatkami (koarktacja aorty).</div>
</div>
</div>

<div class="cols" style="margin-top:3pt">
<div>
 <h3>Czego słuchasz — zawsze w tej kolejności</h3>
 <ol class="ol">
  <li><b>Rytm i częstość.</b> Przyspieszanie na wdechu = niemiarowość oddechowa, u dzieci fizjologia.</li>
  <li><b>S1</b> — zamknięcie zastawek mitralnej i trójdzielnej, start skurczu. Najgłośniejszy na koniuszku, zbieżny z tętnem na tętnicy szyjnej.</li>
  <li><b>S2</b> — zamknięcie zastawek aortalnej i płucnej. Najgłośniejszy u podstawy. Rozdwojenie na wdechu = norma; <span class="dot s"></span><b>stałe rozdwojenie → ASD</b>.</li>
  <li><b>S3</b> u dzieci często fizjologiczny (szybkie wypełnianie komór). <b>S4</b> zawsze patologiczny.</li>
  <li><b>Szmer:</b> faza (skurczowy / rozkurczowy / ciągły), głośność, punkt max, promieniowanie, barwa, zmiana z pozycją.</li>
 </ol>
 <div class="note"><b>Levine:</b> 1 ledwo słyszalny · 2 cichy, ale od razu · 3 głośny, bez mruku · 4 z mrukiem (thrill) · 5 słychać brzegiem głowicy · 6 bez stetoskopu.</div>
</div>
<div>
 <div class="box" style="margin-top:0">
  <div class="t">Szmer niewinny — 7 × S</div>
  <div><b>S</b>ystolic · <b>S</b>oft (≤2/6) · <b>S</b>hort · <b>S</b>ingle (tony prawidłowe, bez kliku) · <b>S</b>mall (mały obszar) · <b>S</b>weet (muzyczny, nie szorstki) · <b>S</b>ensitive (zmienia się z pozycją)</div>
  <ul style="margin-top:2pt">
   <li><b>Stilla</b>: 2–7 r.ż., wibrujący, „brzęczący”, dolny lewy brzeg mostka</li>
   <li><b>Szum żylny</b>: ciągły, pod prawym obojczykiem, znika na leżąco i przy ucisku żyły szyjnej</li>
   <li><b>PPS noworodka</b>: promieniuje do pach, znika w 1. r.ż.</li>
  </ul>
 </div>
 <div class="box dark">
  <div class="t"><span class="dot"></span>Szmer do echa, nie do uspokajania</div>
  <ul>
   <li>każdy <b>rozkurczowy</b>, każdy ≥3/6 lub z mrukiem, holosystoliczny</li>
   <li>klik, stałe rozdwojenie S2, szmer u noworodka</li>
   <li>sinica, <b>poty i duszność przy karmieniu</b>, słabe przyrosty</li>
   <li>słabe tętno na tętnicach udowych → koarktacja</li>
  </ul>
 </div>
</div>
</div>

<div class="page2 tight">

<h2 style="margin-top:0"><span class="n">03</span>Płuca <span class="hint">— „drabinka”: lewa ↔ prawa na tym samym poziomie, od szczytów do podstaw</span></h2>
<div class="cols">
<div style="flex:.62">
<svg viewBox="0 0 200 205" width="100%">
 <path d="M68,10 Q100,24 132,10 L166,22 Q186,30 186,62 L182,200 L18,200 L14,62 Q14,30 34,22 Z" fill="#fff" stroke="#CFC6B0"/>
 <path d="M97,36 Q70,26 38,30 M103,36 Q130,26 162,30" stroke="#002A27" stroke-width="1.8" fill="none" stroke-linecap="round"/>
 <rect x="93" y="36" width="14" height="112" rx="5" fill="#F2EDE0" stroke="#CFC6B0" stroke-width=".8"/>
 <polyline points="62,20 138,20 62,62 138,62 60,102 140,102 30,138 170,138" fill="none" stroke="#367368" stroke-width=".7" stroke-dasharray="2.5 2"/>
 <g font-family="DM Sans" font-size="6.5" font-weight="700" text-anchor="middle" fill="#fff">
  <circle cx="62" cy="20" r="6" fill="#367368"/><text x="62" y="22.3">1</text><circle cx="138" cy="20" r="6" fill="#367368"/><text x="138" y="22.3">1</text>
  <circle cx="62" cy="62" r="6" fill="#367368"/><text x="62" y="64.3">2</text><circle cx="138" cy="62" r="6" fill="#367368"/><text x="138" y="64.3">2</text>
  <circle cx="60" cy="102" r="6" fill="#367368"/><text x="60" y="104.3">3</text><circle cx="140" cy="102" r="6" fill="#367368"/><text x="140" y="104.3">3</text>
  <circle cx="30" cy="138" r="6" fill="#367368"/><text x="30" y="140.3">4</text><circle cx="170" cy="138" r="6" fill="#367368"/><text x="170" y="140.3">4</text>
 </g>
 <text x="100" y="172" font-size="8" fill="#002A27" font-family="DM Serif Display" text-anchor="middle">PRZÓD</text>
 <text x="100" y="183" font-size="6" fill="#5E726C" font-family="DM Sans" text-anchor="middle">1 nadobojczykowo · 2 II mż · 3 IV mż · 4 pacha</text>
 <text x="22" y="196" font-size="6.5" fill="#5E726C" font-family="DM Sans">P</text><text x="176" y="196" font-size="6.5" fill="#5E726C" font-family="DM Sans">L</text>
</svg>
</div>
<div style="flex:.62">
<svg viewBox="0 0 200 205" width="100%">
 <path d="M68,10 Q100,18 132,10 L166,22 Q186,30 186,62 L182,200 L18,200 L14,62 Q14,30 34,22 Z" fill="#fff" stroke="#CFC6B0"/>
 <line x1="100" y1="10" x2="100" y2="198" stroke="#CFC6B0" stroke-width="2.2" stroke-dasharray="4 2.5"/>
 <path d="M50,40 L87,46 L80,114 Z M150,40 L113,46 L120,114 Z" fill="#F2EDE0" stroke="#CFC6B0" stroke-linejoin="round"/>
 <polyline points="68,26 132,26 93,64 107,64 93,96 107,96 64,134 136,134 64,166 136,166" fill="none" stroke="#367368" stroke-width=".7" stroke-dasharray="2.5 2"/>
 <g font-family="DM Sans" font-size="6.5" font-weight="700" text-anchor="middle" fill="#fff">
  <circle cx="68" cy="26" r="6" fill="#367368"/><text x="68" y="28.3">1</text><circle cx="132" cy="26" r="6" fill="#367368"/><text x="132" y="28.3">1</text>
  <circle cx="93" cy="64" r="5.5" fill="#367368"/><text x="93" y="66.3">2</text><circle cx="107" cy="64" r="5.5" fill="#367368"/><text x="107" y="66.3">2</text>
  <circle cx="93" cy="96" r="5.5" fill="#367368"/><text x="93" y="98.3">3</text><circle cx="107" cy="96" r="5.5" fill="#367368"/><text x="107" y="98.3">3</text>
  <circle cx="64" cy="134" r="6" fill="#367368"/><text x="64" y="136.3">4</text><circle cx="136" cy="134" r="6" fill="#367368"/><text x="136" y="136.3">4</text>
  <circle cx="64" cy="166" r="6" fill="#367368"/><text x="64" y="168.3">5</text><circle cx="136" cy="166" r="6" fill="#367368"/><text x="136" y="168.3">5</text>
 </g>
 <text x="100" y="186" font-size="8" fill="#002A27" font-family="DM Serif Display" text-anchor="middle">TYŁ</text>
 <text x="22" y="196" font-size="6.5" fill="#5E726C" font-family="DM Sans">L</text><text x="176" y="196" font-size="6.5" fill="#5E726C" font-family="DM Sans">P</text>
</svg>
</div>
<div>
 <h3>Jak</h3>
 <ul class="ul">
  <li>W każdym punkcie min. 1 pełny oddech, wdech i wydech.</li>
  <li>Tył: 1 nad łopatką · 2–3 między łopatką a kręgosłupem · 4–5 pod łopatką (podstawy).</li>
  <li><span class="dot s"></span>Niemowlę: cienka ściana, krótka droga dźwięku. Furczenia z nosa „słychać wszędzie” — porównaj z dźwiękiem przy nosie lub szyi.</li>
  <li>Starszak: oddychanie ustami, „zdmuchnij świeczkę”, wiatraczek.</li>
 </ul>
 <h3>Prawidłowo</h3>
 <ul class="ul">
  <li><b>Szmer pęcherzykowy</b>: miękki, wdech dłuższy niż wydech. U dzieci głośniejszy = <b>oddech dziecięcy</b> (respiratio puerilis).</li>
  <li><b>Szmer oskrzelowy</b> fizjologicznie nad tchawicą. <span class="dot s"></span>Nad polem płucnym = zagęszczenie miąższu (zapalenie płuc).</li>
 </ul>
</div>
</div>

<table style="margin-top:2pt">
 <tr><th style="width:21%">Zjawisko dodatkowe</th><th style="width:13%">Faza</th><th style="width:22%">Brzmi jak</th><th>Myśl o</th></tr>
 <tr><td class="lab">Trzeszczenia drobne <span class="nm">(rzężenia drobnobańkowe)</span></td><td>koniec wdechu</td><td>rzep, pocieranie włosów przy uchu</td><td>zapalenie płuc, zapalenie oskrzelików, obrzęk płuc</td></tr>
 <tr><td class="lab">Trzeszczenia grube <span class="nm">(grubobańkowe)</span></td><td>początek wdechu</td><td>bulgotanie</td><td>wydzielina w oskrzelach; zmieniają się po kaszlu</td></tr>
 <tr><td class="lab">Świsty</td><td>wydech, wydłużony</td><td>gwizd, pisk</td><td>obturacja: astma, zapalenie oskrzelików; <span class="dot s"></span>jednostronne → ciało obce</td></tr>
 <tr><td class="lab">Furczenia</td><td>głównie wydech</td><td>chrapanie, niski ton</td><td>gęsta wydzielina w dużych oskrzelach; znikają po odkaszlnięciu</td></tr>
 <tr><td class="lab"><span class="dot s"></span>Stridor</td><td>wdech</td><td>głośny, szorstki, często bez stetoskopu</td><td>górne drogi: podgłośniowe zapalenie krtani, laryngomalacja (niemowlę), ciało obce, zapalenie nagłośni</td></tr>
 <tr><td class="lab">Tarcie opłucnej</td><td>wdech i wydech</td><td>skrzypienie śniegu</td><td>zapalenie opłucnej; nie znika po kaszlu, w miejscu bólu</td></tr>
 <tr><td class="lab"><span class="dot s"></span>Osłabienie / zniesienie</td><td>—</td><td>cisza po jednej stronie</td><td>płyn, odma, niedodma, ciało obce; „ciche płuco” w ciężkiej astmie</td></tr>
</table>

<h2><span class="n">04</span>Brzuch <span class="hint">— oglądasz → <b>osłuchujesz</b> → opukujesz → palpujesz</span></h2>
<div class="cols">
<div style="flex:.55">
<svg viewBox="0 0 200 160" width="100%">
 <rect x="22" y="8" width="156" height="146" rx="30" fill="#fff" stroke="#CFC6B0"/>
 <path d="M32,20 Q72,62 100,36 Q128,62 168,20" fill="none" stroke="#002A27" stroke-width="1.4" stroke-linecap="round"/>
 <line x1="100" y1="40" x2="100" y2="150" stroke="#CFC6B0" stroke-dasharray="3 2.5"/><line x1="26" y1="92" x2="174" y2="92" stroke="#CFC6B0" stroke-dasharray="3 2.5"/>
 <circle cx="100" cy="92" r="3" fill="none" stroke="#002A27"/>
 <g font-family="DM Sans" font-size="6.2" fill="#5E726C"><text x="34" y="80">PG</text><text x="155" y="80">LG</text><text x="34" y="146">PD</text><text x="155" y="146">LD</text></g>
 <path d="M64,124 Q50,95 64,66 M72,62 Q100,48 128,62 M136,66 Q150,95 136,124" fill="none" stroke="#367368" stroke-width=".8" stroke-dasharray="2.5 2" marker-end="url(#a)"/>
 <defs><marker id="a" markerWidth="5" markerHeight="5" refX="3" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#367368"/></marker></defs>
 <g font-family="DM Sans" font-size="6.5" font-weight="700" text-anchor="middle" fill="#fff">
  <circle cx="66" cy="126" r="6.5" fill="#002A27"/><text x="66" y="128.3">1</text>
  <circle cx="66" cy="62" r="6" fill="#367368"/><text x="66" y="64.3">2</text>
  <circle cx="134" cy="62" r="6" fill="#367368"/><text x="134" y="64.3">3</text>
  <circle cx="134" cy="126" r="6" fill="#367368"/><text x="134" y="128.3">4</text>
  <rect x="92" y="52" width="16" height="11" rx="3" fill="#C9A84C"/><text x="100" y="59.8" fill="#002A27">Ch</text>
 </g>
</svg>
</div>
<div>
 <ul class="ul">
  <li><span class="dot s"></span><b>Osłuchujesz przed dotykaniem</b>: palpacja pobudza perystaltykę i fałszuje obraz.</li>
  <li>Membrana, lekki nacisk. <b>Start: 1 = prawy dolny kwadrant</b> (kątnica, najlepiej słychać), dalej 2 → 3 → 4.</li>
  <li><b>Prawidłowo:</b> nieregularne bulgotania, ok. 5–30/min. Słuchaj ≥1 min; zanim wpiszesz „brak” — 2–3 min.</li>
  <li><b>Wzmożona:</b> biegunka, nieżyt żołądkowo-jelitowy. <span class="dot s"></span>Wysoka, metaliczna, „dzwoniąca” + kolkowy ból → <b>wczesna niedrożność mechaniczna</b>.</li>
  <li><span class="dot s"></span><b>Osłabiona / brak:</b> niedrożność porażenna, zapalenie otrzewnej.</li>
  <li><b>Ch · chlupotanie</b> (nadbrzusze, delikatnie kołyszesz): treść w żołądku &gt;3 h po posiłku → zwężenie odźwiernika.</li>
  <li>Łaskotki: połóż dłoń dziecka pod swoją albo zacznij głowicą na jego ręce.</li>
 </ul>
</div>
</div>

<div class="cols" style="margin-top:3pt">
<div style="flex:1.05">
 <h3>Normy orientacyjne w spoczynku</h3>
 <table>
  <tr><th>Wiek</th><th>HR / min</th><th>Oddechy / min</th><th>Tachypnoe wg WHO</th></tr>
  <tr><td class="lab">Noworodek</td><td>120–160</td><td>40–60</td><td><span class="dot s"></span>≥60 (&lt;2 mż)</td></tr>
  <tr><td class="lab">Niemowlę</td><td>100–160</td><td>30–50</td><td><span class="dot s"></span>≥50 (2–12 mż)</td></tr>
  <tr><td class="lab">1–3 lata</td><td>90–150</td><td>24–40</td><td><span class="dot s"></span>≥40 (1–5 lat)</td></tr>
  <tr><td class="lab">4–6 lat</td><td>80–120</td><td>22–34</td><td></td></tr>
  <tr><td class="lab">7–12 lat</td><td>70–110</td><td>18–30</td><td></td></tr>
  <tr><td class="lab">&gt;12 lat</td><td>60–100</td><td>12–20</td><td></td></tr>
 </table>
 <div class="note">Liczysz pełną minutę, najlepiej we śnie lub w spokoju. Źródła podają trochę inne widełki.</div>
</div>
<div>
 <div class="box" style="margin-top:0">
  <div class="t">Tak to zapisujesz (badanie prawidłowe)</div>
  <ul>
   <li><b>Serce:</b> czynność serca miarowa, ok. 110/min, tony serca czyste, dźwięczne, bez szmerów.</li>
   <li><b>Płuca:</b> nad polami płucnymi szmer pęcherzykowy prawidłowy, symetryczny, bez dodatkowych zjawisk osłuchowych.</li>
   <li><b>Brzuch:</b> perystaltyka słyszalna, prawidłowa.</li>
  </ul>
 </div>
</div>
</div>

</div>

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: Osluchiwanie-dziecka.pdf**

Masz **Osluchiwanie-dziecka.pdf**, w tym samym stylu co karta wywiadu, też na dwóch stronach.

**Strona 1: technika i serce**
- **Kolejność u dziecka** na górze. Najpierw serce i płuca, póki maluch jest spokojny. Brzuch przed palpacją, gardło i uszy na sam koniec.
- **Littmann w praktyce:**
  - membrana (mocny docisk) to dźwięki wysokie, lejek (lekko) to niskie;
  - membrana strojona w Classic III / Cardiology robi jedno i drugie siłą nacisku;
  - mała strona głowicy jest dla niemowląt;
  - oliwki kierujesz do przodu, głowicę ogrzewasz w dłoni.
- **Schemat klatki z 5 punktami A → P → E → T → M.** Zaznaczyłem kąt Louisa jako punkt startowy do liczenia żeber i linię środkowo-obojczykową. Obok tabela: gdzie przyłożyć i co tam słychać najlepiej. Kropka przypomina, że u niemowlęcia koniuszek leży w IV międzyżebrzu, bardziej bocznie.
- **Czego słuchasz po kolei:** rytm, S1, S2 (stałe rozdwojenie → ASD), S3/S4, a potem opis szmeru. Do tego skala Levine'a.
- **Szmer niewinny „7 × S”** z typami: Stilla, szum żylny, PPS noworodka. Obok czarna ramka z sytuacjami, kiedy szmer idzie do echa. Jest tam pocenie się i duszność przy karmieniu, czyli łącznik z Waszą gastro.

**Strona 2: płuca, brzuch, normy**
- **Płuca:** dwa schematy, przód i tył, z „drabinką”, czyli porównywaniem lewej i prawej strony na tym samym poziomie. Pod nimi tabela zjawisk dodatkowych: faza, jak brzmi, o czym myśleć. Dopisałem stare nazwy rzężeń, bo część asystentów nadal ich używa.
- **Brzuch:**
  - osłuchujesz przed palpacją;
  - start w prawym dolnym kwadrancie, potem 2 → 3 → 4;
  - norma ok. 5–30/min, a „brak” wpisujesz dopiero po 2–3 minutach słuchania;
  - metaliczna perystaltyka oznacza wczesną niedrożność, cisza — porażenną;
  - złote „Ch” to chlupotanie w zwężeniu odźwiernika.
- **Normy HR i oddechów** dla wieku z progami tachypnoe wg WHO oraz gotowe zdania do dokumentacji przy badaniu prawidłowym.

Na zajęciach najwięcej zyskasz na niemowlęciu, jeśli przyłożysz głowicę zaraz po ogrzaniu, zanim zacznie płakać. Wtedy w 30 sekund masz serce i płuca.

## Human

Dla 16 latka też się sprawdzi nie?

## Assistant

Tak, sprawdzi się. U 16-latka badasz praktycznie jak dorosłego, więc część „dziecięcych” rzeczy po prostu odpada.

**Co działa bez zmian**
- Punkty osłuchiwania serca A → P → E → T → M. Koniuszek jest już w V międzyżebrzu w linii środkowo-obojczykowej, jak u dorosłego. Dopisek o niemowlęciu Cię nie dotyczy.
- Drabinka płucna, tabela zjawisk dodatkowych i cały brzuch: kolejność, perystaltyka, red flags.
- Normy z wiersza „>12 lat”: HR 60–100, oddechy 12–20.

**Co się zmienia**
- **Głowica:** duża, dorosła strona. Mała przyda się co najwyżej u bardzo szczupłych.
- **Kolejność:** nastolatek współpracuje, więc nie musisz łapać momentu ciszy. Możesz iść klasycznie od góry do dołu.
- **Szmery niewinne:** Still to głównie 2–7 lat. U nastolatka typowy jest **szmer wyrzutowy nad tętnicą płucną**: II–III międzyżebrze po lewej, cichy, skurczowy. S3 też nadal bywa fizjologiczny.
- **Co odpada:** progi tachypnoe wg WHO (są do 5 lat), laryngomalacja i chlupotanie w zwężeniu odźwiernika (to choroba niemowląt).

**Pułapka typowa dla nastolatka**
- Szmer u wysportowanego nastolatka sprawdzasz manewrem Valsalvy albo przejściem z kucania do stania. **Kardiomiopatia przerostowa (HCM)** zachowuje się odwrotnie niż szmer niewinny. Przy wstawaniu i Valsalvie robi się **głośniejsza**, w kucaniu cichnie. Szmer niewinny na stojąco raczej słabnie.
- Do tego omdlenia lub ból w klatce przy wysiłku i nagłe zgony młodych osób w rodzinie. To powód do echa i kardiologa przed dopuszczeniem do sportu.

**Praktycznie**
- Badanie dziewczyny najlepiej przy osobie towarzyszącej. Poproś, żeby sama lekko uniosła lub odsunęła pierś przy osłuchiwaniu koniuszka. Bądź naturalny i nie przedłużaj.
- Wywiad, zwłaszcza HEADSSS, część robisz bez rodzica. Ta rubryka jest już w karcie wywiadu.

Mogę dorzucić do pliku małą ramkę „Nastolatek” z tymi punktami. Zmieści się na pierwszej stronie, bo tam jest jeszcze trochę miejsca.
