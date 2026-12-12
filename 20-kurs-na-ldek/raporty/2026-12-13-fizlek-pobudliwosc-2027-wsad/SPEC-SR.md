# Zadanie: przestawienie 20 istniejących pytań 2027-1 na klucz prowadzących

Obowiązuje cały `/home/claude/w/SPEC.md` (zasady klucza, słowa zakazane, formaty, UFO 3.0). Tu tylko różnice.

Pytania w bazie (SELECT, project_id `unfcpipxraiyacyzqanh`): `FIZLEK-k_pobudliwosc_i_miesnie-2027-1-117` … `-135` oraz `FIZLEK-k_pobudliwosc_i_miesnie-2022-1-9`, każde ma też wersję `…-m1` (jednokrotny wybór). Pobierz: id, text, options, correct_option_id, explanation, a dla `-m1` także explanation_blocks.

## Zmiany klucza (zdania identyfikuj po TREŚCI, nie po literze; sprawdź, że litera w bazie ma tę treść)
- 122 (histamina): „pobudza receptory H1 i H2, a hamuje receptory H3 i H4” → PRAWDA; „pobudza własne receptory H3” → FAŁSZ (podręcznik S1: histamina pobudza autoreceptory H3 → spór).
- 123 (złącze): „dokomórkowy napływ jonów Na+ powoduje powstanie potencjału płytki motorycznej (EPP)” → FAŁSZ (S1 mówi, że tak właśnie powstaje EPP → spór; poszukaj najlepszej obrony, np. EPP to napływ Na+ i wypływ K+ przez kanał nieselektywny, zdanie pomija kanały).
- 124 (częstotliwość a siła): „zwiększenie siły skurczu pojedynczego prowadzi do skurczu tężcowego zupełnego” → PRAWDA (S1: tężec zupełny = bodźce w fazie skurczu → spór).
- 126 (zewnętrzna strona błony): „gromadzi jony Cl–” → PRAWDA (zgodne z nauką: Cl– ok. 120 mmol/l na zewnątrz vs 7 w środku; poprzednie wyjaśnienie mówiło fałsz — przepisz).
- 127 (kanały sodowe): „kanały Nav1.8 i Nav1.9 mają bramki inaktywacji/deinaktywacji” → FAŁSZ (S1: inaktywują się z dużym opóźnieniem → spór).
- 129 (hiperpolaryzacja następcza): „stężenie jonów K+ w cytoplazmie jest przejściowo niższe niż na zewnątrz komórki” → PRAWDA (S1 wprost: K+ zostaje wielokrotnie bardziej stężony w środku → spór, mocny).
- 132 (skurcz tężcowy): trzon zmień na „Skurcz tężcowy:” (tak brzmi oficjalna kartka); zdanie o sile zmień na „siła rozwijana przez włókno mięśniowe podczas skurczu tężcowego jest maksymalna” → FAŁSZ (obrona: trzon mówi ogólnie o skurczu tężcowym, a niezupełny nie daje siły maksymalnej; dopisz, że tężec zupełny daje siłę maksymalną dla włókna). Popraw też zdanie o sile mniejszej niż w niezupełnym, by pasowało do trzonu bez „zupełny”, jeśli w bazie ma słowo „zupełnym” — porównaj z kartką: „Siła włókna mięśniowego w skurczu tężcowym jest mniejsza niż w skurczu tężcowym niezupełnym” (FAŁSZ).
- 133 (IIX): „dużą szybkością skracania” → FAŁSZ (S1 tabela: IIX duża szybkość → spór, mocny).
- 135 (refrakcja bezwzględna): „kończy się, gdy podczas repolaryzacji potencjał błonowy osiągnie ok. –40 mV” → PRAWDA (S1/S6: ok. –50 mV → spór).
Pozostałe 11 pytań (117–121, 125, 128, 130, 131, 134, 2022-1-9): klucz bez zmian; nie ruszaj ich, chyba że ich `-m1` kłóci się z kluczem prowadzących (sprawdź wszystkie 20 `-m1`).

## Wyjście: `/home/claude/w/out_SR.json`
Lista obiektów tylko dla pytań, które zmieniasz:
`{"id": "...", "text": "<pełny trzon>", "options": [5 zdań z id/text/is_true/explanation — PEŁNE, także niezmienione zdania; ich wyjaśnienia popraw tylko jeśli muszą], "correct_option_id": "...", "explanation": "<pełne nowe>", "dispute": [...], "m1": null albo pełne nowe m1 {"text","options","correct_option_id","explanation_blocks"}, "m1_reason": "dlaczego m1 zmienione / dlaczego bez zmian"}`
Dla `-m1` pytań, których zestaw się nie zmienia, ale m1 trzeba poprawić, dodaj obiekt z `"pf_unchanged": true` i samym `m1`.
Zasada dla m1: poprawna odpowiedź i dystraktory muszą być zgodne i z kluczem prowadzących, i z nauką (zdań spornych nie używaj).
