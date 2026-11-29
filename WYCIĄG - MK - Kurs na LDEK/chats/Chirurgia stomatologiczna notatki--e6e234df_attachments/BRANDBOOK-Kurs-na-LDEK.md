# Kurs na LDEK – brandbook

Kurs na LDEK to platforma do nauki na egzaminy stomatologiczne i medyczne (LDEK, LDEW, przedklinika), produkt ZENIT LABS. Wygląda jak dobra biblioteka medyczna nocą: głęboka zieleń, złoto użyte oszczędnie, szeryfowe tytuły, spokojny tekst. Zero krzyku, zero ozdobników.

## Zasady w pięciu zdaniach

1. Tło `ground`, tekst `ink`, jedno złote miejsce na ekran (`action` albo `zenit-gold`).
2. Tytuły w **DM Serif Display** (tylko waga 400), cała reszta w **DM Sans**.
3. Ikony **Lucide, kreska 1,5 px**. **Zero emoji** – w UI, notatkach, mailach i postach.
4. Wszystko po polsku, w 2. osobie liczby pojedynczej, krótkimi zdaniami.
5. Rycina zawsze na **białej planszy** (`plate`), także w ciemnym motywie.

## Kolor

Dwa motywy: **Aplikacja** (ciemny, domyślny) i **Jasny** (krem – druk, PDF, prezentacje jasne). Kolory marki (`zenit-green`, `zenit-gold`, `zenit-sage`) są stałe w obu.

| Token | Aplikacja | Jasny | Do czego |
| --- | --- | --- | --- |
| `zenit-green` | `#002A27` | `#002A27` | kolor marki, znak, okładki, nagłówki tabel |
| `zenit-gold` | `#C9A84C` | `#C9A84C` | złoto marki – wypełnienia, kropka „ważne” |
| `zenit-sage` | `#367368` | `#367368` | drugoplanowy: linie na rycinach, obrysy |
| `ground` | `#002A27` | `#F4F0E8` | tło strony |
| `panel` | `#0A2322` | `#FFFFFF` | karty, panele, tabele |
| `chrome` | `#051615` | `#ECE6D8` | sidebar, topbar |
| `soft` | `#163B39` | `#ECE6D8` | hover, co drugi wiersz tabeli |
| `line` | `#1E4541` | `#DDD5C4` | obramowania 1 px |
| `ink` | `#E8E0D0` | `#002A27` | tekst główny |
| `ink-muted` | `#A6B9AB` | `#5E776E` | tekst pomocniczy, podpisy |
| `gold-ink` | `#D9B45B` | `#7A5C14` | złoto jako tekst (eyebrow, etykiety) |
| `link` | `#D9B45B` | `#2B6157` | linki, okruszki |
| `action` / `on-action` | `#C9A84C` / `#241A05` | `#002A27` / `#F4F0E8` | główny przycisk i tekst na nim |
| `badge-bg` / `badge-ink` | `#2A3A27` / `#D9B45B` | `#F3E7C4` / `#7A5C14` | chip „ważne / pewniak” |
| `ok` | `#7FD6B4` | `#2E6B4F` | poprawnie, sukces |
| `bad` | `#F19A90` | `#A8432A` | błąd, „Pułapka” |
| `warn` | `#EED9A0` | `#8A6A1C` | ostrzeżenie, termin |
| `plate` | `#FFFFFF` | `#FFFFFF` | plansza z ryciną (zawsze biała) |
| `plate-ink` / `plate-ink-2` | `#002A27` / `#367368` | jak obok | podpisy / linie prowadzące na planszy |
| `plate-caption` | `#647E75` | jak obok | drobny opis pod ryciną (od 14 px) |
| `plate-hit` / `plate-hit-line` | `#C9A84C` (krycie .36) / `#8A6A1C` | jak obok | podświetlenie na rycinie |

Zasady:

- Złoto jako **wypełnienie**: `zenit-gold`. Złoto jako **tekst**: zawsze `gold-ink`. `zenit-gold` na kremie lub bieli ma tylko 2,0–2,3:1 – nieczytelne.
- `zenit-sage` nie jest kolorem tekstu na `ground` w motywie aplikacji (2,8:1). Używaj go na białej planszy i jako linie.
- Kolor statusu (`ok`, `bad`, `warn`) zawsze idzie w parze z ikoną albo słowem („Poprawnie”, „Błąd”).
- `ink-muted` w motywie jasnym na `ground` ma 4,26:1 – stosuj od 14 px albo na `panel`.
- Nie dodawaj nowych kolorów. Brakuje odcienia – weź najbliższy token.
- Bez gradientów, bez neonów, bez fioletu i niebieskiego jako akcentu.

## Typografia

| Styl | Krój | Rozmiar / interlinia | Użycie |
| --- | --- | --- | --- |
| `display` | DM Serif Display 400 | 44 / 48 | tytuł okładki, hero |
| `h1` | DM Serif Display 400 | 32 / 38 | tytuł strony |
| `h2` | DM Serif Display 400 | 24 / 30 | sekcja |
| `h3` | DM Serif Display 400 | 19 / 26 | podsekcja, tytuł karty |
| `body` | DM Sans 400 | 16 / 26 | tekst |
| `body-strong` | DM Sans 600 | 16 / 26 | wyróżnienia w tekście |
| `small` | DM Sans 400 | 13 / 20 | podpisy, metadane |
| `eyebrow` | DM Sans 600, WERSALIKI, rozstrzelenie .18em | 11 / 16 | etykieta nad tytułem, w `gold-ink` |
| `button` | DM Sans 600 | 14 / 20 | przyciski |

- DM Serif Display ma tylko wagę 400. **Nigdy go nie pogrubiaj** (żadnego sztucznego bolda).
- DM Mono jest wycofany. Liczby w tabelach: DM Sans z cyframi tabelarycznymi.
- Fonty z Google Fonts: `family=DM+Serif+Display&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400`.

## Kształt i przestrzeń

- Promienie: `radius-sm` 6 px (chipy), `radius-md` 10 px (tabele, ramki, pola), `radius-lg` 14 px (karty, okładki, plansze), `radius-pill` (przełączniki, filtry).
- Odstępy z siatki 4 px: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48.
- Karty oddzielaj **obramowaniem 1 px `line`**, nie cieniem.
- Eyebrow nad tytułem: `eyebrow` w `gold-ink`, np. „KURS NA LDEK · FARMAKOLOGIA”.
- Okładka (notatka, prezentacja): blok `zenit-green` z dolną linią 4 px `zenit-gold`, tytuł w `display`, podtytuł w `h3` w `zenit-gold`.

## Ikony i znak

- Ikony: **Lucide**, kreska **1,5 px**, kolor bieżącego tekstu. Bez emoji, bez ilustracyjnych ikon w kolorze.
- Znak ZENIT LABS: trójkąt jako kontener, w nim kształt wycięty negatywem (kolba Erlenmeyera), stały element – kropka; zawsze płasko, w jednym kolorze. Każdy produkt podmienia negatyw: **Kurs na LDEK ma w negatywie ząb**.
- Plik znaku nie jest jeszcze w tym systemie. Do czasu jego dodania pisz nazwę „Kurs na LDEK” w DM Serif Display. **Nie rysuj znaku z opisu.**

## Język i copy

- 2. osoba liczby pojedynczej, czas teraźniejszy, krótkie zdania: „Ustawiasz termin, a platforma przelicza dzienną dawkę pytań”.
- Zero wykrzykników w nagłówkach, zero „!”, zero emoji.
- Liczby cyframi: „18 000+ pytań”, nie „osiemnaście tysięcy”.
- Nie obiecujemy zdania egzaminu. Obiecujemy kontrolę nad przygotowaniem.
- Słowa zakazane: „innowacyjny”, „rewolucyjny”, „lider”, „już dziś”.
- Copy ma brzmieć jak napisane przez człowieka. Bez „warto zauważyć”, bez konstrukcji „to nie X, to Y”, bez myślników wtrąceń co zdanie, bez dwukropka-puenty.
- Nazwy wykładowców i źródeł egzaminów nie pojawiają się w UI.
- Przykłady tonu z marki: „Nauka zaczyna się od dobrego pytania.” · „Pod maską pracuje silnik, nie losowarka.” · „Trzy drogi. Jeden silnik nauki.”

## Materiały edukacyjne (notatki, PDF, karty)

- Struktura rozdziału: **W jednym zdaniu** → treść z tabelami → ramki → **Sprawdź się** z odpowiedziami.
- Ramki (zawsze `panel` lub tint, obramowanie 1 px, lewa krawędź 5 px w kolorze ramki): **Łańcuch** (przyczyna → skutek, `zenit-sage`), **Analogia** (`zenit-gold`), **Zapamiętaj** (`zenit-gold` na tle `badge-bg`), **Pułapka** (`bad`), **Poza podręcznikiem** (przerywana, `ink-muted`), **Sprawdź się** (`zenit-green`), **Odpowiedź** (zwinięta w aplikacji; w PDF obrócona o 180° i w kolorze `ink-muted`).
- Znacznik **„ważne / pewniak”**: duża złota kropka (ok. 10 px, `zenit-gold`) przy tytule – zamiast dawnej litery „B”.
- Ryciny na `plate` z zaokrągleniem `radius-lg`, podpis pod spodem w `small`, `plate-caption`. Schematy SVG kolorują się wyłącznie tokenami.
- PDF zawsze w dwóch wersjach: jasny i aplikacja (ciemny).

## Prompt do wklejenia innemu botowi

```
Pracujesz w identyfikacji wizualnej „Kurs na LDEK” (ZENIT LABS).
Kolory (motyw ciemny / jasny):
- tło #002A27 / #F4F0E8; karta #0A2322 / #FFFFFF; sidebar #051615 / #ECE6D8
- tekst #E8E0D0 / #002A27; tekst pomocniczy #A6B9AB / #5E776E; linie #1E4541 / #DDD5C4
- złoto marki #C9A84C (tylko wypełnienia i akcenty); złoto jako tekst #D9B45B / #7A5C14
- szałwia #367368 (linie, obrysy, podtytuły na białym); linki #D9B45B / #2B6157
- główny przycisk: tło #C9A84C, tekst #241A05 (ciemny) / tło #002A27, tekst #F4F0E8 (jasny)
- status: ok #7FD6B4 / #2E6B4F, błąd #F19A90 / #A8432A, uwaga #EED9A0 / #8A6A1C
- ryciny zawsze na białej planszy #FFFFFF, podpisy #002A27, linie #367368
Fonty: DM Serif Display (tylko 400, tytuły) + DM Sans (reszta). Bez DM Mono.
Ikony: Lucide, kreska 1,5 px. Zero emoji. Zero gradientów. Karty z obramowaniem 1 px, nie cieniem.
Promienie: 6 / 10 / 14 px, pigułki 999 px. Siatka odstępów 4 px.
Jedno złote miejsce na ekran. Eyebrow nad tytułem: wersaliki, rozstrzelenie .18em, złoty.
Język: polski, 2. osoba l.p., krótkie zdania, bez wykrzykników, liczby cyframi,
nie obiecuj zdania egzaminu, nie używaj: innowacyjny, rewolucyjny, lider, już dziś.
Tekst ma brzmieć ludzko: bez „warto zauważyć”, bez „to nie X, to Y”.
Znacznik „ważne”: złota kropka ok. 10 px, nie litera.
```
