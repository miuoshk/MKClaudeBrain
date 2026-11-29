# Audyt banku pytań z biochemii: 24.11.2026

Powód: student zgłosił w wątku dyskusji sprzeczność między `bch-08-008` a `bchl-1326`.

## Zakres i metoda

1. **Spójność banku samego ze sobą** (SQL, pg_trgm): pytania prawie identyczne o tych samych opcjach i innym kluczu oraz to samo zdanie oceniane różnie w różnych pytaniach wielokrotnej prawdy.
2. **Duplikaty:** prawie identyczne pytania (podobieństwo ≥ 0,8) z tymi samymi opcjami i kluczem.
3. **Ślepe rozwiązanie całego aktywnego banku** (2024 pytania po deduplikacji). 20 solverów bez dostępu do kluczy, źródła w kolejności: Lippincott PL → Bańkowski → Harper → skrypt ŚUM.
4. **Rozstrzygnięcie** każdej rozbieżności z kluczem, każdej flagi (BRAK/DWIE/NIEJASNE/ZRODLO) i każdej odpowiedzi z pewnością ≤ 3. Robiły to osobne agenty z dostępem do klucza i źródeł.
5. **Zapis:** próba z ROLLBACK, potem jedna transakcja. Kopia poprzednich wersji jest w tabeli `audit_backup_bch_20261124` (22 wiersze, RLS włączone, bez dostępu z API).

Pliki robocze (kontener sesji): `/home/claude/bch-audit/` z podkatalogami `solve/` (odpowiedzi solverów), `adjud/` (werdykty i SQL per wycinek) i plikiem `APPLY.sql`.

## Wynik

- **Zgodność solvera z kluczem:** w 2024 pytaniach rozbieżna litera wyszła w 7. Flagę albo niską pewność miało 81 pytań i wszystkie zostały rozstrzygnięte.
- **Dezaktywowane duplikaty (`duplicate_of`):** 38.
  - 22 kopie `bchl-*` pytań stomatologicznych `bch-*`. Pytania `bch-*` mają tracks = null, więc lekarski i tak je widzi.
  - 16 kopii w obrębie `bch-*`.
- **Klucze zmienione:** 6.
  - `bchl-1326`: „wszystkie” → „1, 2, 4 i 5” (nowa opcja b). Szczawiooctan jest regenerowany w cyklu (Lippincott 09).
  - `bch-05-064`: „1, 3, 4” → „1 i 4” (nowa opcja e). Inhibitor kompetycyjny wiąże się w centrum aktywnym (Lippincott 05).
  - `bch-06-043`: a → b („I, III, V”, czyli witaminy C, E i A jako antyoksydanty).
  - `bchl-0439`: d → a. Izoniazyd to analog pirydoksyny; niacynę usunięto z opcji.
  - `bchl-1004`: a → b. Hydroksymetylotransferaza glicynowa to ta sama co serynowa (Harper).
  - `bchl-0985`: e → b. Diagnostyka dny opiera się na RTG i moczanach we krwi.
- **Opcje poprawione, klucz bez zmian:** 8. Usunięta druga poprawna albo zdublowana opcja.
  - `bch-06-004`, `bchl-0813`, `bchl-0522`, `bchl-0693`, `bchl-0127`, `bchl-0879`, `bchl-1285`, `bchl-0328`.
- **Wyjaśnienie poprawione, klucz bez zmian:** 8.
  - `bch-02-019`, `bchl-1551`, `bchl-0069`, `bchl-0412`, `bch-05-081`, `bchl-1361`, `bchl-0652`.
  - `bchl-0496`: uzupełnione polecenie („Z poniższych stwierdzeń prawdziwe są:”).

## Rozstrzygnięcia słabiej oparte (źródła milczą, rozstrzygnięto wiedzą ogólną)

- `bchl-0809`: cytrynian jako aktywator fruktozo-1,6-bisfosfatazy. Klucz zostaje, choć źródła tego nie potwierdzają.
- `bchl-0001`: treonina jako dawca fragmentów jednowęglowych (tylko pośrednio, przez glicynę). Klucz zostaje.
- `bchl-0741`: pułapka „kwas arachidowy” vs „arachidonowy”. Klucz zgodny z dosłowną treścią, ale pytanie słabo różnicuje.
- `bchl-0764`: „hiperwitaminoza B”, możliwa literówka zamiast D. Pytanie zostawione bez zmian.
- `bchl-0761`, `bchl-0460`, `bchl-0337`, `bchl-0188`, `bchl-1532`, `bchl-0651`, `bchl-0733`: klucz potwierdzony wiedzą ogólną.

## Czego audyt nie objął

- Pytań nieaktywnych (ukrytych do sylabusa letniego).
- Bliskich wariantów o różnych opcjach. Wskazane przez solvery, zostawione zgodnie z regułą deduplikacji („różne opcje = wariant zostaje”):
  - `bch-06-003`/`027`, `012`/`029`, `007`/`034`/`050`, `009`/`025`, `044`/`047`, `bch-06-020`/`bchl-0241`;
  - `bch-13-013`/`037`, `bch-05-041`/`046`, `bch-09-006`/`020`, `bch-03-011`/`041`, `bch-05-014`/`093`, `bch-08-004`/`026`, `bch-12-004`/`bchl-0276`.
