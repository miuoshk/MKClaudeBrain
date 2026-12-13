# Immunologia (lekarski, rok 2)

- Start 29.11.2026, wg `wiedza-projektu/START-IMMUNOLOGIA.md`.
- **Tylko lekarski.** Kanon treści `immunologia` (track shared, r.2), jedyna powłoka `lek-immunologia` (para w `subject_access_shells`). Stoma później, jeśli w ogóle.
- **Bez kolokwiów jak w fizjologii.** Wszystko jako pytania a–e w tematach (zbiorcze kolokwiów też wchodzą do puli tematów).
- Wyjaśnienia: UFO 3.0.2. Pytania niepełne (wspominki studentów) naprawiamy wg `ldek-fabryka`, z mocnymi dystraktorami, `source='own'`. Pytania katedry: `source='uczelnia'`, brzmienie zostaje, klucz/treść tylko przy błędzie.
- Tematy IMM-01…IMM-13 wg rozpiski katedry ŚUM (mikroimm.sum.edu.pl), 1 temat = 1 rozdział. Mapa podtematów i rozdziałów Gołąba: `~/Downloads/Immunologia/PROGRAM-IMM.md`.
- Podręcznik bazowy: Gołąb J., Jakóbisiak M., Lasek W., Stokłosa T. (red.), *Immunologia*, wyd. 8, PWN 2023 (`~/Downloads/Immunologia/Immunologia-Golab-searchable.pdf`). Brak rozdziału o immunodiagnostyce (IMM-13): rozsiane w 18.6, 3.1, 10 + instrukcje do ćwiczeń katedry.
- Gdy podręcznik nie pokrywa faktu (zwłaszcza IMM-13): wyjaśnienie UFO na wiedzy ogólnej, bez pozornych cytatów (29.11.2026). Instrukcje katedry (mikroimm.sum.edu.pl) za logowaniem studenckim, nie używamy.
- Rycina przedmiotu (30.11.2026): `imm-granulocyty` (trzy granulocyty, tura 12), w `rycinaCatalog.ts` i `bookPlate.ts`; PR [#352](https://github.com/miuoshk/KursNaLDEK/pull/352), na prodzie po merge. ~~`anat-thorax`~~ (zastąpione 30.11.2026).
- Dedup: duble „toczka w toczkę” (dedup1) + bliskie duplikaty ≥ 0,85 przy tych samych opcjach (dedup2, precedens anatomii). Warianty z innymi dystraktorami zostają.

## Źródła pytań (`~/Downloads/Immunologia/`)

- `Egzaminy/`: IMMLEK 2016–2026 (klucz = podświetlenie zielone/niebieskie; e2024-1 skan; e2026-1 docx), `wielka baza do 2024.pdf`, mediclearn.
- `Zbiorcze/`: wspominki z kolokwiów 2018–2027 (klucz czasem pogrubieniem).
- Pliki cięte (13.12.2026): egzaminy `IMMLEK-e<rok>-<termin>` (rok = rok sesji; e2016-2 = 2015/16, terminy nieznane = -1, `IMMLEK-mediclearn`), kolokwia `Zbiorcze/IMMLEK-k<nr kolokwium 1–4>_<seria>-<rok>-<nr>`; 4 serie w kolejności kolokwiów: `wprowadzenie_odpornosc_wrodzona` (wprowadzenie, odporność wrodzona), `odpornosc_nabyta_regulacja` (odporność nabyta, regulacja), `nadwrazliwosc_rozrod_transplantacja` (nadwrażliwość, immunologia rozrodu, transplantacyjna), `autoimmunizacja_niedobory_nowotwory` (autoimmunizacja, niedobory, nowotwory). 2017/18 (seminaria I–IV) = 2018, pocięte pytanie po pytaniu na obecne tematy (szczepionki → k2, transplantacja/immunosupresja → k3, immunostymulatory i cytostatyki roślinne → k4).
- Praca robocza i narzędzia: `~/Downloads/Immunologia/_claude_praca/` (czyszczenie → tematy → dedup → UFO).

## Stan (29.11.2026, wieczór)

- Szkielet: subject + powłoka + 13 tematów na prod; PR miuoshk/KursNaLDEK#338 zmergowany.
- **Pytania 100% na prodzie**: 2521 aktywnych (1850 katedry + 671 z fabryki) + 142 duble nieaktywne, UFO 3.0, weryfikacja 1:1 2663/2663, ślepa recenzja + rozjemcy.
- **Na prodzie od 29.11.2026**: podręcznik 13/13 (published, 5 części), 627 haseł published (7 szkiców poza importem), 1132 karty, 117 rycin (103 wycinki Gołąba + 14 zsvg), szlak eikozanoidy, 3 algorytmy. PR #343 zmergowany, #342 zamknięty. Bloki kart `study_blocks` IMM-01…13 trzeba było założyć ręcznie (skrypt w repo) — przy nowym przedmiocie z hasłami pamiętać przed `hasla:cards`.
- Stan szczegółowy: repo `docs/immunologia/STAN-IMMUNOLOGIA.md`; sprawy do decyzji: `DO-DECYZJI.md` (pytania), `DO-DECYZJI-HASLA.md` + `-IMM11.md` (z recenzji haseł).
- Prawa autorskie: rozdziały pisane z otwartym Gołąbem bywały zatrzymywane przez filtr (IMM-10, IMM-11, 2 hasła HIV w IMM-12). Działa: pisanie z wiedzy ogólnej / konspektu + wąska weryfikacja faktów (grep), bramka zbieżności ośmiogramów z `golab-all.txt` (rozdziały 0–0,5%, IMM-11 1,5% zaakceptowane). Skrypt `_blizkosc.py` (IMM-11/hasla) warto wciągnąć do fabryki haseł.
- Strony w hasłach = numeracja PDF Gołąba (druk = PDF − 41) — do ustalenia, co widzi student.
- Koszt haseł: ~4 mln tokenów na temat (~80 tys./hasło), recenzja kosztuje tyle co pisanie.
- Ustalenia merytoryczne (do potwierdzenia przez Miłosza): NKG2A→NKG2D (lapsus Gołąba), WZJG/PBC nie są dystraktorami „układowymi”, zespół Joba = tętniaki wieńcowe i klucz „wszystkie”, gruźlica jest chorobą wskaźnikową AIDS, próg IgA 0,07 g/l, RU1 odrzucony, transport IgG przez łożysko IgG1 > IgG4 > IgG3 > IgG2, pisownia „alogeniczny”.
