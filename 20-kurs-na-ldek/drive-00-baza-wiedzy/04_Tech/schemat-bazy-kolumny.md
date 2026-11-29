# Schemat bazy — kolumny

Snapshot 2026-10-21 z Supabase (`public`). Format linii: `kolumna` typ · null · default · komentarz z bazy (przycięty).

## Użytkownicy i dostęp

### `profiles` — PK: id · 711 wierszy
- `id` uuid
- `display_name` text
- `avatar_initials` text · null
- `current_year` int4 · null · = 1
- `current_track` text · null · = 'stomatologia'::text
- `current_product` text · null · = 'knnp'::text · — knnp | ldek | ldew
- `daily_goal` int4 · null · = 25
- `xp` int4 · null · = 0
- `current_streak` int4 · null · = 0
- `longest_streak` int4 · null · = 0
- `last_active_date` date · null
- `rank_tier` text · null · = 'praktykant'::text
- `notifications_reviews` bool · null · = true
- `notifications_weekly` bool · null · = false
- `theme` text · null · = 'dark'::text
- `stripe_customer_id` text · null
- `subscription_status` text · null · = 'inactive'::text
- `subscription_ends_at` timestamptz · null
- `created_at` timestamptz · null · = now()
- `updated_at` timestamptz · null · = now()
- `exam_date` date · null
- `exam_readiness_score` float8 · null · = 0
- `preferred_session_length` int4 · null · = 25
- `avg_session_hour` float8 · null
- `learning_velocity` float8 · null · = 1.0
- `full_name` text
- `nick` text
- `role` text · null · = 'student'::text
- `default_session_mode` text · null · = 'nauka'::text · — nauka | egzamin | powtorka
- `default_question_count` int4 · null · = 25 · — 10 | 25 | 50
- `questions_answered_total` int4 · null · = 0 · — Licznik lacznej liczby odpowiedzi (do exam readiness).
- `avatar_emoji` text · null
- `last_seen_at` timestamptz · null
- `last_session_question_count` int4 · null · = 25
- `readiness_percentile` numeric · null
- `readiness_cohort_size` int4 · null
- `readiness_user_attempts` int4 · null
- `readiness_computed_at` timestamptz · null
- `show_session_timer` bool · = true
- `show_session_topics` bool · = true
- `last_login_ip` text · null
- `access_revoked_at` timestamptz · null
- `locale` text · = 'pl'::text · — UI locale preference: pl, uk, ru, en
- `protect_cem_pool` bool · = true
- `default_question_source` text · = 'all'::text
- `daily_study_minutes` int4 · = 25
- `average_question_seconds` float4 · null
- `can_switch_product` bool · = false
- `teacher_subject_id` text · null
- **FK:** id → auth.users; teacher_subject_id → subjects

### `user_year_entitlements` — PK: id · 898 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid
- `track` text
- `year` int4
- `access_type` text
- `active` bool · = true
- `stripe_checkout_session_id` text · null
- `stripe_payment_intent_id` text · null
- `granted_at` timestamptz · = now()
- `updated_at` timestamptz · = now()
- `product` text · = 'knnp'::text · — knnp | ldek | ldew — bramka płatności jest per produkt
- `offer_key` text · null · — SKU czasu trwania, np. ldew-365; NULL dla lat KNNP
- `access_days` int4 · null · — Długość płatnego dostępu; NULL = domyślne 45 dni KNNP
- **FK:** user_id → profiles

### `stripe_payments` — PK: id · 939 wierszy
- `id` text
- `customer_id` text · null
- `payment_intent_id` text · null
- `checkout_session_id` text · null
- `amount` int4
- `amount_refunded` int4 · = 0
- `currency` text
- `status` text
- `refunded` bool · = false
- `paid` bool · = false
- `user_id` uuid · null
- `track` text · null
- `year` int4 · null
- `metadata` jsonb · null
- `stripe_created_at` timestamptz
- `synced_at` timestamptz · = now()
- **FK:** user_id → profiles

### `consent_log` — PK: id · 910 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid
- `consent_text` text
- `accepted_at` timestamptz · = now()
- `access_days` int4 · = 45
- **FK:** user_id → profiles

### `account_bans` — PK: id · 4 wierszy
- `id` uuid · = gen_random_uuid()
- `email` text
- `ip_address` text · null
- `user_id` uuid · null
- `reason` text · null
- `banned_by` uuid · null
- `created_at` timestamptz · = now()
- `revoked_at` timestamptz · null
- **FK:** banned_by → profiles; user_id → profiles

### `device_visits` — PK: user_id, visited_on, device_class · 2 078 wierszy
- `user_id` uuid
- `visited_on` date
- `device_class` text
- `last_seen_at` timestamptz · = now()
- `created_at` timestamptz · = now()
- **FK:** user_id → profiles

## Treść: przedmioty, tematy, pytania

### `subjects` — PK: id · 43 wierszy
- `id` text
- `name` text
- `short_name` text
- `icon_name` text · null · = 'book-open'::text
- `year` int4
- `track` text · = 'stomatologia'::text
- `product` text · = 'knnp'::text
- `display_order` int4 · null · = 0
- `created_at` timestamptz · null · = now()

### `topics` — PK: id · 323 wierszy
- `id` text
- `subject_id` text · null
- `name` text
- `display_order` int4 · null · = 0
- `question_count` int4 · null · = 0
- `created_at` timestamptz · null · = now()
- `knowledge_card` text · null · — Pre-drill learning content: {title, content_md, image_url?}
- `tracks` _text · null
- `is_inbox` bool · = false
- `question_count_ref` int4 · = 0 · — Liczba aktywnych pytan ze zrodel REFERENCYJNYCH produktu tego przedmiotu: {cem} dla ldek/ldew, {uczelnia,cem} dla knnp.
- **FK:** subject_id → subjects

### `questions` — PK: id · 20 518 wierszy
- `id` text
- `topic_id` text · null
- `text` text
- `options` jsonb
- `correct_option_id` text
- `explanation` text
- `source_exam` text · null · — Zrodlo egzaminacyjne. NIEWIDOCZNE dla authenticated/anon (grant kolumnowy, 2026-10-10). Czytaj service role. Nowe kolumny questions trzeba d
- `source_code` text · null · — Kod/licznik w zrodle. NIE jest numerem pytania w arkuszu - nie parsuj z niego cem_question_occurrences.question_number.
- `image_url` text · null
- `is_active` bool · null · = true
- `created_at` timestamptz · null · = now()
- `question_type` text · null · = 'single_choice'::text · — single_choice | multi_choice | ordering | image_identify | conversion_drill
- `timer_seconds` int4 · null · — null = no timer, 10 = speed drill, 60 = standard OSCE task
- `learning_outcome` text · null · — Ministerial code e.g. C.U14, A.U1, D.U3
- `correct_order` jsonb · null · — For ordering questions: array of option IDs in correct sequence
- `hotspots` jsonb · null
- `drill_questions` jsonb · null
- `identify_mode` text · null
- `theme_label` text · null · — Szeroka etykieta tematyczna z kontrolowanej listy (np. Osrodkowy uklad nerwowy). Bot wpisuje wartosc dokladnie tak jak na liscie. NULL = pyt
- `subtheme_label` text · null · — Wezsza etykieta podtematyczna, wezsza niz topic_id, dobierana przez bota z tresci pytania (np. Nerw trojdzielny V dla pytania o V/2 w topic 
- `batch_label` text · null · — Identyfikator zestawu/egzaminu, format e_<kod_przedmiotu>_<rok>/<termin> (np. e_anat_2025/1). NULL = pytanie autorskie/bez przypisania, w UI
- `disable_option_shuffle` bool · = false
- `tracks` _text · null · — NULL = pytanie wspólne (oba kierunki). ARRAY[...] = tylko wymienione kierunki. Lustro topics.tracks na poziomie pytania.
- `source` question_source · = 'own'::question_source · — Rodzaj pochodzenia: own (fabryka) | cem (oficjalny arkusz) | uczelnia (kolokwium). Zrodlo prawdy dla filtrow i statystyk.
- `first_seen_session` text · null
- `repeat_count` int2 · = 0
- `explanation_status` text · = 'reviewed'::text
- `content_hash` text · null · = md5(lower(regexp_replace(text, '[^[:alnum:]]+'::text, ''::te
- `reserve_bucket` int2 · null · = ((abs((hashtext(id))::bigint) % (100)::bigint))::smallint · — Deterministyczny kubelek 0-99 z hasha id. Kolumna generowana - nie wstawiaj jej i nie aktualizuj recznie. Rezerwa puli referencyjnej to buck
- `explanation_blocks` jsonb · null
- `explanation_legacy` text · null
- `blocks_status` text · = 'none'::text
- `blocks_source` text · null
- `blocks_updated_at` timestamptz · null
- **FK:** first_seen_session → cem_sessions; topic_id → topics

### `question_edits` — PK: id · 3 559 wierszy
- `id` uuid · = gen_random_uuid()
- `question_id` text
- `editor_id` uuid · null
- `editor_role` text
- `report_id` uuid · null
- `changes` jsonb
- `created_at` timestamptz · = now()
- **FK:** editor_id → profiles; question_id → questions; report_id → error_reports

### `error_reports` — PK: id · 633 wierszy
- `id` uuid · = gen_random_uuid()
- `question_id` text · null
- `user_id` uuid · null
- `category` text
- `description` text
- `status` text · null · = 'pending'::text
- `admin_response` text · null
- `created_at` timestamptz · null · = now()
- `resolved_at` timestamptz · null
- `notification_read_at` timestamptz · null
- `block` text · null
- `block_ref` text · null
- **FK:** question_id → questions; user_id → profiles

### `question_discussions` — PK: id · 34 wierszy
- `id` uuid · = gen_random_uuid()
- `question_id` text · null
- `user_id` uuid · null
- `content` text
- `upvotes` int4 · null · = 0
- `created_at` timestamptz · null · = now()
- `is_deleted` bool · null · = false
- **FK:** question_id → questions; user_id → profiles

### `saved_questions` — PK: id · 29 822 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid
- `question_id` text
- `note` text · null
- `created_at` timestamptz · null · = now()
- **FK:** question_id → questions; user_id → profiles

### `cem_sessions` — PK: id · 15 wierszy
- `id` text
- `product` text
- `short_code` text
- `label` text
- `ordinal` int4 · null
- `held_on` date · null
- `total_questions` int4 · = 0
- `is_published` bool · = false
- `created_at` timestamptz · = now()

### `cem_question_occurrences` — PK: cem_session_id, question_id · 868 wierszy
- `cem_session_id` text
- `question_id` text
- `question_number` int4 · null
- **FK:** cem_session_id → cem_sessions; question_id → questions

### `takeaway_reviews` — PK: user_id, question_id · 0 wierszy
- `user_id` uuid
- `question_id` text
- `box` int2 · = 1
- `next_review` timestamptz
- `last_grade` text
- `reviewed_at` timestamptz · = now()
- **FK:** question_id → questions; user_id → profiles

## Nauka i sesje

### `study_sessions` — PK: id · 120 749 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `subject_id` text · null
- `mode` text
- `total_questions` int4
- `correct_answers` int4 · null · = 0
- `accuracy` float8 · null
- `duration_seconds` int4 · null
- `xp_earned` int4 · null · = 0
- `started_at` timestamptz · null · = now()
- `completed_at` timestamptz · null
- `is_completed` bool · null · = false
- `question_ids` jsonb · null · = '[]'::jsonb
- `antares_insights` jsonb · null
- `reserve_question_ids` jsonb · null · = '[]'::jsonb
- `session_insights` jsonb · null · — ANTARES: insighty sesji + examReadiness (JSONB)
- `topic_id` text · null
- `source_filter` text · = 'all'::text
- `session_kind` text · = 'intelligent'::text
- `scheduler_version` text · = 'legacy-v1'::text
- `engine_variant` text · = 'control'::text
- `plan_snapshot` jsonb · null
- `memory_parameter_set_id` uuid · null
- `target_retention` float4 · null
- `maximum_interval` int4 · null
- `experiment_key` text · null
- `experiment_bucket` int4 · null
- `experiment_rollout_percent` int4 · null
- `feedback_experiment_variant` text · null
- `daily_plan_experiment_variant` text · null
- `memory_fallback` bool · = false
- **FK:** memory_parameter_set_id → fsrs_parameter_sets; subject_id → subjects; topic_id → topics; user_id → profiles

### `session_answers` — PK: id · 3 168 672 wierszy
- `id` uuid · = gen_random_uuid()
- `session_id` uuid · null
- `question_id` text · null
- `selected_option_id` text
- `is_correct` bool
- `confidence` text · null
- `time_spent_seconds` int4 · null
- `question_order` int4 · null
- `answered_at` timestamptz · null · = now()
- `is_first_exposure` bool · null · = true
- `rating_source` text · null
- `fsrs_applied` bool · = false
- `scheduler_version` text · null
- `fsrs_rating` int2 · null
- `state_before` text · null
- `state_after` text · null
- `retrievability_before` float4 · null
- `retrievability_after` float4 · null
- `stability_before` float4 · null
- `stability_after` float4 · null
- `difficulty_before` float4 · null
- `difficulty_after` float4 · null
- `fsrs_snapshot_before` jsonb · null
- `fsrs_snapshot_after` jsonb · null
- `processing_completed_at` timestamptz · null
- `processing_result` jsonb · null
- `memory_fallback` bool · = false
- `due_before` timestamptz · null
- `due_after` timestamptz · null
- `feedback_variant` text · null
- `feedback_dwell_seconds` float4 · null
- `confidence_latency_ms` int4 · null
- `too_fast` bool · = false
- **FK:** question_id → questions; session_id → study_sessions

### `user_question_progress` — PK: id · 1 257 266 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `question_id` text · null
- `stability` float8 · null · = 0
- `difficulty_rating` float8 · null · = 0.3
- `elapsed_days` int4 · null · = 0
- `scheduled_days` int4 · null · = 0
- `reps` int4 · null · = 0
- `lapses` int4 · null · = 0
- `state` text · null · = 'new'::text
- `next_review` timestamptz · null
- `times_answered` int4 · null · = 0
- `times_correct` int4 · null · = 0
- `last_answered_at` timestamptz · null
- `last_confidence` text · null
- `correct_streak` int4 · null · = 0
- `wrong_streak` int4 · null · = 0
- `is_leech` bool · null · = false
- `leech_count` int4 · null · = 0
- `avg_time_seconds` float8 · null
- `last_rating` text · null
- `learning_steps` int4 · = 0
- **FK:** question_id → questions; user_id → profiles

### `topic_mastery_cache` — PK: id · 18 955 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `topic_id` text · null
- `total_questions` int4 · null · = 0
- `seen_questions` int4 · null · = 0
- `coverage_ratio` float8 · null · = 0
- `total_answers` int4 · null · = 0
- `correct_answers` int4 · null · = 0
- `accuracy` float8 · null · = 0
- `avg_retrievability` float8 · null · = 1.0
- `mastery_score` float8 · null · = 0
- `weakness_rank` int4 · null
- `questions_last_7d` int4 · null · = 0
- `accuracy_last_7d` float8 · null
- `trend` text · null · = 'stable'::text
- `leech_count` int4 · null · = 0
- `calculated_at` timestamptz · null · = now()
- `ref_total` int4 · = 0
- `ref_seen` int4 · = 0
- `ref_correct` int4 · = 0
- **FK:** topic_id → topics; user_id → profiles

### `learning_events` — PK: id · 3 617 892 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `event_type` text
- `payload` jsonb · null · = '{}'::jsonb
- `created_at` timestamptz · null · = now()
- `event_schema_version` int2 · = 1
- `session_id` uuid · null
- `answer_id` uuid · null
- `question_id` text · null
- `subject_id` text · null
- `topic_id` text · null
- `session_kind` text · null
- `is_first_exposure` bool · null
- `scheduler_version` text · null
- `fsrs_applied` bool · null
- `fsrs_rating` int2 · null
- **FK:** answer_id → session_answers; question_id → questions; session_id → study_sessions; subject_id → subjects; topic_id → topics; user_id → profiles

### `study_blocks` — PK: subject_id, code · 17 wierszy
- `subject_id` text
- `code` text
- `topic_id` text · null
- `title` text
- `display_order` int4
- **FK:** subject_id → subjects; topic_id → topics

## Silnik ANTARES / FSRS / eksperymenty

### `fsrs_parameter_sets` — PK: id · 1 wierszy
- `id` uuid · = gen_random_uuid()
- `scheduler_version` text
- `scope` text
- `product` text · null
- `track` text · null
- `user_id` uuid · null
- `weights` jsonb
- `request_retention` float4 · = 0.9
- `maximum_interval` int4 · = 3650
- `sample_size` int4 · = 0
- `log_loss` float4 · null
- `rmse_bins` float4 · null
- `optimized_at` timestamptz · = now()
- `active` bool · = false
- `metadata` jsonb · = '{}'::jsonb
- **FK:** user_id → profiles

### `user_question_memory_v2` — PK: user_id, question_id, scheduler_version · 1 227 372 wierszy
- `user_id` uuid
- `question_id` text
- `scheduler_version` text
- `parameter_set_id` uuid · null
- `state` text · = 'new'::text
- `stability` float4 · = 0
- `difficulty` float4 · = 0.3
- `elapsed_days` int4 · = 0
- `scheduled_days` int4 · = 0
- `learning_steps` int4 · = 0
- `reps` int4 · = 0
- `lapses` int4 · = 0
- `next_review` timestamptz · null
- `last_answered_at` timestamptz · null
- `last_rating` int2 · null
- `source` text · = 'live'::text
- `updated_at` timestamptz · = now()
- **FK:** parameter_set_id → fsrs_parameter_sets; question_id → questions; user_id → profiles

### `session_answer_memory_projections` — PK: answer_id, scheduler_version · 481 680 wierszy
- `answer_id` uuid
- `user_id` uuid
- `question_id` text
- `scheduler_version` text
- `parameter_set_id` uuid · null
- `model_role` text · = 'shadow'::text
- `fsrs_rating` int2
- `state_before` text
- `state_after` text
- `retrievability_before` float4
- `retrievability_after` float4
- `stability_before` float4
- `stability_after` float4
- `difficulty_before` float4
- `difficulty_after` float4
- `learning_steps_before` int4 · = 0
- `learning_steps_after` int4 · = 0
- `snapshot_before` jsonb · null
- `snapshot_after` jsonb · null
- `due_before` timestamptz · null
- `due_after` timestamptz · null
- `created_at` timestamptz · = now()
- **FK:** answer_id → session_answers; parameter_set_id → fsrs_parameter_sets; question_id → questions; user_id → profiles

### `learning_experiment_configs` — PK: experiment_key · 3 wierszy
- `experiment_key` text
- `scheduler_version` text
- `rollout_percent` int4 · = 0
- `active` bool · = false
- `guardrails` jsonb · = '{}'::jsonb
- `updated_at` timestamptz · = now()
- `updated_by` text · null

### `learning_experiment_assignments` — PK: user_id, experiment_key · 0 wierszy
- `user_id` uuid
- `experiment_key` text
- `bucket` int4
- `variant` text
- `rollout_percent` int4
- `assigned_at` timestamptz · = now()
- **FK:** experiment_key → learning_experiment_configs; user_id → profiles

### `learning_experiment_rollouts` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `experiment_key` text
- `from_percent` int4
- `to_percent` int4
- `decision` text
- `metrics` jsonb · = '{}'::jsonb
- `applied_at` timestamptz · = now()
- `applied_by` text · null
- **FK:** experiment_key → learning_experiment_configs

### `concepts` — PK: id · 3 335 wierszy
- `id` uuid · = gen_random_uuid()
- `subject_id` text
- `topic_id` text · null
- `parent_id` uuid · null
- `slug` text
- `name` text
- `description` text · null
- `source` text · = 'manual'::text
- `is_active` bool · = true
- `created_at` timestamptz · = now()
- `updated_at` timestamptz · = now()
- **FK:** parent_id → concepts; subject_id → subjects; topic_id → topics

### `question_concepts` — PK: question_id, concept_id · 20 703 wierszy
- `question_id` text
- `concept_id` uuid
- `relation` text · = 'primary'::text
- `weight` float4 · = 1
- `source` text · = 'manual'::text
- `reviewed_by` uuid · null
- `reviewed_at` timestamptz · null
- `created_at` timestamptz · = now()
- **FK:** concept_id → concepts; question_id → questions; reviewed_by → profiles

### `user_concept_state` — PK: user_id, concept_id · 96 019 wierszy
- `user_id` uuid
- `concept_id` uuid
- `exposures` int4 · = 0
- `correct_answers` int4 · = 0
- `mastery_score` float4 · = 0
- `avg_retrievability` float4 · = 0
- `leech_count` int4 · = 0
- `last_seen_at` timestamptz · null
- `next_transfer_due` timestamptz · null
- `updated_at` timestamptz · = now()
- **FK:** concept_id → concepts; user_id → profiles

### `user_concept_attempts` — PK: answer_id, concept_id · 860 581 wierszy
- `answer_id` uuid
- `user_id` uuid
- `concept_id` uuid
- `is_correct` bool
- `retrievability` float4
- `is_leech` bool
- `attempted_at` timestamptz
- **FK:** answer_id → session_answers; concept_id → concepts; user_id → profiles

### `maintenance_runs` — PK: key · 1 wierszy
- `key` text
- `applied_at` timestamptz · = now()
- `details` jsonb · null

## Grywalizacja

### `achievements` — PK: id · 12 wierszy
- `id` text
- `name` text
- `description` text
- `icon_name` text · null · = 'award'::text
- `category` text · null
- `target_value` int4 · null · = 1
- `xp_reward` int4 · null · = 0

### `user_achievements` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `achievement_id` text · null
- `progress` int4 · null · = 0
- `unlocked` bool · null · = false
- `unlocked_at` timestamptz · null
- **FK:** achievement_id → achievements; user_id → profiles

### `daily_challenges` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `challenge_date` date
- `subject_id` text · null
- `description` text
- `target_questions` int4 · null · = 15
- `target_accuracy` float8 · null · = 0.7
- `xp_reward` int4 · null · = 50
- `challenge_type` text · null · = 'daily'::text
- **FK:** subject_id → subjects

### `user_challenge_progress` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `user_id` uuid · null
- `challenge_id` uuid · null
- `questions_answered` int4 · null · = 0
- `accuracy` float8 · null
- `completed` bool · null · = false
- `completed_at` timestamptz · null
- **FK:** challenge_id → daily_challenges; user_id → profiles

## Fiszki i notatki

### `flashcards` — PK: id · 1 388 wierszy
- `id` text
- `subject_id` text
- `block_code` text
- `topic_id` text · null
- `card_type` text
- `is_frequent` bool · = false
- `front` text
- `back` jsonb
- `keywords` jsonb
- `pages` text · null
- `content_hash` text
- `is_active` bool · = true
- `created_at` timestamptz · = now()
- `updated_at` timestamptz · = now()
- **FK:** subject_id → subjects; subject_id,block_code → study_blocks; topic_id → topics

### `flashcard_reviews` — PK: user_id, card_id · 410 wierszy
- `user_id` uuid
- `card_id` text
- `state` int2 · = 0
- `stability` float4 · = 0
- `difficulty` float4 · = 0
- `elapsed_days` int4 · = 0
- `scheduled_days` int4 · = 0
- `learning_steps` int4 · = 0
- `reps` int4 · = 0
- `lapses` int4 · = 0
- `due` timestamptz · = now()
- `last_review` timestamptz · null
- `last_rating` int2 · null
- `updated_at` timestamptz · = now()
- **FK:** card_id → flashcards; user_id → auth.users

### `flashcard_review_log` — PK: id · 755 wierszy
- `id` int8
- `user_id` uuid
- `card_id` text
- `rating` int2
- `suggested` int2 · null
- `answer_text` text · null
- `matched_groups` _int2 · = '{}'::smallint[]
- `scored_groups` int2
- `state_before` int2
- `elapsed_days` int4 · = 0
- `duration_ms` int4 · null
- `reviewed_at` timestamptz · = now()
- `review_id` uuid · null
- **FK:** card_id → flashcards; user_id → auth.users

### `notes` — PK: id · 18 wierszy
- `id` text
- `subject_id` text
- `block_code` text
- `slug` text
- `title` text
- `subtitle` text · null
- `source_ref` text · null
- `pages` text · null
- `version` text
- `md` text
- `toc` jsonb · = '[]'::jsonb
- `word_count` int4 · = 0
- `content_hash` text
- `display_order` int4
- `is_published` bool · = false
- `updated_at` timestamptz · = now()
- `tags` _text · = '{}'::text[]
- `tags_manual` bool · = false
- **FK:** subject_id → subjects; subject_id,block_code → study_blocks

### `note_progress` — PK: user_id, note_id · 109 wierszy
- `user_id` uuid
- `note_id` text
- `last_section` text · null
- `read_sections` _text · = '{}'::text[]
- `answers_opened` int4 · = 0
- `updated_at` timestamptz · = now()
- **FK:** note_id → notes; user_id → auth.users

## Farmakologia i mapa ciała

### `drugs` — PK: id · 1 502 wierszy
- `id` text
- `subject_id` text
- `name` text
- `name_norm` text
- `aliases` _text · = '{}'::text[]
- `group_name` text · null
- `mechanism` text · null
- `effect` text · null
- `indications` _text · = '{}'::text[]
- `adverse_effects` _text · = '{}'::text[]
- `contraindications` _text · = '{}'::text[]
- `interactions` _text · = '{}'::text[]
- `dental_note` text · null
- `is_frequent` bool · = false
- `pages` text · null
- `blocks` _text · = '{}'::text[]
- `is_active` bool · = true
- **FK:** subject_id → subjects

### `drug_targets` — PK: id · 492 wierszy
- `id` text
- `subject_id` text
- `name` text
- `kind` text
- `location` text · null
- `signal` text · null
- `effect` text · null
- `ligand` text · null
- `blocks` _text · = '{}'::text[]
- `is_active` bool · = true
- **FK:** subject_id → subjects

### `drug_target_links` — PK: drug_id, target_id, action · 2 061 wierszy
- `drug_id` text
- `target_id` text
- `action` text
- **FK:** drug_id → drugs; target_id → drug_targets

### `drug_cards` — PK: drug_id, card_id · 8 961 wierszy
- `drug_id` text
- `card_id` text
- `kind` text · = 'karta'::text
- **FK:** card_id → flashcards; drug_id → drugs

### `drug_question_links` — PK: drug_id, question_id · 5 238 wierszy
- `drug_id` text
- `question_id` text
- **FK:** drug_id → drugs; question_id → questions

### `body_map_nodes` — PK: id · 30 wierszy
- `id` text
- `subject_id` text
- `level` int2
- `parents` _text · = '{}'::text[]
- `title` text
- `short_title` text
- `svg_path` text
- `svg_hash` text
- `attribution` text
- `intro` jsonb
- `quiz_template` text
- `display_order` int4
- `is_active` bool · = true
- **FK:** subject_id → subjects

### `body_map_hotspots` — PK: id · 176 wierszy
- `id` text
- `node_id` text
- `name` text
- `kind` text · null
- `opens` text · null
- `targets` _text
- **FK:** node_id → body_map_nodes; opens → body_map_nodes

### `body_map_hotspot_drugs` — PK: hotspot_id, target_key, drug_id · 7 730 wierszy
- `hotspot_id` text
- `target_key` text
- `drug_id` text
- `action` text · = ''::text
- **FK:** drug_id → drugs; hotspot_id → body_map_hotspots

### `body_map_tissues` — PK: id · 8 wierszy
- `id` text
- `name` text
- `description` text · null
- `drug_ids` _text

### `body_map_reviews` — PK: id · 2 wierszy
- `id` int8
- `node_id` text
- `hotspot_id` text · null
- `author_id` uuid
- `status` text
- `comment` text · null
- `pin_x` float4 · null
- `pin_y` float4 · null
- `svg_hash` text
- `created_at` timestamptz · = now()
- `resolved_at` timestamptz · null
- `resolved_by` uuid · null
- **FK:** author_id → auth.users; hotspot_id → body_map_hotspots; node_id → body_map_nodes; resolved_by → auth.users

## Praktyka (PMS / materiały)

### `practices` — PK: id · 1 wierszy
- `id` uuid · = gen_random_uuid()
- `owner_id` uuid
- `name` text
- `city` text · null
- `voivodeship` text · null
- `monthly_station_cost` numeric · null
- `station_hours_per_month` numeric · null · = 160
- `station_cost_per_hour` numeric · null
- `doctor_rate_per_hour` numeric · null
- `assistant_rate_per_hour` numeric · null
- `created_at` timestamptz · null · = now()
- `updated_at` timestamptz · null · = now()
- **FK:** owner_id → auth.users

### `material_catalog` — PK: id · 10 wierszy
- `id` uuid · = gen_random_uuid()
- `practice_id` uuid
- `name` text
- `unit_label` text
- `unit_cost` numeric
- `is_default` bool · null · = false
- `created_at` timestamptz · null · = now()
- **FK:** practice_id → practices

### `procedures` — PK: id · 4 wierszy
- `id` uuid · = gen_random_uuid()
- `practice_id` uuid
- `name` text
- `price` numeric
- `duration_minutes` int4
- `assistant_share` numeric · null · = 1.0
- `created_at` timestamptz · null · = now()
- `updated_at` timestamptz · null · = now()
- **FK:** practice_id → practices

### `procedure_materials` — PK: id · 11 wierszy
- `id` uuid · = gen_random_uuid()
- `procedure_id` uuid
- `material_id` uuid
- `default_quantity` numeric · = 1
- **FK:** material_id → material_catalog; procedure_id → procedures

### `procedure_logs` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `practice_id` uuid
- `procedure_id` uuid
- `performed_at` date · = CURRENT_DATE
- `snap_price` numeric
- `snap_station_cost` numeric
- `snap_labor_cost` numeric
- `snap_material_cost` numeric
- `snap_total_cost` numeric
- `snap_margin_pln` numeric
- `snap_margin_pct` numeric
- `note` text · null
- `created_by` uuid · null
- `created_at` timestamptz · null · = now()
- **FK:** created_by → auth.users; practice_id → practices; procedure_id → procedures

### `log_material_usage` — PK: id · 0 wierszy
- `id` uuid · = gen_random_uuid()
- `log_id` uuid
- `material_name` text
- `quantity` numeric
- `unit_cost` numeric
- `line_cost` numeric
- **FK:** log_id → procedure_logs
