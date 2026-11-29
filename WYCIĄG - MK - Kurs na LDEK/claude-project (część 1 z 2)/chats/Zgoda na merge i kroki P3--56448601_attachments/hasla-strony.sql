-- P3 krok 1: port hasla-strony.ts do SQL (README obok). Funkcje pg_temp żyją jedno wywołanie.
-- bookref = bookReference() z features/shared/lib/studentText.ts (null = linia zostaje bez zmian).
create or replace function pg_temp.close_parens(t text) returns text language plpgsql immutable as $$
declare open int := 0; i int; ch text; cut int; depth int := 0;
begin
  for i in 1..length(t) loop
    ch := substr(t, i, 1);
    if ch = '(' then open := open + 1; elsif ch = ')' and open > 0 then open := open - 1; end if;
  end loop;
  if open = 0 then return t; end if;
  cut := length(t) + 1;
  for i in reverse length(t)..1 loop
    ch := substr(t, i, 1);
    if ch = ')' then depth := depth + 1;
    elsif ch = '(' then
      if depth = 0 then cut := i; open := open - 1; exit when open = 0; else depth := depth - 1; end if;
    end if;
  end loop;
  return substr(t, 1, cut - 1);
end $$;

create or replace function pg_temp.bookref(raw text) returns text language plpgsql immutable as $$
declare
  t text; lbl text; pos int; lead int; hit boolean := false;
  loc text := '(?:^|[\s,.:;(])(?:pod)?rozdz\.\s*\d|(?:^|[\s,.:;(])rozdz\.\s*[IVX]|(?:^|[\s,.:;(])rozdział\s+\d'
    || '|(?:^|[\s,.:;(])część\s+[IVX]+\y|(?:^|[\s,.:;(])s\.\s*\d|(?:^|[\s,.:;(])str\.\s*\d|(?:^|[\s,.:;(])(?:ryc|tab|rys)\.\s*\d'
    || '|(?:^|[\s,.:;(])(?:za|według|wg|strony\s+za|przytoczon[[:alpha:]]*|cytowan[[:alpha:]]*|opisan[[:alpha:]]*|przywołan[[:alpha:]]*)\s+(?:w\s+)?(?:[[:alpha:]]+\s+){0,3}rozdzia[[:alpha:]]*'
    || '|(?:^|[\s,.:;(])rozdz\.\s*[„"«»]|\(\s*link\s+z\s+rozdzia[[:alpha:]]*\s*\)|(?:^|[\s,.:;(])rozdzia[[:alpha:]]*\s+podręcznika'
    || '|(?:^|[\s,.:;(])\(?blok\s+aktualizacji';
begin
  t := regexp_replace(raw, '^\s*(?:[-*+]|\d+[.)])\s+', '');
  t := btrim(replace(replace(t, '**', ''), '__', ''));
  if t = '' then return null; end if;
  if t ~* '\m[a-z]{2,6}-\d{2}-\d{3}\M' or t ~* 'wyjaśnieni[[:alpha:]]*\s+pyta' then return null; end if;
  lbl := substring(t from '(?i)^[^:]{0,80}\yrozdzia[[:alpha:]]*[^:]{0,40}:\s+(?=\S)');
  if lbl is not null then t := substr(t, length(lbl) + 1); end if;
  if t ~ '^[A-Z]{3}-\d\d\y' then return null; end if;
  pos := regexp_instr(t, loc, 1, 1, 0, 'i');
  if pos > 0 then
    hit := true;
    lead := case when substr(t, pos, 1) ~ '[\s,.:;(]' then 1 else 0 end;
    t := pg_temp.close_parens(substr(t, 1, pos - 1 + lead));
  end if;
  t := btrim(regexp_replace(t, '[\s,.:;–—-]+$', ''));
  if t = '' then return null; end if;
  if (hit or lbl is not null) and t !~ '\y(?:1[89]|20)\d\d\y' then return null; end if;
  return case when t ~ '[.!?]$' then t else t || '.' end;
end $$;

create or replace function pg_temp.hasla_strony(md text) returns text language plpgsql immutable as $$
declare l text[] := string_to_array(md, E'\n'); i int; src boolean := false; r text; b text;
begin
  for i in 1..coalesce(array_length(l, 1), 0) loop
    if l[i] ~ '^##\s' then src := l[i] ~ '^##\s+Źródła\s*$'; end if;
    if l[i] ~ '^#{2,4}\s' and l[i] ~ '\s*\(s\.\s*[^()]*\d[^()]*\)\s*$' then
      l[i] := regexp_replace(l[i], '\s*\(s\.\s*[^()]*\d[^()]*\)\s*$', ''); continue;
    end if;
    if src and l[i] ~ '^\s*[-*+]\s+\S' and l[i] !~ '\*\*|__' then
      r := pg_temp.bookref(l[i]);
      if r is not null then
        b := substring(l[i] from '^\s*[-*+]\s+');
        l[i] := b || r;
      end if;
    end if;
  end loop;
  return array_to_string(l, E'\n');
end $$;
