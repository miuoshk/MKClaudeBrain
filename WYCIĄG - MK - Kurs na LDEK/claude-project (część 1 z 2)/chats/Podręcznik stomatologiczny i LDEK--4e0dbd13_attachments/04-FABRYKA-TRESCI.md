# Fabryka treści: jak napełniamy podręcznik

Tor treści idzie równolegle z kodem i nie czeka na czytnik. Rozdziały powstają w repo (`content/<przedmiot>/podrecznik/<TEMAT>.md`) i są importowane, gdy kod z E2.3 jest gotowy. Do tego czasu leżą jako pliki z `status: draft`.

## Wariant przyjęty: „wersja robocza + akceptacja sekcji z wagą 3”

- Rozdział, który przejdzie wszystkie bramki (walidator bez błędów, solver ≥ 0,85), publikujemy z `recenzja: auto`. Czytelnik widzi etykietę **„Wersja robocza: sprawdzona automatycznie”** i przycisk „Zgłoś błąd” przy każdym akapicie.
- **Miłosz czyta tylko sekcje z `waga=3`** (tematy, z których pytania padają regularnie). Szacunek: ok. 30% tekstu, czyli 15–25 min na rozdział zamiast 45–90. Po akceptacji wszystkich sekcji z wagą 3 rozdział przechodzi na `recenzja: expert`.
- Zgłoszenia od użytkowników z kategorii „merytoryczny” mają SLA 72 h. Trzy przyjęte zgłoszenia w jednym rozdziale cofają go do akceptacji pełnej.
- Dawki, wartości liczbowe leków i przepisy prawa: zawsze akceptacja człowieka, bez względu na wagę sekcji.

## Kolejność (według wagi na LDEK)

| Fala | Części | Pytań LDEK | Rozdziałów | Cel |
|---|---|---|---|---|
| 1 | Stomatologia zachowawcza z endodoncją | 46 | ~47 | przed sesją zimową 2027 |
| 2 | Stomatologia dziecięca | 29 | ~19 | przed sesją zimową 2027 |
| 3 | Chirurgia (z pełną onkologią CHS-12) | 25 | ~24 | luty |
| 4 | Protetyka | 25 | ~28 | luty–marzec |
| 5 | Periodontologia i błona śluzowa | 20 | ~30 | marzec (hasła już są; konsolidacja do ok. 245) |
| 6 | Ortodoncja | 20 | ~12 | marzec |
| 7 | Ratunkowa, bioetyka i prawo, zdrowie publiczne, orzecznictwo | 35 | ~19 | od stycznia równolegle (pisane od zera) |

## Linia produkcyjna jednego rozdziału

1. **Kompilacja** (`podrecznik:compile`): szkic ze slajdów, notatki z markerem `<!-- NOTATKA -->`, ryciny w katalogu z licencjami.
2. **Agent redaktor** (instrukcja niżej): notatki → proza, esencja 4–8 punktów, wybór kotwic, `[!ANALOGIA]` i `:::wytlumacz` przy trudnych akapitach, usunięcie dublowań z innymi rozdziałami.
3. **Agent weryfikator**: każde twierdzenie liczbowe i każda klasyfikacja sprawdzona w `CZYSTY_TEKST.txt` podręcznika bazowego albo w wytycznych; sprzeczność z kluczem pytania → wpis do `content/_sporne.json` (nie zmieniamy pytań).
4. **Hasła z formuły B**: `B = max(6, max(round(0,6·N_CEM + 0,4·S), H_cem))`; nowe hasła przez skill `hasla-fabryka`, istniejące przypinamy do sekcji (`hasla=`).
5. **Bramki**: `podrecznik:check` (zero E-*), `podrecznik:solver` (≥ 0,85).
6. **Akceptacja** sekcji z wagą 3 (Miłosz) w panelu redakcji.
7. **Import i publikacja**.

Ryciny idą osobnym torem (patrz niżej) i podmieniają placeholdery `zastepcza` bez zmiany wersji rozdziału (patch).

## Instrukcja dla agenta redaktora (do wklejenia)

```
Pracujesz na jednym pliku content/<przedmiot>/podrecznik/<TEMAT>.md w formacie ZENIT-MD v2
(docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md – przeczytaj w całości).
1. Każdy akapit z <!-- NOTATKA --> przepisz na prozę podręcznika: druga osoba, czas teraźniejszy,
   zdania ≤ 25 słów, akapit ≤ 6 zdań. Usuń zwroty do sali („zobaczcie”, „jak widać na slajdzie”).
   Fakty zostają co do liczby i nazwy; niczego nie dopisuj z pamięci.
2. Na początku sekcji [!ZAPAMIETAJ] (1–3 zdania). Mechanizmy jako [!LANCUCH] z listą numerowaną.
3. Przy akapicie trudnym dla studenta III roku dodaj :::wytlumacz (obraz + fachowe nazwy).
4. :::esencja: wybierz 4–8 punktów z kandydatów, każdy ≤ 140 znaków.
5. Duplikaty: jeśli treść jest w rozdziale <inny temat> (lista w content/_dublowania.json), zostaw
   2–3 zdania i odsyłacz (rozdz. N, s. X), pełna treść tylko w jednym miejscu.
6. Nie zmieniaj kotwic, pytań, rycin ani frontmatteru poza `wersja` (patch +1).
7. Słownik zakazany (KONTRAKT §9). Górska tylko jako „Górska R. (red.)”.
8. Na końcu uruchom npm run podrecznik:check -- --topic <TEMAT> i popraw wszystkie E-*.
Raport: liczba akapitów przepisanych, lista miejsc niepewnych (z numerem strony źródła).
```

## Instrukcja dla agenta weryfikatora (do wklejenia)

```
Plik: content/<przedmiot>/podrecznik/<TEMAT>.md. Źródło: Drive „Kurs na LDEW / Książki”,
<podręcznik bazowy>/<rozdział>/CZYSTY_TEKST.txt oraz wytyczne z content/_wytyczne/.
1. Wypisz każde twierdzenie z liczbą, dawką, klasyfikacją, kryterium albo eponimem.
2. Dla każdego znajdź potwierdzenie (strona). Brak potwierdzenia → komentarz <!-- WERYFIKACJA: … -->
   i zgłoszenie w raporcie; nie usuwaj treści.
3. Uwaga na pułapki w skanach Górskiej (PERIO/AUDYT_ZRODEL.md, BSL/AUDYT_ZRODEL.md): wstawki-absurdy
   i fikcyjni autorzy. Nic z nich nie przenosimy.
4. Porównaj z kluczem pytań osadzonych w rozdziale (SELECT). Sprzeczność → content/_sporne.json
   {questionId, twierdzenie, zrodlo, strona}.
5. Dawki: tylko z ChPL; brak ChPL w źródłach → <!-- WERYFIKACJA: ChPL -->.
Raport: tabela twierdzeń (potwierdzone / niepotwierdzone / sprzeczne).
```

## Cztery części spoza kursu (pisane od zera)

| Część | Tematy w bazie | Źródła (publiczne) |
|---|---|---|
| Medycyna ratunkowa | MRA-01…05 | Wytyczne ERC 2025 (BLS, ALS, anafilaksja, zestaw ratunkowy), komunikaty PRC |
| Bioetyka i prawo | BIP-01…05 | Ustawa o zawodach lekarza i lekarza dentysty, ustawa o prawach pacjenta i RPP, Kodeks Etyki Lekarskiej, rozporządzenie o dokumentacji medycznej |
| Zdrowie publiczne | ZPU-01…05 | GUS, NFZ, MZ (mapy potrzeb), NIZP PZH, badania epidemiologiczne próchnicy w Polsce |
| Orzecznictwo | ORZ-01…04 | Przepisy o orzekaniu o niezdolności, zwolnieniach, uszczerbku; kodeks karny i cywilny w zakresie opinii |

Zasady: przypis do artykułu w aktualnym brzmieniu z datą sprawdzenia (`:przypis[art. 37 u.z.l.]{url dostep}`); każdy rozdział ma pytania do sekcji (z banku CEM tych przedmiotów albo nowe z `ldek-fabryka`); weryfikacja prawna przez osobę z uprawnieniami przed `recenzja: expert`.

## Tor rycin

1. Style bible (paleta marki, linie, cieniowanie, tło #F7F3E8) i 5–10 obrazów wzorcowych.
2. Kolejka z katalogu: ryciny `unlicensed` posortowane wagą sekcji.
3. Wejście: plansza z domeny publicznej (ilustrator nie żyje od ponad 70 lat; Sobotta tylko wydania z Public Domain Mark Wellcome) albo opis tekstowy. Nigdy współczesny podręcznik.
4. Generowanie przez API (ok. $0,05–0,21 za obraz), bez tekstu na obrazie.
5. Pinezki: Claude proponuje `<id>.pins.json`, człowiek poprawia w Etykieciarce.
6. Kontrola podobieństwa z 2–3 rycinami podręcznikowymi, rejestr pochodzenia, znak wodny.
7. Import rycin (`podrecznik:figures`) podmienia placeholdery bez zmiany wersji rozdziału.

## Liczby do śledzenia (panel redakcji)

- rozdziały: szkic / redakcja / bramki / opublikowane auto / opublikowane expert,
- odsetek sekcji z wagą 3 zaakceptowanych,
- ryciny: unlicensed / w produkcji / opublikowane,
- zgłoszenia: otwarte, średni czas rozpatrzenia,
- sporne pytania: zgłoszone / rozstrzygnięte (rozstrzyga Miłosz).
