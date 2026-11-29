# Kontrola kompletności „must-know” — zadanie agenta

Miłosz chce, żeby każdy prowadzący mógł z samych slajdów i notatek wytłumaczyć podstawowe pojęcia przedmiotu: co to jest MIH, czym są kompleksy Socransky'ego (z ładną ryciną), co to jest API, CPITN, klasy Blacka, Kennedy'ego, Angle'a itd. Twoje zadanie: sprawdzić gotowe wykłady swojego przedmiotu pod tym kątem i uzupełnić braki. Pracujesz samodzielnie, bez pytań.

Przeczytaj najpierw: `/home/claude/src/INSTRUKCJA.md` (§2, §4–§11, §14, §17), `/home/claude/kit_v2/SCHEMA.md`, `README.md`, `SPEC.md` i `REDAKCJA.md` swojego przedmiotu (`/home/claude/work/<PRZEDMIOT>/`), raporty redakcji wykładów (`RAPORT_*.md`) i audyt źródeł (`AUDYT_ZRODEL.md`). Wzór wzorcowo wyczerpującego tematu: CPITN w `/home/claude/work/PERIO/PE1/partAC.mjs` (slajdy „Wskaźnik CPITN w czterech krokach” → zęby wskaźnikowe → kody na schemacie sondy → tabela kodów i TN → ograniczenia → przypadek + omówienie).

## 1. Lista must-know

Ułóż listę **30–45 pozycji** dla swojego zakresu (wykłady z Twojego zlecenia): pojęcia, definicje, klasyfikacje, wskaźniki, skale, eponimy, mechanizmy, procedury krok po kroku, leki z dawkami — wszystko, co student i prowadzący muszą umieć wyjaśnić „od zera”. Źródła listy:
- podręcznik bazowy (rozdziały Twoich wykładów, śródtytuły, tabele, ryciny klasyczne),
- baza pytań (Supabase, `project_id: unfcpipxraiyacyzqanh`, tylko SELECT; tematy w SPEC przedmiotu): najczęściej pytane pojęcia (`repeat_count` desc, powtarzające się terminy w `text`),
- kanon przedmiotu (to, co jest w każdym podręczniku i na każdym egzaminie).
Zapisz listę do `KOMPLETNOSC_<zakres>.md` w katalogu przedmiotu.

## 2. Sprawdzenie każdej pozycji

Szukaj w `part*.mjs` wykładów (tytuły, punkty, tabele, notatki). Dla każdej pozycji oceń:
- **jest?** — czy w ogóle występuje;
- **zdefiniowana?** — czy jest slajd (albo wyraźna część slajdu), z którego wynika „co to jest”, a nie tylko wzmianka czy skrót;
- **kompletna?** — wszystkie elementy (wszystkie klasy/kody/stopnie, kryteria, sposób liczenia wskaźnika i interpretacja wyniku, wskazania i przeciwwskazania, dawki);
- **poprawna?** — zgodna z podręcznikiem i aktualną wiedzą (audyt źródeł);
- **z ryciną?** — jeśli pojęcie ma kształt albo klasyczny schemat (np. piramida/kompleksy Socransky'ego, klasy Blacka, klasy Kennedy'ego, klasy Angle'a, stopnie furkacji, MIH — obraz kliniczny i skala nasilenia, typy ubytków kostnych, wykwity), czy jest dobra rycina albo schemat.

## 3. Uzupełnienie

- Braki uzupełniasz w `part*.mjs` właściwego bloku (tam, gdzie temat pasuje w toku wykładu): nowy slajd albo rozbudowa istniejącego. Styl jak reszta wykładu: tytuł-teza, typ dobrany do treści, notatka 80–200 słów do powiedzenia + `ref` (podręcznik, rozdział, strona), pigułki wg §11 („Rozszerzenie”, gdy treści nie ma w podręczniku — limit 5 na wykład poza aneksem; „Aktualizacja” ze źródłem z URL i datą).
- Ryciny: własny SVG w palecie kitu (zasady SVG w SPEC przedmiotu; render `rsvg-convert -w 2000`, obejrzyj PNG), schemat natywny kitu, rycina z podręcznika albo z literatury EN — tylko obrazy osadzone; **ryciny wektorowe wolno wyciąć z renderu strony w 300 dpi** (sam rysunek, bez podpisu, stopki, marginesu ze znakiem wodnym); zdjęcia twarzy jak w książce. Klasyczne schematy rób ładnie i czytelnie w projekcji (np. kompleksy Socransky'ego jako kolorowa piramida w kolorach kompleksów z gatunkami — własny SVG; kolory kompleksów są wyjątkiem od palety kitu, bo niosą znaczenie).
- Nie dubluj: jeśli pojęcie jest wyczerpująco opisane w innym wykładzie kursu, wystarczy odsyłacz w notatce (sprawdź `grep -ril` w `/home/claude/work/*/*/part*.mjs`).
- Złote kropki: nowe slajdy z faktami często pytanymi dostają kropki zgodnie z §9 (max 2 na slajd); udział w wykładzie ok. 25–30%.
- Prefiks nowych assetów: `k_`. Nie zmieniasz kitu, `deck.json` (poza `scope`, jeśli trzeba), cudzych przedmiotów.

## 4. Kontrola i raport

- Każdy zmieniony wykład: `node /home/claude/kit_v2/build.mjs --deck` → 0 WARN; `bash /home/claude/kit_v2/render.sh "out/<plik>.pptx"` → obejrzyj (Read) każdy arkusz ze zmienionymi slajdami; grep §17 (`egzamin|LDEW|na teście|baz[ayi] pyta|audyt|kluczow|kompleksow|holistyczn|zenit|konkur|ualberta|telegram|linktr|Kowalski|Owsiak`) → 0; `pdffonts` → Hanken Grotesk.
- `KOMPLETNOSC_<zakres>.md`: tabela pozycja | wykład/slajd | stan przed (brak / wzmianka / niepełne / błąd / OK) | działanie | stan po. Na końcu liczby.
- Ostatnia wiadomość do koordynatora: 5–8 linijek (ile pozycji, ile uzupełniono, nowe slajdy, ryciny, problemy).

## 5. Jak ma to wyglądać (słowa Miłosza)

„Ktoś czytając tę prezentację te rzeczy ogólne też musi znać, mieć rozpisane ładnie — akademicko, ale w stylu jak krowie na rowie — do tego najlepiej schemacik, obrazek, cokolwiek.”

Czyli dla każdego pojęcia podstawowego:
- **Definicja wprost** na slajdzie, pierwszym zdaniem: „MIH to …”, „API to …” — językiem fachowym, ale tak, żeby zrozumiał ktoś, kto słyszy to pierwszy raz (krótkie zdania, jedno pojęcie naraz, bez skrótów nierozwiniętych).
- **Po co / skąd się bierze** (mechanizm, przyczyna → skutek) i **jak to rozpoznać / policzyć / zastosować** (kroki, kryteria, interpretacja wyniku, przykład liczbowy przy wskaźnikach).
- **Obraz**: schemat, rycina, zdjęcie albo własny SVG — prawie zawsze; tekst bez obrazu tylko, gdy pojęcie nie ma żadnej formy wizualnej.
- Notatka prelegenta prowadzi przez to tak, jakby tłumaczyć studentowi przy fotelu: najpierw prosto, potem precyzyjnie.
- Pojęcie wspomniane w wykładzie „w biegu” (bez wyjaśnienia), a należące do kanonu — dostaje własny slajd albo wyraźny fragment slajdu z definicją.

## 6. ZAOSTRZENIE (Miłosz, 02:38) — „żeby Polacy mogli zrozumieć”

Pozycja jest OK dopiero wtedy, gdy **na slajdzie** (nie w notatce!) jest otwarcie tematu w trzech krokach:
1. **Co to jest** — jedno zdanie definicji prostym, polskim językiem, bez żargonu bez wyjaśnienia (np. „Pemfigoid to choroba autoimmunologiczna, w której przeciwciała niszczą »kotwice« łączące nabłonek z tkanką łączną — nabłonek odkleja się w całości i powstaje gruby, napięty pęcherz”).
2. **Jak to działa** — mechanizm jako łańcuch przyczyna → skutek (typ `lancuch`/`schemat`), z prostą analogią, jeśli pomaga.
3. **Jak to wygląda** — zdjęcie, rycina albo własny schemat.
Dopiero potem slajdy ze szczegółami (epidemiologia, klasyfikacje, leczenie). Jeśli temat zaczyna się od szczegółów („dotyczy ludzi starszych”, „skóra i jama ustna”), a definicja jest tylko w notatce — to **brak**: dodaj slajd otwierający (typ `definicja` z ryciną, `kolumny2` „co to jest / jak powstaje”, albo `lancuch` z definicją w tytule) przed szczegółami.
Dotyczy każdej jednostki chorobowej i każdego kluczowego pojęcia na Twojej liście, także tych, które oceniłeś już jako OK — przejrzyj je ponownie pod tym kątem.
