# Fabryka pytań LDEK/LDEW — kontekst projektu

Produkujemy pytania egzaminacyjne A–E w stylu CEM z podręczników
stomatologicznych. Trafiają do Supabase i są serwowane studentom
przygotowującym się do egzaminu LDEK/LDEW.

## Zanim cokolwiek zrobisz

Przeczytaj `dokumentacja/MANUAL-DLA-BOTA.md` — zawiera reguły, których
złamanie kosztowało już 67 pytań wycofanych z produkcji. Najważniejsza:

> **Reguła zero: pytanie, opcje ani wyjaśnienie NIGDY nie odwołują się do
> materiału źródłowego.** Żadnego „zgodnie z materiałem", „materiał wymienia",
> „w tabeli podano". Student nie widział podręcznika — pytanie sprawdza wiedzę
> o rzeczywistości klinicznej, nie znajomość rozdziału.

Wyjątek: blok `PROJEKT:` w pliku batcha to notatki warsztatowe, nie trafiają
do bazy — tam cytaty i lokalizatory są obowiązkowe.

## Do czego mnie tu potrzebujesz

Produkcję seryjną robi `fabryka.py` (tanio, przez API). Ciebie wołam do rzeczy,
których skrypt nie zrobi:

1. **Wstawianie lokalizatorów w nowy materiał.** Plik z OCR trafia do
   `materialy/`. Trzeba rozpoznać strukturę rozdziału i wstawić numery
   `N.N. Tytuł` (kropka obowiązkowa) do nagłówków podrozdziałów oraz zamienić
   numerację list śródtekstowych z `1.` na `1)`.
   **Krytyczne: nie zmieniaj ANI JEDNEGO słowa oryginalnego tekstu.** Po każdej
   masowej operacji sprawdź `grep` na kilku nagłówkach — zdarzało się sklejenie
   nagłówka z akapitem i zjedzenie fragmentu zdania.
   Weryfikacja: `python3 skills/ldek-fabryka/scripts/prep_source.py materialy/plik.txt`

2. **Podział dużego rozdziału na tury.** Reguła: 1 pytanie na 110 słów,
   materiał >4000 słów idzie w turach po max 30 pytań. Policz słowa w sekcjach
   i zaproponuj granice — **po podrozdziałach, nigdy w połowie zagadnienia**.

3. **Diagnoza błędów audytu**, których nie rozumiem.

4. **Zmiany w samej fabryce** — nowa reguła w `audit_batch.py`, poprawka
   w `SKILL.md`. Przy każdej regule językowej rób **test negatywny**: co NIE
   powinno się zapalić. Bez tego albo przepuścisz połowę przypadków, albo
   zablokujesz normalny żargon dziedzinowy.

## Czego NIE rób

- **Nie pisz pytań ręcznie w rozmowie ze mną** — od tego jest
  `python3 fabryka.py pisz`, które kosztuje ułamek tego co czat.
- **Nie naprawiaj tekstu masową podmianą regexem.** Próbowano; zepsuło
  polszczyznę w ~40 zdaniach („Znane są wprost, że wiertarka turbinowa…").
  Regex służy do *wykrywania*, nie do *naprawiania* języka naturalnego.
- **Nie dopisuj do rejestru** przed potwierdzoną ślepą recenzją.
- **Nie uruchamiaj `to_sql.py` na batchu, który już jest w bazie** — nadaje
  nowe ID i tworzy duplikaty zamiast aktualizacji. Do poprawek:
  `narzedzia/make_update_sql.py`.

## Układ katalogów

```
fabryka.py               runner: prep|plan|pisz|napraw|finish|recenzja|koszt
skills/ldek-fabryka/     SKILL.md + 9 skryptów + references/
skills/ldek-eksport/     walidacja i SQL
materialy/               materiały źródłowe z lokalizatorami (zacNN.txt)
robocze/                 plany, batche w trakcie, koszty.jsonl
wyniki/                  gotowe batche, SQL, arkusze
rejestr/                 rejestr-zachowawcza.json — ochrona przed duplikatami
dokumentacja/            manuale i handovery
```

## Typowy przepływ

```bash
source .venv/bin/activate
python3 fabryka.py prep materialy/zac06.txt     # lokalnie, za darmo
python3 fabryka.py plan ZAC-06 --n 30           # lokalnie, za darmo
python3 fabryka.py pisz ZAC-06 --zakres 1,120   # API
python3 fabryka.py napraw ZAC-06                # API, tylko wadliwe pytania
python3 fabryka.py finish ZAC-06                # lokalnie, za darmo
python3 fabryka.py recenzja ZAC-06              # API, tanio
```

Bramki (`audit_batch`, `verify_source`, `apply_plan`, `coverage`, `registry`,
`to_sql`) to zwykłe skrypty — uruchamiaj je swobodnie, nic nie kosztują.

## Reguły konstrukcyjne, o których najłatwiej zapomnieć

- Klucz nigdy nie jest najdłuższą opcją. Skracaj usuwając słowa poboczne —
  **nigdy nie okrajaj nazw jednostek chorobowych ani terminów łacińskich**
  (zdarzyło się „dysplazja obojczykowo-czaszkowa" → „dysplazja obojczykowa").
  Jeśli klucz jest długi przez samą nazwę, wydłuż dystraktor.
- Żaden dystraktor nie może być **podzbiorem ani równoważnikiem klucza**.
  Przy progach: klucz „poniżej 90°" + dystraktor „poniżej 45°" = dwie poprawne
  odpowiedzi. Podobnie dystraktor powtarzający wartość klucza z dodatkami.
  Audyt tego nie wykrywa — łapie to dopiero ślepa recenzja.
- Kombinacje z `zest_builder.py` są wiążące, kopiuj dosłownie.
- Cytaty w `PROJEKT:` muszą być dosłowne, bez elips, z reprodukcją artefaktów
  OCR („pr eparaty", „glassjonomerowe").
- Opcje z listami liczb zawsze z „i" przed ostatnią: `1, 2 i 4`.

## Kontekst osobisty

Mówimy sobie na Ty. Wolę konkret i mechanizm od ogólników, brutalną szczerość
od uprzejmego omijania problemu. Jeśli coś jest zepsute — powiedz wprost, co
i dlaczego.
