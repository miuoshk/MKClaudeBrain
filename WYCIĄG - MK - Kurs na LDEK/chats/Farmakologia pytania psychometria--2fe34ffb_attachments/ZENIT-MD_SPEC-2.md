# ZENIT-MD v1 — format notatek do aplikacji

Notatka to zwykły GitHub Flavored Markdown (GFM) z czterema konwencjami. Każda z nich czyta się sensownie także w gołym rendererze, więc plik nadaje się do repo, do aplikacji i do PDF bez zmian.

**Zasada nadrzędna: zero surowego HTML w treści.** Wszystko, co ma wyglądać inaczej niż zwykły tekst, oznaczamy składnią markdownu, a renderer aplikacji zamienia to na komponenty.

## 1. Frontmatter (YAML)

```yaml
---
id: farm-w02-autakoidy          # unikalny, stały; służy do powiązania z topic_id w Supabase
przedmiot: farmakologia
blok: W02                       # kod bloku z rozpiski
tytul: Farmakologia autakoidów
podtytul: Wejściówka 12–16.10.2026
zrodlo: Olszanecki, Wołkow, Jawień. Farmakologia, t. 1, PZWL 2023
strony: 46–77
wersja: 2.0
data: 2026-10-09
---
```

## 2. Struktura

- `#` – tylko tytuł notatki (jeden na plik).
- `##` – moduł (jeden autakoid, jedna grupa leków). Aplikacja buduje z nich spis treści i nawigację.
- `###` – części modułu. Stała kolejność w każdym module: **W jednym zdaniu → Skąd się bierze → Receptory → Leki → Sprawdź się**.
- Tabele GFM, listy, pogrubienia, kursywa, `![podpis](plik.svg)` dla rycin.

## 3. Callouty (składnia „GitHub alerts”, rozszerzona o własne typy)

```markdown
> [!LANCUCH] Dlaczego ACEI wywołuje kaszel
> ACEI hamuje ACE → ACE to też kininaza II → bradykinina się kumuluje → drażni oskrzela → suchy kaszel.
```

| Typ | Znaczenie | Wygląd w aplikacji |
| --- | --- | --- |
| `[!LANCUCH]` | ciąg przyczynowo-skutkowy | turkus, ikona strzałek |
| `[!ANALOGIA]` | obrazowe wytłumaczenie | jasny, ikona żarówki |
| `[!ZAPAMIETAJ]` | jedno zdanie do wbicia w głowę | złoto |
| `[!PULAPKA]` | typowy błąd na wejściówce lub egzaminie | czerwień stonowana |
| `[!POZA]` | treść spoza podręcznika | przerywana ramka |
| `[!SPRAWDZ]` | pytanie do aktywnego przypominania | neutralny, numerowany |
| `[!ODPOWIEDZ]` | odpowiedź do poprzedniego `[!SPRAWDZ]` | **domyślnie zwinięta** (klik = rozwiń); w PDF rozwinięta |

Pierwsza linia po typie to tytuł calloutu (może być pusty). Callout może zawierać listy i tabele.

## 4. Znaczniki w tekście

| Zapis | Znaczenie | Render |
| --- | --- | --- |
| `[B]` | **bardzo często pytane** (wejściówki z ostatnich lat i egzamin) | mały znaczek „B” |
| `(s. 47)` lub `(s. 46–48)` | strona w podręczniku źródłowym | szary chip, w aplikacji z tooltipem „Olszanecki, t. 1” |
| `**nazwa leku**` | pierwsze wystąpienie leku w module | jeśli nazwa jest na liście leków przedmiotu, aplikacja linkuje ją do karty leku i do mapy |

Nazwiska prowadzących nigdy nie trafiają do treści.

## 5. Ryciny

- Wyłącznie własne SVG (nie skany z podręcznika).
- Kolory w SVG jako zmienne CSS z jasnym fallbackiem: `style="fill:var(--d-box,#FFFFFF)"`. Dzięki temu ten sam plik przełącza się z motywem aplikacji.
- Plik obok notatki, odwołanie względne: `![Oś RAA i punkty blokady](rycina_raa.svg)`.

## 6. Implementacja w aplikacji (dla Cursora)

- Renderer: `react-markdown` + `remark-gfm` + `remark-frontmatter`.
- Własny plugin remark (ok. 60 linii):
  1. blockquote, którego pierwszy tekst pasuje do `^\[!(LANCUCH|ANALOGIA|ZAPAMIETAJ|PULAPKA|POZA|SPRAWDZ|ODPOWIEDZ)\]\s*(.*)$` → węzeł `callout` z `type` i `title`;
  2. tekst `[B]` → węzeł `badge`;
  3. regex `\(s\. (\d+(?:–\d+)?)\)` → węzeł `pageRef`;
  4. `strong`, którego tekst (lowercase) jest w słowniku leków przedmiotu → `drugLink` (id karty).
- Komponenty: `Callout` (warianty jak w tabeli w sekcji 3; `ODPOWIEDZ` jako `<details>`), `Badge`, `PageRef`, `DrugLink`.
- Motyw: zmienne CSS `--d-*` dla rycin zdefiniowane w motywie jasnym i ciemnym aplikacji.
- Spis treści z `##`.
- Postęp czytania: zapis ostatniego modułu per użytkownik.
