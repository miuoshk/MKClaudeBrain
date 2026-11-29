# Schemat bazy — przegląd

Projekt Supabase **Kurs na LDEK** (`unfcpipxraiyacyzqanh`, eu-central-1, Postgres 17). Snapshot: 2026-10-21. 58 tabel w schemacie `public`, wszystkie z włączonym RLS.

Liczby wierszy to stan z dnia snapshotu, orientacyjnie. Pełna lista kolumn: `schemat-bazy-kolumny.md`. Reguły pisania do bazy (INSERT-y pytań, `question_count`, zakazy): `03_Pipeline pytań/zasady-pipeline-pytan.md`.

## Użytkownicy i dostęp

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `profiles` | 711 | 49 | id → auth.users; teacher_subject_id → subjects |
| `user_year_entitlements` | 898 | 13 | user_id → profiles |
| `stripe_payments` | 939 | 16 | user_id → profiles |
| `consent_log` | 910 | 5 | user_id → profiles |
| `account_bans` | 4 | 8 | banned_by → profiles; user_id → profiles |
| `device_visits` | 2 078 | 5 | user_id → profiles |

## Treść: przedmioty, tematy, pytania

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `subjects` | 43 | 9 | — |
| `topics` | 323 | 10 | subject_id → subjects |
| `questions` | 20 518 | 34 | first_seen_session → cem_sessions; topic_id → topics |
| `question_edits` | 3 559 | 7 | editor_id → profiles; question_id → questions; report_id → error_reports |
| `error_reports` | 633 | 12 | question_id → questions; user_id → profiles |
| `question_discussions` | 34 | 7 | question_id → questions; user_id → profiles |
| `saved_questions` | 29 822 | 5 | question_id → questions; user_id → profiles |
| `cem_sessions` | 15 | 9 | — |
| `cem_question_occurrences` | 868 | 3 | cem_session_id → cem_sessions; question_id → questions |
| `takeaway_reviews` | 0 | 6 | question_id → questions; user_id → profiles |

## Nauka i sesje

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `study_sessions` | 120 749 | 31 | memory_parameter_set_id → fsrs_parameter_sets; subject_id → subjects; topic_id → topics; user_id → profiles |
| `session_answers` | 3 168 672 | 33 | question_id → questions; session_id → study_sessions |
| `user_question_progress` | 1 257 266 | 22 | question_id → questions; user_id → profiles |
| `topic_mastery_cache` | 18 955 | 20 | topic_id → topics; user_id → profiles |
| `learning_events` | 3 617 892 | 16 | answer_id → session_answers; question_id → questions; session_id → study_sessions; subject_id → subjects; topic_id → topics; user_id → profiles |
| `study_blocks` | 17 | 5 | subject_id → subjects; topic_id → topics |

## Silnik ANTARES / FSRS / eksperymenty

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `fsrs_parameter_sets` | 1 | 15 | user_id → profiles |
| `user_question_memory_v2` | 1 227 372 | 17 | parameter_set_id → fsrs_parameter_sets; question_id → questions; user_id → profiles |
| `session_answer_memory_projections` | 481 680 | 22 | answer_id → session_answers; parameter_set_id → fsrs_parameter_sets; question_id → questions; user_id → profiles |
| `learning_experiment_configs` | 3 | 7 | — |
| `learning_experiment_assignments` | 0 | 6 | experiment_key → learning_experiment_configs; user_id → profiles |
| `learning_experiment_rollouts` | 0 | 8 | experiment_key → learning_experiment_configs |
| `concepts` | 3 335 | 11 | parent_id → concepts; subject_id → subjects; topic_id → topics |
| `question_concepts` | 20 703 | 8 | concept_id → concepts; question_id → questions; reviewed_by → profiles |
| `user_concept_state` | 96 019 | 10 | concept_id → concepts; user_id → profiles |
| `user_concept_attempts` | 860 581 | 7 | answer_id → session_answers; concept_id → concepts; user_id → profiles |
| `maintenance_runs` | 1 | 3 | — |

## Grywalizacja

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `achievements` | 12 | 7 | — |
| `user_achievements` | 0 | 6 | achievement_id → achievements; user_id → profiles |
| `daily_challenges` | 0 | 8 | subject_id → subjects |
| `user_challenge_progress` | 0 | 7 | challenge_id → daily_challenges; user_id → profiles |

## Fiszki i notatki

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `flashcards` | 1 388 | 14 | subject_id → subjects; subject_id,block_code → study_blocks; topic_id → topics |
| `flashcard_reviews` | 410 | 14 | card_id → flashcards; user_id → auth.users |
| `flashcard_review_log` | 755 | 13 | card_id → flashcards; user_id → auth.users |
| `notes` | 18 | 18 | subject_id → subjects; subject_id,block_code → study_blocks |
| `note_progress` | 109 | 6 | note_id → notes; user_id → auth.users |

## Farmakologia i mapa ciała

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `drugs` | 1 502 | 17 | subject_id → subjects |
| `drug_targets` | 492 | 10 | subject_id → subjects |
| `drug_target_links` | 2 061 | 3 | drug_id → drugs; target_id → drug_targets |
| `drug_cards` | 8 961 | 3 | card_id → flashcards; drug_id → drugs |
| `drug_question_links` | 5 238 | 2 | drug_id → drugs; question_id → questions |
| `body_map_nodes` | 30 | 13 | subject_id → subjects |
| `body_map_hotspots` | 176 | 6 | node_id → body_map_nodes; opens → body_map_nodes |
| `body_map_hotspot_drugs` | 7 730 | 4 | drug_id → drugs; hotspot_id → body_map_hotspots |
| `body_map_tissues` | 8 | 4 | — |
| `body_map_reviews` | 2 | 12 | author_id → auth.users; hotspot_id → body_map_hotspots; node_id → body_map_nodes; resolved_by → auth.users |

## Praktyka (PMS / materiały)

| tabela | wiersze | kolumny | klucze obce (kolumna → tabela) |
|---|---:|---:|---|
| `practices` | 1 | 12 | owner_id → auth.users |
| `material_catalog` | 10 | 7 | practice_id → practices |
| `procedures` | 4 | 8 | practice_id → practices |
| `procedure_materials` | 11 | 4 | material_id → material_catalog; procedure_id → procedures |
| `procedure_logs` | 0 | 14 | created_by → auth.users; practice_id → practices; procedure_id → procedures |
| `log_material_usage` | 0 | 6 | log_id → procedure_logs |