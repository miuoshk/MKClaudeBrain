---
id: per-cpitn-psr
nazwa: "Kody CPITN i PSR"
aliasy: [CPITN, PSR, CPI, Community Periodontal Index of Treatment Needs, Periodontal Screening and Recording, badanie przesiewowe przyzębia]
przedmiot: ldew-periodontologia
temat: PER-05
typ: wskaznik
B: true
strony: "54–55"
poza_podrecznikiem: false
powiazane:
  - { id: per-sonda-who, relacja: czesc, opis: "narzędzie badania" }
  - { id: per-ppd, relacja: zob, opis: "kody 3 i 4 to przedziały głębokości" }
  - { id: per-bop, relacja: roznicuj, opis: "BoP mierzy rozległość zapalenia, CPITN potrzeby lecznicze" }
pytania: [per-05-002, per-05-027]
pytania_glowne: []
karty: [per-05-k021]
status: zatwierdzone
zatwierdzil: Claude
zatwierdzono: "2026-11-13"
podstawa: "Górska wyd. 3.1, rozdz. 5"
wersja: "1.0"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> CPITN i PSR to badania przesiewowe sondą WHO z kodami **0–4**: zdrowe, krwawienie, kamień, kieszonki 3,5–5,5 mm, kieszonki co najmniej 6 mm.

## Kody (s. 54)

| Kod | Stan przyzębia |
|---|---|
| 0 | zdrowe tkanki |
| 1 | krwawienie |
| 2 | obecność kamienia |
| 3 | kieszonki od 3,5 do 5,5 mm |
| 4 | kieszonki co najmniej 6 mm |

- CPITN: Community Periodontal Index of Treatment Needs.
- PSR: Periodontal Screening and Recording.
- Sondę WHO stworzono do badań epidemiologicznych, zwłaszcza do tych dwóch wskaźników.

> [!ANALOGIA] Drabina
> Każdy kod to szczebel wyżej: najpierw samo krwawienie, potem kamień, potem płytsze kieszonki, na końcu głębokie. Kody 3 i 4 odczytujesz z czarnego pola sondy.

> [!PULAPKA] Co łatwo pomylić
> - **Kod 3 a kod 4.** Granica leży między 5,5 a 6 mm. Kod 3 to 3,5–5,5 mm.
> - **Kod 1 a kod 2.** Krwawienie to 1, kamień to 2.
> - **CPI w pytaniu o rozległość zapalenia dziąseł** jest odpowiedzią błędną. Rozległość mierzy BoP.

> [!SPRAWDZ]
> 1. Sonda WHO wchodzi tak, że czarne pole znika całe pod brzegiem dziąsła. Który kod?
> 2. Brak kieszonek, jest kamień nazębny. Który kod?

> [!ODPOWIEDZ]
> 1. Kod 4: kieszonka co najmniej 6 mm.
> 2. Kod 2.

## Źródła

- Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 54–55.

## Uwagi redakcyjne (nie do publikacji)

- Kody i rozwinięcia skrótów: z tekstu rozdziału 5, sprawdzone z nim.
- Rozdział 5 nie opisuje sposobu prowadzenia badania (sekstanty, zęby wskaźnikowe, przełożenie kodu na potrzeby lecznicze). Spodziewam się tego w rozdziale 3 (epidemiologia); po jego opracowaniu hasło trzeba rozbudować albo powiązać z hasłem epidemiologicznym.
- Pierwsze pytanie w „Sprawdź się" opiera się na objaśnieniu z hasła `per-sonda-who` (czarne pole kończy się na 5,5 mm).
- Rycina 5.2 jest w txt usunięta.
- B ustawione na true, bo CPI występuje jako odpowiedź w pytaniu per-05-027.
