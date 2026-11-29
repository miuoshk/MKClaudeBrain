## KROK 11 — poprawki po recenzji zewnętrznej (2026-09-07)

```
Zadanie: siedem poprawek z recenzji UFO. Jeden PR na UI (1–5), osobny
mały PR na SQL (6–7). Zero zmian w kontrakcie bloków, FSRS i wariantach.

1. Komunikat przy hypercorrection jest NIEPRAWDZIWY: w confidenceToRating
   błędna odpowiedź daje Again niezależnie od pewności, więc „to pytanie
   wróci szybciej" niczego nie odzwierciedla. Zamień na: „Błąd przy
   wysokiej pewności — to pytanie wróci wkrótce." (messages/pl.json, ten
   sam klucz). Zasada ogólna: żaden tekst o powtórce nie obiecuje
   czegoś, czego harmonogram nie robi.
2. Korekta wybranego błędu wyżej: po błędnej odpowiedzi box „Twój wybór"
   (litera + tekst opcji + powód z distractors[selected]) renderuje się
   BEZPOŚREDNIO pod Zasadą, przed mechanizmem — we wszystkich trzech
   wariantach. Kolejność: werdykt → Zasada → Twój wybór → Mechanizm →
   Dlaczego nie pozostałe (zwinięte) → Kontrast → Pułapka. Po poprawnej
   odpowiedzi bez zmian.
3. Status opcji nie tylko kolorem: na kaflu klucza ikona ✓ + etykieta
   „Poprawna", na kaflu wybranego błędu ikona ✕ + „Twoja odpowiedź"
   (aria-label też). Kolory zostają, ikony są dodatkiem.
4. Niewybrane opcje po odpowiedzi: nie przygaszać poniżej kontrastu
   4,5:1 na tle kafla — to nadal materiał do nauki. Sprawdź realny
   kontrast (DevTools > Accessibility) i wpisz wartości w PR.
5. Mapa pytań na szerokości < 640 px zwinięta do „2 z 18" z rozwinięciem
   po tapnięciu; na tablecie/desktopie bez zmian.
6. distractor_stats_90d: dodaj kolumny n_first_attempt i
   pct_of_wrong_first — liczone tylko z pierwszej odpowiedzi danego
   użytkownika na dane pytanie (min(answered_at) per user_id,
   question_id). Powtórki po przeczytaniu wyjaśnienia zawyżają
   wybieralność dystraktorów; fabryka ma patrzeć na pierwsze próby.
   Skrypt export-distractor-stats.mjs eksportuje obie wersje.
7. Wariant „poprawnie przy niskiej pewności" (correct + nie_wiedzialem
   albo troche): w resolveVariant zwracaj 'standard', nie 'concise' —
   poprawna odpowiedź bez pewności nie jest dowodem opanowania, student
   ma zobaczyć uzasadnienie bez klikania. Test jednostkowy na tę
   tabelę: wynik × pewność → wariant.

8. Droga od wyboru do korekty: po werdykcie NIEWYBRANE i niepoprawne
   kafle zwijają się do jednej linii (litera w pigułce + tekst opcji
   obcięty z ellipsis, wysokość ~40 px, tap rozwija). Klucz i „Twój
   wybór" zostają pełne. Cel: na 390 px werdykt + Zasada + box
   wybranego widoczne bez scrollowania po zatwierdzeniu. Trzon pytania
   dalej dostępny (bez zwijania).
9. Hierarchia złota: złoto tylko dla (a) nagłówka Zasady i (b) głównej
   akcji „Dalej". Etykiety sekcji, Pułapka, temat w nagłówku, aktualne
   pytanie w mapie — tekst secondary albo wypełnienie tła, nie złoto.
   Kreska Pułapki z 7c.7 zostaje jako jedyny akcent poza (a) i (b).
10. Etykiety sekcji („Dlaczego nie pozostałe?", „Pułapka", „Twój wybór")
    zwykłym zapisem, bez letter-spacing i bez uppercase; 13–14 px,
    waga 600.
11. Akcje pomocnicze (Zgłoś błąd / Zapisz / Dyskusja) w jednym rzędzie
    ikon 20 px z tooltipem, POD „Dalej", w kolorze secondary. „Dalej"
    jest jedynym przyciskiem o stylu primary na ekranie i nigdy nie
    jest zablokowane rozwinięciem sekcji.
12. Dostępność (jeden checklist w PR, z wartościami, nie „ok"):
    - kontrast tekst/tło dla: kafel neutralny, kafel klucza, kafel
      wybranego błędu, zwinięty kafel, tekst secondary w panelu —
      każdy ≥ 4,5:1 (duży tekst ≥ 3:1);
    - obszar klikalny przycisków pewności, „Dalej", ikon pomocniczych,
      pól mapy ≥ 44×44 px (mierzone na elemencie, nie na ikonie);
    - werdykt w kontenerze aria-live="polite"; kafle jako radiogroup
      z aria-checked; sekcje zwijane jako <details> albo button
      aria-expanded;
    - po zatwierdzeniu: fokus i scroll na werdykt (scrollIntoView
      block:'start' z offsetem nagłówka), po „Dalej": fokus na trzon;
    - przy powiększeniu tekstu 130% nic nie wychodzi poza kafel,
      belka pewności nie zasłania treści.

13. Werdykty stwierdzeń (pytania zestawieniowe, konwencja v2.2):
    w markdownBlock akapit, którego tekst zaczyna się od wzorca
    /^\*\*(\d+)\) (.+?) — (prawda|fałsz)\.\*\*/ dostaje przed numerem
    ikonę ✓ (kolor sukcesu) albo ✕ (kolor błędu) i werdykt w tym
    kolorze; reszta akapitu bez zmian. Cel: pięć stwierdzeń skanuje
    się jednym spojrzeniem. Zero zmian w danych; to tymczasowe do
    czasu pola `statements` w kontrakcie (osobny krok).
14. „Dalej" = jedyny przycisk primary: wypełnienie złotem, ciemny
    tekst. „Zakończ sesję" i wszystko inne zostaje outline/secondary.
15. Sprawdź 7c.6: odstęp między akapitami mechanizmu na prodzie
    wygląda na ~24 px, spec mówi 6–8 px. Dla zestawieniowych (akapit
    = stwierdzenie) 12 px.
16. Na ostatnim pytaniu przycisk „Zakończ sesję" → „Zobacz podsumowanie",
    jeśli prowadzi do ekranu podsumowania (a prowadzi). „Zakończ sesję"
    w nagłówku (porzucenie sesji) zostaje bez zmian.

Screenshoty 390 px: błędna odpowiedź z boxem pod Zasadą i zwiniętymi
kaflami (chs-10-010), kafle z ikonami, mapa zwinięta, rząd ikon pod
„Dalej", zestawieniowe z ikonami werdyktów (chs-11-024). SQL: SELECT
z nowych kolumn dla 5 pytań z największą różnicą pct_of_wrong vs
pct_of_wrong_first. Kolejność wdrożenia: 1–2–8–13 (efekt na naukę) →
3–4–9–10–11–14–15 (czytelność) → 5 → 12 → 6–7 (osobny PR).
```

---
