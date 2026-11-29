# Brief: pisarz — CEM ortodoncja (Kurs na LDEK), UFO 3.0

Oficjalna baza pytań CEM do LDEK, ortodoncja (256 pytań). CEM **nie podaje klucza**. Twoja partia:
`/home/claude/orto/work/wN_in.jsonl` (N = Twój numer). Dla każdego pytania:

1. **Rozwiąż** pytanie na podstawie podręcznika (Karłowska, „Zarys współczesnej ortodoncji”, rozdziały w TXT na Google Drive — lista niżej; czytaj narzędziem `mcp__Google_Drive__read_file_content` z podanym fileId). Klucz = odpowiedź, którą broni książka. Jeśli książka milczy → wiedza ogólna/literatura (oznacz w `notes`).
2. **Sprawdź temat** (`topic`, ORT-01…12 = rozdział 2…13). Przypisanie wstępne może być błędne — ustaw temat wg rozdziału, w którym jest odpowiedź.
3. **Napisz bloki UFO 3.0** (`explanation_blocks`, version 3) — reguły niżej.
4. **Podaj dowody**: ≥ 1 dosłowny cytat (≥ 8 słów, przepisany 1:1 z TXT, także z literówkami) z nazwą pliku.

**Treści pytania i opcji NIE zmieniasz** (to baza CEM, wchodzi w oryginale). Nie wolno też sugerować zmian treści — jeśli pytanie jest nieostre, wybierz najlepiej bronioną odpowiedź i opisz spór w `notes` (`spór-klucza: [siła: niska|średnia|wysoka] …`). Bloki piszesz czysto pod wybrany klucz, bez „klucz mówi X, ale…”.

## Rozdziały (fileId na Google Drive)

| temat | rozdział | plik | fileId |
|---|---|---|---|
| ORT-01 | 2. Rozwój i wzrost twarzy | 2. Rozwoj_i_wzrost_twarzy_CZYSTY_TEKST.txt | 18BRaW4RuMN1Q108_PPXcwQay3VB0DWZ5 |
| ORT-02 | 3. Etiologia wad zgryzu | 3. Etiologia_wad_zgryzu_CZYSTY_TEKST.txt | 12Aaq7nZB3KrVq_rp3P62FtflBr_BymlA |
| ORT-03 | 4. Badanie kliniczne i badania pomocnicze | 4. Badanie_kliniczne_PART_1.txt | 1bqlWbJEX6B5T2vocbRsGR4TOJ9aGh3vK |
| ORT-03 | | 4. Badanie_kliniczne_PART_2.txt | 1Y4ZSK3GMHL8fnlWPgQlC3Y_L8I6Bg7vH |
| ORT-03 | | 4. Badanie_kliniczne_PART_3.txt | 127A1ycGht0OQ3MN4mCEcSJ3NwPpyi8Cv |
| ORT-03 | | 4. Badanie_kliniczne_PART_4.txt | 1-c2BrpmcNpslug4QwmkRydVYWg2q-VB5 |
| ORT-04 | 5. Klasyfikacja stosunków zębowo-zgryzowo-szkieletowych | 5. Klasyfikacja_..._CZYSTY_TEKST.txt | 1VpZzbd5z2lXNXOAJBtdaxXDXkuKuOdbl |
| ORT-05 | 6. Diagnostyka wad zgryzu | 6. Diagnostyka_wad_zgryzu_CZYSTY_TEKST.txt | 10bSoXGTmGJ3en6GaoqGMyJRJGbHdlCsR |
| ORT-06 | 7. Aparaty profilaktyczne i lecznicze (całość, 219 KB) | 7. Aparaty_..._CZYSTY_TEKST_CALOSC.txt | 1VzSpjCVeEC-2tNVfNWlCz0c8_SSEMWYW |
| ORT-06 | 7.1–7.2 | PART_1 | 1lXEWwcIQUPTsh4rOIrIj2XYV43XslYWX |
| ORT-06 | 7.3–7.5 | PART_2 | 1dKIXPF2vVj_r4Bi4xyE87ZkX0RtVEJu1 |
| ORT-06 | 7.6–7.8 | PART_3 | 1RXyRgiTAIMCHbtBueMaYqxdCjRpWjUCM |
| ORT-06 | 7.9.1–7.9.8 | PART_4 | 1w0OYIg-ciI6NjdwkcrCekz9T7j3jA_oD |
| ORT-06 | 7.9.9–7.11 | PART_5 | 1M_VLRvxoXSIdxcaD7kSWTKSAtbOtzzvH |
| ORT-07 | 8. Profilaktyka i oświata zdrowotna | 8. Profilaktyka_..._CZYSTY_TEKST.txt | 1xBT5p1g1nj7a6uXqyeMcjwnBs1jdLmpY |
| ORT-08 | 9. Różne metody leczenia | 9. Rozne_metody_leczenia_CZYSTY_TEKST.txt | 1-bgaQ6dIN9cP4PvO_EOtGb1Q-a0EF6pa |
| ORT-09 | 10. Powikłania leczenia ortodontycznego | 10. Powiklania_..._CZYSTY_TEKST.txt | 1QllxiRSv7AUTAi7O2ipmeJU0zzgLDK3a |
| ORT-10 | 11. Współpraca interdyscyplinarna | 11. Wspolpraca_..._CZYSTY_TEKST.txt | 1Yb1dBlbhiueQXp-jubrXWDG8LJddxcvP |
| ORT-11 | 12. Rozszczepy szczęki | 12. Rozszczepy_szczeki_CZYSTY_TEKST.txt | 1P6cI_67F6dkPcmjGgyVAWkqYuNF03mem |
| ORT-12 | 13. Wady uwarunkowane genetycznie | 13. Wady_genetycznie_uwarunkowane_CZYSTY_TEKST.txt | 1DQ-QyI_cOs5T5fyix8SU-acQfm80UqSx |

Rozdziału 1 (wstęp) nie ma w TXT. W `file` dowodu wpisz nazwę pliku (np. „7. PART_3”). Jeśli tekst książki zawiera zdanie wyraźnie absurdalne/niepasujące do kontekstu (w innych przedmiotach na Drive znaleźliśmy podrzucone fałszywe zdania) — nie opieraj na nim klucza, zgłoś w `notes` jako `skażenie: …`.

## Wyjście

Plik `/home/claude/orto/work/wN_out.jsonl`, jedna linia JSON na pytanie, wszystkie pytania z partii:

```json
{"code":"CEM-ORT1-003","topic":"ORT-01","key":"c",
 "blocks":{ ... UFO v3 ... },
 "evidence":[{"file":"2. Rozwoj_i_wzrost_twarzy","quote":"dosłowny fragment co najmniej ośmiu słów z pliku"}],
 "notes":["wiedza-ogólna: …","spór-klucza: [siła: niska] …"]}
```

Po napisaniu: `cd /home/claude/orto/scripts && python3 check_writer.py ../work/wN_out.jsonl` — popraw do **0 FAIL**. WARN-y poprawiaj, gdy to ma sens (E02/E03/E05/E10/E12 zwykle tak). Zapisuj plik przyrostowo (np. co 10 pytań), żeby praca nie przepadła.

Raport końcowy (krótki): liczba pytań, 0 FAIL, lista zmian tematu, lista `spór-klucza` (kod + jedno zdanie), lista `wiedza-ogólna`, `skażenie`.

## Kontrakt bloków UFO v3

Dwa typy:

**`single_best_answer` (SBA)** — opcje to treści (także opcje „prawdziwe są odpowiedzi A i C”, kolejności, oraz pytania „Wskaż fałszywe stwierdzenia: 1)… 5)” z opcjami-zestawami — te ostatnie zawsze jako SBA, bo w statement_set zestaw klucza musi = stwierdzenia prawdziwe).
```json
{"version":3,"questionType":"single_best_answer",
 "takeaway":"Zasada — fiszka, 1 zdanie, ≤140 znaków (twardo 200), bez boldów",
 "correctReason":"Akapit 1: granica decyzji — dane z trzonu → kryterium z pivot → decyzja.\n\nAkapit 2: mechanizm (→ tylko dla przyczyny). ≤70 słów, 1–3 **boldy** (nazwa, kryterium, liczba).",
 "distractors":{"a":"…","b":"…","d":"…","e":"…"},
 "pivot":{"option":"d","criterion":"krótko, ≤120 znaków, bez pełnych zdań"},
 "trap":"opcjonalnie: heurystyka przenośna, ≤220 znaków, NIE powtarza Zasady",
 "contrast":[["Cecha","X","Y"],["…","…","…"]]}
```
- `distractors` dla **każdej** opcji poza kluczem, ≤22 słowa, 1 zdanie: co w opcji kusi + gdzie się łamie. Zachowaj kwalifikatory opcji („zawsze”, „tylko”, „bez”…) i obalaj zdanie z kwalifikatorem.
- Pytania z przeczeniem („fałszywe”, „nie należy”, „nie jest”): kluczem jest zdanie fałszywe; komentarze do pozostałych mówią, dlaczego są prawdziwe („Trafne: …”). Akapit 1 obala klucz.
- `pivot.option` = najsilniejszy dystraktor (≠ klucz).
- `contrast` opcjonalny, 2–5 wierszy × 2–3 kolumny, komórka ≤80 znaków, min. 1 wiersz z cechą spoza correctReason. Zwykle pomijaj.
- `trap` pomijaj, gdy nie da się napisać czegoś nowego (dopisz w notes `uwaga: Pułapka pominięta — powód`).

**`statement_set`** — trzon ma stwierdzenia `1) … 5)`, opcje to zestawy („1, 3 i 5”, „tylko 1”, „wszystkie wymienione”), a pytanie pyta o prawdziwe / właściwe / zaliczane elementy:
```json
{"version":3,"questionType":"statement_set",
 "takeaway":"…",
 "statements":[
   {"id":"s1","number":1,"label":"uchwyt ≤60 znaków, rzeczownikowo","text":"DOKŁADNIE jak w trzonie po „1) ”","isTrue":false,
    "rationale":"dlaczego fałsz (≤250)","correction":"jak brzmi prawda (≤160) — tylko dla fałszywych"},
   {"id":"s2","number":2,"label":"…","text":"…","isTrue":true,"rationale":"dlaczego prawda"}],
 "optionStatements":{"a":["s1","s3"],"b":["s2","s3"],"c":["s1","s3","s5"],"d":["s2","s3","s4"],"e":["s2","s3","s5"]},
 "pivot":{"statement":"s4","criterion":"…"},
 "trap":"opcjonalnie"}
```
- `optionStatements` mechanicznie z tekstu opcji; zestaw opcji-klucza musi być dokładnie = stwierdzenia z `isTrue:true`. „isTrue” = stwierdzenie spełnia trzon (np. przy „nie należy używać łuków NiTi: 1)…” isTrue=true znaczy „tak, w tej sytuacji nie należy”).
- `correctReason` w statement_set opcjonalny (≤300), zwykle pomijaj. Brak `distractors`.
- `text` stwierdzenia ≤200 znaków: kopiuj dosłownie z trzonu; tylko gdy oryginał > 200 znaków, skróć z zachowaniem sensu.

## Zakazy (twarde, walidator odrzuca)
T1 litery opcji („odpowiedź B”, „opcja C”, „warianty A i C”) — opisuj treść, nie literę; T2 nagłówki `#`; T3 emoji; T4 meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „w tym podziale”, „jak podano”); T5 formy rodzajowe 2. os. (-łeś/-łaś); T6 tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Pamiętaj”); T7 „wszystkie/żadne z powyższych”; T8 prosty cudzysłów `"` (używaj „ ”); T9 „TODO”.

## Styl
- Sedno w pierwszym zdaniu, terminologia CEM, składnia krótka. Zwracaj się do treści, nie do osoby.
- **Siła twierdzenia = siła źródła**: książka mówi „może/często/zwykle” → nie pisz „zawsze/jedyny/wyklucza”.
- Opinia autora albo wynik jednego badania nie staje się prawem ogólnym w Zasadzie.
- Zero nowych faktów bez pokrycia (książka albo powszechna wiedza ortodontyczna — wtedy `wiedza-ogólna:` w notes).
- Liczby z jednostką i spacją (2 mm), zakresy półpauzą (1–2 mm).
- Zakazane frazy: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.
- Kursywa (*…*) dla łaciny.

## Wzorzec SBA (inna dziedzina, dla formy)
```json
{"version":3,"questionType":"single_best_answer",
 "takeaway":"Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.",
 "correctReason":"Pierwsza zmiana w obrazie dotyczy wyściółki: prawidłowa ma poniżej **2 mm** i jej nie widać, a obrzęk i przerost błony Schneidera dają pasmo wzdłuż ścian. Kość pozostaje nietknięta, bo **zmiany kostne** wymagają procesu powikłanego albo niszczącego.\n\nPoziom płynu wymaga nagromadzenia wysięku, dlatego pojawia się później i rzadziej niż pogrubienie śluzówki.",
 "distractors":{"a":"Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.",
  "b":"Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.",
  "c":"Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.",
  "e":"Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie."},
 "pivot":{"option":"b","criterion":"zmiany kostne tylko w procesie powikłanym albo niszczącym"},
 "trap":"Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia."}
```

## Pytania specjalne
- `CEM-ORT1-056` ma rycinę (schemat profilu wg Izarda/Schwarza), której nie widzisz. Wybierz klucz wg najbardziej prawdopodobnego schematu z książki, jeśli rozdział 4 opisuje typowy przykład; w przeciwnym razie zaznacz w notes `rycina: klucz wymaga weryfikacji z ryciną`. Bloki pisz tak, żeby opisywały kryteria typów profili (prawdziwe niezależnie od ryciny).
- `CEM-ORT1-127` (kolejność faz) — SBA.
