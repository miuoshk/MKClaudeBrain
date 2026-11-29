# Podział kontroli kompletności: jeden agent na wykład (od 14.11.2026, 02:45)

Miłosz chce wszystkie wykłady „na tiptop” — zwiększamy obsadę do jednego agenta na wykład.

## Dotychczasowi agenci (po jednym na przedmiot) — zostają przy:

| agent | zostaje przy | oddaje |
|---|---|---|
| komp-zach | Z1 | Z2, Z3, Z4, Z5 |
| komp-chir-a | C1, C2 | C3, C4 |
| komp-chir-b | C5, C6 | C7, C8 |
| komp-prot-a | P1 | P2, P3 |
| komp-prot-b | P4 | P5, P6 |
| komp-ped | D1 | D2, D3, D4, D5 |
| komp-orto | O1 | O2, O3, O4 |
| komp-perio | PE1 | PE2, PE3 |
| komp-bsl | BS1 | BS2, BS3 |

**Przekazanie (robi dotychczasowy agent, od razu po otrzymaniu wiadomości):**
1. Jeśli jesteś w trakcie edycji oddawanego wykładu — dokończ bieżącą zmianę tak, żeby plik był spójny (`--deck` bez błędów), i przestań go dotykać.
2. Dla **każdego** oddawanego wykładu zapisz `/home/claude/work/<PRZEDMIOT>/<WYKŁAD>/KOMPLETNOSC_HANDOFF.md`: Twoja lista pozycji dla tego wykładu (jeśli ją masz), co już sprawdziłeś (stan), co już zmieniłeś (slajdy, pliki `k_*`), czego nie zrobiłeś. Jeśli nic — napisz „brak zmian, lista: …” albo „brak”. Plik musi powstać.
3. Twój raport przedmiotu (`KOMPLETNOSC_<przedmiot>.md`) dotyczy już tylko Twoich wykładów.

## Nowi agenci (jeden na wykład)

- Zanim cokolwiek zmienisz w swoim wykładzie, **poczekaj, aż powstanie** `KOMPLETNOSC_HANDOFF.md` w katalogu wykładu (sprawdzaj co minutę: `ls`; w tym czasie czytaj materiały i układaj listę — to wolno). Przeczytaj go i kontynuuj od tego stanu; nie cofaj zmian poprzednika.
- Zadanie: `/home/claude/work/KOMPLETNOSC.md` w całości, łącznie z sekcją 6 (zaostrzenie: otwarcie „co to jest” na slajdzie → mechanizm → obraz) — dla jednego wykładu. Lista 25–35 pozycji dla tego wykładu.
- Raport: `KOMPLETNOSC.md` w katalogu wykładu (tabela jak w briefie).
- Edytujesz tylko pliki swojego wykładu. Render idzie pod blokadą — czekaj spokojnie.

## KOREKTA (02:47) — limit 20 agentów jednocześnie

Nowych agentów uruchomiono na razie tylko dla: **Z2, Z3, Z4, Z5, C3, C4, C7**. Pozostałe wykłady **zostają u dotychczasowego agenta** (robi je dalej po kolei, jak dotąd), dopóki koordynator nie napisze, że przekazuje konkretny wykład nowemu agentowi:
- komp-zach: Z1 (Z2–Z5 oddane — handoff wymagany),
- komp-chir-a: C1, C2 (C3, C4 oddane — handoff wymagany),
- komp-chir-b: C5, C6, C8 (C7 oddany — handoff wymagany),
- komp-prot-a: P1, P2, P3 — bez zmian,
- komp-prot-b: P4, P5, P6 — bez zmian,
- komp-ped: D1–D5 — bez zmian,
- komp-orto: O1–O4 — bez zmian,
- komp-perio: PE1–PE3 — bez zmian,
- komp-bsl: BS1–BS3 (druga runda wg sekcji 6) — bez zmian.
Jeśli już napisałeś handoff dla wykładu, który zostaje u Ciebie — po prostu pracuj dalej i zaktualizuj go na końcu.
