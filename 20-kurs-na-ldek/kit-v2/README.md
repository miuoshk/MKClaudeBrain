# kit_v2: jak powstały wykłady i schematy przedmiotów klinicznych

Kopia z Maca: `~/Downloads/Claude prezentacje/KursLDEW_zrodla/` (stan 29.11.2026), bez `kit_v2/art/` (145 MB rycin dekoracyjnych) i bez obrazów dema. Oryginał na Macu jest źródłem do budowania. Tu leży po to, żeby każde konto wiedziało, jak to działa.

## Co to jest

- 38 wykładów LDEW (BSL, CHIR, ENDO, ORTO, PED, PERIO, PROT, ZACH), ok. 7100 slajdów, zbudowane z danych, nie klikane w PowerPoincie.
- Wykład to `deck.json` (okładka, zakres) i `part*.mjs`, czyli lista slajdów stałych typów (`lancuch`, `kroki`, `cykl`, `algorytm`, `schemat`, `rycinaOznaczenia`, `tabela`…), oraz `assets/`.
- `kit_v2/build.mjs` (pptxgenjs, Hanken Grotesk) składa PPTX, a `render.sh` robi PDF i PNG do kontroli. Wykład oddaje się z zerem `WARN`.
- Własne schematy rastrowe/SVG wykładów: prefiks `k_` / `kl_`, generatory w `assets/src_k/` albo `svg_src/` (na Macu, nie tutaj).

## Pliki tutaj

| Plik | Co |
|---|---|
| `INSTRUKCJA-KURSU.md` | instrukcja dla czatu robiącego prezentacje (v2.1): treść, ryciny, szata, **§8 gramatyka schematów**, §17 zakazane słowa |
| `README-ZRODLA.md` | opis paczki źródeł, liczby, uwaga o rycinach z podręczników |
| `kit_v2/README.md` | typy slajdów w 1 linijce, limity znaków, proporcje obrazów, znane ograniczenia |
| `kit_v2/SCHEMA.md` | kontrakt pól każdego typu slajdu (ten sam plik jest w repo KursNaLDEK `docs/podrecznik/KIT_V2_SCHEMA.md`) |
| `kit_v2/build.mjs`, `lib/`, `render.sh`, `tools/`, `ref/`, `fonts/`, `demo/` | builder i jego wzorce |
| `KOMPLETNOSC*.md`, `KLUCZOWE.md`, `HASLA.md`, `RYCINY_PODMIANA.md`, `HANDOVER_2026-11-14.md`, `DECYZJE_DO_PRZEJRZENIA.md` | standardy i stan z rund 1–2 |

## Jak to trafia do podręcznika

1. Kopie `part*.mjs` leżą w repo KursNaLDEK: `content/<przedmiot>/wyklad/<W>/`.
2. `npm run podrecznik:schematy` robi z nich `content/_schematy/<W>.json`.
3. Aplikacja rysuje bloki sama (`features/shared/schematy/`, kolory z `schematy.css` z tokenów marki, wersja szeroka i wąska, kontrola plątaniny).
4. W rozdziale: `::schemat{wyklad czesc blok}` albo zwykłe `::rycina{id}`, które `content/_schematy/_ryciny.json` podmienia na blok (336 takich w przedmiotach klinicznych).

## Gramatyka schematów (jedna w całym kursie, INSTRUKCJA-KURSU §8)

| Rodzaj (kit_v2 `kind`) | Wygląd | zsvg |
|---|---|---|
| `stan` | białe pole, obwódka mgła `#CFDBD1` | `bx` |
| `proces` | szron `#E4ECE5`, obwódka mech `#5E7F6A` | `en` |
| `skutek` | `#F6F1E1`, obwódka `#C9B37F` | `pr` |
| `lek` | pigułka `#F3D9D2`, tekst `#8F2F22` | `drug()` |
| `postepowanie` | butelka `#173A2A`, tekst krem `#EFE4C6` | `po` |
| strefa | `#F1ECDD`, etykieta wersalikami | `zone` |

Strzałka ciągła butelka = prowadzi do. Kreska poprzeczna = hamuje. Linia przerywana = sprzężenie zwrotne albo droga opcjonalna. Bursztyn tylko jako złota kropka.
