# Raport końcowy — Rozdział 9: Zapobieganie próchnicy zębów zac09.txt

## Podsumowanie liczbowe

| Tura | Zakres materiału | ID pytań | Liczba pytań | Batch-label |
|---|---|---|---|---|
| 1 | 9.1–9.4 (część), higiena jamy ustnej | ZAC09-001 – 028 | 28 | e_zac_2026/1 |
| 2 | 9.4 (koniec) – 9.5, higiena + profilaktyka fluorkowa (wstęp) | ZAC09-029 – 049 | 21 | e_zac_2026/2 |
| 3 | 9.6–9.7, profilaktyka fluorkowa endogenna i egzogenna | ZAC09-050 – 073 | 24 | e_zac_2026/3 |
| 4 | 9.8–9.9, lakowanie zębów + profilaktyka wg grup ryzyka | ZAC09-074 – 086 | 13 | e_zac_2026/4 |
| 5 | domykająca — luki w 9.1 i 9.3 wykryte przez `coverage.py` | ZAC09-087 – 089 | 3 | e_zac_2026/5 |
| **Razem** | **cały rozdział 9** | **ZAC09-001 – 089** | **89** | — |

## Typy pytań (całość)

- T-UZUP (uzupełnienie): 35
- T-OCEN (ocena zależności): 25
- T-ZEST (zestawieniowe, 5 stwierdzeń): 29

## Rozkład kluczy (całość)

a=20, b=19, c=19, d=16, e=15 — rozkład zbliżony do równomiernego (17.8
oczekiwane na literę przy 89 pytaniach), bez wyraźnego obciążenia.

## Status audytu

Wszystkie 5 tur przeszły pełną ścieżkę: `audit_batch.py` → 0 błędów
twardych w każdej turze po permutacji (`apply_plan.py`) → `verify_source.py`
→ 100% pokrycia cytatów we wszystkich turach (łącznie ponad 110
zweryfikowanych cytatów, 0 niepotwierdzonych) → `narzedzia/bramka_progi.py`
→ 0 błędów twardych → `registry.py check` → brak kolizji z 181 wcześniej
wydanymi pytaniami ani między nowymi turami.

Utrzymujące się ostrzeżenia mają charakter kontekstowy i są świadomie
zaakceptowane:
- kilkukrotny kwantyfikator absolutny w opcjach „wszystkie wymienione” /
  „żadne z wymienionych” — tekst wiążący z `zest_builder.py`, nie do
  usunięcia bez złamania reguły „kopiuj dosłownie”;
- 1 fałszywie dodatni sygnał `bramka_progi.py` na ZAC09-075 — zakresy
  liczbowe w opcjach A/B dotyczą różnych jednostek (dni/lata) i różnych
  odniesień (zęby trzonowe vs przedtrzonowe), narzędzie tego nie
  rozróżnia — analogiczny fałszywy alarm jak w Turze 2 na ZAC09-041.

## Pokrycie materiału (`coverage.py`)

Po Turze 4 wykryto lukę: podrozdziały 9.1 (Wprowadzenie, 350 słów, tylko 1
pytanie) i 9.3 (Zapobieganie osobnicze, 49 słów, 0 pytań). Tura 5 (3
pytania) domknęła tę lukę. Finalny raport pokrycia:

```
9/9 podrozdziałów z pytaniami (100%)
Materiał pokryty równomiernie.
```

## Dostarczone pliki

Dla każdej tury: `*.sql` (gotowe do importu) oraz `*-arkusz.md` (arkusz do
ślepej recenzji, bez kluczy i wyjaśnień).

## Krytyczne — zanim pytania trafią do bazy

**Żadna tura nie została jeszcze dopisana do rejestru
(`registry.py add`).** Zgodnie z wiążącą procedurą (`CLAUDE.md`, krok 11–12)
każda tura wymaga ślepej recenzji przeprowadzonej w **osobnej sesji
czatu** — do tej sesji należy przesłać wyłącznie arkusz (`*-arkusz.md`)
razem z odpowiednim wycinkiem materiału źródłowego, nigdy pliku batcha z
kluczami. Dopiero po potwierdzeniu recenzji każdej tury z osobna wolno
uruchomić `registry.py add` dla tej tury.

Recenzja pięciu arkuszy = pięć osobnych sesji (lub jedna sesja przechodząca
przez wszystkie pięć arkuszy po kolei, o ile świadomie widzi tylko treść
pytań bez kluczy).
