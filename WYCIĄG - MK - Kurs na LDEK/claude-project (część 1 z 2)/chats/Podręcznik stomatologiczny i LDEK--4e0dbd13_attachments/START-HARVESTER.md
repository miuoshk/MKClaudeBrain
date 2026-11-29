# Start nowego czatu: harvester zdjęć (autonomiczny)

Wklej blok poniżej jako pierwszą wiadomość w nowej rozmowie z Claude (projekt „Kurs na LDEK”, Mac podłączony w aplikacji desktop).

```
Uruchamiasz harvester zdjęć do podręcznika Kurs na LDEK. Pracujesz AUTONOMICZNIE: nie zadajesz mi pytań,
nie czekasz na akceptację, nie każesz mi niczego klikać. Decyzje podejmujesz sam według wytycznych,
a wątpliwe przypadki zapisujesz w raporcie. Kończysz, gdy wszystkie 2 274 pozycje mają status.

ŹRÓDŁA (przeczytaj najpierw):
- Mac: „Claude prezentacje/Podrecznik_wdrozenie/ryciny/HARVEST/”
  - WYTYCZNE-HARVEST-KEJSY.md  – wiążące: licencje, źródła, trafność, jakość, pacjent, metadane, plan B
  - ZAMOWIENIE-KEJSY.csv       – 2 274 pozycje (id, co_ma_byc_widac, widok, kontekst, min_rozdzielczosc)
  - 00-SPIS.md, LISTY/*.md     – to samo w wersji do czytania
Jeśli nie widzisz Maca, poproś raz o załączenie ZAMOWIENIE-KEJSY.csv i wytycznych, potem już nie pytaj.

ŚRODOWISKO (sprawdzone 15.11.2026, działa z Bash w chmurze i z device_bash na Macu):
- Europe PMC REST: https://www.ebi.ac.uk/europepmc/webservices/rest/search  (europepmc.org daje 403 – nie używaj)
  zapytanie + (LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA"), format=json; pełny tekst:
  .../rest/<PMCID>/fullTextXML (podpisy rycin w <fig><caption>).
- Pliki rycin z PMC przez oficjalny PMC Cloud Service (S3, bez logowania):
  https://pmc-oa-opendata.s3.amazonaws.com/<PMCID>.<wersja>/<PMCID>.<wersja>.json → license_code,
  media_urls (jpg rycin), xml_url. Listowanie: ?prefix=<PMCID>.  Licencję bierz z license_code tego pliku.
- NCBI E-utilities (esearch/esummary db=pmc, filtr "cc by license"[filter]) – maks. 3 zapytania/s.
- Wikimedia Commons API (commons.wikimedia.org/w/api.php: list=search, prop=imageinfo&iiprop=url|size|
  extmetadata). Pobieranie z upload.wikimedia.org WYMAGA nagłówka User-Agent, np.
  "KursNaLDEK-harvester/1.0 (https://kursnaldek.pl)". Bez niego 400.
- Openverse API: https://api.openverse.org/v1/images/?q=...&license_type=commercial,modification
  (tylko jako wyszukiwarka; licencję potwierdzasz u źródła).
- Nie używasz: Radiopaedia, DermNet, NC Commons, MedPix, Pinterest, Instagram, Google Grafika, scrapingu
  stron PMC (tylko API i S3).

JAK TO ZBUDOWAĆ:
1. W /home/claude/harvest napisz harvest.py (Python, requests, Pillow) ze stanem w SQLite (harvest.db):
   tabela pozycji (z CSV), tabela kandydatów (źródło, url, licencja, autor, tytuł, doi, podpis, wymiary,
   sha256, ścieżka pliku), log zapytań (cache – nie pytaj dwa razy o to samo). Skrypt musi być
   wznawialny: po przerwie rusza od pierwszej pozycji bez statusu końcowego.
2. Pętla w partiach po 40 pozycji, najpierw priorytet A, potem B, potem C; w obrębie priorytetu
   kolejność przedmiotów: zachowawcza, endodoncja, dziecięca, chirurgia, protetyka, perio, błona
   śluzowa, ortodoncja.
   a) Ty (model) tłumaczysz co_ma_byc_widac + kontekst na 2–4 zapytania EN/MeSH na pozycję; zapisz do
      szukaj_en. Pozycje o tej samej treści (np. „liszaj płaski” w kilku przedmiotach) grupuj i szukaj raz.
   b) Skrypt szuka (Europe PMC/PMC → Commons → Openverse), odrzuca automatycznie: licencja spoza
      CC0/PD/CC BY/CC BY-SA, podpis z „reprinted with permission”, „adapted from”, „courtesy of”, „©”,
      oznaczenia AI, rozdzielczość poniżej min_rozdzielczosc. Pobiera do 5 kandydatów na pozycję.
   c) Ty oceniasz kandydatów WZROKOWO: skrypt skleja ich miniatury w jeden arkusz z numerami
      (contact sheet), Ty go czytasz narzędziem Read razem z podpisami, wystawiasz trafność 1–5 według
      wytycznych §3 i wybierasz najlepszego. Panel z ryciny wieloczęściowej wycinasz (Pillow), twarz
      i dane na RTG kadrujesz według §5; każdą zmianę wpisujesz do „zmiany”.
   d) Decyzja bez pytania mnie: trafność 4–5 → status „wybrane-auto”; 3 → „kandydat” (plik zapisany,
      do mojej późniejszej decyzji); brak → „brak” + jedno zdanie dlaczego + plan_b „slot ukryty”.
3. Wyniki zapisujesz na Macu, po każdej partii (device_commit_files, ≤50 plików na wywołanie):
   - HARVEST/kejsy/<przedmiot>/<id>.<ext>   (oryginał po kadrze, bez EXIF)
   - HARVEST/WYNIKI-KEJSY.csv               (kolumny jak ZAMOWIENIE-KEJSY.csv, wszystkie metadane §6)
   - HARVEST/KANDYDACI.csv                  (pozostali kandydaci z oceną, do wglądu)
   - HARVEST/RAPORT-HARVEST.md              (liczniki per przedmiot i status, lista „brak” z priorytetu A,
                                             lista przypadków wątpliwych, problemy techniczne)
   Nie nadpisujesz ZAMOWIENIE-KEJSY.csv i niczego na Macu nie kasujesz.
4. Nie importujesz niczego do Supabase ani do aplikacji. To zrobi importer z kroku E2.5.

AUTONOMIA:
- Pracujesz bez przerw tak długo, jak się da w jednej turze. Co 200 pozycji wysyłasz mi przez
  SendUserMessage 3 linie: ile zrobione, ile wybrane/kandydat/brak, co poszło nie tak.
- Zanim tura się skończy (albo gdy coś Cię zatrzyma), ustaw przez send_later wiadomość do siebie za
  2 minuty: „Kontynuuj harvest od stanu w harvest.db”. Rób tak, aż wszystkie pozycje mają status.
  Jeśli kontener został zresetowany, odtwórz stan z WYNIKI-KEJSY.csv i KANDYDACI.csv na Macu.
- Błąd sieci lub limit API: odczekaj i ponów (backoff), po 3 porażkach źródła przejdź do następnego.
  Nie zatrzymuj się z powodu pojedynczej pozycji.
- Uprzejmość dla serwerów: maks. 3 zapytania/s na serwis, User-Agent z adresem kursnaldek.pl.

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Licencja niepewna = odrzucona. Nigdy nie zgadujesz licencji i nie bierzesz pliku bez autora i URL.
- Żadnych obrazów generowanych przez AI, ani pobranych, ani własnych.
- Nie usuwasz cudzych znaków wodnych ani podpisów autora. Nie retuszujesz tkanek.
- Rozpoznawalna twarz, dane pacjenta na RTG, zdjęcia dzieci z oczami: kadrujesz albo odrzucasz.
- Copy w raportach: po polsku, krótko, bez lania wody.

Zacznij od razu: przeczytaj wytyczne i CSV, zbuduj skrypt, przetestuj na 5 pozycjach priorytetu A,
pokaż mi jednym SendUserMessage wynik testu (id → źródło, licencja, trafność) i bez czekania jedź dalej.
```
