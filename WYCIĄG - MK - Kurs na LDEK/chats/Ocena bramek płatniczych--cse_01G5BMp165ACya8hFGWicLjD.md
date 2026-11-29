# Ocena bramek płatniczych

## Human

Pytanie do Ciebie - oceń te bramki płatnicze pod kątem Copy i zaproponuj jakieś rozwiązania odnośnie usprawnienia tego. Dodatkowo, powiedz na której najbardziej nam powinno zależeć i jak ją promować

[attachment: Zrzut ekranu 2026092 o 13.46.22.png]

## Assistant

_[Claude used mcp__memory__memory_list]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

Miłosz, dobra wiadomość: design bramki jest ładny. Zła: copy na tych kartach przeciekło z makiety LDEK i w kilku miejscach po prostu kłamie. Lecimy po kolei, a pełny audyt z gotowym copy per stan wrzuciłem do projektu jako `claude/BRAMKA-COPY-AUDYT.md`.

## Co jest źle (błędy, nie kwestie gustu)

**„Dostęp opłacony — ważny do egzaminu."** To zdanie jest na wszystkich czterech kartach i jest fałszywe na trzy sposoby. KNNP płatny to 45 dni od zakupu, nie „do egzaminu" (pierwszak ma egzamin za pięć lat). Na Rok 2 nikt nic nie opłacił, a `free_test` w ogóle nie wygasa. Poprawka: na płatnych „Dostęp aktywny do 17 października 2026" (konkretna data z `getEntitlementExpiresAt`, która przy okazji pracuje jako przypominajka o przedłużeniu), na darmowym „Dostęp bezpłatny — aktywny".

**Includes są wymienne.** „Sesje adaptacyjne i powtórki", „Śledzenie postępów na bieżąco", „Przygotowanie do kolejnego roku" — to pasuje do każdej karty, do każdego konkurenta i do niczego konkretnego. Student patrzy na kartę i chce odpowiedzi na jedno pytanie: *czy jest tu moja anatomia i ile tego jest?* Reguła na trzy bullety: pierwszy to liczba z bazy, drugi to nazwy przedmiotów (najbardziej bolesny pierwszy), trzeci to jeden wyróżnik silnika. Na przykład Rok 1 stoma: „5 000+ pytań z 5 przedmiotów · Anatomia, histologia, biofizyka, angielski · Wyjaśnienie przy każdym pytaniu". Rok 3 uczciwie: „2 600+ pytań: farmakologia i choroby zakaźne", bo tyle tam jest, a nie „przedmioty 3. roku". Rok 2 też uczciwie po nazwach, bo biochemii tam nie ma (0 aktywnych), a „przedmioty 2. roku" obiecuje, że jest. Do tego „sesje adaptacyjne" nie istnieją w apce — tam jest „Inteligentna sesja". Jedna nazwa wszędzie.

**„Darmowy rok testowy".** Słowo „testowy" mówi studentowi trzy rzeczy naraz: gorsza jakość, beta, zaraz się skończy. Strona publiczna mówi „otwarty za darmo" — bramka ma mówić to samo. Jeśli darmowość ma być czasowa, napisz to wprost („w roku akademickim 2026/27") — uczciwa presja działa lepiej niż mglisty przymiotnik. Chip „Testowy" → „Za darmo".

**Lede nie wie, kto na niego patrzy.** Osobie, która już zapłaciła, ekran dalej tłumaczy model płatności. Lede musi zależeć od entitlements: nowy user dostaje „Rok 2 jest otwarty za darmo, resztę odblokowujesz jedną płatnością na 45 dni", user z dostępem dostaje „Masz aktywny dostęp: Stomatologia · Rok 1 (do 17 października)".

**Brakuje stanu `expired`.** Po 45 dniach karta wraca do `locked` i wygląda jak dla kogoś z ulicy. A to najlepszy moment sprzedażowy na całej platformie: człowiek ma streak, XP, postęp i strach, że to zniknie. Copy na ten stan: „Wygasł 17 października · postęp zachowany" + CTA „Przedłuż o 45 dni". I jedno zdanie w pasku zaufania, którego teraz nie ma nigdzie: „Po wygaśnięciu dostępu postęp i powtórki zostają na koncie". To zdanie rozbraja najczęstszą obiekcję przed zakupem czegoś na 45 dni.

Drobiazgi: „LEKARSKI" → „KIERUNEK LEKARSKI" (spójność ze stroną), CTA na karcie trial to nie „Przejdź do pulpitu" tylko „Zacznij za darmo", a flaga „Twój rok" siedzi na Rok 1 — sprawdź `profiles.current_year` na koncie, na którym robiłeś zrzut. I dwa konkurujące akcenty: złota ramka na Rok 1 kontra lede zachwalające Rok 2 — oko nie wie, gdzie iść. Ramka zawsze na roku użytkownika, darmowy rocznik dostaje tylko chip.

## Na której karcie ma nam zależeć

**Stomatologia · Rok 1**, i to nie jest bliski wynik. Cztery powody w łańcuchu przyczynowym: rok akademicki startuje 1 października, pierwsze wejściówki z osteologii i histologii są w 3.–4. tygodniu października, więc okno sprzedażowe to mniej więcej 15.09–25.10 (czyli zaczyna się za dwa tygodnie). Strach pierwszaka jest największy i najbardziej płatny, a Rok 1 ma największy bank per rocznik (~5 000 pytań) z przedmiotami, które bolą najbardziej. Do tego LTV: klient z roku 1 zostaje na rok 2 za darmo (retencja bez kosztu), kupuje rok 3, a w 2031 zdaje LDEK — jeden użytkownik to pięć lat lejka, podczas gdy Rok 3 daje dwa, a LDEW zero. I efekt stada: rok kupuje razem, ~10 uczelni ze stomą, każda z grupą FB rocznika, jeden starosta to 100 leadów.

Równolegle **szybkie pieniądze z Roku 3**: jeśli ludzie, którzy w 2025/26 siedzieli na darmowym roku 2, idą teraz na rok 3, to są najcieplejsze leady, jakie masz — konto, streak, postęp, nawyk. Bullet „Powtórki z roku 2 zostają na Twoim koncie" plus jeden mail „Twój rocznik przeszedł na rok 3, farmakologia czeka" to konwersja istniejącej bazy przy zerowym koszcie pozyskania.

**Lekarski Rok 1** traktowałbym jako opcję z prawie zerowym kosztem: treść w 90% wspólna, roczniki lekarskie ~8× większe od stomy, ale marka to LDEK — nie robić z tego bohatera, tylko przetestować na jednej–dwóch uczelniach z osobnym kodem.

## Jak promować Rok 1

Najważniejsza rzecz jest produktowa, nie marketingowa: **darmowy Rok 2 nie jest trialem dla pierwszaka**. Fizjologia mówi mu tyle, co menu po chińsku. Jedyny trial, który konwertuje pierwszaka, to kawałek jego własnego świata — jeden temat roku 1 otwarty za darmo, np. osteologia czaszki, ~100 pytań, pod hasłem „Wejściówka z osteologii — sprawdź się". To wymaga entitlementu na temat zamiast na rok, ale to jest dźwignia numer jeden.

Dalej, lean, bo jesteś jedną osobą: wejście przez starostów i grupy „Stomatologia 2026 [miasto]" z kodem rocznika per uczelnia (SUM26, WUM26 — mierzysz konwersję i dajesz rabat „kup z rokiem"; starosta lub PTSS dostaje dostęp za post). Jeden format contentu codziennie przez pięć tygodni: „Pytanie dnia z anatomii" — screenshot z apki, wyjaśnienie w komentarzu, zero produkcji, a pokazuje wyjaśnienia, czyli Twój drugi filar przekazu. Kotwica ceny w kalendarzu, nie w kawie: „45 dni — dokładnie do pierwszych kolokwiów". I dowód zamiast opinii: liczby z sesji letniej (4 mln odpowiedzi, trafność z ~55% do 80%+) w pasku zaufania i na /studia — po zweryfikowaniu ich w bazie, bo idą na stronę publiczną.

Jedna rzecz poza copy, którą warto przemyśleć: SKU 45 dni na rocznik trwający dziewięć miesięcy oznacza pięć–sześć zakupów w roku, a każdy zakup to moment, w którym student może nie wrócić. Wariant „semestr — do końca sesji zimowej" obok 45 dni sam się broni w copy i tnie churn. Chętnie rozpiszę, jeśli chcesz w to wejść.
