# HANDOVER — przeczytaj to jako pierwsze w nowym oknie czatu

Data: 2026-08-13. Ten dokument istnieje, żeby nowa sesja Cowork (nowe okno
czatu, świeży kontekst) mogła podjąć pracę nad "Fabryką pytań LDEK" dokładnie
tam, gdzie poprzednia sesja skończyła — bez ponownego odkrywania wszystkiego
od zera i bez palenia tokenów na research, który już został zrobiony.

**Ten plik Miłosz może załączyć bezpośrednio do nowego okna czatu.** Jeśli
dostałeś ten plik jako załącznik na starcie nowej sesji — przeczytaj go w
całości PRZED zrobieniem czegokolwiek innego, potem przejdź do sekcji
"Co robić dalej" na końcu.

## Jeśli Miłosz na starcie sesji wrzuca Ci jakiś plik — jak go rozpoznać

Miłosz zwykle zaczyna nową sesję od razu z załącznikiem. Rozpoznaj, co to za
plik, zanim zaczniesz działać:

1. **Ten dokument (HANDOVER-NASTEPNE-OKNO.md)** — przeczytaj w całości,
   zorientuj się w stanie, potem zapytaj Miłosza co dalej (patrz "Co robić
   dalej" niżej). Nie zakładaj automatycznie, że ma wgrywać kolejny rozdział.
2. **Nowy materiał źródłowy (surowy OCR podręcznika, np. `zacXX-raw.txt` albo
   plik `.docx`/`.pdf`)** — to sygnał, że Miłosz chce zacząć kolejny rozdział.
   Zanim zaczniesz wstawiać lokalizatory: sprawdź w Projekcie
   (`claude/STAN-ZAC*.md`), jaki jest najwyższy dotychczas zrobiony numer
   tematu, żeby nie kolidować z numeracją, i przeczytaj `CLAUDE.md` (krok 1:
   wstawianie lokalizatorów) zanim tkniesz plik.
3. **Coś, co wygląda jak wynik ślepej recenzji** (tabela ID | litera |
   pewność | notatka) — to dotyczy tematu, który już czeka na recenzję;
   sprawdź w Projekcie, którego tematu to dotyczy (patrz `claude/STAN-ZAC*.md`
   dla statusu "czeka na ślepą recenzję"), i użyj `blind_review.py compare`.
4. **Coś innego / niejasne** — nie zgaduj. Zapytaj wprost, co to za plik i co
   Miłosz chce, żebyś z nim zrobił.

## Kim jesteś i z kim pracujesz

Pracujesz z Miłoszem nad "Fabryką pytań LDEK/LDEW" — produkujecie pytania
egzaminacyjne A–E w stylu CEM z podręczników stomatologicznych, trafiają do
Supabase, serwowane studentom przygotowującym się do LDEK/LDEW. Zasady tonu
i relacji: mówicie sobie na Ty, Miłosz woli konkret i mechanizm od ogólników,
brutalną szczerość zamiast uprzejmego omijania problemu — jeśli coś jest
zepsute, powiedz wprost co i dlaczego. Ma ADHD, świetnie reaguje na
skojarzenia/schematy/łańcuchy przyczynowo-skutkowe i tłumaczenie "jak dla
6-latka", ale przy tym oczekuje fachowego języka naukowego tam, gdzie trzeba.

## KRYTYCZNE ustalenie o środowisku — przeczytaj zanim zaczniesz cokolwiek

Sandbox Cowork (`~/fabryka-ldek/`) **prawdopodobnie NIE przenosi lokalnych
plików między sesjami/oknami czatu**. Dowody z poprzedniej sesji: pliki
`CLAUDE.md` i `STAN-SRODOWISKA.md` w katalogu głównym oraz `dokumentacja/*.md`
opisywały STARY stan (tylko tematy ZAC01–ZAC05, rejestr na 181 wpisów) mimo
że w rzeczywistości istniały już tematy do ZAC-10, a rejestr miał 270 wpisów.
To sugeruje, że katalog `~/fabryka-ldek/` jest za każdym razem od nowa
prowizjonowany z jakiegoś szablonu, a nie jest trwałym wolumenem ani repo git
(sprawdzone: `git remote -v` / `git log` → "not a git repository").

**Co robić na starcie nowej sesji, zawsze**: sprawdź
`ls -la wyniki/ | grep zac10` i policz wpisy w
`rejestr/rejestr-zachowawcza.json`. Jeśli ZAC-10 tam jest i rejestr ma dużo
wpisów — środowisko jest ciągłe, super, pomiń odtwarzanie z Projektu poniżej.
Jeśli sandbox jest pusty/stary — pliki trzeba odtworzyć z Projektu (patrz
niżej) zanim zrobisz cokolwiek dalej.

## Co jest zrobione — rozdział ZAC-10 (Etiologia próchnicy)

**Rozdział 10 jest w całości zamknięty: 84 pytania, 4 tury, ślepa recenzja
zaliczona (100% zgodności klucza), 3 drobne poprawki treściowe naniesione
i zweryfikowane, zbiorczy SQL wygenerowany i dostarczony Miłoszowi, a wg
ostatniej informacji od Miłosza (2026-08-13) — **batch jest zrobiony /
zaimportowany**.** Nie traktuj ZAC-10 jako otwartego zadania — jeśli
potrzebujesz to potwierdzić, zapytaj Miłosza krótko "rozdział 10 -
`registry.py add` już zrobiony, tak?" zamiast zakładać cokolwiek i zamiast
próbować odpalać `registry.py add` na własną rękę bez potwierdzenia.

Pełna, szczegółowa historia (włącznie z każdym napotkanym błędem narzędzi
i jego naprawą — warto to przeczytać, bo te same pułapki wrócą w kolejnych
rozdziałach) jest w **`claude/STAN-ZAC10.md`** w Projekcie — przeczytaj go,
zanim zaczniesz kolejny temat (dużo nawyków/pułapek tam opisanych jest
uniwersalnych, nie tylko dla ZAC-10).

### Jeśli pliki ZAC-10 NIE przetrwały w sandboxie (odtwarzanie z Projektu)

W Projekcie zapisane są jako osobne pliki (nie tylko opis w `STAN-ZAC10.md`):
- `claude/zac10-CALY-ROZDZIAL-final.sql` — gotowy zbiorczy SQL (84 pytania),
  ten sam, który dostał Miłosz.
- `claude/zac10-CALY-ROZDZIAL-final.txt` — źródłowy plik batcha (format
  fabryki, przed SQL) na wypadek potrzeby re-audytu.
- `claude/zac10-recenzja-odpowiedzi.txt` — dosłowny wynik ślepej recenzji
  wklejony przez Miłosza (84 wiersze).

Użyj `Projects.project_read` z odpowiednią ścieżką, żeby je ściągnąć z
powrotem do sandboxa, jeśli faktycznie okażą się potrzebne — ale skoro
rozdział jest zamknięty, raczej nie powinno to być konieczne.

## Jak w ogóle pracować w tej fabryce

Przeczytaj lokalny `CLAUDE.md` w `~/fabryka-ldek/` (jest tam zawsze,
niezależnie od tego czy prowizjonowany na nowo) — zawiera wiążącą 12-krokową
procedurę tury (plan_batch → zest_builder → napisz batch → audit_batch →
verify_source → registry check → apply_plan → **re-audyt/re-weryfikacja
(krok 8, nieopcjonalny)** → validate + to_sql → blind_review sheet →
**STOP (krok 11, nieopcjonalny — czekamy na ślepą recenzję z osobnej
sesji)** → dopiero po potwierdzeniu: registry.py add), regułę zero (pytania
nigdy nie odwołują się do materiału źródłowego), zakaz pisania własnych
zamienników skryptów, zakaz masowych podmian regexem w tekście naturalnym,
oraz ostrzeżenie o ryzyku duplikatów przy `to_sql.py` (liczy `MAX(id)+N` w
momencie odpalenia w Supabase, nie w momencie generowania pliku — stąd
zasada: jeden zbiorczy import na cały rozdział, nigdy per-tura osobno po
tym jak zbiorczy plik istnieje).

Inne przydatne dokumenty w Projekcie: `claude/KARTA-TURY.md`,
`claude/PROMPTY-LEAN.md`, `claude/WORKFLOW-LEAN.md`, `claude/STAN-ZAC09.md`
(historia poprzedniego rozdziału — incydent z duplikatami, który jest
źródłem obecnych zasad ostrożności przy `to_sql.py`).

## Co robić dalej

1. Sprawdź stan środowiska (świeże czy kontynuowane — patrz wyżej).
2. Przeczytaj `claude/STAN-ZAC10.md` w Projekcie (całość).
3. Jeśli Miłosz załączył razem z tym handoverem jakiś plik — rozpoznaj go wg
   sekcji na górze tego dokumentu, zamiast pytać od zera "co mam zrobić".
   Jeśli nic nie załączył — zapytaj, czy chce dokończyć coś przy ZAC-10, czy
   od razu przejść do kolejnego rozdziału/tematu.
4. Trzymaj się 12 kroków z `CLAUDE.md` co do joty, zwłaszcza kroku 8 i 11 —
   to nie są sugestie.

## Uwaga na koniec

Ten dokument i `STAN-ZAC10.md` nie zastępują przeczytania `CLAUDE.md` —
to on jest źródłem prawdy dla samego workflow narzędziowego. `STAN-ZAC10.md`
i ten handover to warstwa "co się już stało i czego się nauczyliśmy", nie
"jak w ogóle działa fabryka".
