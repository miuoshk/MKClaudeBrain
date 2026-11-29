# Handover — fabryka pytań LDEW · ortodoncja

Dokument do wrzucenia w nowe okno czatu. Odtwarza stan produkcji i konwencje
projektu. **Metody nie zawiera** — ta siedzi w skillach i ładuje się sama.

---

## 1. Co załączyć w nowym oknie

| Plik | Rola | Kiedy |
|---|---|---|
| `ldek-fabryka.skill` | generowanie pytań, bramki jakości | **zainstalować raz** w Settings → Skills |
| `ldek-eksport.skill` | audyt techniczny, SQL do Supabase | **zainstalować raz** |
| `rejestr-ortodoncja.json` | kontrola duplikatów między batchami | **przy każdym batchu** |
| ten handover | stan produkcji i konwencje | **przy każdym batchu** |
| materiał `.txt` | źródło pytań | przy każdym batchu |

Skille ładują się automatycznie na podstawie treści prośby — nic się nie klika.
Wymagają włączonego **code execution** (Settings), bo cała fabryka stoi na
skryptach Pythona.

Instrukcję dla operatora (`INSTRUKCJA-OPERATORA.md`) najlepiej trzymać
w Projekcie — ładuje się wtedy do każdego czatu bez załączania.

---

## 2. Stan produkcji

| Temat | Nazwa | Pytań | Status |
|---|---|---:|---|
| `ORT-01` | Rozwój i wzrost twarzy | 30 | po ślepej recenzji, do walidacji Kasi |
| `ORT-02` | Etiologia wad zgryzu | 25 | po ślepej recenzji, do walidacji Kasi |
| `ORT-03` | Badanie kliniczne pacjenta | — | **nie zaczęte** |
| `ORT-04` | Klasyfikacja stosunków | 13 | po ślepej recenzji, do walidacji Kasi |
| `ORT-05` | Diagnostyka wad zgryzu | 47 | po ślepej recenzji, do walidacji Kasi |
| `ORT-06` … `ORT-12` | — | — | **nie zaczęte** |

Rejestr zawiera **140** odcisków pytań. Osobno istnieje batch 15 pytań
o powikłaniach leczenia (rozdział 10 → `ORT-09`), zbudowany w starym schemacie
`knnp` — wymaga ponownego eksportu z `--schema ldew` przed wgraniem.

Mapowanie: tematy `ORT-01`…`ORT-12` odpowiadają rozdziałom **2–13**
podręcznika, bez rysu historycznego. Rozdział 5 → `ORT-04`, rozdział 6 →
`ORT-05`, rozdział 10 → `ORT-09`.

---

## 3. Konwencje LDEW

Schemat różni się od domyślnego — eksport wymaga jawnego przełącznika:

```bash
python3 scripts/to_sql.py batch.txt \
  --topic-id ORT-06 --id-prefix ort \
  --schema ldew --batch-label "e_ort_2026/1" \
  --output ort06-batch01.sql
```

Co daje `--schema ldew`:

| Element | Wartość |
|---|---|
| tabela | `public.questions` |
| kolumna treści | **`text`** (nie `question_text`) |
| `options` | **tablica** `[{"id":"a","text":"…"}]`, nie obiekt |
| `id` pytania | `ort-06-001` — małe litery, numer tematu w środku |
| `topic_id` | `ORT-06` — wielkie litery |
| `batch_label` | np. `e_ort_2026/1` |
| licznik | `UPDATE public.topics … question_count` |

Zachowane z konwencji projektu: self-numbering ID przez CTE (sztywne offsety
kolidują z nieaktywnymi pytaniami), `ON CONFLICT (id) DO UPDATE` bez ruszania
`is_active`, dollar-quoting z automatycznym doborem tagu, zero
`DELETE`/`DROP`/`TRUNCATE`.

Wgranie: Supabase → SQL Editor → **„Run without RLS"**.

---

## 4. Przepływ jednego batcha

```
materiał .txt   →   „Zrób 25 pytań. Temat: ORT-06”
                    (plan → dystraktory → proza → bramki)
                          ↓
              batch .txt  +  arkusz ślepej recenzji
                          ↓
   OSOBNE OKNO: arkusz + materiał, BEZ pliku batcha
                          ↓
              tabelka odpowiedzi  →  „Porównaj ze ślepą recenzją”
                          ↓
              naprawa rozbieżności  →  „zrób SQL”
                          ↓
              walidacja merytoryczna (Kasia)  →  Supabase
```

Krok w osobnym oknie jest **obowiązkowy**. Bramki maszynowe sprawdzają budowę
pytania, nie prawdziwość klucza — w tej sesji ślepa recenzja wyłapała sześć
błędnych kluczy, których żadna bramka nie widziała.

Do okna recenzji idzie **wyłącznie arkusz**. Plik batcha zawiera klucze
i wyjaśnienia; model, który je widzi, potwierdza zamiast weryfikować.

---

## 5. Ile pytań z materiału

Nie szacuj na oko — to jedyny błąd tej sesji, który kosztował całą dogrywkę.
Przy ORT-05 oceniłem „25 bez wypełniaczy", a `coverage.py` pokazał, że 17 pytań
przypadło na wady zgryzu, 5 na nieprawidłowości zębowe i 0 na wstęp. Materiał
uniósł 47.

Punkt wyjścia: **~1 pytanie na 110 słów** materiału, potem weryfikacja
`coverage.py` i ewentualna dobitka. Wartości z tej sesji:

```
ORT-04:    869 słów →  13 pytań
ORT-02:  4 500 słów →  25 pytań
ORT-05:  5 116 słów →  47 pytań   (25 + dobitka 18 + domknięcie 4)
```

---

## 6. Interpretacja ślepej recenzji

| Wynik | Znaczenie |
|---|---|
| rozbieżność bez uwagi | prawdopodobnie **błąd klucza** — sprawdź w materiale |
| `DWIE` | dwie obronne odpowiedzi — pytanie do przerobienia |
| `BRAK` | prawidłowego zestawu nie ma wśród opcji — zwykle zła maska T-ZEST |
| `NIEJASNE` | trzon nie zawiera danych do decyzji |
| `SPRZECZNE` | klucz kłóci się z materiałem |
| trafienie przy pewności 1–2 | mógł zgadnąć |

**Zgodność 100% nie jest dobrym wynikiem.** Przy ORT-05 wyszło 47/47 przy
pewności 5/5 niemal wszędzie — to sygnał, że pytania są rozstrzygalne przez
odnalezienie zdania w tekście, a nie przez decyzję. Przy trudnym materiale
celuj w 85–90% i kilka uzasadnionych zastrzeżeń.

Jeśli chcesz podnieść trudność: **więcej winietek klinicznych** kosztem pytań
definicyjnych. W ORT-05 winietek było 8/47 (17%) — przy dwudziestu wynik
recenzji byłby niższy i bardziej informatywny.

---

## 7. Czego pilnować

Rzeczy, które w tej sesji poszły źle mimo działających bramek:

- **Zestaw z `zest_builder.py` jest wiążący razem z kluczem.** Trzy razy
  napisałem kombinacje ręcznie „bo treść lepiej się układa" — za każdym razem
  skończyło się rozjazdem sąsiedztwa albo opisów mutacji.
- **Cytat kopiuj dosłownie z pliku.** Pisany z pamięci brzmi wiarygodnie
  i bywa zmyślony; w jednym batchu trzy takie przeszły do audytu.
- **Wiersz `fałsz:` nie znosi obowiązku sprawdzenia.** Jeśli piszesz „pozycja
  jest prawdziwa, ale nie należy do zestawu" — maska jest zła, nie uzasadnienie.
- Batch o powikłaniach (`ORT-09`) **nie przeszedł prawdziwej ślepej recenzji** —
  odpowiedzi solvera były wtedy symulowane na potrzeby demonstracji. Przed
  wgraniem przepuść go przez okno B.

---

## 8. Prompt startowy

```
Kontynuujemy produkcję pytań do Kurs na LDEW, przedmiot ldew-ortodoncja.
Załączam handover, rejestr i materiał źródłowy.

Zrób [N] pytań z tego materiału. Temat: ORT-[NN].

Sprawdź najpierw materiał (prep_source) i pokrycie po batchu (coverage).
Eksport: --schema ldew --batch-label "e_ort_2026/1".
```

Po batchu poproś o arkusz ślepej recenzji i przenieś go do osobnego okna razem
z materiałem.
