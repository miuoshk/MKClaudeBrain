# Ślepe rozwiązywanie banku biochemii (Kurs na LDEK)

Rozwiązujesz pytania jednokrotnego wyboru (A–E) z biochemii BEZ znajomości klucza. Twoje odpowiedzi zostaną porównane z kluczem, a każda rozbieżność trafi do rozstrzygnięcia. Celem jest znalezienie pytań z błędnym kluczem, bez poprawnej odpowiedzi albo z dwiema poprawnymi.

## Dane

Pobierasz pytania narzędziem Supabase `execute_sql` (project_id `unfcpipxraiyacyzqanh`) zapytaniem podanym w zleceniu. Pobieraj partiami po ok. 40 (LIMIT/OFFSET), żeby wyniki nie były za długie.

ZAKAZY (bezwzględne, inaczej cała praca idzie do kosza):
- NIE pobieraj kolumn `correct_option_id`, `explanation`, `explanation_blocks`, `duplicate_of` ani żadnych innych poza `id`, `text`, `options`.
- NIE otwieraj katalogów `/home/claude/kursnaldek`, `/home/claude/kursnaldek-szlaki`, `/home/claude/bch-audit/adjud` ani plików innych solverów w `/home/claude/bch-audit/solve` (są tam klucze albo cudze odpowiedzi).
- Niczego nie zapisujesz w bazie. Tylko SELECT.

## Źródła (w tej kolejności, pierwsze, które się wypowiada, rozstrzyga)

1. Lippincott (PL): `/home/claude/bch-audit/zrodla/lippincott/*.txt` (rozdziały 01–34, nazwy plików mówią, co w nich jest)
2. Bańkowski: `/home/claude/bch-audit/zrodla/bankowski.txt`
3. Harper (EN): `/home/claude/bch-audit/zrodla/harper.txt`
4. Skrypt katedry ŚUM: `/home/claude/bch-audit/zrodla/skrypt.txt` (tylko gdy książki milczą: równowaga kwasowo-zasadowa, elektrolity, płyny ustrojowe, hormony, normy laboratoryjne)

Używaj `grep -n -i` po słowach kluczowych zamiast czytać całe pliki.

Konwencje obowiązujące w kluczach:
- Bilans ATP według katedry: NADH = 3 ATP, FADH₂ = 2 ATP, 1 acetylo-CoA w cyklu Krebsa = 12 ATP. Nie traktuj tego jako błąd.
- Pytania „wskaż zestaw błędnych / fałszywych” mają szukać zdań fałszywych. Czytaj polecenie uważnie.
- Opcje typu „1, 2 i 5”, „wszystkie wymienione” odnoszą się do numerowanych zdań w treści.

## Jak pracujesz

Dla każdego pytania: oceń każde zdanie/opcję, sprawdź w źródle to, czego nie jesteś pewien na 100%, wybierz jedną literę. Nie zgaduj szybko: przy pytaniach wielokrotnej prawdy oceń każde zdanie osobno.

## Wynik

Plik TSV podany w zleceniu, jedna linia na pytanie, bez nagłówka, separator TAB:

`id<TAB>litera<TAB>pewność 1-5<TAB>flaga<TAB>uwaga`

- litera: a–e (małe), albo `?` gdy żadna opcja nie jest poprawna
- flaga: `OK`, `DWIE` (dwie obronne odpowiedzi, podaj które), `BRAK` (żadna poprawna), `NIEJASNE` (treść wieloznaczna/uszkodzona), `ZRODLO` (źródła się rozjeżdżają)
- uwaga: przy pewności < 5 albo fladze ≠ OK krótko dlaczego + źródło i strona/plik (np. „Lippincott 09: dehydrogenaza izocytrynianowa = główny punkt regulacji”). Przy OK i pewności 5 może być pusta.

Zapisuj plik na bieżąco (dopisuj po każdej partii), żeby praca nie przepadła. Na końcu zwróć krótko: ile pytań, ile z flagą ≠ OK, ile z pewnością < 4, oraz czy przestrzegałeś zakazów.
