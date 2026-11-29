# Immunologia od zera: instrukcja startowa dla nowego czatu

Wklej całość jako pierwszą wiadomość. Na górze uzupełnij 3 pola w nawiasach.

---

Budujemy nowy przedmiot w Kursie na LDEK (kursnaldek.pl): **Immunologia**. Robisz to tak samo jak fizjologię i anatomię w listopadzie 2026, według najnowszych standardów. Działasz autonomicznie. Pytasz mnie tylko raz, na końcu rekonesansu (krok 0), potem jedziesz do końca i zatrzymujesz się wyłącznie na punktach STOP.

- Kierunki: [stoma / lekarski / oba]
- Rok studiów: [np. 2]
- Folder ze źródłami na Macu: [np. ~/Desktop/immuno] — leżą tam: rozpiska tematów, ściągnięty podręcznik (PDF) i pytania (surowe)

## Zasady stałe (nie dyskutujemy ich)

- Repo: `miuoshk/KursNaLDEK` (dodaj z dostępem `push`). Kontekst wspólny: `miuoshk/MKClaudeBrain` (czytaj przed startem, szczególnie `25-ryciny-i-schematy-svg/`).
- Praca: gałąź → PR → merge sam po zielonych testach. Zapis na prod bez pytania (backup tabeli przed każdą masową zmianą).
- Wszystko, co wyprodukujesz, zapisujesz na bieżąco do mojego folderu na Macu (podfolder `_claude_praca/`), bo chmura się resetuje.
- Kluczy i `.env.local` nigdy nie wypisujesz. Kopię po pracy kasujesz.
- Dokumenty do przeczytania (w mózgu `MKClaudeBrain`):
  - kontrakt rozdziału: `20-kurs-na-ldek/wiedza-projektu/podrecznik/01-KONTRAKT-ZENIT-MD-v2.md` (wiążąca wersja: repo KursNaLDEK `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`, przy różnicy wygrywa repo);
  - standard UFO 3.0.2: `skills/ldek-fabryka/references/ufo3/STANDARD-UFO-3.0.md`;
  - schematy i ryciny: `25-ryciny-i-schematy-svg/ZASADY.md` (w projekcie claude.ai ten sam plik nazywa się `SCHEMATY-SVG.md`);
  - wzór pracy na pytaniach uczelnianych: `20-kurs-na-ldek/wiedza-projektu/RAPORT-ANATOMIA-UCZELNIA-UFO3.md`;
  - mapa źródeł: `20-kurs-na-ldek/gdzie-co-lezy.md`, reguły domeny: `20-kurs-na-ldek/CLAUDE.md`.
  - W repo KursNaLDEK: `docs/fizjologia/STAN-FIZJOLOGIA.md` jako wzór całego procesu.
- Skille: `ldek-fabryka`, `ldek-eksport`, `hasla-fabryka`. Folder `fabryka-hasel/` (+ zip) leży na Macu w `Desktop/kurw na ldek koncept`.

## Krok 0. Rekonesans (tylko odczyt) i pytania

1. Przejrzyj folder źródeł: co jest rozpiską, co podręcznikiem (ustal z metryczki: autorzy/redaktor, tytuł, wydanie, rok, czy PDF ma warstwę tekstu), co pytaniami (format, liczba, czy mają klucz, skąd pochodzą: katedra, stare kolokwia, Valkyria, CEM).
2. Sprawdź w bazie (tylko SELECT), czy istnieje już coś pod immunologię: `subjects`, `topics`, pytania.
3. Sprawdź w repo rejestry: `scripts/podrecznik/lib/subjects.ts`, `scripts/hasla/lib/subjects.ts`, `scripts/podrecznik/lib/quoteSources.ts`.
4. Zadaj mi **jednym razem** wszystkie pytania, które realnie zmieniają pracę (np. kolokwia czy tylko egzamin, propagacja stoma ↔ lek, hierarchia źródeł, jeśli jest więcej niż jedna książka). Potem nie pytasz.

## Krok 1. Szkielet przedmiotu

- Kanoniczny subject `immunologia` + widoki kierunkowe (`stoma-immunologia` / `lek-immunologia`) jak w fizjologii. Powłok paywallowych nie ruszasz poza tym, co robiliśmy przy fizjologii.
- Tematy z rozpiski: prefiks `IMM`, kody `IMM-01…IMM-NN` (format `XXX-NN`, żeby nie łatać walidatorów jak przy anatomii). Tematy mogą być widoczne w aplikacji, zanim je wypełnimy.
- Ilustracja przedmiotu: zaproponuj jedną z istniejących (`public/img/ryciny/`), nie rysuj nowej bez pytania.
- PR: wpisy w obu rejestrach (prefiks `imm`, hasła `imm-<slug>`) i reguła źródła w `quoteSources.ts` dla podręcznika bazowego.

## Krok 2. Ekstrakcja pytań

- Wyciągnij wszystkie pytania do jednego JSONL (treść, opcje a–e, klucz, źródło pliku, rok/seria, typ). Skany bez tekstu: OCR, a niepewne odczyty oznacz.
- Normalizacja: 5 opcji zawsze (przy 4 dokładasz piąty dystraktor), „wszystkie powyższe” → „wszystkie wymienione”, cudzysłowy typograficzne, bez emoji.
- Klasyfikacja źródła: `uczelnia` (pytania katedry: brzmienie i styl zostają) albo autorskie. Pytania z pytaniem o fałszywe twierdzenia zostają w formie katedry, nie odwracasz ich.
- Dedup: wyłączasz tylko duplikaty „toczka w toczkę” (ta sama treść i te same opcje). Warianty z innymi dystraktorami zostają. Duble dostają `is_active=false` + `duplicate_of`, nic nie znika.

## Krok 3. Przypisanie do tematów

- Każde pytanie dostaje dokładnie jeden `topic_id` według treści (nie według pliku, z którego przyszło). Zapisz mapowanie w pliku z krótkim uzasadnieniem dla przypadków granicznych.
- Pytania spoza rozpiski: osobny temat ukryty albo do mojej decyzji w raporcie (nie wyrzucasz).

## Krok 4. UFO 3.0 (wyjaśnienia)

- Standard UFO 3.0 (bloki: takeaway, correctReason, pivot, trap, distractors, z `dowód:` do podręcznika bazowego). Narzędzia: `claude/ufo3/scripts/` (`ufo3_build.py`, `ufo3_audit.py`, `ufo3_contract.py`, `ufo3_sql.py`), `check_tresc.py`, `skan_meta_odwolan.py`.
- Pytania uczelniane: treść zmieniasz tylko przy (a) błędnym kluczu, (b) drugiej obronnej odpowiedzi (minimalna zmiana dystraktora), (c) błędzie zapisu zmieniającym sens. Każda zmiana: linia z powodem.
- Sporne i niejasne rozstrzygasz według aktualnej wiedzy medycznej, nie według starego klucza. Wyjaśnienie nigdy nie mówi „klucz mówi X, ale…”: naprawiasz pytanie i piszesz czyste bloki.
- Zero metaodwołań („zgodnie z materiałem”), żadnych id pytań w treści widocznej dla studenta, głos autora („Gołąb podaje”) przepisujesz na wiedzę wprost.
- Ślepa recenzja celowana: pytania ze zmianą treści/klucza + bez cytatu z podręcznika + losowe 10% partii; rozbieżność kluczy > 5% → ślepe rozwiązanie całej partii. Recenzent nie widzi klucza.
- Agentów tyle, ile trzeba, bez rundy pilotażowej.

## Krok 5. Wgranie do bazy

- Konwencje SQL z `ldek-eksport`: opcje JSONB `a`–`e`, bez `difficulty`, bez przypisywania `content_hash`, samonumerowanie CTE (`imm-NNNN` albo per temat), `ON CONFLICT` nigdy nie nadpisuje `is_active`, `$E$…$E$`, każda paczka kończy się `UPDATE topics SET question_count`. Wpisy w `question_edits` z własnym `source` (np. `imm-ufo3-2026-xx-xx`).
- Ładowanie przez `execute_sql` agentami-loaderami, pliki ≤ 28 KB, jedna transakcja na plik.
- **Po wgraniu zawsze weryfikacja hashem**: md5 z treść|klucz|opcje|bloki per pytanie i agregat per temat, baza vs pliki lokalne. Loadery przepisują SQL ręcznie i gubią znaki, więc bez zgodności 1:1 nie idziesz dalej.

## Krok 6. Podręcznik

- Format `zenit-md-2` (KONTRAKT v2), 1 temat = 1 rozdział (`content/immunologia/podrecznik/IMM-NN.md`), sekcje `::sekcja{id}` z wagami, hasła linkowane.
- Źródło: podręcznik bazowy z folderu. Treść spoza niego tylko w ramce „Uzupełnienie”. Bez numerów stron. Bibliografia na dole, zwinięta, tylko książka. „Podręcznik” w tekście dla studenta to wyłącznie nasz podręcznik, książkę nazywasz po autorze.
- Rozdział musi odpowiadać na pytania z puli tematu: **solver ≥ 0,85** (`npm run podrecznik:solver -- --subject immunologia --topic IMM-NN`), `npm run podrecznik:check` na zero błędów.
- **STOP 1:** pilot jednego rozdziału (wybierz temat z największą pulą pytań) jako PR do mojej akceptacji: układ sekcji, wagi, styl, podpisy rycin. Po akcepcie reszta rozdziałów agentami równolegle.

## Krok 7. Hasła

- Skill `hasla-fabryka`, wersja tania: hasła pisane z gotowych rozdziałów, krótkie i precyzyjne (ktoś wpisuje „MHC II” i dostaje MHC II z małym schematem), bez cytatów i bibliografii jako punktów.
- Lista haseł per temat → pisanie agentami (≤ 9 haseł na agenta) → niezależna recenzja innym agentem → bramki `fabryka.py waliduj`, `karty`, `npm run hasla:check` (0 błędów).
- Każde pytanie przedmiotu ma dokładnie jedno hasło główne. Fiszki z kart haseł.

## Krok 8. Ryciny

**8a. Wycinane z podręcznika** (licencja `quote`, prawo cytatu):
- Najpierw plan (`docs/immunologia/ryciny/PLAN.csv`: id, temat, sekcja, hasło, strona PDF, co pokazuje, dlaczego tu). Każda rycina ilustruje konkretny fragment tekstu, nie przenosimy rycin seriami. Średnio 1–3 na sekcję.
- **STOP 2:** pokaż mi plan (liczby na temat + pierwsze 20 pozycji) i czekaj na akcept.
- Wycinanie: render 300 dpi, sam prostokąt ryciny bez nagłówków, numerów stron i tekstu książki, bez przeróbek i bez usuwania etykiet. PNG poza repo, w repo tylko `content/ryciny/immunologia/<id>.json` (format jak `lit-phys-s5-*`: `bbox`, `dpi`, `strona_pdf`, `zrodlo.pozycja`). Id: `lit-imm-<temat>-<slug>`.
- Podpis: najpierw co przedstawia, potem książka. Bez stron i numerów rycin. Znak wodny dokłada import.

**8b. Własne schematy SVG** (`zsvg` v2, standard `SCHEMATY-SVG.md`):
- Immunologia to w dużej mierze mechanizmy i kaskady, więc tu schematy dają najwięcej: drogi aktywacji dopełniacza, prezentacja antygenu MHC I/II, różnicowanie Th (Th1/Th2/Th17/Treg), przełączanie klas, typy nadwrażliwości I–IV, sygnał TCR/BCR, kinetyka odpowiedzi pierwotnej/wtórnej (wykres).
- Gramatyka pól i strzałek jak w kursie, `qa.py` na `OK` i zero ostrzeżeń Arial, obejrzyj PNG po każdej zmianie, recenzja agentem, który nie rysował. Nigdy nie przerysowujemy ryciny z książki 1:1.

## Krok 9. Wdrożenie (na Macu z `.env.local`, kolejność ma znaczenie)

1. Frontmatter rozdziałów `status: published` (w tym samym PR).
2. `npm run podrecznik:figures -- --subject immunologia --literatura content/ryciny/immunologia --opublikuj --prod`
3. `npm run podrecznik:figures -- --subject immunologia --prod`
4. `npm run podrecznik:figures -- --subject immunologia --local --tylko '^imm-' --opublikuj --prod`
5. `npm run podrecznik:import -- --subject immunologia --prod`
6. `npm run hasla:cards`, `hasla:import`, `hasla:publish` (wszystkie z `-- --subject immunologia --prod`)
7. Sprawdzenie: SELECT-y (`figures` po licencji i statusie, rozdziały `published`, `question_count` = aktywne) + 3 rozdziały w przeglądarce (wbudowana, jestem tam zalogowany jako admin).

Jeśli w chmurze nie ma klucza do solvera albo dostępu do `.env.local`, przygotuj wszystko i daj mi gotowe komendy.

## Krok 10. Stan i raport

- `docs/immunologia/STAN-IMMUNOLOGIA.md` w repo: co jest w bazie, jak zbudowane, liczby, otwarte sprawy (dla przyszłych botów).
- Raport dla mnie w punktach, procentowo per krok (kod, pytania, UFO, podręcznik, hasła, ryciny) + lista „Do decyzji Miłosza” (sporne klucze, pytania spoza rozpiski, błędy w książce).

Zaczynasz od kroku 0.
