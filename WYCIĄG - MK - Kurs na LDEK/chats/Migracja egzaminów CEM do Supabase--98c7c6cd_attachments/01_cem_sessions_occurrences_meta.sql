-- 01: metadane sesji CEM i wystąpień pytań na arkuszach
-- Zero zmian w istniejących danych poza oznaczeniem starych wystąpień jako 'legacy'.

alter table public.cem_sessions
  add column if not exists exam_kind text not null default 'ldek',
  add column if not exists season text,
  add column if not exists duration_minutes integer,
  add column if not exists pass_threshold_pct numeric(5,2) not null default 56,
  add column if not exists source_url text,
  add column if not exists updated_at timestamptz not null default now();

alter table public.cem_sessions
  add constraint cem_sessions_exam_kind_chk check (exam_kind in ('ldek','ldep','lek','lep','ldew','lew')),
  add constraint cem_sessions_season_chk check (season is null or season in ('wiosna','jesien')),
  add constraint cem_sessions_duration_chk check (duration_minutes is null or duration_minutes > 0),
  add constraint cem_sessions_threshold_chk check (pass_threshold_pct between 0 and 100);

alter table public.cem_question_occurrences
  add column if not exists official_key text,
  add column if not exists is_voided boolean not null default false,
  add column if not exists match_method text,
  add column if not exists match_score real,
  add column if not exists created_at timestamptz not null default now();

alter table public.cem_question_occurrences
  add constraint cem_occ_official_key_chk check (official_key is null or official_key in ('a','b','c','d','e')),
  add constraint cem_occ_match_method_chk check (match_method is null or match_method in ('legacy','hash_v2','new','non_cem_hit','fuzzy_confirmed'));

-- dotychczasowe 868 wpisów: dopasowane starym hashem (sam rdzeń), bez numerów
update public.cem_question_occurrences set match_method = 'legacy' where match_method is null;

-- duplikaty: wskazanie pytania głównego
alter table public.questions
  add column if not exists duplicate_of text references public.questions(id) on delete set null;
create index if not exists questions_duplicate_of_idx on public.questions (duplicate_of) where duplicate_of is not null;

-- admin widzi i edytuje także nieopublikowane sesje
create policy cem_sessions_admin_read on public.cem_sessions
  for select to authenticated using (private.is_admin_or_moderator((select auth.uid())));
create policy cem_sessions_admin_update on public.cem_sessions
  for update to authenticated using (private.is_admin_or_moderator((select auth.uid())))
  with check (private.is_admin_or_moderator((select auth.uid())));
create policy cem_occ_admin_read on public.cem_question_occurrences
  for select to authenticated using (private.is_admin_or_moderator((select auth.uid())));
