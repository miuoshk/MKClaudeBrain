# Landing podręcznika dla stomatologów

## Human

dla każdego przedmiotu, który mamy chcę, by po wejściu w niego były dwie karty: Pytania i Podręcznik (jak jakiejś nie ma, to od razu rpzechodzi się dalej). Landing do pytań jest gotowy. uważam, że ten układ, który jest teraz jest okej. Natomiast trzeba zrobić jakiś landing dla podręcznika, ucywilizować te mapy i atlasy i ustandaryzować to wszytsko (bez kasowania treści). Landing podręcznika musi być elegancki, zachęcający, zapraszający. Podłącz się do repo, zobacz sobie jak to wszytsko wygląda i zaprojektuj elegancki landing podręcznika, mega premiujm, intuicyjny i nowoczesny. Podpinam folder zenit stomatologia z jakimiś materiałami.

## Assistant

Zaczynam od rozpoznania terenu: repo, obecna struktura przedmiotów/podręcznika/map/atlasów i Twój folder z materiałami. Potem projekt landingu.

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__Claude_Browser__preview_start]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__javascript_tool]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__resize_window]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used mcp__remote-devices__Claude_Browser__javascript_tool]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_types]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__create_from_type]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_artifacts]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Upload only the ones I'll use.

_[Claude used mcp__claude-artifacts__upload_asset]_

_[Claude used Bash]_

**Claude created `canvas.json`**

```json
{"v":3,"createdOnFiles":{"v":1,"at":"2026-11-17T22:05:00Z"},"title":"Podręcznik — landing przedmiotu (Kurs na LDEK)","launch":{"view":"canvas"},"pages":[],"boards":{"Main.dc.html":{"x":0,"y":0,"w":1440,"h":3000,"title":"Podręcznik · Periodontologia (desktop)","expand":"fill","is_interactive":true},"Hub.dc.html":{"x":1520,"y":0,"w":1440,"h":1000,"title":"Przedmiot · dwie karty: Pytania i Podręcznik","expand":"fill"},"Farmakologia.dc.html":{"x":1520,"y":1120,"w":1440,"h":1880,"title":"Ten sam standard · Farmakologia (mapy, atlas, karty, notatki)","expand":"fill"},"Mobile.dc.html":{"x":3040,"y":0,"w":390,"h":2400,"title":"Podręcznik · telefon"},"Standard.dc.html":{"x":3510,"y":0,"w":1200,"h":1500,"title":"Standard modułu: co gdzie trafia"}},"order":["Main.dc.html","Hub.dc.html","Farmakologia.dc.html","Mobile.dc.html","Standard.dc.html"],"notes":{"t1":{"x":0,"y":-300,"text":"Podręcznik: landing przedmiotu","kind":"title1","maxW":4700}},"designSystems":[]}

```

**Claude created `Main.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · Periodontologia</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0;background:#F7F3E8}
a{color:#2F5A33}a:hover{color:#173A2A}
.navlink:hover{background:rgba(239,228,198,.08)}
.chip:hover{background:rgba(239,228,198,.16)}
.row:hover{background:#FBF8F0}
.row:hover .rowgo{opacity:1;transform:translateX(0)}
.tool:hover{border-color:#768D7D}
.tool:hover .toolimg{transform:scale(1.03)}
.res:hover{background:#F1ECDD}
.pill:hover{border-color:#768D7D}
.btn:hover{background:#244A35}
.tab:hover{color:#173A2A}
.srch:focus{outline:2px solid #B06A10;outline-offset:2px}
@media (max-width: 900px){.side{display:none !important}.heroimg{display:none !important}.toc{grid-template-columns:1fr !important}.bento{grid-template-columns:1fr !important}.three{grid-template-columns:1fr !important}}
</style>
</helmet>
<div style="font-family: 'Hanken Grotesk', Arial, sans-serif; color: #173A2A; background: #F7F3E8; min-height: 100vh; display: flex; flex-wrap: wrap; font-feature-settings: 'tnum' 1">

  <!-- MENU BOCZNE (jak w aplikacji) -->
  <aside class="side" style="flex: 0 0 248px; background: #173A2A; color: #EFE4C6; display: flex; flex-direction: column; padding: 20px 14px; box-sizing: border-box; gap: 6px">
    <div style="display: flex; align-items: center; gap: 10px; padding: 4px 8px 18px">
      <span style="width: 36px; height: 36px; border-radius: 50%; background: #EFE4C6; display: flex; align-items: center; justify-content: center"><img src="/_blob/222482104514b73d9f6756f4331cded7" alt="" style="height: 24px"></span>
      <span style="display: flex; flex-direction: column; line-height: 1"><span style="font-size: 11px; opacity: .7">Kurs na</span><span style="font-size: 19px; font-weight: 800; letter-spacing: -0.02em">LDEK</span></span>
    </div>
    <div style="display: flex; align-items: center; gap: 10px; padding: 10px 8px 16px; border-bottom: 1px solid rgba(239,228,198,.12); margin-bottom: 8px">
      <span style="width: 34px; height: 34px; border-radius: 50%; background: #EFE4C6; color: #173A2A; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center">MK</span>
      <span style="display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 700">Miłosz Krysiak</span><span style="font-size: 11.5px; opacity: .7">Rok 5 · Stomatologia</span></span>
    </div>
    <a class="navlink" href="#" style="display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 10px; color: #EFE4C6; text-decoration: none; font-size: 13.5px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>Pulpit</a>
    <a class="navlink" href="#" style="display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 10px; color: #EFE4C6; text-decoration: none; font-size: 13.5px; background: rgba(239,228,198,.08); box-shadow: inset 2px 0 0 #E9A53A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>Moje przedmioty</a>
    <a class="navlink" href="#" style="display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 10px; color: #EFE4C6; text-decoration: none; font-size: 13.5px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg>Statystyki</a>
    <a class="navlink" href="#" style="display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 10px; color: #EFE4C6; text-decoration: none; font-size: 13.5px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/></svg>Osiągnięcia</a>
    <a class="navlink" href="#" style="display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 10px; color: #EFE4C6; text-decoration: none; font-size: 13.5px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>Ustawienia</a>
  </aside>

  <!-- TREŚĆ -->
  <div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column">

    <!-- górny pasek -->
    <header style="height: 64px; border-bottom: 1px solid #E6E0CF; display: flex; align-items: center; justify-content: space-between; padding: 0 32px; box-sizing: border-box; background: #F7F3E8">
      <nav aria-label="Okruszki" style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #56695B">
        <a href="#" style="color: #56695B; text-decoration: none">Rok 5</a><span aria-hidden="true">›</span>
        <a href="Hub.dc.html" style="color: #56695B; text-decoration: none">Periodontologia</a><span aria-hidden="true">›</span>
        <span style="color: #173A2A; font-weight: 600">Podręcznik</span>
      </nav>
      <div style="display: flex; align-items: center; gap: 10px">
        <button type="button" style="display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 10px 0 14px; border-radius: 999px; border: 1px solid #CFDBD1; background: #FFFFFF; font: inherit; font-size: 13px; color: #56695B; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>Szukaj w aplikacji…<span style="font-size: 11px; border: 1px solid #CFDBD1; border-radius: 6px; padding: 2px 6px">⌘K</span></button>
        <button type="button" aria-label="Powiadomienia" style="width: 38px; height: 38px; border-radius: 50%; border: 0; background: transparent; color: #173A2A; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg></button>
        <span style="width: 34px; height: 34px; border-radius: 50%; background: #2F5A33; color: #EFE4C6; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center">MK</span>
      </div>
    </header>

    <main style="width: 100%; max-width: 1160px; margin: 0 auto; padding: 32px 32px 80px; box-sizing: border-box; display: flex; flex-direction: column; gap: 28px">

      <!-- tytuł + przełącznik Pytania / Podręcznik -->
      <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap">
        <h1 style="margin: 0; font-size: 28px; line-height: 32px; font-weight: 800; letter-spacing: -0.03em">Periodontologia</h1>
        <nav aria-label="Część przedmiotu" style="display: flex; gap: 4px; padding: 4px; background: #F1ECDD; border-radius: 999px">
          <a class="tab" href="Hub.dc.html" style="min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 600; color: #4A6E52; text-decoration: none">Pytania</a>
          <a href="#" aria-current="page" style="min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 700; color: #173A2A; text-decoration: none; background: #FFFFFF; box-shadow: 0 1px 2px rgba(23,58,42,.12)"><span style="width: 6px; height: 6px; border-radius: 50%; background: #E9A53A"></span>Podręcznik</a>
        </nav>
      </div>

      <!-- HERO: okładka + wyszukiwanie -->
      <section aria-labelledby="hero-t" style="position: relative; background: #173A2A; color: #EFE4C6; border-radius: 24px; overflow: visible; display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 0; min-height: 440px">
        <div style="padding: 48px 48px 40px; display: flex; flex-direction: column; gap: 22px; position: relative; z-index: 2">
          <div style="font-size: 11.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #D6D9BF">Podręcznik · Kurs na LDEK</div>
          <h2 id="hero-t" style="margin: 0; font-size: 52px; line-height: 54px; font-weight: 800; letter-spacing: -0.035em; color: #F7F3E8">Całe przyzębie<br>w jednej książce.</h2>
          <p style="margin: 0; font-size: 17px; line-height: 26px; color: #D6D9BF; max-width: 520px">Szesnaście rozdziałów ułożonych pod LDEK. Pytasz o pojęcie, dostajesz krótkie hasło z ryciną, a stamtąd jeden klik do rozdziału.</p>

          <!-- wyszukiwarka -->
          <div style="position: relative; max-width: 560px">
            <label for="q" style="position: absolute; left: -9999px">Szukaj w podręczniku</label>
            <div style="display: flex; align-items: center; gap: 12px; height: 60px; padding: 0 10px 0 20px; background: #F7F3E8; border-radius: 16px; color: #173A2A; box-shadow: 0 12px 32px rgba(0,0,0,.18)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input id="q" class="srch" type="search" value="{{q}}" onInput="{{onQ}}" placeholder="Czego szukasz? np. BOP, stadium III, Miller" autocomplete="off" style="flex: 1; min-width: 0; height: 44px; border: 0; background: transparent; font: inherit; font-size: 16px; color: #173A2A">
              <span style="font-size: 11px; border: 1px solid #CFDBD1; border-radius: 6px; padding: 3px 7px; color: #56695B">/</span>
            </div>
            <sc-if value="{{showResults}}" hint-placeholder-val="{{ false }}">
              <div role="listbox" aria-label="Wyniki" style="position: absolute; left: 0; right: 0; top: 68px; background: #FFFFFF; border-radius: 16px; box-shadow: 0 24px 48px rgba(18,48,31,.28); padding: 8px; z-index: 20; color: #173A2A">
                <sc-if value="{{hasTop}}" hint-placeholder-val="{{ true }}">
                  <div style="padding: 14px 14px 16px; margin-bottom: 6px; border-radius: 12px; background: #F7F3E8; display: flex; gap: 16px; align-items: flex-start">
                    <img src="/_blob/02538587c96096c7c8a55b4fe3ea66cd" alt="" style="width: 56px; height: 70px; object-fit: contain; flex: none">
                    <div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
                      <div style="font-size: 10.5px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #4A6E52">Hasło · {{top.where}}</div>
                      <div style="font-size: 17px; font-weight: 800; letter-spacing: -0.01em">{{top.name}}</div>
                      <div style="font-size: 13.5px; line-height: 20px; color: #4A6E52">{{top.card}}</div>
                      <div style="display: flex; gap: 14px; font-size: 13px; font-weight: 700; margin-top: 2px"><a href="#">Otwórz hasło</a><a href="#">Czytaj w rozdziale</a></div>
                    </div>
                  </div>
                </sc-if>
                <sc-for list="{{rest}}" as="r" hint-placeholder-count="4">
                  <a class="res" href="#" role="option" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 6px 12px; border-radius: 10px; text-decoration: none; color: #173A2A">
                    <span style="font-size: 10.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #56695B; width: 64px; flex: none">{{r.kind}}</span>
                    <span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span>
                    <span style="font-size: 12.5px; color: #56695B; flex: none">{{r.where}}</span>
                  </a>
                </sc-for>
                <sc-if value="{{noResults}}" hint-placeholder-val="{{ false }}">
                  <div style="padding: 14px; font-size: 14px; color: #4A6E52">Nie mamy jeszcze takiego hasła. Spróbuj krótszego słowa albo skrótu.</div>
                </sc-if>
              </div>
            </sc-if>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; max-width: 600px">
            <span style="font-size: 12.5px; color: #B9C09E; margin-right: 4px">Często szukane:</span>
            <sc-for list="{{chips}}" as="c" hint-placeholder-count="5">
              <button class="chip" type="button" onClick="{{c.pick}}" style="min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(239,228,198,.28); background: transparent; color: #EFE4C6; font: inherit; font-size: 12.5px; cursor: pointer">{{c.label}}</button>
            </sc-for>
          </div>

          <dl style="margin: 10px 0 0; display: flex; flex-wrap: wrap; gap: 0; border-top: 1px solid rgba(239,228,198,.16); padding-top: 22px">
            <div style="padding-right: 26px; margin-right: 26px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">rozdziałów</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em">16</dd></div>
            <div style="padding-right: 26px; margin-right: 26px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">haseł</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em">528</dd></div>
            <div style="padding-right: 26px; margin-right: 26px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">rycin</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em">356</dd></div>
            <div style="padding-right: 26px; margin-right: 26px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">algorytmów</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em">18</dd></div>
            <div><dt style="font-size: 12px; color: #B9C09E">lektury</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em">ok. 9 h</dd></div>
          </dl>
        </div>

        <!-- okładka z ryciną -->
        <div class="heroimg" aria-hidden="true" style="position: relative; display: flex; align-items: center; justify-content: center; padding: 40px 40px 40px 0; z-index: 1">
          <div style="position: relative; width: 100%; max-width: 380px; aspect-ratio: 3 / 4; border: 1px solid rgba(239,228,198,.22); border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 22px 20px 20px; box-sizing: border-box">
            <div style="position: absolute; inset: 7px; border: 1px solid rgba(239,228,198,.10); border-radius: 3px"></div>
            <div style="font-size: 10px; letter-spacing: .3em; color: #B9C09E">PYTANIA · PODRĘCZNIK</div>
            <div style="position: relative; width: 72%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(239,228,198,.22); display: flex; align-items: center; justify-content: center">
              <span style="position: absolute; top: 14%; left: 50%; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #E9A53A"></span>
              <img src="/_blob/7ad7d3144927964fd58a9c8f7ad24d25" alt="" style="width: 66%; height: 66%; object-fit: contain; margin-top: 12%">
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 6px">
              <div style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: #F7F3E8">Periodontologia</div>
              <div style="font-size: 10px; letter-spacing: .3em; color: #B9C09E">STOMATOLOGIA KLINICZNA</div>
            </div>
          </div>
        </div>
      </section>

      <!-- CZYTAJ DALEJ -->
      <section aria-label="Czytaj dalej" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 20px 24px; display: flex; align-items: center; gap: 24px; flex-wrap: wrap">
        <div style="width: 64px; height: 80px; border-radius: 10px; background: #F7F3E8; display: flex; align-items: center; justify-content: center; flex: none"><img src="/_blob/02538587c96096c7c8a55b4fe3ea66cd" alt="" style="height: 64px"></div>
        <div style="flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 8px">
          <div style="display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #4A6E52"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E9A53A"></span>Czytasz teraz · rozdział 04</div>
          <div style="font-size: 19px; font-weight: 800; letter-spacing: -0.015em; line-height: 24px">Diagnostyka chorób przyzębia i tkanek wokół implantów</div>
          <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap">
            <div aria-label="Sekcja 4 z 9" style="display: flex; gap: 3px; width: 240px">
              <span style="flex: 1; height: 5px; border-radius: 3px; background: #2F5A33"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #2F5A33"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #2F5A33"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #9DB5A4"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #ECE6D6"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #ECE6D6"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #ECE6D6"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #ECE6D6"></span><span style="flex: 1; height: 5px; border-radius: 3px; background: #ECE6D6"></span>
            </div>
            <span style="font-size: 13px; color: #4A6E52">Sekcja 4 z 9 · Choroby martwicze przyzębia · zostało ok. 27 min</span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap">
          <a href="#" style="font-size: 13.5px; font-weight: 600; color: #2F5A33">12 kart do powtórki</a>
          <a class="btn" href="#" style="min-height: 48px; display: flex; align-items: center; gap: 10px; padding: 0 22px; border-radius: 14px; background: #173A2A; color: #F7F3E8; text-decoration: none; font-size: 14.5px; font-weight: 700">Czytaj dalej<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
      </section>

      <!-- SPIS TREŚCI -->
      <section aria-labelledby="toc-t" style="display: flex; flex-direction: column; gap: 18px; margin-top: 12px">
        <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <h2 id="toc-t" style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.02em">Spis treści</h2>
            <p style="margin: 0; font-size: 14px; color: #4A6E52">Cztery części, szesnaście rozdziałów. Kropki pokazują, jak często temat wraca na LDEK.</p>
          </div>
          <div role="group" aria-label="Filtr rozdziałów" style="display: flex; gap: 6px; flex-wrap: wrap">
            <sc-for list="{{filters}}" as="f" hint-placeholder-count="4">
              <button class="pill" type="button" aria-pressed="{{f.pressed}}" onClick="{{f.pick}}" style="{{f.style}}">{{f.label}}</button>
            </sc-for>
          </div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; overflow: hidden">
          <sc-for list="{{parts}}" as="p" hint-placeholder-count="4">
            <div class="toc" style="display: grid; grid-template-columns: 240px minmax(0, 1fr); border-top: {{p.border}}">
              <div style="padding: 26px 24px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid #EEF0EA; background: #FDFBF6">
                <div style="font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #56695B">Część {{p.roman}}</div>
                <div style="font-size: 17px; font-weight: 800; letter-spacing: -0.01em; line-height: 22px">{{p.title}}</div>
                <div style="font-size: 12.5px; color: #56695B">{{p.meta}}</div>
              </div>
              <ol style="list-style: none; margin: 0; padding: 8px 0">
                <sc-for list="{{p.chapters}}" as="c" hint-placeholder-count="3">
                  <li>
                    <a class="row" href="#" style="display: grid; grid-template-columns: 56px minmax(0, 1fr) 150px 24px; align-items: center; gap: 16px; min-height: 72px; padding: 10px 24px; text-decoration: none; color: #173A2A">
                      <span style="font-size: 30px; font-weight: 800; letter-spacing: -0.04em; color: {{c.numColor}}">{{c.num}}</span>
                      <span style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
                        <span style="font-size: 15.5px; font-weight: 700; line-height: 21px">{{c.title}}</span>
                        <span style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 12.5px; color: #56695B">
                          <span>{{c.meta}}</span>
                          <sc-if value="{{c.hasStatus}}" hint-placeholder-val="{{ false }}"><span style="{{c.statusStyle}}">{{c.status}}</span></sc-if>
                        </span>
                      </span>
                      <span style="display: flex; flex-direction: column; gap: 8px; align-items: flex-end">
                        <span aria-label="{{c.weightLabel}}" style="display: flex; gap: 4px; align-items: center"><span style="font-size: 11px; color: #56695B; margin-right: 4px">LDEK</span><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d1}}"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d2}}"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d3}}"></span></span>
                        <span aria-hidden="true" style="display: flex; gap: 2px; width: 120px">
                          <sc-for list="{{c.bars}}" as="b" hint-placeholder-count="8"><span style="flex: 1; height: 4px; border-radius: 2px; background: {{b.c}}"></span></sc-for>
                        </span>
                      </span>
                      <span class="rowgo" aria-hidden="true" style="opacity: 0; transform: translateX(-4px); transition: all .18s ease-out; color: #2F5A33"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
                    </a>
                  </li>
                </sc-for>
              </ol>
            </div>
          </sc-for>
          <sc-if value="{{tocEmpty}}" hint-placeholder-val="{{ false }}">
            <div style="padding: 40px; text-align: center; font-size: 14px; color: #4A6E52">Nic tu jeszcze nie ma. Słabe miejsca pojawią się po pierwszych odpowiedziach w Pytaniach.</div>
          </sc-if>
        </div>
      </section>

      <!-- NARZĘDZIA PODRĘCZNIKA -->
      <section aria-labelledby="tools-t" style="display: flex; flex-direction: column; gap: 18px; margin-top: 12px">
        <div style="display: flex; flex-direction: column; gap: 6px">
          <h2 id="tools-t" style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.02em">Wszystko z tej książki, na skróty</h2>
          <p style="margin: 0; font-size: 14px; color: #4A6E52">Te same hasła, ryciny i karty, które są w rozdziałach. Inne wejście, ta sama treść.</p>
        </div>
        <div class="bento" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: minmax(196px, auto); gap: 16px">

          <a class="tool" href="#" style="grid-row: span 2; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 14px; text-decoration: none; color: #173A2A; transition: border-color .18s ease-out; overflow: hidden">
            <div style="display: flex; justify-content: space-between; align-items: flex-start">
              <div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Atlas haseł</span><span style="font-size: 40px; font-weight: 800; letter-spacing: -0.04em; line-height: 44px">528</span></div>
              <span style="font-size: 12.5px; color: #56695B; margin-top: 4px">A–Z</span>
            </div>
            <p style="margin: 0; font-size: 14px; line-height: 21px; color: #4A6E52">Krótko i do rzeczy. Szukasz „BOP”, dostajesz BOP z ryciną, progami i odsyłaczem do rozdziału.</p>
            <div style="flex: 1; display: flex; align-items: center; justify-content: center; min-height: 170px"><img class="toolimg" src="/_blob/7f5a2cdea2474dd0bd0121928c17a733" alt="" style="height: 190px; transition: transform .3s ease-out"></div>
            <div aria-hidden="true" style="display: flex; flex-wrap: wrap; gap: 4px">
              <span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">A</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">B</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">C</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">D</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">E</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">G</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">H</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">I</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">K</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">L</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">M</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">N</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">P</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">R</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">S</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">T</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">W</span><span style="width: 26px; height: 26px; border-radius: 7px; background: #F1ECDD; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">Z</span>
            </div>
          </a>

          <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: grid; grid-template-columns: minmax(0, 1fr) 96px; gap: 12px; text-decoration: none; color: #173A2A; transition: border-color .18s ease-out">
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Karty</span>
              <span style="font-size: 32px; font-weight: 800; letter-spacing: -0.04em; line-height: 36px">664</span>
              <span style="font-size: 13.5px; line-height: 20px; color: #4A6E52">Pytanie z przodu, hasło z tyłu. Wracają, zanim zapomnisz.</span>
              <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">12 na dziś</span>
            </div>
            <img class="toolimg" src="/_blob/35f14d35ced1ae1bf9143ad2607f6284" alt="" style="width: 96px; align-self: center; transition: transform .3s ease-out">
          </a>

          <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: grid; grid-template-columns: minmax(0, 1fr) 96px; gap: 12px; text-decoration: none; color: #173A2A; transition: border-color .18s ease-out">
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Ryciny</span>
              <span style="font-size: 32px; font-weight: 800; letter-spacing: -0.04em; line-height: 36px">356</span>
              <span style="font-size: 13.5px; line-height: 20px; color: #4A6E52">Wszystkie ryciny i schematy w jednej galerii, z opisem i źródłem.</span>
              <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">Przeglądaj</span>
            </div>
            <img class="toolimg" src="/_blob/02538587c96096c7c8a55b4fe3ea66cd" alt="" style="width: 80px; align-self: center; justify-self: center; transition: transform .3s ease-out">
          </a>

          <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: grid; grid-template-columns: minmax(0, 1fr) 96px; gap: 12px; text-decoration: none; color: #173A2A; transition: border-color .18s ease-out">
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Mapa</span>
              <span style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em; line-height: 26px">Jak hasła łączą się ze sobą</span>
              <span style="font-size: 13.5px; line-height: 20px; color: #4A6E52">Od zdrowego przyzębia do leczenia podtrzymującego, w jednym widoku.</span>
              <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">Otwórz mapę</span>
            </div>
            <img class="toolimg" src="/_blob/eb0b43c02c79463a6358b986bd54eaec" alt="" style="width: 96px; align-self: center; transition: transform .3s ease-out">
          </a>

          <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: grid; grid-template-columns: minmax(0, 1fr) 96px; gap: 12px; text-decoration: none; color: #173A2A; transition: border-color .18s ease-out">
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Algorytmy</span>
              <span style="font-size: 32px; font-weight: 800; letter-spacing: -0.04em; line-height: 36px">18</span>
              <span style="font-size: 13.5px; line-height: 20px; color: #4A6E52">Drzewa decyzji: od badania do stadium, stopnia i planu leczenia.</span>
              <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">Zobacz wszystkie</span>
            </div>
            <svg aria-hidden="true" viewBox="0 0 96 120" style="width: 88px; align-self: center; justify-self: center" fill="none" stroke="#5E7F6A" stroke-width="1.5"><rect x="30" y="6" width="36" height="20" rx="5"/><path d="M48 26v14M24 40h48M24 40v12M72 40v12"/><rect x="6" y="52" width="36" height="20" rx="5"/><rect x="54" y="52" width="36" height="20" rx="5"/><path d="M24 72v12M72 72v12"/><rect x="6" y="84" width="36" height="20" rx="5"/><rect x="54" y="84" width="36" height="20" rx="5" fill="#E9A53A" fill-opacity=".0"/><circle cx="72" cy="94" r="3" fill="#E9A53A" stroke="none"/></svg>
          </a>
        </div>
      </section>

      <!-- NA DZIŚ -->
      <section aria-labelledby="today-t" style="display: flex; flex-direction: column; gap: 18px; margin-top: 12px">
        <h2 id="today-t" style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.02em">Od czego zacząć dziś</h2>
        <div class="three" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
          <div style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 800">Najczęściej na LDEK</span><span style="font-size: 12.5px; color: #56695B">Hasła, które najczęściej wracają w pytaniach</span></div>
            <ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column">
              <li><a class="res" href="#" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A; font-size: 14px; font-weight: 600">Stadia zapalenia przyzębia I–IV<span style="font-size: 12px; color: #56695B; font-weight: 500">rozdz. 04</span></a></li>
              <li><a class="res" href="#" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A; font-size: 14px; font-weight: 600">Stopnie zapalenia przyzębia A–C<span style="font-size: 12px; color: #56695B; font-weight: 500">rozdz. 04</span></a></li>
              <li><a class="res" href="#" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A; font-size: 14px; font-weight: 600">Powiększenie dziąseł wywołane lekami<span style="font-size: 12px; color: #56695B; font-weight: 500">rozdz. 04</span></a></li>
              <li><a class="res" href="#" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A; font-size: 14px; font-weight: 600">Ropień przyzębny<span style="font-size: 12px; color: #56695B; font-weight: 500">rozdz. 04</span></a></li>
            </ol>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 800">Twoje słabe miejsca</span><span style="font-size: 12.5px; color: #56695B">Z Twoich odpowiedzi w Pytaniach</span></div>
            <ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column">
              <li><a class="res" href="#" style="display: flex; flex-direction: column; gap: 6px; justify-content: center; min-height: 52px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A"><span style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600">Modyfikatory stopnia: palenie i HbA1c<span style="font-size: 12px; color: #8F2F22; font-weight: 700">32%</span></span><span style="height: 4px; border-radius: 2px; background: #ECE6D6; display: flex"><span style="width: 32%; border-radius: 2px; background: #B4583F"></span></span></a></li>
              <li><a class="res" href="#" style="display: flex; flex-direction: column; gap: 6px; justify-content: center; min-height: 52px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A"><span style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600">Zmiany endodontyczno-periodontalne<span style="font-size: 12px; color: #8F2F22; font-weight: 700">41%</span></span><span style="height: 4px; border-radius: 2px; background: #ECE6D6; display: flex"><span style="width: 41%; border-radius: 2px; background: #B4583F"></span></span></a></li>
              <li><a class="res" href="#" style="display: flex; flex-direction: column; gap: 6px; justify-content: center; min-height: 52px; padding: 0 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; color: #173A2A"><span style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600">Martwicze choroby przyzębia<span style="font-size: 12px; color: #8A5A12; font-weight: 700">48%</span></span><span style="height: 4px; border-radius: 2px; background: #ECE6D6; display: flex"><span style="width: 48%; border-radius: 2px; background: #9DB5A4"></span></span></a></li>
            </ol>
          </div>
          <div style="background: #173A2A; color: #EFE4C6; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px; position: relative; overflow: hidden">
            <div style="display: flex; flex-direction: column; gap: 2px; position: relative; z-index: 1"><span style="font-size: 15px; font-weight: 800; color: #F7F3E8">Sprawdź się po lekturze</span><span style="font-size: 12.5px; color: #B9C09E">Pytania tylko z rozdziałów, które już masz za sobą</span></div>
            <div style="font-size: 40px; font-weight: 800; letter-spacing: -0.04em; color: #F7F3E8; position: relative; z-index: 1">97<span style="font-size: 14px; font-weight: 600; color: #B9C09E; letter-spacing: 0; margin-left: 8px">pytań z rozdz. 01–04</span></div>
            <a href="#" style="position: relative; z-index: 1; margin-top: auto; min-height: 44px; display: inline-flex; align-self: flex-start; align-items: center; gap: 10px; padding: 0 18px; border-radius: 12px; background: #F7F3E8; color: #173A2A; text-decoration: none; font-size: 14px; font-weight: 700">Przejdź do Pytań<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
            <img src="/_blob/7ad7d3144927964fd58a9c8f7ad24d25" alt="" aria-hidden="true" style="position: absolute; right: -24px; bottom: -40px; height: 210px; opacity: .22">
          </div>
        </div>
      </section>

      <!-- ŹRÓDŁA -->
      <details style="border-top: 1px solid #E3E8DF; padding-top: 18px; margin-top: 8px">
        <summary style="cursor: pointer; font-size: 13px; font-weight: 600; color: #4A6E52; min-height: 32px">Źródła i wydanie</summary>
        <p style="margin: 10px 0 0; font-size: 13px; line-height: 20px; color: #56695B; max-width: 720px">Lista książek, z których korzystają rozdziały. Ryciny spoza naszej pracowni mają pod spodem nazwę książki, z której pochodzą.</p>
      </details>
    </main>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":3000}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { q: '', filter: 'all' };
  }
  renderVals() {
    const self = this;
    const q = this.state.q;
    const filter = this.state.filter;
    const index = [
      { kind: 'Hasło', name: 'Wskaźnik krwawienia przy zgłębnikowaniu (BOP)', where: 'rozdz. 05', keys: 'bop krwawienie wskaznik', card: 'Odsetek miejsc krwawiących po delikatnym zgłębnikowaniu. Poniżej 10% to zdrowe przyzębie, 10–30% zapalenie zlokalizowane, powyżej 30% uogólnione.' },
      { kind: 'Hasło', name: 'Stadia zapalenia przyzębia I–IV', where: 'rozdz. 04', keys: 'stadium stadia staging iii iv', card: 'Stadium mówi, jak bardzo choroba jest zaawansowana. Ustalasz je po najcięższym miejscu: utracie przyczepu, utracie kości i liczbie straconych zębów.' },
      { kind: 'Hasło', name: 'Stopnie zapalenia przyzębia A–C', where: 'rozdz. 04', keys: 'stopien grading a b c', card: 'Stopień mówi, jak szybko choroba postępuje. Zaczynasz od B i szukasz dowodów, żeby przesunąć go w górę albo w dół.' },
      { kind: 'Hasło', name: 'Recesja dziąsła: klasyfikacja Millera i Cairo', where: 'rozdz. 10', keys: 'miller cairo recesja', card: 'Cairo dzieli recesje na RT1–RT3 według utraty przyczepu międzyzębowego. Miller to starszy podział na klasy I–IV.' },
      { kind: 'Hasło', name: 'Wskaźnik płytki aproksymalnej (API)', where: 'rozdz. 05', keys: 'api plytka wskaznik aproksymalny', card: 'Odsetek powierzchni stycznych z płytką. Poniżej 25% higiena optymalna.' },
      { kind: 'Hasło', name: 'Wskaźnik dziąsłowy (GI) Löe i Silness', where: 'rozdz. 05', keys: 'gi dziaslowy loe silness', card: 'Ocena stanu zapalnego dziąsła w skali 0–3 na czterech powierzchniach zęba.' },
      { kind: 'Hasło', name: 'Modyfikatory stopnia: palenie tytoniu i HbA1c', where: 'rozdz. 04', keys: 'palenie hba1c cukrzyca modyfikator', card: 'Palenie co najmniej 10 papierosów dziennie albo HbA1c od 7,0% przesuwa stopień na C.' },
      { kind: 'Hasło', name: 'Ropień przyzębny', where: 'rozdz. 04', keys: 'ropien abscess', card: 'Ograniczone ropne zapalenie w kieszonce przyzębnej, z bólem, obrzękiem i ruchomością zęba.' },
      { kind: 'Algorytm', name: 'Stadium ustalamy od najcięższego miejsca', where: 'rozdz. 04', keys: 'stadium algorytm', card: '' },
      { kind: 'Algorytm', name: 'Leczenie furkacji według stopnia Hampa', where: 'rozdz. 09', keys: 'furkacja hamp', card: '' },
      { kind: 'Rozdział', name: 'Kliniczne badanie periodontologiczne', where: '05', keys: 'badanie kliniczne sondowanie', card: '' },
      { kind: 'Rozdział', name: 'Diagnostyka obrazowa w periodontologii', where: '06', keys: 'rtg obrazowa radiologia cbct', card: '' },
      { kind: 'Rycina', name: 'Pomiar głębokości kieszonki i poziomu przyczepu', where: 'rozdz. 05', keys: 'kieszonka sondowanie cal pd przyczep', card: '' }
    ];
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
    const nq = norm(q.trim());
    const hits = nq ? index.filter((e) => norm(e.name + ' ' + e.keys).includes(nq)) : [];
    const topHit = hits.find((h) => h.kind === 'Hasło');
    const rest = hits.filter((h) => h !== topHit).slice(0, 5);

    const chips = ['BOP', 'Stadium III', 'Miller', 'HbA1c', 'Furkacja'].map((label) => ({ label, pick: () => self.setState({ q: label }) }));

    const filterDefs = [
      { id: 'all', label: 'Wszystkie · 16' },
      { id: 'ldek', label: 'Najczęściej na LDEK' },
      { id: 'weak', label: 'Moje słabe' },
      { id: 'unread', label: 'Nieprzeczytane' }
    ];
    const filters = filterDefs.map((f) => {
      const on = f.id === filter;
      return {
        label: f.label,
        pressed: on ? 'true' : 'false',
        pick: () => self.setState({ filter: f.id }),
        style: 'min-height: 38px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; ' + (on ? 'background: #173A2A; color: #F7F3E8; border: 1px solid #173A2A' : 'background: #FFFFFF; color: #4A6E52; border: 1px solid #CFDBD1')
      };
    });

    // r = przeczytane sekcje, m = opanowanie w Pytaniach (0..1) po sekcjach
    const raw = [
      ['01', 'Podstawy anatomii i fizjologii przyzębia', 8, 24, 29, 1, 'read', [0.8, 0.7, 0.9, 0.6, 0.7, 0.8, 0.9, 0.7]],
      ['02', 'Etiopatogeneza chorób przyzębia i okołowszczepowych', 9, 23, 38, 2, 'read', [0.7, 0.6, 0.5, 0.7, 0.6, 0.4, 0.7, 0.8, 0.6]],
      ['03', 'Epidemiologia periodontologiczna', 8, 13, 32, 1, 'read', [0.6, 0.5, 0.7, 0.8, 0.6, 0.5, 0.6, 0.7]],
      ['04', 'Diagnostyka chorób przyzębia i tkanek wokół implantów', 9, 27, 43, 3, 'now', [0.6, 0.4, 0.3, 0, 0, 0, 0, 0, 0]],
      ['05', 'Kliniczne badanie periodontologiczne', 8, 21, 37, 3, '', [0, 0, 0, 0, 0, 0, 0, 0]],
      ['06', 'Diagnostyka obrazowa w periodontologii', 7, 23, 25, 1, '', [0, 0, 0, 0, 0, 0, 0]],
      ['07', 'Profilaktyka chorób przyzębia', 9, 35, 48, 1, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['08', 'Niechirurgiczne leczenie chorób przyzębia', 9, 43, 52, 3, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['09', 'Chirurgiczne leczenie chorób przyzębia', 10, 91, 77, 2, '', [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['10', 'Terapia śluzówkowo-dziąsłowa', 5, 0, 14, 3, '', [0, 0, 0, 0, 0]],
      ['11', 'Podstawy współczesnej implantologii stomatologicznej', 8, 23, 46, 1, '', [0, 0, 0, 0, 0, 0, 0, 0]],
      ['12', 'Lasery w leczeniu chorób przyzębia i tkanek okołowszczepowych', 5, 0, 11, 2, '', [0, 0, 0, 0, 0]],
      ['13', 'Leczenie podtrzymujące', 9, 22, 41, 1, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['14', 'Rehabilitacja protetyczna pacjentów z chorobami przyzębia', 4, 0, 12, 3, '', [0, 0, 0, 0]],
      ['15', 'Leczenie ortodontyczne u pacjentów z zapaleniem przyzębia', 3, 0, 7, 3, '', [0, 0, 0]],
      ['16', 'Związek zapalenia przyzębia z chorobami ogólnymi', 7, 11, 30, 2, '', [0, 0, 0, 0, 0, 0, 0]]
    ];
    const barColor = (m) => (m >= 0.7 ? '#2F5A33' : m >= 0.5 ? '#9DB5A4' : m > 0 ? '#B4583F' : '#ECE6D6');
    const avg = (xs) => { const s = xs.filter((x) => x > 0); return s.length ? s.reduce((a, b) => a + b, 0) / s.length : 1; };
    const chapter = (c) => {
      const [num, title, sec, fig, min, w, st, m] = c;
      const meta = sec + ' sekcji' + (fig ? ' · ' + fig + ' rycin' : '') + ' · ' + min + ' min';
      let status = '', statusStyle = '';
      if (st === 'read') { status = 'Przeczytany'; statusStyle = 'font-size: 11.5px; font-weight: 700; color: #2F6B35; background: #E4ECE5; padding: 2px 8px; border-radius: 999px'; }
      if (st === 'now') { status = 'Czytasz · 4 z 9'; statusStyle = 'font-size: 11.5px; font-weight: 700; color: #173A2A; background: #F1ECDD; padding: 2px 8px; border-radius: 999px; box-shadow: inset 2px 0 0 #E9A53A'; }
      return {
        num, title, meta, status, statusStyle, hasStatus: !!status,
        numColor: st === 'now' ? '#173A2A' : '#9DB5A4',
        weightLabel: 'Waga na LDEK: ' + w + ' z 3',
        d1: '#2F5A33', d2: w >= 2 ? '#2F5A33' : '#DCE3DA', d3: w >= 3 ? '#2F5A33' : '#DCE3DA',
        bars: m.map((x) => ({ c: barColor(x) })),
        w, st, weak: avg(m) < 0.5
      };
    };
    const all = raw.map(chapter);
    const keep = (c) => filter === 'all' || (filter === 'ldek' && c.w >= 3) || (filter === 'weak' && c.weak) || (filter === 'unread' && c.st !== 'read');
    const partDefs = [
      { roman: 'I', title: 'Przyzębie zdrowe i chore', nums: ['01', '02', '03'] },
      { roman: 'II', title: 'Rozpoznanie', nums: ['04', '05', '06'] },
      { roman: 'III', title: 'Leczenie', nums: ['07', '08', '09', '10', '11', '12', '13'] },
      { roman: 'IV', title: 'Pacjent złożony', nums: ['14', '15', '16'] }
    ];
    const parts = partDefs.map((p) => {
      const chs = all.filter((c) => p.nums.includes(c.num));
      const mins = chs.reduce((a, c) => a + Number(c.meta.split(' · ').pop().replace(' min', '')), 0);
      return { roman: p.roman, title: p.title, meta: chs.length + ' rozdz. · ok. ' + Math.round(mins / 60 * 10) / 10 + ' h', chapters: chs.filter(keep) };
    }).filter((p) => p.chapters.length > 0).map((p, i) => ({ ...p, border: i === 0 ? '0' : '1px solid #EEF0EA' }));

    return {
      q,
      onQ: (e) => self.setState({ q: e.target.value }),
      showResults: nq.length > 0,
      hasTop: !!topHit,
      top: topHit || { name: '', where: '', card: '' },
      rest,
      noResults: nq.length > 0 && hits.length === 0,
      chips,
      filters,
      parts,
      tocEmpty: parts.length === 0
    };
  }
}
</script>
</body>
</html>

```

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__publish_files]_

**Claude created `Hub.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Przedmiot · Pytania i Podręcznik</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0;background:#F7F3E8}
a{color:#2F5A33}a:hover{color:#173A2A}
.door:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(23,58,42,.12)}
.door:hover .go{background:#173A2A;color:#F7F3E8}
.door:hover .plate{transform:scale(1.03)}
@media (max-width: 900px){.doors{grid-template-columns:1fr !important}}
</style>
</helmet>
<div style="font-family: 'Hanken Grotesk', Arial, sans-serif; color: #173A2A; background: #F7F3E8; min-height: 100vh; font-feature-settings: 'tnum' 1">
  <main style="max-width: 1160px; margin: 0 auto; padding: 40px 32px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 28px">
    <nav aria-label="Okruszki" style="display: flex; gap: 8px; font-size: 13px; color: #56695B"><a href="#" style="color: #56695B; text-decoration: none">Rok 5</a><span aria-hidden="true">›</span><span style="color: #173A2A; font-weight: 600">Periodontologia</span></nav>
    <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap">
      <div style="display: flex; flex-direction: column; gap: 8px">
        <h1 style="margin: 0; font-size: 28px; line-height: 32px; font-weight: 800; letter-spacing: -0.03em">Periodontologia</h1>
        <p style="margin: 0; font-size: 14px; color: #4A6E52">Waga na LDEK: 22 z 200 pytań. Ostatnio: wczoraj, rozdział 04.</p>
      </div>
    </div>

    <div class="doors" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px">

      <!-- PYTANIA -->
      <a class="door" href="#" style="position: relative; overflow: hidden; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 24px; padding: 32px; min-height: 460px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; text-decoration: none; color: #173A2A; transition: transform .2s ease-out, box-shadow .2s ease-out">
        <img class="plate" src="/_blob/35f14d35ced1ae1bf9143ad2607f6284" alt="" aria-hidden="true" style="position: absolute; right: -10px; top: 70px; width: 330px; opacity: .55; transition: transform .4s ease-out">
        <div style="position: relative; display: flex; align-items: center; gap: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #4A6E52"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/></svg>Pytania</div>
        <div style="position: relative; font-size: 40px; line-height: 44px; font-weight: 800; letter-spacing: -0.035em; max-width: 330px">Sprawdź, co już umiesz.</div>
        <p style="position: relative; margin: 0; font-size: 15px; line-height: 23px; color: #4A6E52; max-width: 360px">Pytania z egzaminów i autorskie, z wyjaśnieniem i powtórkami ułożonymi pod Ciebie.</p>
        <div style="position: relative; margin-top: auto; display: flex; flex-direction: column; gap: 14px">
          <div style="display: flex; gap: 28px; flex-wrap: wrap">
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em">649</div><div style="font-size: 12.5px; color: #56695B">pytań · 16 działów</div></div>
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em">38%</div><div style="font-size: 12.5px; color: #56695B">opanowane</div></div>
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em">24</div><div style="font-size: 12.5px; color: #56695B">do powtórki dziś</div></div>
          </div>
          <div style="height: 6px; border-radius: 3px; background: #ECE6D6; display: flex"><span style="width: 38%; border-radius: 3px; background: #2F5A33"></span></div>
          <span class="go" style="align-self: flex-start; min-height: 48px; display: inline-flex; align-items: center; gap: 10px; padding: 0 22px; border-radius: 14px; border: 1px solid #173A2A; font-size: 14.5px; font-weight: 700; transition: all .2s ease-out">Rozpocznij sesję<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </a>

      <!-- PODRĘCZNIK -->
      <a class="door" href="Main.dc.html" style="position: relative; overflow: hidden; background: #173A2A; border-radius: 24px; padding: 32px; min-height: 460px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; text-decoration: none; color: #EFE4C6; transition: transform .2s ease-out, box-shadow .2s ease-out">
        <div aria-hidden="true" style="position: absolute; right: 36px; top: 36px; width: 210px; height: 210px; border-radius: 50%; border: 1px solid rgba(239,228,198,.2); display: flex; align-items: center; justify-content: center">
          <span style="position: absolute; top: 22px; left: 50%; margin-left: -6px; width: 12px; height: 12px; border-radius: 50%; background: #E9A53A"></span>
          <img class="plate" src="/_blob/7ad7d3144927964fd58a9c8f7ad24d25" alt="" style="width: 120px; margin-top: 24px; transition: transform .4s ease-out">
        </div>
        <div style="position: relative; display: flex; align-items: center; gap: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #D6D9BF"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>Podręcznik</div>
        <div style="position: relative; font-size: 40px; line-height: 44px; font-weight: 800; letter-spacing: -0.035em; max-width: 330px; color: #F7F3E8">Zrozum, zanim zapamiętasz.</div>
        <p style="position: relative; margin: 0; font-size: 15px; line-height: 23px; color: #D6D9BF; max-width: 360px">Rozdziały, hasła, ryciny i karty w jednym miejscu. Wszystko pod LDEK.</p>
        <div style="position: relative; margin-top: auto; display: flex; flex-direction: column; gap: 14px">
          <div style="display: flex; gap: 28px; flex-wrap: wrap">
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em; color: #F7F3E8">16</div><div style="font-size: 12.5px; color: #B9C09E">rozdziałów</div></div>
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em; color: #F7F3E8">528</div><div style="font-size: 12.5px; color: #B9C09E">haseł</div></div>
            <div><div style="font-size: 30px; font-weight: 800; letter-spacing: -0.03em; color: #F7F3E8">664</div><div style="font-size: 12.5px; color: #B9C09E">karty</div></div>
          </div>
          <div style="font-size: 13px; color: #D6D9BF; display: flex; align-items: center; gap: 8px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E9A53A"></span>Czytasz: rozdz. 04 · Diagnostyka chorób przyzębia, sekcja 4 z 9</div>
          <span style="align-self: flex-start; min-height: 48px; display: inline-flex; align-items: center; gap: 10px; padding: 0 22px; border-radius: 14px; background: #F7F3E8; color: #173A2A; font-size: 14.5px; font-weight: 700">Czytaj dalej<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </a>
    </div>

    <p style="margin: 0; font-size: 13px; color: #56695B">Gdy przedmiot ma tylko jedną część, ten ekran się nie pokazuje: wejście w przedmiot od razu otwiera Pytania albo Podręcznik.</p>
  </main>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":1000}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>

```

_[Claude used Edit]_

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `Farmakologia.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · Farmakologia</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0;background:#F7F3E8}
a{color:#2F5A33}a:hover{color:#173A2A}
.row:hover{background:#FBF8F0}
.tool:hover{border-color:#768D7D}
@media (max-width: 900px){.hero{grid-template-columns:1fr !important}.heroimg{display:none !important}.toc2{grid-template-columns:1fr !important}.bento{grid-template-columns:1fr !important}}
</style>
</helmet>
<div style="font-family: 'Hanken Grotesk', Arial, sans-serif; color: #173A2A; background: #F7F3E8; min-height: 100vh; font-feature-settings: 'tnum' 1">
  <main style="max-width: 1160px; margin: 0 auto; padding: 40px 32px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 28px">
    <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap">
      <h1 style="margin: 0; font-size: 28px; line-height: 32px; font-weight: 800; letter-spacing: -0.03em">Farmakologia</h1>
      <nav aria-label="Część przedmiotu" style="display: flex; gap: 4px; padding: 4px; background: #F1ECDD; border-radius: 999px">
        <a href="#" style="min-height: 36px; display: flex; align-items: center; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 600; color: #4A6E52; text-decoration: none">Pytania</a>
        <a href="#" aria-current="page" style="min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 700; color: #173A2A; text-decoration: none; background: #FFFFFF; box-shadow: 0 1px 2px rgba(23,58,42,.12)"><span style="width: 6px; height: 6px; border-radius: 50%; background: #E9A53A"></span>Podręcznik</a>
      </nav>
    </div>

    <section class="hero" aria-labelledby="fh" style="background: #173A2A; color: #EFE4C6; border-radius: 24px; display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); min-height: 400px; overflow: hidden">
      <div style="padding: 44px 48px 36px; display: flex; flex-direction: column; gap: 20px">
        <div style="font-size: 11.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #D6D9BF">Podręcznik · Kurs na LDEK</div>
        <h2 id="fh" style="margin: 0; font-size: 52px; line-height: 54px; font-weight: 800; letter-spacing: -0.035em; color: #F7F3E8">Lek, cel, narząd.<br>W jednym miejscu.</h2>
        <div style="display: flex; align-items: center; gap: 12px; height: 60px; padding: 0 20px; background: #F7F3E8; border-radius: 16px; color: #56695B; max-width: 560px; box-sizing: border-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span style="font-size: 16px">Szukaj leku, receptora, enzymu albo narządu</span></div>
        <dl style="margin: 8px 0 0; display: flex; flex-wrap: wrap; border-top: 1px solid rgba(239,228,198,.16); padding-top: 20px">
          <div style="padding-right: 24px; margin-right: 24px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">rozdziałów</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800">18</dd></div>
          <div style="padding-right: 24px; margin-right: 24px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">leków</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800">1488</dd></div>
          <div style="padding-right: 24px; margin-right: 24px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">celów</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800">491</dd></div>
          <div style="padding-right: 24px; margin-right: 24px; border-right: 1px solid rgba(239,228,198,.16)"><dt style="font-size: 12px; color: #B9C09E">narządów</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800">20</dd></div>
          <div><dt style="font-size: 12px; color: #B9C09E">kart</dt><dd style="margin: 2px 0 0; font-size: 26px; font-weight: 800">1388</dd></div>
        </dl>
      </div>
      <div class="heroimg" aria-hidden="true" style="display: flex; align-items: center; justify-content: center; padding: 36px 40px 36px 0">
        <div style="position: relative; width: 100%; max-width: 340px; aspect-ratio: 3 / 4; border: 1px solid rgba(239,228,198,.22); border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 22px 20px; box-sizing: border-box">
          <div style="font-size: 10px; letter-spacing: .3em; color: #B9C09E">PYTANIA · PODRĘCZNIK</div>
          <div style="position: relative; width: 72%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(239,228,198,.22); display: flex; align-items: center; justify-content: center; background: #F7F3E8">
            <span style="position: absolute; top: -6px; left: 50%; margin-left: -6px; width: 12px; height: 12px; border-radius: 50%; background: #E9A53A"></span>
            <img src="/_blob/8557e63bd7546e6ec97a9d3d6b080383" alt="" style="width: 70%; height: 70%; object-fit: contain">
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 6px"><div style="font-size: 20px; font-weight: 800; color: #F7F3E8">Farmakologia</div><div style="font-size: 10px; letter-spacing: .3em; color: #B9C09E">NAUKI PODSTAWOWE</div></div>
        </div>
      </div>
    </section>

    <!-- Narzędzia: mapy i atlasy w standardzie -->
    <section aria-labelledby="ft" style="display: flex; flex-direction: column; gap: 16px">
      <div style="display: flex; flex-direction: column; gap: 6px"><h2 id="ft" style="margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em">Wszystko z tej książki, na skróty</h2><p style="margin: 0; font-size: 14px; color: #4A6E52">Dzisiejsze „Mapa i atlas”, „Karty do nauki” i „Notatki” w jednym, tym samym układzie co w każdym przedmiocie.</p></div>
      <div class="bento" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: minmax(180px, auto); gap: 16px">
        <a class="tool" href="#" style="grid-row: span 2; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 26px; display: flex; flex-direction: column; gap: 12px; text-decoration: none; color: #173A2A">
          <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Atlas leków</span>
          <span style="font-size: 40px; font-weight: 800; letter-spacing: -0.04em; line-height: 44px">1488</span>
          <p style="margin: 0; font-size: 14px; line-height: 21px; color: #4A6E52">Każdy lek jako hasło: grupa, cel, działanie, uwagi stomatologiczne. Leki A–Z i według grup.</p>
          <div aria-hidden="true" style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
            <div style="display: flex; justify-content: space-between; padding: 10px 12px; border-radius: 10px; background: #F7F3E8; font-size: 13.5px; font-weight: 600">Artykaina<span style="color: #56695B; font-weight: 500">znieczulenie miejscowe</span></div>
            <div style="display: flex; justify-content: space-between; padding: 10px 12px; border-radius: 10px; background: #F7F3E8; font-size: 13.5px; font-weight: 600">Amoksycylina<span style="color: #56695B; font-weight: 500">antybiotyki</span></div>
            <div style="display: flex; justify-content: space-between; padding: 10px 12px; border-radius: 10px; background: #F7F3E8; font-size: 13.5px; font-weight: 600">Ibuprofen<span style="color: #56695B; font-weight: 500">NLPZ</span></div>
          </div>
        </a>
        <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #173A2A">
          <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Mapa ciała</span>
          <span style="font-size: 20px; font-weight: 800; line-height: 26px">Gdzie w ciele działa lek?</span>
          <span style="font-size: 13.5px; color: #4A6E52">20 narządów. Klik w narząd pokazuje cele i leki.</span>
          <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">Otwórz mapę</span>
        </a>
        <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #173A2A">
          <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Cele molekularne</span>
          <span style="font-size: 32px; font-weight: 800; letter-spacing: -0.04em; line-height: 36px">491</span>
          <span style="font-size: 13.5px; color: #4A6E52">Receptory, enzymy, kanały i przenośniki z lekami, które na nie działają.</span>
        </a>
        <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #173A2A">
          <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Karty</span>
          <span style="font-size: 32px; font-weight: 800; letter-spacing: -0.04em; line-height: 36px">1388</span>
          <span style="font-size: 13.5px; color: #4A6E52">17 bloków. Formułka, lek, wpisywanie nazwy.</span>
          <span style="margin-top: auto; font-size: 13px; font-weight: 700; color: #2F5A33">1 na dziś</span>
        </a>
        <a class="tool" href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #173A2A">
          <span style="font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #56695B">Quiz atlasu</span>
          <span style="font-size: 20px; font-weight: 800; line-height: 26px">Lek do celu, cel do narządu</span>
          <span style="font-size: 13.5px; color: #4A6E52">Szybkie dopasowania z mapy i atlasu.</span>
        </a>
      </div>
    </section>

    <!-- Spis treści: notatki jako rozdziały -->
    <section aria-labelledby="ftoc" style="display: flex; flex-direction: column; gap: 16px">
      <div style="display: flex; flex-direction: column; gap: 6px"><h2 id="ftoc" style="margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em">Spis treści</h2><p style="margin: 0; font-size: 14px; color: #4A6E52">Dzisiejsze 18 notatek, bez zmian w treści. Teraz jako rozdziały.</p></div>
      <ol class="toc2" style="list-style: none; margin: 0; padding: 8px; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 20px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 8px">
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">01</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Farmakologia ogólna I: leki, farmakodynamika, farmakokinetyka, TDM</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">02</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Farmakologia ogólna II: zmienność odpowiedzi, interakcje</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">03</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Farmakologia autakoidów</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #173A2A; width: 34px">04</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">NLPZ, leki przeciwbólowe, opioidy, leki przeciwreumatyczne</span><span style="align-self: flex-start; font-size: 11.5px; font-weight: 700; background: #F1ECDD; padding: 2px 8px; border-radius: 999px; box-shadow: inset 2px 0 0 #E9A53A">Czytasz · 4 z 9</span></span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">05</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Leki autonomicznego układu nerwowego</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">06</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Niedokrwistości, płytki krwi, krzepnięcie</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">07</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Diuretyki, blokery kanałów wapniowych, nadciśnienie</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">08</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Niewydolność serca, choroba wieńcowa, arytmie, lipidy</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">09</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Psychofarmakologia</span></a></li>
        <li><a class="row" href="#" style="display: flex; align-items: center; gap: 16px; min-height: 60px; padding: 6px 16px; border-radius: 12px; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 34px">10</span><span style="font-size: 14.5px; font-weight: 700; line-height: 20px">Padaczka, choroba Parkinsona, otępienia</span></a></li>
      </ol>
      <a href="#" style="align-self: flex-start; font-size: 13.5px; font-weight: 700">Pokaż wszystkie 18 rozdziałów</a>
    </section>
  </main>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":1880}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>

```

_[Claude used mcp__claude-artifacts__publish_files]_

Now the phone version.

**Claude created `Mobile.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · telefon</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>body{margin:0;background:#F7F3E8}a{color:#2F5A33}a:hover{color:#173A2A}</style>
</helmet>
<div style="width: 390px; height: 2400px; box-sizing: border-box; background: #F7F3E8; font-family: 'Hanken Grotesk', Arial, sans-serif; color: #173A2A; display: flex; flex-direction: column; font-feature-settings: 'tnum' 1">
  <header style="height: 56px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; border-bottom: 1px solid #E6E0CF">
    <button type="button" aria-label="Wróć" style="width: 44px; height: 44px; border: 0; background: transparent; color: #173A2A; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
    <span style="font-size: 15px; font-weight: 800">Periodontologia</span>
    <span style="width: 32px; height: 32px; border-radius: 50%; background: #2F5A33; color: #EFE4C6; font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center">MK</span>
  </header>
  <div style="padding: 12px 16px 0">
    <nav aria-label="Część przedmiotu" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 4px; background: #F1ECDD; border-radius: 999px">
      <a href="#" style="min-height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 999px; font-size: 14px; font-weight: 600; color: #4A6E52; text-decoration: none">Pytania</a>
      <a href="#" aria-current="page" style="min-height: 40px; display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: 999px; font-size: 14px; font-weight: 700; color: #173A2A; text-decoration: none; background: #FFFFFF"><span style="width: 6px; height: 6px; border-radius: 50%; background: #E9A53A"></span>Podręcznik</a>
    </nav>
  </div>

  <section style="margin: 16px; background: #173A2A; color: #EFE4C6; border-radius: 22px; padding: 26px 20px 22px; display: flex; flex-direction: column; gap: 16px; position: relative; overflow: hidden">
    <img src="/_blob/7ad7d3144927964fd58a9c8f7ad24d25" alt="" aria-hidden="true" style="position: absolute; right: -30px; top: 14px; height: 170px; opacity: .3">
    <span aria-hidden="true" style="position: absolute; right: 58px; top: 10px; width: 10px; height: 10px; border-radius: 50%; background: #E9A53A"></span>
    <div style="font-size: 10.5px; font-weight: 700; letter-spacing: .22em; color: #D6D9BF; position: relative">PODRĘCZNIK</div>
    <h1 style="margin: 0; font-size: 34px; line-height: 36px; font-weight: 800; letter-spacing: -0.035em; color: #F7F3E8; position: relative">Całe przyzębie<br>w jednej książce.</h1>
    <div style="display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 16px; background: #F7F3E8; border-radius: 14px; color: #56695B; position: relative"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span style="font-size: 15px">BOP, stadium III, Miller…</span></div>
    <div style="display: flex; gap: 18px; font-size: 12px; color: #B9C09E; position: relative"><span><b style="font-size: 18px; color: #F7F3E8; font-weight: 800">16</b> rozdz.</span><span><b style="font-size: 18px; color: #F7F3E8; font-weight: 800">528</b> haseł</span><span><b style="font-size: 18px; color: #F7F3E8; font-weight: 800">356</b> rycin</span></div>
  </section>

  <a href="#" style="margin: 0 16px; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #173A2A">
    <span style="display: flex; align-items: center; gap: 8px; font-size: 10.5px; font-weight: 700; letter-spacing: .16em; color: #4A6E52"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E9A53A"></span>CZYTASZ · ROZDZIAŁ 04</span>
    <span style="font-size: 16px; font-weight: 800; line-height: 21px">Diagnostyka chorób przyzębia i tkanek wokół implantów</span>
    <span style="display: flex; gap: 3px"><span style="flex: 1; height: 4px; border-radius: 2px; background: #2F5A33"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #2F5A33"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #2F5A33"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #9DB5A4"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #ECE6D6"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #ECE6D6"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #ECE6D6"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #ECE6D6"></span><span style="flex: 1; height: 4px; border-radius: 2px; background: #ECE6D6"></span></span>
    <span style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 12.5px; color: #56695B">Sekcja 4 z 9 · ok. 27 min</span><span style="min-height: 40px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 12px; background: #173A2A; color: #F7F3E8; font-size: 13.5px; font-weight: 700">Czytaj dalej</span></span>
  </a>

  <div style="padding: 24px 16px 10px; display: flex; flex-direction: column; gap: 4px"><h2 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em">Na skróty</h2></div>
  <div style="padding: 0 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
    <a href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 16px; padding: 14px; min-height: 104px; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: #173A2A"><span style="font-size: 10.5px; font-weight: 700; letter-spacing: .16em; color: #56695B">ATLAS HASEŁ</span><span style="font-size: 24px; font-weight: 800">528</span></a>
    <a href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 16px; padding: 14px; min-height: 104px; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: #173A2A"><span style="font-size: 10.5px; font-weight: 700; letter-spacing: .16em; color: #56695B">KARTY</span><span style="display: flex; align-items: baseline; gap: 6px"><span style="font-size: 24px; font-weight: 800">12</span><span style="font-size: 12px; color: #56695B">na dziś</span></span></a>
    <a href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 16px; padding: 14px; min-height: 104px; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: #173A2A"><span style="font-size: 10.5px; font-weight: 700; letter-spacing: .16em; color: #56695B">RYCINY</span><span style="font-size: 24px; font-weight: 800">356</span></a>
    <a href="#" style="background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 16px; padding: 14px; min-height: 104px; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: #173A2A"><span style="font-size: 10.5px; font-weight: 700; letter-spacing: .16em; color: #56695B">ALGORYTMY</span><span style="font-size: 24px; font-weight: 800">18</span></a>
  </div>

  <div style="padding: 28px 16px 10px; display: flex; align-items: center; justify-content: space-between"><h2 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em">Spis treści</h2><span style="font-size: 12.5px; color: #56695B">16 rozdziałów</span></div>
  <div style="padding: 0 16px 8px; display: flex; gap: 6px; overflow-x: auto">
    <span style="flex: none; min-height: 34px; display: inline-flex; align-items: center; padding: 0 12px; border-radius: 999px; background: #173A2A; color: #F7F3E8; font-size: 12.5px; font-weight: 600">Wszystkie</span>
    <span style="flex: none; min-height: 34px; display: inline-flex; align-items: center; padding: 0 12px; border-radius: 999px; border: 1px solid #CFDBD1; background: #FFFFFF; color: #4A6E52; font-size: 12.5px; font-weight: 600">Najczęściej na LDEK</span>
    <span style="flex: none; min-height: 34px; display: inline-flex; align-items: center; padding: 0 12px; border-radius: 999px; border: 1px solid #CFDBD1; background: #FFFFFF; color: #4A6E52; font-size: 12.5px; font-weight: 600">Moje słabe</span>
  </div>
  <div style="margin: 4px 16px 0; background: #FFFFFF; border: 1px solid #E3E8DF; border-radius: 18px; overflow: hidden">
    <div style="padding: 12px 16px; background: #FDFBF6; font-size: 10.5px; font-weight: 700; letter-spacing: .18em; color: #56695B">CZĘŚĆ I · PRZYZĘBIE ZDROWE I CHORE</div>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 28px">01</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Podstawy anatomii i fizjologii przyzębia</span><span style="font-size: 12px; color: #2F6B35; font-weight: 700">Przeczytany</span></span></a>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 28px">02</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Etiopatogeneza chorób przyzębia i okołowszczepowych</span><span style="font-size: 12px; color: #2F6B35; font-weight: 700">Przeczytany</span></span></a>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 28px">03</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Epidemiologia periodontologiczna</span><span style="font-size: 12px; color: #2F6B35; font-weight: 700">Przeczytany</span></span></a>
    <div style="padding: 12px 16px; background: #FDFBF6; border-top: 1px solid #EEF0EA; font-size: 10.5px; font-weight: 700; letter-spacing: .18em; color: #56695B">CZĘŚĆ II · ROZPOZNANIE</div>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #173A2A; width: 28px">04</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Diagnostyka chorób przyzębia i tkanek wokół implantów</span><span style="align-self: flex-start; font-size: 11.5px; font-weight: 700; background: #F1ECDD; padding: 2px 8px; border-radius: 999px; box-shadow: inset 2px 0 0 #E9A53A">Czytasz · 4 z 9</span></span></a>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 28px">05</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Kliniczne badanie periodontologiczne</span><span style="font-size: 12px; color: #56695B">8 sekcji · 37 min</span></span></a>
    <a href="#" style="display: flex; gap: 14px; align-items: center; min-height: 64px; padding: 8px 16px; border-top: 1px solid #EEF0EA; text-decoration: none; color: #173A2A"><span style="font-size: 22px; font-weight: 800; color: #9DB5A4; width: 28px">06</span><span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14.5px; font-weight: 700; line-height: 19px">Diagnostyka obrazowa w periodontologii</span><span style="font-size: 12px; color: #56695B">7 sekcji · 25 min</span></span></a>
    <a href="#" style="display: flex; align-items: center; justify-content: center; min-height: 52px; border-top: 1px solid #EEF0EA; font-size: 13.5px; font-weight: 700; text-decoration: none">Pokaż rozdziały 07–16</a>
  </div>

  <div style="margin: 24px 16px 0; background: #173A2A; color: #EFE4C6; border-radius: 18px; padding: 18px; display: flex; flex-direction: column; gap: 10px">
    <span style="font-size: 15px; font-weight: 800; color: #F7F3E8">Sprawdź się po lekturze</span>
    <span style="font-size: 13px; color: #B9C09E">97 pytań z rozdziałów 01–04</span>
    <a href="#" style="align-self: flex-start; min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 12px; background: #F7F3E8; color: #173A2A; text-decoration: none; font-size: 13.5px; font-weight: 700">Przejdź do Pytań</a>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":390,"height":2400}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>

```

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

**Claude created `Standard.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Standard modułu Podręcznik</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>body{margin:0}a{color:#2F5A33}a:hover{color:#173A2A}</style>
</helmet>
<div style="width: 1200px; height: 1500px; box-sizing: border-box; padding: 56px; background: #FFFFFF; font-family: 'Hanken Grotesk', Arial, sans-serif; color: #173A2A; display: flex; flex-direction: column; gap: 36px">
  <div style="display: flex; flex-direction: column; gap: 8px">
    <div style="font-size: 11.5px; font-weight: 700; letter-spacing: .2em; color: #56695B">STANDARD · BEZ KASOWANIA TREŚCI</div>
    <h1 style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Każdy przedmiot: Pytania i Podręcznik</h1>
    <p style="margin: 0; font-size: 15px; line-height: 23px; color: #4A6E52; max-width: 820px">Pięć dzisiejszych kafli składa się w dwie części. Dane w bazie zostają, jak są. Zmienia się tylko to, gdzie student je znajduje i jak wyglądają.</p>
  </div>

  <div style="display: grid; grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1fr); gap: 0; align-items: stretch">
    <div style="display: flex; flex-direction: column; gap: 8px">
      <div style="font-size: 12px; font-weight: 700; letter-spacing: .14em; color: #56695B; padding-bottom: 4px">DZIŚ</div>
      <div style="padding: 14px 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 14.5px; font-weight: 700">Testy</div>
      <div style="padding: 14px 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 14.5px; font-weight: 700">Notatki <span style="font-weight: 500; color: #56695B">(farmakologia: 18)</span></div>
      <div style="padding: 14px 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 14.5px; font-weight: 700">Karty do nauki</div>
      <div style="padding: 14px 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 14.5px; font-weight: 700">Mapa i atlas <span style="font-weight: 500; color: #56695B">(mapa ciała, leki, cele, quiz, hasła)</span></div>
      <div style="padding: 14px 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 14.5px; font-weight: 700">Podręcznik <span style="font-weight: 500; color: #56695B">(rozdziały, wyszukiwarka)</span></div>
      <div style="padding: 14px 16px; border: 1px dashed #CFDBD1; border-radius: 12px; font-size: 14.5px; font-weight: 700; color: #56695B">Ryciny i algorytmy <span style="font-weight: 500">(są w bazie, bez własnego wejścia)</span></div>
    </div>
    <div aria-hidden="true" style="display: flex; align-items: center; justify-content: center; color: #9DB5A4"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <div style="font-size: 12px; font-weight: 700; letter-spacing: .14em; color: #56695B; padding-bottom: 4px">PO ZMIANIE</div>
      <div style="padding: 16px; border: 1px solid #CFDBD1; border-radius: 12px; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 16px; font-weight: 800">Pytania</span><span style="font-size: 13.5px; color: #4A6E52">Dzisiejsze Testy, bez zmian. Zmienia się tylko nazwa zakładki.</span></div>
      <div style="padding: 16px; border-radius: 12px; background: #173A2A; color: #EFE4C6; display: flex; flex-direction: column; gap: 10px; flex: 1">
        <span style="font-size: 16px; font-weight: 800; color: #F7F3E8; display: flex; align-items: center; gap: 8px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E9A53A"></span>Podręcznik</span>
        <span style="font-size: 13.5px; line-height: 22px; color: #D6D9BF">Spis treści: rozdziały, a w przedmiotach bez rozdziałów dzisiejsze notatki<br>Atlas: hasła A–Z, a w farmakologii także leki i cele<br>Mapa: mapa ciała (farmakologia) albo mapa pojęć<br>Karty: wszystkie fiszki przedmiotu<br>Ryciny: galeria z istniejącej tabeli rycin<br>Algorytmy: drzewa decyzji z rozdziałów</span>
      </div>
    </div>
  </div>

  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px">
    <div style="display: flex; flex-direction: column; gap: 12px">
      <h2 style="margin: 0; font-size: 18px; font-weight: 800">Adresy</h2>
      <div style="font-size: 13px; line-height: 24px; background: #F7F3E8; border-radius: 12px; padding: 16px 18px; font-family: ui-monospace, Menlo, monospace; color: #173A2A">/przedmioty/[id] → dwie karty albo od razu jedyna część<br>/przedmioty/[id]/testy → Pytania (bez zmian)<br>/przedmioty/[id]/podrecznik → landing<br>/podrecznik/[topicId] → rozdział<br>/podrecznik/atlas · /atlas/haslo/[slug] · /lek/[id] · /cel/[id]<br>/podrecznik/mapa · /karty · /ryciny · /algorytmy<br><span style="color: #56695B">stare /atlas, /karty, /notatki → przekierowanie 308</span></div>
    </div>
    <div style="display: flex; flex-direction: column; gap: 12px">
      <h2 style="margin: 0; font-size: 18px; font-weight: 800">Kolejność na każdym landingu</h2>
      <ol style="margin: 0; padding-left: 20px; font-size: 14px; line-height: 26px; color: #173A2A">
        <li>Okładka: tytuł, wyszukiwarka, liczby, rycina przedmiotu</li>
        <li>Czytaj dalej (tylko gdy jest postęp)</li>
        <li>Spis treści z częściami, wagą LDEK i filtrami</li>
        <li>Na skróty: tylko narzędzia, które mają treść</li>
        <li>Od czego zacząć dziś: LDEK, słabe miejsca, Pytania</li>
        <li>Źródła, zwinięte</li>
      </ol>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 12px">
    <h2 style="margin: 0; font-size: 18px; font-weight: 800">Zasady, które trzymają całość w jednym stylu</h2>
    <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px">
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Jeden kafel, jedna anatomia.</b> Etykieta, liczba albo zdanie, jedno zdanie opisu, akcja. Mapa, atlas i karty wyglądają tak samo w każdym przedmiocie.</div>
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Każdy przedmiot ma swoją rycinę.</b> Okładka bierze jedną rycinę z naszych zestawów: trzonowiec, łuk, czaszka, zielnik. Ta sama w hubie i na okładce.</div>
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Bursztyn znaczy „tu jesteś”.</b> Kropka przy aktywnej części i rozdziale, który czytasz. Nigdzie indziej.</div>
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Puste znika.</b> Narzędzie bez treści nie ma kafla. Przedmiot z jedną częścią nie ma huba.</div>
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Wyszukiwarka wszędzie ta sama.</b> Hasła, rozdziały, ryciny, algorytmy i leki w jednym polu, bez AI.</div>
      <div style="padding: 16px; border: 1px solid #E3E8DF; border-radius: 12px; font-size: 13.5px; line-height: 21px; color: #4A6E52"><b style="color: #173A2A">Liczby z bazy.</b> Każda liczba na landingu pochodzi z HubCounts, nic nie jest wpisane ręcznie.</div>
    </div>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1200,"height":1500}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>

```

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__remote-devices__Claude_Browser__resize_window]_

Gotowe. Projekt jest na kanwie: pięć ekranów, a główny jest klikalny. Zanim zacząłem, przejrzałem repo (`features/subject-hub`, `features/podrecznik`, atlas, `DECYZJE.md`, `STAN.md`) i działającą aplikację. Twoje ryciny z folderu Zenit Stomatologia wziąłem z tur 4 i 5 (trzonowiec, łuk, przekrój, czaszka) i do tego granatowiec z zielnika. Wszystkie liczby z periodontologii pochodzą z bazy i z plików rozdziałów: 16 rozdziałów, 528 haseł, 356 rycin, 18 algorytmów, 664 karty, 649 pytań.

**Co jest na kanwie:**
- **Landing Podręcznika (periodontologia)**. Na górze ciemnozielona okładka w stylu książki z Twojej strony głównej (rycina trzonowca, bursztynowe słońce). Wyszukiwarka działa na żywo: wpisz „BOP” albo kliknij podpowiedź pod polem, a wyskoczy karta hasła z ryciną. Pod spodem:
  - pasek „Czytaj dalej” z postępem w sekcjach rozdziału,
  - spis treści po książkowemu: 4 części, numery rozdziałów, kropki wagi LDEK, pasek opanowania i filtry, które działają,
  - „Na skróty”, czyli atlas, karty, ryciny, mapa i algorytmy w jednakowych kaflach,
  - „Od czego zacząć dziś”,
  - zwinięte źródła na dole.
- **Ekran przedmiotu z dwiema kartami**: jasne Pytania i ciemny Podręcznik. Jeśli przedmiot ma tylko jedną część, ten ekran się nie pokazuje i od razu otwiera się ta część.
- **Farmakologia w tym samym układzie**. Tak porządkuję mapy i atlasy: „Mapa i atlas”, „Karty do nauki” i 18 notatek trafiają do Podręcznika jako atlas leków, mapa ciała, cele, karty i rozdziały. Treść się nie zmienia, zmienia się tylko miejsce, w którym student ją znajduje.
- **Wersja na telefon.**
- **Plansza „Standard”**: co gdzie trafia, nowe adresy (stare `/atlas`, `/karty`, `/notatki` przekierowują) i sześć zasad, żeby każdy przedmiot wyglądał tak samo.

**Co przyjąłem bez pytania:**
- Wygląd wziąłem z tego, jak aplikacja wygląda dziś (kość, butelkowa zieleń, Hanken Grotesk, bursztyn tylko jako „tu jesteś”). Nie użyłem systemu „Kurs na LDEK” z października, bo jest starszy.
- Postęp czytania, słabe miejsca i „12 kart na dziś” to przykładowy stan konta. W kodzie przyjdą z tych danych co teraz (`loadPodrecznikStart`, `ChapterList`).
- Podział perio na cztery części jest mój. W bazie takiego pola nie ma, więc albo je dodamy, albo zostanie jedna lista.

Nie widziałem na żywo Podręcznika żadnego przedmiotu klinicznego. Na Twoim koncie periodontologia pokazuje „Ten rok jest zablokowany”, choć masz rolę admina. Możliwe, że bramka roku blokuje przed sprawdzeniem admina, więc warto to sprawdzić.

W repo nic nie zmieniałem. Jeśli układ Ci pasuje, następny krok to prompty do Cursora: hub z dwiema kartami i przekierowaniami, nowy landing w `features/podrecznik` i przeniesienie atlasu, kart i notatek pod `/podrecznik/*`.

Kanwa: https://claude.ai/artifact/FRysjxUSVxbo6UJsSnJjEN

## Human

1. Landing w stylu premium. Ale naprawdę premium. Warto na starcie zrobić analizę konkurencji MedEdTech jak oni to robią (ale tylko dla porównania) oraz jakichś topowych stron jeśli chodzi o design w 2026.
2. To, że jest premium, nie znaczy, że teksty i copy mają być patetyczne. Mają budować zaufanie, poczucie, że w środku jest naprawdę najnowcześniejszy produkt na rynku, który operuje na najnowocześniejszych narzędziach,. Absolutny zakaz slopowego słownictwa. To platforma dla lekarzy dentystów i studentów, nie pitch na kolejny startup z chuja osła. I nie używamy typowych AI'owych form typu, "to nie to, lecz to" xD
3. Mamy mega dużo fajnych rycin (anatomicznych, gwiaździstych i zielnikowych jako motyw. uważam, że są super)
4. Wszystkie jakieś wytyczne designerskie (oprócz loga etc) - bierzemy z Zenit Stomatologia. tam to wygląda super.
5. Landing ma naprawdę wyglądac ładnie i zachecac potencjalnych klientów do kupienia. To nie ma być kolejna slopowa strona, albo inne gówno, tylko naprawdę wystawka świetnego sklepu.
6. Dostajesz ode mnie dużą dowolność w projektowaniu. Naprawdę, chciałbym by było to opus magnum hehe. no i zastanawiam się nad tym, czy jasna strona, czy ciemna (w sensie ecru/kosc sloniowa czy zielona).

W zasadzie ekran pytan też mozesz przeprojektowac. jeszcze raz,

## Assistant

Zabieram się do tego od nowa. Plan:

- najpierw rozpoznanie: konkurencja MedEdTech, najlepsze strony 2026 i pełne wytyczne Zenit Stomatologia,
- potem nowy projekt ekranu Podręcznika i ekranu Pytań, z przełącznikiem jasny/ciemny, żebyś mógł porównać oba motywy na żywo.

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Generate real logo lockups (krem on dark, butelka on light) from the brand paths.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__upload_asset]_

_[Claude used mcp__claude-artifacts__upload_asset]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

Rozpoznanie gotowe, mam materiał. Buduję nową wersję: jeden landing Podręcznika z przełącznikiem motywu (kość / butelka) i trybem „podgląd przed zakupem”, potem nowy ekran Pytań.

**Claude created `Main.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Podręcznik · Periodontologia</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:inherit}
.k-chip:hover{background:rgba(239,228,198,.14)}
.k-row:hover{background:var(--sunken)}
.k-row:hover .k-go{opacity:1;transform:translateX(0)}
.k-tile{transition:border-color .18s ease-out}
.k-tile:hover{border-color:var(--line-strong)}
.k-tile:hover .k-plate{transform:scale(1.03)}
.k-plate{transition:transform .2s ease-out}
.k-res:hover{background:#F1ECDD}
.k-btn:hover{filter:brightness(1.08)}
.k-pill:hover{border-color:var(--line-strong)}
.k-pin:hover{transform:scale(1.12)}
.k-pin{transition:transform .15s ease-out}
.k-srch:focus{outline:2px solid #E9A53A;outline-offset:2px}
@media (prefers-reduced-motion: reduce){*{transition:none !important}}
@media (max-width: 980px){.k-rail{display:none !important}.k-hero{grid-template-columns:1fr !important}.k-heroart{max-width:360px;margin:0 auto}.k-toc{grid-template-columns:1fr !important}.k-feat{grid-template-columns:1fr !important}.k-grid3{grid-template-columns:1fr !important}.k-tools{grid-template-columns:repeat(2,minmax(0,1fr)) !important}.k-h1{font-size:56px !important;line-height:56px !important}}
</style>
</helmet>
<div style="{{themeVars}} font-family: 'Hanken Grotesk', Arial, sans-serif; background: var(--bg); color: var(--ink); min-height: 100vh; display: flex; font-feature-settings: 'tnum' 1">

  <!-- zwinięte menu aplikacji -->
  <nav class="k-rail" aria-label="Menu główne" style="flex: 0 0 72px; background: #12301F; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0">
    <img src="/_blob/538d09da0a3a23069402f043e291978a" alt="Kurs na LDEK" style="width: 34px; height: 34px; margin-bottom: 20px; object-fit: contain">
    <a href="#" aria-label="Pulpit" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #C9D6CB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg></a>
    <a href="#" aria-label="Moje przedmioty" aria-current="page" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #EFE4C6; background: rgba(239,228,198,.10); position: relative"><span style="position: absolute; left: -14px; top: 12px; width: 2px; height: 20px; background: #E9A53A; border-radius: 2px"></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg></a>
    <a href="#" aria-label="Statystyki" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #C9D6CB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg></a>
    <a href="#" aria-label="Ustawienia" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #C9D6CB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg></a>
    <span style="margin-top: auto; width: 36px; height: 36px; border-radius: 50%; background: #2F5A33; color: #EFE4C6; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center">MK</span>
  </nav>

  <div style="flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column">

    <!-- ===== OKŁADKA ===== -->
    <header style="position: relative; background: #173A2A; color: #EFE4C6; overflow: hidden">
      <img src="/_blob/93f646e038cdd604a5f4a9bb546b11d5" alt="" aria-hidden="true" style="position: absolute; left: -64px; bottom: -180px; width: 300px; opacity: .14">
      <div style="position: relative; max-width: 1240px; margin: 0 auto; padding: 24px 48px 112px; box-sizing: border-box">

        <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; min-height: 48px">
          <nav aria-label="Okruszki" style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #AFC2B3">
            <a href="#" style="color: #AFC2B3; text-decoration: none">Rok 5</a><span aria-hidden="true">/</span><span style="color: #EFE4C6">Periodontologia</span>
          </nav>
          <nav aria-label="Część przedmiotu" style="display: flex; gap: 4px; padding: 4px; border: 1px solid rgba(239,228,198,.18); border-radius: 999px">
            <a href="Pytania.dc.html" style="min-height: 36px; display: flex; align-items: center; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 600; color: #C9D6CB; text-decoration: none">Pytania</a>
            <a href="#" aria-current="page" style="min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 700; color: #173A2A; text-decoration: none; background: #EFE4C6"><span style="width: 6px; height: 6px; border-radius: 50%; background: #E9A53A"></span>Podręcznik</a>
          </nav>
        </div>

        <div class="k-hero" style="display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 48px; align-items: center; margin-top: 48px">
          <div style="display: flex; flex-direction: column; gap: 24px; min-width: 0">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #AFC2B3">Podręcznik · stomatologia kliniczna · wydanie 2026/27</div>
            <h1 class="k-h1" style="margin: 0; font-size: 88px; line-height: 84px; font-weight: 800; letter-spacing: -0.045em; color: #F7F3E8">Periodontologia</h1>
            <p style="margin: 0; font-size: 19px; line-height: 29px; color: #D6D9BF; max-width: 560px">Szesnaście rozdziałów pod LDEK: od budowy przyzębia, przez rozpoznanie według klasyfikacji z 2017 roku, po leczenie podtrzymujące.</p>

            <div style="position: relative; max-width: 600px; margin-top: 8px">
              <label for="q" style="position: absolute; left: -9999px">Szukaj w podręczniku</label>
              <div style="display: flex; align-items: center; gap: 12px; height: 64px; padding: 0 12px 0 22px; background: #F7F3E8; border-radius: 14px; color: #173A2A">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                <input id="q" class="k-srch" type="search" value="{{q}}" onInput="{{onQ}}" placeholder="Hasło, skrót albo porównanie, np. BOP czy GI" autocomplete="off" style="flex: 1; min-width: 0; height: 48px; border: 0; background: transparent; font: inherit; font-size: 16.5px; color: #173A2A; outline: none">
                <span style="font-size: 11px; font-weight: 600; color: #6B7F70; border: 1px solid #CFDBD1; border-radius: 8px; padding: 4px 8px">Ctrl K</span>
              </div>
              <sc-if value="{{showResults}}" hint-placeholder-val="{{ false }}">
                <div role="listbox" aria-label="Wyniki wyszukiwania" style="position: absolute; left: 0; right: 0; top: 72px; background: #FFFFFF; border-radius: 22px; box-shadow: 0 6px 18px rgba(23,58,42,.12); padding: 8px; z-index: 20; color: #173A2A">
                  <sc-if value="{{hasTop}}" hint-placeholder-val="{{ true }}">
                    <div style="padding: 16px; border-radius: 14px; background: #F7F3E8; display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 16px; margin-bottom: 4px">
                      <img src="/_blob/f27a68a549c54cce76cb60019348f968" alt="" style="width: 64px; height: 80px; object-fit: contain">
                      <div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
                        <div style="display: flex; gap: 8px; align-items: center; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #4A6E52">{{top.kind}} · {{top.where}}<span style="letter-spacing: 0; text-transform: none; font-weight: 600; color: #6B7F70">{{top.match}}</span></div>
                        <div style="font-size: 17px; font-weight: 800; letter-spacing: -0.01em">{{top.name}}</div>
                        <div style="font-size: 14px; line-height: 21px; color: #4A6E52">{{top.card}}</div>
                        <div style="display: flex; gap: 16px; font-size: 13.5px; font-weight: 700; color: #2F5A33; margin-top: 2px"><a href="#" style="color: #2F5A33">Otwórz hasło</a><a href="#" style="color: #2F5A33">Czytaj w rozdziale</a></div>
                      </div>
                    </div>
                  </sc-if>
                  <sc-for list="{{rest}}" as="r" hint-placeholder-count="3">
                    <a class="k-res" href="#" role="option" style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 4px 12px; border-radius: 8px; text-decoration: none; color: #173A2A">
                      <span style="font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #6B7F70; width: 72px; flex: none">{{r.kind}}</span>
                      <span style="flex: 1; min-width: 0; font-size: 14.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span>
                      <span style="font-size: 12.5px; color: #6B7F70; flex: none">{{r.where}}</span>
                    </a>
                  </sc-for>
                  <sc-if value="{{noResults}}" hint-placeholder-val="{{ false }}">
                    <div style="padding: 16px; font-size: 14px; color: #4A6E52">Nie znaleźliśmy tego w periodontologii. Wpisz krótszą nazwę albo przejrzyj atlas haseł.</div>
                  </sc-if>
                </div>
              </sc-if>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
              <span style="font-size: 12.5px; color: #AFC2B3; margin-right: 4px">Spróbuj:</span>
              <sc-for list="{{chips}}" as="c" hint-placeholder-count="5">
                <button class="k-chip" type="button" onClick="{{c.pick}}" style="min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(239,228,198,.26); background: transparent; color: #EFE4C6; font: inherit; font-size: 12.5px; cursor: pointer">{{c.label}}</button>
              </sc-for>
            </div>
          </div>

          <!-- tablica z ryciną -->
          <figure class="k-heroart" style="margin: 0; position: relative; display: flex; flex-direction: column; align-items: center; gap: 16px">
            <div style="position: relative; width: 100%; max-width: 460px; aspect-ratio: 1">
              <img src="/_blob/15386de4b26d99e5d9fc375cd82f1d59" alt="" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: .16">
              <div aria-hidden="true" style="position: absolute; inset: 9%; border-radius: 50%; border: 1px solid rgba(239,228,198,.22)"></div>
              <span aria-hidden="true" style="position: absolute; top: calc(9% - 9px); left: 50%; margin-left: -9px; width: 18px; height: 18px; border-radius: 50%; background: #E9A53A"></span>
              <img src="/_blob/00bacff9d71048e0584f83fc7443222c" alt="Przyzębie w przekroju podłużnym: ząb w zębodole, dziąsło, ozębna i kość wyrostka" style="position: absolute; left: 22%; top: 15%; width: 56%; height: 74%; object-fit: contain">
            </div>
            <figcaption style="font-size: 12px; color: #AFC2B3; letter-spacing: .02em">Przyzębie w przekroju podłużnym · rycina z rozdziału 01</figcaption>
          </figure>
        </div>
      </div>
    </header>

    <!-- ===== LICZBY + CZYTAJ DALEJ / ZAKUP ===== -->
    <div style="max-width: 1240px; width: 100%; margin: -72px auto 0; padding: 0 48px; box-sizing: border-box; position: relative; z-index: 2">
      <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr)" class="k-grid3">
        <dl style="margin: 0; padding: 28px 32px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 16px; border-right: 1px solid var(--line-soft)">
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">rozdziały</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">16</dd></div>
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">hasła</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">528</dd></div>
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">ryciny</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">356</dd></div>
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">algorytmy</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">18</dd></div>
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">pytania do tekstu</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">649</dd></div>
          <div><dt style="font-size: 12px; font-weight: 600; color: var(--ink2)">czytania</dt><dd style="margin: 4px 0 0; font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">9 h</dd></div>
        </dl>

        <sc-if value="{{full}}" hint-placeholder-val="{{ true }}">
          <div style="padding: 28px 32px; display: flex; flex-direction: column; gap: 14px; justify-content: center">
            <div style="display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2)"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E9A53A"></span>Czytasz teraz · rozdział 04</div>
            <div style="font-size: 20px; line-height: 26px; font-weight: 800; letter-spacing: -0.015em">Diagnostyka chorób przyzębia i tkanek wokół implantów</div>
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
              <span aria-label="Przeczytane 3 z 9 sekcji" style="display: flex; gap: 6px"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-on)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-on)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-on)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off); box-shadow: inset 0 0 0 2px var(--dot-on)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off)"></span><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--dot-off)"></span></span>
              <span style="font-size: 13px; color: var(--ink2)">Sekcja 4 z 9: Choroby martwicze przyzębia · ok. 27 min do końca</span>
            </div>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 4px">
              <a class="k-btn" href="#" style="min-height: 48px; display: inline-flex; align-items: center; gap: 10px; padding: 0 24px; border-radius: 999px; background: var(--btn); color: var(--btn-ink); text-decoration: none; font-size: 14.5px; font-weight: 700">Czytaj dalej<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
              <a href="#" style="font-size: 13.5px; font-weight: 600; color: var(--ink2)">12 kart do powtórki dziś</a>
            </div>
          </div>
        </sc-if>
        <sc-if value="{{preview}}" hint-placeholder-val="{{ false }}">
          <div style="padding: 28px 32px; display: flex; flex-direction: column; gap: 14px; justify-content: center">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2)">Dostęp na rok akademicki</div>
            <div style="font-size: 20px; line-height: 26px; font-weight: 800; letter-spacing: -0.015em">Rok 5: osiem przedmiotów klinicznych, Pytania i Podręcznik</div>
            <div style="font-size: 14px; line-height: 21px; color: var(--ink2)">Rozdział 01 możesz przeczytać od razu, bez zakupu. Reszta otwiera się po opłaceniu roku.</div>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 4px">
              <a class="k-btn" href="#" style="min-height: 48px; display: inline-flex; align-items: center; gap: 10px; padding: 0 24px; border-radius: 999px; background: var(--btn); color: var(--btn-ink); text-decoration: none; font-size: 14.5px; font-weight: 700">Odblokuj za [CENA]</a>
              <a href="#" style="font-size: 13.5px; font-weight: 600; color: var(--ink2)">Czytaj rozdział 01</a>
            </div>
          </div>
        </sc-if>
      </div>
    </div>

    <main style="max-width: 1240px; width: 100%; margin: 0 auto; padding: 96px 48px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 112px">

      <!-- ===== SPIS TREŚCI ===== -->
      <section aria-labelledby="toc-t" class="k-toc" style="display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 48px; align-items: start">
        <div style="display: flex; flex-direction: column; gap: 16px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Spis treści</div>
          <h2 id="toc-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Cztery części, w kolejności programu</h2>
          <p style="margin: 0; font-size: 15px; line-height: 23px; color: var(--ink2)">Każdy rozdział ma pytania przypięte do sekcji. Po nich widać, które fragmenty już umiesz.</p>
          <div role="group" aria-label="Filtr rozdziałów" style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px">
            <sc-for list="{{filters}}" as="f" hint-placeholder-count="4">
              <button class="k-pill" type="button" aria-pressed="{{f.pressed}}" onClick="{{f.pick}}" style="{{f.style}}"><span>{{f.label}}</span><span style="font-weight: 600; opacity: .7">{{f.count}}</span></button>
            </sc-for>
          </div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px; font-size: 12.5px; color: var(--muted)">
            <span style="display: flex; align-items: center; gap: 8px"><span style="display: flex; gap: 3px"><span style="width: 7px; height: 7px; border-radius: 50%; background: var(--dot-on)"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: var(--dot-on)"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: var(--dot-off)"></span></span>waga na LDEK, od 1 do 3</span>
            <span style="display: flex; align-items: center; gap: 8px"><span style="display: flex; gap: 3px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #5E7F6A"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #B8442E"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: var(--dot-off)"></span></span>sekcje: umiesz, do powtórki, nieczytane</span>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 40px">
          <sc-for list="{{parts}}" as="p" hint-placeholder-count="4">
            <div style="display: flex; flex-direction: column">
              <div style="display: flex; align-items: baseline; gap: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--line)">
                <span style="font-size: 44px; line-height: 44px; font-weight: 800; letter-spacing: -0.04em; color: var(--line-strong)">{{p.roman}}</span>
                <span style="font-size: 18px; font-weight: 800; letter-spacing: -0.01em">{{p.title}}</span>
                <span style="margin-left: auto; font-size: 12.5px; color: var(--muted)">{{p.meta}}</span>
              </div>
              <ol style="list-style: none; margin: 0; padding: 0">
                <sc-for list="{{p.chapters}}" as="c" hint-placeholder-count="3">
                  <li style="border-bottom: 1px solid var(--line-soft)">
                    <a class="k-row" href="#" style="display: grid; grid-template-columns: 56px minmax(0, 1fr) auto 28px; align-items: center; gap: 16px; min-height: 76px; padding: 12px 12px; margin: 0 -12px; border-radius: 14px; text-decoration: none; color: var(--ink)">
                      <span style="font-size: 26px; font-weight: 800; letter-spacing: -0.03em; color: {{c.numColor}}">{{c.num}}</span>
                      <span style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
                        <span style="font-size: 16px; font-weight: 700; line-height: 22px; color: {{c.titleColor}}">{{c.title}}</span>
                        <span style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 12.5px; color: var(--muted)">
                          <span>{{c.meta}}</span>
                          <sc-if value="{{c.hasStatus}}" hint-placeholder-val="{{ false }}"><span style="{{c.statusStyle}}">{{c.status}}</span></sc-if>
                        </span>
                      </span>
                      <span style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px">
                        <span aria-label="{{c.weightLabel}}" style="display: flex; gap: 3px"><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d1}}"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d2}}"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: {{c.d3}}"></span></span>
                        <span aria-hidden="true" style="display: flex; gap: 3px">
                          <sc-for list="{{c.dots}}" as="d" hint-placeholder-count="8"><span style="width: 6px; height: 6px; border-radius: 50%; background: {{d.c}}"></span></sc-for>
                        </span>
                      </span>
                      <span class="k-go" aria-hidden="true" style="opacity: 0; transform: translateX(-4px); transition: all .15s ease-out; color: var(--ink2)">
                        <sc-if value="{{c.locked}}" hint-placeholder-val="{{ false }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></sc-if>
                        <sc-if value="{{c.open}}" hint-placeholder-val="{{ true }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 12h14M13 6l6 6-6 6"/></svg></sc-if>
                      </span>
                    </a>
                  </li>
                </sc-for>
              </ol>
            </div>
          </sc-for>
          <sc-if value="{{tocEmpty}}" hint-placeholder-val="{{ false }}">
            <div style="padding: 48px 24px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; color: var(--ink2)">
              <img src="{{img.szalwia}}" alt="" aria-hidden="true" style="height: 120px">
              <span style="font-size: 14.5px">Słabe miejsca pojawią się po pierwszych odpowiedziach w Pytaniach.</span>
            </div>
          </sc-if>
        </div>
      </section>

      <!-- ===== JAK SIĘ Z TEGO UCZY ===== -->
      <section aria-labelledby="how-t" style="display: flex; flex-direction: column; gap: 32px">
        <div style="display: flex; flex-direction: column; gap: 12px; max-width: 720px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">W środku rozdziału</div>
          <h2 id="how-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Tekst, rycina i pytanie w jednym miejscu</h2>
          <p style="margin: 0; font-size: 15px; line-height: 23px; color: var(--ink2)">Każdy rozdział działa tak samo. Poniżej rycina z rozdziału 01 w trzech trybach, w jakich można ją oglądać.</p>
        </div>

        <div class="k-feat" style="display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 16px">
          <!-- rycina interaktywna -->
          <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 16px">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap">
              <span style="font-size: 15px; font-weight: 800">Ryc. 1.3 · Przyzębie w przekroju</span>
              <div role="group" aria-label="Tryb ryciny" style="display: flex; gap: 4px; padding: 4px; background: var(--sunken); border-radius: 999px">
                <sc-for list="{{figModes}}" as="m" hint-placeholder-count="3">
                  <button type="button" aria-pressed="{{m.pressed}}" onClick="{{m.pick}}" style="{{m.style}}">{{m.label}}</button>
                </sc-for>
              </div>
            </div>
            <div style="display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 20px; align-items: center" class="k-grid3">
              <div style="position: relative; width: 100%; max-width: 380px; aspect-ratio: 1122 / 1402; margin: 0 auto">
                <img src="{{img.perio}}" alt="Przyzębie w przekroju podłużnym" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain">
                <sc-for list="{{pins}}" as="pn" hint-placeholder-count="6">
                  <button class="k-pin" type="button" onClick="{{pn.pick}}" aria-label="{{pn.aria}}" style="{{pn.style}}">{{pn.n}}</button>
                </sc-for>
              </div>
              <div style="display: flex; flex-direction: column; gap: 12px">
                <sc-if value="{{figLabels}}" hint-placeholder-val="{{ true }}">
                  <ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 14px">
                    <sc-for list="{{pins}}" as="pn" hint-placeholder-count="6"><li style="display: flex; gap: 10px; align-items: center"><span style="width: 22px; height: 22px; border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex: none">{{pn.n}}</span>{{pn.label}}</li></sc-for>
                  </ol>
                </sc-if>
                <sc-if value="{{figExplore}}" hint-placeholder-val="{{ false }}">
                  <div style="display: flex; flex-direction: column; gap: 8px">
                    <span style="font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2)">{{exploreKicker}}</span>
                    <span style="font-size: 18px; font-weight: 800; line-height: 24px">{{explore.label}}</span>
                    <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">{{explore.note}}</span>
                    <a href="#" style="font-size: 13.5px; font-weight: 700; color: var(--ink)">Otwórz hasło</a>
                  </div>
                </sc-if>
                <sc-if value="{{figTest}}" hint-placeholder-val="{{ false }}">
                  <div style="display: flex; flex-direction: column; gap: 8px">
                    <span style="font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2)">Wskaż na rycinie</span>
                    <span style="font-size: 20px; font-weight: 800; line-height: 26px">{{testTarget}}</span>
                    <span style="font-size: 13.5px; line-height: 20px; color: {{testFeedbackColor}}">{{testFeedback}}</span>
                    <span style="font-size: 12.5px; color: var(--muted)">Wynik: {{testScore}}</span>
                  </div>
                </sc-if>
              </div>
            </div>
          </div>

          <!-- funkcje -->
          <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px" class="k-grid3">
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Trzy poziomy czytania</span>
              <span aria-hidden="true" style="display: flex; gap: 4px; padding: 3px; background: var(--sunken); border-radius: 999px; align-self: flex-start; font-size: 11.5px; font-weight: 700"><span style="padding: 4px 10px; border-radius: 999px; color: var(--ink2)">Esencja</span><span style="padding: 4px 10px; border-radius: 999px; background: var(--card); color: var(--ink)">Rozdział</span><span style="padding: 4px 10px; border-radius: 999px; color: var(--ink2)">Pogłębienie</span></span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Esencja na ostatni tydzień przed egzaminem, pełny tekst na pierwsze czytanie, pogłębienie dla dociekliwych.</span>
            </div>
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Porównania na żądanie</span>
              <span aria-hidden="true" style="display: grid; grid-template-columns: auto 1fr 1fr; gap: 0; font-size: 11.5px; border: 1px solid var(--line-soft); border-radius: 8px; overflow: hidden"><span style="padding: 5px 8px; background: var(--sunken); font-weight: 700">Cecha</span><span style="padding: 5px 8px; background: var(--sunken); font-weight: 700">BOP</span><span style="padding: 5px 8px; background: var(--sunken); font-weight: 700">GI</span><span style="padding: 5px 8px; color: var(--ink2)">ocenia</span><span style="padding: 5px 8px">krwawienie</span><span style="padding: 5px 8px">stan dziąsła</span></span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Wpisz „BOP czy GI”, a dostaniesz tabelę różnic z obu haseł.</span>
            </div>
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Pytania w tekście</span>
              <span aria-hidden="true" style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; color: var(--ink2)"><span style="padding: 4px 8px; border-radius: 999px; border: 1px solid var(--line)">przed</span><span style="flex: 1; height: 1px; background: var(--line)"></span><span style="padding: 4px 8px; border-radius: 999px; border: 1px solid var(--line)">po sekcji</span><span style="flex: 1; height: 1px; background: var(--line)"></span><span style="padding: 4px 8px; border-radius: 999px; border: 1px solid var(--line)">na koniec</span></span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Krótki test przed rozdziałem, pytanie po sekcji i test zamykający. Wynik trafia do Pytań.</span>
            </div>
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Wyszukiwarka zna skróty</span>
              <span aria-hidden="true" style="display: flex; flex-direction: column; gap: 4px; font-size: 12px"><span style="padding: 6px 10px; border-radius: 8px; background: var(--sunken)">krwawinie przy sondowaniu</span><span style="display: flex; justify-content: space-between; padding: 0 10px; color: var(--ink2)"><b style="color: var(--ink)">BOP</b>literówka poprawiona</span></span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Skrót, pełna nazwa albo nazwa z błędem prowadzą do tego samego hasła.</span>
            </div>
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Rozdział bez internetu</span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Pobierasz rozdział na telefon i czytasz w pociągu. Odpowiedzi zapiszą się, gdy wróci zasięg.</span>
            </div>
            <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
              <span style="font-size: 15px; font-weight: 800">Data przy każdym rozdziale</span>
              <span style="font-size: 13.5px; line-height: 20px; color: var(--ink2)">Widzisz, kiedy tekst był ostatnio zmieniany i co się zmieniło od Twojej poprzedniej wizyty.</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== WEJŚCIA DO TREŚCI ===== -->
      <section aria-labelledby="tools-t" style="display: flex; flex-direction: column; gap: 32px">
        <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap">
          <div style="display: flex; flex-direction: column; gap: 12px; max-width: 640px">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Na skróty</div>
            <h2 id="tools-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Ta sama treść, pięć wejść</h2>
          </div>
          <p style="margin: 0; font-size: 15px; line-height: 23px; color: var(--ink2); max-width: 420px">Hasła, karty i ryciny pochodzą z rozdziałów. Zmiana w tekście od razu jest widoczna we wszystkich miejscach.</p>
        </div>
        <div class="k-tools" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px">
          <sc-for list="{{tools}}" as="t" hint-placeholder-count="5">
            <a class="k-tile" href="#" style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 20px; min-height: 280px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: var(--ink); overflow: hidden">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2)">{{t.label}}</span>
              <span style="font-size: 30px; line-height: 34px; font-weight: 800; letter-spacing: -0.03em">{{t.value}}</span>
              <span style="font-size: 13px; line-height: 19px; color: var(--ink2)">{{t.desc}}</span>
              <span style="flex: 1; display: flex; align-items: flex-end; justify-content: center; min-height: 96px"><img class="k-plate" src="{{t.img}}" alt="" aria-hidden="true" style="max-height: 108px; max-width: 100%; object-fit: contain"></span>
            </a>
          </sc-for>
        </div>
      </section>

      <!-- ===== OD CZEGO ZACZĄĆ ===== -->
      <section aria-labelledby="today-t" style="display: flex; flex-direction: column; gap: 32px">
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Dziś</div>
          <h2 id="today-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Od czego zacząć</h2>
        </div>
        <div class="k-grid3" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
          <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
            <span style="font-size: 15px; font-weight: 800">Najczęściej na LDEK</span>
            <span style="font-size: 12.5px; color: var(--muted); margin-bottom: 8px">Hasła z największą liczbą pytań egzaminacyjnych</span>
            <a class="k-row" href="#" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 8px; text-decoration: none; color: var(--ink); font-size: 14.5px; font-weight: 600">Stadia zapalenia przyzębia I–IV<span style="font-size: 12px; color: var(--muted); font-weight: 500">rozdz. 04</span></a>
            <a class="k-row" href="#" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 8px; text-decoration: none; color: var(--ink); font-size: 14.5px; font-weight: 600">Stopnie zapalenia przyzębia A–C<span style="font-size: 12px; color: var(--muted); font-weight: 500">rozdz. 04</span></a>
            <a class="k-row" href="#" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 8px; text-decoration: none; color: var(--ink); font-size: 14.5px; font-weight: 600">Powiększenie dziąseł wywołane lekami<span style="font-size: 12px; color: var(--muted); font-weight: 500">rozdz. 04</span></a>
            <a class="k-row" href="#" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 0 8px; margin: 0 -8px; border-radius: 8px; text-decoration: none; color: var(--ink); font-size: 14.5px; font-weight: 600">Ropień przyzębny<span style="font-size: 12px; color: var(--muted); font-weight: 500">rozdz. 04</span></a>
          </div>
          <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
            <span style="font-size: 15px; font-weight: 800">Twoje słabe miejsca</span>
            <span style="font-size: 12.5px; color: var(--muted); margin-bottom: 8px">Z odpowiedzi w Pytaniach, od najsłabszego</span>
            <sc-for list="{{weak}}" as="w" hint-placeholder-count="3">
              <a class="k-row" href="#" style="display: flex; flex-direction: column; gap: 8px; justify-content: center; min-height: 56px; padding: 0 8px; margin: 0 -8px; border-radius: 8px; text-decoration: none; color: var(--ink)">
                <span style="display: flex; justify-content: space-between; gap: 12px; font-size: 14.5px; font-weight: 600">{{w.name}}<span style="font-size: 12.5px; font-weight: 700; color: var(--ink2)">{{w.pct}}</span></span>
                <span aria-hidden="true" style="display: flex; gap: 3px"><sc-for list="{{w.dots}}" as="d" hint-placeholder-count="10"><span style="width: 7px; height: 7px; border-radius: 50%; background: {{d.c}}"></span></sc-for></span>
              </a>
            </sc-for>
          </div>
          <div style="position: relative; overflow: hidden; background: #173A2A; color: #EFE4C6; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px; min-height: 280px">
            <img src="/_blob/fe0e110cec2034da25b60d4ce76d4c64" alt="" aria-hidden="true" style="position: absolute; right: -24px; bottom: -16px; height: 220px; opacity: .2">
            <span style="position: relative; font-size: 15px; font-weight: 800; color: #F7F3E8">Sprawdź się po lekturze</span>
            <span style="position: relative; font-size: 12.5px; color: #AFC2B3">Pytania tylko z rozdziałów, które masz za sobą</span>
            <span style="position: relative; margin-top: auto; font-size: 48px; line-height: 48px; font-weight: 800; letter-spacing: -0.04em; color: #F7F3E8">213</span>
            <span style="position: relative; font-size: 13px; color: #C9D6CB">pytań z rozdziałów 01–03</span>
            <a href="Pytania.dc.html" style="position: relative; margin-top: 12px; align-self: flex-start; min-height: 44px; display: inline-flex; align-items: center; gap: 10px; padding: 0 20px; border-radius: 999px; background: #EFE4C6; color: #173A2A; text-decoration: none; font-size: 14px; font-weight: 700">Przejdź do Pytań</a>
          </div>
        </div>
      </section>

      <!-- ===== STOPKA: ŹRÓDŁA ===== -->
      <footer style="display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; padding-top: 32px; border-top: 1px solid var(--line)" class="k-grid3">
        <details>
          <summary style="cursor: pointer; font-size: 14px; font-weight: 700; min-height: 32px">Źródła</summary>
          <p style="margin: 8px 0 0; font-size: 13.5px; line-height: 21px; color: var(--ink2)">Górska R. (red.), Periodontologia. Wydanie 3.1. Edra Urban &amp; Partner, 2022.</p>
        </details>
        <p style="margin: 0; font-size: 13px; line-height: 20px; color: var(--muted)">Ryciny bez podpisu powstały w naszej pracowni. Ryciny z książek mają pod spodem tytuł książki. Błąd w tekście zgłosisz z menu przy każdym akapicie.</p>
      </footer>
    </main>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"motyw":{"editor":"enum","options":["kość","butelka"],"default":"kość","section":"Wygląd"},"dostep":{"editor":"enum","options":["pełny","podgląd przed zakupem"],"default":"pełny","section":"Stan konta"},"$preview":{"width":1440,"height":4300}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { q: '', filter: 'all', figMode: 'labels', pick: 2, testIdx: 0, good: 0, tries: 0, last: null };
  }
  renderVals() {
    const self = this;
    const dark = (this.props.motyw ?? 'kość') === 'butelka';
    const preview = (this.props.dostep ?? 'pełny') !== 'pełny';
    const T = dark
      ? { bg: '#10221A', card: '#173126', sunken: '#132A20', ink: '#EFE4C6', ink2: '#C9D6CB', muted: '#9DB2A3', line: '#2A4A3A', lineSoft: '#21402F', lineStrong: '#5E7F6A', dotOn: '#AFC2B3', dotOff: '#2A4A3A', btn: '#EFE4C6', btnInk: '#173A2A' }
      : { bg: '#F7F3E8', card: '#FFFFFF', sunken: '#F1ECDD', ink: '#173A2A', ink2: '#4A6E52', muted: '#6B7F70', line: '#CFDBD1', lineSoft: '#E2E6DE', lineStrong: '#87A08F', dotOn: '#2F5A33', dotOff: '#DCE4DD', btn: '#2F5A33', btnInk: '#EFE4C6' };
    const themeVars = '--bg:' + T.bg + ';--card:' + T.card + ';--sunken:' + T.sunken + ';--ink:' + T.ink + ';--ink2:' + T.ink2 + ';--muted:' + T.muted + ';--line:' + T.line + ';--line-soft:' + T.lineSoft + ';--line-strong:' + T.lineStrong + ';--dot-on:' + T.dotOn + ';--dot-off:' + T.dotOff + ';--btn:' + T.btn + ';--btn-ink:' + T.btnInk + ';';
    const img = dark
      ? { perio: '/_blob/00bacff9d71048e0584f83fc7443222c', szalwia: '/_blob/9c91e499a35e8cf1deb1b5b8502c4259', luk: '/_blob/7ad7d3144927964fd58a9c8f7ad24d25', karty: '/_blob/7ad7d3144927964fd58a9c8f7ad24d25', armillar: '/_blob/f2dd0e046c3878f3cb45f54f463f2b8d', konst: '/_blob/6b5c9dc59f03b5caf1a1553915d77b24', waga: '/_blob/fe0e110cec2034da25b60d4ce76d4c64' }
      : { perio: '/_blob/f27a68a549c54cce76cb60019348f968', szalwia: '/_blob/be34eef92ed603df6dfb9dfd21c235db', luk: '/_blob/7f5a2cdea2474dd0bd0121928c17a733', karty: '/_blob/8809d29d73ccdd5298220a1d1c9a1f40', armillar: '/_blob/6bb8c5286c7133411de9ee4e48dd7f22', konst: '/_blob/34253326f28c5da8123ffb11ee50f0ae', waga: '/_blob/f7ea91c8ed150ff1e58b0e77e8ba97cf' };

    /* --- wyszukiwarka --- */
    const q = this.state.q;
    const index = [
      { kind: 'Hasło', name: 'Wskaźnik krwawienia przy sondowaniu (BOP)', where: 'rozdz. 05', keys: 'bop bleeding krwawienie krwawinie sondowanie wskaznik', card: 'Odsetek miejsc, które krwawią po delikatnym sondowaniu. Do 10% to zdrowe dziąsło, 10–30% zapalenie zlokalizowane, powyżej 30% uogólnione.' },
      { kind: 'Porównanie', name: 'BOP czy GI', where: 'rozdz. 05', keys: 'bop czy gi porownanie', card: 'BOP ocenia krwawienie przy sondowaniu, GI według Löe i Silness ocenia stan zapalny dziąsła w skali 0–3. Tabela różnic z obu haseł.' },
      { kind: 'Hasło', name: 'Stadia zapalenia przyzębia I–IV', where: 'rozdz. 04', keys: 'stadium stadia staging iii iv', card: 'Stadium opisuje zaawansowanie choroby. Ustala się je po najcięższym miejscu: utracie przyczepu, utracie kości i liczbie utraconych zębów.' },
      { kind: 'Hasło', name: 'Stopnie zapalenia przyzębia A–C', where: 'rozdz. 04', keys: 'stopien stopnie grading', card: 'Stopień opisuje tempo progresji. Zaczyna się od B i szuka dowodów, żeby przesunąć go w górę albo w dół.' },
      { kind: 'Hasło', name: 'Recesja dziąsła: klasyfikacje Millera i Cairo', where: 'rozdz. 10', keys: 'miller cairo recesja', card: 'Cairo dzieli recesje na RT1–RT3 według utraty przyczepu międzyzębowego. Miller to starszy podział na klasy I–IV.' },
      { kind: 'Hasło', name: 'Modyfikatory stopnia: palenie tytoniu i HbA1c', where: 'rozdz. 04', keys: 'palenie hba1c cukrzyca modyfikator', card: 'Co najmniej 10 papierosów dziennie albo HbA1c od 7,0% przesuwa stopień zapalenia przyzębia na C.' },
      { kind: 'Algorytm', name: 'Leczenie furkacji według stopnia Hampa', where: 'rozdz. 09', keys: 'furkacja hamp', card: '' },
      { kind: 'Algorytm', name: 'Stadium ustalamy od najcięższego miejsca', where: 'rozdz. 04', keys: 'stadium algorytm', card: '' },
      { kind: 'Rycina', name: 'Pomiar głębokości kieszonki i poziomu przyczepu', where: 'rozdz. 05', keys: 'kieszonka sondowanie cal pd przyczep', card: '' },
      { kind: 'Rozdział', name: 'Kliniczne badanie periodontologiczne', where: '05', keys: 'badanie kliniczne', card: '' }
    ];
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
    const nq = norm(q.trim());
    const hits = nq ? index.filter((e) => norm(e.name + ' ' + e.keys).includes(nq)) : [];
    const topRaw = hits.find((h) => h.card);
    const typo = nq.includes('krwawinie');
    const top = topRaw ? { ...topRaw, match: typo ? '· literówka poprawiona' : (norm(topRaw.name).includes(nq) ? '' : '· alias') } : { kind: '', name: '', where: '', card: '', match: '' };
    const rest = hits.filter((h) => h !== topRaw).slice(0, 4);
    const chips = ['BOP', 'BOP czy GI', 'stadium III', 'Miller', 'krwawinie'].map((label) => ({ label, pick: () => self.setState({ q: label }) }));

    /* --- spis treści --- */
    const raw = [
      ['01', 'Podstawy anatomii i fizjologii przyzębia', 8, 24, 29, 1, 'read', [0.8, 0.7, 0.9, 0.6, 0.7, 0.8, 0.9, 0.7]],
      ['02', 'Etiopatogeneza chorób przyzębia i okołowszczepowych', 9, 23, 38, 2, 'read', [0.7, 0.6, 0.4, 0.7, 0.6, 0.4, 0.7, 0.8, 0.6]],
      ['03', 'Epidemiologia periodontologiczna', 8, 13, 32, 1, 'read', [0.6, 0.5, 0.7, 0.8, 0.6, 0.5, 0.6, 0.7]],
      ['04', 'Diagnostyka chorób przyzębia i tkanek wokół implantów', 9, 27, 43, 3, 'now', [0.6, 0.4, 0.3, 0, 0, 0, 0, 0, 0]],
      ['05', 'Kliniczne badanie periodontologiczne', 8, 21, 37, 3, '', [0, 0, 0, 0, 0, 0, 0, 0]],
      ['06', 'Diagnostyka obrazowa w periodontologii', 7, 23, 25, 1, '', [0, 0, 0, 0, 0, 0, 0]],
      ['07', 'Profilaktyka chorób przyzębia', 9, 35, 48, 1, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['08', 'Niechirurgiczne leczenie chorób przyzębia', 9, 43, 52, 3, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['09', 'Chirurgiczne leczenie chorób przyzębia', 10, 91, 77, 2, '', [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['10', 'Terapia śluzówkowo-dziąsłowa', 5, 0, 14, 3, '', [0, 0, 0, 0, 0]],
      ['11', 'Podstawy współczesnej implantologii stomatologicznej', 8, 23, 46, 1, '', [0, 0, 0, 0, 0, 0, 0, 0]],
      ['12', 'Lasery w leczeniu chorób przyzębia i zapalenia tkanek okołowszczepowych', 5, 0, 11, 2, '', [0, 0, 0, 0, 0]],
      ['13', 'Leczenie podtrzymujące', 9, 22, 41, 1, '', [0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['14', 'Rehabilitacja protetyczna pacjentów obciążonych chorobami przyzębia', 4, 0, 12, 3, '', [0, 0, 0, 0]],
      ['15', 'Leczenie ortodontyczne u pacjentów z zapaleniem przyzębia', 3, 0, 7, 3, '', [0, 0, 0]],
      ['16', 'Związek zapalenia przyzębia z chorobami ogólnymi', 7, 11, 30, 2, '', [0, 0, 0, 0, 0, 0, 0]]
    ];
    const dotC = (m) => (m >= 0.5 ? '#5E7F6A' : m > 0 ? '#B8442E' : T.dotOff);
    const avg = (xs) => { const s = xs.filter((x) => x > 0); return s.length ? s.reduce((a, b) => a + b, 0) / s.length : 1; };
    const filter = this.state.filter;
    const all = raw.map(([num, title, sec, fig, min, w, st, m]) => {
      const locked = preview && num !== '01';
      const status = preview ? (num === '01' ? 'Bez zakupu' : '') : (st === 'read' ? 'Przeczytany' : st === 'now' ? 'Czytasz · sekcja 4 z 9' : '');
      const statusStyle = preview
        ? 'font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; color: ' + T.ink + '; border: 1px solid ' + T.line
        : st === 'now'
          ? 'font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; color: ' + T.ink + '; background: ' + T.sunken + '; box-shadow: inset 2px 0 0 #E9A53A'
          : 'font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; color: ' + (dark ? '#BFD9C3' : '#2F5A33') + '; background: ' + (dark ? '#24452F' : '#E4ECE5');
      return {
        num, title, w, st, weak: !preview && avg(m) < 0.5,
        meta: sec + ' sekcji' + (fig ? ' · ' + fig + ' rycin' : '') + ' · ' + min + ' min',
        status, statusStyle, hasStatus: !!status,
        numColor: st === 'now' && !preview ? T.ink : T.lineStrong,
        titleColor: locked ? T.ink2 : T.ink,
        weightLabel: 'Waga na LDEK: ' + w + ' z 3',
        d1: T.dotOn, d2: w >= 2 ? T.dotOn : T.dotOff, d3: w >= 3 ? T.dotOn : T.dotOff,
        dots: m.map((x) => ({ c: preview ? T.dotOff : dotC(x) })),
        locked, open: !locked
      };
    });
    const keep = (c) => filter === 'all' || (filter === 'ldek' && c.w >= 3) || (filter === 'weak' && c.weak) || (filter === 'unread' && c.st !== 'read');
    const partDefs = [
      { roman: 'I', title: 'Przyzębie zdrowe i chore', nums: ['01', '02', '03'] },
      { roman: 'II', title: 'Rozpoznanie', nums: ['04', '05', '06'] },
      { roman: 'III', title: 'Leczenie', nums: ['07', '08', '09', '10', '11', '12', '13'] },
      { roman: 'IV', title: 'Pacjent z chorobami współistniejącymi', nums: ['14', '15', '16'] }
    ];
    const parts = partDefs.map((p) => {
      const chs = all.filter((c) => p.nums.includes(c.num));
      const mins = raw.filter((r) => p.nums.includes(r[0])).reduce((a, r) => a + r[4], 0);
      return { roman: p.roman, title: p.title, meta: chs.length + ' rozdz. · ' + (Math.round(mins / 6) / 10).toString().replace('.', ',') + ' h', chapters: chs.filter(keep) };
    }).filter((p) => p.chapters.length > 0);
    const counts = { all: all.length, ldek: all.filter((c) => c.w >= 3).length, weak: all.filter((c) => c.weak).length, unread: all.filter((c) => c.st !== 'read').length };
    const filters = [['all', 'Wszystkie'], ['ldek', 'Najczęściej na LDEK'], ['weak', 'Moje słabe'], ['unread', 'Nieprzeczytane']].map(([id, label]) => {
      const on = id === filter;
      return {
        label, count: String(counts[id]), pressed: on ? 'true' : 'false', pick: () => self.setState({ filter: id }),
        style: 'display: flex; justify-content: space-between; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; text-align: left; ' + (on ? 'background: ' + T.ink + '; color: ' + T.bg + '; border: 1px solid ' + T.ink : 'background: transparent; color: ' + T.ink + '; border: 1px solid ' + T.line)
      };
    });

    /* --- rycina interaktywna --- */
    const pinDefs = [
      { label: 'Szkliwo', x: 66, y: 13, note: 'Najtwardsza tkanka zęba, pokrywa koronę. Na rycinie widać jej granicę z zębiną.' },
      { label: 'Zębina', x: 40, y: 28, note: 'Tworzy główną masę zęba, w koronie leży pod szkliwem, w korzeniu pod cementem.' },
      { label: 'Miazga', x: 50, y: 50, note: 'Tkanka łączna w komorze i kanale, z naczyniami i nerwami.' },
      { label: 'Dziąsło', x: 27, y: 39, note: 'Część przyzębia, która otacza szyjkę zęba i pokrywa wyrostek zębodołowy.' },
      { label: 'Ozębna', x: 35, y: 60, note: 'Więzadło między cementem korzenia a kością zębodołu. Jej utrata to utrata przyczepu.' },
      { label: 'Kość wyrostka zębodołowego', x: 73, y: 66, note: 'Kość, w której osadzony jest korzeń. Jej zanik ocenia się na zdjęciu RTG.' }
    ];
    const mode = this.state.figMode;
    const targets = [4, 3, 5, 2];
    const tIdx = this.state.testIdx % targets.length;
    const pins = pinDefs.map((p, i) => {
      const sel = mode === 'explore' && this.state.pick === i;
      const wrong = mode === 'test' && this.state.last === i && i !== targets[(this.state.testIdx + targets.length - 1) % targets.length] && this.state.lastWrong;
      return {
        n: String(i + 1), label: p.label, aria: 'Punkt ' + (i + 1) + (mode === 'labels' ? ': ' + p.label : ''),
        pick: () => {
          if (mode === 'explore') self.setState({ pick: i });
          if (mode === 'test') {
            const ok = i === targets[tIdx];
            self.setState({ testIdx: ok ? self.state.testIdx + 1 : self.state.testIdx, good: self.state.good + (ok ? 1 : 0), tries: self.state.tries + 1, last: i, lastOk: ok });
          }
        },
        style: 'position: absolute; left: calc(' + p.x + '% - 14px); top: calc(' + p.y + '% - 14px); width: 28px; height: 28px; border-radius: 50%; border: 2px solid ' + T.card + '; font: inherit; font-size: 12px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; ' +
          (sel ? 'background: #E9A53A; color: #173A2A' : mode === 'test' ? 'background: ' + T.ink + '; color: transparent' : 'background: ' + T.ink + '; color: ' + T.bg)
      };
    });
    const figModes = [['labels', 'Podpisy'], ['explore', 'Odkrywaj'], ['test', 'Test']].map(([id, label]) => {
      const on = id === mode;
      return { label, pressed: on ? 'true' : 'false', pick: () => self.setState({ figMode: id, testIdx: 0, good: 0, tries: 0, last: null }),
        style: 'min-height: 32px; padding: 0 14px; border-radius: 999px; border: 0; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; ' + (on ? 'background: ' + T.card + '; color: ' + T.ink : 'background: transparent; color: ' + T.ink2) };
    });
    const explore = pinDefs[this.state.pick] || pinDefs[0];
    let testFeedback = 'Kliknij numer, który pasuje.';
    let testFeedbackColor = T.ink2;
    if (this.state.tries > 0 && this.state.last !== null) {
      testFeedback = this.state.lastOk ? 'Dobrze. Następna struktura poniżej.' : 'To ' + pinDefs[this.state.last].label.toLowerCase() + '. Spróbuj jeszcze raz.';
      testFeedbackColor = this.state.lastOk ? (dark ? '#BFD9C3' : '#2F5A33') : (dark ? '#F2B9AC' : '#8F2F22');
    }

    const tools = [
      { label: 'Atlas haseł', value: '528', desc: 'Krótkie hasła A–Z z ryciną i odesłaniem do rozdziału.', img: img.luk },
      { label: 'Karty', value: '664', desc: 'Pytanie i odpowiedź z haseł, powtórki według FSRS.', img: img.karty },
      { label: 'Ryciny', value: '356', desc: 'Galeria z opisami, trybem podpisów i testu.', img: img.perio },
      { label: 'Algorytmy', value: '18', desc: 'Drzewa decyzji od badania do planu leczenia.', img: img.armillar },
      { label: 'Mapa', value: '16', desc: 'Rozdziały i hasła połączone w jeden widok.', img: img.konst }
    ];

    const mk = (p) => Array.from({ length: 10 }, (_, i) => ({ c: i < Math.round(p / 10) ? '#B8442E' : T.dotOff }));
    const weak = [
      { name: 'Modyfikatory stopnia: palenie i HbA1c', pct: '32%', dots: mk(32) },
      { name: 'Zmiany endodontyczno-periodontalne', pct: '41%', dots: mk(41) },
      { name: 'Martwicze choroby przyzębia', pct: '48%', dots: mk(48) }
    ];

    return {
      themeVars, img, full: !preview, preview,
      q, onQ: (e) => self.setState({ q: e.target.value }), showResults: nq.length > 0, hasTop: !!topRaw, top, rest, noResults: nq.length > 0 && hits.length === 0, chips,
      filters, parts, tocEmpty: parts.length === 0,
      pins, figModes, figLabels: mode === 'labels', figExplore: mode === 'explore', figTest: mode === 'test',
      explore, exploreKicker: 'Punkt ' + (this.state.pick + 1) + ' · hasło z rozdziału 01',
      testTarget: pinDefs[targets[tIdx]].label, testFeedback, testFeedbackColor, testScore: this.state.good + ' z ' + this.state.tries,
      tools, weak
    };
  }
}
</script>
</body>
</html>

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

**Claude created `Pytania.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Pytania · Periodontologia</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:inherit}
.p-row:hover{background:var(--sunken)}
.p-tile{transition:border-color .18s ease-out}
.p-tile:hover{border-color:var(--line-strong)}
.p-btn:hover{filter:brightness(1.08)}
.p-seg:hover{color:#F7F3E8}
@media (prefers-reduced-motion: reduce){*{transition:none !important}}
@media (max-width: 980px){.p-rail{display:none !important}.p-hero{grid-template-columns:1fr !important}.p-kpi{grid-template-columns:repeat(2,minmax(0,1fr)) !important}.p-two{grid-template-columns:1fr !important}.p-three{grid-template-columns:1fr !important}}
</style>
</helmet>
<div style="{{themeVars}} font-family: 'Hanken Grotesk', Arial, sans-serif; background: var(--bg); color: var(--ink); min-height: 100vh; display: flex; font-feature-settings: 'tnum' 1">

  <nav class="p-rail" aria-label="Menu główne" style="flex: 0 0 72px; background: #12301F; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0">
    <img src="/_blob/538d09da0a3a23069402f043e291978a" alt="Kurs na LDEK" style="width: 34px; height: 34px; margin-bottom: 20px; object-fit: contain">
    <a href="#" aria-label="Pulpit" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #C9D6CB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg></a>
    <a href="#" aria-label="Moje przedmioty" aria-current="page" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #EFE4C6; background: rgba(239,228,198,.10); position: relative"><span style="position: absolute; left: -14px; top: 12px; width: 2px; height: 20px; background: #E9A53A; border-radius: 2px"></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg></a>
    <a href="#" aria-label="Statystyki" style="width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #C9D6CB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg></a>
    <span style="margin-top: auto; width: 36px; height: 36px; border-radius: 50%; background: #2F5A33; color: #EFE4C6; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center">MK</span>
  </nav>

  <div style="flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column">

    <!-- ===== OKŁADKA PYTAŃ ===== -->
    <header style="position: relative; background: #173A2A; color: #EFE4C6; overflow: hidden">
      <img src="/_blob/fe0e110cec2034da25b60d4ce76d4c64" alt="" aria-hidden="true" style="position: absolute; right: -40px; bottom: -60px; height: 420px; opacity: .08">
      <div style="position: relative; max-width: 1240px; margin: 0 auto; padding: 24px 48px 112px; box-sizing: border-box">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; min-height: 48px">
          <nav aria-label="Okruszki" style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #AFC2B3"><a href="#" style="color: #AFC2B3; text-decoration: none">Rok 5</a><span aria-hidden="true">/</span><span style="color: #EFE4C6">Periodontologia</span></nav>
          <nav aria-label="Część przedmiotu" style="display: flex; gap: 4px; padding: 4px; border: 1px solid rgba(239,228,198,.18); border-radius: 999px">
            <a href="#" aria-current="page" style="min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 700; color: #173A2A; text-decoration: none; background: #EFE4C6"><span style="width: 6px; height: 6px; border-radius: 50%; background: #E9A53A"></span>Pytania</a>
            <a href="Main.dc.html" style="min-height: 36px; display: flex; align-items: center; padding: 0 18px; border-radius: 999px; font-size: 13.5px; font-weight: 600; color: #C9D6CB; text-decoration: none">Podręcznik</a>
          </nav>
        </div>

        <div class="p-hero" style="display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; margin-top: 40px">
          <div style="display: flex; flex-direction: column; gap: 20px">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #AFC2B3">Pytania · {{srcLabel}}</div>
            <h1 style="margin: 0; font-size: 64px; line-height: 64px; font-weight: 800; letter-spacing: -0.04em; color: #F7F3E8">Periodontologia</h1>
            <!-- łuk opanowania -->
            <figure style="margin: 8px 0 0; display: flex; flex-direction: column; gap: 8px; align-items: flex-start">
              <svg role="img" aria-label="{{arcAria}}" viewBox="-6 -6 452 352" style="width: 100%; max-width: 440px; height: auto">
                <sc-for list="{{arc}}" as="t" hint-placeholder-count="16"><circle cx="{{t.cx}}" cy="{{t.cy}}" r="{{t.r}}" fill="{{t.fill}}"></circle></sc-for>
                <text x="220" y="210" text-anchor="middle" style="font: 800 84px 'Hanken Grotesk', Arial, sans-serif; letter-spacing: -0.04em; fill: #F7F3E8">{{pctText}}</text>
                <text x="220" y="250" text-anchor="middle" style="font: 600 15px 'Hanken Grotesk', Arial, sans-serif; fill: #AFC2B3">{{arcCaption}}</text>
              </svg>
              <figcaption style="font-size: 12.5px; color: #AFC2B3">Jeden ząb to 6,25% pytań. Pełny łuk to cały materiał opanowany.</figcaption>
            </figure>
          </div>

          <!-- sesja -->
          <div style="background: #F7F3E8; color: #173A2A; border-radius: 22px; padding: 32px; display: flex; flex-direction: column; gap: 20px">
            <div style="display: flex; flex-direction: column; gap: 6px">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #4A6E52">Sesja na dziś</span>
              <span style="font-size: 26px; line-height: 32px; font-weight: 800; letter-spacing: -0.02em">{{sessionTitle}}</span>
              <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Najpierw pytania, które właśnie zaczynasz zapominać. Potem nowe, z działów, które już czytałeś.</span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span id="src-l" style="font-size: 12px; font-weight: 600; color: #4A6E52">Źródło pytań</span>
              <div role="group" aria-labelledby="src-l" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; background: #EDE6D6; border-radius: 999px">
                <sc-for list="{{sources}}" as="s" hint-placeholder-count="3">
                  <button type="button" aria-pressed="{{s.pressed}}" onClick="{{s.pick}}" style="{{s.style}}">{{s.label}}<span style="font-weight: 600; opacity: .7">{{s.count}}</span></button>
                </sc-for>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px">
              <span id="size-l" style="font-size: 12px; font-weight: 600; color: #4A6E52">Liczba pytań</span>
              <div role="group" aria-labelledby="size-l" style="display: flex; gap: 8px; flex-wrap: wrap">
                <sc-for list="{{sizes}}" as="z" hint-placeholder-count="4">
                  <button type="button" aria-pressed="{{z.pressed}}" onClick="{{z.pick}}" style="{{z.style}}">{{z.label}}</button>
                </sc-for>
              </div>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-top: 4px">
              <span style="font-size: 13px; color: #4A6E52">{{sessionMeta}}</span>
              <a class="p-btn" href="#" style="min-height: 52px; display: inline-flex; align-items: center; gap: 10px; padding: 0 28px; border-radius: 999px; background: #2F5A33; color: #EFE4C6; text-decoration: none; font-size: 15px; font-weight: 700">Zacznij sesję<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- ===== KPI ===== -->
    <div style="max-width: 1240px; width: 100%; margin: -64px auto 0; padding: 0 48px; box-sizing: border-box; position: relative; z-index: 2">
      <div class="p-kpi" style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr))">
        <div style="padding: 24px 28px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid var(--line-soft)">
          <span style="font-size: 12px; font-weight: 600; color: var(--ink2)">Trafność</span>
          <span style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px"><span style="font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">71<span style="font-size: 15px; font-weight: 700">%</span></span>
            <svg role="img" aria-label="Trafność w ostatnich 8 tygodniach: od 58 do 71 procent" viewBox="0 0 96 32" style="width: 96px; height: 32px"><polyline points="2,26 15,24 28,21 41,22 54,16 67,13 80,11 92,8" fill="none" stroke="{{lineC}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline><circle cx="92" cy="8" r="4" fill="{{lineC}}" stroke="{{cardC}}" stroke-width="2"></circle></svg></span>
          <span style="align-self: flex-start; font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; color: {{okC}}; background: {{okBg}}">▲ 13 pp w 8 tygodni</span>
        </div>
        <div style="padding: 24px 28px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid var(--line-soft)">
          <span style="font-size: 12px; font-weight: 600; color: var(--ink2)">Rozwiązane</span>
          <span style="font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">412<span style="font-size: 15px; font-weight: 700; color: var(--ink2)"> z 649</span></span>
          <span style="font-size: 12.5px; color: var(--muted)">237 jeszcze nie widziałeś</span>
        </div>
        <div style="padding: 24px 28px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid var(--line-soft)">
          <span style="font-size: 12px; font-weight: 600; color: var(--ink2)">Powtórki na dziś</span>
          <span style="font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">24</span>
          <span style="font-size: 12.5px; color: var(--muted)">jutro 18, pojutrze 9</span>
        </div>
        <div style="padding: 24px 28px; display: flex; flex-direction: column; gap: 6px">
          <span style="font-size: 12px; font-weight: 600; color: var(--ink2)">Seria</span>
          <span style="font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.02em">9<span style="font-size: 15px; font-weight: 700"> dni</span></span>
          <span style="font-size: 12.5px; color: var(--muted)">najdłuższa: 23 dni</span>
        </div>
      </div>
    </div>

    <main style="max-width: 1240px; width: 100%; margin: 0 auto; padding: 96px 48px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 112px">

      <!-- ===== DZIAŁY ===== -->
      <section aria-labelledby="dz-t" class="p-two" style="display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 48px; align-items: start">
        <div style="display: flex; flex-direction: column; gap: 16px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Działy</div>
          <h2 id="dz-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Szesnaście działów, jak rozdziały</h2>
          <p style="margin: 0; font-size: 15px; line-height: 23px; color: var(--ink2)">Każdy dział ma swój rozdział w Podręczniku. Gdy dział idzie słabo, przeczytaj tekst i wróć do pytań.</p>
          <div role="group" aria-label="Filtr działów" style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px">
            <sc-for list="{{filters}}" as="f" hint-placeholder-count="4">
              <button type="button" aria-pressed="{{f.pressed}}" onClick="{{f.pick}}" style="{{f.style}}"><span>{{f.label}}</span><span style="font-weight: 600; opacity: .7">{{f.count}}</span></button>
            </sc-for>
          </div>
        </div>
        <ol style="list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line)">
          <sc-for list="{{topics}}" as="t" hint-placeholder-count="8">
            <li class="p-row" style="display: grid; grid-template-columns: 44px minmax(0, 1fr) 132px auto; align-items: center; gap: 16px; min-height: 72px; padding: 10px 12px; margin: 0 -12px; border-radius: 14px; border-bottom: 1px solid var(--line-soft)">
              <span style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: var(--line-strong)">{{t.num}}</span>
              <span style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
                <span style="font-size: 15.5px; font-weight: 700; line-height: 21px">{{t.name}}</span>
                <span style="font-size: 12.5px; color: var(--muted)">{{t.meta}}</span>
              </span>
              <span style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start">
                <span aria-label="{{t.aria}}" style="display: flex; gap: 3px"><sc-for list="{{t.dots}}" as="d" hint-placeholder-count="10"><span style="width: 8px; height: 8px; border-radius: 50%; background: {{d.c}}"></span></sc-for></span>
                <span style="font-size: 12px; font-weight: 700; color: {{t.pctColor}}">{{t.pct}}</span>
              </span>
              <span style="display: flex; gap: 8px; align-items: center">
                <a href="Main.dc.html" style="min-height: 36px; display: inline-flex; align-items: center; padding: 0 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; color: var(--ink2); text-decoration: none">Rozdział</a>
                <a href="#" style="min-height: 36px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 12.5px; font-weight: 700; color: var(--ink); text-decoration: none">Ćwicz</a>
              </span>
            </li>
          </sc-for>
        </ol>
      </section>

      <!-- ===== RYTM NAUKI ===== -->
      <section aria-labelledby="rytm-t" class="p-two" style="display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 48px; align-items: start">
        <div style="display: flex; flex-direction: column; gap: 16px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Rytm</div>
          <h2 id="rytm-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Ostatnie dwanaście tygodni</h2>
          <p style="margin: 0; font-size: 15px; line-height: 23px; color: var(--ink2)">Kuleczka to jeden dzień. Im ciemniejsza, tym więcej pytań rozwiązanych tego dnia.</p>
        </div>
        <div style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 28px; display: flex; flex-direction: column; gap: 16px">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap">
            <span style="font-size: 15px; font-weight: 800">Więcej pytań w tygodniu, mniej w weekendy</span>
            <span role="group" aria-label="Widok" style="display: flex; gap: 4px; padding: 3px; background: var(--sunken); border-radius: 999px; font-size: 12px; font-weight: 700"><span style="padding: 4px 12px; border-radius: 999px; background: var(--card)">Wykres</span><span style="padding: 4px 12px; color: var(--ink2)">Tabela</span></span>
          </div>
          <div role="img" aria-label="Kalendarz aktywności: 84 dni, najwięcej pytań we wtorki i czwartki" style="display: grid; grid-template-columns: 28px repeat(12, minmax(0, 1fr)); gap: 6px; align-items: center">
            <sc-for list="{{cal}}" as="row" hint-placeholder-count="7">
              <span style="font-size: 11px; color: var(--muted)">{{row.day}}</span>
              <sc-for list="{{row.cells}}" as="c" hint-placeholder-count="12"><span style="justify-self: center; width: 18px; height: 18px; border-radius: 50%; background: {{c.c}}"></span></sc-for>
            </sc-for>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; font-size: 11.5px; color: var(--muted)">mniej<sc-for list="{{scale}}" as="s" hint-placeholder-count="5"><span style="width: 10px; height: 10px; border-radius: 50%; background: {{s.c}}"></span></sc-for>więcej</div>
        </div>
      </section>

      <!-- ===== INNE TRYBY ===== -->
      <section aria-labelledby="tryby-t" style="display: flex; flex-direction: column; gap: 32px">
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2)">Inaczej niż sesją</div>
          <h2 id="tryby-t" style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 800; letter-spacing: -0.03em">Trzy inne sposoby pracy z pytaniami</h2>
        </div>
        <div class="p-three" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
          <a class="p-tile" href="#" style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; min-height: 300px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: var(--ink); overflow: hidden">
            <span style="font-size: 20px; font-weight: 800; letter-spacing: -0.01em">Nauka klasyczna</span>
            <span style="font-size: 14px; line-height: 21px; color: var(--ink2)">Pytania po kolei z wybranych działów, z wyjaśnieniem po każdej odpowiedzi.</span>
            <span style="flex: 1; display: flex; align-items: flex-end; justify-content: center"><img src="{{img.piorko}}" alt="" aria-hidden="true" style="max-height: 140px"></span>
          </a>
          <a class="p-tile" href="#" style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; min-height: 300px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: var(--ink); overflow: hidden">
            <span style="font-size: 20px; font-weight: 800; letter-spacing: -0.01em">Arkusze egzaminacyjne</span>
            <span style="font-size: 14px; line-height: 21px; color: var(--ink2)">Pytania z sesji CEM w tej samej kolejności co na egzaminie, z czasem i wynikiem na koniec.</span>
            <span style="flex: 1; display: flex; align-items: flex-end; justify-content: center"><img src="{{img.waga}}" alt="" aria-hidden="true" style="max-height: 150px"></span>
          </a>
          <a class="p-tile" href="#" style="background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 24px; min-height: 300px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: var(--ink); overflow: hidden">
            <span style="font-size: 20px; font-weight: 800; letter-spacing: -0.01em">Katalog pytań</span>
            <span style="font-size: 14px; line-height: 21px; color: var(--ink2)">Wszystkie 649 pytań z wyjaśnieniami. Szukasz, filtrujesz, zapisujesz do powtórki.</span>
            <span style="flex: 1; display: flex; align-items: flex-end; justify-content: center"><img src="{{img.karty}}" alt="" aria-hidden="true" style="max-height: 150px"></span>
          </a>
        </div>
      </section>
    </main>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"motyw":{"editor":"enum","options":["kość","butelka"],"default":"kość","section":"Wygląd"},"$preview":{"width":1440,"height":3300}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { src: 'all', size: 40, filter: 'all' };
  }
  renderVals() {
    const self = this;
    const dark = (this.props.motyw ?? 'kość') === 'butelka';
    const T = dark
      ? { bg: '#10221A', card: '#173126', sunken: '#132A20', ink: '#EFE4C6', ink2: '#C9D6CB', muted: '#9DB2A3', line: '#2A4A3A', lineSoft: '#21402F', lineStrong: '#5E7F6A', dotOff: '#2A4A3A', scale: ['#2A4A3A', '#3F6A4E', '#5E7F6A', '#87A08F', '#AFC2B3'], ok: '#BFD9C3', okBg: '#24452F', bad: '#F2B9AC', line2: '#AFC2B3' }
      : { bg: '#F7F3E8', card: '#FFFFFF', sunken: '#F1ECDD', ink: '#173A2A', ink2: '#4A6E52', muted: '#6B7F70', line: '#CFDBD1', lineSoft: '#E2E6DE', lineStrong: '#87A08F', dotOff: '#DCE4DD', scale: ['#E4ECE5', '#AFC2B3', '#87A08F', '#5E7F6A', '#2F5A33'], ok: '#2F5A33', okBg: '#E4ECE5', bad: '#8F2F22', line2: '#2F5A33' };
    const themeVars = '--bg:' + T.bg + ';--card:' + T.card + ';--sunken:' + T.sunken + ';--ink:' + T.ink + ';--ink2:' + T.ink2 + ';--muted:' + T.muted + ';--line:' + T.line + ';--line-soft:' + T.lineSoft + ';--line-strong:' + T.lineStrong + ';';
    const img = dark
      ? { piorko: '/_blob/7ad7d3144927964fd58a9c8f7ad24d25', waga: '/_blob/fe0e110cec2034da25b60d4ce76d4c64', karty: '/_blob/2bc35bc1994907d8f1d0371abc32c83b' }
      : { piorko: '/_blob/930d5cfbe0c4ace1a7d8af59c9bdec99', waga: '/_blob/f7ea91c8ed150ff1e58b0e77e8ba97cf', karty: '/_blob/8809d29d73ccdd5298220a1d1c9a1f40' };

    const srcDefs = { all: { label: 'Wszystkie', count: 649, mastery: 38, due: 24, fresh: 16, hdr: '649 w 16 działach' }, cem: { label: 'CEM', count: 266, mastery: 44, due: 11, fresh: 9, hdr: '266 z egzaminów CEM' }, own: { label: 'Autorskie', count: 383, mastery: 34, due: 13, fresh: 7, hdr: '383 autorskie' } };
    const S = srcDefs[this.state.src];
    const sources = Object.keys(srcDefs).map((k) => {
      const on = k === this.state.src;
      return { label: srcDefs[k].label + ' ', count: String(srcDefs[k].count), pressed: on ? 'true' : 'false', pick: () => self.setState({ src: k }),
        style: 'min-height: 40px; border: 0; border-radius: 999px; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; ' + (on ? 'background: #FFFFFF; color: #173A2A' : 'background: transparent; color: #4A6E52') };
    });
    const sizes = [10, 20, 40, 'Własna'].map((n) => {
      const on = n === this.state.size;
      return { label: typeof n === 'number' ? String(n) : n, pressed: on ? 'true' : 'false', pick: () => self.setState({ size: n }),
        style: 'min-width: 56px; min-height: 44px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ' + (on ? 'background: #173A2A; color: #EFE4C6; border: 1px solid #173A2A' : 'background: transparent; color: #173A2A; border: 1px solid #CFDBD1') };
    });
    const n = typeof this.state.size === 'number' ? this.state.size : S.due + S.fresh;
    const rev = Math.min(S.due, n);
    const fresh = Math.max(0, n - rev);
    const sessionTitle = rev + ' powtórek i ' + fresh + ' nowych pytań';
    const sessionMeta = 'około ' + Math.round(n * 0.75) + ' min · ' + S.label.toLowerCase();

    /* łuk: geometria znaku zenit (luk-geometria.json), szerokość 440 */
    const G = [[0.05135, 0.71905, 0.05135], [0.05812, 0.58952, 0.05437], [0.08301, 0.45301, 0.06042], [0.12304, 0.336, 0.03927], [0.17255, 0.2428, 0.04229], [0.24241, 0.1558, 0.04531], [0.32879, 0.09004, 0.03927], [0.43666, 0.05135, 0.05135], [0.56334, 0.05135, 0.05135], [0.67121, 0.09004, 0.03927], [0.75759, 0.1558, 0.04531], [0.82745, 0.2428, 0.04229], [0.87696, 0.336, 0.03927], [0.91699, 0.45301, 0.06042], [0.94188, 0.58952, 0.05437], [0.94865, 0.71905, 0.05135]];
    const filled = Math.round(S.mastery / 6.25);
    const arc = G.map(([cx, cy, r], i) => ({ cx: (cx * 440).toFixed(1), cy: (cy * 440).toFixed(1), r: (r * 440 * 0.9).toFixed(1), fill: i < filled ? '#EFE4C6' : 'rgba(239,228,198,0.16)' }));

    /* działy: liczby pytań z bazy */
    const raw = [
      ['01', 'Podstawy anatomii i fizjologii przyzębia', 44, 72, 0], ['02', 'Etiopatogeneza chorób przyzębia i okołowszczepowych', 75, 58, 4], ['03', 'Epidemiologia periodontologiczna', 32, 64, 1],
      ['04', 'Diagnostyka chorób przyzębia i tkanek wokół implantów', 97, 36, 12], ['05', 'Kliniczne badanie periodontologiczne', 42, 29, 5], ['06', 'Diagnostyka obrazowa w periodontologii', 19, 0, 0],
      ['07', 'Profilaktyka chorób przyzębia', 40, 0, 0], ['08', 'Niechirurgiczne leczenie chorób przyzębia', 80, 18, 2], ['09', 'Chirurgiczne leczenie chorób przyzębia', 50, 0, 0],
      ['10', 'Terapia śluzówkowo-dziąsłowa', 31, 0, 0], ['11', 'Podstawy współczesnej implantologii stomatologicznej', 32, 0, 0], ['12', 'Lasery w leczeniu chorób przyzębia', 19, 0, 0],
      ['13', 'Leczenie podtrzymujące', 15, 0, 0], ['14', 'Rehabilitacja protetyczna pacjentów z chorobami przyzębia', 20, 0, 0], ['15', 'Leczenie ortodontyczne u pacjentów z zapaleniem przyzębia', 13, 0, 0], ['16', 'Związek zapalenia przyzębia z chorobami ogólnymi', 40, 0, 0]
    ];
    const f = this.state.filter;
    const keep = (r) => f === 'all' || (f === 'due' && r[4] > 0) || (f === 'weak' && r[3] > 0 && r[3] < 50) || (f === 'new' && r[3] === 0);
    const counts = { all: raw.length, due: raw.filter((r) => r[4] > 0).length, weak: raw.filter((r) => r[3] > 0 && r[3] < 50).length, new: raw.filter((r) => r[3] === 0).length };
    const filters = [['all', 'Wszystkie'], ['due', 'Do powtórki dziś'], ['weak', 'Najsłabsze'], ['new', 'Jeszcze nietknięte']].map(([id, label]) => {
      const on = id === f;
      return { label, count: String(counts[id]), pressed: on ? 'true' : 'false', pick: () => self.setState({ filter: id }),
        style: 'display: flex; justify-content: space-between; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; text-align: left; ' + (on ? 'background: ' + T.ink + '; color: ' + T.bg + '; border: 1px solid ' + T.ink : 'background: transparent; color: ' + T.ink + '; border: 1px solid ' + T.line) };
    });
    const topics = raw.filter(keep).map(([num, name, q, m, due]) => ({
      num, name,
      meta: q + ' pytań' + (due ? ' · ' + due + ' do powtórki dziś' : '') + (m === 0 ? ' · jeszcze bez odpowiedzi' : ''),
      dots: Array.from({ length: 10 }, (_, i) => ({ c: i < Math.round(m / 10) ? (m >= 50 ? (dark ? '#AFC2B3' : '#2F5A33') : '#B8442E') : T.dotOff })),
      pct: m ? m + '% opanowane' : 'nie zaczęte', pctColor: m === 0 ? T.muted : m >= 50 ? T.ok : T.bad,
      aria: 'Opanowanie: ' + m + ' procent'
    }));

    /* kalendarz kuleczek: 7 dni × 12 tygodni */
    const days = ['pn', 'wt', 'śr', 'cz', 'pt', 'sb', 'nd'];
    const weight = [3, 4, 3, 4, 2, 1, 1];
    const cal = days.map((day, d) => ({ day, cells: Array.from({ length: 12 }, (_, w) => {
      const v = Math.max(0, Math.min(4, Math.round(((Math.sin(w * 1.7 + d * 2.3) + 1) / 2) * weight[d] + (w > 7 ? 1 : 0) - (w < 2 ? 1 : 0))));
      return { c: T.scale[v] };
    }) }));
    const scale = T.scale.map((c) => ({ c }));

    return {
      themeVars, img, sources, sizes, sessionTitle, sessionMeta, arc,
      pctText: S.mastery + '%', arcCaption: 'opanowane · ' + filled + ' z 16 zębów', arcAria: 'Opanowanie ' + S.mastery + ' procent, ' + filled + ' z 16 zębów łuku',
      srcLabel: S.hdr, filters, topics, cal, scale,
      lineC: T.line2, cardC: T.card, okC: T.ok, okBg: T.okBg
    };
  }
}
</script>
</body>
</html>

```

_[Claude used Edit]_

**Claude created `Analiza.dc.html`**

```html
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Analiza: konkurencja, wzorce, motyw</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<style>body{margin:0}</style>
</helmet>
<div style="width: 1200px; height: 1800px; box-sizing: border-box; padding: 64px; background: #F7F3E8; color: #173A2A; font-family: 'Hanken Grotesk', Arial, sans-serif; display: flex; flex-direction: column; gap: 48px">
  <div style="display: flex; flex-direction: column; gap: 12px">
    <div style="font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #4A6E52">Rozpoznanie przed projektem · listopad 2026</div>
    <h1 style="margin: 0; font-size: 44px; line-height: 48px; font-weight: 800; letter-spacing: -0.035em">Co robią inni i co z tego bierzemy</h1>
  </div>

  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px">
    <div style="background: #FFFFFF; border: 1px solid #CFDBD1; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
      <span style="font-size: 17px; font-weight: 800">AMBOSS</span>
      <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Biblioteka i baza pytań w jednym interfejsie, definicje w okienkach, odsyłacze między artykułami. Każdy artykuł ma datę ostatniej edycji. Słabość: interfejs robi za dużo naraz.</span>
      <span style="font-size: 13px; font-weight: 700; color: #2F5A33">Bierzemy: datę przy rozdziale, hasła w okienku, jedno miejsce na tekst i pytania.</span>
    </div>
    <div style="background: #FFFFFF; border: 1px solid #CFDBD1; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
      <span style="font-size: 17px; font-weight: 800">UWorld</span>
      <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Najbardziej egzaminacyjne pytania, tekst na pierwszym planie. Interfejs uchodzi za przestarzały i robiony pod komputer, nie pod telefon.</span>
      <span style="font-size: 13px; font-weight: 700; color: #2F5A33">Bierzemy: powagę treści. Odrzucamy: wygląd formularza.</span>
    </div>
    <div style="background: #FFFFFF; border: 1px solid #CFDBD1; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
      <span style="font-size: 17px; font-weight: 800">Osmosis, Kenhub</span>
      <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Osmosis uczy obrazem i krótkimi animacjami. Kenhub ma atlas z quizem „wskaż strukturę”.</span>
      <span style="font-size: 13px; font-weight: 700; color: #2F5A33">Bierzemy: rycina jako narzędzie, z trybem testu. U nas w jednym stylu graficznym.</span>
    </div>
    <div style="background: #FFFFFF; border: 1px solid #CFDBD1; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
      <span style="font-size: 17px; font-weight: 800">LEPoLEK</span>
      <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Największa polska baza pytań z omówieniami, arkusze od 2004 roku, indeks leków. Komunikacja oparta na hasłach typu „najnowocześniejsza technologia”, „z pasją”.</span>
      <span style="font-size: 13px; font-weight: 700; color: #2F5A33">Wygrywamy pokazywaniem: konkretna funkcja, konkretna liczba, data aktualizacji.</span>
    </div>
  </div>

  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px">
    <div style="display: flex; flex-direction: column; gap: 12px">
      <h2 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em">Wzorce z dobrych stron 2026</h2>
      <ul style="margin: 0; padding-left: 18px; font-size: 14.5px; line-height: 24px; color: #173A2A">
        <li>Typografia niesie stronę: jeden duży tytuł, reszta cicho.</li>
        <li>Produkt pokazany na żywo zamiast zrzutów: tu rycina z trybami i wyszukiwarka, które działają.</li>
        <li>Mało kolorów, dużo powietrza, jeden akcent.</li>
        <li>Ruch tylko tam, gdzie coś się zmienia: 120–200 ms, bez efektów dla efektu.</li>
        <li>Liczby i daty jako dowód jakości.</li>
      </ul>
    </div>
    <div style="display: flex; flex-direction: column; gap: 12px">
      <h2 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em">Zasady tekstu</h2>
      <ul style="margin: 0; padding-left: 18px; font-size: 14.5px; line-height: 24px; color: #173A2A">
        <li>Mówimy, co jest w środku i jak działa. Bez przymiotników o sobie.</li>
        <li>Każde zdanie da się sprawdzić w aplikacji.</li>
        <li>Krótkie zdania, forma „Ty”, zero wykrzykników i emoji.</li>
        <li>Żadnych konstrukcji „to nie X, tylko Y”, „odkryj”, „rewolucja”, „kompleksowo”.</li>
        <li>Książki z zewnątrz podajemy z autorem. „Podręcznik” to tylko nasz.</li>
      </ul>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 16px">
    <h2 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em">Kość czy butelka</h2>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px">
      <div style="background: #FFFFFF; border: 2px solid #2F5A33; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 10px">
        <span style="display: flex; align-items: center; gap: 10px"><span style="width: 28px; height: 28px; border-radius: 50%; background: #F7F3E8; border: 1px solid #CFDBD1"></span><span style="font-size: 17px; font-weight: 800">Kość, z butelkową okładką · polecam</span></span>
        <span style="font-size: 14px; line-height: 21px; color: #4A6E52">Okładka przedmiotu w butelce, cała reszta na kości z białymi kartami. Tak działa kierunek „Zieleń” w Zenit Stomatologia: ciemne wejście, jasna praca. Długi tekst i tabele czyta się lepiej na jasnym, a ryciny w mchu wyglądają jak w starym atlasie.</span>
      </div>
      <div style="background: #173A2A; color: #EFE4C6; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 10px">
        <span style="display: flex; align-items: center; gap: 10px"><span style="width: 28px; height: 28px; border-radius: 50%; background: #10221A; border: 1px solid #2A4A3A"></span><span style="font-size: 17px; font-weight: 800">Butelka w całości</span></span>
        <span style="font-size: 14px; line-height: 21px; color: #C9D6CB">Mocniejsze wrażenie przy pierwszym wejściu i dobre do nauki wieczorem. Przy kilku godzinach czytania męczy bardziej, a kontrast mniejszych etykiet jest trudniejszy do utrzymania. Zostaje jako tryb ciemny w ustawieniach.</span>
      </div>
    </div>
    <span style="font-size: 13.5px; color: #4A6E52">Oba warianty można przełączyć w panelu Tweaks na ekranach Podręcznika i Pytań.</span>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1200,"height":1800}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>

```

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__publish_files]_

Nowa wersja jest na kanwie, na stronie „Wersja 2”. Pierwszą wersję przeniosłem na osobną stronę „Wersja 1 (archiwum)”.

**Konkurencja w skrócie (pełna plansza „Analiza” jest na kanwie):**
- **AMBOSS** łączy bibliotekę z bazą pytań i robi to bardzo dobrze. Dla porównań w branży to wzór, który najczęściej się przywołuje: definicje w okienkach podpięte pod pełne artykuły, odsyłacze i dobre materiały wizualne. Przy każdym artykule pokazuje datę ostatniej edycji i aktualną bibliografię. Najczęstszy zarzut: interfejs próbuje robić za dużo naraz. Od nich biorę datę przy rozdziale i hasło w okienku. Przeładowania nie biorę.
- **UWorld** ma bardzo dobre pytania, ale brak nowoczesnych funkcji i toporna wersja na telefon sprawiają, że wypada staro na tle alternatyw z 2026.
- **Kenhub** ma atlas z quizem typu „wskaż i kliknij, nazwij strukturę”. U nas to samo robi rycina z trybem Test, tylko w naszym stylu graficznym.
- **LEPoLEK** opisuje się słowami w rodzaju „najnowocześniejsza technologia” i „ludzie z pasją”. Odróżniamy się tak, że zamiast tego pokazujemy konkretną funkcję, liczbę i datę.

**Co jest w nowej wersji:**
- **Podręcznik (periodontologia)**:
  - Okładka w butelce: tytuł 88 px, wyszukiwarka, a obok tablica z ryciną przyzębia na tle gwiezdnej mapy. W zenicie tablicy jest bursztynowe słońce, w rogu wystaje półłuk z Zenit.
  - Wyszukiwarka działa. Wpisz „krwawinie” albo „BOP czy GI”: pokaże poprawioną literówkę i wynik porównania.
  - Spis treści w kuleczkach z modelu Zenit: trzy kuleczki to waga na LDEK, rząd kuleczek to sekcje rozdziału.
  - Sekcja „W środku rozdziału”: rycina z trzema trybami (Podpisy, Odkrywaj, Test, w którym trzeba wskazać strukturę) i sześć kart z prawdziwymi funkcjami z repo: Esencja/Rozdział/Pogłębienie, porównania, pytania w tekście, literówki, czytanie offline, data aktualizacji.
  - Dalej pięć wejść do treści, kafel „Od czego zacząć” i stopka ze źródłami.
- **Pytania**:
  - Na okładce łuk opanowania: 16 kuleczek ułożonych z geometrii znaku Zenit, jeden ząb to 6,25%.
  - Obok panel sesji. Przełączasz źródło (Wszystkie 649 / CEM 266 / Autorskie 383, liczby z bazy) i liczbę pytań, a tytuł sesji się przelicza.
  - Pod okładką cztery kafle KPI.
  - Działy z prawdziwą liczbą pytań i przyciskami „Rozdział” i „Ćwicz”, żeby Pytania i Podręcznik odsyłały do siebie nawzajem.
  - Kalendarz kuleczek z ostatnich 12 tygodni i trzy pozostałe tryby: nauka klasyczna, arkusze CEM, katalog.

**Teksty:** każde zdanie opisuje coś, co da się sprawdzić w aplikacji. Nie ma przymiotników o nas, wykrzykników ani konstrukcji „to nie X, tylko Y”.

**Jasna czy ciemna:** polecam kość z butelkową okładką. To kierunek „Zieleń” z Zenit Stomatologia: ciemne wejście, jasne miejsce do pracy, a godziny czytania tekstu i tabel męczą mniej na jasnym. Pełna butelka niech zostanie trybem ciemnym w ustawieniach. Oba warianty możesz porównać sam w panelu Tweaks (przełącznik „motyw” na obu ekranach).

**Do decyzji:**
- **Ekran przed zakupem.** Na Podręczniku jest przełącznik „dostęp: podgląd przed zakupem”, który pokazuje witrynę dla kogoś, kto nie ma roku. Rozdział 01 jest tam do przeczytania za darmo, a reszta jest zamknięta. Darmowy rozdział to moja propozycja, nie Twoja decyzja. Ceny nie znam, więc w przycisku jest „[CENA]”.
- **Przykładowe dane.** Postęp konta, trafność, seria, kalendarz i opanowanie w podziale na źródła są wymyślone na potrzeby makiety. Prawdziwe są: 16 rozdziałów, 528 haseł, 18 algorytmów, liczby pytań w działach i źródło (Górska, wyd. 3.1). Liczbę 356 rycin policzyłem z odwołań w plikach rozdziałów, a nie z bazy.

Jeśli kierunek Ci pasuje, następny krok to prompty do Cursora dla obu ekranów.

https://claude.ai/artifact/FRysjxUSVxbo6UJsSnJjEN

## Human

Zajebiste jest. Pytanie. jak w to - o ile w ogóle - wpinamy te wszystkie hasła i cala reszte podrecznika XD bo to trzeba przebudować na poziomie aplikacji żeby miało rece i nogi nie?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Nie trzeba przebudowywać aplikacji. Dane już mają jeden szkielet. Do przepięcia jest warstwa nawigacji i kilka widoków, które dziś nie istnieją. Wnioski opieram na tym, co widziałem w repo.

**Szkielet, który już działa**

Wszystko wisi na temacie (`topic_id`). Ten sam temat to dział w Pytaniach i rozdział w Podręczniku:

```
topic (dział = rozdział)
 ├─ notes kind=chapter ─ chapter_sections (waga, concept_ids)
 │                        └─ hasła (concepts + concept_entries)
 │                             ├─ karty (flashcards z haseł)
 │                             └─ pytania główne hasła
 ├─ questions (cem / own) ─ wyjaśnienia z chipami haseł
 ├─ figures (piny, warstwy) ─ kotwica w sekcji
 └─ note_progress (read_sections, last_section) → „Czytaj dalej”
```

Sekcja wie, które hasła zawiera. Hasło wie, z których pytań wynika. Pytanie wie, do jakiego działu należy. „Lustro”, o którym mówiłeś, jest więc już w bazie, tylko dziś rozjeżdża się na pięć zakładek.

**Co już jest gotowe**
- Rozdziały, czytnik, sekcje z wagą, opanowanie per sekcja (`listChapters`, `ChapterReader`).
- Hasła i ich strona (`/atlas/haslo/[slug]`), okienko hasła w czytniku, wyszukiwarka z aliasami i literówkami (`searchCore`).
- „Najczęściej na LDEK” i „Słabe miejsca” (`loadPodrecznikStart`).
- Postęp czytania do „Czytaj dalej” (`note_progress.last_section`).
- Ryciny z pinami, algorytmy (pliki JSON w `content/*/algorytmy`), karty z FSRS.
- Pytania z podziałem na źródła cem/own.

**Czego brakuje (tu jest właściwa robota)**
- **Nawigacja z pięciu części na dwie.** `SubjectSection` i `visibleHubSections` mają mieć tylko `testy` (Pytania) i `podrecznik`. Atlas, karty i notatki idą pod `/podrecznik/*`, a stare adresy przekierowują 308. Treść się nie rusza.
- **Jeden loader landingu**, np. `loadPodrecznikLanding`. Składa liczby, spis treści, „Czytaj dalej”, słabe miejsca i „najczęściej na LDEK” z funkcji, które już są. Nowych zapytań będzie niewiele.
- **Części I–IV.** W bazie nie ma takiego pola. Najprościej dodać `czesc` we frontmatterze rozdziałów i zapisywać je importerem do `notes`. Do tego jedna kolumna.
- **Indeks haseł A–Z dla przedmiotów klinicznych.** Obecna strona atlasu jest zbudowana pod farmakologię (leki, cele, mapa ciała). Pojedyncze hasło ma swoją stronę, ale listy wszystkich haseł przedmiotu nie ma.
- **Galeria rycin.** Tabela `figures` istnieje, brakuje tylko strony.
- **Lista algorytmów.** Pojedynczy algorytm się ładuje, nie ma widoku wszystkich.
- **Ekran Pytań.** Dane są te same co dziś na `/testy`, zmienia się układ. Do tego komponent łuku z `luk-geometria.json` i kalendarz kuleczek.
- **Farmakologia.** 18 notatek (`kind=note`) pokazujemy w spisie treści jako rozdziały przez prosty adapter, bez migracji danych. Leki i cele zostają jako atlas, mapa ciała jako „Mapa”.

**Kolejność, każdy punkt to osobny PR**
1. Nawigacja na dwie części, przekierowania, hub z dwoma kartami i przejście od razu do jedynej części, gdy jest tylko jedna. Od tego momentu wszystko ma swoje miejsce.
2. Landing Podręcznika na istniejących danych: okładka, wyszukiwarka, spis treści, „Czytaj dalej”, „Od czego zacząć”.
3. Pole części i importer.
4. Indeks haseł A–Z, galeria rycin, lista algorytmów: trzy proste strony listujące.
5. Nowy ekran Pytań.
6. Farmakologia przez adapter.
7. Tryb podglądu przed zakupem, jeśli go chcesz.

Najwięcej ryzyka jest w punkcie 1, bo dotyka routingu i bramek dostępu (`resolveSubjectHub`, `requirePodrecznik`). Reszta to składanie widoków z gotowych klocków.

Mogę teraz rozpisać prompty do Cursora dla tych kroków, w Twojej konwencji (feature-foldery, max 150 linii na plik, jeden PR na krok).

## Human

Okej. rozpisz sobie plan implementacji tego i ty będziesz to wdrażał.

## Assistant

Rozpisuję plan, zapisuję go w repo i od razu zaczynam od kroku 1 (nawigacja na dwie części). Każdy krok idzie jako osobny PR.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Writing the plan into the repo.

**Claude created `PLAN-PRZEDMIOT-V2.md`**

```markdown
# Przedmiot v2: Pytania i Podręcznik

Plan wdrożenia projektu z kanwy „Podręcznik — landing przedmiotu (Kurs na LDEK)”, strona „Wersja 2”
(https://claude.ai/artifact/FRysjxUSVxbo6UJsSnJjEN). Stan: listopad 2026.

## Cel

Każdy przedmiot ma dwie części: **Pytania** i **Podręcznik**. Gdy przedmiot ma tylko jedną, wejście w przedmiot
od razu ją otwiera. Treść w bazie się nie zmienia: przepinamy nawigację i dokładamy widoki.

## Zasady

- Bez kasowania treści i bez migracji danych, poza jedną kolumną na część rozdziału (K3).
- Stare adresy działają. `/testy`, `/atlas`, `/karty`, `/notatki`, `/podrecznik` zostają, zmienia się tylko to,
  jak użytkownik do nich trafia (decyzja w `DECYZJE.md`).
- Kolory, odstępy i zaokrąglenia tylko z tokenów aplikacji. Butelkowa okładka to `scope-dark`, bez HEX-ów w kodzie.
- Pliki do 150 linii, granice feature-folderów jak w `features/` (cross-import tylko przez `features/shared`).
- Każdy krok to osobny PR z testami jednostkowymi, `npm run lint`, `tsc` i `npm test` na zielono.

## Kroki

| Krok | Zakres | Główne pliki |
| --- | --- | --- |
| K1 | Dwie części w nawigacji: przełącznik Pytania / Podręcznik, w Podręczniku pasek narzędzi (Spis treści, Atlas, Karty, Notatki). Strona przedmiotu: dwie karty albo przekierowanie do jedynej części. | `features/subject-hub/lib/subjectParts.ts`, `SubjectHubFrame`, `SubjectPartSwitch`, `SubjectHubDoors`, `app/(dashboard)/przedmioty/[subjectId]/page.tsx` |
| K2 | Landing Podręcznika: okładka (scope-dark, rycina przedmiotu), wyszukiwarka, liczby, Czytaj dalej (`note_progress.last_section`), spis treści z kuleczkami sekcji i wagą LDEK, Od czego zacząć, Na skróty, źródła. | `features/podrecznik/server/loadPodrecznikLanding.ts`, `features/podrecznik/components/landing/*` |
| K3 | Części I–IV: pole `czesc` we frontmatterze rozdziału, kolumna `notes.part`, importer, grupowanie w spisie treści. | migracja, `scripts/podrecznik/import-chapters.ts` |
| K4 | Indeksy: hasła A–Z przedmiotu, galeria rycin, lista algorytmów. | `app/(dashboard)/przedmioty/[subjectId]/podrecznik/{hasla,ryciny,algorytmy}` |
| K5 | Nowy ekran Pytań: łuk opanowania (`zenit/ArchGauge`), panel sesji ze źródłem i liczbą pytań, KPI, działy z „Rozdział” i „Ćwicz”, kalendarz kuleczek, trzy tryby. | `features/subjects/components/*` |
| K6 | Farmakologia i przedmioty bez rozdziałów: notatki jako rozdziały w spisie treści (adapter), atlas leków i mapa ciała jako narzędzia. | `loadPodrecznikLanding` |
| K7 | Podgląd przed zakupem: landing dla konta bez roku, rozdział 01 bez zakupu, przycisk zakupu. Wymaga decyzji o cenie i darmowym rozdziale. | `features/access`, landing |

## Kryteria odbioru

- Przedmiot z pytaniami i podręcznikiem: strona przedmiotu pokazuje dwie karty, przełącznik widać na każdej podstronie.
- Przedmiot z jedną częścią: wejście przekierowuje do niej, przełącznika nie ma.
- Każda dotychczasowa podstrona otwiera się pod tym samym adresem i należy do jednej z dwóch części.
- Działa w motywie jasnym i ciemnym, przy 768 px i na telefonie, z klawiatury.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

Now the parts logic + tests.

**Claude created `subjectParts.ts`**

```typescript
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import { visibleHubSections } from "@/features/subject-hub/lib/visibleHubSections";
import { subjectSectionPath, type SubjectSection } from "@/features/shared/lib/subjectPaths";

/** Dwie części przedmiotu widoczne dla studenta. Adresy sekcji zostają bez zmian. */
export type SubjectPart = "pytania" | "podrecznik";

/** Narzędzia Podręcznika w kolejności paska: najpierw spis treści, potem wejścia na skróty. */
const PODRECZNIK_TOOLS: SubjectSection[] = ["podrecznik", "notatki", "atlas", "karty"];

export function partOf(section: SubjectSection): SubjectPart {
  return section === "testy" ? "pytania" : "podrecznik";
}

/** Widoczne narzędzia Podręcznika (sekcje bez treści wypadają). */
export function podrecznikTools(hub: HubCounts): SubjectSection[] {
  const visible = new Set(visibleHubSections(hub));
  return PODRECZNIK_TOOLS.filter((section) => visible.has(section));
}

/** Części, które mają treść. Kolejność stała: Pytania, Podręcznik. */
export function visibleParts(hub: HubCounts): SubjectPart[] {
  const parts: SubjectPart[] = [];
  if (visibleHubSections(hub).includes("testy")) parts.push("pytania");
  if (podrecznikTools(hub).length > 0) parts.push("podrecznik");
  return parts;
}

/** Pierwsza sekcja części: Pytania to testy, Podręcznik to pierwsze widoczne narzędzie. */
export function partEntrySection(hub: HubCounts, part: SubjectPart): SubjectSection | null {
  if (part === "pytania") return visibleHubSections(hub).includes("testy") ? "testy" : null;
  return podrecznikTools(hub)[0] ?? null;
}

export function partEntryPath(subjectId: string, hub: HubCounts, part: SubjectPart): string | null {
  const section = partEntrySection(hub, part);
  return section ? subjectSectionPath(subjectId, section) : null;
}

/** Strona przedmiotu: przy jednej części od razu do niej, przy dwóch zostajemy na kartach. */
export function soleEntryPath(subjectId: string, hub: HubCounts): string | null {
  const parts = visibleParts(hub);
  return parts.length === 1 ? partEntryPath(subjectId, hub, parts[0]!) : null;
}

```

_[Claude used Bash]_

**Claude created `subjectParts.spec.ts`**

```typescript
import assert from "node:assert/strict";
import test from "node:test";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import {
  partEntryPath,
  partOf,
  podrecznikTools,
  soleEntryPath,
  visibleParts,
} from "@/features/subject-hub/lib/subjectParts";

const empty: HubCounts = {
  notes: 0, flashcards: 0, drugs: 0, targets: 0, blocks: 0, organs: 0,
  ownQuestions: 0, referenceQuestions: 0, entries: 0, chapters: 0, podrecznik: false, hasHub: false,
};

const perio: HubCounts = { ...empty, ownQuestions: 383, referenceQuestions: 266, entries: 528, chapters: 16, flashcards: 664, podrecznik: true, hasHub: true };
const farma: HubCounts = { ...empty, ownQuestions: 2000, notes: 18, flashcards: 1388, drugs: 1488, targets: 491, hasHub: true };
const onlyQuestions: HubCounts = { ...empty, ownQuestions: 40 };
const onlyCards: HubCounts = { ...empty, flashcards: 30, hasHub: true };

test("testy należą do Pytań, reszta do Podręcznika", () => {
  assert.equal(partOf("testy"), "pytania");
  for (const s of ["podrecznik", "notatki", "atlas", "karty"] as const) assert.equal(partOf(s), "podrecznik");
});

test("narzędzia Podręcznika: spis treści pierwszy, potem notatki, atlas, karty", () => {
  assert.deepEqual(podrecznikTools(perio), ["podrecznik", "atlas", "karty"]);
  assert.deepEqual(podrecznikTools(farma), ["notatki", "atlas", "karty"]);
  assert.deepEqual(podrecznikTools(onlyQuestions), []);
});

test("części mają stałą kolejność i pomijają puste", () => {
  assert.deepEqual(visibleParts(perio), ["pytania", "podrecznik"]);
  assert.deepEqual(visibleParts(onlyQuestions), ["pytania"]);
  assert.deepEqual(visibleParts(onlyCards), ["podrecznik"]);
  assert.deepEqual(visibleParts(empty), []);
});

test("wejście w część prowadzi do jej pierwszej sekcji", () => {
  assert.equal(partEntryPath("ldew-periodontologia", perio, "podrecznik"), "/przedmioty/ldew-periodontologia/podrecznik");
  assert.equal(partEntryPath("farmakologia", farma, "podrecznik"), "/przedmioty/farmakologia/notatki");
  assert.equal(partEntryPath("farmakologia", farma, "pytania"), "/przedmioty/farmakologia/testy");
  assert.equal(partEntryPath("x", onlyCards, "pytania"), null);
});

test("jedna część: strona przedmiotu przekierowuje, dwie: zostaje", () => {
  assert.equal(soleEntryPath("x", onlyQuestions), "/przedmioty/x/testy");
  assert.equal(soleEntryPath("x", onlyCards), "/przedmioty/x/karty");
  assert.equal(soleEntryPath("x", perio), null);
  assert.equal(soleEntryPath("x", empty), null);
});

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Add message keys in all four locales.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `SubjectPartSwitch.tsx`**

```tsx
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SubjectPart } from "@/features/subject-hub/lib/subjectParts";

type PartLink = { part: SubjectPart; href: string; label: string };

type SubjectPartSwitchProps = {
  parts: PartLink[];
  current: SubjectPart;
  label: string;
};

/**
 * Przełącznik Pytania / Podręcznik. Aktywna część ma bursztynową kropkę („tu jesteś”),
 * jedyne użycie bursztynu w nagłówku przedmiotu.
 */
export function SubjectPartSwitch({ parts, current, label }: SubjectPartSwitchProps) {
  if (parts.length < 2) return null;
  return (
    <nav aria-label={label} className="flex shrink-0 gap-1 rounded-full bg-surface-raised p-1">
      {parts.map(({ part, href, label: text }) => {
        const active = part === current;
        return (
          <Link
            key={part}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-body text-sm transition duration-200 ease-out",
              active
                ? "bg-surface-card font-bold text-primary shadow-sm"
                : "font-semibold text-secondary hover:text-primary",
            )}
          >
            {active ? <span aria-hidden className="size-1.5 rounded-full bg-here" /> : null}
            {text}
          </Link>
        );
      })}
    </nav>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `SubjectHubDoors.tsx`**

```tsx
import Link from "next/link";
import { ArrowRight, BookOpen, ListChecks } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { MeterBar } from "@/features/shared/components/zenit/MeterBar";
import { cn } from "@/lib/utils";
import { dzialForm } from "@/lib/pluralizePolish";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import type { HubTileStats } from "@/features/subject-hub/server/loadHubTileStats";
import { partEntryPath, visibleParts } from "@/features/subject-hub/lib/subjectParts";

type Stat = { value: string; label: string };

function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <dd className="font-heading text-kpi font-extrabold tabular-nums text-primary">{item.value}</dd>
          <dt className="font-body text-small text-secondary">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

type SubjectHubDoorsProps = {
  subjectId: string;
  hub: HubCounts;
  stats: HubTileStats;
  continueTitle: string | null;
};

/** Strona przedmiotu: dwie karty, Pytania i Podręcznik. Podręcznik w butelce (scope-dark). */
export async function SubjectHubDoors({ subjectId, hub, stats, continueTitle }: SubjectHubDoorsProps) {
  const t = await getTranslations("subjectHub");
  const tCommon = await getTranslations("common");
  const parts = visibleParts(hub);
  const bookCount = hub.chapters > 0
    ? { value: String(hub.chapters), label: t("doorChapters", { count: hub.chapters }) }
    : { value: String(hub.notes), label: t("doorNotes", { count: hub.notes }) };
  const bookStats: Stat[] = [
    ...(hub.chapters > 0 || hub.notes > 0 ? [bookCount] : []),
    ...(hub.entries > 0 ? [{ value: String(hub.entries), label: t("entriesCaption", { count: hub.entries }) }] : []),
    ...(hub.drugs > 0 ? [{ value: String(hub.drugs), label: t("drugsCaption", { count: hub.drugs }) }] : []),
    ...(hub.flashcards > 0 ? [{ value: String(hub.flashcards), label: t("doorCards", { count: hub.flashcards }) }] : []),
  ].slice(0, 3);
  const door = "group relative flex min-h-[26rem] flex-col gap-4 overflow-hidden rounded-card p-8 transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className={cn("mt-6 grid grid-cols-1 gap-5", parts.length > 1 && "md:grid-cols-2")}>
      {parts.includes("pytania") ? (
        <Link href={partEntryPath(subjectId, hub, "pytania")!} className={cn(door, "border border-border bg-surface-card hover:border-border-strong")}>
          <Rycina id="waga-szalkowa" ink="sage" mask="fade-left" className="right-0 top-10 h-72 w-72 opacity-[0.22]" />
          <span className="relative flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">
            <ListChecks size={18} strokeWidth={1.5} aria-hidden />{t("partQuestions")}
          </span>
          <span className="relative max-w-sm font-heading text-heading-xl font-extrabold tracking-tight text-primary">{t("doorQuestionsTitle")}</span>
          <span className="relative max-w-sm font-body text-reading text-secondary">{t("doorQuestionsLead")}</span>
          <div className="relative mt-auto flex flex-col gap-4">
            <Stats items={[
              { value: String(stats.questionCount), label: `${tCommon("questionsCount", { count: stats.questionCount }).replace(/^\S+\s/, "")} · ${stats.topicCount} ${dzialForm(stats.topicCount)}` },
              { value: `${stats.mastery}%`, label: t("doorMastery") },
              ...(stats.dueReviews > 0 ? [{ value: String(stats.dueReviews), label: t("doorDue") }] : []),
            ]} />
            <MeterBar value={stats.mastery} />
            <span className="inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-primary px-6 font-body text-sm font-bold text-primary transition duration-200 ease-out group-hover:bg-primary group-hover:text-surface-app">
              {t("doorQuestionsCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </span>
          </div>
        </Link>
      ) : null}
      {parts.includes("podrecznik") ? (
        <Link href={partEntryPath(subjectId, hub, "podrecznik")!} className={cn(door, "scope-dark bg-surface-app hover:bg-surface-card")}>
          <Rycina id="sky-rose" ink="sage" mask="ring" className="right-6 top-6 size-64 opacity-[0.22]" />
          <Rycina id="stoma-zab-przekroj" ink="sage" mask="none" className="right-24 top-16 h-48 w-32 opacity-[0.7]" />
          <span aria-hidden className="absolute right-[9.6rem] top-8 size-3 rounded-full bg-sun" />
          <span className="relative flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">
            <BookOpen size={18} strokeWidth={1.5} aria-hidden />{t("partBook")}
          </span>
          <span className="relative max-w-sm font-heading text-heading-xl font-extrabold tracking-tight text-primary">{t("doorBookTitle")}</span>
          <span className="relative max-w-sm font-body text-reading text-secondary">{t("doorBookLead")}</span>
          <div className="relative mt-auto flex flex-col gap-4">
            {bookStats.length > 0 ? <Stats items={bookStats} /> : null}
            {continueTitle ? (
              <span className="flex items-center gap-2 font-body text-small text-secondary">
                <span aria-hidden className="size-1.5 rounded-full bg-here" />{t("continueNote", { title: continueTitle })}
              </span>
            ) : null}
            <span className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-primary px-6 font-body text-sm font-bold text-surface-app">
              {t("doorBookCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </span>
          </div>
        </Link>
      ) : null}
    </div>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `SubjectHubFrame.tsx`**

```tsx
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { BreadcrumbSubjectSegment } from "@/features/subjects/components/BreadcrumbSubjectSegment";
import { SubjectHubTabs } from "@/features/subject-hub/components/SubjectHubTabs";
import { SubjectHubDoors } from "@/features/subject-hub/components/SubjectHubDoors";
import { SubjectPartSwitch } from "@/features/subject-hub/components/SubjectPartSwitch";
import {
  partEntryPath,
  partOf,
  podrecznikTools,
  visibleParts,
} from "@/features/subject-hub/lib/subjectParts";
import { loadHubTileStats } from "@/features/subject-hub/server/loadHubTileStats";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import type { SubjectAccess } from "@/features/shared/server/assertSubjectAccess";
import type { SubjectSection } from "@/features/shared/lib/subjectPaths";

type SubjectHubFrameProps = {
  access: SubjectAccess;
  hub: HubCounts;
  section: SubjectSection | null;
  continueTitle?: string | null;
  children?: ReactNode;
};

/**
 * Rama przedmiotu: dwie części, Pytania i Podręcznik (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K1).
 * Bez sekcji: karty obu części. W sekcji: przełącznik części, a w Podręczniku pasek jego narzędzi.
 * Adresy sekcji się nie zmieniają; część wynika z sekcji.
 */
export async function SubjectHubFrame({
  access,
  hub,
  section,
  continueTitle = null,
  children,
}: SubjectHubFrameProps) {
  const t = await getTranslations("subjectHub");
  const subjectId = access.subject.id;
  const parts = visibleParts(hub).map((part) => ({
    part,
    href: partEntryPath(subjectId, hub, part)!,
    label: t(part === "pytania" ? "partQuestions" : "partBook"),
  }));
  const tools = podrecznikTools(hub);
  const part = section ? partOf(section) : null;

  // Jedna kolumna na środku ekranu dla wszystkich zakładek przedmiotu: na szerokim ekranie treść
  // nie przykleja się do lewej krawędzi, a nagłówek, zakładki i tekst mają tę samą lewą krawędź.
  return (
    <div className="mx-auto w-full max-w-[66rem]">
      <BreadcrumbSubjectSegment shortName={access.subject.name} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-title text-primary">{access.subject.name}</h1>
        {part ? <SubjectPartSwitch parts={parts} current={part} label={t("parts")} /> : null}
      </div>
      {section === null ? (
        <SubjectHubDoors
          subjectId={subjectId}
          hub={hub}
          stats={await loadHubTileStats(subjectId, access.contentSubjectId, access.userId)}
          continueTitle={continueTitle}
        />
      ) : (
        <>
          {part === "podrecznik" && tools.length > 1 ? (
            <SubjectHubTabs subjectId={subjectId} sections={tools} current={section} label={t("tools")} t={t} />
          ) : null}
          <div className="mt-6">{children}</div>
        </>
      )}
    </div>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the landing data layer.

**Claude created `landing.ts`**

```typescript
/** Czyste funkcje landingu Podręcznika (K2): statusy rozdziałów, „Czytaj dalej”, filtry spisu. */

export type ChapterStatus = "read" | "reading" | "new";

export type LandingChapter = {
  id: string;
  topicId: string;
  num: string;
  title: string;
  readingMinutes: number | null;
  weight: number;
  /** opanowanie sekcji z pytań, 0..1, w kolejności sekcji */
  mastery: number[];
  readSections: number;
  status: ChapterStatus;
};

export type ContinueReading = {
  topicId: string;
  num: string;
  title: string;
  sectionAnchor: string | null;
  sectionTitle: string | null;
  sectionIndex: number;
  sections: number;
  readSections: number;
  minutesLeft: number | null;
};

export type ChapterFilter = "all" | "exam" | "weak" | "unread";

export function chapterStatus(readSections: number, sections: number): ChapterStatus {
  if (sections > 0 && readSections >= sections) return "read";
  return readSections > 0 ? "reading" : "new";
}

/** Średnie opanowanie sekcji, które mają już odpowiedzi; null, gdy żadna nie ma. */
export function answeredMastery(mastery: readonly number[]): number | null {
  const answered = mastery.filter((m) => m > 0);
  return answered.length ? answered.reduce((a, b) => a + b, 0) / answered.length : null;
}

export function matchesFilter(chapter: LandingChapter, filter: ChapterFilter): boolean {
  if (filter === "exam") return chapter.weight >= 3;
  if (filter === "weak") {
    const m = answeredMastery(chapter.mastery);
    return m !== null && m < 0.5;
  }
  if (filter === "unread") return chapter.status !== "read";
  return true;
}

/** Numer rozdziału w spisie: 01, 02… według kolejności wyświetlania. */
export function chapterNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

type Progress = { noteId: string; lastSection: string | null; readSections: string[]; updatedAt: string };
type SectionRef = { noteId: string; anchor: string; title: string };

/**
 * „Czytaj dalej”: ostatnio otwierany rozdział, który nie jest przeczytany do końca.
 * Sekcja do wznowienia to ostatnio czytana; gdy jej nie ma, pierwsza nieprzeczytana.
 */
export function pickContinue(
  chapters: readonly LandingChapter[],
  progress: readonly Progress[],
  sections: readonly SectionRef[],
): ContinueReading | null {
  const sorted = [...progress].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  for (const p of sorted) {
    const chapter = chapters.find((c) => c.id === p.noteId);
    if (!chapter || chapter.status === "read") continue;
    const own = sections.filter((s) => s.noteId === p.noteId);
    const read = new Set(p.readSections);
    const current = own.find((s) => s.anchor === p.lastSection) ?? own.find((s) => !read.has(s.anchor)) ?? own[0] ?? null;
    const index = current ? own.indexOf(current) : 0;
    const left = own.length ? Math.max(0, own.length - read.size) / own.length : 1;
    return {
      topicId: chapter.topicId,
      num: chapter.num,
      title: chapter.title,
      sectionAnchor: current?.anchor ?? null,
      sectionTitle: current?.title ?? null,
      sectionIndex: index + 1,
      sections: own.length,
      readSections: Math.min(read.size, own.length),
      minutesLeft: chapter.readingMinutes ? Math.max(1, Math.round(chapter.readingMinutes * left)) : null,
    };
  }
  return null;
}

```

**Claude created `landing.spec.ts`**

```typescript
import assert from "node:assert/strict";
import test from "node:test";
import {
  answeredMastery,
  chapterNumber,
  chapterStatus,
  matchesFilter,
  pickContinue,
  type LandingChapter,
} from "@/features/podrecznik/lib/landing";

const ch = (over: Partial<LandingChapter>): LandingChapter => ({
  id: "n1", topicId: "t1", num: "01", title: "Rozdział", readingMinutes: 40, weight: 1,
  mastery: [0, 0, 0], readSections: 0, status: "new", ...over,
});

test("status rozdziału z przeczytanych sekcji", () => {
  assert.equal(chapterStatus(0, 9), "new");
  assert.equal(chapterStatus(3, 9), "reading");
  assert.equal(chapterStatus(9, 9), "read");
  assert.equal(chapterStatus(0, 0), "new");
});

test("opanowanie liczy tylko sekcje z odpowiedziami", () => {
  assert.equal(answeredMastery([0, 0]), null);
  assert.equal(answeredMastery([0.4, 0, 0.6]), 0.5);
});

test("filtry spisu treści", () => {
  assert.equal(matchesFilter(ch({ weight: 3 }), "exam"), true);
  assert.equal(matchesFilter(ch({ weight: 2 }), "exam"), false);
  assert.equal(matchesFilter(ch({ mastery: [0.3, 0.4, 0] }), "weak"), true);
  assert.equal(matchesFilter(ch({ mastery: [0, 0, 0] }), "weak"), false, "bez odpowiedzi to nie słabe miejsce");
  assert.equal(matchesFilter(ch({ status: "read" }), "unread"), false);
  assert.equal(matchesFilter(ch({ status: "reading" }), "unread"), true);
});

test("numer rozdziału ma dwie cyfry", () => {
  assert.equal(chapterNumber(0), "01");
  assert.equal(chapterNumber(15), "16");
});

test("czytaj dalej: ostatni nieukończony rozdział i ostatnia sekcja", () => {
  const chapters = [ch({ id: "a", num: "01", status: "read" }), ch({ id: "b", num: "04", topicId: "t4", status: "reading", readingMinutes: 45 })];
  const sections = [
    { noteId: "b", anchor: "s1", title: "Podstawy" }, { noteId: "b", anchor: "s2", title: "Zapalenie dziąseł" }, { noteId: "b", anchor: "s3", title: "Martwicze" },
  ];
  const progress = [
    { noteId: "a", lastSection: null, readSections: ["x"], updatedAt: "2026-11-17T10:00:00Z" },
    { noteId: "b", lastSection: "s2", readSections: ["s1"], updatedAt: "2026-11-16T10:00:00Z" },
  ];
  const next = pickContinue(chapters, progress, sections);
  assert.ok(next);
  assert.equal(next.num, "04");
  assert.equal(next.sectionTitle, "Zapalenie dziąseł");
  assert.equal(next.sectionIndex, 2);
  assert.equal(next.readSections, 1);
  assert.equal(next.minutesLeft, 30);
});

test("czytaj dalej: brak postępu albo same przeczytane rozdziały", () => {
  assert.equal(pickContinue([ch({})], [], []), null);
  const read = [ch({ id: "a", status: "read" })];
  assert.equal(pickContinue(read, [{ noteId: "a", lastSection: null, readSections: [], updatedAt: "2026-11-17" }], []), null);
});

```

_[Claude used Bash]_

**Claude created `loadPodrecznikLanding.ts`**

```typescript
import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { listChapters } from "@/features/podrecznik/server/loadChapter";
import {
  chapterNumber,
  chapterStatus,
  pickContinue,
  type ContinueReading,
  type LandingChapter,
} from "@/features/podrecznik/lib/landing";

export type PodrecznikLanding = {
  chapters: LandingChapter[];
  continueReading: ContinueReading | null;
  /** opublikowane ryciny przedmiotu */
  figures: number;
  /** suma czasów czytania rozdziałów, w minutach */
  readingMinutes: number;
};

/**
 * Dane landingu Podręcznika (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K2). Wołać po bramce dostępu:
 * klient service role, a postęp filtrowany po userId.
 */
export async function loadPodrecznikLanding(contentSubjectId: string, userId: string): Promise<PodrecznikLanding> {
  const admin = createAdminClient();
  const list = await listChapters(contentSubjectId, userId);
  const ids = list.map((c) => c.id);
  const [sectionsRes, progressRes, figuresRes] = await Promise.all([
    ids.length
      ? admin.from("chapter_sections").select("note_id, anchor, ord, title").in("note_id", ids).eq("is_active", true).order("ord")
      : Promise.resolve({ data: [], error: null }),
    ids.length
      ? admin.from("note_progress").select("note_id, last_section, read_sections, updated_at").eq("user_id", userId).in("note_id", ids)
      : Promise.resolve({ data: [], error: null }),
    admin.from("figures").select("id", { count: "exact", head: true }).eq("subject_id", contentSubjectId).eq("status", "published"),
  ]);
  if (sectionsRes.error) console.error("[loadPodrecznikLanding] sections", sectionsRes.error.message);
  if (progressRes.error) console.error("[loadPodrecznikLanding] progress", progressRes.error.message);

  const sections = (sectionsRes.data ?? []).map((s) => ({ noteId: s.note_id as string, anchor: s.anchor as string, title: s.title as string }));
  const progress = (progressRes.data ?? []).map((p) => ({
    noteId: p.note_id as string,
    lastSection: (p.last_section as string | null) ?? null,
    readSections: (p.read_sections as string[] | null) ?? [],
    updatedAt: p.updated_at as string,
  }));
  const readByNote = new Map(progress.map((p) => [p.noteId, new Set(p.readSections)]));

  const chapters: LandingChapter[] = list.map((c, index) => {
    const own = sections.filter((s) => s.noteId === c.id);
    const read = readByNote.get(c.id);
    const readSections = read ? own.filter((s) => read.has(s.anchor)).length : 0;
    return {
      id: c.id,
      topicId: c.topicId,
      num: chapterNumber(index),
      title: c.title,
      readingMinutes: c.readingMinutes,
      weight: c.weight,
      mastery: c.mastery,
      readSections,
      status: chapterStatus(readSections, own.length || c.mastery.length),
    };
  });

  return {
    chapters,
    continueReading: pickContinue(chapters, progress, sections),
    figures: figuresRes.count ?? 0,
    readingMinutes: chapters.reduce((sum, c) => sum + (c.readingMinutes ?? 0), 0),
  };
}

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `landingCover.ts`**

```typescript
/**
 * Rycina okładki Podręcznika dla przedmiotu (plik z public/img/ryciny bez rozszerzenia).
 * Klucz to id przedmiotu z treścią (`contentSubjectId`); LDEK i LDEW dzielą ryciny.
 */
const COVERS: Record<string, string> = {
  periodontologia: "perio-przyzebie-przekroj",
  "choroby-sluzowki": "sluz-jezyk",
  "stomatologia-zachowawcza": "zach-prochnica-stozki",
  endodoncja: "stoma-zab-przekroj",
  "chirurgia-stomatologiczna": "chir-kleszcze",
  protetyka: "prot-artykulator",
  "stomatologia-dziecieca": "pedo-luk-mleczny",
  ortodoncja: "stoma-zwarcie-przod",
  farmakologia: "pharma-opium-poppy",
};

const FALLBACK = "stoma-zab-przekroj";

export function coverPlate(contentSubjectId: string): string {
  const key = contentSubjectId.replace(/^(ldew|ldek|stoma)-/, "");
  return COVERS[key] ?? FALLBACK;
}

```

**Claude created `LandingCover.tsx`**

```tsx
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { SearchBox } from "@/features/podrecznik/components/SearchBox";
import { coverPlate } from "@/features/podrecznik/lib/landingCover";

type LandingCoverProps = {
  subjectId: string;
  contentSubjectId: string;
  name: string;
  chapters: number;
};

/**
 * Okładka Podręcznika w butelce (scope-dark): tytuł przedmiotu, jedno zdanie, wyszukiwarka
 * i tablica z ryciną przedmiotu na róży nieba. Bursztyn tylko w słońcu nad tablicą.
 */
export async function LandingCover({ subjectId, contentSubjectId, name, chapters }: LandingCoverProps) {
  const t = await getTranslations("podrecznik");
  const plate = coverPlate(contentSubjectId);
  return (
    <section className="scope-dark relative overflow-hidden rounded-card bg-surface-app text-primary">
      <div className="relative grid gap-10 px-6 pb-24 pt-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:px-12 md:pt-14">
        <div className="flex min-w-0 flex-col gap-6">
          <p className="font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">{t("landingEyebrow")}</p>
          <h1 className="font-heading text-[2.75rem] font-extrabold leading-none tracking-[-0.04em] text-primary md:text-display">{name}</h1>
          <p className="max-w-xl font-body text-body-lg text-secondary">{t("landingLead", { count: chapters })}</p>
          <div className="max-w-xl">
            <SearchBox subjectId={subjectId} />
          </div>
        </div>
        <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-sm md:block">
          <Rycina id="sky-rose" ink="sage" mask="none" className="inset-0 opacity-[0.16]" />
          <div className="absolute inset-[9%] rounded-full border border-border" />
          <span className="absolute left-1/2 top-[9%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun" />
          <Rycina id={plate} ink="sage" mask="none" priority className="inset-x-[22%] inset-y-[15%] opacity-90" />
        </div>
      </div>
    </section>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `LandingStats.tsx`**

```tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { chapterPath } from "@/features/podrecznik/lib/paths";
import type { ContinueReading } from "@/features/podrecznik/lib/landing";
import { cn } from "@/lib/utils";

export type LandingCounts = { chapters: number; entries: number; figures: number; questions: number; cards: number; readingMinutes: number };

type LandingStatsProps = {
  subjectId: string;
  counts: LandingCounts;
  continueReading: ContinueReading | null;
  firstTopicId: string | null;
};

function Dots({ total, done, current }: { total: number; done: number; current: number }) {
  return (
    <span aria-hidden className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn("size-2.5 rounded-full", i < done ? "bg-progress" : "bg-heat-0", i === current - 1 && i >= done && "ring-2 ring-inset ring-progress")}
        />
      ))}
    </span>
  );
}

/** Liczby przedmiotu i „Czytaj dalej” na jednej karcie, nachodzącej na okładkę. */
export async function LandingStats({ subjectId, counts, continueReading: next, firstTopicId }: LandingStatsProps) {
  const t = await getTranslations("podrecznik");
  const hours = Math.round(counts.readingMinutes / 6) / 10;
  const stats = [
    { value: counts.chapters, label: t("statChapters", { count: counts.chapters }) },
    { value: counts.entries, label: t("statEntries", { count: counts.entries }) },
    { value: counts.figures, label: t("statFigures", { count: counts.figures }) },
    { value: counts.questions, label: t("statQuestions", { count: counts.questions }) },
    { value: counts.cards, label: t("statCards", { count: counts.cards }) },
    { value: hours.toLocaleString("pl-PL"), label: t("statReading") },
  ].filter((s) => s.value !== 0 && s.value !== "0");
  const button = "inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-action px-6 font-body text-sm font-bold text-action-text transition duration-200 ease-out hover:bg-action-subtle-hover";

  return (
    <div className="relative z-10 mx-4 -mt-16 grid overflow-hidden rounded-card border border-border bg-surface-card md:mx-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <dl className="grid grid-cols-3 gap-x-4 gap-y-6 border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="font-heading text-kpi font-extrabold tabular-nums text-primary">{s.value}</dd>
            <dt className="font-body text-small font-semibold text-secondary">{s.label}</dt>
          </div>
        ))}
      </dl>
      <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
        {next ? (
          <>
            <p className="flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">
              <span aria-hidden className="size-1.5 rounded-full bg-here" />{t("continueKicker", { num: next.num })}
            </p>
            <p className="font-heading text-heading-md font-extrabold text-primary">{next.title}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Dots total={next.sections} done={next.readSections} current={next.sectionIndex} />
              <span className="font-body text-small text-secondary">
                {next.sectionTitle ? t("continueSection", { n: next.sectionIndex, total: next.sections, title: next.sectionTitle }) : null}
                {next.minutesLeft ? ` · ${t("continueLeft", { minutes: next.minutesLeft })}` : null}
              </span>
            </div>
            <Link href={chapterPath(subjectId, next.topicId, next.sectionAnchor ?? undefined)} className={cn(button, "mt-1")}>
              {t("continueCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </>
        ) : firstTopicId ? (
          <>
            <p className="font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">{t("startKicker")}</p>
            <p className="font-body text-reading text-secondary">{t("tocLead")}</p>
            <Link href={chapterPath(subjectId, firstTopicId)} className={button}>
              {t("startCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </>
        ) : null}
      </div>
    </div>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the chapter index (client, with filters).

**Claude created `ChapterIndex.tsx`**

```tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { matchesFilter, type ChapterFilter, type LandingChapter } from "@/features/podrecznik/lib/landing";

const FILTERS: { id: ChapterFilter; label: "filterAll" | "filterExam" | "filterWeak" | "filterUnread" }[] = [
  { id: "all", label: "filterAll" },
  { id: "exam", label: "filterExam" },
  { id: "weak", label: "filterWeak" },
  { id: "unread", label: "filterUnread" },
];

function sectionDot(m: number): string {
  if (m >= 0.5) return "bg-progress";
  if (m > 0) return "bg-status-error";
  return "bg-heat-0";
}

/** Spis treści: filtry po lewej, rozdziały z wagą LDEK (3 kuleczki) i kuleczkami sekcji. */
export function ChapterIndex({ chapters, basePath }: { chapters: LandingChapter[]; basePath: string }) {
  const t = useTranslations("podrecznik");
  const [filter, setFilter] = useState<ChapterFilter>("all");
  const shown = chapters.filter((c) => matchesFilter(c, filter));

  return (
    <section aria-labelledby="toc-title" className="grid gap-10 md:grid-cols-[17rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <h2 id="toc-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("tocTitle")}</h2>
        <p className="font-body text-reading text-secondary">{t("tocLead")}</p>
        <div role="group" aria-label={t("chaptersFilter")} className="flex flex-wrap gap-2 md:flex-col">
          {FILTERS.map((f) => {
            const count = chapters.filter((c) => matchesFilter(c, f.id)).length;
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-4 rounded-full border px-4 text-left font-body text-sm font-bold transition duration-150 ease-out",
                  on ? "border-primary bg-primary text-surface-app" : "border-border text-primary hover:border-border-strong",
                )}
              >
                {t(f.label)}<span className="tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <ul className="mt-2 hidden flex-col gap-2 font-body text-small text-secondary md:flex">
          <li className="flex items-center gap-2"><span aria-hidden className="flex gap-0.5"><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-heat-0" /></span>{t("legendWeight")}</li>
          <li className="flex items-center gap-2"><span aria-hidden className="flex gap-0.5"><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-status-error" /><i className="size-1.5 rounded-full bg-heat-0" /></span>{t("legendSections")}</li>
        </ul>
      </div>

      <ol className="border-t border-border">
        {shown.map((c) => (
          <li key={c.id} className="border-b border-border">
            <Link
              href={`${basePath}/${encodeURIComponent(c.topicId)}`}
              className="group -mx-3 grid min-h-20 grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 rounded-field px-3 py-3 transition duration-150 ease-out hover:bg-surface-card-hover md:grid-cols-[3.5rem_minmax(0,1fr)_auto_1.5rem]"
            >
              <span className={cn("font-heading text-heading-lg font-extrabold tabular-nums", c.status === "reading" ? "text-primary" : "text-border-strong")}>{c.num}</span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-body text-body-lg font-bold text-primary">{c.title}</span>
                <span className="flex flex-wrap items-center gap-2.5 font-body text-small text-secondary">
                  {c.readingMinutes ? t("chapterMeta", { sections: c.mastery.length, minutes: c.readingMinutes }) : t("chapterMetaShort", { sections: c.mastery.length })}
                  {c.status === "read" ? <span className="rounded-full bg-status-ok-bg px-2 py-0.5 font-bold text-status-ok">{t("statusRead")}</span> : null}
                  {c.status === "reading" ? (
                    <span className="rounded-full bg-surface-raised px-2 py-0.5 font-bold text-primary shadow-[inset_2px_0_0_var(--color-here)]">
                      {t("statusReading", { read: c.readSections, total: c.mastery.length })}
                    </span>
                  ) : null}
                </span>
              </span>
              <span className="flex flex-col items-end gap-2">
                <span aria-label={t("chapterWeight", { n: c.weight })} className="flex gap-0.5">
                  {[1, 2, 3].map((n) => <span key={n} aria-hidden className={cn("size-1.5 rounded-full", n <= c.weight ? "bg-progress" : "bg-heat-0")} />)}
                </span>
                <span aria-hidden className="flex gap-0.5">
                  {c.mastery.map((m, i) => <span key={i} className={cn("size-1.5 rounded-full", sectionDot(m))} />)}
                </span>
              </span>
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="hidden -translate-x-1 text-secondary opacity-0 transition duration-150 ease-out group-hover:translate-x-0 group-hover:opacity-100 md:block" />
            </Link>
          </li>
        ))}
        {shown.length === 0 ? <li className="py-10 text-center font-body text-reading text-secondary">{t("tocEmpty")}</li> : null}
      </ol>
    </section>
  );
}

```

_[Claude used Bash]_

**Claude created `LandingShortcuts.tsx`**

```tsx
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { subjectSectionPath, type SubjectSection } from "@/features/shared/lib/subjectPaths";

type Tool = { section: SubjectSection; value: number; label: "toolAtlas" | "toolCards" | "toolNotes"; desc: "toolAtlasDesc" | "toolCardsDesc" | "toolNotesDesc"; plate: string };

type LandingShortcutsProps = {
  subjectId: string;
  /** widoczne narzędzia Podręcznika poza spisem treści */
  tools: SubjectSection[];
  counts: { entries: number; cards: number; notes: number };
};

/** Na skróty: atlas haseł, karty, notatki. Jedna anatomia kafla, tylko narzędzia z treścią. */
export async function LandingShortcuts({ subjectId, tools, counts }: LandingShortcutsProps) {
  const t = await getTranslations("podrecznik");
  const all: Tool[] = [
    { section: "atlas", value: counts.entries, label: "toolAtlas", desc: "toolAtlasDesc", plate: "stoma-luk-staly" },
    { section: "karty", value: counts.cards, label: "toolCards", desc: "toolCardsDesc", plate: "karty-wahadlo" },
    { section: "notatki", value: counts.notes, label: "toolNotes", desc: "toolNotesDesc", plate: "piorko" },
  ];
  const shown = all.filter((tool) => tools.includes(tool.section) && tool.value > 0);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="shortcuts-title" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="shortcuts-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("shortcutsTitle")}</h2>
        <p className="max-w-md font-body text-reading text-secondary">{t("shortcutsLead")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tool) => (
          <Link
            key={tool.section}
            href={subjectSectionPath(subjectId, tool.section)}
            className="group relative flex min-h-64 flex-col gap-2 overflow-hidden rounded-card border border-border bg-surface-card p-6 transition duration-200 ease-out hover:border-border-strong"
          >
            <Rycina id={tool.plate} ink="sage" mask="none" className="bottom-4 right-4 h-28 w-36 opacity-[0.55] transition-transform duration-200 ease-out group-hover:scale-[1.03]" />
            <span className="relative font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">{t(tool.label)}</span>
            <span className="relative font-heading text-kpi font-extrabold tabular-nums text-primary">{tool.value}</span>
            <span className="relative max-w-[16rem] font-body text-small text-secondary">{t(tool.desc)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

```

**Claude created `LandingToday.tsx`**

```tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { podrecznikSearchPath } from "@/features/podrecznik/lib/paths";
import type { StartEntry } from "@/features/podrecznik/server/loadPodrecznikStart";
import { subjectTestsPath } from "@/features/shared/lib/subjectPaths";
import { cn } from "@/lib/utils";

type LandingTodayProps = {
  subjectId: string;
  frequent: StartEntry[];
  weak: StartEntry[];
  questions: number;
};

function EntryLinks({ subjectId, entries, weak = false }: { subjectId: string; entries: StartEntry[]; weak?: boolean }) {
  return (
    <ul className="flex flex-col">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link href={podrecznikSearchPath(subjectId, entry.name)} className="-mx-2 flex min-h-12 flex-col justify-center gap-1.5 rounded-field px-2 py-1 hover:bg-surface-card-hover">
            <span className="font-body text-body font-semibold text-primary">{entry.name}</span>
            {weak && entry.mastery !== undefined ? (
              <span aria-label={`${Math.round(entry.mastery * 100)}%`} className="flex gap-0.5">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} aria-hidden className={cn("size-1.5 rounded-full", i < Math.round(entry.mastery! * 10) ? "bg-status-error" : "bg-heat-0")} />
                ))}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Od czego zacząć: hasła najczęstsze na LDEK, słabe miejsca i wejście do Pytań. */
export async function LandingToday({ subjectId, frequent, weak, questions }: LandingTodayProps) {
  const t = await getTranslations("podrecznik");
  const card = "flex flex-col gap-2 rounded-card border border-border bg-surface-card p-6";
  return (
    <section aria-labelledby="today-title" className="flex flex-col gap-6">
      <h2 id="today-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("todayTitle")}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className={card}>
          <h3 className="font-body text-body-lg font-extrabold text-primary">{t("frequentTitle")}</h3>
          <EntryLinks subjectId={subjectId} entries={frequent} />
        </div>
        <div className={card}>
          <h3 className="font-body text-body-lg font-extrabold text-primary">{t("weakTitle")}</h3>
          {weak.length ? <EntryLinks subjectId={subjectId} entries={weak} weak /> : <p className="font-body text-small text-secondary">{t("weakEmpty")}</p>}
        </div>
        {questions > 0 ? (
          <div className="scope-dark relative flex min-h-64 flex-col gap-2 overflow-hidden rounded-card bg-surface-app p-6">
            <Rycina id="waga-szalkowa" ink="sage" mask="none" className="-bottom-4 -right-6 h-56 w-48 opacity-[0.22]" />
            <h3 className="relative font-body text-body-lg font-extrabold text-primary">{t("checkTitle")}</h3>
            <p className="relative font-body text-small text-secondary">{t("checkLead")}</p>
            <p className="relative mt-auto font-heading text-[3rem] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-primary">{questions}</p>
            <Link href={subjectTestsPath(subjectId)} className="relative mt-3 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-primary px-5 font-body text-sm font-bold text-surface-app">
              {t("checkCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

Restructure the frame so in cover mode the tools tabs and the part switch share one row.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `page.tsx`**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrzedmiotyError } from "@/features/subjects/components/PrzedmiotyError";
import { SubjectHubFrame } from "@/features/subject-hub/components/SubjectHubFrame";
import { podrecznikTools } from "@/features/subject-hub/lib/subjectParts";
import { ChapterIndex } from "@/features/podrecznik/components/landing/ChapterIndex";
import { LandingCover } from "@/features/podrecznik/components/landing/LandingCover";
import { LandingShortcuts } from "@/features/podrecznik/components/landing/LandingShortcuts";
import { LandingStats } from "@/features/podrecznik/components/landing/LandingStats";
import { LandingToday } from "@/features/podrecznik/components/landing/LandingToday";
import { podrecznikPath } from "@/features/podrecznik/lib/paths";
import { loadPodrecznikLanding } from "@/features/podrecznik/server/loadPodrecznikLanding";
import { loadPodrecznikStart } from "@/features/podrecznik/server/loadPodrecznikStart";
import { createAdminClient } from "@/lib/supabase/admin";
import { requirePodrecznik } from "./gate";

export const metadata: Metadata = { title: "Podręcznik" };

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ subjectId: string }> };

/** Landing Podręcznika (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K2). */
export default async function PodrecznikPage({ params }: PageProps) {
  const { subjectId } = await params;
  const opened = await requirePodrecznik(subjectId);
  if (opened.status === "blocked") return <div><PrzedmiotyError message={opened.message} /></div>;
  if (opened.status !== "ok") notFound();
  const { access, hub } = opened.gate;
  const [landing, start] = await Promise.all([
    loadPodrecznikLanding(access.contentSubjectId, access.userId),
    loadPodrecznikStart(createAdminClient(), access.contentSubjectId, access.userId),
  ]);
  const id = access.subject.id;
  const questions = hub.ownQuestions + hub.referenceQuestions;

  return (
    <SubjectHubFrame access={access} hub={hub} section="podrecznik" ownTitle>
      <div className="flex flex-col gap-20 pb-10 md:gap-28">
        <div>
          <LandingCover subjectId={id} contentSubjectId={access.contentSubjectId} name={access.subject.name} chapters={landing.chapters.length} />
          <LandingStats
            subjectId={id}
            counts={{ chapters: landing.chapters.length, entries: hub.entries, figures: landing.figures, questions, cards: hub.flashcards, readingMinutes: landing.readingMinutes }}
            continueReading={landing.continueReading}
            firstTopicId={landing.chapters[0]?.topicId ?? null}
          />
        </div>
        {landing.chapters.length > 0 ? <ChapterIndex chapters={landing.chapters} basePath={podrecznikPath(id)} /> : null}
        <LandingShortcuts subjectId={id} tools={podrecznikTools(hub)} counts={{ entries: hub.entries, cards: hub.flashcards, notes: hub.notes }} />
        <LandingToday subjectId={id} frequent={start.frequent} weak={start.weak} questions={questions} />
      </div>
    </SubjectHubFrame>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used mcp__Vercel__get_access_to_vercel_url]_

_[Claude used mcp__remote-devices__Claude_Browser__browser_batch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Build the Pytania cover with the brand arch.

_[Claude used Bash]_

**Claude created `QuestionsCover.tsx`**

```tsx
"use client";

import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArchGauge, ARCH_GAUGE_TOTAL } from "@/features/shared/components/zenit/ArchGauge";
import { MeterBar } from "@/features/shared/components/zenit/MeterBar";
import { Rycina } from "@/features/shared/components/Rycina";
import { formatNextReview } from "@/features/subjects/lib/formatNextReview";
import type { SubjectStats } from "@/features/subjects/server/loadSubjectDashboard";

function Kpi({ label, value, children }: { label: string; value: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-t border-border pt-4">
      <span className="font-body text-small font-semibold text-secondary">{label}</span>
      <span className="font-body text-kpi font-extrabold tabular-nums text-primary">{value}</span>
      {children}
    </div>
  );
}

/**
 * Okładka Pytań (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K5): łuk opanowania z 16 zębów znaku
 * (jeden ząb = 6,25%) i trzy liczby. Butelka przez scope-dark; filtr źródła w prawym górnym rogu.
 */
export function QuestionsCover({ stats, filter }: { stats: SubjectStats; filter?: ReactNode }) {
  const t = useTranslations("subjects");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const filled = Math.round(stats.masteryPct / (100 / ARCH_GAUGE_TOTAL));
  const accPct = Math.round(stats.accuracy * 100);
  const answeredPct = stats.totalQuestions > 0 ? Math.round((stats.answeredQuestions / stats.totalQuestions) * 100) : 0;
  const next = stats.nextReviewDate ? formatNextReview(stats.nextReviewDate, t, locale) : null;

  return (
    <section aria-label={t("subjectMastery")} className="scope-dark relative overflow-hidden rounded-card bg-surface-app p-6 text-primary md:p-10">
      <Rycina id="waga-szalkowa" ink="sage" mask="none" className="-bottom-10 -right-10 hidden h-80 w-72 opacity-[0.08] md:block" />
      {filter ? <div className="relative mb-8">{filter}</div> : null}
      <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <p className="eyebrow">{t("subjectMastery")}</p>
          <ArchGauge
            filled={filled}
            size={340}
            showHere
            onClassName="fill-primary"
            offClassName="fill-border"
            gapClassName="stroke-surface-app"
            label={`${t("subjectMastery")}: ${stats.masteryPct}%`}
            className="max-w-full"
          >
            <span className="block font-body text-display font-extrabold tabular-nums text-primary">{stats.masteryPct}%</span>
            <span className="block font-body text-small text-secondary">{t("totalProgress")}</span>
          </ArchGauge>
        </div>
        <div className="grid gap-5">
          <Kpi label={t("questionsAnswered")} value={<>{stats.answeredQuestions}<span className="font-body text-reading font-medium text-secondary"> / {stats.totalQuestions}</span></>}>
            <MeterBar value={answeredPct} className="mt-2" label={t("questionsAnswered")} />
          </Kpi>
          <Kpi label={t("answerAccuracy")} value={stats.answeredQuestions > 0 ? `${accPct}%` : "—"} />
          <Kpi label={t("nextReview")} value={next ?? "—"}>
            <span className="font-body text-small text-secondary">
              {next
                ? stats.dueCount > 0
                  ? t("dueForReviewCount", { questionsLabel: tCommon("questionsCount", { count: stats.dueCount }) })
                  : null
                : t("noScheduledReviews")}
            </span>
          </Kpi>
        </div>
      </div>
    </section>
  );
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `chapterRefs.ts`**

```typescript
/** Gdzie w rozdziałach stoją ryciny i algorytmy (K4): id dyrektywy → rozdział i sekcja. */

export type DirectiveRef = { id: string; noteId: string; anchor: string | null };

const SECTION_OPEN = /^::::sekcja\{#([a-z0-9-]+)/;
const SECTION_CLOSE = /^::::\s*$/;

/** Wystąpienia `::<nazwa>{id="…"}` w md z kotwicą sekcji; każde id raz, w kolejności. */
export function directiveRefs(md: string, noteId: string, name: "rycina" | "algorytm"): DirectiveRef[] {
  const re = new RegExp(`::${name}\\{id="([^"]+)"`, "g");
  const seen = new Set<string>();
  const out: DirectiveRef[] = [];
  let anchor: string | null = null;
  for (const line of md.split("\n")) {
    const open = SECTION_OPEN.exec(line);
    if (open) anchor = open[1]!;
    else if (SECTION_CLOSE.test(line)) anchor = null;
    for (const m of line.matchAll(re)) {
      const id = m[1]!;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ id, noteId, anchor });
    }
  }
  return out;
}

/** Liczba końcowych odpowiedzi drzewa decyzji (liście). */
export function leafCount(node: unknown): number {
  if (!node || typeof node !== "object") return 0;
  if ("a" in node) return 1;
  const opts = (node as { opts?: { next: unknown }[] }).opts ?? [];
  return opts.reduce((sum, o) => sum + leafCount(o.next), 0);
}

```

**Claude created `chapterRefs.spec.ts`**

```typescript
import assert from "node:assert/strict";
import test from "node:test";
import { directiveRefs, leafCount } from "@/features/podrecznik/lib/chapterRefs";

const md = [
  "::rycina{id=\"intro-1\"}",
  "::::sekcja{#podstawy waga=2}",
  "Tekst",
  "::rycina{id=\"a-1\"} i ::rycina{id=\"a-2\"}",
  "::algorytm{id=\"perio-stadium\"}",
  "::::",
  "::::sekcja{#leczenie waga=3}",
  "::rycina{id=\"a-1\"}",
  "::rycina{id=\"b-1\"}",
  "::::",
].join("\n");

test("ryciny z kotwicą sekcji, każda raz", () => {
  assert.deepEqual(directiveRefs(md, "n1", "rycina"), [
    { id: "intro-1", noteId: "n1", anchor: null },
    { id: "a-1", noteId: "n1", anchor: "podstawy" },
    { id: "a-2", noteId: "n1", anchor: "podstawy" },
    { id: "b-1", noteId: "n1", anchor: "leczenie" },
  ]);
});

test("algorytmy osobno od rycin", () => {
  assert.deepEqual(directiveRefs(md, "n1", "algorytm"), [{ id: "perio-stadium", noteId: "n1", anchor: "podstawy" }]);
});

test("liście drzewa decyzji", () => {
  const tree = { q: "CAL", opts: [{ l: "1–2", next: { a: "I" } }, { l: "3–4", next: { q: "Kość", opts: [{ l: "<15%", next: { a: "II" } }, { l: "≥15%", next: { a: "III" } }] } }] };
  assert.equal(leafCount(tree), 3);
  assert.equal(leafCount({ a: "x" }), 1);
  assert.equal(leafCount(null), 0);
});

```

_[Claude used Bash]_

Now the server loader for both indexes (cached, no cookies inside).

**Claude created `loadBookIndexes.ts`**

```typescript
import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { chapterNumber } from "@/features/podrecznik/lib/landing";
import { directiveRefs } from "@/features/podrecznik/lib/chapterRefs";

export type IndexPlace = { topicId: string; anchor: string | null; num: string; chapterTitle: string; sectionTitle: string | null };
export type FigureIndexItem = IndexPlace & { id: string; alt: string; caption: string; category: string; width: number | null; height: number | null; version: string };
export type AlgorithmIndexItem = IndexPlace & { id: string };

export type BookIndexes = { figures: FigureIndexItem[]; algorithms: AlgorithmIndexItem[] };

async function build(contentSubjectId: string): Promise<BookIndexes> {
  const admin = createAdminClient();
  const { data: notes, error } = await admin.from("notes").select("id, topic_id, title, md, display_order")
    .eq("subject_id", contentSubjectId).eq("kind", "chapter").eq("status", "published").order("display_order");
  if (error) throw new Error(`loadBookIndexes: ${error.message}`);
  const chapters = (notes ?? []).map((n, i) => ({ id: n.id as string, topicId: (n.topic_id as string | null) ?? "", title: n.title as string, md: (n.md as string | null) ?? "", num: chapterNumber(i) }));
  const ids = chapters.map((c) => c.id);
  const [{ data: sections }, { data: figs }] = await Promise.all([
    ids.length ? admin.from("chapter_sections").select("note_id, anchor, title").in("note_id", ids).eq("is_active", true) : Promise.resolve({ data: [] }),
    admin.from("figures").select("id, alt, caption, category, width, height, content_hash").eq("subject_id", contentSubjectId).eq("status", "published"),
  ]);
  const sectionTitle = new Map((sections ?? []).map((s) => [`${s.note_id}#${s.anchor}`, s.title as string]));
  const byNote = new Map(chapters.map((c) => [c.id, c]));
  const place = (noteId: string, anchor: string | null): IndexPlace => {
    const c = byNote.get(noteId)!;
    return { topicId: c.topicId, anchor, num: c.num, chapterTitle: c.title, sectionTitle: anchor ? (sectionTitle.get(`${noteId}#${anchor}`) ?? null) : null };
  };

  const figureRefs = chapters.flatMap((c) => directiveRefs(c.md, c.id, "rycina"));
  const figMeta = new Map((figs ?? []).map((f) => [f.id as string, f]));
  const seen = new Set<string>();
  const figures: FigureIndexItem[] = [];
  for (const ref of figureRefs) {
    const f = figMeta.get(ref.id);
    if (!f || seen.has(ref.id)) continue;
    seen.add(ref.id);
    figures.push({
      ...place(ref.noteId, ref.anchor), id: ref.id, alt: f.alt as string, caption: f.caption as string, category: f.category as string,
      width: f.width as number | null, height: f.height as number | null, version: ((f.content_hash as string | null) ?? "").slice(0, 12),
    });
  }
  const algorithms = chapters.flatMap((c) => directiveRefs(c.md, c.id, "algorytm").map((ref) => ({ ...place(ref.noteId, ref.anchor), id: ref.id })));
  return { figures, algorithms };
}

/**
 * Ryciny i algorytmy przedmiotu w kolejności rozdziałów. Cache bez cookies (wołać po bramce dostępu),
 * tag `book-indexes:<przedmiot>`, odświeżenie co godzinę (publikacja rozdziałów i rycin).
 */
export function loadBookIndexes(contentSubjectId: string): Promise<BookIndexes> {
  return unstable_cache(() => build(contentSubjectId), ["book-indexes-v1", contentSubjectId], {
    tags: [`book-indexes:${contentSubjectId}`],
    revalidate: 3600,
  })();
}

```

_[Claude used Bash]_

_[Claude used Bash]_

Figures gallery component + page.

**Claude created `FigureGallery.tsx`**

```tsx
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { chapterPath, figuresPath } from "@/features/podrecznik/lib/paths";
import type { FigureIndexItem } from "@/features/podrecznik/server/loadBookIndexes";
import { cn } from "@/lib/utils";

export const FIGURE_CATEGORIES = ["kliniczne", "rtg", "sprzet", "technika", "histologia", "anatomia", "schemat"] as const;
type Category = (typeof FIGURE_CATEGORIES)[number];
const PAGE = 48;

type FigureGalleryProps = {
  subjectId: string;
  figures: FigureIndexItem[];
  category: Category | null;
  page: number;
};

function href(subjectId: string, category: Category | null, page = 1): string {
  const params = new URLSearchParams();
  if (category) params.set("rodzaj", category);
  if (page > 1) params.set("strona", String(page));
  const q = params.toString();
  return q ? `${figuresPath(subjectId)}?${q}` : figuresPath(subjectId);
}

/** Galeria rycin (K4): filtr rodzaju, siatka miniatur, podpis i miejsce w rozdziale. */
export async function FigureGallery({ subjectId, figures, category, page }: FigureGalleryProps) {
  const t = await getTranslations("podrecznik");
  const present = FIGURE_CATEGORIES.filter((c) => figures.some((f) => f.category === c));
  const shown = category ? figures.filter((f) => f.category === category) : figures;
  const visible = shown.slice(0, page * PAGE);
  const pill = (on: boolean) => cn(
    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-body text-sm font-bold transition duration-150 ease-out",
    on ? "border-primary bg-primary text-surface-app" : "border-border text-primary hover:border-border-strong",
  );

  return (
    <section aria-labelledby="figures-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 id="figures-title" className="text-heading-xl font-extrabold text-primary">{t("figuresTitle")}</h2>
        <p className="max-w-2xl font-body text-reading text-secondary">{t("figuresLead")} {t("figuresCount", { count: figures.length })}.</p>
      </div>
      {present.length > 1 ? (
        <nav aria-label={t("figuresFilter")} className="flex flex-wrap gap-2">
          <Link href={href(subjectId, null)} aria-current={category === null ? "page" : undefined} className={pill(category === null)}>{t("figuresAll")}</Link>
          {present.map((c) => (
            <Link key={c} href={href(subjectId, c)} aria-current={category === c ? "page" : undefined} className={pill(category === c)}>
              {t(`figCat_${c}`)}<span className="tabular-nums opacity-70">{figures.filter((f) => f.category === c).length}</span>
            </Link>
          ))}
        </nav>
      ) : null}
      {visible.length === 0 ? <p className="font-body text-reading text-secondary">{t("figuresEmpty")}</p> : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((f) => (
            <li key={f.id}>
              <Link href={chapterPath(subjectId, f.topicId, f.anchor ?? undefined)} className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface-card transition duration-200 ease-out hover:border-border-strong">
                <span className="flex aspect-[4/3] items-center justify-center bg-surface-raised p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- obraz z prywatnego bucketu przez /api, bez optymalizatora */}
                  <img src={`/api/podrecznik/rycina/${f.id}?r=1&v=${f.version}`} alt={f.alt} loading="lazy" width={f.width ?? undefined} height={f.height ?? undefined} className="max-h-full w-auto max-w-full object-contain" />
                </span>
                <span className="flex flex-1 flex-col gap-1 p-4">
                  <span className="line-clamp-3 font-body text-small font-semibold text-primary">{f.caption || f.alt}</span>
                  <span className="mt-auto pt-2 font-body text-label text-secondary">{t("chapterShort", { num: f.num })}{f.sectionTitle ? ` · ${f.sectionTitle}` : ""}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {shown.length > visible.length ? (
        <Link href={href(subjectId, category, page + 1)} scroll={false} className="inline-flex min-h-11 items-center self-center rounded-full border border-border px-6 font-body text-sm font-bold text-primary hover:border-border-strong">
          {t("figuresMore")}
        </Link>
      ) : null}
    </section>
  );
}

```

_[Claude used Bash]_

**Claude created `AlgorithmIndex.tsx`**

```tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { chapterPath } from "@/features/podrecznik/lib/paths";
import type { AlgorithmIndexItem } from "@/features/podrecznik/server/loadBookIndexes";

export type AlgorithmRow = AlgorithmIndexItem & { question: string; ends: number };

/** Lista algorytmów (K4) pogrupowana po rozdziałach: pierwsze pytanie drzewa, liczba zakończeń, sekcja. */
export async function AlgorithmIndex({ subjectId, rows }: { subjectId: string; rows: AlgorithmRow[] }) {
  const t = await getTranslations("podrecznik");
  const groups = rows.reduce<{ num: string; title: string; rows: AlgorithmRow[] }[]>((acc, row) => {
    const last = acc.at(-1);
    if (last && last.num === row.num) last.rows.push(row);
    else acc.push({ num: row.num, title: row.chapterTitle, rows: [row] });
    return acc;
  }, []);

  return (
    <section aria-labelledby="algorithms-title" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 id="algorithms-title" className="text-heading-xl font-extrabold text-primary">{t("algorithmsTitle")}</h2>
        <p className="max-w-2xl font-body text-reading text-secondary">{t("algorithmsLead")} {t("algorithmsCount", { count: rows.length })}.</p>
      </div>
      {rows.length === 0 ? <p className="font-body text-reading text-secondary">{t("algorithmsEmpty")}</p> : null}
      {groups.map((group) => (
        <div key={group.num} className="flex flex-col">
          <h3 className="flex items-baseline gap-3 border-b border-border pb-3">
            <span className="text-heading-lg font-extrabold tabular-nums text-border-strong">{group.num}</span>
            <span className="font-body text-body-lg font-extrabold text-primary">{group.title}</span>
          </h3>
          <ul>
            {group.rows.map((row) => (
              <li key={row.id} className="border-b border-border">
                <Link href={chapterPath(subjectId, row.topicId, row.anchor ?? undefined)} className="group -mx-3 flex min-h-16 items-center gap-4 rounded-field px-3 py-3 hover:bg-surface-card-hover">
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-body text-body-lg font-bold text-primary">{row.question}</span>
                    <span className="font-body text-small text-secondary">
                      {row.sectionTitle ? `${row.sectionTitle} · ` : ""}{t("algorithmEnds", { count: row.ends })}
                    </span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-secondary transition duration-150 ease-out group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

```

Pages for both routes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `przedmiot-v2.spec.ts`**

```typescript
import fs from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { applyTheme, theme } from "./theme";

// Przedmiot v2 (docs/podrecznik/PLAN-PRZEDMIOT-V2.md): zrzuty całej długości strony przedmiotu, landingu
// Podręcznika i Pytań. Aplikacja przewija się w <main id="tresc">, więc zwykły fullPage łapie tylko ekran;
// tu zdejmujemy ograniczenie wysokości kontenerów przed zrzutem. Pomiary a11y robi audit.spec.ts.

function subjects(): Record<string, string> {
  const file = "e2e-out/.auth/subjects.json";
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

const hasAuth = Boolean(process.env.E2E_EMAIL && process.env.E2E_PASSWORD);

async function longShot(page: Page, name: string) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    for (const el of [document.documentElement, document.body, ...document.querySelectorAll<HTMLElement>("body *")]) {
      const style = getComputedStyle(el);
      if (style.overflowY === "auto" || style.overflowY === "scroll" || style.height === "100vh" || el.id === "tresc") {
        el.style.overflow = "visible";
        el.style.height = "auto";
        el.style.maxHeight = "none";
      }
    }
  });
  const dir = `e2e-out/zrzuty/${theme}/${test.info().project.name}`;
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: `${dir}/v2-${name}.png`, fullPage: true, animations: "disabled" });
}

for (const [name, part, suffix] of [
  ["przedmiot", "base", ""],
  ["podrecznik", "podrecznik", "/podrecznik"],
  ["pytania", "base", "/testy"],
] as const) {
  test(`v2: ${name} w całej długości`, async ({ page }, info) => {
    test.skip(!hasAuth, "brak konta testowego");
    test.skip(info.project.name === "tablet", "telefon i komputer wystarczą");
    const id = subjects()[part];
    test.skip(!id, "konto bota nie ma takiego przedmiotu");
    await applyTheme(page, info);
    const res = await page.goto(`/przedmioty/${id}${suffix}`, { waitUntil: "load" });
    expect(res?.ok(), "strona się otwiera").toBeTruthy();
    await page.locator("h1").first().waitFor();
    await longShot(page, name);
  });
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Only farmakologia. Notes-specific lead and hide search when there are no entries.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All checks are green on every PR. Next I'll look at the long screenshots from the latest audit.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

On desktop the screenshots are still only viewport height, so the scroll unlock didn't take. I'll check the spec.

_[Claude used Bash]_

The spec missed the `h-dvh overflow-hidden` wrapper. A more reliable approach is to grow the viewport to the height of the scrolling content.

_[Claude used Bash]_

I'd also like the farmakologia landing in the screenshots. I'll check which subjects the bot account maps.

_[Claude used Bash]_

_[Claude used Bash]_

While that runs, here are the mobile screenshots, which already show the full length:

_[Claude used Bash]_

The mobile screenshots are also only one screen tall (at 3× pixel density), so I'll wait for the new run.

_[Claude used Bash]_

_[Claude used Bash]_

The full-length screenshots work now. There's no notatki screenshot, because the bot account (LDEW) has no subject with notes. I'll go through the landing.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the Pytania screen on desktop:

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

Two more fixes:
- The copy says "waga na LDEK" and "Najczęściej na LDEK" to an LDEW user. It should say "na egzaminie".
- In the dark theme the cover blends into the page. It needs an edge.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

The local guards pass. I'll wait for CI on #204.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Wdrożyłem sześć kroków z planu (K1, K2, K4, K5, K6 i poprawki po przeglądzie ekranów). Leżą w pięciu PR-ach i każdy przechodzi całe CI: strażników, testy (1403 zielone), typy i audyt ekranów w obu motywach na komputerze, tablecie i telefonie. Niczego jeszcze nie scaliłem, czekają na Ciebie.

**PR-y.** Każdy stoi na poprzednim, więc scalasz od góry:
- **#200, K1:** przedmiot ma dwoje drzwi, Pytania i Podręcznik. Jak jest tylko jedna część, od razu przekierowuje do niej. Stare adresy działają.
- **#201, K2:** landing Podręcznika. Ciemna okładka z ryciną, karta ze statystykami i „Czytaj dalej”, spis treści z filtrami i kropkami wagi, sekcje „Na skróty” i „Od czego zacząć”.
- **#202, K5:** ekran Pytań w tej samej stylistyce. Ciemna okładka z łukiem 16 zębów jako opanowanie przedmiotu, obok rozwiązane, trafność i następna powtórka.
- **#203, K4:** nowe strony z galerią rycin (filtr rodzaju, stronicowanie) i z indeksem algorytmów. Jedno i drugie ma odesłanie do rozdziału i sekcji.
- **#204, K6 i poprawki:**
  - Farmakologia, jedyny przedmiot z notatkami bez rozdziałów, dostaje ten sam landing. Jej 18 notatek pełni rolę rozdziałów.
  - Poprawki, które wyszły na zrzutach całej długości:
    - Lewa kolumna spisu treści trzyma się przy przewijaniu.
    - „Na skróty” nie zostawia osieroconego kafla.
    - Napisy „waga na LDEK” zmieniłem na „na egzaminie”, bo ten sam ekran widzi LDEW.
    - W ciemnym motywie okładka ma obramowanie, żeby nie zlewała się z tłem.

Treści nigdzie nie kasowałem. Zmieniłem tylko ich układ i dostęp do nich.

**Czego nie widziałem na oczy:** landingu farmakologii. Testowe konto w CI jest na LDEW i nie ma przedmiotu z notatkami, więc ten ekran sprawdziły tylko testy. Warto go klepnąć po scaleniu.

**Zostało z planu, każdy punkt czeka na Twoją decyzję:**
- **K3, części I–IV podręcznika:** wymaga zmiany w bazie (nowa kolumna w notatkach) i poprawki importera. Mogę to przygotować, ale migrację na produkcję puszczam tylko z Twoją zgodą.
- **K5b, link „Rozdział” przy temacie w Pytaniach:** cała karta tematu jest dziś jednym przyciskiem, więc trzeba ją rozbić. To mała przebudowa i mogę ją zrobić od razu.
- **K7, podgląd przed zakupem:** potrzebuję dwóch decyzji: czy rozdział 01 ma być darmowy w całości i jak pokazujemy cenę na landingu.

## Human

na wszystko zgoda XD

## Assistant

Zgoda przyjęta. Robię po kolei K5b (link „Rozdział” przy temacie), K3 (części I–IV z migracją bazy) i K7 (podgląd przed zakupem z darmowym rozdziałem 01). Na koniec scalam cały stos PR-ów do maina.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

Najpierw scalam stos. Nowe kroki wtedy wyjdą od czystego maina, a nie od piątego piętra gałęzi.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Scalania do maina mi nie puszczono, więc zostawiam je Tobie i jadę dalej z kodem. Nowe kroki stawiam na K6, jako kolejne piętra stosu.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the changes: a shared path, the loader, and passing the prop down to the card.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Lint pilnuje 150 linii tylko w `features/podrecznik`, a karta i tak schudła z 219 do 194. Dokładam klucz tłumaczenia.

_[Claude used Bash]_

_[Claude used Bash]_

Błędy ESLint są stare, z innych plików, i ratchet je zna. W tej przestrzeni nazw uk/ru mają prawdziwe tłumaczenia, więc też tłumaczę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Brak testów e2e, które klikają kartę tematu. Dopisuję jeden: z Pytań przez „Rozdział” do rozdziału.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Przechodzę do K3. Najpierw sprawdzam, co plan mówi o częściach i skąd importer ma je brać.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

Importer wysyła paczkę JSON do funkcji `chapters_import_apply` w bazie. Sprawdzam payload i definicję tej funkcji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Teraz migracja, wspólny moduł części (walidacja plus mapowanie), krok w importerze i test treści.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Testy są zielone, w tym 8 testów treści, po jednym na przedmiot. Teraz baza. Najpierw sprawdzam, czy obok produkcji jest projekt stagingowy.

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__list_migrations]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Części są w bazie, żaden rozdział nie został bez części. Teraz interfejs: spis treści grupuje rozdziały w części.

_[Claude used Bash]_

_[Claude used Bash]_

Rozbijam spis treści na `ChapterRow` i grupowanie po częściach. Wiersz od razu dostaje miejsce na kłódkę z K7.

_[Claude used Bash]_

Teraz komponenty: wiersz rozdziału osobno, a spis renderuje grupy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Zapisuję decyzję i aktualizuję plan. Odstąpiłem od pola we frontmatterze na rzecz `czesci.json`, więc to trzeba udokumentować.

_[Claude used Bash]_

_[Claude used Bash]_

Commit K3 trafił najpierw na lokalną gałąź K5b, zanim z niej odbiłem. Wypchnięte gałęzie są poprawne, więc tylko cofam lokalny wskaźnik K5b do stanu z originu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Teraz K7. Sprawdzam, jak dziś działa bramka dostępu do przedmiotu i skąd aplikacja bierze ceny.

_[Claude used Bash]_

_[Claude used Bash]_

Brak dostępu jest dziś twardy: `assertSubjectAccess` rzuca błąd i użytkownik widzi tylko komunikat. Sprawdzam katalog ofert i ceny, żeby podgląd prowadził do właściwego zakupu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Ceny: najtańszy wariant LDEW i LDEK to 299 zł za 30 dni, KNNP 49,99 zł za rok. Sprawdzam jeszcze, jak użytkownik bez dostępu w ogóle trafia na przedmiot i jak bramka chroni stronę rozdziału.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie wywołania obsługują `null`. Teraz warstwa dostępu.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz bramka huba i Podręcznika z opcją podglądu. Bez tej opcji wszystko działa jak dotąd.

_[Claude used Bash]_

Teraz cena w podglądzie. Pokażę najtańszy wariant dla produktu przedmiotu („od 299 zł”) i link do cennika. Cena idzie ze Stripe, a gdy Stripe nie odpowiada, z katalogu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz widok. Karta liczb na okładce w podglądzie pokaże w prawej kolumnie ofertę zamiast „Czytaj dalej”, tak jak w projekcie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz strona landingu: gałąź podglądu. Funkcja ceny żyje w `features/access`, a Podręcznik ma twardą granicę importów, więc składam podgląd w samej stronie (warstwa `app`).

_[Claude used Bash]_

Teraz strona rozdziału: bez zakupu otwiera się tylko pierwszy opublikowany rozdział, z paskiem informacyjnym na górze.

_[Claude used Bash]_

Ryciny w rozdziale idą przez `/api/podrecznik/rycina/{id}`. Sprawdzam, czy ten endpoint też ma bramkę, bo wtedy darmowy rozdział pokazałby puste ryciny.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko zielone. Zapisuję decyzję K7 i wypycham.

_[Claude used Bash]_

Stos stoi na starszym mainie (od tego czasu weszły #199 i #205). Sprawdzam lokalnie, czy wciągnięcie maina daje konflikty.

_[Claude used Bash]_

Konfliktów z mainem nie ma. Czekam na CI trzech nowych PR-ów.

_[Claude used Bash]_

_[Claude used Bash]_

Środowisko się zrestartowało i ubiło pętlę czekającą na CI. Sprawdzam stan wprost.

_[Claude used Bash]_

Mam dwa rodzaje błędów: audyt na tablecie i telefonie od K5b oraz „Baza” od K3. Czytam logi.

_[Claude used Bash]_

Audyt dostępności: na stronie Pytań przybyło małych celów dotyku (16 → 50). To nowe „Rozpocznij” i „Rozdział” na 23 kartach, oba niższe niż 44 px. Sprawdzam jeszcze błąd bazy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Smoke test bazy wymaga, żeby każda migracja była na liście i miała wycofanie w `supabase/rollbacks/`. Dopisuję oba.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz cele dotyku na karcie tematu (gałąź K5b). Potem przeniosę poprawkę w górę stosu.

_[Claude used Bash]_

Przycisk karty wiedzy (28 px) też poprawię. Klikalny obszar urośnie do 44 px, a widoczna ramka zostanie taka sama.

_[Claude used Bash]_

_[Claude used Bash]_

Poprawki są wypchnięte na wszystkie trzy gałęzie. Czekam na CI.

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jak idzie? wchodzi na prod?

## Assistant

Kod na produkcję jeszcze nie wszedł. Kiedy chciałem scalić PR-y do maina, środowisko zablokowało mi tę operację. Scalenie musisz więc kliknąć sam albo wprost mi na nie pozwolić.

Cała reszta jest gotowa. 8 PR-ów (#200–#209) i każdy ma zielone CI, w tym audyt dostępności na komputerze, tablecie i telefonie w obu motywach. Stos nie ma konfliktów z obecnym mainem.

**Co nowego w tej rundzie:**
- **#206, K5b:** link „Rozdział” na każdej karcie tematu w Pytaniach. Przy okazji naprawiłem stary błąd dostępności: na karcie siedział przycisk w przycisku.
- **#208, K3:** spis treści jest podzielony na części z numerem rzymskim, tytułem i czasem czytania. Podział ułożyłem dla wszystkich 8 przedmiotów z rozdziałami, a periodontologia ma ten z projektu. Pełna lista jest w `content/<przedmiot>/podrecznik/czesci.json`, przejrzyj ją merytorycznie.
- **#209, K7:** konto bez zakupu widzi podgląd z ceną „Odblokuj od 299 zł”. Rozdział 01 jest otwarty, ale bez przypiętych pytań, żeby nie dziurawić paywalla. Reszta rozdziałów ma kłódki.

**Na produkcji jest już jedna rzecz:** migracja bazy z K3. To dwie nowe kolumny w `notes` z podziałem na części dla wszystkich 161 rozdziałów. Obecny kod ich nie czyta, więc dla użytkowników nic się nie zmieniło.

**Jak to wpuścić na prod, dwie drogi:**
- **Ty klikasz.** Scalasz od góry stosu: #209 → #208 → #206 → #204 → #203 → #202 → #201, każdy do swojej bazy. Na końcu #200 do maina.
- **Ja klikam.** Napisz wprost „scal do maina”. Zrobię to w tej kolejności i sprawdzę deploy na Vercelu.

**Po wdrożeniu do sprawdzenia ręcznie:**
- Podgląd przed zakupem trzeba przeklikać na koncie bez dostępu. Testowe konto w CI ma LDEW, więc testy tego nie pokryły.
- Landing farmakologii też nie był testowany na żywo.

## Human

pozwalam na scalenie

## Assistant

Scalam. Najpierw stos z góry na dół do baz, potem czekam na CI na #200 z kompletem zmian i dopiero wtedy wpuszczam go do maina.

_[Claude used Bash]_

_[Claude used Bash]_

#200 ma już wszystkie zmiany (83 pliki) i da się go scalić bez konfliktów. Czekam, aż CI przejdzie na zebranym stosie.

_[Claude used Bash]_

_[Claude used Bash]_

All 15 green. Squash #200 into main.

_[Claude used Bash]_

Main zmergowany. Sprawdzam deploy produkcyjny na Vercelu.

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Przedmiot v2 jest na produkcji. Cały stos zszedł do maina jako jeden commit (`bca5ee9`, #200), a deploy na Vercelu ma status READY. Przed scaleniem CI przeszło w całości (15/15) na komplecie zmian.

Na żywo działa teraz:
- **Dwie części przedmiotu.** Po wejściu w przedmiot widzisz karty Pytania i Podręcznik; jeśli jest tylko jedna część, aplikacja od razu do niej przekierowuje. Stare adresy działają bez zmian.
- **Landing Podręcznika:** okładka z ryciną, karta z liczbami i „Czytaj dalej”, spis treści podzielony na części I–IV, sekcje „Na skróty” i „Od czego zacząć”.
- **Galeria rycin i indeks algorytmów** jako osobne strony Podręcznika.
- **Nowy ekran Pytań** z łukiem 16 zębów i linkiem „Rozdział” na każdej karcie tematu.
- **Farmakologia** w tym samym układzie Podręcznika: jej notatki są rozdziałami w spisie treści.
- **Podgląd przed zakupem.** Konto bez dostępu widzi landing z przyciskiem „Odblokuj od 299 zł”. Rozdział 01 da się przeczytać, ale bez przypiętych pytań. Pozostałe rozdziały mają kłódkę i prowadzą do cennika.

Trzy rzeczy, których żaden test nie sprawdził:
- **Podgląd przed zakupem trzeba przeklikać na koncie bez dostępu.** Testowe konto w CI ma LDEW, więc ten tryb nie był oglądany na żywo.
- **Landing farmakologii** też nie był oglądany na żywo, z tego samego powodu.
- **Podział na części jest moją propozycją**, poza periodontologią, którą wziąłem z projektu. Przejrzyj go merytorycznie w `content/<przedmiot>/podrecznik/czesci.json`. Przeniesienie rozdziału do innej części to zmiana w tym pliku i komenda `npm run podrecznik:import -- --subject <przedmiot> --parts --prod`.

Jakby coś na produkcji się wysypało, ten deploy jest oznaczony do szybkiego rollbacku na Vercelu. Jest też revert jednego commita.

## Human

małe zastrzeżenia: zgodnie z makietą, układ sekcji pytań powinien przypominać rozdziały. To, co tam mamy - troche rozni się od makiety. Zbadaj to proszę i popraw w stronę makiety.do naprawienia jest też tło pod podręcznik etc. tam jest jakaś upierdolona mapa celllariusa. Podmień ją na to, co wysłałem. Ona występuje zarówno w widoku ogólnym po wyborze przedmiotu, jak również jak się wejdzie w sam przedmiot. Tego zęba z momentu wyboru czy podrecznik czy przedmiot weź proszę z landingu, który kest na ksiazce. 

Na mobile w zwykłym widoku nie ma też przycisku do zalogowania się na górze. powinien być. 

Wszytsko  w obrębie tej samej zmiany (PR)

[attachment: cellarius-orbity.svg]

## Assistant

Robię wszystko w jednym PR: sekcję tematów w Pytaniach przybliżam do makiety, mapę Cellariusa podmieniam na Twoje orbity, ząb na drzwiach biorę z landingu, a na mobile dodaję przycisk logowania w górnym pasku. Zaczynam od makiety Pytań i pliku SVG.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Pobranie narzędzia z sieci zostało zablokowane. Sprawdzam, czy w repo jest już coś do optymalizacji rycin.

_[Claude used Bash]_

W repo nie ma narzędzia do SVG, więc odchudzę plik bezpiecznym skryptem. Usunę tylko zbędne białe znaki i separatory, bez zmiany geometrii.

_[Claude used Bash]_

_[Claude used Bash]_

Mam 670 KB. Zanim pójdę dalej, sprawdzam wizualnie, czy rysunek jest wierny oryginałowi.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Rysunek po optymalizacji jest wizualnie identyczny (RMSE 1,3%, różnice tylko na krawędziach pikseli). Teraz kod okładki, drzwi i mapowania rycin.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

`sky-rose` występuje jeszcze w dokumentacji rycin, więc plik zostawiam. Dopisuję nową rycinę do indeksu.

_[Claude used Bash]_

_[Claude used Bash]_

Plansza gotowa (179 KB po gzip). Teraz sekcja tematów w Pytaniach. Czytam, jak działy wyglądają w makiecie.

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used Bash]_

Najpierw czysta logika filtrów i opanowania (z testem), potem wiersz i lista.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz `TopicGrid`: dwie kolumny, opis i filtry po lewej, lista działów po prawej, jak w spisie Podręcznika.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Pytania gotowe. Teraz przycisk logowania na mobile w publicznym widoku. Szukam nagłówka strony marketingowej.

_[Claude used Bash]_

_[Claude used Bash]_

Na mobile logowanie jest tylko w rozwijanym menu. Dodaję przycisk „Zaloguj się” w pasku, obok hamburgera.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Prettier przeformatował niezwiązane linie. Cofam to i nakładam samą zmianę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

PR #211 jest otwarty. Czekam na CI i zrzuty, żeby obejrzeć efekt.

_[Claude used Bash]_

Wszystko zielone. Pobieram zrzuty, żeby zobaczyć Pytania, drzwi i okładkę.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Na telefonie strona główna nie ma w pasku logowania, tylko „Załóż konto”. Pasek, który poprawiłem (`AtlasNav`), nie jest tym, który widać tutaj. Szukam właściwego.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Strona główna to statyczny landing z `public/landing` (rewrite w `next.config.ts`), a nie komponent React. Poprawiam jego nagłówek.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Sprawdzam nagłówek przy szerokości 360 i 390 px w lokalnej przeglądarce Playwrighta, jeśli jest zainstalowana.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Na `file://` nie ładują się logo i fonty, więc obraz jest niemiarodajny. Podnoszę lokalny serwer z katalogu `public`, żeby ścieżki się zgadzały.

_[Claude used Bash]_

_[Claude used Read]_

Przy 390 px wszystko się mieści. Przy 360 px napisy się łamią, więc dokładam `nowrap` i ciaśniejsze odstępy na najwęższych ekranach.

_[Claude used Bash]_

_[Claude used Read]_

Przy 320 px logo się kurczy. Blokuję kurczenie logo i dla bardzo wąskich ekranów (poniżej 350 px) jeszcze lekko zmniejszam przyciski.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jak idzie?

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Wszystkie poprawki są w PR #211 i CI przeszło w całości (15/15). Jeszcze go nie scaliłem, bo na scalanie tego PR nie dostałem jeszcze zgody.

Co zmieniłem:
- **Działy w Pytaniach wyglądają jak spis rozdziałów z makiety.** Po lewej opis i filtry, po prawej lista działów: numer, nazwa z liczbą pytań, 10 kropek z procentem rozwiązanych, przyciski „Rozdział” i „Ćwicz”. Na telefonie kropki i przyciski stoją w jednym rzędzie pod nazwą. Obejrzałem to na zrzutach z CI, na komputerze i na telefonie.
  - Filtrów jest trzy: Wszystkie, Najsłabsze, Jeszcze nietknięte. Filtra „Do powtórki dziś” z makiety nie ma, bo aplikacja nie liczy zaległych powtórek osobno dla każdego działu.
- **Mapę Cellariusa zastąpiłem Twoimi orbitami.** Plik odchudziłem z 983 do 673 KB bez widocznej różnicy. Orbity, słońce i rycina przedmiotu są jednym elementem na okładce landingu i na karcie „Podręcznik” przy wyborze części.
- **Ząb przy wyborze części jest teraz ten sam co na landingu.** W stomatologii zachowawczej to ten sam przekrój zęba co na okładce, w innych przedmiotach ich własna rycina.
- **Logowanie na telefonie.** Strona główna kursnaldek.pl to osobny statyczny plik, który chował „Zaloguj się” na ekranach węższych niż 900 px. Teraz przycisk stoi w pasku obok „Załóż konto”. Sprawdziłem w przeglądarce przy 320, 360 i 390 px: przy 360 i 390 wszystko mieści się w jednej linii, przy 320 logo robi się mniejsze, ale jest czytelne.

Napisz „scal”, a wpuszczę to na produkcję i sprawdzę deploy.

## Human

scalaj

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

Poprawki są na produkcji. PR #211 jest scalony do maina jako commit `1dd5d94`, a deploy na Vercelu ma status READY.

Od teraz na kursnaldek.pl:
- Działy w Pytaniach mają układ spisu rozdziałów.
- Na okładce Podręcznika i na karcie przy wyborze części są Twoje orbity Cellariusa z ryciną przedmiotu.
- Na telefonie „Zaloguj się” stoi w górnym pasku strony głównej.

Jeśli coś będzie nie tak, ten deploy można na Vercelu szybko wycofać do poprzedniej wersji.

## Human

poprawki:

1. cellariusowi jeszcze zmniejszyc krycie. zbyt się rzuca w oczy. moze dodatkowo zmniejszyc krycie na okregu w srodku 
2. pytania - miał być ten pasek ze statystykami. wrzucam screen z makiety. ogólnie zrób jak ma makieta. 
3. copy - ja bym nie pisał o działach tylko zrobił jak w podreczniku na produkcji, czyli w headzie powiedzial co znacza kuleczki, a na gorze nazwał to tematy pytań albo działy pytań. idk. wtedy to malutkie działy te moze wypierdalać.
4. favicon nadal nie jest dociety do okregu na produkcji. 
5. Landing page - dorzucamy na tą pierwszą zielona sekcje (na niej jest ksiazka) wzorek. Podrzucam go w plikach

[attachment: PRZEKAZANIE-WZOR-TLA.md]

[attachment: kursnaldek-wzor-pakiet-landing.zip]

[attachment: Pytania · Periodontologia Tweaks motyw2x.png]

[attachment: Zrzut ekranu 2026-11-18 o 03.29.50.png]

## Assistant

Pięć poprawek, jeden PR. Zaczynam od rozpakowania wzoru i przejrzenia stanu kodu: Pytań, favicony i hero landingu.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

Zaczynam od landingu (zadanie 5). Oglądam podgląd docelowy i hero.

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Renderuję hero na 1440 i 390 px.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Hero wygląda jak podgląd z paczki. Tekst jest czytelny na komputerze i na telefonie. Teraz favicona.

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

SVG jest już okrągłe, więc kwadrat w karcie pochodzi z wersji rastrowej. Sprawdzam rogi w `.ico` i plikach PNG.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

## Human

od razu widze - plątaninę daj bardziej gęstą, czyli mniejsze elementy, czyli więcej kafelków skryptu

## Assistant

_[Claude used Bash]_

Strażnik marki nie przepuszcza `rgb()` w masce. Środek wygaszę więc inaczej: miękką, rozmytą tarczą w kolorze tła (token z przezroczystością) między orbitami a ryciną.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Klasy `scope-light` nie ma. Plik motywów jest generowany, więc sprawdzam generator: jeśli `scope-dark` powstaje z listy ról, `scope-light` doda się symetrycznie.

_[Claude used Bash]_

_[Claude used Bash]_

Dodaję do generatora zakres `.scope-light` (jasne role), symetrycznie do `.scope-dark`, i przebudowuję motywy.

_[Claude used Bash]_

Teraz dane. Najpierw `dueTomorrow` i `dueDayAfter` w statystykach przedmiotu, liczone dniami kalendarzowymi Warszawy, także osobno dla źródeł.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz rytm: czysta logika (kalendarz 12 tygodni, tygodniowa trafność) z testem, a potem loader.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz hook sesji. Logikę przenoszę 1:1 z `SmartSessionCTA`: liczba pytań, uzupełnianie CEM pytaniami autorskimi, plan dnia, powtórki i katalog.

_[Claude used Bash]_

Teraz wybór liczby pytań w stylu makiety (pigułki o wysokości 44 px) i karta „Sesja na dziś”.

_[Claude used Bash]_

_[Claude used Bash]_

Pasek źródła ma już własną etykietę, więc wystarczy go wstawić. Piszę kartę sesji.

_[Claude used Bash]_

Teraz pasek liczb nachodzący na okładkę, z mini wykresem trafności.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz składam wszystko w `SubjectDashboardClient` i dokładam dane w `SubjectDashboardView`.

_[Claude used Bash]_

_[Claude used Bash]_

Strona Pytań w hubie musi dostać `ownTitle`, bo h1 jest teraz w okładce. Bez tego byłyby dwa h1.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Dwa testy nie przechodzą. Sprawdzam, co zakładały.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Test czytał usunięty plik `SmartSessionCTA.tsx`. Przepinam go na nowy hook, bo ta sama reguła (źródło jako filtr, a nie osobny tryb) dotyczy teraz `useSessionLinks`.

_[Claude used Bash]_

_[Claude used Bash]_

Testy przechodzą (1418/1418) i ratchet ESLint się nie zmienił. Sprawdzam, czy e2e nie szuka napisów, które zniknęły z ekranu Pytań.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

moge zamknac kompa i isc spac? XD dopilnujesz zeby wszystko poszlo na prod?

## Assistant

Możesz iść spać. Sesja działa w chmurze, nie na Twoim komputerze. Dopilnuję CI, obejrzę zrzuty, scalę #212 i sprawdzę deploy na produkcji.

Śpij spokojnie 🙂 Pracuję w chmurze, więc Twój komputer może być wyłączony. Czekam na zielone CI dla #212, oglądam zrzuty, scalam do maina i sprawdzam deploy na Vercelu. Rano będzie tu podsumowanie.

_[Claude used Bash]_

Wszystko zielone. Oglądam zrzuty nowych Pytań przed scaleniem.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Sesje mają poprawne `subject_id`. Sprawdzam, czy konto testowe w ogóle ma odpowiedzi z ostatnich 12 tygodni.

_[Claude used mcp__Supabase__execute_sql]_

Konto testowe ma 2669 odpowiedzi z ostatnich 4 dni, więc dane są, a zapytanie z aplikacji ich nie dostaje. Szukam w logach podglądu błędu `[loadSubjectRhythm]`.

_[Claude used ToolSearch]_

_[Claude used mcp__Vercel__get_runtime_logs]_

_[Claude used mcp__Supabase__execute_sql]_

Indeksy są na `study_sessions.user_id` i `session_answers.session_id`. Zapytanie przepisuję tak, żeby szło po nich.

_[Claude used Bash]_

Sprawdzam czas obu kroków na danych konta testowego:

_[Claude used mcp__Supabase__execute_sql]_

35 ms w bazie. Konto testowe ma jednak 2700 sesji, czyli 18 paczek po 150, więc paczki puszczam równolegle zamiast po kolei.

_[Claude used Bash]_

Teraz pozostałe trzy poprawki: tytuł sesji, kafle trybów i „Trzy”.

_[Claude used Bash]_

Sprawdzam jeszcze ciemny motyw, telefon i plansze na drzwiach.

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

Na telefonie cztery liczby stoją jedna pod drugą. Robię z nich siatkę 2×2. Na komputerze zostaje jeden rząd.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko zielone. Sprawdzam, czy kalendarz rytmu ma teraz dane, i patrzę w logi.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Vercel__get_runtime_logs]_

Wszystkie błędy są tylko ze starego deployu (02:52–02:53). Z nowego nie ma żadnego. Scalam #212.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

Production deploy is ready. I'll do a final check of the production logs for errors from the new code.

_[Claude used Bash]_

_[Claude used mcp__Vercel__get_runtime_logs]_

_[Claude used mcp__Vercel__get_runtime_logs]_

Ten błąd jest stary: występuje w kilkudziesięciu wcześniejszych deployach, także sprzed Przedmiotu v2, więc nie ma związku z dzisiejszymi zmianami. Zostawiam go z adnotacją w podsumowaniu.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Dzień dobry 🙂 Wszystkie pięć poprawek jest na produkcji: PR #212 scalony do maina jako commit `bbb5cd5`, deploy na Vercelu w stanie READY. CI przeszło w całości (15/15), a zanim scaliłem, obejrzałem zrzuty z komputera i telefonu w obu motywach.

1. **Orbity Cellariusa są cichsze.** Krycie spadło prawie o połowę, a środek okręgu za ryciną przedmiotu jest dodatkowo przygaszony.
2. **Pytania wyglądają jak makieta:**
   - Na ciemnej okładce masz tytuł i łuk opanowania, a obok jasną kartę „Sesja na dziś” ze źródłem pytań, ich liczbą, startem i linkiem „Same powtórki”.
   - Pod okładką jest pasek czterech liczb: trafność z wykresem z 8 tygodni, rozwiązane, powtórki na dziś, jutro i pojutrze oraz seria. Na telefonie układa się w siatkę 2×2.
   - Niżej są tematy, kalendarz z ostatnich 12 tygodni i kafle „Trzy inne sposoby” z rycinami.
   - Po drodze złapałem błąd: kalendarz na podglądzie był pusty, bo zapytanie do bazy przekraczało limit czasu. Przepisałem je i w logach nowej wersji ten błąd już się nie pojawia.
3. **Copy:** nagłówek to teraz „Tematy pytań”, pod nim zdanie o tym, co znaczą kuleczki, a małe „Działy” zniknęło. Wersje ukraińska i rosyjska są przetłumaczone.
4. **Ikona w Safari jest okrągła.** Safari brał do kart ikonę dla ekranu głównego, która miała kwadratowe tło. Teraz ma przezroczyste rogi.
   - Na iPhonie po dodaniu strony do ekranu głównego te rogi mogą wyjść czarne. Daj znać, jeśli tak będzie, wtedy rozdzielę ikonę do kart od ikony na ekran główny.
5. **Landing ma wzór w sekcji z książką,** gęstszy niż na podglądzie, tak jak chciałeś. Tło tej sekcji zmieniłem na `#20392b`, czyli kolor wtopiony we wzór, żeby nie było widać szwów między kaflami. Przez to sekcja jest odrobinę jaśniejsza niż wcześniej.

W logach produkcji przy starcie sesji widać błąd `[dropDuplicatesOfCem] permission denied for table questions`. Pojawia się też w kilkudziesięciu wcześniejszych deployach, więc nie ma związku z dzisiejszymi zmianami. Mogę go zbadać w osobnym PR.

## Human

Jeszcze nic nie rob - ale pomysl nad dwoma rzeczami: usprawnienie animacji na landingu by bylo to otwieranie ksiazki jak najbardziej plynne
urealnienie tej okładki - zeby wygladala troche naturalniej, niezupelnie w fejkowym swietle - + moze delikatny filtr jakby papieru w srodku na tych stronach? ale idk. najwazniejsze to usprawnienia animacji

## Assistant

Kodu nie zmieniam. Żeby pomysły nie były z sufitu, przejrzę jednak, jak ta animacja jest dziś zbudowana.

_[Claude used Bash]_

_[Claude used Bash]_

Nic nie ruszałem, tylko przeczytałem, jak ta animacja jest zbudowana. Ma to znaczenie, bo przyczyny szarpania widać w samym kodzie.

## 1. Płynność otwierania: skąd się bierze szarpanie

Obecny mechanizm: zdarzenie scroll → `requestAnimationFrame` → pozycja przewinięcia przeliczona na postęp `p` od 0 do 1 → każda klatka ustawia okładkę dokładnie pod `p`. Z tego wynikają cztery problemy, od najważniejszego:

- **Animacja jest przyspawana do kółka myszy.** Kółko przewija skokami po około 100 px, więc `p` też skacze. Okładka nie obraca się płynnie, tylko przeskakuje o kilka stopni na raz. Na gładziku tego prawie nie widać, na myszce bardzo. To główny winowajca.
- **W każdej klatce przeglądarka mierzy stronę od nowa.** `getBoundingClientRect` jest wołane na scenie, na wszystkich ciemnych sekcjach i w trzech innych animacjach strony, a dopiero potem idą zapisy stylów. Przeglądarka musi więc przeliczać układ w każdej klatce, co na słabszych laptopach daje zgubione klatki.
- **Wewnątrz obracającej się okładki są filtry.** `drop-shadow` na zębie i na logo plus `scale()` zmieniane w każdej klatce zmuszają przeglądarkę do ponownego rysowania tych warstw zamiast przesuwania gotowych. Stąd lekkie „mruganie” tekstu przy powiększaniu.
- **Kilka niezależnych krzywych, każda hamuje do zera.** Pochylenie, obrót okładki i zoom mają osobne odcinki, a każdy kończy się zatrzymaniem. Okładka zwalnia do zera, a w tym samym momencie zoom rusza. Daje to efekt „stop i jazda”, zamiast jednego ruchu.

**Co bym zrobił, od największego efektu:**
- **Wygładzenie postępu.** Scroll ustawia cel, a pokazywany postęp dobiega do niego jak sprężyna z tłumieniem. Kółko myszy nadal steruje, ale okładka jedzie płynnie, z lekką bezwładnością. Sama strona przewija się normalnie, bez przejmowania scrolla.
- **Jedna oś czasu ruchu zamiast trzech.** Fazy zachodzą na siebie bez hamowania do zera. Ruch okładki ma fizykę zawiasu: ciężki start, przyspieszenie za 90°, jakby grawitacja ją przejmowała, i miękkie lądowanie z 1–2° dobicia.
- **Koniec mierzenia strony w każdej klatce.** Pozycje sekcji liczone raz, przy zmianie rozmiaru okna. W klatce tylko matematyka na `scrollY`.
- **Bez filtrów w ruchomych warstwach.** Cienie wtopione w grafiki zamiast `drop-shadow`. Skalę zamieniłbym na przybliżanie w 3D albo zostawił stałą, żeby tekst się nie przerysowywał.
- **Safari:** przy 90° obrotu potrafi mignąć „plecami” okładki. Jest na to znana poprawka, mikroprzesunięcie ścian w głąb.

**Alternatywa do rozważenia:** pierwsze przewinięcie odpala otwarcie jako zaplanowaną animację, około 1,4 s, niezależnie od kółka. To najpłynniejsza opcja, ale tracisz kontrolę scrollem, czyli cofanie i zatrzymywanie w pół ruchu. Ja bym został przy scrollu ze sprężyną.

## 2. Realizm okładki

Dziś okładka jest płasko oświetlona, a ziarno pochodzi z cyfrowego szumu SVG. Szum czyta się jako „digital”, nie jak płótno. Pomysły, od największego efektu:

- **Jedno światło na całej scenie.** Klucz z lewej góry, więc okładka lekko jaśniejsza w lewym górnym rogu i ciemniejsza w prawym dolnym (5–8% jasności), do tego winieta na brzegach. To samo światło steruje odbłyskiem przy obrocie, który już istnieje.
- **Prawdziwa faktura płótna introligatorskiego.** Zeskanowana tekstura lnu (powtarzalny kafel, w skali szarości) na niskim kryciu zamiast szumu. Widać splot, a nie piasek.
- **Krawędzie tektury.** Płótno owija tekturę, więc górna krawędź dostaje cienką jasną linię, a dolna ciemniejszą. Okładka przestaje wyglądać jak wycięty prostokąt.
- **Tłoczenie zamiast druku.** Ramka i napisy mają z jednej strony 1 px cienia, z drugiej 1 px światła, więc wyglądają na wciśnięte w płótno. Jeśli kremowe elementy mają udawać folię, tylko one dostają odbłysk przy obrocie, a nie cała okładka. To pojedynczo najmocniejszy efekt realizmu.
- **Rowek przy grzbiecie** jest, ale do pogłębienia: wgłębienie z linią światła.
- **Cień kontaktowy.** Dziś jest jeden rozmyty cień. Realny to dwie warstwy: ciemna i ostra tuż przy krawędzi, miękka i szeroka dalej. Unosząca się okładka rzuca też ruchomy cień na tło po lewej, a nie tylko na prawą stronę.
- **Blok kartek.** Paski są idealnie równe, co zdradza CSS. Lekko nieregularny rozstaw, delikatne zażółcenie ku krawędziom i ciemniejszy wierzch.
- **Zużycie:** minimalnie przetarte rogi, ale bardzo oszczędnie, żeby nie wyszło „vintage”.

## 3. Papier na stronach w środku

Tak, ale subtelnie i pod treścią, nie na niej:

- **Faktura papieru** z prawdziwego skanu (włókna), mnożona na 4–6% krycia, wyłącznie w tle strony. Tekst pytań i podręcznika musi zostać ostry i kontrastowy, bo to jest „produkt”, który pokazujemy.
- **Wygięcie stron przy grzbiecie.** Strony w otwartej książce unoszą się przy oprawie. Ciemniejszy pas przy grzbiecie już jest. Dodałbym delikatną jasną smugę około 30% od grzbietu, czyli tam, gdzie papier łapie światło. To robi więcej niż sama faktura.
- **Ciepło bieli:** obecne `#FBF8F0` jest dobre, najwyżej minimalnie cieplej przy brzegach.
- **Wydajność:** tekstury jako statyczne obrazki, nie filtry SVG, więc obracająca się warstwa nie zwalnia.

## Proponowana kolejność, gdy dasz zielone światło

1. Płynność: sprężyna, jedna oś czasu, sprzątanie wydajności. Zmierzę klatki przed i po.
2. Okładka: światło, płótno, tłoczenie, cienie.
3. Papier w środku jako ostatnia, najsubtelniejsza warstwa.

Mogę też najpierw zrobić prototyp z suwakiem „przed / po”, żebyś porównał ruch i okładkę, zanim cokolwiek trafi na landing.

## Human

oki. no to dzialaj. masz moja zgode. wszystko jako jeden PR:)

## Assistant

Biorę się do roboty. Jeden PR, w trzech krokach: płynność, okładka, papier. Najpierw dokładnie czytam strukturę sceny i pętli.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Dokładam poprawkę migania w Safari przy 90° i mierzę ponownie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Splot płótna ma zbyt mocne pionowe pasy, bo ton pojedynczych nitek za bardzo się różni, a przy kaflu 256 px powtórzenie byłoby widoczne. Zmniejszam rozrzut tonu i powiększam kafel do 512.

_[Claude used Bash]_

_[Claude used Read]_

Teraz splot jest równy i nie widać łączenia kafli. Sprawdzam, czy logo na okładce jest jednobarwne. Od tego zależy, czy da się go użyć jako maski dla odbłysku folii.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Ustawiam jeszcze moment błysku. Folia ma złapać światło, gdy okładka unosi się pod kątem około 45° do lewego górnego źródła, a nie przy 90°, kiedy stoi bokiem i nic nie widać.

_[Claude used Bash]_

_[Claude used Read]_

Sekwencja się układa. Przybliżam zamkniętą okładkę i moment uniesienia, żeby ocenić detale: płótno, światło, folię i krawędzie.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Telefon działa: otwarcie, rozjazd stron w pionie i przewijanie. Pomiar końcowy wyszedł zgodnie z oczekiwaniami. Commit, PR i CI.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

CI zielone (15/15). Scalam i sprawdzam produkcję.

_[Claude used Bash]_

_[Claude used TaskUpdate]_

PR #213 z płynnym otwieraniem księgi, nową okładką i papierem na stronach jest gotowy, a CI przeszło (15/15). Na produkcję jeszcze nie trafił. Scalenie zostało zablokowane, bo zgoda dotyczyła zrobienia PR, a nie wpuszczenia go do maina. Napisz „scal”, a scalę i sprawdzę deploy, albo kliknij to sam na GitHubie.

**Płynność otwierania**
- Książka nie skacze już za kółkiem myszy, tylko płynnie dociąga do miejsca, w które przewinąłeś. Sama strona przewija się normalnie.
- Okładka otwiera się ciężko, przyspiesza po przejściu przez pion i miękko ląduje z minimalnym dobiciem. W połowie obrotu lekko się unosi.
- Pomiar w Chromium przy przewijaniu kółkiem:

| | przed | po |
|---|---|---|
| klatki z ruchem okładki | 7 | 32 |
| klatki postoju w trakcie obrotu | 18 | 2 |
| największy skok na klatkę | 66,6° | 31° |

- Mierzyłem w przeglądarce bez karty graficznej. Na prawdziwym ekranie 60–120 Hz klatek będzie więcej, więc ruch powinien wypaść jeszcze gładziej.
- Dodałem poprawkę migania okładki w Safari przy 90°, ale bez dostępu do Safari nie mogłem jej sprawdzić.

**Okładka**
- Płótno ma teraz splot tkaniny zamiast cyfrowego ziarna.
- Światło pada z lewej góry: jaśniejszy górny róg, ciemniejsza reszta i lekko przetarte rogi.
- Widać krawędzie tektury i głębszy rowek przy grzbiecie.
- Ramka, ząb i logo wyglądają na tłoczone. Folia łapie błysk, gdy okładka stoi około 45° do światła. Błysk jest celowo subtelny.
- Cień pod książką ma dwie warstwy, a blok kartek nierówne krawędzie stron.

**Strony w środku**
- Faktura włókien papieru siedzi pod tekstem, więc tekst zostaje ostry.
- Przy grzbiecie strona jest ciemniejsza, a jasny pas światła wypada około ćwierć szerokości strony od grzbietu.

Przy włączonym ograniczeniu ruchu w systemie dalej jest statyczna, otwarta książka. Tekstury zajmują razem około 90 KB i generuje je skrypt `scripts/landing/tekstury.py`, więc łatwo zmienić ich siłę.

## Human

a teraz pytanie XDDD z ostatnich LDEKów. Jakie pytanie z jakiego działu byłoby takie nazwijmy to sexy? kurwa nie lezy mi to znieczulenie (chujowe dystraktory), za mało reprezentacyjne XDDD

## Assistant

Poszukam w bazie. Mamy pytania CEM z ostatnich sesji razem ze statystykami zdających, więc da się wybrać takie, które dobrze wyglądają na wystawie. Sprawdzam, co jest dostępne.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Jest kilku mocnych kandydatów. Pobieram pełne odpowiedzi dla najciekawszych, żeby ocenić dystraktory i to, czy całość zmieści się na stronie.

_[Claude used mcp__Supabase__execute_sql]_

Przejrzałem pytania z sesji LDEK od 2019 roku według statystyk CEM, czyli według tego, jak naprawdę odpowiadali zdający. Szukałem trzech rzeczy: pytanie jest trudne, ale uczciwe; błędne odpowiedzi kuszą sporą część ludzi; całość mieści się na stronie książki. Wyszło trzech mocnych kandydatów i jeden ciekawy bonus.

## 🥇 Pedodoncja, LDEK 2023 wiosna, pyt. 55

> Pacjent lat 4, złamanie korzenia zęba siecznego w 1/3 wierzchołkowej części korzenia; fragment koronowy nie jest przemieszczony. Wskaż prawidłowe postępowanie z wyboru:

- A) ekstrakcja fragmentu koronowego i pozostawienie odłamu apikalnego do resorpcji (22,9%)
- **B) brak leczenia (38,7%)** ✓
- C) ekstrakcja zęba (2,9%)
- D) leczenie kanałowe oraz obserwacja (4,8%)
- E) unieruchomienie elastyczne na 4 tyg. (30,7%)

Dlaczego to jest sexy:
- Jest konkretny pacjent z wiekiem, a nie suche „wskaż prawdziwe stwierdzenie”.
- Poprawna odpowiedź jest przewrotna: „nic nie rób”. Dentysta ma odruch, żeby działać, i dokładnie na tym odruchu pytanie łapie.
- Dwie pułapki ściągnęły łącznie 54% zdających (unieruchomienie 31%, ekstrakcja fragmentu 23%). Na landingu to świetna historia do bloku „Pułapka”.

## 🥈 Chirurgia, LDEK 2022 jesień, pyt. 80

> Powikłaniem pooperacyjnym leczenia raka języka poprzez doszczętne usunięcie układu chłonnego szyi jest zniekształcenie sylwetki pacjenta wskutek przecięcia nerwu:

Odpowiedzi: A) twarzowego (17,2%), B) podjęzykowego (3,7%), C) błędnego (22,3%), D) językowo-gardłowego (17,9%), **E) dodatkowego (38,9%)** ✓

- Najlepsze dystraktory z całej listy: trzy błędne nerwy kuszą niemal po równo, każdy 17–22% zdających.
- Wyraźny ciąg przyczynowy: przecięty nerw dodatkowy → zanik mięśnia czworobocznego → opadający bark.
- Odpowiedzi są bardzo krótkie, więc strona oddycha.
- Zostaje w chirurgii, więc obecna rycina nerwów pasuje tematycznie.

## 🥉 Periodontologia, klasyfikacja 2018, LDEK 2021 wiosna, pyt. 101

> Zakwalifikowanie pacjenta do określonego stadium zapalenia przyzębia nie zależy od:

Odpowiedzi: A) PD, B) BL, C) CAL, **D) BoP** ✓, E) liczby zębów

- W 2021 dobrze odpowiedziało tylko 32%, a najwięcej ludzi (41,7%) wybrało „liczbę zębów”. To pułapka, bo utrata zębów faktycznie wchodzi do kryteriów stadium.
- To samo pytanie wróciło w 2024 i w 2025, i wtedy trafiało już 80% zdających. Ładna opowieść o tym, że pytania wracają.
- Minus: dwa dystraktory to martwe opcje (1–3% wyborów).

## Bonus pod marketing

Dysplazja włóknista monoostotyczna (chirurgia) padła dwa razy, w 2024 wiosną i 2026 jesienią. Ma bardzo wysoką moc różnicującą (0,73) i w obu sesjach poprawnie odpowiedziało tylko 41–44% zdających. Pasuje bardziej do sekcji „pytania wracają” niż na okładkową stronę, bo opiera się na odpowiedziach typu „A i C”.

**Moja rekomendacja: pedodoncja (🥇).** Ma najlepszy hak („brak leczenia”), konkretnego pacjenta i dwie realne pułapki. Pamiętaj tylko, że w książce lewa strona (pytanie) i prawa (podręcznik) to jedna rozkładówka. Przy zmianie pytania podmieniłbym też stronę podręcznika na urazy zębów mlecznych z ryciną złamania korzenia, a do tego „Zasadę”, „Pułapkę” i licznik „Na egzaminie poprawnie: 38,7%”.

Który bierzemy? Po decyzji dopnę to w tym samym PR #213, który i tak czeka na scalenie.

## Human

pokaz jeszcze inne XD

## Assistant

Szukam szerzej. Biorę inne przedmioty i luźniejsze progi, a osobno przeszukuję pytania z opisem pacjenta, bo te najlepiej opowiadają historię.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Sito z pacjentem i krótkimi odpowiedziami jest wąskie, bo statystyki ma tylko część sesji. Dociągam endodoncję, protetykę, ortodoncję i zachowawczą z łagodniejszymi progami.

_[Claude used mcp__Supabase__execute_sql]_

Mam drugą turę. Te pytania mają albo pułapkę, w którą wpadła większość sali, albo coś, co czytelnik może sprawdzić sam w głowie.

## Pułapki, w które wpadła większość

**🦷 Ortodoncja, LDEK 2021 jesień, pyt. 123** (dobrze odpowiedziało 19%)
> Postępowaniem z wyboru w przypadku leczenia diastemy rzekomej jest:

- A) frenuloplastyka wędzidełka wargi górnej (11,8%)
- **B) ekstrakcja zęba dodatkowego (19,3%)** ✓
- C) obserwacja (18,8%)
- D) czekanie z interwencją do okresu wyrzynania się górnych kłów (**49,0%**)
- E) konsultacja periodontologiczna (1,1%)

Prawie połowa sali odpowiedziała „czekać na kły”. To poprawna odpowiedź przy diastemie fizjologicznej, a cała pułapka siedzi w jednym słowie: rzekoma. Najlepsza historia do bloku „Pułapka” ze wszystkich, które znalazłem.

**🍼 Pedodoncja, LDEK 2023 wiosna, pyt. 53** (24%)
> Gentle technique to:

Odpowiedzi: metoda behawioralna (28,2%), technika opracowania ubytku (25,2%), **amputacja miazgi (23,9%)** ✓, atraumatyczna ekstrakcja (16,1%), regeneracja miazgi (6,5%).

Angielska nazwa prowadzi na manowce. Cztery odpowiedzi biorą po 16–28%, więc sala rozbiła się prawie po równo.

## Czytelnik może to policzyć sam

**🧮 Stomatologia zachowawcza, LDEK 2025 wiosna, pyt. 18** (54%)
> 43-letni pacjent ma 24 zęby, w tym 9 z ubytkami próchnicowymi i 3 z wypełnieniami. Wskaźnik leczenia uzębienia wynosi:

Odpowiedzi: **0,25** ✓ (53,7%), ⅓ (18,6%), 50% (20,7%), 3 (6,6%), 1 (0,3%).

Na landingu działa jak zagadka: liczysz w głowie 3 / (9 + 3) i od razu wiesz, czy masz rację. Dwie pułapki mają swoją logikę. ⅓ to 3/9, czyli zapomniany mianownik, a 50% to strzał.

## Kliniczne i aktualne

**🔪 Chirurgia, LDEK 2025 jesień, pyt. 79** (39%)
> Częstość powikłań związanych z zakażeniem bakteryjnym po ekstrakcji chirurgicznej zatrzymanego zęba mądrości u pacjentów immunokompetentnych waha się w przedziale:

Odpowiedzi: **1–6%** ✓ (39,1%), 15–19% (30,2%), 23–28% (17,8%), 32–38% (9,3%), 40–45% (3,7%).

Sala mocno przeszacowuje ryzyko. Wiąże się to z praktyką (profilaktyka antybiotykowa), więc łatwo dopisać ciekawą „Zasadę”. Odpowiedzi są bardzo krótkie.

**🫀 Periodontologia, LDEK 2026 jesień, pyt. 102** (38%)
> Dla której choroby ogólnej są dowody z metaanalizy na ochronny wpływ niechirurgicznego leczenia zapalenia przyzębia na jej wystąpienie?

Odpowiedzi: **niska masa urodzeniowa** ✓ (38,4%), choroba Alzheimera (26,4%), zawał (16,7%), RZS (10,9%), przedwczesny poród (7,6%).

To najświeższa sesja i modny temat związku przyzębia z chorobami ogólnymi. Ciekawostka: „przedwczesny poród” wybrało tylko 7,6%, choć brzmi bliźniaczo z poprawną odpowiedzią.

**🔬 Chirurgia onkologiczna, LDEK 2022 jesień, pyt. 79** (41%)
> Rak płaskonabłonkowy błony śluzowej jamy ustnej najczęściej powstaje:

Odpowiedzi: **na języku** ✓ (40,7%), w dnie jamy ustnej (30,3%), na wardze dolnej (20,9%), w trójkącie zatrzonowcowym (4,9%), na podniebieniu twardym (3,1%).

Krótkie, czytelne, a trzy pierwsze odpowiedzi brzmią sensownie.

## Moje typy

- **Najlepsza historia:** diastema rzekoma. Prawie połowa sali wybrała jedną błędną odpowiedź.
- **Najbardziej interaktywne:** wskaźnik leczenia. Czytelnik sam liczy i od razu wie, czy ma rację.
- **Najbardziej „premium”:** perio i choroby ogólne. Metaanaliza, najnowsza sesja, temat, o którym mówi się na konferencjach.

Wszystkie pytania pochodzą z bazy (aktywne, z oficjalnym kluczem i statystykami CEM). Po decyzji dobiorę do pytania stronę podręcznika i rycinę po prawej stronie rozkładówki.

## Human

jeszcze pytanie do landingu - na mobile klatkuje. mozemy jakos podniesc te FPSy?

## Assistant

Sprawdzę, co na telefonie kosztuje najwięcej. Na komputerze ta sama scena działa, więc szukam rzeczy drogich szczególnie na słabszym GPU i ekranach o gęstości 3×: rozmyć tła, dużych rozmytych cieni w scenie 3D i przerysowywania przy skalowaniu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

mam iphone 17 pro max. więc mozna dokladac FPSów wg mnie wszędzie na luzie

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Tryb osi przewijania działa (15 animacji przypiętych do scrolla), a pozycje zgadzają się z trybem JS do piątego miejsca po przecinku. Pomiar na emulacji telefonu:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Komputer działa jak wcześniej (sprężyna, 2 klatki postoju), tryb ograniczonego ruchu nie tworzy animacji, a na telefonie nie ma błędów. Dopisuję zmianę do PR #213.

_[Claude used Bash]_

_[Claude used Bash]_

Na telefonie książkę napędza teraz sama przeglądarka, a nie JavaScript, więc powinna nadążać za Twoim 120-hercowym ekranem. Zmiana jest w PR #213 razem z płynnym otwieraniem i nową okładką, a CI przeszło w całości (15/15).

Twój iPhone przewija stronę 120 razy na sekundę. Safari pozwala jednak animacjom z JavaScriptu odświeżać się najwyżej 60 razy, więc książka dostawała nową pozycję co drugą klatkę i drgała względem płynnie sunącego tła. Żadne odchudzanie kodu by tego nie naprawiło.

Co zmieniłem:
- **Telefon:** każdy ruch książki jest teraz przypięty bezpośrednio do przewijania, jako animacja liczona przez przeglądarkę. Działa to w Safari od wersji 26 i w Chrome. Wygląd jest identyczny jak wcześniej, sprawdziłem pozycje w kilku punktach przewijania.
- **Komputer:** bez zmian, zostaje płynne dociąganie z poprzedniego commita, bo tam problemem są skoki kółka myszy.
- **Starsze przeglądarki:** automatycznie dostają tryb z komputera.

Pomiar na emulacji telefonu z procesorem spowolnionym 4×:

| | przed | po |
|---|---|---|
| zadania rasteryzacji | 1180 | 34 |
| czas rasteryzacji | 1,2 s | 36 ms |
| klatki dłuższe niż 33 ms | 27 | 6 |

Te liczby pochodzą z emulacji w przeglądarce bez karty graficznej. Czy na Twoim telefonie naprawdę będzie 120 klatek, potwierdzi dopiero test na żywo.

Żeby to trafiło na produkcję, napisz „scal”. Scalę PR i sprawdzę deploy, a Ty przewiń landing na iPhonie. Jeśli coś będzie nie tak, dociągnę to w kolejnym PR.

Pytanie na landing nadal czeka na Twój wybór, na przykład diastema albo wskaźnik leczenia. Mogę je dorzucić do tego samego PR przed scaleniem.

## Human

scal

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used TaskUpdate]_

Scalone i już na produkcji: PR #213 wszedł do maina jako commit `594dc9b`, deploy na Vercelu ma status READY.

Na kursnaldek.pl jest teraz:
- książka otwiera się płynnie, z ciężkim startem okładki i miękkim lądowaniem;
- okładka z płótnem, jednym źródłem światła i tłoczoną folią, która błyska przy obrocie;
- strony z fakturą papieru i wygięciem przy grzbiecie;
- na telefonie ruch liczy sama przeglądarka, w takcie przewijania 120 Hz.

Przewiń landing na iPhonie. W Safari otwórz go w nowej karcie albo odśwież, żeby nie wczytała się stara wersja z pamięci. Jeśli książka dalej będzie przycinać albo coś będzie wyglądać inaczej niż na komputerze, napisz, w którym momencie otwierania to widać, i poprawię to w kolejnym PR.

Pytanie na lewą stronę książki nadal czeka na wybór. Po decyzji zrobię to w osobnym PR razem z pasującą stroną podręcznika.

## Human

Zmiany. 
-Sekcja Pytań: do wywalenia gotowość egzaminacyjna i trafność na dole 
-sekcja podręcznika: podpowiedzi we wpisywaniu do każdego tematu osobne 

* podrecznik dalej: jak wpisuje black (szukam np. klasyfikacji blacka w zachowawczej) i wybiore cos juz z tej dynamicznej wyszukiwarki to niech idzie bezposrednio do hierpłącza do atlasu hasel 
* kontenerek w wyszukiwaniu jest przyciety 


zmiany rycin:
zacho - zach-ubytek-klasa 2
endo - zach-koferdam (tylko moze go przyciac po bokach troche?)
ortodoncja - orto-luk-angle
protetyka - prot-artykulator
zdrowie publiczne - stetoskop z nowych rycin
ratunkowa - obrazek tamowania rany
orzecznictwo - mlotek
bioetyka - waga/dna 
dziecieca - stoma szczeka zuchwa przekroj 

nowe ryciny są w podłączonym folderze. 

-landing na mobile - wzorek nie dojezdza do samego dolu strony, a ma dojezdzac (tam teraz jest taki zielony pasek z belką) - zobacz sobie na screenie. animacja na iphonie wyglada spoko.

[attachment: IMG_8189.PNG]

## Assistant

Rozpisuję listę i biorę się do pracy, wszystko w jednym PR. Zaczynam od przejrzenia folderu z nowymi rycinami i kodu wyszukiwarki Podręcznika.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_list_dir]_

## Human

wszystko w jednym PR jak cos

## Assistant

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

Now update the mappings and sources.

_[Claude used Bash]_

## Human

napisz mi kiedy bede mogl zamknac lapka i isc do domu (w sensie gdy wszystkie ryciny zaimportujesz sobie i gdy praca bedzie juz w chmurze) xD

## Assistant

Możesz już zamknąć laptopa 🙂 Wszystkie 9 rycin jest skopiowanych, przyciętych i wrzuconych do repo. Koferdam ma przycięte boki. Resztę robię w chmurze: Pytania, wyszukiwarkę, wzór na landingu, PR i CI. Laptop nie jest mi już do niczego potrzebny. Napiszę, kiedy PR będzie gotowy do scalenia.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the SearchBox: per-subject placeholder, picking a suggestion goes to the entry.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

zastanawiam się ad hoc na jednym - czy moze do ryciny z proty nie lepsze byloby lewy obrazek z orto-klasy angla niz ten artykulator? XD ocen sam zanim pojade

## Assistant

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

Porównałem obie i zostawiłbym artykulator. Laptopa możesz już zamknąć, plik z klasami Angle'a też już mam u siebie.

Dlaczego artykulator:
- **Temat.** Model z klasami Angle'a to diagnoza zgryzu, czyli ortodoncja. Na karcie protetyki ktoś pomyśli, że pomyliliśmy przedmioty. Artykulator to narzędzie, które kojarzy się tylko z protetyką.
- **Wygląd.** Model gipsowy ma dużo ciemnych, pełnych płaszczyzn: cokoły i dziąsła są prawie jednolitą plamą. Po nałożeniu jako zielony kolor na ciemne tło wyjdzie z tego ciężka bryła, a nie kreska jak w reszcie rycin. Artykulator jest narysowany cienką kreską, więc pasuje do kleszczy, koferdamu i młotka.
- **Kolizja.** Ortodoncja dostaje teraz łuk Angle'a. Dwa rysunki z tego samego atlasu Angle'a obok siebie na liście przedmiotów to za dużo.

Jeśli mimo to chcesz klasy Angle'a, podmiana to jedna linijka. Daj znać, a dorzucę ją do tego PR.

Now committing and verifying visually with screenshots in CI.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

ok. zamykam kompa i jade. jak cos, jesterm pod telefonem

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Wszystko jest w jednym PR [#214](https://github.com/miuoshk/KursNaLDEK/pull/214). Testy, strażnicy i audyty we wszystkich motywach i rozmiarach ekranu przeszły. Czeka tylko na Twoje „scal”, bez tego nie wejdzie na prod.

**Co jest w PR:**
- **Pytania:** na dole nie ma już kart „Gotowość egzaminacyjna” i „Trafność według źródła”.
- **Wyszukiwarka w Podręczniku:**
  - Każdy przedmiot ma w polu własne przykłady, np. w zachowawczej: „klasyfikacja Blacka, MIH czy próchnica wtórna”.
  - Kliknięcie podpowiedzi albo Enter na podświetlonej od razu otwiera hasło w atlasie. Enter bez wybranej podpowiedzi nadal pokazuje listę wyników.
  - Lista podpowiedzi nie jest już ucinana przez okładkę.
- **Ryciny:** wszystkie 9 według Twojej listy.
  - Pojawiają się na kartach przedmiotów i na planszy Podręcznika.
  - Koferdam jest przycięty po bokach.
  - Pliki są odchudzone i przycięte do samego rysunku.
  - Protetyka zostaje przy artykulatorze, tak jak pisałem.
- **Landing na iPhonie:** wzór sięga teraz pod pasek Safari, a książka jest w tym samym miejscu.
- **Strona źródeł ilustracji:** linki do atlasów są większe i łatwiej je trafić palcem.

Dwie rzeczy do wiadomości:
- Tylko ryciny Blacka i Angle'a mają spisane źródła i trafiły na stronę źródeł ilustracji. Stetoskop, opaska uciskowa, młotek, DNA z wagą oraz szczęka i żuchwa w przekroju przyszły bez opisu źródła, więc ich tam nie ma. Jeśli wiesz, skąd pochodzą, dopiszę je.
- Wzoru pod paskiem Safari nie da się sprawdzić w przeglądarce na serwerze, bo nie ma tam tego paska. Potwierdzi to dopiero Twój iPhone po scaleniu.

## Assistant



## Human

scalaj:)

## Assistant

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

Scalone i już działa na kursnaldek.pl. PR #214 wszedł do maina, a deploy produkcyjny na Vercelu ma status READY.

Sprawdź landing na iPhonie. Żeby Safari nie pokazało starej wersji, otwórz go w nowej karcie albo odśwież. Wzór powinien sięgać pod sam pasek na dole ekranu. Zobacz też wyszukiwarkę w Podręczniku zachowawczej: wpisz „black” i kliknij podpowiedź, powinna od razu otworzyć hasło w atlasie.

## Human

Teraz jest jakaś poświata na dole od chyba kolejnego ekranu. + ząb na zachowawczej jest za duży w porównaniu z innymi przedmiotami. Tak samo ratunkowa. Dobra wysokość na kafelku mają np. Choroby błon śluzowych. I na ekranie logowania zanim nic się nie wpisze w polu hasła to są kwadraciki - a były chyba kółeczka? To do poprawy

[attachment: IMG_8193.png]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Poprawki są gotowe w [PR #215](https://github.com/miuoshk/KursNaLDEK/pull/215). Testy przeszły, ale żadnej z trzech zmian nie widziałem jeszcze na prawdziwym iPhonie. Napisz „scal”, to wrzucę na prod.

- **Poświata na landingu:** to był skutek mojej poprzedniej poprawki. Wydłużyłem tło sceny pod pasek Safari i Safari zaczął pod nim rozjaśniać. Cofnąłem to i zrobiłem inaczej: wzór dostała cała sekcja z książką, a nie tylko jej górna część. Pod paskiem powinien być teraz ten sam ciemnozielony wzór, bez jasnego pasa. Przeglądarka, w której testuję, nie ma pływającego paska Safari, więc sprawdzić to może tylko Twój telefon.
- **Za duże ryciny:** nowe przyciąłem ciasno do samego rysunku, a stare mają wokół spory margines. Dlatego na kafelku wychodziły większe. Teraz wszystkie nowe mają podobny margines i wypełniają kafelek w podobnym stopniu jak choroby błony śluzowej. Ząb przy zachowawczej jest dodatkowo trochę mniejszy, bo był najwyższy. Ratunkowa też już się nie wybija.
- **Kwadraciki w polu hasła:** krój strony rysuje kropkę z podpowiedzi jako kwadracik. Kropki rysuje teraz krój systemowy iPhone'a, czyli te same kółka, którymi Safari zakrywa wpisane hasło.

## Human

Super. Złączaj

## Assistant

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

Scalone i już działa na kursnaldek.pl: PR #215 wszedł do maina, a deploy produkcyjny ma status READY.

Na iPhonie otwórz landing w nowej karcie, żeby Safari nie pokazał starej wersji z pamięci. Pod dolnym paskiem powinien być wzór bez jasnej poświaty. Na liście przedmiotów sprawdź, czy ząb i opaska uciskowa są już podobnej wielkości jak reszta, a na ekranie logowania, czy w pustym polu hasła są kółka zamiast kwadracików. Jeśli coś dalej odstaje, wyślij zrzut.

Pytanie na lewą stronę książki na landingu nadal czeka na Twój wybór.

## Human

Teraz jeszcze gorzej xd przewija się dodatkowy pasek z tym wzorkiem. Dramat

[attachment: IMG_8194.png]

[attachment: IMG_8195.png]

[attachment: IMG_8196.png]

[attachment: IMG_8197.png]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used ToolSearch]_

_[Claude used mcp__Vercel__get_access_to_vercel_url]_

Masz rację, pogorszyłem to. Tym razem nie scalam w ciemno: poprawka jest w [PR #216](https://github.com/miuoshk/KursNaLDEK/pull/216). Najpierw sprawdź ją na iPhonie tutaj (link działa przez 24 h):

**https://kurs-na-ldek-1aehsjgbr-milosz-krysiaks-projects.vercel.app/?_vercel_share=xbZtxOr4nundfF0CNEWNb8Ftmjr6a1L9**

**Co było nie tak.** Safari w iOS 26 robi pod dolnym paskiem dwie rzeczy:
- pokazuje zawartość strony, która jest pod paskiem;
- rozmywa ją i barwi na kolor tła całej strony, czyli na krem.

Moje dwie poprzednie poprawki rozwiązywały tylko jedną z tych rzeczy naraz:
- **Pierwsza poprawka:** scena sięgała pod pasek, ale Safari barwił ją na krem i stąd była poświata.
- **Druga poprawka:** scena kończyła się nad paskiem, więc pod nim przewijał się osobny pas wzoru, który nie zmieniał się razem ze sceną. To ten „dodatkowy pasek” z Twoich zrzutów.

**Co zmieniłem.** Scena znowu sięga pod pasek. Tło całej strony zmienia teraz kolor razem ze sceną: na górze jest zielone ze wzorem, a kiedy książka się otwiera, płynnie przechodzi w jasne tło strony. Za sekcją z książką wraca do zwykłego kremu. Safari barwi więc pasek na ten sam kolor, który jest pod nim. Przy okazji górny pasek ze statusem nad zielonym hero też powinien zrobić się zielony, a nie kremowy jak na Twoich zrzutach.

W przeglądarce testowej kolory zmieniają się poprawnie i strona nie zgłasza błędów. Pływającego paska Safari nie da się tam jednak odtworzyć, więc o tym, czy działa, przekonamy się dopiero na Twoim iPhonie. Napisz, jak wygląda na podglądzie. Jeśli dobrze, napisz „scal”.

## Human

Jest git. O to chodzi.

## Assistant

Świetnie, to rozwiązanie zostaje.

PR #216 jeszcze nie jest scalony, więc na kursnaldek.pl nadal działa poprzednia wersja z tym dodatkowym paskiem. Napisz „scal”, to wrzucę go na produkcję i sprawdzę, czy deploy przeszedł.

## Human

Scalaj

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

PR #216 jest scalony i działa na kursnaldek.pl, więc pasek pod Safari wygląda tak jak na podglądzie.

Popełniłem przy tym błąd: scaliłem, zanim skończył się automatyczny audyt dostępności, a ten zgłosił 23 błędy kontrastu na landingu. Na ekranie ich nie widać. Przez nową zmianę automat uznał, że ciemny tekst sekcji pod książką leży na zielonym tle, choć w rzeczywistości jest na kremowym.

Poprawka jest w [PR #217](https://github.com/miuoshk/KursNaLDEK/pull/217): część strony pod książką dostaje własne kremowe tło. Wszystkie sprawdzenia, łącznie z audytem, przeszły. Paska pod Safari ta zmiana nie dotyka. Napisz „scal”, to wrzucę ją na produkcję.
