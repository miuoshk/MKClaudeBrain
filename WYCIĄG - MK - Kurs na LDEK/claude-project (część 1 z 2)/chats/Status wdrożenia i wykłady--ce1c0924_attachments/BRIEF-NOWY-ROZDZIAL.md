# Nowy rozdział podręcznika z tekstu podręcznika (OCR)

Piszesz jeden rozdział podręcznika do nauki do LDEK w formacie ZENIT-MD v2, od razu na poziomie „premium”.
Wejście w katalogu `/home/claude/zrodla/<TEMAT>/`:
- `*_CZYSTY_TEKST.txt` (albo `*.txt`): rozdział podręcznika po OCR, z nagłówkiem źródła i znacznikami stron `[s.N]`;
- `pytania.json`: pula pytań tematu (id, czy CEM, treść, poprawna odpowiedź), CEM na początku;
- `meta.json`: id, temat, przedmiot, tytuł tematu.
Wynik: `/home/claude/zrodla/<TEMAT>/<TEMAT>.md`.

Wzór formatu i stylu (przeczytaj najpierw, fragmentami): `/home/claude/kursnaldek/content/zachowawcza/podrecznik/ZAC-12.md` i `/home/claude/pilot/END-14.md`. Zasady stylu „premium”: `/home/claude/premium/BRIEF.md` (sekcja „Co ma się zmienić” i „Język” obowiązują w całości).

## Frontmatter (dokładnie te pola)

```
---
id: <meta.id>
temat: <TEMAT>
przedmiot: <meta.przedmiot>
tytul: "<meta.tytul>"
slug: <tytuł bez polskich znaków, małe litery, myślniki, max 60 znaków>
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "<z nagłówka pliku: Autorzy/Redaktorzy, Tytuł, wyd., Wydawca, Miejsce Rok, rozdz. N (autor rozdziału)>"
strony: "<pierwsza–ostatnia strona z [s.N] w pliku, z półpauzą>"
zrodla_slajdow: []
source_hash: null
tagi: []
przekierowania: []
---
```

## Struktura (walidator jest bezwzględny)

1. `# <tytuł>` równy `tytul`.
2. `:::esencja` z 4–8 punktami (`- …`), łącznie ≤ 900 znaków, potem `:::`.
3. Dokładnie 2 pytania pretestu zaraz po esencji: `::pytanie{id="<id>" rola="pretest"}` (z puli, najlepiej CEM, ogólne dla tematu).
4. 6–12 sekcji (przy krótkim tekście źródłowym, poniżej ok. 4 tys. słów, wolno 3–5). Każda:
   ```
   ::::sekcja{#kotwica waga=N strony="A–B"}
   ## Tytuł sekcji
   
   > [!ZAPAMIETAJ]
   > 1–3 zdania, ≤ 400 znaków.
   
   …treść (H3 dozwolone, H4 zabronione)…
   
   ::pytanie{id="<id>" rola="sekcja"}
   ::::
   ```
   - kotwica: `[a-z0-9-]`, do 40 znaków, unikalna;
   - `waga`: 3 gdy pula ma dużo pytań na ten wątek, 2 gdy kilka, 1 gdy tło;
   - `strony`: zakres stron `[s.N]`, z których pochodzi sekcja;
   - pytanie sekcji wybierz z puli tak, żeby treść sekcji na nie odpowiadała; każde id najwyżej raz w całym rozdziale.
5. Po ostatniej sekcji 3–5 pytań `::pytanie{id="<id>" rola="zamykajacy"}` (nieużyte wcześniej), poza sekcjami.
6. Sekcja 300–1 200 słów. Cały rozdział zwykle 3–9 tys. słów: z długiego tekstu wybierasz to, co klinicznie i egzaminacyjnie ważne (podpowiada pula pytań), a ciekawostki i historię skracasz. Każdy fakt, o który pyta pytanie z puli, a który jest w tekście źródłowym, musi się znaleźć w rozdziale.

## Treść

- Tylko fakty z tekstu źródłowego. Zero liczb, dawek i klasyfikacji spoza pliku. Pula pytań służy do wyboru akcentów, nie jako źródło faktów (jeśli pytanie dotyczy czegoś, czego nie ma w tekście, nie dopisujesz tego).
- Przy liczbach, klasyfikacjach i definicjach dodaj odwołanie do strony `(s. N)` albo `(s. N–M)`; numer musi mieścić się w `strony` sekcji i rozdziału.
- Nie kopiuj zdań z książki: piszesz własnymi słowami, w drugiej osobie, czasie teraźniejszym („rozpoznajesz”, „zakładasz”).
- Elementy premium: akapit „po co ci to w gabinecie” po ZAPAMIETAJ, `> [!LANCUCH] Tytuł` z listą numerowaną 3–8 kroków dla mechanizmów (≤ 2 na sekcję), tabele GFM dla porównań, `> [!PULAPKA]` dla realnych pomyłek (≤ 500 znaków, słowo „egzamin” tylko tu), `> [!ANALOGIA]` najwyżej jedna na sekcję.
- Zakazane w prozie: „LDEW”, „zenit”, „audyt”, „baza pytań”, „kluczowy/kluczowa/kluczowe”, odwołania do numerów pytań; zero zwrotów typu „warto zauważyć”, „należy podkreślić”, „istotne jest”, „odgrywa ważną rolę”, „kompleksowy”; bez wykrzykników i bez myślników jako wtrąceń.
- Ryciny z książki zostały usunięte przy OCR: nie wstawiaj `::rycina`.

## Kontrola

Na koniec uruchom walidator projektu (DB tylko do odczytu):
`cd /home/claude/kursnaldek && npm run -s podrecznik:check -- --subject <meta.folder> --topic <TEMAT> --file /home/claude/zrodla/<TEMAT>/<TEMAT>.md --root content`
Popraw wszystkie błędy `E-*`. Ostrzeżenia `W-LENGTH` popraw, jeśli łatwo. Jeśli komenda nie przyjmuje `--file`, skopiuj plik tymczasowo do `content/<folder>/podrecznik/<TEMAT>.md`, uruchom walidator z `--topic` i USUŃ kopię po sprawdzeniu (repo ma zostać nietknięte).
