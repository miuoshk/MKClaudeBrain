# START TUTAJ

Pakiet przekazania fabryki pytań LDEK — ortodoncja.

---

## Co jest w paczce

| Plik | Co zawiera |
|---|---|
| **`START-TUTAJ.md`** | ten plik — mapa pakietu |
| **`HANDOVER-ortodoncja.md`** | stan produkcji, pipeline, pętla naprawcza, katalog błędów |
| **`INSTRUKCJA-OPERATORA.md`** | jak używać fabryki (dla człowieka, dowolny przedmiot) |
| **`DOKUMENTACJA-NARZEDZI.md`** | referencja wszystkich skryptów z przykładami |
| `ldek-fabryka.skill` | skill: generowanie pytań + bramki jakości |
| `ldek-eksport.skill` | skill: audyt techniczny + eksport SQL |
| `rejestr-ortodoncja.json` | 451 wydanych pytań — kontrola duplikatów |
| `materialy-zrodlowe.zip` | przetworzone teksty rozdziałów |
| `ort*_*.txt` | gotowe batche pytań |
| `ort*-batch*.sql` | gotowe pliki SQL do wgrania |

---

## Jeśli jesteś modelem w nowym oknie

Przeczytaj w tej kolejności:

1. **`HANDOVER-ortodoncja.md`** — całość. To jest twój kontekst.
2. **`DOKUMENTACJA-NARZEDZI.md`** — sekcja „Instalacja", potem resztę w miarę potrzeb.
3. `SKILL.md` wewnątrz `ldek-fabryka.skill` — zasady pisania pytań.

Potem rozpakuj środowisko:

```bash
mkdir -p /home/claude/build && cd /home/claude/build
unzip -q /mnt/user-data/uploads/ldek-fabryka.skill
unzip -q /mnt/user-data/uploads/ldek-eksport.skill

mkdir -p /home/claude/src && cd /home/claude/src
unzip -q /mnt/user-data/uploads/materialy-zrodlowe.zip   # → src/materialy/*.txt
cp /mnt/user-data/uploads/rejestr-ortodoncja.json .

mkdir -p /home/claude/pilot

cd /home/claude
for f in build/*/scripts/*.py; do python3 "$f" --help >/dev/null 2>&1 || echo "BŁĄD: $f"; done
```

### Trzy rzeczy, które musisz wiedzieć od razu

1. **Trzymaj się `zest_builder.py`.** Ignorowanie go było przyczyną wszystkich
   lawin błędów w poprzedniej sesji — od 26 do 50 błędów na batch.

2. **Pierwszy audyt pokaże dziesiątki błędów.** To normalne. Pętla naprawcza
   jest opisana w `HANDOVER-ortodoncja.md` sekcja 6, ze skryptami.

3. **Ślepa recenzja jest obowiązkowa.** Bramki sprawdzają budowę pytania,
   nie prawdziwość klucza.

---

## Jeśli jesteś człowiekiem

Czytaj **`INSTRUKCJA-OPERATORA.md`**. Reszta to techniczne szczegóły dla modelu.

Skrót działania:
```
materiał .txt → okno A („zrób 25 pytań, temat ORT-03")
              → okno B (arkusz + materiał, BEZ batcha)
              → okno A („porównaj ze ślepą recenzją")
              → naprawa → SQL → Supabase → rejestr
```

---

## Stan na teraz

**451 pytań w 10 tematach.** Brakuje dwóch:

- **ORT-03** — Badanie kliniczne pacjenta i badania pomocnicze (rozdz. 4)
- **ORT-08** — Różne metody leczenia (rozdz. 9)

**Zaległość:** ORT-09 (`ort09-batch01-full39.sql`) ma gotowy SQL, ale nie jest
wgrany na platformę — pokazuje „Brak pytań". Podobnie warto zweryfikować status
ORT-11 i ORT-12.

**Do ustalenia:** kto przejmuje walidację merytoryczną po Kasi Drobny.
