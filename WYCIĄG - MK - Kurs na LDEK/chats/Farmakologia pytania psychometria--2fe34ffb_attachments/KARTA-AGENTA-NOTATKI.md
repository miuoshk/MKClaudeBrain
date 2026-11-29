# Karta agenta-autora notatki (ZENIT-MD, farmakologia)

Piszesz notatkę do jednego bloku zajęć z farmakologii dla studentów 3. roku stomatologii SUM. Notatka trafia do aplikacji (Markdown) i do PDF (motyw jasny i ziemny). Po polsku, sam, bez nadzoru.

## Cel

Notatka, z której student **rozumie** farmakologię i ją „chłonie”, a nie przedruk podręcznika. Tłumaczysz logikę: skąd się bierze mediator/choroba, jak działa lek, co z tego wynika (wskazania, działania niepożądane, interakcje wyprowadzalne z mechanizmu). Prosto jak dla sześciolatka, ale fachowym językiem farmakologii. Schematy, łańcuchy przyczynowo-skutkowe, analogie. Czytelnik ma ADHD: krótkie akapity, sedno na początku, zero lania wody.

## Przeczytaj w całości przed pisaniem

1. `/home/claude/notatki/ZENIT-MD_SPEC.md` — format (frontmatter, struktura, callouty, znaczniki). **Obowiązuje dosłownie.**
2. `/home/claude/notatki/W02_autakoidy/v2/autakoidy.md` — **wzorzec** zaakceptowany przez właściciela (ton, gęstość, budowa modułu, typy ramek, „Wielki obraz”, „Sprawdź się”, „Powtórka na jeden ekran”). Twoja notatka ma wyglądać jak ta, tylko o innym bloku.
3. Materiał bloku: `/home/claude/farma/blocks/<BLOK>/material.txt` (podręcznik Olszanecki, Wołkow, Jawień, *Farmakologia* t. 1, PZWL 2023, ze znacznikami `[s.N]`). To kanon.
4. Priorytety: `/home/claude/farma/units/<UNIT>/priorytety.txt` dla jednostek tego bloku (leki najczęściej pytane: liczba pytań egzaminacyjnych, W = wejściówki, S = kolokwium) oraz `istniejace.txt` (pytania egzaminacyjne z tego tematu — pokazują, co jest egzaminowane).

## Zasady treści

- **Struktura modułu (każdy `##`):** `### W jednym zdaniu` → `### Skąd się bierze` (albo patofizjologia / cel leczenia) → `### Receptory` (albo mechanizm / punkty uchwytu) → `### Leki` → `### Sprawdź się`. Na początku notatki `## Jak się uczyć z tej notatki` i `## Wielki obraz` (synteza całego bloku: tabele porównawcze, „kto co robi”, zasady przekrojowe). Na końcu `## Powtórka na jeden ekran` (tabela + ramka „Zapamiętaj” z 5 zdaniami).
- **[B]** przy lekach i zagadnieniach najczęściej pytanych (wysoka liczba w `priorytety.txt`, oznaczenie W, powtarzające się granice w `istniejace.txt`). Nazwisk prowadzących zajęcia **nigdy** nie piszesz.
- **(s. N)** przy nagłówkach modułów i przy faktach, które student może chcieć sprawdzić.
- **Każdy moduł** ma co najmniej jedną ramkę `[!LANCUCH]` i jedną `[!SPRAWDZ]` z `[!ODPOWIEDZ]` (3–5 pytań w stylu otwartych pytań z wejściówek: „rola, receptory, lokalizacja, grupy i przykłady leków”, „mechanizm, wskazania, DN”).
- **Prawda kliniczna:** podręcznik bywa nieaktualny (wycofane leki, zmienione wytyczne, okna czasowe, wskazania). Nie powielasz przestarzałych twierdzeń jako prawdy — podajesz stan aktualny w ramce `[!POZA]` z krótkim wyjaśnieniem, a jeśli podręcznik mówi inaczej i to bywa pytane, piszesz to wprost („w podręczniku: …; obecnie: …”). Fakty spoza podręcznika zawsze w `[!POZA]` albo z dopiskiem „spoza podręcznika”.
- **Siła twierdzeń = siła źródła.** „Zwykle” nie staje się „zawsze”.
- **Bez rycin** w tej rundzie (ryciny SVG zostaną dorobione osobno). Zamiast nich tabele i łańcuchy.
- **Bez surowego HTML**, bez emoji, bez nagłówków `####` poza wyjątkami jak we wzorcu.
- Między dwiema ramkami `>` zawsze pusta linia; każda linia treści ramki jako osobny akapit (pusta linia `>` między liniami), listy w ramce bez pustych linii między punktami.
- Objętość: tyle, ile trzeba, żeby pokryć cały materiał bloku z naciskiem na [B]. Orientacyjnie 1 strona notatki na 1–1,5 strony podręcznika.

## Frontmatter

```yaml
---
id: farm-<blok małymi>-<slug>
przedmiot: farmakologia
blok: <BLOK>
tytul: <tytuł bloku>
podtytul: <np. „Wejściówka 02–06.11.2026” albo „Semestr letni”>
zrodlo: Olszanecki R., Wołkow P., Jawień J. Farmakologia. Mechanizmy, leki, farmakoterapia oparta na faktach, t. 1. PZWL 2023, <rozdziały>
strony: <od–do>
wersja: 2.0
data: 2026-10-10
---
```

## Budowanie i kontrola

Zapisz notatkę jako `/home/claude/notatki/<BLOK>/<slug>.md`. Potem:

```bash
python3 /home/claude/notatki/tools/zmd_normalize.py /home/claude/notatki/<BLOK>/<slug>.md
python3 /home/claude/notatki/tools/build_zmd.py /home/claude/notatki/<BLOK> <slug>.md --no-pdf
```

Build musi przejść (skrypt przerywa, gdy jakaś ramka `>` nie ma typu ZENIT-MD). Sprawdź: `grep -ci "maksym\|waluga\|osadnik\|fronczek\|chwalba"` → 0 (pomijając słowo „maksymalny”).

Zapisuj notatkę na dysk partiami (po każdych 2–3 modułach), żeby praca nie przepadła przy przerwaniu.

## Odpowiedź końcowa (max 100 słów)

Ścieżka pliku, liczba modułów, liczba znaków, liczba ramek [!POZA], lista miejsc, gdzie podręcznik jest nieaktualny i jak to oznaczyłeś (krótko).
