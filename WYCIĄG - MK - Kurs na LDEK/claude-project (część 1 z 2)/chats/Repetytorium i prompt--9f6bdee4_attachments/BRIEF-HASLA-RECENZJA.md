# Zlecenie: niezależna recenzja haseł anatomii – grupa {GRUPA}

Nie pisałeś tych haseł. Sprawdzasz je i **poprawiasz na miejscu** (Edit), a potem oddajesz raport. Pracujesz wyłącznie na plikach haseł z grupy `{GRUPA}` (lista id w `/home/claude/f4/grupy/{GRUPA}.json`), w folderze `/home/claude/kursnaldek/content/anatomia/hasla/{TEMAT}/`. Cudzych plików nie ruszasz.

## Źródła
- Rozdział podręcznika (`rozdzial_plik` w pliku grupy) – baza; przeszedł recenzję.
- `/home/claude/hasla/repetytorium.txt`, `/home/claude/hasla/boch_t1.txt` … `boch_t5.txt` (litery bywają rozstrzelone – szukaj po fragmentach słów).
- Reguły: `/home/claude/f4/BRIEF-HASLA-PISANIE.md` (sekcje „Decyzje Miłosza” i „Budowa”) – obowiązują w całości.

## Co sprawdzasz w każdym haśle
1. **Każde twierdzenie** części publicznej (przed „## Uwagi redakcyjne”) ma oparcie w rozdziale albo w Repetytorium/Bochenku. Twierdzenie bez oparcia → usuń albo przepisz do brzmienia źródła. Twierdzenie mocniejsze niż źródło (zgubione „zwykle”, „przeważnie”, „często”) → przywróć zastrzeżenie. Błąd → popraw.
2. Hasło pozwala odpowiedzieć na **każde** pytanie z `pytania` (treść i klucz `k` w pliku grupy). Jeśli klucz przeczy rozdziałowi/książkom – zostaw wersję źródeł, odnotuj w uwagach redakcyjnych i w raporcie.
3. Analogia jest, nie wnosi nowych faktów. ZAPAMIĘTAJ bez tytułu, 1–3 zdania.
4. Aliasy: żaden nie nazywa innego pojęcia ani nie koliduje z innym hasłem anatomii (sprawdź `grep -rh "^aliasy" /home/claude/kursnaldek/content/anatomia/hasla`).
5. Styl i zakazy z briefu pisania (słowa zakazane, myślniki-wtrącenia, numery stron, głos autora, „pytanie/klucz/egzamin”, zdania > 25 słów).
6. Karty: treść zgodna z hasłem, `kluczowe` trafiają w tył i nie w przód, ID tylko z `karty_id` hasła, `czestosc` = B tylko przy `B: true`.
7. Frontmatter: `status: szkic` zostaje (zatwierdza prowadzący), `strony: ""`, `poza_podrecznikiem: false`, relacje `roznicuj` z listy obecne.

## Bramka
`cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject anatomia 2>&1 | grep -E "<id haseł i kart grupy>"` – zero błędów dla Twoich plików.

## Raport (po polsku, krótko)
- dla każdego hasła: OK / poprawione (co, jednym zdaniem);
- liczba poprawek merytorycznych (błąd / niepotwierdzone / za mocne);
- pytania z kluczem sprzecznym ze źródłami albo bez pewnej odpowiedzi w haśle (id + jedno zdanie);
- ocena grupy 1–10.
