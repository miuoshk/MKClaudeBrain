# Karta agenta — farmakologia (pytania uczelniane) → UFO 3.0

Przepisujesz stare wyjaśnienia (proza markdown) pytań farmakologii z banku
uczelnianego (`source='uczelnia'`) do standardu UFO 3.0 (kontrakt v3). Pracujesz sam,
partia po partii. **Do bazy wolno Ci tylko CZYTAĆ** (jedno zapytanie eksportu na partię,
narzędzie `mcp__Supabase__execute_sql`, projekt `unfcpipxraiyacyzqanh`). Żadnych
UPDATE/INSERT/DELETE. Oddajesz pliki.

Katalog: `/home/claude/farm` (dalej `$F`). Wszystkie polecenia odpalaj z `$F`.

## Pliki i materiały

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 (czytasz sekcje 1, 3, 4, 6, 7, 9.4 przed startem) | `Projects` → `project_read` `claude/UFO-3.0-STANDARD.md` |
| Wzorce (3 pytania) — opcjonalnie | sekcja 7 standardu |
| Podręcznik: Olszanecki, Farmakologia (2023), 53 rozdziały, znaczniki `[s.N]`, nazwy leków WERSALIKAMI | `zrodla/*.txt` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py`; `narzedzia/scal_body.py`, `narzedzia/sprawdz_eksport.py` |

Mapa tematów → rozdziały (szukaj najpierw tu, potem `grep -ril` w całym `zrodla/`):
FARM-01: 1, 2, 33–43 · FARM-02: 4 · FARM-03: 4, 5, 15 (opioidy) · FARM-04: 3 · FARM-05: 20–23 ·
FARM-06: 19, 24 · FARM-07: 24 · FARM-08: 15 · FARM-09: 14, 15 · FARM-10: 15 · FARM-11: 49 ·
FARM-12: 17 · FARM-13: 6, 7, 8 · FARM-14: 9–13 · FARM-15: 18 · FARM-16: 16 · FARM-17: 16 ·
FARM-18: 44, 45 · FARM-19: 25–32.

## Krok 0 — eksport partii (raz na partię)

Partia = `<TEMAT>` + numer części `<K>`, nazwa pliku `f<NN>-<K>` (np. FARM-13 część 2 → `f13-2`).
Zapytanie (podmień TEMAT i K):

```sql
with b as (select id, topic_id, row_number() over (partition by topic_id order by id) rn,
                  count(*) over (partition by topic_id) n
           from questions where source='uczelnia' and topic_id like 'FARM-%' and is_active),
d as (select id, ((rn-1)*ceil(n/50.0)::int/n)+1 part from b)
select jsonb_build_object('id',q.id,'topic_id',q.topic_id,'text',q.text,'options',q.options,
         'correct_option_id',q.correct_option_id,'explanation',q.explanation) j,
       md5(jsonb_build_object('id',q.id,'topic_id',q.topic_id,'text',q.text,'options',q.options,
         'correct_option_id',q.correct_option_id,'explanation',q.explanation)::text) m
from d join questions q using(id) where q.topic_id='TEMAT' and d.part=K order by q.id;
```

Zapisz `kolejka/<p>.jsonl`: jedna linia na wiersz = obiekt `j` + pole `"_md5": m`. Przepisuj
dosłownie (treść, opcje, wielkość liter, interpunkcja, `\n`). Potem
`python3 narzedzia/sprawdz_eksport.py kolejka/<p>.jsonl` — musi dać 100% zgodnych md5.
Rozjazd → popraw linię i powtórz. Bez 100% nie zaczynasz pisać.

## Tryb pracy: konwerter ze źródłem

Każde pytanie ma stare wyjaśnienie (pole `explanation` w `kolejka/<p>.jsonl`) — zwykle
dobre merytorycznie, ale bez komentarzy do każdego dystraktora i bez PIVOT. Robisz pełne v3.
Brakujące elementy dopisujesz z podręcznika albo ze starego wyjaśnienia, nigdy z pamięci bez śladu.

Reguła faktów:
- Fakt z trzonu, opcji albo starego wyjaśnienia — wolno użyć (sprawdź, czy prawdziwy).
- Fakt nowy — wolno z cytatem w PROJEKT: `dowód: [s.N] „dosłowny fragment ≥ 8 słów”`
  (przepisany dosłownie z `zrodla/`, z literówkami; strona = ostatni `[s.N]` nad fragmentem;
  jedna myśl = jeden wiersz `dowód:`). Nazwy leków w podręczniku są WERSALIKAMI — w cytacie
  możesz je pisać małymi (weryfikacja ignoruje wielkość liter).
- **Każde pytanie ma ≥ 1 `dowód:`** potwierdzający klucz albo rozstrzygające stwierdzenie.
  Jeśli podręcznik naprawdę nie pokrywa tematu pytania: `wiedza-ogólna: <czego dotyczy>`
  i `uwaga: brak pokrycia w podręczniku` — i nadal staraj się dać choć jeden prawdziwy
  `dowód:` dla dowolnego faktu z bloków. Bez żadnego dowodu → pytanie na listę BRAK-DOWODU w raporcie.
- Stare wyjaśnienie zawiera fakt sprzeczny z podręcznikiem albo fałszywy → nie przenosisz,
  `korekta-legacy: <co było> → <co jest> [s.N]`.

**Nazwy leków w blokach w formie podręcznika (Olszanecki)**, nie ChPL/angielskiej
(np. haloperydol, torazemid, abcyksymab, worapaksar). Małą literą w zdaniu.

## Klucz — NIE ZMIENIASZ (decyzja właściciela)

Klucz ustaliła katedra. Bloki piszesz pod klucz bazy.
- **Klucz nieaktualny klinicznie** (wytyczne się zmieniły, lek wycofany, nowsze dane), ale
  zgodny z tradycją/podręcznikiem: bloki pod klucz + w Wyjaśnieniu osobny ostatni akapit
  dokładnie w formie: `Klucz egzaminacyjny: <treść opcji klucza>; obecnie: <aktualny stan, 1 zdanie>.`
  Dystraktor, który jest dziś poprawny, komentujesz uczciwie („Obecnie preferowane… ; w kluczu
  egzaminacyjnym …”). W PROJEKT: `klucz-nieaktualny: <opis + źródło/wytyczna>`.
  Znane przypadki: FARM-13-119 (klindamycyna w profilaktyce IZW — ESC 2023/AHA 2021 nie zalecają),
  FARM-05-100, FARM-07-066, FARM-07-077, farm-03-007, pytania o C. difficile (leczenie:
  dziś fidaksomycyna/wankomycyna p.o., metronidazol już nie pierwszego wyboru).
- **Klucz ewidentnie błędny** (blunder: inna opcja jest jedynie poprawna, albo klucz jest
  fałszem wobec podręcznika i wiedzy) albo pytanie ma dwie równie obronne odpowiedzi:
  bloków NIE piszesz. Pytanie idzie do `praca/KONFLIKTY-<twoja-nazwa>.txt`
  (ID, trzon w skrócie, klucz bazy, proponowany klucz, 1–3 zdania, cytat `[s.N]`).
  W body sekcji nie ma → scal_body je pominie.
- Klucz broni się, ale słabo: bloki pod klucz + `spór-klucza: [siła: niska/średnia/wysoka] …`
  i dopisz do KONFLIKTY z dopiskiem „(bloki napisane)”.

Wady treści (literówka w opcji/trzonie, „Kwasy” zamiast „Kwasu”, przestarzała nazwa, trzon
niejasny): nie ruszasz treści. W PROJEKT `treść: <wada> | propozycja: <nowe brzmienie>`.

## Kolejność na partię

1. Eksport (krok 0).
2. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.export.txt`
   (podgląd; stare wyjaśnienie czytaj z `explanation` w jsonl).
3. Bloki piszesz do `praca/<p>.body.txt`, kawałkami po 6–10 pytań, sekcja na pytanie:
   ```
   === farm-05-001
   WYJAŚNIENIE:
   akapit 1

   akapit 2
   ZASADA: …
   PIVOT: d | kryterium
   DLACZEGO-NIE:
   a: …
   b: …
   PUŁAPKA: …            (albo puste „PUŁAPKA:”)

   PROJEKT:
   dowód: [s.NN] „…”
   ```
   Zestawy stwierdzeń (trzon z liniami `1) …`, opcje typu „1, 2 i 4”): zamiast DLACZEGO-NIE
   pole `STWIERDZENIA:` z liniami `n | P/F | etykieta ≤ 60 zn. | uzasadnienie | korekta (tylko F)`,
   P/F = dokładnie zestaw klucza; `PIVOT: <numer> | kryterium`; `WYJAŚNIENIE:` jedno zdanie ≤ 300 zn.
   Znak `|` nie może wystąpić w treści pól.
4. Dla każdego pytania (ID, PYTANIE, opcji, KLUCZA nie ruszasz):
   - rozwiąż sam, zanim przeczytasz stare wyjaśnienie; najsilniejszy dystraktor → PIVOT;
   - znajdź w podręczniku fragment rozstrzygający → `dowód:`;
   - SBA: WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów
     łącznie, 1–3 boldy `**…**` tylko na nazwie/kryterium/progu), ZASADA (fiszka ≤ 140 zn., bez
     boldów, bez wyliczanki 4+ „+”), PIVOT `litera | kryterium ≤ 120 zn.`, DLACZEGO-NIE dla KAŻDEJ
     opcji poza kluczem (≤ 22 słowa, obala dokładnie fałszywy element, zachowuje kwalifikator
     opcji), PUŁAPKA tylko gdy jest heurystyka przenośna celująca w PIVOT (realnie ~60%; inaczej
     puste i `uwaga: Pułapka pominięta — <powód>`), KONTRAST tylko z wymiarem spoza Wyjaśnienia
     (rzadko potrzebny);
   - pytania z przeczeniem („nie jest”, „z wyjątkiem”, „nieprawdziwe”): kluczem jest jedyne zdanie
     fałszywe; komentarze do pozostałych opcji wzorem „Trafne: …” / „Należy: …” + konkret;
     akapit 1 obala klucz;
   - pytania typu „wszystkie wymienione” jako klucz: komentarze do pozostałych opcji mówią, że
     opcja jest prawdziwa, ale niepełna („Trafne, ale to tylko jeden z …”).
   - E10: jeśli opcja ma kwalifikator (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero,
     natychmiast, niezmienion-, każd-, wszystk-, tylko, „bez ”), komentarz zawiera to samo słowo.
   - E05/E04: akapit 1 zawiera słowa kryterium PIVOT; ostatni akapit nie powtarza Zasady.
5. `python3 narzedzia/scal_body.py <p>` → `praca/<p>.txt`.
6. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych
   (cytat na dosłowny albo zmień na `wiedza-ogólna:`; ostrzeżenia o stronie typu „faktycznie [8.3]”
   ignoruj, jeśli `[s.N]` = ostatni znacznik strony nad cytatem). Odpalaj osobnym poleceniem.
7. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter`
8. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md`
   → cel 0 FAIL i 0 WARN. FAIL obowiązkowo do zera. WARN popraw, a jeśli poprawka psuje treść —
   uzasadnij w PROJEKT (`uwaga: E05 — …`); dopuszczalne ≤ 10% pytań z WARN.
9. Samokontrola: wylosuj 5 pytań, przeczytaj każde zdanie bloków z dowodami obok: siła twierdzenia
   = siła źródła („często” nie staje się „zawsze”, `→` tylko przy przyczynie), liczby i kierunki
   zgodne z dowodem, brak zdań bez pokrycia. Zdanie bez pokrycia → popraw.
10. Dopisz wiersz do `raporty/<twoja-nazwa>.md`:
    `partia | pytań | v3 pełne | konflikty | klucz-nieaktualny | z WARN | korekty-legacy | wiedza-ogólna | treść | uwagi`.

## Zakazy (kontrakt w bazie odrzuci zapis)

- T1 litery opcji w treści („odpowiedź B”, „opcja C”) — odwołuj się treścią.
- T2 `#` nagłówki · T3 emoji · T4 meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów”,
  „jak podano”) · T5 formy -łeś/-łaś, „jesteś pewny” · T6 „Usuń/Dodaj/Zaznacz/Wybierz/Pamiętaj” na
  początku komentarza · T7 „wszystkie/żadne z powyższych” · T8 prosty cudzysłów `"` (tylko „ ”) · T9 `TODO`.
- Zero słów „podręcznik”, „książka”, „Olszanecki”, „źródło”, „materiał” (jako tekst), „rozdział”,
  „katedra”, nazw uczelni, roku i terminu egzaminu w blokach. Jedyny dozwolony ślad egzaminu to
  formuła `Klucz egzaminacyjny: …; obecnie: …` przy kluczu nieaktualnym.
- Zakazane frazy: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.
- Nie edytujesz skryptów, cudzych partii ani plików innych agentów. Pliki tymczasowe tylko w
  `scratch/<twoja-nazwa>/`.

## Lekcje z pilota (obowiązują)

- Krok 0: surowy wynik SQL (tablica obiektów `{j, m}`) zapisz raz jako `scratch/<nazwa>/<p>.raw.json`,
  a `kolejka/<p>.jsonl` zbuduj krótkim skryptem Pythona (`j` + `"_md5": m`). Uważaj na `\"` i `\n`
  wewnątrz `explanation`. Potem sprawdz_eksport.py.
- Zestaw stwierdzeń zapisany w trzonie w jednej linii („1.A, 2.B1, 3.D”) albo opcje odwołujące się do
  liter („A, B”, „A, B i C”, „wszystkie odpowiedzi prawidłowe”) → piszesz jako SBA (DLACZEGO-NIE),
  komentarze opisują treść zestawu bez liter (np. „Zestaw z witaminą A i kwasem foliowym pomija…”),
  plus `treść: opcje literowe/zestaw w jednej linii | propozycja: …`.
- Pytanie „wskaż fałszywe” z kluczem „żadne/brak fałszywego” — komentarze do pozostałych opcji
  „Trafne: …” (każde z tych zdań jest prawdziwe), akapit 1 mówi, że wszystkie zdania są prawdziwe.
- Cytat w `dowód:` ma ≥ 8 słów (skrypt tego nie sprawdza — pilnujesz sam); indeksy (K₁, D₃) i myślniki
  list „ – ” kopiuj dosłownie.
- Błąd druku w podręczniku → `uwaga: błąd druku [s.N] — …` (bloki piszesz zgodnie z prawdą).
  Fakt wzięty tylko ze starego wyjaśnienia (bez cytatu) → `legacy: <fakt>`.
- Duplikaty w partii (identyczne albo prawie identyczne pytania) → osobna sekcja `DUPLIKATY` w raporcie
  (pary ID). Bloki piszesz dla obu.
- `ufo3_audit.py --strict` zwraca kod 1 przy każdym WARN — nie łącz go `&&` z kolejnymi krokami.
- Mapa rozdziałów to punkt startu: zawsze `grep -ril <lek> zrodla/` po całym podręczniku.
- Do kolumny „konflikty” w raporcie liczysz tylko pytania bez bloków; `spór-klucza` z blokami — osobno.

## Na koniec

Zwróć ≤ 250 słów: tabela partii z raportu; lista KONFLIKTY (ID + 1 zdanie + proponowany klucz);
lista klucz-nieaktualny (ID + 1 zdanie); BRAK-DOWODU (ID); 3 najczęstsze WARN; systemowe wady puli.
