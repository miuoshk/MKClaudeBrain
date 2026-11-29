# Kurs na LDEW

Stan: 2026-10-21.

## Co to jest

Kursy nostryfikacyjne dla lekarzy dentystów z Ukrainy przygotowujących się do polskiego egzaminu (LDEW). Prowadzone wyłącznie pod marką LDEW. Bez korepetycji maturalnych.

## Model i ceny

- 399 zł / miesiąc
- 1499 zł / pół roku
- 2699 zł / rok
- Kursy już zarabiają (wrzesień 2026). W strategii przychodowej LDEW jest razem z LDEK głównym źródłem przychodu; pierwszy na liście ekspansji (LDEW → LDEK → LEW → LEK).

## Materiały

- Prezentacje PowerPoint i skrypty dla wykładowców w stylu Clinical Premium (granat/złoto, Georgia/Calibri).
- Baza pytań używa schematu `ldew` w eksporcie SQL (`to_sql.py --schema ldew`: kolumna `text`, opcje jako tablica `{id, text}`, `batch_label`); `profiles.current_product` przyjmuje wartość `ldew`.

## Plan

- Dedykowana gałąź „Kurs na LDEW” na istniejącym silniku kursnaldek.pl.
- Materiały robocze (prezentacje, pliki): folder `Zenit Labs/Kurs na LDEW` (poza bazą wiedzy).
