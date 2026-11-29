# STAN ŚRODOWISKA — fabryka LDEK

Sesja Cowork, chmura. Data: 2026-08-13.

## Gdzie co leży

Folder roboczy: `~/fabryka-ldek/` (sandbox sesji, **nie** dysk Miłosza).

```
materialy/      zac01–zac05.txt, wszystkie z lokalizatorami, prep_source OK
robocze/        pusty — tu lądują plany i batche w trakcie
wyniki/         pusty — tu lądują batche final, SQL, arkusze
rejestr/        rejestr-zachowawcza.json — 181 pozycji
gotowe-batche/  8 batchy .txt + SQL + NAPRAWA-*.sql
narzedzia/      make_update_sql.py, fix_meta.py, skan_meta_odwolan.py
dokumentacja/   MANUAL-DLA-BOTA.md, HANDOVER-ZACHOWAWCZA.md,
                HANDOVER-COWORK.md, PROMPTY.md
bin/            dowiązania do 12 skryptów obu skilli
```

## Skille

`ldek-fabryka` i `ldek-eksport` — **zainstalowane w koncie**, zsynchronizowane
do `/root/.claude/skills/synced/`. Nie trzeba ich wgrywać ponownie.

Skrypty wołamy przez `bin/`, np. `python3 bin/audit_batch.py plik.txt`.

## Smoke test — wynik

| skrypt | status |
|---|---|
| plan_batch.py | OK |
| zest_builder.py | OK |
| prep_source.py | OK (5/5 materiałów) |
| audit_batch.py | OK |
| verify_source.py | OK |
| registry.py check | OK |
| apply_plan.py | OK (--help) |
| blind_review.py sheet/compare | OK |
| coverage.py | OK |
| validate.py | OK |
| to_sql.py | OK (plik jako argument pozycyjny, nie stdin) |
| make_update_sql.py | **naprawiony** — patrz niżej |
| fix_meta.py | OK (bierze ścieżki z argv, nie ma --help) |
| skan_meta_odwolan.py | OK po `pip install supabase` (2.31.0) |

## Co naprawiłem w `narzedzia/make_update_sql.py`

Skrypt w ogóle się nie uruchamiał. Dwa błędy:

1. **SyntaxError na Pythonie 3.11** — linia 58 miała `{",\n".join(rows)}`
   wewnątrz f-stringa. Backslash w wyrażeniu f-stringa jest legalny dopiero
   od 3.12. Wyniosłem `join` do zmiennej `rows_sql` przed f-stringiem.
2. **Zaszyta martwa ścieżka** `/home/claude/build-v2/ldek-eksport/scripts`
   do importu `batch_parser`. Zastąpiona listą kandydatów (zmienna
   `LDEK_EKSPORT_SCRIPTS`, katalog skilla, stara ścieżka) z czytelnym błędem,
   jeśli żaden nie zadziała.

Zweryfikowane: `python3 narzedzia/make_update_sql.py gotowe-batche/zac01-batch01.txt
ZAC-01 out.sql` → 12 pytań, poprawny SQL z BEGIN/COMMIT i kontrolą COUNT.

## Rejestr vs pliki

| temat | rejestr | pliki .txt | uwaga |
|---|---|---|---|
| ZAC-01 | 12 | 12 | zgadza się |
| ZAC-02 | 12 | 12 | zgadza się |
| ZAC-03 | 12 | 12 | zgadza się |
| ZAC-04 | 95 | 127 (5 batchy) | batch03 = 32 poza rejestrem, zgodnie z planem |
| ZAC-05 | 50 | **0** | **brak plików batchy** |
| razem | 181 | | |

**Luka: ZAC-05.** Rejestr zna 50 pytań (odciski), ale w pakiecie nie ma
ani jednego pliku `zac05-batch*.txt` ani SQL. Nie ma też 23 pytań tury 1
czekających na dogrywkę po zastrzeżeniach solvera. Materiał `zac05.txt` jest.
Do odzyskania z innego źródła albo do odtworzenia.

## Sprawy otwarte (z HANDOVER-COWORK sekcja 7)

1. **ZAC-04 tura 3** — `gotowe-batche/zac04-batch03.txt`, 32 pytania
   o kompozytach. Bramki przechodzi: 0 błędów twardych, 0 niepotwierdzonych
   cytatów, brak kolizji z rejestrem, klucze a7/b7/c6/d6/e6. Nie przeszła
   ślepej recenzji — czeka na poprawki.
2. **ZAC-05 tura 1** — 23 pytania, 3 po zastrzeżeniach. Pliki nieobecne.
3. **ZAC-01/02/03 w bazie ze starą treścią** — `NAPRAWA-*.sql` gotowe.
   Przed uruchomieniem: `SELECT count(*) FROM public.questions
   WHERE topic_id = 'ZAC-01';` musi zwrócić 12.

## Pokrycie materiału

`coverage.py` na zac04: **75% materiału niepokryte** mimo 127 pytań.
Warto przejrzeć — albo dobić batche, albo świadomie odpuścić fragmenty.

## Zastrzeżenie o dysku

Ten folder żyje w sandboxie sesji, nie na MacBooku. Żaden folder lokalny nie
jest podłączony. Efekty (batche, SQL, arkusze) trzeba odbierać przez wysyłkę
plików albo podłączyć folder w aplikacji desktopowej.
