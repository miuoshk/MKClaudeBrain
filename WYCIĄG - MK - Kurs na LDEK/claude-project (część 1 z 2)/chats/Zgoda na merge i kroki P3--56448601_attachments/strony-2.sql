-- P3 krok 1: port strony.py do SQL (README obok). Funkcje tymczasowe (pg_temp) żyją jedno wywołanie,
-- w bazie nic nie zostaje. Najpierw na sucho: md5(pg_temp.strony(md)) musi się zgadzać z md5 z repo
-- dla każdego rozdziału; dopiero potem UPDATE ze strażnikiem md5 przed i po.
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
  tail_any text := '\(s\.\s*([^()]*)\)[.!?:;]?[*_"”’)]*\s*$';
  punct text := '([.!?:;])([*_"”’)]*)\s*$';
  m text[]; pos int; r text;
begin
  m := regexp_match(line, tail);
  if m is not null and pg_temp.st_labeled(pages) then
    if regexp_match(line, tail_any) is not null
       and pg_temp.st_strip((regexp_match(line, tail_any))[1]) = pg_temp.st_strip(pages) then
      return line;
    end if;
    if line ~ punct then
      pos := regexp_instr(line, punct);
      m := regexp_match(line, punct);
      return substr(line, 1, pos - 1) || ' (s. ' || pages || ')' || m[1] || m[2];
    end if;
    return regexp_replace(line, '\s+$', '') || ' (s. ' || pages || ')';
  end if;
  if m is not null then
    pos := regexp_instr(line, tail);
    return substr(line, 1, pos - 1) || ' (s. ' || pg_temp.st_merge(m[1], pages) || ')' || m[2] || m[3];
  end if;
  r := regexp_replace(line, '\s+$', '');
  if line ~ punct and not (r like '%**:' or r like '%:**') then
    pos := regexp_instr(line, punct);
    m := regexp_match(line, punct);
    return substr(line, 1, pos - 1) || ' (s. ' || pages || ')' || m[1] || m[2];
  end if;
  return r || ' (s. ' || pages || ')';
end $$;

create or replace function pg_temp.strony(md text) returns text language plpgsql immutable as $$
declare
  l text[] := string_to_array(md, E'\n');
  n int := coalesce(array_length(l, 1), 0);
  fm int := 0; i int; j int; k int; depth int; target int; pages text; m text[];
  dropped boolean[]; outl text[] := '{}'; skip boolean := false;
  open_re text := '^\s*:::+[a-zA-Ząćęłńóśźż-]+'; close_re text := '^\s*:::+\s*$';
  lone_re text := '^(>\s*)?\(s\.\s*([^()]*\d[^()]*)\)\s*$';
begin
  dropped := array_fill(false, array[n]);
  if n > 0 and l[1] = '---' then
    for i in 2..n loop if l[i] = '---' then fm := i; exit; end if; end loop;
  end if;
  for i in fm + 1 .. n loop
    m := regexp_match(pg_temp.st_strip(l[i]), lone_re);
    continue when m is null;
    pages := case when pg_temp.st_labeled(m[2]) then pg_temp.st_strip(m[2])
                  else regexp_replace(m[2], '\s*([–-])\s*', '\1', 'g') end;
    target := null; j := i - 1; depth := 0;
    while j > fm loop
      exit when l[j] like '#%';
      if l[j] ~ close_re then depth := depth + 1;
      elsif l[j] ~ open_re then
        exit when depth = 0;
        depth := depth - 1;
      elsif depth = 0 and not dropped[j] and pg_temp.st_is_text(l[j]) then
        target := j; exit;
      end if;
      j := j - 1;
    end loop;
    if target is null then
      j := i + 1;
      while j <= n and l[j] not like '#%' and l[j] !~ open_re and l[j] !~ close_re loop
        if pg_temp.st_is_text(l[j]) then
          k := j;
          while k + 1 <= n and pg_temp.st_strip(l[k + 1]) <> '' and pg_temp.st_is_text(l[k + 1])
                and l[k + 1] !~ '^\s*([-*]|\d+\.)\s' loop
            k := k + 1;
          end loop;
          target := k; exit;
        end if;
        j := j + 1;
      end loop;
    end if;
    continue when target is null;
    l[target] := pg_temp.st_attach(l[target], pages);
    dropped[i] := true;
  end loop;
  for i in 1..n loop
    if dropped[i] then
      skip := array_length(outl, 1) is not null and pg_temp.st_strip(outl[array_length(outl, 1)]) = '';
      continue;
    end if;
    if skip and pg_temp.st_strip(l[i]) = '' then skip := false; continue; end if;
    skip := false;
    outl := outl || l[i];
  end loop;
  return array_to_string(outl, E'\n');
end $$;
