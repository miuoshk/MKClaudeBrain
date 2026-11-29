# START NA MACU — od zera do pierwszej tury

Instrukcja zakłada, że nie masz nic poza Makiem. Wszystko zweryfikowane
wobec oficjalnej dokumentacji Anthropic (stan: sierpień 2026).

---

## 1. Trzy narzędzia, trzy różne role

To najważniejsza rzecz do zrozumienia — bo od tego zależy, ile zapłacisz.

| Narzędzie | Do czego | Jak płacisz |
|---|---|---|
| **`fabryka.py`** | produkcja seryjna: pisanie batchy, naprawy, recenzja | API, per token (~$0,48 / tura) |
| **Claude Code** | asysta przy plikach: lokalizatory, podział na tury, diagnoza | subskrypcja Pro/Max |
| **czat (claude.ai)** | myślenie o zmianach w fabryce, nowe reguły | subskrypcja |

**Bramki fabryki (audyt, weryfikacja cytatów, permutacja, SQL) nie używają
AI w ogóle** — to zwykłe skrypty Pythona, kosztują zero. Model potrzebny jest
tylko do napisania pytań i ślepego rozwiązania testu.

---

## 2. Instalacja — jedna komenda

Rozpakuj `FABRYKA-LDEK-PAKIET.zip`, otwórz Terminal (Cmd+Spacja → „Terminal"),
przejdź do katalogu i uruchom:

```bash
cd ~/Downloads/pkg          # albo gdzie rozpakowałeś
bash instaluj.sh
```

Skrypt sprawdzi macOS i Pythona, założy środowisko wirtualne, zainstaluje
`anthropic` i `pglast`, utworzy katalogi i przetestuje bramki. Powie też, czego
brakuje.

Jeśli zabraknie Pythona:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install python@3.12
```

---

## 3. Klucz API — i pułapka, o której trzeba wiedzieć

`fabryka.py` potrzebuje klucza z **Anthropic Console** (to osobne konto od
subskrypcji claude.ai):

1. https://console.anthropic.com → Settings → API keys → Create Key
2. Doładuj konto — **$5 starczy na kilka rozdziałów** (tura ≈ $0,48)
3. Zapisz klucz **w pliku projektu**, nie w `~/.zshrc`:

```bash
echo 'export ANTHROPIC_API_KEY="sk-ant-..."' > .env-fabryka
chmod 600 .env-fabryka
```

> ⚠️ **Dlaczego nie w `~/.zshrc`:** gdy zmienna `ANTHROPIC_API_KEY` jest
> ustawiona globalnie, Claude Code przy starcie zapyta o zatwierdzenie tego
> klucza **zamiast** użyć Twojej subskrypcji Pro/Max — i zaczniesz płacić za
> asystę per token. Trzymając klucz w `.env-fabryka` i ładując go tylko przed
> `fabryka.py pisz`, masz jedno i drugie osobno.

Przed każdą sesją:
```bash
cd ~/Downloads/pkg
source .venv/bin/activate
source .env-fabryka          # tylko gdy będziesz wołać API
```

---

## 4. Claude Code — asysta przy plikach

Potrzebny do rzeczy, których skrypt nie zrobi: wstawianie lokalizatorów
w świeży materiał z OCR, podział rozdziału na tury, diagnoza błędów.

**Wymagania:** macOS 13.0+, 4 GB RAM, płatny plan (Pro $20/mies., Max, Team,
Enterprise) albo konto Console.

```bash
curl -fsSL https://claude.ai/install.sh | bash
# albo, jeśli używasz Homebrew:
brew install --cask claude-code

claude --version    # sprawdzenie
```

Pierwsze uruchomienie z katalogu projektu otworzy przeglądarkę do logowania:

```bash
cd ~/Downloads/pkg
claude
```

W pakiecie jest plik **`CLAUDE.md`** — Claude Code czyta go automatycznie
przy starcie, więc od pierwszej wiadomości zna reguły fabryki, układ katalogów
i wie, czego ma nie robić. Nie musisz mu tego tłumaczyć za każdym razem.

Jeśli wolisz interfejs graficzny zamiast terminala — jest aplikacja desktopowa
z zakładką Code, ta sama funkcjonalność:
https://claude.ai/download

---

## 5. Pierwsza tura, krok po kroku

### Krok 1 — materiał (Claude Code)

Wrzuć plik z podręcznika do `materialy/` jako `zac06.txt`, uruchom `claude`
i poproś:

> Wstaw lokalizatory do materialy/zac06.txt — numery `N.N. Tytuł` do nagłówków
> podrozdziałów i zamień listy śródtekstowe `1.` na `1)`. Nie zmieniaj ani
> jednego słowa oryginału. Potem policz słowa w sekcjach i zaproponuj podział
> na tury po ~30 pytań (1 pytanie / 110 słów), tnąc po granicach tematycznych.

Claude Code zrobi to na plikach i sam sprawdzi `prep_source.py`. To zadanie na
kilka minut, w ramach subskrypcji.

### Krok 2 — produkcja (fabryka.py)

```bash
source .env-fabryka

python3 fabryka.py prep  materialy/zac06.txt      # za darmo
python3 fabryka.py plan  ZAC-06 --n 30           # za darmo
python3 fabryka.py pisz  ZAC-06 --zakres 1,120   # ~$0,25
python3 fabryka.py napraw ZAC-06                 # ~$0,15
python3 fabryka.py finish ZAC-06                 # za darmo
python3 fabryka.py recenzja ZAC-06 --zakres 1,120 # ~$0,08
python3 fabryka.py koszt                         # ile poszło
```

`--zakres 1,120` to numery linii materiału dla tej tury (z kroku 1).
Przy krótkim rozdziale pomiń.

### Krok 3 — decyzja (Ty)

Obejrzyj wynik recenzji. Zastrzeżenia typu „DWIE poprawne" albo pewność <5
oznaczają realny problem konstrukcyjny — wtedy poproś Claude Code o przegląd
konkretnych pytań. Gdy czysto:

```bash
python3 skills/ldek-fabryka/scripts/registry.py add wyniki/ZAC-06-final.txt \
  --registry rejestr/rejestr-zachowawcza.json --temat ZAC-06
```

### Krok 4 — baza

Otwórz `wyniki/ZAC-06.sql`, wklej do Supabase SQL Editor, uruchom
**bez RLS** (Run without RLS).

> ⚠️ Jeśli poprawiasz batch **już wgrany** do bazy — nie używaj tego SQL-a.
> `to_sql.py` nadaje nowe ID i stworzy duplikaty zamiast aktualizacji.
> Do poprawek: `narzedzia/make_update_sql.py`.

---

## 6. Kiedy używać czego

**Claude Code** — gdy praca dotyczy plików na dysku:
- lokalizatory w nowym materiale
- podział na tury
- „dlaczego audyt krzyczy na to pytanie"
- zmiana reguły w `audit_batch.py`

**fabryka.py** — gdy chcesz wyprodukować batch. Zawsze.

**Czat na claude.ai** — gdy myślisz o zmianie w samej fabryce, projektujesz
nowy typ pytania albo analizujesz, dlaczego coś systematycznie nie działa.
Tu warto mieć pełen kontekst rozmowy; przy produkcji to tylko koszt.

---

## 7. Kontrola wydatków

Każde wywołanie API loguje się do `robocze/koszty.jsonl` z liczbą tokenów
i przeliczeniem na dolary.

```bash
python3 fabryka.py koszt
```

Pokaże rozbicie na etapy. **Jeśli „napraw" kosztuje więcej niż „pisz"**,
to znaczy że batche wychodzą wadliwe — taniej poprawić `SKILL.md` niż płacić
za kolejne rundy napraw.

Limity możesz też ustawić po stronie konta:
https://console.anthropic.com → Settings → Limits

---

## 8. Najczęstsze problemy

**`command not found: python3`**
→ `brew install python@3.12`

**`ModuleNotFoundError: No module named 'anthropic'`**
→ zapomniałeś `source .venv/bin/activate`

**`Could not resolve authentication method`**
→ zapomniałeś `source .env-fabryka`

**Claude Code pyta o klucz API zamiast zalogować przez przeglądarkę**
→ masz `ANTHROPIC_API_KEY` w globalnym środowisku. Usuń z `~/.zshrc`,
otwórz nowy terminal, trzymaj klucz tylko w `.env-fabryka`.

**`prep_source.py` mówi „Brak lokalizatorów"**
→ nagłówki muszą mieć format `4.1. Tytuł` — **kropka po numerze obowiązkowa**.

**`verify_source.py` odrzuca cytat**
→ cytat musi być dosłowny, bez „...", z artefaktami OCR włącznie.

**Audyt zgłasza „klucz jest najdłuższą opcją"**
→ skróć klucz usuwając słowa poboczne albo wydłuż jeden dystraktor.
Nigdy nie okrajaj nazw jednostek chorobowych.

---

## 9. Ściąga — sesja od początku

```bash
cd ~/Downloads/pkg
source .venv/bin/activate
source .env-fabryka

python3 fabryka.py plan   ZAC-06 --n 30
python3 fabryka.py pisz   ZAC-06 --zakres 1,120
python3 fabryka.py napraw ZAC-06
python3 fabryka.py finish ZAC-06
python3 fabryka.py recenzja ZAC-06 --zakres 1,120
python3 fabryka.py koszt
```
