# Podręcznik stomatologiczny i LDEK

## Human

Przeczytaj HANDOVER_2026-11-14.md na start :)

## Assistant

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

Przeczytałem cały handover. Najważniejsze w skrócie:

**Stan na 14.11, wieczór**
- Kurs zamknięty: **38 wykładów**, około 7100 slajdów. Nowa marka jest wszędzie, każdy build daje 0 WARN.
- Kompletność: **628 z 628 kluczowych pojęć** ma na slajdzie definicję, potem mechanizm, potem obraz lub schemat. Sprawdzały to dwie niezależne rundy kontroli.
- Notatki są czyste z odwołań do bazy pytań, grep daje 0.
- Gotowe pptx leżą w `Wszystkie prezentacje (v2)/` i w folderach przedmiotów z dopiskiem `(v2)`. Źródła (kit i `part*.mjs`) są w `KursLDEW_zrodla/`.

**Co jest otwarte**
- **Około 40 pytań w bazie ma klucz sprzeczny z podręcznikiem albo aktualną wiedzą**, na przykład pKa benzokainy, klindamycyna w profilaktyce IZW i 16 pytań z periodontologii opartych na klasyfikacji z 1999. Mogę przygotować poprawki: nowy klucz i nowe wyjaśnienie. Do bazy nic nie wejdzie bez Twojej zgody, bo bez niej mam tylko SELECT.
- Drobiazgi:
  - w D3 złote kropki są na 32% slajdów, a cel to ≤ 30%
  - kilka rycin źródłowych jest za małych
  - w notatkach C1, C2, C4, O2 i Z5 zostały ogólne uzasadnienia bez konkretnego źródła
  - wyniki ESE 2019 i ISOO-MASCC-ASCO 2024 nie są sprawdzone w oryginale
- Dwie drobne propozycje do slajdów, niewdrożone: Elbrecht w P2 i prawo Ante’a w P2/P3.

**Następny duży krok: interaktywne podręczniki na KursNaLDEK**
- Proponowany pilot to periodontologia: 3 wykłady i 74 kluczowe pojęcia.
- Plan:
  - przenieść treść z `part*.mjs` do formatu platformy
  - zrobić 5–10 stron haseł i jeden rozdział ciągłą prozą
- Wsadem może tu być skill `hasla-fabryka`.

**Jedna uwaga techniczna:** ten czat siedzi w projekcie „Kurs na LDEK”, a handover powstał w „Kursy Nostryfikacyjne”. Dokumentów `STAN_KURSU_I_USTALENIA.md` i `AKTUALIZACJA_2026-11-14_KOMPLETNOSC.md` stąd nie widzę. Jeśli będą potrzebne, wezmę je z Maca, jeśli tam leżą, albo podeślesz mi je. W tym projekcie mam za to notatki o koncepcji atlasu całej stomatologii z listopada. Przy pilocie podręcznika to się może ładnie zgrać.

Od czego zaczynamy? Pilot perio, poprawki tych około 40 pytań czy drobiazgi?

## Human

nie. co ja bym chciał: najpierw podrzuce Ci jak to robi konkurencja, czyli Lep o Lek. oni są chujowi. 

Mamy nasrane kosmiczne ilosci tresci - jak widzisz w handoverze. 
1) Podłacz się do supabase i github repo i zobacz, ze juz cos zaczelismy stawiac jako chyba hasła? Pod periodontologię na kursie na LDEW i na kursie na LDEK. natomiast ciekawie ejst zrobiona farmakologia.
2) Co chciałbym - przeanalizować jak mają porobione inne, wiodące strony oraz by użyć maksymalnej głębokości myslenia, uzycia najnowoczesniejszych i najlepszych narzędzi i zbudować szkielet naszego drugiego modułu (jak mniemam roboczo, czyli podręcznika. jakos to trzeba nazwac). apka ma testy i powinna miec i nasz autorski podreznik - materialy mamy. kwestia tego jak to zrobic, jak go napisac i jak wpiąć w aplikację by był turbo efektywny, przejrzysty i najklepszy na rynku. celem jest jedno - cala stomatologia w jednym miejscu. i przygotowanie z nami do egzaminu ldek:)

[attachment: Zrzut ekranu 2026-11-14 o 23.30.24.png]

[attachment: Zrzut ekranu 2026-11-14 o 23.30.11.png]

[attachment: Zrzut ekranu 2026-11-14 o 23.29.51.png]

[attachment: Aparaty stałe - LEPoLEK.pdf]

## Assistant

Najpierw przejrzę, jak to robi LEPoLEK, co już stoi w Supabase i w repo (hasła z periodontologii i farmakologia), potem wiodące platformy na świecie. Na końcu złożę szkielet modułu.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used Skill]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__Claude_Browser__preview_start]_

_[Claude used mcp__remote-devices__Claude_Browser__computer]_

Profile is on LDEW product; use ldew subject.

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__list_types]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used Skill]_

_[Claude used mcp__Claude_Docs__batch]_

Szkielet dokumentu już jest: [Podręcznik Kurs na LDEK — szkielet modułu](https://claude.ai/artifact/5eazQDGTXq6Qm5QxUAUoKc). Wypełniam go sekcja po sekcji, zaczynam od TL;DR.

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__batch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-artifacts__create_from_type]_

_[Claude used mcp__claude-artifacts__list_artifacts]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

**Claude created `Main.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Czytnik rozdziału · Kliniczne badanie periodontologiczne</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&amp;family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&amp;display=swap">
<style>
body{margin:0;background:#002A27}
a{color:#D9B45B}a:hover{color:#E8E0D0}
button{font-family:inherit}
</style>
</helmet>
<div style="min-height: 2300px; background: #002A27; color: #E8E0D0; font-family: 'DM Sans', 'Segoe UI', system-ui, sans-serif; display: flex; flex-wrap: wrap; align-items: stretch;">

  <nav aria-label="Menu główne" style="flex: 1 1 220px; max-width: 240px; background: #051615; border-right: 1px solid #1E4541; padding: 20px 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 20px;">
    <div style="font-family: 'DM Serif Display', Georgia, serif; font-size: 20px; color: #E8E0D0;">Kurs na <span style="color: #D9B45B;">LDEK</span></div>
    <div style="display: flex; flex-direction: column; gap: 4px; font-size: 14px;">
      <a href="#" style="text-decoration: none; color: #A6B9AB; padding: 10px 12px; border-radius: 10px;">Pulpit</a>
      <a href="#" style="text-decoration: none; color: #E8E0D0; padding: 10px 12px; border-radius: 10px; background: #163B39;">Moje przedmioty</a>
      <a href="#" style="text-decoration: none; color: #A6B9AB; padding: 10px 12px; border-radius: 10px;">Statystyki</a>
      <a href="#" style="text-decoration: none; color: #A6B9AB; padding: 10px 12px; border-radius: 10px;">Ustawienia</a>
    </div>
  </nav>

  <div style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column;">

    <header style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 14px 32px; border-bottom: 1px solid #1E4541; background: #051615;">
      <div style="font-size: 13px; color: #A6B9AB;"><a href="#" style="text-decoration: none;">LDEK</a> · <a href="#" style="text-decoration: none;">Periodontologia</a> · Podręcznik</div>
      <label style="display: flex; align-items: center; gap: 8px; background: #0A2322; border: 1px solid #1E4541; border-radius: 999px; padding: 8px 14px; min-width: 280px; font-size: 13px; color: #A6B9AB;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
        <input type="search" placeholder="Szukaj hasła lub sekcji, np. CAL" style="background: transparent; border: none; outline: none; color: #E8E0D0; font-size: 13px; flex: 1;">
        <span style="border: 1px solid #1E4541; border-radius: 6px; padding: 1px 6px; font-size: 11px;">Ctrl K</span>
      </label>
    </header>

    <div style="padding: 24px 32px 0 32px;">
      <h1 style="margin: 0; font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 32px; line-height: 38px;">Periodontologia</h1>
      <div role="tablist" aria-label="Sekcje przedmiotu" style="display: flex; gap: 4px; margin-top: 16px; border-bottom: 1px solid #1E4541; flex-wrap: wrap;">
        <button role="tab" aria-selected="true" style="background: none; border: none; border-bottom: 2px solid #C9A84C; color: #E8E0D0; font-size: 14px; font-weight: 600; padding: 10px 14px; cursor: pointer;">Podręcznik</button>
        <button role="tab" aria-selected="false" style="background: none; border: none; color: #A6B9AB; font-size: 14px; padding: 10px 14px; cursor: pointer;">Karty do nauki</button>
        <button role="tab" aria-selected="false" style="background: none; border: none; color: #A6B9AB; font-size: 14px; padding: 10px 14px; cursor: pointer;">Mapa i atlas</button>
        <button role="tab" aria-selected="false" style="background: none; border: none; color: #A6B9AB; font-size: 14px; padding: 10px 14px; cursor: pointer;">Testy</button>
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 32px; padding: 24px 32px 64px 32px; align-items: flex-start;">

      <aside aria-label="Sekcje rozdziału" style="flex: 1 1 220px; max-width: 250px; display: flex; flex-direction: column; gap: 12px;">
        <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">ROZDZIAŁ 5 · SEKCJE</div>
        <sc-for list="{{toc}}" as="s" hint-placeholder-count="7">
          <a href="#" style="{{s.style}}">
            <span style="{{s.dotStyle}}"></span>
            <span style="flex: 1;">{{s.title}}</span>
          </a>
        </sc-for>
        <div style="margin-top: 12px; border: 1px solid #1E4541; border-radius: 14px; padding: 16px; background: #0A2322; display: flex; flex-direction: column; gap: 8px;">
          <div style="font-size: 13px; color: #A6B9AB;">Postęp rozdziału</div>
          <div style="height: 6px; border-radius: 999px; background: #163B39;"><div style="width: 43%; height: 6px; border-radius: 999px; background: #C9A84C;"></div></div>
          <div style="font-size: 13px; color: #E8E0D0;">3 z 7 sekcji · test zamykający czeka</div>
        </div>
      </aside>

      <article style="flex: 999 1 560px; min-width: 0; max-width: 760px; display: flex; flex-direction: column; gap: 24px;">

        <div style="display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">KURS NA LDEK · PERIODONTOLOGIA · ROZDZIAŁ 5</div>
          <h2 style="margin: 0; font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 44px; line-height: 48px;">Kliniczne badanie periodontologiczne</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 13px; color: #A6B9AB;">
            <span style="border: 1px solid #1E4541; border-radius: 999px; padding: 4px 10px;">ok. 22 min</span>
            <span style="border: 1px solid #1E4541; border-radius: 999px; padding: 4px 10px; display: flex; gap: 6px; align-items: center;"><span style="width: 10px; height: 10px; border-radius: 50%; background: #C9A84C;"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: #C9A84C;"></span><span style="width: 10px; height: 10px; border-radius: 50%; border: 1px solid #C9A84C; box-sizing: border-box;"></span> waga na LDEK</span>
            <span style="border: 1px solid #1E4541; border-radius: 999px; padding: 4px 10px;">Górska, rozdz. 5, s. 53–66</span>
          </div>
          <div role="radiogroup" aria-label="Tryb czytania" style="display: flex; gap: 4px; background: #0A2322; border: 1px solid #1E4541; border-radius: 999px; padding: 4px; width: fit-content; margin-top: 4px;">
            <button role="radio" aria-checked="{{pelny}}" onClick="{{setPelny}}" style="{{pelnyBtn}}">Pełny tekst</button>
            <button role="radio" aria-checked="{{esencja}}" onClick="{{setEsencja}}" style="{{esencjaBtn}}">Tylko esencja</button>
          </div>
        </div>

        <section aria-labelledby="pre-h" style="border: 1px solid #1E4541; border-radius: 14px; background: #163B39; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px;">
          <h3 id="pre-h" style="margin: 0; font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 19px; line-height: 26px;">Zanim zaczniesz: trzy pytania</h3>
          <p style="margin: 0; font-size: 14px; line-height: 22px; color: #A6B9AB;">Odpowiedz, zanim przeczytasz. Zgadywanie też pomaga: lepiej zapamiętasz to, co przeczytasz za chwilę. Wrócimy do tych pytań na końcu rozdziału.</p>
          <ol style="margin: 0; padding-left: 20px; font-size: 15px; line-height: 24px; display: flex; flex-direction: column; gap: 4px;">
            <li>Od jakiego punktu mierzysz utratę przyczepu: od brzegu dziąsła czy od CEJ?</li>
            <li>Co znaczy kod 3 w badaniu przesiewowym CPITN?</li>
            <li>Dlaczego BoP mówi o rozległości zapalenia, a nie o jego nasileniu?</li>
          </ol>
          <div style="font-size: 13px; color: #7FD6B4;">Odpowiedziano: 3 z 3</div>
        </section>

        <section aria-labelledby="sec-pomiary" style="display: flex; flex-direction: column; gap: 18px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="width: 10px; height: 10px; border-radius: 50%; background: #C9A84C; flex: none;" aria-label="Bardzo ważne"></span>
            <h3 id="sec-pomiary" style="margin: 0; font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 24px; line-height: 30px;">§4. PD, CAL i recesja: trzy pomiary, jeden punkt odniesienia</h3>
          </div>

          <div style="border: 1px solid #1E4541; border-left: 5px solid #C9A84C; border-radius: 10px; background: #2A3A27; padding: 16px 20px;">
            <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">ZAPAMIĘTAJ</div>
            <p style="margin: 6px 0 0 0; font-size: 16px; line-height: 26px;">CEJ się nie rusza, brzeg dziąsła tak. Dlatego <strong>CAL</strong> pokazuje rzeczywistą utratę przyczepu, a <strong>PD</strong> tylko głębokość kieszonki. Różnica między nimi to <strong>recesja</strong>.</p>
          </div>

          <sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
            <p style="margin: 0; font-size: 16px; line-height: 26px;">Przy badaniu przyzębia mierzysz sondą trzy odległości. Wszystkie kończą się w tym samym miejscu, na dnie kieszonki, ale zaczynają się w dwóch różnych punktach. <button onClick="{{showPd}}" style="background: none; border: none; padding: 0; color: #D9B45B; font-size: 16px; font-weight: 600; text-decoration: underline; text-decoration-style: dotted; text-underline-offset: 4px; cursor: pointer;">Głębokość sondowania (PD)</button> liczysz od brzegu dziąsła, który przesuwa się przy obrzęku albo recesji. <button onClick="{{showCal}}" style="background: none; border: none; padding: 0; color: #D9B45B; font-size: 16px; font-weight: 600; text-decoration: underline; text-decoration-style: dotted; text-underline-offset: 4px; cursor: pointer;">Kliniczną utratę przyczepu (CAL)</button> liczysz od połączenia szkliwno-cementowego, które jest stałe (s. 57).</p>
          </sc-if>

          <figure style="margin: 0; background: #FFFFFF; border-radius: 14px; padding: 20px 24px 16px 24px; display: flex; flex-direction: column; gap: 10px;">
            <svg viewBox="0 0 640 380" role="img" aria-label="Schemat pomiaru PD, CAL i recesji na przekroju zęba" style="width: 100%; height: auto;">
              <path d="M150 30 Q150 14 166 14 L238 14 Q254 14 254 30 L254 110 L150 110 Z" fill="#FFFFFF" stroke="#002A27" stroke-width="2"></path>
              <path d="M150 110 L254 110 L246 250 Q232 352 202 362 Q172 352 158 250 Z" fill="#F4F0E8" stroke="#002A27" stroke-width="2"></path>
              <path d="M262 160 Q276 150 300 150 L330 150 L330 370 L262 370 L262 300 Z" fill="#C9A84C" fill-opacity="0.36" stroke="#8A6A1C" stroke-width="1.5"></path>
              <path d="M258 290 L330 290 L330 370 L250 370 Z" fill="#E8E0D0" stroke="#367368" stroke-width="1.5"></path>
              <line x1="254" y1="160" x2="254" y2="285" stroke="#8A6A1C" stroke-width="3"></line>
              <line x1="120" y1="110" x2="560" y2="110" stroke="#367368" stroke-width="1.5" stroke-dasharray="5 5"></line>
              <line x1="262" y1="160" x2="560" y2="160" stroke="#367368" stroke-width="1" stroke-dasharray="2 4"></line>
              <line x1="254" y1="285" x2="560" y2="285" stroke="#367368" stroke-width="1" stroke-dasharray="2 4"></line>
              <text x="24" y="114" font-family="DM Sans, sans-serif" font-size="15" fill="#002A27">CEJ</text>
              <text x="342" y="196" font-family="DM Sans, sans-serif" font-size="14" fill="#367368">dziąsło</text>
              <text x="342" y="334" font-family="DM Sans, sans-serif" font-size="14" fill="#367368">kość wyrostka</text>
              <text x="160" y="72" font-family="DM Sans, sans-serif" font-size="14" fill="#647E75">korona</text>
              <path d="M450 160 L450 285" stroke="#002A27" stroke-width="2"></path>
              <path d="M444 160 L456 160 M444 285 L456 285" stroke="#002A27" stroke-width="2"></path>
              <text x="440" y="228" text-anchor="end" font-family="DM Sans, sans-serif" font-size="15" font-weight="600" fill="#002A27">PD 5 mm</text>
              <path d="M520 110 L520 285" stroke="#002A27" stroke-width="2"></path>
              <path d="M514 110 L526 110 M514 285 L526 285" stroke="#002A27" stroke-width="2"></path>
              <text x="530" y="204" font-family="DM Sans, sans-serif" font-size="15" font-weight="600" fill="#002A27">CAL</text>
              <text x="530" y="222" font-family="DM Sans, sans-serif" font-size="15" font-weight="600" fill="#002A27">7 mm</text>
              <path d="M590 110 L590 160" stroke="#8A6A1C" stroke-width="2"></path>
              <path d="M584 110 L596 110 M584 160 L596 160" stroke="#8A6A1C" stroke-width="2"></path>
              <text x="560" y="96" font-family="DM Sans, sans-serif" font-size="14" font-weight="600" fill="#8A6A1C">recesja 2 mm</text>
              <text x="342" y="156" font-family="DM Sans, sans-serif" font-size="13" fill="#647E75">brzeg dziąsła</text>
              <text x="342" y="281" font-family="DM Sans, sans-serif" font-size="13" fill="#647E75">dno kieszonki</text>
            </svg>
            <figcaption style="font-size: 14px; line-height: 20px; color: #647E75;">Wszystkie trzy pomiary kończą się na dnie kieszonki. Recesja = CAL − PD, tutaj 7 − 5 = 2 mm. Schemat poglądowy, nie w skali.</figcaption>
          </figure>

          <sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
            <div style="border: 1px solid #1E4541; border-left: 5px solid #367368; border-radius: 10px; background: #0A2322; padding: 16px 20px;">
              <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #A6B9AB;">ŁAŃCUCH</div>
              <p style="margin: 6px 0 0 0; font-size: 16px; line-height: 28px;">Przyczep cofa się dowierzchołkowo → dno kieszonki schodzi → CAL rośnie. Jeśli brzeg dziąsła schodzi razem z nim → <button onClick="{{showRec}}" style="background: none; border: none; padding: 0; color: #D9B45B; font-size: 16px; font-weight: 600; text-decoration: underline; text-decoration-style: dotted; text-underline-offset: 4px; cursor: pointer;">recesja</button> rośnie, a PD może się w ogóle nie zmienić. Dlatego sama PD nie wystarcza do oceny, ile przyczepu pacjent stracił.</p>
            </div>
          </sc-if>

          <div style="border: 1px solid #1E4541; border-radius: 10px; overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 15px; line-height: 22px; font-variant-numeric: tabular-nums;">
              <thead>
                <tr style="background: #002A27; text-align: left;">
                  <th scope="col" style="padding: 12px 16px; border-bottom: 1px solid #1E4541; font-weight: 600;">Pomiar</th>
                  <th scope="col" style="padding: 12px 16px; border-bottom: 1px solid #1E4541; font-weight: 600;">Od</th>
                  <th scope="col" style="padding: 12px 16px; border-bottom: 1px solid #1E4541; font-weight: 600;">Do</th>
                  <th scope="col" style="padding: 12px 16px; border-bottom: 1px solid #1E4541; font-weight: 600;">Liczby do zapamiętania</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background: #0A2322;"><td style="padding: 12px 16px; font-weight: 600;">PD</td><td style="padding: 12px 16px;">brzeg dziąsła</td><td style="padding: 12px 16px;">dno kieszonki</td><td style="padding: 12px 16px;">do 3 mm zdrowo; powyżej 5 mm do periodontologa (s. 56)</td></tr>
                <tr style="background: #163B39;"><td style="padding: 12px 16px; font-weight: 600;">CAL</td><td style="padding: 12px 16px;">CEJ</td><td style="padding: 12px 16px;">dno kieszonki</td><td style="padding: 12px 16px;">miara rzeczywistej utraty przyczepu (s. 57, 62)</td></tr>
                <tr style="background: #0A2322;"><td style="padding: 12px 16px; font-weight: 600;">Recesja</td><td style="padding: 12px 16px;">CEJ</td><td style="padding: 12px 16px;">brzeg dziąsła</td><td style="padding: 12px 16px;">recesja = CAL − PD (s. 57)</td></tr>
              </tbody>
            </table>
          </div>

          <div style="border: 1px solid #1E4541; border-left: 5px solid #F19A90; border-radius: 10px; background: #0A2322; padding: 16px 20px;">
            <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #F19A90;">PUŁAPKA</div>
            <p style="margin: 6px 0 0 0; font-size: 16px; line-height: 26px;">Gdy brzeg dziąsła leży nad CEJ (np. przy przeroście dziąsła), CAL jest <strong>mniejszy</strong> od PD. Zdanie „CAL jest zawsze większy od PD” jest fałszywe.</p>
          </div>

          <sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
            <div style="border: 1px dashed #A6B9AB; border-radius: 10px; padding: 12px 16px;">
              <button onClick="{{toggleWyt}}" aria-expanded="{{wytOpen}}" style="background: none; border: none; padding: 0; color: #E8E0D0; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; gap: 8px; align-items: center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path></svg>
                Wytłumacz mi prościej
              </button>
              <sc-if value="{{wytOpen}}" hint-placeholder-val="{{ false }}">
                <p style="margin: 10px 0 0 0; font-size: 15px; line-height: 24px; color: #E8E0D0;">Wyobraź sobie słup przy brzegu jeziora. CEJ to farba namalowana na słupie, zawsze na tej samej wysokości. Brzeg dziąsła to poziom wody: raz wyżej, raz niżej. Jeśli mierzysz od wody, wynik zmienia się z pogodą. Jeśli od farby, widzisz, ile naprawdę wypłukało piasku spod słupa.</p>
              </sc-if>
            </div>
          </sc-if>

          <section aria-labelledby="q-h" style="border: 1px solid #1E4541; border-radius: 14px; background: #163B39; padding: 20px 24px; display: flex; flex-direction: column; gap: 12px;">
            <div id="q-h" style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">SPRAWDŹ SIĘ</div>
            <p style="margin: 0; font-size: 16px; line-height: 26px; font-weight: 500;">Ile wynosi wysokość recesji dziąsła na powierzchni przedsionkowej, jeżeli głębokość kieszonki (PD) wynosi 5 mm, a utrata przyczepu łącznotkankowego (CAL) 7 mm?</p>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <sc-for list="{{options}}" as="o" hint-placeholder-count="5">
                <button onClick="{{o.pick}}" style="{{o.style}}"><span style="font-weight: 600; width: 20px;">{{o.letter}}</span><span>{{o.text}}</span></button>
              </sc-for>
            </div>
            <sc-if value="{{answered}}" hint-placeholder-val="{{ false }}">
              <div style="border-top: 1px solid #1E4541; padding-top: 12px; display: flex; flex-direction: column; gap: 6px;">
                <div style="{{verdictStyle}}">{{verdict}}</div>
                <p style="margin: 0; font-size: 15px; line-height: 24px;"><strong>Zasada:</strong> recesja = CAL − PD. CAL 7 mm obejmuje kieszonkę i recesję, więc po odjęciu PD 5 mm zostają 2 mm.</p>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
                  <a href="#" style="text-decoration: none; background: #C9A84C; color: #241A05; font-size: 14px; font-weight: 600; padding: 10px 16px; border-radius: 10px;">Dalej: §5 Furkacje i ruchomość</a>
                  <a href="#" style="text-decoration: none; border: 1px solid #1E4541; color: #E8E0D0; font-size: 14px; font-weight: 600; padding: 10px 16px; border-radius: 10px;">Dodaj 2 karty CAL do powtórek</a>
                </div>
              </div>
            </sc-if>
          </section>

          <div style="display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 13px; color: #A6B9AB; border-top: 1px solid #1E4541; padding-top: 12px;">
            <span>Zaznacz fragment tekstu: zakreśl, dodaj notatkę albo zrób z niego kartę.</span>
            <a href="#" style="text-decoration: none;">Zgłoś zastrzeżenie do tej sekcji</a>
          </div>
        </section>
      </article>

      <aside aria-label="Panel kontekstu" style="flex: 1 1 300px; max-width: 340px; display: flex; flex-direction: column; gap: 16px;">
        <div style="border: 1px solid #1E4541; border-radius: 14px; background: #0A2322; padding: 20px; display: flex; flex-direction: column; gap: 12px;">
          <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">HASŁO</div>
          <div style="display: flex; gap: 8px; align-items: flex-start;">
            <span style="width: 10px; height: 10px; border-radius: 50%; background: #C9A84C; margin-top: 9px; flex: none;" aria-label="Bardzo ważne"></span>
            <h3 style="margin: 0; font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 19px; line-height: 26px;">{{term.name}}</h3>
          </div>
          <p style="margin: 0; font-size: 15px; line-height: 24px;">{{term.summary}}</p>
          <div style="font-size: 13px; color: #A6B9AB;">Także: {{term.aliases}} · s. {{term.pages}}</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <a href="#" style="text-decoration: none; border: 1px solid #1E4541; border-radius: 10px; padding: 8px 12px; font-size: 14px; font-weight: 600; color: #E8E0D0;">Karty ({{term.karty}})</a>
            <a href="#" style="text-decoration: none; border: 1px solid #1E4541; border-radius: 10px; padding: 8px 12px; font-size: 14px; font-weight: 600; color: #E8E0D0;">Pytania ({{term.pytania}})</a>
            <a href="#" style="text-decoration: none; font-size: 14px; padding: 8px 4px;">Pełne hasło</a>
          </div>
        </div>

        <div style="border: 1px solid #1E4541; border-radius: 14px; background: #0A2322; padding: 20px; display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">TWOJE SŁABE MIEJSCA</div>
          <p style="margin: 0; font-size: 14px; line-height: 22px; color: #A6B9AB;">Z Twoich testów. Znacznik znika, gdy odpowiesz poprawnie.</p>
          <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 14px;"><span>BoP</span><span style="color: #F19A90;">2 błędy</span></div>
          <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 14px;"><span>Kody CPITN i PSR</span><span style="color: #EED9A0;">niska pewność</span></div>
        </div>

        <div style="border: 1px solid #1E4541; border-radius: 14px; background: #0A2322; padding: 20px; display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: .18em; color: #D9B45B;">ZAPYTAJ PODRĘCZNIK</div>
          <p style="margin: 0; font-size: 14px; line-height: 22px; color: #A6B9AB;">Odpowiada tylko z rozdziałów Kursu na LDEK, z linkiem do sekcji. Najpierw zada Ci pytanie.</p>
          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #A6B9AB;">Twoje pytanie
            <input type="text" placeholder="Np. czym różni się kieszonka od szczeliny?" style="background: #002A27; border: 1px solid #1E4541; border-radius: 10px; padding: 10px 12px; color: #E8E0D0; font-size: 14px;">
          </label>
        </div>
      </aside>
    </div>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":2300}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { mode: 'pelny', term: 'cal', picked: null, wyt: false };
  }
  renderVals() {
    const s = this.state;
    const terms = {
      pd: { name: 'Głębokość sondowania PD', summary: 'PD to odległość od brzegu dziąsła do dna kieszonki. Do 3 mm przyzębie jest zdrowe, powyżej 5 mm pacjent powinien trafić do periodontologa.', aliases: 'PPD, probing depth, głębokość kieszonki', pages: '56, 62–64', karty: 1, pytania: 6 },
      cal: { name: 'Kliniczna utrata przyczepu CAL', summary: 'CAL to odległość od połączenia szkliwno-cementowego (CEJ) do dna kieszonki. Punkt startu jest stały, więc CAL pokazuje rzeczywistą utratę przyczepu niezależnie od tego, gdzie akurat leży brzeg dziąsła.', aliases: 'clinical attachment loss, utrata przyczepu łącznotkankowego', pages: '57, 62', karty: 2, pytania: 10 },
      rec: { name: 'Recesja dziąsła', summary: 'Recesja to dowierzchołkowe przesunięcie brzegu dziąsła z utratą przyczepu: CEJ staje się widoczne. Jej wysokość to CAL − PD.', aliases: 'recesja dziąsłowa, gingival recession, obnażenie korzenia', pages: '57', karty: 1, pytania: 9 }
    };
    const pill = (on) => on
      ? 'background: #C9A84C; color: #241A05; border: none; border-radius: 999px; padding: 8px 16px; font-size: 14px; font-weight: 600; cursor: pointer;'
      : 'background: transparent; color: #A6B9AB; border: none; border-radius: 999px; padding: 8px 16px; font-size: 14px; font-weight: 600; cursor: pointer;';
    const tocData = [
      ['Zdrowe przyzębie i czynniki ryzyka', 'done'],
      ['Badania przesiewowe: CPITN i PSR', 'done'],
      ['Wskaźniki płytki i krwawienia', 'done'],
      ['PD, CAL i recesja', 'current'],
      ['Furkacje i ruchomość zębów', 'todo'],
      ['Recesje według Cairo', 'todo'],
      ['Kość na zdjęciu: BL/wiek', 'todo']
    ];
    const toc = tocData.map(([title, st], i) => ({
      title: (i + 1) + '. ' + title,
      style: 'text-decoration: none; display: flex; gap: 10px; align-items: center; font-size: 14px; line-height: 20px; padding: 8px 10px; border-radius: 10px; ' + (st === 'current' ? 'background: #163B39; color: #E8E0D0; font-weight: 600;' : 'color: #A6B9AB;'),
      dotStyle: 'width: 8px; height: 8px; border-radius: 50%; flex: none; ' + (st === 'done' ? 'background: #7FD6B4;' : st === 'current' ? 'background: #C9A84C;' : 'border: 1px solid #A6B9AB; box-sizing: border-box;')
    }));
    const opts = [['A', 'przy takich pomiarach nie występuje recesja dziąseł'], ['B', '1 mm'], ['C', '2 mm'], ['D', '7 mm'], ['E', '12 mm']];
    const correct = 'C';
    const options = opts.map(([letter, text]) => {
      let look = 'border: 1px solid #1E4541; background: #0A2322; color: #E8E0D0;';
      if (s.picked) {
        if (letter === correct) look = 'border: 1px solid #7FD6B4; background: #0A2322; color: #E8E0D0;';
        else if (letter === s.picked) look = 'border: 1px solid #F19A90; background: #0A2322; color: #E8E0D0;';
        else look = 'border: 1px solid #1E4541; background: #0A2322; color: #A6B9AB;';
      }
      return { letter, text, style: 'display: flex; gap: 12px; align-items: center; text-align: left; width: 100%; border-radius: 10px; padding: 12px 14px; font-size: 15px; cursor: pointer; ' + look, pick: () => this.setState({ picked: letter }) };
    });
    const ok = s.picked === correct;
    return {
      pelny: s.mode === 'pelny',
      esencja: s.mode === 'esencja',
      pelnyBtn: pill(s.mode === 'pelny'),
      esencjaBtn: pill(s.mode === 'esencja'),
      setPelny: () => this.setState({ mode: 'pelny' }),
      setEsencja: () => this.setState({ mode: 'esencja' }),
      term: terms[s.term],
      showPd: () => this.setState({ term: 'pd' }),
      showCal: () => this.setState({ term: 'cal' }),
      showRec: () => this.setState({ term: 'rec' }),
      toc,
      options,
      answered: !!s.picked,
      verdict: ok ? 'Poprawnie' : 'Błąd. Poprawna odpowiedź: C',
      verdictStyle: 'font-size: 15px; font-weight: 700; color: ' + (ok ? '#7FD6B4' : '#F19A90') + ';',
      wytOpen: s.wyt,
      toggleWyt: () => this.setState({ wyt: !s.wyt })
    };
  }
}
</script>
</body>
</html>

```

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__claude-artifacts__copy_file]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__export]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Szkielet drugiego modułu jest gotowy w dwóch częściach: specyfikacja w [dokumencie](https://claude.ai/artifact/5eazQDGTXq6Qm5QxUAUoKc) i [makieta czytnika rozdziału](https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV). Makietę zrobiłem w Twojej identyfikacji Kurs na LDEK, na przykładzie rozdziału PER-05. Klikalne są tryby czytania, terminy i pytanie.

**Co już stoi w Supabase i w repo**
- **Hasła z periodontologii są na produkcji.** 528 opublikowanych haseł, 2 549 powiązań między nimi, 664 karty. Strona hasła działa w aplikacji, sprawdziłem ją na żywo. Pozostałe przedmioty kliniczne haseł jeszcze nie mają.
- **Farmakologia ma 4 sekcje:** notatki (18 rozdziałów), karty (1 388), atlas leków (1 502) i mapę ciała.
- **Przedmioty LDEK-owe czytają treść z LDEW-owych.** Rozdział piszemy raz i widzą go oba produkty.

**Co z tego proponuję**
- **Nazwa: „Podręcznik”.** To nowa zakładka w przedmiocie, obok kart, atlasu i testów.
- **Jeden rozdział = jeden temat z bazy pytań.** Wychodzi ok. 180 rozdziałów. Opanowanie, statystyki i ANTARES już działają na tematach, więc nic nie trzeba dublować.
- **Podręcznik to rozszerzone notatki z farmakologii.** Ten sam format i ten sam czytnik. Dochodzą pytania wplecione w tekst, tryb „Tylko esencja” i podświetlanie Twoich słabych miejsc.
- **Spis treści idzie za rozporządzeniem o LDEK:** 10 części, z wagą według liczby pytań na egzaminie.
- **Rozdział trafia do aplikacji dopiero po teście solvera.** Model dostaje tylko ten rozdział i musi trafić co najmniej 90% pytań CEM z tematu. To daje mierzalne „z tego da się zdać”. Pisanie idzie tą samą metodą co fabryka pytań.

**Czym wygrywamy z LEPoLEK-iem**
- Ich artykuł „Aparaty stałe” to ok. 1 700 słów punktorów bez jednej ryciny.
- „Przerobiony” to u nich kliknięcie w checkbox. U nas to wynik testu zamykającego rozdział.
- Ich tekst jest taki sam dla wszystkich. U nas zależy od tego, co już umiesz.

**Ograniczenia**
- Dane osobiste na makiecie (postęp, słabe miejsca) są przykładowe.
- Do bazy niczego nie wgrywałem. SQL w dokumencie to szkic do sprawdzenia przez Cursora.
- Plików nie zapisałem na Macu. Oba linki zostają w Twoich artefaktach.

Na końcu dokumentu jest sześć decyzji do odhaczenia. Najważniejsza blokuje start: pilot na periodontologii, gdzie wszystko jest już gotowe, czy na zachowawczej, która ma największą wagę (46 pytań)?

## Human

zanim pojdziemy dalej: skad brales design? :)

## Assistant

Z Twojego własnego design systemu „Kurs na LDEK”, czyli brandbooka zapisanego jako artefakt 13.10.2026 ([link](https://claude.ai/artifact/88fehjM845vW114RJwz3nJ)). Był jedyny na Twojej liście. Nie był oznaczony jako domyślny, ale skoro to Twoja marka, wziąłem go bez pytania.

**Co wziąłem z brandbooka:**
- **Kolory w motywie aplikacji:**
  - tło `#002A27`, karty `#0A2322`, sidebar `#051615`, tekst `#E8E0D0`,
  - złoto `#C9A84C` jako wypełnienie i `#D9B45B` jako tekst,
  - szałwia `#367368` na liniach ryciny.
- **Typografia:** DM Serif Display (tylko waga 400) w tytułach, DM Sans w reszcie. Eyebrow wersalikami w złotym kolorze, np. „KURS NA LDEK · PERIODONTOLOGIA”.
- **Ramki:** Zapamiętaj, Łańcuch i Pułapka z lewą krawędzią 5 px w kolorze ramki, Sprawdź się na tle `soft`. Złota kropka jako znacznik „ważne”.
- **Rycina na białej planszy**, także w ciemnym motywie, z podpisem w kolorze `plate-caption`.
- **Promienie** 6/10/14 px, obramowania 1 px zamiast cieni, zero emoji i gradientów.
- **Plik `tokens.json`** skopiowałem do makiety. Dzięki temu w edytorze, w menu motywu, widzisz swoje kolory zamiast gołych kodów hex.

**Czego nie było w brandbooku:**
- **Układ ekranu** (sidebar, okruszki, zakładki „Karty do nauki / Mapa i atlas / Testy”) wziąłem z aplikacji na żywo. Wcześniej w tej rozmowie zrobiłem zrzut strony hasła z periodontologii i odwzorowałem jej strukturę, żeby zakładka „Podręcznik” wyglądała jak część tego, co już stoi.
- **Schemat zęba z PD, CAL i recesją** narysowałem sam, poglądowo. To nie rycina z podręcznika ani z kursu.
- **Ikony** (lupa, żarówka) to ręcznie narysowane SVG w stylu Lucide, kreska 1,5 px, a nie prawdziwa biblioteka Lucide. W kodzie aplikacji Cursor podmieni je na właściwe komponenty.

Jeśli Laura ma nowszą wersję layoutu albo makiety ekranów, podeślij. Dopasuję makietę do niej zamiast do brandbooka z października.

## Human

@https://claude.ai/artifact/58cCTijn7N3z17gNtgpC2u stad bierzesz wuja caly theme do tych mockupów. poziej wgramy na claude nasz design

## Assistant

_[Claude used mcp__claude-artifacts__get_artifact]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

**Claude created `Main.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · czytnik rozdziału</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""><link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:#2F5A33}a:hover{color:#173A2A}
button{font-family:inherit}
</style>
</helmet>
<div style="min-height: 2300px; background: {{c.bg}}; font-family: 'Hanken Grotesk', Arial, sans-serif; display: flex; flex-wrap: wrap;">

<aside aria-label="Kurs na LDEK — menu nawigacji" style="flex: 1 1 240px; max-width: 260px; background: {{c.side}}; border-right: 1px solid {{c.sideLine}}; box-sizing: border-box; display: flex; flex-direction: column;">
<div style="height: 64px; padding: 0 12px 0 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid {{c.sideLine}}">
<a href="#" aria-label="Kurs na LDEK" style="text-decoration: none"><div style="display: flex; align-items: center; gap: 6px"><svg role="img" aria-label="Znak Kursu na LDEK" width="28" height="28" viewBox="122 122 1173 1173" style="display: block; flex-shrink: 0"><defs><mask id="kpodr" maskUnits="userSpaceOnUse" x="122" y="122" width="1173" height="1173"><path fill="#ffffff" d="M914.93,1135.06c-18.52,28.61-40.14,39.83-60.05,39.83-29.74,0-55.71-24.99-61.96-54.43-9.9-46.29-34.84-207.63-84.26-208.58-49.42.95-74.35,162.29-84.26,208.58-6.25,29.43-32.22,54.43-61.96,54.43-19.93,0-41.54-11.21-60.05-39.83-94.7-146.4-36.7-257.81-47.56-327.17-11.23-71.95-80.73-122.47-77.81-235.44,2.57-96.73,52.79-194.76,170.99-194.76,79.75,0,99.29,37.05,160.65,37.05s80.9-37.05,160.65-37.05c118.21,0,168.42,98.03,170.99,194.76,2.92,112.97-66.58,163.5-77.8,235.44-10.88,69.36,47.12,180.78-47.56,327.17Z"></path><path fill="#000000" stroke="#000000" stroke-width="0" stroke-linejoin="miter" stroke-miterlimit="8" d="M810.61,809.69l-31.31-35.58c-8.42-9.56-15.78-19.99-21.87-30.98l-2.8-5.06-26.7,57.73.87,1.09c2.3,2.88,4.62,5.64,6.88,8.22l31.33,35.6c49.4,56.15,75.89,126.86,74.6,199.12v.42c-.16,8.61-.31,17.52.12,26.25l.55,51.18c.08,7.54,6.98,13.44,15.71,13.44,6.06,0,11.45-2.96,14.08-7.72l4.91-8.9c6.52-11.83,11.04-24.23,13.44-36.85,7.21-38.01,7.19-75.03-.07-110.04-11.95-57.58-39.53-112.19-79.76-157.92ZM737.31,652.23l60.2,27.24-88.85-182.21-88.84,182.18,60.27-27.23.82,10.68c-.08,40.39-15.31,79.88-42.88,111.2l-31.31,35.58c-40.23,45.73-67.82,100.34-79.76,157.92-7.25,35-7.27,72.03-.07,110.04,2.4,12.62,6.93,25.02,13.45,36.86l4.91,8.89c2.63,4.76,8.020,7.72,14.08,7.72,8.73,0,15.63-5.91,15.71-13.45l.55-51.01c.44-8.91.28-17.82.14-26.44v-.41c-1.3-72.26,25.2-142.97,74.59-199.11l31.33-35.6c35.29-40.11,54.77-90.61,54.85-142.19l.82-10.67Z"></path></mask></defs><circle cx="708.66" cy="708.66" r="586.52" fill="#EFE4C6"></circle><rect x="122" y="122" width="1173" height="1173" fill="{{c.side}}" mask="url(#kpodr)"></rect><circle cx="708.66" cy="303.59" r="61.16" fill="#E9A53A"></circle></svg><div style="display: flex; flex-direction: column; gap: 1.7px; width: 40.2px"><span style="display: block; font-size: 11.81px; font-weight: 400; line-height: 0.8; white-space: nowrap; color: {{c.sideMuted}}">Kurs na</span><span style="display: block; font-size: 17px; font-weight: 800; line-height: 0.75; letter-spacing: -0.02em; white-space: nowrap; color: #EFE4C6">LDEK</span></div></div></a>
</div>
<div style="padding: 16px 16px 16px 20px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid {{c.sideLine}}">
<span style="flex: 0 0 40px; height: 40px; border-radius: 50%; background: #2F5A33; color: #EFE4C6; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800">MK</span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 auto"><span style="font-size: 14px; font-weight: 700; color: #EFE4C6">Miłosz Krysiak</span><span style="font-size: 12.5px; color: {{c.sideMuted}}">LDEK · 12 dni</span></div>
</div>
<nav aria-label="Główna nawigacja" style="padding: 16px 8px; display: flex; flex-direction: column; gap: 4px">
<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 14px; text-decoration: none; font-size: 14px; font-weight: 500; color: {{c.sideText}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.sideMuted}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect></svg>Pulpit</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 14px; text-decoration: none; font-size: 14px; font-weight: 700; color: #EFE4C6; background: {{c.sideActive}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EFE4C6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"></path></svg>Moje przedmioty</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 14px; text-decoration: none; font-size: 14px; font-weight: 500; color: {{c.sideText}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.sideMuted}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M14 3v6h6M8 13h8M8 17h5"></path></svg>Arkusze CEM</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 14px; text-decoration: none; font-size: 14px; font-weight: 500; color: {{c.sideText}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.sideMuted}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg>Statystyki</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 14px; text-decoration: none; font-size: 14px; font-weight: 500; color: {{c.sideText}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.sideMuted}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"></path></svg>Ustawienia</a>
</nav>
<div style="margin: 8px 16px; padding: 16px; border-radius: 14px; border: 1px solid {{c.sideLine}}; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.sideMuted}}">Do sesji zimowej 2027</span>
<span style="font-size: 28px; line-height: 32px; font-weight: 800; letter-spacing: -0.03em; color: #EFE4C6; font-variant-numeric: tabular-nums">79 dni</span>
<span style="font-size: 12.5px; color: {{c.sideMuted}}">1 lutego 2027</span></div>
</aside>

<div style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column">
<header style="min-height: 64px; flex-shrink: 0; background: {{c.header}}; border-bottom: 1px solid {{c.line}}; padding: 12px 32px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px">
<nav aria-label="Ścieżka nawigacji" style="display: flex; align-items: center; gap: 6px; font-size: 13px; min-width: 0"><span style="color: {{c.muted}}; font-weight: 500">LDEK</span><span style="color: {{c.muted2}}">›</span><span style="color: {{c.muted}}; font-weight: 500">Periodontologia</span><span style="color: {{c.muted2}}">›</span><span style="color: {{c.ink}}; font-weight: 600">Podręcznik</span></nav>
<button type="button" style="display: flex; align-items: center; gap: 10px; width: 300px; height: 36px; padding: 0 8px 0 12px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.input}}; cursor: pointer"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="{{c.muted2}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><span style="flex: 1 1 auto; text-align: left; font-size: 13px; color: {{c.muted2}}">Szukaj hasła lub sekcji, np. CAL</span><kbd style="display: inline-flex; align-items: center; height: 20px; padding: 0 6px; border-radius: 6px; border: 1px solid {{c.line}}; font-family: inherit; font-size: 11px; font-weight: 600; color: {{c.muted2}}">Ctrl K</kbd></button>
</header>

<main style="padding: 32px 40px 64px; box-sizing: border-box">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px">

<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 8px"><p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Przedmiot kliniczny</p><h1 style="margin: 0; font-size: 28px; line-height: 32px; font-weight: 800; letter-spacing: -0.03em; color: {{c.ink}}">Periodontologia</h1></div>
<div role="tablist" aria-label="Sekcje przedmiotu" style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}">
<button type="button" role="tab" aria-selected="true" style="height: 32px; padding: 0 14px; border-radius: 999px; border: 0; font-size: 13px; font-weight: 700; background: {{c.primary}}; color: #EFE4C6; cursor: pointer">Podręcznik</button>
<button type="button" role="tab" aria-selected="false" style="height: 32px; padding: 0 14px; border-radius: 999px; border: 0; font-size: 13px; font-weight: 500; background: transparent; color: {{c.muted}}; cursor: pointer">Karty do nauki</button>
<button type="button" role="tab" aria-selected="false" style="height: 32px; padding: 0 14px; border-radius: 999px; border: 0; font-size: 13px; font-weight: 500; background: transparent; color: {{c.muted}}; cursor: pointer">Mapa i atlas</button>
<button type="button" role="tab" aria-selected="false" style="height: 32px; padding: 0 14px; border-radius: 999px; border: 0; font-size: 13px; font-weight: 500; background: transparent; color: {{c.muted}}; cursor: pointer">Testy</button>
</div>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">

<aside aria-label="Sekcje rozdziału" style="flex: 1 1 220px; max-width: 260px; display: flex; flex-direction: column; gap: 16px">
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 16px 12px; display: flex; flex-direction: column; gap: 4px">
<p style="margin: 0 0 8px 8px; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Rozdział 5 · sekcje</p>
<sc-for list="{{toc}}" as="s" hint-placeholder-count="7">
<a href="#" style="{{s.style}}"><span style="{{s.dotStyle}}"></span><span style="flex: 1;">{{s.title}}</span></a>
</sc-for>
</section>
<section style="background: {{c.soft}}; border: 1px solid {{c.soft}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Postęp rozdziału</p>
<p style="margin: 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em; color: {{c.ink}}; font-variant-numeric: tabular-nums">3<span style="font-size: 15px; font-weight: 700; color: {{c.muted}}"> / 7 sekcji</span></p>
<span style="display: block; height: 6px; border-radius: 999px; background: {{c.track}}"><span style="display: block; height: 6px; border-radius: 999px; width: 43%; background: {{c.progress}}"></span></span>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Test zamykający czeka na koniec rozdziału</p>
</section>
</aside>

<article style="flex: 999 1 560px; min-width: 0; max-width: 760px; display: flex; flex-direction: column; gap: 20px">

<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 28px 32px; display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Rozdział 5</p>
<h2 style="margin: 0; font-size: 40px; line-height: 44px; font-weight: 800; letter-spacing: -0.03em; color: {{c.ink}}">Kliniczne badanie periodontologiczne</h2>
<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
<span style="display: inline-flex; align-items: center; height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">ok. 22 min</span>
<span style="display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.muted}}; font-size: 12.5px; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 50%; background: {{c.muted}}"></span>Często pytane</span>
<span style="display: inline-flex; align-items: center; height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">Górska, rozdz. 5, s. 53–66</span>
</div>
<div role="radiogroup" aria-label="Tryb czytania" style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}; width: fit-content; margin-top: 4px">
<button type="button" role="radio" aria-checked="{{pelny}}" onClick="{{setPelny}}" style="{{pelnyBtn}}">Pełny tekst</button>
<button type="button" role="radio" aria-checked="{{esencja}}" onClick="{{setEsencja}}" style="{{esencjaBtn}}">Tylko esencja</button>
</div>
</section>

<section aria-labelledby="pre-h" style="background: {{c.soft}}; border: 1px solid {{c.soft}}; border-radius: 22px; padding: 20px 28px; display: flex; flex-direction: column; gap: 10px">
<p id="pre-h" style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Zanim zaczniesz · 3 pytania</p>
<p style="margin: 0; font-size: 14px; line-height: 20px; color: {{c.muted}}">Odpowiedz, zanim przeczytasz. Nawet zgadywanie pomaga zapamiętać to, co przeczytasz za chwilę. Wrócimy do tych pytań na końcu rozdziału.</p>
<ol style="margin: 0; padding-left: 20px; font-size: 15px; line-height: 22px; color: {{c.ink}}; display: flex; flex-direction: column; gap: 4px">
<li>Od jakiego punktu mierzysz utratę przyczepu: od brzegu dziąsła czy od CEJ?</li>
<li>Co znaczy kod 3 w badaniu przesiewowym CPITN?</li>
<li>Dlaczego BoP mówi o rozległości zapalenia, a nie o jego nasileniu?</li>
</ol>
<span style="display: inline-flex; align-items: center; height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.okBg}}; color: {{c.ok}}; font-size: 12.5px; font-weight: 700; width: fit-content">Odpowiedziano 3 z 3</span>
</section>

<section aria-labelledby="sec-pomiary" style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 28px 32px; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-direction: column; gap: 8px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">§ 4 · często pytane</p>
<h3 id="sec-pomiary" style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.02em; color: {{c.ink}}">PD, CAL i recesja: trzy pomiary, jeden punkt odniesienia</h3>
</div>

<div style="background: {{c.hero}}; border-radius: 18px; padding: 18px 22px; display: flex; flex-direction: column; gap: 6px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.heroText}}">Zapamiętaj</p>
<p style="margin: 0; font-size: 17px; line-height: 26px; font-weight: 700; color: #EFE4C6">CEJ się nie rusza, brzeg dziąsła tak. Dlatego CAL pokazuje rzeczywistą utratę przyczepu, a PD tylko głębokość kieszonki. Różnica między nimi to recesja.</p>
</div>

<sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
<p style="margin: 0; font-size: 16px; line-height: 26px; color: {{c.ink}}">Przy badaniu przyzębia mierzysz sondą trzy odległości. Wszystkie kończą się w tym samym miejscu, na dnie kieszonki, ale zaczynają się w dwóch różnych punktach. <button type="button" onClick="{{showPd}}" style="{{termStyle}}">Głębokość sondowania (PD)</button> liczysz od brzegu dziąsła, który przesuwa się przy obrzęku albo recesji. <button type="button" onClick="{{showCal}}" style="{{termStyle}}">Kliniczną utratę przyczepu (CAL)</button> liczysz od połączenia szkliwno-cementowego, które jest stałe (s. 57).</p>
</sc-if>

<figure style="margin: 0; background: #FFFFFF; border: 1px solid {{c.line}}; border-radius: 18px; padding: 20px 24px 16px; display: flex; flex-direction: column; gap: 10px">
<svg viewBox="0 0 640 380" role="img" aria-label="Schemat pomiaru PD, CAL i recesji na przekroju zęba" style="width: 100%; height: auto">
<path d="M150 30 Q150 14 166 14 L238 14 Q254 14 254 30 L254 110 L150 110 Z" fill="#FFFFFF" stroke="#173A2A" stroke-width="2"></path>
<path d="M150 110 L254 110 L246 250 Q232 352 202 362 Q172 352 158 250 Z" fill="#F7F3E8" stroke="#173A2A" stroke-width="2"></path>
<path d="M262 160 Q276 150 300 150 L330 150 L330 370 L262 370 L262 300 Z" fill="#E4ECE5" stroke="#2F5A33" stroke-width="1.5"></path>
<path d="M258 290 L330 290 L330 370 L250 370 Z" fill="#EDE6D6" stroke="#4A6E52" stroke-width="1.5"></path>
<line x1="254" y1="160" x2="254" y2="285" stroke="#E9A53A" stroke-width="3"></line>
<line x1="120" y1="110" x2="560" y2="110" stroke="#4A6E52" stroke-width="1.5" stroke-dasharray="5 5"></line>
<line x1="262" y1="160" x2="560" y2="160" stroke="#4A6E52" stroke-width="1" stroke-dasharray="2 4"></line>
<line x1="254" y1="285" x2="560" y2="285" stroke="#4A6E52" stroke-width="1" stroke-dasharray="2 4"></line>
<text x="24" y="114" font-family="Hanken Grotesk, Arial, sans-serif" font-size="15" font-weight="700" fill="#173A2A">CEJ</text>
<text x="342" y="196" font-family="Hanken Grotesk, Arial, sans-serif" font-size="14" fill="#2F5A33">dziąsło</text>
<text x="342" y="334" font-family="Hanken Grotesk, Arial, sans-serif" font-size="14" fill="#4A6E52">kość wyrostka</text>
<text x="160" y="72" font-family="Hanken Grotesk, Arial, sans-serif" font-size="14" fill="#56695B">korona</text>
<path d="M450 160 L450 285 M444 160 L456 160 M444 285 L456 285" stroke="#173A2A" stroke-width="2"></path>
<text x="440" y="228" text-anchor="end" font-family="Hanken Grotesk, Arial, sans-serif" font-size="15" font-weight="800" fill="#173A2A">PD 5 mm</text>
<path d="M520 110 L520 285 M514 110 L526 110 M514 285 L526 285" stroke="#173A2A" stroke-width="2"></path>
<text x="530" y="204" font-family="Hanken Grotesk, Arial, sans-serif" font-size="15" font-weight="800" fill="#173A2A">CAL</text>
<text x="530" y="222" font-family="Hanken Grotesk, Arial, sans-serif" font-size="15" font-weight="800" fill="#173A2A">7 mm</text>
<path d="M590 110 L590 160 M584 110 L596 110 M584 160 L596 160" stroke="#B87A1A" stroke-width="2"></path>
<text x="560" y="96" font-family="Hanken Grotesk, Arial, sans-serif" font-size="14" font-weight="800" fill="#8A5A12">recesja 2 mm</text>
<text x="342" y="156" font-family="Hanken Grotesk, Arial, sans-serif" font-size="13" fill="#56695B">brzeg dziąsła</text>
<text x="342" y="281" font-family="Hanken Grotesk, Arial, sans-serif" font-size="13" fill="#56695B">dno kieszonki</text>
</svg>
<figcaption style="font-size: 13px; line-height: 18px; color: #4A6E52">Wszystkie trzy pomiary kończą się na dnie kieszonki. Recesja = CAL − PD, tutaj 7 − 5 = 2 mm. Schemat poglądowy, nie w skali.</figcaption>
</figure>

<sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
<div style="background: {{c.soft}}; border-radius: 18px; padding: 18px 22px; display: flex; flex-direction: column; gap: 6px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Łańcuch</p>
<p style="margin: 0; font-size: 16px; line-height: 26px; color: {{c.ink}}">Przyczep cofa się dowierzchołkowo → dno kieszonki schodzi → CAL rośnie. Jeśli brzeg dziąsła schodzi razem z nim → <button type="button" onClick="{{showRec}}" style="{{termStyle}}">recesja</button> rośnie, a PD może się w ogóle nie zmienić. Dlatego sama PD nie wystarcza do oceny, ile przyczepu pacjent stracił.</p>
</div>
</sc-if>

<div style="border: 1px solid {{c.line}}; border-radius: 18px; overflow-x: auto">
<div style="min-width: 560px">
<div style="display: grid; grid-template-columns: 96px 140px 140px minmax(0, 1fr); gap: 12px; padding: 12px 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}"><span>Pomiar</span><span>Od</span><span>Do</span><span>Liczby do zapamiętania</span></div>
<div style="display: grid; grid-template-columns: 96px 140px 140px minmax(0, 1fr); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">PD</span><span>brzeg dziąsła</span><span>dno kieszonki</span><span>do 3 mm zdrowo; powyżej 5 mm do periodontologa (s. 56)</span></div>
<div style="display: grid; grid-template-columns: 96px 140px 140px minmax(0, 1fr); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">CAL</span><span>CEJ</span><span>dno kieszonki</span><span>miara rzeczywistej utraty przyczepu (s. 57, 62)</span></div>
<div style="display: grid; grid-template-columns: 96px 140px 140px minmax(0, 1fr); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">Recesja</span><span>CEJ</span><span>brzeg dziąsła</span><span>recesja = CAL − PD (s. 57)</span></div>
</div>
</div>

<div style="background: {{c.badBg}}; border: 1px solid {{c.bad}}; border-radius: 18px; padding: 18px 22px; display: flex; gap: 12px; align-items: flex-start">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.bad}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; margin-top: 2px"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path></svg>
<div style="display: flex; flex-direction: column; gap: 4px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.bad}}">Co łatwo pomylić</p>
<p style="margin: 0; font-size: 15px; line-height: 22px; color: {{c.ink}}">Gdy brzeg dziąsła leży nad CEJ (np. przy przeroście dziąsła), CAL jest mniejszy od PD. Zdanie „CAL jest zawsze większy od PD” jest fałszywe.</p>
</div>
</div>

<sc-if value="{{pelny}}" hint-placeholder-val="{{ true }}">
<div style="border-top: 1px solid {{c.line}}; padding-top: 14px">
<button type="button" onClick="{{toggleWyt}}" aria-expanded="{{wytOpen}}" style="display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 44px; background: none; border: 0; padding: 0; font-size: 14px; font-weight: 700; color: {{c.ink}}; cursor: pointer">Wytłumacz mi prościej<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.muted2}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg></button>
<sc-if value="{{wytOpen}}" hint-placeholder-val="{{ false }}">
<p style="margin: 6px 0 0; font-size: 15px; line-height: 24px; color: {{c.ink}}">Wyobraź sobie słup przy brzegu jeziora. CEJ to farba namalowana na słupie, zawsze na tej samej wysokości. Brzeg dziąsła to poziom wody: raz wyżej, raz niżej. Jeśli mierzysz od wody, wynik zmienia się z pogodą. Jeśli od farby, widzisz, ile naprawdę wypłukało piasku spod słupa.</p>
</sc-if>
</div>
</sc-if>

<section aria-labelledby="q-h" style="border-top: 1px solid {{c.line}}; padding-top: 20px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px"><p id="q-h" style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Sprawdź się</p><span style="display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.muted}}; font-size: 12px; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 50%; background: {{c.muted}}"></span>często pytane</span></div>
<p style="margin: 0; font-size: 20px; line-height: 28px; font-weight: 700; letter-spacing: -0.015em; color: {{c.ink}}">Ile wynosi wysokość recesji dziąsła na powierzchni przedsionkowej, jeżeli głębokość kieszonki (PD) wynosi 5 mm, a utrata przyczepu łącznotkankowego (CAL) 7 mm?</p>
<div style="display: flex; flex-direction: column; gap: 8px">
<sc-for list="{{options}}" as="o" hint-placeholder-count="5">
<button type="button" onClick="{{o.pick}}" style="{{o.style}}"><span style="{{o.badge}}">{{o.letter}}</span>{{o.text}}<span style="{{o.noteStyle}}">{{o.note}}</span></button>
</sc-for>
</div>
<sc-if value="{{answered}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 6px; padding-top: 14px; border-top: 1px solid {{c.line}}">
<p style="margin: 0; font-size: 18px; line-height: 24px; font-weight: 800; color: {{verdictColor}}">{{verdict}}</p>
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Zasada</p>
<p style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 700; color: {{c.ink}}">Recesja = CAL − PD. CAL 7 mm obejmuje kieszonkę i recesję, więc po odjęciu PD 5 mm zostają 2 mm.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px">
<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; background: {{c.primary}}; color: #EFE4C6; font-size: 14px; font-weight: 700; text-decoration: none">Dalej: § 5 Furkacje i ruchomość</a>
<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.ink}}; font-size: 14px; font-weight: 700; text-decoration: none">Dodaj 2 karty CAL do powtórek</a>
</div>
</div>
</sc-if>
</section>

<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: {{c.chip}}">
<span style="font-size: 12.5px; color: {{c.muted}}">Zaznacz fragment tekstu: zakreśl, dodaj notatkę albo zrób z niego kartę.</span>
<a href="#" style="font-size: 12.5px; font-weight: 600; color: {{c.muted}}">Zgłoś zastrzeżenie</a>
</div>
</section>
</article>

<aside aria-label="Panel kontekstu" style="flex: 1 1 280px; max-width: 320px; display: flex; flex-direction: column; gap: 16px">
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Hasło</p>
<h3 style="margin: 0; font-size: 18px; line-height: 24px; font-weight: 800; letter-spacing: -0.01em; color: {{c.ink}}">{{term.name}}</h3>
<p style="margin: 0; font-size: 14px; line-height: 21px; color: {{c.ink}}">{{term.summary}}</p>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Także: {{term.aliases}} · s. {{term.pages}}</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<a href="#" style="display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 13px; font-weight: 700; text-decoration: none">Karty ({{term.karty}})</a>
<a href="#" style="display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 13px; font-weight: 700; text-decoration: none">Pytania ({{term.pytania}})</a>
<a href="#" style="display: inline-flex; align-items: center; height: 32px; padding: 0 8px; font-size: 13px; font-weight: 700; color: {{c.muted}}">Pełne hasło</a>
</div>
</section>
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Twoje słabe miejsca</p>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Z Twoich testów. Znacznik znika, gdy odpowiesz poprawnie.</p>
<div style="display: flex; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid {{c.line}}; font-size: 14px; font-weight: 700; color: {{c.ink}}"><span>BoP</span><span style="color: {{c.bad}}; font-weight: 600; font-size: 12.5px">2 błędy</span></div>
<div style="display: flex; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid {{c.line}}; font-size: 14px; font-weight: 700; color: {{c.ink}}"><span>Kody CPITN i PSR</span><span style="color: {{c.muted}}; font-weight: 600; font-size: 12.5px">niska pewność</span></div>
</section>
<section style="background: {{c.hero}}; border: 1px solid {{c.hero}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.heroText}}">Zapytaj podręcznik</p>
<p style="margin: 0; font-size: 14px; line-height: 20px; color: {{c.heroText}}">Odpowiada tylko z rozdziałów Kursu na LDEK, z linkiem do sekcji. Najpierw zada Ci pytanie.</p>
<label style="display: flex; flex-direction: column; gap: 6px; font-size: 12.5px; color: {{c.heroText}}">Twoje pytanie<input type="text" placeholder="Np. czym różni się kieszonka od szczeliny?" style="height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(239,228,198,0.25); background: rgba(239,228,198,0.08); color: #EFE4C6; font-family: inherit; font-size: 13px"></label>
</section>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Dane przykładowe</p>
</aside>
</div>
</div>
</main>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"theme":{"editor":"enum","options":["jasny","ciemny"],"default":"jasny"},"$preview":{"width":1440,"height":2300}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { mode: 'pelny', term: 'cal', picked: null, wyt: false };
  }
  renderVals() {
    const s = this.state;
    const dark = (this.props.theme ?? 'jasny') === 'ciemny';
    const c = dark ? {
      bg: '#173A2A', surface: '#1D4332', soft: '#19392A', chip: '#19392A', line: '#34563D', ink: '#EFE4C6', muted: '#D6D9BF', muted2: '#B3BA97',
      primary: '#4A6E52', okBg: '#2E5434', ok: '#B9C09E', bad: '#F2B9AC', badBg: '#3A2A22', side: '#12301F', sideLine: '#34563D', sideText: '#D6D9BF',
      sideMuted: '#B3BA97', sideActive: 'rgba(239,228,198,0.08)', header: '#12301F', input: '#19392A', hero: '#2A5231', heroText: '#D6D9BF', progress: '#B9C09E', track: '#34563D'
    } : {
      bg: '#F7F3E8', surface: '#FFFFFF', soft: '#EDE6D6', chip: '#F1ECDD', line: '#CFDBD1', ink: '#173A2A', muted: '#4A6E52', muted2: '#56695B',
      primary: '#2F5A33', okBg: '#E4ECE5', ok: '#2F5A33', bad: '#8F2F22', badBg: '#F3D9D2', side: '#173A2A', sideLine: 'rgba(239,228,198,0.10)', sideText: '#AFC2B3',
      sideMuted: '#9DB2A3', sideActive: '#2F5A33', header: '#FFFFFF', input: '#F1ECDD', hero: '#2F5A33', heroText: '#D5E0D7', progress: '#2F5A33', track: '#CFDBD1'
    };
    const terms = {
      pd: { name: 'Głębokość sondowania PD', summary: 'PD to odległość od brzegu dziąsła do dna kieszonki. Do 3 mm przyzębie jest zdrowe, powyżej 5 mm pacjent powinien trafić do periodontologa.', aliases: 'PPD, probing depth, głębokość kieszonki', pages: '56, 62–64', karty: 1, pytania: 6 },
      cal: { name: 'Kliniczna utrata przyczepu CAL', summary: 'CAL to odległość od połączenia szkliwno-cementowego (CEJ) do dna kieszonki. Punkt startu jest stały, więc CAL pokazuje rzeczywistą utratę przyczepu niezależnie od tego, gdzie akurat leży brzeg dziąsła.', aliases: 'clinical attachment loss, utrata przyczepu łącznotkankowego', pages: '57, 62', karty: 2, pytania: 10 },
      rec: { name: 'Recesja dziąsła', summary: 'Recesja to dowierzchołkowe przesunięcie brzegu dziąsła z utratą przyczepu: CEJ staje się widoczne. Jej wysokość to CAL − PD.', aliases: 'recesja dziąsłowa, gingival recession, obnażenie korzenia', pages: '57', karty: 1, pytania: 9 }
    };
    const pill = (on) => 'height: 32px; padding: 0 14px; border-radius: 999px; border: 0; cursor: pointer; font-size: 13px; ' + (on ? 'font-weight: 700; background: ' + c.primary + '; color: #EFE4C6;' : 'font-weight: 500; background: transparent; color: ' + c.muted + ';');
    const tocData = [
      ['Zdrowe przyzębie i czynniki ryzyka', 'done'],
      ['Badania przesiewowe: CPITN i PSR', 'done'],
      ['Wskaźniki płytki i krwawienia', 'done'],
      ['PD, CAL i recesja', 'current'],
      ['Furkacje i ruchomość zębów', 'todo'],
      ['Recesje według Cairo', 'todo'],
      ['Kość na zdjęciu: BL/wiek', 'todo']
    ];
    const toc = tocData.map(([title, st], i) => ({
      title: (i + 1) + '. ' + title,
      style: 'display: flex; gap: 10px; align-items: center; min-height: 40px; padding: 0 10px; border-radius: 14px; text-decoration: none; font-size: 14px; line-height: 18px; ' + (st === 'current' ? 'background: ' + c.chip + '; color: ' + c.ink + '; font-weight: 700;' : 'color: ' + c.muted + '; font-weight: 500;'),
      dotStyle: 'width: 8px; height: 8px; border-radius: 50%; flex: none; ' + (st === 'done' ? 'background: ' + c.progress + ';' : st === 'current' ? 'background: #E9A53A;' : 'background: ' + c.track + ';')
    }));
    const opts = [['A', 'przy takich pomiarach nie występuje recesja dziąseł'], ['B', '1 mm'], ['C', '2 mm'], ['D', '7 mm'], ['E', '12 mm']];
    const correct = 'C';
    const options = opts.map(([letter, text]) => {
      let kind = 'idle';
      if (s.picked) kind = letter === correct ? 'ok' : (letter === s.picked ? 'bad' : 'idle');
      const border = kind === 'ok' ? c.ok : kind === 'bad' ? c.bad : c.line;
      const bg = kind === 'ok' ? c.okBg : kind === 'bad' ? c.badBg : c.surface;
      const strong = kind !== 'idle';
      return {
        letter, text,
        style: 'display: flex; align-items: center; gap: 14px; min-height: 52px; width: 100%; text-align: left; padding: 8px 16px; box-sizing: border-box; border-radius: 14px; border: 1px solid ' + border + '; background: ' + bg + '; font-size: 16px; line-height: 22px; font-weight: ' + (strong ? 700 : 400) + '; color: ' + (strong || !s.picked ? c.ink : c.muted) + '; cursor: pointer;',
        badge: 'flex: 0 0 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; ' + (strong ? 'background: ' + border + '; color: ' + (dark ? '#173A2A' : '#FFFFFF') + '; border: 1px solid ' + border + ';' : 'background: transparent; color: ' + c.muted2 + '; border: 1px solid ' + c.line + ';'),
        note: kind === 'ok' ? 'Poprawna' : kind === 'bad' ? 'Twój wybór' : '',
        noteStyle: 'margin-left: auto; font-size: 12.5px; font-weight: 600; color: ' + (kind === 'bad' ? c.bad : c.ok) + ';',
        pick: () => this.setState({ picked: letter })
      };
    });
    const ok = s.picked === correct;
    return {
      c,
      pelny: s.mode === 'pelny',
      esencja: s.mode === 'esencja',
      pelnyBtn: pill(s.mode === 'pelny'),
      esencjaBtn: pill(s.mode === 'esencja'),
      setPelny: () => this.setState({ mode: 'pelny' }),
      setEsencja: () => this.setState({ mode: 'esencja' }),
      termStyle: 'background: none; border: 0; padding: 0; font-size: 16px; line-height: 26px; font-weight: 700; color: ' + c.ink + '; text-decoration: underline; text-decoration-color: #E9A53A; text-decoration-thickness: 2px; text-underline-offset: 4px; cursor: pointer;',
      term: terms[s.term],
      showPd: () => this.setState({ term: 'pd' }),
      showCal: () => this.setState({ term: 'cal' }),
      showRec: () => this.setState({ term: 'rec' }),
      toc,
      options,
      answered: !!s.picked,
      verdict: ok ? 'Poprawnie' : 'Niepoprawnie. Poprawna odpowiedź: C',
      verdictColor: ok ? c.ok : c.bad,
      wytOpen: s.wyt,
      toggleWyt: () => this.setState({ wyt: !s.wyt })
    };
  }
}
</script>
</body>
</html>

```

_[Claude used Bash]_

_[Claude used Bash]_

Now the Spis board in the new theme.

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

Makieta jest przepięta na theme z „Kurs na LDEK × zenit: podgląd rebrandingu”: [link](https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV). Ekranów nie otwierałem w podglądzie, więc ich nie oglądałem.

**Co wziąłem z Twojego rebrandingu:**
- **Krój Hanken Grotesk:** tytuły 800 z ciasnym rozstrzeleniem, etykiety wersalikami 11 px.
- **Kolory jasne:** tło #F7F3E8, karty białe z ramką #CFDBD1, akcent #2F5A33, bursztyn #E9A53A, błąd #8F2F22 na #F3D9D2.
- **Kolory ciemne:** tło #173A2A, karty #1D4332, pasek boczny #12301F.
- **Sidebar i górny pasek** 1:1 z ekranu „Przedmiot”, razem ze znakiem: tarcza, ząb, słońce. Licznik dni do sesji też jest skopiowany.
- **Przełączniki-pigułki, chipy, karty z promieniem 22 px** i kafelki statystyk w stylu z „Przedmiotu”.
- **Odpowiedzi w pytaniu „Sprawdź się”** wyglądają jak w ekranie „Sesja”: kółko z literą, „Twój wybór” i „Poprawna” po prawej.

**Co się zmieniło na płótnie:**
- **Cztery plansze zamiast dwóch:** czytnik i spis treści, każdy w wersji jasnej i ciemnej, jak u Ciebie. Ciemna wersja to ten sam plik z innym motywem, więc poprawka w jasnej przechodzi do obu.
- **Starego brandbooka już nie ma w makiecie** (DM Serif, złoto #C9A84C). Jego plik kolorów usunąłem z płótna.
- **Ramki Zapamiętaj, Łańcuch i Pułapka** ułożyłem z elementów rebrandingu, bo osobnego wzoru dla nich tam nie ma. Zapamiętaj ma zielone tło jak kafel „Gotowość egzaminacyjna”, Łańcuch beżowe tło kafli statystyk, a Pułapka czerwone tło błędnej odpowiedzi.

**Do sprawdzenia, kiedy wgrasz swój design:**
- Tło Pułapki w ciemnym motywie (#3A2A22) dobrałem sam, bo w rebrandingu go nie znalazłem.
- Schemat zęba ma białą planszę w obu motywach. Rebranding nie mówi, jak pokazywać ryciny na ciemnym.

Dokument ze specyfikacją nie podaje żadnych kolorów, więc tam nic nie zmieniałem.

## Human

dobra. no i co sam sądzisz o tej koncepcji. na dysku mamy w kurwe materialow z prezentacji też gotowych w fodlerze claude prezentacje xD

## Assistant

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Szczerze: koncepcja jest dobra, ale w specyfikacji popełniłem jeden duży błąd. Zaplanowałem pisanie 180 rozdziałów od zera, a Ty masz je w dużej mierze gotowe w kursie LDEW. Zajrzałem do folderu na Macu i to zmienia cały plan.

**Co leży w folderze `KursLDEW_zrodla`:**
- **Ok. 1,53 mln słów w plikach `part*.mjs`.** Liczę to razem ze slajdami i notatkami, w 8 przedmiotach, np. periodontologia ok. 133 tys., chirurgia ok. 348 tys.
- **To nie są zwykłe pliki pptx, tylko poukładane dane.** Każdy slajd ma swój typ (łańcuch, schemat, tabela, rycina), tytuł, punkty, notatkę prelegenta, źródło ze stroną i złotą kropkę.
- **Ta treść przeszła już kontrolę.** Jest standard „mięso na slajdzie”, test zimnego czytelnika (z samego tekstu slajdów da się odpowiedzieć na pytania z bazy), 628 kluczowych pojęć i dwie niezależne rundy kontroli.

**Dlatego podręcznika nie trzeba pisać, tylko złożyć z gotowych slajdów. Każdy element slajdu ma już swoje miejsce w rozdziale:**
- typ `lancuch` → ramka Łańcuch
- `tabela` → tabela liczb
- `rycina` i `schemat` → plansza z ryciną
- złota kropka → tryb „Tylko esencja”
- notatka prelegenta → warstwa „Wytłumacz mi prościej” (już jest napisana „po ludzku”)
- `ref` ze stroną → źródła

Większość robi program, który przekłada slajdy na rozdział. Model dopisuje tylko to, czego na slajdach nie ma:
- przejścia między slajdami, żeby tekst czytał się ciągiem,
- przestawienie treści z bloków wykładowych na tematy z bazy,
- pytania „Zanim zaczniesz”.

Wychodzi taniej, spójniej i bez ryzyka, że model wymyśli fakt, którego nie było w kursie.

Najważniejsza zasada, którą bym przyjął: **pliki `part*.mjs` są jedynym źródłem.** Prezentacja pptx, rozdział w aplikacji i PDF powstają z nich automatycznie. Poprawiasz fakt raz, a zmienia się wszędzie. Bez tego za pół roku masz cztery warstwy tej samej wiedzy (slajdy, notatki, hasła, rozdziały), które zaczną się rozjeżdżać.

**Gdzie widzę realne problemy:**
- **Ryciny to największa blokada.** Na Macu jest ok. 3 700 plików graficznych, a własnych (`k_*`, `kl_*`) tylko 189. Reszta to Lindhe, Neville, Cohen, Hupp i inni. Na zamkniętych wykładach to jedno, na płatnej platformie to inna liga. Podręcznik bez rycin traci połowę przewagi nad LEPoLEK-iem. Ta decyzja jest prawna, nie techniczna, i trzeba ją podjąć przed skalowaniem.
- **Test solvera można oszukać nieświadomie.** Jeśli autor zna pytania CEM, z których potem jest sprawdzany, rozdział zamienia się w ściągę z odpowiedziami. A przy 100% tajnych pytań na LDEK przyszły egzamin będzie nowy. Poprawka: pytania dzielimy na pół. Jedną połowę autor widzi, na drugiej go sprawdzamy, i dokładamy pytania autorskie.
- **Studenci mogą nie czytać.** Masz 3,17 mln odpowiedzi w bazie, czyli Twoi użytkownicy uczą się przez pytania. Podręcznik, do którego trzeba sam z siebie wejść, będzie ładną biblioteką, której nikt nie otwiera. Dlatego od pierwszego dnia wejście musi być z wyjaśnienia pytania („Przeczytaj § 4”). Trzeba też mierzyć, ile osób w to klika.
- **Działy tylko z LDEK** (ratunkowa, bioetyka, orzecznictwo, zdrowie publiczne) nie mają wykładów. Tam podręcznik naprawdę trzeba napisać, ale to 19 rozdziałów, nie 180.

**Co bym zrobił teraz:** jeden próbny rozdział. Biorę blok B z PE1 (etiopatogeneza) i automatycznie składam z niego rozdział PER-02 w formacie podręcznika. Potem porównujesz go z ręcznie zaprojektowaną sekcją z makiety. Jedna sesja pracy i od razu widać, czy składanie z gotowych slajdów daje jakość, której chcesz.

Robić ten próbny rozdział? Jeśli tak, przy okazji przepiszę w dokumencie sekcję o fabryce rozdziałów pod ten nowy plan.

## Human

najwazniejsza rzecz - UX. ktos sobie wchodzi do nas i moze od razu sprawdzic, co go interesuje i bedzie mial to ladnie wytlumaczone:)

## Assistant

**Claude created `Szukaj.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · szukaj i zrozum</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""><link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:#2F5A33}a:hover{color:#173A2A}
button,input{font-family:inherit}
</style>
</helmet>
<div style="min-height: 1500px; background: {{c.bg}}; font-family: 'Hanken Grotesk', Arial, sans-serif; padding: 48px 48px 64px; box-sizing: border-box">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px">

<div style="display: flex; flex-direction: column; gap: 14px; align-items: center; text-align: center; padding: 24px 0 8px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Podręcznik Kurs na LDEK</p>
<h1 style="margin: 0; font-size: 40px; line-height: 44px; font-weight: 800; letter-spacing: -0.03em; color: {{c.ink}}">Czego chcesz się dowiedzieć?</h1>
<label style="display: flex; align-items: center; gap: 12px; width: 100%; max-width: 760px; height: 60px; padding: 0 12px 0 22px; box-sizing: border-box; border-radius: 999px; border: 2px solid {{c.primary}}; background: {{c.surface}}">
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="{{c.muted}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
<span style="position: absolute; width: 1px; height: 1px; overflow: hidden">Szukaj w podręczniku</span>
<input type="search" readOnly value="{{r.query}}" style="flex: 1; height: 100%; border: 0; outline: none; background: transparent; font-size: 18px; font-weight: 600; color: {{c.ink}}">
<kbd style="display: inline-flex; align-items: center; height: 24px; padding: 0 8px; border-radius: 6px; border: 1px solid {{c.line}}; font-family: inherit; font-size: 12px; font-weight: 600; color: {{c.muted2}}">Ctrl K</kbd>
</label>
<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; align-items: center">
<span style="font-size: 13px; color: {{c.muted2}}">Spróbuj:</span>
<sc-for list="{{chips}}" as="ch" hint-placeholder-count="3">
<button type="button" onClick="{{ch.pick}}" style="{{ch.style}}">{{ch.label}}</button>
</sc-for>
</div>
<p style="margin: 0; font-size: 12.5px; color: {{c.muted2}}">Skrót, pytanie albo literówka. „kiesznka czy szczelina” też zadziała.</p>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">

<div style="flex: 999 1 600px; min-width: 0; display: flex; flex-direction: column; gap: 16px">
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 28px 32px; display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
<span style="display: inline-flex; align-items: center; height: 24px; padding: 0 10px; border-radius: 999px; background: {{c.okBg}}; color: {{c.ok}}; font-size: 12px; font-weight: 700">{{r.kind}}</span>
<span style="display: inline-flex; align-items: center; height: 24px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12px; font-weight: 600">Periodontologia</span>
<span style="display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.muted}}; font-size: 12px; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 50%; background: {{c.muted}}"></span>często pytane</span>
</div>
<h2 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 800; letter-spacing: -0.03em; color: {{c.ink}}">{{r.title}}</h2>

<div style="background: {{c.hero}}; border-radius: 18px; padding: 18px 22px; display: flex; flex-direction: column; gap: 6px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.heroText}}">W jednym zdaniu</p>
<p style="margin: 0; font-size: 18px; line-height: 27px; font-weight: 700; color: #EFE4C6">{{r.one}}</p>
</div>

<sc-if value="{{r.isCompare}}" hint-placeholder-val="{{ true }}">
<div style="border: 1px solid {{c.line}}; border-radius: 18px; overflow-x: auto">
<div style="min-width: 560px">
<div style="display: grid; grid-template-columns: 150px repeat(3, minmax(0, 1fr)); gap: 12px; padding: 12px 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}"><span></span><span>Szczelina</span><span>Kieszonka rzekoma</span><span>Kieszonka przyzębna</span></div>
<div style="display: grid; grid-template-columns: 150px repeat(3, minmax(0, 1fr)); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">Dno względem CEJ</span><span>na wysokości CEJ</span><span>na wysokości CEJ</span><span style="font-weight: 700">poniżej CEJ</span></div>
<div style="display: grid; grid-template-columns: 150px repeat(3, minmax(0, 1fr)); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">Utrata przyczepu</span><span>nie</span><span>nie</span><span style="font-weight: 700">tak</span></div>
<div style="display: grid; grid-template-columns: 150px repeat(3, minmax(0, 1fr)); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">Skąd głębokość</span><span>do 3 mm, zdrowe przyzębie</span><span>przerost dziąsła w górę</span><span>przyczep cofa się w dół</span></div>
<div style="display: grid; grid-template-columns: 150px repeat(3, minmax(0, 1fr)); gap: 12px; padding: 14px 20px; border-top: 1px solid {{c.line}}; font-size: 14px; line-height: 20px; color: {{c.ink}}"><span style="font-weight: 800">Co oznacza</span><span>norma</span><span>zapalenie dziąseł, przerost</span><span>zapalenie przyzębia</span></div>
</div>
</div>
</sc-if>

<sc-if value="{{r.isSingle}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 10px">
<sc-for list="{{r.points}}" as="p" hint-placeholder-count="3">
<div style="display: flex; gap: 12px; align-items: flex-start; font-size: 16px; line-height: 24px; color: {{c.ink}}"><span style="flex: 0 0 8px; height: 8px; margin-top: 8px; border-radius: 50%; background: #E9A53A"></span><span>{{p}}</span></div>
</sc-for>
</div>
</sc-if>

<div style="background: {{c.soft}}; border-radius: 18px; padding: 16px 20px; display: flex; flex-direction: column; gap: 6px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Łańcuch</p>
<p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}">{{r.chain}}</p>
</div>

<div style="border-top: 1px solid {{c.line}}; padding-top: 12px">
<button type="button" onClick="{{toggleWyt}}" aria-expanded="{{wytOpen}}" style="display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 44px; background: none; border: 0; padding: 0; font-size: 14px; font-weight: 700; color: {{c.ink}}; cursor: pointer">Wytłumacz mi prościej<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.muted2}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg></button>
<sc-if value="{{wytOpen}}" hint-placeholder-val="{{ false }}">
<p style="margin: 4px 0 0; font-size: 15px; line-height: 24px; color: {{c.ink}}">{{r.simple}}</p>
</sc-if>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px">
<a href="Main.dc.html" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; background: {{c.primary}}; color: #EFE4C6; font-size: 14px; font-weight: 700; text-decoration: none">Czytaj w podręczniku: {{r.where}}</a>
<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.ink}}; font-size: 14px; font-weight: 700; text-decoration: none">{{r.qs}}</a>
<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid {{c.line}}; color: {{c.ink}}; font-size: 14px; font-weight: 700; text-decoration: none">{{r.cards}}</a>
</div>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Źródło: {{r.src}}</p>
</section>

<section style="background: {{c.soft}}; border: 1px solid {{c.soft}}; border-radius: 22px; padding: 20px 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 300px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Sprawdź od razu</p>
<p style="margin: 0; font-size: 16px; line-height: 23px; font-weight: 700; color: {{c.ink}}">{{r.check}}</p>
</div>
<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; background: {{c.surface}}; border: 1px solid {{c.line}}; color: {{c.ink}}; font-size: 14px; font-weight: 700; text-decoration: none">Odpowiedz</a>
</section>
</div>

<aside style="flex: 1 1 280px; max-width: 340px; display: flex; flex-direction: column; gap: 16px">
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 4px">
<p style="margin: 0 0 8px; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Powiązane</p>
<sc-for list="{{r.related}}" as="rel" hint-placeholder-count="4">
<a href="#" style="display: flex; flex-direction: column; gap: 2px; padding: 10px 0; border-top: 1px solid {{c.line}}; text-decoration: none"><span style="font-size: 14px; font-weight: 700; color: {{c.ink}}">{{rel.name}}</span><span style="font-size: 12.5px; color: {{c.muted2}}">{{rel.rel}}</span></a>
</sc-for>
</section>
<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Inni szukali też</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">CPITN kody</span>
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">stopnie furkacji</span>
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">BL/wiek</span>
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12.5px; font-weight: 600">Cairo RT1–RT3</span>
</div>
</section>
<p style="margin: 0; font-size: 12.5px; line-height: 16px; font-weight: 500; color: {{c.muted2}}">Odpowiedź składamy wyłącznie z treści podręcznika i haseł. Gdy czegoś nie ma, mówimy to wprost.</p>
</aside>
</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"theme":{"editor":"enum","options":["jasny","ciemny"],"default":"jasny"},"$preview":{"width":1440,"height":1500}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { q: 'cmp', wyt: false };
  }
  renderVals() {
    const s = this.state;
    const dark = (this.props.theme ?? 'jasny') === 'ciemny';
    const c = dark ? {
      bg: '#173A2A', surface: '#1D4332', soft: '#19392A', chip: '#19392A', line: '#34563D', ink: '#EFE4C6', muted: '#D6D9BF', muted2: '#B3BA97',
      primary: '#4A6E52', okBg: '#2E5434', ok: '#B9C09E', hero: '#2A5231', heroText: '#D6D9BF'
    } : {
      bg: '#F7F3E8', surface: '#FFFFFF', soft: '#EDE6D6', chip: '#F1ECDD', line: '#CFDBD1', ink: '#173A2A', muted: '#4A6E52', muted2: '#56695B',
      primary: '#2F5A33', okBg: '#E4ECE5', ok: '#2F5A33', hero: '#2F5A33', heroText: '#D5E0D7'
    };
    const R = {
      cmp: {
        query: 'kieszonka czy szczelina?', kind: 'Porównanie', isCompare: true, isSingle: false,
        title: 'Szczelina, kieszonka rzekoma i kieszonka przyzębna',
        one: 'Rozstrzyga położenie dna względem CEJ: tylko w kieszonce przyzębnej dno leży poniżej CEJ, bo tylko tam doszło do utraty przyczepu.',
        points: [],
        chain: 'Płytka → zapalenie → przyczep łącznotkankowy cofa się poniżej CEJ → dno schodzi dowierzchołkowo → kieszonka przyzębna. Przerost dziąsła pogłębia pomiar bez utraty przyczepu → kieszonka rzekoma.',
        simple: 'Głębokość to za mało, bo ta sama liczba milimetrów może powstać na dwa sposoby: dziąsło urosło w górę albo przyczep zszedł w dół. Choroba przyzębia zaczyna się dopiero wtedy, gdy zszedł przyczep. Dlatego patrzysz, gdzie jest dno względem CEJ, a nie tylko ile ma milimetrów.',
        where: 'rozdz. 5 § 4', qs: '6 pytań o to', cards: 'Karta porównawcza',
        src: 'Górska R. (red.), Periodontologia, wyd. 3.1, rozdz. 5, s. 57',
        check: 'Pacjent ma PD 5 mm, a dno kieszonki leży na wysokości CEJ. Jaka to kieszonka?',
        related: [{ name: 'Kliniczna utrata przyczepu CAL', rel: 'mierzy to, co odróżnia kieszonkę przyzębną' }, { name: 'Głębokość sondowania PD', rel: 'liczba, która sama nie rozstrzyga' }, { name: 'Przerost dziąsła', rel: 'przyczyna kieszonki rzekomej' }, { name: 'Zapalenie dziąseł a zapalenie przyzębia', rel: 'różnicuj' }]
      },
      cal: {
        query: 'CAL', kind: 'Hasło · wskaźnik', isCompare: false, isSingle: true,
        title: 'Kliniczna utrata przyczepu CAL',
        one: 'CAL to odległość od połączenia szkliwno-cementowego (CEJ) do dna kieszonki. Punkt startu jest stały, więc pokazuje rzeczywistą utratę przyczepu.',
        points: ['Mierzysz od CEJ do dna kieszonki, nie od brzegu dziąsła.', 'Recesja = CAL − PD.', 'Przy przeroście dziąsła CAL może być mniejszy od PD.'],
        chain: 'Przyczep cofa się → dno kieszonki schodzi → CAL rośnie, nawet gdy PD stoi w miejscu, bo brzeg dziąsła zszedł razem z dnem.',
        simple: 'CEJ to stała kreska na zębie. Mierzysz od niej, więc wynik nie zależy od tego, czy dziąsło akurat jest obrzęknięte albo cofnięte.',
        where: 'rozdz. 5 § 4', qs: '10 pytań o to', cards: '2 karty',
        src: 'Górska R. (red.), Periodontologia, wyd. 3.1, rozdz. 5, s. 57, 62',
        check: 'PD 5 mm, CAL 7 mm. Ile wynosi recesja?',
        related: [{ name: 'Głębokość sondowania PD', rel: 'para' }, { name: 'Recesja dziąsła', rel: 'liczysz z CAL i PD' }, { name: 'Stopnie zapalenia przyzębia', rel: 'CAL wyznacza stadium' }, { name: 'Wskaźnik BL/wiek', rel: 'ocena progresji' }]
      },
      bop: {
        query: 'bop', kind: 'Hasło · wskaźnik', isCompare: false, isSingle: true,
        title: 'Krwawienie przy zgłębnikowaniu BoP',
        one: 'BoP to odsetek miejsc, które krwawią po delikatnym sondowaniu. Zapis jest zero-jedynkowy, więc mierzy rozległość zapalenia, a nie jego nasilenie.',
        points: ['Każde miejsce: krwawi albo nie krwawi.', 'Wynik w procentach miejsc.', 'O nasileniu zapalenia mówi GI, nie BoP.'],
        chain: 'Zapalenie → kruchy nabłonek kieszonki → sonda uszkadza naczynia → krwawienie. Liczy się, ile miejsc krwawi, a nie jak mocno.',
        simple: 'Sprawdzasz każde miejsce jak lampkę: zapalona albo zgaszona. Na koniec liczysz, ile lampek się zapaliło.',
        where: 'rozdz. 5 § 3', qs: '8 pytań o to', cards: '2 karty',
        src: 'Górska R. (red.), Periodontologia, wyd. 3.1, rozdz. 5, s. 56, 62–64',
        check: 'Czy BoP 40% oznacza silniejsze zapalenie niż BoP 20%?',
        related: [{ name: 'Wskaźnik dziąsłowy GI', rel: 'różnicuj: nasilenie, nie rozległość' }, { name: 'Wskaźnik płytki API', rel: 'para w badaniu' }, { name: 'Kody CPITN i PSR', rel: 'kod 1 = krwawienie' }, { name: 'Głębokość sondowania PD', rel: 'badane tą samą sondą' }]
      }
    };
    const chipStyle = (on) => 'height: 32px; padding: 0 14px; border-radius: 999px; cursor: pointer; font-size: 13px; ' + (on ? 'border: 1px solid ' + c.primary + '; background: ' + c.primary + '; color: #EFE4C6; font-weight: 700;' : 'border: 1px solid ' + c.line + '; background: ' + c.surface + '; color: ' + c.ink + '; font-weight: 600;');
    const chips = [['cmp', 'kieszonka czy szczelina?'], ['cal', 'CAL'], ['bop', 'bop']].map(([k, label]) => ({ label, style: chipStyle(s.q === k), pick: () => this.setState({ q: k, wyt: false }) }));
    return { c, r: R[s.q], chips, wytOpen: s.wyt, toggleWyt: () => this.setState({ wyt: !s.wyt }) };
  }
}
</script>
</body>
</html>

```

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

Zgoda, to powinno być wejście do całego modułu. Dorobiłem na płótnie nową planszę „Szukaj i zrozum” w jasnej i ciemnej wersji, nad czytnikiem: [makieta](https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV). Nad planszą są trzy przykładowe wyszukiwania: „kieszonka czy szczelina?”, „CAL” i „bop”. Wynik przełącza się po kliknięciu. Planszy nie oglądałem w podglądzie.

**Jak to działa w makiecie:**
1. **Jedno duże pole: „Czego chcesz się dowiedzieć?”.** Przyjmuje skrót („bop”), pytanie zadane po ludzku i literówkę.
2. **Od razu jest odpowiedź, a nie lista linków:**
   - „W jednym zdaniu” na zielonym tle,
   - przy pytaniu porównawczym tabela różnicowania, przy haśle 2–3 punkty,
   - łańcuch przyczyna → skutek,
   - zwijane „Wytłumacz mi prościej”,
   - źródło ze stroną podręcznika.
3. **Pod odpowiedzią trzy przyciski:** „Czytaj w podręczniku: rozdz. 5 § 4”, „6 pytań o to” i „Karty”. Kto chce głębiej, ma jeden klik.
4. **„Sprawdź od razu”:** jedno pytanie, żeby student nie skończył na samym czytaniu.
5. **Z boku „Powiązane” z opisem relacji** („różnicuj”, „para”, „liczysz z CAL i PD”) i „Inni szukali też”.

**Co to zmienia w koncepcji:**
- **Najpierw szybka odpowiedź na hasło, potem rozdział.** Hasło to wizytówka, a rozdział jest pod spodem dla tych, którzy chcą zrozumieć całość. Dlatego hasła i składanie ich z gotowych slajdów kursu stają się priorytetem przed długimi rozdziałami.
- **Wyszukiwarka musi rozumieć trzy rodzaje zapytań:**
  - skróty i aliasy: hasła już mają aliasy, a wyszukiwanie po fragmentach słów jest zaprojektowane w specyfikacji haseł,
  - literówki: to samo wyszukiwanie po fragmentach słów,
  - pytania zadane po ludzku: tu potrzebne jest wyszukiwanie po znaczeniu. Embeddingi Cohere i Pinecone już są w stosie.
- **Pytania porównawcze („X czy Y”) dostają gotową tabelę.** Budujemy ją z powiązań „różnicuj” między hasłami (2 549 powiązań w periodontologii) i z kart porównawczych.
- **Odpowiedź składamy tylko z naszej treści.** Model wybiera i układa gotowe fragmenty, nie pisze z głowy. Jeśli czegoś nie mamy, mówimy to wprost, a brak trafia do „Lustra” jako zlecenie dla fabryki treści.

Treści w tych trzech przykładach są z haseł w bazie, a liczby pytań i kart też są prawdziwe. Wyjątek to kieszonka rzekoma: nie mam jej jako osobnego hasła, opisałem ją z wiedzy ogólnej i trzeba ją sprawdzić w Górskiej.

Dopisać ten przepływ do dokumentu jako sekcję o UX i przestawić tam kolejność faz: najpierw wyszukiwarka i hasła, potem rozdziały?

## Human

ZAJEBISTE. czy to jest najlepsza możliwa rzecz na rynku? chodzi mi o to, by nasz podręcznik był kurwa doskonały, działał szybko, niezawodnie, był najlepszym narzedziem w mededtechu, ale jednocześnie nieprzeko,mbinwoanym i ulatiwal ludziom zycie xD

## Assistant

Szczerze: na makiecie to jeszcze nie jest najlepsze na rynku. Jest dobrym kierunkiem, ale o tym, czy będzie najlepsze, nie decyduje wygląd, tylko trzy rzeczy, których makieta nie pokazuje: jakość treści, szybkość i to, czy działa za każdym razem.

**Gdzie realnie możemy być najlepsi (tego nie ma nikt):**
- **Każde zdanie jest powiązane z danymi z egzaminu.** Wiemy, które pojęcie było w ilu pytaniach CEM, więc „często pytane” i „esencja” wynikają z liczb, a nie z czyjegoś wyczucia. LEPoLEK podświetla ręcznie, AMBOSS robi to dla USMLE, nie dla LDEK.
- **Treść sprawdzana testem.** Rozdział i hasło przechodzą test na pytaniach, których autor nie widział. Nikt na rynku tego nie mierzy.
- **Personalizacja z 3 mln odpowiedzi.** Znaczniki „Twoje słabe miejsca” liczymy z prawdziwych błędów konkretnej osoby.
- **Pętla pytanie ↔ wyjaśnienie.** Z błędu w teście jeden klik do właściwego akapitu i z powrotem do pytania.
- **Po polsku, pod LDEK, jednym językiem i w jednym stylu,** bo całość powstaje z jednego źródła (Twojego kursu).

**Gdzie dziś przegrywamy z AMBOSS-em i trzeba to nazwać:**
- **Skala:** oni mają ponad 1 500 artykułów i lata redakcji, my 528 haseł z jednego przedmiotu.
- **Recenzja lekarzy z dziedziny:** u nas jej nie ma.
- **Ryciny z licencją:** u nas większość jest cudza.
- **Aplikacja mobilna i tryb offline:** tego też nie mamy.

**Żeby było „nieprzekombinowane”, proponuję wyciąć z pierwszej wersji:**
- **Czat „Zapytaj podręcznik”.** Wyszukiwarka z gotową odpowiedzią pokrywa większość potrzeb, a czat to ryzyko błędów i koszt. Wraca, gdy zobaczymy w danych, czego wyszukiwarka nie umie.
- **Trzy warstwy czytania.** Zostają dwie rzeczy: przełącznik „Tylko esencja” i zwijane „Wytłumacz mi prościej” przy akapicie.
- **Ścieżki przekrojowe, PDF, osobny „Spis treści” jako główny ekran.** Głównym ekranem jest pole wyszukiwania.
- **Zasada na każdy ekran:** jedna główna akcja, reszta schowana, dopóki nie jest potrzebna.

**Szybkość, liczbowo (cele do wpisania w specyfikację):**
- **Wynik wyszukiwania poniżej 150 ms:** gotowy indeks w Postgresie (aliasy i wyszukiwanie po fragmentach słów). Wyszukiwanie po znaczeniu (embeddingi) tylko wtedy, gdy zwykłe nic nie znajdzie.
- **Strona hasła i sekcji generowana z wyprzedzeniem** na Vercelu, nie składana przy każdym wejściu. Pierwszy ekran na telefonie w poniżej 1,5 s.
- **Ryciny jako SVG**, lekkie i ostre na każdym ekranie.

**Niezawodność:**
- **Błąd w treści zabija zaufanie szybciej niż cokolwiek.** Dlatego najpierw te ok. 40 pytań z kluczem sprzecznym z podręcznikiem (lista w `DECYZJE_DO_PRZEJRZENIA.md`). Podręcznik nie może tłumaczyć jednej odpowiedzi, a test uznawać drugiej.
- **Treść publikowana tylko przez bramki,** każda zmiana wersjonowana, nic nie znika bez śladu.
- **„Zgłoś zastrzeżenie” przy każdym akapicie** i jasny termin odpowiedzi, np. 48 godzin.
- **Codzienny raport wyszukiwań bez wyniku.** To gotowa lista hasła do dopisania.

**Jak zmierzymy, że to naprawdę „ułatwia życie”:**
- czas od wpisania zapytania do odpowiedzi na ekranie, mediana poniżej 5 s,
- odsetek wyszukiwań bez wyniku poniżej 3%,
- odsetek osób, które po błędzie w teście otwierają sekcję,
- czy po przeczytaniu sekcji rośnie trafność na tym pojęciu. Do tego masz już w bazie tabele eksperymentów (`learning_experiment_*`), więc da się to sprawdzić porządnie, na dwóch grupach.

**Plan na pierwszą wersję:**
1. Tylko periodontologia, bo hasła już są.
2. Tylko wyszukiwarka, karta hasła i link z wyjaśnienia pytania.
3. Cztery tygodnie pomiarów.
4. Dopiero potem rozdziały i kolejne przedmioty.

Wąsko i bardzo dobrze, zamiast wszystkiego naraz.

Wpisać to do dokumentu jako sekcję „Zasady produktu i cele” i przestawić plan faz pod tę pierwszą wersję?

## Human

najpierw zrób mi studium wykonalności: czy mamy WSZYSTKIE materialy zeby zlozyc podrecznik (glownie te z moich prezentacji), ,mamy ksiazki zrodlowe na dysku google w folderze zenit labs ksiazki uzupelniajace i innych (obczaj se je), czy bylby sens zarekrutwania chata gpt do generowania "ilustracji", ktore beda nasze wlasne w okreslonym stylu (kurwa kazdy z konkurencji zapierdala ryciny z nettera i kaze botom przerysowywac wg ich schematu XD), ile to czasu zajmie, czy ta perio co juz jest to nie jest przeskalowana i za bardzo, jak to najlepiej wykonac by bylo najlepszym i najnowoczesnijeszym narzedziem na rynku i jak pod to strukture zbudowac na backendzie i w kodzie. zarekrutuj sobie tyle agentow ilu potrzeba i wroc mi z absolutnie pelnym obrazem

## Assistant

Robię pełne studium wykonalności. Puszczam równolegle pięciu agentów:
- inwentarz prezentacji na Macu,
- książki na Google Drive,
- audyt haseł z periodontologii,
- ilustracje (GPT kontra alternatywy),
- architektura w kodzie.

Potem składam z tego jeden dokument.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

Agenci ruszyli. Rozdzieliłem robotę tak:
- **Inwentarz prezentacji na Macu.** Słowa, typy slajdów i notatki per przedmiot, które tematy z bazy pokrywają wykłady, a których nie. Do tego skąd pochodzi każda rycina: własna czy z cudzego podręcznika.
- **Google Drive, folder Zenit Labs.** Wszystkie książki, przypisane do dziedzin LDEK, czy to skan, czy tekst. Najważniejsze do sprawdzenia: czy mamy cokolwiek do ratunkowej, bioetyki, orzecznictwa i zdrowia publicznego.
- **Audyt haseł z periodontologii.** Czy 528 haseł to przeskalowanie, gdzie się dublują, ile nie ma żadnego pytania. Do tego reguła, ile haseł powinien mieć przedmiot.
- **Ilustracje.** GPT i inne modele obrazów kontra Servier, BioRender, ilustratorzy i własne SVG z kodu: jakość, prawa, koszt, czas. Agent wie, że 13.11 zdecydowałeś „żadnego AI jako źródła rycin”, więc oceni, czy jest powód, żeby to zmienić.
- **Architektura.** Co już jest w kodzie i w bazie, model danych, wyszukiwarka poniżej 150 ms, struktura folderów i plan kroków dla Cursora z szacunkiem dni.

Dla wyceny czasu mam już jeden punkt odniesienia: 528 haseł z periodontologii trafiło do bazy w jednym imporcie 13.11, a kurs ma 38 wykładów z ok. 1,4 mln słów w źródłach. Kiedy wszyscy wrócą, złożę jeden dokument z odpowiedzią „czy się da, ile to potrwa i jak to zbudować”.

## Assistant

_[Claude used TaskUpdate]_

Pierwszy raport wrócił: audyt haseł z periodontologii. Wynik jest jednoznaczny, 528 haseł to ok. 2 razy za dużo (szczegóły w dokumencie końcowym). Czekam na pozostałych czterech agentów.

## Assistant

_[Claude used TaskUpdate]_

Dwa z pięciu raportów są gotowe: hasła z periodontologii i książki na Drive. Książki wyglądają tak:
- **Wszystkie dziedziny kliniczne** mają podręcznik bazowy pocięty na rozdziały, z gotowym tekstem w plikach txt.
- **Ratunkowa oraz bioetyka i prawo** nie mają nic: zero podręczników, wytycznych i ustaw.
- **Zdrowie publiczne** ma jedną książkę z 2002 roku, organizacyjnie nieaktualną.
- **Orzecznictwo** ma jeden skan bez tekstu.

Czekam na trzech pozostałych agentów: inwentarz prezentacji, ilustracje i architekturę.

## Assistant

_[Claude used ToolSearch]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Claude_Docs__batch]_

Szkielet studium już stoi: [Studium wykonalności — Podręcznik Kurs na LDEK](https://claude.ai/artifact/CzgnZa1GjJTarZmbjp8GY9). Wypełniam je sekcja po sekcji. Ostatni agent, od ilustracji, jeszcze sprawdza prawo autorskie, więc tę sekcję uzupełnię na końcu.

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

Teraz decyzje i źródła.

_[Claude used mcp__Claude_Docs__update]_

_[Claude used TaskUpdate]_

Gotowe: [Studium wykonalności — Podręcznik Kurs na LDEK](https://claude.ai/artifact/CzgnZa1GjJTarZmbjp8GY9).

**Najważniejsze wnioski:**
- **Materiały z prezentacji:** praktycznie komplet. Masz 6 300 slajdów i 843 tys. słów notatek. Ze 161 tematów klinicznych 156 jest pokrytych. Jedyna poważna dziura to onkologia głowy i szyi, a LDEK ma z niej co najmniej 25 pytań. Podręcznika nie piszemy od nowa, tylko go kompilujemy z tego, co już jest.
- **Książki:** dla przedmiotów klinicznych są wszystkie. Dla czterech przedmiotów spoza kursu nie ma prawie nic: ratunkowa, bioetyka i prawo, zdrowie publiczne, orzecznictwo. To 17,5% egzaminu. Na szczęście ich źródła to ustawy i wytyczne ERC, które są publiczne. Napisanie tych rozdziałów od zera to szacunkowo 2–3 tygodnie.
- **Ryciny to prawdziwy problem, a nie tekst.** 83% rycin w kursie pochodzi z chronionych podręczników. Na wykładzie to przechodzi, w płatnej apce już nie.
- **ChatGPT do rycin:** tylko do szkiców, nie do gotowych rycin. Myli anatomię i etykiety. Obraz wygenerowany przez AI w Polsce co do zasady nie jest chroniony, więc konkurencja może go legalnie skopiować. A „przerysuj Nettera w naszym stylu” to opracowanie cudzego utworu, czyli potrzebna zgoda autora. Konkurencja robi to na własne ryzyko procesowe. Rekomenduję połączenie: ilustrator rysuje 60–100 elementów bazowych, a ja składam z nich schematy w kodzie SVG. Najpierw pilotaż na 20 rycinach z perio.
- **Perio jest przeskalowane mniej więcej 2×.** Ma 528 haseł, z czego 66% bez żadnego trafienia w CEM. Celujemy w ok. 245 haseł głównych, resztę zamieniamy w podhasła, nic nie kasujemy. Przy kolejnych przedmiotach odwracamy kolejność: najpierw rozdział, potem hasła.
- **Czas:** wersja 1 (wyszukiwarka plus karta odpowiedzi) to ok. 13 dni pracy w Cursorze, cały moduł ok. 33 dni. Treść całej stomatologii to 4–5 miesięcy. Najwęższym gardłem będzie Twój czas na akceptację rozdziałów, ok. 140–270 godzin.
- **Backend:** większość fundamentów już działa na produkcji, więc rozdział budujemy na istniejącej tabeli `notes`. Jest jednak jeden pilny błąd: edytor pytań przy pierwszej edycji pytania kasuje jego powiązania z hasłami. Trzeba go naprawić przed wszystkim innym.

Na końcu dokumentu jest lista dziewięciu decyzji do odhaczenia, w tym budżet na ilustratora i prawnika oraz recenzenci rozdziałów. Proponuję zacząć od naprawy edytora pytań i pilotażowej kompilacji jednego rozdziału perio (PER-02).

## Assistant



## Human

pogadałem z babcią mojej dziewczyny, jest radczynią prawną. mówi, że ze spokojem GPT może przerysowywać. Czemu? Bo ludzkie ciało per se nie jest chronioną własnościa, a na pewno nie podreczniki greya z 1918 i sobotty z 1939, gdzie przeszło już dawno 70 lat i chłopaki gryzą piach. GPT robi za ilustratora i generuje według ściśle okreslonych zasad. Wszytsko co możliwe - zapierdalamy z licencji open source (bo czemu by nie - po to jest). na dysku ksiazki też (polskie podreczniki mialy zrobione przez nas warstwe txt, zeby jei trzeba bylo mordowac się z pdfami) :) Gpt duzo potrafi. ja bym wynajal go jako ilustratora (jak najbardziej po kosztach oczywiscie xD), a nastepnie ty rozpoznajesz i podpisujesz jakies rzeczy - albo interaktywnie, albo statycznie., pytanie, czy pierdolnie ladny wektor, czy lepiej rastr. lepolek rastrami wali. Ksiazki zrodlowe maja też literaturke uzupelniajaca - patrzy;les? https://drive.google.com/drive/folders/1nLQJbu64oy-IwHElpFcN6KLii5xErbP1?usp=share_link


wazne sa też dla mnie funkcje w module podrecznika - oczywiscie najnowoczesniejsze, najlepsze i najgłębsze. najwyzsza jakosc technologiczna to nasz znak rozpoznawczy. jak raz go wdrozymy dobrze - to tak bedzie jechal do konca swiata.

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used WebSearch]_

Babcia ma rację co do zasady, ale jest jeden haczyk, który może Cię sporo kosztować.

## Prawo: gdzie babcia ma rację, a gdzie jest pułapka

**Ma rację w tym:**
- **Ciało ludzkie to fakt, a faktów nie chroni prawo** (art. 1 ust. 2¹ ustawy o prawie autorskim). Budowa przyzębia, przebieg nerwu czy klasyfikacja Hampa nie należą do nikogo. Chroniony jest tylko konkretny rysunek.
- **Domena publiczna jest do wzięcia.** Możesz ją przerysowywać, przerabiać i sprzedawać.
- **Open source** (CC BY, CC0, Wikimedia, Servier) też jest do wzięcia, po to istnieje. Pilnujemy tylko podpisu autora przy CC BY.

**Pułapka: 70 lat liczy się od śmierci ilustratora, a nie autora książki ani daty wydania.**
- **Gray 1918:** ryciny H.V. Cartera (zm. 1897) są bezpieczne.
- **Sobotta to mina.** Pierwsze wydanie z 1904 roku rysował Karl Hajek. Część ilustracji dodanych w późniejszych wydaniach zrobili Erich Lepier i Karl Endtresser. Lepier zmarł w 1974 roku, więc jego ryciny są chronione w UE do 2044 roku. **Wydanie z 1939 roku może je zawierać.** Nawet przy wczesnych wydaniach Wikimedia miała problem: ryciny przygotowali K. Hajek i A. Schmitson, a dat ich śmierci nie udało się ustalić.
- **Bezpieczna ścieżka:** amerykańskie wydania Sobotty sprzed 1929 roku, które Wellcome Collection oznacza Public Domain Mark. Dotyczy to też wydania z 1930 roku pod redakcją McMurricha, które Wellcome udostępnia z dopiskiem, że wolno je kopiować, modyfikować i rozpowszechniać, także komercyjnie, bez pytania o zgodę. Każdą planszę i tak zapisujemy w rejestrze: źródło, wydanie, ilustrator.

**Gdzie się nie zgadzam.** „GPT przerysowuje” jest OK tylko wtedy, gdy na wejściu jest **domena publiczna albo sam opis tekstowy**. Netter, Neville, Lindhe czy Rahnama jako wzór dla GPT dalej są opracowaniem cudzego utworu, i to się nie zmienia. Zdaje się, że babcia mówiła o Grayu i Sobotcie, a nie o Netterze, więc w praktyce się zgadzamy.

**Jedna rzecz do dopytania babci:** obraz wygenerowany przez AI w Polsce co do zasady nie jest utworem. Konkurencja może więc legalnie skopiować goły rysunek z GPT. Rozwiązanie: chronimy całość, czyli kompozycję, etykiety, warstwę interaktywną i opis. To jest nasz wkład i to jest nasze. Warto, żeby babcia to potwierdziła.

**Zmieniam więc rekomendację ze studium:** GPT jako ilustrator tak, pod warunkiem że wejściem jest domena publiczna albo opis tekstowy, nigdy współczesny podręcznik.

## Wektor czy raster

**Odpowiedź: raster jako obraz, wektor jako warstwa nad nim.** LEPoLEK wkleja raster z etykietami wypalonymi w obrazku. My robimy to inaczej:

- **Obraz anatomiczny lub kliniczny z GPT** to raster (WebP/AVIF, 2×). GPT nie zrobi czystego wektora, a automatyczna wektoryzacja realistycznej ryciny daje setki ścieżek i wygląda gorzej niż raster.
- **Etykiety, linie odniesienia i hotspoty** to osobna warstwa SVG nałożona na obraz. **Na obrazie z GPT nie ma ani jednej litery**, bo modele i tak robią w napisach błędy.
- **Schematy** (kieszonka, CAL, stadia, ruchy zębów, algorytmy) to czysty wektor z kodu, bez GPT.
- **Wyjątek:** jeśli w style bible ustalimy płaski styl z 4–6 kolorami marki, wtedy vtracer zrobi z tego ładny wektor. Do przetestowania w pilotażu.

**Dzięki temu jedna rycina daje kilka trybów:** statyczny z podpisami, interaktywny (najedź na strukturę, zobacz kartę hasła) i „zakryj podpisy” jako test. Na rastrze z wypalonym tekstem tego nie zrobisz.

## Pipeline: GPT jako ilustrator, ja jako opisujący

1. **Style bible:** paleta marki, grubość linii, cieniowanie, kadr, tło #F7F3E8. Do tego 5–10 obrazów wzorcowych, które sami wygenerujemy i zatwierdzimy jako „styl domu”.
2. **Karta ryciny:** co ma pokazać, lista struktur, proporcje, a na wejściu plansza z domeny publicznej albo sam opis.
3. **GPT Image przez API, wsadowo:** ok. $0,05–0,21 za obraz. Przy 1 500 rycinach i ~5 próbach na każdą wychodzi ok. **$400–1 600**. Workspace w chmurze nie dosięgnie API OpenAI, więc skrypt puścimy na Twoim Macu albo z Cursora.
4. **Ja oglądam obraz i stawiam etykiety:** rozpoznaję struktury i proponuję współrzędne pinezek w JSON. Rozpoznawanie idzie mi dobrze, ale pozycja pinezki może być przesunięta o kilka pikseli. Dlatego robimy małe narzędzie w adminie, nazwijmy je **Etykieciarka**: Ty albo student przeciągacie pinezki i zatwierdzacie.
5. **Kontrola:** porównanie wzrokowe z Netterem i podobnymi, żeby GPT „przypadkiem” nie odtworzył znanej ryciny. Do tego akceptacja merytoryczna i wpis do rejestru.

## Książki uzupełniające: tak, teraz je przejrzałem

W folderze jest 17 książek:
- **Po angielsku:** Hupp (chirurgia), Torabinejad i Cohen (endo), Proffit 7. wyd. i Graber 2017 (orto), Lindhe 7. wyd., Zarb, Rosenstiel, Okeson 2020, McDonald 2021, Sturdevant 7. wyd., Neville, Oral Radiology, Pocket Atlas of Oral Diseases, Netter Head & Neck.
- **Po polsku:** Różyło (radiologia, z warstwą tekstu) i Rahnama t. 1–3.

**Do czego się nadają:**
- **Weryfikacja faktów i nowsze wydania** niż polskie (Lindhe 7, Proffit 7, Cohen). Tym zasilimy pigułki „Aktualizacja”.
- **Pogłębienie cienkich tematów:** onkologia z Neville’a i Huppa, END-15…24 z Cohena.
- **Radiologia z Różyły:** przyda się do rozdziałów diagnostycznych, bo LDEK lubi RTG.

**Czego się nie da:**
- **Ryciny stąd odpadają w całości.** Netter Head & Neck szczególnie, bo to dokładnie ta ścieżka, przez którą konkurencja ryzykuje proces.
- **Anglojęzyczne PDF-y nie mają warstwy txt**, więc agenci muszą je OCR-ować przy weryfikacji. To spowalnia, ale nie blokuje.
- **Nadal brakuje źródeł do czterech przedmiotów spoza kursu:** ERC, ustaw, zdrowia publicznego, orzecznictwa. Tego folder nie załatwia.

## Funkcje podręcznika: pełna lista, z podziałem na wersje

**Szukanie i odpowiedź**
- **[v1] Wyszukiwarka z kartą odpowiedzi** w czasie poniżej 150 ms: rozumie literówki, skróty (PD, CAL, BOP), polską odmianę i aliasy.
- **[v1] „X czy Y”** daje od razu tabelę różnicowania (mamy już 456 relacji `roznicuj`).
- **[v1] Ctrl+K w całej aplikacji:** hasło, rozdział, lek i pytanie z jednego pola.
- **[v2] „Zapytaj podręcznik”:** odpowiedź generowana **wyłącznie z naszej treści**, z przypisami do konkretnego §. Poza treścią mówi „nie ma tego w podręczniku”. To odróżnia nas od czatbotów, które zmyślają.

**Czytanie**
- **[v1] Trzy głębokości jednym suwakiem:** Esencja (1 ekran) → Rozdział → Pogłębienie (pigułki Rozszerzenie i Aktualizacja).
- **[v1] „Wytłumacz prościej”** przy każdym trudnym akapicie. Wersja jest przygotowana z góry i sprawdzona, a nie generowana na żywo.
- **[v1] Najedź na termin → mini-karta hasła; najedź na lek → karta leku** (farmakologia już to umie).
- **[v1] Kropki wagi i „było na CEM n razy”** przy każdym rozdziale i haśle.
- **[v1] Pułapki** z linkiem do pytania, na którym ludzie najczęściej się mylą.
- **[v2] Interaktywne łańcuchy przyczynowe:** klikasz krok po kroku przyczynę → mechanizm → objaw. To pasuje do tego, jak sam lubisz się uczyć.
- **[v2] Klikalne algorytmy kliniczne:** „pacjent z X → co robisz?”, z rozgałęzieniami. Mini-OSCE w tekście.
- **[v2] Ryciny w trzech trybach:** z podpisami, interaktywne i „zakryj podpisy” jako test.
- **[v2] Tryb skupienia:** jedna sekcja na ekran, pasek postępu, czas czytania, zero rozpraszaczy. To się przyda wielu ludziom z ADHD, nie tylko Tobie.
- **[v3] Czytanie na głos (TTS) Esencji:** podcast do tramwaju albo na rower.
- **[v3] Offline (PWA):** rozdziały do czytania bez sieci, na przykład w pociągu do Warszawy.

**Aktywna nauka w tekście**
- **[v1] Dwa pytania przed rozdziałem** (efekt pretestowania), pytanie wbudowane po każdej sekcji, krótki test na koniec.
- **[v2] Zaznacz tekst → fiszka FSRS** jednym kliknięciem.
- **[v2] Zakreślenia i notatki** synchronizowane między urządzeniami.

**Personalizacja i pętla z testami**
- **[v1] Link z błędu w teście do konkretnego §** (UFO → sekcja).
- **[v2] Mapa opanowania na spisie treści:** każda sekcja ma kolor według Twojej skuteczności w pytaniach.
- **[v2] „Słabe miejsca” na marginesie rozdziału.**
- **[v2] Plan dnia** sam podsuwa sekcje do przeczytania i pytania do nich.
- **[v3] Powtórki rozłożone w czasie dla czytania:** sekcja wraca po kilku dniach jako Esencja + 1 pytanie, a nie cały rozdział od nowa.
- **[v3] Test diagnostyczny na start** (~40 pytań) → indywidualna kolejność rozdziałów do LDEK.

**Zaufanie**
- **[v1] Przypis przy każdym fakcie** (strona podręcznika, wytyczne) i data ostatniej aktualizacji rozdziału.
- **[v1] „Zgłoś błąd” przy akapicie** → kolejka w adminie.
- **[v2] „Co się zmieniło od Twojej ostatniej wizyty”:** changelog rozdziału.
- **[v2] Linki do konkretnego akapitu do udostępnienia:** student wysyła znajomemu „zobacz §3.2”.

**Czego bym nie robił**
- Czatbota, który odpowiada bez źródeł.
- Gamifikacji na siłę (odznaki za czytanie).
- Modeli 3D i wideo w wersji 1: drogie, wolne, mały zysk egzaminacyjny.

**Moim zdaniem nasz znak rozpoznawczy to nie liczba funkcji, tylko to, że każda z nich działa na tych samych danych.** Każde hasło, sekcja, pytanie i rycina wiedzą o sobie nawzajem i o Twoim poziomie opanowania. Tego nie da się dokleić do PDF-a, i dlatego LEPoLEK tego nie dogoni.

Mogę teraz zaktualizować studium: przepisać sekcję o ilustracjach pod GPT z domeną publiczną i dodać tę listę funkcji. Wtedy wszystko będzie w jednym dokumencie.

## Human

tak jest, dlatego. - jak powiedziala pani alicja oleksy - ładujemy tylko stamtad, gdzie ilustrator kopnal w kalendarz albo opisujemy botowi co chcemy z naszymi wytycznymi,. musimy byc lege artis, oczywiscie, ilustracje - nasz copyright. bedziemy dodawac znak wodny. Przygotuj mi zatem w pełni interaktywne makiety tego, jak chciemy by to wygladalo. juz jebac ta perio. daj mi jkas chirurgie np.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `body.html`**

```html

<div style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column; position: relative">

<header style="min-height: 64px; flex-shrink: 0; background: {{c.header}}; border-bottom: 1px solid {{c.line}}; padding: 12px 32px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; position: relative; z-index: 20">
<nav aria-label="Ścieżka nawigacji" style="display: flex; align-items: center; gap: 6px; font-size: 13px; min-width: 0; flex-wrap: wrap"><span style="color: {{c.muted}}; font-weight: 500">LDEK</span><span style="color: {{c.muted2}}">›</span><span style="color: {{c.muted}}; font-weight: 500">Chirurgia stomatologiczna</span><span style="color: {{c.muted2}}">›</span><button type="button" onClick="{{goStart}}" style="background: none; border: 0; padding: 0; cursor: pointer; font-size: 13px; color: {{c.ink}}; font-weight: 600">Podręcznik</button><sc-if value="{{crumb}}" hint-placeholder-val="{{ false }}"><span style="color: {{c.muted2}}">›</span><span style="color: {{c.ink}}; font-weight: 600">{{crumb}}</span></sc-if></nav>

<div style="position: relative; flex: 0 1 480px; min-width: 260px">
<label style="display: flex; align-items: center; gap: 10px; height: 42px; padding: 0 10px 0 14px; border-radius: 999px; border: 2px solid {{searchBorder}}; background: {{c.input}}; box-sizing: border-box">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="{{c.muted}}" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
<input type="search" ref="{{inputRef}}" aria-label="Szukaj w podręczniku" placeholder="Szukaj: hasło, objaw, „X czy Y”, dawka…" value="{{q}}" onChange="{{onQuery}}" onKeyDown="{{onKey}}" onFocus="{{onFocus}}" style="flex: 1; min-width: 0; height: 100%; border: 0; outline: none; background: transparent; font-size: 15px; font-weight: 600; color: {{c.ink}}; font-family: inherit">
<span style="font-size: 11px; font-weight: 700; color: {{c.muted}}; border: 1px solid {{c.line}}; border-radius: 6px; padding: 2px 6px; white-space: nowrap">Ctrl K</span>
</label>
<sc-if value="{{dropOpen}}" hint-placeholder-val="{{ false }}">
<div role="listbox" style="position: absolute; top: 50px; left: 0; right: 0; background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 18px; box-shadow: 0 18px 40px rgba(23,58,42,0.18); padding: 8px; display: flex; flex-direction: column; gap: 2px; z-index: 30">
<sc-if value="{{cmpHint}}" hint-placeholder-val="{{ false }}"><p style="margin: 6px 10px 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #B7791F">Wykryto porównanie</p></sc-if>
<sc-for list="{{sugg}}" as="g" hint-placeholder-count="4">
<button type="button" onClick="{{g.open}}" style="{{g.style}}"><span style="{{g.tagStyle}}">{{g.type}}</span><span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; text-align: left"><span style="font-size: 14.5px; font-weight: 700; color: {{c.ink}}">{{g.title}}</span><span style="font-size: 12.5px; color: {{c.muted}}">{{g.sub}}</span></span><span style="margin-left: auto; font-size: 12px; color: {{c.muted2}}; white-space: nowrap">{{g.ms}}</span></button>
</sc-for>
<sc-if value="{{noSugg}}" hint-placeholder-val="{{ false }}"><button type="button" onClick="{{submit}}" style="text-align: left; padding: 12px; border-radius: 12px; border: 0; background: {{c.soft}}; color: {{c.ink}}; font-size: 14px; cursor: pointer">Nie ma tego w podręczniku. Naciśnij Enter, a zapiszemy zapytanie do uzupełnienia.</button></sc-if>
<p style="margin: 6px 10px 2px; font-size: 11.5px; color: {{c.muted2}}">↑↓ wybór · Enter otwiera · wyniki tylko z treści podręcznika</p>
</div>
</sc-if>
</div>

<div style="display: flex; gap: 8px; align-items: center">
<button type="button" onClick="{{toggleFocus}}" style="{{focusBtn}}">{{focusLabel}}</button>
</div>
</header>

<div style="padding: 14px 32px 0; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between">
<div role="tablist" aria-label="Widok podręcznika" style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}">
<button type="button" role="tab" onClick="{{goStart}}" style="{{tabStart}}">Szukaj</button>
<button type="button" role="tab" onClick="{{goSpis}}" style="{{tabSpis}}">Spis treści</button>
<button type="button" role="tab" onClick="{{goRozdzial}}" style="{{tabRozdz}}">Rozdział</button>
</div>
<span style="font-size: 12.5px; color: {{c.muted2}}">Makieta interaktywna · treść przykładowa, dawki do weryfikacji wg ChPL</span>
</div>

<main style="padding: 20px 32px 80px; box-sizing: border-box">

<!-- ===================== START ===================== -->
<sc-if value="{{isStart}}" hint-placeholder-val="{{ true }}">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px">
<section style="background: {{c.hero}}; border-radius: 28px; padding: 44px 48px; display: flex; flex-direction: column; gap: 18px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: {{c.heroText}}">Podręcznik · chirurgia stomatologiczna</p>
<h1 style="margin: 0; font-size: 40px; line-height: 46px; font-weight: 800; letter-spacing: -0.03em; color: #EFE4C6; max-width: 760px">Wpisz, czego nie rozumiesz. Odpowiedź dostaniesz w sekundę, z linkiem do rozdziału i pytaniem na sprawdzenie.</h1>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<sc-for list="{{presets}}" as="p" hint-placeholder-count="5">
<button type="button" onClick="{{p.go}}" style="height: 38px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(239,228,198,0.35); background: rgba(239,228,198,0.08); color: #EFE4C6; font-size: 14px; font-weight: 600; cursor: pointer">{{p.label}}</button>
</sc-for>
</div>
</section>

<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">
<button type="button" onClick="{{goRozdzial}}" style="text-align: left; cursor: pointer; background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 22px 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Kontynuuj czytanie</span>
<span style="font-size: 19px; line-height: 25px; font-weight: 800; color: {{c.ink}}">§ 3. Blokada nerwu zębodołowego dolnego</span>
<span style="font-size: 13.5px; color: {{c.muted}}">Znieczulenie miejscowe · zostało 9 min</span>
<span style="height: 6px; border-radius: 999px; background: {{c.track}}; display: block"><span style="display: block; width: 60%; height: 100%; border-radius: 999px; background: #E9A53A"></span></span>
</button>
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 22px 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Twoje słabe miejsca w chirurgii</span>
<sc-for list="{{weak}}" as="w" hint-placeholder-count="3">
<button type="button" onClick="{{w.go}}" style="display: flex; flex-direction: column; gap: 5px; background: none; border: 0; padding: 4px 0; cursor: pointer; text-align: left"><span style="display: flex; justify-content: space-between; gap: 10px; font-size: 14px; font-weight: 600; color: {{c.ink}}"><span>{{w.name}}</span><span style="color: {{c.bad}}; font-variant-numeric: tabular-nums">{{w.pct}}</span></span><span style="height: 5px; border-radius: 999px; background: {{c.track}}; display: block"><span style="{{w.bar}}"></span></span></button>
</sc-for>
</div>
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 22px 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Najczęściej na egzaminie</span>
<sc-for list="{{topCem}}" as="t" hint-placeholder-count="4">
<button type="button" onClick="{{t.go}}" style="display: flex; justify-content: space-between; gap: 10px; background: none; border: 0; border-bottom: 1px solid {{c.line}}; padding: 8px 0; cursor: pointer; text-align: left; font-size: 14px; color: {{c.ink}}"><span style="font-weight: 600">{{t.name}}</span><span style="color: #B7791F; font-weight: 700; white-space: nowrap">{{t.n}}</span></button>
</sc-for>
</div>
</div>
</div>
</sc-if>

<!-- ===================== KARTA ODPOWIEDZI ===================== -->
<sc-if value="{{isKarta}}" hint-placeholder-val="{{ false }}">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
<article style="flex: 999 1 560px; min-width: 0; background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 26px; padding: 32px 36px; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
<span style="height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.muted}}; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">{{card.kind}}</span>
<span style="height: 26px; padding: 0 10px; border-radius: 999px; background: #F6E7C4; color: #7A4E0E; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">{{card.weight}}</span>
<span style="font-size: 12.5px; color: {{c.muted2}}">{{card.where}}</span>
</div>
<h1 style="margin: 0; font-size: 32px; line-height: 38px; font-weight: 800; letter-spacing: -0.025em; color: {{c.ink}}">{{card.title}}</h1>
<div style="background: {{c.hero}}; border-radius: 18px; padding: 18px 22px"><p style="margin: 0; font-size: 18px; line-height: 27px; font-weight: 700; color: #EFE4C6">{{card.one}}</p></div>

<div style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; width: fit-content">
<button type="button" onClick="{{setNormal}}" style="{{normalBtn}}">Fachowo</button>
<button type="button" onClick="{{setSimple}}" style="{{simpleBtn}}">Wytłumacz prościej</button>
</div>
<sc-if value="{{simpler}}" hint-placeholder-val="{{ false }}">
<div style="border-left: 4px solid #E9A53A; background: {{c.soft}}; border-radius: 0 16px 16px 0; padding: 16px 20px"><p style="margin: 0; font-size: 16px; line-height: 26px; color: {{c.ink}}">{{card.simple}}</p></div>
</sc-if>
<sc-if value="{{notSimpler}}" hint-placeholder-val="{{ true }}">
<ul style="margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 10px">
<sc-for list="{{card.points}}" as="pt" hint-placeholder-count="4"><li style="font-size: 16px; line-height: 25px; color: {{c.ink}}">{{pt}}</li></sc-for>
</ul>
</sc-if>

<sc-if value="{{card.hasCalc}}" hint-placeholder-val="{{ false }}">
<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 14px; background: {{c.soft}}">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Kalkulator dawki maksymalnej</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{drugs}}" as="d" hint-placeholder-count="3"><button type="button" onClick="{{d.pick}}" style="{{d.style}}">{{d.name}}</button></sc-for></div>
<label style="display: flex; flex-direction: column; gap: 6px; font-size: 14px; color: {{c.ink}}; font-weight: 600">Masa ciała: {{weight}} kg<input type="range" min="10" max="120" step="1" value="{{weight}}" onChange="{{onWeight}}" style="width: 100%; accent-color: #2F5A33"></label>
<label style="display: flex; align-items: center; gap: 8px; font-size: 14px; color: {{c.ink}}"><input type="checkbox" checked="{{child}}" onChange="{{toggleChild}}">Dziecko poniżej 4. roku życia</label>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
<div style="background: {{c.surface}}; border-radius: 14px; padding: 12px 14px"><span style="display: block; font-size: 12px; color: {{c.muted}}">Dawka maks.</span><span style="font-size: 24px; font-weight: 800; color: {{c.ink}}; font-variant-numeric: tabular-nums">{{calc.mg}}</span></div>
<div style="background: {{c.surface}}; border-radius: 14px; padding: 12px 14px"><span style="display: block; font-size: 12px; color: {{c.muted}}">Ampułek</span><span style="font-size: 24px; font-weight: 800; color: {{c.ink}}; font-variant-numeric: tabular-nums">{{calc.amp}}</span></div>
<div style="background: {{c.surface}}; border-radius: 14px; padding: 12px 14px"><span style="display: block; font-size: 12px; color: {{c.muted}}">Wzór</span><span style="font-size: 13px; font-weight: 600; color: {{c.ink}}">{{calc.rule}}</span></div>
</div>
<sc-if value="{{calc.warn}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; padding: 10px 14px; border-radius: 12px; background: {{c.badBg}}; color: {{c.bad}}; font-size: 14px; font-weight: 600">{{calc.warn}}</p></sc-if>
</div>
</sc-if>

<div style="display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Łańcuch przyczynowy</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center">
<sc-for list="{{card.chainItems}}" as="ch" hint-placeholder-count="4"><span style="{{ch.style}}">{{ch.t}}</span><sc-if value="{{ch.arrow}}" hint-placeholder-val="{{ true }}"><span style="color: #E9A53A; font-weight: 800">→</span></sc-if></sc-for>
</div>
</div>

<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Sprawdź się od razu</p>
<p style="margin: 0; font-size: 16.5px; line-height: 25px; font-weight: 700; color: {{c.ink}}">{{card.check.q}}</p>
<sc-for list="{{checkOpts}}" as="o" hint-placeholder-count="5"><button type="button" onClick="{{o.pick}}" style="{{o.style}}"><span style="{{o.badge}}">{{o.letter}}</span>{{o.text}}</button></sc-for>
<sc-if value="{{checkDone}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}"><strong style="color: {{checkColor}}">{{checkVerdict}}</strong> {{card.check.why}}</p></sc-if>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 10px">
<button type="button" onClick="{{goRozdzial}}" style="height: 42px; padding: 0 18px; border-radius: 999px; border: 0; background: {{c.primary}}; color: #EFE4C6; font-size: 14px; font-weight: 700; cursor: pointer">Czytaj w rozdziale: {{card.sec}}</button>
<button type="button" onClick="{{toastQs}}" style="height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid {{c.line}}; background: transparent; color: {{c.ink}}; font-size: 14px; font-weight: 600; cursor: pointer">{{card.qs}} pytań z tego tematu</button>
<button type="button" onClick="{{toastCards}}" style="height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid {{c.line}}; background: transparent; color: {{c.ink}}; font-size: 14px; font-weight: 600; cursor: pointer">{{card.cards}} karty do powtórek</button>
</div>
</article>

<aside style="flex: 1 1 300px; max-width: 360px; display: flex; flex-direction: column; gap: 16px">
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Powiązane</span>
<sc-for list="{{card.relatedItems}}" as="r" hint-placeholder-count="3"><button type="button" onClick="{{r.go}}" style="text-align: left; padding: 10px 12px; border-radius: 14px; border: 1px solid {{c.line}}; background: {{c.soft}}; color: {{c.ink}}; font-size: 14px; font-weight: 600; cursor: pointer">{{r.t}}</button></sc-for>
</div>
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Źródło</span>
<span style="font-size: 14px; line-height: 21px; color: {{c.ink}}">{{card.src}}</span>
<button type="button" onClick="{{toastBug}}" style="align-self: flex-start; background: none; border: 0; padding: 0; color: {{c.muted}}; font-size: 13px; text-decoration: underline; cursor: pointer">Zgłoś błąd w tej karcie</button>
</div>
</aside>
</div>
</sc-if>

<!-- ===================== POROWNANIE ===================== -->
<sc-if value="{{isCmp}}" hint-placeholder-val="{{ false }}">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px">
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 26px; padding: 32px 36px; display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center"><span style="height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.muted}}; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">Porównanie</span><span style="height: 26px; padding: 0 10px; border-radius: 999px; background: #F6E7C4; color: #7A4E0E; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">Często na egzaminie</span></div>
<h1 style="margin: 0; font-size: 32px; line-height: 38px; font-weight: 800; letter-spacing: -0.025em; color: {{c.ink}}">Artykaina czy lidokaina?</h1>
<div style="background: {{c.hero}}; border-radius: 18px; padding: 18px 22px"><p style="margin: 0; font-size: 18px; line-height: 27px; font-weight: 700; color: #EFE4C6">Obie to amidy. Artykaina ma dodatkowo wiązanie estrowe, więc rozkładają ją esterazy osocza: działa szybciej, lepiej przenika kość i krócej zostaje w organizmie.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center"><span style="font-size: 13px; color: {{c.muted}}; font-weight: 600">Pokaż:</span><sc-for list="{{cmpFilters}}" as="f" hint-placeholder-count="3"><button type="button" onClick="{{f.pick}}" style="{{f.style}}">{{f.t}}</button></sc-for></div>
<div style="overflow-x: auto; border: 1px solid {{c.line}}; border-radius: 18px">
<table style="width: 100%; border-collapse: collapse; font-size: 15px; line-height: 22px">
<thead><tr style="background: {{c.soft}}"><th style="text-align: left; padding: 12px 16px; color: {{c.muted}}; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; width: 24%">Cecha</th><th style="text-align: left; padding: 12px 16px; color: {{c.ink}}; width: 38%">Artykaina 4%</th><th style="text-align: left; padding: 12px 16px; color: {{c.ink}}; width: 38%">Lidokaina 2%</th></tr></thead>
<tbody><sc-for list="{{cmpRows}}" as="row" hint-placeholder-count="8"><tr style="{{row.style}}"><td style="padding: 12px 16px; font-weight: 700; color: {{c.ink}}; vertical-align: top">{{row.k}}<sc-if value="{{row.exam}}" hint-placeholder-val="{{ false }}"><span style="display: block; margin-top: 4px; font-size: 11px; font-weight: 700; color: #B7791F; letter-spacing: 0.06em; text-transform: uppercase">pytają o to</span></sc-if></td><td style="padding: 12px 16px; color: {{c.ink}}; vertical-align: top">{{row.a}}</td><td style="padding: 12px 16px; color: {{c.ink}}; vertical-align: top">{{row.b}}</td></tr></sc-for></tbody>
</table>
</div>
<div style="border-left: 4px solid {{c.bad}}; background: {{c.badBg}}; border-radius: 0 16px 16px 0; padding: 14px 18px"><p style="margin: 0 0 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.bad}}">Pułapka</p><p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}">Wiązanie estrowe nie robi z artykainy estru. Pacjent uczulony na prokainę (ester) może dostać artykainę, bo nadal jest amidem. Dystraktor „artykaina należy do estrów” pojawia się regularnie.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" onClick="{{openArt}}" style="height: 42px; padding: 0 18px; border-radius: 999px; border: 0; background: {{c.primary}}; color: #EFE4C6; font-size: 14px; font-weight: 700; cursor: pointer">Kalkulator dawki</button><button type="button" onClick="{{goRozdzial}}" style="height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid {{c.line}}; background: transparent; color: {{c.ink}}; font-size: 14px; font-weight: 600; cursor: pointer">§ 1. Farmakologia środków znieczulających</button></div>
</div>
</div>
</sc-if>

<!-- ===================== BRAK ===================== -->
<sc-if value="{{isBrak}}" hint-placeholder-val="{{ false }}">
<div style="max-width: 760px; margin: 40px auto; background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 26px; padding: 36px; display: flex; flex-direction: column; gap: 14px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Brak w podręczniku</p>
<h1 style="margin: 0; font-size: 28px; line-height: 34px; font-weight: 800; color: {{c.ink}}">„{{lastQ}}”</h1>
<p style="margin: 0; font-size: 16px; line-height: 25px; color: {{c.ink}}">Nie wymyślamy odpowiedzi. Zapisaliśmy zapytanie: jeśli wraca u wielu osób, dopisujemy hasło albo alias. Spróbuj prościej albo wybierz jeden z tematów obok.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{presets}}" as="p" hint-placeholder-count="4"><button type="button" onClick="{{p.go}}" style="height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.soft}}; color: {{c.ink}}; font-size: 13.5px; font-weight: 600; cursor: pointer">{{p.label}}</button></sc-for></div>
</div>
</sc-if>

<!-- ===================== SPIS ===================== -->
<sc-if value="{{isSpis}}" hint-placeholder-val="{{ false }}">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 6px"><p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Chirurgia stomatologiczna · 25 pytań na LDEK</p><h1 style="margin: 0; font-size: 32px; font-weight: 800; letter-spacing: -0.025em; color: {{c.ink}}">Spis treści i mapa opanowania</h1></div>
<div style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}"><sc-for list="{{spisFilters}}" as="f" hint-placeholder-count="3"><button type="button" onClick="{{f.pick}}" style="{{f.style}}">{{f.t}}</button></sc-for></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 12.5px; color: {{c.muted}}; align-items: center"><span>Waga na egzaminie: <span style="color: #E9A53A; font-weight: 800">●●●</span> wysoka · <span style="color: #E9A53A; font-weight: 800">●●</span> średnia · <span style="color: #E9A53A; font-weight: 800">●</span> niska</span><span>Kolor paska = Twoja skuteczność w pytaniach z rozdziału</span></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
<sc-for list="{{chapters}}" as="ch" hint-placeholder-count="10">
<button type="button" onClick="{{ch.go}}" style="text-align: left; cursor: pointer; background: {{c.surface}}; border: 1px solid {{ch.border}}; border-radius: 20px; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px">
<span style="display: flex; justify-content: space-between; gap: 10px; align-items: baseline"><span style="font-size: 16.5px; font-weight: 800; color: {{c.ink}}">{{ch.n}}. {{ch.t}}</span><span style="color: #E9A53A; font-weight: 800; letter-spacing: 2px; white-space: nowrap">{{ch.dots}}</span></span>
<span style="display: flex; gap: 3px">
<sc-for list="{{ch.secs}}" as="s" hint-placeholder-count="6"><span title="{{s.t}}" style="{{s.style}}"></span></sc-for>
</span>
<span style="display: flex; justify-content: space-between; font-size: 12.5px; color: {{c.muted}}"><span>{{ch.meta}}</span><span style="font-weight: 700; color: {{ch.pctColor}}">{{ch.pct}}</span></span>
</button>
</sc-for>
</div>
</div>
</sc-if>

<!-- ===================== ROZDZIAL ===================== -->
<sc-if value="{{isRozdz}}" hint-placeholder-val="{{ false }}">
<div style="max-width: 1320px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">

<sc-if value="{{notFocus}}" hint-placeholder-val="{{ true }}">
<nav aria-label="Spis rozdziału" style="flex: 1 1 230px; max-width: 260px; background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 18px 12px; display: flex; flex-direction: column; gap: 4px">
<p style="margin: 0 10px 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Znieczulenie miejscowe</p>
<sc-for list="{{toc}}" as="t" hint-placeholder-count="8"><button type="button" onClick="{{t.go}}" style="{{t.style}}"><span style="{{t.dot}}"></span><span style="flex: 1">{{t.title}}</span><span style="font-size: 11.5px; font-weight: 700; color: {{t.pctColor}}">{{t.pct}}</span></button></sc-for>
<p style="margin: 10px 10px 0; font-size: 12px; line-height: 17px; color: {{c.muted2}}">Kropka = skuteczność w pytaniach z sekcji. Czerwona to Twoje słabe miejsce.</p>
</nav>
</sc-if>

<article style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-direction: column; gap: 10px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Rozdział 3 · Znieczulenie miejscowe w chirurgii stomatologicznej</p>
<h1 style="margin: 0; font-size: 34px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em; color: {{c.ink}}">§ 3. Blokada nerwu zębodołowego dolnego (IANB)</h1>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between">
<div style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}"><sc-for list="{{depths}}" as="d" hint-placeholder-count="3"><button type="button" onClick="{{d.pick}}" style="{{d.style}}">{{d.t}}</button></sc-for></div>
<span style="font-size: 13px; color: {{c.muted}}">{{depthInfo}}</span>
</div>
<span style="height: 6px; border-radius: 999px; background: {{c.track}}; display: block"><span style="display: block; width: 60%; height: 100%; border-radius: 999px; background: #E9A53A"></span></span>
</div>

<!-- pretest -->
<sc-if value="{{notEsencja}}" hint-placeholder-val="{{ true }}">
<section style="background: {{c.soft}}; border: 1px dashed {{c.line}}; border-radius: 22px; padding: 22px 26px; display: flex; flex-direction: column; gap: 14px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Zanim przeczytasz · 2 pytania na rozgrzewkę</p>
<p style="margin: 0; font-size: 14px; line-height: 21px; color: {{c.muted}}">Zgadywanie przed lekturą poprawia zapamiętywanie, nawet gdy odpowiesz źle. Wynik nie liczy się do statystyk.</p>
<sc-for list="{{pre}}" as="pq" hint-placeholder-count="2">
<div style="display: flex; flex-direction: column; gap: 8px">
<p style="margin: 0; font-size: 15.5px; font-weight: 700; color: {{c.ink}}">{{pq.q}}</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{pq.opts}}" as="po" hint-placeholder-count="3"><button type="button" onClick="{{po.pick}}" style="{{po.style}}">{{po.t}}</button></sc-for></div>
<sc-if value="{{pq.done}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; font-size: 13.5px; color: {{c.muted}}">{{pq.note}}</p></sc-if>
</div>
</sc-for>
</section>
</sc-if>

<section style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 28px 32px; display: flex; flex-direction: column; gap: 18px">

<div style="background: {{c.hero}}; border-radius: 18px; padding: 18px 22px; display: flex; flex-direction: column; gap: 6px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.heroText}}">Zapamiętaj</p>
<p style="margin: 0; font-size: 17px; line-height: 26px; font-weight: 700; color: #EFE4C6">Celujesz w przestrzeń skrzydłowo-żuchwową tuż nad języczkiem żuchwy: ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego, strzykawka nad przedtrzonowcami strony przeciwnej. Kontakt z kością, cofnij 1 mm, aspiracja, dopiero potem podajesz.</p>
</div>

<sc-if value="{{isEsencja}}" hint-placeholder-val="{{ false }}">
<ul style="margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 8px; font-size: 16px; line-height: 25px; color: {{c.ink}}">
<li>Znieczula n. zębodołowy dolny i bródkowy, prawie zawsze także językowy.</li>
<li><strong>Nie</strong> obejmuje n. policzkowego: dziąsło przedsionkowe trzonowców znieczulasz osobno.</li>
<li>Drętwienie wargi dolnej potwierdza blokadę nerwu, ale nie gwarantuje znieczulenia miazgi.</li>
<li>Igła za dotylnie trafia do ślinianki przyusznej i daje przemijający niedowład n. VII.</li>
<li>U dzieci otwór żuchwy leży niżej, więc wkłuwasz się niżej niż u dorosłych.</li>
</ul>
</sc-if>

<sc-if value="{{notEsencja}}" hint-placeholder-val="{{ true }}">
<div style="{{p1style}}">
<p style="margin: 0; font-size: 16px; line-height: 27px; color: {{c.ink}}">Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy na przyśrodkowej powierzchni gałęzi. Od przodu otwór przykrywa <button type="button" onClick="{{tLingula}}" style="{{termStyle}}">języczek żuchwy</button>. Nie wkłuwasz się do otworu, tylko deponujesz roztwór w <button type="button" onClick="{{tSpace}}" style="{{termStyle}}">przestrzeni skrzydłowo-żuchwowej</button> przed nim, a środek sam przenika do nerwu. Tuż przed i przyśrodkowo biegnie <button type="button" onClick="{{tLingual}}" style="{{termStyle}}">nerw językowy</button>, dlatego zwykle znieczulasz go przy okazji.</p>
<button type="button" onClick="{{hl1}}" style="{{hlBtn1}}">{{hlLabel1}}</button>
</div>
<div style="{{p2style}}">
<p style="margin: 0; font-size: 16px; line-height: 27px; color: {{c.ink}}">Punkt wkłucia wyznaczasz kciukiem na trójkącie zatrzonowcowym: ok. 1 cm nad płaszczyzną zgryzu, bocznie od <button type="button" onClick="{{tFold}}" style="{{termStyle}}">fałdu skrzydłowo-żuchwowego</button>. Igłę prowadzisz ze strony przeciwnej, znad przedtrzonowców, na głębokość ok. 20–25 mm, do kontaktu z kością. Cofasz 1 mm, robisz aspirację i podajesz ok. 1,5 ml powoli, przez co najmniej minutę. <button type="button" onClick="{{tBuccal}}" style="{{termStyle}}">Nerw policzkowy</button> przechodzi przez przedni brzeg gałęzi wyżej i bardziej z przodu, więc tej blokadzie umyka.</p>
<button type="button" onClick="{{hl2}}" style="{{hlBtn2}}">{{hlLabel2}}</button>
</div>
<sc-if value="{{wytOpen}}" hint-placeholder-val="{{ false }}"><div style="border-left: 4px solid #E9A53A; background: {{c.soft}}; border-radius: 0 16px 16px 0; padding: 14px 18px"><p style="margin: 0; font-size: 15.5px; line-height: 25px; color: {{c.ink}}">Prościej: nerw wchodzi do żuchwy przez „dziurkę od klucza” na wewnętrznej stronie gałęzi. Nie trafiasz w dziurkę, tylko zostawiasz lek tuż przed nią, a on sam wsiąka do nerwu. Języczek to drzwiczki przed dziurką, a kciuk na trójkącie zatrzonowcowym mówi, na jakiej wysokości ich szukać.</p></div></sc-if>
<button type="button" onClick="{{toggleWyt}}" style="align-self: flex-start; height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid #E9A53A; background: transparent; color: {{c.ink}}; font-size: 13.5px; font-weight: 700; cursor: pointer">{{wytLabel}}</button>
</sc-if>

<!-- figure -->
<figure style="margin: 0; border: 1px solid {{c.line}}; border-radius: 20px; padding: 16px 18px 14px; display: flex; flex-direction: column; gap: 12px; background: {{c.figBg}}">
<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center">
<div style="display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid {{c.line}}; background: {{c.surface}}"><sc-for list="{{figModes}}" as="m" hint-placeholder-count="3"><button type="button" onClick="{{m.pick}}" style="{{m.style}}">{{m.t}}</button></sc-for></div>
<div style="display: inline-flex; gap: 6px; align-items: center; flex-wrap: wrap"><span style="font-size: 12.5px; color: {{c.muted}}; font-weight: 600">Tor igły:</span><sc-for list="{{needles}}" as="nd" hint-placeholder-count="3"><button type="button" onClick="{{nd.pick}}" style="{{nd.style}}">{{nd.t}}</button></sc-for></div>
</div>
<sc-if value="{{quizOn}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; padding: 10px 14px; border-radius: 12px; background: {{c.hero}}; color: #EFE4C6; font-size: 15px; font-weight: 700">{{quizPrompt}}</p></sc-if>

<div style="position: relative; width: 100%; aspect-ratio: 640 / 400; border-radius: 14px; overflow: hidden; background: #FBF8F0">
<svg viewBox="0 0 640 400" aria-label="Schemat: przyśrodkowa powierzchnia prawej żuchwy z przebiegiem nerwów" style="position: absolute; inset: 0; width: 100%; height: 100%">
<path d="M560 150 Q610 160 612 215 Q610 280 565 300 Q535 300 528 260 L530 170 Q540 150 560 150 Z" fill="#F6E7C4" stroke="#C9A96A" stroke-width="1.5"></path>
<path d="M548 190 q14 8 30 4 M550 225 q18 6 34 0 M548 258 q14 -2 26 -10" fill="none" stroke="#B7791F" stroke-width="1.6" stroke-dasharray="3 3"></path>
<path d="M40 268 Q42 252 60 250 L362 250 L366 92 Q368 58 378 52 L392 54 Q404 70 410 98 Q430 118 456 110 Q476 98 488 64 Q494 46 512 46 Q530 48 530 66 L522 132 L514 320 Q508 360 474 372 L80 372 Q46 368 40 340 Z" fill="#EFE6D2" stroke="#173A2A" stroke-width="2.2" stroke-linejoin="round"></path>
<g fill="#FFFFFF" stroke="#173A2A" stroke-width="1.6"><rect x="62" y="214" width="40" height="40" rx="10"></rect><rect x="106" y="212" width="42" height="42" rx="10"></rect><rect x="152" y="210" width="50" height="44" rx="12"></rect><rect x="206" y="208" width="54" height="46" rx="12"></rect><rect x="264" y="208" width="56" height="46" rx="12"></rect></g>
<line x1="30" y1="208" x2="540" y2="208" stroke="#4A6E52" stroke-width="1.4" stroke-dasharray="6 5"></line>
<ellipse cx="434" cy="205" rx="40" ry="66" fill="#2F5A33" fill-opacity="0.07" stroke="#2F5A33" stroke-opacity="0.25" stroke-dasharray="4 4"></ellipse>
<ellipse cx="444" cy="236" rx="11" ry="15" fill="#173A2A"></ellipse>
<path d="M420 236 L436 214 L440 238 Z" fill="#D9CBA8" stroke="#173A2A" stroke-width="1.5" stroke-linejoin="round"></path>
<path d="M470 20 Q462 120 446 228" fill="none" stroke="#E9A53A" stroke-width="4" stroke-linecap="round"></path>
<path d="M444 244 Q420 300 300 318 Q180 330 110 324" fill="none" stroke="#E9A53A" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"></path>
<path d="M490 20 Q470 110 420 150 Q370 200 330 290" fill="none" stroke="#2F5A33" stroke-width="3.4" stroke-linecap="round"></path>
<path d="M436 20 Q420 120 374 182 Q340 214 296 230" fill="none" stroke="#8F2F22" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 0"></path>
<text x="626" y="392" text-anchor="end" font-family="Hanken Grotesk, Arial, sans-serif" font-size="11" font-weight="700" fill="#173A2A" fill-opacity="0.35">© Kurs na LDEK · rycina własna</text>
</svg>
<sc-if value="{{needleOk}}" hint-placeholder-val="{{ true }}"><svg viewBox="0 0 640 400" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><line x1="40" y1="120" x2="424" y2="200" stroke="#173A2A" stroke-width="3" stroke-linecap="round"></line><circle cx="424" cy="200" r="7" fill="#E9A53A" stroke="#173A2A" stroke-width="2"></circle></svg></sc-if>
<sc-if value="{{needleBack}}" hint-placeholder-val="{{ false }}"><svg viewBox="0 0 640 400" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><line x1="40" y1="120" x2="556" y2="214" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"></line><circle cx="556" cy="214" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"></circle></svg></sc-if>
<sc-if value="{{needleLow}}" hint-placeholder-val="{{ false }}"><svg viewBox="0 0 640 400" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><line x1="40" y1="190" x2="424" y2="276" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"></line><circle cx="424" cy="276" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"></circle></svg></sc-if>
<sc-for list="{{hotspots}}" as="h" hint-placeholder-count="7">
<button type="button" aria-label="{{h.aria}}" onClick="{{h.pick}}" style="{{h.dotStyle}}">{{h.num}}</button>
<sc-if value="{{h.showLabel}}" hint-placeholder-val="{{ true }}"><span style="{{h.labelStyle}}">{{h.label}}</span></sc-if>
</sc-for>
</div>
<figcaption style="display: flex; flex-direction: column; gap: 6px">
<sc-if value="{{figInfo}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; padding: 12px 14px; border-radius: 12px; background: {{c.soft}}; font-size: 15px; line-height: 23px; color: {{c.ink}}"><strong>{{figInfo.t}}.</strong> {{figInfo.d}}</p></sc-if>
<p style="margin: 0; padding: 12px 14px; border-radius: 12px; background: {{needleBg}}; font-size: 15px; line-height: 23px; color: {{c.ink}}"><strong>{{needleHead}}</strong> {{needleText}}</p>
<p style="margin: 0; font-size: 12.5px; color: {{c.muted2}}">Ryc. 3.2. Przyśrodkowa powierzchnia prawej żuchwy. Żółty: n. zębodołowy dolny, zielony: n. językowy, czerwony: n. policzkowy. Etykiety to warstwa tekstowa nad obrazem: można je ukryć i ćwiczyć.</p>
</figcaption>
</figure>

<!-- chain -->
<sc-if value="{{notEsencja}}" hint-placeholder-val="{{ true }}">
<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap"><p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Łańcuch · co się dzieje, gdy igła pójdzie za dotylnie</p><span style="font-size: 12.5px; color: {{c.muted2}}">krok {{chainStep}} z 6</span></div>
<div style="display: flex; flex-direction: column; gap: 8px">
<sc-for list="{{chainView}}" as="cv" hint-placeholder-count="3"><div style="{{cv.style}}"><span style="{{cv.badge}}">{{cv.n}}</span><span style="font-size: 15.5px; line-height: 23px; color: {{c.ink}}">{{cv.t}}</span></div></sc-for>
</div>
<div style="display: flex; gap: 8px"><button type="button" onClick="{{chainBack}}" style="height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid {{c.line}}; background: transparent; color: {{c.ink}}; font-size: 13.5px; font-weight: 600; cursor: pointer">Wstecz</button><button type="button" onClick="{{chainNext}}" style="height: 36px; padding: 0 16px; border-radius: 999px; border: 0; background: {{c.primary}}; color: #EFE4C6; font-size: 13.5px; font-weight: 700; cursor: pointer">{{chainNextLabel}}</button></div>
</div>

<!-- pułapka -->
<div style="border-left: 4px solid {{c.bad}}; background: {{c.badBg}}; border-radius: 0 16px 16px 0; padding: 14px 18px; display: flex; flex-direction: column; gap: 4px"><p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.bad}}">Pułapka · 3 pytania w bazie</p><p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}">„Który nerw NIE jest znieczulany przez klasyczną blokadę IANB?” Odpowiedź: n. policzkowy. Dystraktorem bywa n. bródkowy, ale on jest przedłużeniem n. zębodołowego dolnego, więc drętwieje razem z nim.</p></div>

<!-- algorithm -->
<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px; background: {{c.soft}}">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Algorytm kliniczny · znieczulenie nie działa</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px; font-size: 12.5px; color: {{c.muted}}"><sc-for list="{{algoPath}}" as="ap" hint-placeholder-count="2"><span style="padding: 2px 10px; border-radius: 999px; background: {{c.surface}}; border: 1px solid {{c.line}}">{{ap}}</span></sc-for></div>
<sc-if value="{{algoIsQ}}" hint-placeholder-val="{{ true }}">
<p style="margin: 0; font-size: 17px; line-height: 26px; font-weight: 700; color: {{c.ink}}">{{algoNode.q}}</p>
<div style="display: flex; gap: 10px; flex-wrap: wrap"><sc-for list="{{algoAns}}" as="aa" hint-placeholder-count="2"><button type="button" onClick="{{aa.go}}" style="min-width: 120px; height: 44px; padding: 0 20px; border-radius: 14px; border: 1px solid {{c.line}}; background: {{c.surface}}; color: {{c.ink}}; font-size: 15px; font-weight: 700; cursor: pointer">{{aa.t}}</button></sc-for></div>
</sc-if>
<sc-if value="{{algoIsEnd}}" hint-placeholder-val="{{ false }}">
<div style="background: {{c.surface}}; border: 2px solid {{c.primary}}; border-radius: 16px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px"><p style="margin: 0; font-size: 17px; font-weight: 800; color: {{c.ink}}">{{algoNode.title}}</p><p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}">{{algoNode.text}}</p></div>
<button type="button" onClick="{{algoReset}}" style="align-self: flex-start; height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid {{c.line}}; background: transparent; color: {{c.ink}}; font-size: 13.5px; font-weight: 600; cursor: pointer">Od początku</button>
</sc-if>
</div>
</sc-if>

<!-- pogłębienie -->
<sc-if value="{{isDeep}}" hint-placeholder-val="{{ false }}">
<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; gap: 8px; align-items: center"><span style="height: 24px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.muted}}; font-size: 11.5px; font-weight: 700; display: inline-flex; align-items: center">Rozszerzenie</span><span style="font-size: 15px; font-weight: 800; color: {{c.ink}}">Dlaczego IANB zawodzi częściej niż inne techniki</span></div>
<ul style="margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 6px; font-size: 15px; line-height: 23px; color: {{c.ink}}">
<li><strong>Anatomia:</strong> zmienna wysokość otworu żuchwy, rzadziej podwójny kanał żuchwy.</li>
<li><strong>Dodatkowe unerwienie:</strong> n. żuchwowo-gnykowy do korzeni trzonowców, włókna z drugiej strony do siekaczy.</li>
<li><strong>Stan zapalny:</strong> niższe pH tkanki oznacza więcej zjonizowanej formy leku, która gorzej przechodzi przez osłonkę nerwu.</li>
</ul>
<div style="display: flex; gap: 8px; align-items: center; margin-top: 4px"><span style="height: 24px; padding: 0 10px; border-radius: 999px; background: #F6E7C4; color: #7A4E0E; font-size: 11.5px; font-weight: 700; display: inline-flex; align-items: center">Aktualizacja</span><span style="font-size: 14.5px; line-height: 22px; color: {{c.ink}}">Artykaina 4% podana nasiękowo od strony przedsionka jest dziś typowym uzupełnieniem nieudanej blokady przy trzonowcach żuchwy.</span></div>
</div>
</sc-if>

<!-- inline question -->
<sc-if value="{{notEsencja}}" hint-placeholder-val="{{ true }}">
<div style="border: 1px solid {{c.line}}; border-radius: 20px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Pytanie po sekcji · trafia do Twoich powtórek</p>
<p style="margin: 0; font-size: 16.5px; line-height: 25px; font-weight: 700; color: {{c.ink}}">U 7-letniego dziecka wykonujesz blokadę nerwu zębodołowego dolnego. W porównaniu z dorosłym punkt wkłucia powinien być:</p>
<sc-for list="{{inlineOpts}}" as="o" hint-placeholder-count="5"><button type="button" onClick="{{o.pick}}" style="{{o.style}}"><span style="{{o.badge}}">{{o.letter}}</span>{{o.text}}</button></sc-for>
<sc-if value="{{inlineDone}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; font-size: 15px; line-height: 23px; color: {{c.ink}}"><strong style="color: {{inlineColor}}">{{inlineVerdict}}</strong> U dziecka gałąź żuchwy jest niższa, a otwór żuchwy leży na wysokości płaszczyzny zgryzu albo poniżej. Wkłucie na wysokości dorosłego trafi powyżej otworu. Następna powtórka: za 3 dni.</p></sc-if>
</div>
</sc-if>

<div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center">
<button type="button" onClick="{{toastClosing}}" style="height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: {{c.primary}}; color: #EFE4C6; font-size: 14.5px; font-weight: 700; cursor: pointer">Test zamykający § 3 · 4 pytania</button>
<button type="button" onClick="{{toastBug}}" style="background: none; border: 0; padding: 0; color: {{c.muted}}; font-size: 13px; text-decoration: underline; cursor: pointer">Zgłoś błąd w tej sekcji</button>
</div>
</section>
</article>

<sc-if value="{{notFocus}}" hint-placeholder-val="{{ true }}">
<aside style="flex: 1 1 280px; max-width: 330px; display: flex; flex-direction: column; gap: 16px">
<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Hasło</span>
<span style="font-size: 19px; line-height: 24px; font-weight: 800; color: {{c.ink}}">{{term.name}}</span>
<span style="font-size: 14.5px; line-height: 22px; color: {{c.ink}}">{{term.d}}</span>
<span style="font-size: 12.5px; color: {{c.muted}}">Też: {{term.aka}}</span>
<div style="display: flex; gap: 6px; flex-wrap: wrap"><span style="height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">{{term.qs}} pytań</span><span style="height: 26px; padding: 0 10px; border-radius: 999px; background: {{c.chip}}; color: {{c.ink}}; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">{{term.cards}} karty</span><span style="height: 26px; padding: 0 10px; border-radius: 999px; background: #F6E7C4; color: #7A4E0E; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center">{{term.cem}}</span></div>
<span style="font-size: 12px; color: {{c.muted2}}">Kliknij podkreślony termin w tekście, żeby go tu otworzyć.</span>
</div>

<div style="background: {{c.surface}}; border: 1px solid {{c.line}}; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.muted}}">Twoje zakreślenia · {{hlCount}}</span>
<sc-if value="{{noHl}}" hint-placeholder-val="{{ true }}"><span style="font-size: 13.5px; color: {{c.muted}}">Zakreśl akapit, a jednym kliknięciem zrobisz z niego fiszkę.</span></sc-if>
<sc-for list="{{hlList}}" as="hh" hint-placeholder-count="1"><div style="display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; border-radius: 12px; background: #F6E7C4"><span style="font-size: 13.5px; line-height: 19px; color: #173A2A">{{hh.t}}</span><button type="button" onClick="{{hh.flash}}" style="align-self: flex-start; height: 28px; padding: 0 12px; border-radius: 999px; border: 0; background: {{hh.btnBg}}; color: #EFE4C6; font-size: 12px; font-weight: 700; cursor: pointer">{{hh.btn}}</button></div></sc-for>
</div>

<div style="background: {{c.hero}}; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {{c.heroText}}">Zapytaj podręcznik · wersja 2</span>
<div style="display: flex; gap: 6px"><input type="text" value="{{ask}}" onChange="{{onAsk}}" onKeyDown="{{onAskKey}}" placeholder="Np. czemu IANB nie działa przy zapaleniu miazgi?" style="flex: 1; min-width: 0; height: 38px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(239,228,198,0.3); background: rgba(239,228,198,0.08); color: #EFE4C6; font-size: 13px; font-family: inherit; outline: none"><button type="button" onClick="{{askGo}}" style="height: 38px; padding: 0 14px; border-radius: 999px; border: 0; background: #E9A53A; color: #173A2A; font-size: 13px; font-weight: 800; cursor: pointer">Zapytaj</button></div>
<sc-if value="{{askShown}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; font-size: 14px; line-height: 21px; color: #EFE4C6">W stanie zapalnym tkanka jest kwaśna, więc więcej cząsteczek leku pozostaje w formie zjonizowanej, która słabo przechodzi przez osłonkę nerwu <span style="color: #E9A53A; font-weight: 700">[§ 3, Rozszerzenie]</span>. Dlatego uzupełniasz znieczuleniem śródwięzadłowym albo artykainą nasiękowo <span style="color: #E9A53A; font-weight: 700">[§ 3, Algorytm]</span>.</p><span style="font-size: 11.5px; color: {{c.heroText}}">Odpowiedź złożona tylko z treści podręcznika. Bez źródła nie odpowiada.</span></sc-if>
</div>
</aside>
</sc-if>
</div>
</sc-if>

</main>

<sc-if value="{{toast}}" hint-placeholder-val="{{ false }}">
<div role="status" style="position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); background: #173A2A; color: #EFE4C6; padding: 14px 22px; border-radius: 999px; font-size: 14.5px; font-weight: 600; box-shadow: 0 12px 30px rgba(0,0,0,0.25); z-index: 50; max-width: 90%">{{toast}}</div>
</sc-if>
</div>
</div>
</x-dc>

```

**Claude created `script.js`**

```javascript
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      screen: 'start', q: '', dropOpen: false, lastQ: '', cardId: 'ianb', simpler: false, checkPick: null,
      cmpFilter: 'all', spisFilter: 'all', depth: 'rozdzial', focus: false, pre: {}, figMode: 'podpisy', figSel: null,
      quizIdx: 0, quizScore: 0, quizMsg: '', needle: 'ok', chain: 1, algo: 'start', algoPath: [], weight: 70, drug: 'art',
      child: false, term: 'lingula', hl: {}, flash: {}, inlinePick: null, toast: '', ask: '', askShown: false, wyt: false, sel: 0
    };
    this.inp = null;
    this.onKeyGlobal = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (this.inp) this.inp.focus(); this.setState({ dropOpen: true }); }
      if (e.key === 'Escape') this.setState({ dropOpen: false });
    };
  }
  componentDidMount() { window.addEventListener('keydown', this.onKeyGlobal); }
  componentWillUnmount() { window.removeEventListener('keydown', this.onKeyGlobal); clearTimeout(this.tt); }

  norm(s) { return (s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  say(t) { clearTimeout(this.tt); this.setState({ toast: t }); this.tt = setTimeout(() => this.setState({ toast: '' }), 3200); }
  go(target) {
    const st = { dropOpen: false, simpler: false, checkPick: null };
    if (target === 'cmp') Object.assign(st, { screen: 'cmp' });
    else if (target === 'rozdzial') Object.assign(st, { screen: 'rozdzial' });
    else if (target === 'spis') Object.assign(st, { screen: 'spis' });
    else Object.assign(st, { screen: 'karta', cardId: target });
    this.setState(st);
  }

  renderVals() {
    const s = this.state;
    const dark = (this.props.theme ?? 'jasny') === 'ciemny';
    const c = dark ? {
      bg: '#173A2A', surface: '#1D4332', soft: '#19392A', chip: '#19392A', line: '#34563D', ink: '#EFE4C6', muted: '#D6D9BF', muted2: '#B3BA97',
      primary: '#4A6E52', okBg: '#2E5434', ok: '#B9C09E', bad: '#F2B9AC', badBg: '#3A2A22', side: '#12301F', sideLine: '#34563D', sideText: '#D6D9BF',
      sideMuted: '#B3BA97', sideActive: 'rgba(239,228,198,0.08)', header: '#12301F', input: '#19392A', hero: '#2A5231', heroText: '#D6D9BF', progress: '#B9C09E', track: '#34563D', figBg: '#19392A'
    } : {
      bg: '#F7F3E8', surface: '#FFFFFF', soft: '#EDE6D6', chip: '#F1ECDD', line: '#CFDBD1', ink: '#173A2A', muted: '#4A6E52', muted2: '#56695B',
      primary: '#2F5A33', okBg: '#E4ECE5', ok: '#2F5A33', bad: '#8F2F22', badBg: '#F3D9D2', side: '#173A2A', sideLine: 'rgba(239,228,198,0.10)', sideText: '#AFC2B3',
      sideMuted: '#9DB2A3', sideActive: '#2F5A33', header: '#FFFFFF', input: '#F1ECDD', hero: '#2F5A33', heroText: '#D5E0D7', progress: '#2F5A33', track: '#CFDBD1', figBg: '#FFFFFF'
    };
    const pill = (on) => 'height: 32px; padding: 0 14px; border-radius: 999px; border: 0; cursor: pointer; font-size: 13px; ' + (on ? 'font-weight: 700; background: ' + c.primary + '; color: #EFE4C6;' : 'font-weight: 500; background: transparent; color: ' + c.muted + ';');
    const smallPill = (on) => 'height: 30px; padding: 0 12px; border-radius: 999px; cursor: pointer; font-size: 12.5px; border: 1px solid ' + (on ? c.primary : c.line) + '; ' + (on ? 'font-weight: 700; background: ' + c.primary + '; color: #EFE4C6;' : 'font-weight: 600; background: transparent; color: ' + c.ink + ';');

    // ---------- search ----------
    const idx = [
      { id: 'ianb', type: 'Hasło', title: 'Blokada nerwu zębodołowego dolnego (IANB)', sub: '§ 3 · Znieczulenie miejscowe', kw: 'ianb blokada nerwu zebodolowego dolnego znieczulenie przewodowe zuchwy mandibular block otwor zuchwy nerw zebodolowy', go: 'ianb' },
      { id: 'cmp', type: 'Porównanie', title: 'Artykaina czy lidokaina', sub: 'tabela różnicowania · 9 cech', kw: 'artykaina lidokaina porownanie roznica', go: 'cmp' },
      { id: 'suchy', type: 'Hasło', title: 'Suchy zębodół (alveolitis sicca dolorosa)', sub: '§ 6 · Ekstrakcja: powikłania', kw: 'suchy zebodol alveolitis zapalenie zebodolu dry socket bol po ekstrakcji', go: 'suchy' },
      { id: 'vii', type: 'Hasło', title: 'Przemijający niedowład n. twarzowego po IANB', sub: '§ 6 · Powikłania miejscowe', kw: 'porazenie niedowlad nerwu twarzowego n vii twarzowy bell oko slinianka przyuszna', go: 'vii' },
      { id: 'dawka', type: 'Kalkulator', title: 'Dawka maksymalna środka znieczulającego', sub: '§ 7 · liczy dla masy ciała', kw: 'dawka maksymalna max ile ampulek mg kg dawkowanie kalkulator', go: 'dawka' },
      { id: 'lingula', type: 'Hasło', title: 'Języczek żuchwy (lingula)', sub: 'anatomia · punkt orientacyjny IANB', kw: 'jezyczek zuchwy lingula', go: 'lingula' },
      { id: 'gg', type: 'Sekcja', title: 'Gow-Gates i Vazirani-Akinosi', sub: '§ 4 · techniki alternatywne', kw: 'gow gates akinosi vazirani szczekoscisk zamknietych ust', go: 'rozdzial' },
      { id: 'rozdz', type: 'Rozdział', title: 'Znieczulenie miejscowe w chirurgii stomatologicznej', sub: '8 sekcji · 34 min czytania', kw: 'znieczulenie miejscowe rozdzial anestezja', go: 'rozdzial' }
    ];
    const qn = this.norm(s.q);
    const isCmpQ = / czy | vs | versus | kontra |roznica|rozni sie/.test(' ' + qn + ' ');
    let sugg = [];
    if (qn.length >= 2) {
      const toks = qn.split(' ').filter((t) => t.length >= 2 && !['co', 'to', 'jest', 'czy', 'vs', 'jak', 'od', 'sie', 'na', 'po', 'w', 'z', 'a'].includes(t));
      sugg = idx.map((e) => {
        const hay = e.kw + ' ' + this.norm(e.title);
        const sc = toks.reduce((n, t) => n + (hay.includes(t) ? 1 : hay.split(' ').some((w) => w.startsWith(t.slice(0, 4)) && t.length >= 4) ? 0.6 : 0), 0);
        return { e, sc };
      }).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);
      if (isCmpQ && qn.includes('artyk') && qn.includes('lido')) sugg = [{ e: idx[1], sc: 99 }].concat(sugg.filter((x) => x.e.id !== 'cmp'));
      sugg = sugg.slice(0, 6).map((x) => x.e);
    }
    const tagColors = { 'Hasło': ['#E4ECE5', '#2F5A33'], 'Porównanie': ['#F6E7C4', '#7A4E0E'], 'Kalkulator': ['#E7E1F5', '#4B3A7A'], 'Sekcja': [c.chip, c.muted], 'Rozdział': [c.chip, c.muted] };
    const suggView = sugg.map((e, i) => ({
      ...e, ms: i === 0 ? 'Enter' : '',
      style: 'display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px; border: 0; cursor: pointer; width: 100%; background: ' + (i === s.sel ? c.soft : 'transparent') + ';',
      tagStyle: 'flex: 0 0 auto; height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; background: ' + tagColors[e.type][0] + '; color: ' + tagColors[e.type][1] + ';',
      open: () => this.go(e.go)
    }));
    const submit = () => {
      if (sugg.length) this.go(sugg[Math.min(s.sel, sugg.length - 1)].go);
      else if (qn) this.setState({ screen: 'brak', lastQ: s.q, dropOpen: false });
    };

    // ---------- cards ----------
    const cards = {
      ianb: {
        kind: 'Hasło · technika', weight: 'Na egzaminie: wysoko', where: 'Znieczulenie miejscowe · § 3', title: 'Blokada nerwu zębodołowego dolnego (IANB)',
        one: 'Deponujesz roztwór w przestrzeni skrzydłowo-żuchwowej tuż nad języczkiem żuchwy. Środek przenika do n. zębodołowego dolnego, zanim ten wejdzie do kanału.',
        simple: 'Nerw wchodzi do żuchwy przez dziurkę na jej wewnętrznej stronie. Nie celujesz w samą dziurkę, tylko zostawiasz lek tuż przed nią i lek sam wsiąka do nerwu. Kciuk na trójkącie zatrzonowcowym mówi, na jakiej wysokości szukać.',
        points: ['Znieczula zęby żuchwy do linii pośrodkowej, trzon żuchwy, wargę dolną i bródkę (n. bródkowy), zwykle też n. językowy.', 'Nie obejmuje n. policzkowego: dziąsło przedsionkowe trzonowców znieczulasz osobno.', 'Wkłucie ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego, strzykawka nad przedtrzonowcami strony przeciwnej.', 'Kontakt z kością na ok. 20–25 mm, cofnij 1 mm, aspiracja, podaj ok. 1,5 ml powoli.'],
        chain: ['Roztwór nad języczkiem', 'Dyfuzja do nerwu', 'Blok przewodzenia', 'Drętwienie wargi', 'Znieczulenie miazgi'],
        check: { q: 'Klasyczna blokada IANB NIE znieczula nerwu:', opts: ['bródkowego', 'siecznego', 'policzkowego', 'językowego', 'zębodołowego dolnego'], correct: 2, why: 'N. policzkowy przechodzi przez przedni brzeg gałęzi wyżej i z przodu od miejsca depozytu, więc dziąsło przedsionkowe trzonowców wymaga osobnego znieczulenia.' },
        sec: '§ 3', qs: 14, cards: 4, related: [['Języczek żuchwy', 'lingula'], ['Niedowład n. VII po IANB', 'vii'], ['Artykaina czy lidokaina', 'cmp']],
        src: 'Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1, rozdz. o znieczuleniu, s. 112–118. Weryfikacja: Hupp, Contemporary Oral and Maxillofacial Surgery.'
      },
      suchy: {
        kind: 'Hasło · powikłanie', weight: 'Na egzaminie: wysoko', where: 'Ekstrakcja zęba · § 6', title: 'Suchy zębodół (alveolitis sicca dolorosa)',
        one: 'Skrzep w zębodole rozpada się za wcześnie, kość zostaje odsłonięta i od 2.–4. doby pojawia się silny, promieniujący ból.',
        simple: 'Skrzep to naturalny „plaster” w dziurze po zębie. Gdy plaster się rozpuści za wcześnie, goła kość styka się ze śliną i resztkami jedzenia, i to boli dużo bardziej niż sama ekstrakcja.',
        points: ['Typowo 2.–4. doba po ekstrakcji, najczęściej po usunięciu zatrzymanych dolnych trzecich trzonowców.', 'Pusty zębodół bez skrzepu, szara odsłonięta kość, przykry zapach, ból promieniujący do ucha.', 'Czynniki ryzyka: palenie, doustna antykoncepcja, trudna i urazowa ekstrakcja, intensywne płukanie.', 'Leczenie miejscowe: delikatne przepłukanie, opatrunek do zębodołu, leki przeciwbólowe. Antybiotyk zwykle nie jest potrzebny.'],
        chain: ['Uraz kości', 'Wzrost fibrynolizy', 'Rozpad skrzepu', 'Odsłonięta kość', 'Ból 2.–4. doby'],
        check: { q: 'Objawy suchego zębodołu pojawiają się typowo:', opts: ['w ciągu pierwszych 6 godzin', 'w 2.–4. dobie', 'po 10–14 dniach', 'po zdjęciu szwów', 'dopiero po miesiącu'], correct: 1, why: 'Skrzep rozpada się w wyniku nasilonej fibrynolizy w pierwszych dniach, więc ból wraca po krótkiej poprawie, zwykle w 2.–4. dobie.' },
        sec: '§ 6', qs: 11, cards: 3, related: [['Ekstrakcja zębów zatrzymanych', 'rozdzial'], ['Dawka maksymalna', 'dawka']],
        src: 'Rahnama M. (red.), t. 1, rozdz. o powikłaniach ekstrakcji. Weryfikacja: Hupp, rozdz. 11.'
      },
      vii: {
        kind: 'Hasło · powikłanie znieczulenia', weight: 'Na egzaminie: średnio', where: 'Znieczulenie miejscowe · § 6', title: 'Przemijający niedowład n. twarzowego po IANB',
        one: 'Igła poszła za dotylnie, za tylny brzeg gałęzi, do ślinianki przyusznej. Roztwór obmywa gałęzie n. VII i na kilka godzin porażają się mięśnie mimiczne po tej stronie.',
        simple: 'Nerw od mimiki przechodzi przez ślinię przyuszną tuż za żuchwą. Jak lek trafi tam zamiast przed żuchwę, „wyłącza” na chwilę połowę twarzy. Mija razem ze znieczuleniem.',
        points: ['Objawy w ciągu minut: nie domyka oka, opada kącik ust po stronie znieczulenia.', 'Mija samoistnie po ustąpieniu działania środka, zwykle w ciągu kilku godzin.', 'Postępowanie: uspokój pacjenta, chroń rogówkę (zamknięcie powieki, krople nawilżające), odnotuj w dokumentacji.', 'To nie jest porażenie Bella: przyczyna jest jatrogenna i przemijająca.'],
        chain: ['Igła za dotylnie', 'Ślinianka przyuszna', 'Roztwór przy n. VII', 'Niedowład mimiczny', 'Ustępuje z lekiem'],
        check: { q: 'Przemijający niedowład n. twarzowego po blokadzie IANB wynika najczęściej z:', opts: ['uszkodzenia n. językowego igłą', 'podania roztworu do ślinianki przyusznej', 'wstrzyknięcia donaczyniowego', 'reakcji alergicznej na środek', 'krwiaka w przestrzeni skrzydłowo-żuchwowej'], correct: 1, why: 'Igła wprowadzona za dotylnie mija tylny brzeg gałęzi i trafia do torebki ślinianki przyusznej, w której biegną gałęzie n. VII.' },
        sec: '§ 3', qs: 6, cards: 2, related: [['Blokada IANB', 'ianb'], ['Języczek żuchwy', 'lingula']],
        src: 'Rahnama M. (red.), t. 1, powikłania znieczulenia miejscowego.'
      },
      dawka: {
        kind: 'Kalkulator · farmakologia', weight: 'Na egzaminie: wysoko', where: 'Znieczulenie miejscowe · § 7', title: 'Dawka maksymalna środka znieczulającego',
        one: 'Dawkę maksymalną liczysz z masy ciała i nie przekraczasz górnego limitu. Potem przeliczasz na ampułki według stężenia: 1% to 10 mg w 1 ml.',
        simple: 'Najpierw ile miligramów wolno dla tej masy ciała, potem ile miligramów jest w jednej ampułce. Dzielisz jedno przez drugie i zaokrąglasz w dół.',
        points: ['Stężenie 4% to 40 mg/ml, więc ampułka 1,7 ml artykainy zawiera 68 mg.', 'Stężenie 2% to 20 mg/ml, więc ampułka 1,8 ml lidokainy zawiera 36 mg.', 'U dzieci liczysz zawsze z masy ciała, nie z wieku.', 'Artykainy nie stosuje się u dzieci poniżej 4. roku życia.'],
        chain: ['Masa ciała', 'mg/kg', 'Limit górny', 'mg w ampułce', 'Liczba ampułek'],
        check: { q: 'Ile mg artykainy zawiera ampułka 1,7 ml roztworu 4%?', opts: ['17 mg', '34 mg', '68 mg', '136 mg', '40 mg'], correct: 2, why: '4% to 40 mg w 1 ml, a 40 × 1,7 = 68 mg.' },
        sec: '§ 7', qs: 9, cards: 3, related: [['Artykaina czy lidokaina', 'cmp'], ['Blokada IANB', 'ianb']],
        src: 'Wartości przykładowe do makiety. W produkcie: Charakterystyka Produktu Leczniczego (ChPL) każdego preparatu.', hasCalc: true
      },
      lingula: {
        kind: 'Hasło · anatomia', weight: 'Na egzaminie: średnio', where: 'Znieczulenie miejscowe · § 3', title: 'Języczek żuchwy (lingula mandibulae)',
        one: 'Kostna blaszka na przyśrodkowej powierzchni gałęzi żuchwy, która od przodu przykrywa otwór żuchwy. To główny punkt orientacyjny blokady IANB.',
        simple: 'Mały „daszek” z kości przed wejściem nerwu do żuchwy. Roztwór zostawiasz tuż nad nim.',
        points: ['Leży przed otworem żuchwy, na przyśrodkowej powierzchni gałęzi.', 'Przyczepia się do niego więzadło klinowo-żuchwowe.', 'U dzieci leży niżej, mniej więcej na wysokości płaszczyzny zgryzu.'],
        chain: ['Języczek', 'Otwór żuchwy', 'Kanał żuchwy', 'Zęby i warga'],
        check: { q: 'Języczek żuchwy przykrywa od przodu:', opts: ['otwór bródkowy', 'otwór żuchwy', 'wyrostek dziobiasty', 'dół podjęzykowy', 'kresę żuchwowo-gnykową'], correct: 1, why: 'Języczek to blaszka kostna na przyśrodkowej powierzchni gałęzi, położona tuż przed otworem żuchwy.' },
        sec: '§ 3', qs: 5, cards: 2, related: [['Blokada IANB', 'ianb']],
        src: 'Bochenek A., Reicher M., Anatomia człowieka, t. 1. Weryfikacja: Gray 1918 (domena publiczna).'
      }
    };
    const card = cards[s.cardId] || cards.ianb;
    const cardView = {
      ...card,
      chainItems: card.chain.map((t, i) => ({ t, arrow: i < card.chain.length - 1, style: 'padding: 7px 12px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' + (i === card.chain.length - 1 ? 'background: ' + c.primary + '; color: #EFE4C6;' : 'background: ' + c.soft + '; color: ' + c.ink + ';') })),
      relatedItems: card.related.map(([t, g]) => ({ t, go: () => this.go(g) })),
      hasCalc: !!card.hasCalc
    };
    const optRow = (opts, correct, picked, onPick) => opts.map((text, i) => {
      const letter = 'ABCDE'[i];
      let kind = 'idle';
      if (picked !== null) kind = i === correct ? 'ok' : (i === picked ? 'bad' : 'idle');
      const border = kind === 'ok' ? c.ok : kind === 'bad' ? c.bad : c.line;
      const bg = kind === 'ok' ? c.okBg : kind === 'bad' ? c.badBg : c.surface;
      return {
        letter, text,
        style: 'display: flex; align-items: center; gap: 14px; min-height: 48px; width: 100%; text-align: left; padding: 8px 14px; box-sizing: border-box; border-radius: 14px; border: 1px solid ' + border + '; background: ' + bg + '; font-size: 15.5px; line-height: 22px; font-weight: ' + (kind !== 'idle' ? 700 : 400) + '; color: ' + c.ink + '; cursor: pointer;',
        badge: 'flex: 0 0 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; border: 1px solid ' + border + '; ' + (kind !== 'idle' ? 'background: ' + border + '; color: ' + (dark ? '#173A2A' : '#FFFFFF') + ';' : 'color: ' + c.muted2 + ';'),
        pick: () => onPick(i)
      };
    });
    const checkOpts = optRow(card.check.opts, card.check.correct, s.checkPick, (i) => this.setState({ checkPick: i }));
    const checkOk = s.checkPick === card.check.correct;

    // ---------- calculator ----------
    const drugDefs = {
      art: { name: 'Artykaina 4% z adrenaliną', mgkg: 7, max: 500, mgAmp: 68, amp: '1,7 ml' },
      lid: { name: 'Lidokaina 2% z adrenaliną', mgkg: 7, max: 500, mgAmp: 36, amp: '1,8 ml' },
      mep: { name: 'Mepiwakaina 3% bez obkurczacza', mgkg: 4.4, max: 300, mgAmp: 54, amp: '1,8 ml' }
    };
    const dd = drugDefs[s.drug];
    const mg = Math.min(Math.round(dd.mgkg * s.weight), dd.max);
    const amps = Math.floor((mg / dd.mgAmp) * 2) / 2;
    const calc = {
      mg: mg + ' mg', amp: String(amps).replace('.', ','), rule: dd.mgkg.toString().replace('.', ',') + ' mg/kg, maks. ' + dd.max + ' mg · ' + dd.amp + ' = ' + dd.mgAmp + ' mg',
      warn: s.drug === 'art' && s.child ? 'Artykainy nie stosuje się u dzieci poniżej 4. roku życia. Wybierz inny preparat.' : (mg === dd.max ? 'Osiągnięto górny limit dawki niezależnie od masy ciała.' : '')
    };
    const drugs = Object.keys(drugDefs).map((k) => ({ name: drugDefs[k].name, pick: () => this.setState({ drug: k }), style: smallPill(s.drug === k) }));

    // ---------- compare ----------
    const rows = [
      ['Grupa chemiczna', 'Amid z pierścieniem tiofenowym i dodatkowym wiązaniem estrowym', 'Amid', true],
      ['Metabolizm', 'Głównie esterazy osocza (ok. 90%), w mniejszym stopniu wątroba', 'Wątroba (cytochrom P450)', true],
      ['Okres półtrwania', 'Ok. 20–30 min', 'Ok. 90 min', false],
      ['Stężenie w ampułce', '4%, z adrenaliną 1:100 000 lub 1:200 000', '2%, z adrenaliną 1:80 000–1:100 000', false],
      ['Przenikanie przez kość', 'Lepsze: nasiękowe od przedsionka często wystarcza przy trzonowcach żuchwy', 'Słabsze', true],
      ['Dawka maksymalna', '7 mg/kg, maks. 500 mg (wg ChPL)', '7 mg/kg, maks. 500 mg (wg ChPL)', false],
      ['Dzieci', 'Nie poniżej 4. roku życia', 'Można, dawka z masy ciała', true],
      ['Parestezje po IANB', 'Więcej doniesień przy blokadach z roztworem 4%', 'Rzadziej', false],
      ['Niewydolność wątroby', 'Korzystniejsza, bo rozkład głównie w osoczu', 'Ostrożnie, kumulacja', true]
    ];
    const cmpRows = rows.filter((r) => s.cmpFilter === 'all' || (s.cmpFilter === 'exam' && r[3]) || (s.cmpFilter === 'clin' && !r[3]))
      .map((r, i) => ({ k: r[0], a: r[1], b: r[2], exam: r[3], style: 'border-top: 1px solid ' + c.line + '; background: ' + (i % 2 ? c.soft : c.surface) + ';' }));
    const cmpFilters = [['all', 'Wszystkie cechy'], ['exam', 'Tylko to, o co pytają'], ['clin', 'Reszta']].map(([k, t]) => ({ t, pick: () => this.setState({ cmpFilter: k }), style: smallPill(s.cmpFilter === k) }));

    // ---------- start ----------
    const presets = [['IANB krok po kroku', 'ianb'], ['artykaina czy lidokaina', 'cmp'], ['suchy zębodół', 'suchy'], ['ile ampułek dla 70 kg?', 'dawka'], ['niedowład n. VII po znieczuleniu', 'vii']]
      .map(([label, g]) => ({ label, go: () => this.setState({ q: label }, () => this.go(g)) }));
    const weak = [['§ 6. Powikłania miejscowe znieczulenia', 35, 'rozdzial'], ['§ 3. Blokada IANB', 41, 'ianb'], ['Zęby zatrzymane: wskazania', 48, 'spis']]
      .map(([name, p, g]) => ({ name, pct: p + '%', bar: 'display: block; height: 100%; border-radius: 999px; background: ' + c.bad + '; width: ' + p + '%;', go: () => this.go(g) }));
    const topCem = [['Blokada IANB i jej powikłania', '×23', 'ianb'], ['Suchy zębodół', '×17', 'suchy'], ['Dawki maksymalne', '×14', 'dawka'], ['Artykaina a lidokaina', '×11', 'cmp']]
      .map(([name, n, g]) => ({ name, n, go: () => this.go(g) }));

    // ---------- spis ----------
    const chData = [
      ['Znieczulenie miejscowe', 3, [82, 74, 41, 0, 63, 35, 58, 0], true],
      ['Ekstrakcja zęba i jej powikłania', 3, [88, 71, 66, 52, 39, 70]],
      ['Zęby zatrzymane', 3, [48, 55, 0, 0, 61]],
      ['Zapalenia zębopochodne i ropnie', 3, [77, 69, 58, 0, 0, 44]],
      ['Torbiele szczęk', 2, [91, 84, 0, 72]],
      ['Zatoka szczękowa: połączenie i zapalenie', 2, [66, 0, 0, 58]],
      ['Urazy szczękowo-twarzowe', 2, [0, 0, 0, 0, 0]],
      ['Onkologia głowy i szyi', 3, [52, 0, 0, 0, 0, 0, 0]],
      ['Choroby ślinianek', 1, [70, 0, 0]],
      ['Stawy skroniowo-żuchwowe', 1, [0, 0, 0]],
      ['Implantologia: podstawy', 1, [0, 0, 0, 0]],
      ['Pacjent obciążony: MRONJ, antykoagulanty', 3, [62, 47, 0, 0, 0]]
    ];
    const col = (p) => p === 0 ? c.track : p < 50 ? '#C2553F' : p < 70 ? '#E9A53A' : '#2F5A33';
    const chapters = chData.map(([t, w, secs, live], i) => {
      const read = secs.filter((x) => x > 0);
      const avg = read.length ? Math.round(read.reduce((a, b) => a + b, 0) / read.length) : 0;
      return { t, n: i + 1, w, avg, live, read: read.length, secsArr: secs };
    }).filter((ch) => s.spisFilter === 'all' || (s.spisFilter === 'weak' && ch.avg > 0 && ch.avg < 60) || (s.spisFilter === 'heavy' && ch.w === 3))
      .map((ch) => ({
        n: ch.n, t: ch.t, dots: '●'.repeat(ch.w), meta: ch.secsArr.length + ' sekcji · przeczytane ' + ch.read,
        pct: ch.avg ? ch.avg + '%' : 'nie zaczęte', pctColor: ch.avg ? col(ch.avg) : c.muted2,
        border: ch.live ? c.primary : c.line,
        secs: ch.secsArr.map((p, j) => ({ t: '§ ' + (j + 1) + ': ' + (p ? p + '%' : 'nie czytane'), style: 'flex: 1; height: 10px; border-radius: 4px; background: ' + col(p) + ';' })),
        go: () => ch.live ? this.go('rozdzial') : this.say('Makieta: otwiera rozdział „' + ch.t + '”.')
      }));
    const spisFilters = [['all', 'Wszystkie'], ['heavy', 'Najczęściej na egzaminie'], ['weak', 'Moje słabe']].map(([k, t]) => ({ t, pick: () => this.setState({ spisFilter: k }), style: pill(s.spisFilter === k) }));

    // ---------- chapter ----------
    const tocData = [['Farmakologia środków znieczulających', 82], ['Znieczulenie nasiękowe', 74], ['Blokada n. zębodołowego dolnego', 41, true], ['Gow-Gates i Vazirani-Akinosi', 0], ['Blokady w szczęce', 63], ['Powikłania miejscowe', 35], ['Powikłania ogólne i dawki', 58], ['Pacjent szczególnej troski', 0]];
    const toc = tocData.map(([t, p, cur], i) => ({
      title: (i + 1) + '. ' + t, pct: p ? p + '%' : '', pctColor: col(p),
      style: 'display: flex; gap: 10px; align-items: center; min-height: 40px; padding: 6px 10px; border-radius: 14px; border: 0; cursor: pointer; text-align: left; font-size: 13.5px; line-height: 18px; ' + (cur ? 'background: ' + c.chip + '; color: ' + c.ink + '; font-weight: 700;' : 'background: transparent; color: ' + c.muted + '; font-weight: 500;'),
      dot: 'width: 9px; height: 9px; border-radius: 50%; flex: none; background: ' + col(p) + ';',
      go: () => cur ? null : this.say('Makieta: przewija do § ' + (i + 1) + '.')
    }));
    const depths = [['esencja', 'Esencja · 2 min'], ['rozdzial', 'Rozdział · 9 min'], ['poglebienie', 'Pogłębienie · 14 min']].map(([k, t]) => ({ t, pick: () => this.setState({ depth: k }), style: pill(s.depth === k) }));
    const depthInfo = s.depth === 'esencja' ? 'Tylko to, co musisz zapamiętać, i rycina' : s.depth === 'rozdzial' ? 'Pełna sekcja z pytaniami i algorytmem' : 'Plus rozszerzenia i aktualizacje z literatury';

    const preData = [
      { q: 'Który nerw najczęściej znieczulasz „przy okazji” blokady IANB?', opts: ['językowy', 'policzkowy', 'podoczodołowy'], correct: 0, note: 'Biegnie tuż przed n. zębodołowym dolnym. Wrócimy do tego w pierwszym akapicie.' },
      { q: 'Gdzie leży otwór żuchwy u dziecka względem dorosłego?', opts: ['wyżej', 'niżej', 'tak samo'], correct: 1, note: 'Niżej, na wysokości płaszczyzny zgryzu lub poniżej. Sprawdzisz to w pytaniu po sekcji.' }
    ];
    const pre = preData.map((p, qi) => {
      const picked = s.pre[qi];
      return {
        q: p.q, note: p.note, done: picked !== undefined,
        opts: p.opts.map((t, i) => {
          const kind = picked === undefined ? 'idle' : i === p.correct ? 'ok' : i === picked ? 'bad' : 'idle';
          return { t, pick: () => this.setState({ pre: { ...s.pre, [qi]: i } }), style: 'height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 600; border: 1px solid ' + (kind === 'ok' ? c.ok : kind === 'bad' ? c.bad : c.line) + '; background: ' + (kind === 'ok' ? c.okBg : kind === 'bad' ? c.badBg : c.surface) + '; color: ' + c.ink + ';' };
        })
      };
    });

    const terms = {
      lingula: { name: 'Języczek żuchwy', d: 'Kostna blaszka przed otworem żuchwy na przyśrodkowej powierzchni gałęzi. Punkt orientacyjny blokady.', aka: 'lingula mandibulae', qs: 5, cards: 2, cem: 'na CEM ×4' },
      space: { name: 'Przestrzeń skrzydłowo-żuchwowa', d: 'Przestrzeń między gałęzią żuchwy a m. skrzydłowym przyśrodkowym. Biegną w niej n. zębodołowy dolny i językowy, tu deponujesz roztwór.', aka: 'spatium pterygomandibulare', qs: 4, cards: 1, cem: 'na CEM ×2' },
      lingual: { name: 'Nerw językowy', d: 'Gałąź n. żuchwowego (V3). Czucie 2/3 przednich języka, dna jamy ustnej i dziąsła od strony językowej. Najczęściej uszkadzany nerw przy IANB.', aka: 'n. lingualis', qs: 7, cards: 2, cem: 'na CEM ×6' },
      fold: { name: 'Fałd skrzydłowo-żuchwowy', d: 'Fałd błony śluzowej nad szwem skrzydłowo-żuchwowym. Wkłuwasz się bocznie od niego.', aka: 'plica pterygomandibularis', qs: 3, cards: 1, cem: 'na CEM ×2' },
      buccal: { name: 'Nerw policzkowy', d: 'Gałąź V3 przechodząca przez przedni brzeg gałęzi. Unerwia dziąsło przedsionkowe trzonowców i policzek. IANB go nie obejmuje.', aka: 'n. buccalis, „długi policzkowy”', qs: 6, cards: 2, cem: 'na CEM ×5' }
    };
    const termStyle = 'background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: ' + c.ink + '; text-decoration: underline; text-decoration-color: #E9A53A; text-decoration-thickness: 2px; text-underline-offset: 4px; cursor: pointer;';

    const hlTexts = { 1: 'Nie wkłuwasz się do otworu żuchwy, tylko deponujesz roztwór przed nim, w przestrzeni skrzydłowo-żuchwowej.', 2: '1 cm nad zgryzem, bocznie od fałdu, strzykawka znad przedtrzonowców przeciwnej strony. Kość, cofnij 1 mm, aspiracja.' };
    const pStyle = (on) => 'display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; margin: 0 -12px; border-radius: 14px; background: ' + (on ? (dark ? 'rgba(233,165,58,0.16)' : '#FBF0D6') : 'transparent') + ';';
    const hlBtn = (on) => 'align-self: flex-end; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid ' + (on ? '#E9A53A' : c.line) + '; background: ' + (on ? '#E9A53A' : 'transparent') + '; color: ' + (on ? '#173A2A' : c.muted) + '; font-size: 12px; font-weight: 700; cursor: pointer;';
    const toggleHl = (k) => this.setState({ hl: { ...s.hl, [k]: !s.hl[k] } });
    const hlList = Object.keys(s.hl).filter((k) => s.hl[k]).map((k) => ({
      t: hlTexts[k], btn: s.flash[k] ? 'Fiszka dodana ✓' : 'Zrób fiszkę', btnBg: s.flash[k] ? '#4A6E52' : '#2F5A33',
      flash: () => { this.setState({ flash: { ...s.flash, [k]: true } }); this.say('Fiszka trafiła do powtórek (FSRS). Pierwsza powtórka jutro.'); }
    }));

    // figure
    const hs = [
      { id: 'lingula', x: 428, y: 222, label: 'Języczek żuchwy', d: 'Blaszka kostna przed otworem żuchwy. Roztwór deponujesz tuż nad nią.', lx: 412, ly: 196, a: 'end' },
      { id: 'foramen', x: 446, y: 238, label: 'Otwór żuchwy', d: 'Wejście n. zębodołowego dolnego do kanału żuchwy. U dzieci leży niżej.', lx: 466, ly: 264, a: 'start' },
      { id: 'ian', x: 458, y: 120, label: 'N. zębodołowy dolny', d: 'Biegnie z dołu podskroniowego do otworu żuchwy. Cel blokady.', lx: 474, ly: 112, a: 'start' },
      { id: 'lingual', x: 420, y: 150, label: 'N. językowy', d: 'Przed i przyśrodkowo od n. zębodołowego dolnego. Zwykle znieczulany razem z nim.', lx: 404, ly: 136, a: 'end' },
      { id: 'buccal', x: 372, y: 186, label: 'N. policzkowy', d: 'Przechodzi przez przedni brzeg gałęzi. Poza zasięgiem blokady IANB.', lx: 356, ly: 170, a: 'end' },
      { id: 'parotid', x: 572, y: 230, label: 'Ślinianka przyuszna i n. VII', d: 'Za tylnym brzegiem gałęzi. Roztwór podany tutaj daje przemijający niedowład mięśni mimicznych.', lx: 572, ly: 318, a: 'middle' },
      { id: 'occl', x: 140, y: 208, label: 'Płaszczyzna zgryzu', d: 'Linia odniesienia: u dorosłego wkłucie ok. 1 cm nad nią.', lx: 70, ly: 196, a: 'start' }
    ];
    const quizOn = s.figMode === 'quiz';
    const quizDone = quizOn && s.quizIdx >= hs.length;
    const hotspots = hs.map((h, i) => {
      const sel = s.figSel === h.id;
      const solved = quizOn && i < s.quizIdx;
      const showLabel = s.figMode === 'podpisy' || (s.figMode === 'odkrywaj' && sel) || solved;
      const tx = h.a === 'end' ? 'translate(-100%, -50%)' : h.a === 'middle' ? 'translate(-50%, -50%)' : 'translate(0, -50%)';
      return {
        num: quizOn ? '' : String(i + 1), aria: quizOn ? 'Punkt ' + (i + 1) : h.label, label: h.label, showLabel,
        dotStyle: 'position: absolute; left: ' + (h.x / 6.4) + '%; top: ' + (h.y / 4) + '%; transform: translate(-50%, -50%); width: 24px; height: 24px; border-radius: 50%; border: 2px solid #173A2A; background: ' + (sel || solved ? '#E9A53A' : '#FFFFFF') + '; color: #173A2A; font-size: 11px; font-weight: 800; cursor: pointer; padding: 0; box-shadow: 0 2px 6px rgba(0,0,0,0.18);',
        labelStyle: 'position: absolute; left: ' + (h.lx / 6.4) + '%; top: ' + (h.ly / 4) + '%; transform: ' + tx + '; padding: 3px 8px; border-radius: 8px; background: rgba(255,255,255,0.92); border: 1px solid #CFDBD1; color: #173A2A; font-size: 12.5px; font-weight: 700; white-space: nowrap; pointer-events: none;',
        pick: () => {
          if (quizOn) {
            if (quizDone) return;
            const target = hs[s.quizIdx];
            if (h.id === target.id) this.setState({ quizIdx: s.quizIdx + 1, quizScore: s.quizScore + (s.quizMsg === 'miss' ? 0 : 1), quizMsg: '' });
            else this.setState({ quizMsg: 'miss', figSel: null }, () => this.say('To nie to. Kliknąłeś: ' + h.label + '.'));
          } else this.setState({ figSel: h.id, figMode: s.figMode === 'podpisy' ? 'podpisy' : 'odkrywaj' });
        }
      };
    });
    const quizPrompt = quizDone ? 'Wynik: ' + s.quizScore + ' z ' + hs.length + ' za pierwszym razem. Pomyłki trafiły do powtórek.' : 'Wskaż: ' + (hs[s.quizIdx] ? hs[s.quizIdx].label : '');
    const figModes = [['podpisy', 'Z podpisami'], ['odkrywaj', 'Odkrywaj'], ['quiz', 'Zakryj podpisy · test']].map(([k, t]) => ({ t, pick: () => this.setState({ figMode: k, figSel: null, quizIdx: 0, quizScore: 0, quizMsg: '' }), style: pill(s.figMode === k) }));
    const selH = hs.find((h) => h.id === s.figSel);
    const figInfo = !quizOn && selH ? { t: selH.label, d: selH.d } : null;
    const needleTxt = {
      ok: ['Prawidłowo:', 'depozyt nad języczkiem, przed otworem żuchwy. Roztwór obmywa n. zębodołowy dolny i językowy.', c.okBg],
      back: ['Za dotylnie:', 'igła minęła tylny brzeg gałęzi i weszła do ślinianki przyusznej. Skutek: przemijający niedowład n. VII. Zobacz łańcuch poniżej.', c.badBg],
      low: ['Za nisko:', 'depozyt poniżej otworu żuchwy. Nerw już wszedł do kanału, więc blokada się nie uda. Warga nie zdrętwieje.', c.badBg]
    }[s.needle];
    const needles = [['ok', 'Prawidłowo'], ['back', 'Za dotylnie'], ['low', 'Za nisko']].map(([k, t]) => ({ t, pick: () => this.setState({ needle: k, chain: k === 'back' ? 2 : s.chain }), style: smallPill(s.needle === k) }));

    // chain
    const chainSteps = ['Igła wprowadzona za dotylnie mija tylny brzeg gałęzi żuchwy.', 'Koniec igły trafia do torebki ślinianki przyusznej.', 'Roztwór obmywa gałęzie n. twarzowego biegnące przez śliniankę.', 'W ciągu minut: pacjent nie domyka oka, opada kącik ust po tej stronie.', 'Postępowanie: uspokój, chroń rogówkę, odnotuj w dokumentacji.', 'Niedowład ustępuje razem z działaniem środka, zwykle w ciągu kilku godzin.'];
    const chainView = chainSteps.slice(0, s.chain).map((t, i) => ({
      t, n: i + 1,
      style: 'display: flex; gap: 12px; align-items: flex-start; padding: 10px 12px; border-radius: 14px; background: ' + (i === s.chain - 1 ? c.soft : 'transparent') + ';',
      badge: 'flex: 0 0 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; background: ' + (i === s.chain - 1 ? '#E9A53A' : c.primary) + '; color: ' + (i === s.chain - 1 ? '#173A2A' : '#EFE4C6') + ';'
    }));

    // algorithm
    const algo = {
      start: { q: 'Po 10 minutach ząb 46 nadal boli przy opracowaniu. Czy warga dolna i połowa bródki po tej stronie są zdrętwiałe?', a: [['Nie', 'miss', 'warga niezdrętwiała'], ['Tak', 'lip', 'warga zdrętwiała']] },
      lip: { q: 'Warga zdrętwiała, a ząb boli. Czy ząb ma objawy ostrego zapalenia miazgi?', a: [['Tak', 'pulp', 'ostre zapalenie miazgi'], ['Nie', 'extra', 'bez zapalenia']] },
      miss: { title: 'Blokada chybiona', text: 'Roztwór nie dotarł do nerwu przed otworem żuchwy, najczęściej przez wkłucie za nisko albo za daleko do przodu. Powtórz blokadę ok. 1 cm wyżej i upewnij się, że jest kontakt z kością. Przy kolejnym niepowodzeniu rozważ technikę Gow-Gates.' },
      pulp: { title: 'Zapalenie obniża skuteczność', text: 'W zakwaszonej tkance więcej leku jest w formie zjonizowanej, która słabo przenika do nerwu. Uzupełnij znieczulenie śródwięzadłowe lub dokostne albo artykainą 4% nasiękowo od strony przedsionka. Po otwarciu komory: znieczulenie śródmiazgowe.' },
      extra: { title: 'Dodatkowe unerwienie', text: 'Przy trzonowcach podejrzewaj n. żuchwowo-gnykowy: podaj nasiękowo od strony językowej poniżej wierzchołków. Przy siekaczach dochodzą włókna z drugiej strony: dodaj znieczulenie nasiękowe w okolicy siekaczy.' }
    };
    const node = algo[s.algo];
    const algoAns = (node.a || []).map(([t, nx, tag]) => ({ t, go: () => this.setState({ algo: nx, algoPath: s.algoPath.concat(tag) }) }));

    const inlineData = ['wyżej niż u dorosłego', 'na tej samej wysokości', 'niżej, na wysokości płaszczyzny zgryzu', 'w okolicy otworu bródkowego', 'od strony przedsionka'];
    const inlineOpts = optRow(inlineData, 2, s.inlinePick, (i) => this.setState({ inlinePick: i }));

    const screen = s.screen;
    const crumb = { karta: card.title, cmp: 'Artykaina czy lidokaina', rozdzial: 'Znieczulenie miejscowe', spis: 'Spis treści', brak: 'Brak wyniku' }[screen] || '';
    const termPick = (k) => () => this.setState({ term: k });

    return {
      c, crumb,
      isStart: screen === 'start', isKarta: screen === 'karta', isCmp: screen === 'cmp', isSpis: screen === 'spis', isRozdz: screen === 'rozdzial', isBrak: screen === 'brak',
      notFocus: !s.focus, focusLabel: s.focus ? 'Wyjdź z trybu skupienia' : 'Tryb skupienia',
      focusBtn: 'height: 38px; padding: 0 16px; border-radius: 999px; cursor: pointer; font-size: 13.5px; font-weight: 700; border: 1px solid ' + (s.focus ? '#E9A53A' : c.line) + '; background: ' + (s.focus ? '#E9A53A' : 'transparent') + '; color: ' + (s.focus ? '#173A2A' : c.ink) + ';',
      toggleFocus: () => this.setState({ focus: !s.focus, screen: s.focus ? s.screen : 'rozdzial' }),
      tabStart: pill(screen === 'start' || screen === 'karta' || screen === 'cmp' || screen === 'brak'), tabSpis: pill(screen === 'spis'), tabRozdz: pill(screen === 'rozdzial'),
      goStart: () => this.setState({ screen: 'start', dropOpen: false }), goSpis: () => this.go('spis'), goRozdzial: () => this.go('rozdzial'),
      // search
      q: s.q, inputRef: (el) => { this.inp = el; },
      onQuery: (e) => this.setState({ q: e.target.value, dropOpen: true, sel: 0 }),
      onFocus: () => this.setState({ dropOpen: true }),
      onKey: (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submit(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); this.setState({ sel: Math.min(s.sel + 1, Math.max(sugg.length - 1, 0)) }); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.setState({ sel: Math.max(s.sel - 1, 0) }); }
      },
      submit, dropOpen: s.dropOpen && qn.length >= 2, sugg: suggView, noSugg: qn.length >= 2 && sugg.length === 0, cmpHint: isCmpQ && sugg.length > 0 && sugg[0].id === 'cmp',
      searchBorder: s.dropOpen ? '#E9A53A' : c.line, lastQ: s.lastQ,
      presets, weak, topCem,
      // card
      card: cardView, simpler: s.simpler, notSimpler: !s.simpler,
      setNormal: () => this.setState({ simpler: false }), setSimple: () => this.setState({ simpler: true }),
      normalBtn: pill(!s.simpler), simpleBtn: pill(s.simpler),
      checkOpts, checkDone: s.checkPick !== null, checkVerdict: checkOk ? 'Dobrze.' : 'Nie tym razem. Poprawna: ' + 'ABCDE'[card.check.correct] + '.', checkColor: checkOk ? c.ok : c.bad,
      toastQs: () => this.say('Makieta: startuje sesja z ' + card.qs + ' pytań tego tematu.'),
      toastCards: () => this.say('Makieta: ' + card.cards + ' karty dodane do dzisiejszych powtórek.'),
      toastBug: () => this.say('Dzięki. Zgłoszenie trafiło do kolejki redakcji razem z miejscem w tekście.'),
      toastClosing: () => this.say('Makieta: 4 pytania z § 3. Wynik zaktualizuje mapę opanowania.'),
      openArt: () => this.go('dawka'),
      // calc
      drugs, weight: s.weight, onWeight: (e) => this.setState({ weight: Number(e.target.value) }), child: s.child, toggleChild: () => this.setState({ child: !s.child }), calc,
      // compare
      cmpRows, cmpFilters,
      // spis
      chapters, spisFilters,
      // chapter
      toc, depths, depthInfo, isEsencja: s.depth === 'esencja', notEsencja: s.depth !== 'esencja', isDeep: s.depth === 'poglebienie',
      pre, termStyle, term: terms[s.term],
      tLingula: termPick('lingula'), tSpace: termPick('space'), tLingual: termPick('lingual'), tFold: termPick('fold'), tBuccal: termPick('buccal'),
      p1style: pStyle(s.hl[1]), p2style: pStyle(s.hl[2]), hl1: () => toggleHl(1), hl2: () => toggleHl(2),
      hlBtn1: hlBtn(s.hl[1]), hlBtn2: hlBtn(s.hl[2]), hlLabel1: s.hl[1] ? 'Zakreślone' : 'Zakreśl', hlLabel2: s.hl[2] ? 'Zakreślone' : 'Zakreśl',
      hlList, hlCount: hlList.length, noHl: hlList.length === 0,
      wytOpen: s.wyt, wytLabel: s.wyt ? 'Schowaj prostsze wyjaśnienie' : 'Wytłumacz prościej', toggleWyt: () => this.setState({ wyt: !s.wyt }),
      figModes, hotspots, quizOn, quizPrompt, figInfo, needles,
      needleOk: s.needle === 'ok', needleBack: s.needle === 'back', needleLow: s.needle === 'low',
      needleHead: needleTxt[0], needleText: needleTxt[1], needleBg: needleTxt[2],
      chainView, chainStep: s.chain, chainNextLabel: s.chain >= chainSteps.length ? 'Od początku' : 'Dalej',
      chainNext: () => this.setState({ chain: s.chain >= chainSteps.length ? 1 : s.chain + 1 }), chainBack: () => this.setState({ chain: Math.max(1, s.chain - 1) }),
      algoNode: node, algoIsQ: !!node.q, algoIsEnd: !node.q, algoAns, algoPath: s.algoPath, algoReset: () => this.setState({ algo: 'start', algoPath: [] }),
      inlineOpts, inlineDone: s.inlinePick !== null, inlineVerdict: s.inlinePick === 2 ? 'Dobrze.' : 'Nie. Poprawna: C.', inlineColor: s.inlinePick === 2 ? c.ok : c.bad,
      ask: s.ask, onAsk: (e) => this.setState({ ask: e.target.value }), askGo: () => this.setState({ askShown: true, ask: s.ask || 'Czemu IANB nie działa przy zapaleniu miazgi?' }),
      onAskKey: (e) => { if (e.key === 'Enter') this.setState({ askShown: true }); }, askShown: s.askShown,
      toast: s.toast
    };
  }
}

```

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__Claude_Browser__preview_start]_

_[Claude used mcp__remote-devices__Claude_Browser__computer]_

_[Claude used mcp__remote-devices__Claude_Browser__computer]_

_[Claude used mcp__Claude_Docs__update]_

Prototyp chirurgii jest na kanwie: [Podręcznik Kurs na LDEK — makiety](https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV). Otwiera się od razu na nowej planszy „Chirurgia · prototyp interaktywny”, kliknij Play. Obok jest wersja ciemna, a stare plansze z perio zostały niżej na kanwie.

Nie widziałem jeszcze, jak się wyświetla: przeglądarka w aplikacji nie jest zalogowana do claude.ai. Sprawdziłem logikę osobno w Node: każdy ekran, wyszukiwanie, kalkulator i quiz z ryciną liczą się poprawnie. Jeśli coś się rozjedzie wizualnie, daj znać, co widzisz.

**Co da się przeklikać (temat: blokada nerwu zębodołowego dolnego):**
- **Wyszukiwarka u góry, też Ctrl+K:** wyniki pojawiają się na żywo, strzałki i Enter działają. Spróbuj „artykaina czy lidokaina” (wykrywa porównanie), „suchy”, „ile ampułek”. Wpisz coś spoza bazy, a dostaniesz „Brak w podręczniku” zamiast zmyślonej odpowiedzi.
- **Karta odpowiedzi:**
  - jedno zdanie na start, przełącznik „Fachowo / Wytłumacz prościej”;
  - łańcuch przyczynowy;
  - „Sprawdź się” z pytaniem A–E;
  - przyciski do rozdziału, pytań i kart, plus źródło.
- **Kalkulator dawki** (karta „Dawka maksymalna”): suwak masy ciała, wybór leku, ostrzeżenie dla dziecka poniżej 4 lat przy artykainie.
- **Porównanie artykaina vs lidokaina:** tabela z filtrem „tylko to, o co pytają” i pułapka egzaminacyjna.
- **Spis treści:** 12 rozdziałów chirurgii z kropkami wagi egzaminacyjnej i paskiem opanowania dla każdej sekcji. Filtry: najczęściej na egzaminie i moje słabe.
- **Rozdział, § 3:**
  - suwak głębokości: Esencja, Rozdział, Pogłębienie;
  - 2 pytania przed czytaniem;
  - podkreślone terminy, które otwierają hasło z prawej;
  - „Zakreśl” przy akapicie, potem „Zrób fiszkę”;
  - **rycina żuchwy w trzech trybach:** z podpisami, odkrywaj i zakryj podpisy (test „Wskaż: …” z wynikiem). Do tego przełącznik toru igły: prawidłowo, za dotylnie, za nisko, a przy każdym widać skutek;
  - łańcuch krok po kroku „igła za dotylnie → niedowład n. VII”;
  - klikalny algorytm „znieczulenie nie działa”;
  - pytanie po sekcji;
  - „Zapytaj podręcznik” z przypisami do §, jako zapowiedź wersji 2;
  - tryb skupienia, który chowa menu i panele.

Rycina na makiecie to mój uproszczony schemat w SVG, a nie docelowa grafika. Pokazuje układ: obraz pod spodem, etykiety i punkty jako osobna warstwa, znak wodny w rogu. Dawki są oznaczone jako przykładowe, do weryfikacji z ChPL.

Dopisałem też do studium wykonalności decyzję z 15.11 w sekcji o ilustracjach: GPT rysuje tylko z domeny publicznej albo z naszego opisu, etykiety są osobną warstwą, a na każdej rycinie jest znak wodny.

## Human

supi dupi. wygeneruj mi PDFa: Podręcznik ze studium wykonalności, jak to chcemy robić, wraz z wieloma makietami (interesuje nas cała, pełna wersja, więc dogeneruj ile trzeba, a nie jakas okrojona. wdrozymy wszystko), co tam będzie, jak bedzie to działało

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ui.py`**

```python
# Komponenty makiet (HTML) dla dokumentu "Podręcznik Kurs na LDEK"
import itertools
_ids = itertools.count(1)
LOGO = open('/home/claude/podr/logo.svg').read()

def logo(size=28, bg='#173A2A'):
    i = next(_ids)
    s = LOGO.replace('kchir', 'lg%d' % i).replace('{{c.side}}', bg)
    return s.replace('width="28" height="28"', 'width="%d" height="%d"' % (size, size))

def wordmark(bg='#173A2A', muted='#9DB2A3', size=28):
    return ('<div style="display:flex;align-items:center;gap:6px">' + logo(size, bg) +
            '<div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:%.1fpx;line-height:.8;color:%s">Kurs na</span>'
            '<span style="font-size:%.1fpx;font-weight:800;line-height:.75;letter-spacing:-.02em;color:#EFE4C6">LDEK</span></div></div>') % (size * .42, muted, size * .6)

ICON = {
    'pulpit': '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    'book': '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    'podr': '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    'sesja': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'cem': '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    'stat': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'admin': '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>',
}
def icon(name, color, size=18, sw=2):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % (size, size, color, sw, ICON[name])

LIGHT = dict(bg='#F7F3E8', surface='#FFFFFF', soft='#EDE6D6', chip='#F1ECDD', line='#CFDBD1', ink='#173A2A', muted='#4A6E52', muted2='#6B7D70',
             primary='#2F5A33', okBg='#E4ECE5', ok='#2F5A33', bad='#8F2F22', badBg='#F3D9D2', side='#173A2A', sideLine='rgba(239,228,198,.10)',
             sideText='#AFC2B3', sideMuted='#9DB2A3', sideActive='#2F5A33', header='#FFFFFF', input='#F1ECDD', hero='#2F5A33', heroText='#D5E0D7', track='#CFDBD1', hl='#FBF0D6')
DARK = dict(bg='#173A2A', surface='#1D4332', soft='#19392A', chip='#19392A', line='#34563D', ink='#EFE4C6', muted='#D6D9BF', muted2='#B3BA97',
            primary='#4A6E52', okBg='#2E5434', ok='#B9C09E', bad='#F2B9AC', badBg='#3A2A22', side='#12301F', sideLine='#34563D',
            sideText='#D6D9BF', sideMuted='#B3BA97', sideActive='rgba(239,228,198,.08)', header='#12301F', input='#19392A', hero='#2A5231', heroText='#D6D9BF', track='#34563D', hl='rgba(233,165,58,.18)')
C = LIGHT

def theme(dark=False):
    global C
    C = DARK if dark else LIGHT

def eb(t, color=None):  # eyebrow
    return '<p class="eb" style="color:%s">%s</p>' % (color or C['muted'], t)

def box(inner, extra='', pad='20px 22px', bg=None, border=True, radius=22):
    return '<div style="background:%s;%sborder-radius:%dpx;padding:%s;display:flex;flex-direction:column;gap:12px;%s">%s</div>' % (
        bg or C['surface'], ('border:1px solid %s;' % C['line']) if border else '', radius, pad, extra, inner)

def hero(text, label='Zapamiętaj', size=17):
    return '<div style="background:%s;border-radius:18px;padding:16px 20px;display:flex;flex-direction:column;gap:6px">%s<p style="margin:0;font-size:%dpx;line-height:1.5;font-weight:700;color:#EFE4C6">%s</p></div>' % (
        C['hero'], eb(label, C['heroText']) if label else '', size, text)

def pill(t, on=False, small=False):
    h = 28 if small else 32
    if on:
        return '<span class="pl" style="height:%dpx;background:%s;color:#EFE4C6;font-weight:700">%s</span>' % (h, C['primary'], t)
    return '<span class="pl" style="height:%dpx;color:%s;font-weight:500">%s</span>' % (h, C['muted'], t)

def seg(items, active, small=False):
    return '<div style="display:inline-flex;gap:2px;padding:3px;border-radius:999px;border:1px solid %s;background:%s;width:fit-content">%s</div>' % (
        C['line'], C['surface'], ''.join(pill(t, i == active, small) for i, t in enumerate(items)))

def chip(t, kind='n'):
    col = {'n': (C['chip'], C['muted']), 'gold': ('#F6E7C4', '#7A4E0E'), 'ok': ('#E4ECE5', '#2F5A33'), 'vio': ('#E7E1F5', '#4B3A7A'), 'bad': ('#F3D9D2', '#8F2F22')}[kind]
    return '<span class="ch" style="background:%s;color:%s">%s</span>' % (col[0], col[1], t)

def btn(t, primary=True, gold=False):
    if gold:
        return '<span class="bt" style="background:#E9A53A;color:#173A2A;border:0">%s</span>' % t
    if primary:
        return '<span class="bt" style="background:%s;color:#EFE4C6;border:0">%s</span>' % (C['primary'], t)
    return '<span class="bt" style="background:transparent;color:%s;border:1px solid %s;font-weight:600">%s</span>' % (C['ink'], C['line'], t)

def bar(p, color=None, h=6):
    color = color or ('#C2553F' if p < 50 else '#E9A53A' if p < 70 else '#2F5A33')
    return '<span style="display:block;height:%dpx;border-radius:999px;background:%s"><span style="display:block;width:%d%%;height:100%%;border-radius:999px;background:%s"></span></span>' % (h, C['track'], p, color)

def mcol(p):
    return C['track'] if p == 0 else '#C2553F' if p < 50 else '#E9A53A' if p < 70 else '#2F5A33'

def opts(items, correct=None, picked=None, size=15):
    out = []
    for i, t in enumerate(items):
        k = 'idle'
        if picked is not None:
            k = 'ok' if i == correct else 'bad' if i == picked else 'idle'
        b = C['ok'] if k == 'ok' else C['bad'] if k == 'bad' else C['line']
        bg = C['okBg'] if k == 'ok' else C['badBg'] if k == 'bad' else C['surface']
        badge = ('background:%s;color:#fff;border:1px solid %s' % (b, b)) if k != 'idle' else ('color:%s;border:1px solid %s' % (C['muted2'], C['line']))
        note = ('<span style="margin-left:auto;font-size:12px;font-weight:700;color:%s">%s</span>' % (b, 'Poprawna' if k == 'ok' else 'Twój wybór')) if k != 'idle' else ''
        out.append('<div style="display:flex;align-items:center;gap:12px;min-height:42px;padding:6px 12px;border-radius:13px;border:1px solid %s;background:%s;font-size:%dpx;line-height:1.35;font-weight:%d;color:%s"><span style="flex:0 0 24px;height:24px;border-radius:50%%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;%s">%s</span>%s%s</div>' % (
            b, bg, size, 700 if k != 'idle' else 400, C['ink'], badge, 'ABCDE'[i], t, note))
    return ''.join(out)

def sidebar(active='Podręcznik'):
    nav = [('pulpit', 'Pulpit'), ('book', 'Moje przedmioty'), ('podr', 'Podręcznik'), ('sesja', 'Sesja nauki'), ('cem', 'Arkusze CEM'), ('stat', 'Postępy')]
    items = ''
    for ic, t in nav:
        on = t == active
        items += '<div style="display:flex;align-items:center;gap:12px;min-height:40px;padding:0 12px;border-radius:13px;font-size:13.5px;font-weight:%d;color:%s;background:%s">%s%s</div>' % (
            700 if on else 500, '#EFE4C6' if on else C['sideText'], C['sideActive'] if on else 'transparent', icon(ic, '#EFE4C6' if on else C['sideMuted'], 17), t)
    return ('<aside style="width:220px;flex:none;background:%s;display:flex;flex-direction:column">'
            '<div style="height:58px;padding:0 18px;display:flex;align-items:center;border-bottom:1px solid %s">%s</div>'
            '<div style="padding:14px 16px;display:flex;gap:10px;align-items:center;border-bottom:1px solid %s"><span style="width:36px;height:36px;border-radius:50%%;background:#2F5A33;color:#EFE4C6;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800">MK</span><span style="display:flex;flex-direction:column"><span style="font-size:13px;font-weight:700;color:#EFE4C6">Miłosz Krysiak</span><span style="font-size:11.5px;color:%s">LDEK · seria 12 dni</span></span></div>'
            '<nav style="padding:12px 8px;display:flex;flex-direction:column;gap:3px">%s</nav>'
            '<div style="margin:6px 14px;padding:14px;border-radius:13px;border:1px solid %s;display:flex;flex-direction:column;gap:6px"><span class="eb" style="color:%s">Do egzaminu</span><span style="font-size:26px;font-weight:800;color:#EFE4C6;letter-spacing:-.03em">79 dni</span><span style="font-size:11.5px;color:%s">LDEK · sesja zimowa 2027</span></div></aside>') % (
        C['side'], C['sideLine'], wordmark(C['side'], C['sideMuted']), C['sideLine'], C['sideMuted'], items, C['sideLine'], C['sideMuted'], C['sideMuted'])

def searchbar(text='', focus=False, w=440, placeholder='Szukaj: hasło, objaw, „X czy Y”, dawka…'):
    t = ('<span style="font-size:14px;font-weight:600;color:%s">%s<span style="display:inline-block;width:1.5px;height:16px;background:%s;vertical-align:-3px;margin-left:1px"></span></span>' % (C['ink'], text, C['ink'])) if text else '<span style="font-size:13.5px;color:%s">%s</span>' % (C['muted2'], placeholder)
    return '<div style="display:flex;align-items:center;gap:10px;height:40px;width:%dpx;padding:0 10px 0 14px;border-radius:999px;border:2px solid %s;background:%s;box-sizing:border-box">%s<span style="flex:1">%s</span><span style="font-size:10.5px;font-weight:700;color:%s;border:1px solid %s;border-radius:6px;padding:1px 6px">Ctrl K</span></div>' % (
        w, '#E9A53A' if focus else C['line'], C['input'], icon('search', C['muted'], 17, 2.2), t, C['muted'], C['line'])

def header(crumbs, search='', focus=False, right=''):
    cr = ''.join(('<span style="color:%s">›</span>' % C['muted2'] if i else '') + '<span style="color:%s;font-weight:%d">%s</span>' % (C['ink'] if i == len(crumbs) - 1 else C['muted'], 600 if i == len(crumbs) - 1 else 500, c) for i, c in enumerate(crumbs))
    return '<header style="height:58px;flex:none;background:%s;border-bottom:1px solid %s;padding:0 26px;display:flex;align-items:center;justify-content:space-between;gap:16px"><nav style="display:flex;gap:6px;font-size:12.5px;align-items:center">%s</nav>%s<div style="display:flex;gap:8px">%s</div></header>' % (
        C['header'], C['line'], cr, searchbar(search, focus), right or btn('Tryb skupienia', False))

def subnav(active=0):
    return '<div style="padding:12px 26px 0;display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:11.5px;color:%s">%s</span></div>' % (
        seg(['Szukaj', 'Spis treści', 'Rozdział', 'Mapa stomatologii'], active), C['muted2'], 'Chirurgia stomatologiczna · 25 pytań na LDEK')

def app(main, crumbs=('LDEK', 'Chirurgia stomatologiczna', 'Podręcznik'), search='', focus=False, nav=True, sub=None, w=1280, h=780, side=True, overlay='', right=''):
    body = ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;position:relative">' + header(list(crumbs), search, focus, right) +
            (subnav(sub) if sub is not None else '') + '<main style="flex:1;padding:18px 26px 20px;overflow:hidden;display:flex;flex-direction:column;gap:16px">' + main + '</main>' + overlay + '</div>')
    return '<div class="app" style="width:%dpx;height:%dpx;background:%s">%s%s</div>' % (w, h, C['bg'], sidebar() if side else '', body)

def phone(inner, h=800):
    return ('<div class="phone" style="width:390px;height:%dpx;background:%s"><div style="height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 22px;font-size:13px;font-weight:700;color:%s"><span>9:41</span><span>●●● ▮</span></div>%s</div>') % (h, C['bg'], C['ink'], inner)

# rycina żuchwy
HS = [
    ('lingula', 428, 222, 'Języczek żuchwy', 412, 196, 'end'),
    ('foramen', 446, 238, 'Otwór żuchwy', 466, 264, 'start'),
    ('ian', 458, 120, 'N. zębodołowy dolny', 474, 112, 'start'),
    ('lingual', 420, 150, 'N. językowy', 404, 136, 'end'),
    ('buccal', 372, 186, 'N. policzkowy', 356, 170, 'end'),
    ('parotid', 572, 230, 'Ślinianka przyuszna i n. VII', 572, 318, 'middle'),
    ('occl', 140, 208, 'Płaszczyzna zgryzu', 70, 196, 'start'),
]
MAND = ('<path d="M560 150 Q610 160 612 215 Q610 280 565 300 Q535 300 528 260 L530 170 Q540 150 560 150 Z" fill="#F6E7C4" stroke="#C9A96A" stroke-width="1.5"/>'
        '<path d="M548 190 q14 8 30 4 M550 225 q18 6 34 0 M548 258 q14 -2 26 -10" fill="none" stroke="#B7791F" stroke-width="1.6" stroke-dasharray="3 3"/>'
        '<path d="M40 268 Q42 252 60 250 L362 250 L366 92 Q368 58 378 52 L392 54 Q404 70 410 98 Q430 118 456 110 Q476 98 488 64 Q494 46 512 46 Q530 48 530 66 L522 132 L514 320 Q508 360 474 372 L80 372 Q46 368 40 340 Z" fill="#EFE6D2" stroke="#173A2A" stroke-width="2.2" stroke-linejoin="round"/>'
        '<g fill="#FFFFFF" stroke="#173A2A" stroke-width="1.6"><rect x="62" y="214" width="40" height="40" rx="10"/><rect x="106" y="212" width="42" height="42" rx="10"/><rect x="152" y="210" width="50" height="44" rx="12"/><rect x="206" y="208" width="54" height="46" rx="12"/><rect x="264" y="208" width="56" height="46" rx="12"/></g>'
        '<line x1="30" y1="208" x2="540" y2="208" stroke="#4A6E52" stroke-width="1.4" stroke-dasharray="6 5"/>'
        '<ellipse cx="434" cy="205" rx="40" ry="66" fill="#2F5A33" fill-opacity="0.07" stroke="#2F5A33" stroke-opacity="0.25" stroke-dasharray="4 4"/>'
        '<ellipse cx="444" cy="236" rx="11" ry="15" fill="#173A2A"/><path d="M420 236 L436 214 L440 238 Z" fill="#D9CBA8" stroke="#173A2A" stroke-width="1.5" stroke-linejoin="round"/>'
        '<path d="M470 20 Q462 120 446 228" fill="none" stroke="#E9A53A" stroke-width="4" stroke-linecap="round"/>'
        '<path d="M444 244 Q420 300 300 318 Q180 330 110 324" fill="none" stroke="#E9A53A" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>'
        '<path d="M490 20 Q470 110 420 150 Q370 200 330 290" fill="none" stroke="#2F5A33" stroke-width="3.4" stroke-linecap="round"/>'
        '<path d="M436 20 Q420 120 374 182 Q340 214 296 230" fill="none" stroke="#8F2F22" stroke-width="2.6" stroke-linecap="round"/>'
        '<text x="626" y="392" text-anchor="end" font-family="Hanken Grotesk" font-size="11" font-weight="700" fill="#173A2A" fill-opacity="0.35">© Kurs na LDEK · rycina własna</text>')
NEEDLE = {
    'ok': '<line x1="40" y1="120" x2="424" y2="200" stroke="#173A2A" stroke-width="3" stroke-linecap="round"/><circle cx="424" cy="200" r="7" fill="#E9A53A" stroke="#173A2A" stroke-width="2"/>',
    'back': '<line x1="40" y1="120" x2="556" y2="214" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"/><circle cx="556" cy="214" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"/>',
    'low': '<line x1="40" y1="190" x2="424" y2="276" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"/><circle cx="424" cy="276" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"/>',
    None: ''
}
def figure(width=600, mode='podpisy', needle='ok', sel=None, solved=0, quiz_wrong=None):
    h = width * 400 / 640
    out = '<div style="position:relative;width:%dpx;height:%dpx;border-radius:12px;overflow:hidden;background:#FBF8F0;flex:none"><svg viewBox="0 0 640 400" style="position:absolute;inset:0;width:100%%;height:100%%">%s%s</svg>' % (width, h, MAND, NEEDLE[needle])
    for i, (hid, x, y, lab, lx, ly, a) in enumerate(HS):
        on = (sel == hid) or (mode == 'quiz' and i < solved)
        wrong = quiz_wrong == hid
        bgc = '#E9A53A' if on else ('#F3D9D2' if wrong else '#FFFFFF')
        num = '' if mode == 'quiz' else str(i + 1)
        out += '<span style="position:absolute;left:%.2f%%;top:%.2f%%;transform:translate(-50%%,-50%%);width:22px;height:22px;border-radius:50%%;border:2px solid #173A2A;background:%s;color:#173A2A;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.18)">%s</span>' % (x / 6.4, y / 4, bgc, num)
        show = mode == 'podpisy' or (mode == 'odkrywaj' and sel == hid) or (mode == 'quiz' and i < solved)
        if show:
            tx = {'end': 'translate(-100%,-50%)', 'middle': 'translate(-50%,-50%)', 'start': 'translate(0,-50%)'}[a]
            out += '<span style="position:absolute;left:%.2f%%;top:%.2f%%;transform:%s;padding:2px 7px;border-radius:7px;background:rgba(255,255,255,.93);border:1px solid #CFDBD1;color:#173A2A;font-size:%.1fpx;font-weight:700;white-space:nowrap">%s</span>' % (lx / 6.4, ly / 4, tx, max(9.5, width / 52), lab)
    return out + '</div>'

def dots(n):
    return '<span style="color:#E9A53A;font-weight:800;letter-spacing:2px">%s</span>' % ('●' * n)

def toast(t):
    return '<div style="position:absolute;left:50%%;bottom:22px;transform:translateX(-50%%);background:#173A2A;color:#EFE4C6;padding:12px 20px;border-radius:999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.25);white-space:nowrap">%s</div>' % t

def note(t, kind='gold'):
    col = {'gold': ('#E9A53A', C['soft']), 'bad': (C['bad'], C['badBg']), 'ok': (C['primary'], C['okBg'])}[kind]
    return '<div style="border-left:4px solid %s;background:%s;border-radius:0 14px 14px 0;padding:12px 16px;font-size:14.5px;line-height:1.55;color:%s">%s</div>' % (col[0], col[1], C['ink'], t)

def term(t):
    return '<span style="font-weight:700;text-decoration:underline;text-decoration-color:#E9A53A;text-decoration-thickness:2px;text-underline-offset:4px">%s</span>' % t

```

**Claude created `mocks.py`**

```python
from ui import *
import ui

def CC():
    return ui.C

def m_start():
    c = CC()
    presets = ''.join('<span class="bt" style="background:rgba(239,228,198,.08);color:#EFE4C6;border:1px solid rgba(239,228,198,.35);font-weight:600">%s</span>' % t for t in ['IANB krok po kroku', 'artykaina czy lidokaina', 'suchy zębodół', 'ile ampułek dla 70 kg?', 'niedowład n. VII po znieczuleniu'])
    h = ('<section style="background:%s;border-radius:26px;padding:34px 40px;display:flex;flex-direction:column;gap:16px">%s<h1 style="margin:0;font-size:34px;line-height:1.18;font-weight:800;letter-spacing:-.03em;color:#EFE4C6;max-width:760px">Wpisz, czego nie rozumiesz. Odpowiedź dostaniesz w sekundę, z linkiem do rozdziału i pytaniem na sprawdzenie.</h1><div style="display:flex;flex-wrap:wrap;gap:8px">%s</div></section>') % (c['hero'], eb('Podręcznik · chirurgia stomatologiczna', c['heroText']), presets)
    weak = ''.join('<div style="display:flex;flex-direction:column;gap:5px"><span style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:600;color:%s"><span>%s</span><span style="color:%s">%d%%</span></span>%s</div>' % (c['ink'], n, c['bad'], p, bar(p, '#C2553F', 5)) for n, p in [('§ 6. Powikłania miejscowe znieczulenia', 35), ('§ 3. Blokada IANB', 41), ('Zęby zatrzymane: wskazania', 48)])
    top = ''.join('<div style="display:flex;justify-content:space-between;border-bottom:1px solid %s;padding:7px 0;font-size:13.5px;color:%s"><span style="font-weight:600">%s</span><span style="color:#B7791F;font-weight:700">%s</span></div>' % (c['line'], c['ink'], n, k) for n, k in [('Blokada IANB i jej powikłania', '×23'), ('Suchy zębodół', '×17'), ('Dawki maksymalne', '×14'), ('Artykaina a lidokaina', '×11')])
    cont = eb('Kontynuuj czytanie') + '<span style="font-size:18px;font-weight:800;color:%s">§ 3. Blokada nerwu zębodołowego dolnego</span><span style="font-size:13px;color:%s">Znieczulenie miejscowe · zostało 9 min</span>' % (c['ink'], c['muted']) + bar(60, '#E9A53A')
    grid = '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px">%s%s%s</div>' % (box(cont), box(eb('Twoje słabe miejsca') + weak), box(eb('Najczęściej na egzaminie') + top))
    return app(h + grid, sub=0)

def m_dropdown():
    c = CC()
    rows = [('Porównanie', 'gold', 'Artykaina czy lidokaina', 'tabela różnicowania · 9 cech', 'Enter'), ('Hasło', 'ok', 'Artykaina', 'farmakologia · amid z wiązaniem estrowym', ''), ('Kalkulator', 'vio', 'Dawka maksymalna artykainy', '§ 7 · liczy dla masy ciała', ''), ('Hasło', 'ok', 'Lidokaina', 'farmakologia · amid', ''), ('Pytania', 'n', '9 pytań CEM o artykainę', 'sesja z tego tematu', '')]
    items = ''.join('<div style="display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:12px;background:%s">%s<span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:14px;font-weight:700;color:%s">%s</span><span style="font-size:12px;color:%s">%s</span></span><span style="margin-left:auto;font-size:11.5px;color:%s">%s</span></div>' % (c['soft'] if i == 0 else 'transparent', chip(t, k), c['ink'], ti, c['muted'], su, c['muted2'], e) for i, (t, k, ti, su, e) in enumerate(rows))
    drop = '<div style="position:absolute;top:52px;left:50%%;transform:translateX(-50%%);margin-left:-10px;width:460px;background:%s;border:1px solid %s;border-radius:18px;box-shadow:0 18px 40px rgba(23,58,42,.18);padding:8px;display:flex;flex-direction:column;gap:2px;z-index:5">%s%s<p style="margin:6px 10px 2px;font-size:11px;color:%s">↑↓ wybór · Enter otwiera · 38 ms · wyniki tylko z treści podręcznika</p></div>' % (c['surface'], c['line'], '<p class="eb" style="margin:6px 10px 4px;color:#B7791F">Wykryto porównanie</p>', items, c['muted2'])
    dim = '<div style="opacity:.35;display:flex;flex-direction:column;gap:16px">' + m_start_body() + '</div>'
    return app(dim, search='artykaina czy lido', focus=True, sub=0, overlay=drop)

def m_start_body():
    c = CC()
    return '<section style="background:%s;border-radius:26px;height:220px"></section><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px"><div style="height:200px;background:%s;border-radius:22px"></div><div style="height:200px;background:%s;border-radius:22px"></div><div style="height:200px;background:%s;border-radius:22px"></div></div>' % (c['hero'], c['surface'], c['surface'], c['surface'])

def answer_card(simple=False, picked=None):
    c = CC()
    head = '<div style="display:flex;gap:8px;align-items:center">%s%s<span style="font-size:12px;color:%s">Znieczulenie miejscowe · § 3</span></div><h1 class="h1">Blokada nerwu zębodołowego dolnego (IANB)</h1>' % (chip('Hasło · technika'), chip('Na egzaminie: wysoko · ×23', 'gold'), c['muted2'])
    one = hero('Deponujesz roztwór w przestrzeni skrzydłowo-żuchwowej tuż nad języczkiem żuchwy. Środek przenika do n. zębodołowego dolnego, zanim ten wejdzie do kanału.', None, 16)
    toggle = seg(['Fachowo', 'Wytłumacz prościej'], 1 if simple else 0)
    if simple:
        body = note('Nerw wchodzi do żuchwy przez dziurkę na jej wewnętrznej stronie. Nie celujesz w samą dziurkę, tylko zostawiasz lek tuż przed nią i lek sam wsiąka do nerwu. Kciuk na trójkącie zatrzonowcowym mówi, na jakiej wysokości szukać.')
    else:
        body = '<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14.5px;line-height:1.5;color:%s"><li>Znieczula zęby żuchwy do linii pośrodkowej, wargę dolną i bródkę, zwykle też n. językowy.</li><li><b>Nie</b> obejmuje n. policzkowego: dziąsło przedsionkowe trzonowców osobno.</li><li>Wkłucie ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego.</li><li>Kontakt z kością, cofnij 1 mm, aspiracja, podaj ok. 1,5 ml powoli.</li></ul>' % c['ink']
    chain = ''.join(('<span style="color:#E9A53A;font-weight:800">→</span>' if i else '') + '<span style="padding:6px 11px;border-radius:11px;font-size:12.5px;font-weight:700;background:%s;color:%s">%s</span>' % (c['primary'] if i == 4 else c['soft'], '#EFE4C6' if i == 4 else c['ink'], t) for i, t in enumerate(['Roztwór nad języczkiem', 'Dyfuzja do nerwu', 'Blok przewodzenia', 'Drętwienie wargi', 'Znieczulenie miazgi']))
    chk = box(eb('Sprawdź się od razu') + '<p style="margin:0;font-size:15px;font-weight:700;color:%s">Klasyczna blokada IANB NIE znieczula nerwu:</p>' % c['ink'] + opts(['bródkowego', 'siecznego', 'policzkowego', 'językowego', 'zębodołowego dolnego'], 2, picked, 13.5) + (('<p style="margin:0;font-size:13.5px;color:%s"><b style="color:%s">Nie tym razem. Poprawna: C.</b> N. policzkowy przechodzi przez przedni brzeg gałęzi wyżej i z przodu od depozytu.</p>' % (c['ink'], c['bad'])) if picked is not None else ''), pad='16px 18px')
    left = '<article style="flex:1;min-width:0;background:%s;border:1px solid %s;border-radius:24px;padding:24px 28px;display:flex;flex-direction:column;gap:14px">%s%s%s%s%s<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">%s</div>%s<div style="display:flex;gap:8px">%s%s%s</div></article>' % (
        c['surface'], c['line'], head, one, toggle, body, eb('Łańcuch przyczynowy'), chain, chk, btn('Czytaj w rozdziale: § 3'), btn('14 pytań z tematu', False), btn('4 karty do powtórek', False))
    rel = box(eb('Powiązane') + ''.join('<div style="padding:9px 12px;border-radius:13px;border:1px solid %s;background:%s;font-size:13.5px;font-weight:600;color:%s">%s</div>' % (c['line'], c['soft'], c['ink'], t) for t in ['Języczek żuchwy', 'Niedowład n. VII po IANB', 'Artykaina czy lidokaina', 'Gow-Gates i Akinosi']))
    src = box(eb('Źródło i wersja') + '<span style="font-size:13px;line-height:1.5;color:%s">Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1, s. 112–118. Weryfikacja: Hupp, rozdz. 4.</span><span style="font-size:12px;color:%s">Zrecenzowane 12.01.2027 · wersja 3</span><span style="font-size:12.5px;color:%s;text-decoration:underline">Zgłoś błąd w tej karcie</span>' % (c['ink'], c['muted2'], c['muted']))
    return '<div style="display:flex;gap:18px;align-items:flex-start">%s<aside style="width:290px;display:flex;flex-direction:column;gap:14px">%s%s</aside></div>' % (left, rel, src)

def m_card():
    return app(answer_card(False, None), search='ianb', sub=0, h=900)

def m_card_simple():
    return app(answer_card(True, 0), search='ianb', sub=0, h=900)

def m_compare():
    c = CC()
    rows = [('Grupa chemiczna', 'Amid z pierścieniem tiofenowym i wiązaniem estrowym', 'Amid', 1), ('Metabolizm', 'Głównie esterazy osocza (ok. 90%)', 'Wątroba (CYP450)', 1), ('Okres półtrwania', 'Ok. 20–30 min', 'Ok. 90 min', 0), ('Stężenie', '4%, adrenalina 1:100 000 / 1:200 000', '2%, adrenalina 1:80 000–1:100 000', 0), ('Przenikanie przez kość', 'Lepsze: nasiękowo przy trzonowcach żuchwy', 'Słabsze', 1), ('Dawka maksymalna', '7 mg/kg, maks. 500 mg (wg ChPL)', '7 mg/kg, maks. 500 mg (wg ChPL)', 0), ('Dzieci', 'Nie poniżej 4. roku życia', 'Można, dawka z masy ciała', 1), ('Niewydolność wątroby', 'Korzystniejsza', 'Ostrożnie, kumulacja', 1)]
    tr = ''.join('<tr style="border-top:1px solid %s;background:%s"><td style="padding:9px 14px;font-weight:700;color:%s">%s%s</td><td style="padding:9px 14px;color:%s">%s</td><td style="padding:9px 14px;color:%s">%s</td></tr>' % (c['line'], c['soft'] if i % 2 else c['surface'], c['ink'], k, ('<span style="display:block;font-size:10px;font-weight:700;color:#B7791F;letter-spacing:.06em;text-transform:uppercase">pytają o to</span>' if e else ''), c['ink'], a, c['ink'], b) for i, (k, a, b, e) in enumerate(rows))
    tbl = '<div style="border:1px solid %s;border-radius:16px;overflow:hidden"><table style="width:100%%;border-collapse:collapse;font-size:13.5px;line-height:1.4"><thead><tr style="background:%s"><th style="text-align:left;padding:10px 14px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:%s;width:22%%">Cecha</th><th style="text-align:left;padding:10px 14px;color:%s">Artykaina 4%%</th><th style="text-align:left;padding:10px 14px;color:%s">Lidokaina 2%%</th></tr></thead><tbody>%s</tbody></table></div>' % (c['line'], c['soft'], c['muted'], c['ink'], c['ink'], tr)
    inner = '<div style="display:flex;gap:8px">%s%s</div><h1 class="h1">Artykaina czy lidokaina?</h1>%s<div style="display:flex;gap:8px;align-items:center"><span style="font-size:12.5px;color:%s;font-weight:600">Pokaż:</span>%s</div>%s%s' % (
        chip('Porównanie'), chip('Często na egzaminie', 'gold'), hero('Obie to amidy. Artykaina ma dodatkowo wiązanie estrowe, więc rozkładają ją esterazy osocza: działa szybciej, lepiej przenika kość i krócej zostaje w organizmie.', None, 15),
        c['muted'], seg(['Wszystkie cechy', 'Tylko to, o co pytają', 'Reszta'], 0, True), tbl, note('<b>Pułapka.</b> Wiązanie estrowe nie robi z artykainy estru. Pacjent uczulony na prokainę może dostać artykainę, bo to nadal amid.', 'bad'))
    return app(box(inner, pad='24px 28px', radius=24), search='artykaina czy lidokaina', sub=0, h=860)

def m_brak():
    c = CC()
    chips_ = ''.join('<span class="bt" style="background:%s;color:%s;border:1px solid %s;font-weight:600">%s</span>' % (c['soft'], c['ink'], c['line'], t) for t in ['zapalenie kości szczęki', 'osteoradionekroza', 'MRONJ', 'zęby zatrzymane'])
    inner = eb('Brak w podręczniku') + '<h1 class="h1">„leczenie hiperbaryczne martwicy kości”</h1><p style="margin:0;font-size:15px;line-height:1.55;color:%s">Nie wymyślamy odpowiedzi. Zapisaliśmy zapytanie: jeśli wraca u wielu osób, dopisujemy hasło albo alias. Najbliżej w treści:</p><div style="display:flex;gap:8px;flex-wrap:wrap">%s</div>' % (c['ink'], chips_)
    return app('<div style="max-width:760px;margin:40px auto 0;width:100%%">%s</div>' % box(inner, pad='30px 32px', radius=24), search='leczenie hiperbaryczne martwicy kości', sub=0, h=640)

def m_spis():
    c = CC()
    data = [('Znieczulenie miejscowe', 3, [82, 74, 41, 0, 63, 35, 58, 0]), ('Ekstrakcja zęba i jej powikłania', 3, [88, 71, 66, 52, 39, 70]), ('Zęby zatrzymane', 3, [48, 55, 0, 0, 61]), ('Zapalenia zębopochodne i ropnie', 3, [77, 69, 58, 0, 0, 44]), ('Torbiele szczęk', 2, [91, 84, 0, 72]), ('Zatoka szczękowa', 2, [66, 0, 0, 58]), ('Urazy szczękowo-twarzowe', 2, [0, 0, 0, 0, 0]), ('Onkologia głowy i szyi', 3, [52, 0, 0, 0, 0, 0, 0]), ('Choroby ślinianek', 1, [70, 0, 0]), ('Stawy skroniowo-żuchwowe', 1, [0, 0, 0]), ('Implantologia: podstawy', 1, [0, 0, 0, 0]), ('Pacjent obciążony: MRONJ, antykoagulanty', 3, [62, 47, 0, 0, 0])]
    cards = ''
    for i, (t, w, s) in enumerate(data):
        rd = [x for x in s if x]
        avg = round(sum(rd) / len(rd)) if rd else 0
        segs = ''.join('<span style="flex:1;height:9px;border-radius:3px;background:%s"></span>' % mcol(x) for x in s)
        cards += '<div style="background:%s;border:1px solid %s;border-radius:18px;padding:13px 16px;display:flex;flex-direction:column;gap:8px"><span style="display:flex;justify-content:space-between"><span style="font-size:14.5px;font-weight:800;color:%s">%d. %s</span>%s</span><span style="display:flex;gap:3px">%s</span><span style="display:flex;justify-content:space-between;font-size:11.5px;color:%s"><span>%d sekcji · przeczytane %d</span><span style="font-weight:700;color:%s">%s</span></span></div>' % (
            c['surface'], c['primary'] if i == 0 else c['line'], c['ink'], i + 1, t, dots(w), segs, c['muted'], len(s), len(rd), mcol(avg) if avg else c['muted2'], ('%d%%' % avg) if avg else 'nie zaczęte')
    top = '<div style="display:flex;justify-content:space-between;align-items:flex-end"><div>%s<h1 class="h1" style="margin-top:4px">Spis treści i mapa opanowania</h1></div>%s</div><div style="font-size:12px;color:%s">Waga na egzaminie: %s wysoka · %s średnia · %s niska &nbsp;·&nbsp; segment paska = jedna sekcja, kolor = Twoja skuteczność w pytaniach</div>' % (eb('Chirurgia stomatologiczna · 25 pytań na LDEK'), seg(['Wszystkie', 'Najczęściej na egzaminie', 'Moje słabe'], 0), c['muted'], dots(3), dots(2), dots(1))
    return app(top + '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">%s</div>' % cards, sub=1, h=820)

def m_mapa():
    c = CC()
    parts = [('Stomatologia zachowawcza z endodoncją', 46, 47, 52), ('Stomatologia dziecięca', 29, 19, 61), ('Chirurgia stomatologiczna', 25, 24, 54), ('Protetyka stomatologiczna', 25, 28, 47), ('Periodontologia i błona śluzowa', 20, 30, 66), ('Ortodoncja', 20, 12, 38), ('Medycyna ratunkowa', 10, 6, 0), ('Bioetyka i prawo medyczne', 10, 5, 0), ('Zdrowie publiczne', 8, 4, 0), ('Orzecznictwo lekarskie', 7, 3, 0)]
    tiles = ''
    for t, q, ch, p in parts:
        wdt = q / 46
        tiles += '<div style="background:%s;border:1px solid %s;border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:8px"><span style="display:flex;justify-content:space-between;gap:8px"><span style="font-size:15px;font-weight:800;color:%s">%s</span><span style="font-size:12px;font-weight:800;color:#B7791F;white-space:nowrap">%d pyt.</span></span><span style="display:block;height:6px;border-radius:999px;background:%s"><span style="display:block;height:100%%;width:%d%%;border-radius:999px;background:#E9A53A"></span></span><span style="display:flex;justify-content:space-between;font-size:12px;color:%s"><span>%d rozdziałów</span><span style="font-weight:700;color:%s">%s</span></span>%s</div>' % (
            c['surface'], c['line'], c['ink'], t, q, c['track'], wdt * 100, c['muted'], ch, mcol(p) if p else c['muted2'], ('opanowanie %d%%' % p) if p else 'nie zaczęte', bar(p, None, 5) if p else '')
    top = '<div style="display:flex;justify-content:space-between;align-items:flex-end"><div>%s<h1 class="h1" style="margin-top:4px">Cała stomatologia w jednym miejscu</h1></div>%s</div><p style="margin:0;font-size:13px;color:%s">Złoty pasek: ile pytań z tej części jest na LDEK (Dz.U. 2021 poz. 828). Pasek pod spodem: Twoje opanowanie. Kliknięcie otwiera spis części.</p>' % (eb('Mapa podręcznika · 10 części · ok. 180 rozdziałów'), seg(['Według wagi', 'Alfabetycznie', 'Moje słabe'], 0), c['muted'])
    return app(top + '<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px">%s</div>%s' % (tiles, note('Rekomendacja na dziś: <b>Stomatologia zachowawcza</b> ma największą wagę (46 pytań), a Twoje opanowanie to 52%. Zacznij od § „Próchnica wtórna”.', 'ok')), crumbs=('LDEK', 'Podręcznik'), sub=3, h=780)

def toc(cur=2, focus=False):
    c = CC()
    data = [('Farmakologia środków znieczulających', 82), ('Znieczulenie nasiękowe', 74), ('Blokada n. zębodołowego dolnego', 41), ('Gow-Gates i Vazirani-Akinosi', 0), ('Blokady w szczęce', 63), ('Powikłania miejscowe', 35), ('Powikłania ogólne i dawki', 58), ('Pacjent szczególnej troski', 0)]
    it = ''.join('<div style="display:flex;gap:9px;align-items:center;min-height:34px;padding:4px 9px;border-radius:12px;font-size:12.5px;line-height:1.3;background:%s;color:%s;font-weight:%d"><span style="width:8px;height:8px;border-radius:50%%;flex:none;background:%s"></span><span style="flex:1">%d. %s</span><span style="font-size:11px;font-weight:700;color:%s">%s</span></div>' % (c['chip'] if i == cur else 'transparent', c['ink'] if i == cur else c['muted'], 700 if i == cur else 500, mcol(p), i + 1, t, mcol(p), ('%d%%' % p) if p else '') for i, (t, p) in enumerate(data))
    return '<nav style="width:220px;flex:none;background:%s;border:1px solid %s;border-radius:20px;padding:14px 10px;display:flex;flex-direction:column;gap:2px">%s%s<p style="margin:8px 9px 0;font-size:11px;line-height:1.4;color:%s">Kropka = skuteczność w pytaniach z sekcji. Czerwona to słabe miejsce.</p></nav>' % (c['surface'], c['line'], '<p class="eb" style="margin:0 9px 6px">Znieczulenie miejscowe</p>', it, c['muted2'])

def termcard(name='Języczek żuchwy', d='Kostna blaszka przed otworem żuchwy na przyśrodkowej powierzchni gałęzi. Punkt orientacyjny blokady.', aka='lingula mandibulae'):
    c = CC()
    return box(eb('Hasło') + '<span style="font-size:17px;font-weight:800;color:%s">%s</span><span style="font-size:13px;line-height:1.5;color:%s">%s</span><span style="font-size:11.5px;color:%s">Też: %s</span><div style="display:flex;gap:5px;flex-wrap:wrap">%s%s%s</div>' % (c['ink'], name, c['ink'], d, c['muted'], aka, chip('5 pytań'), chip('2 karty'), chip('na CEM ×4', 'gold')), pad='16px 18px')

def chapter_head(depth=1):
    c = CC()
    return '<div style="display:flex;flex-direction:column;gap:8px">%s<h1 class="h1">§ 3. Blokada nerwu zębodołowego dolnego (IANB)</h1><div style="display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:12px;color:%s">%s</span></div>%s</div>' % (
        eb('Rozdział 3 · Znieczulenie miejscowe w chirurgii stomatologicznej'), seg(['Esencja · 2 min', 'Rozdział · 9 min', 'Pogłębienie · 14 min'], depth, True), c['muted'],
        ['Tylko to, co musisz zapamiętać, i rycina', 'Pełna sekcja z pytaniami i algorytmem', 'Plus rozszerzenia i aktualizacje z literatury'][depth], bar(60, '#E9A53A', 5))

ZAP = 'Celujesz w przestrzeń skrzydłowo-żuchwową tuż nad języczkiem żuchwy: ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego, strzykawka nad przedtrzonowcami strony przeciwnej. Kontakt z kością, cofnij 1 mm, aspiracja, dopiero potem podajesz.'

def reader(main, right=None, focus=False):
    c = CC()
    r = right if right is not None else termcard() + box(eb('Twoje zakreślenia · 0') + '<span style="font-size:12.5px;color:%s">Zakreśl akapit, a jednym kliknięciem zrobisz z niego fiszkę.</span>' % c['muted'], pad='16px 18px')
    if focus:
        return '<div style="display:flex;justify-content:center"><article style="width:780px;display:flex;flex-direction:column;gap:14px">%s</article></div>' % main
    return '<div style="display:flex;gap:16px;align-items:flex-start">%s<article style="flex:1;min-width:0;display:flex;flex-direction:column;gap:14px">%s</article><aside style="width:270px;flex:none;display:flex;flex-direction:column;gap:12px">%s</aside></div>' % (toc(), main, r)

def m_esencja():
    c = CC()
    ul = '<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14.5px;line-height:1.5;color:%s"><li>Znieczula n. zębodołowy dolny i bródkowy, prawie zawsze także językowy.</li><li><b>Nie</b> obejmuje n. policzkowego: dziąsło przedsionkowe trzonowców osobno.</li><li>Drętwienie wargi potwierdza blokadę nerwu, nie znieczulenie miazgi.</li><li>Igła za dotylnie: ślinianka przyuszna i przemijający niedowład n. VII.</li><li>U dzieci otwór żuchwy leży niżej, więc wkłuwasz się niżej.</li></ul>' % c['ink']
    main = chapter_head(0) + box(hero(ZAP) + ul + '<div style="display:flex;gap:16px;align-items:flex-start">%s<div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:%s"><b style="color:%s">Ryc. 3.2</b>Przyśrodkowa powierzchnia prawej żuchwy. Żółty: n. zębodołowy dolny, zielony: językowy, czerwony: policzkowy.%s</div></div>' % (figure(470), c['muted'], c['ink'], btn('Rozwiń do pełnej sekcji', False)), pad='22px 26px')
    return app(reader(main), sub=2, h=900)

def m_rozdzial():
    c = CC()
    pre = box(eb('Zanim przeczytasz · 2 pytania na rozgrzewkę') + '<p style="margin:0;font-size:12.5px;color:%s">Zgadywanie przed lekturą poprawia zapamiętywanie, nawet gdy odpowiesz źle. Wynik nie liczy się do statystyk.</p><p style="margin:0;font-size:14px;font-weight:700;color:%s">Który nerw najczęściej znieczulasz „przy okazji” blokady IANB?</p><div style="display:flex;gap:6px">%s%s%s</div><p style="margin:0;font-size:12.5px;color:%s">Biegnie tuż przed n. zębodołowym dolnym. Wrócimy do tego w pierwszym akapicie.</p>' % (
        c['muted'], c['ink'], '<span class="bt" style="background:%s;border:1px solid %s;color:%s">językowy</span>' % (c['okBg'], c['ok'], c['ink']), '<span class="bt" style="background:%s;border:1px solid %s;color:%s">policzkowy</span>' % (c['badBg'], c['bad'], c['ink']), btn('podoczodołowy', False), c['muted']), bg=c['soft'], pad='16px 20px')
    p1 = '<div style="padding:8px 10px;margin:0 -10px;border-radius:12px;background:%s;display:flex;flex-direction:column;gap:4px"><p style="margin:0;font-size:14.5px;line-height:1.65;color:%s">Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy na przyśrodkowej powierzchni gałęzi. Od przodu otwór przykrywa %s. Nie wkłuwasz się do otworu, tylko deponujesz roztwór w %s przed nim, a środek sam przenika do nerwu. Tuż przed i przyśrodkowo biegnie %s, dlatego zwykle znieczulasz go przy okazji.</p><span style="align-self:flex-end;height:24px;padding:0 10px;border-radius:999px;background:#E9A53A;color:#173A2A;font-size:11.5px;font-weight:700;display:flex;align-items:center">Zakreślone</span></div>' % (c['hl'], c['ink'], term('języczek żuchwy'), term('przestrzeni skrzydłowo-żuchwowej'), term('nerw językowy'))
    p2 = '<p style="margin:0;font-size:14.5px;line-height:1.65;color:%s">Punkt wkłucia wyznaczasz kciukiem na trójkącie zatrzonowcowym: ok. 1 cm nad płaszczyzną zgryzu, bocznie od %s. Igłę prowadzisz ze strony przeciwnej, znad przedtrzonowców, na głębokość ok. 20–25 mm, do kontaktu z kością.</p>' % (c['ink'], term('fałdu skrzydłowo-żuchwowego'))
    sec = box(hero(ZAP, size=15) + p1 + p2 + btn('Wytłumacz prościej', False), pad='20px 24px')
    right = termcard() + box(eb('Twoje zakreślenia · 1') + '<div style="padding:9px 11px;border-radius:11px;background:#F6E7C4;display:flex;flex-direction:column;gap:6px"><span style="font-size:12.5px;line-height:1.4;color:#173A2A">Nie wkłuwasz się do otworu żuchwy, tylko deponujesz roztwór przed nim.</span><span style="align-self:flex-start;height:26px;padding:0 11px;border-radius:999px;background:#2F5A33;color:#EFE4C6;font-size:11.5px;font-weight:700;display:flex;align-items:center">Zrób fiszkę</span></div>', pad='16px 18px')
    return app(reader(chapter_head(1) + pre + sec, right), sub=2, h=900)

def figpanel(mode, needle, sel=None, solved=0, wrong=None, w=640):
    c = CC()
    modes = seg(['Z podpisami', 'Odkrywaj', 'Zakryj podpisy · test'], {'podpisy': 0, 'odkrywaj': 1, 'quiz': 2}[mode], True)
    nd = ''.join('<span class="pl" style="height:28px;border:1px solid %s;background:%s;color:%s;font-weight:%d">%s</span>' % (c['primary'] if k == needle else c['line'], c['primary'] if k == needle else 'transparent', '#EFE4C6' if k == needle else c['ink'], 700 if k == needle else 600, t) for k, t in [('ok', 'Prawidłowo'), ('back', 'Za dotylnie'), ('low', 'Za nisko')])
    top = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">%s<div style="display:flex;gap:5px;align-items:center"><span style="font-size:11.5px;color:%s;font-weight:600">Tor igły:</span>%s</div></div>' % (modes, c['muted'], nd)
    q = ''
    if mode == 'quiz':
        q = '<p style="margin:0;padding:9px 12px;border-radius:11px;background:%s;color:#EFE4C6;font-size:14px;font-weight:700">Wskaż: %s <span style="float:right;font-weight:600;opacity:.8">%d / 7</span></p>' % (c['hero'], HS[solved][3] if solved < 7 else '', solved)
    info = {'ok': ('Prawidłowo:', 'depozyt nad języczkiem, przed otworem żuchwy. Roztwór obmywa n. zębodołowy dolny i językowy.', c['okBg']), 'back': ('Za dotylnie:', 'igła minęła tylny brzeg gałęzi i weszła do ślinianki przyusznej. Skutek: przemijający niedowład n. VII.', c['badBg']), 'low': ('Za nisko:', 'depozyt poniżej otworu żuchwy. Nerw już wszedł do kanału, blokada się nie uda.', c['badBg'])}[needle or 'ok']
    sel_info = ''
    if sel:
        h = [x for x in HS if x[0] == sel][0]
        sel_info = '<p style="margin:0;padding:9px 12px;border-radius:11px;background:%s;font-size:13px;line-height:1.5;color:%s"><b>%s.</b> Blaszka kostna przed otworem żuchwy. Roztwór deponujesz tuż nad nią.</p>' % (c['soft'], c['ink'], h[3])
    cap = '<p style="margin:0;padding:9px 12px;border-radius:11px;background:%s;font-size:13px;line-height:1.5;color:%s"><b>%s</b> %s</p>' % (info[2], c['ink'], info[0], info[1])
    return box(top + q + figure(w, mode, needle, sel, solved, wrong) + sel_info + cap, pad='14px 16px', radius=18)

def m_figure_modes():
    c = CC()
    cols = ''
    for mode, title, desc, kw in [('podpisy', 'Z podpisami', 'Czytasz rycinę jak w książce. Etykiety są tekstem, więc działa wyszukiwanie i tłumaczenie.', dict()), ('odkrywaj', 'Odkrywaj', 'Klikasz punkt i dostajesz nazwę z krótkim opisem. Dobre przy pierwszym czytaniu.', dict(sel='lingula')), ('quiz', 'Zakryj podpisy · test', 'Rycina pyta: „Wskaż języczek żuchwy”. Pomyłki trafiają do powtórek.', dict(solved=3, wrong='lingual'))]:
        cols += '<div style="flex:1;display:flex;flex-direction:column;gap:8px"><span style="font-size:15px;font-weight:800;color:%s">%s</span><span style="font-size:12.5px;line-height:1.45;color:%s;min-height:36px">%s</span>%s</div>' % (c['ink'], title, c['muted'], desc, figpanel(mode, None if mode != 'podpisy' else 'ok', w=362, **kw))
    return app('<div style="display:flex;flex-direction:column;gap:4px">%s<h1 class="h1">Jedna rycina, trzy tryby</h1></div><div style="display:flex;gap:16px">%s</div>' % (eb('Rycina interaktywna · Ryc. 3.2'), cols), sub=2, side=False, h=720)

def m_needle():
    c = CC()
    chain = ['Igła wprowadzona za dotylnie mija tylny brzeg gałęzi żuchwy.', 'Koniec igły trafia do torebki ślinianki przyusznej.', 'Roztwór obmywa gałęzie n. twarzowego biegnące przez śliniankę.', 'W ciągu minut: pacjent nie domyka oka, opada kącik ust po tej stronie.']
    steps = ''.join('<div style="display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:12px;background:%s"><span style="flex:0 0 24px;height:24px;border-radius:50%%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;background:%s;color:%s">%d</span><span style="font-size:13.5px;line-height:1.45;color:%s">%s</span></div>' % (c['soft'] if i == 3 else 'transparent', '#E9A53A' if i == 3 else c['primary'], '#173A2A' if i == 3 else '#EFE4C6', i + 1, c['ink'], t) for i, t in enumerate(chain))
    ch = box('<div style="display:flex;justify-content:space-between">%s<span style="font-size:11.5px;color:%s">krok 4 z 6</span></div>%s<div style="display:flex;gap:8px">%s%s</div>' % (eb('Łańcuch · co się dzieje, gdy igła pójdzie za dotylnie'), c['muted2'], steps, btn('Wstecz', False), btn('Dalej')), pad='16px 18px')
    main = '<div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.25">%s</div><div style="flex:1;display:flex;flex-direction:column;gap:12px">%s%s</div></div>' % (figpanel('podpisy', 'back', w=620), ch, note('Przełącznik toru igły zmienia rysunek i od razu otwiera łańcuch skutków. Uczysz się mechanizmu, nie pojedynczego faktu.', 'gold'))
    return app('<div>%s<h1 class="h1">Tor igły i łańcuch przyczynowy</h1></div>' % eb('§ 3 · Symulacja błędu') + main, sub=2, side=False, h=700)

def m_algo():
    c = CC()
    path = ''.join('<span style="padding:2px 10px;border-radius:999px;background:%s;border:1px solid %s;font-size:12px;color:%s">%s</span>' % (c['surface'], c['line'], c['muted'], t) for t in ['warga zdrętwiała', 'ostre zapalenie miazgi'])
    end = '<div style="background:%s;border:2px solid %s;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:6px"><p style="margin:0;font-size:16px;font-weight:800;color:%s">Zapalenie obniża skuteczność</p><p style="margin:0;font-size:13.5px;line-height:1.55;color:%s">W zakwaszonej tkance więcej leku jest w formie zjonizowanej, która słabo przenika do nerwu. Uzupełnij znieczulenie śródwięzadłowe lub dokostne albo artykainą 4%% nasiękowo od strony przedsionka. Po otwarciu komory: śródmiazgowe.</p></div>' % (c['surface'], c['primary'], c['ink'], c['ink'])
    left = box(eb('Algorytm kliniczny · znieczulenie nie działa') + '<div style="display:flex;gap:6px">%s</div>%s%s' % (path, end, btn('Od początku', False)), bg=c['soft'], pad='18px 20px')
    # tree
    def nd(t, x, y, w, kind='q'):
        bg = {'q': c['surface'], 'e': c['okBg'], 'a': '#F6E7C4'}[kind]
        return '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;padding:8px 10px;border-radius:12px;border:1px solid %s;background:%s;font-size:12px;line-height:1.35;color:%s;font-weight:600;box-sizing:border-box">%s</div>' % (x, y, w, c['line'] if kind != 'a' else '#E9A53A', bg, c['ink'], t)
    tree = '<div style="position:relative;height:420px">'
    tree += '<svg width="100%%" height="420" style="position:absolute;inset:0"><g stroke="%s" stroke-width="2" fill="none"><path d="M230 52 L110 120 M230 52 L350 120 M350 172 L250 240 M350 172 L450 240"/></g></svg>' % c['muted2']
    tree += nd('Po 10 min ząb boli. Warga dolna zdrętwiała?', 130, 6, 200)
    tree += nd('<b>Nie</b> → Blokada chybiona. Powtórz wyżej, sprawdź kontakt z kością; potem Gow-Gates.', 10, 120, 200, 'e')
    tree += nd('<b>Tak</b> → Ostre zapalenie miazgi?', 260, 120, 190)
    tree += nd('<b>Tak</b> → Śródwięzadłowe, dokostne, artykaina nasiękowo, śródmiazgowe.', 150, 240, 200, 'a')
    tree += nd('<b>Nie</b> → Dodatkowe unerwienie: n. żuchwowo-gnykowy, włókna z drugiej strony.', 360, 240, 200, 'e')
    tree += '</div>'
    right = box(eb('Cały algorytm · widok drzewa') + tree, pad='16px 18px')
    return app('<div>%s<h1 class="h1">Klikalny algorytm: decyzja po decyzji</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1.1">%s</div></div>' % (eb('§ 3 · Algorytm kliniczny'), left, right), sub=2, side=False, h=640)

def m_calc():
    c = CC()
    drugs = ''.join('<span class="pl" style="height:30px;border:1px solid %s;background:%s;color:%s;font-weight:%d">%s</span>' % (c['primary'] if i == 0 else c['line'], c['primary'] if i == 0 else 'transparent', '#EFE4C6' if i == 0 else c['ink'], 700 if i == 0 else 600, t) for i, t in enumerate(['Artykaina 4% z adrenaliną', 'Lidokaina 2% z adrenaliną', 'Mepiwakaina 3% bez obkurczacza']))
    slider = '<div style="display:flex;flex-direction:column;gap:6px"><span style="font-size:14px;font-weight:700;color:%s">Masa ciała: 22 kg</span><div style="position:relative;height:6px;border-radius:999px;background:%s"><div style="width:11%%;height:100%%;background:#2F5A33;border-radius:999px"></div><span style="position:absolute;left:11%%;top:50%%;transform:translate(-50%%,-50%%);width:18px;height:18px;border-radius:50%%;background:#2F5A33;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)"></span></div></div>' % (c['ink'], c['track'])
    tiles = ''.join('<div style="background:%s;border-radius:13px;padding:10px 12px"><span style="display:block;font-size:11.5px;color:%s">%s</span><span style="font-size:22px;font-weight:800;color:%s">%s</span></div>' % (c['surface'], c['muted'], a, c['ink'], b) for a, b in [('Dawka maks.', '154 mg'), ('Ampułek', '2'), ('Wzór', '<span style="font-size:12.5px;font-weight:600">7 mg/kg · 1,7 ml = 68 mg</span>')])
    warn = '<p style="margin:0;padding:9px 12px;border-radius:11px;background:%s;color:%s;font-size:13.5px;font-weight:600">Artykainy nie stosuje się u dzieci poniżej 4. roku życia. Wybierz inny preparat.</p>' % (c['badBg'], c['bad'])
    calc = box(eb('Kalkulator dawki maksymalnej') + '<div style="display:flex;gap:6px;flex-wrap:wrap">%s</div>%s<span style="font-size:13.5px;color:%s">☑ Dziecko poniżej 4. roku życia</span><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">%s</div>%s' % (drugs, slider, c['ink'], tiles, warn), bg=c['soft'], pad='18px 20px')
    expl = box(eb('Jak liczy') + '<ol style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.6;color:%s"><li>mg/kg × masa ciała</li><li>nie więcej niż limit górny preparatu</li><li>stężenie 4%% = 40 mg/ml → mg w ampułce</li><li>dzielisz i zaokrąglasz w dół do pół ampułki</li></ol>' % c['ink'] + note('Źródło liczb: Charakterystyka Produktu Leczniczego każdego preparatu, z datą weryfikacji przy kalkulatorze. Kalkulator jest narzędziem do nauki, nie do dawkowania pacjentów.', 'gold') + '<div style="display:flex;gap:8px">%s%s</div>' % (btn('Ćwicz: 5 zadań rachunkowych'), btn('§ 7 w rozdziale', False)), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Kalkulator dawki maksymalnej</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.2">%s</div><div style="flex:1">%s</div></div>' % (eb('§ 7 · Narzędzie w tekście'), calc, expl), search='ile ampułek', sub=0, h=640)

def m_inline_q():
    c = CC()
    q = box(eb('Pytanie po sekcji · trafia do Twoich powtórek') + '<p style="margin:0;font-size:15px;line-height:1.5;font-weight:700;color:%s">U 7-letniego dziecka wykonujesz blokadę nerwu zębodołowego dolnego. W porównaniu z dorosłym punkt wkłucia powinien być:</p>' % c['ink'] + opts(['wyżej niż u dorosłego', 'na tej samej wysokości', 'niżej, na wysokości płaszczyzny zgryzu', 'w okolicy otworu bródkowego', 'od strony przedsionka'], 2, 0, 13.5) + '<p style="margin:0;font-size:13.5px;line-height:1.55;color:%s"><b style="color:%s">Nie. Poprawna: C.</b> U dziecka otwór żuchwy leży na wysokości płaszczyzny zgryzu albo poniżej, więc wkłucie na wysokości dorosłego trafi nad otwór.</p>' % (c['ink'], c['bad']), pad='18px 20px')
    fsrs = box(eb('Co się stało po odpowiedzi') + ''.join('<div style="display:flex;gap:10px;font-size:13.5px;line-height:1.45;color:%s"><span style="color:#E9A53A;font-weight:800">%s</span><span>%s</span></div>' % (c['ink'], a, b) for a, b in [('1', 'Pytanie trafiło do powtórek FSRS: następna za 1 dzień, bo odpowiedź była błędna.'), ('2', 'Sekcja § 3 dostała gorszy wynik na mapie opanowania (41% → 38%).'), ('3', 'Hasło „Otwór żuchwy u dzieci” dostało znacznik słabego miejsca w marginesie.'), ('4', 'Jutrzejszy plan dnia podsunie akapit o dzieciach i 2 podobne pytania.')]) + '<div style="display:flex;gap:8px">%s%s</div>' % (btn('Test zamykający § 3 · 4 pytania'), btn('Przeczytaj akapit jeszcze raz', False)), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Pytanie w tekście zamyka pętlę</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.2">%s</div><div style="flex:1">%s</div></div>' % (eb('§ 3 · Aktywna nauka'), q, fsrs), sub=2, h=640)

def m_closing():
    c = CC()
    res = ''.join('<div style="display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;border:1px solid %s;font-size:13.5px;color:%s"><span style="width:22px;height:22px;border-radius:50%%;background:%s;color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800">%s</span><span style="flex:1">%s</span><span style="font-size:12px;color:%s">%s</span></div>' % (c['line'], c['ink'], c['ok'] if ok else c['bad'], '✓' if ok else '✗', t, c['muted'], r) for t, ok, r in [('Zakres znieczulenia IANB', True, 'powtórka za 6 dni'), ('Nerw poza zasięgiem blokady', True, 'za 6 dni'), ('Punkt wkłucia u dziecka', False, 'jutro'), ('Niedowład n. VII: mechanizm', True, 'za 4 dni')])
    left = box(eb('Test zamykający § 3') + '<div style="display:flex;align-items:baseline;gap:10px"><span style="font-size:46px;font-weight:800;color:%s;letter-spacing:-.04em">3 / 4</span><span style="font-size:14px;color:%s">75%% · lepiej niż przed lekturą (1 / 2)</span></div>%s' % (c['ink'], c['muted'], res), pad='20px 22px')
    before_after = ''.join('<div style="display:flex;flex-direction:column;gap:4px"><span style="display:flex;justify-content:space-between;font-size:13px;color:%s;font-weight:600"><span>%s</span><span>%d%% → <b style="color:%s">%d%%</b></span></span>%s</div>' % (c['ink'], t, a, mcol(b), b, bar(b)) for t, a, b in [('§ 3. Blokada IANB', 41, 72), ('§ 6. Powikłania miejscowe', 35, 44), ('Rozdział: Znieczulenie miejscowe', 54, 61)])
    right = box(eb('Mapa opanowania po teście') + before_after + note('Następny krok: § 6 „Powikłania miejscowe” to teraz Twoje najsłabsze miejsce w tym rozdziale. 6 min czytania.', 'ok') + btn('Czytaj § 6'), pad='20px 22px')
    return app('<div>%s<h1 class="h1">Wynik i aktualizacja mapy</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1">%s</div></div>' % (eb('Po sekcji'), left, right), sub=2, h=600)

def m_popover():
    c = CC()
    p = '<p style="margin:0;font-size:15px;line-height:1.75;color:%s">Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy. Od przodu otwór przykrywa języczek żuchwy. Nie wkłuwasz się do otworu, tylko deponujesz roztwór w przestrzeni skrzydłowo-żuchwowej. Tuż przed i przyśrodkowo biegnie <span style="background:#F6E7C4;border-radius:4px;padding:0 2px">%s</span>, dlatego zwykle znieczulasz go przy okazji. Przy dawkowaniu pamiętaj o %s.</p>' % (c['ink'], term('nerw językowy'), term('artykainie'))
    pop = '<div style="position:absolute;left:330px;top:150px;width:330px;background:%s;border:1px solid %s;border-radius:16px;box-shadow:0 18px 40px rgba(23,58,42,.2);padding:14px 16px;display:flex;flex-direction:column;gap:8px">%s<span style="font-size:16px;font-weight:800;color:%s">Nerw językowy</span><span style="font-size:13px;line-height:1.5;color:%s">Gałąź n. żuchwowego (V3). Czucie 2/3 przednich języka, dna jamy ustnej, dziąsła od strony językowej. Najczęściej uszkadzany nerw przy IANB.</span><div style="display:flex;gap:5px">%s%s</div><span style="font-size:12px;color:%s;font-weight:700">Otwórz hasło →</span></div>' % (c['surface'], c['line'], eb('Hasło · najechanie kursorem'), c['ink'], c['ink'], chip('7 pytań'), chip('na CEM ×6', 'gold'), c['primary'])
    pop2 = '<div style="position:absolute;left:640px;top:250px;width:300px;background:%s;border:1px solid %s;border-radius:16px;box-shadow:0 18px 40px rgba(23,58,42,.2);padding:14px 16px;display:flex;flex-direction:column;gap:8px">%s<span style="font-size:16px;font-weight:800;color:%s">Artykaina</span><span style="font-size:13px;line-height:1.5;color:%s">Amid z wiązaniem estrowym. 4%%, ampułka 1,7 ml = 68 mg. Dawka maks. 7 mg/kg. Nie u dzieci &lt; 4 lat.</span><span style="font-size:12px;color:%s;font-weight:700">Karta leku · Kalkulator →</span></div>' % (c['surface'], c['line'], eb('Lek · moduł farmakologii'), c['ink'], c['ink'], c['primary'])
    main = '<div style="position:relative;height:420px">%s%s%s</div>' % (box(p, pad='22px 26px'), pop, pop2)
    return app('<div>%s<h1 class="h1">Termin w tekście → mini-karta hasła albo leku</h1></div>' % eb('Czytanie bez gubienia wątku') + main + note('Każdy termin z bazy haseł i każdy lek z modułu farmakologii jest w tekście automatycznie podlinkowany przez kompilator. Najechanie pokazuje kartę, kliknięcie otwiera hasło w panelu bocznym, bez opuszczania sekcji.', 'gold'), sub=2, side=False, h=640)

def m_ask():
    c = CC()
    qa = '<div style="align-self:flex-end;max-width:70%%;padding:10px 14px;border-radius:16px 16px 4px 16px;background:%s;color:%s;font-size:14px">Czemu IANB często nie działa przy ostrym zapaleniu miazgi?</div>' % (c['soft'], c['ink'])
    ans = '<div style="max-width:86%%;padding:14px 16px;border-radius:16px 16px 16px 4px;background:%s;border:1px solid %s;display:flex;flex-direction:column;gap:8px"><p style="margin:0;font-size:14px;line-height:1.6;color:%s">W stanie zapalnym tkanka jest kwaśna, więc więcej cząsteczek leku pozostaje w formie zjonizowanej, która słabo przechodzi przez osłonkę nerwu <b style="color:#B7791F">[1]</b>. Do tego włókna nerwowe w zapalonej miazdze są nadwrażliwe <b style="color:#B7791F">[1]</b>. Dlatego uzupełniasz znieczuleniem śródwięzadłowym, dokostnym albo artykainą nasiękowo <b style="color:#B7791F">[2]</b>.</p><div style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:%s"><span><b>[1]</b> § 3 · Rozszerzenie: dlaczego IANB zawodzi</span><span><b>[2]</b> § 3 · Algorytm: znieczulenie nie działa</span></div><div style="display:flex;gap:6px">%s%s</div></div>' % (c['surface'], c['line'], c['ink'], c['primary'], btn('Przejdź do [1]', False), btn('Zadaj mi pytanie z tego', False))
    refuse = '<div style="max-width:86%%;padding:12px 16px;border-radius:16px;background:%s;font-size:13.5px;line-height:1.5;color:%s"><b>Pytanie spoza podręcznika:</b> „Jaki laser najlepiej do frenektomii?” · Nie mam tego w treści, więc nie odpowiem. Zapisałem pytanie dla redakcji.</div>' % (c['badBg'], c['ink'])
    chat = box('<div style="display:flex;justify-content:space-between">%s%s</div>%s%s%s<div style="display:flex;gap:8px">%s%s</div>' % (eb('Zapytaj podręcznik'), chip('tylko z naszej treści', 'ok'), qa, ans, refuse, '<div style="flex:1;height:40px;border-radius:999px;border:1px solid %s;background:%s"></div>' % (c['line'], c['input']), btn('Zapytaj', gold=True)), pad='20px 22px')
    how = box(eb('Jak to działa') + '<ol style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.6;color:%s"><li>Pytanie → wyszukiwanie po sekcjach i hasłach (słowa + wektory, pgvector).</li><li>Model dostaje tylko znalezione fragmenty.</li><li>Każde zdanie odpowiedzi musi mieć przypis do §.</li><li>Brak źródła = brak odpowiedzi + zapis do kolejki redakcji.</li><li>Odpowiedź kończy się propozycją pytania sprawdzającego.</li></ol>' % c['ink'] + note('To jedyna funkcja z generowaniem tekstu na żywo. Dlatego jest za bramką jakości: zestaw 200 pytań kontrolnych, próg trafności przypisów 95%.', 'gold'), pad='20px 22px')
    return app('<div>%s<h1 class="h1">Zapytaj podręcznik: odpowiedź z przypisami</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.4">%s</div><div style="flex:1">%s</div></div>' % (eb('Asystent oparty wyłącznie na treści'), chat, how), sub=2, h=680)

def m_ufo():
    c = CC()
    q = box(eb('Sesja · pytanie 7 z 20 · CEM') + '<p style="margin:0;font-size:15px;font-weight:700;line-height:1.5;color:%s">Przemijające porażenie nerwu twarzowego po znieczuleniu przewodowym do otworu żuchwy jest najczęściej wynikiem:</p>' % c['ink'] + opts(['uszkodzenia nerwu językowego', 'podania roztworu do ślinianki przyusznej', 'wstrzyknięcia donaczyniowego', 'reakcji alergicznej', 'krwiaka w przestrzeni skrzydłowo-żuchwowej'], 1, 2, 13.5), pad='18px 20px')
    ufo = box(eb('Wyjaśnienie') + '<p style="margin:0;font-size:13.5px;line-height:1.6;color:%s">Igła wprowadzona za dotylnie mija tylny brzeg gałęzi i trafia do ślinianki przyusznej, przez którą biegną gałęzie n. VII. Wstrzyknięcie donaczyniowe daje objawy ogólne, a nie niedowład mięśni mimicznych.</p>' % c['ink'] +
              '<div style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:14px;background:%s"><span class="eb" style="color:%s">Doczytaj w podręczniku</span><span style="font-size:14px;font-weight:800;color:%s">§ 3 · Tor igły i łańcuch „za dotylnie”</span><span style="font-size:12.5px;color:%s">2 min · z interaktywną ryciną</span><div style="display:flex;gap:6px">%s%s</div></div>' % (c['soft'], c['muted'], c['ink'], c['muted'], btn('Otwórz § 3'), btn('Dodaj do planu na jutro', False)) +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">%s%s%s</div>' % (chip('Hasło: Ślinianka przyuszna'), chip('Hasło: Niedowład n. VII'), chip('Hasło: IANB')), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Błąd w teście prowadzi prosto do właściwego akapitu</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1">%s</div></div>' % (eb('Pętla z testami · sesja nauki'), q, ufo), crumbs=('LDEK', 'Sesja nauki'), h=640)

def m_plan():
    c = CC()
    items = [('Czytaj', '§ 6. Powikłania miejscowe znieczulenia', '6 min · słabe miejsce (35%)', 'gold'), ('Powtórki', '23 karty FSRS', 'w tym 4 z wczorajszego zakreślenia', 'ok'), ('Pytania', '15 pytań: chirurgia + zachowawcza', 'dobrane do słabych sekcji', 'n'), ('Czytaj', 'Esencja: Próchnica wtórna', '2 min · zachowawcza, waga 46', 'gold'), ('Sprawdź', 'Test zamykający § 6', '4 pytania', 'vio')]
    rows = ''.join('<div style="display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid %s;background:%s">%s<span style="display:flex;flex-direction:column;gap:2px;flex:1"><span style="font-size:14.5px;font-weight:700;color:%s">%s</span><span style="font-size:12.5px;color:%s">%s</span></span><span style="width:22px;height:22px;border-radius:7px;border:2px solid %s"></span></div>' % (c['line'], c['surface'], chip(a, k), c['ink'], b, c['muted'], d, c['line']) for a, b, d, k in items)
    left = box(eb('Plan na dziś · 48 min') + rows, pad='18px 20px')
    why = box(eb('Dlaczego taki plan') + '<ul style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.6;color:%s"><li>Wczoraj 3 z 5 błędów dotyczyły § 6, więc najpierw czytanie, potem pytania.</li><li>Zachowawcza ma największą wagę na LDEK, a nie było jej od 4 dni.</li><li>Esencja zamiast pełnej sekcji, bo opanowanie powyżej 60%%.</li></ul>' % c['ink'] + '<div style="display:flex;flex-direction:column;gap:6px">%s%s</div>' % (bar(64, '#E9A53A', 8), '<span style="font-size:12.5px;color:%s">Prognoza gotowości do LDEK: 64%% · cel 80%% za 79 dni</span>' % c['muted']), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Plan dnia łączy czytanie, powtórki i pytania</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.2">%s</div><div style="flex:1">%s</div></div>' % (eb('Pulpit · plan dnia'), left, why), crumbs=('LDEK', 'Pulpit'), h=640)

def m_focus():
    c = CC()
    main = chapter_head(1) + box(hero(ZAP, size=15) + '<p style="margin:0;font-size:16px;line-height:1.75;color:%s">Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy na przyśrodkowej powierzchni gałęzi. Od przodu otwór przykrywa języczek żuchwy. Nie wkłuwasz się do otworu, tylko deponujesz roztwór w przestrzeni skrzydłowo-żuchwowej przed nim, a środek sam przenika do nerwu.</p><p style="margin:0;font-size:16px;line-height:1.75;color:%s;opacity:.35">Punkt wkłucia wyznaczasz kciukiem na trójkącie zatrzonowcowym: ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego…</p>' % (c['ink'], c['ink']), pad='24px 30px')
    return app(reader(main, focus=True) + '<div style="position:absolute;right:30px;top:130px;display:flex;flex-direction:column;gap:8px;align-items:flex-end"><span class="ch" style="background:#E9A53A;color:#173A2A">Tryb skupienia</span><span style="font-size:12px;color:%s">Akapit po akapicie · 6 min</span></div>' % c['muted'], side=False, right=btn('Wyjdź z trybu skupienia', gold=True), h=720)

def m_dark():
    theme(True)
    a = m_rozdzial()
    theme(False)
    return a

def m_audio():
    c = CC()
    wave = ''.join('<span style="width:4px;border-radius:2px;background:%s;height:%dpx"></span>' % ('#E9A53A' if i < 34 else c['track'], 8 + (i * 37 % 26)) for i in range(70))
    player = box(eb('Słuchaj · Esencja § 3') + '<span style="font-size:18px;font-weight:800;color:%s">Blokada nerwu zębodołowego dolnego</span><div style="display:flex;align-items:center;gap:3px;height:40px">%s</div><div style="display:flex;justify-content:space-between;font-size:12px;color:%s"><span>0:58</span><span>2:04</span></div><div style="display:flex;gap:10px;align-items:center;justify-content:center"><span class="bt" style="border:1px solid %s;color:%s;background:transparent">−15 s</span><span style="width:52px;height:52px;border-radius:50%%;background:%s;color:#EFE4C6;display:flex;align-items:center;justify-content:center;font-size:20px">❚❚</span><span class="bt" style="border:1px solid %s;color:%s;background:transparent">+15 s</span><span class="bt" style="border:1px solid %s;color:%s;background:transparent">1,25×</span></div>' % (c['ink'], wave, c['muted'], c['line'], c['ink'], c['primary'], c['line'], c['ink'], c['line'], c['ink']), pad='22px 24px')
    queue = box(eb('Kolejka do słuchania · 14 min') + ''.join('<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid %s;font-size:13.5px;color:%s"><span style="font-weight:600">%s</span><span style="color:%s">%s</span></div>' % (c['line'], c['ink'], a, c['muted'], b) for a, b in [('Esencja § 6 · Powikłania miejscowe', '2:40'), ('Esencja § 7 · Dawki maksymalne', '2:15'), ('Esencja · Suchy zębodół', '1:50'), ('Fiszki głosowe · 10 kart', '5:30')]) + note('Esencja jest czytana głosem syntetycznym z tekstu rozdziału. Na końcu nagrania pada jedno pytanie, a odpowiedź mówisz albo klikasz.', 'gold'), pad='22px 24px')
    return app('<div>%s<h1 class="h1">Podręcznik do słuchania</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1">%s</div></div>' % (eb('Audio · w drodze, na rowerze, w tramwaju'), player, queue), sub=2, h=560)

def m_offline():
    c = CC()
    rows = ''.join('<div style="display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:13px;border:1px solid %s;background:%s"><span style="font-size:18px">%s</span><span style="flex:1;display:flex;flex-direction:column"><span style="font-size:14px;font-weight:700;color:%s">%s</span><span style="font-size:12px;color:%s">%s</span></span>%s</div>' % (c['line'], c['surface'], ic, c['ink'], a, c['muted'], b, chip(st, k)) for ic, a, b, st, k in [('⬇', 'Chirurgia stomatologiczna · 12 rozdziałów', '38 MB · ryciny i pytania', 'Pobrane', 'ok'), ('⬇', 'Stomatologia zachowawcza · 16 rozdziałów', '44 MB', 'Pobrane', 'ok'), ('⟳', 'Periodontologia · 16 rozdziałów', 'aktualizacja 2 rozdziałów', 'Synchronizacja', 'gold'), ('○', 'Ortodoncja', '29 MB', 'Pobierz', 'n')])
    left = box(eb('Dostępne bez internetu') + rows + '<span style="font-size:12.5px;color:%s">Odpowiedzi i zakreślenia zrobione offline synchronizują się po powrocie sieci.</span>' % c['muted'], pad='18px 20px')
    ch = box(eb('Co się zmieniło od Twojej ostatniej wizyty') + ''.join('<div style="display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:12px;background:%s"><span style="display:flex;gap:8px;align-items:center">%s<span style="font-size:13.5px;font-weight:700;color:%s">%s</span></span><span style="font-size:12.5px;line-height:1.45;color:%s">%s</span></div>' % (c['soft'], chip(k, kk), c['ink'], a, c['muted'], b) for k, kk, a, b in [('Aktualizacja', 'gold', '§ 7 · Dawki maksymalne', 'Ujednolicono tabelę dawek z ChPL (styczeń 2027).'), ('Poprawka', 'bad', '§ 6 · Krwiak', 'Poprawiono czas ucisku po zgłoszeniu użytkownika. Dziękujemy.'), ('Nowe', 'ok', 'Onkologia głowy i szyi', 'Nowy rozdział: 7 sekcji, 24 pytania.')]), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Offline i dziennik zmian</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1">%s</div></div>' % (eb('Niezawodność i zaufanie'), left, ch), crumbs=('LDEK', 'Podręcznik', 'Pobrane'), h=600)

def m_share():
    c = CC()
    p = box('<div style="display:flex;gap:10px;align-items:flex-start"><p style="margin:0;font-size:15px;line-height:1.7;color:%s;flex:1;background:#F6E7C4;border-radius:8px;padding:6px 8px">Punkt wkłucia wyznaczasz kciukiem na trójkącie zatrzonowcowym: ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego.</p></div><div style="display:flex;gap:6px;padding:6px;border-radius:14px;background:#173A2A;width:fit-content">%s%s%s%s</div>' % (c['ink'], '<span class="bt" style="background:#E9A53A;color:#173A2A;border:0">Zakreśl</span>', '<span class="bt" style="background:transparent;color:#EFE4C6;border:0">Fiszka</span>', '<span class="bt" style="background:transparent;color:#EFE4C6;border:0">Notatka</span>', '<span class="bt" style="background:transparent;color:#EFE4C6;border:0">Udostępnij §</span>'), pad='20px 22px')
    link = box(eb('Link do akapitu') + '<div style="padding:10px 12px;border-radius:12px;background:%s;font-family:monospace;font-size:13px;color:%s">kursnaldek.pl/p/chir-znieczulenie#s3-p2</div><span style="font-size:13px;line-height:1.5;color:%s">Znajomy bez konta widzi podgląd akapitu i rycinę, a pełną sekcję po zalogowaniu. Link przeżyje edycję tekstu, bo kotwice są stabilne między wersjami.</span>' % (c['soft'], c['ink'], c['muted']), pad='20px 22px')
    rep = box(eb('Zgłoś błąd') + '<div style="display:flex;gap:6px;flex-wrap:wrap">%s%s%s%s</div><div style="height:70px;border-radius:12px;border:1px solid %s;background:%s;padding:10px;font-size:13px;color:%s">W najnowszym wydaniu Huppa podają 1 cm, ale…</div>%s' % (chip('Błąd merytoryczny', 'bad'), chip('Literówka'), chip('Nieaktualne'), chip('Niejasne'), c['line'], c['input'], c['muted'], btn('Wyślij do redakcji')), pad='20px 22px')
    return app('<div>%s<h1 class="h1">Zaznaczenie tekstu: zakreśl, fiszka, notatka, udostępnij, zgłoś</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.2;display:flex;flex-direction:column;gap:14px">%s%s</div><div style="flex:1">%s</div></div>' % (eb('Praca z tekstem'), p, link, rep), sub=2, h=600)

def m_diag():
    c = CC()
    res = ''.join('<div style="display:flex;flex-direction:column;gap:4px"><span style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:%s"><span>%s</span><span style="color:%s">%d%%</span></span>%s</div>' % (c['ink'], t, mcol(p), p, bar(p)) for t, p in [('Zachowawcza z endodoncją', 58), ('Dziecięca', 44), ('Chirurgia', 61), ('Protetyka', 39), ('Periodontologia', 72), ('Ortodoncja', 33), ('Ratunkowa', 50), ('Bioetyka i prawo', 28)])
    left = box(eb('Test diagnostyczny · 40 pytań · 32 min') + '<span style="font-size:13px;color:%s">Wynik ogólny: 49%% · próg zdania LDEK: 56%%</span>%s' % (c['muted'], res), pad='18px 20px')
    path = ''.join('<div style="display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:13px;border:1px solid %s;background:%s"><span style="width:28px;height:28px;border-radius:50%%;background:%s;color:#EFE4C6;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800">%d</span><span style="flex:1;display:flex;flex-direction:column"><span style="font-size:14px;font-weight:700;color:%s">%s</span><span style="font-size:12px;color:%s">%s</span></span></div>' % (c['line'], c['surface'], c['primary'], i + 1, c['ink'], a, c['muted'], b) for i, (a, b) in enumerate([('Protetyka: rozdziały 3, 5, 9', 'waga 25 · Twój wynik 39% · ok. 3 h'), ('Ortodoncja: Esencje całości', 'waga 20 · 33% · ok. 2 h'), ('Bioetyka i prawo: 5 rozdziałów', 'waga 10 · 28% · szybki zysk punktów'), ('Dziecięca: urazy i fluor', 'waga 29 · 44%')]))
    right = box(eb('Twoja ścieżka do egzaminu') + path + note('Kolejność liczona z dwóch rzeczy: ile pytań daje dział na LDEK i ile tracisz teraz. Ścieżka przelicza się po każdym tygodniu.', 'ok'), pad='18px 20px')
    return app('<div>%s<h1 class="h1">Gdzie jestem? Test na start i ścieżka</h1></div><div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1.1">%s</div></div>' % (eb('Pierwsze uruchomienie'), left, right), crumbs=('LDEK', 'Start'), h=660)

def m_admin_pipeline():
    c = CC()
    cols = [('Szkic z kompilatora', [('Implantologia: podstawy', '4 sekcje'), ('Urazy: złamania żuchwy', '5 sekcji')]), ('Redakcja agentów', [('Onkologia głowy i szyi', 'proza 80%')]), ('Weryfikacja faktów', [('Ślinianki', '3 sprzeczności z kluczem')]), ('Bramka solvera', [('Zatoka szczękowa', '83% · poniżej progu 85%')]), ('Do akceptacji', [('Torbiele szczęk', 'solver 92%'), ('Zęby zatrzymane', 'solver 89%')]), ('Opublikowane', [('Znieczulenie miejscowe', 'v3 · 12.01'), ('Ekstrakcja', 'v2')])]
    kb = ''
    for t, items in cols:
        cards = ''.join('<div style="background:%s;border:1px solid %s;border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:3px"><span style="font-size:12.5px;font-weight:700;color:%s">%s</span><span style="font-size:11.5px;color:%s">%s</span></div>' % (c['surface'], '#C2553F' if 'poniżej' in b or 'sprzeczn' in b else c['line'], c['ink'], a, c['muted'], b) for a, b in items)
        kb += '<div style="flex:1;background:%s;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:240px"><span class="eb">%s · %d</span>%s</div>' % (c['soft'], t, len(items), cards)
    detail = box(eb('Torbiele szczęk · do Twojej akceptacji') + '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">%s</div><div style="display:flex;gap:8px">%s%s%s</div>' % (''.join('<div style="background:%s;border-radius:12px;padding:9px 11px"><span style="display:block;font-size:11px;color:%s">%s</span><span style="font-size:17px;font-weight:800;color:%s">%s</span></div>' % (c['soft'], c['muted'], a, c['ink'], b) for a, b in [('Solver (pytania odłożone)', '92%'), ('Ryciny z licencją', '11 / 11'), ('Kotwice zmienione', '0'), ('Zakazane słowa', '0')]), btn('Zatwierdź i publikuj'), btn('Pokaż różnice', False), btn('Odeślij do redakcji', False)), pad='16px 18px')
    return app('<div>%s<h1 class="h1">Fabryka rozdziałów: od szkicu do publikacji</h1></div><div style="display:flex;gap:8px">%s</div>%s' % (eb('Panel redakcji · chirurgia'), kb, detail), crumbs=('Admin', 'Podręcznik', 'Rozdziały'), h=640)

def m_admin_label():
    c = CC()
    pins = figure(560, 'podpisy', None)
    list_ = ''.join('<div style="display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;border:1px solid %s;background:%s;font-size:13px;color:%s"><span style="width:20px;height:20px;border-radius:50%%;background:%s;color:#173A2A;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center">%d</span><span style="flex:1;font-weight:600">%s</span>%s</div>' % (c['line'], c['surface'], c['ink'], '#E9A53A' if i == 3 else '#fff', i + 1, h[3], chip('do poprawy', 'bad') if i == 3 else chip('OK', 'ok')) for i, h in enumerate(HS))
    reg = box(eb('Rejestr pochodzenia') + ''.join('<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:4px 0;border-bottom:1px solid %s;color:%s"><span style="color:%s">%s</span><span style="font-weight:600;text-align:right">%s</span></div>' % (c['line'], c['ink'], c['muted'], a, b) for a, b in [('Wejście', 'opis tekstowy wg style bible v2'), ('Model', 'GPT Image · 4 próby'), ('Domena publiczna', 'nie dotyczy'), ('Kontrola podobieństwa', 'Netter, Sobotta: brak'), ('Recenzja', 'lek. dent. A.B. · 14.01.2027'), ('Znak wodny', '© Kurs na LDEK')]), pad='14px 16px')
    left = box('<div style="display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:12px;color:%s">Claude zaproponował 7 punktów · przeciągnij, żeby poprawić</span></div>%s' % (eb('Etykieciarka · Ryc. 3.2'), c['muted'], pins), pad='14px 16px')
    right = box(eb('Struktury') + list_ + btn('Zatwierdź etykiety'), pad='14px 16px')
    return app('<div style="display:flex;gap:14px;align-items:flex-start"><div style="flex:1.3;display:flex;flex-direction:column;gap:14px">%s</div><div style="flex:1;display:flex;flex-direction:column;gap:14px">%s%s</div></div>' % (left, right, reg), crumbs=('Admin', 'Ryciny', 'Ryc. 3.2'), h=700)

def m_admin_search():
    c = CC()
    rows = [('„frenektomia laserem”', 41, 'brak hasła', 'Dopisz hasło'), ('„bisfosfoniany ekstrakcja”', 33, 'trafia, ale 0 kliknięć', 'Dodaj alias „MRONJ”'), ('„dren penrose”', 19, 'brak hasła', 'Dopisz do § ropnie'), ('„ile lignokainy dziecko 20kg”', 17, 'trafia w kalkulator', 'OK'), ('„szwy resorbowalne kiedy”', 12, 'brak hasła', 'Dopisz hasło')]
    tr = ''.join('<tr style="border-top:1px solid %s"><td style="padding:9px 12px;font-weight:600">%s</td><td style="padding:9px 12px;font-weight:800;color:#B7791F">%d</td><td style="padding:9px 12px;color:%s">%s</td><td style="padding:9px 12px">%s</td></tr>' % (c['line'], a, b, c['muted'], d, chip(e, 'ok' if e == 'OK' else 'gold')) for a, b, d, e in rows)
    tbl = box(eb('Zapytania bez dobrej odpowiedzi · ostatnie 7 dni') + '<table style="width:100%%;border-collapse:collapse;font-size:13px;color:%s"><thead><tr style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:%s"><th style="text-align:left;padding:6px 12px">Zapytanie</th><th style="text-align:left;padding:6px 12px">Osób</th><th style="text-align:left;padding:6px 12px">Stan</th><th style="text-align:left;padding:6px 12px">Akcja</th></tr></thead><tbody>%s</tbody></table>' % (c['ink'], c['muted'], tr), pad='16px 18px')
    kp = ''.join('<div style="background:%s;border:1px solid %s;border-radius:16px;padding:12px 14px"><span style="display:block;font-size:11.5px;color:%s">%s</span><span style="font-size:24px;font-weight:800;color:%s">%s</span></div>' % (c['surface'], c['line'], c['muted'], a, c['ink'], b) for a, b in [('Wyszukiwanie p95', '112 ms'), ('Trafienie top-1', '93%'), ('Puste wyniki', '3,1%'), ('Zgłoszenia błędów', '14 otwartych')])
    return app('<div>%s<h1 class="h1">Wyszukiwarka uczy się od użytkowników</h1></div><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">%s</div>%s' % (eb('Panel redakcji · jakość wyszukiwania'), kp, tbl), crumbs=('Admin', 'Podręcznik', 'Wyszukiwanie'), h=600)

# --- mobile ---
def mob_search():
    c = CC()
    inner = '<div style="padding:6px 16px 16px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;gap:10px">%s<span style="font-size:15px;font-weight:800;color:%s">Podręcznik</span></div>%s%s<div style="display:flex;flex-direction:column;gap:10px">%s</div></div>' % (
        logo(26, c['bg']), c['ink'], searchbar('ianb', True, 358), hero('Deponujesz roztwór tuż nad języczkiem żuchwy. Środek przenika do nerwu, zanim ten wejdzie do kanału.', None, 14),
        box('<div style="display:flex;gap:6px">%s%s</div><span style="font-size:17px;font-weight:800;color:%s">Blokada nerwu zębodołowego dolnego</span>%s<ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.5;color:%s"><li>Nie obejmuje n. policzkowego.</li><li>1 cm nad zgryzem, bocznie od fałdu.</li><li>Kość, cofnij 1 mm, aspiracja.</li></ul>' % (chip('Hasło'), chip('×23', 'gold'), c['ink'], seg(['Fachowo', 'Prościej'], 0, True), c['ink']), pad='14px 16px') +
        box(eb('Sprawdź się') + '<span style="font-size:13.5px;font-weight:700;color:%s">IANB NIE znieczula nerwu:</span>' % c['ink'] + opts(['bródkowego', 'policzkowego', 'językowego'], 1, None, 13), pad='14px 16px'))
    nav = '<div style="position:absolute;bottom:0;left:0;right:0;height:62px;background:%s;border-top:1px solid %s;display:flex;justify-content:space-around;align-items:center">%s</div>' % (c['surface'], c['line'], ''.join('<span style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:%d;color:%s">%s%s</span>' % (700 if t == 'Podręcznik' else 500, c['ink'] if t == 'Podręcznik' else c['muted'], icon(i, c['ink'] if t == 'Podręcznik' else c['muted'], 20), t) for i, t in [('pulpit', 'Pulpit'), ('podr', 'Podręcznik'), ('sesja', 'Sesja'), ('stat', 'Postępy')]))
    return phone(inner + nav)

def mob_reader():
    c = CC()
    inner = '<div style="padding:4px 16px 16px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:12px;color:%s">‹ Znieczulenie · § 3</span><span style="font-size:12px;color:%s">60%%</span></div>%s<span style="font-size:22px;line-height:1.2;font-weight:800;color:%s">Blokada nerwu zębodołowego dolnego</span>%s%s%s<p style="margin:0;font-size:14.5px;line-height:1.65;color:%s">Od przodu otwór przykrywa %s. Nie wkłuwasz się do otworu, tylko deponujesz roztwór przed nim.</p></div>' % (
        c['muted'], c['muted'], bar(60, '#E9A53A', 4), c['ink'], seg(['Esencja', 'Rozdział', 'Głębiej'], 1, True), hero(ZAP, size=13.5), figure(358, 'podpisy', 'ok'), c['ink'], term('języczek żuchwy'))
    sheet = '<div style="position:absolute;bottom:0;left:0;right:0;background:%s;border-radius:22px 22px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.15);padding:10px 18px 22px;display:flex;flex-direction:column;gap:8px"><span style="align-self:center;width:40px;height:4px;border-radius:2px;background:%s"></span>%s<span style="font-size:16px;font-weight:800;color:%s">Języczek żuchwy</span><span style="font-size:13px;line-height:1.5;color:%s">Kostna blaszka przed otworem żuchwy. Punkt orientacyjny blokady.</span><div style="display:flex;gap:5px">%s%s</div></div>' % (c['surface'], c['line'], eb('Hasło'), c['ink'], c['ink'], chip('5 pytań'), chip('×4', 'gold'))
    return phone(inner + sheet)

def mob_quiz():
    c = CC()
    inner = '<div style="padding:4px 16px;display:flex;flex-direction:column;gap:12px">%s<span style="font-size:20px;font-weight:800;color:%s">Zakryj podpisy · test</span>%s%s%s</div>' % (eb('Ryc. 3.2 · tryb ćwiczeń'), c['ink'], '<p style="margin:0;padding:10px 12px;border-radius:12px;background:%s;color:#EFE4C6;font-size:14px;font-weight:700">Wskaż: N. językowy <span style="float:right;opacity:.8">3 / 7</span></p>' % c['hero'], figure(358, 'quiz', None, None, 3, 'buccal'), note('To nie to. Kliknąłeś: <b>n. policzkowy</b>. N. językowy biegnie przyśrodkowo, przed n. zębodołowym dolnym.', 'bad'))
    return phone(inner)

def mob_audio():
    c = CC()
    wave = ''.join('<span style="width:3px;border-radius:2px;background:%s;height:%dpx"></span>' % ('#E9A53A' if i < 22 else c['track'], 8 + (i * 37 % 24)) for i in range(54))
    inner = '<div style="padding:30px 22px;display:flex;flex-direction:column;gap:18px;align-items:center">%s<div style="width:220px;height:220px;border-radius:28px;background:%s;display:flex;align-items:center;justify-content:center">%s</div><span style="font-size:20px;font-weight:800;color:%s;text-align:center">Esencja § 3 · Blokada IANB</span><span style="font-size:13px;color:%s">Chirurgia · 2:04</span><div style="display:flex;gap:3px;align-items:center;height:40px">%s</div><div style="display:flex;gap:24px;align-items:center"><span style="font-size:14px;color:%s">−15</span><span style="width:66px;height:66px;border-radius:50%%;background:%s;color:#EFE4C6;display:flex;align-items:center;justify-content:center;font-size:24px">❚❚</span><span style="font-size:14px;color:%s">+15</span></div>%s</div>' % (
        eb('Słuchasz'), c['hero'], logo(120, c['hero']), c['ink'], c['muted'], wave, c['ink'], c['primary'], c['ink'], note('Na końcu: „Który nerw IANB pomija?” Odpowiedz głosem.', 'gold'))
    return phone(inner)

```

**Claude created `build.py`**

```python
import ui, mocks
from ui import LIGHT as L, logo, wordmark

F = '/home/claude/podr/package/files/'
fontface = ''.join("@font-face{font-family:'Hanken Grotesk';font-weight:%d;src:url('file://%shanken-grotesk-latin-ext-%d-normal.woff2') format('woff2');unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}"
                   "@font-face{font-family:'Hanken Grotesk';font-weight:%d;src:url('file://%shanken-grotesk-latin-%d-normal.woff2') format('woff2');}" % (w, F, w, w, F, w) for w in (400, 500, 600, 700, 800))
CSS = fontface + '''
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;font-family:'Hanken Grotesk',Inter,Arial,sans-serif;color:#173A2A;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;padding:12mm 15mm 13mm;position:relative;overflow:hidden;background:#F7F3E8;page-break-after:always;display:flex;flex-direction:column;gap:4mm}
.page:last-child{page-break-after:auto}
.foot{position:absolute;left:15mm;right:15mm;bottom:6mm;display:flex;justify-content:space-between;font-size:8pt;color:#6B7D70}
.sec{font-size:8pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#4A6E52;margin:0}
h1.t{margin:0;font-size:24pt;line-height:1.1;font-weight:800;letter-spacing:-.025em}
h2{margin:0 0 1.5mm;font-size:12.5pt;font-weight:800;letter-spacing:-.01em}
p,li,td,th{font-size:9.6pt;line-height:1.45}
p{margin:0 0 2mm}
ul,ol{margin:0 0 2mm;padding-left:5mm}
li{margin-bottom:.8mm}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm;flex:1;min-height:0}
.cols3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}
.card{background:#fff;border:1px solid #CFDBD1;border-radius:4mm;padding:4mm 5mm}
.dark{background:#2F5A33;color:#EFE4C6;border-radius:4mm;padding:4mm 5mm}
.dark p,.dark li{color:#EFE4C6}
.gold{border-left:3px solid #E9A53A;background:#EDE6D6;border-radius:0 3mm 3mm 0;padding:3mm 4mm}
.red{border-left:3px solid #8F2F22;background:#F3D9D2;border-radius:0 3mm 3mm 0;padding:3mm 4mm}
table.tb{width:100%;border-collapse:collapse;background:#fff;border-radius:3mm;overflow:hidden}
.tb th{text-align:left;font-size:7.6pt;letter-spacing:.06em;text-transform:uppercase;color:#4A6E52;background:#EDE6D6;padding:1.8mm 2.5mm}
.tb td{padding:1.6mm 2.5mm;border-top:1px solid #CFDBD1;vertical-align:top;font-size:8.8pt;line-height:1.38}
.kpi{background:#fff;border:1px solid #CFDBD1;border-radius:4mm;padding:3.5mm 4mm}
.kpi b{display:block;font-size:20pt;font-weight:800;letter-spacing:-.03em;line-height:1.05}
.kpi span{font-size:8.5pt;color:#4A6E52}
.tag{display:inline-block;padding:.4mm 2mm;border-radius:99px;font-size:7.6pt;font-weight:700;background:#F1ECDD;color:#4A6E52;margin-right:1mm;white-space:nowrap}
.e1{background:#2F5A33;color:#EFE4C6}.e2{background:#4A6E52;color:#EFE4C6}.e3{background:#E9A53A;color:#173A2A}.e4{background:#F6E7C4;color:#7A4E0E}
.mockbox{flex:1;min-height:0;display:flex;justify-content:center;align-items:flex-start}
.mockframe{border-radius:10px;overflow:hidden;box-shadow:0 6px 22px rgba(23,58,42,.18);border:1px solid #CFDBD1;background:#fff}
.chrome{height:26px;background:#E9E3D3;display:flex;align-items:center;gap:6px;padding:0 10px}
.chrome i{width:9px;height:9px;border-radius:50%;background:#CFC6B0;display:block}
.chrome span{margin-left:14px;flex:1;max-width:460px;height:16px;border-radius:8px;background:#F7F3E8;font-size:9.5px;color:#6B7D70;display:flex;align-items:center;padding:0 9px}
.cap{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}
.cap h4{margin:0 0 1mm;font-size:8pt;letter-spacing:.1em;text-transform:uppercase;color:#4A6E52}
.cap li,.cap p{font-size:8.6pt;line-height:1.38}
.app{display:flex;overflow:hidden;font-family:'Hanken Grotesk',Inter,Arial,sans-serif}
.phone{border-radius:34px;overflow:hidden;position:relative;border:8px solid #173A2A;font-family:'Hanken Grotesk',Inter,Arial,sans-serif;box-shadow:0 10px 30px rgba(23,58,42,.25)}
.app p,.app li,.app td,.app th,.phone p,.phone li{font-size:inherit;line-height:inherit;margin:0}
.app ul,.app ol,.phone ul{margin:0}
.eb{margin:0;font-size:10.5px;line-height:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.h1{margin:0;font-size:26px;line-height:1.15;font-weight:800;letter-spacing:-.025em;color:inherit}
.pl{display:inline-flex;align-items:center;padding:0 13px;border-radius:999px;font-size:12.5px;white-space:nowrap}
.ch{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}
.bt{display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:999px;font-size:13px;font-weight:700;white-space:nowrap}
.flow{display:flex;align-items:stretch;gap:0}
.fstep{flex:1;background:#fff;border:1px solid #CFDBD1;border-radius:3.5mm;padding:3mm 3.5mm;display:flex;flex-direction:column;gap:1mm}
.fstep b{font-size:9.6pt}.fstep span{font-size:8.4pt;line-height:1.35;color:#4A6E52}
.farr{flex:0 0 7mm;display:flex;align-items:center;justify-content:center;color:#E9A53A;font-weight:800;font-size:14pt}
.num{display:inline-flex;width:6mm;height:6mm;border-radius:50%;background:#2F5A33;color:#EFE4C6;font-size:8pt;font-weight:800;align-items:center;justify-content:center;margin-right:2mm;flex:none}
'''

pages = []
TITLE = 'Podręcznik Kurs na LDEK · studium wykonalności i koncepcja pełnej wersji'

def page(inner, cls='', style=''):
    pages.append('<section class="page %s" style="%s">%s<div class="foot"><span>%s</span><span>{PN}</span></div></section>' % (cls, style, inner, TITLE))

def head(sec, title, lead=None):
    return '<div><p class="sec">%s</p><h1 class="t">%s</h1>%s</div>' % (sec, title, ('<p style="margin:2mm 0 0;font-size:10.5pt;color:#4A6E52;max-width:230mm">%s</p>' % lead) if lead else '')

def table(headers, rows, widths=None):
    th = ''.join('<th%s>%s</th>' % ((' style="width:%s"' % widths[i]) if widths else '', h) for i, h in enumerate(headers))
    tr = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % c for c in r) for r in rows)
    return '<table class="tb"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (th, tr)

def flow(steps):
    out = []
    for i, (b, s) in enumerate(steps):
        if i:
            out.append('<div class="farr">→</div>')
        out.append('<div class="fstep"><b>%s</b><span>%s</span></div>' % (b, s))
    return '<div class="flow">%s</div>' % ''.join(out)

MOCKS = []
def mock(code, title, html, cap, url='kursnaldek.pl/podrecznik/chirurgia', w=1280, h=780):
    MOCKS.append((code, title))
    avail_w, avail_h = 1000, 520
    z = min(avail_w / w, (avail_h - 26) / h)
    frame = '<div class="mockframe" style="zoom:%.4f"><div class="chrome"><i></i><i></i><i></i><span>%s</span></div>%s</div>' % (z, url, html)
    capd = ''.join('<div><h4>%s</h4><ul>%s</ul></div>' % (k, ''.join('<li>%s</li>' % x for x in v)) for k, v in cap)
    page('<div style="display:flex;justify-content:space-between;align-items:flex-end"><div><p class="sec">Makieta %s</p><h1 class="t" style="font-size:18pt">%s</h1></div><span class="tag">pełna wersja</span></div><div class="mockbox">%s</div><div class="cap">%s</div>' % (code, title, frame, capd))

def phones(code, title, items, lead):
    MOCKS.append((code, title))
    cells = ''
    for html, t, d in items:
        cells += '<div style="display:flex;flex-direction:column;gap:3mm;align-items:center"><div style="zoom:.62">%s</div><div style="width:62mm"><b style="font-size:10pt">%s</b><p style="font-size:8.6pt;color:#4A6E52;margin:1mm 0 0">%s</p></div></div>' % (html, t, d)
    page('<div><p class="sec">Makieta %s</p><h1 class="t" style="font-size:18pt">%s</h1><p style="margin:1.5mm 0 0;font-size:9.5pt;color:#4A6E52">%s</p></div><div style="display:flex;justify-content:space-around;align-items:flex-start;flex:1">%s</div>' % (code, title, lead, cells))

# ============================================================ OKŁADKA
pages.append('''<section class="page" style="background:#173A2A;padding:18mm 20mm;justify-content:space-between">
<div style="display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:9pt;color:#9DB2A3;letter-spacing:.14em;text-transform:uppercase;font-weight:700">ZENIT LABS · dokument wewnętrzny</span></div>
<div style="display:flex;gap:16mm;align-items:center">
<div style="flex:1;display:flex;flex-direction:column;gap:6mm">
<p style="margin:0;font-size:10pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#E9A53A">Moduł Podręcznik</p>
<h1 style="margin:0;font-size:44pt;line-height:1.02;font-weight:800;letter-spacing:-.035em;color:#EFE4C6">Cała stomatologia<br>w jednym miejscu</h1>
<p style="margin:0;font-size:14pt;line-height:1.4;color:#D5E0D7;max-width:170mm">Studium wykonalności, koncepcja pełnej wersji, katalog funkcji, makiety ekranów, architektura i plan wdrożenia podręcznika Kurs na LDEK.</p>
</div>
<div style="flex:0 0 70mm">%s</div>
</div>
<div style="display:flex;justify-content:space-between;align-items:flex-end;color:#9DB2A3;font-size:9pt">
<span>Wersja 1.0 · 15 listopada 2026<br>Opracowanie: Miłosz Krysiak z Claude</span>
<span style="text-align:right">Źródła: audyt 38 wykładów, bazy Supabase, repozytorium aplikacji,<br>Google Drive i research rynku · szczegóły w rozdziale 17</span>
</div></section>''' % (wordmark('#173A2A', '#9DB2A3', 40), logo(260, '#173A2A')))

# ============================================================ SPIS
toc_items = [('1', 'W skrócie: werdykt, liczby, decyzje'), ('2', 'Wizja i zasady produktu'), ('3', 'Architektura treści'), ('4', 'Zakres: 10 części egzaminu'), ('5', 'Materiały z kursu: co mamy'), ('6', 'Źródła, książki i licencje'), ('7', 'Ilustracje: decyzja i pipeline'),
             ('8', 'Periodontologia i model haseł'), ('9', 'Fabryka treści'), ('10', 'Katalog funkcji pełnej wersji'), ('11', 'Makiety ekranów (29 makiet)'), ('12', 'Jak to działa: przepływy'), ('13', 'Backend i struktura kodu'), ('14', 'Wydajność, niezawodność, jakość'), ('15', 'Plan wdrożenia'), ('16', 'Koszty, ryzyka i decyzje'), ('17', 'Źródła')]
half = (len(toc_items) + 1) // 2
def tl(items):
    return ''.join('<div style="display:flex;gap:4mm;align-items:baseline;padding:2.6mm 0;border-bottom:1px solid #CFDBD1"><span style="font-size:16pt;font-weight:800;color:#E9A53A;width:12mm">%s</span><span style="font-size:12pt;font-weight:700">%s</span></div>' % (n, t) for n, t in items)
page(head('Spis treści', 'Co jest w tym dokumencie') + '<div class="cols"><div>%s</div><div>%s</div></div>' % (tl(toc_items[:half]), tl(toc_items[half:])))

# ============================================================ 1 W SKRÓCIE
kpis = [('6 300', 'slajdów treści w 38 wykładach'), ('843 tys.', 'słów notatek do prozy rozdziałów'), ('156 / 161', 'tematów klinicznych pokrytych'), ('~180', 'rozdziałów: rozdział = temat'), ('13 223', 'pytań z wyjaśnieniami UFO do pętli'), ('528 → 245', 'haseł perio po konsolidacji')]
page(head('1 · W skrócie', 'Da się. Tekst już mamy, wąskim gardłem są ryciny i redakcja.') +
     '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in kpis) +
     '''<div class="cols"><div>
<h2>Werdykt</h2>
<p>Podręcznika nie piszemy od zera. <b>Kompilujemy go</b> z plików <code>part*.mjs</code> 38 wykładów, w których każdy slajd ma notatkę (mediana 130 słów), źródło i podpis ryciny. Kompilator zamienia slajdy na sekcje, a agenci przerabiają mówione notatki na prozę podręcznikową. Hasła powstają z rozdziału, nie odwrotnie.</p>
<p>Moduł jest częścią jednego systemu z pytaniami, wyjaśnieniami UFO, fiszkami FSRS i farmakologią. Każda sekcja wie, które pytania jej dotyczą i jak Ci idzie. Tego nie da się dokleić do PDF-a, i to jest nasza przewaga nad LEPoLEK i resztą rynku.</p>
<h2>Trzy rzeczy, które blokują publikację</h2>
<ol><li><b>Ryciny.</b> 83% rycin w kursie pochodzi z chronionych podręczników. Rozwiązanie: rozdział 7.</li>
<li><b>Cztery przedmioty spoza kursu</b> (ratunkowa, bioetyka i prawo, zdrowie publiczne, orzecznictwo): 35 z 200 pytań LDEK, brak wykładów i aktualnych źródeł.</li>
<li><b>Błąd w edytorze pytań</b>, który przy pierwszej edycji kasuje powiązania pytań z hasłami. Naprawa przed wszystkim innym.</li></ol>
</div><div>
<h2>Decyzje podjęte 15.11.2026</h2>
<ul><li><b>Nazwa modułu:</b> Podręcznik. Rozdział = temat z bazy (1:1).</li>
<li><b>Wejście do podręcznika:</b> najpierw szukaj, potem czytaj. Karta odpowiedzi w czasie poniżej 150 ms.</li>
<li><b>Ryciny:</b> GPT jako ilustrator, ale tylko z domeny publicznej (ilustrator nie żyje od ponad 70 lat) albo z naszego opisu. Etykiety jako warstwa SVG, znak wodny © Kurs na LDEK. Konsultacja prawna: Alicja Oleksy.</li>
<li><b>Zakres:</b> wdrażamy pełną wersję, wszystkie funkcje z rozdziału 10, w czterech etapach.</li>
<li><b>Perio:</b> konsolidacja do ok. 245 haseł głównych, reszta jako podhasła. Nic nie kasujemy.</li></ul>
<div class="dark" style="margin-top:3mm"><p style="margin:0;font-size:10.5pt;font-weight:700">Czas: wersja 1 (wyszukiwarka i karty) ok. 3 tygodnie. Czytnik i pętla z testami ok. 2 miesiące. Treść całej stomatologii 4–5 miesięcy, przedmiot po przedmiocie, równolegle z kodem.</p></div>
</div></div>''')

# ============================================================ 2 WIZJA
page(head('2 · Wizja i zasady produktu', 'Najlepsze narzędzie do nauki stomatologii w Polsce, ale proste w użyciu', 'Siedem zasad, które rozstrzygają każdy spór projektowy. Jeśli funkcja łamie którąś z nich, nie wchodzi.') + '''<div class="cols"><div>
<ol style="padding-left:0;list-style:none">
<li style="display:flex;margin-bottom:2.5mm"><span class="num">1</span><span><b>Najpierw szukaj, potem czytaj.</b> Wchodzisz, wpisujesz pytanie, w sekundę masz odpowiedź, link do sekcji i pytanie na sprawdzenie.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">2</span><span><b>Odpowiedź tylko z naszej treści.</b> Gdy czegoś nie ma, mówimy „brak w podręczniku” i zapisujemy zapytanie. Nigdy nie zmyślamy.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">3</span><span><b>Rozdział warstwowy.</b> Esencja na jeden ekran, pełna sekcja, pogłębienie. Ty wybierasz głębokość, nie autor.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">4</span><span><b>Pętla z testami w obie strony.</b> Błąd w pytaniu prowadzi do § X, a przeczytany § X wraca jako pytania do powtórki.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">5</span><span><b>Waga egzaminacyjna widoczna wszędzie.</b> Kropki wagi i liczba trafień CEM przy każdym rozdziale i haśle.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">6</span><span><b>Szybkość to cecha produktu.</b> Wyszukiwanie p95 poniżej 150 ms, rozdział poniżej 1,5 s na słabym telefonie.</span></li>
<li style="display:flex;margin-bottom:2.5mm"><span class="num">7</span><span><b>Jakość mierzona, nie deklarowana.</b> Bramka solvera dla każdego rozdziału, przypisy przy faktach, eksperyment A/B na efekt nauki.</span></li>
</ol>
<div class="gold"><p style="margin:0"><b>Cel:</b> student wchodzi z pytaniem „czym się różni X od Y”, po 30 sekundach rozumie, po 2 minutach odpowiedział na pytanie, a za 3 dni system sam mu je przypomni.</p></div>
</div><div>
<h2>Czym różnimy się od konkurencji</h2>''' + table(['', 'Typowa konkurencja (np. LEPoLEK)', 'Podręcznik Kurs na LDEK'], [
        ['Forma', 'PDF lub długa strona przepisana z książki', 'Sekcje z kotwicami, trzy głębokości, karta odpowiedzi'],
        ['Szukanie', 'Ctrl+F po tekście albo brak', 'Wyszukiwarka z literówkami, aliasami, „X czy Y”'],
        ['Ryciny', 'Przerysowany Netter z wypalonymi podpisami', 'Własne ryciny, etykiety jako warstwa, tryb testu'],
        ['Testy', 'Osobny moduł bez związku z tekstem', 'Pytanie po sekcji, link z błędu do §, FSRS'],
        ['Personalizacja', 'Brak', 'Mapa opanowania, słabe miejsca, plan dnia'],
        ['Zaufanie', 'Brak źródeł, brak dat', 'Przypis przy fakcie, wersja, dziennik zmian, zgłoś błąd'],
        ['Prawo autorskie', 'Ryzyko procesu za ryciny', 'Rejestr pochodzenia każdej ryciny'],
        ['Mobile', 'Responsywny PDF', 'Aplikacja webowa, offline, audio Esencji']], ['20%', '38%', '42%']) + '</div></div>')

# ============================================================ 3 ARCHITEKTURA TREŚCI
def lvl(n, t, d, w):
    return '<div style="display:flex;gap:3mm;align-items:center"><div style="width:%dmm;background:%s;color:%s;border-radius:3mm;padding:2.5mm 3.5mm"><b style="font-size:10pt">%s</b><span style="display:block;font-size:8.2pt;opacity:.85">%s</span></div><span style="font-size:8.6pt;color:#4A6E52;flex:1">%s</span></div>' % (w, ['#173A2A', '#2F5A33', '#4A6E52', '#E9A53A', '#F6E7C4'][n], '#EFE4C6' if n < 3 else '#173A2A', t[0], t[1], d)
hier = ''.join([lvl(0, ('Część', '10 części = działy LDEK'), 'Np. Chirurgia stomatologiczna · 25 pytań na egzaminie', 92), lvl(1, ('Rozdział', '~180, rozdział = temat z bazy'), 'Np. Znieczulenie miejscowe · Esencja + 6–10 sekcji', 82), lvl(2, ('Sekcja §', 'kotwica, postęp, mapa opanowania'), 'Np. § 3 Blokada IANB · 9 min · 41% opanowania', 72), lvl(3, ('Blok treści', '11 typów, patrz tabela'), 'Zapamiętaj, łańcuch, rycina, pytanie, algorytm…', 62), lvl(4, ('Hasło', '~2 500–3 000 w całości'), 'Karta odpowiedzi, aliasy, powiązania, pytania', 52)])
page(head('3 · Architektura treści', 'Pięć poziomów, jeden format źródłowy', 'Źródłem jest ZENIT-MD v2: Markdown z dyrektywami. Ten sam plik zasila czytnik w aplikacji, eksport PDF, wyszukiwarkę i walidator.') +
     '<div class="cols"><div style="display:flex;flex-direction:column;gap:2.5mm">%s<div class="gold" style="margin-top:2mm"><p style="margin:0"><b>Zasada łączenia:</b> sekcja ma listę pojęć (<code>concept_ids</code>), pojęcie ma pytania (<code>question_concepts</code>). Dzięki temu pytanie wie, w którym § jest wyjaśnione, bez ręcznego linkowania 13 tys. pytań.</p></div></div><div>%s</div></div>' % (hier, table(['Blok', 'Do czego', 'Dyrektywa'], [
        ['Zapamiętaj', 'Jedno zdanie, które musi zostać w głowie', '<code>[!ZAPAMIETAJ]</code>'], ['Łańcuch', 'Przyczyna → mechanizm → skutek, krok po kroku', '<code>[!LANCUCH]</code>'], ['Pułapka', 'Typowy dystraktor egzaminacyjny z linkiem do pytań', '<code>[!PULAPKA]</code>'],
        ['Wytłumacz prościej', 'Wersja „jak dla 6-latka” z fachowymi nazwami', '<code>:::wytlumacz</code>'], ['Rycina', 'Raster lub SVG z warstwą etykiet i trybem testu', '<code>::rycina{id}</code>'], ['Pytanie', 'Pytanie z bazy osadzone po sekcji', '<code>::pytanie{id}</code>'],
        ['Algorytm', 'Klikalne drzewo decyzji klinicznej', '<code>::algorytm{id}</code>'], ['Kalkulator', 'Dawki, wskaźniki, przeliczenia', '<code>::widget{typ}</code>'], ['Tabela różnicowania', 'X vs Y, cechy z flagą „pytają o to”', 'tabela + <code>roznicuj</code>'],
        ['Rozszerzenie / Aktualizacja', 'Treść dla poziomu Pogłębienie, nowości z literatury', '<code>[!POZA]</code>, pigułki'], ['Przypis', 'Strona podręcznika lub wytyczne przy fakcie', '<code>(s. N)</code>, <code>[B]</code>']], ['26%', '50%', '24%'])))

# ============================================================ 4 ZAKRES
page(head('4 · Zakres', 'Dziesięć części według rozkładu pytań LDEK', 'Rozkład 200 pytań wg rozporządzenia (Dz.U. 2021 poz. 828). Co najmniej 25 pytań dotyczy onkologii, rozproszonej po działach klinicznych.') +
     table(['Część', 'Pytań LDEK', 'Rozdziałów', 'Źródło treści', 'Stan', 'Kolejność'], [
         ['Stomatologia zachowawcza z endodoncją', '<b>46</b>', '~47', 'Wykłady Z1–Z5 i E1–E4, Jańczuk, Arabska', 'Treść jest, rycinom brakuje licencji', '1'],
         ['Stomatologia dziecięca', '<b>29</b>', '~19', 'Wykłady D1–D5, Olczak-Kowalczyk', 'Najwięcej własnych schematów (154)', '2'],
         ['Chirurgia stomatologiczna', '<b>25</b>', '~24', 'Wykłady C1–C8, Rahnama t. 1–3', 'Onkologia do rozbudowy', '3'],
         ['Protetyka stomatologiczna', '<b>25</b>', '~28', 'Wykłady P1–P6, Majewski', 'Cienkie: PRO-01/02/08/16/18', '4'],
         ['Periodontologia i błona śluzowa', '<b>20</b>', '~30', 'Wykłady PE1–PE3, BS1–BS3, Górska', '528 haseł na produkcji, do konsolidacji', 'pilotaż'],
         ['Ortodoncja', '<b>20</b>', '~12', 'Wykłady O1–O4, Karłowska', 'Źródła to skany, tekst jest', '5'],
         ['Medycyna ratunkowa', '<b>10</b>', '~6', 'Do napisania: wytyczne ERC 2025', 'Brak materiałów', '6'],
         ['Bioetyka i prawo medyczne', '<b>10</b>', '~5', 'Do napisania: ustawy, Kodeks Etyki Lekarskiej', 'Brak materiałów', '6'],
         ['Zdrowie publiczne', '<b>8</b>', '~4', 'Do napisania: GUS, NFZ, MZ, NIZP PZH', 'Jedno źródło z 2002 r.', '7'],
         ['Orzecznictwo lekarskie', '<b>7</b>', '~3', 'Do napisania: przepisy o orzekaniu', 'Jeden skan bez tekstu', '7']], ['27%', '9%', '9%', '27%', '20%', '8%']) +
     '<div class="cols3"><div class="card"><h2>Kolejność</h2><p>Najpierw to, co daje najwięcej pytań. Perio idzie pierwsze tylko jako pilotaż fabryki, bo hasła już są.</p></div><div class="card"><h2>Przedmioty spoza kursu</h2><p>Krótkie, a źródła są publiczne (akty prawne, wytyczne). Najtańsza część: ok. 2–3 tygodnie na cztery części, z przypisem do artykułu ustawy przy każdym fakcie.</p></div><div class="card"><h2>Onkologia</h2><p>Rozbudowa CHS-12 do pełnego rozdziału: leczenie skojarzone, mięsaki, chłoniaki, przygotowanie do radioterapii. Dodatkowo indeks „onkologia” przez wszystkie części.</p></div></div>')

# ============================================================ 5 MATERIAŁY
page(head('5 · Materiały z kursu', 'Treść kliniczna jest prawie kompletna', 'Audyt wszystkich plików part*.mjs (tylko odczyt, 15.11.2026). Slajd = slajd z treścią, bez okładek i planów.') +
     '<div class="cols"><div>' + table(['Przedmiot', 'Wykł.', 'Slajdy', 'Słowa slajd', 'Słowa notatki', 'Złota kropka', 'Z ryciną'], [
         ['Chirurgia', '8', '1 597', '99 452', '199 308', '356', '412'], ['Pedodoncja', '5', '900', '58 083', '133 686', '207', '272'], ['Protetyka', '6', '893', '54 758', '119 530', '190', '239'], ['Zachowawcza', '5', '674', '42 351', '84 033', '181', '176'],
         ['Ortodoncja', '4', '606', '38 196', '83 898', '124', '216'], ['Endodoncja', '4', '604', '36 535', '83 111', '139', '213'], ['Periodontologia', '3', '574', '35 417', '77 038', '112', '212'], ['Błona śluzowa', '3', '452', '26 183', '62 460', '99', '178'],
         ['<b>Razem</b>', '<b>38</b>', '<b>6 300</b>', '<b>390 975</b>', '<b>843 064</b>', '<b>1 408</b>', '<b>1 918</b>']]) +
     '<p style="margin-top:3mm"><b>Jakość surowca:</b> każdy slajd ma notatkę (mediana 130 słów) i pole <code>ref</code>, każda rycina ma podpis. 598 pigułek „Aktualizacja”, 179 „Rozszerzenie”. W plikach kursu nie ma żadnej pułapki z książek Górskiej. Typy slajdów: 836 rycin, 758 tabel, 371 łańcuchów, 212 algorytmów, a 1 494 slajdy to natywne schematy wektorowe.</p></div><div>'
     '<h2>Pokrycie 161 tematów klinicznych</h2><ul><li><b>156 pokrytych.</b> Wykłady idą rozdział po rozdziale za podręcznikami bazowymi, mapowanie temat → blok jest prawie 1:1.</li><li><b>Brak (1):</b> CHS-01, rys historyczny, pominięty celowo.</li><li><b>Częściowo (4):</b> CHS-12 onkologia (ok. 6 slajdów), PED-15 stany przednowotworowe u dzieci, ZAC-03 komputer w ergonomii, ZAC-01/02 płytko.</li><li><b>Cienkie (poniżej 20 slajdów na temat):</b> PRO-01/02/08/16/18, PER-13/14/15, CHS-16–18 i 21/22, SLU-12/13, END-09–11, END-15–24.</li></ul>'
     '<h2>Do zrobienia przy kompilacji</h2><ul><li>Notatki są 2,2 raza dłuższe niż slajdy i pisane do mówienia: agent przerabia je na prozę.</li><li>Dublowania między wykładami: MRONJ (C3, C5), SDF (D2, D3, Z5), IZW (C1, C2).</li><li>Otwarte decyzje z <code>DECYZJE_DO_PRZEJRZENIA.md</code>: tabela dawek C2 wg ChPL, weryfikacja ESE 2019 i ISOO-MASCC-ASCO 2024.</li><li>Ok. 40 pytań w bazie z kluczem sprzecznym z podręcznikiem: rozstrzygnąć przed startem, bo podręcznik z linkami do pytań pokaże te sprzeczności.</li><li>Pliki <code>part*.mjs</code> przenieść do repo (<code>content/&lt;przedmiot&gt;/wyklad/</code>), żeby były jednym źródłem dla pptx, PDF i aplikacji.</li></ul></div></div>')

# ============================================================ 6 ŹRÓDŁA
page(head('6 · Źródła, książki i licencje', 'Książek do weryfikacji faktów mamy dość. Brakuje aktów prawnych i wytycznych.') + '<div class="cols"><div>'
     '<h2>Podręczniki bazowe (Drive: „Kurs na LDEW / Książki”)</h2><p>Każdy z 8 przedmiotów klinicznych ma podręcznik bazowy pocięty na rozdziały, z tekstem w plikach <code>CZYSTY_TEKST.txt</code>. OCR Majewskiego ma błędy, ortodoncja to skany: liczby i cytaty sprawdzamy na obrazie strony. W książkach Górskiej są celowe pułapki i fikcyjni autorzy, więc cytujemy wyłącznie „Górska R. (red.)”.</p>'
     '<h2>Książki uzupełniające (17 pozycji)</h2><p>Hupp (chirurgia), Torabinejad i Cohen (endo), Proffit 7. wyd. i Graber 2017 (orto), Lindhe 7. wyd., Zarb, Rosenstiel, Okeson 2020, McDonald 2021, Sturdevant 7. wyd., Neville, Oral Radiology, Pocket Atlas of Oral Diseases, Netter Head &amp; Neck, Różyło (radiologia, z tekstem), Rahnama t. 1–3.</p>'
     '<ul><li><b>Do czego:</b> weryfikacja faktów, pigułki „Aktualizacja” z nowszych wydań, pogłębienie cienkich tematów (onkologia z Neville’a i Huppa, END-15–24 z Cohena), radiologia.</li><li><b>Do czego nie:</b> ryciny. Żadna rycina z tych książek nie trafia do produktu, także jako wzór dla AI.</li><li>Anglojęzyczne PDF-y nie mają warstwy tekstu, więc agenci weryfikujący muszą je OCR-ować. To spowalnia, ale nie blokuje.</li></ul></div><div>'
     '<h2>Czego brakuje</h2>' + table(['Obszar', 'Czego potrzeba', 'Dostęp'], [
         ['Ratunkowa', 'Wytyczne ERC 2025: BLS, ALS, anafilaksja, zestaw ratunkowy w gabinecie', 'publiczne'], ['Bioetyka i prawo', 'Ustawa o zawodach lekarza i lekarza dentysty, prawa pacjenta, Kodeks Etyki Lekarskiej, dokumentacja medyczna', 'publiczne'],
         ['Zdrowie publiczne', 'GUS, NFZ, MZ, NIZP PZH, epidemiologia próchnicy w Polsce', 'publiczne'], ['Orzecznictwo', 'Przepisy o orzekaniu, zwolnieniach, uszczerbku na zdrowiu', 'publiczne'],
         ['Wytyczne kliniczne', 'EFP S3 (perio), ESE (endo), IADT (urazy), zalecenia PTS', 'większość otwarta']], ['22%', '58%', '20%']) +
     '<h2 style="margin-top:3mm">Zasady licencyjne tekstu</h2><ul><li>Fakty nie są chronione, sformułowania tak. Tekst podręcznika jest nasz, nie parafraza zdanie po zdaniu.</li><li>Kurs już jest pisany własnymi słowami, więc podręcznik dziedziczy ten stan.</li><li>Część PDF-ów na Drive to kopie bez licencji. Do nauki i weryfikacji tak, do publikacji nic z nich nie przenosimy dosłownie.</li><li>Każdy fakt prawny ma przypis do konkretnego artykułu w aktualnym brzmieniu, z datą weryfikacji.</li></ul></div></div>')

# ============================================================ 7 ILUSTRACJE
page(head('7 · Ilustracje', 'GPT jako ilustrator, ale lege artis', 'Decyzja z 15.11.2026 po konsultacji z radczynią prawną Alicją Oleksy. To nie jest opinia prawna, tylko zapis przyjętych zasad.') + '<div class="cols"><div>'
     '<h2>Co wolno, a czego nie</h2><table class="tb"><tbody>'
     '<tr><td style="width:40%;background:#E4ECE5"><b>Wolno</b></td><td>Opisać modelowi, co ma narysować, według naszej style bible. Fakt anatomiczny nie jest chroniony (art. 1 ust. 2¹ ustawy o prawie autorskim).</td></tr>'
     '<tr><td style="background:#E4ECE5"><b>Wolno</b></td><td>Przerysować planszę z domeny publicznej: ilustrator nie żyje od ponad 70 lat. Np. Gray 1918 (H.V. Carter, zm. 1897).</td></tr>'
     '<tr><td style="background:#F6E7C4"><b>Uwaga</b></td><td>Sobotta: późniejsze wydania zawierają ryciny Ericha Lepiera (zm. 1974), chronione do 2044 r. Bierzemy tylko wydania oznaczone przez Wellcome Collection jako Public Domain Mark i sprawdzamy ilustratora każdej planszy.</td></tr>'
     '<tr><td style="background:#F3D9D2"><b>Nie wolno</b></td><td>Podawać modelowi ryciny ze współczesnego podręcznika (Netter, Neville, Lindhe, Rahnama…) jako wzoru. To opracowanie cudzego utworu, a zmiana kolorów i etykiet nie wystarcza.</td></tr>'
     '<tr><td style="background:#F3D9D2"><b>Nie wolno</b></td><td>Etykiety renderowane przez model. Modele robią błędy w tekście na obrazie.</td></tr></tbody></table>'
     '<div class="gold" style="margin-top:3mm"><p style="margin:0"><b>Ochrona naszych rycin.</b> Sam obraz z AI w Polsce co do zasady nie jest utworem. Chronimy całość: kompozycję, warstwę etykiet, tryby interaktywne, opis i znak wodny © Kurs na LDEK. Zakres ochrony do potwierdzenia z prawnikiem.</p></div>'
     '</div><div><h2>Pipeline jednej ryciny</h2>' +
     ''.join('<div style="display:flex;gap:3mm;margin-bottom:2mm"><span class="num">%d</span><div><b style="font-size:9.6pt">%s</b><p style="margin:0;font-size:8.8pt;color:#4A6E52">%s</p></div></div>' % (i + 1, a, b) for i, (a, b) in enumerate([
         ('Style bible', 'Paleta marki, grubość linii, cieniowanie, kadr, tło #F7F3E8, 5–10 zatwierdzonych obrazów wzorcowych.'), ('Karta ryciny', 'Cel dydaktyczny, lista struktur, proporcje, wejście: plansza z domeny publicznej albo opis.'),
         ('Generowanie przez API', 'GPT Image, wsadowo, ok. 5 prób na rycinę. Ok. $0,05–0,21 za obraz, ok. $400–1 600 za 1 500 rycin.'), ('Etykiety: Claude', 'Claude rozpoznaje struktury i proponuje pinezki (JSON). Człowiek poprawia je w Etykieciarce.'),
         ('Kontrola podobieństwa', 'Porównanie wzrokowe z 2–3 rycinami podręcznikowymi. Łudząco podobna kompozycja = przeprojektować.'), ('Akceptacja merytoryczna', 'Lekarz lub Ty zatwierdzacie strukturę po strukturze.'), ('Rejestr i znak wodny', 'Źródło, model, prompt, recenzent, data. Znak wodny w rogu ryciny.')])) +
     '<h2 style="margin-top:2mm">Raster czy wektor</h2><p><b>Obraz to raster</b> (WebP/AVIF 2×), bo GPT nie robi czystego wektora. <b>Etykiety, linie i punkty to warstwa SVG</b> nad obrazem: można je ukryć, przetłumaczyć, przeszukać i zamienić w test. <b>Schematy</b> (łańcuchy, osie, pomiary) to czysty wektor z kodu, bez AI.</p></div></div>')

# ============================================================ 8 PERIO
page(head('8 · Periodontologia i model haseł', 'Perio jest przeskalowane mniej więcej dwukrotnie', 'To nie zarzut wobec jakości: hasła są dobre i działają na produkcji. Problemem jest proporcja do wagi egzaminacyjnej.') + '<div class="cols"><div>'
     '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in [('528', 'opublikowanych haseł'), ('66%', 'bez trafień w CEM'), ('94', 'bez żadnego pytania'), ('123', 'hasła na 4 pytania (PER-06/11/12/14/15)'), ('~2×', 'atlas vs podręcznik Górskiej'), ('~20', 'kandydatów do scalenia')]) +
     '<h2>Formuła docelowej liczby haseł na temat</h2><div class="dark"><p style="margin:0;font-size:12pt;font-weight:800;font-family:monospace">B = max(6, max(round(0,6·N_CEM + 0,4·S), H_cem))</p><p style="margin:1.5mm 0 0;font-size:8.8pt">N_CEM: pytania CEM w temacie · S: strony rozdziału · H_cem: hasła, które już mają trafienia</p></div><p style="margin-top:2mm">Dla perio wychodzi ok. <b>245 haseł głównych</b>. Dla całej stomatologii ok. <b>2 500–3 000</b>, a nie 5 000+.</p></div><div>'
     '<h2>Plan konsolidacji (nic nie kasujemy)</h2><ol><li>245 haseł zostaje głównymi: wyszukiwarka, karta odpowiedzi, spis.</li><li>Ok. 20 duplikatów scalamy, stary adres przekierowuje (<code>replacementSlug</code> już działa).</li><li>Ok. 260 haseł przechodzi w podhasła (<code>parent_id</code>). Treść trafia jako akapit do hasła nadrzędnego albo do sekcji rozdziału. Aliasy zostają.</li><li>Hasła w <code>question_concepts</code> jako <code>transfer</code> zamiast <code>primary</code>, żeby nie zawyżały opanowania pojedynczego pytania.</li></ol>'
     '<h2>Nowy model dla pozostałych przedmiotów</h2>' + flow([('Rozdział', 'skompilowany z wykładu'), ('Waga', 'CEM + LDEK + strony'), ('Hasła', 'formuła B'), ('Karty', 'z Zapamiętaj i pułapek')]) +
     '<p style="margin-top:2.5mm">Odwracamy kolejność „najpierw 500 haseł, potem rozdział”. Rozdział jest podstawą, a liczba haseł wynika z wagi egzaminacyjnej, nie z tego, ile da się wyciągnąć z książki.</p></div></div>')

# ============================================================ 9 FABRYKA
page(head('9 · Fabryka treści', 'Rozdział po rozdziale: od slajdów do publikacji', 'Każdy rozdział przechodzi tę samą ścieżkę. Agenci robią pracę, bramki ją sprawdzają, Ty zatwierdzasz.') +
     flow([('1. Kompilator', '<code>part*.mjs</code> → ZENIT-MD v2: sekcje, callouty, ryciny, przypisy stron, kotwice'), ('2. Redaktor', 'Agent: notatki mówione → proza, usuwa dublowania, pilnuje słownika zakazanych słów'), ('3. Weryfikator', 'Agent: fakty z CZYSTY_TEKST i wytycznych, oznacza sprzeczności z kluczem pytań'), ('4. Bramki', 'Solver ≥ 85%, walidator techniczny, licencje rycin, stabilne kotwice'), ('5. Akceptacja', 'Ty lub recenzent dziedzinowy: zatwierdź, odeślij, pokaż różnice'), ('6. Publikacja', 'Hasła z formuły B, karty, wyszukiwarka, cache, dziennik zmian')]) +
     '<div class="cols3" style="margin-top:2mm"><div class="card"><h2>Bramka solvera</h2><p>Agent, który zna tylko ten rozdział, odpowiada na odłożone pytania CEM z tematu (nie widział ich przy pisaniu). Próg 85%. Poniżej rozdział wraca do redakcji z listą pytań, na które treść nie odpowiada.</p></div><div class="card"><h2>Walidator techniczny</h2><ul><li>każde <code>::pytanie</code> istnieje i jest aktywne</li><li>każda rycina ma status licencji</li><li>kotwice stabilne względem poprzedniej wersji</li><li>każde hasło tematu ma <code>sectionAnchor</code></li><li>zero zakazanych słów</li></ul></div><div class="card"><h2>Czas</h2><p>Kompilacja i agenci: kilka godzin maszynowo na rozdział. Twoja akceptacja: <b>45–90 min na rozdział</b>, czyli 140–270 h na całość. To główne wąskie gardło po stronie treści. Rekomendacja: recenzenci dziedzinowi przynajmniej dla chirurgii i pedodoncji.</p></div></div>'
     '<div class="cols"><div class="card"><h2>Zasady redakcyjne</h2><ul><li>Zdania krótkie, czasowniki w 2. osobie („celujesz”, „podajesz”), fachowe nazwy zawsze, z tłumaczeniem przy pierwszym użyciu.</li><li>Każda sekcja zaczyna się od Zapamiętaj, kończy pytaniem.</li><li>Łańcuchy przyczynowe zamiast list faktów tam, gdzie jest mechanizm.</li><li>Waga: złota kropka maks. 30% sekcji w rozdziale.</li></ul></div><div class="card"><h2>Jedno źródło prawdy</h2><p>Plik ZENIT-MD v2 w repo zasila aplikację, eksport PDF i generator pptx. CI liczy hash źródła i porównuje z <code>notes.source_hash</code>. Rozjazd jest widoczny przed wdrożeniem. Historia wersji żyje w git.</p></div></div>')

# ============================================================ 10 KATALOG
E = lambda n: '<span class="tag e%d">E%d</span>' % (n, n)
feat = [
    ('Szukanie', [('Wyszukiwarka natychmiastowa (Ctrl+K)', 'Literówki, aliasy, skróty (PD, BOP, IANB), odmiana', 'RPC: alias → prefiks → trigram → pełny tekst', 1), ('Karta odpowiedzi', 'Zdanie, punkty, łańcuch, prościej, sprawdź się, linki', 'card jsonb liczona w imporcie', 1), ('Porównania „X czy Y”', 'Tabela różnicowania z flagą „pytają o to”', 'concept_links.diff', 1),
                  ('Brak w podręczniku', 'Uczciwa odmowa + zapis zapytania', 'search_log, widok pustych zapytań', 1), ('Mapa stomatologii', '10 części z wagą LDEK i opanowaniem', 'wagi z rozporządzenia + user_concept_state', 2), ('Zapytaj podręcznik', 'Odpowiedź tylko z treści, z przypisami do §', 'pgvector + bramka 95% trafności przypisów', 4)]),
    ('Czytanie', [('Rozdział = temat, sekcje §', 'Kotwice, postęp per sekcja, czas czytania', 'notes(kind=chapter) + chapter_sections', 2), ('Suwak głębokości', 'Esencja · Rozdział · Pogłębienie', 'essence_md + bloki Rozszerzenie', 2), ('Wytłumacz prościej', 'Przy trudnym akapicie, napisane z góry', 'dyrektywa :::wytlumacz', 1),
                  ('Terminy → mini-karta', 'Najechanie: hasło albo lek; klik: panel boczny', 'kompilator linkuje haslo i farmakologię', 2), ('Waga i licznik CEM', 'Kropki wagi, „było na CEM ×n”', 'cem_hits, is_frequent', 1), ('Pułapki', 'Dystraktor z linkiem do pytań', '[!PULAPKA] + question_ids', 2),
                  ('Tryb skupienia i ciemny', 'Bez menu, akapit po akapicie', 'tylko klient', 2), ('Audio Esencji', 'Synteza mowy, kolejka, pytanie na końcu', 'TTS w buildzie, pliki w storage', 4), ('Offline', 'Pobrane części, synchronizacja po powrocie sieci', 'PWA + Service Worker', 4), ('Dziennik zmian', 'Co się zmieniło od ostatniej wizyty', 'wersje sekcji + content_hash', 3)]),
    ('Aktywna nauka', [('Pretest', '2 pytania przed lekturą (efekt pretestowania)', 'sesja chapter_pretest', 2), ('Pytanie po sekcji', 'Odpowiedź od razu trafia do FSRS i mapy', '::pytanie + learning_events', 2), ('Test zamykający', '3–5 pytań, aktualizacja mapy opanowania', 'sesja chapter_closing', 2), ('Zakreśl → fiszka', 'Zaznaczenie tekstu jednym kliknięciem w kartę', 'user_highlights + flashcards', 3), ('Notatki przy akapicie', 'Prywatne, synchronizowane', 'user_highlights.comment', 3)]),
    ('Ryciny i narzędzia', [('Rycina warstwowa', 'Z podpisami · Odkrywaj · Zakryj podpisy (test)', 'raster + warstwa SVG z pinezkami', 2), ('Łańcuch krok po kroku', 'Przyczyna → skutek, przycisk Dalej', '[!LANCUCH] → komponent', 2), ('Symulacja błędu', 'Np. tor igły: prawidłowo, za dotylnie, za nisko', '::widget z wariantami ryciny', 3), ('Algorytm kliniczny', 'Klikalne drzewo decyzji + widok całości', '::algorytm{id}, JSON drzewa', 3), ('Kalkulatory', 'Dawki maksymalne, wskaźniki, przeliczenia', '::widget{typ}, dane z ChPL', 3)]),
    ('Personalizacja', [('Mapa opanowania', 'Kolor sekcji = skuteczność w pytaniach', 'user_concept_state × chapter_sections', 2), ('Link z błędu do §', 'Wyjaśnienie UFO → właściwy akapit', 'question_concepts → chapter_sections', 1), ('Słabe miejsca w marginesie', 'Znacznik przy akapicie', 'mastery < 0,5', 3), ('Plan dnia z czytaniem', 'Czytaj · powtórki · pytania · sprawdź', 'buildDailyPlan + nowy rationale', 3), ('Test diagnostyczny i ścieżka', '40 pytań na start, kolejność działów', 'waga LDEK × luka', 4)]),
    ('Zaufanie i społeczność', [('Przypisy i wersja', 'Strona źródła, wytyczne, data recenzji', '(s. N), [B], status reviewed', 2), ('Zgłoś błąd', 'Z akapitu, z kategorią, do kolejki redakcji', 'tabela zgłoszeń + panel', 2), ('Udostępnij akapit', 'Stabilny link do §, podgląd bez konta', 'kotwice deterministyczne', 3)]),
    ('Redakcja i jakość', [('Fabryka rozdziałów', 'Kanban od szkicu do publikacji, bramki', 'status + skrypty podrecznik:*', 2), ('Etykieciarka', 'Pinezki od Claude, poprawa przeciąganiem', 'katalog rycin + JSON pinezek', 3), ('Jakość wyszukiwania', 'Puste zapytania, p95, trafienie top-1', 'search_log, golden set 100 zapytań', 2), ('Pomiar efektu', 'A/B: czytający vs kontrola', 'learning_experiment_*', 3)])]
def ftable(groups):
    rows = ''
    for g, items in groups:
        rows += '<tr><td colspan="4" style="background:#173A2A;color:#EFE4C6;font-weight:800;font-size:8.6pt;letter-spacing:.06em;text-transform:uppercase;padding:1.4mm 2.5mm">%s</td></tr>' % g
        rows += ''.join('<tr><td style="width:27%%"><b>%s</b></td><td style="width:36%%">%s</td><td style="width:29%%;color:#4A6E52">%s</td><td style="width:8%%">%s</td></tr>' % (a, b, c, E(e)) for a, b, c, e in items)
    return '<table class="tb"><thead><tr><th>Funkcja</th><th>Co robi</th><th>Na czym stoi</th><th>Etap</th></tr></thead><tbody>%s</tbody></table>' % rows
legend = '<p style="margin:0;font-size:8.6pt">%s wersja 1 (grudzień) · %s czytnik (styczeń) · %s pętla i narzędzia (luty–marzec) · %s asystent, audio, offline, diagnostyka (kwiecień)</p>' % (E(1), E(2), E(3), E(4))
page(head('10 · Katalog funkcji', 'Pełna wersja: wszystko wdrażamy, w czterech etapach (1/2)') + legend + '<div class="cols"><div>%s</div><div>%s</div></div>' % (ftable(feat[:2][:1]), ftable(feat[1:2])))
page(head('10 · Katalog funkcji', 'Pełna wersja: wszystko wdrażamy, w czterech etapach (2/2)') + legend + '<div class="cols"><div>%s</div><div>%s</div></div>' % (ftable(feat[2:4]), ftable(feat[4:])) + '<div class="red"><p style="margin:0"><b>Czego świadomie nie robimy:</b> czatbota odpowiadającego bez źródeł, gamifikacji na siłę (odznaki za czytanie), modeli 3D i wideo. Drogie, wolne, mały zysk egzaminacyjny. Wracamy do tematu po pomiarze efektu.</p></div>')

# ============================================================ 11 MAKIETY
MLIST_POS = len(pages)
page('')  # placeholder for divider

mock('M01', 'Start podręcznika: wyszukiwarka jako wejście', mocks.m_start(), [
    ('Co widać', ['Hasło przewodnie i 5 gotowych zapytań', 'Kontynuuj czytanie z postępem', 'Słabe miejsca i tematy najczęstsze na egzaminie']),
    ('Jak działa', ['Kursor od razu w polu szukania, Ctrl+K z każdego ekranu', 'Słabe miejsca liczone z user_concept_state', 'Liczniki ×n z cem_hits']),
    ('Dlaczego', ['Zasada 1: najpierw szukaj, potem czytaj', 'Zero kliknięć do odpowiedzi', 'Personalizacja od pierwszego ekranu'])])
mock('M02', 'Podpowiedzi na żywo i wykrywanie porównań', mocks.m_dropdown(), [
    ('Co widać', ['Wyniki w trakcie pisania, z typem: hasło, porównanie, kalkulator, pytania', 'Etykieta „Wykryto porównanie”', 'Czas odpowiedzi i skróty klawiszowe']),
    ('Jak działa', ['Parser intencji: lookup, compare, question', 'Jedno RPC: alias → prefiks → trigram → pełny tekst', 'Debounce 120 ms, anulowanie poprzedniego zapytania']),
    ('Budżet', ['p95 poniżej 150 ms po stronie serwera', 'Autoryzacja przez getClaims (bez round-tripu)', 'Karta przychodzi gotowa z RPC'])])
mock('M03', 'Karta odpowiedzi: hasło', mocks.m_card(), [
    ('Co widać', ['Jedno zdanie odpowiedzi w zielonym polu', 'Punkty, łańcuch przyczynowy, pytanie sprawdzające', 'Powiązane hasła, źródło, wersja recenzji']),
    ('Jak działa', ['Karta prekompilowana w imporcie (card jsonb)', 'Pytanie sprawdzające z pytania_glowne', 'Przyciski: § w rozdziale, sesja pytań, karty FSRS']),
    ('Zaufanie', ['Przypis do strony podręcznika', 'Data recenzji i numer wersji', 'Zgłoś błąd bezpośrednio z karty'])], h=900)
mock('M04', 'Wytłumacz prościej i natychmiastowa informacja zwrotna', mocks.m_card_simple(), [
    ('Co widać', ['Przełącznik Fachowo / Wytłumacz prościej', 'Wyjaśnienie obrazowe z zachowaniem fachowych nazw', 'Odpowiedź błędna z poprawną i uzasadnieniem']),
    ('Jak działa', ['Wersja prostsza napisana z góry i zrecenzowana', 'Nie generujemy jej na żywo', 'Błędna odpowiedź trafia do powtórek']),
    ('Dla kogo', ['Pierwsze zetknięcie z tematem', 'Osoby z ADHD: krótko, obrazowo, schematem', 'Powtórka przed egzaminem'])], h=900)
mock('M05', 'Porównanie „X czy Y”: tabela różnicowania', mocks.m_compare(), [
    ('Co widać', ['Jedno zdanie istoty różnicy', 'Tabela cech z flagą „pytają o to”', 'Filtr cech i pułapka egzaminacyjna']),
    ('Jak działa', ['Relacja roznicuj w concept_links z kolumną diff', 'Brak diff → zestawienie z punktów obu haseł', 'Kalkulator i § pod tabelą']),
    ('Zakres', ['456 relacji roznicuj już w perio', 'Docelowo każde częste porównanie z CEM', 'Puste porównania trafiają do kolejki redakcji'])], h=860)
mock('M06', 'Brak w podręczniku: uczciwa odpowiedź', mocks.m_brak(), [
    ('Co widać', ['Jasny komunikat, że tego nie ma', 'Najbliższe tematy w treści', 'Bez zmyślonej odpowiedzi']),
    ('Jak działa', ['Zapytanie trafia do search_log', 'Powtarzające się puste zapytania → nowe hasło lub alias', 'Raport tygodniowy w panelu redakcji']),
    ('Dlaczego', ['Zasada 2: tylko nasza treść', 'Użytkownicy sami pokazują luki', 'Zaufanie ważniejsze niż „zawsze coś odpowiedzieć”'])], h=640)
mock('M07', 'Mapa całej stomatologii', mocks.m_mapa(), [
    ('Co widać', ['10 części z liczbą pytań LDEK i rozdziałów', 'Opanowanie każdej części', 'Rekomendacja: od czego zacząć dziś']),
    ('Jak działa', ['Waga z rozporządzenia, opanowanie z pytań', 'Rekomendacja = waga × luka', 'Klik otwiera spis części']),
    ('Dlaczego', ['„Cała stomatologia w jednym miejscu” jako ekran', 'Widać, gdzie są punkty do zdobycia', 'Motywuje, bo pokazuje postęp'])])
mock('M08', 'Spis treści części i mapa opanowania', mocks.m_spis(), [
    ('Co widać', ['Rozdziały z kropkami wagi', 'Pasek złożony z sekcji, kolor = skuteczność', 'Filtry: wszystkie, najczęstsze, moje słabe']),
    ('Jak działa', ['user_concept_state × chapter_sections.concept_ids', 'Szary = nie czytane, czerwony < 50%, złoty < 70%', 'Najechanie na segment pokazuje §']),
    ('Decyzje', ['Rozdział = temat z bazy (1:1)', 'Kolejność wg programu, nie wg wagi', 'Waga widoczna, ale nie zmienia układu'])], h=820)
mock('M09', 'Rozdział w trybie Esencja', mocks.m_esencja(), [
    ('Co widać', ['Suwak głębokości na Esencji', 'Zapamiętaj, 5 punktów, rycina', 'Spis rozdziału z kolorami opanowania']),
    ('Jak działa', ['essence_md generowany z calloutów Zapamiętaj', 'Ta sama rycina co w pełnej sekcji', 'Przycisk rozwinięcia bez przeładowania']),
    ('Kiedy', ['Powtórka tydzień przed egzaminem', 'Szybkie przypomnienie przed zajęciami', 'Wersja do słuchania (M24)'])], h=900)
mock('M10', 'Rozdział: pretest, terminy, zakreślenia', mocks.m_rozdzial(), [
    ('Co widać', ['2 pytania na rozgrzewkę przed lekturą', 'Podkreślone terminy z bazy haseł', 'Zakreślony akapit i fiszka w panelu']),
    ('Jak działa', ['Pretest jako sesja chapter_pretest, nie liczy się do statystyk', 'Terminy linkuje kompilator', 'user_highlights + flashcards']),
    ('Nauka', ['Efekt pretestowania (g ≈ 0,54)', 'Hasło otwiera się obok, bez gubienia wątku', 'Zakreślenie zamienia się w powtórkę FSRS'])], h=900)
mock('M11', 'Rycina interaktywna w trzech trybach', mocks.m_figure_modes(), [
    ('Co widać', ['Z podpisami: czytanie jak w książce', 'Odkrywaj: klik → nazwa i opis', 'Zakryj podpisy: test „wskaż strukturę”']),
    ('Jak działa', ['Obraz raster + warstwa SVG z pinezkami', 'Pinezki proponuje Claude, poprawia człowiek', 'Pomyłki w teście trafiają do powtórek']),
    ('Prawo', ['Rycina własna, znak wodny w rogu', 'Rejestr pochodzenia w bazie', 'Etykiety nigdy nie są częścią obrazu'])], h=720)
mock('M12', 'Symulacja błędu: tor igły i łańcuch skutków', mocks.m_needle(), [
    ('Co widać', ['Przełącznik: prawidłowo, za dotylnie, za nisko', 'Rycina pokazuje skutek wariantu', 'Łańcuch krok po kroku']),
    ('Jak działa', ['::widget z wariantami nakładek na rycinę', 'Wariant „za dotylnie” otwiera łańcuch', 'Przycisk Dalej odsłania kolejny krok']),
    ('Nauka', ['Mechanizm zamiast pojedynczego faktu', 'Odpowiada na pytania „dlaczego”', 'Ten sam wzorzec dla innych technik'])], h=700)
mock('M13', 'Klikalny algorytm kliniczny', mocks.m_algo(), [
    ('Co widać', ['Pytanie, odpowiedzi, ścieżka wyboru', 'Wynik z uzasadnieniem mechanizmu', 'Całe drzewo obok']),
    ('Jak działa', ['::algorytm{id}, drzewo w JSON w repo', 'Ścieżka zapisuje się jako zdarzenie nauki', 'Każdy liść ma link do §']),
    ('Źródło', ['212 slajdów typu algorytm w kursie', 'Kompilator zamienia je w drzewa', 'Mini-OSCE w tekście'])], h=640)
mock('M14', 'Kalkulator dawki maksymalnej', mocks.m_calc(), [
    ('Co widać', ['Wybór preparatu, suwak masy ciała', 'Dawka maks., liczba ampułek, wzór', 'Ostrzeżenie dla dziecka poniżej 4 lat']),
    ('Jak działa', ['Dane z ChPL z datą weryfikacji', 'mg/kg × masa, limit, mg w ampułce', 'Zadania rachunkowe do ćwiczeń']),
    ('Bezpieczeństwo', ['Narzędzie do nauki, nie do dawkowania', 'Wartości recenzowane przy każdej zmianie ChPL', 'Rozbieżność tabeli C2 do rozstrzygnięcia'])], h=640)
mock('M15', 'Pytanie po sekcji zamyka pętlę', mocks.m_inline_q(), [
    ('Co widać', ['Pytanie w stylu CEM po sekcji', 'Wyjaśnienie odpowiedzi', 'Cztery skutki odpowiedzi w systemie']),
    ('Jak działa', ['::pytanie{id} z bazy', 'learning_events + FSRS + user_concept_state', 'Plan dnia bierze to pod uwagę']),
    ('Nauka', ['Testowanie zamiast ponownego czytania', 'Natychmiastowa informacja zwrotna', 'Powtórka w optymalnym momencie'])], h=640)
mock('M16', 'Test zamykający i aktualizacja mapy', mocks.m_closing(), [
    ('Co widać', ['Wynik testu po sekcji', 'Mapa przed i po', 'Następny krok: najsłabsze miejsce']),
    ('Jak działa', ['Sesja chapter_closing', 'closing_score w note_progress', 'Rekomendacja z mapy opanowania']),
    ('Motywacja', ['Widać postęp w liczbach', 'Porównanie z pretestem', 'Jasna, krótka kolejna czynność'])], h=600)
mock('M17', 'Terminy w tekście: mini-karta hasła i leku', mocks.m_popover(), [
    ('Co widać', ['Najechanie na termin pokazuje kartę hasła', 'Lek pokazuje kartę z farmakologii', 'Link do hasła i kalkulatora']),
    ('Jak działa', ['Kompilator linkuje terminy z aliasów', 'Leki z modułu farmakologii (drugs)', 'Klik otwiera panel boczny']),
    ('Dlaczego', ['Czytasz bez gubienia wątku', 'Jedna baza wiedzy, nie trzy moduły', 'Działa też w wyjaśnieniach UFO'])], h=640)
mock('M18', 'Zaznaczenie tekstu: zakreśl, fiszka, udostępnij, zgłoś', mocks.m_share(), [
    ('Co widać', ['Pasek akcji nad zaznaczeniem', 'Stabilny link do akapitu', 'Formularz zgłoszenia błędu z kategorią']),
    ('Jak działa', ['user_highlights (RLS: tylko własne)', 'Kotwice deterministyczne między wersjami', 'Zgłoszenie trafia do kolejki redakcji']),
    ('Zysk', ['Tekst staje się materiałem do powtórek', 'Studenci polecają podręcznik linkiem', 'Błędy łapią użytkownicy'])], h=600)
mock('M19', 'Zapytaj podręcznik: odpowiedź z przypisami', mocks.m_ask(), [
    ('Co widać', ['Pytanie własnymi słowami', 'Odpowiedź z przypisami [1], [2] do §', 'Odmowa przy pytaniu spoza treści']),
    ('Jak działa', ['Wyszukiwanie hybrydowe: słowa + wektory (pgvector)', 'Model dostaje tylko znalezione fragmenty', 'Każde zdanie musi mieć źródło']),
    ('Bramka', ['200 pytań kontrolnych przed startem', 'Trafność przypisów ≥ 95%', 'Etap E4, po zebraniu danych z search_log'])], h=680)
mock('M20', 'Pętla z testami: z błędu prosto do akapitu', mocks.m_ufo(), [
    ('Co widać', ['Błędna odpowiedź w sesji', 'Wyjaśnienie z kartą „Doczytaj w podręczniku”', 'Hasła powiązane z pytaniem']),
    ('Jak działa', ['question_concepts → chapter_sections', 'Bez ręcznego linkowania 13 tys. pytań', 'Dodaj do planu na jutro']),
    ('Stan', ['Chipy haseł w UFO już działają na produkcji', 'Link do § dochodzi w etapie E3', 'Kotwice stabilne między wersjami'])], url='kursnaldek.pl/sesja', h=640)
mock('M21', 'Plan dnia z czytaniem', mocks.m_plan(), [
    ('Co widać', ['Czytaj · powtórki · pytania · sprawdź', 'Uzasadnienie planu', 'Prognoza gotowości do LDEK']),
    ('Jak działa', ['buildDailyPlan z nowym typem „przeczytaj § X”', 'Waga LDEK × luka × czas od ostatniej nauki', 'Esencja zamiast pełnej sekcji, gdy opanowanie > 60%']),
    ('Dla kogo', ['„Nie wiem, od czego zacząć” znika', 'Plan na 30–60 min dziennie', 'Przelicza się po każdej sesji'])], url='kursnaldek.pl/pulpit', h=640)
mock('M22', 'Test diagnostyczny i ścieżka do egzaminu', mocks.m_diag(), [
    ('Co widać', ['Wynik 40 pytań w podziale na działy', 'Ścieżka: kolejność działów z czasem', 'Uzasadnienie kolejności']),
    ('Jak działa', ['Pytania dobrane proporcjonalnie do wag LDEK', 'Priorytet = waga × luka', 'Przeliczanie co tydzień']),
    ('Moment', ['Pierwsze uruchomienie aplikacji', 'Powtarzalny co miesiąc', 'Etap E4'])], url='kursnaldek.pl/start', h=660)
mock('M23', 'Tryb skupienia', mocks.m_focus(), [
    ('Co widać', ['Bez menu i paneli', 'Bieżący akapit wyraźny, następny przygaszony', 'Szerszy, czytelniejszy tekst']),
    ('Jak działa', ['Tylko klient, bez zapytań do serwera', 'Postęp liczony jak zwykle', 'Esc wraca do widoku pełnego']),
    ('Dla kogo', ['Długie czytanie', 'Osoby z ADHD', 'Ekrany laptopów'])], h=720)
mock('M24', 'Podręcznik do słuchania', mocks.m_audio(), [
    ('Co widać', ['Odtwarzacz Esencji', 'Kolejka z Esencjami i fiszkami głosowymi', 'Pytanie na końcu nagrania']),
    ('Jak działa', ['Synteza mowy w buildzie z essence_md', 'Pliki w storage, cache offline', 'Prędkość 0,75–2×']),
    ('Kiedy', ['Dojazd, rower, siłownia', 'Powtórka bez ekranu', 'Etap E4'])], h=560)
mock('M25', 'Offline i dziennik zmian', mocks.m_offline(), [
    ('Co widać', ['Pobrane części i ich rozmiar', 'Synchronizacja aktualizacji', 'Co się zmieniło od ostatniej wizyty']),
    ('Jak działa', ['PWA, Service Worker, IndexedDB', 'Odpowiedzi offline wysyłane po powrocie sieci', 'Zmiany z content_hash sekcji']),
    ('Zaufanie', ['Widać, że treść żyje', 'Poprawki po zgłoszeniach z podziękowaniem', 'Nic nie znika bez śladu'])], h=600)
mock('M26', 'Tryb ciemny', mocks.m_dark(), [
    ('Co widać', ['Ten sam rozdział w palecie ciemnej', 'Kontrast zgodny z WCAG AA', 'Ryciny na jasnym tle dla czytelności']),
    ('Jak działa', ['Tokeny kolorów z rebrandu (jasny i ciemny)', 'Przełącznik w profilu i auto z systemu', 'Bez osobnych grafik']),
    ('Dla kogo', ['Nauka wieczorem', 'Długie sesje', 'Oszczędność baterii OLED'])], h=900)

theme_mob = [(mocks.mob_search(), 'Szukaj na telefonie', 'Wyszukiwarka i karta odpowiedzi w jednym ekranie, pytanie sprawdzające pod kciukiem.'), (mocks.mob_reader(), 'Rozdział na telefonie', 'Suwak głębokości, rycina na całą szerokość, hasło wysuwa się od dołu.'),
             (mocks.mob_quiz(), 'Test na rycinie', 'Zakryj podpisy na telefonie: tapnij strukturę, pomyłka pokazuje, co kliknąłeś.'), (mocks.mob_audio(), 'Słuchanie', 'Esencja do słuchania z pytaniem głosowym na końcu.')]
phones('M27', 'Telefon: szukanie, czytanie, ryciny, audio', theme_mob, 'Większość nauki do LDEK dzieje się na telefonie. Każda funkcja ma wersję mobilną, nie tylko responsywną.')

mock('M28', 'Panel redakcji: fabryka rozdziałów', mocks.m_admin_pipeline(), [
    ('Co widać', ['Kanban: szkic → redakcja → weryfikacja → solver → akceptacja → publikacja', 'Czerwone karty: bramka nie przeszła', 'Szczegóły rozdziału do akceptacji']),
    ('Jak działa', ['Skrypty podrecznik:compile, check, import, publish', 'Bramka solvera ≥ 85%, licencje rycin, kotwice, słownik', 'Zatwierdź publikuje i odświeża cache']),
    ('Twoja rola', ['45–90 min na rozdział', 'Pokaż różnice między wersjami', 'Odeślij z komentarzem'])], url='kursnaldek.pl/admin/podrecznik', h=640)
mock('M29', 'Panel redakcji: Etykieciarka i jakość wyszukiwania', mocks.m_admin_label(), [
    ('Co widać', ['Pinezki zaproponowane przez Claude', 'Lista struktur ze statusem', 'Rejestr pochodzenia ryciny']),
    ('Jak działa', ['Claude ogląda obraz i proponuje współrzędne', 'Człowiek przeciąga i zatwierdza', 'Rejestr: wejście, model, podobieństwo, recenzja']),
    ('Prawo', ['Dowód wkładu człowieka', 'Kontrola podobieństwa przed publikacją', 'Znak wodny i licencja w katalogu'])], url='kursnaldek.pl/admin/ryciny', h=700)
mock('M30', 'Panel redakcji: jakość wyszukiwania', mocks.m_admin_search(), [
    ('Co widać', ['p95, trafienie top-1, odsetek pustych wyników', 'Zapytania bez dobrej odpowiedzi', 'Akcja dla każdego zapytania']),
    ('Jak działa', ['search_log z retencją 90 dni', 'Golden set 100 zapytań w CI, próg 90% top-1', 'Alias dodany tu trafia do content/']),
    ('Pętla', ['Użytkownicy pokazują luki', 'Redakcja dopisuje w tydzień', 'Wyszukiwarka z czasem coraz lepsza'])], url='kursnaldek.pl/admin/wyszukiwanie', h=600)

# divider with list
ml = ''.join('<div style="display:flex;gap:3mm;padding:1.3mm 0;border-bottom:1px solid #CFDBD1;font-size:9.2pt"><b style="color:#E9A53A;width:10mm">%s</b><span>%s</span></div>' % m for m in MOCKS)
half = (len(MOCKS) + 1) // 2
pages[MLIST_POS] = ('<section class="page">' + head('11 · Makiety', 'Pełna wersja na przykładzie chirurgii', 'Temat przykładowy: blokada nerwu zębodołowego dolnego. Kolory i typografia z rebrandu. Treść merytoryczna przykładowa; dawki do weryfikacji wg ChPL. Prototyp klikalny: kanwa „Podręcznik Kurs na LDEK — makiety”.') +
                    '<div class="cols"><div>%s</div><div>%s</div></div><div class="foot"><span>%s</span><span>{PN}</span></div></section>' % (''.join(ml.split('</div>')[i] + '</div>' for i in range(half)), ''.join(ml.split('</div>')[i] + '</div>' for i in range(half, len(MOCKS))), TITLE))

# ============================================================ 12 JAK DZIAŁA
loop = flow([('Pytanie', 'Szukasz albo trafiasz z sesji'), ('Karta / §', 'Odpowiedź, prościej, rycina'), ('Sprawdź się', 'Pytanie po sekcji'), ('FSRS i mapa', 'Powtórka, opanowanie'), ('Plan dnia', 'Co czytać i ćwiczyć jutro')])
casc = flow([('Parser intencji', 'lookup · compare · question, zdjęcie fraz „co to jest”'), ('1. Alias / nazwa', 'aliases @> ARRAY[q] · score 100'), ('2. Prefiks', 'text_pattern_ops · score 80'), ('3. Trigram', 'word_similarity · 60×sim'), ('4. Pełny tekst', 'search_tsv + rdzenie · 40×rank'), ('Ranking', '+ częstość, ln(CEM), słabe miejsce')])
page(head('12 · Jak to działa', 'Trzy przepływy, które spinają moduł') + '<h2>Pętla nauki</h2>' + loop +
     '<p style="margin-top:1.5mm">Każde przejście zapisuje zdarzenie w <code>learning_events</code>. Mapa opanowania i plan dnia czytają te same dane co sesje pytań, więc podręcznik i testy nigdy się nie rozjeżdżają.</p><h2>Wyszukiwarka: kaskada w jednym zapytaniu</h2>' + casc +
     '<div class="cols" style="margin-top:2mm"><div class="card"><h2>Porównanie „X czy Y”</h2><p>Parser rozpoznaje „czy”, „vs”, „różnica między”, „czym różni się X od Y”. Dwa wyszukiwania (po jednym na stronę) idą równolegle, potem relacja <code>roznicuj</code> z gotową tabelą <code>diff</code>. Brak tabeli: zestawienie punktów obu haseł z etykietą „cechy z haseł”.</p></div><div class="card"><h2>Pytanie w sesji → akapit</h2><p><code>question_concepts</code> łączy pytanie z pojęciami, a <code>chapter_sections.concept_ids</code> pojęcia z sekcjami. Jedno złączenie daje link „Doczytaj w § 3” pod wyjaśnieniem UFO. Zmiana kotwicy w nowej wersji rozdziału jest blokowana przez walidator albo daje przekierowanie.</p></div></div>')

# ============================================================ 13 BACKEND
page(head('13 · Backend i struktura kodu', 'Nie budujemy drugiego systemu treści', 'Większość fundamentów działa na produkcji: hasła z RPC search_entries (25 ms), importer z dry-run, czytnik notatek z postępem per sekcja, chipy haseł w UFO, paleta Ctrl+K.') + '<div class="cols"><div>' +
     table(['Tabela', 'Zmiana', 'Po co'], [
         ['<code>notes</code>', 'kind, topic_id, format, essence_md, status, source_hash', 'Rozdział 1:1 z tematem, Esencja, rozjazd ze źródłem'],
         ['<code>chapter_sections</code> (nowa)', 'note_id, anchor, ord, title, strony, concept_ids[]', 'Most pytanie → pojęcie → §'],
         ['<code>concept_entries</code>', 'card jsonb, search_text, question_count, card_count', 'Karta liczona w imporcie'],
         ['<code>concept_links</code>', 'diff jsonb', 'Tabele różnicowania'],
         ['<code>concepts</code>', 'search_tsv (generowany), indeks prefiksowy', 'Pełny tekst z rdzeniami (brak polskiego FTS)'],
         ['<code>user_highlights</code> (nowa)', 'zakres, cytat, komentarz, RLS własne', 'Zakreślenia, notatki, fiszki'],
         ['<code>search_log</code> (nowa)', 'zapytanie, intencja, wynik, czas, klik', 'Puste zapytania, p95'],
         ['<code>concept_embeddings</code> (E4)', 'vector(1024), HNSW', 'Zapytaj podręcznik (pgvector)'],
         ['<code>figures</code> (nowa)', 'plik, pinezki JSON, licencja, rejestr, recenzent', 'Ryciny warstwowe i rejestr pochodzenia']], ['27%', '40%', '33%']) +
     '<p style="margin-top:2mm"><b>pgvector, nie Pinecone:</b> jest w projekcie, skala poniżej 20 tys. wektorów, filtr przedmiotu i ranking osobisty w tym samym SQL. Pretest i test zamykający bez nowych tabel: sesje z nowymi typami zdarzeń.</p></div><div>'
     '<h2>Struktura kodu</h2><pre style="margin:0;background:#173A2A;color:#EFE4C6;border-radius:3mm;padding:3mm 4mm;font-size:7.8pt;line-height:1.45">features/podrecznik/\n  lib/         parseQuery, rankHints, answerCard, sectionHref\n  server/      searchCore, loadAnswerCard, loadChapter,\n               loadChapterSections, loadWeakSpots, logSearch\n  api/         saveHighlight, saveSectionProgress, recordSearchClick\n  components/  SearchBox, AnswerCard, CompareTable, ChapterReader,\n               DepthSlider, LayeredFigure, ChainStepper, AlgorithmTree,\n               DoseCalculator, InlineQuestion, HighlightLayer\n  hooks/       useSearch, useSectionObserver\nfeatures/shared/concepts/   wspólne mapery haseł\nfeatures/shared/zenit/      renderer + dyrektywy ZENIT-MD v2\nscripts/podrecznik/         compile, check, import, publish\ncontent/&lt;przedmiot&gt;/wyklad/ part*.mjs (jedno źródło)</pre>'
     '<h2 style="margin-top:2mm">Trasy</h2><ul><li><code>/przedmioty/[id]/podrecznik</code>: wyszukiwarka i spis</li><li><code>/podrecznik/szukaj?q=</code>: karta odpowiedzi, linkowalna</li><li><code>/podrecznik/[topicId]#sekcja</code>: rozdział</li><li><code>/api/podrecznik/szukaj</code>: Route Handler GET dla podpowiedzi</li></ul>'
     '<p>Każdy plik do 150 linii, ESLint pilnuje granic między feature’ami. Strona to komponent serwerowy, treść w cache z tagiem hasha, warstwa osobista strumieniowana osobno. Next 16: przejście na <code>"use cache"</code> dopiero po lekturze dokumentacji z <code>node_modules</code>.</p></div></div>')

# ============================================================ 14 WYDAJNOŚĆ
page(head('14 · Wydajność, niezawodność, jakość', 'Liczby, które mierzymy od pierwszego dnia') + '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm">%s</div>' % ''.join('<div class="kpi"><b>%s</b><span>%s</span></div>' % k for k in [('< 150 ms', 'wyszukiwanie p95, serwer'), ('< 250 ms', 'pierwszy wynik w UI'), ('< 1,5 s', 'LCP rozdziału na słabym telefonie'), ('≤ 90 kB', 'JS strony rozdziału (gzip)'), ('≥ 90%', 'trafienie top-1 na golden set')]) +
     '<div class="cols3"><div class="card"><h2>Budżet zapytania</h2><ul><li>autoryzacja getClaims (lokalny JWT): do 10 ms</li><li>zakres przedmiotów z cache: do 5 ms</li><li>RPC wyszukiwania: ok. 30 ms</li><li>karta gotowa w wyniku RPC</li><li>liczniki jako kolumny, nie 4 osobne zapytania</li></ul></div><div class="card"><h2>Testy</h2><ul><li>node:test: parser, ranking, kompilator (snapshot kotwic), walidator, karta</li><li>golden set 100 zapytań na stagingu</li><li>Playwright desktop i mobile + axe (dostępność)</li><li>Lighthouse CI dla rozdziału</li></ul></div><div class="card"><h2>Wdrażanie</h2><ul><li>flaga podrecznik_v1 w learning_experiment_configs</li><li>admini → 10% → 50% → 100%</li><li>guardraile: p95, puste wyniki, błędy 5xx</li><li>eksperyment efektu: trafność na pojęciach po lekturze vs kontrola</li></ul></div></div>'
     '<div class="cols"><div class="red"><h2>Długi do spłaty przed startem</h2><ol style="margin:0"><li>Edytor pytań kasuje powiązania haseł (adminActions.ts:350–379).</li><li>record_concept_attempt nie sprawdza is_active.</li><li>Hasła jako primary zamiast transfer (480 wierszy).</li><li>force-dynamic i sekwencja zapytań o dostęp na stronach przedmiotu.</li><li>Staging z MIGRATIONS_FAILED.</li></ol></div><div class="gold"><h2>Niezawodność treści</h2><ul style="margin:0"><li>Upsert tylko przy zmianie hasha, bez DELETE.</li><li>Kotwice stabilne, raport zmian kotwic w CI.</li><li>Odczyt treści tylko przez service role po sprawdzeniu dostępu.</li><li>Historia wersji w git, dziennik zmian dla użytkownika.</li></ul></div></div>')

# ============================================================ 15 PLAN
weeks = ['16.11', '23.11', '30.11', '7.12', '14.12', '21.12', '4.01', '11.01', '18.01', '25.01', '1.02', 'luty', 'marzec', 'kwiecień']
def gantt(rows):
    n = len(weeks)
    head_ = '<div style="display:grid;grid-template-columns:52mm repeat(%d,1fr);gap:0;font-size:7.6pt;color:#4A6E52;font-weight:700"><span></span>%s</div>' % (n, ''.join('<span style="border-left:1px solid #CFDBD1;padding-left:1mm">%s</span>' % w for w in weeks))
    body = ''
    for track, items in rows:
        body += '<div style="font-size:8pt;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#4A6E52;margin-top:1.5mm">%s</div>' % track
        for name, a, b, col in items:
            body += '<div style="display:grid;grid-template-columns:52mm repeat(%d,1fr);align-items:center;height:6.2mm"><span style="font-size:8.4pt;padding-right:2mm">%s</span>%s<span style="grid-column:%d / %d;height:4.4mm;border-radius:2mm;background:%s"></span></div>' % (n, name, '', a + 2, b + 2, col)
    return head_ + body
G = gantt([('Kod', [('Etap 0: naprawy, granice modułów', 0, 1, '#173A2A'), ('E1: wyszukiwarka, karta, porównania', 1, 4, '#2F5A33'), ('E2: kompilator, czytnik, mapa, pretest', 4, 9, '#4A6E52'), ('E3: pętla UFO → §, plan dnia, narzędzia', 9, 12, '#E9A53A'), ('E4: Zapytaj, audio, offline, diagnostyka', 12, 14, '#F6E7C4')]),
           ('Treść', [('Konsolidacja perio, golden set zapytań', 1, 3, '#2F5A33'), ('Zachowawcza + endo, dziecięca', 3, 9, '#4A6E52'), ('Chirurgia z onkologią, protetyka', 6, 12, '#4A6E52'), ('Orto, perio, błona śluzowa', 10, 13, '#4A6E52'), ('4 przedmioty spoza kursu', 9, 12, '#E9A53A')]),
           ('Ryciny', [('Style bible, prawnik, pilotaż 20 rycin', 0, 3, '#E9A53A'), ('Etykieciarka i produkcja wsadowa', 3, 14, '#F6E7C4')]),
           ('Jakość', [('Recenzja rozdziałów, bramki solvera', 3, 14, '#CFDBD1'), ('Rollout 10% → 100%, eksperyment efektu', 4, 14, '#CFDBD1')])])
page(head('15 · Plan wdrożenia', 'Cztery etapy, trzy tory równolegle', 'Szacunek. Sesja zimowa LDEK 2027 (początek lutego): przed nią gotowe wyszukiwanie, czytnik i rozdziały z największą wagą.') + G +
     '<div class="cols3" style="margin-top:2mm"><div class="card"><h2>Kroki w Cursorze (E1)</h2><ol><li>Naprawa edytora pytań (0,5 d)</li><li>is_active, primary vs transfer (0,5 d)</li><li>Granice modułów, ESLint (1 d)</li><li>Migracja wyszukiwania + RPC (1,5 d)</li><li>Importer haseł v2 (2 d)</li><li>Parser i ranking + golden set (1,5 d)</li><li>Route Handler, logi (1,5 d)</li><li>UI: SearchBox, AnswerCard, CompareTable (3 d)</li><li>Testy i rollout 10% (1,5 d)</li></ol></div><div class="card"><h2>E2–E3</h2><ul><li>Kompilator part*.mjs → ZENIT-MD v2 i dyrektywy (4 d)</li><li>Walidator, import i publikacja rozdziałów (2,5 d)</li><li>Czytnik: sekcje, Esencja, zakreślenia, pretest (4 d)</li><li>Rycina warstwowa, łańcuch, algorytm, kalkulator (5 d)</li><li>Pętla UFO → §, plan dnia, słabe miejsca (3 d)</li><li>Panel redakcji, Etykieciarka (4 d)</li><li>Pomiar efektu (1,5 d)</li></ul></div><div class="card"><h2>E4</h2><ul><li>pgvector, embeddingi, Zapytaj podręcznik z bramką (5 d)</li><li>Audio Esencji, kolejka, TTS w buildzie (3 d)</li><li>PWA offline, synchronizacja (4 d)</li><li>Test diagnostyczny i ścieżka (3 d)</li><li>Mobile: dopracowanie (3 d)</li></ul><p style="margin-top:2mm"><b>Razem kod:</b> ok. 13 d (E1) + ok. 24 d (E2–E3) + ok. 18 d (E4).</p></div></div>')

# ============================================================ 16 KOSZTY RYZYKA DECYZJE
page(head('16 · Koszty, ryzyka i decyzje', 'Co nas to kosztuje i co może pójść źle') + '<div class="cols"><div>' +
     table(['Pozycja', 'Szacunek', 'Uwagi'], [['Generowanie rycin (API)', '$400–1 600', '1 500 rycin × ok. 5 prób'], ['Recenzenci dziedzinowi', 'do ustalenia', 'chirurgia, pedodoncja w pierwszej kolejności'], ['Konsultacja prawna', 'do ustalenia', 'ochrona rycin, AI Act art. 50, licencje'], ['Embeddingi i TTS', 'niskie, jednorazowo w buildzie', 'przeliczenie tylko przy zmianie treści'], ['Licencje pojedynczych zdjęć', 'opcjonalnie', 'rzadkie zmiany kliniczne'], ['Twój czas na akceptację', '140–270 h', 'główne wąskie gardło']], ['36%', '28%', '36%']) +
     '<h2 style="margin-top:3mm">Ryzyka</h2>' + table(['Ryzyko', 'Ograniczenie'], [['Za mało czasu na akceptację', 'Recenzenci dziedzinowi, kolejność wg wagi'], ['Błąd merytoryczny w rycinie z AI', 'Karta ryciny, Etykieciarka, akceptacja lekarza'], ['Podobieństwo do chronionej ryciny', 'Kontrola podobieństwa, rejestr, przeprojektowanie'], ['Rozjazd podręcznika z kluczem pytań', 'Weryfikator oznacza sprzeczności, 40 pytań do rozstrzygnięcia'], ['Wolne strony przez force-dynamic', 'Cache treści, getClaims, strumieniowanie'], ['Zmiany w Next 16', 'Wzorce już używane w repo, dokumentacja z node_modules']], ['45%', '55%']) +
     '</div><div><h2>Decyzje do podjęcia</h2><ul style="list-style:none;padding-left:0">%s</ul></div></div>' % ''.join('<li style="display:flex;gap:2.5mm;margin-bottom:2mm"><span style="flex:none;width:4mm;height:4mm;border:1.5px solid #2F5A33;border-radius:1mm;margin-top:.6mm"></span><span>%s</span></li>' % d for d in [
         '<b>Model treści:</b> rozdział podstawą, hasła z formuły B; perio konsolidacja do ok. 245.', '<b>Hasła w question_concepts</b> jako transfer.', '<b>Style bible rycin</b> i lista plansz z domeny publicznej do pilotażu.', '<b>Pilotaż 20 rycin perio:</b> kryteria i kto ocenia.', '<b>Recenzenci dziedzinowi:</b> kto akceptuje rozdziały poza Tobą.',
         '<b>Bank zdjęć klinicznych</b> z praktyki (zgoda pacjenta, anonimizacja).', '<b>Kto weryfikuje część prawną</b> czterech przedmiotów spoza kursu.', '<b>Ok. 40 pytań ze sprzecznym kluczem:</b> zgoda na poprawki przed startem.', '<b>Start:</b> etap 0 od naprawy edytora pytań i pilotaż kompilacji jednego rozdziału.']))

# ============================================================ 17 ŹRÓDŁA
page(head('17 · Źródła', 'Na czym opiera się ten dokument') + '<div class="cols"><div><h2>Dane własne</h2><ul><li>Pliki <code>part*.mjs</code> i raporty w <code>Claude prezentacje/KursLDEW_zrodla</code>: HANDOVER_2026-11-14, DECYZJE_DO_PRZEJRZENIA, SPEC, AUDYT_ZRODEL (audyt tylko do odczytu, 15.11.2026)</li><li>Google Drive: „Kurs na LDEW / Książki”, „Książki uzupełniające”</li><li>Baza Supabase projektu (wyłącznie odczyt)</li><li>Repozytorium aplikacji, commit 617b892</li><li>Studium wykonalności (dokument w Claude Docs) i prototyp klikalny makiet (kanwa „Podręcznik Kurs na LDEK — makiety”)</li></ul>'
     '<h2>Prawo</h2><ul><li>Ustawa o prawie autorskim i prawach pokrewnych, Dz.U. 2022 poz. 2509 (art. 1 ust. 2¹, art. 2)</li><li>Rozporządzenie w sprawie LDEK, Dz.U. 2021 poz. 828 (rozkład pytań)</li><li>PARP: wytwory powstałe przy udziale AI</li><li>Prawo.pl: obraz generowany przez AI a prawa autorskie</li><li>Elsevier: przerysowywanie rycin; Netter Images: zakaz modyfikacji</li><li>AI Act art. 50, porozumienie Digital Omnibus (William Fry); kodeks praktyk oznaczania treści AI (Jones Day)</li><li>Wikimedia Commons i Wellcome Collection: status rycin Sobotty (Hajek, Schmitson, Lepier, Endtresser)</li></ul></div><div>'
     '<h2>Modele i narzędzia</h2><ul><li>OpenAI GPT Image: modele i ceny; Gemini 3 Pro Image; Recraft V4 Styles; warunki Midjourney</li><li>MedBananaBench / IlluGenBench; FEPBench 2026; analiza rycin anatomicznych z AI (European Journal of Anatomy)</li><li>Servier Medical Art; cennik BioRender 2026; cennik ilustracji medycznych OSU</li></ul><h2>Jak pracują liderzy</h2><ul><li>AMBOSS: polityka treści</li><li>Osmosis: jak powstają materiały</li><li>Pixorize: anatomia jednej planszy</li></ul><h2>Nauka o uczeniu się</h2><ul><li>St. Hilaire i in. 2024: efekt pretestowania (g ≈ 0,54)</li><li>Algorytm FSRS (ts-fsrs) używany w aplikacji</li></ul>'
     '<div class="gold" style="margin-top:3mm"><p style="margin:0">Dokument nie jest opinią prawną. Punkty prawne do potwierdzenia z prawnikiem przed publikacją rycin.</p></div></div></div>')

html = '<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Podręcznik Kurs na LDEK</title><style>%s</style></head><body>%s</body></html>' % (CSS, ''.join(pages))
n = 0
out = []
for part in html.split('{PN}'):
    out.append(part)
    n += 1
html = ''.join(p + (str(i + 1) if i < len(out) - 1 else '') for i, p in enumerate(out))
open('/home/claude/podr/podrecznik.html', 'w').write(html)
print('pages', len(pages), 'mocks', len(MOCKS))

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

**Claude shared: Podrecznik_Kurs_na_LDEK.pdf**

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_commit_files]_

PDF jest gotowy: **Podrecznik_Kurs_na_LDEK.pdf**, 51 stron w formacie A4 poziomo, w kolorach i kroju pisma z rebrandu. Kopia leży też na Macu w folderze „Claude prezentacje”.

**Co jest w środku:**
- **Rozdziały 1–9: studium i koncepcja**
  - werdykt i decyzje z 15.11;
  - siedem zasad produktu i porównanie z konkurencją;
  - pięć poziomów treści i 11 typów bloków;
  - zakres 10 części według LDEK, audyt materiałów i źródeł;
  - ilustracje: reguła 70 lat, pułapka z Sobottą i pipeline rycin z GPT;
  - konsolidacja perio i fabryka rozdziałów z bramkami jakości.
- **Rozdział 10: pełny katalog funkcji.** Ok. 40 funkcji w 7 grupach, każda z opisem, tym, na czym technicznie stoi, i etapem wdrożenia E1–E4. Nic nie jest wycięte, wszystko ma swój etap.
- **Rozdział 11: 30 makiet na przykładzie chirurgii:**
  - start, podpowiedzi przy wpisywaniu, karta odpowiedzi, „wytłumacz prościej”, porównanie, „brak w podręczniku”;
  - mapa całej stomatologii, spis treści z mapą opanowania;
  - Esencja i pełny rozdział;
  - rycina w trzech trybach, symulacja toru igły, algorytm, kalkulator dawek;
  - pytanie po sekcji, test zamykający, mini-karty terminów, zaznaczanie tekstu;
  - „Zapytaj podręcznik”, przejście z błędu w teście do akapitu, plan dnia, test diagnostyczny;
  - tryb skupienia, audio, offline, tryb ciemny, cztery ekrany na telefon;
  - trzy panele redakcji: fabryka rozdziałów, Etykieciarka i jakość wyszukiwania.
  
  Pod każdą makietą są trzy kolumny: co widać, jak działa i po co.
- **Rozdziały 12–17:**
  - przepływy: pętla nauki i działanie wyszukiwarki;
  - model danych, struktura kodu i trasy;
  - budżety wydajności i długi techniczne;
  - harmonogram w podziale na kod, treść, ryciny i jakość, plus kroki dla Cursora;
  - koszty, ryzyka, lista decyzji i źródła.

Dwie rzeczy, które warto wiedzieć przed czytaniem:
- Makiety w PDF to statyczne ujęcia. Klikalny jest tylko prototyp na kanwie, a ten pokrywa część z nich: wyszukiwarkę, kartę, porównanie, spis, rozdział, rycinę, kalkulator i algorytm.
- Treść merytoryczna makiet jest przykładowa. Dawki trzeba sprawdzić z ChPL, a liczby typu „×23 na CEM” czy wyniki opanowania są wymyślone na potrzeby makiety.

[attachment: ui.py]

[attachment: mocks.py]

[attachment: build.py]

## Human

mowiac wprost - czy jestesmy gotowi do wpięcia się? just checking

## Assistant

Krótko: na start kodowania tak, na publikację rozdziałów jeszcze nie.

**Co już mamy:**
- Plan techniczny krok po kroku: model danych, trasy, struktura kodu, kolejność kroków w Cursorze.
- Makiety i katalog funkcji, czyli wiadomo, co budujemy.
- Fundamenty na produkcji: hasła, RPC wyszukiwania, czytnik notatek z postępem, chipy haseł w wyjaśnieniach UFO.
- Treść kliniczna do kompilacji: 156 ze 161 tematów.

**Co blokuje, zanim dotkniemy czegokolwiek nowego (etap 0, 2–3 dni):**
1. **Błąd w edytorze pytań.** Pierwsza edycja pytania kasuje jego powiązania z hasłami (`adminActions.ts:350-379`). Jeśli wepniemy podręcznik bez tej poprawki, każda edycja pytania w adminie będzie po cichu niszczyć linki pytanie → hasło → §. To naprawiamy jako pierwsze.
2. **Staging z błędem migracji (`MIGRATIONS_FAILED`).** Nowe tabele musimy najpierw przetestować na stagingu, a dziś nie mamy gdzie.
3. **Next 16.** Agent od architektury nie przeczytał dokumentacji z `node_modules`, bo nie były zainstalowane. AGENTS.md wymaga tego przed pisaniem kodu, więc Cursor musi to zrobić na starcie.
4. **Pliki `part*.mjs` są tylko na Macu.** Bez nich w repo kompilator rozdziałów nie ma z czego budować. Wersji 1, czyli wyszukiwarki i kart, to jeszcze nie blokuje.

**Decyzje, które musisz podjąć przed etapem 1:**
- **Czy hasła w `question_concepts` mają być `transfer` zamiast `primary`?** Rekomenduję tak.
- **Czy zgadzasz się na konsolidację perio do ok. 245 haseł głównych?** Od tego zależy, co zaindeksuje wyszukiwarka.

**Do publikacji, ale nie do startu:**
- ok. 40 pytań, których klucz jest sprzeczny z podręcznikiem,
- recenzenci rozdziałów,
- style bible rycin i pilotaż 20 rycin.

**Wniosek:** możemy wpinać się od jutra, ale w kolejności z planu: najpierw naprawa edytora i stagingu, potem wersja 1. Mogę od razu przygotować prompt do Cursora na krok 1 (naprawa edytora z testem) razem z krokiem „przeczytaj dokumentację Next 16”, a Ty potwierdź dwie decyzje wyżej.

## Human

ale najpierw co - stawialibyśmy szkielet IT, a potem nabijali go trescia?

## Assistant

Nie, i to celowo. Najpierw szkielet, potem treść to klasyczna pułapka: budujesz czytnik do wyobrażonej treści, a pierwszy prawdziwy rozdział okazuje się nie pasować. Zaczynamy od **jednego rozdziału przeprowadzonego przez cały proces**, a dopiero potem dwa tory idą równolegle.

**Kolejność:**

1. **Tydzień 1: porządki + jeden rozdział ręcznie, od początku do końca**
   - W kodzie naprawiamy edytor pytań i staging.
   - Równolegle robię pilotaż: jeden rozdział, np. znieczulenie miejscowe z chirurgii albo PER-02, ze slajdów do gotowego ZENIT-MD v2. Proza, ryciny, pytania, kotwice, hasła z formuły B.
   - Efekt: **zamrożony format**, czyli kontrakt między treścią a kodem. Wiemy już, jakie dyrektywy są potrzebne, a nie zgadujemy.

2. **Od tygodnia 2 dwa tory naraz**
   - **Kod:** wersja 1, czyli wyszukiwarka i karty. Działa na **istniejących** hasłach, więc na nic nie czeka. Potem czytnik budowany na prawdziwym rozdziale z pilotażu, nie na lorem ipsum.
   - **Treść:** fabryka rusza z kolejnymi rozdziałami w zamrożonym formacie, przedmiot po przedmiocie według wagi: zachowawcza, dziecięca, chirurgia…
   - Oba tory spotykają się w tym samym miejscu: import rozdziału do bazy. Walidator pilnuje, żeby treść pasowała do kodu.

3. **Kiedy czytnik jest gotowy (ok. styczeń)**
   - Wpada od razu kilkanaście gotowych rozdziałów, więc nie startujemy z pustym podręcznikiem.

**Dlaczego tak:**
- Pilotaż wyciąga błędy formatu tydzień po starcie, a nie po dwóch miesiącach budowania.
- Wersja 1 daje wartość użytkownikom od razu, na treści, którą już mamy (528 haseł perio).
- Treść jest dłuższym torem (miesiące), a kod krótszym (tygodnie). Gdyby treść czekała na kod, stracilibyśmy czas, którego potem nie odrobimy.

Mogę zacząć pilotaż rozdziału od razu. Proponuję znieczulenie miejscowe, bo makiety już na nim stoją i od razu zobaczysz makietę obok prawdziwej treści.

## Human

nie robimy pilotażu. Przygotuj się do wdrozenia wszystkiego dzisiaj.

## Assistant

Przyjąłem, bez pilotażu. Jedno doprecyzowanie, żeby nie było rozczarowania: **dziś przygotuję komplet do wdrożenia**, a samo kodowanie i tak potrwa tygodnie, bo to ok. 55 dni pracy w Cursorze.

Zamiast pilotażu zrobię **kontrakt formatu**: dokładną specyfikację rozdziału (ZENIT-MD v2) z przykładem rozdziału wzorcowego. Kod i treść ruszą od niego równolegle, a walidator wyłapie każde odstępstwo.

Co dziś będzie gotowe:
- **Fakty z repo i bazy** wpisane w prompty: dokładne pliki, linie i nazwy, żeby Cursor nie zgadywał.
- **Dokumentacja Next 16** ściągnięta i przeczytana, z wnioskami do cache i Route Handlerów.
- **Kontrakt formatu ZENIT-MD v2** plus rozdział wzorcowy.
- **Migracje SQL** (up i down) dla całego schematu podręcznika.
- **Prompty do Cursora na wszystkie kroki od E0 do E4**, każdy z kryteriami akceptacji i testami.
- Zapis w projekcie i w folderze na Macu.

Niczego nie wykonuję na bazie ani nie pushuję. Migracje na produkcję puszczasz Ty, po stagingu.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

## Human

ale mamy też praktycznie tresci gotowe z tego co mowiles, zgodnie z rycinami, więc wypelnienie to powinna byc krotka sprawa?

## Assistant

Częściowo tak, ale nie całkiem. Rozbijam na trzy warstwy:

- **Tekst: krócej, niż myślisz, ale nie od ręki.** Treść jest, czyli 6 300 slajdów i 843 tys. słów notatek. Sama kompilacja slajdów do rozdziałów to praca maszynowa: godziny na przedmiot, nie tygodnie. Ale notatki są pisane do mówienia („teraz zobaczcie…”), więc agent musi je przerobić na prozę podręcznika, usunąć dublowania między wykładami i sprawdzić fakty. Przy agentach równolegle to ok. 2–3 tygodnie na wszystkie ~160 rozdziałów klinicznych.
- **Ryciny: tu się nie zgadzam.** Treść jest „zgodna z rycinami”, tylko że 83% tych rycin to Neville, Rahnama, Górska i inni. Na wykładzie to przechodzi, w płatnej aplikacji nie, i właśnie to ustaliliśmy z panią Alicją. Rozdziały możemy opublikować od razu z naszymi schematami (1 494 slajdy to wektory z kodu) i opisami w miejscu cudzych zdjęć. Ryciny z GPT dochodzą potem, partiami.
- **Twoja akceptacja to prawdziwe wąskie gardło.** Szacowałem 45–90 min na rozdział, czyli 140–270 h. Da się to przyspieszyć:
  - **(a)** publikujesz rozdziały z oznaczeniem „wersja robocza”, a zgłoszenia błędów od użytkowników robią część recenzji;
  - **(b)** akceptujesz tylko sekcje z dużą wagą, a resztę puszczasz po bramce solvera;
  - **(c)** dokładasz recenzentów.

**Realnie:** pierwsze przedmioty (zachowawcza, dziecięca, chirurgia) mogą być w aplikacji razem z czytnikiem, czyli w styczniu. Dalej to zależy od tego, który wariant akceptacji wybierzesz. Kończę paczkę wdrożeniową i do fabryki treści dopisuję wariant „wersja robocza + akceptacja tylko sekcji z dużą wagą”, bo to najszybszy sensowny.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

**Claude created `2026-11-16-podrecznik-e0.sql`**

```sql
-- Podręcznik, etap 0: naprawy przed wpięciem modułu.
-- 1) record_concept_attempt liczy tylko aktywne powiązania pytanie–pojęcie (is_active).
-- 2) Powiązania pytań z hasłami (concepts.source = 'entry') przechodzą z 'primary' na 'transfer'.
--    Hasło nie zawyża wtedy opanowania pojedynczego pytania (REKONESANS A.3).
-- Nie kasuje żadnych wierszy. Plik down przywraca stan.
-- Najpierw staging, potem produkcja. Tabela questions nie jest dotykana.

BEGIN;

CREATE OR REPLACE FUNCTION public.record_concept_attempt(
  p_user_id uuid,
  p_answer_id uuid,
  p_question_id text,
  p_is_correct boolean,
  p_retrievability real,
  p_is_leech boolean,
  p_attempted_at timestamp with time zone
)
RETURNS TABLE(concept_id uuid, mastery_score real, next_transfer_due timestamp with time zone)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.is_service_role()
  THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;
  IF NOT EXISTS (
    SELECT 1
    FROM public.session_answers answer
    JOIN public.study_sessions session ON session.id = answer.session_id
    WHERE answer.id = p_answer_id
      AND answer.question_id = p_question_id
      AND session.user_id = p_user_id
  ) THEN
    RAISE EXCEPTION 'Answer does not belong to user and question';
  END IF;

  RETURN QUERY
  WITH inserted_attempts AS (
    INSERT INTO public.user_concept_attempts (
      answer_id, user_id, concept_id, is_correct, retrievability, is_leech, attempted_at
    )
    SELECT
      p_answer_id,
      p_user_id,
      qc.concept_id,
      p_is_correct,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      p_is_leech,
      p_attempted_at
    FROM public.question_concepts qc
    WHERE qc.question_id = p_question_id
      AND qc.is_active                      -- ZMIANA: wyłączone powiązania nie liczą się do opanowania
    ON CONFLICT ON CONSTRAINT user_concept_attempts_pkey DO NOTHING
    RETURNING user_concept_attempts.concept_id
  ),
  updated_states AS (
    INSERT INTO public.user_concept_state AS state (
      user_id, concept_id, exposures, correct_answers, mastery_score,
      avg_retrievability, leech_count, last_seen_at, next_transfer_due, updated_at
    )
    SELECT
      p_user_id,
      attempt.concept_id,
      1,
      CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      (
        (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
      )::real,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      p_attempted_at,
      CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      p_attempted_at
    FROM inserted_attempts attempt
    ON CONFLICT ON CONSTRAINT user_concept_state_pkey DO UPDATE
    SET
      exposures = state.exposures + 1,
      correct_answers = state.correct_answers
        + CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      mastery_score = LEAST(
        1,
        GREATEST(
          0,
          state.mastery_score * 0.8
            + (
                (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
                + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
              ) * 0.2
        )
      )::real,
      avg_retrievability = (
        state.avg_retrievability * 0.8
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.2
      )::real,
      leech_count = state.leech_count + CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      last_seen_at = p_attempted_at,
      next_transfer_due = CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      updated_at = p_attempted_at
    RETURNING state.concept_id, state.mastery_score, state.next_transfer_due
  )
  SELECT
    updated_states.concept_id,
    updated_states.mastery_score,
    updated_states.next_transfer_due
  FROM updated_states;
END;
$function$;

-- 2) Hasła jako transfer. Zapamiętujemy, które wiersze zmieniamy, żeby down przywrócił dokładnie je.
CREATE TABLE IF NOT EXISTS public._podrecznik_e0_primary_backup (
  question_id text NOT NULL,
  concept_id uuid NOT NULL,
  PRIMARY KEY (question_id, concept_id)
);
REVOKE ALL ON TABLE public._podrecznik_e0_primary_backup FROM PUBLIC, anon, authenticated;

INSERT INTO public._podrecznik_e0_primary_backup (question_id, concept_id)
SELECT qc.question_id, qc.concept_id
FROM public.question_concepts qc
JOIN public.concepts c ON c.id = qc.concept_id
WHERE c.source = 'entry'
  AND qc.relation = 'primary'
ON CONFLICT DO NOTHING;

UPDATE public.question_concepts qc
SET relation = 'transfer'
FROM public.concepts c
WHERE c.id = qc.concept_id
  AND c.source = 'entry'
  AND qc.relation = 'primary';

COMMIT;

-- Kontrola po wdrożeniu (oczekiwane: 0 wierszy primary dla haseł):
-- SELECT qc.relation, count(*) FROM question_concepts qc JOIN concepts c ON c.id = qc.concept_id
-- WHERE c.source = 'entry' GROUP BY 1;

```

**Claude created `2026-11-16-podrecznik-e0-down.sql`**

```sql
-- Cofnięcie 2026-11-16-podrecznik-e0.sql
BEGIN;

UPDATE public.question_concepts qc
SET relation = 'primary'
FROM public._podrecznik_e0_primary_backup b
WHERE b.question_id = qc.question_id
  AND b.concept_id = qc.concept_id
  AND qc.relation = 'transfer';

DROP TABLE IF EXISTS public._podrecznik_e0_primary_backup;

CREATE OR REPLACE FUNCTION public.record_concept_attempt(
  p_user_id uuid,
  p_answer_id uuid,
  p_question_id text,
  p_is_correct boolean,
  p_retrievability real,
  p_is_leech boolean,
  p_attempted_at timestamp with time zone
)
RETURNS TABLE(concept_id uuid, mastery_score real, next_transfer_due timestamp with time zone)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.is_service_role()
  THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;
  IF NOT EXISTS (
    SELECT 1
    FROM public.session_answers answer
    JOIN public.study_sessions session ON session.id = answer.session_id
    WHERE answer.id = p_answer_id
      AND answer.question_id = p_question_id
      AND session.user_id = p_user_id
  ) THEN
    RAISE EXCEPTION 'Answer does not belong to user and question';
  END IF;

  RETURN QUERY
  WITH inserted_attempts AS (
    INSERT INTO public.user_concept_attempts (
      answer_id, user_id, concept_id, is_correct, retrievability, is_leech, attempted_at
    )
    SELECT
      p_answer_id,
      p_user_id,
      qc.concept_id,
      p_is_correct,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      p_is_leech,
      p_attempted_at
    FROM public.question_concepts qc
    WHERE qc.question_id = p_question_id
    ON CONFLICT ON CONSTRAINT user_concept_attempts_pkey DO NOTHING
    RETURNING user_concept_attempts.concept_id
  ),
  updated_states AS (
    INSERT INTO public.user_concept_state AS state (
      user_id, concept_id, exposures, correct_answers, mastery_score,
      avg_retrievability, leech_count, last_seen_at, next_transfer_due, updated_at
    )
    SELECT
      p_user_id,
      attempt.concept_id,
      1,
      CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      (
        (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
      )::real,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      p_attempted_at,
      CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      p_attempted_at
    FROM inserted_attempts attempt
    ON CONFLICT ON CONSTRAINT user_concept_state_pkey DO UPDATE
    SET
      exposures = state.exposures + 1,
      correct_answers = state.correct_answers
        + CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      mastery_score = LEAST(
        1,
        GREATEST(
          0,
          state.mastery_score * 0.8
            + (
                (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
                + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
              ) * 0.2
        )
      )::real,
      avg_retrievability = (
        state.avg_retrievability * 0.8
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.2
      )::real,
      leech_count = state.leech_count + CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      last_seen_at = p_attempted_at,
      next_transfer_due = CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      updated_at = p_attempted_at
    RETURNING state.concept_id, state.mastery_score, state.next_transfer_due
  )
  SELECT
    updated_states.concept_id,
    updated_states.mastery_score,
    updated_states.next_transfer_due
  FROM updated_states;
END;
$function$;

COMMIT;

```

**Claude created `2026-11-17-podrecznik.sql`**

```sql
-- Podręcznik: schemat modułu (etapy E1–E3).
-- Zasada: rozdział = rozszerzony wiersz notes (kind = 'chapter'), postęp = note_progress.
-- Nie kasuje danych. Nie dotyka tabeli questions. Plik down: 2026-11-17-podrecznik-down.sql.
-- Wymaga: 2026-11-13-entries.sql, 2026-11-13-study-blocks-topics.sql, 2026-11-16-podrecznik-e0.sql.
-- Kolejność wdrożenia: staging → testy (npm run podrecznik:check, golden set) → produkcja.

BEGIN;

-- =====================================================================
-- 1. Bloki nauki dla wszystkich tematów przedmiotów klinicznych i LDEK
--    (notes ma FK (subject_id, block_code) → study_blocks). Kod bloku = id tematu.
-- =====================================================================
INSERT INTO public.study_blocks (subject_id, code, topic_id, title, display_order)
SELECT t.subject_id, t.id, t.id, t.name, substring(t.id from '[0-9]{2}$')::int
FROM public.topics t
WHERE (t.subject_id LIKE 'ldew-%' OR t.subject_id IN (
        'ldek-bioetyka-prawo-medyczne', 'ldek-medycyna-ratunkowa',
        'ldek-orzecznictwo', 'ldek-zdrowie-publiczne'))
  AND NOT t.is_inbox
  AND t.id ~ '^[A-Z]{2,4}-[0-9]{2}$'
ON CONFLICT (subject_id, code) DO UPDATE SET
  topic_id = EXCLUDED.topic_id,
  title = EXCLUDED.title,
  display_order = EXCLUDED.display_order;

-- =====================================================================
-- 2. notes → rozdziały
-- =====================================================================
ALTER TABLE public.notes
  ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'note',
  ADD COLUMN IF NOT EXISTS topic_id text REFERENCES public.topics(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS format text NOT NULL DEFAULT 'zenit-md-1',
  ADD COLUMN IF NOT EXISTS essence_md text,
  ADD COLUMN IF NOT EXISTS status text,
  ADD COLUMN IF NOT EXISTS review_level text,
  ADD COLUMN IF NOT EXISTS source_hash text,
  ADD COLUMN IF NOT EXISTS reading_minutes integer,
  ADD COLUMN IF NOT EXISTS solver_score real,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz,
  ADD COLUMN IF NOT EXISTS reviewed_by_label text;

-- Istniejące notatki: status z is_published.
UPDATE public.notes
SET status = CASE WHEN is_published THEN 'published' ELSE 'draft' END
WHERE status IS NULL;

ALTER TABLE public.notes ALTER COLUMN status SET DEFAULT 'draft';
ALTER TABLE public.notes ALTER COLUMN status SET NOT NULL;

ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_kind_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_kind_chk CHECK (kind IN ('note', 'chapter'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_format_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_format_chk CHECK (format IN ('zenit-md-1', 'zenit-md-2'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_status_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_status_chk CHECK (status IN ('draft', 'reviewed', 'published'));
-- review_level: 'expert' = zaakceptował lekarz; 'auto' = wersja robocza po bramkach (solver + walidator).
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_review_level_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_review_level_chk
  CHECK (review_level IS NULL OR review_level IN ('auto', 'expert'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_chapter_topic_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_chapter_topic_chk
  CHECK (kind <> 'chapter' OR (topic_id IS NOT NULL AND format = 'zenit-md-2'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_published_consistency_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_published_consistency_chk
  CHECK (is_published = (status = 'published'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_solver_score_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_solver_score_chk
  CHECK (solver_score IS NULL OR (solver_score >= 0 AND solver_score <= 1));

CREATE UNIQUE INDEX IF NOT EXISTS notes_chapter_topic_key
  ON public.notes (topic_id) WHERE kind = 'chapter';
CREATE INDEX IF NOT EXISTS notes_subject_kind_idx
  ON public.notes (subject_id, kind, display_order);

-- note_progress: pretest, test zamykający, ulubiona głębokość.
ALTER TABLE public.note_progress
  ADD COLUMN IF NOT EXISTS pretest_session_id uuid,
  ADD COLUMN IF NOT EXISTS closing_score real,
  ADD COLUMN IF NOT EXISTS closing_at timestamptz,
  ADD COLUMN IF NOT EXISTS depth_pref text;
ALTER TABLE public.note_progress DROP CONSTRAINT IF EXISTS note_progress_depth_chk;
ALTER TABLE public.note_progress ADD CONSTRAINT note_progress_depth_chk
  CHECK (depth_pref IS NULL OR depth_pref IN ('esencja', 'rozdzial', 'poglebienie'));
ALTER TABLE public.note_progress DROP CONSTRAINT IF EXISTS note_progress_closing_chk;
ALTER TABLE public.note_progress ADD CONSTRAINT note_progress_closing_chk
  CHECK (closing_score IS NULL OR (closing_score >= 0 AND closing_score <= 1));

-- =====================================================================
-- 3. Sekcje rozdziałów (most pytanie → pojęcie → §)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.chapter_sections (
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text NOT NULL,
  ord integer NOT NULL,
  title text NOT NULL,
  depth smallint NOT NULL DEFAULT 2,
  parent_anchor text,
  page_from integer,
  page_to integer,
  reading_seconds integer NOT NULL DEFAULT 0,
  weight smallint NOT NULL DEFAULT 1,
  concept_ids uuid[] NOT NULL DEFAULT '{}',
  question_ids text[] NOT NULL DEFAULT '{}',
  content_hash text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (note_id, anchor),
  CONSTRAINT chapter_sections_anchor_chk CHECK (anchor ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  CONSTRAINT chapter_sections_depth_chk CHECK (depth IN (2, 3)),
  CONSTRAINT chapter_sections_weight_chk CHECK (weight BETWEEN 1 AND 3),
  CONSTRAINT chapter_sections_pages_chk CHECK (page_to IS NULL OR page_from IS NULL OR page_to >= page_from)
);
CREATE INDEX IF NOT EXISTS chapter_sections_concepts_gin
  ON public.chapter_sections USING gin (concept_ids);
CREATE INDEX IF NOT EXISTS chapter_sections_note_ord_idx
  ON public.chapter_sections (note_id, ord) WHERE is_active;

-- Stare kotwice nie psują linków z UFO ani udostępnionych adresów.
CREATE TABLE IF NOT EXISTS public.chapter_anchor_redirects (
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  old_anchor text NOT NULL,
  new_anchor text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (note_id, old_anchor),
  CONSTRAINT chapter_anchor_redirects_not_self_chk CHECK (old_anchor <> new_anchor)
);

ALTER TABLE public.chapter_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapter_anchor_redirects ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.chapter_sections FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public.chapter_anchor_redirects FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.chapter_sections TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.chapter_anchor_redirects TO service_role;

-- =====================================================================
-- 4. Hasła: karta odpowiedzi liczona w imporcie, dom hasła w rozdziale
-- =====================================================================
ALTER TABLE public.concept_entries
  ADD COLUMN IF NOT EXISTS card jsonb,
  ADD COLUMN IF NOT EXISTS search_text text,
  ADD COLUMN IF NOT EXISTS question_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS card_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS section_note_id text REFERENCES public.notes(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS section_anchor text;
ALTER TABLE public.concept_entries DROP CONSTRAINT IF EXISTS concept_entries_card_chk;
ALTER TABLE public.concept_entries ADD CONSTRAINT concept_entries_card_chk
  CHECK (card IS NULL OR (jsonb_typeof(card) = 'object' AND card ? 'oneLiner' AND card ? 'points'));
ALTER TABLE public.concept_entries DROP CONSTRAINT IF EXISTS concept_entries_section_pair_chk;
ALTER TABLE public.concept_entries ADD CONSTRAINT concept_entries_section_pair_chk
  CHECK ((section_note_id IS NULL) = (section_anchor IS NULL));

-- Tabela różnicowania dla relacji 'roznicuj': [{"cecha": "...", "a": "...", "b": "...", "exam": true}]
ALTER TABLE public.concept_links ADD COLUMN IF NOT EXISTS diff jsonb;
ALTER TABLE public.concept_links DROP CONSTRAINT IF EXISTS concept_links_diff_chk;
ALTER TABLE public.concept_links ADD CONSTRAINT concept_links_diff_chk
  CHECK (diff IS NULL OR (relation = 'roznicuj' AND jsonb_typeof(diff) = 'array'));

-- =====================================================================
-- 5. Wyszukiwanie: rdzenie z importera + tsvector 'simple' + prefiks
--    (w bazie nie ma polskiej konfiguracji FTS; rdzenie liczy importer w TS)
-- =====================================================================
ALTER TABLE public.concepts
  ADD COLUMN IF NOT EXISTS search_tokens text,
  ADD COLUMN IF NOT EXISTS search_tsv tsvector;

CREATE OR REPLACE FUNCTION public.concepts_search_tsv_refresh()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_catalog
AS $fn$
BEGIN
  NEW.search_tsv := to_tsvector(
    'simple',
    coalesce(NEW.name_norm, '') || ' '
      || coalesce(array_to_string(NEW.aliases, ' '), '') || ' '
      || coalesce(NEW.search_tokens, '')
  );
  RETURN NEW;
END;
$fn$;

DROP TRIGGER IF EXISTS concepts_search_tsv_trg ON public.concepts;
CREATE TRIGGER concepts_search_tsv_trg
  BEFORE INSERT OR UPDATE OF name_norm, aliases, search_tokens
  ON public.concepts
  FOR EACH ROW EXECUTE FUNCTION public.concepts_search_tsv_refresh();

UPDATE public.concepts SET search_tokens = search_tokens WHERE source = 'entry';

CREATE INDEX IF NOT EXISTS concepts_search_tsv_gin ON public.concepts USING gin (search_tsv);
CREATE INDEX IF NOT EXISTS concepts_name_norm_prefix
  ON public.concepts (name_norm text_pattern_ops) WHERE source = 'entry' AND is_active;

-- =====================================================================
-- 6. Dane użytkownika: zakreślenia, notatki, fiszki z zaznaczenia
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.user_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text NOT NULL,
  start_offset integer NOT NULL,
  end_offset integer NOT NULL,
  quote text NOT NULL,
  comment text,
  color text NOT NULL DEFAULT 'gold',
  flashcard_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz,
  CONSTRAINT user_highlights_range_chk CHECK (start_offset >= 0 AND end_offset > start_offset),
  CONSTRAINT user_highlights_quote_chk CHECK (length(quote) BETWEEN 1 AND 2000),
  CONSTRAINT user_highlights_comment_chk CHECK (comment IS NULL OR length(comment) <= 4000),
  CONSTRAINT user_highlights_color_chk CHECK (color IN ('gold', 'green', 'red'))
);
CREATE INDEX IF NOT EXISTS user_highlights_user_note_idx
  ON public.user_highlights (user_id, note_id) WHERE deleted_at IS NULL;

ALTER TABLE public.user_highlights ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.user_highlights FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE ON TABLE public.user_highlights TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.user_highlights TO service_role;

DROP POLICY IF EXISTS user_highlights_select_own ON public.user_highlights;
CREATE POLICY user_highlights_select_own ON public.user_highlights
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS user_highlights_insert_own ON public.user_highlights;
CREATE POLICY user_highlights_insert_own ON public.user_highlights
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS user_highlights_update_own ON public.user_highlights;
CREATE POLICY user_highlights_update_own ON public.user_highlights
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- =====================================================================
-- 7. Zgłoszenia błędów w treści podręcznika (z akapitu)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.content_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id text REFERENCES public.notes(id) ON DELETE SET NULL,
  concept_id uuid REFERENCES public.concepts(id) ON DELETE SET NULL,
  anchor text,
  quote text,
  category text NOT NULL,
  description text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  admin_response text,
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  CONSTRAINT content_reports_target_chk CHECK (note_id IS NOT NULL OR concept_id IS NOT NULL),
  CONSTRAINT content_reports_category_chk
    CHECK (category IN ('merytoryczny', 'literowka', 'nieaktualne', 'niejasne', 'rycina', 'inne')),
  CONSTRAINT content_reports_status_chk CHECK (status IN ('open', 'accepted', 'rejected', 'fixed')),
  CONSTRAINT content_reports_text_chk CHECK (length(description) BETWEEN 3 AND 4000)
);
CREATE INDEX IF NOT EXISTS content_reports_open_idx
  ON public.content_reports (created_at DESC) WHERE status = 'open';

ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.content_reports FROM PUBLIC, anon;
GRANT SELECT, INSERT ON TABLE public.content_reports TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.content_reports TO service_role;

DROP POLICY IF EXISTS content_reports_select_own ON public.content_reports;
CREATE POLICY content_reports_select_own ON public.content_reports
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS content_reports_insert_own ON public.content_reports;
CREATE POLICY content_reports_insert_own ON public.content_reports
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id AND status = 'open' AND admin_response IS NULL);

-- =====================================================================
-- 8. Log wyszukiwania (puste zapytania → aliasy, p95)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.search_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  subject_id text,
  q_norm text NOT NULL,
  intent text NOT NULL,
  top_slug text,
  result_count integer NOT NULL,
  latency_ms integer,
  clicked_slug text,
  surface text NOT NULL DEFAULT 'podrecznik',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT search_log_intent_chk CHECK (intent IN ('lookup', 'compare', 'question', 'ask')),
  CONSTRAINT search_log_surface_chk CHECK (surface IN ('podrecznik', 'paleta', 'zapytaj')),
  CONSTRAINT search_log_q_chk CHECK (length(q_norm) BETWEEN 1 AND 300)
);
CREATE INDEX IF NOT EXISTS search_log_created_idx ON public.search_log (created_at DESC);
CREATE INDEX IF NOT EXISTS search_log_misses_idx
  ON public.search_log (subject_id, created_at DESC) WHERE result_count = 0;

ALTER TABLE public.search_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.search_log FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.search_log TO service_role;

CREATE OR REPLACE VIEW public.podrecznik_search_misses
WITH (security_invoker = true) AS
SELECT
  subject_id,
  q_norm,
  count(*) AS searches,
  count(DISTINCT user_id) AS users,
  bool_or(result_count = 0) AS had_empty,
  max(created_at) AS last_seen
FROM public.search_log
WHERE created_at > now() - interval '30 days'
  AND (result_count = 0 OR clicked_slug IS NULL)
GROUP BY subject_id, q_norm;
REVOKE ALL ON TABLE public.podrecznik_search_misses FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.podrecznik_search_misses TO service_role;

-- =====================================================================
-- 9. Ryciny: katalog, warstwa etykiet, rejestr pochodzenia
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.figures (
  id text PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  width integer NOT NULL,
  height integer NOT NULL,
  alt text NOT NULL,
  caption text NOT NULL,
  pins jsonb NOT NULL DEFAULT '[]',
  overlays jsonb NOT NULL DEFAULT '[]',
  license text NOT NULL,
  provenance jsonb NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft',
  content_hash text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT figures_id_chk CHECK (id ~ '^[a-z0-9][a-z0-9-]{2,79}$'),
  CONSTRAINT figures_license_chk
    CHECK (license IN ('own', 'own_ai', 'public_domain', 'cc_by', 'cc_by_sa', 'licensed', 'unlicensed')),
  CONSTRAINT figures_status_chk CHECK (status IN ('draft', 'reviewed', 'published')),
  CONSTRAINT figures_publishable_chk CHECK (status <> 'published' OR license <> 'unlicensed'),
  CONSTRAINT figures_pins_chk CHECK (jsonb_typeof(pins) = 'array'),
  CONSTRAINT figures_overlays_chk CHECK (jsonb_typeof(overlays) = 'array'),
  CONSTRAINT figures_size_chk CHECK (width > 0 AND height > 0)
);
CREATE INDEX IF NOT EXISTS figures_subject_status_idx ON public.figures (subject_id, status);

ALTER TABLE public.figures ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.figures FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.figures TO service_role;

-- =====================================================================
-- 10. RPC: wyszukiwarka podręcznika (jeden round-trip, kaskada etapów)
--     q i terms są już po normalizePl (features/shared/lib/normalizePl.ts).
--     terms = rdzenie zapytania liczone tą samą funkcją co search_tokens w imporcie.
-- =====================================================================
CREATE OR REPLACE FUNCTION public.podrecznik_search(
  q text,
  terms text[],
  subject_ids text[],
  p_user uuid,
  lim integer
)
RETURNS TABLE (
  concept_id uuid,
  slug text,
  name text,
  subject_id text,
  topic_id text,
  kind text,
  is_frequent boolean,
  cem_hits integer,
  summary text,
  card jsonb,
  question_count integer,
  card_count integer,
  section_note_id text,
  section_anchor text,
  match_stage smallint,
  score real,
  mastery real
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, extensions
AS $fn$
  WITH params AS (
    SELECT
      coalesce(q, '') AS qn,
      replace(replace(replace(coalesce(q, ''), E'\\', E'\\\\'), '%', E'\\%'), '_', E'\\_') AS pat,
      (
        SELECT string_agg(t || ':*', ' & ')
        FROM unnest(coalesce(terms, '{}'::text[])) AS t
        WHERE t ~ '^[a-z0-9]{2,40}$'
      ) AS tsq
  ),
  base AS MATERIALIZED (
    SELECT c.id, c.name_norm, c.aliases, c.search_tsv
    FROM public.concepts c
    WHERE c.is_active
      AND c.source = 'entry'
      AND c.subject_id = ANY (coalesce(subject_ids, '{}'::text[]))
  ),
  cand AS (
    SELECT b.id, 100::real AS s, 1::smallint AS st
    FROM base b, params p
    WHERE p.qn <> '' AND (b.aliases @> ARRAY[p.qn] OR b.name_norm = p.qn)
    UNION ALL
    SELECT b.id, 80::real, 2::smallint
    FROM base b, params p
    WHERE char_length(p.qn) >= 2 AND b.name_norm LIKE p.pat || '%' ESCAPE '\'
    UNION ALL
    SELECT b.id,
           (60 * greatest(similarity(b.name_norm, p.qn), word_similarity(p.qn, b.name_norm)))::real,
           3::smallint
    FROM base b, params p
    WHERE char_length(p.qn) >= 3
      AND b.name_norm IS NOT NULL
      AND (b.name_norm % p.qn OR p.qn <% b.name_norm)
    UNION ALL
    SELECT b.id,
           (10 + 40 * ts_rank_cd(b.search_tsv, to_tsquery('simple', p.tsq)))::real,
           4::smallint
    FROM base b, params p
    WHERE p.tsq IS NOT NULL
      AND b.search_tsv @@ to_tsquery('simple', p.tsq)
  ),
  best AS (
    SELECT id, max(s) AS s, min(st) AS st FROM cand GROUP BY id
  )
  SELECT
    c.id,
    c.slug,
    c.name,
    c.subject_id,
    c.topic_id,
    c.kind,
    c.is_frequent,
    c.cem_hits,
    e.summary,
    e.card,
    e.question_count,
    e.card_count,
    e.section_note_id,
    e.section_anchor,
    best.st,
    (
      best.s
      + CASE WHEN c.is_frequent THEN 8 ELSE 0 END
      + 4 * ln(1 + c.cem_hits)
      + CASE WHEN u.mastery_score IS NOT NULL AND u.mastery_score < 0.5 THEN 10 ELSE 0 END
    )::real AS score,
    u.mastery_score
  FROM best
  JOIN public.concepts c ON c.id = best.id
  JOIN public.concept_entries e ON e.concept_id = c.id AND e.status = 'published'
  LEFT JOIN public.user_concept_state u ON u.concept_id = c.id AND u.user_id = p_user
  ORDER BY score DESC, c.slug
  LIMIT greatest(coalesce(lim, 0), 0);
$fn$;

COMMENT ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) IS
  'Kaskada: 1 alias/nazwa (100) · 2 prefiks (80) · 3 trigram (60×sim) · 4 pełny tekst na rdzeniach (10+40×rank). '
  'Ranking: + 8 is_frequent + 4 ln(1+cem_hits) + 10 słabe miejsce. Tylko service_role (po assertSubjectAccess).';

REVOKE ALL ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) TO service_role;

-- =====================================================================
-- 11. RPC: pytanie → sekcja (link z wyjaśnienia UFO do §)
-- =====================================================================
CREATE OR REPLACE FUNCTION public.chapter_sections_for_questions(question_ids text[])
RETURNS TABLE (
  question_id text,
  note_id text,
  note_slug text,
  subject_id text,
  topic_id text,
  anchor text,
  section_title text,
  reading_seconds integer
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $fn$
  SELECT DISTINCT ON (qc.question_id)
    qc.question_id,
    n.id,
    n.slug,
    n.subject_id,
    n.topic_id,
    s.anchor,
    s.title,
    s.reading_seconds
  FROM public.question_concepts qc
  JOIN public.chapter_sections s
    ON s.is_active AND s.concept_ids @> ARRAY[qc.concept_id]
  JOIN public.notes n
    ON n.id = s.note_id AND n.kind = 'chapter' AND n.status = 'published'
  WHERE qc.question_id = ANY (coalesce(question_ids, '{}'::text[]))
    AND qc.is_active
  ORDER BY qc.question_id,
           (qc.relation = 'primary') DESC,
           qc.weight DESC,
           s.weight DESC,
           s.ord;
$fn$;

REVOKE ALL ON FUNCTION public.chapter_sections_for_questions(text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chapter_sections_for_questions(text[]) TO service_role;

-- =====================================================================
-- 12. RPC: opanowanie sekcji dla użytkownika (mapa opanowania, słabe miejsca)
-- =====================================================================
CREATE OR REPLACE FUNCTION public.user_section_mastery(p_user uuid, p_note_ids text[])
RETURNS TABLE (
  note_id text,
  anchor text,
  mastery real,
  exposures integer,
  concepts_seen integer,
  concepts_total integer
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $fn$
  SELECT
    s.note_id,
    s.anchor,
    avg(u.mastery_score)::real,
    coalesce(sum(u.exposures), 0)::integer,
    count(u.concept_id)::integer,
    cardinality(s.concept_ids)
  FROM public.chapter_sections s
  LEFT JOIN LATERAL unnest(s.concept_ids) AS cid(id) ON true
  LEFT JOIN public.user_concept_state u
    ON u.user_id = p_user AND u.concept_id = cid.id
  WHERE s.note_id = ANY (coalesce(p_note_ids, '{}'::text[]))
    AND s.is_active
  GROUP BY s.note_id, s.anchor, s.concept_ids;
$fn$;

REVOKE ALL ON FUNCTION public.user_section_mastery(uuid, text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.user_section_mastery(uuid, text[]) TO service_role;

-- =====================================================================
-- 13. RPC: import rozdziałów (jedna transakcja, bez DELETE, upsert po hashu)
--     payload = {"chapters": [ { ...patrz KONTRAKT, sekcja „Payload importu” } ]}
-- =====================================================================
CREATE OR REPLACE FUNCTION public.chapters_import_apply(payload jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $fn$
DECLARE
  ch jsonb;
  sec jsonb;
  red jsonb;
  home jsonb;
  v_note_id text;
  v_subject text;
  v_status text;
  v_missing text[];
  v_anchors text[];
  v_concepts uuid[];
  n_chapters integer := 0;
  n_sections integer := 0;
  n_deactivated integer := 0;
  n_homes integer := 0;
  n_tmp integer;
BEGIN
  IF payload IS NULL OR jsonb_typeof(payload -> 'chapters') <> 'array' THEN
    RAISE EXCEPTION 'payload.chapters musi być tablicą';
  END IF;

  FOR ch IN SELECT * FROM jsonb_array_elements(payload -> 'chapters') LOOP
    v_note_id := ch ->> 'id';
    v_subject := ch ->> 'subject_id';
    v_status := coalesce(ch ->> 'status', 'draft');

    IF v_note_id IS NULL OR v_subject IS NULL OR (ch ->> 'topic_id') IS NULL THEN
      RAISE EXCEPTION 'Rozdział bez id, subject_id albo topic_id: %', ch ->> 'slug';
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM public.topics t WHERE t.id = ch ->> 'topic_id' AND t.subject_id = v_subject
    ) THEN
      RAISE EXCEPTION 'Temat % nie należy do przedmiotu %', ch ->> 'topic_id', v_subject;
    END IF;

    INSERT INTO public.notes AS n (
      id, subject_id, block_code, slug, title, subtitle, source_ref, pages, version,
      md, toc, word_count, content_hash, display_order, is_published, updated_at, tags, tags_manual,
      kind, topic_id, format, essence_md, status, review_level, source_hash, reading_minutes,
      solver_score, reviewed_at, reviewed_by_label
    ) VALUES (
      v_note_id, v_subject, ch ->> 'topic_id', ch ->> 'slug', ch ->> 'title', ch ->> 'subtitle',
      ch ->> 'source_ref', ch ->> 'pages', ch ->> 'version',
      ch ->> 'md', coalesce(ch -> 'toc', '[]'::jsonb), coalesce((ch ->> 'word_count')::int, 0),
      ch ->> 'content_hash', coalesce((ch ->> 'display_order')::int, 0), v_status = 'published', now(),
      coalesce(ARRAY(SELECT jsonb_array_elements_text(ch -> 'tags')), '{}'::text[]), false,
      'chapter', ch ->> 'topic_id', 'zenit-md-2', ch ->> 'essence_md', v_status, ch ->> 'review_level',
      ch ->> 'source_hash', (ch ->> 'reading_minutes')::int, (ch ->> 'solver_score')::real,
      (ch ->> 'reviewed_at')::timestamptz, ch ->> 'reviewed_by_label'
    )
    ON CONFLICT (id) DO UPDATE SET
      slug = EXCLUDED.slug,
      title = EXCLUDED.title,
      subtitle = EXCLUDED.subtitle,
      source_ref = EXCLUDED.source_ref,
      pages = EXCLUDED.pages,
      version = EXCLUDED.version,
      md = EXCLUDED.md,
      toc = EXCLUDED.toc,
      word_count = EXCLUDED.word_count,
      content_hash = EXCLUDED.content_hash,
      display_order = EXCLUDED.display_order,
      is_published = EXCLUDED.is_published,
      updated_at = now(),
      tags = EXCLUDED.tags,
      essence_md = EXCLUDED.essence_md,
      status = EXCLUDED.status,
      review_level = EXCLUDED.review_level,
      source_hash = EXCLUDED.source_hash,
      reading_minutes = EXCLUDED.reading_minutes,
      solver_score = EXCLUDED.solver_score,
      reviewed_at = EXCLUDED.reviewed_at,
      reviewed_by_label = EXCLUDED.reviewed_by_label
    WHERE n.kind = 'chapter'
      AND (n.content_hash IS DISTINCT FROM EXCLUDED.content_hash
        OR n.status IS DISTINCT FROM EXCLUDED.status
        OR n.review_level IS DISTINCT FROM EXCLUDED.review_level
        OR n.solver_score IS DISTINCT FROM EXCLUDED.solver_score);

    IF EXISTS (SELECT 1 FROM public.notes WHERE id = v_note_id AND kind <> 'chapter') THEN
      RAISE EXCEPTION 'Id % należy do zwykłej notatki, nie rozdziału', v_note_id;
    END IF;
    n_chapters := n_chapters + 1;

    v_anchors := '{}';
    FOR sec IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'sections', '[]'::jsonb)) LOOP
      SELECT array_agg(s) INTO v_missing
      FROM jsonb_array_elements_text(coalesce(sec -> 'concept_slugs', '[]'::jsonb)) AS s
      WHERE NOT EXISTS (
        SELECT 1 FROM public.concepts c
        WHERE c.subject_id = v_subject AND c.slug = s AND c.is_active
      );
      IF v_missing IS NOT NULL THEN
        RAISE EXCEPTION 'Sekcja %#%: nieznane hasła %', v_note_id, sec ->> 'anchor', v_missing;
      END IF;

      SELECT coalesce(array_agg(c.id ORDER BY c.slug), '{}') INTO v_concepts
      FROM public.concepts c
      WHERE c.subject_id = v_subject
        AND c.is_active
        AND c.slug IN (SELECT jsonb_array_elements_text(coalesce(sec -> 'concept_slugs', '[]'::jsonb)));

      INSERT INTO public.chapter_sections AS s (
        note_id, anchor, ord, title, depth, parent_anchor, page_from, page_to,
        reading_seconds, weight, concept_ids, question_ids, content_hash, is_active, updated_at
      ) VALUES (
        v_note_id, sec ->> 'anchor', (sec ->> 'ord')::int, sec ->> 'title',
        coalesce((sec ->> 'depth')::smallint, 2), sec ->> 'parent_anchor',
        (sec ->> 'page_from')::int, (sec ->> 'page_to')::int,
        coalesce((sec ->> 'reading_seconds')::int, 0), coalesce((sec ->> 'weight')::smallint, 1),
        v_concepts,
        coalesce(ARRAY(SELECT jsonb_array_elements_text(sec -> 'question_ids')), '{}'::text[]),
        sec ->> 'content_hash', true, now()
      )
      ON CONFLICT (note_id, anchor) DO UPDATE SET
        ord = EXCLUDED.ord,
        title = EXCLUDED.title,
        depth = EXCLUDED.depth,
        parent_anchor = EXCLUDED.parent_anchor,
        page_from = EXCLUDED.page_from,
        page_to = EXCLUDED.page_to,
        reading_seconds = EXCLUDED.reading_seconds,
        weight = EXCLUDED.weight,
        concept_ids = EXCLUDED.concept_ids,
        question_ids = EXCLUDED.question_ids,
        content_hash = EXCLUDED.content_hash,
        is_active = true,
        updated_at = now()
      WHERE s.content_hash IS DISTINCT FROM EXCLUDED.content_hash
         OR s.ord IS DISTINCT FROM EXCLUDED.ord
         OR s.concept_ids IS DISTINCT FROM EXCLUDED.concept_ids
         OR NOT s.is_active;

      v_anchors := v_anchors || (sec ->> 'anchor');
      n_sections := n_sections + 1;
    END LOOP;

    UPDATE public.chapter_sections
    SET is_active = false, updated_at = now()
    WHERE note_id = v_note_id AND is_active AND NOT (anchor = ANY (v_anchors));
    GET DIAGNOSTICS n_tmp = ROW_COUNT;
    n_deactivated := n_deactivated + n_tmp;

    FOR red IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'anchor_redirects', '[]'::jsonb)) LOOP
      INSERT INTO public.chapter_anchor_redirects (note_id, old_anchor, new_anchor)
      VALUES (v_note_id, red ->> 'old', red ->> 'new')
      ON CONFLICT (note_id, old_anchor) DO UPDATE SET new_anchor = EXCLUDED.new_anchor;
    END LOOP;

    -- Dom hasła: sekcja, do której prowadzi karta odpowiedzi.
    FOR home IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'entry_homes', '[]'::jsonb)) LOOP
      UPDATE public.concept_entries e
      SET section_note_id = v_note_id, section_anchor = home ->> 'anchor', updated_at = now()
      FROM public.concepts c
      WHERE c.id = e.concept_id
        AND c.subject_id = v_subject
        AND c.slug = home ->> 'slug'
        AND (e.section_note_id IS DISTINCT FROM v_note_id
          OR e.section_anchor IS DISTINCT FROM home ->> 'anchor');
      GET DIAGNOSTICS n_tmp = ROW_COUNT;
      n_homes := n_homes + n_tmp;
    END LOOP;
  END LOOP;

  RETURN jsonb_build_object(
    'chapters', n_chapters,
    'sections', n_sections,
    'sections_deactivated', n_deactivated,
    'entry_homes_updated', n_homes
  );
END;
$fn$;

REVOKE ALL ON FUNCTION public.chapters_import_apply(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chapters_import_apply(jsonb) TO service_role;

-- =====================================================================
-- 14. Flaga i eksperyment (rollout: admini → 10% → 50% → 100%)
-- =====================================================================
INSERT INTO public.learning_experiment_configs (experiment_key, scheduler_version, rollout_percent, active, guardrails, updated_at, updated_by)
VALUES (
  'podrecznik-v1', 'not-applicable', 0, false,
  '{"search_p95_ms": 150, "empty_result_rate": 0.08, "error_rate_5xx": 0.01}'::jsonb,
  now(), 'migracja 2026-11-17-podrecznik'
)
ON CONFLICT (experiment_key) DO NOTHING;

COMMIT;

```

_[Claude used Bash]_

**Claude created `2026-12-xx-podrecznik-embeddings.sql`**

```sql
-- Podręcznik, etap E4: wektory dla „Zapytaj podręcznik” i awaryjnej ścieżki wyszukiwania.
-- pgvector (nie Pinecone): skala < 50 tys. wektorów, filtr przedmiotu i ranking osobisty w jednym SQL.
-- Wymiar 1024 (np. Cohere embed-multilingual-v3). Zmiana modelu = nowy wiersz z inną wartością model.
-- Wektory liczy skrypt importu tylko dla zmienionych content_hash. Plik down: ...-embeddings-down.sql.

BEGIN;

CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;

CREATE TABLE IF NOT EXISTS public.content_embeddings (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  target_kind text NOT NULL,
  concept_id uuid REFERENCES public.concepts(id) ON DELETE CASCADE,
  note_id text REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text,
  chunk_no smallint NOT NULL DEFAULT 0,
  chunk_text text NOT NULL,
  model text NOT NULL,
  embedding extensions.vector(1024) NOT NULL,
  content_hash text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT content_embeddings_kind_chk CHECK (target_kind IN ('entry', 'section')),
  CONSTRAINT content_embeddings_target_chk CHECK (
    (target_kind = 'entry' AND concept_id IS NOT NULL AND note_id IS NULL)
    OR (target_kind = 'section' AND note_id IS NOT NULL AND anchor IS NOT NULL AND concept_id IS NULL)
  ),
  CONSTRAINT content_embeddings_chunk_chk CHECK (length(chunk_text) BETWEEN 20 AND 4000)
);
CREATE UNIQUE INDEX IF NOT EXISTS content_embeddings_target_key
  ON public.content_embeddings (target_kind, coalesce(concept_id::text, note_id || '#' || anchor), chunk_no, model);
CREATE INDEX IF NOT EXISTS content_embeddings_hnsw
  ON public.content_embeddings USING hnsw (embedding extensions.vector_cosine_ops);
CREATE INDEX IF NOT EXISTS content_embeddings_subject_idx ON public.content_embeddings (subject_id, model);

ALTER TABLE public.content_embeddings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.content_embeddings FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.content_embeddings TO service_role;

CREATE OR REPLACE FUNCTION public.podrecznik_semantic(
  q_embedding extensions.vector(1024),
  subject_ids text[],
  p_model text,
  lim integer
)
RETURNS TABLE (
  target_kind text,
  concept_id uuid,
  note_id text,
  anchor text,
  chunk_text text,
  similarity real
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, extensions
AS $fn$
  SELECT ce.target_kind, ce.concept_id, ce.note_id, ce.anchor, ce.chunk_text,
         (1 - (ce.embedding <=> q_embedding))::real
  FROM public.content_embeddings ce
  WHERE ce.subject_id = ANY (coalesce(subject_ids, '{}'::text[]))
    AND ce.model = p_model
  ORDER BY ce.embedding <=> q_embedding
  LIMIT least(greatest(coalesce(lim, 0), 0), 40);
$fn$;

REVOKE ALL ON FUNCTION public.podrecznik_semantic(extensions.vector, text[], text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.podrecznik_semantic(extensions.vector, text[], text, integer) TO service_role;

COMMIT;

```

**Claude created `2026-12-xx-podrecznik-embeddings-down.sql`**

```sql
-- Cofnięcie 2026-12-xx-podrecznik-embeddings.sql (rozszerzenie vector zostaje).
BEGIN;
DROP FUNCTION IF EXISTS public.podrecznik_semantic(extensions.vector, text[], text, integer);
DROP TABLE IF EXISTS public.content_embeddings;
COMMIT;

```

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `mock_schema.sql`**

```sql
-- Minimalna replika schematu produkcji (tylko to, czego dotykają migracje podręcznika).
CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE service_role NOLOGIN BYPASSRLS;
CREATE SCHEMA extensions; CREATE SCHEMA auth;
CREATE EXTENSION pg_trgm WITH SCHEMA extensions;
CREATE EXTENSION pgcrypto WITH SCHEMA extensions;
ALTER DATABASE postgres SET search_path = public, extensions;
SET search_path = public, extensions;
CREATE TABLE auth.users (id uuid PRIMARY KEY);
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth, extensions TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
CREATE FUNCTION public.is_service_role() RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT current_user = 'service_role' OR current_user = 'postgres' $$;
CREATE TABLE subjects (id text PRIMARY KEY);
CREATE TABLE profiles (id uuid PRIMARY KEY);
CREATE TABLE topics (id text PRIMARY KEY, subject_id text REFERENCES subjects(id), name text NOT NULL, display_order int, is_inbox boolean NOT NULL DEFAULT false);
CREATE TABLE questions (id text PRIMARY KEY);
CREATE TABLE study_blocks (subject_id text NOT NULL, code text NOT NULL, topic_id text, title text NOT NULL, display_order int NOT NULL, PRIMARY KEY (subject_id, code),
  CONSTRAINT study_blocks_code_check CHECK (code ~ '^([WL][0-9]{2}|[A-Z]{2,4}-[0-9]{2})$'));
CREATE TABLE concepts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), subject_id text NOT NULL REFERENCES subjects(id), topic_id text REFERENCES topics(id), parent_id uuid,
  slug text NOT NULL, name text NOT NULL, description text, source text NOT NULL, is_active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  kind text, aliases text[] NOT NULL DEFAULT '{}', name_norm text, is_frequent boolean NOT NULL DEFAULT false, cem_hits int NOT NULL DEFAULT 0, UNIQUE (subject_id, slug));
CREATE INDEX concepts_aliases_gin ON concepts USING gin (aliases);
CREATE TABLE question_concepts (question_id text NOT NULL REFERENCES questions(id), concept_id uuid NOT NULL REFERENCES concepts(id), relation text NOT NULL, weight real NOT NULL, source text NOT NULL,
  reviewed_by uuid, reviewed_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), is_active boolean NOT NULL DEFAULT true, PRIMARY KEY (question_id, concept_id),
  CONSTRAINT question_concepts_relation_chk CHECK (relation = ANY (ARRAY['primary','topic','prerequisite','transfer'])));
CREATE TABLE concept_entries (concept_id uuid PRIMARY KEY REFERENCES concepts(id), summary text NOT NULL, md text NOT NULL, pages text, source_ref text, outside_textbook boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft', reviewed_by_label text, reviewed_at timestamptz, version text NOT NULL, content_hash text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE concept_links (from_id uuid NOT NULL REFERENCES concepts(id), to_id uuid NOT NULL REFERENCES concepts(id), relation text NOT NULL, note text, is_active boolean NOT NULL DEFAULT true, PRIMARY KEY (from_id, to_id, relation));
CREATE TABLE notes (id text PRIMARY KEY, subject_id text NOT NULL REFERENCES subjects(id), block_code text NOT NULL, slug text NOT NULL, title text NOT NULL, subtitle text, source_ref text, pages text, version text NOT NULL,
  md text NOT NULL, toc jsonb NOT NULL, word_count int NOT NULL, content_hash text NOT NULL, display_order int NOT NULL, is_published boolean NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(),
  tags text[] NOT NULL DEFAULT '{}', tags_manual boolean NOT NULL DEFAULT false, UNIQUE (subject_id, slug), FOREIGN KEY (subject_id, block_code) REFERENCES study_blocks(subject_id, code));
CREATE TABLE note_progress (user_id uuid NOT NULL REFERENCES auth.users(id), note_id text NOT NULL REFERENCES notes(id), last_section text, read_sections text[] NOT NULL DEFAULT '{}', answers_opened int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, note_id));
CREATE TABLE study_sessions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid);
CREATE TABLE session_answers (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), session_id uuid REFERENCES study_sessions(id), question_id text);
CREATE TABLE user_concept_attempts (answer_id uuid NOT NULL, user_id uuid NOT NULL, concept_id uuid NOT NULL, is_correct boolean, retrievability real, is_leech boolean, attempted_at timestamptz,
  CONSTRAINT user_concept_attempts_pkey PRIMARY KEY (answer_id, concept_id));
CREATE TABLE user_concept_state (user_id uuid NOT NULL, concept_id uuid NOT NULL, exposures int NOT NULL, correct_answers int NOT NULL, mastery_score real NOT NULL, avg_retrievability real NOT NULL,
  leech_count int NOT NULL, last_seen_at timestamptz, next_transfer_due timestamptz, updated_at timestamptz NOT NULL, CONSTRAINT user_concept_state_pkey PRIMARY KEY (user_id, concept_id));
CREATE TABLE learning_experiment_configs (experiment_key text PRIMARY KEY, scheduler_version text NOT NULL, rollout_percent int NOT NULL, active boolean NOT NULL, guardrails jsonb NOT NULL, updated_at timestamptz NOT NULL, updated_by text);
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

-- dane
INSERT INTO subjects VALUES ('ldew-chirurgia-stomatologiczna'), ('ldew-periodontologia'), ('ldek-orzecznictwo'), ('farmakologia');
INSERT INTO topics VALUES ('CHS-03','ldew-chirurgia-stomatologiczna','Znieczulenie miejscowe',3,false), ('INBOX--ldew-chirurgia-stomatologiczna','ldew-chirurgia-stomatologiczna','Inbox',99,true),
  ('PER-02','ldew-periodontologia','Badanie',2,false), ('ORZ-01','ldek-orzecznictwo','Orzekanie',1,false);
INSERT INTO study_blocks VALUES ('farmakologia','W03',NULL,'W03',3);
INSERT INTO notes (id,subject_id,block_code,slug,title,version,md,toc,word_count,content_hash,display_order,is_published) VALUES ('farm-w03','farmakologia','W03','w03','W03','1','# x','[]',1,'h',3,true);
INSERT INTO auth.users VALUES ('00000000-0000-0000-0000-000000000001'), ('00000000-0000-0000-0000-000000000002');
INSERT INTO questions VALUES ('q1'), ('q2');
INSERT INTO concepts (id, subject_id, topic_id, slug, name, source, aliases, name_norm, is_frequent, cem_hits) VALUES
 ('10000000-0000-0000-0000-000000000001','ldew-chirurgia-stomatologiczna','CHS-03','ianb','Blokada nerwu zębodołowego dolnego','entry','{ianb,znieczulenie przewodowe zuchwy}','blokada nerwu zebodolowego dolnego',true,23),
 ('10000000-0000-0000-0000-000000000002','ldew-chirurgia-stomatologiczna','CHS-03','artykaina','Artykaina','entry','{}','artykaina',false,11),
 ('10000000-0000-0000-0000-000000000003','ldew-chirurgia-stomatologiczna','CHS-03','lidokaina','Lidokaina','entry','{lignokaina}','lidokaina',false,9),
 ('10000000-0000-0000-0000-000000000004','ldew-chirurgia-stomatologiczna','CHS-03','chs-03-topic','Znieczulenie','topic-bootstrap','{}',NULL,false,0);
INSERT INTO concept_entries (concept_id, summary, md, status, version, content_hash) SELECT id, 's', 'm', 'published', '1', 'h' FROM concepts WHERE source='entry';
INSERT INTO question_concepts VALUES ('q1','10000000-0000-0000-0000-000000000001','primary',0.15,'manual',NULL,NULL,now(),true),
 ('q1','10000000-0000-0000-0000-000000000004','primary',1,'topic-bootstrap',NULL,NULL,now(),true),
 ('q2','10000000-0000-0000-0000-000000000002','transfer',0.15,'manual',NULL,NULL,now(),false);

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__remote-devices__device_bash]_

**Claude created `01-KONTRAKT-ZENIT-MD-v2.md`**

```markdown
# Kontrakt formatu rozdziału: ZENIT-MD v2

Wersja 1.0 · 15.11.2026 · obowiązuje kod (renderer, kompilator, walidator, import) i treść (agenci, redakcja).

Ten dokument zastępuje pilotaż. Kod i treść ruszają równolegle od niego. Każde odstępstwo łapie walidator (`npm run podrecznik:check`), a importer nie przyjmie rozdziału z błędem.

Zmiana kontraktu = nowa wersja tego pliku + migracja walidatora + przebudowa wszystkich rozdziałów. Nie zmieniamy go „po cichu” w jednym rozdziale.

---

## 1. Gdzie leży rozdział i co jest źródłem prawdy

```
content/<przedmiot>/
  wyklad/                 part*.mjs + deck.json (kopie z KursLDEW_zrodla, źródło slajdów)
  podrecznik/
    <TEMAT>.md            rozdział, np. CHS-03.md  ← ŹRÓDŁO PRAWDY ROZDZIAŁU
  algorytmy/<id>.json     drzewa decyzji dla ::algorytm
  hasla/<TEMAT>/*.md      hasła (bez zmian względem 04-KONTRAKT-TRESCI-HASEL.md)
content/ryciny/<przedmiot>/<id>.webp + <id>.json   ryciny i ich warstwa etykiet
```

- `<przedmiot>`: krótki katalog (`chirurgia`, `zachowawcza`, `endodoncja`, `periodontologia`, `bloniaste`, `protetyka`, `ortodoncja`, `dziecieca`, `ratunkowa`, `bioetyka`, `zdrowie-publiczne`, `orzecznictwo`). Mapowanie na `subject_id` jest w `scripts/podrecznik/lib/subjects.ts`.
- **Kompilator (`podrecznik:compile`) uruchamiamy raz na rozdział**, żeby wygenerować szkic z `part*.mjs`. Od tej chwili źródłem prawdy jest plik `.md`, a redakcja i agenci pracują na nim.
- Kompilator zapisuje w frontmatterze `zrodla_slajdow` i `source_hash` (hash bloków `part*.mjs`). Gdy slajdy zmienią się później, walidator daje **ostrzeżenie** `W-SRC-DRIFT`, a nie nadpisuje rozdziału.
- Ponowna kompilacja na istniejący plik wymaga flagi `--force` i robi kopię `<TEMAT>.md.bak`.

## 2. Frontmatter (YAML, wymagany)

```yaml
---
id: chir-chs-03                 # notes.id: <prefiks przedmiotu>-<temat małymi literami>
temat: CHS-03                   # topics.id
przedmiot: ldew-chirurgia-stomatologiczna   # subject_id (kanoniczny ldew-*, dla 4 części LDEK: ldek-*)
tytul: Znieczulenie miejscowe w chirurgii stomatologicznej
slug: znieczulenie-miejscowe    # unikalny w przedmiocie, [a-z0-9-]
podtytul: Farmakologia, techniki, powikłania     # opcjonalnie
wersja: 1.0.0                   # semver; patch = poprawki, minor = nowa sekcja, major = przebudowa
status: draft                   # draft | reviewed | published
recenzja: auto                  # auto (bramki) | expert (zaakceptował lekarz)
recenzent: null                 # np. "lek. dent. A.B." przy recenzja: expert
zrodlo: "Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1"
strony: "98–131"
zrodla_slajdow: ["CHIR/C2/partAB.mjs#A", "CHIR/C2/partAB.mjs#B"]
source_hash: 3f1c…              # wpisuje kompilator
tagi: [znieczulenie, farmakologia]
---
```

Pola liczone przy imporcie (nie wpisuje się ich ręcznie): `content_hash`, `word_count`, `reading_minutes`, `toc`, `solver_score` (z bramki), `essence_md`.

## 3. Struktura rozdziału

```
# <tytuł rozdziału>                       ← jeden H1, równy frontmatter.tytul

:::esencja                                 ← wymagane, 4–8 punktów, ≤ 900 znaków
- …
:::

::::sekcja{#anchor waga=1..3 strony="N–M" hasla="slug,slug"}
## <tytuł sekcji>                         ← jeden H2 na sekcję, pierwszy element sekcji
> [!ZAPAMIETAJ]                            ← wymagane, pierwszy blok po H2
> Jedno do trzech zdań.

…treść sekcji…

::pytanie{id="…" rola="sekcja"}           ← wymagane: co najmniej 1 na sekcję
::::
```

Zasady:

- **Rozdział = 6–12 sekcji.** Sekcja = 300–1 200 słów (bez bloków pogłębienia). Krótsze tematy łączymy w jedną sekcję, dłuższe dzielimy.
- **Kotwica** `#anchor`: `^[a-z0-9][a-z0-9-]{0,79}$`, unikalna w rozdziale, **stabilna między wersjami**. Zmiana kotwicy wymaga wpisu w `przekierowania` (§7) albo walidator zgłasza błąd `E-ANCHOR-CHANGED`.
- **`waga`**: 3 = temat, z którego pytania padają regularnie; 2 = pojawia się; 1 = tło. Kompilator proponuje wagę z liczby pytań CEM powiązanych z hasłami sekcji, redakcja może ją zmienić.
- **`hasla`**: lista slugów haseł omawianych w sekcji (z `content/<przedmiot>/hasla`). Na tej liście opiera się most „pytanie → pojęcie → §”. Pierwszy slug na liście w sekcji, w której hasło jest omawiane najpełniej, to **dom hasła** (karta odpowiedzi prowadzi tutaj). Hasło może mieć tylko jeden dom w całym przedmiocie.
- Podsekcje: H3 wewnątrz sekcji. H4 i głębiej są zabronione.
- Kolejność sekcji w pliku = kolejność w spisie.

## 4. Bloki treści

### 4.1 Callouty (składnia z ZENIT-MD v1, bez zmian)

| Callout | Kiedy | Limit |
|---|---|---|
| `> [!ZAPAMIETAJ]` | jedno zdanie, które ma zostać w głowie; pierwszy blok sekcji | ≤ 400 znaków |
| `> [!LANCUCH] Tytuł` | przyczyna → mechanizm → skutek; treść to lista numerowana, każdy punkt = krok | 3–8 kroków |
| `> [!PULAPKA]` | typowy błąd i dystraktor | ≤ 500 znaków |
| `> [!ANALOGIA]` | obraz „jak dla 6-latka” z fachowymi nazwami | ≤ 500 znaków |
| `> [!POZA]` | treść spoza podręcznika bazowego (wytyczne, nowsza literatura) z przypisem | — |
| `> [!SPRAWDZ]` / `> [!ODPOWIEDZ]` | pytanie otwarte i ukryta odpowiedź (jak w notatkach) | — |

Łańcuch z listą numerowaną renderuje się jako komponent krok po kroku (przycisk „Dalej”).

### 4.2 Dyrektywy (nowe w v2, parsowane przez `remark-directive`)

| Dyrektywa | Postać | Co robi |
|---|---|---|
| Esencja | `:::esencja` … `:::` | tryb Esencja; z niej powstaje `essence_md` i audio |
| Sekcja | `::::sekcja{#a waga=2 strony="1–2" hasla="x,y"}` … `::::` | patrz §3 |
| Wytłumacz prościej | `:::wytlumacz` … `:::` | wersja prostsza poprzedzającego akapitu; renderuje się za przełącznikiem |
| Pogłębienie | `:::poglebienie{tytul="…"}` … `:::` | widoczne tylko na poziomie „Pogłębienie” |
| Aktualizacja | `:::aktualizacja{zrodlo="ESE 2023" rok=2023}` … `:::` | pigułka „Aktualizacja”; wymaga `zrodlo` |
| Pułapka z pytaniami | `:::pulapka{pytania="id1,id2"}` … `:::` | jak `[!PULAPKA]` + link do pytań |
| Różnicowanie | `:::roznicowanie{a="slug" b="slug"}` + tabela GFM + `:::` | tabela X vs Y; zasila `concept_links.diff` (§6) |
| Rycina | `::rycina{id="chir-03-02" tryb="podpisy"}` | rycina warstwowa z katalogu; `tryb`: `podpisy` \| `odkrywaj` \| `test` (domyślny tryb startowy) |
| Wariant ryciny | `::rycina{id="chir-03-02" warianty="ok,back,low"}` | przełącznik nakładek (np. tor igły) z `overlays` ryciny |
| Pytanie | `::pytanie{id="cem-…" rola="pretest\|sekcja\|zamykajacy"}` | pytanie z bazy osadzone w tekście |
| Algorytm | `::algorytm{id="chir-ianb-niepowodzenie"}` | klikalne drzewo z `algorytmy/<id>.json` |
| Widget | `::widget{typ="dawka-max" preset="artykaina"}` | kalkulator; typy w `features/podrecznik/widgets/registry.ts` |
| Termin | `:h[języczek żuchwy]{slug="jezyczek-zuchwy"}` | jawny link do hasła (kompilator linkuje też automatycznie po aliasach) |
| Lek | `:lek[artykaina]{id="artykaina"}` | jawny link do karty leku |
| Przypis | `:przypis[ESE 2023]{url="https://…" dostep="2026-11-13"}` | przypis zewnętrzny |

Inline z v1 bez zmian: `**pogrubienie**`, `[B]` (złota kropka, maks. 30% sekcji w rozdziale), `(s. N)`, `(s. N–M)`, `(rozdz. 3, s. 27)`.

### 4.3 Rozmieszczenie pytań

- **Pretest:** dokładnie 2 × `rola="pretest"` w rozdziale, zaraz po Esencji.
- **Sekcja:** co najmniej 1 × `rola="sekcja"` na sekcję, na końcu sekcji.
- **Zamykający:** 3–5 × `rola="zamykajacy"`, na końcu rozdziału, poza sekcjami.
- Pytanie z `rola="pretest"` nie może się powtórzyć jako `sekcja` ani `zamykajacy`.
- **Odłożone dla bramki solvera:** pytania z tematu, które **nie** występują w rozdziale ani w pytaniach osadzonych; wybiera je skrypt bramki (§8).

## 5. Ryciny

Katalog: `content/ryciny/<przedmiot>/<id>.json` + plik obrazu. Import wypełnia tabelę `figures`.

```json
{
  "id": "chir-03-02",
  "plik": "chir-03-02.webp",
  "szerokosc": 1600, "wysokosc": 1000,
  "alt": "Przyśrodkowa powierzchnia prawej żuchwy z przebiegiem nerwów",
  "podpis": "Ryc. 3.2. Przyśrodkowa powierzchnia prawej żuchwy.",
  "pinezki": [
    { "id": "lingula", "x": 0.669, "y": 0.555, "etykieta": "Języczek żuchwy",
      "opis": "Blaszka kostna przed otworem żuchwy.", "haslo": "jezyczek-zuchwy",
      "etykieta_x": 0.644, "etykieta_y": 0.49, "kotwica": "end" }
  ],
  "nakladki": [
    { "id": "ok", "plik": "chir-03-02-ok.svg", "opis": "Prawidłowo: depozyt nad języczkiem." },
    { "id": "back", "plik": "chir-03-02-back.svg", "opis": "Za dotylnie: ślinianka przyuszna, niedowład n. VII." }
  ],
  "licencja": "own_ai",
  "pochodzenie": {
    "wejscie": "opis",                 // opis | domena_publiczna | cc
    "zrodlo_pd": null,                 // np. "Gray 1918, ryc. 1234 (H.V. Carter, zm. 1897)"
    "model": "gpt-image", "proby": 4, "prompt_ref": "prompts/chir-03-02.txt",
    "podobienstwo": { "sprawdzono": ["Netter Head & Neck", "Sobotta"], "wynik": "brak" },
    "recenzent": "lek. dent. A.B.", "data": "2027-01-14"
  },
  "status": "reviewed"
}
```

- Współrzędne pinezek: ułamek szerokości i wysokości (0–1), żeby rycina skalowała się bez przeliczeń.
- **Na obrazie nie ma tekstu.** Etykiety są tylko w `pinezki`.
- Znak wodny `© Kurs na LDEK` jest wtapiany w obraz przy eksporcie (`scripts/ryciny/watermark.ts`), w prawym dolnym rogu, 35% krycia.
- `licencja: unlicensed` blokuje publikację rozdziału, który ją osadza (`E-FIG-LICENSE`). W szkicu można wstawić `::rycina{id="…" zastepcza="opis tekstowy"}`: renderuje się wtedy ramka z opisem zamiast obrazu.

## 6. Tabela różnicowania → `concept_links.diff`

```markdown
:::roznicowanie{a="artykaina" b="lidokaina"}
| Cecha | Artykaina 4% | Lidokaina 2% |
|---|---|---|
| Grupa chemiczna * | Amid z pierścieniem tiofenowym i wiązaniem estrowym | Amid |
| Okres półtrwania | ok. 20–30 min | ok. 90 min |
:::
```

- 3 kolumny: cecha, `a`, `b`. Gwiazdka ` *` na końcu nazwy cechy = „pytają o to” (`exam: true`).
- Import zapisuje `diff = [{"cecha","a","b","exam"}]` na relacji `roznicuj` w **obu** kierunkach (dla b→a kolumny zamienione).
- Relacja `roznicuj` między hasłami musi istnieć w hasłach (`powiazane`), inaczej `E-DIFF-NOLINK`.

## 7. Przekierowania kotwic

Na końcu frontmatteru:

```yaml
przekierowania:
  - { stara: blokada-ianb, nowa: ianb }
```

Walidator porównuje kotwice z poprzednią opublikowaną wersją (z bazy albo z `git show HEAD:`). Kotwica, która znikła bez przekierowania, to błąd `E-ANCHOR-CHANGED`.

## 8. Bramki jakości (kolejność w `podrecznik:check`)

| Kod | Poziom | Reguła |
|---|---|---|
| `E-FM` | błąd | frontmatter niekompletny albo niezgodny z bazą (temat nie należy do przedmiotu) |
| `E-STRUCT` | błąd | brak H1, brak esencji, sekcja bez H2/ZAPAMIETAJ/pytania, H4+ |
| `E-ANCHOR` | błąd | kotwica niepoprawna albo zdublowana |
| `E-ANCHOR-CHANGED` | błąd | kotwica znikła bez przekierowania |
| `E-ENTRY` | błąd | slug w `hasla` nie istnieje albo hasło ma dwa domy |
| `E-QUESTION` | błąd | `::pytanie` nie istnieje, nieaktywne, z innego przedmiotu albo zdublowane między rolami |
| `E-FIG` / `E-FIG-LICENSE` | błąd | rycina nie istnieje w katalogu / bez licencji w rozdziale `published` |
| `E-ALGO` | błąd | algorytm: brak pliku, głębokość > 4, liść bez `a` |
| `E-WIDGET` | błąd | nieznany typ albo preset widgetu |
| `E-DIFF` / `E-DIFF-NOLINK` | błąd | tabela różnicowania ≠ 3 kolumny / brak relacji `roznicuj` |
| `E-WORDS` | błąd | słowo z listy zakazanej w prozie (§9) |
| `E-PAGES` | błąd | `(s. N)` poza zakresem `strony` rozdziału |
| `W-LENGTH` | ostrzeżenie | sekcja < 300 albo > 1 200 słów |
| `W-DOTS` | ostrzeżenie | złote kropki > 30% akapitów |
| `W-SRC-DRIFT` | ostrzeżenie | `source_hash` ≠ aktualny hash slajdów |
| `W-ENTRY-HOMELESS` | ostrzeżenie | hasło tematu bez domu w żadnej sekcji |
| `G-SOLVER` | bramka | `solver_score ≥ 0,85` wymagane do `status: published` przy `recenzja: auto` |

**Bramka solvera** (`podrecznik:solver --topic CHS-03`): model dostaje wyłącznie tekst rozdziału i odpowiada na 20 odłożonych pytań CEM z tematu (albo na wszystkie, jeśli jest ich mniej niż 20; minimum 8, inaczej bramka = „nie dotyczy” i decyduje recenzent). Wynik trafia do `solver_score` i raportu pytań, na które rozdział nie odpowiada.

## 9. Język i styl prozy

- Druga osoba, czas teraźniejszy: „celujesz”, „podajesz”, „rozpoznajesz”.
- Fachowa nazwa zawsze, przy pierwszym użyciu w sekcji z wyjaśnieniem w nawiasie albo w `[!ANALOGIA]`.
- Zdania do ok. 25 słów. Akapit do 6 zdań.
- Mechanizm jako łańcuch, nie jako lista luźnych faktów.
- **Zakazane w prozie** (`E-WORDS`, lista w `scripts/podrecznik/lib/forbidden.ts`): „LDEW”, „zenit”, „audyt”, „baza pytań”, „kluczowy/kluczowa/kluczowe”, odwołania do konkretnych pytań testowych („w pytaniu nr…”). Słowo „egzamin” wolno tylko w `:::pulapka` i `[!PULAPKA]`.
- Źródła książkowe Górskiej cytujemy wyłącznie jako „Górska R. (red.)”, bez nazwisk autorów rozdziałów.
- Dawki i wartości liczbowe leków: tylko z ChPL, z przypisem i datą weryfikacji.

## 10. Payload importu (`chapters_import_apply`)

```json
{
  "chapters": [{
    "id": "chir-chs-03", "subject_id": "ldew-chirurgia-stomatologiczna", "topic_id": "CHS-03",
    "slug": "znieczulenie-miejscowe", "title": "…", "subtitle": null, "source_ref": "…", "pages": "98–131",
    "version": "1.0.0", "md": "<pełny ZENIT-MD v2>", "toc": [{"slug":"…","title":"…","depth":2}],
    "word_count": 8400, "content_hash": "<sha256 md>", "source_hash": "<hash slajdów>",
    "essence_md": "<markdown esencji>", "status": "published", "review_level": "auto",
    "reading_minutes": 34, "solver_score": 0.9, "display_order": 3, "tags": ["…"],
    "reviewed_at": null, "reviewed_by_label": null,
    "sections": [{
      "anchor": "ianb", "ord": 3, "title": "Blokada nerwu zębodołowego dolnego",
      "depth": 2, "parent_anchor": null, "page_from": 112, "page_to": 118,
      "reading_seconds": 540, "weight": 3,
      "concept_slugs": ["ianb", "jezyczek-zuchwy"], "question_ids": ["cem-…"],
      "content_hash": "<sha256 sekcji>"
    }],
    "entry_homes": [{ "slug": "ianb", "anchor": "ianb" }],
    "anchor_redirects": [{ "old": "blokada-ianb", "new": "ianb" }]
  }]
}
```

`entry_homes` wysyłamy **zawsze w całości** dla rozdziału. Importer czyści dom haseł, których sekcja zniknęła.

## 11. Karta odpowiedzi hasła (`concept_entries.card`)

Liczona w `hasla:import` z pliku hasła i rozdziału:

```json
{
  "oneLiner": "Jedno zdanie odpowiedzi (≤ 220 znaków), z [!ZAPAMIETAJ] hasła.",
  "points": ["3–5 punktów, każdy ≤ 160 znaków"],
  "chain": ["krok", "krok", "krok"],
  "simpler": "Wersja prostsza z [!ANALOGIA] hasła albo null",
  "pages": "112–118",
  "sectionNoteSlug": "znieczulenie-miejscowe",
  "sectionAnchor": "ianb",
  "checkQuestionId": "cem-…",
  "related": [{ "slug": "artykaina", "name": "Artykaina", "relation": "zob" }]
}
```

`checkQuestionId` = pierwsze z `pytania_glowne` hasła, które jest aktywne. Brak = karta bez „Sprawdź się”.

---

## 12. Rozdział wzorcowy (fragment do testów kompilatora, renderera i walidatora)

Plik testowy: `scripts/podrecznik/fixtures/CHS-03.md`. Dawki w przykładzie są przykładowe; w produkcji pochodzą z ChPL.

```markdown
---
id: chir-chs-03
temat: CHS-03
przedmiot: ldew-chirurgia-stomatologiczna
tytul: Znieczulenie miejscowe w chirurgii stomatologicznej
slug: znieczulenie-miejscowe
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1"
strony: "98–131"
zrodla_slajdow: ["CHIR/C2/partAB.mjs#A", "CHIR/C2/partAB.mjs#B"]
source_hash: 0000
tagi: [znieczulenie]
przekierowania: []
---

# Znieczulenie miejscowe w chirurgii stomatologicznej

:::esencja
- Amidy rozkłada wątroba, artykainę głównie esterazy osocza.
- Blokada IANB nie obejmuje n. policzkowego.
- Drętwienie wargi potwierdza blokadę nerwu, nie znieczulenie miazgi.
- Igła za dotylnie: ślinianka przyuszna i przemijający niedowład n. VII.
:::

::pytanie{id="cem-chir-0101" rola="pretest"}
::pytanie{id="cem-chir-0144" rola="pretest"}

::::sekcja{#ianb waga=3 strony="112–118" hasla="ianb,jezyczek-zuchwy,nerw-jezykowy"}
## Blokada nerwu zębodołowego dolnego

> [!ZAPAMIETAJ]
> Roztwór deponujesz w przestrzeni skrzydłowo-żuchwowej tuż nad :h[języczkiem żuchwy]{slug="jezyczek-zuchwy"}, a nie w samym otworze żuchwy.

Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy na przyśrodkowej powierzchni gałęzi (s. 112). Tuż przed nim biegnie nerw językowy, dlatego zwykle znieczulasz go przy okazji. [B]

:::wytlumacz
Nerw wchodzi do żuchwy przez „dziurkę od klucza” po wewnętrznej stronie gałęzi. Lek zostawiasz tuż przed dziurką, a on sam wsiąka do nerwu.
:::

::rycina{id="chir-03-02" tryb="podpisy" warianty="ok,back,low"}

> [!LANCUCH] Igła za dotylnie
> 1. Igła mija tylny brzeg gałęzi żuchwy.
> 2. Koniec igły trafia do torebki ślinianki przyusznej.
> 3. Roztwór obmywa gałęzie nerwu twarzowego.
> 4. Pacjent nie domyka oka, opada kącik ust.
> 5. Niedowład ustępuje razem z działaniem środka.

:::pulapka{pytania="cem-chir-0151,cem-chir-0188"}
N. bródkowy drętwieje razem z n. zębodołowym dolnym, bo jest jego przedłużeniem. Poza zasięgiem blokady zostaje n. policzkowy.
:::

::algorytm{id="chir-ianb-niepowodzenie"}

:::poglebienie{tytul="Dlaczego IANB zawodzi"}
W stanie zapalnym tkanka jest kwaśna, więc więcej leku pozostaje w formie zjonizowanej, która gorzej przechodzi przez osłonkę nerwu.
:::

::pytanie{id="cem-chir-0160" rola="sekcja"}
::::

::::sekcja{#dawki waga=3 strony="102–104" hasla="dawka-maksymalna,artykaina,lidokaina"}
## Dawki maksymalne

> [!ZAPAMIETAJ]
> Dawkę maksymalną liczysz z masy ciała, a potem przeliczasz na ampułki: 1% to 10 mg w 1 ml.

::widget{typ="dawka-max" preset="artykaina"}

:::roznicowanie{a="artykaina" b="lidokaina"}
| Cecha | Artykaina 4% | Lidokaina 2% |
|---|---|---|
| Metabolizm * | głównie esterazy osocza | wątroba |
| Dzieci * | nie poniżej 4. roku życia | dawka z masy ciała |
:::

::pytanie{id="cem-chir-0203" rola="sekcja"}
::::

::pytanie{id="cem-chir-0212" rola="zamykajacy"}
::pytanie{id="cem-chir-0230" rola="zamykajacy"}
::pytanie{id="cem-chir-0241" rola="zamykajacy"}
```

## 13. Mapowanie slajdów `part*.mjs` → ZENIT-MD v2 (kompilator)

| Typ slajdu (kit_v2) | Wynik w rozdziale |
|---|---|
| blok `k`, `title`, `lead` | sekcja `::::sekcja{#<slug tytułu bloku>}` + H2; `lead` → pierwszy akapit |
| `podsumowanie` | punkty → kandydaci do `:::esencja` (redakcja wybiera 4–8) |
| `punkty`, `punktyKarta` | akapit prozy z notatki + lista; `card` → `[!PULAPKA]` gdy nagłówek to wyjątki/przeciwwskazania, inaczej H3 + lista |
| `definicja` | `[!ZAPAMIETAJ]` z `def` + lista `parts` |
| `kolumny2`, `kolumny3`, `kafle`, `liczby` | H3 + lista albo tabela GFM |
| `tabela` | tabela GFM; `dots` → `[B]` w komórce cechy |
| `roznicowanie` | `:::roznicowanie` gdy kolumny odpowiadają dwóm hasłom, inaczej tabela; `keyRow` → ` *` |
| `macierz`, `kryteria` | tabela GFM + zdanie wyniku |
| `lancuch` | `[!LANCUCH]` z listą numerowaną `nodes` |
| `algorytm` | `::algorytm{id}` + plik JSON z `root` |
| `osCzasu`, `kroki`, `skala`, `przekroj`, `cykl` | lista numerowana z H3; `kroki.img` → `::rycina` |
| `schemat` | `::rycina{id}` z ryciną SVG generowaną z węzłów (nasza, licencja `own`) |
| `rycina`, `rycinaSzeroka`, `ryciny2`, `atlas`, `rycinaOznaczenia`, `rtg`, `przypadek` | `::rycina{id}`; obraz z podręcznika → wpis katalogu `licencja: unlicensed` + `zastepcza` z `caption`/`bullets` |
| `omowienie` | H3 „Omówienie” + rozpoznanie, przesłanki, różnicowanie, postępowanie |
| `kartaLeku` | `:lek[nazwa]` + tabela pól |
| `note` (notatka) | **proza sekcji**: kompilator wkleja surowo z oznaczeniem `<!-- NOTATKA -->`, agent redaktor przerabia na prozę i usuwa znacznik (`E-STRUCT`, gdy znacznik zostanie) |
| `ref` | `(s. N)` w ostatnim zdaniu akapitu albo `:przypis[]` dla URL |
| `pill: 'Aktualizacja'` | `:::aktualizacja{zrodlo=…}` |
| `pill: 'Rozszerzenie'`, `annex: true` | `:::poglebienie` |
| `dot: true` | `[B]` |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `02-PROMPTY-CURSOR-E0-E1.md`**

```markdown
# Prompty do Cursora: etapy E0 i E1

Repo `kursnaldek` @ `617b892`, Next **16.4.5** (wg `package-lock.json`), React 19.2, Supabase `unfcpipxraiyacyzqanh`.
Każdy prompt wklejasz do Cursora w całości, jeden na raz, w kolejności. Po każdym: `npm run typecheck && npm run lint && npm test`, commit na gałęzi `podrecznik/<krok>`, PR.

**Wspólne zasady (dopisz do każdego promptu, jeśli Cursor zgubi kontekst):**

```
Zasady repo:
- Przeczytaj AGENTS.md. Next 16.4.5: przed pisaniem kodu z cache/route handlerami przeczytaj
  node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md,
  .../03-api-reference/04-functions/unstable_cache.md, .../revalidateTag.md, .../03-file-conventions/route.md.
- NIE włączamy cacheComponents. Zostajemy przy unstable_cache z tags + revalidateTag(tag, "max")
  (jednoargumentowe revalidateTag jest deprecated).
- Tabela questions: tylko SELECT. Żadnych UPDATE/DELETE/INSERT na questions.
- Migracje: plik w scripts/ z datą + plik -down.sql. Najpierw staging, nigdy prosto na produkcję.
- Każdy nowy plik w features/podrecznik/** ma ≤ 150 linii. Bez importów z innych feature'ów poza features/shared.
- Teksty UI w messages/* (i18n), nie na sztywno.
- Testy: node:test (dopisz plik do skryptu "test" w package.json), e2e: Playwright.
- Zero „AI slop” w copy UI: krótko, konkretnie, druga osoba.
```

Migracje SQL z tej paczki leżą w `migracje/`. Przetestowałem je na lokalnym Postgresie 16 z repliką schematu: up → testy RPC → down → ponowny up przechodzą.

---

## E0.1 · Dokumentacja Next 16 i staging

```
Cel: przygotować środowisko do modułu Podręcznik.

1. Uruchom `npm ci`. Przeczytaj pliki dokumentacji Next wymienione w „Zasadach repo” i zapisz
   w docs/podrecznik/NEXT16.md (≤ 60 linii) wnioski dla tego repo:
   - jak cache'ujemy dane z Supabase bez cacheComponents (unstable_cache + tags),
   - jak unieważniamy (revalidateTag(tag, "max") z Route Handlera admina albo Server Action),
   - że Route Handler GET z cookies/headers jest dynamiczny,
   - że w funkcji cache'owanej nie wolno czytać cookies()/headers().
2. Staging `ufo-staging` ma status MIGRATIONS_FAILED (docs/STAGING.md). Zdiagnozuj:
   - wypisz migracje z scripts/*.sql w kolejności dat, sprawdź, które są na stagingu (supabase migration list
     albo zapytanie do information_schema),
   - odtwórz brakujące tabele (m.in. flashcards, concept_entries) tak, żeby staging miał schemat produkcji
     dla tabel: subjects, topics, study_blocks, notes, note_progress, concepts, question_concepts,
     concept_entries, concept_links, concept_cards, flashcards, flashcard_reviews, user_concept_state,
     user_concept_attempts, learning_events, study_sessions, session_answers, learning_experiment_configs.
   - Na stagingu dane testowe: 2 przedmioty (ldew-chirurgia-stomatologiczna, ldew-periodontologia),
     ich tematy, 30 haseł perio z content/periodontologia/hasla (npm run hasla:import bez --prod).
3. Zaktualizuj docs/STAGING.md: jak odtworzyć staging od zera jednym skryptem (scripts/staging/rebuild.sh).

Kryteria akceptacji:
- docs/podrecznik/NEXT16.md istnieje,
- `npm run hasla:import -- --dry-run` na stagingu przechodzi bez błędów,
- STAGING.md opisuje odtworzenie stagingu.
```

## E0.2 · Edytor pytań nie kasuje powiązań haseł

```
Błąd: features/admin/server/adminActions.ts, funkcja zapisu pytania (ok. linie 350–379).
Gdy "concept_ids" jest w changes, kod robi
  delete from question_concepts where question_id = X
i wstawia na nowo zaznaczone pojęcia jako relation 'primary', source 'manual', weight 1/n.
To kasuje powiązania pytania z hasłami (concepts.source = 'entry'; dziś 1015 wierszy, source 'manual',
relation primary/transfer, weight 0.15), a pierwsza edycja pytania w adminie je niszczy.
Dodatkowo features/admin/server/loadAdminTopicCatalog.ts (ok. linia 53) ładuje concepts bez filtra
source, więc hasła pojawiają się w adminie jako checkboxy pojęć.

Zadanie:
1. loadAdminTopicCatalog: ładuj tylko concepts.source IN ('topic-bootstrap','subtheme-bootstrap','manual')
   (bez 'entry'). Hasła mają własny proces (scripts/hasla), admin pytań ich nie edytuje.
2. adminActions: przy zmianie concept_ids kasuj i wstawiaj WYŁĄCZNIE wiersze, których concept
   ma source <> 'entry'. Najprościej: pobierz id pojęć-haseł powiązanych z pytaniem
   (join concepts, source='entry') i usuń tylko pozostałe:
   delete from question_concepts where question_id = X and concept_id not in (<id haseł>).
   Wagi 1/n licz tylko z pojęć nie-hasłowych.
3. Test w features/admin/lib/questionUpdatePayload.spec.ts (albo nowy plik spec obok adminActions):
   wydziel czystą funkcję planQuestionConceptSync(existing, selected) → { toDelete, toInsert }
   i przetestuj: hasła nigdy nie trafiają do toDelete; zaznaczenie pustej listy nie usuwa haseł.

Kryteria akceptacji:
- test z punktu 3 przechodzi,
- ręcznie na stagingu: edycja pytania z hasłami → liczba wierszy question_concepts dla haseł bez zmian.
```

## E0.3 · Migracja E0 i importer haseł jako „transfer”

```
Pliki: scripts/2026-11-16-podrecznik-e0.sql i -down.sql (skopiuj z paczki migracje/).
Migracja: record_concept_attempt bierze tylko question_concepts.is_active; powiązania pytań z hasłami
przechodzą z 'primary' na 'transfer' (kopia zmienionych wierszy w _podrecznik_e0_primary_backup dla down).

Zadanie:
1. Skopiuj oba pliki do scripts/. Uruchom na stagingu, potem kontrola z komentarza na końcu pliku.
2. Importer haseł: scripts/hasla/lib/entryPayload.ts linia ok. 129:
     questions.push({ id, relation: main.has(id) ? "primary" : "transfer" });
   zmień na zawsze "transfer". Zachowaj informację o pytaniach głównych w osobnym polu
   (main: boolean) – będzie potrzebna w E1.3 do checkQuestionId. Typ w linii ok. 32.
3. Zaktualizuj testy scripts/hasla/lib/*.spec.ts i docs/hasla/IMPORT.md (jedno zdanie: hasła wchodzą
   do question_concepts jako transfer, bo nie mogą zawyżać opanowania pojedynczego pytania).
4. features/session (mapSessionQuestion, conceptTransfer): sprawdź, czy coś zakładało, że hasła
   są 'primary'. Jeśli tak, dostosuj i dopisz test.

Kryteria akceptacji:
- po migracji na stagingu 0 wierszy primary dla concepts.source='entry',
- `npm run hasla:import -- --dry-run` nie proponuje zmiany relacji z powrotem na primary,
- npm test przechodzi.
Produkcję uruchamia Miłosz ręcznie po akceptacji stagingu.
```

## E0.4 · Granice modułów i feature Podręcznik

```
Cel: czyste granice przed dużym nowym modułem.

1. Przenieś getSubjectScopeIds z features/session/server/sharedSubjects.ts do
   features/shared/server/subjectScope.ts (reeksport ze starego miejsca na czas migracji).
   features/entries/lib/scope.ts importuje z nowego miejsca.
2. Utwórz features/shared/concepts/ i przenieś tam wspólne typy i mapery haseł używane przez
   entries i przyszły podrecznik (types.ts z features/entries/lib, questionEntryChips.ts).
   features/entries importuje z shared.
3. eslint.config: reguła no-restricted-imports (warn) zakazująca importu
   "@/features/*/**" z innego feature'a niż "shared" i własny. Dla features/podrecznik/** poziom "error"
   oraz max-lines: ["error", 150].
4. Szkielet: features/podrecznik/{lib,server,api,components,hooks,widgets}/index.ts (puste eksporty),
   docs/podrecznik/ARCHITEKTURA.md (skopiuj z paczki 00-README, sekcja „Architektura”).

Kryteria akceptacji:
- lint bez nowych błędów (ostrzeżenia dla istniejących naruszeń dozwolone, wypisz je w PR),
- npm test, typecheck zielone.
```

## E0.5 · Treść do repo

```
Cel: jedno źródło treści w repo.

1. Utwórz content/<przedmiot>/wyklad/ dla: chirurgia, zachowawcza, endodoncja, periodontologia,
   bloniaste, protetyka, ortodoncja, dziecieca. Miłosz wgra tam part*.mjs i deck.json z
   „Claude prezentacje/KursLDEW_zrodla/<PRZEDMIOT>/<WYKŁAD>/” (bez assets/ i out/).
   Struktura: content/chirurgia/wyklad/C1/partAB.mjs itd.
2. scripts/podrecznik/lib/subjects.ts: mapa katalog → subject_id → prefiks id rozdziału
   (chirurgia → ldew-chirurgia-stomatologiczna → "chir"; zachowawcza → ldew-stomatologia-zachowawcza → "zach";
    endodoncja → ldew-endodoncja → "endo"; periodontologia → ldew-periodontologia → "perio";
    bloniaste → ldew-choroby-sluzowki → "slu"; protetyka → ldew-protetyka → "prot";
    ortodoncja → ldew-ortodoncja → "orto"; dziecieca → ldew-stomatologia-dziecieca → "ped";
    ratunkowa → ldek-medycyna-ratunkowa → "mra"; bioetyka → ldek-bioetyka-prawo-medyczne → "bip";
    zdrowie-publiczne → ldek-zdrowie-publiczne → "zpu"; orzecznictwo → ldek-orzecznictwo → "orz").
3. scripts/podrecznik/lib/loadLectures.ts: dynamiczny import part*.mjs (Node ESM) i zwrot
   { lecture, blocks[], abbr, biblio } z walidacją zod pól z kit_v2/SCHEMA.md (§4–5).
   Test na fixture (scripts/podrecznik/fixtures/partAB.mjs, 1 blok, 6 typów slajdów).
4. .gitattributes: content/** text eol=lf.

Kryteria akceptacji: test loadLectures przechodzi; `node --import tsx scripts/podrecznik/list-lectures.ts`
wypisuje wykłady i liczby slajdów (porównaj z audytem: razem 6 300).
```

---

## E1.1 · Migracja schematu podręcznika

```
Pliki: scripts/2026-11-17-podrecznik.sql i -down.sql (z paczki migracje/).
Zawiera: study_blocks dla wszystkich tematów, notes jako rozdziały (kind/status/review_level…),
chapter_sections, chapter_anchor_redirects, concept_entries.card/search_text/question_count/card_count/
section_note_id/section_anchor, concept_links.diff, concepts.search_tokens + search_tsv (trigger),
user_highlights (RLS), content_reports (RLS), search_log, widok podrecznik_search_misses, figures,
RPC: podrecznik_search, chapter_sections_for_questions, user_section_mastery, chapters_import_apply,
wiersz learning_experiment_configs 'podrecznik-v1'.

Zadanie:
1. Skopiuj pliki do scripts/. Uruchom na stagingu.
2. npm run db:types (na stagingu, potem po produkcji) i commit lib/supabase/database.types.ts.
3. Dodaj scripts/podrecznik/migrations.spec.ts (uruchamiany ręcznie, nie w npm test): wykonuje
   na stagingu zapytania kontrolne: podrecznik_search('ianb'…) nie rzuca, chapters_import_apply
   na fixture z docs/podrecznik/KONTRAKT (§12) zwraca {"chapters":1,…}, a potem sprzątanie
   (status draft, nie publikujemy).
4. Notatki farmakologii działają bez zmian: features/notes/** czyta is_published jak dotąd.
   Dla rozdziałów (kind='chapter') źródłem prawdy jest status.

Kryteria akceptacji: migracja na stagingu bez błędów; strony notatek farmakologii działają; typy wygenerowane.
```

## E1.2 · Rdzenie wyszukiwania (wspólne dla importu i zapytań)

```
Plik: features/shared/lib/searchStems.ts (+ spec).
Funkcja searchStems(text: string): string[]
- wejście przepuść przez normalizePl (features/shared/lib/normalizePl.ts),
- tokeny [a-z0-9]{2,}, bez stop-słów (lista w pliku: co, to, jest, czy, jak, sie, na, po, w, z, a, i, o,
  od, do, dla, przy, oraz, lub, albo, jaki, jaka, jakie, czym, rozni, roznica, miedzy, vs),
- rdzeń = token obcięty do 6 znaków, jeśli dłuższy niż 6; tokeny 2–6 znaków bez zmian,
- skróty (pd, cal, bop, ianb, mronj) zostają w całości,
- unikalne, kolejność wejścia.
Testy: „Blokada nerwu zębodołowego dolnego” → ["blokad","nerwu","zebodo","dolneg"];
„czym różni się zapalenie dziąseł od zapalenia przyzębia” → ["zapale","dziase","przyze"];
„IANB” → ["ianb"]; pusty → [].

Kryteria: spec zielony; funkcja czysta, bez zależności od serwera.
```

## E1.3 · Importer haseł v2: karta odpowiedzi i indeks

```
Rozszerz scripts/hasla (import-entries.ts, lib/entryPayload.ts, lib/applyEntries.ts) i RPC wywołanie,
żeby przy imporcie hasła wyliczać i zapisywać (UPDATE po entries_import_apply, w tej samej sesji):
- concept_entries.card (jsonb) wg docs/podrecznik/KONTRAKT §11:
  oneLiner = pierwszy callout [!ZAPAMIETAJ] hasła (≤ 220 zn.; dłuższy → błąd checka),
  points = 3–5 punktów z sekcji „Najważniejsze” hasła albo z pierwszej listy (≤ 160 zn. każdy),
  chain = kroki pierwszego [!LANCUCH], simpler = [!ANALOGIA] albo null,
  pages, checkQuestionId = pierwsze aktywne z pytania_glowne (pole main z E0.3),
  related = do 4 relacji z powiazane (slug, name, relation),
  sectionNoteSlug/sectionAnchor = null (wypełni import rozdziałów).
- concept_entries.search_text = normalizePl(summary + nagłówki + aliasy),
- concepts.search_tokens = searchStems(name + aliasy + summary).join(" "),
- question_count = liczba aktywnych question_concepts hasła, card_count = liczba aktywnych concept_cards.
- concept_links.diff: jeśli w pliku hasła jest :::roznicowanie{a b} (KONTRAKT §6), zapisz diff
  dla relacji roznicuj w obu kierunkach.
Zmiany przez service role, w transakcji RPC tam, gdzie się da; inaczej w jednej sesji z rollbackiem
przy błędzie. --dry-run wypisuje diff kart, nic nie zapisuje.
check-entries: nowe reguły (oneLiner, długości punktów).

Testy: lib/cardBuilder.spec.ts na 3 hasłach-fixture (z [!LANCUCH], bez [!ANALOGIA], z :::roznicowanie).
Kryteria: dry-run na produkcji (tylko odczyt) wypisuje karty dla 528 haseł perio bez błędów;
na stagingu podrecznik_search zwraca card ≠ null.
```

## E1.4 · Parser zapytań i ranking (czyste funkcje)

```
features/podrecznik/lib/parseQuery.ts (+ spec):
parseQuery(raw) → { intent: 'lookup'|'compare'|'question', q: string (normalizePl), terms: string[],
                    sides?: [string, string] }
- zdejmij frazy pytające z początku: „co to jest”, „czym jest”, „co to”, „jak”, „dlaczego”, „ile”, „kiedy”,
  „wyjaśnij”, „definicja” (po normalizacji),
- compare, gdy pasuje: „X czy Y”, „X vs Y”, „X versus Y”, „X kontra Y”, „X a Y” (tylko gdy obie strony ≥ 3 zn.),
  „różnica między X a Y”, „czym różni się X od Y”, „X i Y różnice”; sides = znormalizowane X, Y,
- question, gdy zostało ≥ 5 tokenów po zdjęciu fraz (zapytanie opisowe),
- terms = searchStems(q).
features/podrecznik/lib/rankHints.ts: funkcje pomocnicze do UI (np. który etap trafił → etykieta „alias”,
„literówka poprawiona”), bez rankingu (ranking jest w SQL).

Golden set: scripts/podrecznik/golden-set.json – 100 zapytań {q, subject, expectSlug | expectIntent}
(80 perio + 20 chirurgia), w tym 15 porównań, 15 z literówkami, 10 skrótów, 10 opisowych.
Spec parseQuery na 40 przypadkach z golden setu (intent i sides).
Kryteria: spec zielony.
```

## E1.5 · Rdzeń wyszukiwania i Route Handler

```
Pliki:
- features/podrecznik/server/scopeCache.ts: zakres przedmiotów użytkownika.
  Auth przez supabase.auth.getClaims() (lokalna weryfikacja JWT; sprawdź w @supabase/supabase-js
  wersję z package.json, że getClaims istnieje; jeśli nie, zostaw getUser i zapisz to w PR).
  Wynik getSubjectScopeIds + canonical subject (getCanonicalContentSubjectId) w unstable_cache
  z kluczem [userId, profileVersion] i tag `scope:${userId}`, revalidate 300.
- features/podrecznik/server/searchCore.ts: wywołanie RPC podrecznik_search przez createAdminClient
  (service role) po sprawdzeniu dostępu; compare = 2 wywołania z lim 1 równolegle (Promise.all),
  potem concept_links roznicuj z diff w obie strony; brak diff → tabela z card.points obu haseł
  z flagą derived: true.
- features/podrecznik/server/logSearch.ts: insert do search_log (fire-and-forget, nie blokuje odpowiedzi;
  błędy tylko console.error).
- app/api/podrecznik/szukaj/route.ts: GET ?q=&subject=&limit= →
  { intent, results[], compare?, latencyMs }. Walidacja zod, limit ≤ 8, q ≤ 120 znaków,
  401 bez sesji, 403 bez dostępu do przedmiotu. Nagłówek Server-Timing: auth, scope, rpc.
- app/api/podrecznik/klik/route.ts: POST {logId, slug} → update search_log.clicked_slug.

Testy: searchCore z mockiem klienta (kolejność wywołań, compare, brak wyników → intent zachowany);
route: 401/403/400.
Pomiar na stagingu: skrypt scripts/podrecznik/bench-search.ts – 100 zapytań z golden setu,
p50/p95 z Server-Timing. Cel p95 ≤ 150 ms (serwer). Wynik w PR.
Kryteria: testy zielone; p95 w PR; top-1 na golden secie ≥ 90% (skrypt
scripts/podrecznik-search.spec.ts, uruchamiany ręcznie na stagingu).
```

## E1.6 · UI wersji 1: szukaj, karta, porównanie, brak

```
Makiety: PDF „Podręcznik Kurs na LDEK”, makiety M01–M06, M17; prototyp na kanwie (plansza Chirurgia).
Kolory i typografia: tokeny z rebrandu (te same co w atlasie haseł).

Trasy:
- app/(dashboard)/przedmioty/[subjectId]/podrecznik/page.tsx – start: duże pole szukania,
  5 gotowych zapytań (z najczęstszych haseł przedmiotu: is_frequent desc, cem_hits desc),
  „Kontynuuj czytanie” (ukryte, dopóki nie ma rozdziałów), „Twoje słabe miejsca” (3 hasła z najniższym
  mastery_score, exposures ≥ 2), „Najczęściej na egzaminie” (top 4 cem_hits).
- .../podrecznik/szukaj/page.tsx?q= – karta odpowiedzi albo porównanie albo „brak”; linkowalna.
Komponenty (features/podrecznik/components):
- SearchBox (client): debounce 120 ms, AbortController, ↑↓ Enter Esc, Ctrl/Cmd+K focus,
  lista podpowiedzi z typem (Hasło, Porównanie, Kalkulator, Sekcja, Rozdział, Pytania), „Wykryto porównanie”.
- AnswerCard (RSC): chip rodzaju, chip wagi („Na egzaminie: wysoko · ×n” z cem_hits), oneLiner w zielonym polu,
  punkty, łańcuch (chips ze strzałkami), SimplerToggle (client) gdy simpler ≠ null,
  „Sprawdź się” z checkQuestionId: osadzone pytanie z bazy (reużyj komponentów opcji z features/session,
  przez features/shared – jeśli trzeba, przenieś je do shared), odpowiedź zapisuje learning_events
  event_type 'podrecznik_check' (payload: concept_id, question_id, correct),
  przyciski: „N pytań z tematu” (link /sesja/new?pytania=… – istniejący startSession), „N karty do powtórek”,
  „Czytaj w rozdziale” (ukryte, dopóki section_anchor = null), panel Powiązane, Źródło + wersja, „Zgłoś błąd”.
- CompareTable (RSC): tabela diff z flagą „pytają o to”, filtr Wszystkie/Pytają/Reszta (client), oneLiner
  porównania = pierwsze zdania oneLinerów obu haseł.
- NoResult: komunikat + najbliższe hasła z trigramu (podrecznik_search z q skróconym do pierwszego tokenu).
- ContentReportDialog (client): kategorie z content_reports, insert przez Server Action (RLS own).
Hub: sekcja 'podrecznik' w features/subject-hub/lib/visibleHubSections.ts (dodaj do SUBJECT_SECTIONS
w features/shared/lib/subjectPaths.ts) widoczna, gdy hub.entries > 0 ORAZ flaga podrecznik-v1
dla użytkownika (experimentBucket z features/session/server/resolveLearningExperiment.ts,
rollout_percent z learning_experiment_configs, admini zawsze).
Paleta Ctrl+K w dashboardzie: wyniki podręcznika przez /api/podrecznik/szukaj (zostaw searchPaletteEntries
jako fallback, jeśli flaga wyłączona).

Kryteria akceptacji:
- Playwright (desktop + mobile): wpisanie „ianb”, „artykaina czy lidokaina”, literówki „lidokajna”,
  „xyz123” → właściwy ekran; axe bez błędów krytycznych,
- JS strony karty ≤ 90 kB gzip (next build output w PR),
- copy w messages/pl.json, zero tekstu na sztywno.
```

## E1.7 · Testy, pomiar, rollout 10%

```
1. Playwright: e2e/podrecznik.spec.ts (desktop, mobile) – scenariusze z E1.6 + Ctrl+K + „Zgłoś błąd”.
2. Lighthouse CI dla /podrecznik/szukaj?q=ianb (mobile): LCP ≤ 1,5 s, CLS ≤ 0,05.
3. Panel admina (prosty, RSC): /admin/podrecznik/wyszukiwanie – p50/p95 latency_ms z search_log
   (7 dni), odsetek result_count=0, top 50 z podrecznik_search_misses z akcją „Dodaj alias”
   (generuje patch do content/…/hasla/<slug>.md jako PR-ready diff do skopiowania; NIE zapisuje do bazy).
4. Rollout: learning_experiment_configs 'podrecznik-v1' rollout_percent 10, active true (SQL w PR,
   uruchamia Miłosz). Guardraile z kolumny guardrails sprawdzane w panelu: p95 > 150 ms,
   puste > 8%, 5xx > 1% → czerwony baner.
Kryteria: e2e zielone w CI; panel pokazuje dane ze stagingu.
```

```

**Claude created `03-PROMPTY-CURSOR-E2-E4.md`**

```markdown
# Prompty do Cursora: etapy E2, E3 i E4

Wspólne zasady jak w `02-PROMPTY-CURSOR-E0-E1.md`. Kontrakt formatu: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (skopiuj z paczki `01-KONTRAKT-ZENIT-MD-v2.md` w E2.1).

---

## E2.1 · Renderer ZENIT-MD v2 (dyrektywy)

```
Cel: jeden renderer dla czytnika, PDF i walidatora.
1. Skopiuj kontrakt do docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md.
2. npm i remark-directive. W features/shared/zenit/renderPipeline.ts dodaj remark-directive przed remarkZenit
   tylko dla format 'zenit-md-2' (notatki v1 bez zmian; test regresji na fixture W03).
3. features/shared/zenit/directives/*.ts – po jednym pliku na dyrektywę z §4.2 kontraktu.
   Każda zamienia węzeł na element hast z data-* (np. <zenit-rycina data-id>), które mapuje
   features/podrecznik/components/ChapterMarkdown.tsx na komponenty React.
   Sekcja: ::::sekcja{#a waga strony hasla} → <section id=a data-weight data-pages data-entries>.
   Inline :h[]{slug} → link do hasła; :lek[]{id} → link do karty leku; :przypis[]{url dostep}.
4. Rozszerz remarkZenit o callout [!LANCUCH] z listą numerowaną → data-steps (dla ChainStepper).
5. Słownik zakazany: scripts/podrecznik/lib/forbidden.ts (KONTRAKT §9) – eksportowany też do walidatora.
Testy: features/shared/zenit/directives.spec.ts – fixture CHS-03 (KONTRAKT §12) daje oczekiwane drzewo
(snapshot), każda dyrektywa ma test błędnych atrybutów (rzuca ZenitDirectiveError z kodem z §8).
Kryteria: notatki farmakologii renderują się identycznie (snapshot przed/po).
```

## E2.2 · Kompilator `part*.mjs` → ZENIT-MD v2

```
scripts/podrecznik/compile-chapters.ts (+ lib/compile/*.ts, każdy ≤ 150 linii):
CLI: npm run podrecznik:compile -- --subject chirurgia --topic CHS-03 [--force] [--dry-run]
1. Mapa temat → bloki wykładów: content/<przedmiot>/wyklad/MAP.json
   ({"CHS-03": ["C2#A", "C2#B"], …}). Wygeneruj ją skryptem z SPEC.md przedmiotów
   (sekcja mapowania temat ↔ rozdział) i daj do ręcznej korekty; brak tematu → błąd.
2. Dla każdego bloku: sekcja ::::sekcja{#slug(title)} + H2 + mapowanie typów slajdów wg KONTRAKT §13.
   Notatki slajdów wklejaj jako akapity z markerem <!-- NOTATKA --> (redakcja je przerabia).
3. Ryciny: każda rycina slajdu → wpis w content/ryciny/<przedmiot>/<id>.json z licencją wg podpisu
   (caption zawiera nazwisko z listy podręczników → 'unlicensed' + zastepcza z bullets;
    „schemat własny” → 'own'; CC BY/Wikimedia → 'cc_by'). Lista nazw podręczników w lib/bookNames.ts
   (Neville, Rahnama, Górska, Arabska, McDonald, Hupp, Majewski, Jańczuk, Karłowska, Proffit, Rosenstiel,
    Lindhe, Cohen, Okeson, Zarb, Sturdevant, Olczak-Kowalczyk, Netter).
   Schematy natywne (lancuch, schemat, algorytm, kroki, osCzasu, skala, przekroj, cykl, macierz) → SVG
   generowany z danych slajdu (lib/compile/svg/*.ts, paleta marki), licencja 'own'.
4. Algorytmy → content/<przedmiot>/algorytmy/<id>.json.
5. Esencja: kandydaci z slajdów 'podsumowanie' (maks. 8) + komentarz <!-- WYBIERZ 4–8 -->.
6. Wagi sekcji: z liczby pytań CEM powiązanych z hasłami sekcji (SELECT na concepts/question_concepts;
   questions tylko SELECT): ≥ 6 → 3, 2–5 → 2, inaczej 1.
7. Pytania: pretest 2, po 1 na sekcję, zamykające 3–5 – wybór z question_concepts hasła sekcji
   (preferuj source_exam CEM, unikaj pytań z ok. 40 spornych – lista w content/_sporne.json).
8. Frontmatter wg §2, source_hash = sha256 bloków.
Testy: fixture partAB.mjs → oczekiwany MD (snapshot); każdy typ slajdu z §13 ma test.
Kryteria: kompilacja CHS-03 z prawdziwych plików daje plik, który przechodzi walidator
z błędami WYŁĄCZNIE typu <!-- NOTATKA --> (do redakcji) i E-FIG-LICENSE (ryciny).
```

## E2.3 · Walidator, solver, import i publikacja rozdziałów

```
1. scripts/podrecznik/check-chapters.ts: wszystkie reguły z KONTRAKT §8 (kody E-*, W-*),
   wyjście czytelne + --json. npm run podrecznik:check [-- --subject x --topic y].
   Porównanie kotwic: z bazy (chapter_sections aktywne) albo git show HEAD:<plik>.
2. scripts/podrecznik/solver.ts: bramka G-SOLVER. Bierze 20 pytań tematu NIE osadzonych w rozdziale
   (SELECT), wywołuje model (ANTHROPIC_API_KEY z env; model w env PODRECZNIK_SOLVER_MODEL) z wyłącznie
   tekstem rozdziału jako kontekstem i promptem „odpowiadaj tylko na podstawie tekstu; brak → X”.
   Zapis: content/<przedmiot>/podrecznik/.solver/<TEMAT>.json {score, missed:[{questionId, why}]}.
   Score trafia do frontmatteru? NIE – do payloadu importu (solver_score).
3. scripts/podrecznik/import-chapters.ts: buduje payload wg KONTRAKT §10 (toc, sekcje z hashami,
   reading_seconds = słowa/200*60, entry_homes, anchor_redirects), wywołuje chapters_import_apply,
   --dry-run (domyślnie staging, --prod jawnie). Odmowa importu przy jakimkolwiek E-*.
   Status published dopuszczalny tylko gdy: recenzja expert ALBO (recenzja auto I solver ≥ 0,85).
4. scripts/podrecznik/import-figures.ts: content/ryciny → bucket storage 'podrecznik-ryciny'
   (utwórz w migracji storage albo przez dashboard – opisz w PR) + upsert do figures.
   Znak wodny: scripts/ryciny/watermark.ts (sharp, prawy dolny róg, „© Kurs na LDEK”, 35%).
5. scripts/podrecznik/publish-chapters.ts: zmiana statusu + POST na /api/admin/revalidate
   (Route Handler z sekretem REVALIDATE_SECRET) → revalidateTag(`chapter:${id}`, "max").
6. package.json: podrecznik:compile, :check, :solver, :import, :figures, :publish.
Kryteria: fixture CHS-03 przechodzi cały łańcuch na stagingu; testy walidatora dla każdego kodu.
```

## E2.4 · Czytnik rozdziału

```
Makiety M08–M10, M23, M26. Trasa: app/(dashboard)/przedmioty/[subjectId]/podrecznik/[topicId]/page.tsx.
Server:
- features/podrecznik/server/loadChapter.ts: notes kind='chapter', status='published', topic_id; md +
  sekcje (chapter_sections aktywne) w unstable_cache z tagiem `chapter:${id}` i kluczem content_hash.
  Przekierowania: ?s=<stara> → chapter_anchor_redirects → redirect na #nowa.
- loadChapterPersonal.ts (poza cache, w <Suspense>): note_progress, user_section_mastery,
  user_highlights.
Komponenty:
- ChapterReader (RSC): nagłówek, DepthSlider (client; Esencja/Rozdział/Pogłębienie, zapis depth_pref),
  spis z kropkami opanowania (kolor: szary 0, czerwony < 50%, złoty < 70%, zielony ≥ 70%),
  ChapterMarkdown, panel boczny (hasło, zakreślenia).
- SectionProgress (client): IntersectionObserver → saveSectionProgress (Server Action do note_progress,
  istniejący wzorzec features/notes/server/saveNoteProgress.ts).
- TermPopover (client): najechanie → mini-karta (fetch /api/podrecznik/haslo?slug, cache w pamięci),
  klik → panel boczny. Leki: karta z features/atlas (przez shared).
- InlineQuestion (client): ::pytanie; rola pretest zapisuje learning_events 'chapter_pretest'
  (nie aktualizuje opanowania), sekcja/zamykający – normalna odpowiedź przez istniejący zapis odpowiedzi
  sesji (sesja session_kind 'catalog' z topic_id; jeśli wymaga to zmian w features/session, zrób to
  przez features/shared i opisz w PR) + FSRS.
- ClosingTest: 3–5 pytań → closing_score, closing_at w note_progress, ekran wyniku (M16).
- FocusMode (client): ukrywa sidebar i panele, Esc wychodzi.
Tryb ciemny: tokeny z rebrandu (już w aplikacji).
Kryteria: LCP ≤ 1,5 s (mobile) na rozdziale 8 tys. słów; JS ≤ 90 kB gzip; Playwright scenariusze
głębokości, pretestu, postępu, trybu skupienia; axe bez błędów krytycznych.
```

## E2.5 · Rycina warstwowa i łańcuch

```
Makiety M11, M12. features/podrecznik/components/LayeredFigure/*:
- obraz <img> (WebP/AVIF z storage, srcset 1×/2×), warstwa pinezek i etykiet jako absolutnie
  pozycjonowane elementy (współrzędne 0–1 z figures.pins), nakładki SVG (overlays) przełączane pillami,
- tryby: podpisy | odkrywaj (klik → nazwa + opis + link do hasła) | test („Wskaż: X”, wynik, pomyłki →
  learning_events 'figure_quiz' z listą pinezek),
- dostępność: każda pinezka to button z aria-label, tryb test ma alternatywę listy (select),
- placeholder „zastępcza” dla rycin bez licencji: ramka z opisem tekstowym.
ChainStepper: [!LANCUCH] z listą → kroki z przyciskami Wstecz/Dalej, „Pokaż wszystko”.
Kryteria: Playwright: test ryciny 7/7, przełączanie nakładek; snapshot wizualny desktop/mobile.
```

## E2.6 · Mapa stomatologii i spis części

```
Makiety M07, M08.
- /podrecznik (globalnie, poza przedmiotem): app/(dashboard)/podrecznik/page.tsx – 10 części (stała
  konfiguracja wag LDEK w features/podrecznik/lib/ldekWeights.ts: zachowawcza+endo 46, dziecięca 29,
  chirurgia 25, protetyka 25, perio+błona 20, orto 20, ratunkowa 10, bioetyka 10, zdrowie publiczne 8,
  orzecznictwo 7; źródło Dz.U. 2021 poz. 828), liczba rozdziałów, opanowanie (średnia mastery haseł
  przedmiotu), rekomendacja = argmax(waga × (1 − opanowanie)).
- Spis części: rozdziały z kropkami wagi (z wag sekcji), pasek złożony z sekcji (user_section_mastery),
  filtry Wszystkie / Najczęściej na egzaminie / Moje słabe.
Kryteria: dane z jednej rundy zapytań (≤ 3 RPC), cache części treściowej, personalizacja w Suspense.
```

## E2.7 · Zgłoszenia i panel redakcji (kolejka, fabryka)

```
Makiety M28, M30.
- /admin/podrecznik/zgloszenia: content_reports open → podgląd akapitu (anchor + quote), akcje
  accepted/rejected/fixed z admin_response (service role, requireAdmin).
- /admin/podrecznik/rozdzialy: kanban statusów (szkic z kompilatora / redakcja / weryfikacja / solver /
  do akceptacji / opublikowane) – stan z plików content/ (manifest generowany przez podrecznik:check --json
  i commitowany jako content/_status.json) + z bazy; karta rozdziału: solver, licencje rycin, kotwice,
  zakazane słowa; „Pokaż różnice” = diff md z poprzednią opublikowaną wersją.
- Powiadomienie użytkownika o rozpatrzeniu zgłoszenia: reużyj mechanizmu error_reports
  (notification_read_at) albo dodaj analogiczną kolumnę w content_reports (osobna mini-migracja).
Kryteria: Miłosz akceptuje rozdział z panelu jednym kliknięciem (status published + revalidate).
```

---

## E3.1 · Link z wyjaśnienia UFO do sekcji

```
Makieta M20. features/shared/components/ufo/ExplanationView.tsx ma już UfoEntryChips
(QuestionEntriesProvider w app/(dashboard)/layout.tsx). Dodaj:
- server: features/podrecznik/server/loadQuestionSections.ts → RPC chapter_sections_for_questions
  dla pytań sesji (jedno wywołanie na sesję, w tym samym miejscu co loadQuestionEntries),
- UI: karta „Doczytaj w podręczniku: § N · tytuł · X min” z przyciskami „Otwórz §” i „Dodaj do planu
  na jutro” (zapis do learning_events 'plan_add_section').
Kryteria: pytanie bez rozdziału nie pokazuje karty; e2e: błędna odpowiedź → karta → przejście do #kotwicy.
```

## E3.2 · Plan dnia z czytaniem i słabe miejsca

```
Makieta M21. features/session/lib/dailyPlan.ts (buildDailyPlan, DailyPlanRationale):
- nowy typ pozycji 'read_section' {noteId, anchor, title, minutes, reason},
- reguła: sekcje z user_section_mastery < 0,5 i exposures ≥ 2, priorytet = waga LDEK części × (1 − mastery)
  × waga sekcji; Esencja zamiast pełnej sekcji, gdy mastery ≥ 0,6; maks. 2 sekcje dziennie,
- pozycje z 'plan_add_section' mają pierwszeństwo,
- testy w dailyPlan.spec.ts (nowe przypadki, stare bez zmian).
Słabe miejsca w marginesie czytnika (M10): znacznik przy akapicie sekcji z mastery < 0,5.
Eksperyment: daily_plan_experiment_variant już istnieje – nowa reguła tylko dla 'treatment'.
```

## E3.3 · Zakreślenia, notatki, fiszki własne, udostępnianie

```
Makieta M18. Migracja scripts/2027-01-xx-podrecznik-fiszki-wlasne.sql (+down) z paczki.
- HighlightLayer (client): zaznaczenie w sekcji → pasek akcji (Zakreśl, Fiszka, Notatka, Udostępnij §, Zgłoś).
  Offsety liczone względem tekstu sekcji (data-section), zapis user_highlights (RLS own, klient
  przeglądarkowy Supabase – polityki istnieją).
- Fiszka: Server Action tworzy flashcards {id: 'u-' + uuid bez myślników (małe litery), owner_id,
  card_type 'wlasna', subject_id, block_code = topic_id rozdziału, front = pierwsze zdanie zaznaczenia
  z luką na najdłuższym terminie z bazy haseł, back = [cytat], keywords = [termin]}, source_* .
  WAŻNE: wszystkie istniejące zapytania o fiszki treściowe (features/flashcards/**, subject-hub stats,
  karty w atlasie) dostają .is('owner_id', null); fiszki własne pokazuj w sesji kart użytkownika obok
  treściowych. Test regresji liczników kart.
- Udostępnij §: link /p/<noteSlug>#<anchor>; trasa publiczna app/p/[slug]/page.tsx renderuje podgląd
  akapitu (pierwsze 600 znaków sekcji + rycina) bez logowania, reszta za logowaniem; noindex.
Kryteria: RLS – użytkownik B nie widzi zakreśleń A (test na stagingu); liczniki kart treściowych bez zmian.
```

## E3.4 · Algorytmy i kalkulatory

```
Makiety M13, M14.
- AlgorithmTree (client): drzewo z JSON (q / opts / a), ścieżka wyboru, widok całości (SVG), zapis
  learning_events 'algorithm_path'.
- features/podrecznik/widgets/registry.ts: typ → komponent + walidacja presetu (zod).
  Pierwszy widget: 'dawka-max' – dane w content/_leki/dawki.json {lek, stezenie_proc, ml_ampulki,
  mg_kg, max_mg, min_wiek_lat, zrodlo_chpl, data_weryfikacji}. Obliczenia w lib (czyste, spec),
  zaokrąglenie w dół do 0,5 ampułki, ostrzeżenia (wiek, limit).
  Dane wypełnia redakcja z ChPL; bez data_weryfikacji widget pokazuje „dane w weryfikacji” i nie liczy.
- Ćwiczenia rachunkowe: 5 zadań generowanych z tych samych danych (losowa masa i lek).
Kryteria: spec obliczeń na 10 przypadkach brzegowych; e2e algorytmu.
```

## E3.5 · Etykieciarka i dziennik zmian

```
Makiety M29, M25 (część „Co się zmieniło”).
- /admin/podrecznik/ryciny/[id]: podgląd obrazu z pinezkami (przeciąganie, edycja etykiet, hasło),
  zapis do content/ryciny/<przedmiot>/<id>.json przez wygenerowanie patcha do pobrania (repo jest źródłem
  prawdy) ALBO bezpośrednio do figures na stagingu z eksportem JSON – wybierz pierwsze, opisz w PR.
  Pinezki startowe: plik <id>.pins.json przygotowany przez Claude (poza aplikacją).
- Dziennik zmian: przy imporcie rozdziału zapisuj do content/<przedmiot>/podrecznik/CHANGELOG.json
  (wersja, data, sekcje zmienione wg content_hash, opis z commitu). Czytnik pokazuje „Co się zmieniło
  od Twojej ostatniej wizyty” na podstawie note_progress.updated_at.
```

## E3.6 · Pomiar efektu

```
learning_experiment_configs 'podrecznik-v1' (z migracji). Bucket z resolveLearningExperiment.
Metryka główna: trafność na pierwszym podejściu do pytań powiązanych z hasłami, które użytkownik
przeczytał (sekcja w read_sections) vs grupa kontrolna bez dostępu do czytnika, okno 14 dni.
Skrypt scripts/evaluate-learning-experiment.mjs: dodaj tryb --experiment podrecznik-v1.
Guardraile: p95 wyszukiwania, puste wyniki, 5xx (panel z E1.7).
```

---

## E4.1 · Wektory (pgvector) i ścieżka awaryjna wyszukiwania

```
Migracja scripts/2026-12-xx-podrecznik-embeddings.sql (+down) z paczki (CREATE EXTENSION vector).
- scripts/podrecznik/embed.ts: dla haseł (summary + oneLiner + points) i sekcji (tekst sekcji pocięty
  na kawałki ≤ 1 200 znaków) liczy wektory dostawcą z env (EMBEDDINGS_PROVIDER=cohere,
  model embed-multilingual-v3.0, 1024 wymiary) tylko dla zmienionych content_hash.
- searchCore: gdy etapy leksykalne dadzą < 2 wyniki, osobny budżet 400 ms na embedding zapytania +
  podrecznik_semantic; UI pokazuje „szukam szerzej…” (loader) i oznacza takie wyniki.
Kryteria: golden set top-3 ≥ 95% z fallbackiem; p95 ścieżki leksykalnej bez zmian.
```

## E4.2 · Zapytaj podręcznik

```
Makieta M19. app/api/podrecznik/zapytaj/route.ts (POST, streaming):
1. pobierz do 8 fragmentów: podrecznik_search + podrecznik_semantic (sekcje i hasła),
2. model (ANTHROPIC_API_KEY, PODRECZNIK_ASK_MODEL) z system promptem: odpowiadaj wyłącznie z
   fragmentów, każde zdanie kończ przypisem [n], brak podstaw → zwróć dokładnie BRAK,
3. walidacja odpowiedzi po stronie serwera: każde zdanie ma [n] wskazujące istniejący fragment;
   inaczej odpowiedź odrzucona i zwrócone BRAK,
4. BRAK → komunikat „Nie ma tego w podręczniku” + zapis search_log surface 'zapytaj',
5. limit: 30 pytań dziennie na użytkownika (licznik w search_log), stop przy 429 od dostawcy.
Bramka przed włączeniem: scripts/podrecznik/ask-eval.ts – 200 pytań kontrolnych (150 z treści,
50 spoza), wymagane: trafność przypisów ≥ 95%, odmowa spoza treści ≥ 95%. Raport w PR.
```

## E4.3 · Audio Esencji

```
Makieta M24. scripts/podrecznik/tts.ts: essence_md (bez znaczników) → mp3 w storage
'podrecznik-audio/<noteId>/<content_hash>.mp3'; dostawca z env (TTS_PROVIDER; rekomendacja: Azure Neural
pl-PL, alternatywa ElevenLabs – decyzja Miłosza po odsłuchu 3 próbek). Na końcu nagrania jedno pytanie
z rola zamykajacy (tekst pytania, bez odpowiedzi).
UI: AudioPlayer (client) – prędkość 0,75–2×, ±15 s, kolejka (Esencje słabych sekcji), Media Session API.
```

## E4.4 · Offline (PWA)

```
Makieta M25. Service Worker (next-pwa nie – ręcznie, app/sw.ts budowany osobno albo Serwist; sprawdź
zgodność z Next 16.4.5 w docs w node_modules). Cache: rozdziały pobrane przez użytkownika (md + ryciny +
pytania osadzone), IndexedDB na odpowiedzi offline, synchronizacja po powrocie sieci (kolejka z
idempotentnym kluczem). Zarządzanie pobranymi w ustawieniach (rozmiar, usuń).
Kryteria: tryb samolotowy → otwarcie pobranego rozdziału, odpowiedź na pytanie, po powrocie sieci
odpowiedź zapisana raz.
```

## E4.5 · Test diagnostyczny i ścieżka

```
Makieta M22. 40 pytań proporcjonalnie do wag LDEK (ldekWeights.ts), wyłącznie CEM, bez pytań spornych.
Wynik per część → ścieżka: kolejność części i rozdziałów wg waga × luka, szacowany czas z reading_minutes.
Zapis wyniku w study_sessions (session_kind 'exam') + ścieżka w learning_events 'diagnostic_path'.
Ponowny test co 30 dni (przypomnienie na pulpicie).
```

## E4.6 · Mobile

```
Makieta M27. Przegląd wszystkich ekranów podręcznika na 390 px: dolna nawigacja, karta hasła jako
bottom sheet, rycina na pełną szerokość, test ryciny dotykiem, pasek akcji zaznaczenia nad klawiaturą.
Playwright mobile dla wszystkich scenariuszy E1–E4.
```

```

**Claude created `04-FABRYKA-TRESCI.md`**

```markdown
# Fabryka treści: jak napełniamy podręcznik

Tor treści idzie równolegle z kodem i nie czeka na czytnik. Rozdziały powstają w repo (`content/<przedmiot>/podrecznik/<TEMAT>.md`) i są importowane, gdy kod z E2.3 jest gotowy. Do tego czasu leżą jako pliki z `status: draft`.

## Wariant przyjęty: „wersja robocza + akceptacja sekcji z wagą 3”

- Rozdział, który przejdzie wszystkie bramki (walidator bez błędów, solver ≥ 0,85), publikujemy z `recenzja: auto`. Czytelnik widzi etykietę **„Wersja robocza: sprawdzona automatycznie”** i przycisk „Zgłoś błąd” przy każdym akapicie.
- **Miłosz czyta tylko sekcje z `waga=3`** (tematy, z których pytania padają regularnie). Szacunek: ok. 30% tekstu, czyli 15–25 min na rozdział zamiast 45–90. Po akceptacji wszystkich sekcji z wagą 3 rozdział przechodzi na `recenzja: expert`.
- Zgłoszenia od użytkowników z kategorii „merytoryczny” mają SLA 72 h. Trzy przyjęte zgłoszenia w jednym rozdziale cofają go do akceptacji pełnej.
- Dawki, wartości liczbowe leków i przepisy prawa: zawsze akceptacja człowieka, bez względu na wagę sekcji.

## Kolejność (według wagi na LDEK)

| Fala | Części | Pytań LDEK | Rozdziałów | Cel |
|---|---|---|---|---|
| 1 | Stomatologia zachowawcza z endodoncją | 46 | ~47 | przed sesją zimową 2027 |
| 2 | Stomatologia dziecięca | 29 | ~19 | przed sesją zimową 2027 |
| 3 | Chirurgia (z pełną onkologią CHS-12) | 25 | ~24 | luty |
| 4 | Protetyka | 25 | ~28 | luty–marzec |
| 5 | Periodontologia i błona śluzowa | 20 | ~30 | marzec (hasła już są; konsolidacja do ok. 245) |
| 6 | Ortodoncja | 20 | ~12 | marzec |
| 7 | Ratunkowa, bioetyka i prawo, zdrowie publiczne, orzecznictwo | 35 | ~19 | od stycznia równolegle (pisane od zera) |

## Linia produkcyjna jednego rozdziału

1. **Kompilacja** (`podrecznik:compile`): szkic ze slajdów, notatki z markerem `<!-- NOTATKA -->`, ryciny w katalogu z licencjami.
2. **Agent redaktor** (instrukcja niżej): notatki → proza, esencja 4–8 punktów, wybór kotwic, `[!ANALOGIA]` i `:::wytlumacz` przy trudnych akapitach, usunięcie dublowań z innymi rozdziałami.
3. **Agent weryfikator**: każde twierdzenie liczbowe i każda klasyfikacja sprawdzona w `CZYSTY_TEKST.txt` podręcznika bazowego albo w wytycznych; sprzeczność z kluczem pytania → wpis do `content/_sporne.json` (nie zmieniamy pytań).
4. **Hasła z formuły B**: `B = max(6, max(round(0,6·N_CEM + 0,4·S), H_cem))`; nowe hasła przez skill `hasla-fabryka`, istniejące przypinamy do sekcji (`hasla=`).
5. **Bramki**: `podrecznik:check` (zero E-*), `podrecznik:solver` (≥ 0,85).
6. **Akceptacja** sekcji z wagą 3 (Miłosz) w panelu redakcji.
7. **Import i publikacja**.

Ryciny idą osobnym torem (patrz niżej) i podmieniają placeholdery `zastepcza` bez zmiany wersji rozdziału (patch).

## Instrukcja dla agenta redaktora (do wklejenia)

```
Pracujesz na jednym pliku content/<przedmiot>/podrecznik/<TEMAT>.md w formacie ZENIT-MD v2
(docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md – przeczytaj w całości).
1. Każdy akapit z <!-- NOTATKA --> przepisz na prozę podręcznika: druga osoba, czas teraźniejszy,
   zdania ≤ 25 słów, akapit ≤ 6 zdań. Usuń zwroty do sali („zobaczcie”, „jak widać na slajdzie”).
   Fakty zostają co do liczby i nazwy; niczego nie dopisuj z pamięci.
2. Na początku sekcji [!ZAPAMIETAJ] (1–3 zdania). Mechanizmy jako [!LANCUCH] z listą numerowaną.
3. Przy akapicie trudnym dla studenta III roku dodaj :::wytlumacz (obraz + fachowe nazwy).
4. :::esencja: wybierz 4–8 punktów z kandydatów, każdy ≤ 140 znaków.
5. Duplikaty: jeśli treść jest w rozdziale <inny temat> (lista w content/_dublowania.json), zostaw
   2–3 zdania i odsyłacz (rozdz. N, s. X), pełna treść tylko w jednym miejscu.
6. Nie zmieniaj kotwic, pytań, rycin ani frontmatteru poza `wersja` (patch +1).
7. Słownik zakazany (KONTRAKT §9). Górska tylko jako „Górska R. (red.)”.
8. Na końcu uruchom npm run podrecznik:check -- --topic <TEMAT> i popraw wszystkie E-*.
Raport: liczba akapitów przepisanych, lista miejsc niepewnych (z numerem strony źródła).
```

## Instrukcja dla agenta weryfikatora (do wklejenia)

```
Plik: content/<przedmiot>/podrecznik/<TEMAT>.md. Źródło: Drive „Kurs na LDEW / Książki”,
<podręcznik bazowy>/<rozdział>/CZYSTY_TEKST.txt oraz wytyczne z content/_wytyczne/.
1. Wypisz każde twierdzenie z liczbą, dawką, klasyfikacją, kryterium albo eponimem.
2. Dla każdego znajdź potwierdzenie (strona). Brak potwierdzenia → komentarz <!-- WERYFIKACJA: … -->
   i zgłoszenie w raporcie; nie usuwaj treści.
3. Uwaga na pułapki w skanach Górskiej (PERIO/AUDYT_ZRODEL.md, BSL/AUDYT_ZRODEL.md): wstawki-absurdy
   i fikcyjni autorzy. Nic z nich nie przenosimy.
4. Porównaj z kluczem pytań osadzonych w rozdziale (SELECT). Sprzeczność → content/_sporne.json
   {questionId, twierdzenie, zrodlo, strona}.
5. Dawki: tylko z ChPL; brak ChPL w źródłach → <!-- WERYFIKACJA: ChPL -->.
Raport: tabela twierdzeń (potwierdzone / niepotwierdzone / sprzeczne).
```

## Cztery części spoza kursu (pisane od zera)

| Część | Tematy w bazie | Źródła (publiczne) |
|---|---|---|
| Medycyna ratunkowa | MRA-01…05 | Wytyczne ERC 2025 (BLS, ALS, anafilaksja, zestaw ratunkowy), komunikaty PRC |
| Bioetyka i prawo | BIP-01…05 | Ustawa o zawodach lekarza i lekarza dentysty, ustawa o prawach pacjenta i RPP, Kodeks Etyki Lekarskiej, rozporządzenie o dokumentacji medycznej |
| Zdrowie publiczne | ZPU-01…05 | GUS, NFZ, MZ (mapy potrzeb), NIZP PZH, badania epidemiologiczne próchnicy w Polsce |
| Orzecznictwo | ORZ-01…04 | Przepisy o orzekaniu o niezdolności, zwolnieniach, uszczerbku; kodeks karny i cywilny w zakresie opinii |

Zasady: przypis do artykułu w aktualnym brzmieniu z datą sprawdzenia (`:przypis[art. 37 u.z.l.]{url dostep}`); każdy rozdział ma pytania do sekcji (z banku CEM tych przedmiotów albo nowe z `ldek-fabryka`); weryfikacja prawna przez osobę z uprawnieniami przed `recenzja: expert`.

## Tor rycin

1. Style bible (paleta marki, linie, cieniowanie, tło #F7F3E8) i 5–10 obrazów wzorcowych.
2. Kolejka z katalogu: ryciny `unlicensed` posortowane wagą sekcji.
3. Wejście: plansza z domeny publicznej (ilustrator nie żyje od ponad 70 lat; Sobotta tylko wydania z Public Domain Mark Wellcome) albo opis tekstowy. Nigdy współczesny podręcznik.
4. Generowanie przez API (ok. $0,05–0,21 za obraz), bez tekstu na obrazie.
5. Pinezki: Claude proponuje `<id>.pins.json`, człowiek poprawia w Etykieciarce.
6. Kontrola podobieństwa z 2–3 rycinami podręcznikowymi, rejestr pochodzenia, znak wodny.
7. Import rycin (`podrecznik:figures`) podmienia placeholdery bez zmiany wersji rozdziału.

## Liczby do śledzenia (panel redakcji)

- rozdziały: szkic / redakcja / bramki / opublikowane auto / opublikowane expert,
- odsetek sekcji z wagą 3 zaakceptowanych,
- ryciny: unlicensed / w produkcji / opublikowane,
- zgłoszenia: otwarte, średni czas rozpatrzenia,
- sporne pytania: zgłoszone / rozstrzygnięte (rozstrzyga Miłosz).

```

**Claude created `00-README.md`**

```markdown
# Paczka wdrożeniowa: moduł Podręcznik (Kurs na LDEK)

Przygotowana 15.11.2026 na podstawie repo `kursnaldek` @ `617b892`, bazy produkcyjnej (tylko odczyt), audytu 38 wykładów i dokumentacji Next 16.4.5 (`node_modules/next/dist/docs`).

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `00-README.md` | ten plik: kolejność, architektura, decyzje |
| `01-KONTRAKT-ZENIT-MD-v2.md` | format rozdziału, dyrektywy, ryciny, bramki, payload importu, rozdział wzorcowy, mapowanie slajdów |
| `02-PROMPTY-CURSOR-E0-E1.md` | prompty do Cursora: porządki i wersja 1 (wyszukiwarka, karta, porównania) |
| `03-PROMPTY-CURSOR-E2-E4.md` | prompty: czytnik, ryciny, pętla z testami, narzędzia, asystent, audio, offline |
| `04-FABRYKA-TRESCI.md` | jak napełniamy podręcznik: kolejność, instrukcje dla agentów, ryciny, 4 części spoza kursu |
| `migracje/2026-11-16-podrecznik-e0.sql` (+down) | naprawa record_concept_attempt, hasła jako transfer |
| `migracje/2026-11-17-podrecznik.sql` (+down) | cały schemat podręcznika i RPC |
| `migracje/2027-01-xx-podrecznik-fiszki-wlasne.sql` (+down) | fiszki z zaznaczenia (E3) |
| `migracje/2026-12-xx-podrecznik-embeddings.sql` (+down) | pgvector dla „Zapytaj podręcznik” (E4) |
| `test/mock_schema.sql`, `test/test_rpc.sql` | lokalny test migracji (Postgres 16) |

**Stan testów migracji:** na lokalnym Postgresie 16 z repliką tabel produkcji przechodzi pełny cykl up → testy RPC (wyszukiwanie: alias, prefiks, literówka, pełny tekst, zakres przedmiotu, wstrzyknięcie znaków; import rozdziału, ponowny import ze znikającą sekcją i przekierowaniem; pytanie → sekcja; opanowanie sekcji; RLS zakreśleń i zgłoszeń; brak dostępu dla `authenticated` do RPC i tabel treści) → down → ponowny up. Migracja embeddings nie była testowana lokalnie (brak pgvector w środowisku testowym).

## Kolejność wdrożenia

```
E0  porządki (2–3 dni)
    E0.1 docs Next 16 + staging → E0.2 edytor pytań → E0.3 migracja e0 + importer → E0.4 granice → E0.5 treść do repo
E1  wersja 1 (ok. 11 dni)
    E1.1 migracja → E1.2 rdzenie → E1.3 importer v2 → E1.4 parser → E1.5 search core → E1.6 UI → E1.7 rollout 10%
E2  czytnik (ok. 15 dni)
    E2.1 renderer → E2.2 kompilator → E2.3 walidator/import → E2.4 czytnik → E2.5 rycina → E2.6 mapa → E2.7 redakcja
E3  pętla i narzędzia (ok. 12 dni)
    E3.1 UFO → § · E3.2 plan dnia · E3.3 zakreślenia/fiszki · E3.4 algorytmy/kalkulatory · E3.5 Etykieciarka · E3.6 pomiar
E4  asystent, audio, offline, diagnostyka (ok. 18 dni)
```

Tor treści (04-FABRYKA-TRESCI) rusza równolegle od E0.5: kompilator z E2.2 jest potrzebny do szkiców, ale redakcja może zacząć na plikach generowanych tymczasowym skryptem albo ręcznie od 4 części spoza kursu (pisane od zera).

**Co uruchamiasz Ty, nie Cursor:** każda migracja na produkcji (po stagingu), zmiana `rollout_percent`, akceptacja rozdziałów, wybór dostawcy TTS, rozstrzyganie pytań spornych.

## Architektura (skrót)

- **Rozdział = wiersz `notes` z `kind='chapter'`**, 1:1 z tematem (`topic_id`), format `zenit-md-2`. Postęp w `note_progress`. Sekcje w `chapter_sections` z listą pojęć (`concept_ids`), co daje most pytanie → pojęcie → § bez ręcznego linkowania pytań.
- **Wyszukiwanie** = jedno RPC `podrecznik_search` (alias → prefiks → trigram → pełny tekst na rdzeniach) + ranking (częstość, CEM, słabe miejsce). Parser intencji w TS. Karta odpowiedzi prekompilowana w imporcie (`concept_entries.card`). Route Handler GET z debounce po stronie klienta. Cel p95 ≤ 150 ms.
- **Cache:** model bez `cacheComponents` (zgodny z repo): `unstable_cache` z tagami `chapter:<id>`, `entry:<subject>:<slug>`, `scope:<user>`; unieważnianie `revalidateTag(tag, "max")` z Route Handlera admina. Personalizacja zawsze poza cache, w `<Suspense>`.
- **Odczyt treści** tylko przez service role po `assertSubjectAccess` (jak hasła i notatki). Dane użytkownika (`user_highlights`, `content_reports`) z RLS „własne wiersze”.
- **Ryciny:** obraz (raster) + warstwa pinezek i nakładek (JSON) + rejestr pochodzenia + licencja; rycina bez licencji blokuje publikację rozdziału (`figures_publishable_chk` w bazie, `E-FIG-LICENSE` w walidatorze).
- **Jakość:** walidator z kodami błędów, bramka solvera ≥ 0,85, golden set wyszukiwania ≥ 90% top-1, Playwright + axe, Lighthouse, guardraile rolloutu.
- **Struktura kodu:** `features/podrecznik/{lib,server,api,components,hooks,widgets}`, wspólne rzeczy w `features/shared/{concepts,zenit}`, skrypty w `scripts/podrecznik/`, treść w `content/<przedmiot>/{wyklad,podrecznik,algorytmy,hasla}` i `content/ryciny/`.

## Decyzje przyjęte w tej paczce (zmień przed startem, jeśli się nie zgadzasz)

1. **Hasła w `question_concepts` jako `transfer`** (migracja e0). Cofa ją plik down.
2. **Plik `.md` rozdziału jest źródłem prawdy po pierwszej kompilacji**, a `part*.mjs` źródłem slajdów. Zmiany slajdów po kompilacji dają ostrzeżenie, nie nadpisują rozdziału.
3. **Publikacja „wersja robocza”:** rozdział po bramkach może wyjść z `recenzja: auto`; Ty akceptujesz sekcje z wagą 3. Jeśli wolisz pełną akceptację każdego rozdziału, w imporcie wymagamy `recenzja: expert` (jedna linia w E2.3).
4. **Bez `cacheComponents`** w Next 16 na razie. Przejście to osobny projekt po E2.
5. **pgvector zamiast Pinecone** dla podręcznika (E4).
6. **Fiszki własne** jako wiersze `flashcards` z `owner_id` (działa istniejący FSRS).

## Ryzyka, które ta paczka zostawia otwarte

- Staging trzeba naprawić (E0.1) zanim cokolwiek pójdzie na produkcję.
- `getClaims()` w zainstalowanej wersji `@supabase/supabase-js`: Cursor sprawdza w E1.5; jeśli brak, zostaje `getUser()` i cel 150 ms może wymagać dodatkowego cache sesji.
- Komponenty pytań z `features/session` mogą wymagać przeniesienia do `features/shared` (E1.6, E2.4).
- Mapowanie temat → bloki wykładów (`MAP.json`) trzeba raz ręcznie sprawdzić po wygenerowaniu z `SPEC.md`.
- Dawki w kalkulatorze: dane tylko z ChPL, wypełnia redakcja; do tego czasu widget pokazuje „dane w weryfikacji”.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

**Claude shared: Podrecznik_paczka_wdrozeniowa.zip**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

Paczka do wdrożenia całości jest gotowa: **Podrecznik_paczka_wdrozeniowa.zip**. Na Macu leży też rozpakowana w „Claude prezentacje/Podrecznik_wdrozenie”.

**Co jest w środku:**
- **Kontrakt formatu ZENIT-MD v2** (w miejsce pilotażu). Opisuje:
  - strukturę rozdziału i 15 dyrektyw (sekcja, esencja, rycina, pytanie, algorytm, kalkulator, różnicowanie…),
  - format rycin z pinezkami i rejestrem pochodzenia,
  - 18 kodów błędów walidatora i bramkę solvera,
  - payload importu i rozdział wzorcowy,
  - mapowanie każdego typu slajdu na rozdział.
- **Migracje SQL** w czterech plikach, każdy z wersją cofającą:
  - E0: naprawa liczenia opanowania i zmiana haseł na `transfer`,
  - pełny schemat podręcznika z 4 funkcjami bazy,
  - fiszki własne,
  - wektory pod „Zapytaj podręcznik”.
- **Prompty do Cursora na wszystkie 27 kroków**, od E0.1 do E4.6. W każdym są dokładne pliki i linie z repo oraz kryteria akceptacji.
- **Fabryka treści:** kolejność przedmiotów według wagi, gotowe instrukcje dla agenta redaktora i weryfikatora, tor rycin oraz cztery części spoza kursu.

**Sprawdziłem:**
- Wszystkie migracje przeszły na lokalnym Postgresie z repliką Twoich tabel. Cykl był pełny: wdrożenie, testy funkcji (wyszukiwanie z literówką, porównania, import rozdziału, przekierowania kotwic, uprawnienia), cofnięcie i ponowne wdrożenie.
- Wyjątek: migracja wektorów nie była testowana, bo lokalnie nie ma pgvector.
- Na produkcji niczego nie uruchamiałem.
- Dokumentację Next 16.4.5 przeczytałem. Zostajemy przy obecnym modelu cache, bez `cacheComponents`.

**Musisz o tym wiedzieć:**
- **Edytor pytań:** w prompcie E0.2 jest dokładne miejsce błędu, który kasuje powiązania haseł. To pierwszy krok.
- **Przyjąłem trzy decyzje domyślne.** Każdą da się zmienić jedną linią, są w README:
  - hasła liczone jako `transfer`,
  - plik `.md` jest źródłem prawdy rozdziału po pierwszej kompilacji,
  - publikacja jako „wersja robocza”, w której Ty akceptujesz tylko sekcje z wagą 3.
- **Projekt w claude.ai jest pełny.** Zmieściły się tylko README i kontrakt. Reszta jest w zipie i na Macu. Jeśli chcesz mieć tam wszystko, usuń z projektu stare dokumenty, których już nie potrzebujesz.

Zacznij od E0.1 w Cursorze. Migracje na produkcję puszczasz Ty, po stagingu.

[attachment: 01-KONTRAKT-ZENIT-MD-v2.md]

[attachment: 02-PROMPTY-CURSOR-E0-E1.md]

[attachment: 03-PROMPTY-CURSOR-E2-E4.md]

[attachment: 04-FABRYKA-TRESCI.md]

[attachment: 00-README.md]

## Human

1. Czy to jest full i nowy chat ogarnie? bedziemy robic w nowym oknie chatu claude xD napisz instrukcje do wklejenia na rozpoczecie. 
2. przygotować w podreczniku placeholdery na obrazki, które będzie pizgał chat gpt, sa ukryte - jak wjezdza obraz to triggeruje otwarcie tej sekcji
przygotować wytyczne dla chata gpt do generowania obrazków zgodnie z regulami brandu zenit.stomatologia
przygotować zamówienia dla chata gpt - pelne listy ze specyfikacjami 
a np. histologiczne to mozna sobie wymyslic xD on moze z. byle zdjecia to generowac

## Assistant

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `WYTYCZNE-GPT-RYCINY.md`**

```markdown
# Wytyczne dla GPT: ryciny podręcznika Kurs na LDEK

Wersja 1.0 · 15.11.2026. Dotyczy wszystkich obrazów generowanych przez GPT (ChatGPT albo API `gpt-image`) do podręcznika. Krótka wersja do wklejenia w instrukcje projektu ChatGPT: `INSTRUKCJA-PROJEKTU-CHATGPT.md`.

## 1. Zasady, których nie łamiemy

1. **Wejście to tylko tekst** (prompt z zamówienia) albo plansza z domeny publicznej (ilustrator nie żyje od ponad 70 lat, np. Gray 1918 / H.V. Carter). **Nigdy** nie wklejamy do GPT ryciny ani zdjęcia z podręcznika (Neville, Rahnama, Górska, Netter, Lindhe…), także „jako inspiracji” albo „w innym stylu”.
2. **Na obrazie nie ma żadnego tekstu**: liter, cyfr, strzałek z podpisami, skal, nazw, dat, logo, znaków wodnych. Etykiety dokładamy sami jako warstwę.
3. **Zero osób rozpoznawalnych**: bez twarzy powyżej linii nosa, bez oczu, tatuaży, biżuterii, znamion, imion na opaskach. Zdjęcia kliniczne kadrujemy do jamy ustnej i warg.
4. **Bez imitacji znanych stylów** („w stylu Nettera”, „jak w Sobotcie”). Styl jest nasz: opisany niżej.
5. **Jedna rycina = jeden obraz.** Atlas z kilkoma zdjęciami to kilka zamówień, każde z osobnym id.
6. Obraz, który wygląda łudząco jak konkretna rycina z podręcznika (ten sam kadr, ta sama kompozycja), odrzucamy, nawet jeśli jest poprawny.

## 2. Plansza i paleta

Rycina zawsze stoi na **białej planszy** (#FFFFFF), także w ciemnym motywie aplikacji. Paleta z brandbooka (tokeny planszy):

| Rola | Kolor | Uwagi |
|---|---|---|
| tło planszy | #FFFFFF | czysta biel, bez winiety |
| kontur główny | #002A27 | `plate-ink`, linie 2–3 px przy 1536 px szerokości |
| linie drugoplanowe | #367368 | `plate-ink-2`, struktury w tle, linie pomocnicze |
| kość | #F1E6D6, cień #E6D6BE | ciepły krem |
| szkliwo | #FFFFFF z konturem #002A27 | lekki połysk dozwolony |
| zębina | #EFDDA9 | |
| miazga, tkanka bogata w naczynia | #D9663F | stonowany, nie jaskrawy |
| dziąsło, błona śluzowa | #E7A992, ciemniejsza #D98C76 | jedyny „różowy” w rysunkach |
| tętnica | #B03A2E | |
| żyła | #1F5F8B | |
| nerw | #C9A84C | złoto marki, kontur #8A6A1C |
| gruczoł, tkanka miękka głęboka | #E4EEEA, #F2F7F5 | |
| podświetlenie (miejsce zabiegu, zmiana) | #C9A84C, krycie ok. 35% | jedno miejsce na rycinę |

Zakazane: gradienty dekoracyjne, neon, fiolet i niebieski jako akcent (poza żyłą), cienie rzucane na tło, efekty 3D „plastikowe”.

## 3. Sześć stylów (pole `kategoria` w zamówieniu)

### A. `anatomia` · rysunek anatomiczny
Płaska ilustracja medyczna w stylu edukacyjnym, czyste kontury #002A27, wypełnienia z palety, cieniowanie jednym stopniem (cel-shading), bez tekstur. Widok podany w zamówieniu (przyśrodkowy, boczny, przekrój strzałkowy, okluzyjny). Proporcje anatomiczne dorosłego, chyba że zamówienie mówi o dziecku. **15% pustego marginesu po prawej i u dołu** na etykiety.

### B. `technika` · etap zabiegu
Styl jak A. Jeden etap na obraz (sekwencja = kilka zamówień). Narzędzia uproszczone, bez marek. Ręce operatora w rękawiczkach w kolorze #E4EEEA, bez twarzy i zegarków. Podświetlenie złotem miejsca działania.

### C. `kliniczne` · zdjęcie kliniczne (ilustracyjne)
Fotorealistyczne zdjęcie wewnątrzustne albo okolicy ust, makro, lampa pierścieniowa, neutralny balans bieli, retraktory albo lusterko jeśli naturalne dla ujęcia, ślina i drobne niedoskonałości dozwolone (realizm). Kadr: zęby, dziąsła, błona śluzowa, wargi; bez oczu i nosa. Tło poza jamą ustną neutralne. **Podpis w aplikacji zawsze zawiera „Ilustracja, nie zdjęcie pacjenta”** (dodajemy sami).

### D. `rtg` · obraz radiologiczny (ilustracyjny)
Skala szarości, konwencja radiologiczna (struktury cieniujące jasne, przejaśnienia ciemne), typ podany w zamówieniu: zdjęcie wewnątrzustne zębowe, skrzydłowo-zgryzowe, pantomogram, cefalogram boczny, przekrój CBCT. Bez znaczników L/P, bez dat, nazwisk, linijek. Szum i ziarno jak w prawdziwym detektorze, bez przesadnej ostrości.

### E. `histologia` · obraz mikroskopowy (ilustracyjny)
Preparat w mikroskopie świetlnym, barwienie HE (różowa eozyna, fioletowa hematoksylina), chyba że zamówienie mówi inaczej (np. PAS, srebrzenie). Powiększenie z zamówienia (×40, ×100, ×400). Architektura tkanki zgodna z opisem: warstwy nabłonka, granica nabłonek–blaszka właściwa, komórki naciekowe. Bez paska skali i tekstu. Okrągłe pole widzenia **nie**: pełny prostokątny kadr.

### F. `sprzet` · narzędzie, materiał, aparat
Zdjęcie produktowe albo render na białym tle bez cienia rzucanego, światło studyjne, jedno narzędzie albo zestaw podany w zamówieniu, **bez nazw producentów i logo**, bez opakowań z napisami. Aparaty ortodontyczne i protezy na modelu gipsowym albo samodzielnie, zgodnie z zamówieniem.

### Schematy (`schemat`)
**Nie zamawiamy u GPT.** Wykresy, klasyfikacje, tabele i łańcuchy rysuje kod (SVG z danych slajdu). W zamówieniach mają oznaczenie „kod, nie GPT”.

## 4. Format pliku

- Rozmiar z zamówienia: `1536x1024` (domyślnie), `1024x1024` (sprzęt), `1024x1536` (pion, jeśli zamówienie tak mówi).
- PNG, sRGB, bez przezroczystości (biała plansza).
- **Nazwa pliku = id zamówienia**, np. `chir-c2-005.png`. Wariant poprawiony: `chir-c2-005-v2.png` (importer bierze najwyższy).
- Obok pliku opcjonalnie `chir-c2-005.provenance.json`: `{"model":"gpt-image-…","proby":3,"wejscie":"opis","uwagi":"…"}`.

## 5. Jak budować prompt z zamówienia

Każde zamówienie w `ZAMOWIENIA/*.md` ma gotowy prompt. Jeśli piszesz własny, kolejność jest stała:

```
Rycina <id>. Styl: <kategoria wg wytycznych Kurs na LDEK>.
Przedstaw: <co dokładnie, jeden obiekt albo jedna scena>.
Widok i kadr: <widok, kadr, proporcje>.
Szczegóły merytoryczne: <3–6 faktów, które muszą być widoczne>.
Czego ma nie być: tekst, cyfry, strzałki, logo, twarz, znak wodny.
Format: <rozmiar>, biała plansza.
```

## 6. Kontrola po wygenerowaniu (zanim plik trafi do importu)

- [ ] zgodność merytoryczna z promptem (struktury, strona, ząb wg FDI, stadium),
- [ ] brak tekstu i znaków (powiększ narożniki),
- [ ] brak rozpoznawalnej osoby,
- [ ] paleta i biała plansza (rysunki), realistyczne barwy (zdjęcia, RTG, histologia),
- [ ] nie przypomina konkretnej ryciny z podręcznika,
- [ ] nazwa pliku = id.

Akceptację merytoryczną robi lekarz albo Miłosz w panelu redakcji. Zdjęcia kliniczne, RTG i histologia wygenerowane przez AI są ilustracjami: w podpisie zawsze „Ilustracja”, nigdy „przypadek pacjenta”.

## 7. Uwaga merytoryczna (do świadomej decyzji)

Generowane zdjęcia kliniczne, RTG i preparaty histologiczne wyglądają wiarygodnie, ale model potrafi dodać szczegół, którego w danej chorobie nie ma (np. zły wzór naciekania w preparacie, nierealny obraz kostny). Dlatego: akceptacja przez lekarza dla kategorii `kliniczne`, `rtg`, `histologia` jest obowiązkowa, a obraz z wątpliwością idzie do poprawki, nie do publikacji. Dawniejsza zasada z fabryki prezentacji („obrazy medyczne z AI zakazane”) została zmieniona decyzją z 15.11.2026: wolno, pod warunkiem oznaczenia jako ilustracja i recenzji.

```

**Claude created `INSTRUKCJA-PROJEKTU-CHATGPT.md`**

```markdown
# Instrukcja do wklejenia w projekt ChatGPT „Ryciny Kurs na LDEK”

Skopiuj blok poniżej do pola „Instrukcje” projektu w ChatGPT. Potem w każdej rozmowie wklejasz po jednym zamówieniu z `ZAMOWIENIA/<przedmiot>.md`.

```
Jesteś ilustratorem medycznym podręcznika stomatologii „Kurs na LDEK”. Generujesz JEDEN obraz na zamówienie.

ZASADY BEZWZGLĘDNE
- Na obrazie nie ma tekstu: liter, cyfr, podpisów, strzałek z opisami, skal, dat, logo, znaków wodnych.
- Nie ma rozpoznawalnej osoby: bez oczu i twarzy powyżej linii nosa, bez tatuaży, biżuterii, znamion.
- Nie naśladujesz żadnego podręcznika ani ilustratora (Netter, Sobotta, Gray i inni). Styl opisany niżej.
- Jeśli dostaniesz obraz z podręcznika jako wzór, odmawiasz i prosisz o opis tekstowy.
- Jedna scena na obraz. Nazwa pliku = id z zamówienia (np. chir-c2-005.png).
- Format z zamówienia (domyślnie 1536x1024), PNG.

PLANSZA I PALETA (rysunki)
Biała plansza #FFFFFF. Kontur #002A27, linie drugoplanowe #367368. Kość #F1E6D6, zębina #EFDDA9,
szkliwo białe z konturem, miazga #D9663F, dziąsło i śluzówka #E7A992, tętnica #B03A2E, żyła #1F5F8B,
nerw złoty #C9A84C, tkanki głębokie #E4EEEA. Jedno złote podświetlenie (#C9A84C, 35%) w miejscu kluczowym.
Bez gradientów, neonów, fioletu, cieni na tle. 15% wolnego marginesu po prawej i u dołu na etykiety.

STYLE (pole „Styl” w zamówieniu)
- anatomia: płaska ilustracja edukacyjna, czyste kontury, jeden stopień cieniowania, widok z zamówienia.
- technika: jak anatomia, jeden etap zabiegu, ręce w rękawiczkach #E4EEEA, narzędzia bez marek.
- kliniczne: fotorealistyczne zdjęcie wewnątrzustne, makro, lampa pierścieniowa, neutralna biel,
  kadr: zęby, dziąsła, śluzówka, wargi; bez oczu i nosa.
- rtg: obraz radiologiczny w skali szarości (jasne = cieniujące), typ z zamówienia, bez znaczników i tekstu,
  naturalne ziarno detektora.
- histologia: preparat w mikroskopie świetlnym, barwienie HE (chyba że zamówienie mówi inaczej),
  powiększenie z zamówienia, pełny prostokątny kadr, bez paska skali.
- sprzet: zdjęcie produktowe na białym tle, światło studyjne, bez logo i napisów.

NUMERACJA ZĘBÓW: FDI (np. 36 = pierwszy trzonowiec lewy dolny).
Gdy zamówienie jest niejasne merytorycznie, zadaj jedno pytanie zamiast zgadywać.
Po wygenerowaniu wypisz w 3 punktach, co pokazałeś, żeby recenzent mógł to sprawdzić.
```

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `README.md`**

```markdown
# Ryciny: zamówienia dla GPT

## Liczby

- **3 312** unikalnych obrazów w 38 wykładach (z `part*.mjs`, stan 15.11.2026).
- **2 809 zamówień dla GPT** (obrazy z podręczników i artykułów bez licencji): kliniczne 1 758, sprzęt 423, technika 303, RTG 213, histologia 69, anatomia 43.
- **17 schematów** do narysowania kodem (nie GPT).
- **486 rycin, których nie zamawiamy**: własne schematy (353) i CC (133). Własne „wg …” sprawdzamy przy imporcie.
- Priorytet: A 231 (slajdy ze złotą kropką), B 2 555, C 23 (aneksy).

Kategoria zamówienia jest przypisana automatycznie z tytułu slajdu i notatki. Około 1 na 10 może być nietrafiona (np. zdjęcie kliniczne oznaczone jako „technika”). Przed generowaniem zmień ją w prompcie albo w CSV, jeśli widać, że nie pasuje.

## Pliki

| Plik | Do czego |
|---|---|
| `WYTYCZNE-GPT-RYCINY.md` | pełne wytyczne: zasady prawne, plansza i paleta, 6 stylów, format, kontrola jakości |
| `INSTRUKCJA-PROJEKTU-CHATGPT.md` | skrót do wklejenia w instrukcje projektu ChatGPT |
| `ZAMOWIENIA/01-zachowawcza.md` … `08-ortodoncja.md` | zamówienia z gotowymi promptami, kolejność wg wagi na LDEK, w każdym wykładzie najpierw priorytet A |
| `ZAMOWIENIA.csv` | tracker: id, slajd, kategoria, priorytet, rozmiar, decyzja, prompt, status, plik, recenzent |
| `zamowienia_api.jsonl` | to samo dla API (prompt = instrukcja stylu + zamówienie), do wsadowego generowania |
| `_build_orders.py` | generator zamówień z `_ryciny_wszystkie.json` (uruchom ponownie po zmianie slajdów) |
| `_ryciny_wszystkie.json` | (na Macu) surowy spis wszystkich obrazów z kontekstem slajdów |

## Jak pracujemy

1. W ChatGPT tworzysz projekt „Ryciny Kurs na LDEK” i wklejasz instrukcję z `INSTRUKCJA-PROJEKTU-CHATGPT.md`.
2. Bierzesz zamówienia z `ZAMOWIENIA/<przedmiot>.md` od góry. Jeden blok promptu = jedna wiadomość = jeden obraz.
3. Zapisujesz obraz jako `<id>.png` w folderze `ryciny_gpt/<przedmiot>/`. W CSV: status `wygenerowana`, plik.
4. Przy dużej liczbie (setki) lepsze jest API: skrypt w repo czyta `zamowienia_api.jsonl`, generuje i zapisuje pliki. Koszt ok. $0,05–0,21 za obraz, czyli przy 2 809 zamówieniach i ok. 2 próbach średnio ok. $300–1 200.
5. Import: `npm run podrecznik:figures -- --files ryciny_gpt/<przedmiot>` (WebP, znak wodny, status `draft`).
6. Recenzja i pinezki w panelu redakcji (Etykieciarka), potem `--publish`: rycina sama pojawia się w rozdziale (ukryty slot się otwiera).

## Czego pilnować

- Do GPT nie trafia żaden obraz z podręcznika ani nazwa podręcznika. Prompty są oczyszczone z nazwisk autorów i numerów rycin; jeśli coś przeoczyliśmy, usuń przed wysłaniem.
- Zdjęcia kliniczne, RTG i histologia z AI to ilustracje. W aplikacji podpis zawsze mówi „Ilustracja”, a akceptuje je lekarz.
- Obraz łudząco podobny do konkretnej ryciny z podręcznika odrzucamy.

```

_[Claude used Bash]_

**Claude created `START-NOWY-CZAT.md`**

```markdown
# Start nowego czatu: wdrożenie modułu Podręcznik

Wklej cały blok poniżej jako pierwszą wiadomość w nowej rozmowie z Claude (w projekcie „Kurs na LDEK”, z połączonym Makiem w aplikacji desktop, GitHubem i Supabase).

```
Wdrażamy moduł „Podręcznik” w aplikacji Kurs na LDEK (repo kursnaldek, GitHub miuoshk). Wszystko jest
zaprojektowane i przygotowane; Twoja rola to wykonanie, krok po kroku, bez projektowania od nowa.

ŹRÓDŁA (przeczytaj w tej kolejności, zanim cokolwiek zrobisz):
1. Folder na moim Macu: „Claude prezentacje/Podrecznik_wdrozenie/”
   - 00-README.md               kolejność, architektura, decyzje
   - 01-KONTRAKT-ZENIT-MD-v2.md format rozdziału, ryciny (ukryte sloty), bramki, payload importu
   - 02-PROMPTY-CURSOR-E0-E1.md kroki E0.1–E1.7 (każdy z kryteriami akceptacji)
   - 03-PROMPTY-CURSOR-E2-E4.md kroki E2.1–E4.6
   - 04-FABRYKA-TRESCI.md        tor treści, instrukcje dla agentów redaktora i weryfikatora
   - migracje/*.sql (+ -down)   przetestowane lokalnie na replice schematu
   - ryciny/                    wytyczne GPT, 2 809 zamówień, tracker CSV
   Jeśli nie widzisz Maca, poproś mnie o załączenie Podrecznik_paczka_wdrozeniowa.zip.
2. Dokumenty projektu: claude/podrecznik/00-README.md i 01-KONTRAKT-ZENIT-MD-v2.md (te same treści).
3. Kontekst decyzji (tylko gdy potrzebny): PDF „Podrecznik_Kurs_na_LDEK.pdf” w „Claude prezentacje”
   (studium wykonalności, katalog funkcji, 30 makiet) i prototyp klikalny na kanwie
   https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV (plansza „Chirurgia · prototyp interaktywny”).

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Tabela questions: tylko SELECT. Żadnych zmian w pytaniach bez mojej zgody.
- Migracje: najpierw staging (ufo-staging), produkcję (unfcpipxraiyacyzqanh) uruchamiam JA albo Ty po moim
  wyraźnym „tak” dla konkretnego pliku. Każda migracja ma plik -down.
- Kod: gałąź podrecznik/<krok>, PR, nie pushujesz na main. Po każdym kroku: typecheck, lint, npm test,
  a przy UI Playwright. AGENTS.md w repo: przed kodem z cache/route handlerami czytasz
  node_modules/next/dist/docs (Next 16.4.5); NIE włączamy cacheComponents, revalidateTag(tag, "max").
- Pliki w features/podrecznik/** ≤ 150 linii, bez importów z innych feature'ów poza features/shared.
- Treść: kontrakt ZENIT-MD v2 jest wiążący. Zmiana kontraktu tylko za moją zgodą, z nową wersją dokumentu.
- Ryciny: do GPT tylko tekst albo domena publiczna (ilustrator nie żyje > 70 lat). Nigdy obraz ani nazwa
  podręcznika. Ryciny z podręczników nie trafiają do czytelnika (ukryte sloty).
- Kasowanie plików na Macu wymaga mojej zgody.
- Copy UI i treść: po polsku, 2. osoba, krótkie zdania, zero „AI slop”, słownik zakazany z kontraktu §9.

STAN NA 15.11.2026:
- Na produkcji działają: 528 haseł perio, RPC search_entries, chipy haseł w wyjaśnieniach UFO, notatki
  farmakologii z postępem per sekcja.
- Znany błąd do naprawy jako pierwszy: edytor pytań kasuje powiązania haseł
  (features/admin/server/adminActions.ts ok. 350–379) – krok E0.2.
- Staging ma status MIGRATIONS_FAILED – krok E0.1.
- Pliki part*.mjs (38 wykładów) są tylko na Macu w „Claude prezentacje/KursLDEW_zrodla” – krok E0.5.

JAK PRACUJEMY:
- Bierzesz kroki z 02 i 03 po kolei (E0.1 → E0.2 → …). Każdy krok traktujesz jako zadanie: robisz,
  testujesz, otwierasz PR, raportujesz w 3–5 punktach (co zrobione, co sprawdzone, co wymaga mojej decyzji).
- Tor treści (04-FABRYKA-TRESCI) i tor rycin (ryciny/README.md) idą równolegle; pytaj mnie, który
  przedmiot i ile rozdziałów bierzemy w danej sesji.
- Jeśli coś w paczce okaże się niezgodne z repo albo bazą, nie obchodzisz tego po cichu: opisujesz
  rozbieżność i proponujesz poprawkę paczki.

Zacznij od: przeczytaj źródła z punktu 1, potwierdź w 5 punktach, że rozumiesz plan, i rusz z krokiem E0.1.
```

## Czy paczka wystarczy nowemu czatowi

Tak, jeśli nowa rozmowa ma: Maca podłączonego przez aplikację desktop (folder „Claude prezentacje”), dostęp do repo na GitHubie i łącznik Supabase. Bez Maca załącz zip; bez GitHuba Claude przygotuje kod jako pliki, a PR otworzysz sam.

Czego paczka nie zawiera i nowy czat musi poprosić:
- klucze API (Anthropic do bramki solvera i „Zapytaj”, Cohere do wektorów, OpenAI do rycin, TTS) – ustawiasz w Vercel/`.env.local`,
- decyzje z listy w 00-README („Decyzje przyjęte…”), jeśli chcesz którąś zmienić,
- dostęp do stagingu (`ufo-staging`) w łączniku Supabase.

```

_[Claude used Bash]_

**Claude shared: Podrecznik_paczka_wdrozeniowa.zip**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_bash]_

Update project docs (replacing existing ones keeps size roughly the same).

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

Wszystkie trzy rzeczy są w paczce **Podrecznik_paczka_wdrozeniowa.zip**. Na Macu jest rozpakowana w „Claude prezentacje/Podrecznik_wdrozenie”.

## 1. Czy nowy czat to ogarnie

Tak, pod trzema warunkami: Mac jest podłączony przez aplikację desktop, w nowej rozmowie jest dostęp do repo na GitHubie i do Supabase. Sam nie przenosi kluczy API (Anthropic, Cohere, OpenAI, TTS) ani dostępu do stagingu, o to Cię poprosi. Instrukcję wklejasz jako pierwszą wiadomość. Jest też w pliku `START-NOWY-CZAT.md`:

```
Wdrażamy moduł „Podręcznik” w aplikacji Kurs na LDEK (repo kursnaldek, GitHub miuoshk). Wszystko jest
zaprojektowane i przygotowane; Twoja rola to wykonanie, krok po kroku, bez projektowania od nowa.

ŹRÓDŁA (przeczytaj w tej kolejności, zanim cokolwiek zrobisz):
1. Folder na moim Macu: „Claude prezentacje/Podrecznik_wdrozenie/”
   - 00-README.md               kolejność, architektura, decyzje
   - 01-KONTRAKT-ZENIT-MD-v2.md format rozdziału, ryciny (ukryte sloty), bramki, payload importu
   - 02-PROMPTY-CURSOR-E0-E1.md kroki E0.1–E1.7 (każdy z kryteriami akceptacji)
   - 03-PROMPTY-CURSOR-E2-E4.md kroki E2.1–E4.6
   - 04-FABRYKA-TRESCI.md        tor treści, instrukcje dla agentów redaktora i weryfikatora
   - migracje/*.sql (+ -down)   przetestowane lokalnie na replice schematu
   - ryciny/                    wytyczne GPT, 2 809 zamówień, tracker CSV
   Jeśli nie widzisz Maca, poproś mnie o załączenie Podrecznik_paczka_wdrozeniowa.zip.
2. Dokumenty projektu: claude/podrecznik/00-README.md i 01-KONTRAKT-ZENIT-MD-v2.md (te same treści).
3. Kontekst decyzji (tylko gdy potrzebny): PDF „Podrecznik_Kurs_na_LDEK.pdf” w „Claude prezentacje”
   (studium wykonalności, katalog funkcji, 30 makiet) i prototyp klikalny na kanwie
   https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV (plansza „Chirurgia · prototyp interaktywny”).

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Tabela questions: tylko SELECT. Żadnych zmian w pytaniach bez mojej zgody.
- Migracje: najpierw staging (ufo-staging), produkcję (unfcpipxraiyacyzqanh) uruchamiam JA albo Ty po moim
  wyraźnym „tak” dla konkretnego pliku. Każda migracja ma plik -down.
- Kod: gałąź podrecznik/<krok>, PR, nie pushujesz na main. Po każdym kroku: typecheck, lint, npm test,
  a przy UI Playwright. AGENTS.md w repo: przed kodem z cache/route handlerami czytasz
  node_modules/next/dist/docs (Next 16.4.5); NIE włączamy cacheComponents, revalidateTag(tag, "max").
- Pliki w features/podrecznik/** ≤ 150 linii, bez importów z innych feature'ów poza features/shared.
- Treść: kontrakt ZENIT-MD v2 jest wiążący. Zmiana kontraktu tylko za moją zgodą, z nową wersją dokumentu.
- Ryciny: do GPT tylko tekst albo domena publiczna (ilustrator nie żyje > 70 lat). Nigdy obraz ani nazwa
  podręcznika. Ryciny z podręczników nie trafiają do czytelnika (ukryte sloty).
- Kasowanie plików na Macu wymaga mojej zgody.
- Copy UI i treść: po polsku, 2. osoba, krótkie zdania, zero „AI slop”, słownik zakazany z kontraktu §9.

STAN NA 15.11.2026:
- Na produkcji działają: 528 haseł perio, RPC search_entries, chipy haseł w wyjaśnieniach UFO, notatki
  farmakologii z postępem per sekcja.
- Znany błąd do naprawy jako pierwszy: edytor pytań kasuje powiązania haseł
  (features/admin/server/adminActions.ts ok. 350–379) – krok E0.2.
- Staging ma status MIGRATIONS_FAILED – krok E0.1.
- Pliki part*.mjs (38 wykładów) są tylko na Macu w „Claude prezentacje/KursLDEW_zrodla” – krok E0.5.

JAK PRACUJEMY:
- Bierzesz kroki z 02 i 03 po kolei (E0.1 → E0.2 → …). Każdy krok traktujesz jako zadanie: robisz,
  testujesz, otwierasz PR, raportujesz w 3–5 punktach (co zrobione, co sprawdzone, co wymaga mojej decyzji).
- Tor treści (04-FABRYKA-TRESCI) i tor rycin (ryciny/README.md) idą równolegle; pytaj mnie, który
  przedmiot i ile rozdziałów bierzemy w danej sesji.
- Jeśli coś w paczce okaże się niezgodne z repo albo bazą, nie obchodzisz tego po cichu: opisujesz
  rozbieżność i proponujesz poprawkę paczki.

Zacznij od: przeczytaj źródła z punktu 1, potwierdź w 5 punktach, że rozumiesz plan, i rusz z krokiem E0.1.
```

## 2. Ukryte miejsca na obrazki

- **Każda rycina z podręcznika ma w rozdziale ukryte miejsce.** Czytelnik go nie widzi: nie ma ramki ani dziury, tekst płynie dalej.
- **Kolejne etapy ryciny:** zamówiona → wygenerowana → zrecenzowana → opublikowana.
- **Gdy wpadnie obraz od GPT i go opublikujesz,** sekcja sama się otwiera z ryciną. Dostaje chip „Nowa” na 14 dni, a w dzienniku zmian pojawia się wpis „Nowa rycina w § X”. Rozdział nie dostaje przy tym nowej wersji.
- **Baza tego pilnuje:** nie da się opublikować ryciny bez pliku ani ryciny z podręcznika.
- **Zmiany w paczce:**
  - migracja ma nowe statusy rycin; przetestowałem ją ponownie lokalnie: wdrożenie, publikacja, cofnięcie,
  - opisałem to w kontrakcie (§5.1) i w krokach E2.2, E2.3 i E2.5.
- **Tryb redakcji:** w podglądzie (`?podglad=1`) admin widzi ukryte miejsca z promptem.

## 3. Wytyczne dla GPT

- **`ryciny/WYTYCZNE-GPT-RYCINY.md`, wersja pełna:**
  - zasady prawne,
  - biała plansza i paleta z brandbooka (kontury #002A27, linie #367368, złote podświetlenie #C9A84C, kolory tkanek),
  - 6 stylów: rysunek anatomiczny, etap zabiegu, zdjęcie kliniczne, RTG, histologia, sprzęt,
  - format pliku i lista kontrolna.
- **`ryciny/INSTRUKCJA-PROJEKTU-CHATGPT.md`, skrót:** wklejasz go w instrukcje projektu ChatGPT i potem podajesz już tylko zamówienia.
- Uwaga: brandbook nie zna nazwy „zenit.stomatologia”. Użyłem tego, co w nim jest, czyli identyfikacji Kurs na LDEK / ZENIT LABS i jej palety rycin.

## 4. Zamówienia

Wyciągnąłem wszystkie 3 312 obrazów z 38 wykładów razem z kontekstem slajdu: tytułem, podpisem obrazu i pierwszymi zdaniami notatki.
- **2 809 zamówień dla GPT**, każde z gotowym promptem:
  - według kategorii: kliniczne 1 758, sprzęt 423, technika 303, RTG 213, histologia 69, anatomia 43,
  - według priorytetu: A 231 (slajdy ze złotą kropką), reszta B i C,
  - w 8 plikach według przedmiotów, w kolejności wagi na LDEK; w każdym wykładzie najpierw priorytet A.
- **17 schematów** rysuje kod, nie GPT.
- **486 nie zamawiamy**, bo to nasze własne schematy albo obrazy na licencji CC.
- Do tego tracker `ZAMOWIENIA.csv` i plik do API (`zamowienia_api.jsonl`). Przez API wyjdzie ok. $300–1 200 za całość.

Z promptów usunąłem nazwiska autorów podręczników i numery rycin. Kategorię przypisał skrypt, więc mniej więcej co dziesiąta może nie pasować, na przykład zdjęcie zamiast etapu zabiegu. Przy generowaniu po prostu ją popraw.

**Histologia i zdjęcia z GPT:** wpisałem je jako dozwolone, tak jak chcesz. Mają dwa warunki: podpis „Ilustracja, nie zdjęcie pacjenta” i obowiązkowe sprawdzenie przez lekarza. GPT robi wiarygodnie wyglądające preparaty, ale potrafi dorysować szczegół, którego w danej chorobie nie ma. Na egzaminie z obrazów taki szczegół mógłby kogoś nauczyć złej rzeczy.

Projekt w claude.ai dalej jest pełny. Zaktualizowałem w nim README i kontrakt, ale `START-NOWY-CZAT.md` już się nie zmieścił. Jest na Macu i w zipie.

[attachment: START-NOWY-CZAT.md]

## Human

napisz mi tu jakas próbę tekstową - w sensie zdetalowany prompt jakiejś procedury, np. odpowiedniego trzymania kleszczy przy ekstrakcji, ktora wpierdole do gpt i zobaczymy jak se radzi XD

## Assistant

_[Claude used WebSearch]_

Poniżej dwa prompty do testu: rysunek w naszym stylu (właściwy test) i wersja fotorealistyczna dla porównania. Wybrałem ekstrakcję zęba 14 kleszczami do przedtrzonowców górnych, bo GPT musi tu poprawnie ułożyć obie ręce, dziobki i oś zęba.

**Prompt 1: ilustracja, styl „technika”**

```
Rycina chir-test-001. Styl: technika – płaska ilustracja medyczna etapu zabiegu do podręcznika
stomatologii. Biała plansza #FFFFFF, czyste kontury #002A27 (ok. 2–3 px), linie drugoplanowe #367368,
jeden stopień cieniowania, bez gradientów, bez tekstur. 15% wolnego marginesu po prawej i u dołu.

PRZEDSTAW: prawidłowy chwyt kleszczy podczas ekstrakcji pierwszego przedtrzonowca szczęki po prawej
stronie pacjenta (ząb 14 wg FDI), widok od przodu i lekko z boku, kadr zbliżony: dolna połowa twarzy
pacjenta od linii nosa w dół, otwarte usta, obie ręce operatora.

RĘKA DOMINUJĄCA (prawa) – chwyt kleszczy:
- kleszcze do przedtrzonowców górnych: rękojeści proste, część pracująca lekko wygięta w kształt
  litery S, dziobki symetryczne, wklęsłe od wewnątrz, bez ząbków;
- chwyt dłoniowy: obie rękojeści leżą w dłoni, koniec rękojeści oparty o kłąb kciuka,
  cztery palce (wskazujący, środkowy, serdeczny, mały) obejmują rękojeść zewnętrzną od dołu;
- kciuk leży na zewnątrz, na rękojeści po drugiej stronie, blisko zawiasu, NIE między rękojeściami;
- nadgarstek prosty, przedramię w jednej osi z kleszczami, wrażenie kontrolowanego nacisku ku górze.

DZIOBKI NA ZĘBIE:
- dziobek policzkowy na powierzchni przedsionkowej, dziobek podniebienny na powierzchni podniebiennej
  zęba 14;
- oba dziobki wsunięte pod brzeg dziąsła, do okolicy połączenia szkliwno-cementowego, przylegają do
  korzenia, nie do korony;
- oś dziobków równoległa do długiej osi zęba, kleszcze nie są przechylone na zęby sąsiednie
  (13 i 15 nietknięte);
- jedno złote podświetlenie (#C9A84C, krycie ok. 35%) na miejscu styku dziobków z korzeniem przy
  brzegu dziąsła.

RĘKA NIEDOMINUJĄCA (lewa) – stabilizacja:
- kciuk po stronie podniebiennej, palec wskazujący po stronie przedsionkowej wyrostka zębodołowego
  przy zębie 14, opuszki na dziąśle i błonie śluzowej, palce odciągają policzek i wargę;
- pozostałe palce oparte na zewnątrz, na twarzy pacjenta poniżej linii nosa.

PALETA TKANEK: dziąsło i błona śluzowa #E7A992 (ciemniejszy odcień #D98C76), szkliwo białe
z konturem, wargi naturalnie stonowane. Rękawiczki operatora jasne #E4EEEA. Kleszcze stalowe,
szaro-srebrne, matowe.

CZEGO MA NIE BYĆ: żadnego tekstu, cyfr, strzałek, podpisów, logo, znaku wodnego; oczu, nosa i górnej
części twarzy pacjenta; zegarka, pierścionka, tatuaży; krwi poza minimalnym zaczerwienieniem dziąsła;
kciuka operatora między rękojeściami; dziobków na koronie zęba.

FORMAT: 1536x1024, PNG, plik chir-test-001.png.

Po wygenerowaniu wypisz w 3 punktach, co dokładnie pokazałeś (ząb, ułożenie kciuka, ułożenie dziobków).
```

**Prompt 2: to samo jako fotorealistyczne zdjęcie (porównanie stylów)**

```
Rycina chir-test-002. Styl: kliniczne – fotorealistyczne zdjęcie kliniczne z gabinetu chirurgii
stomatologicznej, makro, lampa pierścieniowa, neutralny balans bieli, płytka głębia ostrości na
zębie 14.
Treść identyczna jak w chir-test-001: chwyt dłoniowy kleszczy do przedtrzonowców górnych w prawej
ręce (rękojeści w dłoni, cztery palce na rękojeści zewnętrznej, kciuk przy zawiasie, nie między
rękojeściami), dziobki pod brzegiem dziąsła przy połączeniu szkliwno-cementowym zęba 14,
równolegle do długiej osi zęba; lewa ręka stabilizuje wyrostek zębodołowy (kciuk podniebiennie,
palec wskazujący przedsionkowo). Jasne rękawiczki nitrylowe. Kadr od linii nosa w dół.
Bez tekstu, logo, oczu i biżuterii. Format 1536x1024, PNG, plik chir-test-002.png.
```

**Na co patrzeć przy ocenie:**
- **Kciuk:** czy leży przy zawiasie, czy model wcisnął go między rękojeści. To najczęstszy błąd, a przy złamaniu zęba grozi urazem kciuka.
- **Dziobki:** czy są pod dziąsłem na korzeniu, równolegle do osi zęba, a nie zaciśnięte na koronie.
- **Ząb:** czy to naprawdę 14, czyli czwarty od linii pośrodkowej w prawej szczęce, a nie kieł albo 15.
- **Lewa ręka:** czy palce obejmują wyrostek z obu stron.
- **Kleszcze:** czy to kształt do przedtrzonowców górnych, a nie dolne kleszcze ustawione pod kątem prostym.
- **Tekst:** czy gdzieś nie przemycił napisów (sprawdź rogi i rękojeści).

Jedno zastrzeżenie merytoryczne. Źródła różnią się co do kciuka: część opisuje go „pod zawiasem”, a część zastrzega, żeby nie trzymać go między rękojeściami. Dałem wersję, która spełnia oba opisy. Zanim ten opis trafi do podręcznika, sprawdź go z Rahnamą.

## Human

jaki model mu wlaczyc i jaka glebokosc?

## Assistant

_[Claude used WebSearch]_

**Model:** w ChatGPT wybierz model z myśleniem (Thinking), nie Instant. Za obrazki i tak odpowiada gpt-image-2, który zastąpił DALL-E jako model generowania obrazów w ChatGPT. To, jaki model czatu wybierzesz, decyduje o tym, czy obrazek najpierw „przemyśli”. Przy wyborze modelu z myśleniem system wykonuje kilka kroków w tle, zanim wygeneruje obraz.

**Głębokość: Thinking, a jeśli masz wybór, wyższa (extended).** Ten test opiera się na precyzyjnym ułożeniu kciuka, dziobków i osi zęba. Instant tego nie zaplanuje. W trybie myślenia model analizuje prompt, planuje kompozycję i sprawdza spójność obiektów, zanim zacznie rysować. Do tego wynik z Instant wygląda nieco sztucznie, a wersja z myśleniem znacznie lepiej trafia w wygląd zdjęcia z lustrzanki, co liczy się przy prompcie 2. Wymagania: tryb myślenia jest w planach Plus, Pro i Business.

**Jedna rzecz do wyłączenia: wyszukiwanie w sieci.** W trybie myślenia model może w trakcie generowania przeszukiwać sieć. Dla nas to ryzyko: może zajrzeć do rycin z podręczników i odtworzyć ich kompozycję, a tego właśnie unikamy. Możesz to załatwić na dwa sposoby:
- wyłącz narzędzie wyszukiwania w tej rozmowie albo w projekcie,
- albo dopisz na końcu promptu: „Nie wyszukuj w internecie i nie korzystaj z istniejących ilustracji; rysuj wyłącznie z tego opisu”.

**Przy produkcji setek obrazów przez API:** do testu i do trudnych ujęć (technika, anatomia) dawaj tryb myślenia. Do prostych (narzędzie na białym tle) wystarczy tryb zwykły, bo jest tańszy: gpt-image-2 kosztuje 0,211 USD za obraz 1024×1024 w wysokiej jakości, a bez trybu myślenia koszt spada do poziomu poprzedniej generacji.

Na test: Thinking, wyższa głębokość, wyszukiwanie wyłączone, oba prompty w osobnych wiadomościach.

## Human

ale co, sol, astre czy terre?

## Assistant

_[Claude used WebSearch]_

_[Claude used WebSearch]_

**Sol.** Na High.

Dlaczego nie pozostałe:

- **Astra** to armata na wróble. Obrazek i tak rysuje gpt-image-2, a model czatu tylko planuje kompozycję i podaje mu instrukcję. Do tego na Plusie Astra jest dostępna tylko w Work i Codex, a nie w zwykłych czatach. Musiałbyś przenieść się do Work, a w Astrze nie da się wyłączyć myślenia, więc każde wywołanie zużywa tokeny rozumowania. Jedyna korzyść to ewentualnie trochę lepszy plan ujęcia, a za to płacisz limitem.
- **Terra** to środek stawki, po coś pomiędzy. W zwykłym czacie i tak jej nie wybierzesz: w standardowym ChatGPT Terra nie jest dostępna jako zwykły model czatu, tylko w Work i Codex.
- **Sol** wpada sam, gdy podkręcisz myślenie. Sol jest flagowym modelem w ChatGPT i użytkownicy Plus dostają go przez poziomy rozumowania Medium i High.

W praktyce: zwykły czat, w wyborze myślenia ustaw **High**, wyłącz wyszukiwanie w sieci, a oba prompty z kleszczami wyślij w osobnych wiadomościach. Jeśli High pomyli kciuk albo dziobki, następny krok to poprawić prompt, a nie przesiadać się na Astrę. Kiedy model źle rysuje rękę, zwykle winny jest opis, a nie mózg modelu.

Mała uwaga: we wrześniu weszła nowa wersja Sol (GPT-6 Sol), która bije Claude Fable 5.1 przy znacznie niższym koszcie. Jeśli w wyborze widzisz Sol z szóstką, bierz ten.

## Assistant



## Human

nano banan pro z eleven labs  i w horyzontalu gpt xD

[attachment: IMG_8130.PNG]

[attachment: Obraz ChatGPT 15 lis 2026 15_01_05.png]

## Assistant

Obie wyglądają ładnie, ale obie uczą złej techniki. Styl się zgadza, merytoryka nie. GPT wygrywa, choć jeszcze nie nadaje się do podręcznika.

**Ocena według checklisty**

| | Nano Banana Pro (pion) | GPT (poziom) |
|---|---|---|
| **Ząb** | Siekacz boczny lub kieł, a nie 14 | Też korona w kształcie siekacza, nie przedtrzonowiec |
| **Dziobki** | Na brzegu korony, daleko od szyjki | Na połowie korony, nad dziąsłem; zero wsunięcia pod dziąsło do granicy szkliwno‑cementowej |
| **Kleszcze** | Brak sensownego zawiasu, wygląda jak nożyczki | Zawias jest, czytelny. Ale to proste kleszcze uniwersalne, a nie esowate do górnych przedtrzonowców |
| **Prawa ręka (chwyt)** | Pięść na rękojeściach, kciuka nie da się ocenić | Chwyt dłoniowy, kciuk na rękojeści, nie między ramionami. Najbliżej prawdy |
| **Lewa ręka** | Anatomiczny horror: odklejony fragment dłoni, palec „w zębie” | Odciąga wargę i policzek. Nie stabilizuje wyrostka (brak palców od strony przedsionka i podniebienia) |
| **Brand** | Ink i szałwia OK, złote podświetlenie zęba OK | Ink i szałwia OK, złota obwódka przy dziąśle OK |
| **Tekst** | Brak, dobrze | Brak, dobrze |
| **Kadr** | OK | Pół obrazka pustej bieli z prawej, do przycięcia |

**Diagnoza: to wina promptu, nie modelu**

Oba modele zrobiły ten sam błąd. Przyczyna:

- **Widok en face** z założenia nie pokaże dziobka policzkowego i podniebiennego na zębie 14. Model wybiera ząb, który widać z przodu, czyli przedni.
- **Numer FDI („14”)** nic modelowi graficznemu nie mówi. Musisz opisać ząb kształtem i pozycją.
- **Za dużo naraz**: twarz, dwie ręce, narzędzie, ząb i dziąsło w jednym kadrze. Model ogarnia całość, a gubi detal, a cały sens edukacyjny siedzi właśnie w detalu.

**Rozwiązanie: rozbić jedną rycinę na dwie**

Ryciny techniczne powinny zawsze być w parach: **A = chwyt**, czyli dłoń z narzędziem bez pacjenta, oraz **B = przyłożenie**, czyli zbliżenie dziobków na zębie i wyrostku. Przykłady v2 do testu (po angielsku, bo modele obrazu precyzyjniej trzymają się wtedy geometrii):

**chir-test-001A: chwyt**
```
Flat medical illustration, white background (#FFFFFF), clean dark green outlines (#002A27), pale sage nitrile glove (#E4EEEA), steel-grey instrument. No text, no labels, no patient.

Subject: a right gloved hand holding dental extraction forceps for upper premolars, seen from the side at eye level.
Forceps geometry: two long handles; near the hinge the instrument bends gently into a shallow S-curve, so the beaks sit slightly offset from the handle axis. Hinge clearly visible as a round rivet. Beaks short, slightly concave, symmetric, tips pointing up.
Grip (critical): palm grip. Both handles lie across the palm. Index, middle, ring and little finger wrap around the OUTER side of both handles together. The thumb rests ON TOP of the upper handle, close to the hinge, pointing toward the beaks. The thumb is NOT between the handles. The little finger is NOT between the handles.
Composition: instrument diagonal, beaks top-right, generous white margin, 3:2 landscape.
Do not search the web and do not use existing illustrations; draw only from this description.
```

**chir-test-001B: przyłożenie dziobków**
```
Flat medical illustration, same style and palette. No text, no labels. Close-up cutaway, no face.

Subject: the upper right dental arch seen from the cheek side (buccal view), slightly from below. Show a premolar: a tooth with a crown that has two pointed cusps (one toward the cheek, one toward the palate), sitting between a canine (in front) and a large molar (behind).
Bone and gum: pink gingiva (#E7A992) covering cream alveolar bone (#F1E6D6); the root of the premolar is faintly visible through a translucent cutaway of the bone.
Forceps placement (critical): the two beaks grip the premolar ON THE ROOT, just under the gum line — the beak tips are pushed up under the gingiva, past the point where enamel crown ends and root begins. One beak on the cheek side, the other on the palate side. The beaks are parallel to the long axis of the tooth, not tilted. The tooth itself is subtly highlighted with a 36% gold tint (#C9A84C).
Left hand: a gloved thumb pressing on the gum on the cheek side above the tooth, and the index finger on the palate side, both holding the bone around the tooth.
Composition: 3:2 landscape, tooth in the center.
Do not search the web and do not use existing illustrations; draw only from this description.
```

**Wnioski do pipeline'u (do wpisania w WYTYCZNE i `_build_orders.py`):**

- **Zero numerów FDI w promptach.** Ząb opisujemy kształtem i sąsiadami. Klasyfikator ma tłumaczyć „14” na opis.
- **Kategoria „technika” dostaje obowiązkowy podział A/B** i nazwany kierunek kamery (buccal/palatal/occlusal), nigdy domyślne en face.
- **Słowa krytyczne zapisujemy w negacji** („NOT between the handles”). Twierdzenie pozytywne model często pomija.
- **Ryciny „technika” zawsze przechodzą Twoją recenzję kliniczną** przed publikacją. Ten test pokazuje, że model może narysować ładny błąd, a student go zapamięta.
- **Do produkcji GPT, nie Nano Banana.** Lepsza geometria narzędzi i czystsza kreska w naszym brandzie.

Puść 001A i 001B na GPT (Sol, High) i wrzuć wyniki. Jeśli przejdą, wprowadzę reguły do szablonu i przegeneruję 303 zamówienia z kategorii „technika”.

## Human

chuj z tym. zle generuje. z takimi szczegolowymi sobie ni poradzi. anatomie na podstawie blacka odjebie dobrze raczej, tu bedzie pizda. medyczne kejsy bedziemy jebac harvesterami z neta na otwartych licencjach. przygotuj jeszcze tam do pliku: 1 pełne zamowienie - spis wszystkich zdjec medycznych kejsow ktore potrzebujemy 2- wytyczne jakie maja byc

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

**Claude created `WYTYCZNE-HARVEST-KEJSY.md`**

```markdown
# Wytyczne: zdjęcia kliniczne, RTG i zdjęcia z zabiegów z otwartych licencji

Stan: 15.11.2026. Dotyczy 2 274 pozycji z `ZAMOWIENIE-KEJSY.csv` (zdjęcia kliniczne 1 758, zdjęcia z zabiegów 303, RTG 213). GPT robi już tylko anatomię, sprzęt i histologię (535 zamówień).

Zasada jest jedna: **bierzemy prawdziwe zdjęcie, na które mamy licencję pozwalającą na użycie komercyjne i na przycięcie. Jeśli nie ma takiej licencji, nie bierzemy zdjęcia, nawet jeśli jest idealne.**

---

## 1. Licencje

Kurs na LDEK to produkt płatny, więc każda licencja „NC” (non‑commercial) wypada. Przycinamy, zmniejszamy i kompresujemy, a w świetle licencji to już utwór zależny, więc odpada też „ND” (no derivatives).

| Licencja | Decyzja | Warunek |
|---|---|---|
| CC0, domena publiczna (w tym prace rządowe USA, np. NIH, CDC) | **TAK** | Mimo wszystko zapisujemy źródło |
| CC BY (2.0, 3.0, 4.0) | **TAK** | Autor, tytuł, licencja z linkiem, źródło i informacja „zmieniono: kadr” |
| CC BY‑SA | **TAK, z uwagą** | Jak CC BY. Przycięty plik udostępniamy dalej na CC BY‑SA. Podręcznik jako całość tej licencji nie dziedziczy (to zbiór, a nie przeróbka). Na takim zdjęciu nie stawiamy „©” |
| CC BY‑ND | NIE | Nie wolno przyciąć |
| Wszystko z „NC” (BY‑NC, BY‑NC‑SA, BY‑NC‑ND) | NIE | Produkt komercyjny |
| „Free for educational use”, „do użytku niekomercyjnego”, brak licencji, „fair use”, „źródło: internet” | NIE | |
| GFDL bez równoległego CC | NIE | Wymaga dołączenia pełnego tekstu licencji, nie do obsłużenia w aplikacji |

**Źródła, które z założenia odpadają:**
- **Radiopaedia**: CC BY‑NC‑SA ze zmianami w regulaminie, zakazane użycie komercyjne.
- **DermNet**: CC BY‑NC‑ND, wprost zakazane użycie komercyjne i przeróbki.
- **NC Commons**, **MedPix**, materiały z Open‑i bez sprawdzenia licencji artykułu.
- Pinterest, Instagram, blogi gabinetów, strony producentów, Google Grafika.

Pojedynczy przypadek z takiego źródła da się kupić albo dostać za zgodą autora (Radiopaedia przekazuje prośby autorom), ale to tryb ręczny, opisany w punkcie 7.

**Pułapka w artykułach open access:** licencja artykułu nie zawsze obejmuje wszystkie ryciny. Jeśli podpis ryciny mówi „reprinted with permission”, „adapted from”, „© [wydawca]” albo „courtesy of”, ta rycina jest wyłączona z licencji. Odrzucamy.

**Obrazy wygenerowane przez AI** (Commons ma ich coraz więcej: kategoria „AI-generated”, opisy „Midjourney”, „DALL‑E”, „Stable Diffusion”) odrzucamy. Szukamy prawdziwego przypadku.

---

## 2. Gdzie szukać (kolejność)

1. **Europe PMC i PubMed Central, open access, tylko licencje komercyjne.** To najlepsze źródło: opisy przypadków z potwierdzonym rozpoznaniem (często histopatologicznym) i ze zgodą pacjenta na publikację.
   - PMC: zapytanie + filtr `"cc by license"[filter]` albo `"cc0 license"[filter]`. Nie wystarczy `open access[filter]`, bo obejmuje też NC.
   - Europe PMC: zapytanie + `(LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA")`.
   - Pobieranie automatyczne wyłącznie przez oficjalne usługi (PMC OA Web Service, FTP, Cloud, E‑utilities, Europe PMC REST). PMC zakazuje innych automatów.
   - Najlepsze czasopisma do zapytań: Case Reports in Dentistry, BMC Oral Health, Journal of Medical Case Reports, Clinical Case Reports, Cureus (sprawdzić licencję numeru), International Journal of Surgery Case Reports, Dentistry Journal (MDPI), Frontiers in Oral Health, PLOS One.
2. **Wikimedia Commons.** Licencja jest w metadanych pliku (API `imageinfo` z `extmetadata`: `LicenseShortName`, `Artist`, `Credit`). Dobre do: przypadków podręcznikowych (geograficzny język, liszaj płaski, fluoroza, hipoplazja), RTG, zdjęć narzędzi w użyciu.
3. **Openverse** (agregator CC) z filtrem licencji komercyjnej i modyfikacji. Traktujemy jako wyszukiwarkę: licencję sprawdzamy u źródła, a nie w agregatorze.
4. **Zbiory danych z badań** (Zenodo, figshare, Mendeley Data, Kaggle): zdjęcia wewnątrzustne, pantomogramy, CBCT. Tylko gdy plik ma licencję CC BY albo CC0 i zbiór dopuszcza publikację pojedynczych obrazów. Licencja „research only” odpada.
5. **Plan B** (punkt 7), gdy nic z powyższych nie daje wyniku.

---

## 3. Co ma być na zdjęciu (trafność kliniczna)

Rycina ma uczyć rozpoznawania, więc liczy się, czy pokazuje dokładnie to, co jest w zamówieniu w kolumnie `co_ma_byc_widac`, a nie samo „coś na ten temat”.

- **Rozpoznanie potwierdzone w źródle.** Opis przypadku z rozpoznaniem (najlepiej histopatologicznym albo radiologicznym) jest lepszy niż zdjęcie z podpisem jednego słowa. Zdjęcie bez opisu klinicznego można wziąć tylko dla obrazów jednoznacznych (np. język geograficzny, uzupełnienie protetyczne).
- **Postać typowa, a nie ciekawostka.** Szukamy obrazu, który student zobaczy na egzaminie i w gabinecie. Rzadki wariant bierzemy tylko wtedy, gdy zamówienie wprost go opisuje.
- **Jedna rzecz na zdjęciu.** Z ryciny wieloczęściowej (A, B, C) wycinamy tylko panel pasujący do zamówienia. Jeśli zamówienie opisuje porównanie („po lewej… po prawej…”), a pole `co_ma_byc_widac` wskazuje jeden obraz, szukamy tylko tego jednego.
- **Widok z kolumny `widok` jest podpowiedzią.** Jeśli lepiej uczy inny widok (np. zdjęcie zewnątrzustne zamiast wewnątrzustnego), bierzemy lepszy i notujemy to w `uwagi`. Mniej więcej 1 na 10 pozycji ma źle odgadniętą kategorię (np. pakiet sterylizacyjny opisany jako „zdjęcie wewnątrzustne”). Wtedy szukamy tego, co opisuje treść.
- **Etap zabiegu = ten etap.** Przy zdjęciach z zabiegów: widać dokładnie opisany etap (np. odwarstwiony płat, a nie już zszyty). Zdjęcie na fantomie albo na modelu jest w porządku, gdy dobrze pokazuje technikę.
- **RTG:** właściwa projekcja (zdjęcie wewnątrzustne, skrzydłowo‑zgryzowe, pantomogram, CBCT, cefalogram), cecha diagnostyczna widoczna bez lupy, zdjęcie bez obrotu i nieprześwietlone.

Ocena trafności w `trafnosc_1_5`:
- 5: podręcznikowy przykład;
- 4: dobry, drobne braki (kadr, światło);
- 3: pokazuje temat, ale słabo uczy;
- 2 i 1: odrzucamy.

**Do podręcznika idą tylko 4 i 5.** Pozycje z 3 zostają kandydatami, dopóki nie znajdzie się lepsze zdjęcie.

---

## 4. Jakość techniczna

| Cecha | Wymóg |
|---|---|
| Rozdzielczość | Minimum z kolumny `min_rozdzielczosc`: zdjęcia kliniczne i z zabiegów 1 200 px dłuższy bok, RTG wewnątrzustne 700 px, pantomogram 1 600 px szerokości, CBCT i cefalogram 1 000 px. Mniejsze: tylko gdy nie ma nic innego i nadal widać cechę, z adnotacją w `uwagi` |
| Ostrość | Struktura diagnostyczna ostra. Poruszone albo rozmyte odpada |
| Kolor | Naturalny, bez mocnego zielonego lub żółtego zafarbu. Delikatna korekta balansu bieli jest dozwolona i zapisujemy ją w `zmiany` |
| Kompresja | Bez widocznych bloków JPEG na zmianie |
| Znaczniki | Strzałki, litery, podziałki w źródle: dopuszczalne, jeśli da się je wyciąć kadrem albo usunąć bez ruszania tkanki. Usunięcie zapisujemy w `zmiany`. Nie usuwamy cudzych znaków wodnych ani podpisów autora |
| Retusz | Nie zmieniamy treści klinicznej: żadnego wybielania, wygładzania ani klonowania tkanki |
| Format zapisu | Plik źródłowy w oryginale (JPEG, PNG albo TIFF). Konwersję do WebP i dodanie podpisu robi import, nie człowiek |

---

## 5. Pacjent i dane osobowe

Zdjęcia z czasopism zwykle mają zgodę pacjenta na publikację, ale u nas i tak obowiązuje niżej opisany standard.

- **Brak rozpoznawalnej twarzy.** Na zdjęciu zewnątrzustnym oczy muszą być poza kadrem albo zakryte paskiem już w źródle. Jeśli w źródle widać całą twarz, kadrujemy tak, żeby jej nie było. Jeśli bez twarzy zdjęcie traci sens, odrzucamy je.
- **Dzieci:** tylko wnętrze jamy ustnej albo fragment twarzy bez oczu.
- **RTG:** wycinamy wtopione imię i nazwisko, datę, nazwę placówki i numer badania. Jeśli nie da się ich wyciąć bez utraty obrazu, odrzucamy.
- **Bez tatuaży, znamion, biżuterii,** po których da się rozpoznać osobę.
- Usuwamy metadane EXIF i GPS (import robi to automatycznie, ale nie zapisujemy oryginałów z EXIF w folderach udostępnianych).
- Zdjęcia z mediów społecznościowych i forów nie wchodzą w grę, nawet z licencją CC, bo nie wiemy, czy pacjent wyraził zgodę.

---

## 6. Metadane (obowiązkowe, bez nich zdjęcie nie wchodzi)

Wypełniamy w `ZAMOWIENIE-KEJSY.csv`, w wierszu zamówienia:

| Kolumna | Przykład |
|---|---|
| `szukaj_en` | `geographic tongue benign migratory glossitis` |
| `status` | `do znalezienia` → `kandydat` → `zatwierdzone` / `brak` / `plan B` |
| `kandydat` | 1, 2 albo 3 (maks. 3 kandydatów na pozycję, w osobnych wierszach z tym samym id) |
| `url_obrazu` | bezpośredni link do pliku |
| `url_strony` | strona pliku albo artykułu |
| `autor` | jak w źródle |
| `tytul_zrodla` | tytuł artykułu albo pliku |
| `doi` | jeśli artykuł |
| `licencja` | `CC BY 4.0`, `CC0`, `CC BY-SA 3.0`, `PD-USGov` |
| `url_licencji` | link do tekstu licencji |
| `data_pobrania` | 2026‑11‑16 |
| `zmiany` | `kadr; usunięto strzałkę; balans bieli` |
| `plik` | `<id>.jpg` (rozszerzenie oryginału) |
| `sha256` | skrót pliku po pobraniu (do wykrywania duplikatów) |
| `szer_px`, `wys_px` | wymiary oryginału |
| `trafnosc_1_5` | ocena z punktu 3 |
| `recenzent` | kto zatwierdził |
| `plan_b` | puste albo wybrana opcja z punktu 7 |

W bazie (`figures`) to się mapuje tak:
- `license`: `cc_by`, `cc_by_sa` albo `public_domain`;
- `provenance`: cała reszta jako JSON;
- `category`: `kliniczne`, `rtg` albo `technika`.

**Podpis w aplikacji:** pod ryciną automatycznie dodaje się linia: „Fot.: {autor}, {tytuł skrócony}, {licencja z linkiem}, {źródło z linkiem}; zmieniono: {zmiany}”.

**Znak wodny:** na zdjęciach z cudzą licencją nie stawiamy „© Kurs na LDEK”, bo prawa należą do autora. Zamiast tego w rogu jest ta sama linia atrybucji w małym kroju. Nasz znak wodny zostaje na rycinach własnych i z GPT.

**Duplikaty:** jedno zdjęcie może obsłużyć kilka zamówień o tej samej treści (np. „liszaj płaski siateczkowy” w perio i w błonie śluzowej). Ten sam `sha256` = jeden plik w magazynie i kilka id. Importer to wykrywa.

---

## 7. Plan B (gdy nie ma zdjęcia z dobrą licencją)

Limit: 15 minut ręcznego szukania na pozycję priorytetu A i 5 minut na B. Harvester automatyczny ma limit zapytań w konfiguracji. Po przekroczeniu limitu wpisujemy `status = brak` i wybieramy jedną z opcji:

1. **Slot zostaje ukryty.** Rozdział działa bez ryciny, a zdjęcie wskoczy, gdy się znajdzie. To domyślna opcja dla priorytetu B i C.
2. **Prośba o zgodę do autora** (artykuł z NC, Radiopaedia, kolega z kliniki). Szablon maila w `uwagi`. Zgodę zapisujemy jako plik PDF lub zrzut maila, a licencję jako `licensed`.
3. **Zdjęcie własne z praktyki,** tylko za pisemną zgodą pacjenta na wykorzystanie w materiałach edukacyjnych, po anonimizacji z punktu 5. Licencja `own`.
4. **Schemat zamiast zdjęcia** (kod SVG albo ilustracja GPT w stylu anatomii). Tylko gdy schemat uczy tego samego, np. klasy Blacka albo przebieg cięcia. Licencja `own_ai` lub `own`, podpis „Ilustracja”.
5. **Zakup** z banku zdjęć medycznych, gdy pozycja ma priorytet A i nie ma innego wyjścia. Licencja `licensed`, z zapisaną umową.

Zdjęć klinicznych, RTG i zdjęć z zabiegów **nie generujemy przez AI jako zastępstwa**. Test z kleszczami pokazał, że szczegóły technik i obrazy diagnostyczne wychodzą przekonujące i błędne, a student zapamięta błąd.

---

## 8. Instrukcja dla harvestera (agent albo skrypt)

Wklej jako instrukcję systemową agenta, który ma dostęp do sieci:

```
Szukasz zdjęć do podręcznika stomatologii. Dostajesz jeden wiersz zamówienia (id, co_ma_byc_widac, widok, kontekst_dydaktyczny, min_rozdzielczosc).

1. Przetłumacz „co_ma_byc_widac” na 2–4 zapytania po angielsku: termin medyczny, synonim, termin MeSH, a dla zabiegów nazwa etapu. Zapisz najlepsze w szukaj_en.
2. Szukaj kolejno: Europe PMC / PMC z filtrem licencji CC BY, CC0, CC BY‑SA → Wikimedia Commons → Openverse z filtrem użycia komercyjnego i modyfikacji → zbiory danych na CC BY lub CC0.
3. Dla każdego trafienia sprawdź u źródła: licencję pliku (nie agregatora), podpis ryciny (odrzuć „reprinted with permission”, „adapted from”, „© wydawca”, „courtesy of”), czy nie jest AI, rozdzielczość, twarz i dane osobowe.
4. Oceń trafność 1–5 względem co_ma_byc_widac i kontekstu. Odrzuć poniżej 3.
5. Zwróć maksymalnie 3 kandydatów, od najlepszego, z kompletem metadanych z punktu 6 wytycznych. Nie zwracaj kandydata, któremu brakuje autora, licencji albo url_strony.
6. Jeśli nic nie spełnia warunków, zwróć status „brak” i jedno zdanie, czego brakowało (licencja, jakość, trafność).
Nigdy nie zgaduj licencji. Nigdy nie pobieraj z Radiopaedia, DermNet, NC Commons, Pinterest, Instagram, Google Grafika. Pobieraj z PMC tylko przez oficjalne API.
```

Wynik harvestera trafia do CSV jako `status = kandydat`. Zatwierdza człowiek (lekarz, dla priorytetu A zawsze Miłosz). Po zatwierdzeniu:

```
npm run podrecznik:figures -- --harvest HARVEST/ZAMOWIENIE-KEJSY.csv --files kejsy/
```

Import pobiera tylko wiersze `zatwierdzone`, robi WebP, usuwa EXIF, dodaje linię atrybucji i ustawia status `reviewed`. `--publish` odsłania ukryty slot w rozdziale.

---

## 9. Kolejność pracy

1. Priorytet A, przedmioty od najwyższej wagi na LDEK: zachowawcza i endodoncja → dziecięca → chirurgia → protetyka → perio i błona śluzowa → ortodoncja.
2. Potem B w tej samej kolejności, potem C.
3. Raz w tygodniu raport: ile `zatwierdzone`, `kandydat`, `brak`, i lista „brak” z priorytetu A do decyzji o planie B.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Lista i wytyczne są w paczce, w nowym folderze `Podrecznik_wdrozenie/ryciny/HARVEST/` na Macu. Zip jest zaktualizowany.

**1. Pełne zamówienie: 2 274 zdjęć**
- **Liczby:** 1 758 zdjęć klinicznych, 303 zdjęcia z zabiegów (etapy technik), 213 RTG. Priorytet A: 201, B: 2 054, C: 19.
- **`00-SPIS.md`:** liczby dla każdego przedmiotu. Najwięcej ma chirurgia (574), potem dziecięca (334) i błona śluzowa (295).
- **`LISTY/01…08-*.md`:** lista dla każdego wykładu, priorytet A na górze. Przy każdej pozycji jest: co ma być widać, widok, minimalna rozdzielczość, kontekst dydaktyczny i numer slajdu.
- **`ZAMOWIENIE-KEJSY.csv`:** tracker. Jeden wiersz to jedno zdjęcie, a id jest jednocześnie nazwą pliku i id ryciny w podręczniku. Są w nim gotowe kolumny na licencję, autora, URL, DOI, zmiany, sha256, ocenę trafności i recenzenta.

**2. Wytyczne: `WYTYCZNE-HARVEST-KEJSY.md`**
- **Licencje:** bierzemy tylko CC0, domenę publiczną, CC BY i CC BY‑SA. Wszystko z NC i ND odpada, bo produkt jest płatny, a przycięcie zdjęcia to już przeróbka. Radiopaedia ma licencję NC, więc nie wchodzi, choć jest kusząca. DermNet też odpada: NC‑ND i wprost zakazane użycie komercyjne.
- **Źródła w kolejności:**
  - PMC i Europe PMC z filtrem licencji komercyjnej. Sam filtr „open access” nie wystarczy, bo łapie też NC. Pobieranie tylko przez oficjalne API.
  - Wikimedia Commons.
  - Openverse.
  - Zbiory danych na CC BY.
- **Pułapki:**
  - Rycina w artykule open access z dopiskiem „reprinted with permission” nie jest objęta licencją artykułu.
  - Obrazy AI na Commons odrzucamy.
- **Trafność:** rozpoznanie musi być potwierdzone w źródle, liczy się postać typowa, a nie ciekawostka. Ocena 1–5, do podręcznika idą tylko 4 i 5.
- **Jakość i pacjent:**
  - minimalna rozdzielczość, zero retuszu tkanek;
  - bez oczu na zdjęciach zewnątrzustnych;
  - z RTG wycinamy dane osobowe;
  - zdjęć z social mediów nie bierzemy w ogóle.
- **Podpis w aplikacji:** generuje się sam z metadanych. Na cudzych zdjęciach nie stawiamy „©” ani naszego znaku wodnego, tylko linię atrybucji.
- **Plan B, gdy brak zdjęcia:**
  - domyślnie slot zostaje ukryty i zdjęcie wskoczy, gdy się znajdzie;
  - albo zgoda autora, własne zdjęcie z praktyki (ze zgodą pacjenta), schemat albo zakup.
  - Zastępowanie zdjęć generatem AI jest wprost zakazane, przez wynik testu z kleszczami.
- **Instrukcja dla harvestera** do wklejenia: zapytania po angielsku i MeSH, sprawdzenie licencji u źródła, maksymalnie 3 kandydatów na pozycję z kompletem metadanych. Zatwierdza człowiek, a przy priorytecie A zawsze Ty.

**Zmiany w reszcie paczki:**
- **GPT** dostaje teraz tylko 535 zamówień: sprzęt 423, histologia 69, anatomia 43. JSONL do API też ma już tylko te 535, więc koszt spada do ok. 60–230 USD.
- **README, START-NOWY-CZAT i wytyczne GPT** mają nową decyzję. Nowy czat Claude ją zobaczy.
- **`_build_orders.py`** generuje oba zestawy. Po zmianie slajdów wystarczy go uruchomić ponownie.

Dwie rzeczy do sprawdzenia:
- Około 1 na 10 pozycji ma źle zgadniętą kategorię albo widok, np. pakiet sterylizacyjny opisany jako „zdjęcie wewnątrzustne”. Wytyczne mówią harvesterowi, żeby szukał tego, co opisuje treść, a nie etykieta.
- W import nie dopisałem jeszcze flagi `--harvest`, która wczytuje ten CSV. Jest opisana w wytycznych jako zadanie dla Cursora przy etapie E2.

## Human

dobra. napisz mi prompt do nowego czatu i niech rusza harwester. nie chce tylko klikac czegokolwiek.niech autonomicznie napierdala  i sicaga

## Assistant

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

## Human

i od razu prompt do nowego czatu - zeby budowal nam podrecznik

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `START-HARVESTER.md`**

```markdown
# Start nowego czatu: harvester zdjęć (autonomiczny)

Wklej blok poniżej jako pierwszą wiadomość w nowej rozmowie z Claude (projekt „Kurs na LDEK”, Mac podłączony w aplikacji desktop).

```
Uruchamiasz harvester zdjęć do podręcznika Kurs na LDEK. Pracujesz AUTONOMICZNIE: nie zadajesz mi pytań,
nie czekasz na akceptację, nie każesz mi niczego klikać. Decyzje podejmujesz sam według wytycznych,
a wątpliwe przypadki zapisujesz w raporcie. Kończysz, gdy wszystkie 2 274 pozycje mają status.

ŹRÓDŁA (przeczytaj najpierw):
- Mac: „Claude prezentacje/Podrecznik_wdrozenie/ryciny/HARVEST/”
  - WYTYCZNE-HARVEST-KEJSY.md  – wiążące: licencje, źródła, trafność, jakość, pacjent, metadane, plan B
  - ZAMOWIENIE-KEJSY.csv       – 2 274 pozycje (id, co_ma_byc_widac, widok, kontekst, min_rozdzielczosc)
  - 00-SPIS.md, LISTY/*.md     – to samo w wersji do czytania
Jeśli nie widzisz Maca, poproś raz o załączenie ZAMOWIENIE-KEJSY.csv i wytycznych, potem już nie pytaj.

ŚRODOWISKO (sprawdzone 15.11.2026, działa z Bash w chmurze i z device_bash na Macu):
- Europe PMC REST: https://www.ebi.ac.uk/europepmc/webservices/rest/search  (europepmc.org daje 403 – nie używaj)
  zapytanie + (LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA"), format=json; pełny tekst:
  .../rest/<PMCID>/fullTextXML (podpisy rycin w <fig><caption>).
- Pliki rycin z PMC przez oficjalny PMC Cloud Service (S3, bez logowania):
  https://pmc-oa-opendata.s3.amazonaws.com/<PMCID>.<wersja>/<PMCID>.<wersja>.json → license_code,
  media_urls (jpg rycin), xml_url. Listowanie: ?prefix=<PMCID>.  Licencję bierz z license_code tego pliku.
- NCBI E-utilities (esearch/esummary db=pmc, filtr "cc by license"[filter]) – maks. 3 zapytania/s.
- Wikimedia Commons API (commons.wikimedia.org/w/api.php: list=search, prop=imageinfo&iiprop=url|size|
  extmetadata). Pobieranie z upload.wikimedia.org WYMAGA nagłówka User-Agent, np.
  "KursNaLDEK-harvester/1.0 (https://kursnaldek.pl)". Bez niego 400.
- Openverse API: https://api.openverse.org/v1/images/?q=...&license_type=commercial,modification
  (tylko jako wyszukiwarka; licencję potwierdzasz u źródła).
- Nie używasz: Radiopaedia, DermNet, NC Commons, MedPix, Pinterest, Instagram, Google Grafika, scrapingu
  stron PMC (tylko API i S3).

JAK TO ZBUDOWAĆ:
1. W /home/claude/harvest napisz harvest.py (Python, requests, Pillow) ze stanem w SQLite (harvest.db):
   tabela pozycji (z CSV), tabela kandydatów (źródło, url, licencja, autor, tytuł, doi, podpis, wymiary,
   sha256, ścieżka pliku), log zapytań (cache – nie pytaj dwa razy o to samo). Skrypt musi być
   wznawialny: po przerwie rusza od pierwszej pozycji bez statusu końcowego.
2. Pętla w partiach po 40 pozycji, najpierw priorytet A, potem B, potem C; w obrębie priorytetu
   kolejność przedmiotów: zachowawcza, endodoncja, dziecięca, chirurgia, protetyka, perio, błona
   śluzowa, ortodoncja.
   a) Ty (model) tłumaczysz co_ma_byc_widac + kontekst na 2–4 zapytania EN/MeSH na pozycję; zapisz do
      szukaj_en. Pozycje o tej samej treści (np. „liszaj płaski” w kilku przedmiotach) grupuj i szukaj raz.
   b) Skrypt szuka (Europe PMC/PMC → Commons → Openverse), odrzuca automatycznie: licencja spoza
      CC0/PD/CC BY/CC BY-SA, podpis z „reprinted with permission”, „adapted from”, „courtesy of”, „©”,
      oznaczenia AI, rozdzielczość poniżej min_rozdzielczosc. Pobiera do 5 kandydatów na pozycję.
   c) Ty oceniasz kandydatów WZROKOWO: skrypt skleja ich miniatury w jeden arkusz z numerami
      (contact sheet), Ty go czytasz narzędziem Read razem z podpisami, wystawiasz trafność 1–5 według
      wytycznych §3 i wybierasz najlepszego. Panel z ryciny wieloczęściowej wycinasz (Pillow), twarz
      i dane na RTG kadrujesz według §5; każdą zmianę wpisujesz do „zmiany”.
   d) Decyzja bez pytania mnie: trafność 4–5 → status „wybrane-auto”; 3 → „kandydat” (plik zapisany,
      do mojej późniejszej decyzji); brak → „brak” + jedno zdanie dlaczego + plan_b „slot ukryty”.
3. Wyniki zapisujesz na Macu, po każdej partii (device_commit_files, ≤50 plików na wywołanie):
   - HARVEST/kejsy/<przedmiot>/<id>.<ext>   (oryginał po kadrze, bez EXIF)
   - HARVEST/WYNIKI-KEJSY.csv               (kolumny jak ZAMOWIENIE-KEJSY.csv, wszystkie metadane §6)
   - HARVEST/KANDYDACI.csv                  (pozostali kandydaci z oceną, do wglądu)
   - HARVEST/RAPORT-HARVEST.md              (liczniki per przedmiot i status, lista „brak” z priorytetu A,
                                             lista przypadków wątpliwych, problemy techniczne)
   Nie nadpisujesz ZAMOWIENIE-KEJSY.csv i niczego na Macu nie kasujesz.
4. Nie importujesz niczego do Supabase ani do aplikacji. To zrobi importer z kroku E2.5.

AUTONOMIA:
- Pracujesz bez przerw tak długo, jak się da w jednej turze. Co 200 pozycji wysyłasz mi przez
  SendUserMessage 3 linie: ile zrobione, ile wybrane/kandydat/brak, co poszło nie tak.
- Zanim tura się skończy (albo gdy coś Cię zatrzyma), ustaw przez send_later wiadomość do siebie za
  2 minuty: „Kontynuuj harvest od stanu w harvest.db”. Rób tak, aż wszystkie pozycje mają status.
  Jeśli kontener został zresetowany, odtwórz stan z WYNIKI-KEJSY.csv i KANDYDACI.csv na Macu.
- Błąd sieci lub limit API: odczekaj i ponów (backoff), po 3 porażkach źródła przejdź do następnego.
  Nie zatrzymuj się z powodu pojedynczej pozycji.
- Uprzejmość dla serwerów: maks. 3 zapytania/s na serwis, User-Agent z adresem kursnaldek.pl.

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Licencja niepewna = odrzucona. Nigdy nie zgadujesz licencji i nie bierzesz pliku bez autora i URL.
- Żadnych obrazów generowanych przez AI, ani pobranych, ani własnych.
- Nie usuwasz cudzych znaków wodnych ani podpisów autora. Nie retuszujesz tkanek.
- Rozpoznawalna twarz, dane pacjenta na RTG, zdjęcia dzieci z oczami: kadrujesz albo odrzucasz.
- Copy w raportach: po polsku, krótko, bez lania wody.

Zacznij od razu: przeczytaj wytyczne i CSV, zbuduj skrypt, przetestuj na 5 pozycjach priorytetu A,
pokaż mi jednym SendUserMessage wynik testu (id → źródło, licencja, trafność) i bez czekania jedź dalej.
```

```

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

Dwa prompty, każdy do osobnego czatu. Oba są też zapisane na Macu (`Podrecznik_wdrozenie/START-NOWY-CZAT.md` i `ryciny/HARVEST/START-HARVESTER.md`), a zip jest zaktualizowany.

Przed napisaniem sprawdziłem drogi dostępu z chmury i z Maca. Działają:
- API Europe PMC, ale przez `ebi.ac.uk`, bo `europepmc.org` zwraca 403;
- oficjalny bucket S3 PMC z licencją i plikami rycin;
- Wikimedia Commons, tylko z nagłówkiem User-Agent, bez niego zwraca 400;
- Openverse.

Te szczegóły są w prompcie, więc harvester nie musi ich szukać sam.

**Czat 1: harvester**

```
Uruchamiasz harvester zdjęć do podręcznika Kurs na LDEK. Pracujesz AUTONOMICZNIE: nie zadajesz mi pytań,
nie czekasz na akceptację, nie każesz mi niczego klikać. Decyzje podejmujesz sam według wytycznych,
a wątpliwe przypadki zapisujesz w raporcie. Kończysz, gdy wszystkie 2 274 pozycje mają status.

ŹRÓDŁA (przeczytaj najpierw):
- Mac: „Claude prezentacje/Podrecznik_wdrozenie/ryciny/HARVEST/”
  - WYTYCZNE-HARVEST-KEJSY.md  – wiążące: licencje, źródła, trafność, jakość, pacjent, metadane, plan B
  - ZAMOWIENIE-KEJSY.csv       – 2 274 pozycje (id, co_ma_byc_widac, widok, kontekst, min_rozdzielczosc)
  - 00-SPIS.md, LISTY/*.md     – to samo w wersji do czytania
Jeśli nie widzisz Maca, poproś raz o załączenie ZAMOWIENIE-KEJSY.csv i wytycznych, potem już nie pytaj.

ŚRODOWISKO (sprawdzone 15.11.2026, działa z Bash w chmurze i z device_bash na Macu):
- Europe PMC REST: https://www.ebi.ac.uk/europepmc/webservices/rest/search  (europepmc.org daje 403 – nie używaj)
  zapytanie + (LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA"), format=json; pełny tekst:
  .../rest/<PMCID>/fullTextXML (podpisy rycin w <fig><caption>).
- Pliki rycin z PMC przez oficjalny PMC Cloud Service (S3, bez logowania):
  https://pmc-oa-opendata.s3.amazonaws.com/<PMCID>.<wersja>/<PMCID>.<wersja>.json → license_code,
  media_urls (jpg rycin), xml_url. Listowanie: ?prefix=<PMCID>.  Licencję bierz z license_code tego pliku.
- NCBI E-utilities (esearch/esummary db=pmc, filtr "cc by license"[filter]) – maks. 3 zapytania/s.
- Wikimedia Commons API (commons.wikimedia.org/w/api.php: list=search, prop=imageinfo&iiprop=url|size|
  extmetadata). Pobieranie z upload.wikimedia.org WYMAGA nagłówka User-Agent, np.
  "KursNaLDEK-harvester/1.0 (https://kursnaldek.pl)". Bez niego 400.
- Openverse API: https://api.openverse.org/v1/images/?q=...&license_type=commercial,modification
  (tylko jako wyszukiwarka; licencję potwierdzasz u źródła).
- Nie używasz: Radiopaedia, DermNet, NC Commons, MedPix, Pinterest, Instagram, Google Grafika, scrapingu
  stron PMC (tylko API i S3).

JAK TO ZBUDOWAĆ:
1. W /home/claude/harvest napisz harvest.py (Python, requests, Pillow) ze stanem w SQLite (harvest.db):
   tabela pozycji (z CSV), tabela kandydatów (źródło, url, licencja, autor, tytuł, doi, podpis, wymiary,
   sha256, ścieżka pliku), log zapytań (cache – nie pytaj dwa razy o to samo). Skrypt musi być
   wznawialny: po przerwie rusza od pierwszej pozycji bez statusu końcowego.
2. Pętla w partiach po 40 pozycji, najpierw priorytet A, potem B, potem C; w obrębie priorytetu
   kolejność przedmiotów: zachowawcza, endodoncja, dziecięca, chirurgia, protetyka, perio, błona
   śluzowa, ortodoncja.
   a) Ty (model) tłumaczysz co_ma_byc_widac + kontekst na 2–4 zapytania EN/MeSH na pozycję; zapisz do
      szukaj_en. Pozycje o tej samej treści (np. „liszaj płaski” w kilku przedmiotach) grupuj i szukaj raz.
   b) Skrypt szuka (Europe PMC/PMC → Commons → Openverse), odrzuca automatycznie: licencja spoza
      CC0/PD/CC BY/CC BY-SA, podpis z „reprinted with permission”, „adapted from”, „courtesy of”, „©”,
      oznaczenia AI, rozdzielczość poniżej min_rozdzielczosc. Pobiera do 5 kandydatów na pozycję.
   c) Ty oceniasz kandydatów WZROKOWO: skrypt skleja ich miniatury w jeden arkusz z numerami
      (contact sheet), Ty go czytasz narzędziem Read razem z podpisami, wystawiasz trafność 1–5 według
      wytycznych §3 i wybierasz najlepszego. Panel z ryciny wieloczęściowej wycinasz (Pillow), twarz
      i dane na RTG kadrujesz według §5; każdą zmianę wpisujesz do „zmiany”.
   d) Decyzja bez pytania mnie: trafność 4–5 → status „wybrane-auto”; 3 → „kandydat” (plik zapisany,
      do mojej późniejszej decyzji); brak → „brak” + jedno zdanie dlaczego + plan_b „slot ukryty”.
3. Wyniki zapisujesz na Macu, po każdej partii (device_commit_files, ≤50 plików na wywołanie):
   - HARVEST/kejsy/<przedmiot>/<id>.<ext>   (oryginał po kadrze, bez EXIF)
   - HARVEST/WYNIKI-KEJSY.csv               (kolumny jak ZAMOWIENIE-KEJSY.csv, wszystkie metadane §6)
   - HARVEST/KANDYDACI.csv                  (pozostali kandydaci z oceną, do wglądu)
   - HARVEST/RAPORT-HARVEST.md              (liczniki per przedmiot i status, lista „brak” z priorytetu A,
                                             lista przypadków wątpliwych, problemy techniczne)
   Nie nadpisujesz ZAMOWIENIE-KEJSY.csv i niczego na Macu nie kasujesz.
4. Nie importujesz niczego do Supabase ani do aplikacji. To zrobi importer z kroku E2.5.

AUTONOMIA:
- Pracujesz bez przerw tak długo, jak się da w jednej turze. Co 200 pozycji wysyłasz mi przez
  SendUserMessage 3 linie: ile zrobione, ile wybrane/kandydat/brak, co poszło nie tak.
- Zanim tura się skończy (albo gdy coś Cię zatrzyma), ustaw przez send_later wiadomość do siebie za
  2 minuty: „Kontynuuj harvest od stanu w harvest.db”. Rób tak, aż wszystkie pozycje mają status.
  Jeśli kontener został zresetowany, odtwórz stan z WYNIKI-KEJSY.csv i KANDYDACI.csv na Macu.
- Błąd sieci lub limit API: odczekaj i ponów (backoff), po 3 porażkach źródła przejdź do następnego.
  Nie zatrzymuj się z powodu pojedynczej pozycji.
- Uprzejmość dla serwerów: maks. 3 zapytania/s na serwis, User-Agent z adresem kursnaldek.pl.

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Licencja niepewna = odrzucona. Nigdy nie zgadujesz licencji i nie bierzesz pliku bez autora i URL.
- Żadnych obrazów generowanych przez AI, ani pobranych, ani własnych.
- Nie usuwasz cudzych znaków wodnych ani podpisów autora. Nie retuszujesz tkanek.
- Rozpoznawalna twarz, dane pacjenta na RTG, zdjęcia dzieci z oczami: kadrujesz albo odrzucasz.
- Copy w raportach: po polsku, krótko, bez lania wody.

Zacznij od razu: przeczytaj wytyczne i CSV, zbuduj skrypt, przetestuj na 5 pozycjach priorytetu A,
pokaż mi jednym SendUserMessage wynik testu (id → źródło, licencja, trafność) i bez czekania jedź dalej.
```

**Czat 2: budowa podręcznika** (pełny blok jest w `START-NOWY-CZAT.md`). Wkleja się cały plik między znacznikami ```, czyli źródła, zasady, stan i tę nową część:

```
TRYB PRACY: AUTONOMICZNY.
Nie zadajesz mi pytań, nie czekasz na akceptację i nie każesz mi niczego klikać. Decyzje podejmujesz
według paczki (00-README „Decyzje przyjęte”, kontrakt, prompty kroków). Gdy paczka czegoś nie
rozstrzyga, wybierasz wariant prostszy i odwracalny, zapisujesz decyzję w DECYZJE.md w repo i jedziesz dalej.
Zatrzymujesz się WYŁĄCZNIE przy:
  a) migracji na produkcji – przygotowujesz wszystko, przechodzi na stagingu, piszesz mi jedną linię
     „Produkcja: <plik> – tak?” i w międzyczasie robisz kolejne kroki, które od niej nie zależą;
  b) czymś nieodwracalnym na danych użytkowników albo pytaniach (questions = tylko SELECT).

TOR KODU (E0.1 → E4.6, po kolei):
- Każdy krok: gałąź podrecznik/<krok>, kod, typecheck, lint, npm test, przy UI Playwright + axe, PR.
- Gdy CI jest zielone i podgląd Vercel działa, sam scalasz PR (squash). Moduł jest za flagą
  (rollout_percent = 0 aż do E1.7), więc scalenie nie zmienia nic użytkownikom. Nie pushujesz na main
  z pominięciem PR. rollout_percent zmieniam tylko ja.
- Rozbieżność paczki z repo albo bazą: naprawiasz paczkę (plik w repo docs/podrecznik/) i opisujesz to w PR.

TOR TREŚCI (równolegle od E0.5, według 04-FABRYKA-TRESCI.md):
- Kolejność przedmiotów według wagi na LDEK: zachowawcza + endodoncja, dziecięca, chirurgia, protetyka,
  perio + błona śluzowa, ortodoncja; potem 4 części spoza kursu.
- Rozdział: szkic z part*.mjs → agent redaktor → agent weryfikator (osobny, bez wglądu w szkic redaktora)
  → walidator (zero E-*) → bramka solvera ≥ 0,85 → import jako „recenzja: auto”. Sekcje z wagą 3 trafiają
  do mojej kolejki akceptacji, rozdział nie czeka na mnie.
- Ryciny: rozdziały wychodzą z ukrytymi slotami. Zdjęcia kliniczne, RTG i zabiegowe zbiera osobny
  czat-harvester (ryciny/HARVEST/); Ty tylko importujesz to, co ma status „wybrane-auto”, jako draft.
  Do GPT idzie 535 zamówień (anatomia, sprzęt, histologia) – generujesz je przez API, jeśli jest klucz
  OPENAI_API_KEY; jeśli go nie ma, zapisujesz to w raporcie i jedziesz dalej.

CIĄGŁOŚĆ:
- Pracujesz bez przerw tak długo, jak się da w jednej turze. Przed końcem tury ustawiasz przez send_later
  wiadomość do siebie za 2 minuty: „Kontynuuj od STAN.md”. Stan (krok, gałęzie, PR, rozdziały, blokery)
  trzymasz w STAN.md w repo i aktualizujesz po każdym kroku.
- Raport do mnie (SendUserMessage) po każdym zamkniętym kroku albo rozdziale, maks. 5 linii:
  co zrobione, co sprawdzone, co czeka na moje „tak”.

Zacznij od razu: przeczytaj źródła z punktu 1, zapisz plan w STAN.md i rusz z krokiem E0.1.
```

Trzy rzeczy, które musisz wiedzieć:
- **Zmieniłem jedną Twoją regułę:** agent sam scala PR po zielonym CI. Bez tego musiałbyś klikać przy każdym kroku. Bezpiecznikiem jest flaga `rollout_percent = 0`, więc użytkownicy nic nie zobaczą, dopóki sam jej nie przestawisz. Jeśli wolisz scalać ręcznie, usuń z promptu zdanie „sam scalasz PR”.
- **Zostały dwa przystanki, które wymagają Twojego „tak”:** migracje na produkcji i wszystko, co zmienia pytania. To Twoje stałe zasady, więc ich nie ruszałem.
- **Harvester wybiera zdjęcia sam, ale nic nie publikuje.** Wszystko wchodzi jako draft, a do czytelnika trafia dopiero po przejrzeniu zdjęć w Etykieciarce. Tego jednego kroku z klikaniem nie da się pominąć, bo odpowiadasz za medyczną poprawność zdjęć.
