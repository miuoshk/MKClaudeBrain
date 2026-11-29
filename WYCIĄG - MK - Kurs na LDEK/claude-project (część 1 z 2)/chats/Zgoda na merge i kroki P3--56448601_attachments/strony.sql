-- P3 krok 1: port strony.py do SQL (README obok). Funkcja tymczasowa (pg_temp), żyje jedno wywołanie.
-- Użycie: ten plik + zapytanie, które porównuje md5(pg_temp.strony(md)) z md5 z repo (najpierw na sucho).
create or replace function pg_temp.st_strip(s text) returns text language sql immutable as
$$ select regexp_replace(s, '^\s+|\s+$', '', 'g') $$;

create or replace function pg_temp.st_labeled(p text) returns boolean language sql immutable as
$$ select replace(p, 's.', '') ~ '[[:alpha:]]' $$;

create or replace function pg_temp.st_is_text(l text) returns boolean language plpgsql immutable as $$
declare s text := pg_temp.st_strip(l); s2 text;
begin
  if s = '' or s ~ '^(\||#|::|:pytanie|\$\$|```|!\[|<|---)' then return false; end if;
  if s ~ '^(>\s*)?\(s\.\s*[^()]*\d[^()]*\)\s*$' then return false; end if;
  s2 := regexp_replace(s, '^>\s*', '');
  return s2 <> '' and s2 !~ '^(\||::|\$\$|```)';
end $$;

create or replace function pg_temp.st_merge(old text, new text) returns text language plpgsql immutable as $$
declare parts text[] := '{}'; x text;
begin
  foreach x in array regexp_split_to_array(old, '[,;]') loop
    x := pg_temp.st_strip(x); if x <> '' then parts := parts || x; end if;
  end loop;
  foreach x in array regexp_split_to_array(new, '[,;]') loop
    x := pg_temp.st_strip(x); if x <> '' and not x = any(parts) then parts := parts || x; end if;
  end loop;
  return array_to_string(parts, ', ');
end $$;

create or replace function pg_temp.st_attach(line text, pages text) returns text language plpgsql immutable as $$
declare
  pg text := '\d+(?:\s*[–-]\s*\d+)?';
  tail text := '\s*\(s\.\s*(' || pg || '(?:[,;]\s*' || pg || ')*)\)([.!?:;]?)([*_"”’)]*)\s*$';
  m text[]; pos int; rt text; any_m text[];
begin
  m := regexp_match(line, tail);
  if m is not null then pos := length(line) - length(substring(line from tail_pos_re(line))) ; end if;
  return null;
end $$;
