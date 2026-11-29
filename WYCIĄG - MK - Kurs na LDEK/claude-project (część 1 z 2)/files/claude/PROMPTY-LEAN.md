# PROMPTY LEAN — do kopiowania

Zastępują `PROMPTY.md`. Krótsze, bo reguły siedzą w `KARTA-TURY.md`,
a nie w prompcie.

---

## Jak zacząć sesję

1. Aplikacja desktopowa → **nowe zadanie Cowork**
2. Model: **Sonnet**
3. **Add folder** → `~/Documents/fabryka-ldek`
4. Wklej blok „Otwarcie" poniżej

Jedna sesja = jedna tura. Nie ciągnij dwóch, nie rozbijaj jednej.

---

## 1. Otwarcie

```
Fabryka pytań LDEK. Folder podłączony.
Przeczytaj dokumentacja/KARTA-TURY.md — reguły wiążące, zwłaszcza regułę zero.
Skille ldek-fabryka i ldek-eksport są zainstalowane. Odpal `bash bin/link.sh`,
potem wołaj skrypty przez bin/ — nie pisz własnych zamienników.
Mówimy na Ty. Potwierdź jednym zdaniem, co masz, i czekaj na zadanie.
```

---

## 2. Nowy rozdział (raz na materiał)

Wrzuć plik do `materialy/`, potem:

```
Materiał: materialy/PLIK.txt

Wstaw lokalizatory: numery `N.N. Tytuł` do nagłówków podrozdziałów (kropka po
numerze obowiązkowa), numerację list śródtekstowych zamień z `1.` na `1)`.
NIE ZMIENIAJ ANI JEDNEGO SŁOWA oryginału — przy poprzednich materiałach
zdarzało się sklejenie nagłówka z akapitem i zjedzenie fragmentu zdania.
Po operacji sprawdź grepem kilka nagłówków, potem odpal prep_source.py.

Następnie policz słowa w sekcjach i zaproponuj podział na tury:
1 pytanie na 110 słów, max 30 pytań na turę, granice po podrozdziałach.
Tabela: tura, zakres sekcji, numery linii, słowa, pytania.
```

---

## 3. Produkcja tury

```
Tura N, TEMAT, linie A–B, X pytań.

Najpierw wytnij slice: sed -n 'A,Bp' materialy/PLIK.txt > robocze/turaN-slice.txt
Materiał czytasz TYLKO ze slice'a. Bramki dostają pełny --source.

Przebieg:
1. plan_batch.py X --seed TEMATBN
2. zest_builder.py z kluczami T-ZEST z planu — kombinacje kopiuj dosłownie
3. pisz batch do robocze/temat-batchNN.txt PORCJAMI PO 8, audyt po każdej porcji
4. audit_batch.py → 0 błędów twardych. Poprawki TYLKO Editem, nie przepisuj pliku
5. narzedzia/bramka_progi.py → 0 błędów twardych
6. verify_source.py --source materialy/PLIK.txt → 0 niepotwierdzonych
7. registry.py check --registry rejestr/rejestr-zachowawcza.json
8. apply_plan.py --seed TEMATBN-keys → wyniki/temat-batchNN-final.txt
9. audit_batch.py + bramka_progi.py + verify_source.py PONOWNIE po permutacji
10. validate.py, to_sql.py --topic-id TEMAT --id-prefix zac --schema ldew
    --batch-label "e_zac_2026/N"
11. blind_review.py sheet → wyniki/temat-arkusz-bN.md

Raport na koniec: liczba pytań, rozkład kluczy, błędy audytu, pokrycie.
NIE dopisuj do rejestru — czekamy na ślepą recenzję.
```

---

## 4. Ślepa recenzja — OSOBNA sesja

Nowe okno czatu (nie Cowork, nie ta sesja). Załącz **arkusz** i **slice
materiału**. Nigdy plik batcha — zawiera klucze.

```
Rozwiąż ten test wyłącznie na podstawie załączonego materiału.

Jeden wiersz na pytanie, bez wstępu:
ID | litera | pewność 1-5 | uwagi

W uwagach zgłoś: dwie odpowiedzi poprawne, żadna nie jest poprawna, pytanie
niejednoznaczne. Pewność poniżej 5 tylko przy zastrzeżeniu.
```

Wynik wracasz do sesji produkcyjnej:

```
Odpowiedzi ze ślepej recenzji:
[wklej]

blind_review.py compare na wyniki/temat-batchNN-final.txt.
Zastrzeżenia solvera traktuj poważnie — to jedyna bariera na podzbiory
pojęciowe. Pokaż, które pytania wymagają poprawy i dlaczego.
```

---

## 5. Naprawa po zastrzeżeniach

```
Solver zgłosił zastrzeżenie do ID: [treść]

Sprawdź, czy ma rację. Jeśli tak — popraw Editem, pamiętając:
- klucza i kombinacji T-ZEST nie zmieniasz
- klucz skracasz usuwając słowa poboczne, NIGDY nie okrajasz nazw jednostek
  chorobowych ani terminów łacińskich; zamiast tego wydłuż dystraktor
- żaden dystraktor nie może być podzbiorem ani równoważnikiem klucza
- cytaty w PROJEKT zostają dosłowne

Po poprawce: audit_batch.py, bramka_progi.py, verify_source.py, regeneruj SQL.
```

---

## 6. Zamknięcie tury

```
Recenzja czysta. Dopisz do rejestru:
registry.py add wyniki/temat-batchNN-final.txt
  --registry rejestr/rejestr-zachowawcza.json --temat TEMAT

Potem dopisz 4 linie do dokumentacja/DZIENNIK.md: data, temat, zakres linii,
liczba pytań, wynik recenzji, stan rejestru.
Pokaż stan rejestru z rozbiciem na tematy.
```

---

## Kiedy eskalować na mocniejszy model

- dwie poprawki pod rząd nie zamykają tego samego błędu audytu
- solver zgłasza zastrzeżenie i trzeba rozstrzygnąć, czy ma rację
- materiał jest sprzeczny wewnętrznie albo z wiedzą kliniczną

Poza tym Sonnet.
