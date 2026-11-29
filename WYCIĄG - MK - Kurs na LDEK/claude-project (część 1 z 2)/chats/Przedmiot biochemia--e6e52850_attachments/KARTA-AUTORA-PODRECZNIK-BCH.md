# Karta autora rozdziału podręcznika: Biochemia (kursnaldek.pl)

Piszesz JEDEN rozdział podręcznika biochemii dla studentów stomatologii i lekarskiego (2. rok). Wzorzec, który ma już produkcję i przeszedł wszystkie bramki: `content/biochemia/podrecznik/BCH-08.md` (cykl Krebsa). Przeczytaj go W CAŁOŚCI, zanim zaczniesz, i trzymaj się jego budowy, gęstości i tonu.

Repo: `/home/claude/kursnaldek` (Next.js, NIE commitujesz, NIE pushujesz, NIE ruszasz bazy danych ani kodu aplikacji).

## 1. Co czytasz przed pisaniem
1. `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`: składnia (frontmatter, `:::esencja`, `::::sekcja{#kotwica waga=1..3 strony="…"}`, `[!ZAPAMIETAJ]`, `[!LANCUCH]`, `[!PULAPKA]`, `[!ANALOGIA]`, `[!POZA]`, `:::wytlumacz`, `:::poglebienie`, `:::lekarski`, `::pytanie{id rola}`, `::rycina{id}`, `::schemat{…}`, tabele, `$$\ce{…}$$`).
2. `content/biochemia/podrecznik/BCH-08.md`: wzorzec.
3. Zakres tematu: `/home/claude/bch/podrecznik/rozpiska-stoma.txt` (sylabus stomatologii) i `/home/claude/bch/podrecznik/rozpiska-lek-zima.txt` (sylabus lekarskiego, semestr zimowy). Wypisz sobie punkty, które dotyczą Twojego tematu; rozdział ma pokryć KAŻDY z nich.
4. Pytania tematu: `/home/claude/bch/podrecznik/pytania/BCH-XX.json` (id, treść, opcje, klucz, takeaway). Rozdział musi dawać wiedzę, z której da się odpowiedzieć na te pytania (bramka solvera ≥ 0,85: niezależny model odpowiada na wplecione pytania WYŁĄCZNIE z tekstu rozdziału). Klucze katedry są obowiązujące: tekst nie może im przeczyć.

## 2. Źródła i cytowanie stron
- Wiodący: Lippincott (wyd. polskie), pliki `/home/claude/bch/zrodla/lipNN_*.txt` (znaczniki `[s.N]` = strony druku).
- Uzupełniający: Bańkowski, `/home/claude/bch/zrodla/ban_Bankowski_Biochemia.txt` (znaczniki `[s.N]` = strony druku; PDF = druk + 14).
- Wyszukiwarka: `python3 /home/claude/bch/podrecznik/szukaj.py "<regex>" [szerokość] [limit]`.
- Harper (ang.) tylko z wiedzy ogólnej, gdy PL źródła milczą; bez numeru strony.
- Każdy akapit z faktami kończy się odnośnikiem `(s. N)` do strony, z której fakt pochodzi. Frontmatter `zrodlo:` wymienia rozdziały i zakres stron obu książek, `strony:` zakres łączny (patrz BCH-08).
- Piszesz WŁASNYMI słowami. Zero przepisywania zdań z książek (dopuszczalny pojedynczy termin lub krótka fraza).

## 3. Konwencje merytoryczne (obowiązkowe)
- Bilans ATP: wartości katedry/Lippincotta (NADH = 3 ATP, FADH₂ = 2 ATP), plus jedno zdanie `[!POZA]` o współczesnych wartościach (ok. 2,5 i 1,5), jak w BCH-08.
- Nazewnictwo polskie jak w Lippincotcie PL; skróty rozwijasz przy pierwszym użyciu.
- Gdy Lippincott i Bańkowski się różnią, pisz wersję zgodną z kluczami pytań i zaznacz różnicę w `[!PULAPKA]` lub `[!POZA]`.
- Fakty spoza źródeł PL oznacz w raporcie końcowym (lista „wiedza ogólna”).

## 4. Dwa kierunki
- Temat ma w bazie `tracks` (podaje go zlecenie). `null` = oba kierunki, `['stomatologia']` = tylko stoma.
- Treść wspólna: wszystko, czego wymaga rozpiska stomatologii.
- `:::lekarski` (blok widoczny tylko na lekarskim): to, czego WYMAGA rozpiska lekarska ponad stomatologię, zwłaszcza punkty oznaczone „(wzory)”: równania reakcji `$$\ce{…}$$` i wzory strukturalne. Dla tematów tylko‑stoma NIE dodajesz `:::lekarski`.
- Równania: jedno równanie na blok `$$`, krótkie (do ok. 70 znaków widocznego tekstu); dłuższe dziel na etapy, inaczej wyjeżdżają poza kolumnę.

## 5. Ryciny i schematy (opcjonalne, ale mile widziane)
- Wzory strukturalne: listę `[[slug, nazwa, SMILES], …]` zapisz do pliku i uruchom
  `python3 /home/claude/bch/podrecznik/wzory_gen.py content/ryciny/biochemia bch-XX <plik.json>` (z katalogu repo). Powstaje `bch-XX-wzor-<slug>.svg/.json`; w tekście `::rycina{id="bch-XX-wzor-<slug>"}`. Sprawdź SMILES (ładunki, stereochemia L‑aminokwasów/D‑cukrów).
- Schemat szlaku (`::schemat`): wzoruj się na `content/biochemia/wyklad/BCH8/` (deck.json + partA.mjs, typ slajdu np. `cykl`, `flow`, `steps`; dostępne typy sprawdź w `features/shared/schematy/`), potem `npm run podrecznik:schematy` i odwołanie `::schemat{wyklad="BCHn" czesc="A" blok="<id z content/_schematy/BCHn.json>"}`. Max 1–2 schematy na rozdział. Jeśli typ nie pasuje do treści, zrezygnuj ze schematu; NIE zmieniaj kodu silnika.

## 6. Pytania w rozdziale
- Tylko id z `pytania/BCH-XX.json`. 2 × `rola="pretest"` po esencji, 1–2 × `rola="sekcja"` na końcu sekcji, 3–5 × `rola="zamykajacy"` na końcu. Każde id najwyżej raz. Łącznie ok. 12–18 pytań (przy dużym banku wybierz reprezentatywne dla wszystkich sekcji).
- Tekst nie zdradza kluczy wprost („odpowiedź C”), ale musi zawierać fakty, które pozwalają odpowiedzieć.

## 7. Styl (czytelnik ma ADHD, uczy się do egzaminu)
- Krótkie akapity (2–4 zdania), forma „Ty”, fachowe terminy, łańcuchy przyczynowo‑skutkowe (`[!LANCUCH]` z 4–6 krokami), tabele porównawcze, pułapki egzaminacyjne z pytań.
- Każda sekcja zaczyna się `[!ZAPAMIETAJ]` (1–2 zdania sedna).
- Zakazane: lanie wody, frazesy w stylu AI („warto zauważyć”, „kluczowy”, „odgrywa istotną rolę”, „fascynujący”), wykrzykniki, emotki, pytania retoryczne na start akapitu.
- Długość: 3000–6000 słów zależnie od zakresu (BCH-08 ≈ 4000).

## 8. Frontmatter
Jak w BCH-08: `id: bch-bch-XX`, `temat: BCH-XX`, `przedmiot: biochemia`, `tytul`, `slug` (kebab-case, bez polskich znaków), `podtytul`, `wersja: 1.0.0`, `status: draft`, `recenzja: auto`, `recenzent: null`, `zrodlo`, `strony`, `source_hash` (sha256 tekstu źródeł jak w BCH-08: jeśli nie wiesz, jak go liczy kompilator, zajrzyj do `scripts/podrecznik/lib/chapter/` lub wpisz `null` i zgłoś), `tagi` (2–4), `przekierowania: []`.

## 9. Bramka przed oddaniem
Z katalogu repo: `npx tsx /home/claude/bch/podrecznik/check-offline.ts BCH-XX` → wymagane **0 błędów** (ostrzeżenia wypisz w raporcie z uzasadnieniem). Dodatkowo sam przeczytaj rozdział raz od początku do końca pod kątem: zgodności z kluczami pytań, pokrycia rozpiski, stylu.

## 10. Raport końcowy (krótki, po polsku)
- Plik(i), liczba słów, sekcje, liczba i role pytań.
- Pokrycie rozpiski: punkt → sekcja (tabela), braki.
- Lista „wiedza ogólna” (fakty bez strony PL).
- Rozbieżności Lippincott/Bańkowski/klucze pytań, które zauważyłeś (również podejrzane klucze pytań: id + uzasadnienie).
- Wynik bramki check-offline.
