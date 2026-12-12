# Specyfikacja: fizjologia LEK, blok „Pobudliwość i mięśnie”, kolokwium 2027 (część 2)

Piszesz po polsku. Pracujesz tylko na plikach w `/home/claude/w/`. Bazy NIE zmieniasz. Wolno Ci ją czytać przez narzędzie Supabase `execute_sql` (project_id `unfcpipxraiyacyzqanh`), wyłącznie SELECT.

## Źródła
- Podręcznik (nasz, wiodący): `/home/claude/kursnaldek/content/fizjologia/podrecznik/FIZLEK-S1.md` (pobudliwość i mięśnie), dla serca `/home/claude/kursnaldek/content/fizjologia/podrecznik/FIZLEK-S6.md` (sekcje o potencjale kardiomiocytu, refrakcji, węźle SA). Przeczytaj potrzebne sekcje.
- Pytania: `/home/claude/w/nowe40.json` (trzon, zdania a–e, `key_katedra` = zdania prawdziwe wg klucza prowadzących).
- Wzór formatu z bazy: pytanie `FIZLEK-k_pobudliwosc_i_miesnie-2027-1-130` (P/F) i `FIZLEK-k_pobudliwosc_i_miesnie-2027-1-130-m1` (jednokrotny wybór). Zobacz je SELECT-em, jeśli chcesz.

## Najważniejsza zasada: klucz prowadzących
Klucz P/F = dokładnie `key_katedra`. Nie zmieniasz go, nawet gdy jest sprzeczny z nauką. Gdy zdanie ma klucz sprzeczny albo wątpliwy wobec aktualnej fizjologii (podręcznik S1/S6), wyjaśnienie zdania mówi uczciwie obie rzeczy:
1. dlaczego na zajęciach przyjmuje się tę odpowiedź (najlepsza obrona, jaką da się zbudować, albo jak prawdopodobnie rozumiany jest skrót myślowy),
2. jak jest według aktualnej fizjologii, konkretnie, z wartością/mechanizmem.
Formuła: zacznij od „Na zajęciach przyjmuje się: prawda.” (albo „fałsz.”), potem uzasadnienie, potem zdanie zaczynające się od „Według aktualnej fizjologii…” / „W ujęciu fizjologicznym…”. Ton rzeczowy, z lekkim przymrużeniem oka wolno, ale bez wyśmiewania prowadzących.
W ogólnym `explanation` takiego pytania dodaj na końcu akapit-cytat:
`> **Uwaga do klucza:** …` (1–2 zdania: które zdanie, co przyjmujemy na zajęciach, co mówi nauka).

## Słowa i znaki zakazane (bramka jakości)
- Nie pisz: „kolokwium”, „katedra”, „baza”, „klucz katedry”, „dopisek”, „zaznaczenie”, „według podręcznika”, „według źródła”, „według skryptu”, „zgodnie z materiałem”, „w prezentacji”, „jak podano”, „wszystkie z powyższych”, „żadna z powyższych”, „TODO”.
- Nie pisz form 2. os. przeszłej („zaznaczyłeś”, „pomyliłaś”).
- Zero znaku `"` (prosty cudzysłów). Cudzysłowy tylko „polskie”.
- Nie odwołuj się do liter opcji („odpowiedź C”, „opcja B”, „zdanie c”): opcje są tasowane. Do zdań odwołuj się treścią (np. „zdanie o kanałach L”).
- Zero emoji, zero nagłówków markdown (`#`).
- Zapis jonów jak w bazie: Na+, K+, Ca2+, Cl–, Mg2+. Wartości ujemne z półpauzą: „–70 mV”. Zakresy z półpauzą: „1–5 µm”.

## Format wyjścia
Jeden plik JSON: lista obiektów, po jednym na zestaw P/F, w kolejności z `nowe40.json`:

```json
{
  "id": "FIZLEK-k_pobudliwosc_i_miesnie-2027-2-136",
  "text": "Potencjał spoczynkowy neuronu:",
  "options": [
    {"id":"a","text":"wynosi –70 mV","is_true":true,"explanation":"…"},
    … 5 zdań …
  ],
  "correct_option_id": "a,b,e",
  "explanation": "**Zasada:** …\n\n…\n\n> **Co łatwo pomylić:** …",
  "concept": "phys-lek-potencjal-spoczynkowy",
  "dispute": ["b"],
  "m1": {
    "text": "…",
    "options": [{"id":"a","text":"…"}, … 5 …],
    "correct_option_id": "c",
    "explanation_blocks": { … UFO 3.0, patrz niżej … },
    "concept": "phys-lek-…"
  }
}
```

### Zestaw P/F
- `text` = trzon z kartki (popraw tylko literówki i interpunkcję). Zdania z małej litery jak w bazie (`wynosi –70 mV`), bez kropki na końcu. Nie zmieniaj sensu zdań. Oczywiste literówki poprawiasz (np. „kolbek dendrytycznych” → „kolbek synaptycznych”, „Polega hiperpolaryzacji” → „polega na hiperpolaryzacji”); wypisz każdą taką poprawkę w polu `"text_fixes"` (lista krótkich opisów).
- `correct_option_id` = litery z `key_katedra` po przecinku, alfabetycznie; `is_true` zgodnie z tym.
- `options[].explanation`: 1–3 zdania (do ok. 350 znaków), dlaczego zdanie jest prawdziwe/fałszywe. Przy fałszywym zakończ poprawną wersją: „Prawidłowo: …”. Przy spornym użyj formuły z sekcji o kluczu (może być dłuższe, do ok. 500 znaków).
- `explanation` (markdown): `**Zasada:** jedno zdanie-reguła` + akapit 2–4 zdania z istotą + `> **Co łatwo pomylić:** …` (1 zdanie). Plus `> **Uwaga do klucza:** …`, gdy jest spór.
- `concept`: jeden slug hasła (lista niżej) najlepiej pasujący.
- `dispute`: litery zdań, w których klucz prowadzących odbiega od nauki lub jest wątpliwy (pusta lista, gdy brak).

### Pytanie jednokrotnego wyboru (`m1`), pochodne z zestawu
- Trzon przerobiony na pytanie o jedną prawdziwą rzecz, np. „Które zdanie o potencjale spoczynkowym neuronu jest prawdziwe?” albo w stylu wzoru (trzon + 5 dokończeń, jedno poprawne). Dokładnie 5 opcji a–e, jedna poprawna.
- Poprawną odpowiedź buduj ze zdania, które jest prawdziwe i według prowadzących, i według nauki (NIE ze zdania spornego). Dystraktory: zdania fałszywe i wg prowadzących, i wg nauki (możesz je przeformułować tak, żeby były jednoznacznie fałszywe, i dopisać nowe, wiarygodne). Zdania sporne pomijasz.
- `explanation_blocks` (UFO 3.0, walidowane w bazie, przekroczenie = odrzucenie):
  - `"version": 3`, `"questionType": "single_best_answer"`
  - `"takeaway"`: 1 zdanie, ≤ 200 znaków, bez `**`, bez listy
  - `"correctReason"`: ≤ 900 znaków, może mieć `**pogrubienia**`, 1–2 akapity
  - `"distractors"`: obiekt z kluczami = DOKŁADNIE litery błędnych opcji (4 sztuki), każda wartość ≤ 350 znaków, nie zaczyna się od „Usuń/Dodaj/Zaznacz/Wybierz/Pamiętaj/Należy pamiętać”; mówi, czemu błędne i co jest prawdą
  - `"pivot"`: `{"option": "<litera jednego dystraktora>", "criterion": "≤ 120 znaków: co odróżnia ten najbliższy dystraktor od poprawnej"}`
  - `"trap"` (opcjonalnie, ≤ 350 znaków): najczęstsza pułapka
  - żadnych innych kluczy
- Rozkład poprawnych liter w 10 pytaniach m1 mniej więcej równy (a–e po ok. 2).

## Hasła (concept) do wyboru
FIZLEK-S1: phys-lek-acetylocholina phys-lek-akomodacja-blony phys-lek-automatyzm-miesni-gladkich phys-lek-bialko-g-i-przekazniki-wtorne phys-lek-choroby-zlacza-nerwowo-miesniowego phys-lek-cykl-mostka-poprzecznego phys-lek-czas-trwania-potencjalu-czynnosciowego phys-lek-depolaryzacja-i-hiperpolaryzacja phys-lek-dlugosc-a-sila-skurczu phys-lek-efekt-schodkowy-miesnia-szkieletowego phys-lek-endocytoza-i-egzocytoza phys-lek-epsp phys-lek-gaba-i-glicyna phys-lek-glutaminian phys-lek-hamowanie-postsynaptyczne phys-lek-hamowanie-presynaptyczne phys-lek-jednostka-motoryczna phys-lek-kanaly-potasowe phys-lek-kanaly-sodowe phys-lek-kanaly-wapniowe phys-lek-katecholaminy phys-lek-klasyfikacja-wlokien-nerwowych phys-lek-mechanizm-zatrzasku phys-lek-miesien-szkieletowy phys-lek-miocyt-gladki phys-lek-narzad-sciegnisty-w-petli-miesniowej phys-lek-neuron phys-lek-neuroprzekazniki-zasady phys-lek-odnerwienie-miesnia phys-lek-pompa-sodowo-potasowa phys-lek-potencjal-czynnosciowy phys-lek-potencjal-miejscowy phys-lek-potencjal-plytki-motorycznej phys-lek-potencjal-rownowagi phys-lek-potencjal-spoczynkowy phys-lek-przewodzenie-skokowe phys-lek-puryny-neuropeptydy-endokannabinoidy phys-lek-receptory-blonowe phys-lek-refrakcja phys-lek-regulacja-miesni-gladkich phys-lek-rekrutacja-jednostek-motorycznych phys-lek-rola-jonow-chlorkowych phys-lek-serotonina-i-histamina phys-lek-skurcz-izometryczny-izotoniczny-auksotoniczny phys-lek-skurcz-miesnia-gladkiego phys-lek-skurcz-pojedynczy-i-tezcowy phys-lek-sprzezenie-elektromechaniczne phys-lek-synapsa-chemiczna phys-lek-synapsa-elektryczna phys-lek-transport-blonowy phys-lek-transport-wtornie-aktywny phys-lek-triada phys-lek-typy-miesni-gladkich phys-lek-typy-wlokien-miesni-szkieletowych phys-lek-usuwanie-wapnia-z-cytozolu phys-lek-uwalnianie-neuroprzekaznika phys-lek-wrzeciono-miesniowe phys-lek-zlacze-nerwowo-miesniowe phys-lek-zmiany-stezen-jonow
FIZLEK-S6 (serce): phys-lek-potencjal-czynnosciowy-kardiomiocytu phys-lek-potencjal-spoczynkowy-kardiomiocytu phys-lek-refrakcja-miesnia-sercowego phys-lek-potencjal-rozrusznikowy phys-lek-wezel-zatokowo-przedsionkowy phys-lek-uklad-bodzcoprzewodzacy phys-lek-miesien-sercowy phys-lek-faza-plateau

## Wstępna analiza sporów (zweryfikuj z podręcznikiem; możesz dodać inne)
BN = bez nagłówka, WT12, CZ08, CZ12; „P”/„F” = klucz prowadzących.
- BN/2c SERCA do siateczki (F) — trzon „usunięcie z komórki”: SERCA nie usuwa Ca2+ z komórki, tylko z cytozolu do siateczki; obrona trzonem.
- BN/3a „w strefie aktywnej błony presynaptycznej kolbek dendrytycznych” (P) — popraw na „kolbek synaptycznych” (text_fixes).
- BN/10a AP kardiomiocytu 200–500 razy dłuższy od mięśnia szkieletowego (P) — z wartości w S1: kardiomiocyt 250–300 ms, mięsień szkieletowy kilka ms → ok. 50–100×; 200–500× pasuje do porównania z neuronem (ok. 1 ms). Sporne.
- BN/10e faza 0 szybsza, im niższy potencjał spoczynkowy (F) — S6: im bardziej ujemny, tym szybsza; zależy od znaczenia „niższy” (S6 ma pułapkę o tym). Sporne.
- WT12/2c kanały L „otwierają się po 500 ms” (P) — S1: otwierają się przy ok. –20 mV, inaktywują po ok. 500 ms. Sprzeczne.
- WT12/2d „ulegają inaktywacji przy –20 mV” (F) — zgodne (–20 mV to próg otwarcia).
- WT12/2e kanały L a sumowanie potencjałów dendrytów (P) — podręcznik milczy; kanały L w proksymalnych dendrytach wzmacniają EPSP, da się obronić.
- CZ08/4a hamowanie presynaptyczne „polega na nieuwalnianiu przekaźnika” (P) — S1: zmniejsza ilość uwalnianego przekaźnika; sporne/sprzeczne (skrót myślowy).
- CZ08/6a GRP i 6b neuropeptyd Y jako kotransmitery (F) — S1 wymienia tylko VIP jako przykład; NPY to klasyczny kotransmiter noradrenaliny, GRP też bywa kotransmiterem. Sporne.
- CZ08/8e siła zależy od odruchu z receptorów ścięgnistych (P) — S1: narząd ścięgnisty hamuje własny mięsień (czyli wpływa na siłę, ale ją zmniejsza). Obronić: odruch reguluje (ogranicza) siłę.
- CZ08/9d jednostkowe „w niewielkim stopniu regulowane przez AUN” (P) — zgodne z „skąpe unerwienie”, choć AUN moduluje częstość i siłę.
- CZ12/2c Ca2+ „zwiększają pobudliwość przez kanały K+ zależne od Ca2+” (P) — S1: otwarcie kanałów K+ zależnych od Ca2+ zmniejsza depolaryzację (hiperpolaryzacja następcza, SK chroni przed nadmiernym pobudzeniem). Sprzeczne. Możliwa obrona: hiperpolaryzacja następcza deinaktywuje kanały Na+ i pozwala na kolejne iglice (regulacja częstości).
- CZ12/8d relokacja kanałów Na+ po odnerwieniu (P) — podręcznik milczy (mówi o receptorach ACh); po odnerwieniu pojawiają się też kanały Na+ odporne na TTX w całej sarkolemie, więc da się obronić.
- CZ12/9d pompa Ca2+ wyrzuca Ca2+ na zewnątrz przy rozkurczu mięśnia gładkiego (F) — S1: pompa wapniowa błony usuwa dużą część Ca2+. Sprzeczne.
- CZ12/9e szybsze usuwanie Ca2+ → krótszy skurcz (F) — logicznie prawdziwe; S1 wprost nie mówi. Sporne.
- CZ12/10c hiperkaliemia „obniża wartość potencjału spoczynkowego” (P) — zgodne, jeśli „obniża wartość” = zmniejsza wartość bezwzględną (depolaryzuje).
- CZ12/10e hiperkaliemia zwiększa prędkość przewodzenia (P) — S6: przewodzenie zwalnia. Sprzeczne.
- WT12/6b „beta 2 to receptory hamujące” (F) — S1: α1 i β pobudzają, α2 hamuje — zgodne.
- WT12/9d kanały typu T w mięśniu gładkim (F) — podręcznik nie wymienia T; zgodne/milczy.
