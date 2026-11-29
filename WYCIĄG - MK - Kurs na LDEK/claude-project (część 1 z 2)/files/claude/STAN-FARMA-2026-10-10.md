# Farmakologia SUM 2026/27 — stan produkcji (10.10.2026, popołudnie)

## Gdzie co leży (kopia nadrzędna: komputer Miłosza)
`~/Downloads/Książki/Farmakologia Olszanecki - rozdziały/Claude outputs/`
- `notatki/<KLUCZ>/` — 17 notatek ZENIT-MD (W01a, W01b, W03–W12, L02–L06): `.md`, `_jasny.pdf`, `_ziemny.pdf`, `.html`, `weryfikacja.md` + **ryciny `*.svg` (od 10.10 po południu)**. W02 v2: `notatki/W02/…_app.zip` + PDF-y w `Claude outputs/`.
- `schematy/` — 21 wspólnych schematów `szlak_*.svg` (mapa szlaków / atlas), `manifest_rycin.json` (77 rycin: plik, blok, typ, podpis, sekcja, leki, cele), `mapa_szlakow.html` (galeria z wyszukiwarką; live: artifact BbfLyR5KUEQ24KJPcjEUQJ).
- `_narzedzia_ryciny/` — `tools/zsvg.py` (biblioteka rycin), `tools/qa.py` (render jasny/ziemny + kontrola geometrii), `tools/build_zmd.py` (MD → HTML + PDF), `src/<BLOK>.py` (każda rycina odtwarzalna jednym poleceniem), briefy rysowania i recenzji.
- `karty/` — 1388 kart (JSONL). `atlas_celow_i_lekow.html` — kopia atlasu (live: XB3mYeMz9D5Lj7ZxXWqJzA).
- `_kopie_robocze/` — archiwa tgz z sesji rycin.
- Kontener chmurowy jest ulotny — nic nie może zostawać tylko w /home/claude.

## Ryciny (CZAT 2 — zrobione 10.10)
- 74 nowe ryciny w 17 notatkach (3–6 na notatkę) + 3 z W02. Kolory przez `var(--d-*, fallback)` → przełączają się z motywem aplikacji. Pigułki leków mają `<g class="lek" data-leki="…">` — gotowe pod „klik w lek → podświetl punkt uchwytu” w atlasie.
- Proces: 9 agentów-rysowników → automatyczne QA geometrii (tekst/linie/pudełka) + kontrola PNG → 7 niezależnych recenzentów (ok. 25 poprawek, m.in. blokada neuroleptyku na złej strzałce, tetracykliny wyglądające na 50S, metyldopa jako lek obwodowy, kanał typu L w mięśniu szkieletowym, ¹³¹I jako „pobudzenie”, alfakalcydol omijający wątrobę) → PDF-y przebudowane.
- Tekst notatek nie był zmieniany (tylko linie `![podpis](plik.svg)`).

## Błędy w notatkach znalezione przy rycinach (do decyzji właściciela, nie poprawione)
- W12: „alfakalcydiol” → poprawnie alfakalcydol (też rycina W12 i manifest po zmianie); l. 269 7-DHC powstaje w skórze, nie w wątrobie.
- L02: cel sulfonamidów to syntaza dihydropteroinianowa (notatka: „syntaza dihydrofolianu”); rycina ma poprawną nazwę z dopiskiem.
- L03 l. 296: gancyklowir nie jest obowiązkowym terminatorem łańcucha.
- L04 l. 363/451/644: PGI₂ działa przez IP, nie EP₃.
- W07 l. 454: digoksyna chronotropowo „↑cGMP” — nieaktualne, sprzeczne z l. 1110 (M₂ → ↓cAMP).
- W08 l. 290/317: etomidat nie jest wybiórczy dla receptorów z δ; zopiklon w tabeli „tylko α₁” vs l. 336.
- W04 l. 182: AChE głównie w błonie podstawnej/postsynaptycznej, nie „w błonie neuronu”.
- W01b: „inhibitory szybko mijają” vs sok grejpfrutowy/rytonawir (nieodwracalne); pisownia gemfibrozyl/Gemfibrozil.
- L05: abirateron — „17-hydroksylaza” → 17α-hydroksylaza.

## Baza (Supabase unfcpipxraiyacyzqanh)
- 685 pytań `zenit_farm_olsz_2026/1`, UFO v3, draft, FARM-01…17.
- 10.10: 22 poprawki z DO-DECYZJI, 8 po ślepym solverze (34/34 zgodnie z kluczem), FARM-02-071 bez zbieżności opcji; T-ZEST: 0/221 zbieżnych.
- Nazwy leków: forma z podręcznika (decyzja właściciela) — haloperydol, torazemid ujednolicone w bazie.

## Notatki — proces 10.10
- Autorzy (17 agentów) → niezależna weryfikacja merytoryczna (17 agentów, ok. 370 poprawek, ok. 70 poważnych) → PDF → ryciny (jw.).
- Każda `weryfikacja.md` ma listę „niepewne — do decyzji człowieka” (łącznie ok. 140 pozycji).

## Do decyzji właściciela
- Pytania egzaminacyjne z nieaktualnym kluczem (nie ruszane): FARM-13-119, FARM-05-100, FARM-07-066, FARM-07-077, farm-03-007, pytania o C. difficile.
- Dawka maks. adrenaliny w FARM-09-085 (0,25 vs 0,2 mg).
- Pozycje niepewne z plików weryfikacja.md + błędy notatek z listy wyżej.
