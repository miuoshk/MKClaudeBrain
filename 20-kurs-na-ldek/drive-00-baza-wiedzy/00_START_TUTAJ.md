# 00_Baza Wiedzy — start tutaj

Baza wiedzy Zenit Labs: wszystko, co trzeba wiedzieć, żeby pracować nad naszymi produktami bez pytania „a jak to było?”. Prowadzona razem z Claude. Jedno źródło prawdy: jeśli coś jest tu i gdzie indziej w innej wersji, obowiązuje to, co jest tutaj.

## Mapa folderu

| Folder | Co tu jest | Pliki |
|---|---|---|
| `01_Firma` | kim jesteśmy, marki, produkty, model biznesowy, zespół, granty | `firma.md` |
| `02_Produkty` | wiedza o poszczególnych produktach (podfolder na produkt) | `LDEW/ldew.md` |
| `03_Pipeline pytań` | fabryka pytań: zasady, styl CEM, konwencje SQL, UFO | `zasady-pipeline-pytan.md` |
| `04_Tech` | stack, architektura, ANTARES, UFO, schemat bazy | `stack-i-architektura.md`, `schemat-bazy.md`, `schemat-bazy-kolumny.md` |
| `05_Skills` | kanoniczne paczki skilli, 1:1 do wgrania | `ldek-fabryka/` (v4), `ldek-eksport/` (v2) |
| `06_Marka i komunikacja` | identyfikacja wizualna, zasady materiałów, sposób pracy | `marka-i-styl-pracy.md` |
| `07_Prompty` | prompty do Cursora i karty agentów | (do zasilenia — patrz niżej) |
| `08_Dziennik decyzji` | decyzje z datą: co, dlaczego, co z tego wynika | `2026-10-21_start-bazy-wiedzy.md` |
| `99_Archiwum` | stare wersje — nic nie kasujemy, tylko przenosimy | — |

Poza bazą wiedzy, w `Zenit Labs/`: `Kurs na LDEK`, `Kurs na LDEW`, `Kurs na Nauki Podstawowe` (materiał roboczy produktów), `Prezentacje`, `Repozytorium Zenit Labs` (Brandbook, Konkurencja, AccelBoost, Opisy ludzi, Odpoczynek, biznesplan KALIBRA). Na razie zostają tam, gdzie są.

## Zasady

- **Wiedza tu, materiał tam.** Baza wiedzy trzyma „jak i dlaczego”. Pliki robocze (źródła, batche, SQL, prezentacje) zostają w folderach produktowych.
- **Skille jako surowe pliki** `.md` / `.py`, nie Google Docs.
- **Nazwy:** dokumenty stałe bez daty (`firma.md`); dziennik i raporty z datą na początku (`2026-10-21_temat.md`).
- **Aktualizacja zamiast kopii.** Zmieniasz wiedzę → poprawiasz istniejący plik i dopisujesz linię do changelogu niżej. Stara wersja, jeśli warta zachowania, idzie do `99_Archiwum`.
- **Nic nie kasujemy.**
- **Tylko sprawy firmy.** Folder jest współdzielony.

## Do zmirrorowania z projektu claude.ai (171 dokumentów)

Projekt „Kurs na LDEK” w claude.ai ma 171 dokumentów (ok. 1,6 MB). To nasze dotychczasowe archiwum. Plan, gdzie co trafi:

| Grupa w projekcie | Cel w bazie wiedzy |
|---|---|
| `UFO-3.0-STANDARD`, `UFO-3.0-*`, `STANDARD-WYJASNIEN`, `PROTOKOL-UFO-*`, `ufo3/*` (karty, prompty, wzorce, testy, sql) | `03_Pipeline pytań/UFO/` |
| `RAPORT-*-CEM`, `RAPORT-*-UFO3`, `RAPORT-PORANNY-*`, `STAN-ZAC*`, `STAN-PER01`, `STAN-PROTETYKA-*`, `POLA-MINOWE-*`, `DO-ROZSTRZYGNIECIA-*`, `rejestr-*.json`, arkusze ślepe | `03_Pipeline pytań/raporty/` |
| `KARTA-*`, `WORKFLOW-LEAN`, `PROMPTY-LEAN`, `INSTRUKCJA-OPERATORA`, `SETUP-FABRYKA.sh`, `STAN-SRODOWISKA-FABRYKA`, `HANDOVER-*` | `03_Pipeline pytań/operacje/` |
| `ARCHITECTURE.md`, `PLAN-ZABEZPIECZENIE-BAZY-PYTAN`, `STAN-SESJE-I-PROFILE`, `STAN-UFO3-KONTRAKT-PROD`, `PLAN-CEM-*` | `04_Tech/` |
| `PROMPT-CURSOR-*`, `PROMPTY-CURSOR-*`, `UFO-3.0-CURSOR-*` | `07_Prompty/` |
| `BRANDBOOK-KURS-NA-LDEK`, `STRONA-*`, `ZENITLABS-STRONA-COPY-v2`, `ZDJECIA-MANIFEST`, `BRAMKA-COPY-AUDYT`, `FABRYKA-PREZENTACJI-README` | `06_Marka i komunikacja/` |
| `STAN-FARMA-*`, `FARMA-HANDOFF-*`, `KARTA-UTWARDZANIE-FARM-*`, `RAPORT-FARM-*`, `RAPORT-SYNCHRO-ATLASU-*`, `MAPA-HANDOFF-ILUSTRACJE`, `mapa/*` (kod mapy ciała) | `02_Produkty/Nauki Podstawowe - Farmakologia/` |
| `PRODUKT-MATRYCA`, `chirurgia/*` | `02_Produkty/Teoria - KursNaLDEK/` |

## Changelog

- **2026-10-21** — założenie bazy: struktura folderów, `firma.md`, `zasady-pipeline-pytan.md`, `stack-i-architektura.md`, schemat bazy (58 tabel, snapshot z Supabase), `marka-i-styl-pracy.md`, `ldew.md`, paczki skilli ldek-fabryka v4 i ldek-eksport v2, dziennik decyzji. Wykryty dryf wersji skilli (plugin = v3.1 / v1) — szczegóły w `08_Dziennik decyzji/2026-10-21_start-bazy-wiedzy.md`.
