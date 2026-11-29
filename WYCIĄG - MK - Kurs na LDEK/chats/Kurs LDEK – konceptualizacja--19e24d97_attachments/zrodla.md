# Źródła dla fabryki haseł

Stan na 13.11.2026.

## Periodontologia: gotowe

Górska R. (red.), Periodontologia. Podręcznik dla studentów i do LDEK, wyd. 3.1, Edra Urban & Partner 2022. Transkrypcje txt per rozdział na Dysku Google, ze znacznikami stron `[s.NN]` i podpisami usuniętych rycin.

- Folder z książką (PDF-y rozdziałów, wykaz): `11QNJoVtlx9nSxm6XjOjGCJWDCPgGjsy5`
- Podfolder `.txt`: `1Y8do98YBpnNX46AubvTLxkZmRO9fekER`

| Rozdz. | Tytuł | Rozmiar | ID pliku txt | Hasła |
|---:|---|---:|---|---|
| 1 | Podstawy anatomii i fizjologii przyzębia | 30 KB | 1C2JHtLCvEGOV4oYZwX9JLBhPE-WLsIxI | |
| 2 | Etiopatogeneza chorób przyzębia i okołowszczepowych | 57 KB | 1YaKPBOAYOmeZn3IJVb8UFIFlgJ8O4UXv | |
| 3 | Epidemiologia periodontologiczna | 36 KB | 1BzM4FdRsItUM_9icN8V4NIclw5kaS0Xa | |
| 4 | Diagnostyka chorób przyzębia i tkanek wokół implantów | 48 KB | 1ruDH7UGMyWwczVrQIQ28s7ttty_5_lSo | |
| 5 | Kliniczne badanie periodontologiczne | 36 KB | 1nx3cfM2DUeg-PHRqdADF9SzMrz7yTdYl | gotowe: 58 |
| 6 | Diagnostyka obrazowa w periodontologii | 19 KB | 1GDLjX5sT1qW44bH3LKRrwn0E54jMN40m | |
| 7 | Profilaktyka chorób przyzębia | 65 KB | 1ejSyxeM2BdFlcw9OP2-3EkFG4Ax3wF1l | |
| 8 | Niechirurgiczne leczenie chorób przyzębia | 81 KB | 1kfYXfsXwXJCiILH0hmWCZDhoYGsxpdwh | |
| 9 | Chirurgiczne leczenie chorób przyzębia | 74 KB | 1h5uOMqGlnyWxL2aKAyCUtPBzs2Q3YINx | |
| 10 | Terapia śluzówkowo-dziąsłowa | 30 KB | 1QZok5tSOKR6qtFyOOkcWYH_v_AhiMS56 | |
| 11 | Podstawy współczesnej implantologii stomatologicznej | 42 KB | 1TKC7pK_uiBOW9uIln96DUN1JLC9GZx_8 | |
| 12 | Lasery w leczeniu chorób przyzębia i zapalenia tkanek okołowszczepowych | 19 KB | 1i-23jRJPmwvt_3-4DwcpI3s45_HAnQU6 | |
| 13 | Leczenie podtrzymujące | 16 KB | 1cur26hAhLS7n0CfW2AvkEqgyWfUZQxCQ | |
| 14 | Rehabilitacja protetyczna pacjentów obciążonych chorobami przyzębia | 27 KB | 1XjcWgHtHi0upZMHVYW8hAfaEA8zoTIxZ | |
| 15 | Leczenie ortodontyczne u pacjentów z zapaleniem przyzębia | 13 KB | 1apTB4yb6x28s_CUzpzAD45AlGrhwgq6o | |
| 16 | Związek zapalenia przyzębia z chorobami ogólnymi | 63 KB | 1ADPj7LLbtgskNOTF-zCvmAe401bM3qbx | |

- Periodontologia ma w bazie 16 tematów (PER-01…PER-16) i podręcznik ma 16 rozdziałów. Dla PER-05 temat odpowiada rozdziałowi 5. Dla pozostałych potwierdź nazwę tematu w bazie przed startem (`sql/pytania.sql`, zapytanie 0); nie zakładaj numeracji 1:1.
- Ryciny są w txt usunięte. Hasła oparte na rycinach zostają szkicem do porównania z PDF rozdziału.
- Znane błędy podręcznika wychwycone przy PER-05 są opisane w `wzory/PER-05-raport.md` i w ramkach POZA haseł.

## Pozostałe przedmioty: brak transkrypcji

Książki są na Dysku jako duże PDF-y (folder `1nLQJbu64oy-IwHElpFcN6KLii5xErbP1`), m.in. Lindhe 7th, Neville, Dentistry for the Child, Oral Radiology, Okeson, Cohen's Pathways, Sturdevant, Contemporary Fixed Prosthodontics, Zarb, Proffit, Graber, Contemporary OMFS, Principles and Practice of Endodontics.

- Fabryka nie ruszy na PDF-ie. Najpierw potrzebna jest transkrypcja rozdziału do txt w tym samym układzie co Górska: nagłówek ze źródłem i zakresem stron, znaczniki `[s.NN]`, podpisy usuniętych rycin, tabele przepisane tekstem.
- Dla każdego przedmiotu trzeba też ustalić podręcznik bazowy, czyli ten, z którego pyta egzamin. Hasła trzymają jego wersję, a pozostałe książki służą do ramek POZA.

## Bank pytań

- Supabase, projekt `unfcpipxraiyacyzqanh`, tabela `questions` (`id`, `topic_id`, `is_active`, `text`, `source_exam`, `explanation_blocks` z kluczami `takeaway`, `trap`, `correctReason`).
- Tylko odczyt. Zapytania: `sql/pytania.sql`.
- Pola `source_exam` nie wolno przenosić do treści haseł; służy tylko do znacznika `B`.
