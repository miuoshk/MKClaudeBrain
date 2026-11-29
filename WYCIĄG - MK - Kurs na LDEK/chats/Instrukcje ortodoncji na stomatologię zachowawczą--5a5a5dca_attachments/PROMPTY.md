# PROMPTY — do kopiowania

Gotowe polecenia do wklejania w Coworku. Kolejność odpowiada przebiegowi tury.

---

## Otwarcie sesji

```
Pracujemy nad fabryką pytań egzaminacyjnych LDEK/LDEW.
Przeczytaj CLAUDE.md i dokumentacja/MANUAL-DLA-BOTA.md — to reguły wiążące.
Najważniejsza: reguła zero, żadnych odwołań do materiału źródłowego w treści
pytania, opcjach ani wyjaśnieniu.
Sprawdź też dokumentacja/HANDOVER-ZACHOWAWCZA.md, żeby wiedzieć co zrobione.
Skille ldek-fabryka i ldek-eksport są zainstalowane — używaj ich skryptów,
nie pisz własnych zamienników.
Mówimy na Ty, wolę konkret od ogólników. Potwierdź krótko, że masz kontekst.
```

---

## Nowy materiał — lokalizatory

```
Wstaw lokalizatory do materialy/PLIK.txt:
- numery N.N. Tytuł do nagłówków podrozdziałów, kropka po numerze OBOWIĄZKOWA
- zamień numerację list śródtekstowych z "1." na "1)"

NIE ZMIENIAJ ANI JEDNEGO SŁOWA oryginału. Po operacji sprawdź grepem kilka
nagłówków — przy poprzednich materiałach zdarzało się sklejenie nagłówka
z akapitem i zjedzenie fragmentu zdania.

Na koniec uruchom prep_source.py i pokaż wynik.
```

## Nowy materiał — podział na tury

```
Policz słowa w sekcjach materialy/PLIK.txt i zaproponuj podział na tury:
- 1 pytanie na 110 słów
- max 30 pytań na turę
- granice po podrozdziałach, nigdy w połowie zagadnienia

Podaj tabelę: tura, zakres sekcji, numery linii, liczba słów, liczba pytań.
```

---

## Produkcja tury

```
Zrób turę N dla TEMAT, linie A–B, X pytań.

Przebieg:
1. plan_batch.py X --seed TEMATBN
2. zest_builder.py z kluczami T-ZEST z planu — kombinacje kopiuj DOSŁOWNIE
3. napisz batch do robocze/temat-batchNN.txt
4. audit_batch.py — popraw do 0 błędów twardych
5. verify_source.py --source materialy/PLIK.txt — 0 niepotwierdzonych
6. registry.py check --registry rejestr/rejestr-zachowawcza.json
7. apply_plan.py --seed TEMATBN-keys → wyniki/temat-batchNN-final.txt
8. audit_batch.py i verify_source.py PONOWNIE po permutacji
9. validate.py, potem to_sql.py --topic-id TEMAT --id-prefix zac
   --schema ldew --batch-label "e_zac_2026/1"
10. blind_review.py sheet → wyniki/temat-arkusz-bN.md

Na koniec raport: liczba pytań, rozkład kluczy, błędy audytu, cytaty.
NIE dopisuj do rejestru — czekamy na ślepą recenzję.
```

---

## Ślepa recenzja — OSOBNA sesja

Otwórz zakładkę **Chat** albo claude.ai. Wklej arkusz i materiał, potem:

```
Rozwiąż ten test wyłącznie na podstawie materiału.

Format odpowiedzi, jeden wiersz na pytanie, bez wstępu:
ID | litera | pewność 1-5 | uwagi

W uwagach zgłoś jeśli: dwie odpowiedzi poprawne, żadna nie jest poprawna,
pytanie niejednoznaczne. Pewność poniżej 5 tylko przy zastrzeżeniu.
```

Wynik z powrotem do Cowork:

```
Odpowiedzi ze ślepej recenzji:
[wklej]

Uruchom blind_review.py compare na wyniki/temat-batchNN-final.txt.
Zastrzeżenia solvera potraktuj poważnie — to jedyna bariera wyłapująca
dystraktory będące podzbiorem klucza. Pokaż, które pytania wymagają poprawy.
```

---

## Zamknięcie tury

```
Recenzja czysta. Dopisz do rejestru:
registry.py add wyniki/temat-batchNN-final.txt
  --registry rejestr/rejestr-zachowawcza.json --temat TEMAT

Pokaż stan rejestru po dopisaniu, z rozbiciem na tematy.
```

---

## Naprawa po zastrzeżeniach

```
Solver zgłosił zastrzeżenie do PYTANIE-ID: [treść zastrzeżenia]

Sprawdź, czy ma rację. Jeśli tak — popraw, pamiętając:
- klucza i kombinacji T-ZEST nie zmieniaj
- klucz skracaj usuwając słowa poboczne, NIGDY nie okrajaj nazw jednostek
  chorobowych ani terminów łacińskich; zamiast tego wydłuż dystraktor
- żaden dystraktor nie może być podzbiorem ani równoważnikiem klucza
- cytaty w PROJEKT muszą pozostać dosłowne

Po poprawce: audit_batch.py, verify_source.py, regeneruj SQL.
```

---

## Kontrola jakości starych batchy

```
Uruchom narzedzia/skan_meta_odwolan.py na tematach ORT (ortodoncja),
żeby sprawdzić, czy w bazie nie ma pytań z odwołaniami do materiału.
Potrzebne zmienne: SUPABASE_URL i SUPABASE_KEY (service_role).
Skrypt tylko czyta, niczego nie zmienia.
```

---

## Poprawa treści już wgranej do bazy

```
Wygeneruj SQL naprawczy dla TEMAT używając narzedzia/make_update_sql.py.
UWAGA: zwykły to_sql.py stworzyłby duplikaty, bo nadaje nowe ID.
Przypomnij mi zapytanie kontrolne, które muszę wykonać przed uruchomieniem.
```

---

## Zadanie cykliczne

Cowork obsługuje `/schedule`. Przykład zastosowania:

```
/schedule
Co poniedziałek rano sprawdź rejestr/rejestr-zachowawcza.json i wypisz:
- ile pytań w każdym temacie
- które batche z gotowe-batche/ nie są jeszcze w rejestrze
```
