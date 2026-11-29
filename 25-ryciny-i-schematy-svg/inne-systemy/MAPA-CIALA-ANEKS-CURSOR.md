
---

## Aneks — Mapa ciała (KROKI 16–19, 10.10.2026)

Źródło: czat wykonawczy „Mapa ciała + ilustracje premium” (handoff `claude/MAPA-HANDOFF-ILUSTRACJE.md`, raporty `claude/mapa/RAPORT-PARTIA-0…4.md`). Gotowy prototyp działa jako artifact „Mapa ciała” (`https://claude.ai/artifact/Go1FhmuH3Z5ZUKybLwJhMy`). Silnik referencyjny: `claude/mapa/partia2/mapa.js` + `claude/mapa/brand/mapa_template.html` (szablon w stylu platformy).

**Te kroki idą PO KROKACH 13–14 (atlas).** Mapa czyta te same tabele `drug_targets` / `drugs` / `drug_target_links` i jest czwartym widokiem atlasu — tym, dla którego KROK 13 zostawił miejsce w typie `AtlasView`.

### Co jest gotowe (policzone, nie deklarowane)

- **30 węzłów:** 1 × L1 (sylwetka), 19 × L2 (narządy i układy), 10 × L3 (komórki, synapsy, ząb, ślinianki, bakteria, HIV). **176 hotspotów.**
- **Pokrycie atlasu:** 489 z 491 celów jest przypiętych do ≥1 hotspotu.
  - Leki [B]: **555/555 osiągalne ze schematów L2–L3**.
  - Wszystkie leki z celami: 1405/1487 na schematach L2–L3; resztę widać w listach narządów na L1.
- **Kontrola Studio dla każdego węzła:** 30/30 bez uwag. Sprawdzane:
  - warstwy;
  - zero literałów koloru poza `#base`;
  - atrybucja;
  - każdy cel w atlasie z ≥1 lekiem;
  - brak nachodzących napisów;
  - kotwica wewnątrz kształtu (`isPointInFill` / `isPointInStroke`);
  - `data-otworz` wskazuje istniejący węzeł;
  - węzeł ma rodzica.
- **Recenzja merytoryczna:** każda partia przeszła recenzję świeżego agenta. Poprawki są naniesione, a uwagi otwarte wypisane w raportach partii.
- **Atlas:** w trakcie prac poprawiony i rozszerzony (wersja 8: 491 celów, 1487 leków). **Plik `content/farmakologia/atlas.json` w repo jest nieaktualny** — podmień go na nowy z paczki niżej, zanim odpalisz importer z KROKU 4 (liczby w KROKU 5 zmienią się na: cele 491, leki 1487).

### Paczka do repo

Na komputerze: `Claude outputs/_repo_content/farmakologia/`. Przeciągnij do `content/farmakologia/`:
```
content/farmakologia/atlas.json        ← podmiana (wersja 8)
content/farmakologia/mapa/mapa.json    ← drzewo węzłów, hotspoty, cele wirtualne, tkanki
content/farmakologia/mapa/svg/*.svg    ← 30 plików, kontrakt SVG v1.1
content/farmakologia/mapa/LICENCJA.md  ← atrybucja Servier
```

**`mapa.json` (wersja 1.2)**:
```jsonc
{
  "wersja": "1.2",
  "atrybucja": "Servier Medical Art (Servier), CC BY 4.0, …",
  "wezly": [{
    "id": "serce", "poziom": 2, "rodzice": ["cialo"], "tytul": "Serce · układ przewodzący",
    "krotko": "Serce", "svg": "svg/serce.svg", "atrybucja": "servier" | "wlasna",
    "intro": {"h": "…", "p": "…", "lancuch": "…"}, "quiz": "Gdzie w sercu działa {lek}?",
    "kolejnosc": 2,
    "hotspoty": [{"id": "sr-hs-sa", "nazwa": "…", "cele": ["kanal-hcn", "kanal-na-bramkowany-napieciem@antyarytmiczne"],
                  "typ": null | "tkanka", "otworz": null | "<id węzła>"}]
  }],
  "cele_wirtualne": {"receptor-m3@atropina+butylobromek-hioscyny": {
      "nazwa": "…", "cel_bazowy": "receptor-m3", "filtr": "atropina+butylobromek-hioscyny",
      "leki": [{"lek": "atropina", "dzialanie": "antagonista"}]}},
  "tkanki": {"tk-szkliwo": {"nazwa": "…", "opis": "…", "leki": ["fluorek-sodu", …]}},
  "pokrycie": {…}
}
```

**Cel wirtualny** (`cel@filtr`) to ten sam cel z atlasu, ograniczony do leków, które działają w danej tkance. Przykład: M₃ w żołądku to tylko atropina i butylobromek hioscyny, a nie 48 leków z listy M₃. Listy leków są **już rozwiązane** w `cele_wirtualne` — importer ich nie liczy, tylko przepisuje. Rozwiązuje je skrypt mapy po stronie treści. Jeśli zmienisz atlas, odśwież paczkę z czatu mapy, nie poprawiaj ręcznie.

**Rozmiar.** Najcięższe pliki SVG: hepatocyt i sylwetka (ok. 1,1 MB), nadnercza 0,9 MB, patogeny 0,8 MB. Całość po gzip ok. 2,9 MB. Ładowanie leniwe, węzeł po węźle (KROK 17). **Nie wkładaj SVG do bundla.**

---

## KROK 16 — migracja + import mapy

```
Zadanie: tabele i importer mapy ciała. Wymaga KROKÓW 2–5 (atlas w bazie,
z podmienionym atlas.json z aneksu). ZERO zmian w UI.

1. scripts/2026-10-1X-body-map.sql (+ -down.sql):

BEGIN;
CREATE TABLE public.body_map_nodes (
  id            text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  level         smallint NOT NULL CHECK (level BETWEEN 1 AND 3),
  parents       text[] NOT NULL DEFAULT '{}',   -- pierwszy rodzic = ścieżka okruszków
  title         text NOT NULL,
  short_title   text NOT NULL,
  svg_path      text NOT NULL,                  -- ścieżka w buckecie body-map
  svg_hash      text NOT NULL,
  attribution   text NOT NULL CHECK (attribution IN ('servier','wlasna')),
  intro         jsonb NOT NULL,                 -- {h,p,lancuch}
  quiz_template text NOT NULL,                  -- zawiera {lek}
  display_order integer NOT NULL,
  is_active     boolean NOT NULL DEFAULT true
);
CREATE TABLE public.body_map_hotspots (
  id        text PRIMARY KEY,                   -- id z SVG, np. sr-hs-sa
  node_id   text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  name      text NOT NULL,
  kind      text CHECK (kind IN ('tkanka')),
  opens     text REFERENCES public.body_map_nodes(id),
  targets   text[] NOT NULL                     -- surowe id z data-cel (z @filtrem)
);
-- Rozwiązane powiązania hotspot → lek. Jedno źródło prawdy dla trybu leku,
-- quizu i panelu. Liczone importerem, odświeżalne (tu wolno DELETE+INSERT).
CREATE TABLE public.body_map_hotspot_drugs (
  hotspot_id text NOT NULL REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  target_key text NOT NULL,                     -- 'receptor-m3@atropina+…' albo 'tk-szkliwo' albo id celu
  drug_id    text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  action     text NOT NULL DEFAULT '',
  PRIMARY KEY (hotspot_id, target_key, drug_id)
);
CREATE INDEX body_map_hotspot_drugs_drug_idx ON public.body_map_hotspot_drugs (drug_id);
CREATE TABLE public.body_map_tissues (
  id text PRIMARY KEY CHECK (id ~ '^tk-'), name text NOT NULL, description text,
  drug_ids text[] NOT NULL
);
-- Studio w aplikacji: recenzja i pinezki. Wspólna tabela z autorem i datą,
-- NIE localStorage (wymóg z handoffu).
CREATE TABLE public.body_map_reviews (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  node_id     text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  hotspot_id  text REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  author_id   uuid NOT NULL REFERENCES auth.users(id),
  status      text NOT NULL CHECK (status IN ('ok','uwaga','blad')),
  comment     text CHECK (length(comment) <= 2000),
  pin_x       real, pin_y real,                 -- współrzędne viewBox węzła (pinezka)
  svg_hash    text NOT NULL,                    -- recenzja dotyczy tej wersji pliku
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz, resolved_by uuid REFERENCES auth.users(id)
);
ALTER TABLE public.body_map_nodes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspots       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspot_drugs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_tissues        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_reviews        ENABLE ROW LEVEL SECURITY;
-- treść: zero polityk (czyta serwer po assertSubjectAccess), jak w KROKU 2
CREATE POLICY body_map_reviews_staff ON public.body_map_reviews
  FOR ALL TO authenticated
  USING (private.is_admin_or_moderator((SELECT auth.uid())))
  WITH CHECK (private.is_admin_or_moderator((SELECT auth.uid())) AND author_id = (SELECT auth.uid()));
COMMIT;

2. scripts/farma/import-map.ts (dopisz do import-all PO atlasie):
   - waliduje mapa.json Zod-em
   - SVG: sanitizacja DOMPurify (jsdom, devDependency) profilem svg+svgFilters
     z ALLOWED_ATTR uzupełnionym o: class, data-cel, data-typ, data-otworz,
     data-nazwa, data-hs, data-schemat, data-poziom, data-wersja, data-baza,
     data-atrybucja, tabindex, role, aria-label, clip-path, mask, fill-rule,
     clip-rule, transform. Po sanitizacji sprawdź, że liczba <g class="hs …">
     i <circle class="anc"> się nie zmieniła — jeśli DOMPurify coś wyciął,
     importer przerywa (cicho zgubiony hotspot = zepsuta mapa).
   - upload do PRYWATNEGO bucketu body-map: {node_id}.svg, contentType
     image/svg+xml, upsert; svg_hash = sha1 pliku po sanitizacji
   - body_map_nodes, body_map_hotspots (id hotspotu z SVG), body_map_tissues
   - body_map_hotspot_drugs: dla każdego hotspotu i każdego target_key:
       tk-…        → tkanki[tk].leki (action '')
       cel@filtr   → cele_wirtualne[cel@filtr].leki
       zwykły cel  → drug_target_links WHERE target_id = cel AND drug is_active
     Lek, którego nie ma w drugs → do raportu (nie błąd krytyczny)
   - każdy targets[] musi istnieć: zwykły w drug_targets, wirtualny w
     cele_wirtualne, tkanka w tkanki — inaczej TWARDY błąd
   - opens musi wskazywać węzeł; węzeł L2/L3 musi mieć ≥1 rodzica; każdy
     rodzic musi mieć hotspot z opens = ten węzeł (inaczej węzeł nieosiągalny)
   - rekord, który zniknął z pliku → is_active = false (węzły); hotspoty
     i powiązania można przeliczyć od zera

RAPORT (wklej): nodes 30 | hotspots 176 | virtual targets 97 | tissues 8 |
hotspot_drug rows N | leki [B] osiągalne ze schematów L2–L3: 555/555 |
bucket body-map: 30 plików, łączny rozmiar.
Test idempotencji: drugi przebieg = „bez zmian”.
```

---

## KROK 17 — komponent `<BodyMap>`

```
Zadanie: widok „Mapa” w atlasie (/przedmioty/[subjectId]/atlas?widok=mapa)
z komponentem <BodyMap>. Wymaga KROKÓW 13 i 16.
Referencja zachowania: artifact „Mapa ciała” i silnik
claude/mapa/partia2/mapa.js — przenieś LOGIKĘ, nie styl kodu. Komponenty
w features/body-map/{components,server,hooks,lib}; max 150 linii na plik.

DANE
- features/body-map/server/loadMapTree.ts (assertSubjectAccess → service
  role): węzły (id, level, parents, title, short_title, intro, quiz_template,
  svg_hash, attribution) + hotspoty (id, node_id, name, kind, opens) +
  dla trybu leku: Map<drug_id, hotspot_id[]> z body_map_hotspot_drugs.
  Lekki JSON, cache po svg_hash-ach (revalidateTag 'body-map:farmakologia').
- SVG węzła: route handler /api/body-map/[subjectId]/[nodeId] → assertSubjectAccess
  → pobranie z bucketu service role → odpowiedź text/svg+xml, Cache-Control
  private, max-age=86400, ETag = svg_hash. Klient pobiera fetch-em PRZY
  WEJŚCIU w węzeł i prefetchuje dzieci bieżącego węzła (hotspoty z opens).
  NIE <img>: SVG wstawiasz INLINE (dangerouslySetInnerHTML po sanitizacji
  z importera), bo hotspoty muszą być klikalne, a kolory warstw idą z
  var(--d-*) — tak jak ryciny w notatkach (KROK 9).
- Panel hotspotu: leki pobierane na żądanie (server action
  getHotspotDrugs(hotspotId) → body_map_hotspot_drugs + drugs, [B] najpierw,
  potem alfabetycznie; tkanka: opis + leki). Klik w lek → karta leku (KROK 14).

NAWIGACJA (semantyczny zoom, jak w prototypie)
- klik w hotspot z data-otworz: tween viewBox do bboxa hotspotu (≈400 ms,
  ease-out cubic), potem crossfade (≈200 ms) do SVG dziecka startującego
  z ciasnego kadru (środek 40% viewBoxa) i rozwinięcie do pełnego
- okruszki „Człowiek › Wątroba › Hepatocyt” + „Wstecz” (animacja odwrotna:
  rodzic startuje z kadru na hotspot dziecka)
- stan w URL: ?wezel=hepatocyt (głęboki link; odświeżenie = ten sam węzeł,
  ścieżka z pierwszego rodzica)
- zoom: kółko (wokół kursora), szczypanie dwoma palcami, przeciąganie,
  przyciski + / − / „Cały widok”; zoom ograniczony do 1/8 viewBoxa;
  przeciąganie nie odpala kliknięcia (próg 4 px)
- prefers-reduced-motion: bez tweenów i crossfade, natychmiastowa podmiana
- węzeł, którego pobranie się nie udało: komunikat „Nie udało się wczytać
  ilustracji” + „Spróbuj ponownie”, okruszki działają

TRYBY (przełącznik w nagłówku mapy)
- Nauka: klik w hotspot → panel (intro węzła, gdy nic nie wybrane; po
  wyborze: nazwa, cele z rozwijanymi listami leków, „Wejdź głębiej” jeśli
  opens)
- Lek: pole z podpowiedziami (normalizePl po nazwie i aliasach, jak
  wyszukiwarka atlasu) → podświetlenie hotspotów z tym lekiem na bieżącym
  poziomie; hotspot z opens podświetla się, jeśli lek jest gdziekolwiek
  w jego poddrzewie; lista „Gdzie działa” (węzeł › hotspot) ze skokiem
- Quiz: „Gdzie działa {lek}?” na bieżącym węźle (losuj lek [B] z hotspotów
  węzła; poprawne = każdy hotspot z tym lekiem) + wariant „ścieżka” od L1
  (punkt za każdy dobry poziom). Wyniki quizu NIE idą do FSRS ani do
  statystyk pytań.
- Studio: tylko admin/moderator (patrz KROK 18)

PUSTE STANY
- hotspot bez leków po filtrach aktywności (lek wyłączony z atlasu) →
  panel „Brak aktywnych leków dla tego miejsca”, hotspot dalej klikalny
- węzeł is_active = false → link z rodzica nie renderuje się jako „wejdź
  głębiej”; bezpośredni URL → powrót do rodzica z toastem

ATRYBUCJA (wymóg licencji CC BY 4.0)
- pod każdym węzłem z attribution = 'servier' stała stopka:
  „Ilustracja bazowa: Servier Medical Art (Servier), licencja CC BY 4.0.
   Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.”
  z linkami do https://smart.servier.com i licencji. Nie w tooltipie,
  nie zwinięta — zawsze widoczna. Węzeł 'wlasna' — bez stopki Servier.

WYGLĄD (identyfikacja Kurs na LDEK — ta sama co aplikacja i prezentacje)
- Chrome mapy (nagłówek, okruszki, panel, przyciski, chipy) = istniejące
  tokeny aplikacji z @theme w app/globals.css. NIE dodawaj nowych kolorów
  ani fontów. Fonty: DM Serif Display (tylko tytuły: nazwa węzła w panelu,
  pytanie quizu; waga 400, bez sztucznego bolda) + DM Sans (cała reszta,
  także etykiety w SVG). Ikony Lucide 1.5 px, zero emoji.
- Mapowanie ról (prototyp → aplikacja): tło #002A27, karta/panel #0A2322,
  tekst #E8E0D0, tekst pomocniczy #A6B9AB, linie #1E4541, aktywny tryb
  i CTA złote #C9A84C z tekstem #241A05, linki/okruszki #D9B45B, [B] =
  złoty chip (tekst #D9B45B, tło #2A3A27).
- PLANSZA Z RYCINĄ jest ZAWSZE BIAŁA (#FFFFFF), także w ciemnym motywie
  aplikacji — biała karta w zielonej ramie (ta sama zasada co w
  prezentacjach: rycina = białe tło, ciemnozielony tekst). Ilustracje
  Servier są malowane pod białe tło; na ciemnej zieleni tracą kontrast.
- Tokeny planszy (--d-*) skopiuj 1:1 z claude/mapa/brand/mapa_template.html do
  features/body-map/styles/body-map.css, zawężone do .body-map — NIE
  zmieniają się z motywem: --d-bg #FFFFFF, --d-ink #002A27 (podpisy),
  --d-ink2 #367368 (podtytuły, linie prowadzące), --d-cap #647E75,
  --d-hit #C9A84C (wypełnienie podświetlenia, krycie .36),
  --d-hit-line #8A6A1C (obrys podświetlenia — ciemniejsze złoto, bo
  #C9A84C na bieli ma za mały kontrast), reszta --d-* jak w pliku.
- Jeśli aplikacja ma motyw jasny: chrome jasny = tło #F4F0E8, karta
  #FFFFFF, tekst #002A27, pomocniczy #5E776E, linie #DDD5C4, aktywny tryb
  #002A27 z tekstem #F4F0E8, [B] tekst #7A5C14 na #F3E7C4. Plansza bez
  zmian. Podstawa ilustracji (#base) ma kolory oryginalne i NIE zmienia
  się z motywem.
- Nad tytułem mapy eyebrow „FARMAKOLOGIA” (caps, letterspacing .18em,
  złoty) — ten sam komponent Eyebrow co na stronie, jeśli już istnieje.

DOSTĘPNOŚĆ
- hotspoty mają tabindex=0, role=button, aria-label (z pliku) → Tab
  przechodzi po hotspotach w kolejności z SVG, Enter/Spacja = klik,
  Escape = wróć poziom wyżej, aria-live w panelu
- focus po wejściu do dziecka trafia na pierwszy hotspot; po powrocie —
  na hotspot, z którego się weszło

Z KARTY LEKU (KROK 14): przycisk „Pokaż na mapie”, gdy lek ma ≥1 wiersz
w body_map_hotspot_drugs → mapa w trybie leku z tym lekiem.
```

---

## KROK 18 — Studio w aplikacji

```
Zadanie: tryb Studio mapy dla admina i moderatora. Recenzja zapisuje się
do public.body_map_reviews (autor, data, wersja pliku), nie do localStorage.

1. Kontrole automatyczne bieżącego węzła (port funkcji checks() z
   prototypu, liczone w przeglądarce na wstawionym SVG):
   - warstwy base / hotspots / labels / pins
   - zero literałów koloru poza #base (fill/stroke inne niż var(--…),
     none, currentColor w warstwach interaktywnych)
   - atrybucja dla data-baza="servier"
   - każdy data-cel ma ≥1 lek (z loadMapTree)
   - nachodzące napisy (getBBox, tolerancja 1 px)
   - kotwica circle.anc wewnątrz kształtu swojego hotspotu:
     isPointInFill dla .ov-f, isPointInStroke dla .ov-s, punkt przeliczony
     przez getCTM() kształtu; dopasowanie kotwicy po data-hs
   - data-otworz wskazuje aktywny węzeł; węzeł L2/L3 ma rodzica
   Wynik: lista hotspotów z OK / UWAGA / BŁĄD.
2. Zakładka „Całe drzewo”: % celów atlasu przypiętych do hotspotów,
   leki [B] osiągalne ze schematów L2–L3 (dziś 555/555), lista celów
   z lekami [B] bez miejsca.
3. Recenzja ręczna: przy każdym hotspocie status (OK / uwaga / błąd)
   + komentarz; pinezka = klik w ilustrację z wciśniętym Alt zapisuje
   pin_x/pin_y w układzie viewBox. Zapis server action → body_map_reviews
   (author_id z sesji, svg_hash bieżącego pliku). Recenzje do starszego
   svg_hash wyświetlają się wyszarzone z dopiskiem „dotyczy poprzedniej
   wersji ilustracji”.
4. Lista otwartych uwag (resolved_at IS NULL) na stronie /admin/mapa
   z filtrem po węźle i „Oznacz jako rozwiązane”.
Student nie widzi przełącznika Studio, a server actions Studio odrzucają
nie-admina (test).
```

---

## KROK 19 — testy akceptacyjne mapy

```
Zadanie kontrolne. Dowody, nie opis. Playwright (jest w projekcie albo
uruchom testy lokalnie skryptem, bez dodawania zależności do produkcji).

1. KOTWICA W KSZTAŁCIE — dla WSZYSTKICH 30 węzłów: wejdź w węzeł, uruchom
   kontrole Studio, oczekiwane 0 błędów. Wklej tabelę węzeł | hotspoty | błędy.
2. NAWIGACJA: Człowiek › Wątroba › Hepatocyt i Człowiek › Mózg ›
   Synapsa DA klikami; okruszki poprawne; „Wstecz” wraca o poziom;
   odświeżenie na ?wezel=hepatocyt otwiera hepatocyt z pełnymi okruszkami.
3. TELEFON 375 px (emulacja dotyku): szczypanie przybliża ilustrację, nie
   stronę; przeciąganie przesuwa; tap w hotspot otwiera panel; brak
   poziomego przewijania strony (document.scrollingElement.scrollWidth
   ≤ 375). Screen L1 i jednego L3.
4. KLAWIATURA: od L1 tylko Tab/Enter dojdź do synapsy GABA i otwórz panel
   receptora GABA-A; Escape wraca do mózgu; focus wraca na hotspot
   „kora mózgu”. Nagranie albo seria screenów.
5. WYGLĄD: screen węzła serce w motywie aplikacji (i jasnym, jeśli
   istnieje) — chrome w tokenach aplikacji, plansza biała w obu,
   podświetlenie hotspotu złote z ciemnozłotym obrysem, #base bez zmian,
   fonty DM Serif Display / DM Sans (DevTools → Computed → font-family).
6. TRYB LEKU: „lewodopa” → podświetlone mózg (L1), jądra podstawy (L2),
   dekarboksylaza DOPA i D₂ (L3 synapsa DA); lista „Gdzie działa” zawiera
   te miejsca. „propranolol” → serce i synapsa adrenergiczna.
7. ATRYBUCJA: na każdym z 29 węzłów 'servier' stopka CC BY widoczna (synapsa
   adrenergiczna to rysunek własny — bez stopki). Zapytanie po body_map_nodes + screen dwóch węzłów.
8. LENIWE ŁADOWANIE: pierwsze wejście na mapę pobiera wyłącznie
   cialo.svg (Network); wejście w węzeł pobiera jego plik; druga wizyta
   w tym samym węźle — 304 albo z cache. Rozmiar transferu L1 (gzip).
9. DOSTĘP: student bez roku 3 → /api/body-map/… zwraca 403/redirect;
   (await supabase.from('body_map_nodes').select('id')).data → [].
10. WYDAJNOŚĆ (Fast 4G, mobile): TTFB i LCP widoku mapy, czas od kliknięcia
    „wejdź głębiej” do pełnego węzła dziecka (cel < 800 ms z cache).
```

**Pułapki mapy (dopisz do Załącznika B):**

| Pułapka | Gdzie | Co robić |
|---|---|---|
| `<img src="x.svg">` — hotspoty nieklikalne, tokeny `--d-*` nie działają | 17 | SVG inline po sanitizacji z importera |
| DOMPurify wycina `data-*`, `tabindex`, `role`, `mask` | 16 | jawne ALLOWED_ATTR + test liczby hotspotów po sanitizacji |
| Cel wirtualny `cel@filtr` traktowany jak id celu | 16, 17 | rozwiązany w `body_map_hotspot_drugs`; klient nie parsuje `@` |
| Kliknięcie po przeciągnięciu otwiera hotspot | 17 | próg 4 px, flaga `moved` jak w prototypie |
| Pinch-zoom przybliża całą stronę zamiast ilustracji | 17 | `touch-action: none` na kontenerze SVG + własna obsługa wskaźników |
| Ten sam lek w 40 hotspotach zalewa listę „Gdzie działa” | 17 | grupowanie po węźle, L1 zwinięte |
| Recenzje Studio w localStorage giną i są niewspólne | 18 | `body_map_reviews` z autorem i `svg_hash` |
| Atrybucja w tooltipie albo tylko na L1 | 17 | stała stopka przy każdym węźle Servier |
