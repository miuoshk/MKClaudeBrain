# FABRYKA PYTAŃ LDEK/LDEW — pakiet przekazania

Kompletny pakiet do przejęcia produkcji pytań egzaminacyjnych.
Stan na: sierpień 2026.

---

## Start w 60 sekund

**Jesteś modelem AI przejmującym produkcję?**
→ Przeczytaj `dokumentacja/MANUAL-DLA-BOTA.md` **w całości, przed pierwszym
pytaniem które napiszesz.** Potem `dokumentacja/HANDOVER-ZACHOWAWCZA.md`.

**Jesteś człowiekiem zarządzającym?**
→ `dokumentacja/MANUAL-OPERATORA.md`, potem `dokumentacja/HANDOVER-OGOLNY.md`.

**Chcesz zrozumieć jak to działa pod spodem?**
→ `dokumentacja/FLOW-FABRYKI.md`

---

## Zawartość

```
skills/
  ldek-fabryka/          produkcja pytań
    SKILL.md               ← główna instrukcja skilla (686 linii)
    scripts/               9 skryptów: plan, zest, audyt, weryfikacja,
                           pokrycie, rejestr, permutacja, ślepa recenzja, prep
    references/            styl-cem.md, dystraktory.md, audyt.md
  ldek-eksport/          wyjście do Supabase
    SKILL.md
    scripts/               validate.py, to_sql.py, batch_parser.py
    references/schemat.md

dokumentacja/
  MANUAL-DLA-BOTA.md       instrukcja operacyjna dla modelu
  MANUAL-OPERATORA.md      instrukcja dla człowieka
  FLOW-FABRYKI.md          architektura, mechanika, historia bugów
  HANDOVER-OGOLNY.md       kontekst projektu, stan całości
  HANDOVER-ZACHOWAWCZA.md  stan tematu zachowawcza

batche/       8 gotowych batchy (.txt), SQL-e, odpowiedzi ślepych recenzji,
              4 pliki NAPRAWA-*.sql do aktualizacji bazy
materialy/    4 materiały źródłowe Z LOKALIZATORAMI (gotowe do użycia)
rejestr/      rejestr-zachowawcza.json — 131 pozycji
narzedzia/    skan_meta_odwolan.py (audyt bazy Supabase)
              make_update_sql.py (UPDATE zamiast INSERT)
              fix_meta.py (historyczne, patrz ostrzeżenie niżej)
```

---

## Trzy rzeczy, które musisz wiedzieć zanim zaczniesz

### 1. Reguła zero
**Pytanie, opcje i wyjaśnienie nigdy nie odwołują się do materiału źródłowego.**
Student nie widział podręcznika. „Zgodnie z materiałem…", „materiał wymienia…"
to odesłanie donikąd. Ten błąd kosztował 67 pytań w produkcji.
Pełna lista zakazanych fraz: `MANUAL-DLA-BOTA.md` sekcja 2.

### 2. Kolejność kroków jest wiążąca
Plan i kombinacje T-ZEST losowane są **przed** pisaniem i nie podlegają
negocjacji. Ślepa recenzja **przed** wpisem do rejestru.
Pełny pipeline: `MANUAL-DLA-BOTA.md` sekcja 4.

### 3. `to_sql.py` nie aktualizuje, tylko dubluje
Ponowne wgranie tego samego pliku po poprawkach tworzy duplikaty z nowymi ID.
Do poprawek: `narzedzia/make_update_sql.py`.
Szczegóły: `MANUAL-OPERATORA.md` sekcja 5.

---

## ⚠️ Dwie otwarte sprawy

1. **Tura 3 ZAC-04** (32 pytania o kompozytach) przeszła audyt, ale **nie
   przeszła ślepej recenzji** i nie jest w rejestrze. Do domknięcia.

2. **ZAC-01/02/03 w bazie mają starą treść** (sprzed naprawy odwołań do
   materiału). Pliki `batche/NAPRAWA-*.sql` to naprawiają — ale przeczytaj
   `MANUAL-OPERATORA.md` sekcja 5 przed uruchomieniem.

---

## Ostrzeżenie o `narzedzia/fix_meta.py`

Ten skrypt użyto historycznie do masowej naprawy odwołań do materiału.
**Zepsuł polszczyznę w ~40 zdaniach** („Znane są wprost, że…", osierocone
przecinki, urwane zdania) i wymagał ręcznej naprawy zdanie po zdaniu.

Zostawiony w pakiecie jako **dokumentacja błędu**, nie jako narzędzie do użycia.
Zasada: **regex służy do wykrywania, nie do naprawiania języka naturalnego.**

---

## Wymagania techniczne

```bash
python3 -m pip install pglast          # walidacja składni SQL
python3 -m pip install supabase        # tylko dla skan_meta_odwolan.py
```

Skrypty fabryki nie mają zależności zewnętrznych poza biblioteką standardową.
