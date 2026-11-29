# Farmakologia — przekazanie do nowych czatów (10.10.2026)

Stan ogólny: `claude/STAN-FARMA-2026-10-10.md`. Pliki źródłowe leżą na komputerze Miłosza: `~/Downloads/Książki/Farmakologia Olszanecki - rozdziały/Claude outputs/` (notatki/, karty/, atlas_celow_i_lekow.html, zbior_lekow_farmakologia_SUM.csv). Czat bez połączenia z komputerem: poproś o załączenie potrzebnych plików. Nic nie może zostać tylko w kontenerze chmurowym — wynik zawsze na komputer (Claude outputs) albo do projektu.

---

## CZAT 1 — Prompty dla Cursora: kafel „Farmakologia” (priorytet)

Cel: po kliknięciu kafla „Farmakologia” w aplikacji kursnaldek.pl użytkownik widzi 4 sekcje:

1. **Karty do nauki (wpisywanie)** — aktywne przypominanie: student wpisuje odpowiedź, aplikacja porównuje z `kluczowe`, pokazuje wzorzec (`tyl`), student ocenia się (FSRS: Again/Hard/Good/Easy), powtórki wg FSRS. Filtry: blok (W01…L06), tylko [B], typ karty.
2. **Mapa i atlas** — atlas celów i leków (wyszukiwarka, widok „cel → leki”, „leki A–Z”, karta leku z linkiem do kart i pytań); docelowo mapa szlaków (schematy SVG mechanizmów z przypiętymi lekami) — schematy powstają w CZACIE 2.
3. **Testy** (core) — istniejący silnik pytań; dwa bloki widoczne dla użytkownika: „Pytania autorskie ZENIT” (`source='own'`) i „Bank powtórkowy” (`source='uczelnia'`). **Nigdzie w UI nie pokazywać `source_exam`, `batch_label`, roku ani terminu egzaminu** (ochrona przed rozpoznaniem przez katedrę). Prawdziwe źródło zostaje w bazie do psychometrii.
4. **Notatki** — renderer ZENIT-MD (spec: `ZENIT-MD_SPEC.md` w Claude outputs i w paczce W02): react-markdown + remark-gfm + remark-frontmatter + plugin callouts `[!LANCUCH|ANALOGIA|ZAPAMIETAJ|PULAPKA|POZA|SPRAWDZ|ODPOWIEDZ]`, `[B]` → badge, `(s. N)` → chip (strony < 391 = t. 1, ≥ 391 = t. 2), `**lek**` → link do atlasu, ODPOWIEDZ zwinięta, motyw jasny/ziemny, spis treści z `##`, zapamiętanie postępu. 18 notatek (W01a, W01b, W02–W12, L02–L06).

### Dane — formaty
- **Pytania:** tabela `public.questions` (topic_id FARM-01…FARM-19; `source` enum: `own` | `uczelnia`; `explanation` renderowane z `explanation_blocks` UFO v3 triggerem; `blocks_status`). 685 own z UFO, 1741 uczelnia bez UFO (stara proza w `explanation`).
- **Karty:** JSONL, rekord: `{"id":"farm-w02-k051","blok":"W02","temat":"FARM-02","typ":"formatka|lek|wymien|lancuch|porownanie","czestosc":"B"|"","przod":"…","tyl":["…",…3–8],"kluczowe":[["synonim1","rdzeń2"],…4–12],"strony":"46–48"}`. 1388 kart. Zaliczenie elementu: którakolwiek fraza z grupy występuje w odpowiedzi (lowercase, bez diakrytyków, dopasowanie rdzenia). Do zaprojektowania: tabela `flashcards` + `flashcard_reviews` (user_id, card_id, FSRS: stability, difficulty, due, reps, lapses, last_review), import z JSONL.
- **Atlas:** JSON w `<script id="data">` w atlas_celow_i_lekow.html: `bloki[{blok,temat,tytul}]`, `cele[{id,nazwa,rodzaj,lokalizacja,sygnal,efekt,ligand,bloki[]}]` (483), `leki[{id,nazwa,grupa,cele[{cel,dzialanie}],mechanizm,efekt,wskazania[],dn[],przeciwwskazania[],interakcje[],stomatologia,B,strony,bloki[],karty[]}]` (1467), `karty{id:{przod,tyl,czestosc}}`. Do przeniesienia do tabel `drug_targets`, `drugs`, `drug_target_links`, `drug_cards`.
- **Notatki:** pliki `.md` z frontmatter (id, przedmiot, blok, tytul, podtytul, zrodlo, strony, wersja, data) — tabela `notes` (subject, block, slug, md, version) albo storage.

### Zadanie czatu
Napisać sekwencję promptów dla Cursora (krok po kroku, każdy krok testowalny): schemat bazy (migracje), importery, ekran kafla z 4 sekcjami, moduł kart z FSRS i porównywaniem odpowiedzi, renderer notatek, widok atlasu, rozdzielenie bloków testów i ukrycie źródeł. Format promptów jak w `claude/PROMPTY-CURSOR-*.md`.

---

## CZAT 2 — Schematy SVG (notatki + mapa szlaków)
- 15–20 schematów mechanizmów wspólnych dla notatek i atlasu: synapsa adrenergiczna i cholinergiczna, RAA, krzepnięcie + płytka, kaskada kwasu arachidonowego, steroidogeneza, nefron (punkty działania diuretyków), ściana komórkowa bakterii + rybosom, replikacja HIV/HCV, tarczyca, wydzielanie insuliny, GABA/dopamina/serotonina, potencjał czynnościowy serca (klasy leków antyarytmicznych), lipidy (statyny, ezetymib, PCSK9).
- Plus 3–6 schematów na notatkę (ok. 70). Własne SVG, kolory jako `var(--d-*, fallback)`, wzór: ryciny W02 (rycina_raa.svg, rycina_no.svg, rycina_eikozanoidy.svg).
- Każdy schemat renderowany i sprawdzony wzrokowo (W02 v1 miał błędną strzałkę ACE2) + weryfikacja merytoryczna.
- Wstawienie do notatek (`![podpis](plik.svg)`), przebudowa PDF, zapis na komputer.

## CZAT 3 — UFO dla 1741 starych pytań farmakologii
- Narzędzia: `claude/ufo3/prompty/KONWERTER-LEGACY.md`, `PRZEPISYWACZ-BAZA.md`, skille ldek-fabryka-v4 / ldek-eksport-v2, kontrakt UFO 3.0.2.
- **Klucza nie zmieniamy** (ustaliła go katedra). Gdy klucz nieaktualny klinicznie: w wyjaśnieniu „klucz egzaminacyjny: X; obecnie: Y” (m.in. FARM-13-119, FARM-05-100, FARM-07-066/077, farm-03-007, C. difficile).
- Wsad etapami (UPDATE explanation_blocks, kontrola 1 wiersza, BEGIN/COMMIT), ślepa próbka solverem.

## CZAT 4 — Synchronizacja atlasu
- Porównać dane leków w atlasie z nowymi notatkami (atlas powstał z notatek z nocy 9/10.10, które przepadły), poprawić rozbieżności, podpiąć wszystkie 1388 kart (dziś 462 leki mają kartę), republikacja artefaktu XB3mYeMz9D5Lj7ZxXWqJzA + kopia na komputer.
