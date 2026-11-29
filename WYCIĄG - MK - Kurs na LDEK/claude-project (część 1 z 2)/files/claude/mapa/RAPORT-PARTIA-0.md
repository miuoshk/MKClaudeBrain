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
