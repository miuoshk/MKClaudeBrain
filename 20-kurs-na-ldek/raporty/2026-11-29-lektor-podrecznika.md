# Lektor do podręcznika (29.11.2026)

Kto: Miłosz z Claude Code (konto 2). PR: [miuoshk/KursNaLDEK#347](https://github.com/miuoshk/KursNaLDEK/pull/347).

## Studium wykonalności

Pełna wersja: dokument „Studium wykonalności: lektor TTS po polsku do podręcznika” (Claude Docs, claude.ai/artifact/DM57HrMEXpRYUNgktqAgp2).

- Open-source lokalnie: VoxCPM2 (Apache 2.0) działa na M1 Max, ale generuje 1,1–1,4× dłużej niż trwa nagranie. Chatterbox (MIT) jako alternatywa. XTTS-v2 i F5-TTS mają licencje niekomercyjne, a Qwen3-TTS oficjalnie nie obsługuje polskiego.
- Nie ma licencji dożywotniej na dobry polski głos neuronowy. Oferty „jednorazowe” to pakiety znaków.
- Rozstrzygnięcie: Miłosz ma studencki plan ElevenLabs Creator za darmo na 6 miesięcy (248 302 kredyty/mies., licencja komercyjna). Podręcznik jest treścią autorską, więc nagrania mogą iść na stronę.

## Co powstało (repo KursNaLDEK, branch `podrecznik/audio-lektor`)

- Tekst mówiony sekcji z ZENIT-MD v2. Lektor czyta nagłówki, akapity, ramki z zapowiedzią, kroki łańcuchów i tabele w wersji mówionej. Pomija pytania, ryciny z podpisem, „Wytłumacz prościej”, „Pogłębienie” i treść lekarską.
- Skrypt `npm run podrecznik:audio`: ElevenLabs `/with-timestamps` → MP3 sekcji + znaczniki zdań → prywatny bucket `podrecznik-audio` + manifest. Nagrywa tylko zmienione sekcje.
- Czytnik: „Odsłuchaj rozdział” i „Odsłuchaj” przy sekcji, pasek na dole, podświetlenie akapitu i zdania, przewijanie za lektorem.

## Nagrania

| Rozdział | Sekcje | Audio |
|---|---|---|
| ZAC-10 Etiologia | 10 | 82 min |
| ZAC-11 Patologia | 8 | 48 min |
| ZAC-13 Diagnostyka | 12 | 79 min |

Licznik ElevenLabs po nagraniu: 70 860 z 248 302 kredytów. eleven_v3 liczy ok. 0,44 kredytu za znak, a nie 1:1.

## Ustalenia techniczne na przyszłość

- eleven_v3 nie przyjmuje `previous_text`/`next_text` (błąd 400). Fragmenty sekcji idą bez kontekstu.
- CSP aplikacji potrzebuje `media-src https://*.supabase.co`.
- `<audio preload="none">`: `play()` trzeba wywołać w kliknięciu, a start zdania przekazać przez `#t=` w adresie. Safari na iOS blokuje `play()` po await.
- Aplikacja przewija własny kontener, a nie okno.
- Brak `REVALIDATE_URL`/`REVALIDATE_SECRET` w `.env.local`: nowe nagrania widać na produkcji po ≤ 1 h.

## Otwarte

- ~~Merge PR #347~~ zmergowany 29.11.2026 (9adcba4), CI 16/16.
- Klucz API ElevenLabs był wklejony w czacie: wygenerować nowy.
- Kolejne rozdziały: `--dry`, potem wersje mówione tabel w `.audio/<TEMAT>.json`, potem nagranie.

## Aktualizacja 30.11.2026: biochemia BCH-09

- Nagrane 13/13 części (98 min, 850 zdań), manifest zgodny z treścią w bazie. PR [#348](https://github.com/miuoshk/KursNaLDEK/pull/348).
- Plik `content/biochemia/podrecznik/.audio/BCH-09.json`: 17 tabel i 177 zamian wymowy. To dobry wzór do kolejnych rozdziałów biochemii (te same akronimy).
- Poprawki generatora: tytuł ramki to osobne zdanie, odsyłacze „(s. 85; Bańkowski)” są wycinane. Nagrania ZAC bez zmian.
- Licznik ElevenLabs: 102 928 z 248 302. Koszt BCH-09: ok. 32 tys. kredytów za ok. 71 tys. znaków.
- Ramki `:::lekarski` i „Pogłębienie” nie są nagrywane. Na kierunku lekarskim są w tekście, lektor je pomija.
- Do odsłuchu: „fosforylaza a/b”, „kinaza białkowa A”, nazwiska McArdle i von Gierke.
