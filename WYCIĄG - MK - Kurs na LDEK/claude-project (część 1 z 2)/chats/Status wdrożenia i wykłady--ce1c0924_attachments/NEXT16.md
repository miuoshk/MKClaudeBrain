# Next 16.4.5 w module Podręcznik: cache i unieważnianie

Źródła (z `node_modules/next/dist/docs/01-app`): `02-guides/caching-without-cache-components.md`,
`03-api-reference/04-functions/unstable_cache.md`, `.../revalidateTag.md`,
`03-api-reference/03-file-conventions/route.md`, `01-getting-started/15-route-handlers.md`.

## Model: bez `cacheComponents`

Repo nie włącza `cacheComponents` i Podręcznik też nie (decyzja 4 z 00-README). Obowiązuje
„poprzedni model” cache: `unstable_cache` dla zapytań do Supabase, `fetch` z `next.tags` tylko dla
zewnętrznych API. `"use cache"`, `cacheTag` i `cacheLife` są dla nas niedostępne.

## Jak cache'ujemy dane z Supabase

```ts
import { unstable_cache } from "next/cache";

export const getChapter = unstable_cache(
  async (chapterId: string) => loadChapterFromDb(chapterId),  // klient service role, bez cookies
  ["podrecznik-chapter"],                                      // prefiks klucza
  { tags: [`chapter:${chapterId}`], revalidate: false },       // patrz uwaga o tagach niżej
);
```

- Argumenty funkcji wchodzą do klucza cache. Wszystko, co zależy od użytkownika (id, wersja profilu),
  podajesz jako argument.
- Tagi w opcjach są stałe dla całej funkcji. Tag zależny od argumentu (`chapter:<id>`) wymaga fabryki:
  `const getChapter = (id) => unstable_cache(fn, ["podrecznik-chapter", id], { tags: [\`chapter:${id}\`] })(id)`.
- Tag ma maks. 256 znaków; dłuższy nigdy nie jest przypisany i `revalidateTag` nic nie robi.
- Tagi w module: `chapter:<id>`, `entry:<subject>:<slug>`, `scope:<userId>` (00-README, Architektura).

## Czego nie wolno w funkcji cache'owanej

- **Nie czytasz `cookies()` ani `headers()`** w środku `unstable_cache` (dokumentacja: dostęp do danych
  żądania w zakresie cache nie jest wspierany). Czytasz je przed wywołaniem i przekazujesz wartości jako
  argumenty. Dlatego klient z sesją (`createClient` z cookies) zostaje poza cache, a w środku pracuje
  `createAdminClient` po wcześniejszym `assertSubjectAccess`. To samo ostrzeżenie jest już w
  `features/shared/server/knnpCatalogCache.ts`.
- Personalizacja (postęp, zakreślenia, słabe miejsca) nigdy nie trafia do cache; renderujemy ją w `<Suspense>`.

## Unieważnianie

- Zawsze `revalidateTag(tag, "max")`. Forma jednoargumentowa jest przestarzała i działa jak `{ expire: 0 }`.
- `"max"` = stale-while-revalidate: następne żądanie dostaje starą treść, a odświeżenie idzie w tle.
  Gdy po zapisie musisz od razu pokazać nową treść temu samemu użytkownikowi, w Server Action używasz
  `updateTag(tag)` (unieważnia bez okna stale).
- Wołamy z Server Action albo z Route Handlera admina (np. po imporcie rozdziału:
  `revalidateTag(\`chapter:${id}\`, "max")`). Nie da się z komponentu klienta ani z `proxy.ts`.
- Rewalidację uruchamia żądanie, a nie samo wywołanie: strony odświeżają się przy kolejnych wejściach.
- Wzorzec w repo: `features/admin/server/loadAdminFinance.ts` (`revalidateTag(..., "max")`).

## Route Handlery

- `GET` w Route Handlerze **nie jest cache'owany domyślnie**. Wyszukiwarka `/api/podrecznik/szukaj`
  czyta sesję z cookies, więc i tak jest dynamiczna; nie dodajemy `dynamic = 'force-static'`
  (wymusiłoby puste cookies).
- Obiekt `request` to `NextRequest`: parametry przez `request.nextUrl.searchParams`.
- Cache danych w handlerze robimy przez `unstable_cache` na warstwie serwerowej (`searchCore`,
  `scopeCache`), nie przez cache całej odpowiedzi.

## Segment config

- Strony przedmiotu mają dziś `force-dynamic` (dług nr 4 z 00-README). Podręcznik go nie dziedziczy:
  strona rozdziału bez `force-dynamic`, dynamiczne części tylko w `<Suspense>`.
- `revalidate` w segmencie musi być literałem (`600`, nie `60 * 10`).
