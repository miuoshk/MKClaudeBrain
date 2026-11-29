# Pytania UFO: autorskie i CEM

## Human

potwierdź mi, że UFO nie maja tylko pytania z endodoncji i dziecięcej autorskie. wszystkie inne rzeczy maja zarowno autorskie, jak i cem z ufo

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Nie potwierdzę, bo baza mówi co innego. **Endodoncja i dziecięca mają w Supabase zarówno autorskie, jak i CEM.** Wszystkie 8 przedmiotów LDEK ma oba źródła:

| Przedmiot | Autorskie (own) | CEM | Udział CEM |
|---|---|---|---|
| Endodoncja | 644 | **105** | 14% |
| Stomatologia dziecięca | 1060 | **493** | 32% |
| Zachowawcza | 1612 | 656 | 29% |
| Chirurgia stomatologiczna | 2349 | 481 | 17% |
| Protetyka | 1039 | 238 | 19% |
| Ortodoncja | 759 | 256 | 25% |
| Periodontologia | 383 | 140 | 27% |
| Choroby błony śluzowej | 232 | 170 | 42% |

Liczyłem tylko aktywne pytania. CEM w endo i pedo nie siedzą w żadnym ukrytym ani inboxowym topicu. Są rozłożone normalnie: w endo w 18 z 24 topiców, w pedo we wszystkich 19.

Jeśli w aplikacji widzisz w endo i pedo tylko autorskie, problem leży we froncie (filtr źródła, mapowanie `source`, cache), a nie w danych. Endo może też po prostu tak wyglądać, bo CEM to tam tylko 14% puli i przy losowaniu rzadko wpada.

Jedno doprecyzowanie: co rozumiesz przez „UFO”? W bazie jedyne trafienie to `batch_label = e_zac_2026/ufo3-luki`. To 250 pytań autorskich, wszystkie w zachowawczej (ZAC-01–23), bez endo, pedo i CEM. Jeśli pytałeś o ten batch, odpowiedź jest inna: ufo3 to wyłącznie autorskie z zachowawczej.
