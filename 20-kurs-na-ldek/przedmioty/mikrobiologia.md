# Mikrobiologia i immunologia (stomatologia, rok 2)

- Start 15.12.2026. Najpierw tylko stoma (`tracks=['stomatologia']`); LEK (rok 3) i dedup z nim później, gdy stoma będzie skończona (Miłosz, 15.12.2026).
- Przedmiot `mikrobiologia` w bazie, tematy MICRO-C1…C12 = 12 ćwiczeń z „Rozpiska szczegółowa ćwiczeń.docx” (1 temat = 1 rozdział podręcznika).
- Folder źródeł na Macu: `~/Downloads/Mikrobiologia i immunologia/` (`#ZASADY.txt` wiąże). Literatura: Mazur B., Czuba Z. (red.), *Mikrobiologia i immunologia dla studentów kierunku lekarsko-dentystycznego*, ŚUM 2020 (wiodący) > Murray, *Mikrobiologia* > Virella; immunologia: Bryniarski K., Siedlar M., *Immunologia*. W PDF Mazura jest znak wodny kupującego: nigdy go nie cytować.
- Rozboje i pliki „Inne” traktujemy jak egzaminy. ID: `MIKSTO-<kod pliku>-<nr w pliku>` (patrz `fabryka-pytan.md`).

## Stan (15.12.2026)

- **Na produkcji:** 1181 pytań MIKSTO (900 katedry, 281 autorskich ze wspominek), UFO 3.0 (`blocks_status='draft'`), 1513 wystąpień (`question_occurrences`, serie MIKSTO-egzamin/rozboj/inne), log `question_edits` source `mikso-ufo3-2026-12-15`. Weryfikacja md5 1:1. Ślepa recenzja 100% (zgodność etapu bez klucza 98,6%) + rozjemcy. 27 zmian klucza katedry, lista w planie (Claude Doc „Mikrobiologia i immunologia (stoma): plan wgrania pytań”).
- **Stary bank 560 (micro-exam/micro-lecture):** kopia `private.questions_backup_mikrobiologia_20261215`, decyzje w `private.mik_old_dedup_20261215` (544 duble, 8 wadliwych, 8 na UFO). 8 na UFO 3.0 wgrane (tracks stoma, recenzja 8/8). 552 wyłączone 15.12 za zgodą Miłosza (544 z `duplicate_of`); aktywne w MICRO-C*: 1189 (1181 MIKSTO + 8 starych).
- Wsady i backupy pracy: `/mnt/project-files/mikrobiologia/` (wsad2/, praca/); wycofanie nowych pytań: `wsad/99-down.sql`.
- Otwarte do decyzji Miłosza: 160 pytań katedry z kluczem najdłuższym (zostawione jak w histologii), przejście `blocks_status` draft → reviewed.
- Następne: podręcznik (rejestry przedmiotu, rozdziały ZENIT-MD v2 wg rozpiski, ryciny), hasła przez hasla-fabryka.
