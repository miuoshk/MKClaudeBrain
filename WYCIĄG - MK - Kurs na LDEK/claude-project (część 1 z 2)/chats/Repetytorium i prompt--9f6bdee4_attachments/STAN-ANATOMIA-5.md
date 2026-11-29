# Stan: Anatomia (kursnaldek.pl)

Stan na 28.11.2026.

## Zrobione

- **F3 Podręcznik.** 15 rozdziałów `content/anatomia/podrecznik/ANA-*.md`, 113 sekcji. Walidator czysty, solver G-SOLVER 0,90–1,00. Na prod: zaimportowane i opublikowane (`ana-ana-*`).
- **F4 Hasła i fiszki.** 575 haseł w 15 tematach, 811 fiszek. Każda grupa (70) po niezależnej recenzji, średnia 8–9/10. Status `zatwierdzone` (podstawa: rozdział, Repetytorium, Bochenek t. I–V). Na prod: 575 pojęć, 575 haseł `published`, 811 fiszek, powiązania (92 `roznicuj`, ~236 `czesc`, ~2965 `zob`).
- **F5 Spięcie pytań.** 1451/1451 aktywnych pytań anatomii ma powiązanie z hasłem, a każde hasło ma dom w sekcji rozdziału. Pytania bez §: 0%. Bloki UFO: 1451/1451 (`blocks_status` = draft, nieruszone).

## Ustalenia (decyzje redakcyjne)

- Relacja `czesc` idzie od całości do części. Hasło-część odsyła do całości przez `zob`. Relacje nakładania (most i rdzeń przedłużony a dół równoległoboczny, podniebienie kostne a kości) jako `zob`.
- Aliasy: bez nazw ogólnych pasujących do innych narządów (np. „pars abdominalis” → „pars abdominalis ureteris”). Eponimy jako aliasy wyszukiwania zostają (powięź Geroty, kąt Louisa, trójkąt Lieutauda). Aliasy-części bez własnego hasła zostają (nadbrzusze, powięź łokciowa).
- Klucze pytań egzaminacyjnych (źródło: egzaminy i zaliczenia SUM) nie są zmieniane bez decyzji Miłosza, nawet gdy recenzent wskazał rozbieżność ze źródłami. Hasła podają wersję źródeł, rozbieżność jest w uwagach redakcyjnych i w `F5-DO-SPRAWDZENIA.md`.
- Poprawki rozdziałów po F4: ANA-KDO (strzemię ścięgniste wg Bochenka t. I), ANA-SER (ujście zatoki wieńcowej w kącie ściany dolnej i przyśrodkowej, Bochenek t. III), ANA-TRZ (jelito ślepe zazwyczaj bez krezki).

## Do decyzji Miłosza

- `F5-DO-SPRAWDZENIA.md`: ok. 210 pozycji. Klucze rozbieżne ze źródłami (m.in. ana-trz-049, ana-tul-080, ana-zal-095, ana-zal-270), nieścisłe treści pytań, pytania do przepięcia na inne hasło główne (ana-trz-013, -036, -212 → ana-wneka-i-zatoka-nerki).
- `kolos_scopes`: brak zatwierdzonej listy zakresów kolokwiów, nic nie wgrane.
- `blocks_status`: wszystkie draft, czekają na recenzję katedralną.
- Ryciny: wybór brakujących figur nie zrobiony.

## Luki pytań (do osobnej partii przez ldek-fabryka)

Hasła bez żadnego pytania (wagi 1–2, żadne wagi 3): ana-zuchwa, ana-tetnica-oponowa-srodkowa, ana-zatoka-jamista, ana-nerw-zebodolowy-dolny, ana-nerwy-podniebienne, ana-nerwy-zebodolowe-gorne, ana-zwoj-trojdzielny, ana-kregi-piersiowe, ana-nerw-piersiowy-dlugi, ana-nerw-strzalkowy-powierzchowny, ana-nerwy-biodrowo-podbrzuszny-i-pachwinowy, ana-wezly-chlonne-pluca, ana-zespol-browna-sequarda, ana-jelito-slepe. Pięć pierwszych to tematy stomatologiczne (znieczulenia, zatoka jamista), warte partii w pierwszej kolejności.

## Narzędzia

- Import prod z `.env.local` (service role): `hasla:cards`, `hasla:import`, `hasla:publish`, `podrecznik:import`, `podrecznik:publish`, wszystkie z `--prod`.
- Solver bez klucza API: paczka `.solver/<TEMAT>.pack.json`, odpowiedzi agenta, potem `podrecznik:solver --answers`.
