# Prompt do Cursora: audyt bezpieczeństwa (kod + Supabase)

**Cel:** raport, z którego powstanie protokół napraw bezpieczeństwa. Cursor NIC
nie zmienia, ani w repo, ani w bazie. Zbiera fakty, pokazuje plik:linia
i wyniki zapytań. Decyzje zapadają po raporcie.

**Kontekst:** wstępny przegląd bazy (6.10.2026, prod `unfcpipxraiyacyzqanh`)
znalazł co najmniej jedną dziurę krytyczną i jedną wysoką. Cursor ma je
potwierdzić albo obalić dowodami i przeczesać resztę: kod Next.js, server
actions, route handlery, paywall, Stripe, endpointy AI, storage, sekrety.

Kolejność: **HOTFIX (opcjonalnie, ja w SQL Editorze)** → 0 → 1 → 1K → **[BRAMKA]**.

---

## HOTFIX: przed audytem (wklejasz sam w Supabase SQL Editor)

Zamyka tylko dostęp **niezalogowanych** do funkcji, które zapisują lub
przeliczają dane. Front nie woła ich bez logowania, więc to nic nie zepsuje.
Dostęp dla `authenticated` zostaje do czasu audytu, bo panel admina może
wołać `import_cem_sheet` jako zalogowany admin.

```sql
revoke execute on function public.import_cem_sheet(text, text, text, jsonb) from anon, public;
revoke execute on function public.refresh_cem_repeat_counts() from anon, public;
revoke execute on function public.refresh_topic_counts(text[]) from anon, public;
revoke execute on function public.refresh_topic_question_count(text) from anon, public;
revoke execute on function public.trg_questions_refresh_topic_count() from anon, public;

-- kontrola: wszystkie wiersze mają mieć anon_exec = false
select p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') as anon_exec
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in ('import_cem_sheet','refresh_cem_repeat_counts','refresh_topic_counts',
                    'refresh_topic_question_count','trg_questions_refresh_topic_count');
```

Przy okazji w Supabase Dashboard → Authentication → Password security włącz
**Leaked password protection**. To jeden przełącznik.

---

## KROK 0: otwarcie (wklej raz)

```
Robimy audyt bezpieczeństwa Kurs na LDEK: kod (Next.js App Router, server
actions, route handlery, middleware) i Supabase (RLS, granty, funkcje,
storage, auth). Cel: wiedzieć dokładnie, co może zrobić (1) ktoś
niezalogowany, (2) ktoś z darmowym kontem, (3) płacący user, który chce
ukraść bazę pytań albo dostać dostęp, za który nie zapłacił.

Zasady na całą tę robotę:

1. Nie zmieniasz ANI JEDNEGO pliku w repo poza raportem. Nie zmieniasz
   NICZEGO w bazie: zero DDL, zero INSERT/UPDATE/DELETE, zero wywołań RPC,
   które cokolwiek zapisują. Tylko SELECT-y na katalogach systemowych
   (pg_*, information_schema) i SELECT count(*) na danych.
2. Proof-of-concept tylko odczytem. Funkcji zapisujących (import_*,
   refresh_*, cokolwiek z INSERT/UPDATE w ciele) NIE wywołujesz nigdy, nawet
   „na próbę”. Ich podatność dowodzisz kodem funkcji i has_function_privilege.
3. Każdy fakt ma dowód: plik:linia (z rg, nie z pamięci) albo zapytanie SQL
   z wklejonym wynikiem. Bez dowodu piszesz „NIEZWERYFIKOWANE” i co jest
   potrzebne, żeby zweryfikować.
4. Przy każdej liczbie i wyniku SQL podajesz źródło: prod / staging /
   lokalna i datę. Jak nie masz dostępu do prod, mówisz to wprost.
5. FAKTY idą do sekcji A–I. Opinie, propozycje napraw i ryzyka wyłącznie
   do sekcji J. Nie proponujesz architektury docelowej, to będzie osobny
   protokół.
6. Sekretów (kluczy, tokenów, haseł) NIE wklejasz do raportu. Piszesz
   tylko: nazwa zmiennej, plik:linia, pierwsze 4 znaki + „…”.
7. „Nie wiem” jest dozwolone. Zmyślanie nie.

Potwierdź jednym akapitem, co zrozumiałeś, i czekaj na zadanie.
```

---

## KROK 1: audyt (tylko czytanie) [BRAMKA]

```
Zadanie: audyt bezpieczeństwa. Wynik: plik docs/AUDYT-BEZPIECZENSTWA.md
(jeden commit, tylko ten plik) + wklejony tutaj w całości. Sekcje A–J,
numeracja zachowana, żebym mógł się odwoływać „C.3”.

Na górze raportu tabela WERDYKTÓW dla hipotez H1–H6 poniżej:
hipoteza | POTWIERDZONA / OBALONA / CZĘŚCIOWO | dowód (plik:linia albo
sekcja raportu) | kto może to wykorzystać (anon / free / płacący).

=== HIPOTEZY ZE WSTĘPNEGO PRZEGLĄDU BAZY (do potwierdzenia lub obalenia) ===

H1 [KRYTYCZNA] public.import_cem_sheet jest SECURITY DEFINER, wykonywalna
   przez anon i authenticated, bez sprawdzenia roli admina w ciele. Robi
   INSERT ... ON CONFLICT (id) DO UPDATE na questions (text, options,
   correct_option_id, explanation). Każdy może nadpisać pytania CEM.
   (Sprawdź też, czy po moim hotfiksie anon już nie ma EXECUTE.)
H2 [WYSOKA] Polityka questions_track_visibility daje SELECT każdemu
   zalogowanemu dla wierszy z tracks IS NULL (~98% bazy) albo pasującym
   current_track. Nie sprawdza subskrypcji ani user_year_entitlements.
   Rola authenticated ma SELECT na wszystkie kolumny, w tym
   correct_option_id, explanation, explanation_blocks. Darmowe konto =
   zrzut całej bazy z kluczem przez /rest/v1/questions.
H3 [DO SPRAWDZENIA] Trigger protect_profile_privileged_columns NIE chroni
   subscription_ends_at, current_track, current_year, current_product.
   User może je zmienić sam przez UPDATE na profiles. Jeśli paywall
   gdziekolwiek czyta te pola, jest darmowy premium.
H4 [ŚREDNIA] Inne SECURITY DEFINER wykonywalne przez anon/authenticated:
   refresh_*, trg_questions_refresh_topic_count, leaderboard_period_stats,
   is_account_blocked, get_readiness_percentile(p_user_id), owns_practice.
   Sprawdź każdą: czy pozwala czytać cudze dane albo obciążyć bazę.
H5 [ŚREDNIA] Widok public.public_profiles jest SECURITY DEFINER (omija
   RLS). Materialized view distractor_stats_90d jest dostępny przez API.
H6 [DO SPRAWDZENIA] Front dostaje correct_option_id / explanation ZANIM
   user odpowie (w payloadzie RSC, propsach albo odpowiedzi API), więc
   klucz da się wyciągnąć z DevTools bez żadnego hackowania.

=== A. INWENTARYZACJA KLIENTÓW I KLUCZY ===

A.1 Każde miejsce tworzenia klienta Supabase (createClient,
    createServerClient, createBrowserClient, createRouteHandlerClient
    itp.): plik:linia | browser czy server | jaki klucz (anon /
    service_role) | z jakiej zmiennej env.
A.2 Czy SUPABASE_SERVICE_ROLE_KEY (albo inny sekret) jest gdziekolwiek
    importowany w kodzie, który może trafić do bundla klienta: pliki
    z "use client", komponenty klienckie, zmienne NEXT_PUBLIC_*?
    rg po: service_role, SERVICE_ROLE, NEXT_PUBLIC_.
A.3 Lista WSZYSTKICH zmiennych NEXT_PUBLIC_* i ocena, czy któraś jest
    sekretem (klucz Anthropic, Cohere, Pinecone, Stripe secret, Resend).
A.4 Sekrety w repo i w historii gita:
    git log -p --all | rg -n "(sk-ant-|sk_live_|sk_test_|rk_live_|whsec_|
    eyJhbGciOi|service_role|PINECONE|COHERE|RESEND_API)"
    oraz czy .env* są w .gitignore i czy kiedykolwiek były commitowane
    (git log --all -- .env .env.local .env.production).
    Wynik: plik | commit | typ sekretu | czy nadal aktywny (jeśli
    potrafisz to stwierdzić bez używania klucza; jeśli nie, „do rotacji
    na wszelki wypadek”).

=== B. SUPABASE: RLS I GRANTY (read-only SQL) ===

B.1 Wszystkie tabele/widoki/MV w schemacie public:
    select c.relname, c.relkind, c.relrowsecurity as rls,
           c.relforcerowsecurity as force_rls,
           has_table_privilege('anon', c.oid, 'SELECT')  as anon_sel,
           has_table_privilege('anon', c.oid, 'INSERT')  as anon_ins,
           has_table_privilege('anon', c.oid, 'UPDATE')  as anon_upd,
           has_table_privilege('anon', c.oid, 'DELETE')  as anon_del,
           has_table_privilege('authenticated', c.oid, 'SELECT') as auth_sel,
           has_table_privilege('authenticated', c.oid, 'INSERT') as auth_ins,
           has_table_privilege('authenticated', c.oid, 'UPDATE') as auth_upd,
           has_table_privilege('authenticated', c.oid, 'DELETE') as auth_del
    from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind in ('r','v','m','p')
    order by 1;
B.2 Wszystkie polityki:
    select tablename, policyname, cmd, roles, qual, with_check
    from pg_policies where schemaname = 'public' order by 1, 2;
    Dla KAŻDEJ polityki INSERT/UPDATE: czy ma WITH CHECK? Jeśli nie,
    co user może wpisać w cudze/uprzywilejowane kolumny?
    Dla KAŻDEJ polityki SELECT z qual = 'true' albo bez warunku na
    auth.uid(): co dokładnie wycieka i komu.
B.3 Tabela questions osobno: wszystkie polityki SELECT (polityki
    PERMISSIVE się sumują, więc wystarczy, że jedna przepuszcza),
    granty kolumnowe dla authenticated, liczba wierszy widocznych dla
    każdej kombinacji tracks. Odpowiedz wprost: czy konto bez żadnej
    subskrypcji i bez user_year_entitlements widzi correct_option_id?
B.4 Tabele z RLS ON i zerem polityk (np. learning_experiment_rollouts)
    oraz z RLS OFF (np. ufo_coverage): czy ktokolwiek poza service_role
    ma do nich granty?
B.5 Inne schematy wystawione przez API: sprawdź ustawienie
    „Exposed schemas” (pgrst.db_schemas). Czy private, storage, graphql
    są wystawione? Czy pg_graphql jest włączony i co pokazuje dla anon?
B.6 Realtime: select * from pg_publication_tables where pubname =
    'supabase_realtime'; Czy questions albo inne wrażliwe tabele są
    w publikacji? (Realtime też respektuje RLS, ale chcę to wiedzieć.)
B.7 Limit wierszy PostgREST (max_rows w ustawieniach API). Ile
    zapytań z paginacją potrzeba, żeby ściągnąć całe questions?

=== C. SUPABASE: FUNKCJE, WIDOKI, TRIGGERY ===

C.1 Wszystkie funkcje w public i private:
    select n.nspname, p.proname, pg_get_function_identity_arguments(p.oid) args,
           p.prosecdef as security_definer, p.proconfig as config,
           has_function_privilege('anon', p.oid, 'EXECUTE') as anon_exec,
           has_function_privilege('authenticated', p.oid, 'EXECUTE') as auth_exec
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname in ('public','private') order by 1, 2;
C.2 Dla KAŻDEJ funkcji SECURITY DEFINER wykonywalnej przez anon lub
    authenticated: wklej ciało (pg_get_functiondef) i odpowiedz:
    a) czy zapisuje dane (INSERT/UPDATE/DELETE/REFRESH),
    b) czy sprawdza auth.uid() / rolę admina,
    c) czy przyjmuje p_user_id albo inny identyfikator, który pozwala
       czytać/zmieniać CUDZE dane (IDOR),
    d) czy brak search_path daje możliwość podm