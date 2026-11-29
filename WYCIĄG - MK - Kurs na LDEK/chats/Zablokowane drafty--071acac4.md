# Zablokowane drafty

## Assistant

_[Claude used prepare_session]_

## Human

przeczytaj md, obejrzyj folder i do dzieła

[attachment: PROMPT-UFO-END-OWN.md]

## Assistant

Zaczynam od rozpoznania: folder z książką, narzędzia UFO w projekcie i dostęp do Supabase. Potem pokażę Ci mapę rozdział → temat.

_[Claude used ToolSearch]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

Mapa i dostępy są gotowe — wysyłam Ci tabelę i lecę dalej.

Wszystkie dostępy działają: folder z książką (24 pliki txt ze znacznikami `[s.N]`), narzędzia UFO (ufo3_build, ufo3_audit, ufo3_contract, verify_source, check_tresc, make_apply_sql) i Supabase (odczyt działa). W bazie jest **644 own** (wszystkie `single_choice`, `blocks_status=none`, 0 v3) i **105 CEM** (nie ruszam).

Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, Bestom 2011. Ma 15 lat, więc pól minowych będzie sporo.

| Temat | Rozdział (txt) | Strony | own |
|---|---|---|---|
| END-01 | 1. Morfologia i funkcja endodontium | 10–26 | 28 |
| END-02 | 2. Etiologia i profilaktyka | 28–40 | 22 |
| END-03 | 3. Etiogeneza i patomechanizm | 42–44 | 4 |
| END-04 | 4. Symptomatologia | 46–57 | 21 |
| END-05 | 5. Diagnostyka kliniczna | 60–84 | 47 |
| END-06 | 6. Morfologia jam zębowych | 86–105 | 31 |
| END-07 | 7. Rentgenodiagnostyka | 108–126 | 28 |
| END-08 | 8. Zwalczanie bólu | 128–150 | 42 |
| END-09 | 9. Urządzenia powiększające | 152–157 | 7 |
| END-10 | 10. Instrumentarium | 160–183 | 51 |
| END-11 | 11. Koferdam | 188–200 | 14 |
| END-12 | 12. Długość robocza | 202–211 | 17 |
| END-13 | 13. Opracowanie kanałów | 214–260 | 101 |
| END-14 | 14. Wypełnianie kanałów | 264–290 | 52 |
| END-15 | 15. Stany nagłe | 292–304 | 29 |
| END-16 | 16. Leczenie endodontyczne | 308–325 | 37 |
| END-17 | 17. Powikłania | 328–336 | 12 |
| END-18 | 18. Ponowne leczenie | 340–347 | 11 |
| END-19 | 19. Przebarwienia i wybielanie | 350–357 | 15 |
| END-20 | 20. Urazy zębów stałych | 360–370 | 20 |
| END-21 | 21. Odbudowa po endo | 372–380 | 12 |
| END-22 | 22. Endo-perio | 384–388 | 9 |
| END-23 | 23. Resorpcje | 392–401 | 16 |
| END-24 | 24. Chirurgia endodontyczna | 404–414 | 18 |

Mapowanie jest 1:1 (nazwy tematów = tytuły rozdziałów). Na tej podstawie dzielę pytania na ~13 partii.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz bramka zbiorcza, generator SQL, weryfikacja po wgraniu i losowanie próbki.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `POLA-MINOWE-END.md`**

```markdown
# Pola minowe — endodoncja (książka 2011 vs aktualna wiedza)

Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, Bestom 2011.
Ma 15 lat. Poniżej miejsca, w których wiedza najszybciej się starzeje. Gdy pytanie stoi na takim
miejscu: klucz = prawda kliniczna dziś; fakt spoza książki → `wiedza-ogólna:` + ostrożne zdanie;
rozbieżność książki z dzisiejszą wiedzą → wpis do `praca/BLEDY-<p>.txt`; niepewność → `do-recenzji:`.
Pisz tylko to, czego jesteś pewien. Nie podawaj roku/wytycznej, jeśli nie masz pewności, że to ta.

## Płukanie i medykacja
- NaOCl: w praktyce 0,5–6% (najczęściej 1–5,25%); wyższe stężenie = silniejsze rozpuszczanie tkanek i większa toksyczność. Nie ma jednego „obowiązującego” stężenia — nie twórz go.
- EDTA (zwykle 17%) / kwas cytrynowy: chelatory, usuwają nieorganiczną część warstwy mazistej; najczęściej jako płukanie końcowe ok. 1 min; nie rozpuszczają tkanek organicznych.
- CHX 2%: nie rozpuszcza tkanek, nie zastępuje NaOCl; z NaOCl wytrąca osad (PCA — w piśmiennictwie spór, czy to rzeczywiście PCA). Między NaOCl a CHX płukanie pośrednie (sól, woda, alkohol, EDTA).
- Aktywacja płukania (ultradźwięki — PUI, soniczna) — dziś standardowy element; nie ma nadzwyczajnych dowodów, że poprawia wyniki kliniczne.
- Wkładka: Ca(OH)₂ (ok. 1–2 tyg.) — standard; pasty antybiotykowo-sterydowe (Ledermix) i fenolowe/formaldehydowe (krezol, formokrezol, CMCP, tricresol-formalin) — dziś odradzane albo marginalne; dewitalizacja arszenem — wycofana; paraformaldehyd do dewitalizacji — odradzany (ESE).
- Pasty z paraformaldehydem do wypełniania (N2, Endomethasone, Riebler) — odradzane (ESE, AAE).

## Diagnostyka
- Terminologia AAE (2009, w użyciu): miazga prawidłowa, odwracalne zapalenie miazgi, nieodwracalne objawowe/bezobjawowe zapalenie miazgi, martwica miazgi, ząb wcześniej leczony, leczenie wcześniej rozpoczęte; tkanki okołowierzchołkowe: prawidłowe, objawowe/bezobjawowe zapalenie przyzębia wierzchołkowego, ostry/przewlekły ropień okołowierzchołkowy, osteitis condensans. Książka używa starszych polskich podziałów (pulpopatie, ziarniniak, torbiel) — klucz ze starego podziału jest OK, jeśli trzon wyraźnie pyta o ten podział i jest prawdziwy; nie twierdź, że stary podział „obowiązuje”.
- ESE 2019 (stanowisko o głębokiej próchnicy i miazdze): pulpotomia (częściowa/całkowita) jako opcja także w objawach nieodwracalnego zapalenia w zębach dojrzałych; stopniowe (dwuetapowe) opracowanie i selektywne usuwanie próchnicy w głębokich ubytkach; materiały kalcium-krzemianowe (MTA, Biodentine) preferowane przed Ca(OH)₂ do pokrycia bezpośredniego.
- Testy żywotności badają unerwienie (czucie), nie unaczynienie; pulsoksymetria/laserowa przepływometria badają przepływ.
- CBCT: nie rutynowo; małe FOV, gdy RTG 2D nie wystarcza (ESE/AAE).

## Instrumentarium i opracowanie
- NiTi: superelastyczność, pamięć kształtu; złamania: skrętne i zmęczeniowe (cykliczne). Obróbka cieplna (M-Wire, CM-Wire, gold/blue) zwiększa elastyczność i odporność na zmęczenie — książka 2011 może tego nie mieć. Systemy jednopilnikowe recyprokacyjne (Reciproc, WaveOne) od 2011 — nie twórz parametrów z pamięci.
- Narzędzia kanałowe (pilniki) — zalecane jednorazowe użycie (ryzyko prionów, zmęczenie materiału).
- Techniki: crown-down, step-back, balanced force — opisy z książki są OK.
- ISO: stożkowatość 0,02; numer = średnica D0 w setnych mm; kodowanie kolorami.

## Długość robocza
- Elektroniczne endometry (generacje: 3. i nowsze — pomiar wieloczęstotliwościowy/impedancji względnej) — najdokładniejsza metoda w połączeniu z RTG. Docelowo przewężenie fizjologiczne (ok. 0,5–1 mm od wierzchołka radiologicznego) — w piśmiennictwie zakres, nie jedna liczba.
- Rozrusznik serca: dawniej bezwzględne przeciwwskazanie do endometru; współczesne badania nie wykazują zakłóceń — nie stawiaj „bezwzględnego przeciwwskazania” jako dzisiejszej prawdy.

## Wypełnianie
- Gutaperka + uszczelniacz; uszczelniacze żywiczne (AH Plus), bioceramiczne (od ok. 2010, dziś szeroko) — książka może je pomijać.
- Kondensacja boczna na zimno, techniki termoplastyczne (pionowa ciepła, fala ciągła, nośnikowe) — opisy OK.
- Wypełnienie jednoczasowe vs wielowizytowe: brak różnicy w wynikach w większości badań; nie twierdź, że jedno „zawsze” lepsze.

## Ból, znieczulenie, leki
- Leki przeciwbólowe: NLPZ (ibuprofen) ± paracetamol — pierwszy wybór; opioidy — ostatni.
- Antybiotyki: nie leczą bólu w nieodwracalnym zapaleniu miazgi; w ropniu bez objawów ogólnych/szerzenia — drenaż, nie antybiotyk (ESE 2018, AAE). Profilaktyka IZW wg AHA/ESC — wąska grupa ryzyka.
- Paracetamol nie jest NLPZ (w sensie klasycznym — brak działania przeciwzapalnego obwodowo).

## Urazy (IADT 2020)
- Zwichnięcie całkowite: replantacja natychmiast; przechowywanie: mleko, HBSS, sól fizjologiczna, ślina; szyna elastyczna 2 tyg.; ekstyrpacja w zębach z zamkniętym wierzchołkiem w ciągu 2 tyg. po replantacji; antybiotyk ogólnie (tetracyklina/doksycyklina od 12 lat, inaczej amoksycylina/penicylina).
- Szynowanie: wtłoczenie/przemieszczenie boczne 4 tyg.; wysunięcie 2 tyg.; złamanie korzenia w 1/3 środkowej i wierzchołkowej 4 tyg., w 1/3 przyszyjkowej do 4 mies.; nadwichnięcie/podwichnięcie do 2 tyg. (jeśli trzeba).
- Pulpotomia częściowa (Cvek) w powikłanym złamaniu korony — także po upływie czasu od urazu; materiał: MTA/Biodentine lub Ca(OH)₂.
- Apeksyfikacja: dziś raczej korek MTA (jedno-/dwuwizytowo) niż długotrwały Ca(OH)₂ (osłabia zębinę); rewitalizacja/regeneracja miazgi — opcja w zębach niedojrzałych (AAE/ESE).

## Resorpcje, endo-perio, chirurgia, wybielanie, odbudowa
- Resorpcja zewnętrzna przyszyjkowa (inwazyjna): klasyfikacja Heithersay (1999); nowsza 3D Patel (2018). Resorpcja zapalna zewnętrzna — leczenie kanałowe (Ca(OH)₂); zastępcza (ankyloza) — nieleczalna przyczynowo.
- Endo-perio: podział Simona (1972) w książce; klasyfikacja AAP/EFP 2017 wprowadza zmiany endo-periodontalne z uszkodzeniem korzenia i bez — książka jej nie zna.
- Chirurgia endodontyczna współcześnie (mikrochirurgia): resekcja ok. 3 mm, ścięcie prawie prostopadłe (0–10°), retropreparacja ultradźwiękowa na ok. 3 mm, materiał wsteczny MTA/bioceramika (amalgamat — odrzucony), powiększenie. Książka 2011 może podawać skośne ścięcie 45° i amalgamat — to dziś błąd.
- Wybielanie wewnętrzne: nadboran sodu z wodą (walking bleach); 30–35% H₂O₂ z ciepłem (termokatalityczne) — wiąże się z ryzykiem resorpcji przyszyjkowej, odradzane; bariera przyszyjkowa (2 mm, GIC). UE (dyrektywa 2011/84/UE): preparaty > 0,1% do 6% H₂O₂ tylko przez lekarza dentystę, nie u osób < 18 lat.
- Odbudowa: korona/onlay z pokryciem guzków dla zębów bocznych po endo; wkład nie wzmacnia zęba (służy retencji odbudowy); efekt obręczy (ferrule) ≥ 1,5–2 mm; wkłady z włókna szklanego — moduł zbliżony do zębiny.

## Znane błędy książki / OCR (dopisuj nowe w BLEDY-<p>.txt)
- end13: „chlorek toluenu” (błąd podręcznika).
- OCR: rozstrzelone litery („stosow anym i”), sklejone słowa, „Ryc.” wklejone w środek zdania — cytuj dosłownie albo poprawiając same spacje (skrypt ignoruje spacje i interpunkcję).

```

_[Claude used Bash]_

**Claude created `KARTA-PISARZA-END.md`**

```markdown
# Karta pisarza — endodoncja, pytania autorskie → bloki UFO 3.0.2 (pisanie = audyt)

Pracujesz sam, bez nadzoru, na JEDNEJ partii pytań (baza Kurs na LDEK, przedmiot endodoncja).
Katalog: `/home/claude/end` (dalej ścieżki względem niego). Oddajesz pliki, nie piszesz do bazy.

## 0. Pliki — przeczytaj przed startem
| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — CAŁY (szczególnie sekcje 1, 3, 6, 9) | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków (format pliku) | `ref/wzorce-ufo3.txt` |
| Styl CEM, dystraktory | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Pola minowe endodoncji (książka 2011 vs dziś) | `ref/POLA-MINOWE-END.md` |
| Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, 2011 — txt po rozdziałach ze znacznikami stron `[s.N]` | `src/endNN.txt` (END-NN = rozdział NN, 1:1) |

## 1. Pobranie partii (tylko SELECT; nic nie zapisujesz do bazy)
1. Załaduj narzędzie: ToolSearch `select:mcp__Supabase__execute_sql`. Projekt: `unfcpipxraiyacyzqanh`.
2. `python3 tools/kolejka.py sql <p>` wypisze 2 SELECT-y. Uruchom każdy przez MCP i wynik (samą tablicę JSON `[{"id":…}, …]` z wnętrza bloku untrusted-data) zapisz Write-em do `kolejka/<p>.raw1.json` i `kolejka/<p>.raw2.json` — dokładnie, znak w znak (zachowaj `\n` w tekstach).
3. `python3 tools/kolejka.py zbuduj <p>` → `kolejka/<p>.jsonl` (ma podać 0 braków).
4. `python3 tools/kolejka.py check <p>` wypisze SELECT kontrolny; uruchom go przez MCP. **Wynik musi być pusty.** Każdy zwrócony ID = błąd kopii → pobierz to pytanie ponownie, popraw raw, powtórz 3–4.
5. Żadnych INSERT/UPDATE/DDL, funkcji SECURITY DEFINER ani innych obejść. Tylko te SELECT-y.

## 2. Zasada nadrzędna: pytania są dobre — minimalna ingerencja
Pytania napisaliśmy sami. Głównym zadaniem są wyjaśnienia. Dla KAŻDEGO pytania, ZANIM sprawdzisz klucz: rozwiąż je sam, potem znajdź dowód w książce (`grep -n` najpierw w rozdziale tematu, potem w całym `src/`).

Treść pytania (trzon, opcje, klucz) zmieniasz TYLKO, gdy:
- (a) klucz jest merytorycznie zły (wg aktualnej wiedzy),
- (b) da się obronić drugą odpowiedź,
- (c) w treści jest błąd merytoryczny albo zapisu (literówka zmieniająca sens, zła liczba, zła nazwa),
- (d) forma podpowiada odpowiedź (patrz niżej) albo kontrakt UFO nie parsuje opcji.

Każda zmiana → w PROJEKT wiersz `zmiana-treści: <było> → <jest> — powód`. Zmiana litery klucza → dodatkowo `korekta: klucz X → Y — powód`. Zmieniasz minimum: jedno słowo, jedną opcję. TEMAT się nie zmienia. Pytań nie wyłączasz — złe pytanie poprawiasz.

**Klucz = prawda kliniczna wg aktualnej wiedzy.** Książka nieaktualna/błędna (sprawdź `ref/POLA-MINOWE-END.md`) → klucz na wiedzy ogólnej: wiersz `wiedza-ogólna: <co i skąd, np. IADT 2020 — szyna 2 tyg. po replantacji>` + ostrożne sformułowanie w blokach + wpis do `praca/BLEDY-<p>.txt` (`endNN s.N | co mówi książka | jak jest dziś | ID`). Najprościej: popraw pytanie tak, by nie zależało od spornej tezy (np. zmień opcję-dystraktor, która dziś byłaby prawdziwa).

**Reguły formy tylko raportujesz** (`uwaga: <KOD> — uzasadnienie`), nie przebudowujesz pytań stylistycznie:
- K1 klucz najdłuższy, K3 klucz „wszystkie wymienione”, K4 „Zaznacz”/wersaliki/meta-odwołanie, W2, W5.
- Poprawiasz je TYLKO, gdy podpowiadają odpowiedź: **W1** (klucz SBA > 1,2 × średnia dystraktorów i najdłuższy — wyraźnie odstaje) oraz **W4** (zestaw: klucz = dokładnie stwierdzenia obecne w ≥ 3 opcjach — trafialny bez wiedzy; napraw, zmieniając JEDEN zestaw-dystraktor, bez ruszania klucza i stwierdzeń). Jeśli uznasz, że w danym przypadku nie podpowiada — `uwaga: W1 — …`.
- Kontrakt UFO: w zestawach opcje wyłącznie `1, 2 i 4` / `tylko 3` / `wszystkie wymienione`; „żadne z wymienionych” w zestawie nie przejdzie (K2) — zamień na inny zestaw (zmiana-treści). „powyższe/poniższe” → „wszystkie wymienione”.

## 3. Pisanie UFO = audyt (jedno przejście)
Bloki wg standardu (SBA: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE dla każdej opcji poza kluczem, PUŁAPKA opcjonalnie, KONTRAST opcjonalnie; zestaw: ZASADA, WYJAŚNIENIE ≤ 300 zn. jedno zdanie, STWIERDZENIA `n | P/F | etykieta | uzasadnienie | korekta`, PIVOT `numer | kryterium`). Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych „Trafne: …”.

**Każdy blok ma dowód z książki** w PROJEKT:
`dowód: [end13 s.243] „dosłowny cytat, co najmniej 6 słów”`
- endNN = rozdział, s.N = numer ze znacznika `[s.N]`, pod którym fragment leży (skrypt podpowie właściwy). Jedna myśl = jeden wiersz. Kopiuj z wyniku `grep` (OCR bywa rozstrzelony: „stosow anym i” — możesz poprawić same spacje, skrypt ignoruje spacje i interpunkcję; słów i liter nie zmieniaj).
- Dowód ma pokrywać klucz ORAZ każdy fakt w blokach, który nie wynika z treści pytania. Zwykle 2–4 dowody na pytanie.
- Brak dowodu albo książka mówi co innego → popraw pytanie albo oznacz `do-recenzji: <powód>` (+ `wiedza-ogólna:` gdy klucz stoi poza książką).

**Checklista korektora — stosujesz przy pisaniu każdego zdania:**
1. Siła zdania = siła źródła: książka mówi „zwykle/może/zaleca się/często” → blok NIE mówi „zawsze/wyklucza/jedyny/konieczny/nie da się” i nie stawia strzałki „→” jak przy pewnym skutku.
2. Zero mechanizmów, „bo”, skutków bez pokrycia w dowodzie. Fakt spoza książki → `wiedza-ogólna:` i ostrożne sformułowanie („opisuje się”, „zalecenia wskazują”).
3. Opinia autora lub wynik jednego badania ≠ reguła ogólna (do Zasady nie trafia; w Wyjaśnieniu „w badaniach…”).
4. Komentarz do każdej błędnej opcji obala dokładnie jej fałszywy element, z jej kwalifikatorem (zawsze, wyłącznie, tylko, każdy, natychmiast, bez…).
5. PIVOT = najsilniejszy dystraktor; akapit 1 Wyjaśnienia go odcina (dane z trzonu → kryterium → decyzja; ≤ 70 słów; 1–3 boldy).
6. Pułapka nie powtarza Zasady od drugiej strony; Zasada działa jako fiszka (zrozumiała bez pytania, ≤ 140 zn.).
7. Liczby, progi, jednostki, stężenia, czasy — zgodne z dowodem co do cyfry.
8. Zero liter opcji, nazwisk autorów i słów „książka/podręcznik/źródło/materiał/rozdział” w blokach. Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"` w blokach.

## 4. Format `praca/<p>.txt`
Szkielet: `cd tools && python3 ufo3_build.py export ../kolejka/<p>.jsonl --out ../scratch/<p>.export.txt` (nagłówki ID, TEMAT, TYP, PYTANIE z opcjami A.–E., KLUCZ). Wzór pól: `ref/wzorce-ufo3.txt`. Bloki oddzielone linią `---`. Na końcu każdego bloku:
```
PROJEKT:
dowód: [end05 s.62] „…”
wiedza-ogólna: …            (gdy trzeba)
zmiana-treści: … → … — …    (gdy trzeba)
korekta: klucz b → d — …    (gdy trzeba)
do-recenzji: …              (gdy trzeba)
uwaga: K1 — …               (uzasadnienie WARN z check_tresc; także uwaga: E0x — … dla WARN audytu)
```
Treść pytania w `PYTANIE:` przepisz z kolejki dosłownie (zmieniasz tylko to, co opisuje zmiana-treści). Pisz plik kawałkami po 6–10 pytań (Write, potem dopisywanie `cat >> … <<'KONIEC'`). Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii ani skryptów.

## 5. Bramki — wszystkie muszą przejść (poprawiaj, aż przejdą)
`bash tools/bramki.sh <p>` uruchamia kolejno:
1. `check_tresc` — 0 FAIL, 0 WARN bez `uwaga:`;
2. `verify_end` — 0 błędów, 0 ostrzeżeń;
3. `ufo3_build` — 0 BŁĄD;
4. `audit_gate` (ufo3_audit) — 0 FAIL, każdy WARN E0x z `uwaga: E0x — uzasadnienie` (WARN najpierw próbuj poprawić; uzasadnienie tylko, gdy poprawka zaszkodziłaby treści).

## 6. Przejście korektora (przed oddaniem)
Po przejściu bramek przeczytaj JESZCZE RAZ każdy blok obok jego dowodów i odhacz checklistę z sekcji 3 (punkty 1–7). Każde zdanie bez pokrycia albo mocniejsze niż książka → popraw (i ponownie bramki). Zapisz w `raporty/<p>.korektor.txt`, ile zdań poprawiłeś.

## 7. Raport
`raporty/<p>.md`:
- wiersz: `partia | pytań | zmienione treści | zmienione klucze | wiedza-ogólna | do-recenzji | WARN uzasadnione | poprawki korektora`
- lista `ID — zmiana treści w 1 zdaniu` (każda),
- lista `ID — do-recenzji: powód`,
- `praca/BLEDY-<p>.txt` — nowe błędy/nieaktualności książki.

Zwróć ≤ 200 słów: liczby z wiersza, zmienione klucze (ID + powód), 3 najczęstsze problemy, problemy systemowe.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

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

_[Claude used Bash]_

**Claude created `KARTA-RECENZENTA-END.md`**

```markdown
# Karta ślepego recenzenta — endodoncja, pytania autorskie + bloki UFO 3.0.2

Recenzujesz próbkę jednej partii. Nie widzisz plików pisarza: NIE otwierasz `praca/`, `out/`, `kolejka/`,
`raporty/` ani recenzji innych partii. Masz tylko pliki wskazane niżej i książkę.

Katalog: `/home/claude/end`. Próbka: `recenzja/<p>/` (albo `recenzja/<p>-pelna/` przy eskalacji).
Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, 2011 — `src/endNN.txt`
(END-NN = rozdział NN, znaczniki stron `[s.N]`). Pola minowe (gdzie książka jest nieaktualna): `ref/POLA-MINOWE-END.md`.
Standard bloków (do etapu 2): `ref/STANDARD-UFO-3.0.md`, sekcje 1 i 3.

## Etap 1 — rozwiązanie bez klucza (najpierw, bez zaglądania do etapu 2)
Plik `etap1.txt`. Każde pytanie rozwiąż sam, wolno sprawdzać w książce. Klucz = prawda kliniczna dziś
(gdy książka jest nieaktualna, odpowiadasz wg aktualnej wiedzy). Zapisz `odpowiedzi.txt` — wiersz na pytanie:
`ID | litera | pewność (wysoka/średnia/niska) | druga obronna odpowiedź: brak | litera — dlaczego`
Dopiero po zapisaniu całego pliku odpowiedzi przechodzisz do etapu 2.

## Etap 2 — bloki z książką obok
Plik `.etap2.txt` (klucz + bloki). Dla każdego pytania przeczytaj każde zdanie bloków obok książki (`grep -n`).
Zarzuty zapisz w `zarzuty.txt`, wiersz na zarzut:
`ID | KOD | krytyczny: tak/nie | blok i zdanie (krótko) | co mówi książka: [endNN s.N] „cytat” albo wiedza ogólna | propozycja poprawki`

Kody (Z = krytyczne):
- Z1 zdanie mocniejsze niż książka (książka „zwykle/może/zaleca się” → blok „zawsze/wyklucza/jedyny/konieczny”, strzałka → przy niepewnym skutku);
- Z2 fakt, mechanizm, „bo”, skutek bez pokrycia w książce i nieoczywisty;
- Z3 komentarz do błędnej opcji mija jej fałszywy element (albo gubi jej kwalifikator);
- Z4 druga obronna odpowiedź / klucz wątpliwy;
- Z5 treść nieaktualna podana jako dziś obowiązująca (płukanie, terminologia AAE, NiTi, endometria, IADT 2020, chirurgia, wybielanie, preparaty formaldehydowe…);
- Z6 liczba, próg, jednostka, stężenie, czas niezgodne z książką/aktualną wiedzą;
- D drobne: Pułapka powtarza Zasadę, Zasada nie działa jako fiszka, PIVOT nie jest najsilniejszym dystraktorem, styl, zbędne zdanie.

Jedno pytanie może mieć kilka zarzutów. Brak zarzutów → wiersz `ID | OK`.
Zarzut tylko z konkretnym zdaniem i podstawą. Nie zgłaszasz stylu jako krytycznego.

## Zwrot (≤ 150 słów)
Liczba pytań; zgodność etapu 1 z kluczem (ile rozbieżnych, ID); liczba pytań z ≥ 1 zarzutem krytycznym (ID);
najczęstszy typ zarzutu.

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

13 pisarzy pracuje równolegle, po jednej partii na każdego (p01–p13, od 42 do 55 pytań). Każdy sam pobiera swoją partię SELECT-em, sprawdza kopię hashami z bazą, pisze bloki z dowodami z książki i przepuszcza je przez bramki: check_tresc, verify_end, build i audit_gate.

Przed startem sprawdziłem cały łańcuch na jednym pytaniu (end-13-050). Bramki przechodzą, a próbny UPDATE z ROLLBACK zmieścił się w ograniczeniu bazy na format bloków i dał wpis do `question_edits`. Po wycofaniu w bazie nic się nie zmieniło. Kopia narzędzi i kart leży w `Endodoncja/_claude_praca/`. Gdy partie będą wracać, puszczę ślepą recenzję próbek.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p03 przeszła bramki u mnie. Ślepa recenzja jej próbki właśnie ruszyła, a pozostałe 12 partii jest jeszcze w pisaniu.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p06 przeszła bramki. Ślepa recenzja jej próbki (6 pytań, w tym 2 oznaczone do recenzji) właśnie ruszyła. p03 jest na etapie ślepej recenzji, a pozostałe 11 partii wciąż się pisze.

## Assistant

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used SendMessage]_

Recenzent p03 skończył etap 1 i dostał bloki do etapu 2. Na razie nie porównuję jego odpowiedzi z kluczem, zrobię to po etapie 2. Recenzja p06 i pozostałe 11 partii są w toku.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzent p06 dostał etap 2. Oba recenzenci (p03 i p06) pracują nad blokami, a pisanie pozostałych 11 partii trwa.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p04 przeszła bramki: 50 pytań, 8 zmienionych treści, żadnego zmienionego klucza. Ruszyła ślepa recenzja jej próbki (8 pytań, w tym 3 oznaczone do recenzji). Recenzje p03 i p06 są na etapie 2, a pozostałe 10 partii wciąż się pisze.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

**Claude created `KARTA-KOREKTORA-END.md`**

```markdown
# Karta korektora — korekta CAŁEJ partii po eskalacji (endodoncja, own, UFO 3.0.2)

Próbka ślepej recenzji partii przekroczyła próg zarzutów krytycznych (> 15% pytań), więc korygujesz
WSZYSTKIE pytania partii, nie tylko próbkę. Nie pisałeś tych bloków — czytasz je świeżym okiem.

Katalog `/home/claude/end`. Plik do korekty: `praca/<p>.txt` (bloki + PROJEKT z dowodami pisarza).
Zarzuty z próbki (wzorzec błędów): `recenzja/<p>/zarzuty.txt`. Książka: `src/endNN.txt` (`[s.N]`).
Pola minowe: `ref/POLA-MINOWE-END.md`. Zasady pisarza (obowiązują też Ciebie): `ref/KARTA-PISARZA-END.md`
(sekcje 2–5). Standard: `ref/STANDARD-UFO-3.0.md`.

## Co robisz z każdym pytaniem
Czytasz każde zdanie bloków (ZASADA, WYJAŚNIENIE, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST)
obok dowodów z PROJEKT i — gdy dowodu brak — obok książki (`grep -n`). Szukasz:
- Z1 zdanie mocniejsze niż książka (zwykle/może/zaleca się → zawsze/wyklucza/jedyny/konieczny; „→” przy niepewnym skutku; „reguła” zamiast „najczęściej”);
- Z2 fakt, mechanizm, „bo”, skutek bez pokrycia (ani w dowodzie, ani w treści pytania) → usuń zdanie albo dodaj dowód; gdy to wiedza ogólna, `wiedza-ogólna:` + ostrożne sformułowanie;
- Z3 komentarz do błędnej opcji nie obala dokładnie jej fałszywego elementu albo gubi jej kwalifikator;
- Z4 druga obronna odpowiedź → minimalna zmiana treści (zmiana-treści:, ew. korekta:), jak w karcie pisarza;
- Z5 treść nieaktualna podana jako dzisiejsza; Z6 liczby/progi/jednostki niezgodne z dowodem;
- drobne: Pułapka powtarza Zasadę, Pułapka jako ogólna strategia testowa (usuń), Zasada nie działa jako fiszka.

Poprawiasz w miejscu (Edit na `praca/<p>.txt`). Treść pytania zmieniasz tylko na zasadach karty pisarza.
Każda Twoja poprawka → w PROJEKT tego pytania wiersz `korekta-bloku: <KOD> — co zmieniono`.
Dla pytań z `recenzja/<p>/zarzuty.txt`: jeśli w PROJEKT nie ma jeszcze wiersza `recenzja:` dla danego
zarzutu, dopisz `recenzja: <KOD> przyjęty — co zmieniono` albo `recenzja: <KOD> odrzucony — powód`.

## Bramki
`bash tools/bramki.sh <p>` → „BRAMKI <p>: OK” (dodane dowody muszą przejść verify_end).

## Zwrot (≤ 120 słów)
Ile pytań skorygowanych, liczba poprawek wg kodów (Z1…Z6, D), zmienione treści/klucze (ID), potwierdzenie bramek.
Zapisz też `raporty/<p>.korekta-calosci.txt` z listą `ID | KOD | co zmieniono`.

```

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Na razie eskalacja jest w dwóch partiach: p03 (2 z 5 pytań próbki, 40%) i p06 (1 z 6, 17%). Klucze w obu próbkach zgadzały się w 100%, ale zarzuty krytyczne przekroczyły próg 15%. Dlatego obie partie idą do korekty w całości.

- **p06:** korektora, który nie pisał tych bloków, już uruchomiłem.
- **p03:** pisarz najpierw kończy poprawki po zarzutach z próbki, potem korektę całości dostanie świeży korektor.
- **p01 i p04:** ich recenzenci są na etapie 2.
- **p09:** recenzja próbki w toku (etap 1).
- **Pisanie:** trwa jeszcze 8 partii: p02, p05, p07, p08, p10, p11, p12, p13.

## Assistant

_[Claude used Agent]_

Pisarz p03 przyjął wszystkie 7 zarzutów z próbki, a bramki p03 przechodzą. Korekta całej partii p03 ruszyła; robi ją korektor, który nie pisał tych bloków. Korekta p06, recenzje p01, p04 i p09 oraz pisanie 8 partii są w toku.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p02 przeszła bramki: 50 pytań, 12 zmienionych treści, 0 zmienionych kluczy. Jej ślepa recenzja ruszyła (próbka 6 pytań).

Jedna rzecz do raportu: trzon end-05-009 przypisuje twierdzenie autorce książki („według Arabskiej-Przedpełskiej”). Pisarz zostawił go bez zmian. Wpisuję go jako uwagę dotyczącą formy, bo zasady nie każą tego poprawiać.

W toku są:
- korekta całości p03 i p06;
- recenzje p01, p04 i p09;
- pisanie 7 partii: p05, p07, p08, p10, p11, p12, p13.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Partie p05 i p10 przeszły bramki; zmieniona jest treść 10 i 7 pytań, żaden klucz się nie zmienił. Obie są teraz na etapie 1 ślepej recenzji.

W p10 (stany nagłe, END-15) pisarz oznaczył do recenzji 6 pytań. Według niego to najbardziej nieaktualny rozdział książki: antybiotyki, profilaktyka zapalenia wsierdzia, leczenie otwarte i dewitalizacja. Wszystkie 6 pytań weszło do próbki.

W toku są:
- korekta całości p03 i p06;
- recenzje p01, p02, p04 i p09;
- pisanie 5 partii: p07, p08, p11, p12 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Agent]_

_[Claude used Agent]_

Partia p12 przeszła bramki: 46 pytań, 15 zmienionych treści, 2 zmienione klucze. Jej ślepa recenzja ruszyła. Zmiany kluczy dotyczą urazów, gdzie książka jest sprzed wytycznych IADT 2020:

- **end-20-003 (b → d):** gdy ząb był ponad 60 min na sucho, martwą ozębną usuwa się dziś mechanicznie gazikiem, a nie kwasem cytrynowym z fluorkiem. Pytanie jest oznaczone do recenzji klinicznej.
- **end-20-006 (d → c):** przy złamaniu korzenia w części środkowej szyna zostaje 4 tygodnie, a nie 6–12.

Eskalacje: korekta całości objęła też p01, bo w próbce 1 z 6 pytań, czyli 17%, miało zarzut krytyczny. Dotyczy to więc już partii p01, p03, p04 i p06. We wszystkich próbkach odpowiedzi recenzentów zgadzają się z kluczem w 100%; progi przekraczają wyłącznie zarzuty do bloków.

W toku są:
- etap 2 recenzji p02 i p09;
- etap 1 recenzji p05, p10, p11 i p12;
- pisanie trzech partii: p07, p08 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzent p05 zapisał odpowiedzi do 7 pytań bez klucza i dostał już bloki do sprawdzenia z książką. Poza tym w toku są:

- korekta całych partii p01, p03, p04 i p06;
- recenzje próbek p02, p09, p10, p11 i p12;
- pisanie partii p07, p08 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p07 przeszła bramki: 50 pytań, w tym 12 ze zmienioną treścią, żadna litera klucza się nie zmieniła. Ślepa recenzja próbki p07 ruszyła; to 8 pytań, z czego 3 pisarz oznaczył do recenzji.

W dwóch pytaniach pisarz poprawił tekst opcji-klucza, bo w dotychczasowym brzmieniu był dziś błędny:

- **end-13-008:** zamiast wielokrotnego użycia powyżej 30 razy opcja mówi teraz, że pilniki 08–10 są jednorazowe.
- **end-13-015:** wiertła Gates-Glidden nr 2 i 3 to odpowiedniki pilników 70 i 90. Książka podaje 60 i 80, więc to kolejny wpis na liście błędów książki.

Z pisania zostały już tylko partie p08 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzent p10 zapisał odpowiedzi do 11 pytań i dostał już bloki do etapu 2. Przy end-15-013 wskazał opcję E jako możliwą drugą odpowiedź. Rozstrzygnę to, gdy porównam jego odpowiedzi z kluczem po etapie 2.

W toku są jeszcze:
- pisanie partii p08 i p13;
- korekta całych partii p01, p03, p04 i p06;
- recenzje próbek p02, p05, p07, p09, p11 i p12.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzent p11 zakończył etap 1 i dostał bloki do etapu 2. W trzech pytaniach widzi możliwą drugą obronną odpowiedź: end-16-031, end-17-010 i end-16-023. Jeśli po przeczytaniu bloków nadal tak uzna, zgłosi je jako zarzuty krytyczne.

Pozostałe zadania nadal trwają:
- pisanie p08 i p13,
- korekta całości p01, p03, p04 i p06,
- recenzje próbek p02, p05, p07, p09, p10 i p12.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used SendMessage]_

W p02 próbka przeszła bez eskalacji: odpowiedzi recenzenta pokryły się z kluczem w 6 na 6 pytań i nie było zarzutów krytycznych. Pisarz p02 rozpatruje teraz 4 drobne uwagi. W end-05-007 dopilnuje, żeby bloki nie przedstawiały przykrycia bezpośredniego jako jedynego standardu.

Recenzent p12 dostał już etap 2. W etapie 1 widział możliwą drugą obronną odpowiedź w end-20-003 i end-20-020.

W toku są jeszcze:
- pisanie p08 i p13;
- korekta całości p01, p03, p04 i p06;
- recenzje próbek p05, p07, p09, p10 i p11.

## Assistant

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Kolejne dwie próbki są ocenione:

- **p09:** 3 z 7 pytań próbki (43%) mają zarzut krytyczny, wszystkie Z1. Blok podawał jako fakt opinię części autorów albo przypuszczenie z książki. Dlatego p09 idzie do korekty w całości; korektor już pracuje.
- **p05:** 1 z 7 (14%), czyli poniżej progu, bez eskalacji. Pisarz poprawia end-09-003, gdzie komentarz nie obalał opcji D, oraz 5 drobnych uwag.

Klucze w obu próbkach zgadzają się w 100%.

W toku są:
- pisanie partii p08 i p13;
- korekty całości p01, p03, p04, p06 i p09;
- recenzje próbek p07, p10, p11 i p12;
- poprawki po recenzji w p02 i p05.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Pisanie skończone, wszystkie 13 partii przeszło bramki. Na razie zmieniłem 4 klucze:

- **end-17-010** b → d: perforację zamyka się dziś MTA.
- **end-20-003** b → d: martwą ozębną usuwa się mechanicznie, zgodnie z IADT 2020.
- **end-20-006** d → c: przy złamaniu korzenia szyna na 4 tygodnie.
- **end-24-013** a → b: przy zmianie niegojącej się dłużej niż rok postępowaniem z wyboru jest resekcja z kiretażem.

Piąta proponowana zmiana to end-13-044 b → a. Pisarz uznał, że 3% wody utlenionej przy otwartym wierzchołku nie ma we współczesnych protokołach, i zastąpił ją 1,5% podchlorynem. Wszystkie pięć pytań jest na liście do recenzji klinicznej.

Partie p02, p03, p04, p05 i p06 są zamknięte (recenzja i korekty) i właśnie wchodzą do bazy, po 10 pytań na transakcję.

W toku są:
- korekty całości p01, p07, p09, p10, p11 i p12;
- ślepe recenzje próbek p08 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Korekta całej partii p01 się skończyła: 18 poprawek w 12 pytaniach, klucze bez zmian. p01 przeszła bramki i trafia do bazy.

Na listę do recenzji klinicznej dopisałem end-01-018. Korektor zostawił w nim stwierdzenie 1, bo opiera się na tym, gdzie książka lokalizuje dany rodzaj zębiny, a to miejsce jest sporne.

Recenzent p13 skończył etap 1 i dostał bloki do etapu 2. Przy end-24-013 wskazał obronę starej odpowiedzi A z książki. To pytanie ma już zmieniony klucz i jest na liście do recenzji klinicznej.

W toku:
- **Wsad do bazy:** p01, p02, p03, p04, p05 i p06.
- **Korekty całości:** p07, p09, p10, p11 i p12.
- **Recenzje:** p08 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzent p08 skończył etap 1 i dostał bloki do etapu 2. W end-13-044 widzi dwie obronne odpowiedzi: B według książki (3% wody utlenionej) i A według dzisiejszej wiedzy (1,5% podchloryn sodu). W etapie 2 oceni, czy B wciąż się broni. Jeśli tak, zgłosi to jako zarzut krytyczny z propozycją minimalnej zmiany.

W toku są nadal:
- wsad do bazy partii p01–p06,
- korekty całości p07, p09, p10, p11 i p12,
- etap 2 recenzji p08 i p13.

## Assistant

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Korekta całej partii p09 jest gotowa: 27 poprawek w 17 pytaniach, bramki przechodzą, a partia właśnie wchodzi do bazy.

Recenzja próbki p13 dała 2 z 10 pytań z zarzutem krytycznym, czyli 20%, więc p13 też trafia do korekty w całości:
- **end-23-016:** Zasada uczy długoczasowego wypełnienia Ca(OH)₂ do 10 miesięcy jak dzisiejszego standardu.
- **end-24-013:** trzon prawie dosłownie powtarza warunki, w których książka dopuszcza sam kiretaż, więc broni się też stara odpowiedź.

Klucze w próbce p13 zgadzają się w 100%.

W toku:
- **wsad do bazy:** p01–p06 i p09;
- **korekty całości:** p07, p10, p11, p12 i p13;
- **ślepa recenzja:** etap 2 próbki p08.

## Assistant

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used SendMessage]_

p02 jest w bazie częściowo: pliki 011, 013 i 014 weszły i 30 pytań się zgadza (0 rozjazdów).

- **012 (10 pytań, end-04-007…016)** zatrzymał klasyfikator. Zgodnie z zasadą nie ponawiam go i na koniec trafi do zbiorczego pliku do ręcznego wgrania.
- **015 (10 pytań, end-05-016…025)** nie został zatrzymany przez klasyfikator. Zapytanie ucięło się przy wysyłce, więc transakcja się nie wykonała. Ten plik wgram jeszcze raz.

W p08 próbka wyszła bez eskalacji: 1 z 10 pytań z zarzutem krytycznym, klucze 10/10 zgodne. Pisarz poprawia zgłoszone uwagi.

W toku:
- wsad p01, p03, p04, p05, p06 i p09;
- korekty całości p07, p10, p11, p12 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

p04 i p06 są w bazie. Z p04 weszły pliki 031–034 (40 pytań); plik 035 (10 pytań) zatrzymał klasyfikator, więc dołącza do zbiorczego pliku do ręcznego wgrania razem z 012. Z p06 weszło wszystkie 42 pytania (pliki 051–055).

Hashe tego, co weszło, sprawdzę zbiorczo po zakończeniu wsadu.

W toku:
- wsad p01, p03, p05, p08, p09, p10 i p11 oraz ponowne wgranie pliku 015;
- korekty całości p07, p12 i p13.

## Assistant

Partia p01 jest w bazie w całości: 50 pytań w 5 plikach, bez blokad i błędów. Hashe wszystkich wgranych paczek sprawdzę zbiorczo po zakończeniu wsadu.

Na razie w bazie są:
- p01 i p06 w całości;
- 30 pytań z p02 (plik 015 idzie ponownie, 012 zablokowany);
- 40 pytań z p04 (plik 035 zablokowany).

W toku:
- wsad p03, p05, p08, p09, p10 i p11;
- korekty całości p07, p12 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Korekta całej partii p12 jest gotowa: 36 poprawek w 27 pytaniach, bramki przechodzą, klucze bez zmian. Partia właśnie wchodzi do bazy (pliki 121–125).

Ze zmian w treści:
- **end-20-003:** w trzonie jest teraz dopisek „zgodnie z aktualnymi zaleceniami (IADT 2020)”.
- **end-20-020:** trzon dotyczy zęba replantowanego w ciągu 30 minut, a stwierdzenie 5 o resorpcji zostało zastąpione.

Korektor złapał też błąd pisarza: w end-20-020 opis zmiany nie zgadzał się z treścią pytania. Teraz jest poprawny.

W toku:
- wsad p03, p05, p08, p09, p10, p11 i p12;
- korekty całości p07 i p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Korekta całej partii p07 skończona: 30 poprawek w 23 pytaniach, bramki przechodzą. Litery kluczy zostały te same, a cztery pytania mają zmienioną treść. Przykład: w end-13-004 stwierdzenie 4 jest teraz jednoznacznie fałszywe. p07 właśnie wchodzi do bazy (pliki 071–075).

Nie skończyła się już tylko korekta całości p13. W toku jest jeszcze wsad partii p03, p05, p07, p08, p09, p10, p11 i p12.

## Assistant

_[Claude used Bash]_

p09 jest w bazie w całości (pliki 091–095, 50 pytań). Z p03 i p05 weszło po 33 i 30 pytań. Cztery pliki zostały przerwane w trakcie wysyłania i nic z nich nie zapisano: 025, 041, 043 i 044.

Zgodnie z zasadą traktuję te cztery pliki jak zablokowane i nie ponawiam ich. Na liście do ręcznego wgrania jest teraz 6 plików (60 pytań): 012, 025, 035, 041, 043 i 044. Na koniec skleję je w jeden `WSZYSTKO_JEDNYM_RUCHEM.sql`.

Plik 015 wgrywam drugi raz, bo za pierwszym razem zapytanie się ucięło, a klasyfikator go nie zatrzymał.

W toku:
- wsad p07, p08, p10, p11 i p12 oraz ponowne wgranie 015;
- korekta całości p13.

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Agent]_

Wsad idzie dalej:
- **p10:** cała partia jest w bazie (48 pytań).
- **015:** ponowna próba się udała, więc p02 brakuje już tylko zablokowanego pliku 012.
- **074:** wgrałem sam, weszło 10 pytań z p07.

Pliki 075, 123, 124 i 125 wgrywa teraz kolejna paczka. 123 to jedna z prób uciętych przy wysyłce, a pozostałe trzy jeszcze nie były uruchamiane.

Do ręcznego wgrania jest teraz 9 plików, czyli 90 pytań: 012, 025, 035, 041, 043, 044, 072, 073 i 122.

Wciąż trwają wsad p08 i p11 oraz korekta całości p13.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

Korekta całej partii p13 jest skończona. Recenzja i korekty wszystkich 13 partii są zamknięte, a SQL jest wygenerowany dla całych 644 pytań.

Wychodzi 151 pytań ze zmienioną treścią i 6 zmienionych kluczy: end-13-044, end-17-010, end-20-003, end-20-006, end-23-016 i end-24-013. Do recenzji klinicznej idą 34 pytania.

W toku jest wsad do bazy: pliki p08 i p11, p13 oraz 075 i 123–125. Wgrane paczki sprawdzę zbiorczo hashami.

## Assistant

Pliki 075, 123, 124 i 125 weszły bez błędów, łącznie 36 pytań. Partie p07 i p12 są w bazie w całości poza plikami zablokowanymi (072 i 073 z p07, 122 z p12). Te trzy pliki trafią do zbiorczego pliku do ręcznego wgrania.

Czekam jeszcze na wsad p08, p11 i p13. Potem robię kontrolę hashy wszystkich wgranych paczek i składam plik z zablokowanymi.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Kontrola zbiorcza przeszła. W bazie jest 509 pytań own z blokami v3. To dokładnie te pytania, które miały wejść, i zgadzają się z plikami co do znaku (trzon, opcje, klucz, temat, Zasada, Wyjaśnienie): 0 rozjazdów.

Brakuje jeszcze 135 pytań:
- **90 pytań** w 9 plikach zatrzymanych przez klasyfikator: 012, 025, 035, 041, 043, 044, 072, 073 i 122. Trafią do jednego pliku do ręcznego wgrania.
- **45 pytań** z p13 w plikach 132–136. Poprzedni agent wgrywający te pliki przerwał pracę z błędem API, więc wgrywa je teraz nowy.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

Wgraj w Supabase → SQL Editor (projekt `unfcpipxraiyacyzqanh`) plik `Endodoncja/WSZYSTKO_JEDNYM_RUCHEM.sql`: to 10 zablokowanych przez klasyfikator paczek, razem 100 pytań. Na końcu pliku jest SELECT, który powinien zwrócić v3 = 644. Gdy skończysz, napisz „wgrane”, a ja zweryfikuję hashe. Pozostałe 544 pytania są już w bazie, zweryfikowane, 0 rozjazdów.

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

Kopię całej pracy zapisałem w `Endodoncja/_claude_praca/`. W bazie są 544 z 644 pytań, zweryfikowane hashami: 0 rozjazdów.

Brakujące 100 pytań to 10 paczek zatrzymanych przez klasyfikator, zebranych w `Endodoncja/WSZYSTKO_JEDNYM_RUCHEM.sql`. Ten plik trzeba wgrać ręcznie w SQL Editorze; na jego końcu SELECT powinien zwrócić v3 = 644. Napisz „wgrane”, gdy to zrobisz.

Do tego czasu robię jeszcze jedną ślepą rundę kontrolną na 40 pytaniach: tych ze zmienionym kluczem albo treścią po pierwszej recenzji oraz tych z listy do recenzji klinicznej. Potem składam raport końcowy.

## Assistant

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `RAPORT-END-OWN-UFO3.md`**

```markdown
# Endodoncja — pytania autorskie: wyjaśnienia UFO 3.0.2 (raport końcowy)

Data: 2026-10-26 · Supabase `unfcpipxraiyacyzqanh` · tematy END-01…END-24, `source='own'`
Źródło: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, Bestom 2011 (24 rozdziały TXT, znaczniki stron; END-NN = rozdział NN). Pytania CEM (105) nie były ruszane.

## 1. Liczby

| | |
|---|---|
| Pytania own aktywne | 644 |
| Z blokami UFO v3 w bazie | **__V3__ / 644** |
| Weryfikacja z plikami (hash trzonu, opcji, klucz, temat, wersja, md5 takeaway i correctReason) | **__ROZJAZDY__ rozjazdów** (agregat md5 po wszystkich pytaniach = oczekiwany); `question_edits`: __EDITS__ wpisów (źródło `end-own-ufo3-2026-10-26`); `topics.question_count` zgodne z liczbą aktywnych w 24/24; CEM (105) nietknięte; 0 wyłączonych |
| Wsad przez MCP | 55 plików (544 pytania) |
| Zablokowane przez klasyfikator → `WSZYSTKO_JEDNYM_RUCHEM.sql` (wgrał użytkownik) | 10 plików, 100 pytań: end-04-007…016, end-06-019…028, end-08-013…032, end-09-001…007 + end-10-001…013, end-12-011…017 + end-13-001…013, end-18-011 + end-19-001…009, end-21-011…012 + end-22-001…008 |
| Typy | 431 SBA, 213 `statement_set` |
| Zmieniona treść (trzon/opcje/klucz) | **151** pytań; stara wersja w `question_edits` |
| Zmienione klucze | **6** (lista niżej) |
| Wiersze `wiedza-ogólna` | 182 pytania |
| Do recenzji klinicznej | 37 pytań |
| `blocks_status` | `draft`, `blocks_source = writer` |

Zmienione treści per partia: p01 10 · p02 12 · p03 8 · p04 8 · p05 10 · p06 7 · p07 14 · p08 16 · p09 8 · p10 10 · p11 16 · p12 15 · p13 17.

Główne przyczyny zmian treści: **W4** (klucz zestawu = stwierdzenia obecne w ≥ 3 opcjach, trafialny bez wiedzy; ok. 60 pytań, naprawa jednym zestawem-dystraktorem, klucz i stwierdzenia bez zmian), **druga obronna odpowiedź wg dzisiejszej wiedzy** (dystraktor, który był fałszywy tylko wg książki z 2011 r.), **prawdziwe stwierdzenie/klucz stojący na nieaktualnej tezie** (zastąpione faktem prawdziwym dziś), błędy zapisu. Reguły formy (K1 klucz najdłuższy, K3, W2, W5) tylko raportowane w `uwaga:` — bez przebudowy.

### Zmienione klucze
- **end-13-044** b → a — płukanie kanału zęba z niedojrzałym wierzchołkiem: dziś niskie stężenie NaOCl (ok. 1,5%) pod małym ciśnieniem (AAE/ESE); książka: 3% H₂O₂. Opcja A przeredagowana, trzon „Według współczesnych zaleceń…”.
- **end-17-010** b → d — perforacja korzenia: zamknięcie MTA/bioceramiką i kontynuacja leczenia; książka: hemisekcja lub ekstrakcja. Trzon doprecyzowany (niewielka perforacja w 1/3 środkowej).
- **end-20-003** b → d — ząb > 60 min na sucho przed replantacją: mechaniczne usunięcie martwej ozębnej gazikiem (IADT 2020); książka: kwas cytrynowy + fluorek. Trzon z dopiskiem „zgodnie z aktualnymi zaleceniami (IADT 2020)”.
- **end-20-006** d → c — złamanie korzenia w 1/3 środkowej: szyna 4 tyg. (IADT 2020); książka: 6–12 tyg.
- **end-23-016** d → a — wkładka Ca(OH)₂ po replantacji do ok. 1 mies., potem wypełnienie ostateczne (IADT 2020); książka: „długoczasowe wypełnienie” do 10 mies. Trzon zmieniony.
- **end-24-013** a → b — zmiana niewygojona > 1 rok po prawidłowym leczeniu: resekcja z kiretażem jako postępowanie z wyboru; samodzielny kiretaż to w książce opinia „niektórych autorów”. Trzon bez warunków z s.406.

Klucze, w których litera została, a zmieniła się treść opcji-klucza, by była dziś prawdziwa: end-13-008 (pilniki 08–10 jednorazowe), end-13-015 (GG nr 2/3 ≈ pilnik 70/90 — książka sama sobie przeczy), end-09-001, end-09-003, end-16-023 (pulpotomia częściowa zamiast całkowitej, IADT 2020).

## 2. Ślepa recenzja i eskalacje

Próbka = wszystkie `do-recenzji` + losowe 10% (min. 3). Etap 1 bez klucza, etap 2 bloki z książką; plik z blokami recenzent dostawał dopiero po oddaniu odpowiedzi. Krytyczne = Z1–Z4 zawsze + Z5/Z6 oznaczone przez recenzenta jako krytyczne. Progi: klucze > 5% → ślepa recenzja całej partii; krytyczne > 15% pytań → korekta całej partii (świeży korektor, nie pisarz).

| Partia | Tematy | Próbka | Klucz ≠ | Kryt. | Eskalacja |
|---|---|---|---|---|---|
| p01 | END-01/02 | 6 | 0 | 1 (17%) | korekta całości — 18 poprawek w 12 pyt. |
| p02 | END-03/04/05 | 6 | 0 | 0 | — |
| p03 | END-05/06 | 5 | 0 | 2 (40%) | korekta całości — 28 poprawek w 19 pyt. |
| p04 | END-07/08 | 8 | 0 | 2 (25%) | korekta całości — 11 poprawek w 8 pyt. |
| p05 | END-08/09/10 | 7 | 0 | 1 (14%) | — |
| p06 | END-10/11 | 6 | 0 | 1 (17%) | korekta całości — 18 poprawek w 16 pyt. |
| p07 | END-12/13 | 8 | 0 | 2 (25%) | korekta całości — 30 poprawek w 23 pyt. |
| p08 | END-13 | 10 | 0 | 1 (10%) | — |
| p09 | END-13/14 | 7 | 0 | 3 (43%) | korekta całości — 27 poprawek w 17 pyt. |
| p10 | END-14/15 | 11 | 0 | 2 (18%) | korekta całości — 27 poprawek w 14 pyt. |
| p11 | END-16/17 | 11 | 0 | 3 (27%) | korekta całości — 23 poprawki w 18 pyt. |
| p12 | END-18/19/20 | 7 | 0 | 4 (57%) | korekta całości — 36 poprawek w 27 pyt. |
| p13 | END-21…24 | 10 | 0 | 2 (20%) | korekta całości — 29 poprawek w 20 pyt. |

- Rozbieżność etapu 1 z kluczem: **0 na 102** pytania w próbkach (żadna partia nie przekroczyła progu kluczy).
- **Druga runda ślepa** (koordynator, ponad wymóg): 40 pytań ze zmienionym kluczem/treścią po pierwszej recenzji albo z listy do recenzji klinicznej — **40/40 zgodne z kluczem**; 3 z pewnością średnią (end-13-013, end-13-015, end-20-020 — dopisane do recenzji klinicznej).
- Wszystkie zarzuty z próbek rozpatrzone: wiersze `recenzja: … przyjęty/odrzucony — powód` w PROJEKT. Odrzucone z dowodem m.in.: end-07-003 (liczba 25% jest w książce, s.114), end-20-010 ×2 (oba związki podane wprost, s.365/368).
- Typowe zarzuty krytyczne: **Z1** — opinia „niektórych autorów” albo przypuszczenie z książki podane jako reguła (p09, p10, p13); **Z5** — postępowanie z 2011 r. jako dzisiejszy standard (urazy, metody biologiczne, stany nagłe, wybielanie); **Z2** — liczba/porównanie bez pokrycia (p04); **Z4** — trzon odtwarzający warunki książki, w których broni się stara odpowiedź (end-17-010, end-24-013).

## 3. Do recenzji klinicznej (człowiek) — 37

**Zmienione klucze:** end-13-044, end-17-010, end-20-003, end-20-006, end-23-016, end-24-013.
**Urazy (IADT 2020 vs książka):** end-05-007 (przykrycie bezpośrednie vs pulpotomia częściowa — brak opcji z pulpotomią), end-20-004 (płyn Hanksa „do 4 dni”), end-20-020 (stw. 5: ankyloza vs resorpcja zamienna), end-23-004 (rozróżnienie ankyloza/resorpcja zastępcza), end-16-023 (brzmienie nowej opcji-klucza).
**Metody biologiczne / leczenie (ESE 2019):** end-16-002 (TCE w przykryciu pośrednim), end-16-019, end-16-031 (pierwsza kontrola 3 vs 6 mies.), end-16-026 (adrenalina do hemostazy), end-01-018 (lokalizacja zębiny — korektor zostawił stw. 1).
**Płukanie i medykacja:** end-13-049 (PCA w osadzie — sporne), end-13-050 (EDTA przed CHX — też osad), end-13-053 (HOCl vs OCl⁻, sprzeczność s.233/s.242), end-13-080 (ozon u dzieci i ciężarnych), end-13-087 (pasty kortykosteroidowo-antybiotykowe, „ESE 1994”), end-14-028 („bywa przyczyną” wbrew dosłownej książce).
**Stany nagłe, farmakologia:** end-08-004 (komparator mepiwakainy — prawdopodobny błąd książki), end-08-009 (flumazenil 5–10 µg/kg — ChPL), end-15-005 (udrożnienie otworu zamiast poszerzenia do 25 ISO), end-15-022, end-15-027 (czas antybiotyku po poprawie), end-15-026 (teza słabo potwierdzona — rozważyć utrzymanie pytania).
**Instrumentarium, długość robocza:** end-07-003 (endometr a rozrusznik — brzmienie trzonu), end-10-002, end-10-003 (daty ANSI/ISO — tylko książka), end-10-034 (skład pokrycia RaCe), end-10-039 (limity Mtwo vs jednorazowe użycie), end-13-013 (1 vs 2 mm), end-13-015 (średnice GG), end-13-016 (prędkości LightSpeed).
**Morfologia:** end-01-022 (kamienie miazgi vs zębiniaki — tradycja polskiego podręcznika).

Pełne powody: `praca/p??.txt` (wiersze `do-recenzji:`), zestawienie `raporty/dorec-all.txt` + `raporty/dorec-koordynator.txt` w paczce roboczej.

## 4. Nowe błędy książki i rozbieżności z aktualną wiedzą (ok. 140 wpisów; pełna lista: `claude/end/BLEDY-KSIAZKI-END.md`)

**Błędy zapisu / wewnętrzne sprzeczności:** Gates-Glidden nr 2 = pilnik 60, nr 3 = 80 (s.223) vs średnice 0,50–1,50 mm (s.164); limity użyć narzędzi s.218 vs s.225; gutaperka płynna > 65 °C (s.265) vs 160 °C (s.267); wymiana Ca(OH)₂ co 4–6 tyg. i co 3 mies. w jednym akapicie (s.364); „prostsze związki odbijają mniej światła” (s.353, odwrotnie); 3,6% H₂O₂ bez stężenia wyjściowego nadtlenku mocznika (s.353); szkło-jonomer odradzany jako bariera (s.353) vs zalecany (s.356); działanie NaOCl s.233 vs s.242; przepchnięcie „błędem w sztuce” (s.334) vs opracowanie do otworu anatomicznego z „puff” (s.207); komparator 3% mepiwakainy (s.134); „Prevotella nigresceus” (s.37); „błona” Emdogain (s.388); EndoActivator 3000–8000 Hz (s.241); „tomosynteza lub isodensity” (s.113); „chlorek toluenu” (rozdz. 13, znany).

**Nieaktualne względem wytycznych / współczesnej praktyki:**
- Diagnostyka: polskie podziały pulpopatii i zmian okołowierzchołkowych zamiast AAE; „martwica bardzo rzadka, bez odczynów” (s.70); „kostniwiak” zamiast okołowierzchołkowej dysplazji kostno-cementowej (WHO); rozrusznik jako przeciwwskazanie do testów elektrycznych i endometrów (s.51, s.115); CBCT „rutynowo” i z dużym FOV (s.116, s.124).
- Płukanie i medykacja: 3% H₂O₂ przy otwartym wierzchołku (s.235); zasięg płukania „kilka mm” poza igłę (s.240); PCA jako pewnik (s.243); „0,5% NaOCl nieszkodliwy” (s.234); 40% kwas cytrynowy (s.259); długotrwały Ca(OH)₂ w apeksyfikacji (s.249, s.364, s.399); pasty kortykosteroidowo-antybiotykowe, antyseptyki parujące, dewitalizacja (s.247, s.296–297); brak badań klinicznych ozonu (s.253); 5,25% NaOCl i wysokie stężenia antybiotyków w rewaskularyzacji (s.364–365).
- Wypełnianie: Endomethasone jako „najbardziej powszechny” (s.272); Resilon/Epiphany jako aktualne (s.268, s.274); wysięk jako główna przyczyna niepowodzeń (s.275); brak uszczelniaczy bioceramicznych.
- Instrumentarium: wielokrotne użycie pilników (s.164, s.172–173, s.218); brak NiTi z obróbką cieplną (CM, s.225); zdejmowanie sklepienia wiertłem walcowym wolnoobrotowym (s.216).
- Leczenie biologiczne (ESE 2019): obnażenie próchnicowe „zawsze zakażone” (s.65–66); MTA wymaga dwóch wizyt (s.311); podkłady światłoutwardzalne przeciwwskazane (s.311); płukanie rany solą zamiast NaOCl (s.315); adrenalina do hemostazy (s.318); amputacja ok. 40% powodzeń (s.318); amputacja całkowita po 5–7 dniach od urazu (s.317).
- Stany nagłe: leczenie otwarte do 24 h (s.74, s.298); antybiotyk wg objawów miejscowych (s.74); szeroka profilaktyka IZW, dawka po zabiegu, „dwukrotność dawki terapeutycznej” (s.300–301; AHA 2021/ESC 2023).
- Urazy (IADT 2012 → 2020): szyny 6–12 tyg. przy złamaniu korzenia, 3–6 tyg. przy nadwichnięciu, 6 tyg. po replantacji opóźnionej (s.366–370); kwas cytrynowy + fluorek przed replantacją (s.369); kontrola 6 lat (s.370); resorpcja „po 2–3 latach” w 80% (s.369); martwica po zwichnięciu jako reguła (s.31).
- Wybielanie: termokatalityczne i 30% H₂O₂ z nadboranem (s.354); zęby po urazie wyłączone z wybielania (s.356).
- Chirurgia, odbudowa, endo-perio: samodzielny kiretaż (s.406); torbiel i przepchnięty materiał jako samodzielne wskazanie do resekcji (s.406); immunosupresja bez stopniowania (s.407); 3 mm „usuwa całą deltę” (s.408); replantacja zamierzona „80% resorpcji” (s.410); korony metalowo-ceramiczne jako standard w trzonowcach, wkład jako „wzmocnienie”, amalgamat (UE 2025) (s.374–375); klasyfikacje Simona/Guldenera bez AAP/EFP 2017 (s.385).

## 5. Ryzyka

- Książka ma 15 lat; ok. 28% pytań (182) ma elementy wiedzy ogólnej (aktualne wytyczne zamiast książki) — sformułowane ostrożnie, ale nieweryfikowane z oryginałami wytycznych w sieci (praca offline). Najwięcej w END-13 (płukanie), END-15 (stany nagłe), END-16 (metody biologiczne), END-20 (urazy).
- Klucze stoją na aktualnej wiedzy, nie na książce — student uczący się wyłącznie z podręcznika 2011 może w pytaniach z listy błędów odpowiedzieć inaczej (zamierzone; w kilku trzonach dopisano kotwicę „wg współczesnych zaleceń / IADT 2020” albo „według klasycznego protokołu”).
- Partie bez eskalacji (p02, p05, p08; 151 pytań) — bloki spoza próbek przeszły bramki automatyczne, dowód z książki i przejście korektora pisarza, bez ślepej recenzji bloków. W pozostałych 10 partiach każdy blok przeczytał drugi korektor.
- Wysoki odsetek partii z eskalacją (10/13) wynika głównie z Z1/Z5: pisarze przenosili do Zasady/Pułapki opinie i protokoły z 2011 r. jako reguły. Po korekcie całości nie robiono trzeciej ślepej rundy bloków (tylko druga runda kluczy na 40 pytaniach).
- Kilka trzonów zawiera atrybucję „według części autorów” / „według klasycznego protokołu” (end-12-013 stw. 3, end-15-010, end-16-019, end-16-031) — to nie meta-odwołanie do materiału, ale styl odbiega od CEM; do decyzji.
- `blocks_status = draft` → `reviewed` po decyzji właściciela.

## 6. Pliki

Paczka robocza: `Endodoncja/_claude_praca/end_praca_kopia.tgz` — `praca/` (bloki + PROJEKT z dowodami, BLEDY-p??.txt), `kolejka/` (kopie z bazy, zweryfikowane hashami), `out/` (JSONL), `wsad/` (SQL, expected.jsonl, logi), `recenzja/` (próbki, odpowiedzi, zarzuty, runda 2), `raporty/` (raporty partii, korekty całości, listy do recenzji), `tools/` (kolejka, check_tresc, verify_end, audit_gate, bramki.sh, make_apply_sql, verify_load, verify_agg, probka, wynik_recenzji), `ref/` (karty pisarza, recenzenta, korektora, pola minowe).

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Druga ślepa runda kontrolna wyszła czysto: odpowiedzi recenzenta zgadzają się z kluczem w 40 z 40 pytań, w tym we wszystkich 6 zmienionych kluczach. Do listy recenzji klinicznej dopisałem 3 pytania, przy których recenzent miał średnią pewność: end-13-013, end-13-015 i end-20-020.

Raport końcowy jest gotowy. Brakuje w nim tylko liczb z kontroli całości. Kopia pracy jest zaktualizowana w `Endodoncja/_claude_praca/`.

Czekam teraz na Ciebie: wgraj `Endodoncja/WSZYSTKO_JEDNYM_RUCHEM.sql` w SQL Editorze, a potem napisz „wgrane”. Wtedy sprawdzę wszystkie 644 pytania jednym zbiorczym hashem, uzupełnię liczby i wrzucę raport do projektu.

## Human

wgrane. sprawdz

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Wszystkie 644 pytania own z endodoncji mają w bazie bloki UFO v3. Kontrola całości nie wykazała żadnych rozjazdów: zbiorczy hash po trzonie, opcjach, kluczu, temacie, wersji, Zasadzie i Wyjaśnieniu jest identyczny z plikami.

- W `question_edits` jest 644 wpisy, po jednym na pytanie.
- Liczniki pytań zgadzają się we wszystkich 24 tematach.
- Pytań CEM nikt nie ruszał, żadne pytanie nie zostało wyłączone.

**Co się zmieniło:**
- **Treść:** w 151 pytaniach. Najczęściej klucz w zestawach dawało się trafić bez wiedzy, z samej częstości stwierdzeń w opcjach. Drugi powód to dystraktory, które były fałszywe tylko według książki z 2011 r.
- **Klucze:** zmienione w 6 pytaniach (end-13-044, end-17-010, end-20-003, end-20-006, end-23-016, end-24-013). Pięć z nich dotyczy urazów i płukania, gdzie książka jest sprzed IADT 2020 i zaleceń AAE/ESE, a end-24-013 chirurgii endodontycznej.

**Recenzja:** odpowiedzi recenzentów pokrywały się z kluczem we wszystkich 102 pytaniach z próbek. Dodatkowa druga runda na 40 spornych pytaniach dała ten sam wynik. W 10 z 13 partii zarzuty krytyczne do wyjaśnień przekroczyły próg 15%, więc całe te partie przeszły korektę u korektora, który ich nie pisał. Głównie chodziło o opinie „niektórych autorów” i protokoły z 2011 r. podane jako dzisiejsze reguły.

**Dla Ciebie:**
- **37 pytań do recenzji klinicznej**, w tym wszystkie zmienione klucze. Lista jest w raporcie.
- **Ok. 140 błędów i nieaktualności książki** zebrałem w osobnym pliku w projekcie (`claude/end/BLEDY-KSIAZKI-END.md`).
- **Bez weryfikacji z oryginałami wytycznych:** 182 pytania opierają się częściowo na wiedzy ogólnej (aktualne wytyczne zamiast książki). Praca szła offline.

Raport końcowy jest w projekcie jako `claude/RAPORT-END-OWN-UFO3.md`, a kopia całej pracy w `Endodoncja/_claude_praca/end_praca_kopia.tgz`. Następny krok to przełączenie bloków z `draft` na `reviewed`, gdy przejrzysz listę do recenzji klinicznej.

## Human

ty, a te draft sa zblokowane czy co?

## Assistant

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

Nie, nic nie jest zablokowane. `draft` to tylko etykieta w kolumnie `blocks_status`, która mówi „napisane, czeka na Twoją akceptację”.

**Co widać w bazie:**
- Przy zapisie bloków trigger od razu wygenerował z nich gotowe wyjaśnienie do kolumny `explanation`, czyli tej, którą wyświetla aplikacja. Pytania są aktywne i mają `explanation_status = reviewed`.
- Tak samo jest w całej bazie: z blokami v3 jest 6530 pytań w `draft` i 6504 w `reviewed`. W `draft` są m.in. chirurgia (pytania autorskie) i wczorajsza pedodoncja.

**Czego nie sprawdziłem:** nie mam tu dostępu do kodu frontu, więc nie widzę na własne oczy, czy aplikacja gdzieś filtruje po `blocks_status`. Na podstawie protokołu UFO i tego, że te tysiące pytań działają tak samo, zakładam, że nie filtruje. Najszybciej potwierdzisz to, otwierając w aplikacji dowolne pytanie END, np. end-20-003, i patrząc, czy wyświetla się nowe wyjaśnienie z Zasadą.

Na `reviewed` przełącza się po przejrzeniu 37 pytań z listy do recenzji klinicznej. To porządek w danych, a nie warunek widoczności. Jeśli chcesz, mogę przełączyć od razu wszystkie 644 albo wszystkie poza tymi 37.
