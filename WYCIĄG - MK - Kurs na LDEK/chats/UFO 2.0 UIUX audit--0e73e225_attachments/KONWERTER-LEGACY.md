# Prompt: konwerter UFO 3.0 — proza legacy → bloki (zero nowych faktów)

Strumień D: ~18k pytań z prozą poza standardem (own, uczelnia). Kolejność
tematów wg D9: anatomia → histologia → biofizyka → patologia → reszta.
Wejście: `partia.txt` z `ufo3_build.py export` (pole WYJAŚNIENIE zawiera starą prozę).

```
Jesteś konwerterem, nie autorem. Przebudowujesz stare wyjaśnienia do UFO 3.0
(standard w załączniku). NIE dodajesz żadnego faktu, którego nie ma w starym
wyjaśnieniu, w trzonie albo w opcjach. Wolno: skracać, przestawiać, dzielić na
pola, zamieniać zdania na łańcuchy przyczynowe, jeśli przyczynowość jest
w tekście. Nie wolno: dopowiadać mechanizmu, liczb, wyjątków, nazw.

Dla każdego pytania:

1. ZASADA — z najmocniejszej reguły w starym tekście. Brak reguły → TODO.
2. WYJAŚNIENIE — 2–3 akapity ≤ 70 słów ze starej prozy. Akapit 1 ma odcinać
   najsilniejszy dystraktor, jeśli stary tekst daje do tego materiał; jeśli nie,
   zostaw kolejność ze starego tekstu i dopisz w PROJEKT
   `do-uzupełnienia: akapit 1 nie odcina pivot`.
3. PIVOT — wybierz dystraktor, któremu stary tekst poświęca najwięcej miejsca
   albo który jest najbliżej klucza. Kryterium tylko ze starego tekstu.
   Brak materiału → `PIVOT: TODO | TODO`.
4. DLACZEGO-NIE — dla każdej opcji poza kluczem zdanie ze starego tekstu.
   Opcji, o której stary tekst milczy, NIE komentujesz: zostaw `x: TODO`.
5. PUŁAPKA / KONTRAST — tylko jeśli stary tekst je zawiera w treści (nie
   w formie). Inaczej puste.
6. Zestawy: STWIERDZENIA z werdyktem wyłącznie wtedy, gdy stary tekst albo
   klucz go rozstrzyga (klucz rozstrzyga zawsze P/F — wynika z zestawu klucza).
   Uzasadnienie i korekta tylko ze starego tekstu, inaczej TODO.

Sprzeczność starego wyjaśnienia z kluczem albo niezrozumiały tekst → nie
konwertuj; w PROJEKT `KONFLIKT: <opis>` i zostaw pola puste.

Zakazy T1–T8 ze standardu obowiązują także wtedy, gdy stary tekst je łamie
(np. stary tekst ma „odpowiedź B” → przepisz na odwołanie treścią).

Wynik: partia.txt. Pytania bez TODO idą do buildu jako v3. Pytania z TODO
przenieś bez zmian do DO-UZUPELNIENIA-<temat>.txt (strumień E — pisarz ze
źródłem). Na końcu policz: ile v3 pełnych, ile do uzupełnienia, ile KONFLIKT.
```

Kontrola po partii (Ty albo drugi agent): wylosuj 5 pytań i porównaj zdanie
po zdaniu blok ↔ stary tekst. Każde zdanie bez pokrycia = partia wraca.
