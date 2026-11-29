# Raport — Stomatologia zachowawcza: merytoryka, dedup, UFO 3.0, luki (2026-10-09/10)

Przedmiot `ldew-stomatologia-zachowawcza`, tematy ZAC-01…ZAC-23. Źródło: podręcznik „Stomatologia zachowawcza” (rozdz. 1–23, txt).

## Stan w bazie (zweryfikowany)
- Aktywne pytania ZAC: **1612** (było 1464, wszystkie bez bloków v3).
  - 1362 dotychczasowych pytań: sprawdzone z książką, wyjaśnienia UFO 3.0 (v3), `blocks_status='reviewed'`, `blocks_source='writer'`.
  - 250 nowych pytań (luki pokrycia), `batch_label='e_zac_2026/ufo3-luki'`, ID kontynuują numerację tematu (np. zac-14-14-197…213).
  - 102 pytania wyłączone (`is_active=false`): duplikaty i pytania nie do uratowania.
- Suma kontrolna md5 (id + text + options + klucz + bloki) dla wszystkich 1612 aktywnych = wartość lokalna (7081921f…8eb5). Każde pytanie ma wyrenderowane `explanation`; stare wyjaśnienie trigger zachował w `explanation_legacy`.
- `topics.question_count` = liczba aktywnych w każdym temacie.
- Kopia zapasowa stanu sprzed zmian: `private.questions_backup_zac_20261009` (1464 wiersze, schemat niewystawiony w API).

## Co się zmieniło w treści
- 509 dotychczasowych pytań ma zmieniony trzon, opcje lub klucz. Najczęstsze powody: druga obronna odpowiedź, klucz najdłuższą opcją, dystraktor-lustro, „żadne z wymienionych” jako dystraktor, absolut mocniejszy niż źródło, przestarzała wiedza.
- Zmiana litery klucza (7): zac-04-037 c→a, zac-05-012 a→b, zac-05-022 a→c, zac-05-028 b→c, zac-07-028 e→c, zac-11-020 d→b, zac-15-15-077 b→c.
- Aktualizacje względem nieaktualnego podręcznika: IADT 2020 (urazy), AHA 2007/2021 i ESC 2023 (profilaktyka antybiotykowa, klindamycyna wycofana), ESE 2019 / AAE 2021 (leczenie biologiczne miazgi), zakaz amalgamatu w UE od 2025 (rozp. 2024/1849), ustawa o prawach pacjenta (zgoda, dokumentacja), zalecenia fluorkowe (EAPD 2019 / panel PL 2022), AH26 (metenamina, nie paraformaldehyd), skład MTA (bez „trójtlenków”).

## Kontrola jakości
- Etap 1: eksport z bazy z kontrolą md5 (100%), merytoryka i dedup w 28 partiach.
- Etap 2: 23 pisarzy nowych pytań; każdy cytat w PROJEKT sprawdzony skryptem jako dosłowny fragment rozdziału.
- Etap 3: ślepa recenzja 873 pytań (wszystkie nowe, wszystkie zmienione, 15% próba reszty). Recenzent rozwiązywał bez klucza: zgodność z kluczem 872/873 (jedyna rozbieżność rozstrzygnięta na korzyść klucza po poprawce trzonu). 181 uwag → runda poprawek → druga ślepa recenzja 89 przerobionych pytań (89/89 zgodnych z kluczem) → druga runda poprawek.
- Wszystkie partie: build bez błędów, audyt UFO 0 FAIL / 0 WARN (`--strict`).

## Decyzje do potwierdzenia przez właściciela
- Dowody „wiedza ogólna” w kilkudziesięciu pytaniach (wytyczne spoza książki): oznaczone w PROJEKT; warto, żeby klinicysta je przejrzał.
- zac-01-010, 01-034…037: zgoda i dokumentacja według obecnej ustawy o prawach pacjenta i rozporządzenia z 2020 r. Paragrafy do sprawdzenia przez kogoś z prawa medycznego.
- zac-02-037, zac-03-009: wiedza przestarzała (trituracja amalgamatu, ftp). Kandydaci do wyłączenia.
- zac-13-13-024 / 033: dwa łatwe pytania o kolejność o tym samym schemacie. Jedno można wyłączyć.
- zac-15-15-101: martwica bez zmian w RTG trzyma się klasycznego polskiego podziału (AAE ujmuje to inaczej).
- zac-14-14-153/160/172: niespójność podręcznika w opisie stadiów 1.2/1.3 i 2.2/2.3 (Lasfargues). Klucze są bezpieczne, ale warto sprawdzić z oryginałem.
- Błędy w samym podręczniku, ważne przy reklamacjach: Camembert jako ser twardy (Z10), częstość typów amelogenesis imperfecta (Z06), stopień 3 Deana „>50%” (Z05), AHA „2008” (właściwie 2007).

## Pliki robocze
Katalog sesji: `scratchpad/zac` (partie z01–z28, etap2/partie n01–n23, recenzje etap3/etap3b, SQL w sql/chunks i sql/chunks2). Katalog jest tymczasowy; trwały stan to baza i ten raport.
