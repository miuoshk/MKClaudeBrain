# Handover — fabryka pytań LDEW · Stomatologia zachowawcza (i kolejne przedmioty)

> Stan po sesji 2026-08-10/11. Ten dokument zastępuje `HANDOVER-ortodoncja.md`
> jako aktualny punkt wejścia — ortodontyczny zostaje jako archiwum katalogu błędów.
> Skille w wersji **v2** (paczki `ldek-fabryka.skill`, `ldek-eksport.skill` z tej sesji).

---

## 1. Stan produkcji

| Przedmiot | Tematy | Pytania | Status |
|---|---|---:|---|
| Ortodoncja (LDEK) | ORT-01…ORT-12 | 731 (rejestr) | zamknięta produkcja + blind review pass |
| **Zachowawcza (LDEW)** | ZAC-01…ZAC-23 | **12** (ZAC-01) | batch 1 po bramkach, **przed ślepą recenzją** |

### ZAC-01 — dokładny status

- `zac01-batch01.txt` — 12 pytań (4×T-ZEST, 5×T-UZUP, 3×T-OCEN), seed planu `ORT03`→nie: **`ZAC01`**, seed kluczy `ZAC01-keys`.
- Bramki: audyt **0 błędów** / 4 ostrzeżenia kontekstowe (celowe pułapki długościowe, „wszystkie wymienione" w dystraktorze); verify_source **22/22 potwierdzone, 0 ostrzeżeń**; pokrycie 6/9 sekcji (94% słów — luka tylko w [1.3] Rozpoznanie i [1.4.2] Planowanie, najkrótsze fragmenty).
- `zac01-batch01.sql` — zwalidowany `pglast`, **NIE wgrany** do Supabase.
- Rejestr `rejestr-zachowawcza.json` — założony pusty, batch **NIE dopisany** (dopisujemy po akceptacji).
- **Blokery przed wgraniem:** (a) ślepa recenzja w oknie B (arkusz `zac01-arkusz.md` + materiał, BEZ batcha), (b) walidacja merytoryczna. Pytania do najuważniejszego sprawdzenia: **ZAC01-004** (logika progowa kwalifikacji ryzyka próchnicy — interpretacja skali 0/1/2) i **ZAC01-009** (negatywne o danych identyfikujących lekarza).
- Tematy ZAC-01…ZAC-23 są już w Supabase (potwierdzone przez operatora).

---

## 2. Co się zmieniło w skillach (v2) — cztery naprawione bugi

Wszystkie naprawione **u źródła w skryptach**. Stare obejścia (regex post-processing
po apply_plan itd.) są zbędne — nie stosuj ich.

| # | Skrypt | Bug | Skutek przed naprawą |
|---|---|---|---|
| 1 | `apply_plan.py` | `\s*$` w regexie klucza połykał `\n` | znikała pusta linia `KLUCZ:`/`WYJAŚNIENIE:` w każdym permutowanym pytaniu (historyczny bug z ortodoncji) |
| 2 | `verify_source.py` | sekcje sprawdzane czystymi 4-gramami, globalnie mieszanką 2/3/4 | każdy cytat <4 słów → fałszywe „nie w [sekcji]" |
| 3 | `audit_batch.py` | reguła 12 (dowód: dla każdego pytania) nieegzekwowana | T-UZUP/T-OCEN przechodziły bez cytatu; bramka antyhalucynacyjna kryła ~1/3 batcha |
| 4 | `prep_source.py` | luźniejszy wzorzec lokalizatora niż verify_source + brak detekcji list | prep mówił „OK" dla materiału, którego verify nie umiał zmapować |

**Nowe twarde zachowanie:** brak wiersza `dowód:` z lokalizatorem w JAKIMKOLWIEK
pytaniu = BŁĄD audytu. Piszesz cytat dowodowy dla każdego pytania, nie tylko T-ZEST.

---

## 3. Przygotowanie materiału źródłowego — procedura obowiązkowa

To była przyczyna 100% strat czasu w tej sesji. Materiał „czysty tekst" z eksportu
podręcznika zwykle **nie ma lokalizatorów** i **ma listy numerowane** — obie rzeczy
trzeba naprawić PRZED pierwszym pytaniem.

### Krok po kroku

1. `prep_source.py plik.txt` — jeśli zielone, idź do produkcji. Jeśli nie:
2. **Brak lokalizatorów** → dopisz numerację do istniejących nagłówków słownych.
   Format ścisły: `1.1. Tytuł` (numer + **kropka** + spacja + tytuł ≤16 słów).
   Nie zmieniaj ani słowa treści — tylko tag przed nagłówkiem.
   Sekcje >800 słów rozbij na podsekcje (`1.4.1.`, `1.4.2.`, `1.4.3.`).
3. **Listy numerowane w treści** (`1. ból,` / `7. padaczkę,`) → zamień kropkę
   na nawias: `1) ból,` / `7) padaczkę,`. Wyłącznie znak numeracji, nigdy treść.
   Nagłówkom zostaw kropki.
4. Ponów `prep_source.py` — musi być zielone.
5. Cytaty w batchu przepisuj **z wersji po przygotowaniu** (z nawiasami).

### Wzorzec z tej sesji (ZAC-01)

Materiał 3111 słów, 5 nagłówków słownych → nadane lokalizatory:
`1.` całość, `1.1.` Wywiad, `1.2.` Badanie przedmiotowe, `1.3.` Rozpoznanie,
`1.4.` Plan profilaktyczno-leczniczy (+ `1.4.1.` ocena ryzyka, `1.4.2.` planowanie,
`1.4.3.` zgoda i przebieg), `1.5.` Dokumentacja medyczna. 33 linie list → nawiasy.

---

## 4. Pipeline produkcji (bez zmian koncepcyjnych, skróty zaktualizowane)

Skille zainstalowane natywnie w `/mnt/skills/user/` — **jeśli zawierają wersję v2**
(sprawdź: `grep -c "Changelog v2" /mnt/skills/user/ldek-fabryka/SKILL.md` → `1`).
Jeśli nie, rozpakuj paczki z tej sesji do katalogu roboczego i używaj ścieżek build.

```
prep_source (zielone!) 
  → plan_batch N --seed {TEMAT}
  → zest_builder (dla T-ZEST z planu; trzymać się wyjścia BEZWZGLĘDNIE)
  → pisanie (dowód: DLA KAŻDEGO pytania; pogrubienia w wyjaśnieniach)
  → audit_batch → 0 błędów
  → verify_source → 0 niepotwierdzonych, 0 ostrzeżeń
  → coverage → świadoma decyzja o lukach
  → registry check
  → apply_plan --seed {TEMAT}-keys
  → re-audyt (permutacja mogła przesunąć cue długościowe)
  → validate + to_sql --topic-id {TEMAT} --id-prefix {prefiks} --schema ldew
  → pglast syntax check
  → blind_review sheet → OKNO B (arkusz + materiał, NIGDY batch)
  → compare → naprawa → walidacja merytoryczna → Supabase (Run without RLS)
  → registry add → zachowaj rejestr-{przedmiot}.json
```

Konwencja ID w batchu TXT: `ZAC01-001` (temat bez myślnika + numer).
`to_sql.py` sam mapuje na `zac-01-001` w bazie i sam numeruje od MAX+1 —
nie martwisz się `start_question_number`.

---

## 5. Prompt startowy dla kolejnego przedmiotu (kopiuj-wklej)

```
Odpalamy fabrykę pytań LDEW. Przedmiot: {np. ldew-periodontologia, prefiks per-,
tematy PER-01…PER-22 wg exports/ldew-periodontologia-claude-handover.md}.

Załączam: materiał .txt do tematu {PER-NN}, rejestr rejestr-{przedmiot}.json
(albo napisz „nowy przedmiot" — założysz pusty).

Procedura: HANDOVER-zachowawcza.md sekcje 3–4. Skille v2.
Najpierw prep_source — jeśli czerwony, przygotuj materiał wg sekcji 3 i pokaż
mi diff nagłówków przed pisaniem. Potem pełny pipeline do arkusza ślepej recenzji.
N pytań: {liczba albo „wg reguły 1/110 słów"}.
```

### Pliki, które trzymasz między sesjami (per przedmiot)

- `rejestr-{przedmiot}.json` — po każdym `registry add`
- materiały źródłowe **po przygotowaniu** (z lokalizatorami) — cytaty odnoszą się do nich
- ten handover

---

## 6. Znane pułapki operatorskie (aktualne)

1. Ślepa recenzja: do okna B **tylko arkusz + materiał**. Batch ma klucze — unieważnia recenzję.
2. 100% zgodności w oknie B przy materiale opisowym (jak ZAC-01) = sygnał ostrzegawczy, nie sukces. Celuj 85–90%.
3. Zielony audyt ≠ prawdziwy klucz. Walidacja merytoryczna pozostaje obowiązkowa — po odejściu Kasi Drobny wciąż **nieobsadzona**.
4. Literówki źródła zostają w cytatach. Poprawiasz w treści pytania, nie w `dowód:`.
5. Przy dobitce do tematu z bazy: `to_sql` numeruje od MAX+1 sam, ale do rejestru dopisujesz **tylko nowe** pytania.
6. Supabase: **Run without RLS**, nigdy „Run and enable RLS"; nie wycinaj `UPDATE question_count`.
