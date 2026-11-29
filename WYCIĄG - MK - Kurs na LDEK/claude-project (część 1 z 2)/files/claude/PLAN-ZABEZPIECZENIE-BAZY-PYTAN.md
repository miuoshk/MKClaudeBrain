# Plan: zabezpieczenie bazy pytań (Kurs na LDEK)

Stan na 6.10.2026, po raporcie zależności z Cursora i przeglądzie funkcji w Supabase.

## Co wynika z raportu Cursora

- `import_cem_sheet`: zero wywołań w aplikacji. Import CEM idzie tylko z SQL Editora.
- `refresh_*` i `leaderboard_period_stats`: aplikacja woła je tylko przez `service_role` albo z triggerów.
- `is_account_blocked`: wołane jako `anon` przed logowaniem. Zostaje na razie (patrz Etap 3).
- `get_readiness_percentile`: funkcja sama sprawdza `p_user_id = auth.uid()`. Jest OK i zostaje bez zmian.
- Płatny dostęp liczy się z `user_year_entitlements`, a nie z `profiles.subscription_*`. Hipoteza o „darmowym premium” odpada. Te pola służą tylko do wyświetlania.
- `current_track/year/product` user zmienia legalnie (ustawienia, bramka roku). Zostają zapisywalne.
- **Kluczowe:** wszystkie odczyty treści pytań (`text`, `options`, `correct_option_id`, `explanation`) idą przez `createClient()`, czyli z JWT usera. Co może serwer, może też user bezpośrednio przez API. Etap 2 przestawia odczyt treści na `createAdminClient()` po sprawdzeniu dostępu i zabiera rolom `authenticated`/`anon` dostęp do kolumn z treścią.

---

## Etap 1: migracja SQL (bez zmian w kodzie, można od razu)

Zabiera `anon`/`authenticated` funkcje, których aplikacja nie woła w ich imieniu. Naprawia też trigger ochronny profilu.

```sql
-- 1a. Funkcje wołane tylko przez service_role / triggery / SQL Editor
revoke execute on function public.import_cem_sheet(text, text, text, jsonb)      from public, anon, authenticated;
revoke execute on function public.refresh_cem_repeat_counts()                    from public, anon, authenticated;
revoke execute on function public.refresh_topic_counts(text[])                   from public, anon, authenticated;
revoke execute on function public.refresh_topic_question_count(text)             from public, anon, authenticated;
revoke execute on function public.trg_questions_refresh_topic_count()            from public, anon, authenticated;
revoke execute on function public.leaderboard_period_stats(timestamptz)          from public, anon, authenticated;

-- 1b. Trigger ochronny profilu: rozpoznaje rolę po current_user (działa niezależnie
--     od wersji PostgREST) i dodatkowo chroni subscription_ends_at.
create or replace function public.protect_profile_privileged_columns()
returns trigger
language plpgsql
set search_path to 'public'
as $$
begin
  -- service_role, postgres, supabase_admin: bez ograniczeń
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;

  new.role                     := old.role;
  new.access_revoked_at        := old.access_revoked_at;
  new.subscription_status      := old.subscription_status;
  new.subscription_ends_at     := old.subscription_ends_at;
  new.stripe_customer_id       := old.stripe_customer_id;
  new.xp                       := old.xp;
  new.current_streak           := old.current_streak;
  new.longest_streak           := old.longest_streak;
  new.last_active_date         := old.last_active_date;
  new.exam_readiness_score     := old.exam_readiness_score;
  new.questions_answered_total := old.questions_answered_total;
  new.readiness_percentile     := old.readiness_percentile;
  new.readiness_cohort_size    := old.readiness_cohort_size;
  new.readiness_user_attempts  := old.readiness_user_attempts;
  new.readiness_computed_at    := old.readiness_computed_at;
  new.avg_session_hour         := old.avg_session_hour;
  new.learning_velocity        := old.learning_velocity;
  return new;
end;
$$;
```

Kontrola po migracji: advisor bezpieczeństwa Supabase oraz test ręczny: zmiana ustawień profilu, wejście na `/osiagniecia` (leaderboard), zapis pytania w adminie (przelicza `question_count`).

**Do sprawdzenia przy okazji:** czy `xp`, `current_streak` i `questions_answered_total` aktualizuje kod jako `service_role`. Jeśli jakaś ścieżka robi to z JWT usera, trigger po cichu cofa zmianę. Stary warunek (`request.jwt.claim.role`) w nowszym PostgREST bywa pusty, więc mógł to robić już wcześniej, także webhookowi.

---

## Etap 2: treść pytań tylko przez serwer (kod + migracja)

Cel: rola `authenticated` widzi w `questions` tylko kolumny potrzebne do wyboru pytań (`id`, `topic_id`, `source`, `reserve_bucket`, `repeat_count`, `first_seen_session`, `is_active`, `tracks`). Treść, klucz i wyjaśnienia dostaje wyłącznie serwer przez `service_role`, po sprawdzeniu dostępu.

Kolejność: **2A (Cursor, kod) → deploy → 2B (migracja SQL) → test**. Odwrotna kolejność wyłoży sesje nauki.

### Prompt 2A dla Cursora

```
Zadanie: przenosimy odczyt i zapis TREŚCI pytań z createClient() (JWT usera)
na createAdminClient() (service_role). Po tej zmianie w bazie zabierzemy
roli authenticated dostęp do kolumn z treścią questions, więc każde miejsce,
które je czyta przez createClient(), przestanie działać.

Zasady:
- Jeden commit na punkt, max 150 linii na plik, feature-folder jak zawsze.
- service_role omija RLS. Każde miejsce, które przełączasz, MUSI mieć
  wcześniej w tym samym requeście sprawdzenie usera i dostępu (getUser +
  requireLearningAccess albo requireAdmin). Jeśli go nie ma, dodaj je
  i powiedz, gdzie.
- Nie zmieniasz kontraktów zwracanych danych ani UI.

1. Treść pytań w ścieżce nauki → createAdminClient():
   - features/session/server/loadQuestionsByIdsOrdered.ts:24
   - features/session/api/submitAnswer.ts:165
   - features/session/server/sessionSummaryBuilder.ts:118
   - features/notifications/server/loadReportNotifications.ts:86
   Warunek bezpieczeństwa: ID pytań muszą pochodzić z sesji usera albo
   z jego zgłoszeń, a nie z parametru od klienta.
   - submitAnswer: zanim pobierzesz correct_option_id, sprawdź, że
     question_id należy do bieżącej study_session tego usera i nie ma
     jeszcze odpowiedzi. Jeśli nie należy, zwróć 403.
   - sessionSummaryBuilder: tylko pytania z sesji, której user jest
     właścicielem.
   - loadQuestionsByIdsOrdered: wołający przekazuje ID z sesji usera.
     Potwierdź to dla każdego wywołującego (plik:linia).
   - loadReportNotifications: tylko pytania z error_reports tego usera.
   RLS questions_track_visibility przestaje tu działać, więc jeśli gdzieś
   polegaliśmy na nim przy filtrowaniu tracks/is_active, dodaj filtr
   jawnie w zapytaniu.

2. Admin → createAdminClient() (po requireAdmin, które już jest):
   - features/admin/server/adminActions.ts:96, :109, :322
   - features/admin/server/loadAdminQuestions.ts:104
   - features/admin/server/loadAdminQuestionDetail.ts:59
   - features/admin/server/loadAdminReports.ts:107
   Upewnij się, że requireAdmin sprawdza rolę na serwerze w każdej server
   action, a nie tylko w layoucie /admin (server actions da się wołać
   z pominięciem layoutu).

3. Klucz odpowiedzi nie może trafiać do przeglądarki przed odpowiedzią.
   Sprawdź, czy correct_option_id, correct_order, hotspots (części
   z poprawną odpowiedzią), explanation i explanation_blocks są w propsach
   komponentów klienckich albo w odpowiedzi startSession /
   loadSessionQuestions. Jeśli są, usuń je z payloadu przed odpowiedzią.
   Klucz i wyjaśnienie wracają dopiero z submitAnswer. Wypisz plik:linia
   każdego miejsca, które zmieniłeś.

4. Pozostałe odczyty questions przez createClient() mają używać WYŁĄCZNIE
   kolumn: id, topic_id, source, reserve_bucket, repeat_count,
   first_seen_session, is_active, tracks (plus joiny do innych tabel).
   rg po .from("questions") i .from('questions') w features/, lib/, app/
   (bez scripts/). Wypisz każde trafienie na createClient() z listą
   kolumn i zaznacz, czy mieści się w tej liście. Żadnego select("*")
   ani select() bez listy.

Na koniec: tabela plik:linia | przed (klient, kolumny) | po | jakie
sprawdzenie dostępu poprzedza zapytanie. Plus wynik `pnpm build`
i istniejących testów sesji.
```

### Migracja 2B (dopiero po deployu 2A)

```sql
-- odczyt: tylko kolumny techniczne dla zalogowanych, nic dla anon
revoke select, insert, update, delete on public.questions from anon, authenticated;
grant select (id, topic_id, source, reserve_bucket, repeat_count,
              first_seen_session, is_active, tracks)
  on public.questions to authenticated;

-- polityki zapisu dla adminów przestają być potrzebne (admin jedzie service_role);
-- zostawiamy je na razie, bez grantów i tak nie zadziałają.
```

Test po 2B: pełna sesja nauki (start → odpowiedź → podsumowanie), katalog, statystyki, panel admina (lista, szczegóły, edycja, wyłączenie pytania), powiadomienia o zgłoszeniach. Do tego test zrzutu: zalogowany user, zapytanie o `text`/`correct_option_id` przez REST ma zwrócić błąd uprawnień.

---

## Etap 3: utwardzenie (po Etapie 2)

- `is_account_blocked`: wołać przez `createAdminClient()` w `lib/auth/accountBan.ts:31`, potem odebrać EXECUTE rolom `anon`/`authenticated`. Dziś każdy może sprawdzić, czy dany e-mail albo IP ma bana.
- Widok `public_profiles` (SECURITY DEFINER): sprawdzić wystawione kolumny i przełączyć na `security_invoker = on` albo zawęzić.
- `distractor_stats_90d`: odebrać SELECT `anon`/`authenticated`, jeśli czyta go tylko admin lub skrypt.
- `search_path` dla 12 funkcji z ostrzeżeniem advisora.
- Leaked password protection: Dashboard → Authentication.
- Limit tempa na `startSession`/`submitAnswer` per user i flaga anomalii (np. setki pytań na godzinę z czasem odpowiedzi poniżej kilku sekund) do `account_bans`/review.
- Storage: jeśli `image_url` wskazuje publiczny bucket, rozważyć signed URLs.

## Pytanie otwarte

`shouldBypassPurchaseGate` (`features/access/lib/purchaseGate.ts:5`): „LDEK przechodzi zawsze”. Czy to celowe, czyli LDEK jest darmowy dla każdego konta? Jeśli tak, to po Etapie 2 darmowe konto nie zrzuci bazy jednym zapytaniem, ale dalej może ją wyciągać sesja po sesji. Wtedy Etap 3 (limit tempa) staje się priorytetem.
