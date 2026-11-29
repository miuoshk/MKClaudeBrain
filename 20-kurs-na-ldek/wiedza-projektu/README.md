# Lustro wiedzy projektu claude.ai "Kurs na LDEK"

Kopia dokumentów z wiedzy projektu (210 plików, ~2 MB, stan 29.11.2026). Ścieżka w lustrze = ścieżka w projekcie bez prefiksu `claude/`; pliki spoza `claude/` są w `_root/`.

Status: **21 skopiowane**, **21 są już w innym repo** (nie dublujemy), **168 do skopiowania**.

Kolejność ważności przy czytaniu: `ufo3/` (karty i prompty agentów) → `cem/` → karty i stany fabryki (`KARTA-*`, `WORKFLOW-LEAN`, `STAN-SRODOWISKA-FABRYKA`) → raporty przedmiotów (`RAPORT-*`, `STAN-*`) → reszta (historia). `BRANDBOOK-KURS-NA-LDEK.md` i `STANDARD-WYJASNIEN.md` są zastąpione (brand 1.0 z 26.11.2026, UFO 3.0).

## Jak dokończyć kopię (kopiuje tylko czat w projekcie "Kurs na LDEK", bo tylko on ma dostęp do dokumentów)

Otwórz nowy czat w projekcie "Kurs na LDEK" (konto 1, połączony GitHub) i wklej:

```
Dokończ lustro wiedzy projektu w repo miuoshk/MKClaudeBrain.
1. Sklonuj repo, otwórz 20-kurs-na-ldek/wiedza-projektu/README.md.
2. Weź wiersze ze statusem "DO SKOPIOWANIA", zaczynając od najniższego indeksu, maksymalnie 40 plików na czat.
3. Dla każdego: Projects project_read <ścieżka> → zapisz treść 1:1 (znak w znak, bez formatowania, bez skrótów) pod ścieżką z kolumny "W lustrze".
4. Uruchom `python3 20-kurs-na-ldek/wiedza-projektu/_status.py`, który przelicza status w tym README.
5. Commit "Lustro wiedzy: indeksy X–Y" i push na main (przy odrzuceniu: fetch + rebase).
Nic nie streszczaj i nie poprawiaj. Gdy okno się zapełnia: commit tego, co jest, i napisz, od którego indeksu zacząć dalej.
```

Kilka takich czatów może działać równolegle, jeśli każdy dostanie inny zakres indeksów (np. 0–69, 70–139, 140–207).

## Indeks

| # | Dokument w projekcie | Status | W lustrze / gdzie indziej |
|---|---|---|---|
| 0 | `claude/podrecznik/01-KONTRAKT-ZENIT-MD-v2.md` | kopia | `podrecznik/01-KONTRAKT-ZENIT-MD-v2.md` |
| 1 | `claude/podrecznik/00-README.md` | gdzie indziej | KursNaLDEK `docs/podrecznik/00-README.md` |
| 2 | `claude/RAPORT-KONCOWY-CEM-UFO-ARKUSZE.md` | kopia | `RAPORT-KONCOWY-CEM-UFO-ARKUSZE.md` |
| 3 | `claude/RAPORT-IMPORT-ARKUSZY-CEM.md` | kopia | `RAPORT-IMPORT-ARKUSZY-CEM.md` |
| 4 | `claude/cem/migracje/13_cem_order_canon_mapkey.sql` | kopia | `cem/migracje/13_cem_order_canon_mapkey.sql` |
| 5 | `claude/cem/narzedzia/prep_ldek_crawler.py` | DO SKOPIOWANIA | `cem/narzedzia/prep_ldek_crawler.py` |
| 6 | `claude/cem/narzedzia/parse_ldep.py` | kopia | `cem/narzedzia/parse_ldep.py` |
| 7 | `claude/cem/migracje/12_cem_knn_index_and_stats_payload.sql` | kopia | `cem/migracje/12_cem_knn_index_and_stats_payload.sql` |
| 8 | `claude/cem/migracje/11_cem_subject_knn_fast.sql` | kopia | `cem/migracje/11_cem_subject_knn_fast.sql` |
| 9 | `claude/cem/migracje/09_cem_variants_subject_gaps.sql` | kopia | `cem/migracje/09_cem_variants_subject_gaps.sql` |
| 10 | `claude/cem/migracje/07_cem_fingerprint_v3.sql` | kopia | `cem/migracje/07_cem_fingerprint_v3.sql` |
| 11 | `claude/cem/migracje/06_cem_stats_offline_match.sql` | DO SKOPIOWANIA | `cem/migracje/06_cem_stats_offline_match.sql` |
| 12 | `claude/cem/migracje/05_cem_exam_subjects_only.sql` | DO SKOPIOWANIA | `cem/migracje/05_cem_exam_subjects_only.sql` |
| 13 | `claude/cem/migracje/04_cem_official_key_mapping.sql` | DO SKOPIOWANIA | `cem/migracje/04_cem_official_key_mapping.sql` |
| 14 | `claude/cem/migracje/03_cem_exam_mode.sql` | DO SKOPIOWANIA | `cem/migracje/03_cem_exam_mode.sql` |
| 15 | `claude/cem/migracje/02_cem_dedup_v2_import.sql` | DO SKOPIOWANIA | `cem/migracje/02_cem_dedup_v2_import.sql` |
| 16 | `claude/cem/migracje/01_cem_sessions_occurrences_meta.sql` | DO SKOPIOWANIA | `cem/migracje/01_cem_sessions_occurrences_meta.sql` |
| 17 | `claude/PROMPTY-CURSOR-ARKUSZE-CEM.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-ARKUSZE-CEM.md` |
| 18 | `claude/RAPORT-ANATOMIA-UCZELNIA-UFO3.md` | kopia | `RAPORT-ANATOMIA-UCZELNIA-UFO3.md` |
| 19 | `claude/RAPORT-CEM-ZP-MR-ORZ-BIP.md` | DO SKOPIOWANIA | `RAPORT-CEM-ZP-MR-ORZ-BIP.md` |
| 20 | `claude/end/BLEDY-KSIAZKI-END.md` | DO SKOPIOWANIA | `end/BLEDY-KSIAZKI-END.md` |
| 21 | `claude/RAPORT-END-OWN-UFO3.md` | DO SKOPIOWANIA | `RAPORT-END-OWN-UFO3.md` |
| 22 | `claude/RAPORT-PED-OWN-UFO3.md` | DO SKOPIOWANIA | `RAPORT-PED-OWN-UFO3.md` |
| 23 | `claude/PROMPT-UFO-END-OWN.md` | DO SKOPIOWANIA | `PROMPT-UFO-END-OWN.md` |
| 24 | `claude/PROMPT-UFO-PED-OWN.md` | DO SKOPIOWANIA | `PROMPT-UFO-PED-OWN.md` |
| 25 | `claude/RAPORT-CHIRURGIA-CEM-UFO3.md` | DO SKOPIOWANIA | `RAPORT-CHIRURGIA-CEM-UFO3.md` |
| 26 | `claude/RAPORT-PEDODONCJA-CEM.md` | DO SKOPIOWANIA | `RAPORT-PEDODONCJA-CEM.md` |
| 27 | `claude/RAPORT-ZACH-ENDO-CEM-2.md` | DO SKOPIOWANIA | `RAPORT-ZACH-ENDO-CEM-2.md` |
| 28 | `claude/ufo3/KARTA-ORT-AUTORSKIE.md` | kopia | `ufo3/KARTA-ORT-AUTORSKIE.md` |
| 29 | `claude/ufo3/narzedzia/make_apply_sql.py` | DO SKOPIOWANIA | `ufo3/narzedzia/make_apply_sql.py` |
| 30 | `claude/ufo3/narzedzia/check_tresc.py` | DO SKOPIOWANIA | `ufo3/narzedzia/check_tresc.py` |
| 31 | `claude/RAPORT-ORTODONCJA-AUTORSKIE-UFO3.md` | DO SKOPIOWANIA | `RAPORT-ORTODONCJA-AUTORSKIE-UFO3.md` |
| 32 | `claude/slu/WSAD-SLU-OWN-UFO3-2026-10-22.sql` | DO SKOPIOWANIA | `slu/WSAD-SLU-OWN-UFO3-2026-10-22.sql` |
| 33 | `claude/RAPORT-SLU-OWN-UFO3.md` | DO SKOPIOWANIA | `RAPORT-SLU-OWN-UFO3.md` |
| 34 | `claude/RAPORT-ORTODONCJA-CEM.md` | DO SKOPIOWANIA | `RAPORT-ORTODONCJA-CEM.md` |
| 35 | `claude/RAPORT-PERIO-SLU-CEM.md` | DO SKOPIOWANIA | `RAPORT-PERIO-SLU-CEM.md` |
| 36 | `claude/perio/DO-RECENZJI-KLINICZNEJ-PERIO.md` | DO SKOPIOWANIA | `perio/DO-RECENZJI-KLINICZNEJ-PERIO.md` |
| 37 | `claude/BRANDBOOK-KURS-NA-LDEK.md` | DO SKOPIOWANIA | `BRANDBOOK-KURS-NA-LDEK.md` |
| 38 | `claude/chirurgia/notatka-wprowadzenie-anatomia-znieczulenie.md` | DO SKOPIOWANIA | `chirurgia/notatka-wprowadzenie-anatomia-znieczulenie.md` |
| 39 | `claude/RAPORT-ZACHOWAWCZA-CEM.md` | DO SKOPIOWANIA | `RAPORT-ZACHOWAWCZA-CEM.md` |
| 40 | `claude/PROMPTY-CURSOR-FARMA-POPRAWKI-1.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-FARMA-POPRAWKI-1.md` |
| 41 | `claude/mapa/brand/brand.py` | DO SKOPIOWANIA | `mapa/brand/brand.py` |
| 42 | `claude/mapa/brand/mapa_template.html` | DO SKOPIOWANIA | `mapa/brand/mapa_template.html` |
| 43 | `claude/mapa/partia4/mapa.json` | gdzie indziej | KursNaLDEK `content/farmakologia/mapa/mapa.json` (wersja finalna) |
| 44 | `claude/mapa/partia4/build_cialo.py` | DO SKOPIOWANIA | `mapa/partia4/build_cialo.py` |
| 45 | `claude/mapa/partia4/organy.py` | DO SKOPIOWANIA | `mapa/partia4/organy.py` |
| 46 | `claude/mapa/partia4/build_mapa.py` | DO SKOPIOWANIA | `mapa/partia4/build_mapa.py` |
| 47 | `claude/mapa/partia4/specs3.py` | DO SKOPIOWANIA | `mapa/partia4/specs3.py` |
| 48 | `claude/mapa/partia4/specs4.py` | DO SKOPIOWANIA | `mapa/partia4/specs4.py` |
| 49 | `claude/mapa/partia4/specs5.py` | DO SKOPIOWANIA | `mapa/partia4/specs5.py` |
| 50 | `claude/mapa/RAPORT-PARTIA-4.md` | DO SKOPIOWANIA | `mapa/RAPORT-PARTIA-4.md` |
| 51 | `claude/mapa/partia3/make_all.sh` | DO SKOPIOWANIA | `mapa/partia3/make_all.sh` |
| 52 | `claude/mapa/partia3/build_cialo.py` | DO SKOPIOWANIA | `mapa/partia3/build_cialo.py` |
| 53 | `claude/mapa/partia3/mapa.json` | gdzie indziej | KursNaLDEK `content/farmakologia/mapa/mapa.json` (wersja finalna) |
| 54 | `claude/mapa/partia3/nodebuild.py` | DO SKOPIOWANIA | `mapa/partia3/nodebuild.py` |
| 55 | `claude/mapa/partia3/compbuild.py` | DO SKOPIOWANIA | `mapa/partia3/compbuild.py` |
| 56 | `claude/mapa/partia3/build_mapa.py` | DO SKOPIOWANIA | `mapa/partia3/build_mapa.py` |
| 57 | `claude/mapa/partia3/specs4.py` | DO SKOPIOWANIA | `mapa/partia3/specs4.py` |
| 58 | `claude/mapa/RAPORT-PARTIA-3.md` | DO SKOPIOWANIA | `mapa/RAPORT-PARTIA-3.md` |
| 59 | `claude/KARTA-UTWARDZANIE-FARM-UCZELNIA.md` | kopia | `KARTA-UTWARDZANIE-FARM-UCZELNIA.md` |
| 60 | `claude/mapa/partia2/make_all.sh` | DO SKOPIOWANIA | `mapa/partia2/make_all.sh` |
| 61 | `claude/mapa/partia2/build_cialo.py` | DO SKOPIOWANIA | `mapa/partia2/build_cialo.py` |
| 62 | `claude/mapa/partia2/narzedzia_servier.py` | DO SKOPIOWANIA | `mapa/partia2/narzedzia_servier.py` |
| 63 | `claude/mapa/partia2/mapa.json` | gdzie indziej | KursNaLDEK `content/farmakologia/mapa/mapa.json` (wersja finalna) |
| 64 | `claude/mapa/partia2/mapa_template.html` | DO SKOPIOWANIA | `mapa/partia2/mapa_template.html` |
| 65 | `claude/mapa/partia2/mapa.js` | DO SKOPIOWANIA | `mapa/partia2/mapa.js` |
| 66 | `claude/mapa/partia2/build_mapa.py` | DO SKOPIOWANIA | `mapa/partia2/build_mapa.py` |
| 67 | `claude/mapa/partia2/nodebuild.py` | DO SKOPIOWANIA | `mapa/partia2/nodebuild.py` |
| 68 | `claude/mapa/partia2/compbuild.py` | DO SKOPIOWANIA | `mapa/partia2/compbuild.py` |
| 69 | `claude/mapa/partia2/specs3.py` | DO SKOPIOWANIA | `mapa/partia2/specs3.py` |
| 70 | `claude/mapa/RAPORT-PARTIA-2.md` | DO SKOPIOWANIA | `mapa/RAPORT-PARTIA-2.md` |
| 71 | `claude/mapa/partia1/make_all.sh` | DO SKOPIOWANIA | `mapa/partia1/make_all.sh` |
| 72 | `claude/mapa/partia1/lista-recenzji.md` | DO SKOPIOWANIA | `mapa/partia1/lista-recenzji.md` |
| 73 | `claude/mapa/partia1/mapa.json` | gdzie indziej | KursNaLDEK `content/farmakologia/mapa/mapa.json` (wersja finalna) |
| 74 | `claude/mapa/partia1/build_cialo.py` | DO SKOPIOWANIA | `mapa/partia1/build_cialo.py` |
| 75 | `claude/mapa/partia1/build_mapa.py` | DO SKOPIOWANIA | `mapa/partia1/build_mapa.py` |
| 76 | `claude/mapa/partia1/nodebuild.py` | DO SKOPIOWANIA | `mapa/partia1/nodebuild.py` |
| 77 | `claude/mapa/partia1/build_hub.py` | DO SKOPIOWANIA | `mapa/partia1/build_hub.py` |
| 78 | `claude/mapa/partia1/specs1.py` | DO SKOPIOWANIA | `mapa/partia1/specs1.py` |
| 79 | `claude/mapa/partia1/compbuild.py` | DO SKOPIOWANIA | `mapa/partia1/compbuild.py` |
| 80 | `claude/mapa/partia1/specs2.py` | DO SKOPIOWANIA | `mapa/partia1/specs2.py` |
| 81 | `claude/mapa/RAPORT-PARTIA-1.md` | DO SKOPIOWANIA | `mapa/RAPORT-PARTIA-1.md` |
| 82 | `claude/RAPORT-FARM-UCZELNIA-UFO3.md` | DO SKOPIOWANIA | `RAPORT-FARM-UCZELNIA-UFO3.md` |
| 83 | `claude/mapa/partia0/narzedzia_servier.py` | DO SKOPIOWANIA | `mapa/partia0/narzedzia_servier.py` |
| 84 | `claude/mapa/partia0/tkanki.json` | DO SKOPIOWANIA | `mapa/partia0/tkanki.json` |
| 85 | `claude/mapa/partia0/organy.py` | DO SKOPIOWANIA | `mapa/partia0/organy.py` |
| 86 | `claude/mapa/partia0/fix_anchors.py` | DO SKOPIOWANIA | `mapa/partia0/fix_anchors.py` |
| 87 | `claude/mapa/partia0/compose.py` | DO SKOPIOWANIA | `mapa/partia0/compose.py` |
| 88 | `claude/mapa/partia0/build_cialo.py` | DO SKOPIOWANIA | `mapa/partia0/build_cialo.py` |
| 89 | `claude/mapa/partia0/build_mapa.py` | DO SKOPIOWANIA | `mapa/partia0/build_mapa.py` |
| 90 | `claude/mapa/partia0/specs0.py` | DO SKOPIOWANIA | `mapa/partia0/specs0.py` |
| 91 | `claude/mapa/partia0/nodebuild.py` | DO SKOPIOWANIA | `mapa/partia0/nodebuild.py` |
| 92 | `claude/mapa/partia0/mapa_template.html` | DO SKOPIOWANIA | `mapa/partia0/mapa_template.html` |
| 93 | `claude/mapa/partia0/mapa.js` | DO SKOPIOWANIA | `mapa/partia0/mapa.js` |
| 94 | `claude/mapa/partia0/mapa.json` | gdzie indziej | KursNaLDEK `content/farmakologia/mapa/mapa.json` (wersja finalna) |
| 95 | `claude/mapa/RAPORT-PARTIA-0.md` | DO SKOPIOWANIA | `mapa/RAPORT-PARTIA-0.md` |
| 96 | `claude/mapa/pilot2/fills.py` | DO SKOPIOWANIA | `mapa/pilot2/fills.py` |
| 97 | `claude/MAPA-HANDOFF-ILUSTRACJE.md` | DO SKOPIOWANIA | `MAPA-HANDOFF-ILUSTRACJE.md` |
| 98 | `claude/mapa/pilot2/studio2_template.html` | DO SKOPIOWANIA | `mapa/pilot2/studio2_template.html` |
| 99 | `claude/mapa/pilot2/build_studio2.py` | DO SKOPIOWANIA | `mapa/pilot2/build_studio2.py` |
| 100 | `claude/mapa/pilot2/studio2.js` | DO SKOPIOWANIA | `mapa/pilot2/studio2.js` |
| 101 | `claude/mapa/pilot2/build_data.py` | DO SKOPIOWANIA | `mapa/pilot2/build_data.py` |
| 102 | `claude/mapa/pilot2/specs.py` | DO SKOPIOWANIA | `mapa/pilot2/specs.py` |
| 103 | `claude/mapa/pilot2/prep_servier.py` | DO SKOPIOWANIA | `mapa/pilot2/prep_servier.py` |
| 104 | `claude/mapa/pilot2/extract.py` | DO SKOPIOWANIA | `mapa/pilot2/extract.py` |
| 105 | `claude/mapa/demo/mapa_ciala_template.html` | DO SKOPIOWANIA | `mapa/demo/mapa_ciala_template.html` |
| 106 | `claude/mapa/pilot/studio_template.html` | DO SKOPIOWANIA | `mapa/pilot/studio_template.html` |
| 107 | `claude/mapa/pilot/gen_synapsa.py` | DO SKOPIOWANIA | `mapa/pilot/gen_synapsa.py` |
| 108 | `claude/RAPORT-SYNCHRO-ATLASU-2026-10-10.md` | DO SKOPIOWANIA | `RAPORT-SYNCHRO-ATLASU-2026-10-10.md` |
| 109 | `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-FARMA-KAFEL.md` |
| 110 | `claude/FARMA-HANDOFF-NOWE-CZATY.md` | DO SKOPIOWANIA | `FARMA-HANDOFF-NOWE-CZATY.md` |
| 111 | `claude/STAN-FARMA-2026-10-10.md` | DO SKOPIOWANIA | `STAN-FARMA-2026-10-10.md` |
| 112 | `claude/RAPORT-ZACHOWAWCZA-UFO3.md` | DO SKOPIOWANIA | `RAPORT-ZACHOWAWCZA-UFO3.md` |
| 113 | `claude/ufo3/skills/ldek-eksport-v2.SKILL.md` | gdzie indziej | mózg `skills/ldek-eksport/SKILL.md` (wersja używana w skillu) |
| 114 | `claude/ufo3/skills/ldek-fabryka-v4.SKILL.md` | gdzie indziej | mózg `skills/ldek-fabryka/SKILL.md` (wersja używana w skillu) |
| 115 | `claude/ufo3/scripts/ufo3_sql.py` | gdzie indziej | mózg `skills/ldek-fabryka/scripts/` (wersja używana w skillu) |
| 116 | `claude/STAN-PROTETYKA-UFO3-PROD-2026-10-09.md` | DO SKOPIOWANIA | `STAN-PROTETYKA-UFO3-PROD-2026-10-09.md` |
| 117 | `claude/ufo3/narzedzia/scal_body.py` | kopia | `ufo3/narzedzia/scal_body.py` |
| 118 | `claude/ufo3/KARTA-KOREKTORA-UTWARDZANIE.md` | kopia | `ufo3/KARTA-KOREKTORA-UTWARDZANIE.md` |
| 119 | `claude/ufo3/KARTA-AGENTA-PRZEPISYWANIE.md` | kopia | `ufo3/KARTA-AGENTA-PRZEPISYWANIE.md` |
| 120 | `claude/RAPORT-PROTETYKA-UFO3.md` | DO SKOPIOWANIA | `RAPORT-PROTETYKA-UFO3.md` |
| 121 | `claude/STAN-UFO3-KONTRAKT-PROD-2026-10-09.md` | DO SKOPIOWANIA | `STAN-UFO3-KONTRAKT-PROD-2026-10-09.md` |
| 122 | `claude/ufo3/sql/20261008_ufo3_contract.sql` | DO SKOPIOWANIA | `ufo3/sql/20261008_ufo3_contract.sql` |
| 123 | `claude/ufo3/wzorce/poprawki-chs-ufo3.apply.jsonl` | gdzie indziej | KursNaLDEK `docs/ufo3-fixtures/` |
| 124 | `claude/ufo3/wzorce/poprawki-chs-ufo3.full.jsonl` | gdzie indziej | KursNaLDEK `docs/ufo3-fixtures/` |
| 125 | `claude/ufo3/wzorce/poprawki-chs-ufo3.txt` | DO SKOPIOWANIA | `ufo3/wzorce/poprawki-chs-ufo3.txt` |
| 126 | `claude/ufo3/testy/v2-z-prod.jsonl` | gdzie indziej | KursNaLDEK `docs/ufo3-fixtures/` |
| 127 | `claude/ufo3/testy/test_negatywy.py` | DO SKOPIOWANIA | `ufo3/testy/test_negatywy.py` |
| 128 | `claude/ufo3/testy/run_tests.sh` | DO SKOPIOWANIA | `ufo3/testy/run_tests.sh` |
| 129 | `claude/ufo3/PATCH-SKILL-ldek-fabryka.md` | DO SKOPIOWANIA | `ufo3/PATCH-SKILL-ldek-fabryka.md` |
| 130 | `claude/ufo3/prompty/RECENZJA-SLEPA.md` | kopia | `ufo3/prompty/RECENZJA-SLEPA.md` |
| 131 | `claude/ufo3/prompty/PRZEPISYWACZ-BAZA.md` | kopia | `ufo3/prompty/PRZEPISYWACZ-BAZA.md` |
| 132 | `claude/ufo3/prompty/PISARZ-NOWE-PYTANIA.md` | kopia | `ufo3/prompty/PISARZ-NOWE-PYTANIA.md` |
| 133 | `claude/ufo3/prompty/KONWERTER-LEGACY.md` | kopia | `ufo3/prompty/KONWERTER-LEGACY.md` |
| 134 | `claude/ufo3/prompty/KARTA-NOCNEJ-ZMIANY-UFO3.md` | kopia | `ufo3/prompty/KARTA-NOCNEJ-ZMIANY-UFO3.md` |
| 135 | `claude/ufo3/scripts/ufo3_templates.py` | gdzie indziej | mózg `skills/ldek-fabryka/scripts/` (wersja używana w skillu) |
| 136 | `claude/ufo3/scripts/ufo3_audit.py` | gdzie indziej | mózg `skills/ldek-fabryka/scripts/` (wersja używana w skillu) |
| 137 | `claude/ufo3/scripts/ufo3_build.py` | gdzie indziej | mózg `skills/ldek-fabryka/scripts/` (wersja używana w skillu) |
| 138 | `claude/ufo3/scripts/ufo3_contract.py` | gdzie indziej | mózg `skills/ldek-fabryka/scripts/` (wersja używana w skillu) |
| 139 | `claude/RAPORT-PROTETYKA-CEM.md` | DO SKOPIOWANIA | `RAPORT-PROTETYKA-CEM.md` |
| 140 | `claude/STAN-SESJE-I-PROFILE-2026-10-08.md` | DO SKOPIOWANIA | `STAN-SESJE-I-PROFILE-2026-10-08.md` |
| 141 | `claude/UFO-3.0-CURSOR-POPRAWKI-2026-10-07.md` | DO SKOPIOWANIA | `UFO-3.0-CURSOR-POPRAWKI-2026-10-07.md` |
| 142 | `claude/UFO-3.0-FABRYKA-README.md` | DO SKOPIOWANIA | `UFO-3.0-FABRYKA-README.md` |
| 143 | `claude/UFO-3.0-PROMPTY-PRODUKTOWE.md` | DO SKOPIOWANIA | `UFO-3.0-PROMPTY-PRODUKTOWE.md` |
| 144 | `claude/UFO-3.0-UNIFIKACJA-SZABLONY.md` | DO SKOPIOWANIA | `UFO-3.0-UNIFIKACJA-SZABLONY.md` |
| 145 | `claude/UFO-3.0-CURSOR-UI-PREMIUM.md` | DO SKOPIOWANIA | `UFO-3.0-CURSOR-UI-PREMIUM.md` |
| 146 | `claude/UFO-3.0-STANDARD.md` | gdzie indziej | mózg `skills/ldek-fabryka/references/ufo3/STANDARD-UFO-3.0.md` (3.0.2, ta sama wersja) |
| 147 | `claude/PLAN-ZABEZPIECZENIE-BAZY-PYTAN.md` | DO SKOPIOWANIA | `PLAN-ZABEZPIECZENIE-BAZY-PYTAN.md` |
| 148 | `claude/STAN-UFO-2026-09-09.md` | DO SKOPIOWANIA | `STAN-UFO-2026-09-09.md` |
| 149 | `claude/PROTOKOL-UFO-PRZEBUDOWA.md` | DO SKOPIOWANIA | `PROTOKOL-UFO-PRZEBUDOWA.md` |
| 150 | `claude/UFO-CHS-10-PRZEGLAD.md` | DO SKOPIOWANIA | `UFO-CHS-10-PRZEGLAD.md` |
| 151 | `claude/UFO-CHS-11-PRZEGLAD.md` | DO SKOPIOWANIA | `UFO-CHS-11-PRZEGLAD.md` |
| 152 | `claude/PROMPT-CURSOR-KROK-11.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-KROK-11.md` |
| 153 | `claude/ZENITLABS-STRONA-COPY-v2.md` | DO SKOPIOWANIA | `ZENITLABS-STRONA-COPY-v2.md` |
| 154 | `claude/UFO-CHS-03-PRZEGLAD.md` | DO SKOPIOWANIA | `UFO-CHS-03-PRZEGLAD.md` |
| 155 | `claude/BRAMKA-UFO-KROK6.md` | DO SKOPIOWANIA | `BRAMKA-UFO-KROK6.md` |
| 156 | `claude/AUDYT-UFO.md` | gdzie indziej | KursNaLDEK `docs/AUDYT-UFO.md` |
| 157 | `claude/PROMPT-CURSOR-AUTOAUDYT-UFO.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-AUTOAUDYT-UFO.md` |
| 158 | `claude/BRAMKA-COPY-AUDYT.md` | DO SKOPIOWANIA | `BRAMKA-COPY-AUDYT.md` |
| 159 | `claude/PROMPTY-CURSOR-STRONA.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-STRONA.md` |
| 160 | `claude/ZDJECIA-MANIFEST.md` | DO SKOPIOWANIA | `ZDJECIA-MANIFEST.md` |
| 161 | `claude/STRONA-COPY.md` | DO SKOPIOWANIA | `STRONA-COPY.md` |
| 162 | `claude/PRODUKT-MATRYCA.md` | gdzie indziej | KursNaLDEK `PRODUKT-MATRYCA.md` |
| 163 | `claude/STRONA-KONCEPCJA.md` | DO SKOPIOWANIA | `STRONA-KONCEPCJA.md` |
| 164 | `claude/PROMPT-CURSOR-PRODUKT-MATRYCA.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-PRODUKT-MATRYCA.md` |
| 165 | `claude/PROMPT-CURSOR-BRAMKA-DOSTEPU.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-BRAMKA-DOSTEPU.md` |
| 166 | `claude/DO-ROZSTRZYGNIECIA-PRZY-SCALANIU-CHS.md` | DO SKOPIOWANIA | `DO-ROZSTRZYGNIECIA-PRZY-SCALANIU-CHS.md` |
| 167 | `claude/POLA-MINOWE-CHS.md` | DO SKOPIOWANIA | `POLA-MINOWE-CHS.md` |
| 168 | `claude/RAPORT-PORANNY-CHS01-25.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-CHS01-25.md` |
| 169 | `claude/PROMPT-CURSOR-KROK-C2-D-SZLIF.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-KROK-C2-D-SZLIF.md` |
| 170 | `claude/PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md` |
| 171 | `claude/PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md` | DO SKOPIOWANIA | `PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md` |
| 172 | `claude/STANDARD-WYJASNIEN.md` | DO SKOPIOWANIA | `STANDARD-WYJASNIEN.md` |
| 173 | `claude/FABRYKA-PREZENTACJI-README.md` | DO SKOPIOWANIA | `FABRYKA-PREZENTACJI-README.md` |
| 174 | `claude/RAPORT-PORANNY-PED01-19.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-PED01-19.md` |
| 175 | `claude/PROMPTY-CURSOR-CEM-v2.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-CEM-v2.md` |
| 176 | `claude/HANDOVER-NASTEPNE-OKNO.md` | DO SKOPIOWANIA | `HANDOVER-NASTEPNE-OKNO.md` |
| 177 | `claude/rejestr-endodoncja.json` | DO SKOPIOWANIA | `rejestr-endodoncja.json` |
| 178 | `claude/RAPORT-PORANNY-END01-24.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-END01-24.md` |
| 179 | `claude/PLAN-CEM-POPRAWKA-2-SOURCE-EXAM.md` | DO SKOPIOWANIA | `PLAN-CEM-POPRAWKA-2-SOURCE-EXAM.md` |
| 180 | `claude/PLAN-CEM-POPRAWKI-PO-REKONESANSIE.md` | DO SKOPIOWANIA | `PLAN-CEM-POPRAWKI-PO-REKONESANSIE.md` |
| 181 | `claude/PROMPTY-CURSOR-CEM.md` | DO SKOPIOWANIA | `PROMPTY-CURSOR-CEM.md` |
| 182 | `claude/PLAN-CEM-IMPLEMENTACJA.md` | DO SKOPIOWANIA | `PLAN-CEM-IMPLEMENTACJA.md` |
| 183 | `claude/rozbroj_material.py` | DO SKOPIOWANIA | `rozbroj_material.py` |
| 184 | `claude/SETUP-FABRYKA.sh` | DO SKOPIOWANIA | `SETUP-FABRYKA.sh` |
| 185 | `claude/KARTA-AGENTA-END.md` | DO SKOPIOWANIA | `KARTA-AGENTA-END.md` |
| 186 | `claude/RAPORT-PORANNY-SLU01-14.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-SLU01-14.md` |
| 187 | `claude/RAPORT-PORANNY-PER07-16.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-PER07-16.md` |
| 188 | `claude/RAPORT-PORANNY-PER02-06.md` | DO SKOPIOWANIA | `RAPORT-PORANNY-PER02-06.md` |
| 189 | `claude/KARTA-NOCNEJ-ZMIANY.md` | DO SKOPIOWANIA | `KARTA-NOCNEJ-ZMIANY.md` |
| 190 | `claude/STAN-PER01.md` | DO SKOPIOWANIA | `STAN-PER01.md` |
| 191 | `claude/STAN-ZAC15.md` | DO SKOPIOWANIA | `STAN-ZAC15.md` |
| 192 | `claude/rejestr-zachowawcza.json` | DO SKOPIOWANIA | `rejestr-zachowawcza.json` |
| 193 | `claude/zac15-arkusz-slepy.txt` | DO SKOPIOWANIA | `zac15-arkusz-slepy.txt` |
| 194 | `claude/STAN-ZAC16.md` | DO SKOPIOWANIA | `STAN-ZAC16.md` |
| 195 | `claude/zac16-arkusz-slepy.md` | DO SKOPIOWANIA | `zac16-arkusz-slepy.md` |
| 196 | `claude/STAN-ZAC17.md` | DO SKOPIOWANIA | `STAN-ZAC17.md` |
| 197 | `claude/STAN-ZAC13.md` | DO SKOPIOWANIA | `STAN-ZAC13.md` |
| 198 | `claude/STAN-ZAC14.md` | DO SKOPIOWANIA | `STAN-ZAC14.md` |
| 199 | `claude/zac10-recenzja-odpowiedzi.txt` | DO SKOPIOWANIA | `zac10-recenzja-odpowiedzi.txt` |
| 200 | `claude/STAN-ZAC10.md` | DO SKOPIOWANIA | `STAN-ZAC10.md` |
| 201 | `claude/STAN-ZAC09.md` | DO SKOPIOWANIA | `STAN-ZAC09.md` |
| 202 | `claude/KARTA-TURY.md` | DO SKOPIOWANIA | `KARTA-TURY.md` |
| 203 | `claude/PROMPTY-LEAN.md` | DO SKOPIOWANIA | `PROMPTY-LEAN.md` |
| 204 | `claude/WORKFLOW-LEAN.md` | DO SKOPIOWANIA | `WORKFLOW-LEAN.md` |
| 205 | `claude/STAN-SRODOWISKA-FABRYKA.md` | DO SKOPIOWANIA | `STAN-SRODOWISKA-FABRYKA.md` |
| 206 | `INSTRUKCJA-OPERATORA.md` | DO SKOPIOWANIA | `_root/INSTRUKCJA-OPERATORA.md` |
| 207 | `ARCHITECTURE.md` | gdzie indziej | KursNaLDEK `docs/ARCHITECTURE.md` |
| 208 | `claude/SCHEMATY-SVG.md` | gdzie indziej | mózg `25-ryciny-i-schematy-svg/ZASADY.md` (ta sama treść, v2 29.11.2026) |
| 209 | `claude/START-IMMUNOLOGIA.md` | kopia | `START-IMMUNOLOGIA.md` |
