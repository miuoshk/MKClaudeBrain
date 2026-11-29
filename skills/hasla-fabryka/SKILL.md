---
name: "hasla-fabryka"
description: "Wytwarza hasła atlasu Kurs na LDEK z rozdziału podręcznika: lista haseł, pisanie przez agentów, niezależna recenzja, audyt pokrycia, bramki jakości i zatwierdzenie. Użyj, gdy trzeba zrobić hasła z tematu."
---

# Fabryka haseł Kurs na LDEK

Przeprowadzasz jeden temat (jeden rozdział podręcznika) od tekstu źródłowego do zatwierdzonych haseł atlasu z kartami. Jesteś prowadzącym: przygotowujesz zlecenia, agenci piszą i sprawdzają, Ty pilnujesz bramek i zatwierdzasz.

Użyj tego skilla, gdy użytkownik prosi o hasła z tematu albo rozdziału ("zrób PER-08", "hasła z rozdziału 4 Górskiej", "puść fabrykę haseł na endo"), o dokończenie tematu albo o ponowną weryfikację gotowych haseł. Do pytań testowych służy osobny skill ldek-fabryka.

## Krok 1: znajdź folder fabryki

Cała fabryka żyje w folderze `fabryka-hasel/`. Źródłem prawdy jest kopia dołączona do tego skilla (`<katalog skilla>/fabryka-hasel/`, w repo MKClaudeBrain: `skills/hasla-fabryka/fabryka-hasel/`). Szukaj kolejno:

1. obok tego pliku SKILL.md: `fabryka-hasel/`,
2. w repo MKClaudeBrain: `~/MKClaudeBrain/skills/hasla-fabryka/fabryka-hasel/`,
3. w repo platformy: `docs/hasla/fabryka/`,
4. w paczce `fabryka-hasel.zip`.

Wyniki pracy (hasła, karty, raporty) zapisuj w folderze roboczym tematu, nigdy w kopii fabryki w repo.

Jeśli go nie ma, poproś użytkownika o wskazanie folderu albo wgranie `fabryka-hasel.zip` i nie zaczynaj pracy. Nie odtwarzaj briefów ani skryptów z pamięci.

Zawartość folderu:

- `ORKIESTRACJA.md`: pełna instrukcja prowadzącego, kroki 0-8. To Twoje główne źródło.
- `briefy/1-lista.md`, `2-pisanie.md`, `3-weryfikacja.md`, `4-audyt-pokrycia.md`: zlecenia dla agentów, do wypełnienia polami tematu.
- `skrypty/fabryka.py`: walidacja, sprawdzarka kart, stan tematu, zatwierdzanie, paczka.
- `sql/pytania.sql`: pobranie pytań tematu z banku (tylko odczyt).
- `KONTRAKT.md`: format hasła i karty.
- `zrodla.md`: gdzie leżą teksty źródłowe i dla których przedmiotów ich brakuje.
- `wzory/`: wzorcowe hasła, lista haseł i raport z PER-05.

## Krok 2: ustal parametry tematu

Potrzebujesz: `subject_id`, kodu tematu, podręcznika bazowego z numerem rozdziału i zakresem stron, miejsca na wynik. Jeśli użytkownik podał tylko temat, resztę ustal z `zrodla.md` i z bazy (zapytanie 0 w `sql/pytania.sql`). Pytaj tylko wtedy, gdy czegoś nie da się ustalić.

## Krok 3: sprawdź warunki wstępne

Zatrzymaj się i powiedz, czego brakuje, jeśli nie ma:

- tekstu rozdziału w postaci txt ze znacznikami stron `[s.NN]` (sam PDF nie wystarcza),
- odczytu banku pytań albo gotowego `_pytania.json` z wyciągiem wyjaśnień,
- wyszukiwarki.

Bez narzędzia do uruchamiania agentów pracuj sekwencyjnie, ale recenzję każdej partii rób w osobnym przebiegu, czytając źródło od nowa.

## Krok 4: wykonaj ORKIESTRACJA.md

Przeczytaj `ORKIESTRACJA.md` w całości i wykonaj kroki po kolei:

1. przygotowanie (rozdział, pytania, `_pytania.json`),
2. lista haseł `_lista.md` z podziałem na grupy i zakresami numerów kart,
3. pisanie: agenci równolegle, najwyżej 9 haseł na osobę,
4. weryfikacja: każdą grupę sprawdza inny agent niż ten, który ją pisał,
5. audyt pokrycia rozdziału,
6. bramki: `fabryka.py waliduj` i `fabryka.py karty`, zero błędów,
7. zatwierdzenie: `fabryka.py zatwierdz`, potem `fabryka.py stan`,
8. raport `_raport.md` i oddanie plików.

Pracuj samodzielnie do końca. Decyzje redakcyjne podejmuj według instrukcji i opisuj w raporcie.

## Zasady, które obowiązują zawsze

- Podręcznik jest bazą. Nic z rozdziału nie wypada i nic nie jest dopisywane do części podręcznikowej.
- Treść spoza podręcznika stoi w ramce POZA i ma rzetelne źródło: pracę naukową, przegląd, podręcznik akademicki, dokument towarzystwa naukowego albo producenta. Wikipedia, slajdy i czasopisma branżowe nie wystarczają jako jedyne źródło.
- Gdy podręcznik rozmija się z piśmiennictwem, treść główna jest podręcznikowa, a rozbieżność opisuje ramka POZA.
- Piszący i recenzenci zostawiają `status: szkic`. Zatwierdza prowadzący, skryptem, po przeczytaniu raportów recenzentów i wyrywkowym porównaniu haseł z tekstem.
- Hasło oparte na rycinie, której nie ma w transkrypcji, zostaje szkicem.
- W treści publikowanej nie ma nazwisk prowadzących, nazw sesji ani lat egzaminów, skrótu instytucji egzaminującej, emoji.
- Baza i Dysk tylko do odczytu. Niczego nie usuwasz.
- Nie obchodzisz blokad stron (podmiana nagłówków przeglądarki, captcha). Szukasz otwartej kopii.
- "Zatwierdzone" znaczy: zgodne z podręcznikiem i ze sprawdzonym piśmiennictwem. Nie jest opinią klinicysty i tak to opisujesz.

## Polecenia skryptu

```
python3 <fabryka>/skrypty/fabryka.py waliduj   <katalog> --strony OD-DO
python3 <fabryka>/skrypty/fabryka.py karty     <katalog>
python3 <fabryka>/skrypty/fabryka.py zatwierdz <katalog> --strony OD-DO --zrodlo "podręcznik, rozdz. N" --pomin id,id
python3 <fabryka>/skrypty/fabryka.py stan      <katalog>
python3 <fabryka>/skrypty/fabryka.py paczka    <katalog> plik.zip
python3 <fabryka>/skrypty/fabryka.py rozpakuj  plik.zip <katalog-docelowy>
```

`zatwierdz` odmawia przy jakimkolwiek błędzie walidacji. `rozpakuj` nadpisuje pliki w miejscu i niczego nie kasuje; używaj go, gdy powłoka na komputerze użytkownika nie pozwala usuwać plików.

## Co oddajesz użytkownikowi

Krótko i w punktach:

- liczby: hasła, karty, zatwierdzone, szkice, pokrycie pytań tematu,
- najważniejsze poprawki recenzentów,
- otwarte sprawy wymagające jego decyzji,
- czego nie sprawdzono albo czego nikt nie widział w pełnym tekście,
- lista plików.

Bez opisu kolejnych kroków.

## Orientacyjny koszt

Na temacie PER-05: 37 haseł napisanych i sprawdzonych przez agentów kosztowało około 3 mln tokenów (około 80 tys. na hasło), a cały temat zamknął się w mniej więcej 1,5 godziny pracy równoległej. Powiedz o tym użytkownikowi, zanim puścisz kilka tematów naraz.