# PROMPT CURSOR — Matryca produktu (PRODUKT-MATRYCA.md)

> Cel: Cursor ma przeczesać cały kod i wygenerować **surowy, faktograficzny
> inwentarz produktu** — jedno źródło prawdy o tym, co platforma naprawdę
> robi i jakimi liczbami dysponujemy. Marketing, landing i pitch robimy
> POTEM, z tego dokumentu. Cursor nie pisze marketingu — Cursor liczy i opisuje.
>
> Wklej w Cursorze w trybie agenta (najlepiej na świeżym czacie, z dostępem
> do całego repo). Wynik: plik `PRODUKT-MATRYCA.md` w root repo.

```
Zadanie: wygeneruj plik PRODUKT-MATRYCA.md — kompletny inwentarz funkcji
i metryk tego produktu, oparty WYŁĄCZNIE na kodzie, schemacie bazy i seedach
w tym repo. To będzie surowiec dla marketingu (landing page, pitch deck),
więc obowiązuje jedna zasada nadrzędna:

ZASADA NADRZĘDNA: każde zdanie musi być weryfikowalne w kodzie. Zero
przymiotników ("intuicyjny", "zaawansowany", "najlepszy"), zero ocen, zero
domysłów. Jeśli czegoś nie możesz ustalić z repo — piszesz [DO WERYFIKACJI]
i podajesz, gdzie to sprawdzić (np. gotowe zapytanie SQL do prod DB).
Wymyślona liczba w pitchu to katastrofa; brak liczby to tylko luka.

── FORMAT KAŻDEJ FUNKCJI (karta funkcji) ───────────────────────────────────

### <Nazwa user-facing> (nazwa wewnętrzna/kodowa, jeśli inna)
- **Co to robi:** 2–3 zdania czystego opisu działania z perspektywy studenta.
- **Jak działa pod maską:** mechanika, algorytm, wzory, parametry, progi —
  konkretnie (np. wzór na mastery_score z wagami, nie "inteligentny algorytm").
- **Liczby:** wszystko policzalne, co tej funkcji dotyczy.
- **Dowód:** ścieżki plików / tabele DB, z których to wynika.
- **Status:** LIVE | ZA FLAGĄ (jaka flaga, dla kogo) | ZBUDOWANE-NIEWŁĄCZONE | WIP.
- **Czego NIE komunikować:** znane ograniczenia, edge case'y, długi.

Status potraktuj śmiertelnie poważnie: w repo są rzeczy zbudowane, ale
świadomie niewłączone (np. KNNP, feature flagi CEM). Marketing nie może
sprzedać czegoś, co nie jest na produkcji. Sprawdź faktyczne wartości flag
i list typu SOURCE_FILTER_LIVE, nie zakładaj.

── ZAKRES — PRZEJDŹ PO KOLEI, NIC NIE POMIJAJ ──────────────────────────────

1. METRYKI TWARDE (osobna sekcja na początku, tabela):
   liczba pytań ogółem i per produkt (ldek/ldew/knnp) / per przedmiot /
   per rok; liczba przedmiotów i tematów; liczba pytań z wyjaśnieniami
   (i struktura wyjaśnienia wg obowiązującego standardu); liczba stacji
   OSCE i pytań OSCE per typ; liczba rycin/zdjęć w atlasie; liczba
   egzaminów CEM; liczba osiągnięć i rang; liczba źródeł pytań (own/cem/
   uczelnia) per produkt. Licz z seedów/migracji; gdzie seedy mogą być
   nieaktualne względem prod — dopisz gotowy SELECT do uruchomienia na
   prod i tag [DO WERYFIKACJI].

2. SILNIK NAUKI: ANTARES (pełna logika doboru pytań — kolejność, priorytety,
   wagi); FSRS / spaced repetition (biblioteka, wersja, jak liczony
   next_review, co się dzieje przy dobrej/złej odpowiedzi); tryby sesji
   (inteligentna / klasyczna / katalog / powtórki / retry błędnych — czym
   się różnią TECHNICZNIE); mastery_score i weakness_rank (wzory, wagi);
   exam_readiness_score (skala, verdicty, rekomendacja dzienna).

3. MODUŁY: KNNP (zakres, status!); OSCE (symulacja dnia egzaminu, typy
   pytań: MCQ / ordering / hotspoty na zdjęciach / conversion drill,
   timery, progi zdawalności, zapis wyników per stacja); katalog pytań;
   filtr źródła pytań i egzaminy CEM (całe arkusze na czas — dla których
   produktów).

4. GAMIFIKACJA: zasady XP (dokładne wartości i bonusy), streak (definicja
   utrzymania), rangi (pełna lista + progi XP), osiągnięcia (ile, kategorie,
   xp_reward), leaderboard (okresy, zakres).

5. STATYSTYKI I POSTĘP: co dokładnie widzi student (każdy wykres/widget
   z nazwy), historia sesji, słabe tematy, podsumowanie po sesji.

6. TREŚĆ I JAKOŚĆ: standard wyjaśnień (struktura), skąd pochodzą pytania,
   proces oznaczania błędów przez userów (admin/bledy), wersjonowanie treści.

7. PLATFORMA I UX: onboarding, ustawienia (data egzaminu, powiadomienia,
   default_question_source), tryb testowy/demo, multi-produkt (ldek/ldew/
   knnp — jak użytkownik się przełącza), responsywność/mobile (co faktycznie
   jest, np. usePinchZoom), wyszukiwarka (Ctrl+K — co przeszukuje).

8. MODEL BIZNESOWY W KODZIE: Stripe (płatność jednorazowa — co dokładnie
   odblokowuje, per co jest granulacja: produkt/rok/kierunek), rok testowy
   (co jest darmowe), webhooki/entitlements.

9. FUNDAMENTY (krótko, po jednym akapicie — do pitchu B2B/wiarygodności):
   stack (wersje), RLS/bezpieczeństwo danych, hosting/deploy, panel admina
   (metryki, zarządzanie pytaniami/userami/błędami).

── NA KOŃCU DOKUMENTU ──────────────────────────────────────────────────────

A. "LICZBY DO PITCHA" — top 10–15 najmocniejszych metryk jedną linią każda,
   tylko te w statusie LIVE i zweryfikowane w repo.
B. "CZERWONA LISTA" — wszystko, czego marketingowi komunikować NIE WOLNO
   (WIP, za flagą, zbudowane-niewłączone, znane ograniczenia).
C. "PYTANIA DO PROD DB" — zebrane w jednym miejscu wszystkie [DO WERYFIKACJI]
   z gotowymi SQL-ami.

── CZEGO NIE ROBIĆ ─────────────────────────────────────────────────────────

- Nie pisz językiem korzyści ani sloganów — to zrobimy osobno, poza Cursorem.
- Nie streszczaj ARCHITECTURE.md — masz czytać KOD, architektura to tylko mapa.
- Nie pomijaj funkcji "oczywistych" (logowanie, reset hasła, dark mode itp.) —
  inwentarz ma być kompletny; nudne rzeczy też wchodzą, po jednej linii.
- Nie zmieniaj żadnego pliku poza utworzeniem PRODUKT-MATRYCA.md.

Sanity check przed oddaniem: wybierz losowo 5 swoich twierdzeń i zweryfikuj
je ponownie w kodzie. Jeśli którekolwiek nie ma pokrycia — popraw cały
dokument pod tym kątem, nie tylko te 5.
```

---

## Jak tego użyć dalej (flow)

1. Cursor generuje `PRODUKT-MATRYCA.md` → przeklej do projektu „Kurs na LDEK"
   (albo wrzuć mi do czatu).
2. Ty robisz przegląd sekcji A i B (liczby do pitcha / czerwona lista) —
   5 minut, decydujesz co zostaje.
3. Z matrycy robimy osobno: copy na landing (przetłumaczenie mechaniki na
   korzyści), pitch deck, FAQ, teksty do bramki płatności. Matryca zostaje
   jako źródło prawdy — przy każdej nowej funkcji dopisujesz kartę funkcji,
   zamiast pisać marketing od zera.

Uwaga praktyczna: jeśli Cursor zgubi się w dużym repo, podziel prompt na dwa
przebiegi — najpierw sekcje 1–5, potem 6–9 + końcówka — i sklej wynik.
