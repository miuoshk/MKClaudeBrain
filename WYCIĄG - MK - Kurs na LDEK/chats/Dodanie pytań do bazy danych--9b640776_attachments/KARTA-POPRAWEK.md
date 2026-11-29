# Runda poprawek po ślepej recenzji

Recenzja Twojej partii: `slepa/<p>-recenzja.md` (zarzuty + propozycje). Poprawiasz `praca/<p>.txt`.

1. Każdy zarzut: przyjmij i popraw, albo odrzuć z uzasadnieniem źródłowym. Zapisz w PROJEKT jedną linią: `recenzja-przyjęta: <co zmienione>` albo `recenzja-odrzucona: <zarzut> — <dlaczego, cytat>`.
2. Siła twierdzeń: zawsze w dół do siły źródła. Fakt spoza podręcznika bez pewności → usuń z bloku.
3. **Klucz nieobronny** (recenzent albo Ty wskazał, że klucz przeczy podręcznikowi/aktualnej wiedzy albo są dwie obronne odpowiedzi). Obowiązuje decyzja właściciela (10.2026): wyjaśnienia nigdy nie lawirują „klucz mówi X, ale…”; pytanie ma być poprawne dziś. Kolejność:
   a) minimalna poprawka treści (jedna opcja albo jedno stwierdzenie) tak, żeby klucz CEM stał się jedyną obronną odpowiedzią — preferowane, bo zachowuje klucz CEM;
   b) jeśli się nie da — zmiana litery KLUCZ na jedyną obronną opcję;
   c) jeśli żadna opcja nie jest czysta i nie ma minimalnej poprawki — `status: wstrzymać — <powód>`.
   Przy a/b dopisz `treść-zmieniona: <co było> → <co jest> — <dlaczego>` albo `klucz-zmieniony: <stary> → <nowy> — <dlaczego, cytat>`, usuń/zmień `status: wstrzymać`, jeśli był z tego powodu, i przepisz bloki do czysta (bez wzmianek o kluczu CEM). Zestaw stwierdzeń: po zmianie stwierdzenia P/F musi się zgadzać z zestawem klucza (build to sprawdzi).
4. Pytania wymagające ryciny zostają `status: wstrzymać — wymaga ryciny`. Usuń z bloków zwroty typu „zakładając, że rycina…” — pisz wprost to, co pokazuje rycina zgodna z kluczem.
5. Dublety treści w obrębie partii zostaw (decyzja właściciela) — dopisz tylko `uwaga: dublet z cem-zac-NNN`.
6. Nie zmieniaj ID, liczby i kolejności opcji. Bramki jak w karcie pisarza: build 0 BŁĄD, audyt --strict 0 FAIL, verify_zac 0 problemów.

Raport (≤ 15 linii): ile zarzutów przyjętych/odrzuconych, lista zmian klucza i treści (ID: co), aktualna lista `status: wstrzymać`.
