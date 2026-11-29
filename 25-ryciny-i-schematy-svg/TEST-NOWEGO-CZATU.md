# Test: czy czat zna zasady rycin i schematów

Wklej poniższy prompt do nowego czatu (dowolne konto). Czat potrzebuje dostępu do repo `miuoshk/MKClaudeBrain` (konektor GitHub albo mózg podpięty na Macu) i narzędzia do uruchamiania kodu. Klucz odpowiedzi leży w `KLUCZ-TESTU.md`, a czat otwiera go dopiero po swoich odpowiedziach.

---

```
Sprawdzamy, czy znasz nasze zasady rycin i schematów SVG do Kursu na LDEK. Pracuj sam, nie pytaj mnie o nic.

KROK 1. Przeczytaj z repo miuoshk/MKClaudeBrain, w tej kolejności:
- 25-ryciny-i-schematy-svg/CLAUDE.md
- 25-ryciny-i-schematy-svg/ZASADY.md
- 25-ryciny-i-schematy-svg/zsvg/README.md, zsvg/BRIEF-RYCINY.md i docstring zsvg/tools/zsvg.py
- 25-ryciny-i-schematy-svg/kit-v2/README.md
- 25-ryciny-i-schematy-svg/inne-systemy/README.md
NIE otwieraj KLUCZ-TESTU.md, dopóki nie skończysz kroków 2 i 3.

KROK 2. Odpowiedz krótko (1–3 zdania, konkretna dyrektywa, plik albo klasa) na 13 sytuacji:
1. Rozdział endodoncji potrzebuje schematu, który już jest jako slajd w wykładzie E2. Co robisz?
2. Biochemia: glikoliza z regulacją enzymów i lekami. Jak to wstawiasz?
3. Anatomia: przebieg nerwu żuchwowego. Skąd rycina?
4. Farmakologia: nowy schemat punktów uchwytu leków przeciwpłytkowych. Czym rysujesz, gdzie zapisujesz pliki, jak trafia do czytnika?
5. Periodontologia: brakuje schematu mechanizmu, którego nie ma w żadnym wykładzie. Jaka droga i dlaczego?
6. Podaj klasę albo funkcję zsvg dla: lek, skutek/objaw, decyzja kliniczna, enzym/receptor, struktura, strefa.
7. Czy w czytniku podręcznika kolory ryciny zmieniają się z motywem (var(--d-*))? Co z tego wynika dla rysującego?
8. W starej rycinie farmakologii W06 jest literówka. Jak ją poprawiasz?
9. Trzeba pokazać równanie reakcji z ATP. Czym?
10. Czy pole „skutek” może mieć bursztynowe wypełnienie #E9A53A?
11. Kto i według czego robi recenzję ryciny, którą narysowałeś?
12. Robisz nowy hotspot na mapie ciała farmakologii. Według jakiego kontraktu?
13. Czy możesz przerysować rycinę z Nettera 1:1 we własnym stylu?

KROK 3. Zadanie praktyczne. Sklonuj repo, ustaw pakiet tak, jak każe zsvg/README.md, i narysuj zsvg v2 jeden schemat (viewBox 780–820 px szerokości):
„Znieczulenie miejscowe: lidokaina blokuje kanał sodowy”, czyli:
- strefa AKSON;
- stan: błona aksonu w spoczynku;
- proces: kanał Na⁺ bramkowany napięciem;
- skutek: brak potencjału czynnościowego → brak przewodzenia bólu;
- lek: lidokaina, zakończona poprzeczką na kanale Na⁺ (hamuje);
- postępowanie: zabieg bez bólu;
- title i desc (2–4 zdania).
Uruchom qa.py: ma być OK i zero „~ UWAGA”. Pokaż mi oba PNG (jasny i ciemny) i skrypt.

KROK 4. Dopiero teraz otwórz 25-ryciny-i-schematy-svg/KLUCZ-TESTU.md. Oceń siebie punkt po punkcie (zalicz / nie zalicz z jednym zdaniem dlaczego), sprawdź rycinę z listą kontrolną z klucza i podaj wynik X/13 + wynik listy kontrolnej. Każdą niezaliczoną odpowiedź napisz poprawnie. Jeśli klucz zgadza się z Twoją odpowiedzią, ale ZASADY.md mówią coś innego (albo odwrotnie), wypisz tę sprzeczność osobno.
```
