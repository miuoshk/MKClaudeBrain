-- Import haseł nie może cofać publikacji. Przy aktualizacji treści hasło
-- opublikowane, które przychodzi ze statusem "reviewed", zostaje opublikowane.
-- Podmieniamy jedną linię w istniejącej funkcji, żeby nie kopiować całego ciała.
DO $$
DECLARE
  d text;
BEGIN
  d := pg_get_functiondef('public.entries_import_apply'::regproc);
  IF position('CASE WHEN public.concept_entries.status' in d) > 0 THEN
    RETURN;
  END IF;
  d := replace(
    d,
    E'    status = EXCLUDED.status,\n    reviewed_by_label',
    E'    status = CASE\n      WHEN public.concept_entries.status = ''published'' AND EXCLUDED.status = ''reviewed''\n        THEN ''published''\n      ELSE EXCLUDED.status\n    END,\n    reviewed_by_label'
  );
  IF position('CASE WHEN public.concept_entries.status' in replace(d, E'\n      WHEN', ' WHEN')) = 0 THEN
    RAISE EXCEPTION 'entries_import_apply: nie znaleziono linii statusu do podmiany';
  END IF;
  EXECUTE d;
END
$$;
