# Niezależna kontrola: KLUCZOWE pojęcia jasno wytłumaczone

Cel (słowa Miłosza): „nie musi być pełna książka, cały przedmiot — tylko kluczowe pojęcia jasno wytłumaczone”. Student/dentysta ma po przeczytaniu slajdów rozumieć każde kluczowe pojęcie przedmiotu.

Jesteś NIEZALEŻNYM kontrolerem — nie pisałeś tych slajdów. Nie ufaj raportom KOMPLETNOSC*.md poprzedników; sprawdzaj w plikach.

## 1. Wyznacz kluczowe pojęcia (40–60 na przedmiot, NIE cały podręcznik)
- Źródło obiektywne: baza pytań Supabase, project_id `unfcpipxraiyacyzqanh`, tabela `questions` (tylko SELECT!). Kolumny: `text`, `options`, `correct_option_id`, `repeat_count`, `source_exam`, `is_active`, temat w kolumnie tematu (sprawdź schemat: `select column_name from information_schema.columns where table_name='questions'`). Prefiksy tematów: ZAC (zachowawcza, rozdz. Jańczuka), CHS (chirurgia, Rahnama), PRO (protetyka, Majewski), PED (dziecięca), ORT (ortodoncja), PER (periodontologia), SLU (błony śluzowe). Mapa rozdziałów → wykładów: `claude/STAN_KURSU_I_USTALENIA.md` jest w projekcie; lokalnie deck.json → `scope`.
- Pogrupuj pytania w POJĘCIA (np. „MIH”, „kompleksy Socransky’ego”, „wskaźnik API”, „klasyfikacja Kennedy’ego”, „prawo Ante’a”). Ranking: liczba pytań + suma repeat_count. Weź pojęcia z czołówki (ok. 40–60 na przedmiot) + oczywiste fundamenty przedmiotu, bez których pytań nie da się zrozumieć (definicje podstawowe, klasyfikacje).
- Endodoncja: jeśli w bazie brak tematów endo, szukaj pytań endo w ZAC/PED/CHS (słowa: kanał, miazga, endo, MTA, wierzchołek…) + fundamenty z Arabskiej (/home/claude/src/endo/*.txt) i Cohena.

## 2. Sprawdź każde pojęcie w wykładach
Źródła slajdów: /home/claude/work/<PRZEDMIOT>/<WYKŁAD>/part*.mjs (+ wyrenderowany PDF /tmp/fpdf/<nr>.pdf — mapa numerów w /tmp/fl.txt). Kryterium „jasno wytłumaczone” — WSZYSTKO na slajdzie (nie tylko w notatce):
1. co to jest — prostym polskim, jedno zdanie, które zrozumie dentysta po innym systemie kształcenia;
2. mechanizm / dlaczego (łańcuch przyczynowo-skutkowy) albo zasada działania / sposób liczenia (dla wskaźników — przykład liczbowy);
3. obraz lub schemat, który to pokazuje;
4. PRECYZJA: definicja i liczby poprawne i zgodne z aktualną wiedzą (podręcznik bazowy + aktualne wytyczne). Wiedza w kluczu bazy bywa nieaktualna — wtedy wygrywa aktualna wiedza, a rozbieżność do raportu.
Ocena: OK / NIEJASNE (jest, ale mętnie lub tylko w notatce) / BRAK / BŁĄD.

## 3. Napraw
- NIEJASNE/BRAK/BŁĄD — napraw w part*.mjs zgodnie z /home/claude/src/INSTRUKCJA.md i /home/claude/work/KOMPLETNOSC.md §5–6 (styl „akademicko, ale jak krowie na rowie”), bez wycinania treści. Typy slajdów i zasady rycin jak w kicie (/home/claude/kit_v2, RYCINY_PODMIANA.md). Własne schematy SVG→PNG w palecie kitu, czcionka na slajdzie ≥ 16 pt.
- Pojęcie spoza podręcznika bazowego → pigułka „Rozszerzenie” (limit 5 poza aneksem na wykład); gdy limit pełny — definicja w lead istniejącego slajdu ze źródłem w ref.
- Perio/BSL: skany Górskiej mają celowe pułapki — cytuj tylko „Górska R. (red.), …, rozdz. N, s. X”, bez autorów rozdziałów.
- §17: zakaz słów „egzamin”, „LDEW”, „baza pytań”, „audyt”, „zenit”, „kluczowy” na slajdach i w notatkach.

## 4. Kontrola i raport
- `node /home/claude/kit_v2/build.mjs --deck` w każdym zmienionym wykładzie → 0 WARN; render zmienionych slajdów (`bash /home/claude/kit_v2/render.sh "out/<plik>.pptx"`, pod lockiem; renderuj pod UNIKALNĄ nazwą) i obejrzyj je.
- Raport: /home/claude/work/<PRZEDMIOT>/KLUCZOWE_<przedmiot>.md — tabela: pojęcie | liczba pytań | wykład/slajd | ocena przed | co zrobiono | ocena po. Na końcu: rozbieżności baza vs aktualna wiedza, otwarte decyzje.
- Zwróć krótko: liczby przed/po, lista napraw, otwarte decyzje.
