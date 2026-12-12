# Recenzja A: out_BN (2-136…145), out_WT12 (2-146…155), out_SR (1-122…135)

Etap 1 (na ślepo) zapisany w `review_A_blind.json` przed otwarciem plików wyjściowych.

## Podsumowanie

- Krytyczne: 2 (oba problemy pochodzą z podręcznika S1, więc trzeba poprawić też S1)
- Przeoczone spory: 3 istotne + 2 do rozważenia
- Drobne: 4
- Rozjazdy etapu 1 z kluczem m1: 0 na 25 (wszystkie 25 liter zgodne)
- Technika: limity UFO 3.0 zachowane, klucze `distractors` pasują do liter, pivot wskazuje dystraktor. Rozkład liter m1 w BN+WT12 wynosi 4/4/4/4/4. Brak słów zakazanych, prostych cudzysłowów i nagłówków (trafienia skanera to fałszywe alarmy: „zdanie byłoby”, „odpowiedź na fuzję”, a pozostałe są w polach technicznych `m1_reason` i `text_fixes`).

## Lista problemów

id | pole | problem | proponowana poprawka
---|---|---|---
1-127 | m1 (key d) + m1 opcja b | KRYTYCZNE. Poprawna odpowiedź „Nav1.8 i Nav1.9 otwierają się, gdy potencjał wzrośnie o ok. 5 mV” jest naukowo prawdziwa tylko dla Nav1.9 (niskoprogowy, prąd przetrwały). Nav1.8 to kanał wysokoprogowy, oporny na TTX, z aktywacją w okolicy –30 do –20 mV i V1/2 ok. –15 mV. Dystraktor „Nav1.1 i Nav1.2 podtrzymują rytmiczne wyładowania rozruszników sieci nerwowych” nie jest jednoznacznie fałszywy, bo prąd INa,p w ośrodkowych rozrusznikach niosą głównie Nav1.6 oraz Nav1.1 i Nav1.2. Takie m1 łamie zasadę: poprawna odpowiedź nie może pochodzić ze zdania spornego. Uwaga: S1 (linie 242, 262, 295) zawiera te same twierdzenia. | Przebudować m1. Poprawna odpowiedź: „kanały Nav1.1 i Nav1.2 mają bramkę aktywacji i bramkę inaktywacji” (zdanie d z zestawu, prawdziwe i według prowadzących, i według nauki). Opcję d zastąpić dystraktorem „kanały Nav1.1 i Nav1.2 są niewrażliwe na tetrodotoksynę” (wyjaśnienie: „Nav1.1 i Nav1.2 blokuje tetrodotoksyna; oporne na nią są Nav1.8 i Nav1.9 neuronów czuciowych”). Opcję b zastąpić dystraktorem „kanały Nav1.1 i Nav1.2 przewodzą długotrwały prąd INa,p i nie ulegają inaktywacji” (wyjaśnienie: „Nav1.1 i Nav1.2 szybko się inaktywują i dają krótki prąd INa,t iglicy”). W correctReason, takeaway i trap usunąć zdania o +5 mV i o rozrusznikach.
1-127 | options[b].explanation (klucz P) | Przeoczony spór, opisany w wierszu wyżej: „otwierają się przy +5 mV” to prawda dla Nav1.9, ale nie dla Nav1.8. | „Na zajęciach przyjmuje się: prawda. Nav1.8 i Nav1.9 zalicza się do kanałów niskonapięciowych, które otwierają się już przy niewielkiej depolaryzacji wstępnej, o ok. 5 mV. Według aktualnej fizjologii dotyczy to Nav1.9, który aktywuje się blisko potencjału spoczynkowego i daje prąd przetrwały. Nav1.8 jest kanałem wysokoprogowym, opornym na tetrodotoksynę, i otwiera się dopiero przy ok. –30 do –20 mV.” Dopisać b do `dispute`.
1-127 | options[c].explanation (klucz F) | Przeoczony spór. Wyjaśnienie twierdzi, że rytm rozruszników podtrzymują Nav1.8 i Nav1.9. Te kanały występują jednak niemal wyłącznie w obwodowych neuronach czuciowych (zwoje rdzeniowe, zwój nerwu trójdzielnego), a w ośrodkowych sieciach rozrusznikowych INa,p niosą Nav1.6 i Nav1.1/1.2. | „Na zajęciach przyjmuje się: fałsz. Rytmiczne wyładowania przypisuje się kanałom niskonapięciowym z długotrwałym prądem INa,p, a Nav1.1 i Nav1.2 dają krótki prąd INa,t iglicy. Według aktualnej fizjologii Nav1.1 i Nav1.2 występują w neuronach OUN, także rozrusznikowych, a prąd przetrwały w ośrodkowych rozrusznikach płynie głównie przez Nav1.6 (z udziałem Nav1.1 i Nav1.2). Nav1.8 i Nav1.9 są typowe dla neuronów czuciowych zwojów rdzeniowych.” Dopisać c do `dispute` i do „Uwagi do klucza”.
1-127 | explanation (Zasada) | Zapis „otwierają się przy +5 mV” czyta się jak potencjał bezwzględny +5 mV. | „Nav1.8 i Nav1.9: niskonapięciowe, otwierają się już przy depolaryzacji o ok. 5 mV ponad spoczynkowy”. Zdanie o rozrusznikach przeformułować na „w ujęciu przyjętym na zajęciach działają w rozrusznikach”.
2-139 | options[c].explanation, explanation, m1.distractors.b | KRYTYCZNE (błąd merytoryczny przejęty z S1, linia 481). Napisano, że hamowanie presynaptyczne „nie zmienia pobudliwości włókna presynaptycznego”. Klasyczna reguła mówi coś innego: hamowanie presynaptyczne nie zmienia potencjału błony ani pobudliwości neuronu postsynaptycznego. Zakończenie presynaptyczne jest natomiast zmieniane: depolaryzacja pierwotnych zakończeń aferentnych (PAD) i zamknięcie kanałów Ca2+. | options[c]: „Hamowanie postsynaptyczne z definicji zmniejsza pobudliwość komórki postsynaptycznej. Pobudliwości neuronu postsynaptycznego nie zmienia hamowanie presynaptyczne, bo działa na zakończenie nadające i tylko zmniejsza ilość uwalnianego przekaźnika. Prawidłowo: hamowanie postsynaptyczne obniża pobudliwość komórki postsynaptycznej.” W explanation zamienić „nie zmieniając pobudliwości włókna presynaptycznego” na „nie zmieniając potencjału błony neuronu postsynaptycznego”. m1.distractors.b: „…Pobudliwości komórki postsynaptycznej nie zmienia hamowanie presynaptyczne.” Poprawić też S1, linia 481.
1-124 | options[c] (klucz F) | Przeoczony spór. Zdanie „dodatkowe zwiększenie stężenia Ca2+ warunkuje tworzenie nowych mostków” jest naukowo prawdziwe. W tężcu kolejne wyrzuty Ca2+ sumują się, stężenie Ca2+ w sarkoplazmie rośnie powyżej poziomu ze skurczu pojedynczego, troponina C wysyca się pełniej i powstaje więcej mostków. Obecne wyjaśnienie („a nie z jego dodatkowym wzrostem ponad ten poziom”) przedstawia stanowisko sprzeczne z nauką jako fakt. | „Na zajęciach przyjmuje się: fałsz. W przyjętym ujęciu liczbę mostków w tężcu podtrzymuje utrzymanie stale podwyższonego stężenia Ca2+, a nie jego dalszy wzrost. Według aktualnej fizjologii przy częstych pobudzeniach Ca2+ uwalniany z siateczki sumuje się, jego stężenie rośnie ponad wartość ze skurczu pojedynczego, troponina C wysyca się pełniej i powstaje więcej mostków, więc zdanie ma solidne podstawy.” Dopisać c do `dispute` i do „Uwagi do klucza”.
2-151 | options[b].explanation (klucz F) | Spór do rozważenia. Wyjaśnienie podaje jako fakt, że β2 to receptory pobudzające. W klasycznym podziale czynnościowym (Ahlquist, farmakologia) receptory β2 w mięśniach gładkich są hamujące, bo rozkurczają oskrzela, naczynia i macicę. Klucz zgadza się z S1 (linia 532), ale sam fakt jest dwuznaczny. | „Na zajęciach przyjmuje się: fałsz. W podziale opartym na mechanizmie wszystkie receptory β działają przez białko Gs i wzrost cAMP, więc zalicza się je do pobudzających, a hamujący jest α2 (Gi). W ujęciu czynnościowym β2 bywa jednak nazywany receptorem hamującym, bo w mięśniach gładkich wywołuje rozkurcz (oskrzela, naczynia, macica).” Dopisać b do `dispute`.
2-148 | options[e].explanation (klucz F) | Spór do rozważenia, niskiej wagi. Błona postsynaptyczna wytwarza ligandy przekaźnictwa wstecznego (endokannabinoidy z fosfolipidów błony, NO) i zawiera neuroliginy, czyli ligandy presynaptycznych neureksyn. | Dopisać na końcu: „Wyjątek stanowią przekaźniki wsteczne, np. endokannabinoidy, które powstają w błonie postsynaptycznej i działają na receptory CB1 zakończenia presynaptycznego.” Ewentualnie oznaczyć jako spór.
2-138 | explanation, m1.correctReason | Błąd językowy w łańcuchu przyczynowym: „Ca2+ przez kinazę zależną od kalmoduliny II fosforyluje synapsynę” (to nie Ca2+ fosforyluje). | „Ca2+ aktywuje kinazę zależną od kalmoduliny II, która fosforyluje synapsynę i uwalnia pęcherzyki zapasowe”.
2-144 | options[b].explanation | Drobne. Przykład „duże naczynia” dla mięśnia jednostkowego to uproszczenie (duże tętnice sprężyste mają cechy wielojednostkowe). Jest zgodny z tabelą S1, więc zostaje. | Bez zmiany albo „(jelita, macica, drobne naczynia)”. Do decyzji przy rewizji S1.
2-150 | options[c].explanation (klucz F) | Drobne. Część źródeł przypisuje Aδ (grupa III) także czucie dotyku (np. tabela w „Fizjologii człowieka” Konturka: Aδ – ból, zimno, dotyk). Klucz jest zgodny z S1. | Opcjonalnie dopisać: „Pojedyncze włókna Aδ unerwiają mechanoreceptory włosów, ale klasycznie nieprecyzyjny dotyk przypisuje się włóknom C.”

## Rozjazdy etapu 1 z kluczem m1

Brak: 25/25 zgodnych. Przy pytaniach, w których wybrałem odpowiedź ze średnią lub niską pewnością, wnioski są takie:
- 2-136 (–70 mV, blisko E_Cl): zgodne z S1, w porządku.
- 2-141 (N2 w zwojach i OUN): zależy od nomenklatury N1/N2; zestaw i S1 konsekwentnie używają N1 = mięśniowy, N2 = neuronalny, w porządku.
- 2-150 (włókna C): zgodne z tabelą S1.
- 1-122 (galanina): w porządku.
- 1-127 (+5 mV): tu wybór był niepewny, bo odpowiedź jest naukowo wadliwa. To problem krytyczny opisany wyżej.

## Przeoczone spory (zestawienie)

1. 1-127 b (P): +5 mV prawdziwe tylko dla Nav1.9, Nav1.8 jest wysokoprogowy.
2. 1-127 c (F): Nav1.1 i Nav1.2 występują w neuronach rozrusznikowych OUN, a Nav1.8 i Nav1.9 są obwodowe.
3. 1-124 c (F): dodatkowy wzrost Ca2+ w tężcu rzeczywiście zwiększa liczbę mostków.
4. (do rozważenia) 2-151 b (F): β2 jako receptor „hamujący” w podziale czynnościowym.
5. (do rozważenia) 2-148 e (F): ligandy przekaźnictwa wstecznego powstają w błonie postsynaptycznej.

Spory już opisane (2-137 c, 2-138 c, 2-145 a/e, 2-147 c/e, 2-154 d, 1-122 b/c, 1-123 e, 1-124 e, 1-127 e, 1-129 c, 1-132 e, 1-133 a, 1-135 e) mają poprawną formułę („Na zajęciach przyjmuje się…” + „Według aktualnej fizjologii…” lub „W ujęciu fizjologicznym…”) i akapit „Uwaga do klucza”. Wartości liczbowe i mechanizmy zgadzają się z S1 i S6: –76 mV dla Cl–, +66 mV dla Na+, MEPP 0,4 mV, refrakcja bezwzględna do –50 mV, 80–120 nm, co najmniej pięciokrotny wzrost Ca2+.

## Uwaga do podręcznika (poza zakresem plików wyjściowych)

S1, linie 242, 262 i 295 (Nav1.8/1.9 jako kanały niskonapięciowe i rozrusznikowe, Nav1.1/1.2 „nie są kanałami rozruszników”) oraz linia 481 („nie zmienia pobudliwości włókna presynaptycznego”) są źródłem obu problemów krytycznych. Bez poprawki S1 kolejne batche powtórzą te błędy.
