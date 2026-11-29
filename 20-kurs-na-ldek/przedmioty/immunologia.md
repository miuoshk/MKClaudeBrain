# Immunologia (lekarski, rok 2)

- Start 29.11.2026, wg `wiedza-projektu/START-IMMUNOLOGIA.md`.
- **Tylko lekarski.** Kanon treści `immunologia` (track shared, r.2), jedyna powłoka `lek-immunologia` (para w `subject_access_shells`). Stoma później, jeśli w ogóle.
- **Bez kolokwiów jak w fizjologii.** Wszystko jako pytania a–e w tematach (zbiorcze kolokwiów też wchodzą do puli tematów).
- Wyjaśnienia: UFO 3.0.2. Pytania niepełne (wspominki studentów) naprawiamy wg `ldek-fabryka`, z mocnymi dystraktorami, `source='own'`. Pytania katedry: `source='uczelnia'`, brzmienie zostaje, klucz/treść tylko przy błędzie.
- Tematy IMM-01…IMM-13 wg rozpiski katedry ŚUM (mikroimm.sum.edu.pl), 1 temat = 1 rozdział. Mapa podtematów i rozdziałów Gołąba: `~/Downloads/Immunologia/PROGRAM-IMM.md`.
- Podręcznik bazowy: Gołąb J., Jakóbisiak M., Lasek W., Stokłosa T. (red.), *Immunologia*, wyd. 8, PWN 2023 (`~/Downloads/Immunologia/Immunologia-Golab-searchable.pdf`). Brak rozdziału o immunodiagnostyce (IMM-13): rozsiane w 18.6, 3.1, 10 + instrukcje do ćwiczeń katedry.
- Gdy podręcznik nie pokrywa faktu (zwłaszcza IMM-13): wyjaśnienie UFO na wiedzy ogólnej, bez pozornych cytatów (29.11.2026). Instrukcje katedry (mikroimm.sum.edu.pl) za logowaniem studenckim, nie używamy.
- Rycina przedmiotu: `anat-thorax` (była już w `rycinaCatalog`).
- Dedup: duble „toczka w toczkę” (dedup1) + bliskie duplikaty ≥ 0,85 przy tych samych opcjach (dedup2, precedens anatomii). Warianty z innymi dystraktorami zostają.

## Źródła pytań (`~/Downloads/Immunologia/`)

- `Egzaminy/`: IMMLEK 2016–2026 (klucz = podświetlenie zielone/niebieskie; e2024-1 skan; e2026-1 docx), `wielka baza do 2024.pdf`, mediclearn.
- `Zbiorcze/`: wspominki z kolokwiów 2018–2027 (klucz czasem pogrubieniem).
- Praca robocza i narzędzia: `~/Downloads/Immunologia/_claude_praca/` (czyszczenie → tematy → dedup → UFO).

## Stan (29.11.2026)

- Szkielet: subject + powłoka + 13 tematów na prod; PR miuoshk/KursNaLDEK#338 zmergowany.
- **Pytania 100% na prodzie**: 2521 aktywnych (1850 katedry + 671 z fabryki) + 142 duble nieaktywne, wszystkie z UFO 3.0, weryfikacja 1:1 2663/2663. Ślepa recenzja (Opus) ~1270 pytań, rozbieżność klucza < 5% w każdym temacie; 7 paczek rozjemców. 27 odrzuconych, 25 zmian klucza.
- Stan szczegółowy i lista spraw do decyzji: repo `docs/immunologia/STAN-IMMUNOLOGIA.md` i `docs/immunologia/DO-DECYZJI.md` (PR #342).
- Podręcznik: STOP 1 — pilot IMM-03 w PR #342 czeka na akceptację. Hasła i ryciny (STOP 2) jeszcze nie zaczęte.
- Ustalenia merytoryczne (do potwierdzenia przez Miłosza): NKG2A→NKG2D (lapsus Gołąba), WZJG/PBC nie są dystraktorami „układowymi”, zespół Joba = tętniaki wieńcowe i klucz „wszystkie”, gruźlica jest chorobą wskaźnikową AIDS, próg IgA 0,07 g/l, RU1 odrzucony.
