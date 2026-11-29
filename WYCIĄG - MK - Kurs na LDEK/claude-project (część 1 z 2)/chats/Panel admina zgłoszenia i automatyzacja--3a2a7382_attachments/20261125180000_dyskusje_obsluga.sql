-- Skrzynka → Dyskusje: odhaczanie wątków jako obsłużonych.
--
-- Do tej pory zakładka nie miała stanu „zrobione”, a plakietka liczyła komentarze z 24 h.
-- Teraz każdy komentarz ma `admin_handled_at`; wątek (pytanie) jest otwarty, dopóki ma
-- choć jeden komentarz bez tej daty. Komentarze kadry (admin/moderator) są obsłużone od razu.

alter table public.question_discussions
  add column if not exists admin_handled_at timestamptz,
  add column if not exists admin_handled_by uuid references public.profiles(id) on delete set null;

comment on column public.question_discussions.admin_handled_at is
  'Kiedy kadra oznaczyła komentarz jako obsłużony (null = czeka w Skrzynce). Komentarze kadry dostają datę przy wstawieniu.';

create index if not exists question_discussions_open_idx
  on public.question_discussions (created_at desc)
  where admin_handled_at is null and is_deleted is not true;

-- Student nie może sam „odhaczyć” swojego komentarza (polityka UPDATE pozwala mu edytować własny wiersz).
create or replace function public.question_discussions_guard_handled()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_staff boolean;
begin
  v_staff := coalesce(auth.role() = 'service_role', false)
    or exists (select 1 from profiles where id = auth.uid() and role in ('admin', 'moderator'));

  if tg_op = 'INSERT' then
    if exists (select 1 from profiles where id = new.user_id and role in ('admin', 'moderator')) then
      new.admin_handled_at := coalesce(new.admin_handled_at, now());
      new.admin_handled_by := coalesce(new.admin_handled_by, new.user_id);
    elsif not v_staff then
      new.admin_handled_at := null;
      new.admin_handled_by := null;
    end if;
  elsif not v_staff then
    new.admin_handled_at := old.admin_handled_at;
    new.admin_handled_by := old.admin_handled_by;
  end if;
  return new;
end;
$$;

drop trigger if exists question_discussions_guard_handled on public.question_discussions;
create trigger question_discussions_guard_handled
  before insert or update on public.question_discussions
  for each row execute function public.question_discussions_guard_handled();

-- Historia: komentarze kadry oraz komentarze, na które kadra już odpisała w tym wątku → obsłużone.
update public.question_discussions d
set admin_handled_at = now(), admin_handled_by = d.user_id
where d.admin_handled_at is null
  and exists (select 1 from public.profiles p where p.id = d.user_id and p.role in ('admin', 'moderator'));

update public.question_discussions d
set admin_handled_at = now()
where d.admin_handled_at is null
  and exists (
    select 1
    from public.question_discussions r
    join public.profiles p on p.id = r.user_id and p.role in ('admin', 'moderator')
    where r.question_id = d.question_id and r.created_at > d.created_at and r.is_deleted is not true
  );
