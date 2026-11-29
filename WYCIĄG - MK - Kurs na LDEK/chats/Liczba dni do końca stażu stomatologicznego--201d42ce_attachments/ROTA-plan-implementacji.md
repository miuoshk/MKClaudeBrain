# ROTA — plan kompletnej implementacji

> Prywatny tracker 1377 dni, wbudowany w kursnaldek.pl jako ukryta trasa.
> Zaprojektowany pod jeden konkretny mózg: Twój.
> Wersja 1.0 · czerwiec 2026

---

## 0. Zanim cokolwiek napiszesz — przeczytaj to, bo to jest cały sens

Większość trackerów produktywności jest zaprojektowana wbrew Twojemu mózgowi. Powiedziałeś dwie rzeczy, które to przesądzają:

1. **„Przytłoczenie i to, że ktoś czegoś ode mnie chce" Cię wybija.** Każda notyfikacja, czerwony badge, „masz 7 zaległych!" to jest cyfrowy odpowiednik kogoś stojącego nad Tobą. Dla Twojego mózgu to wyzwalacz *freeze'a*, nie motywacji.
2. **„Jak jest cisza i spokój, to nakurwiam jak głupi" + praca w nocy.** Twój tryb produktywny to flow w samotności o nietypowych godzinach.

Z tego wynika **żelazna zasada projektowa ROTA**, której podporządkowane jest wszystko poniżej:

> **ROTA nigdy niczego od Ciebie nie chce. ROTA czeka. Ty przychodzisz do niej, kiedy chcesz — ona nie przychodzi do Ciebie.**
> Zero push-notyfikacji. Zero czerwonych badge'y „zaległe". Zero „twój streak jest zagrożony!" o 23:00. Zero modali, które żądają akcji przy wejściu.

To brzmi jak rezygnacja z motywacji. Nie jest. To przeniesienie ciężaru z *presji zewnętrznej* (która Cię zamraża) na *ciekawość i flow* (które Cię napędzają). ROTA ma być miejscem, do którego *chcesz* zajrzeć, bo dobrze się czujesz, gdy patrzysz na swój łańcuch — a nie miejscem, które Cię ściga.

**Dlaczego „ROTA"?** Bo to (1) krótkie, (2) znaczy „zmianę / dyżur" — jak wojskowa warta, ktoś trzyma rotę. Tu Ty trzymasz rotę nad swoimi 1377 dniami. I (3) brzmi jak wewnętrzny kryptonim, nie jak „kolejna appka". Jak Ci się nie podoba — zmień, to jedna stała. Reszta planu jest niezależna od nazwy.

---

## 1. Fundament psychologiczny → decyzje produktowe

To jest tabela tłumacząca *kim jesteś* na *co budujemy*. Każdy wiersz to świadoma decyzja, nie domyślny ficzer trackera.

| Twoja cecha (z rozmowy / preferencji) | Konsekwencja projektowa w ROTA |
|---|---|
| ADHD, paraliż decyzyjny („nie wiem jak się zabrać") | **Silnik „Co teraz?"** — losuje JEDNĄ rzecz. Zdejmuje decyzję. To rdzeń, nie dodatek. |
| Przytłoczenie + „ktoś czegoś chce" = freeze | **Zero żądań.** Brak notyfikacji, brak badge'y, brak zaległości na twarzy. Cichy interfejs. |
| „Cisza i spokój → nakurwiam" + praca w nocy | **Tryb Flow / nocny** — wyciszony UI, jeden timer, reszta znika. Ochrona flow, nie zarządzanie nim. |
| 150 dni serii na Fitatu = streak na Tobie DZIAŁA | **Łańcuch (chain) jest głównym mechanizmem motywacyjnym.** Kopiujemy mechanikę Seinfelda 1:1 z fitnessu na pracę. |
| „Zawsze zwlekam na ostatnią chwilę" | **Sztuczne deadline'y per kamień milowy** + licznik „dni do…". Twój mózg reaguje na termin, nie na „kiedyś". |
| Skojarzenia, schematy, ciągi przyczynowo-skutkowe | **Wizualizacja 1377 dni jako jednej osi** + 3 filary jako kolory. Widzisz całość naraz, nie listę. |
| 7 wektorów naraz (kasa/dyplom/człowiek/duch/waga…) | **3 filary + rotacja cylindrów.** W danym kwartale jeden filar jest „główny", reszta na podtrzymaniu. |
| Negatywny bias pamięci ADHD („nic nie zrobiłem") | **Win-log** — dziennik dowodów, że jednak robisz. Terapeutyczny, nie statystyczny. |
| Lubi naukę i nowość (ryzyko: tracker stanie się prokrastynacją) | **Twardy zakres v1.** Plan ma fazy. Nie wolno budować Fazy 3 przed Fazą 1. Pilnuje tego sam dokument. |

---

## 2. Architektura informacji — co ROTA pokazuje i w jakiej hierarchii

ROTA to **jedna trasa** `/rota` z kilkoma widokami (zakładki), nie osobny moduł z podstronami. Im mniej klikania, tym mniej okazji do zacięcia.

```
/rota
├── [DOMYŚLNY WIDOK] „Dziś"
│     ├── Oś czasu 1377 → 0 (cienka, u góry, zawsze widoczna)
│     ├── Wielki guzik „Co teraz?"  ← rdzeń, środek ekranu
│     ├── Łańcuch (chain) — ostatnie ~30 dni jako kropki
│     └── Win-log — szybkie pole „co dziś dowiozłem"
│
├── „Filary"
│     ├── 3 karty: KASA / DYPLOM / CZŁOWIEK
│     ├── który filar jest teraz „głównym cylindrem" (kwartał)
│     ├── 1 cel kwartalny na filar
│     └── pula zadań per filar (to z nich losuje „Co teraz?")
│
├── „Flow" (tryb pełnoekranowy)
│     ├── wyciszony UI, jedno zadanie, jeden timer
│     └── wejście jednym klikiem z „Co teraz?"
│
└── „Mapa" (widok długoterminowy, ZBUDOWAĆ JAKO OSTATNI)
      ├── ~15 kwartałów do końca stażu
      └── 1 kamień milowy na kwartał
```

**Hierarchia wizualna na widoku „Dziś" (od góry):**
1. Oś 1377→0 — cienka, dyskretna. Kontekst, nie krzyk.
2. „Co teraz?" — dominanta. To po to tu jesteś.
3. Łańcuch — pod spodem, nagroda za zejście wzrokiem niżej.
4. Win-log — najniżej, opcjonalny, wieczorny rytuał.

---

## 3. Schema bazy danych (Supabase / PostgreSQL)

Zgodna z Twoimi konwencjami z ARCHITECTURE.md: RLS na każdej tabeli, wzorzec `auth.uid() = user_id`, profil tworzy trigger. **Cztery nowe tabele.** Prefiks `rota_` żeby nie kolidowały z domeną nauki.

> **Uwaga o gate'cie admina:** ARCHITECTURE.md wspomina `profiles.role = 'admin'`, ale Twoja realna baza **nie ma kolumny `role`** (znasz to z konwencji DB). Dlatego ROTA NIE opiera dostępu na `role`. Dostęp = whitelist `user_id` w zmiennej środowiskowej `ROTA_OWNER_IDS` (patrz §6). RLS i tak ogranicza dane do `auth.uid()`, więc nawet bez gate'a nikt nie zobaczy Twoich danych — gate tylko ukrywa samą trasę przed światem.

### 3.1. `rota_tasks` — pula zadań (z nich losuje „Co teraz?")

```sql
CREATE TABLE rota_tasks (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pillar       TEXT NOT NULL CHECK (pillar IN ('kasa','dyplom','czlowiek')),
  title        TEXT NOT NULL,
  -- waga losowania: 1 = normalne, 2 = ważniejsze (lekki tylt losowania, nie twardy priorytet)
  weight       SMALLINT NOT NULL DEFAULT 1 CHECK (weight BETWEEN 1 AND 3),
  -- kontekst wykonania: gdzie/czym muszę być, żeby to zrobić (filtruje „Co teraz?")
  context_tag  TEXT CHECK (context_tag IN ('komp','telefon','wyjscie','gdziekolwiek')) DEFAULT 'gdziekolwiek',
  est_minutes  SMALLINT,                 -- szacowany czas; NULL = nie wiem
  is_done      BOOLEAN NOT NULL DEFAULT false,
  done_at      TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE rota_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rota_tasks_owner" ON rota_tasks
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE INDEX rota_tasks_pick_idx
  ON rota_tasks (user_id, is_done, pillar);
```

`context_tag` to jest ADHD-clou: gdy losujesz „Co teraz?" w tramwaju, nie chcesz dostać zadania wymagającego kompa. Filtrujesz pulę po tym, gdzie *fizycznie* jesteś.

### 3.2. `rota_chain` — łańcuch dni (serce motywacji, kopia mechaniki Fitatu)

```sql
CREATE TABLE rota_chain (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day          DATE NOT NULL,            -- jeden wiersz = jeden dzień
  -- co liczy się jako „zamknięty dzień": min 1 blok flow LUB min 1 win
  closed       BOOLEAN NOT NULL DEFAULT false,
  flow_blocks  SMALLINT NOT NULL DEFAULT 0,   -- ile bloków flow tego dnia
  wins_count   SMALLINT NOT NULL DEFAULT 0,   -- ile wpisów do win-loga
  note         TEXT,                          -- opcjonalna jedna myśl dnia
  UNIQUE (user_id, day)
);

ALTER TABLE rota_chain ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rota_chain_owner" ON rota_chain
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE INDEX rota_chain_day_idx ON rota_chain (user_id, day DESC);
```

**Definicja „zamkniętego dnia" (kluczowa — projektujesz tu próg, którego nie wolno zawalić):**
Dzień jest `closed = true`, jeśli zrobiłeś **min. 1 blok flow LUB min. 1 wpis do win-loga**. Celowo nisko. Bo cel łańcucha to *nieprzerwana ciągłość*, nie heroizm. 150 dni serii na Fitatu nie zrobiłeś maratonami — zrobiłeś codzienną niską poprzeczką. Tu identycznie. Niski próg = łańcuch się nie zrywa = mechanizm działa.

### 3.3. `rota_pillars` — stan 3 filarów + cel kwartalny

```sql
CREATE TABLE rota_pillars (
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pillar       TEXT NOT NULL CHECK (pillar IN ('kasa','dyplom','czlowiek')),
  -- czy ten filar jest „głównym cylindrem" w bieżącym kwartale
  is_primary   BOOLEAN NOT NULL DEFAULT false,
  quarter_goal TEXT,                     -- 1 cel na kwartał, krótko
  quarter_tag  TEXT,                     -- np. „2026-Q3" — do którego kwartału cel należy
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, pillar)
);

ALTER TABLE rota_pillars ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rota_pillars_owner" ON rota_pillars
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
```

### 3.4. `rota_milestones` — kamienie milowe na osi 1377 dni

```sql
CREATE TABLE rota_milestones (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  due_date     DATE NOT NULL,
  pillar       TEXT CHECK (pillar IN ('kasa','dyplom','czlowiek')),
  is_hit       BOOLEAN NOT NULL DEFAULT false,
  quarter_tag  TEXT,                     -- przypięcie do kwartału na „Mapie"
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE rota_milestones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rota_milestones_owner" ON rota_milestones
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE INDEX rota_milestones_due_idx ON rota_milestones (user_id, due_date);
```

**Seed kamieni milowych (Twoje znane daty — wpiszesz raz):**
- start roku akademickiego (paźdz. 2026)
- premiera kursnaldek (wrzesień 2026)
- sesja zimowa (luty 2027)
- rejestracja sp. z o.o.
- start stażu: **2029-10-01**
- koniec stażu / koniec okna: **2030-03-31**
- przejęcie gabinetu we Wrocławiu (data widełkowa)

---

## 4. Komponenty — pełna lista z odpowiedzialnością

Zgodnie z Twoim feature-folder pattern: `features/rota/`. Server components domyślnie, client tylko gdzie interakcja. Max ~150 linii/plik, zero cross-feature importów poza `features/shared/`.

```
features/rota/
├── components/
│   ├── RotaShell.tsx              [client] zakładki Dziś/Filary/Flow/Mapa, trzyma aktywny widok
│   ├── TimelineBar.tsx            [server-friendly] oś 1377→0 + % okna, cienka, u góry
│   ├── WhatNowButton.tsx          [client] RDZEŃ. guzik → losowanie → wyświetlenie 1 zadania
│   ├── PickedTaskCard.tsx         [client] wylosowane zadanie: tytuł, filar, „Flow ▶", „Zrobione ✓", „Inne →"
│   ├── ContextFilter.tsx          [client] gdzie jestem: komp / telefon / wyjście / gdziekolwiek
│   ├── ChainStrip.tsx             [client] ostatnie ~30 dni jako kropki; dziś podświetlone
│   ├── WinLog.tsx                 [client] pole „co dziś dowiozłem" + lista dzisiejszych winów
│   ├── PillarCard.tsx             [client] 1 z 3 filarów: cel kwartalny, pula zadań, dodawanie
│   ├── PillarBoard.tsx            [client] układ 3 PillarCard + wskaźnik „główny cylinder"
│   ├── FlowMode.tsx               [client] pełny ekran: 1 zadanie + 1 timer, reszta znika
│   ├── FlowTimer.tsx             [client] timer (domyślnie 25, edytowalny), liczy bloki
│   └── QuarterMap.tsx             [client] OSTATNI. ~15 kwartałów + kamienie milowe
│
├── server/
│   ├── loadRotaToday.ts          ładuje: dni-licznik, chain (30d), dzisiejsze winy, primary pillar
│   ├── loadRotaPillars.ts        filary + ich pule zadań + cele kwartalne
│   └── loadRotaMap.ts            kamienie milowe pogrupowane po kwartałach
│
├── api/                          ("use server")
│   ├── addTask.ts                + zadanie do filaru
│   ├── toggleTask.ts             zadanie zrobione / cofnięte
│   ├── logWin.ts                 + wpis do win-loga → podbija chain dnia
│   ├── recordFlowBlock.ts        zakończony blok flow → podbija chain dnia
│   ├── setQuarterGoal.ts         ustaw cel kwartalny filaru
│   ├── setPrimaryPillar.ts       który filar jest „głównym cylindrem"
│   └── upsertMilestone.ts        dodaj / zaznacz kamień milowy
│
├── hooks/
│   ├── useWhatNow.ts             logika losowania (filtr kontekstu + waga) — pure, testowalna
│   ├── useFlowTimer.ts           stan timera, liczenie bloków, respektuje prefers-reduced-motion
│   └── useChainStreak.ts         liczy aktualną długość łańcucha z danych chain
│
├── lib/
│   ├── days.ts                   STAŁE: END_DATE=2030-03-31, START, daysLeft(), windowPct()
│   ├── pickTask.ts               czysta funkcja: (zadania, kontekst) → 1 wylosowane (z wagą)
│   ├── pillars.ts                definicje 3 filarów: klucz, nazwa, kolor z Twojego design system
│   └── chain.ts                  reguła „dzień zamknięty", liczenie streaka
│
└── types.ts                      RotaTask, ChainDay, Pillar, Milestone, PickContext
```

### 4.1. Najważniejszy komponent: `useWhatNow` + `pickTask` (logika anty-paraliżu)

To jest serce. Pseudokod czystej funkcji `pickTask`:

```
pickTask(tasks, context):
  pula = tasks.filter(t => !t.is_done)
  jeśli context != 'gdziekolwiek':
     pula = pula.filter(t => t.context_tag == context OR t.context_tag == 'gdziekolwiek')
  jeśli pula pusta: return null   // UI pokaże „dorzuć zadanie" zamiast pustki
  // ważone losowanie: weight=2 wpada do worka 2x, weight=3 → 3x. Lekki tylt, nie twardy sort.
  worek = pula.flatMap(t => Array(t.weight).fill(t))
  return worek[random(worek.length)]
```

**Dlaczego losowanie z wagą, a nie sortowanie po priorytecie?** Bo sortowanie = Twój mózg widzi listę = znów decyzja = paraliż. Losowanie zdejmuje decyzję całkowicie, a waga pozwala lekko przechylić bez przywracania wyboru. To jest cała filozofia w jednej funkcji.

---

## 5. Tryb Flow — ochrona Twojego trybu „nakurwiam jak głupi"

Osobny ekran (nie modal — pełny `RotaShell` viewport), bo wchodzisz w niego, żeby świat zniknął.

**Co znika w trybie Flow:** zakładki, oś czasu, łańcuch, win-log, sidebar kursnaldek. **Co zostaje:** tytuł jednego zadania (duży, `DM Serif Display`), jeden timer, nic więcej. Tło ciemniejsze niż reszta (`#021110` zamiast `#002A27`) — sygnał „tryb skupienia".

**Tryb nocny (auto po 21:00 wg `user_time`):** jeszcze niższy kontrast, złoto przygaszone, zero animacji wejścia. Nie wybijamy Cię z nocnego flow migotaniem. To jest ukłon w stronę „rozkręcam się po 20:00".

**Koniec bloku:** timer dochodzi do zera → cichy, pojedynczy sygnał (bez serii dźwięków) → pytanie „jeszcze blok czy koniec?". Zakończony blok woła `recordFlowBlock` → podbija `flow_blocks` dnia → **zamyka dzień w łańcuchu**. Zamknięcie łańcucha to jedyny moment, gdzie ROTA daje wyraźną pozytywną informację zwrotną (kropka się zapala). To Twój dopaminowy hak, sprawdzony na Fitacie.

---

## 6. Routing, dostęp, wpięcie w kursnaldek

### 6.1. Trasa
Nowa grupa lub pojedyncza trasa: `app/(rota)/rota/page.tsx`. Poza `(dashboard)`, żeby nie dziedziczyć sidebara nauki — ROTA ma własny, minimalny shell.

### 6.2. Gate dostępu (bez kolumny `role`!)
W `proxy.ts` (Twój odpowiednik middleware, Next.js 16): jeśli ścieżka zaczyna się od `/rota`, sprawdź czy `user.id` jest w `process.env.ROTA_OWNER_IDS` (lista po przecinku). Jeśli nie — `redirect('/pulpit')`. Trasy nikt poza Tobą nie zobaczy, a RLS i tak chroni dane na poziomie bazy (podwójna kłódka).

```
// w proxy.ts, w sekcji po ustaleniu sesji:
if (pathname.startsWith('/rota')) {
  const owners = (process.env.ROTA_OWNER_IDS ?? '').split(',');
  if (!user || !owners.includes(user.id)) return redirect('/pulpit');
}
```

### 6.3. „Zakamuflowanie"
Brak linku w sidebarze. Wchodzisz przez bezpośredni URL `kursnaldek.pl/rota` albo zakładkę w przeglądarce. Dla świata trasa nie istnieje. (Jeśli chcesz dodatkowej warstwy — osobny subdomain `rota.kursnaldek.pl` przez Vercel, ale to over-engineering na v1. URL + gate wystarczy.)

### 6.4. Zero nowej infrastruktury
Wszystko siedzi na tym, co masz: Next.js 16, Supabase (4 tabele + RLS), Vercel auto-deploy z `main`. Żadnego nowego serwisu, żadnego nowego kosztu. To jest cała przewaga budowania tego u siebie.

---

## 7. Plan wdrożenia w FAZACH — i dlaczego kolejność jest święta

> **To jest najważniejsza sekcja dla Twojego mózgu.** Twój failure mode to „zbuduję idealny system zamiast robić robotę" i „skok na ciekawszy kawałek". Dlatego fazy są **zamknięte** — nie wolno tknąć Fazy N+1, póki Faza N nie żyje od kilku dni. Dokument ma Cię przed Tobą bronić.

### FAZA 1 — RDZEŃ (jeden weekend) ← TO MUSI POWSTAĆ NAJPIERW
Cel: rozwiązać paraliż decyzyjny. Nic więcej.
- `rota_tasks` + RLS
- `addTask`, `toggleTask`
- `WhatNowButton` + `PickedTaskCard` + `pickTask` + `ContextFilter`
- `TimelineBar` (sama oś 1377→0 — to 20 linii, daje natychmiastowy „wow")
- Gate w `proxy.ts` + `ROTA_OWNER_IDS`
**Kryterium przejścia dalej:** używasz „Co teraz?" przez 3 dni i czujesz, że zdejmuje paraliż. Jak nie — poprawiasz RDZEŃ, NIE dobudowujesz nowego.

### FAZA 2 — ŁAŃCUCH + FLOW (drugi weekend)
Cel: przenieść mechanikę Fitatu (która na Tobie działa) na pracę.
- `rota_chain` + `recordFlowBlock` + `logWin`
- `FlowMode` + `FlowTimer` + `useFlowTimer`
- `ChainStrip` (30 kropek) + `useChainStreak`
- `WinLog`
**Kryterium:** masz pierwszy 5-dniowy łańcuch z pracy. Czujesz ten sam ciąg co na Fitacie.

### FAZA 3 — FILARY (trzeci weekend)
Cel: porządek strategiczny, rotacja cylindrów.
- `rota_pillars` + `setQuarterGoal` + `setPrimaryPillar`
- `PillarCard` + `PillarBoard`
- podpięcie pul zadań pod filary (już są w `rota_tasks.pillar`)
**Kryterium:** masz ustawiony 1 cel na filar na bieżący kwartał i wiesz, który filar jest teraz „główny".

### FAZA 4 — MAPA (kiedyś, opcjonalnie)
Cel: widok z lotu ptaka na 15 kwartałów.
- `rota_milestones` + `upsertMilestone` + `QuarterMap` + `loadRotaMap`
**To jest miłe-do-zrobienia, nie konieczne.** Jeśli Fazy 1–3 dają Ci wartość, Mapa może poczekać miesiącami. Nie buduj jej z nudów.

---

## 8. Design — spójny z kursnaldek, ale z własnym charakterem

Bazujesz na swoim design system, żeby ROTA wyglądała jak część produktu, nie wtyczka:
- Tło `#002A27`, sidebar/topbar `#051615`, karty `#0a2322`
- Złoto `#C9A84C` (akcent / „Co teraz?" / zapalona kropka łańcucha)
- Sage `#367368` (timer, postęp, stany OK)
- `DM Serif Display` (liczba dni, tytuł zadania) + `DM Sans` (reszta)
- Ikony tylko Lucide, monoline 1.5px. Zero emoji w UI.

**Jeden świadomy odstępstwo od reszty kursnaldek:** tryb Flow ma własne, ciemniejsze tło `#021110` i wygaszony akcent. To jedyne miejsce, gdzie ROTA łamie spójność — celowo, bo to sygnał „inny stan umysłu". Cała śmiałość wydana w jednym miejscu (zasada „spend your boldness in one place").

**Sygnatura wizualna ROTA** (to, co ją wyróżnia): **łańcuch jako fizyczny ciąg kropek topniejący w czasie** — po lewej stare dni, po prawej dziś jako złota kropka z delikatną poświatą. Patrzysz i widzisz ciągłość albo dziurę. To jest emocjonalny rdzeń: nie chcesz zrobić dziury w złotym łańcuchu.

---

## 9. Czego ROTA świadomie NIE robi (anty-zakres)

Spisane, żeby Cię bronić przed sobą. Jeśli kiedyś zechcesz to dodać — to znak, że tracker zaczyna być prokrastynacją.
- ❌ Notyfikacje push / mailowe „zrób coś"
- ❌ Współdzielenie / social / leaderboard z innymi (to jest TYLKO Twoje)
- ❌ Integracje (kalendarz, Fitatu API, Apple Health) — kuszące, ale to Faza „nigdy" na v1
- ❌ Statystyki-dla-statystyk (wykresy produktywności tygodniowej itd.) — to karmi analityka w Tobie, nie wykonawcę
- ❌ Kary, „streak freeze za punkty", grywalizacja rodem z Duolingo — Twój próg jest niski właśnie po to, żeby kar nie trzeba było

---

## 10. Pierwszy ruch — co robisz JUTRO (nie cały plan naraz)

Żeby ten dokument sam nie stał się przytłoczeniem (ironia byłaby gruba):

1. Odpal Cursor. Prompt (Opus, multi-file): „Stwórz `features/rota/`, tabelę `rota_tasks` z RLS wg wzorca z supabase-schema.sql, server action `addTask`/`toggleTask`, oraz trasę `app/(rota)/rota/page.tsx` z komponentami `RotaShell`, `WhatNowButton`, `PickedTaskCard`, `ContextFilter`, `TimelineBar`. Gate w proxy.ts przez ROTA_OWNER_IDS. Tło i kolory z design system. Commit: `feat(rota): rdzeń trackera — Co teraz + oś 1377 dni`. Zweryfikuj `npm run build`."
2. Dodaj `ROTA_OWNER_IDS` (Twój `user_id`) w Vercel env.
3. Wrzuć 5 realnych zadań (po ~2 na filar).
4. Klikaj „Co teraz?" przez 3 dni. NIC nie dobudowuj.

Reszta faz czeka. Łańcuch zaczyna się od jednej kropki.

---

*„Pressure is for tyres." — ten tracker jest zbudowany dokładnie wokół tego zdania: zero presji, sam ciąg.*
