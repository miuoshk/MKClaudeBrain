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
