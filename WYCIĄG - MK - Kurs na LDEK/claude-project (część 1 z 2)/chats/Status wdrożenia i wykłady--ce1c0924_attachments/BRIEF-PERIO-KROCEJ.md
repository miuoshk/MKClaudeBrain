# Skracanie haseł perio — brief dla agenta

Najpierw przeczytaj /home/claude/kod/BRIEF-KOD.md i /home/claude/kod/BRIEF-CZYSTA-TRESC.md (REST `gh api`, push `git -c push.negotiate=true push origin HEAD:<branch>`, bez `git stash`, bez sekretów, polszczyzna, 2. osoba, zero AI-slopu).

## Problem
Hasła periodontologii mają medianę ~3300 znaków, w pozostałych 7 przedmiotach ~1400–1600 (p90 ~2000). Hasło w atlasie ma być zwięzłe: definicja, mechanizm, klasyfikacja/kryteria, pułapka, powiązania.

## Co już jest
- PR #166 (część 1): PER-01, PER-02 i krótkie hasła. Wzorzec stylu: `git diff origin/main origin/tresc/perio-krotsze-hasla -- content/periodontologia/hasla/PER-01` — przeczytaj kilka przed/po, zanim zaczniesz.
- Narzędzia: /home/claude/perio-skrot/tool2.py (`dump <slug…>` pokazuje podpięte pytania i część publiczną; `apply <plik>` podmienia część publiczną, nie rusza frontmattera, `## Źródła`, Uwag redakcyjnych). Pytania z produkcji: /tmp/perio_questions.json — jeśli go nie ma, pobierz SELECT-em (tabela `questions` tylko SELECT) przez supabase-js z kluczem z .env.local i zapisz pod tę ścieżkę. Przeczytaj tool2.py, zanim go użyjesz; ścieżki repo w nim ustaw na swój worktree.
- Kształt hasła: skill hasla-fabryka (`find /root/.claude/skills -path '*hasla-fabryka*' -name SKILL.md`).

## Zasady skracania
- Cel: mediana ~1600 znaków części publicznej, nic powyżej ~2600 bez powodu (wypisz wyjątki).
- Nie gub faktów potrzebnych do odpowiedzi na pytania podpięte do hasła — sprawdzaj przy każdym haśle (`dump`).
- Wycinaj: powtórzenia, tło historyczne, porównania miejsc w książce, ozdobniki, listy ponad 3–4 pozycje, „warto pamiętać”, końcowe streszczenia.
- Zostaw: wymagane nagłówki („Najważniejsze”), linki do haseł, ramki [!POZA] „Nowsze źródła” (skrócone), `## Źródła`, Uwagi redakcyjne, frontmatter.
- Walidator kart: [!ZAPAMIETAJ] ≤220 znaków, ≥3 punkty list w treści, każdy ≤160 znaków — przy okazji doprowadź swoje hasła do zera ostrzeżeń.
- Nie zmieniaj merytoryki, nie dopisuj faktów (także z treści pytań). Nie wprowadzaj z powrotem „rozdział…”, id pytań, stron, numerów rycin.
- Nie ruszaj `.karty.jsonl` (robi to inny agent) ani tematów spoza swojego przydziału.
- Jeśli filtr bezpieczeństwa zablokuje Ci odpowiedź przy jakimś haśle: nie próbuj go ponownie ani w innym brzmieniu, zostaw te hasła bez zmian, wypisz ich slugi w raporcie i idź dalej.
- Pracuj partiami po 5–8 haseł, zapisuj postęp do pliku na bieżąco, commituj co temat.

## Na koniec
`npm run -s hasla:check -- --subject periodontologia` (0 błędów), `npm test`, `npm run test:content`. Kontrola próbki: 10 losowych Twoich haseł — czy każde podpięte pytanie da się rozstrzygnąć z nowego hasła; wypisz wynik. PR do main, CI zielone, NIE merguj, NIE importuj. Raport: numer PR, mediana/p90/max przed i po dla Twoich tematów, wyjątki, pominięte slugi, wynik kontroli.
