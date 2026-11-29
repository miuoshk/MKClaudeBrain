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
