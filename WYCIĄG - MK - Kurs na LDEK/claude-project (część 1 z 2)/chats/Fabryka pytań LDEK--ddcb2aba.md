# Fabryka pytań LDEK

## Human

Siemano XD czy masz gdzies fabryke pytan LDEK na podorędziu XD

## Assistant

Siema! 😄 Tak, mam ją pod ręką, nic nie trzeba szukać:

- **`ldek-fabryka`**: generuje pytania w stylu CEM (jednokrotny wybór A–E, z celowo zaprojektowanymi dystraktorami i wyjaśnieniami) z dowolnego materiału: PDF, PPTX, skrypt, notatki, rozdział podręcznika. Na wyjściu dostajesz `.txt` do walidacji merytorycznej.
- **`ldek-eksport`**: to etap 2, czyli audyt techniczny batcha i konwersja na SQL pod Supabase. Trzyma się konwencji projektu: małe litery a–e, self-numbering ID, `ON CONFLICT`, `UPDATE question_count`.
- W projekcie są też zapisane zasady, które wypracowaliśmy na błędach: styl CEM i konwencje SQL/bazy. Wczytam je przed generowaniem, żeby nie powtarzać starych wpadek.

Rzucaj, z czego robimy:

- **Materiał**: wrzuć plik albo podaj temat lub rozdział.
- **Przedmiot**: z jakiej dziedziny mają być pytania.
- **Liczba**: ile pytań w batchu.
- **Zakres**: same pytania do przejrzenia, czy od razu cały ciąg aż do SQL.

## Human

a fabryka obsluguje najnowszy standard ufo

## Assistant

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

Tak, obsługuje. Zainstalowana fabryka to v4 i od tej wersji pisze wyjaśnienia od razu w **UFO 3.0**, nie prozą. Sprawdziłem wersje: skill ma standard **3.0.2** (z 09.10) i w projekcie (`claude/UFO-3.0-STANDARD.md`) jest ta sama wersja. Nowszej nigdzie nie ma, więc nic się nie rozjeżdża.

Co dokładnie jest w środku:

- **Pola UFO w batchu**: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE dla każdego dystraktora, a dla zestawów STWIERDZENIA (z etykietą i korektą przy każdym F). PUŁAPKA i KONTRAST są opcjonalne, tylko gdy faktycznie coś wnoszą.
- **Zasady z 3.0.2**: siła twierdzenia nie może być większa niż siła źródła („może” w źródle nie staje się „zawsze” w bloku). Wynik jednego badania albo opinia autora nie trafia do Zasady jako reguła. Pytania z przeczeniem mają osobny wzorzec komentowania opcji.
- **Skrypty**: `ufo3_contract.py` (kontrakt v3, ten sam co w bazie, kody C01–C08 i T1–T9), `ufo3_build.py` (batch.txt → `.full.jsonl` + `.apply.jsonl`), `ufo3_audit.py` (redakcja E01–E15, raport w .md). Do tego stare bramki źródłowe: `prep_source`, `verify_source`, `coverage`, `blind_review`.
- **Wzorce**: 3 pytania referencyjne (winieta, pytanie pamięciowe, zestaw stwierdzeń), pod które kalibruje się styl.
- **Eksport**: `ldek-eksport` też ma pakiet UFO3, włącznie z `ufo3_sql.py`, więc cały ciąg do SQL idzie w v3.

Dwie rzeczy, które warto pamiętać:

- Przy nowym materiale fabryka najpierw robi **pilotaż 5 pytań** i czeka na Twoje OK, zanim pójdzie dalej.
- Materiał musi przejść `prep_source.py` na zielono. Nagłówki muszą mieć kropkę po numerze (`1.4.1. Tytuł`), a listy numerowane w treści mają być zapisane jako `N)`. Inaczej mapa pokrycia się rozsypie.

Dawaj materiał i temat, odpalamy.
