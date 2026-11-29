# Raport: choroby błony śluzowej — pytania autorskie, audyt + UFO 3.0.2 (2026-10-22)

Zakres: 232 aktywne pytania `source='own'`, tematy SLU-01…14 (batch `e_slu_2026/1`). Źródło: Górska R. (red.), Choroby błony śluzowej jamy ustnej, Edra 2023 — rozdziały 4, 8, 9 z txt (Drive), pozostałe 11 z warstwy tekstowej PDF tego samego folderu (txt <30 KB nie dało się przenieść bajt w bajt narzędziem Drive).

## Wynik
- 232/232 pytania z blokami UFO 3.0 v3 (`blocks_status='reviewed'`, `blocks_source='writer'`).
- Treść poprawiona w 103 pytaniach (48 trzonów, 71 zestawów opcji); litera klucza bez zmian wszędzie, ale w kilku pytaniach zmieniła się treść klucza (np. slu-04-018 zestaw 2, 3 i 4 → 2 i 3; slu-08-014 klucz z Plummera-Vinsona na niedokrwistość Fanconiego).
- Bramki (niezależnie przeliczone): kontrola treści 0 FAIL · verify_source 774 cytaty, 0 niepotwierdzonych · `ufo3_audit --strict` 0 FAIL, 0 WARN · walidator kontraktu (te same reguły co baza) 0 błędów na treści po poprawkach.
- Ślepa recenzja 100% (9 recenzentów, etap 1 bez klucza): zgodność kluczy 232/232. Zarzuty do bloków: ok. 110 krytycznych + uwagi; rozpatrzone wszystkie, przyjęta zdecydowana większość, odrzucone z uzasadnieniem w PROJEKT.

## Najpoważniejsze błędy znalezione w puli
- Błędne klucze/obronne dystraktory: slu-08-014 (Plummer-Vinson jako zespół dziedziczny), slu-08-023 (OralCDx i LBC jako rekomendowane), slu-06-010 (winieta pasowała do kiły wtórnej), slu-07-015 (dwa klucze w pytaniu z przeczeniem), slu-04-010 („monocytoza” w mononukleozie), slu-10-002 (pęcherzyca to typ II), slu-01-006 (kolejność tempa odnowy nabłonka z książki sprzeczna z histologią — przebudowane na bezsporny fakt).
- Pary lustrzane dystraktorów (kilkanaście, m.in. 01-006, 02-003, 04-011/014/017/023, 07-011, 10-005, 12-005, 13-007, 14-005, 14-008).
- Zestawy zdradzające odpowiedź (stwierdzenie we wszystkich 5 opcjach) — naprawione; w całej puli żadne stwierdzenie nie stoi już we wszystkich opcjach ani w żadnej.
- Nieaktualne treści: dawki/schematy leków przeciwwirusowych, klasyfikacja CDC 1993, VDRL w kile późnej, cefalosporyny przy alergii na penicylinę, dawka nystatyny.

## Do recenzji klinicznej (człowiek)
- 47 wierszy `wiedza-ogólna:` i 16 `korekta-legacy:` w PROJEKT (pliki `praca/p*.body.txt`).
- Podejrzane zdania w samej książce (obecne i w txt, i w PDF — raczej błędy wydania niż podrzucenia): CMV wrodzony „12 na 100” [s.39], śmiertelność COVID „około 10%” [s.45], kserostomia „u 42%” w pierwotnym Sjögrenie [s.119], sprzeczność s.124 (gruczoły pomocnicze surowicze/śluzowe), kolejność odnowy nabłonka [s.10], „<500 G/l” w neutropenii cyklicznej [s.13x]. Żaden klucz na nich nie stoi.
- Nie stwierdzono podrzuconych zdań typu „żółcian papajowy” w rozdziałach SLU.

## Stan wsadu
- Wgrywanie przez MCP zablokował klasyfikator uprawnień po 2 z 12 paczek do tabeli roboczej `_wsad_slu_20261022` (RLS włączone, brak grantów dla anon/authenticated). Tabela `questions` NIE była zmieniana.
- Gotowy wsad: `WSAD-SLU-OWN-UFO3-2026-10-22.sql` — jedna transakcja, guard na `content_hash`, RAISE przy liczbie wierszy ≠ 232, na końcu DROP tabeli roboczej i zapytanie kontrolne (oczekiwane 232 | 232 | 0).
