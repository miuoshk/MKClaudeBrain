# JAK WGRAĆ PROTETYKĘ NA PRODUKCJĘ — 5 minut

Wszystko leży w:
`~/Downloads/START-PROTETYKA/WYNIKI-PROTETYKA/DOSTAWA-PROTETYKA/`

---

## KROK 0 — otwórz Terminal na Macu i wejdź do folderu

```bash
cd ~/Downloads/START-PROTETYKA/WYNIKI-PROTETYKA/DOSTAWA-PROTETYKA
```

## KROK 1 — sprawdź, czy masz psql

```bash
psql --version
```

**Jeśli wypisze wersję** → masz, przeskocz do KROKU 2.

**Jeśli „command not found"** → instalujesz klienta Postgresa (sam serwer nie jest potrzebny):

```bash
yes | brew install libpq
echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.zshrc
export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
psql --version
```

`yes |` jest tam dlatego, że nowy Homebrew zacina się na pytaniu y/n.
Wpis idzie do OBU plików, bo domyślnym shellem na macOS jest zsh, a Ty chodzisz na bashu —
tak działa niezależnie od tego, w czym akurat siedzisz.

## KROK 2 — weź connection string z Supabase

Supabase → Twój projekt → **Project Settings → Database → Connection string → URI**

Wygląda tak:
```
postgresql://postgres.abcdefgh:HASLO@aws-0-eu-central-1.pooler.supabase.com:5432/postgres
```

**BIERZ ADRES Z POOLERA** (`...pooler.supabase.com`), NIE `db.xxxxx.supabase.co`.
Ten drugi bywa dostępny tylko po IPv6 i z domowego łącza po prostu nie odpowiada.

## KROK 3 — sprawdź, czy tematy są puste

To jedyny warunek bezpieczeństwa. Wsad ma ID przypisane na sztywno (`pro-01-001`…),
więc gdyby w tematach `PRO-%` coś już siedziało pod tymi ID, import by to **nadpisał**.

```bash
psql "TWOJ_CONNECTION_STRING" -c "
  select t.id, t.name, t.question_count as licznik,
         (select count(*) from public.questions q where q.topic_id = t.id) as realnie
    from public.topics t where t.id like 'PRO-%' order by t.display_order;"
```

Oczekiwane: **28 wierszy, kolumna `realnie` wszędzie 0.**

- Jeśli nie ma ani jednego wiersza → tematy nie są wgrane, odpal najpierw seed
  (`00-START-PROTETYKA/SEED-TEMATOW.sql` z podmienionymi nazwami — ale wg handovera
  tematy poszły na produkcję 2026-08-22, więc powinny być).
- Jeśli `realnie` nie jest zerem → zatrzymaj się i napisz do mnie, zanim cokolwiek wgrasz.

## KROK 4 — import

```bash
./wgraj-przedmiot.sh "TWOJ_CONNECTION_STRING" PRO sql/PROTETYKA-KOMPLET.sql
```

Skrypt sam, po kolei:
1. testuje połączenie,
2. czyta schemat `public.questions` i sprawdza, czy wsad wypełnia komplet kolumn
   `NOT NULL` bez defaultu — **zatrzyma się, gdyby doszła jakaś nowa kolumna**,
3. wypisuje kolumny GENEROWANE (`content_hash`, `reserve_bucket` — wsad ich nie rusza),
4. pokazuje stan tematów przed importem i **pyta o potwierdzenie, gdy nie są puste**,
5. wgrywa 1039 pytań,
6. liczy kontrolę po imporcie.

Nic nie kasuje. Cały wsad jest w transakcjach `BEGIN … COMMIT` per temat, więc jeśli
coś padnie w środku rozdziału, ten rozdział wycofa się w całości.

## KROK 5 — czytaj kontrolę po imporcie

Skrypt wypisze tabelę per temat. **Wszystkie kolumny kontrolne muszą być zerami,
a `licznik` musi się równać `pytan`:**

| kolumna | ma być |
|---|---|
| `zle_opcje` | 0 |
| `zle_klucze` | 0 |
| `zly_typ` | 0 |
| `bez_wyjasnienia` | 0 |
| `licznik` = `pytan` | tak |

Na końcu wiersz `RAZEM | 1039 | 0`.

## KROK 6 — jedna decyzja do podjęcia

Skrypt na końcu pokaże rozkład `explanation_status`. Kolumna ma default `'reviewed'`,
więc **świeży batch wchodzi oznaczony jako zrecenzowany, mimo że Twojej walidacji
merytorycznej jeszcze nie było.**

Jeśli to czymkolwiek steruje w aplikacji:

```bash
psql "TWOJ_CONNECTION_STRING" -c "
  update public.questions set explanation_status = 'draft'
   where batch_label = 'e_pro_2026/1';"
```

---

## Import idempotentny — możesz puścić drugi raz

ID są deterministyczne, a każdy `INSERT` ma `ON CONFLICT (id) DO UPDATE`.
Drugie uruchomienie **nadpisze te same pytania tymi samymi wartościami**, nie utworzy
duplikatów. Możesz więc bez ryzyka poprawić plik i puścić ponownie.

---

## Wariant awaryjny — bez terminala, przez edytor SQL Supabase

Gdyby `psql` w ogóle nie chciał ruszyć:

Supabase → **SQL Editor** → wklejasz zawartość plików z `sql/kawalki/` **po kolei**,
jeden plik = jedno uruchomienie. Jest ich **52**, największy ma 44 KB, więc każdy
przechodzi pod limitem edytora („Query is too large").

Kolejność alfabetyczna jest poprawna: `pro01-cz1.sql`, `pro02-cz1.sql`, … `pro28-cz2.sql`.
Każdy kawałek jest samodzielny i domyka się `COMMIT`-em.

Wariant pośredni: `sql/per-temat/` — 28 plików, jeden na rozdział. Wygodniejszy
(28 wklejeń zamiast 52), ale największy ma 135 KB i **może odbić się od limitu edytora**.
Spróbuj od niego, a gdy odbije — zejdź na `kawalki/`.

---

## Co jest w paczce

| Katalog | Zawartość |
|---|---|
| `sql/PROTETYKA-KOMPLET.sql` | 1039 pytań jednym plikiem, do `psql -f` |
| `sql/per-temat/` | 28 plików, jeden na temat |
| `sql/kawalki/` | 52 pliki ≤44 KB, pod edytor Supabase |
| `sql/surowe/` | wyjście `to_sql.py` przed nadaniem ID deterministycznych — **NIE wgrywaj tego** |
| `fabryka/` | 28 plików TXT fabryki (źródło prawdy dla pytań) |
| `arkusze-slepe/` | 47 arkuszy bez kluczy — do Twojej walidacji merytorycznej |
| `recenzja/` | porównania solverów + orzeczenia rozjemców z cytatami |
| `raporty/` | raport poranny + 40 raportów agentów + aneks anomalii |
| `narzedzia/` | nowe skrypty tej tury |
