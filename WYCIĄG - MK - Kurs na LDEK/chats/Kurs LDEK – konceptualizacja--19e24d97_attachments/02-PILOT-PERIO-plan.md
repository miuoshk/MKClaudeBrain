# Pilot: periodontologia jako pierwszy kompletny przedmiot

Stan na 13.11.2026.

## 1. Punkt wyjścia

**Pytania w bazie** (`ldew-periodontologia`, aktywne): 649 w 16 tematach, 266 z CEM i 383 autorskie, wszystkie z wyjaśnieniem UFO.

| Temat | Nazwa | Pytania | w tym CEM |
|---|---|---:|---:|
| PER-01 | Podstawy anatomii i fizjologii przyzębia | 44 | 14 |
| PER-02 | Etiopatogeneza chorób przyzębia i okołowszczepowych | 75 | 45 |
| PER-03 | Epidemiologia periodontologiczna | 32 | 12 |
| PER-04 | Diagnostyka chorób przyzębia i tkanek wokół implantów | 97 | 67 |
| PER-05 | Kliniczne badanie periodontologiczne | 42 | 17 |
| PER-06 | Diagnostyka obrazowa w periodontologii | 19 | 3 |
| PER-07 | Profilaktyka chorób przyzębia | 40 | 12 |
| PER-08 | Niechirurgiczne leczenie chorób przyzębia | 80 | 48 |
| PER-09 | Chirurgiczne leczenie chorób przyzębia | 50 | 20 |
| PER-10 | Terapia śluzówkowo-dziąsłowa | 31 | 9 |
| PER-11 | Podstawy współczesnej implantologii stomatologicznej | 32 | 4 |
| PER-12 | Lasery w leczeniu chorób przyzębia | 19 | 3 |
| PER-13 | Leczenie podtrzymujące | 15 | 1 |
| PER-14 | Rehabilitacja protetyczna pacjentów z chorobami przyzębia | 20 | 0 |
| PER-15 | Leczenie ortodontyczne u pacjentów z zapaleniem przyzębia | 13 | 1 |
| PER-16 | Związek zapalenia przyzębia z chorobami ogólnymi | 40 | 10 |

**Źródła znalezione na Dysku:**

- Trzy prezentacje „Periodontologia 1–3" (pptx, folder Periodontologia). Mają notatki prelegenta, strony z Górskiej wyd. 3.1 i wypisane miejsca, w których podręcznik się myli. Przeczytałem część 2 (rozdziały 4–7, 63 slajdy). To najlepsze źródło do haseł, bo jest już sprawdzone z konsensusem 2017 i wytycznymi EFP.
- „Periodontologia Górska [OCR].pdf" (87 MB).
- „Lindhe's Clinical Periodontology & Implant Dentistry 7th Ed" (76 MB), z nowego folderu z książkami.

**Ograniczenie:** przez konektor Dysku nie pobiorę dużych PDF-ów jako plików, a czytanie ich jako tekstu wrzuca całość do rozmowy (sama prezentacja 8 MB to 110 KB tekstu). Wyszukiwanie pełnotekstowe na Dysku nie znalazło treści tych książek. Do pracy na podręczniku potrzebuję PDF-ów w podpiętym folderze na komputerze.

## 2. Co ma powstać

Przedmiot jest kompletny, gdy:

- hasła pokrywają wszystkie 16 tematów,
- każde hasło ma co najmniej jedną kartę i podpięte pytania albo jawną adnotację „brak pytań w banku",
- każdy temat ma notatkę (na start: materiał z prezentacji przerobiony na format ZENIT-MD),
- oznaczenie „bardzo często pytane" wynika z liczby wystąpień w arkuszach CEM,
- hasła przeszły recenzję kliniczną.

Wielkość szacuję na 240–400 haseł (moje założenie: 15–25 na temat) i 500–1 000 kart. Właściwa liczba wyjdzie po kroku 1.

## 3. Kroki

1. **Lista haseł.** Kandydaci z dwóch stron: 649 pól `takeaway` i `trap` z UFO oraz nagłówki slajdów trzech prezentacji. Wynik: jedna tabela z nazwą, aliasami, tematem, typem, liczbą pytań i liczbą wystąpień w CEM.
2. **Scalenie duplikatów i decyzja o ziarnistości.** Przykład do rozstrzygnięcia: „stadium zapalenia przyzębia" jako jedno hasło czy cztery.
3. **Pisanie haseł tematami**, według wzoru `hasla/per-gi.md`. Kolejność: PER-05, PER-04, PER-08, PER-02, potem reszta.
4. **Powiązania.** Hasło ↔ hasło ręcznie przy pisaniu, hasło ↔ pytania automatycznie po słowach kluczowych z ręcznym przeglądem wyniku.
5. **Karty.** 2–3 na hasło w istniejącym formacie JSONL (wzór: `hasla/per-gi.karty.jsonl`).
6. **Kontrola.** Każda liczba i próg sprawdzone z prezentacją i podręcznikiem; rozbieżności podręcznik/konsensus wypisane osobno, tak jak w prezentacjach.
7. **Recenzja kliniczna.**
8. **Import** po wdrożeniu modułu haseł (plik `01-HASLA-wpiecie-w-aplikacje.md`).

Zaczynam od PER-05, bo tam siedzą wskaźniki (GI, PlI, API, PCR, SBI, BoP), pomiary (PD, CAL), furkacje, ruchomość i badanie przesiewowe, czyli krótkie, dobrze zdefiniowane hasła z liczbami. Na nich najłatwiej ustalić format przed dłuższymi tematami.

## 4. Pierwsze znalezisko z „lustra"

W banku pytań z periodontologii nie ma pytania wprost o GI. Są pytania o API, PCR, BoP, CPI/CPITN i wskaźnik BL/wiek. Hasło GI ma więc dwa pytania pokrewne i adnotację dla fabryki pytań. Takich luk będzie więcej; pełną listę da krok 4.

## 5. Otwarte sprawy

- **Recenzent kliniczny:** nie jest wskazany. Bez niego hasła zostają w statusie szkicu.
- **Podręcznik lokalnie:** PDF Górskiej (i opcjonalnie Lindhego) w podpiętym folderze.
- **Ziarnistość haseł:** decyzja po zobaczeniu listy z kroku 1.
