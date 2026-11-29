-- TYLKO STAGING (ufo-staging, slmeaosqkyqehcicwoja). Czyści schemat public do stanu jak w świeżym projekcie Supabase.
-- Zabezpieczenie: przerywa, jeśli w bazie jest więcej niż 100 profili (produkcja ma tysiące).
do $$
begin
  if to_regclass('public.profiles') is not null
     and (select count(*) from public.profiles) > 100 then
    raise exception 'reset-public.sql: to nie wygląda na staging (profiles > 100)';
  end if;
end $$;

drop schema if exists public cascade;
create schema public;
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all on schema public to postgres, service_role;
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to postgres, anon, authenticated, service_role;
