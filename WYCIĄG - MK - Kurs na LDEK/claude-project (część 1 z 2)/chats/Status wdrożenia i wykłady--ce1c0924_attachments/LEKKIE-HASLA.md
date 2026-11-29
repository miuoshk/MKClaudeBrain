# Hasła „lekkie”: z gotowego rozdziału podręcznika (jeden temat)

Hasło atlasu ma dać szybką, precyzyjną odpowiedź: ktoś szuka „API”, dostaje API ze schematem i wraca do nauki.
Nie piszesz encyklopedii. Źródłem jest **gotowy, zredagowany rozdział** podręcznika (fakty już sprawdzone, z odwołaniami do stron),
a nie internet. Zero wyszukiwania w sieci.

Wejście:
- rozdział: `/home/claude/kursnaldek/content/<folder>/podrecznik/<TEMAT>.md`
- pula pytań tematu: `/home/claude/zrodla/pule/<TEMAT>.json` (id, cem, treść, poprawna odpowiedź)
- kontrakt formatu: `/home/claude/fabryka-hasel/KONTRAKT.md` (sekcje 3–6)
- wzór formatu (frontmatter, ramki): `/home/claude/fabryka-hasel/wzory/per-sonda-who.md` – Twoje hasła są KRÓTSZE niż ten wzór
Wyjście: `/home/claude/kursnaldek-hasla/content/<folder>/hasla/<TEMAT>/<id>.md` (+ `<id>.karty.jsonl`).

## 1. Lista haseł (`_lista.md` w tym samym folderze)

Przejdź rozdział sekcja po sekcji. Hasło dostaje każde pojęcie, którego student realnie szuka:
wskaźnik, klasyfikacja, eponim, narzędzie, materiał, lek, zabieg, jednostka chorobowa, objaw, pomiar, badanie.
- NIE rób haseł z ogólników („leczenie”, „wstęp”, „historia”) ani z jednozdaniowych wzmianek.
- Pojęcie z pytania z puli (także z poprawnej odpowiedzi) ma pierwszeństwo.
- Zwykle 12–35 haseł na temat. Wiersz listy: `id | nazwa | aliasy | typ | sekcja (#kotwica) | pytania (id) | główne`.
- `id`: `<prefiks>-<slug>` (prefiks: end-, zac-, chs-, pro-, per-, ped-, slu-, ort-), slug bez polskich znaków, max 60 znaków,
  unikalny w przedmiocie: przed nadaniem sprawdź `ls /home/claude/kursnaldek-hasla/content/<folder>/hasla/*/`.
- Każde pytanie z puli przypisz do 1–3 haseł, jedno jako główne (lepiej, żeby pytanie bez hasła zostało, niż żeby hasło było naciągane).

## 2. Hasło (120–350 słów treści)

```
---
id: end-gutaperka
nazwa: "Gutaperka"
aliasy: [GP, gutta-percha, ćwiek gutaperkowy]
przedmiot: ldew-endodoncja
temat: END-14
typ: material
B: true
strony: "315–317"
poza_podrecznikiem: false
powiazane:
  - { id: end-uszczelniacz, relacja: para, opis: "gutaperka nie uszczelnia sama" }
pytania: [end-14-003, cem-p10s1-021]
pytania_glowne: [end-14-003]
karty: [end-14-k001]
status: szkic
wersja: "1.0"
---

> [!ZAPAMIETAJ]
> 1–2 zdania: sedno, które odpowiada na „co to jest i co z tego wynika w gabinecie”.

## <Jedna sekcja z konkretem> (s. N)

Tabela GFM albo krótka lista: wartości, kryteria, stopnie, kroki, skład. To jest „schemacik”.
Ewentualnie 1 krótki akapit (do 4 zdań), gdy coś trzeba wyjaśnić przyczynowo.

> [!PULAPKA]
> - 1–3 punkty: realne pomyłki (z pytań z puli i z pułapek rozdziału).

> [!SPRAWDZ]
> 1. Jedno pytanie otwarte.

> [!ODPOWIEDZ]
> 1. Odpowiedź w jednym zdaniu.

## Źródła

- <pole zrodlo z frontmattera rozdziału>, s. N. Rozdział podręcznika Kurs na LDEK: <TEMAT>, sekcja #kotwica.
```

Zasady:
- Tylko fakty z rozdziału. Liczby i strony przepisujesz z rozdziału, nic nie dopowiadasz. Jeśli rozdział ma blok `:::aktualizacja` dotyczący pojęcia, rozbieżność idzie do ramki `> [!POZA] Poza podręcznikiem` (2–3 zdania, ze źródłem podanym w rozdziale).
- `B: true`, gdy pojęcie występuje w pytaniu z puli z `cem: true`.
- `powiazane`: tylko do id z Twojej listy (albo z istniejących folderów hasla tego przedmiotu); 0–4 linki.
- Bez sekcji „Uwagi redakcyjne”, bez łańcuchów i analogii (chyba że rozdział ma łańcuch dokładnie o tym pojęciu – wtedy skróć go do 3–5 kroków).
- Polski, krótkie zdania, druga osoba tylko gdy naturalna. Zero waty („warto zauważyć”, „należy podkreślić”, „kluczowy”), zero myślników jako wtrąceń, bez emoji.

## 3. Karty

Jedna karta na hasło z `B: true` (pozostałe: `karty: []`), plik `<id>.karty.jsonl`, schemat z KONTRAKT §6:
`{"id":"end-14-k001","blok":"END-14","temat":"END-14","typ":"formatka","czestosc":"B","przod":"…?","tyl":["…"],"kluczowe":[["fraza","wariant"]],"strony":"315"}`
Id kart: `<temat małymi>-kNNN` kolejno od k001. Sprawdź: `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py karty <folder tematu>` → 0 błędów.

## 4. Kontrola i zatwierdzenie

1. `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py waliduj <folder tematu>` → 0 błędów.
2. Samosprawdzenie: dla każdego hasła porównaj każdą liczbę i nazwę z rozdziałem (grep w pliku rozdziału). Rozbieżność = popraw.
3. `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py zatwierdz <folder tematu> --kto Claude --data <dzisiejsza data>` (ustawi status i pola zatwierdzenia).
4. `cd /home/claude/kursnaldek-hasla && npm run -s hasla:check -- --subject <folder>` → 0 błędów dla tego tematu.
Nie importujesz do bazy i nie commitujesz – robi to prowadzący.

Raport: liczba haseł, liczba kart, pytania puli bez hasła (id), wątpliwości.
