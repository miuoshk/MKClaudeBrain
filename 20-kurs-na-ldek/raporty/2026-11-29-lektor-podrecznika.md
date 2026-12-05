# Lektor do podręcznika (29.11.2026)

Kto: Miłosz z Claude Code (konto 2). PR: [miuoshk/KursNaLDEK#347](https://github.com/miuoshk/KursNaLDEK/pull/347).

## Studium wykonalności

Pełna wersja: dokument „Studium wykonalności: lektor TTS po polsku do podręcznika” (Claude Docs, claude.ai/artifact/DM57HrMEXpRYUNgktqAgp2).

- Open-source lokalnie: VoxCPM2 (Apache 2.0) działa na M1 Max, ale generuje 1,1–1,4× dłużej niż trwa nagranie. Chatterbox (MIT) jako alternatywa. XTTS-v2 i F5-TTS mają licencje niekomercyjne, a Qwen3-TTS oficjalnie nie obsługuje polskiego.
- Nie ma licencji dożywotniej na dobry polski głos neuronowy. Oferty „jednorazowe” to pakiety znaków.
- Rozstrzygnięcie: Miłosz ma studencki plan ElevenLabs Creator za darmo na 6 miesięcy (248 302 kredyty/mies., licencja komercyjna). Podręcznik jest treścią autorską, więc nagrania mogą iść na stronę.

## Co powstało (repo KursNaLDEK, branch `podrecznik/audio-lektor`)

- Tekst mówiony sekcji z ZENIT-MD v2. Lektor czyta nagłówki, akapity, ramki z zapowiedzią, kroki łańcuchów i tabele w wersji mówionej. Pomija pytania, ryciny z podpisem, „Wytłumacz prościej”, „Pogłębienie” i treść lekarską.
- Skrypt `npm run podrecznik:audio`: ElevenLabs `/with-timestamps` → MP3 sekcji + znaczniki zdań → prywatny bucket `podrecznik-audio` + manifest. Nagrywa tylko zmienione sekcje.
- Czytnik: „Odsłuchaj rozdział” i „Odsłuchaj” przy sekcji, pasek na dole, podświetlenie akapitu i zdania, przewijanie za lektorem.

## Nagrania

| Rozdział | Sekcje | Audio |
|---|---|---|
| ZAC-10 Etiologia | 10 | 82 min |
| ZAC-11 Patologia | 8 | 48 min |
| ZAC-13 Diagnostyka | 12 | 79 min |

Licznik ElevenLabs po nagraniu: 70 860 z 248 302 kredytów. eleven_v3 liczy ok. 0,44 kredytu za znak, a nie 1:1.

## Ustalenia techniczne na przyszłość

- eleven_v3 nie przyjmuje `previous_text`/`next_text` (błąd 400). Fragmenty sekcji idą bez kontekstu.
- CSP aplikacji potrzebuje `media-src https://*.supabase.co`.
- `<audio preload="none">`: `play()` trzeba wywołać w kliknięciu, a start zdania przekazać przez `#t=` w adresie. Safari na iOS blokuje `play()` po await.
- Aplikacja przewija własny kontener, a nie okno.
- Brak `REVALIDATE_URL`/`REVALIDATE_SECRET` w `.env.local`: nowe nagrania widać na produkcji po ≤ 1 h.

## Otwarte

- ~~Merge PR #347~~ zmergowany 29.11.2026 (9adcba4), CI 16/16.
- Klucz API ElevenLabs był wklejony w czacie: wygenerować nowy.
- Kolejne rozdziały: `--dry`, potem wersje mówione tabel w `.audio/<TEMAT>.json`, potem nagranie.

## Aktualizacja 30.11.2026: biochemia BCH-09

- Nagrane 13/13 części (98 min, 850 zdań), manifest zgodny z treścią w bazie. PR [#348](https://github.com/miuoshk/KursNaLDEK/pull/348).
- Plik `content/biochemia/podrecznik/.audio/BCH-09.json`: 17 tabel i 177 zamian wymowy. To dobry wzór do kolejnych rozdziałów biochemii (te same akronimy).
- Poprawki generatora: tytuł ramki to osobne zdanie, odsyłacze „(s. 85; Bańkowski)” są wycinane. Nagrania ZAC bez zmian.
- Licznik ElevenLabs: 102 928 z 248 302. Koszt BCH-09: ok. 32 tys. kredytów za ok. 71 tys. znaków.
- Ramki `:::lekarski` i „Pogłębienie” nie są nagrywane. Na kierunku lekarskim są w tekście, lektor je pomija.
- Do odsłuchu: „fosforylaza a/b”, „kinaza białkowa A”, nazwiska McArdle i von Gierke.

## Aktualizacja 30.11.2026: BCH-08 na eleven_v4 i wycena całości

### BCH-08 (cykl Krebsa)

- Nagrane 10/10 części (41 min, 430 zdań) na eleven_v4, zgodne z treścią w bazie. PR [#351](https://github.com/miuoshk/KursNaLDEK/pull/351).
- v4 zwraca znaczniki czasu, kosztuje tyle co v3 (ok. 0,44 kredytu za znak), a wszystkie sekcje poszły w jednym fragmencie. Kontekst `previous_text`/`next_text` na v4 nie był więc sprawdzony.
- Rozdziały nagrane na v3 zostają przy v3 (model z manifestu). `ELEVENLABS_MODEL` to nadpisuje i nagrywa rozdział od nowa.
- Dwa równania `$$…$$` czytane są dzięki zamianom na to, co zostawia `stripMarkup`. Po zmianie obsługi wzorów sprawdzić je od nowa.

Do weryfikacji przez redakcję. To uwagi agenta niesprawdzone w źródłach, treści nie zmieniano. Po poprawce nagrać zmienione sekcje od nowa:

1. ADP „aktywuje fosfatazę PDH”: wątpliwe. ADP hamuje kinazę, a fosfatazę aktywują głównie Ca2+ i Mg2+ oraz insulina.
2. Bursztynylo-CoA „może przejść w pirogronian w glukoneogenezie”: główna droga to jabłczan → szczawiooctan → PEP.
3. Dwa węgle acetylo-CoA „wychodzą jako dwa CO2”: prawda tylko w bilansie netto. W pierwszym obrocie oba CO2 pochodzą ze szczawiooctanu.
4. Karboksylaza pirogronianowa: BCH-08 podaje CO2, a BCH-09 HCO3-. Ujednolicić.

### Wycena (stan przed BCH-08: 236 opublikowanych rozdziałów, 4 nagrane)

- Znaki policzone z treści w bazie, tabele i wymowa doszacowane na 4 nagranych rozdziałach (błąd na nich 2–5%).
- Cennik API: 0,08 USD za 1000 znaków dla v3, v4 i Multilingual v2; 0,04 USD dla Flash. Zgadza się to z ok. 0,44 kredytu za znak.
- Zostało ok. 13,6 mln znaków, czyli ok. 6,0 mln kredytów albo ok. 1 090 USD. Do przerobienia na zdania jest ok. 4,5 tys. tabel.
- LDEK i LDEW (wspólne rozdziały), tys. kredytów: chirurgia 918, dziecięca 556, protetyka 527, endodoncja 439, zachowawcza 405, ortodoncja 330, periodontologia 320, błona śluzowa 237. Razem ok. 3 730.
- Przedmioty na studiach (wspólne dla kierunków, immunologia tylko lek.), tys. kredytów: farmakologia 1 033, immunologia 372, biochemia 343, anatomia 302, fizjologia 257. Razem ok. 2 310.
- Promocja pokryje najwyżej ok. 1,4 mln kredytów, jeśli zostało 5 odnowień. Datę końca trzeba sprawdzić.
- Propozycja kolejności (bez decyzji): zachowawcza, endodoncja, błona śluzowa, razem ok. 1,08 mln kredytów.
- Łączenia kont ani kluczy innych osób nie robimy: zasady ElevenLabs zakazują skoordynowanego obchodzenia limitów.
- Legalna opcja za darmo: ElevenLabs Startup Grants (33 mln znaków na 12 miesięcy, elevenlabs.io/startup-grants). Wniosek niezłożony. Do potwierdzenia: status startupu, limity miesięczne i zasada o odbiorcach do 18 lat.

## Aktualizacja 30.11.2026: weryfikacja i poprawki BCH-08

Wynik sprawdzenia czterech uwag agenta w książkach. Dwie z czterech stron internetowych się nie otworzyły, a pozostałe znamy tylko z automatycznych streszczeń, więc były pomocnicze.

1. **ADP i fosfataza PDH:** tekst był zgodny z Bańkowskim (s. 101). Lippincott (s. 127) jako aktywator fosfatazy podaje tylko Ca²⁺, a Harper (s. 174) Mg²⁺, Ca²⁺ i insulinę (z tekstu podpisów ryciny, samej ryciny nie oglądano). Spornej części już nie ma, zostaje hamowanie kinazy. Wśród 5 znalezionych pytań nie było widać klucza opartego na tej tezie.
2. **Bursztynylo-CoA i pirogronian:** to nie był błąd (Lippincott s. 129). Dopisana droga przez szczawiooctan i PEP (Lippincott s. 130 i 136; na s. 136 opisana dla α-ketoglutaranu).
3. **Węgle acetylo-CoA:** zmienione na bilans (Lippincott s. 130). W BCH-08 dopisane też, że CO₂ w danym obrocie pochodzi ze szczawiooctanu (Harper s. 162–163). Sam bilans także w BCH-13, hasłach `bch-acetylo-coa`, `bch-amfiboliczny-charakter-cyklu`, `bch-szczawiooctan`, `bch-beta-oksydacja` i w wyjaśnieniu bchl-0281.
4. **Karboksylaza pirogronianowa:** dopisany dawca HCO₃⁻ (Lippincott s. 136, Harper s. 185). Klucze bch-09-015 i bchl-1050 („CO₂, ATP i biotyna”) bez zmian.

Wdrożenie:

- PR #354 zmergowany, BCH-08 1.1.5 i BCH-13 1.1.8 zaimportowane i zgodne z plikami. `solver_score` = 1 przywrócony po imporcie: to wynik sprzed poprawek, solvera nie uruchamiano ponownie.
- 4 hasła zaktualizowane punktowo, bez zmiany powiązań. `content_hash` haseł nie był zmieniany.
- bchl-0281: w `explanation` i `explanation_blocks.takeaway` było „w cyklu Krebsa jego dwa węgle odchodzą jako CO₂”, jest „w cyklu Krebsa dwa węgle wchodzą i dwa odchodzą jako CO₂”. Klucz i opcje bez zmian.
- Nagrane od nowa: `kompleks-pdh`, `anaplerotyczne`, `powiazania-szlakow` (eleven_v4). Całość: 10/10 części aktualnych, 41 min, 433 zdania, 0 złych czasów. Licznik ElevenLabs: 122 467 z 248 302.
- Niesprawdzone: wygląd rozdziału i odsłuch w przeglądarce.

## Aktualizacja 30.11.2026: BCH-07 (łańcuch oddechowy i wolne rodniki), głos „Olusia”

### Nagranie

- 11/11 części, 54 min, 558 zdań, eleven_v4, zgodne z treścią w bazie. Brak błędnych czasów i plików o podejrzanej długości. Koszt ok. 21 tys. kredytów, licznik 144 221 z 248 302. Prywatna próbka przed nagraniem: 507 kredytów.
- Głos: klon z jednej próbki, `oj58D8aicnaDFgiaxJFW`. Zwraca znaczniki czasu na v4. Miłosz zaakceptował go po próbce. Zgoda osoby: patrz `DECISIONS.md`.
- Pierwsze podane ID (`LjFTDMUYSuIImvXYjf60`) nie działało (`voice_not_found`). Głos musi być w My Voices w tej samej przestrzeni co klucz API, tam też trzeba sprawdzić ID.
- Próbki nowych głosów nagrywaj jako lokalny plik, nie przez `podrecznik:audio`, bo ten od razu publikuje.
- 3 sekcje miały po 2 fragmenty (`bioenergetyka-atp`, `skladniki-lancucha`, `inhibitory-rozprzegacze`). eleven_v4 nie odrzucił `previous_text`/`next_text`. Miejsc łączenia nie odsłuchano.

### Skrypt

- `formulas` w `.audio/<TEMAT>.json`: wersja mówiona przypisana do treści równania `$$…$$`. W BCH-07 5 z 7 równań po zdjęciu znaczników miało ten sam tekst. Skrypt nie zacznie nagrywać, gdy zostały resztki LaTeX-a.
- Głos, tak jak model, pochodzi z manifestu rozdziału. Nowy rozdział innym głosem: `ELEVENLABS_VOICE_ID=<id> npm run podrecznik:audio -- <TEMAT>`. Na nagranym rozdziale ta zmienna nagra wszystko od nowa.

### Poprawki przed nagraniem (BCH-07 1.1.5, BCH-05 1.1.7, 8 haseł, 3 fiszki)

Z 12 uwag agenta wdrożone 9. W punktach 1, 2, 7, 8 i 9 wskazane strony sprawdziła też sesja główna, w punktach 3–5 tylko agent.

1. Dysmutaza zamienia anionorodnik w H₂O₂, a ten rozkładają katalaza i peroksydaza glutationowa (Lippincott s. 172, Bańkowski s. 83).
2. 1–4% tlenu zamienia się w anionorodnik, a nie „powstaje” (Bańkowski s. 82).
3. Jak koenzym działa hem cytochromów, a nie cytochromy (Lippincott s. 85, Bańkowski s. 59–60 i 73).
4. Tabela podaje wartość bezwzględną ΔG⁰ hydrolizy (Bańkowski s. 67–69, Harper s. 116).
5. Protony są pompowane przez błonę wewnętrzną, a nie na zewnątrz komórki (Lippincott s. 83–84, Bańkowski s. 70 i 78).
6. Szczawiooctan nie ma wiązania makroergicznego (budowa związku, zgodnie z wyjaśnieniami bch-07-009, bch-07-011 i bch-07-032).
7. Bez ATP komórka nie przenosi fosforanu bezpośrednio z donorów o bardzo wysokiej energii na akceptory o niskiej (Bańkowski s. 69).
8. Antymycyna: b → c w kompleksie III (Bańkowski s. 77, Lippincott s. 86, klucz bchl-1468). Agent proponował sam kompleks III, ale klucz wymaga odcinka.
9. Katalaza i większość peroksydaz mają hem, peroksydaza glutationowa selen (Lippincott s. 172).

Bez zmian, uproszczone, ale według agenta w zasadzie zgodne z książkami: mostki „do macierzy”, tabela fosforylacji substratowej, wąskie użycie nazwy „oksydazy”. Niepotwierdzone zdania są w `przedmioty/biochemia.md`.

Wdrożenie: PR #359 i #360 zmergowane. Import rozdziałów z przywróconym `solver_score` (0,95 i 1, wyniki sprzed poprawek). Hasła i fiszki zapisane punktowo, bez zmiany `content_hash` haseł i powiązań. Fiszka bch-07-k044 przyjmuje „cytochrom c” zamiast „c₁”. Przeszukano 2024 aktywne pytania, znalezione fragmenty nie wymagały zmian.

Niesprawdzone: wygląd i odsłuch rozdziału w przeglądarce oraz brzmienie całego nagrania.

### Widoczność na produkcji (30.11.2026)

- Po nagraniu BCH-07 odtwarzacz nie pojawił się na stronie, choć manifest i pliki były w Supabase. `unstable_cache` trzymał manifest (także jego brak) do godziny, a bez `REVALIDATE_*` skrypt nie odświeżał cache.
- Pomogło odświeżenie tagu `chapter:bch-bch-07` na produkcji (Vercel). Miłosz potwierdził, że odtwarzacz jest widoczny.
- PR [#361](https://github.com/miuoshk/KursNaLDEK/pull/361): `podrecznik:audio` sam odświeża tag (`REVALIDATE_*` albo zalogowane Vercel CLI, także po przerwaniu), a manifest jest w cache 5 minut. Odświeżenie po prawdziwym nagraniu do sprawdzenia przy następnym rozdziale.

## Aktualizacja 03.12.2026: FIZLEK-S4 (receptory i narządy zmysłów), głos „Olusia”

### Nagranie

- 13/13 części, 136 min, 1153 zdania, eleven_v4, nowy rozdział z `ELEVENLABS_VOICE_ID=oj58D8aicnaDFgiaxJFW`. Koszt ok. 46 tys. kredytów (licznik 190 951 z 248 302).
- Manifest sprawdzony z bazą: hashe 13/13, czasy zdań rosnące, długości plików (ffprobe) zgodne z manifestem. 12 części miało po 2 fragmenty; ffmpeg zgłaszał przy łączeniu „non monotonically increasing dts”, długości i cue'y są poprawne, miejsc łączenia nie odsłuchano.
- Odświeżenie cache po nagraniu (PR #361) zadziałało samo przez Vercel CLI: `chapter:phys-fizlek-s4`.
- Sidecar `content/fizjologia/podrecznik/.audio/FIZLEK-S4.json`: 35 tabel, ok. 300 zamian. Ryzyka wymowy: spolszczone nazwiska (Paczini, Helmholc), „on/of”, długie literowane skróty kanałów TRP.

### Poprawki przed nagraniem (FIZLEK-S4 1.1.1, sprawdzone w Ganongu i kluczach)

1. Ból odniesiony: rozciągnięcie moczowodu daje ból jądra (Ganong s. 146); było odwrotnie („ból jądra w okolicy lędźwiowej”).
2. Dwa „Dlatego” bez związku przyczynowego (kapsaicyna/kamfora/mentol, adaptacja ciałek Paciniego).
3. Pułapka bramki: bocznice do motoneuronów α, nie γ.
4. Kanały sodowe: brak czynności daje wrodzoną niewrażliwość na ból.
5. Kubek smakowy: „w części opracowań” → „niekiedy”.

Bez zmian: „kosteczki zwiększają siłę ponad 20 razy” (fizycznie głównie ciśnienie; Ganong podaje tylko 1,3 z dźwigni), bo tak brzmią klucze FIZLEK-e2019-2-345 i k-2023-1-52. Nierozstrzygnięte: zimno 10–38°C (receptor, Ganong) obok TRPM8 poniżej ok. 25°C (próg kanału, Konturek).

## Aktualizacja 04.12.2026: onkologia, przygotowanie (bez nagrania)

- Zlecenie przyszło z innej sesji Miłosza: skrypty dla 25 rozdziałów, start lektora tylko po jego zgodzie. PR #383.
- `--dry` (bez dopytek): 874 951 znaków. Wycena ok. 387 tys. kredytów (FIZLEK-S4: 0,442 kredytu/znak). „Jak to opowiedzieć” to ok. 160 tys. znaków (ok. 70 tys. kredytów).
- Nowe w skrypcie:
  - `skipQuiz`: nowe rozdziały nagrywają się bez „Sprawdź się”/„Odpowiedź” (DECYZJE 81), manifest `quiz: false`; nagrane wcześniej zostają przy dopytkach. `--dry --dopytki` pokazuje stary wariant.
  - `.audio/_wspolne.json` w folderze przedmiotu: wspólny słownik wymowy (zamiany rozdziału mają pierwszeństwo). Dopisanie klucza zmienia tekst nagranych rozdziałów tego przedmiotu.
  - Reguły skrótów z `\p{L}` zamiast `\b` („wgłobienie” dawało „wedługłobienie”). Tekst 7 nagranych rozdziałów sprawdzony: identyczny.
- Pułapki przy zamianach: krótki klucz wchodzi w dłuższy zapis („T4” w „T4a”, „TNM” w „pTNM”), stąd warianty TNM w słowniku; zdanie dzieli się po „70.” i „§ 187.”; „r.” na końcu zdania zjada kropkę.
- Moja wczorajsza wycena „parser czyta tylko 182 tys.” była błędna (błąd w moim skrypcie liczącym), parser obsługiwał onkologię od początku.
- Uwagi do treści (niepoprawione, treść po recenzji): słowo „podręcznik” jako źródło czytane ok. 25 razy (ONK-04, 08, 09, 10, 13, 16, 18, 20, 22), „Kordek” w ONK-06 i ONK-24, „(przypisy wyżej)” ONK-06; odmiana: ONK-02 „Rak płuca przeżywa około jedna piąta”, ONK-18:166 i :403 „rak … można wyciąć”, ONK-20:185 „zawierać chemiooporny potworniak”, ONK-21 „wysoką aktywność” w wyliczeniu i brak kropki przed „W pierwszej linii”, ONK-11 „Rak przełyku ma dwie odrębne choroby”; ONK-02 trzon macicy 76–80% w „Jak to opowiedzieć” wobec 76–81% w tabeli; ONK-09:323 „(T3, s. 150)”; ONK-07:576 „tys.” przed przypisem.

## Aktualizacja 05.12.2026: onkologia nagrana (25/25)

- Start po zgodzie Miłosza w tej sesji („doładowałem. można działać?”); Miłosz doładował konto (Pay As You Go: ok. 330 tys. kredytów, potem +10 USD ≈ 55 tys.), zostaje na darmowym Creatorze.
- Nagrane z gałęzi `podrecznik/lektor-onkologia` (PR #383, jeszcze niezmergowany): 25 rozdziałów, 234 sekcje, 17,3 h, głos „Piotr”, eleven_v4, bez dopytek (`quiz: false`), zero błędów API.
- Koszt 387 131 kredytów (licznik 578 082 z 633 302, zostaje ok. 55 tys. do resetu 21.12). Realnie ok. 0,45 kredytu/znak.
- Sprawdzone skryptem na prod (ta sama logika co `loadChapterAudio`): 234/234 sekcji z aktualnym hashem, wszystkie pliki podpisują się, głos i `quiz: false` w każdym manifeście. Bez odsłuchu i bez klikania w czytniku.
- Uwagi do treści z 04.12 weszły do nagrania tak, jak są (poza miejscami załatanymi zamianami). Poprawka sekcji w treści = sekcja znika z odtwarzacza do ponownego nagrania (`npm run podrecznik:audio -- ONK-XX`, nagrywa tylko zmienione).
- PR #383 zmergowany 05.12 (e70813d68) za OK Miłosza, CI zielone po ponowieniu „audit (ciemny, tablet)”. Do zrobienia: odsłuch próbek (spolszczone nazwiska, angielskie wtrącenia).
