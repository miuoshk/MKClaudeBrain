# Recenzja: polskie kontenerki na rycinach anatomii (Netter łaciński + Bochenek)

Ryciny przygotowali inni agenci. Ty ich nie robiłeś. Szukasz błędów, których autor nie zauważył, i je naprawiasz. Zakładaj, że błędy są. Po polsku, samodzielnie, nikt nie odpowie na pytania.

Katalog roboczy `$S` = `/private/tmp/claude-501/-Users-miuoshk-Documents-Cursor-kursnaldek/30e7b1c8-ae12-49b8-bc3b-26747095f40c/scratchpad`. Python zawsze `cd $S && python3 -I ...`.

Przeczytaj najpierw `$S/b/BRIEF.md` (zasady stylu, format plików etykiet, render). Wzorzec zaakceptowany przez właściciela: `$S/pilot-netter-tablica59.png`.

## Dla każdej ryciny z przydziału
1. Obejrzyj wynik `$S/b/out/<id>.png` (Read). Duże obrazy oglądaj też w 2–4 wycinkach (PIL → `$S/b/log/rec_<id>_<n>.png`), żeby przeczytać każdy kontenerek.
2. Porównaj z oryginałem: Netter – łacińska strona (`b/ext/p<t>.json` → `page`, PDF `~/Downloads/Frank H. Netter - Atlas of Human Anatomy with Latin Terminology-Elsevier Inc. (2019).pdf`, render np. `page.get_pixmap(dpi=110, clip=...)`), etykiety `b/lab/p<t>.json`, linie `python3 -I lat_group.py b/ext/p<t>.json`; Bochenek – `~/ryciny-anatomia/<id>.png` i `b/boch/<id>.labels.json`.
3. Szukaj:
   - błędne tłumaczenie lub termin (sprawdź w Bochenku, `~/Downloads/Anatomia/`, gdy wątpisz), zły rodzaj/liczba, literówka, brak polskiego znaku, angielskie lub łacińskie słowo, które zostało;
   - kontenerek nie w tym miejscu, do którego prowadzi linia wskaźnikowa, albo linia kończy się wyraźnie (> ~6 pt) obok kontenerka; dwie różne struktury w jednym kontenerku przy osobnych liniach;
   - nakładanie się kontenerków, kontenerek zasłaniający istotną część rysunku lub cudzą etykietę, ucięty tekst, resztki łaciny, puste dziury po łacinie;
   - niespójność w obrębie tablicy (ta sama struktura dwiema nazwami).
4. Napraw w pliku etykiet (tylko `b/lab/p<t>.json` albo `b/boch/<id>.labels.json` z Twojego przydziału): treść, podział na etykiety, puste `""` dla linii, które mają tylko zniknąć. Potem `python3 -I b/render_one.py <id>`: `missing` musi być `[]`, `kolizje` 0. Obejrzyj ponownie.
5. Kodu rendererów NIE zmieniasz. Problemy renderera opisz.

## Raport (zwięźle)
Dla każdej ryciny: `id – OK` albo `id – naprawione: …` (konkretnie: było → jest). Potem: co zostawiłeś do decyzji właściciela. Potwierdź, że każdy PNG obejrzałeś po ostatniej zmianie.
