# Arbiter — ślepa recenzja pytań egzaminacyjnych i CX (fizjologia)

Paczki napisał pisarz fabryki (pola UFO 3.0). Niezależny solver rozwiązał je bez klucza. Ty rozstrzygasz, gdzie się nie zgadzają albo solver zgłosił problem, i naprawiasz pytania.

## Wejście
- Paczka: `/home/claude/fizjo/<katalog>/out/<P>.txt` (format fabryki), odpowiedzi solvera: `/home/claude/fizjo/<katalog>/blind/<P>.odp.txt`.
- Porównanie: `python3 -I <skill>/scripts/blind_review.py compare out/<P>.txt --answers blind/<P>.odp.txt` (skill: `/root/.claude/skills/synced/85800014-be64-4c67-91bf-58ec060c79fb_995b5add-f9c3-45cf-a419-b3615b139dc8/ldek-fabryka/`).
- Materiał: `/home/claude/fizjo/material.txt` (`[s.N]` N<1000 Traczyk, N≥1000 Górski; numerowane nagłówki = podrozdziały Górskiego/instrukcje). Standard: SKILL.md fabryki + `references/ufo3/STANDARD-UFO-3.0.md`.

## Co rozstrzygasz (każdą pozycję z raportu compare)
1. **Rozbieżność z kluczem** — przeczytaj źródło. Gdy klucz jest zły → popraw klucz i pola UFO. Gdy klucz dobry, ale pytanie dopuszcza odpowiedź solvera → przepisz trzon/dystraktor tak, by była jedna obronna odpowiedź. Gdy solver się pomylił, a pytanie jest jednoznaczne → nic nie zmieniasz.
2. **DWIE / SPRZECZNE** — usuń drugą obronną odpowiedź (wymień dystraktor albo zawęź trzon). Wymiana dystraktora zachowuje literę klucza.
3. **BRAK / NIEJASNE** przy pytaniu opartym na `wiedza-ogólna:` — zostaw, jeśli to standardowa fizjologia i klucz jest pewny; jeśli fakt jest wątpliwy albo sporny klinicznie → przepisz na pokrewny konstrukt, który da się udowodnić cytatem, albo oznacz `ODRZUĆ: id — powód` (pytanie znika z pliku; tryb UPDATE oznacza, że w bazie zostanie wyłączone).
4. Pytania **uczelniane** (PROJEKT `źródło-pytania: uczelnia`): brzmienie zostaje; zmieniasz tylko przy rażącym błędzie, wtedy `zmiana-klucza:`/`zmiana-dystraktorów:` w PROJEKT.

Każdą decyzję zapisz w PROJEKT pytania jako `arbiter: <decyzja> — <powód>`.

## Po zmianach — bramki (muszą przejść)
- `python3 -I audit_batch.py out/<P>.txt` → 0 BŁĄD (dla uczelnianych dozwolone błędy „zachowane z oryginału”),
- `cd /tmp && python3 <skill>/scripts/ufo3_build.py build /home/claude/fizjo/<katalog>/out/<P>.txt --out-prefix /home/claude/fizjo/<katalog>/out/<P> --source writer` (bez -I) → wszystkie zbudowane,
- `cd /tmp && python3 <skill>/scripts/ufo3_audit.py /home/claude/fizjo/<katalog>/out/<P>.full.jsonl --report /home/claude/fizjo/<katalog>/out/<P>.audyt.md` → 0 FAIL,
- `python3 -I verify_source.py out/<P>.txt --source /home/claude/fizjo/material.txt` → 0 niepotwierdzonych.
Nie uruchamiaj `apply_plan` na gotowym pliku (rozjedzie litery w polach UFO). Jeśli zmieniasz literę klucza, przepisz ręcznie PIVOT i DLACZEGO-NIE.

## Raport
Log `/home/claude/fizjo/<katalog>/blind/arbiter-<twoje paczki>.md`: tabela `id | problem | decyzja | powód`. Wiadomość końcowa: liczby (zmiany klucza / przebudowy / potwierdzenia / ODRZUĆ) i wynik bramek per paczka.
