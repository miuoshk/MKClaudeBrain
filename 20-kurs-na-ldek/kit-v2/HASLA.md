# Standard „hasłowości” — mięso na slajdzie, notatka tylko dopowiada

Słowa Miłosza: „brakuje mi haseł. Nie może być tak, że skrypt prezentera to zupełnie inna warstwa wiedzy. Może dopowiadać, tłumaczyć — ale mięso musi być na slajdach.”

## Zasada
- Wszystko, co student MA WIEDZIEĆ, jest na slajdzie w formie haseł. Notatka prelegenta = narracja, wyjaśnienie „po ludzku”, analogie, przykład z gabinetu, historia, źródło, kontekst. Notatka NIE wprowadza nowych twardych faktów, których nie ma na slajdzie.
- „Mięso” = definicje, liczby i progi, klasyfikacje i ich kryteria, kolejne kroki mechanizmu, objawy rozstrzygające, różnicowanie, wskazania i przeciwwskazania, dawki, leki z wyboru, czasy, eponimy z tym, co oznaczają, zasady postępowania.
- Test zimnego czytelnika: osoba, która zna tylko tekst slajdów (bez notatek i bez prelegenta), ma umieć wyjaśnić każde pojęcie bloku i odpowiedzieć na pytania z bazy do tego bloku.

## Forma haseł
- Krótko, rzeczownikowo, z operatorami: „→” (prowadzi do), „=” (to jest), „:” (rozwinięcie), „vs” (różnicowanie), „↑/↓”. Np. „Pemfigoid: IgG → hemidesmosomy (BP180/BP230) → pęcherz podnabłonkowy → objaw Nikolskiego (−)”.
- Pełne zdanie tylko w definicji „co to jest”. Hasło ≤ ok. 10 słów; wiersze ≤ 3 na punkt.
- Liczby zawsze z jednostką i kontekstem („CPI 4 = kieszonka ≥ 6 mm”).
- Atlas / rycina: pod każdym zdjęciem 1–3 hasła cech rozpoznawczych („biała, nieścieralna, siateczkowata — prążki Wickhama”), nie sam podpis nazwy.
- Tabela: komórki hasłowe; kolumna „cecha rozstrzygająca”, jeśli różnicujemy.

## Jak pracować (slajd po slajdzie)
1. Przeczytaj slajd i jego notatkę. Wypisz twarde fakty z notatki, których brak na slajdzie.
2. Dopisz je jako hasła na slajdzie (do punktów, kafli, węzłów schematu, podpisów rycin, wierszy tabeli, lead).
3. Gdy się nie mieści (build daje WARN, czcionka < 16 pt, > 3 wiersze w punkcie): rozbij slajd na dwa albo zmień typ (np. punkty → tabela, rycina → rycina + karta, łańcuch → schemat). Nie zmniejszaj fontu, nie wycinaj treści, nie usuwaj rycin (udział obraz/schemat ≥ 45% i bez ciągu 4 slajdów tekstowych — utrzymaj).
4. Notatkę zostaw jako opowieść; jeśli zawiera fakt, którego świadomie nie przenosisz (ciekawostka, historia), to w porządku. Wszystko, co student ma zapamiętać, musi być na slajdzie.
5. Slajdy konstrukcyjne (okładka, plan, przekładki, skróty, bibliografia, zakończenie) — bez zmian. Podsumowanie bloku: 4–6 twierdzeń hasłowo.
6. Zasady niezmienne: /home/claude/src/INSTRUKCJA.md (§17 zakazane słowa, kolory, pigułki, złote kropki ≤ 30%), REDAKCJA przedmiotu (pułapki Górskiej — tylko „Górska R. (red.)”), kit /home/claude/kit_v2 (typy slajdów, `build.mjs --deck` → 0 WARN).

## Kontrola na koniec bloku
- `node /home/claude/kit_v2/build.mjs --deck` → 0 WARN; render pod UNIKALNĄ nazwą (`bash /home/claude/kit_v2/render.sh "out/<plik>.pptx"` po skopiowaniu pod nazwę z prefiksem agenta), obejrzyj każdy zmieniony slajd, usuń tymczasowe rendery.
- Test zimnego czytelnika: wyciągnij SAM tekst slajdów bloku (bez notatek), weź 10 pytań z bazy do tego bloku (Supabase `unfcpipxraiyacyzqanh`, tabela `questions`, tylko SELECT; tematy w KLUCZOWE.md) i sprawdź, czy z samego tekstu slajdów da się na nie odpowiedzieć. Wynik X/10 przed i po.
- Raport: liczba slajdów zmienionych / rozbitych, przykłady przed→po (3–5), wynik testu przed/po, problemy.
