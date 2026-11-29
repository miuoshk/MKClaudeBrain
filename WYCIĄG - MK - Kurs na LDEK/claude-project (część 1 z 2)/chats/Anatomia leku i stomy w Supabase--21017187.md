# Anatomia leku i stomy w Supabase

## Human

W międzyczasie - przeaudytuj mi proszę jak wygląda anatomia zarówno dla leku, jak i dla stomy obecnie w supabase

## Assistant

Sprawdzam, jak wygląda anatomia w bazie dla obu kursów.

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wspólna treść „anatomia” z dwiema powłokami (stoma/lek). Sprawdzam tematy, ścieżki (tracks) i pytania.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie 1451 aktywnych pytań ma `tracks = NULL`, czyli obie powłoki widzą identyczny bank. Sprawdzam resztę: duplikaty, źródła, notatki, fiszki, użycie przez studentów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Audyt anatomii w Supabase („Kurs na LDEK”) gotowy. Najkrócej: anatomia dla LEK i dla stomy to dziś jeden i ten sam bank pytań i nic poza nim nie ma.

## 1. Jak to jest zbudowane

- Treść jest w jednym miejscu, w przedmiocie `anatomia`: **17 tematów, 1568 pytań, z czego 1451 aktywnych**.
- `lek-anatomia` i `stoma-anatomia` to tylko „powłoki” paywalla, czyli bramki, przez które student wchodzi do tej treści. Same nie mają ani jednego tematu ani pytania.
- 17 listopada przebudowałeś tematy (z 12 na 17). Kopia sprzed zmian leży w `anatomia_reorg_backup_20261117`. Liczby się zgadzają: 1568 pytań przed i po.

## 2. 🔴 Najważniejsze: stoma i LEK widzą dokładnie to samo

Pole `tracks` (decyduje, które pytanie trafia do której ścieżki) jest puste u **100% pytań i 100% tematów**. Każdy student, z obu ścieżek, dostaje cały bank. Tak wyglądają źródła pytań:

| Źródło | Pytań | Udział |
|---|---|---|
| Egzaminy i zaliczenia oznaczone **LEK** (ANATLEK) | 675 | 47% |
| **„UMS Zabrze”** (bez informacji, czy LEK czy stoma) | 590 | 41% |
| Egzaminy i zaliczenia oznaczone **STOMA** (ANATSTO) | 186 | 13% |

Co z tego wynika:
- Student stomy w sesji inteligentnej trafia średnio w 13% na pytania ze swojego egzaminu. Reszta to w większości pula lekarska.
- Nie da się zrobić trybu „tylko egzaminy stomy”.
- W biochemii ten sam mechanizm działa (2285 pytań tylko dla LEK, 278 tylko dla stomy). W anatomii po prostu nikt go nie wypełnił.
- Najpierw trzeba ustalić, czym są te 590 pytań „UMS Zabrze”. Bez tego nie da się sensownie przypisać ścieżek.

## 3. 🟠 Poza pytaniami anatomia nie ma nic

| | Anatomia | Biochemia | Farmakologia |
|---|---|---|---|
| Notatki (podręcznik) | **0** | 18 | 37 |
| Fiszki | **0** | 1178 | 2835 |
| Ryciny | **0** | 154 | 0 |
| Darmowy podgląd przed zakupem | **brak** (żadna z dwóch powłok) | | |
| Pojęcia (concepts) | 782 | 1145 | 2515 |

Plus jest taki, że każde z 1451 pytań jest podpięte pod przynajmniej jedno pojęcie, więc model wiedzy jest kompletny.

## 4. 🟠 Jakość treści

- **Wyjaśnienia:** każde pytanie ma wyjaśnienie oznaczone jako sprawdzone. Ale wersja w nowym formacie bloków jest u wszystkich 1451 w stanie `draft`.
- **`learning_outcome`** (cel nauczania pytania): pusty w 100%.
- **`theme_label`** (etykieta działu): pusta w 100%. Przebudowa z 17.11 wyczyściła te etykiety. Wcześniej 815 pytań miało dział, a 498 etykietę roku. Jeśli to było celowe, OK. Jeśli nie, wszystko jest w kopii zapasowej.
- **Duplikaty:** 40 grup pytań z identyczną treścią i tą samą poprawną odpowiedzią, czyli 47 zbędnych wierszy.
  - 3 grupy pochodzą z tego samego egzaminu. To prawie na pewno błąd importu: `ana-trz-319`/`332` (tętnica wieńcowa lewa), `ana-trz-344`/`355` (przełyk), `ana-trz-343`/`347` (żyła nadnerczowa prawa).
  - Pozostałe to powtórki tego samego pytania na różnych egzaminach. Zgodnie z zasadą z opisu tabeli `question_occurrences` (jedno pytanie, wiele wystąpień) powinny być tam jako wystąpienia. Dla anatomii ta tabela jest pusta. Przez to nie działa licznik „ile razy padło” ani tryb „tylko kolosy”.
  - Około 35 kolejnych grup ma ten sam początek pytania, ale inne odpowiedzi. To normalne warianty, nie ruszałbym ich.
- **Błędy formalne:** 2 pytania mają 4 zamiast 5 opcji: `ana-zal-075` (moczowód) i `ana-obw-054` (splot trzewny).
- **117 nieaktywnych pytań** nie ma zapisanego powodu wyłączenia (`duplicate_of` jest puste). Za pół roku nikt nie będzie wiedział, dlaczego zostały wyłączone.
- ✅ Bez zarzutu: liczniki pytań w tematach zgadzają się z liczbą aktywnych, każde pytanie ma poprawną odpowiedź, wszystkie mają policzone hashe.

## 5. 🟡 Użycie i drobne wycieki

- Sesje nauki od maja:
  - `lek-anatomia`: 38 006 sesji, 314 osób
  - `stoma-anatomia`: 16 052 sesje, 129 osób
  - W ostatnich 30 dniach ruch jest prawie zerowy (4 osoby i 1 osoba). Pewnie sezon, egzaminy są latem.
- **683 sesje od 132 osób zapisały się bezpośrednio na `anatomia`**, czyli z pominięciem powłoki. Ostatnia była 22.11. Warto sprawdzić w kodzie, skąd to się bierze: albo to wejście z panelu admina, albo dziura w paywallu, albo źle przypisane statystyki.
- `stoma-narzad-zucia` to osobny przedmiot: 7 tematów, ale pytania (111) ma tylko pierwszy, NZ-01. Pozostałe 6 tematów jest pustych i częściowo pokrywa się z ANA-MIE (twarz, staw skroniowo-żuchwowy) i ANA-JAM (jama ustna).

## Co bym zrobił, po kolei

- **Przypisać ścieżki pytaniom:** ANATLEK → `lekarski`, ANATSTO → `stomatologia`, a „UMS Zabrze” zależnie od tego, czym te egzaminy są. Do tego decyzja, czy stoma ma widzieć też pulę LEK jako uzupełnienie.
- **Posprzątać 3 duplikaty z tego samego egzaminu**, a powtórki między egzaminami przenieść do `question_occurrences`.
- **Dodać brakujące piąte opcje** w tych 2 pytaniach.
- **Zbadać 683 sesje** zapisane na `anatomia` z pominięciem powłoki.
- **Treści dodatkowe:** podgląd przed zakupem, potem notatki i fiszki. Bez nich anatomia jest najuboższym płatnym przedmiotem w ofercie.

Niczego w bazie nie zmieniałem, wszystko powyżej to tylko odczyt. Mogę zrobić pierwsze trzy punkty, ale najpierw potrzebuję od Ciebie jednej informacji: te 590 pytań z „Egzamin Anatomia, Termin I/II (UMS Zabrze)” to egzaminy lekarskie, stomatologiczne czy mieszane?

## Human

świetnie. na razie zrób wszystko oprócz ostatniego kroku -> ufo i podrecznik beda w osobnym kroku jak wszystko skomasujemy

## Assistant

Zaczynam. Najpierw sprawdzam, jak w bazie są rozwiązane duplikaty i wystąpienia w innych przedmiotach, żeby zrobić to tak samo.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude asked:** 590 pytań anatomii ma źródło „Egzamin Anatomia, Termin I/II (UMS Zabrze)” bez oznaczenia kierunku. Z jakich to egzaminów?
- Lekarski: Tag 'lekarski'
- Stomatologia: Tag 'stomatologia'
- Mieszane / nie wiem: Zostawiam bez tagu, widoczne dla obu kierunków

**Claude asked:** Czy po otagowaniu student stomy ma dalej widzieć pytania z egzaminów LEK (i odwrotnie)? Tag z jednym kierunkiem ukrywa pytanie przed drugim.
- Ścisły podział (Recommended): Stoma widzi tylko pytania stomy i nieotagowane, LEK tylko swoje i nieotagowane
- Stoma widzi też pulę LEK: Pytania LEK dostają oba tagi, a pytania stomy tylko 'stomatologia'
- Na razie nic nie tagować: Zostaje wspólny bank dla obu kierunków

_[Claude used TaskUpdate]_

Po sprawdzeniu każdy z tych czterech punktów okazał się niepotrzebny, więc w bazie nic nie zmieniłem. Część mojego audytu była po prostu błędna:

- **Duplikaty: nie ma czego scalać.** Wszystkie 40 grup to wersje tego samego pytania z innymi dystraktorami, także 3 pary z jednego egzaminu (np. `ana-trz-319` i `ana-trz-332`, tętnica wieńcowa lewa). Wyłączenie ich tylko zmniejszyłoby różnorodność. Liczba „47 zbędnych wierszy” w audycie była zawyżona, bo porównywałem tylko treść pytania i poprawną odpowiedź, a nie dystraktory. Z tego samego powodu nie ma czego przenosić do `question_occurrences`.
- **4 opcje zamiast 5: to nie błąd.** W bazie jest 900 aktywnych pytań z 4 opcjami, a te dwa wiernie odtwarzają oryginał egzaminu. Dopisanie piątej opcji byłoby zmyślaniem treści.
- **683 sesje na `anatomia`: to nie dziura w paywallu.** Wszystkie 132 osoby miały opłacony dostęp do 1. roku. Sesje inteligentne zapisują ID przedmiotu z treścią zamiast ID powłoki i dzieje się tak we wszystkich wspólnych przedmiotach (biochemia, histologia, farmakologia, przedmioty LDEW). Skutek: te sesje nie liczą się do statystyk `lek-anatomia` i `stoma-anatomia`. Naprawa jest w kodzie, w miejscu, które tworzy sesję inteligentną (dostęp sprawdzasz poprawnie, ale do zapisu idzie ID przedmiotu z treścią).
- **Ścieżki LEK/stoma:** zostaje jeden wspólny bank, tak jak zdecydowałeś.

Z audytu zostały otwarte rzeczy na późniejszy krok, kiedy będziesz wszystko łączył:
- wyjaśnienia w nowym formacie bloków (wszystkie 1451 jako `draft`),
- puste `learning_outcome` i `theme_label`,
- brak podglądu przed zakupem, notatek i fiszek,
- 6 pustych tematów w `stoma-narzad-zucia`.

## Human

to tak - dorobic musimy 5 opcje - 4 to za mało. ta 5 niech bedzie jak najblizej poprawnej. 

dedup mamy zrobiony, tak?

"dziure" ogarnij w kodzie

## Assistant

Robię wszystkie trzy rzeczy. Najpierw sprawdzam reguły pisania pytań i to, jak trigger składa wyjaśnienie z bloków, żeby piąta opcja miała kompletne wyjaśnienie.

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used Projects]_

_[Claude used mcp__claude-code-remote__add_repo]_

Dedup był zrobiony 5.11 (100 pytań wyłączonych). Klonuję repo, a w tym czasie sprawdzam, czy po przebudowie z 17.11 te pytania mają jeszcze zapisane, duplikatem czego są.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Druga ścieżka (około linii 480) wylicza przedmiot z tematu pierwszego pytania, a temat należy do przedmiotu z treścią, nie do powłoki. Sprawdzam to i trzecią ścieżkę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Jest gotowy `getTrackShellsForContentSubject`. Brakuje tylko wyboru powłoki zgodnej z kierunkiem użytkownika. Sprawdzam, jakie wartości `track` mają powłoki.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Plan poprawki: w obu ścieżkach, gdy przedmiot wyliczony z pytania jest repozytorium treści, podmieniam go na powłokę zgodną z kierunkiem użytkownika. Biorę wzór z istniejącego helpera.

_[Claude used Bash]_

_[Claude used Bash]_

Piszę helper z czystą funkcją wyboru powłoki i test do niej.

**Claude created `resolveSessionShellSubjectId.ts`**

```typescript
import type { SupabaseClient } from "@supabase/supabase-js";
import type { StudyTrack } from "@/features/access/lib/studyAccess";
import { getTrackShellsForContentSubject } from "@/features/shared/server/subjectScope";

type ShellRow = { id: string; track: string | null };

/**
 * Wybór powłoki dla sesji, której przedmiot wyliczono z tematu pytania.
 * Tematy wspólnych przedmiotów należą do repozytorium treści (np. `anatomia`),
 * a statystyki i plan liczą się po powłoce (`stoma-anatomia`, `lek-anatomia`).
 * Gdy repozytorium jest też własną powłoką (LDEW), zostaje bez zmian.
 */
export function pickShellForTrack(
  contentSubjectId: string,
  shells: readonly ShellRow[],
  viewerTrack: StudyTrack,
): string {
  if (shells.some((s) => s.id === contentSubjectId)) return contentSubjectId;
  return shells.find((s) => s.track === viewerTrack)?.id ?? contentSubjectId;
}

export async function resolveSessionShellSubjectId(
  supabase: SupabaseClient,
  subjectId: string | null | undefined,
  viewerTrack: StudyTrack,
): Promise<string | null | undefined> {
  if (!subjectId) return subjectId;
  const shellIds = getTrackShellsForContentSubject(subjectId);
  if (shellIds.includes(subjectId)) return subjectId;

  const { data, error } = await supabase
    .from("subjects")
    .select("id, track")
    .in("id", shellIds);
  if (error) {
    console.error("[resolveSessionShellSubjectId]", error.message);
    return subjectId;
  }
  return pickShellForTrack(subjectId, (data ?? []) as ShellRow[], viewerTrack);
}

```

**Claude created `resolveSessionShellSubjectId.spec.ts`**

```typescript
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickShellForTrack } from "./resolveSessionShellSubjectId";

const anatomiaShells = [
  { id: "stoma-anatomia", track: "stomatologia" },
  { id: "lek-anatomia", track: "lekarski" },
];

test("pickShellForTrack: repozytorium treści → powłoka kierunku użytkownika", () => {
  assert.equal(pickShellForTrack("anatomia", anatomiaShells, "stomatologia"), "stoma-anatomia");
  assert.equal(pickShellForTrack("anatomia", anatomiaShells, "lekarski"), "lek-anatomia");
});

test("pickShellForTrack: repozytorium będące własną powłoką (LDEW) zostaje", () => {
  const shells = [
    { id: "ldew-endodoncja", track: "stomatologia" },
    { id: "ldek-endodoncja", track: "stomatologia" },
  ];
  assert.equal(pickShellForTrack("ldew-endodoncja", shells, "stomatologia"), "ldew-endodoncja");
});

test("pickShellForTrack: brak powłoki dla kierunku → bez zmian", () => {
  assert.equal(pickShellForTrack("anatomia", [], "stomatologia"), "anatomia");
});

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz instaluję zależności, żeby puścić typecheck i testy. W tym czasie dopisuję piąte opcje w bazie.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Dedup z 5.11 jest zapisany w logu edycji, ale kolumna `duplicate_of` na tych wyłączonych pytaniach jest dziś pusta. Sprawdzam, ile wpisów da się z tego logu odtworzyć, i wgrywam piąte opcje.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie 100 pytań z dedupu jest nadal wyłączonych i każde ma w logu aktywny oryginał. Odtwarzam `duplicate_of` z logu, a potem puszczam typecheck i testy.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Typecheck przechodzi, testy przechodzą (367/367). Usuwam jeszcze ostrzeżenie lintera o imporcie z innego modułu w moim pliku.

_[Claude used Bash]_

Wszystko czyste. Wypycham poprawkę na osobną gałąź i otwieram PR, bez merge'a do produkcji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie trzy rzeczy zrobione.

**1. Piąta opcja.** Oba pytania mają teraz 5 odpowiedzi. Dopisane dystraktory są blisko poprawnej odpowiedzi, ale jednoznacznie fałszywe:
- `ana-zal-075` (moczowód): „na mięśniu lędźwiowym większym, do tyłu od naczyń gonadalnych i od naczyń biodrowych”. Wszystko się zgadza poza naczyniami biodrowymi, bo te moczowód krzyżuje od przodu. To jedyny wyjątek od reguły, że przy skrzyżowaniach moczowód leży głębiej.
- `ana-obw-054` (splot trzewny): „leży zaotrzewnowo wokół tętnicy krezkowej dolnej”. Położenie zaotrzewnowe się zgadza, tętnica nie, bo splot trzewny otacza pień trzewny (Th12–L1).
- Poprawna odpowiedź w żadnym z nich nie jest najdłuższa. Do obu dystraktorów dopisałem wyjaśnienie w blokach, a pełne wyjaśnienie złożyło się automatycznie. Zmiana jest w logu edycji pod nazwą `ana-5-opcja-2026-11-28`.

**2. Dedup: tak, był zrobiony 5.11, ale jedna rzecz się zgubiła.** Wtedy wyłączono 100 duplikatów (90 dokładnych i 10 bliskich). Wszystkie są nadal nieaktywne. Przy przebudowie tematów z 17.11 wyczyściło się jednak pole `duplicate_of`, czyli informacja, duplikatem którego pytania jest dane pytanie. Odtworzyłem ją dla wszystkich 100 z logu edycji, każde wskazuje na aktywny oryginał. Te 40 grup z mojego audytu to nie duplikaty, tylko wersje tego samego pytania z innymi dystraktorami, i dlatego zostały.

**3. „Dziura”: poprawka w PR #288, niezmergowana.** Dwie ścieżki startu sesji brały przedmiot z tematu pierwszego pytania, czyli z przedmiotu z treścią (`anatomia`), a nie z powłoki (`stoma-anatomia` / `lek-anatomia`):
- powtórka błędów bez wskazanego przedmiotu,
- sesja „mix” z planu dnia.

Teraz sesja zapisuje się na powłokę zgodną z kierunkiem użytkownika. Przedmioty LDEW, które same są swoją powłoką, zostają bez zmian. Typecheck przechodzi, testy przechodzą (367/367, w tym nowy test do tej poprawki), lint nie zgłasza nowych ostrzeżeń. To dotyczyło wszystkich wspólnych przedmiotów, nie tylko anatomii.

PR naprawia tylko nowe sesje. Około 5 tys. starych sesji (np. 683 w anatomii) dalej siedzi na przedmiotach z treścią. Mogę je przepiąć jednym UPDATE-em według kierunku z profilu, jeśli chcesz mieć poprawne statystyki wstecz.

## Human

ok, wyczysc to jak nalezy:)

## Assistant

Przepinam historyczne sesje na powłoki. Najpierw sprawdzam, które tabele trzymają przedmiot z treścią zamiast powłoki i skąd wiarygodnie wziąć kierunek każdego użytkownika.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Przepięte. Weryfikuję: czy coś zostało na przedmiotach z treścią i czy sumy w agregacie się zgadzają przed i po.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie 1089 sesji trafiły na powłoki. Weryfikację rozbijam na mniejsze zapytania, bo pierwsza była za ciężka.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wyczyszczone. Historyczne sesje siedzą już na właściwych powłokach i nic nie zginęło.

- **1089 sesji** z 7 wspólnych przedmiotów przepiętych na powłoki, np. anatomia: 354 sesje na `stoma-anatomia` i 329 na `lek-anatomia`. Na przedmiotach z treścią nie została żadna sesja.
- **610 zdarzeń nauki** z tych sesji (odpowiedzi, feedback, „pijawki”, czyli pytania, na których ktoś ciągle się myli) idzie razem ze swoją sesją.
- **1258 zdarzeń z podręcznika** zostało na przedmiocie z treścią celowo, bo notatki tam właśnie leżą i to jest poprawne.
- **Statystyki dzienne:** 478 wierszy z przedmiotów z treścią doliczyłem do istniejących wierszy powłok, a stare usunąłem. Suma przed i po jest identyczna: 4198 sesji i 94 920 odpowiedzi.

Kierunek ustalałem z wykupionego dostępu do danego roku, a z profilu tylko wtedy, gdy zakupu nie było. U 8 osób profil wskazywał inny kierunek niż zakup i wygrał zakup.

Kopia stanu sprzed zmian jest w tabeli `_shell_remap_backup_20261128`, więc w razie czego wszystko da się odwrócić.

Żeby nowe sesje nie zaczęły znowu lądować na przedmiotach z treścią, trzeba jeszcze zmergować PR #288. Na razie jest otwarty.

## Human

merguj

## Assistant

_[Claude used Bash]_

CI całe na zielono, konfliktów nie ma. Merguję.

_[Claude used Bash]_

_[Claude used Bash]_

PR #288 jest zmergowany do `main` (squash, commit `071207a`), a Vercel zgłasza wdrożenie jako zakończone. Od teraz powtórka błędów i sesja „mix” zapisują się na powłokę kierunku (`stoma-*` / `lek-*`), a nie na przedmiot z treścią.

Gałęzi `fix/session-shell-subject` nie udało mi się usunąć, bo nie mam z tej sesji uprawnień do kasowania gałęzi w repo. Możesz ją usunąć ręcznie przyciskiem „Delete branch” w PR.

## Human

daje uprawnienia. ogarnij to

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

Gałęzi `fix/session-shell-subject` nie usunę, nawet z Twoją zgodą. Blokada nie siedzi w Twoim GitHubie, tylko w zabezpieczeniach tej sesji: wszystkie połączenia z GitHubem idą przez pośrednika, który nie przepuszcza kasowania gałęzi. Spróbowałem dwiema drogami: przez API GitHuba (odmowa wprost, błąd 403) i przez `git push --delete` (połączenie zerwane, gałąź nadal jest). Tej blokady nie mogę obchodzić, więc dalej nie próbuję.

Usuniesz ją sam w dwie sekundy, na dwa sposoby:
- w PR #288 kliknij „Delete branch” pod informacją o merge'u,
- albo u siebie w terminalu: `git push origin --delete fix/session-shell-subject`.

Sama poprawka niczego od tej gałęzi nie potrzebuje: jest już na `main` i wdrożona na Vercelu.

## Human

usunalem

## Assistant

_[Claude used Bash]_

Potwierdzam, gałęzi już nie ma na GitHubie. Wszystko z tej sesji jest domknięte:

- **Poprawka:** jest na `main` i wdrożona, więc nowe sesje zapisują się na powłokę kierunku.
- **Dane historyczne:** przepięte na powłoki, a kopia stanu sprzed zmian leży w tabeli `_shell_remap_backup_20261128`.
- **Anatomia:** oba pytania mają piątą opcję, a `duplicate_of` jest odtworzone dla 100 wyłączonych duplikatów.

Na później, kiedy będziesz łączył całość, zostały UFO, podręcznik, fiszki i podgląd przed zakupem.

## Human

powiedz ci tu widzisz. ponoc to instrukcja na cala anate w naszym formacie :D

[attachment: PROMPT-ANATOMIA-START.md]

## Assistant

Sprawdzę szybko dwie liczby z promptu, których jeszcze nie weryfikowałem, zanim cokolwiek o nim powiem.

_[Claude used mcp__Supabase__execute_sql]_

To jest kompletny brief startowy do zbudowania całej anatomii od zera w Twoim formacie: podręcznik, hasła atlasu, fiszki i spięcie 1451 pytań z treścią. Napisano go jako prompt otwierający nowy czat. Poniżej, co w nim jest, co się zgadza z bazą, a co bym poprawił przed odpaleniem.

## Co zawiera

- **Punkt 0, lektura:** pamięć projektu, raport UFO3 z anatomii, kontrakt zenit-md-2 (§14 Kanon), dokumenty fabryki treści i haseł, wzorce z farmakologii i biochemii.
- **Fazy F1–F5**, każda kończy się raportem i czeka na Twoje „ok”:
  - **F1, inwentaryzacja (tylko odczyt):** źródła w folderze, jakość 782 haseł, nakładanie się z innymi przedmiotami, stan UFO. Wynik w `STAN-ANATOMIA.md`.
  - **F2, plan:** spis rozdziałów (1 temat ≈ 1 rozdział), czyszczenie listy haseł, zakresy kolokwiów.
  - **F3, podręcznik:** pisany z Repetytorium (Bochenek), pierwszy rozdział ANA-NER do Twojej oceny, potem seria.
  - **F4, hasła i fiszki:** przez skill `hasla-fabryka`, z niezależną recenzją.
  - **F5, spięcie pytań:** każde pytanie dostaje sekcję rozdziału i hasło (cel: co najwyżej 10% bez sekcji), do tego wgranie zakresów kolokwiów.
- **Zasady:** zero DELETE, każdy zapis na prod dopiero po akceptacji, kod przez gałąź i PR, repo = DB bajt w bajt.

## Co się zgadza z bazą (sprawdziłem teraz)

- 1451 aktywnych pytań i 17 tematów: liczby co do sztuki.
- UFO 3.0.2 na wszystkich pytaniach, `blocks_status = draft`.
- 782 hasła, 0 wpisów z treścią, 0 notatek w podręczniku, 0 zakresów kolokwiów dla anatomii.
- Zasada „jeden bank i jeden podręcznik dla obu kierunków” zgadza się z Twoją wcześniejszą decyzją („wyjebane”).

## Co bym poprawił przed startem

- **„Puste szkielety `lek-anatomia` i `stoma-anatomia` – nie używaj ich”:** sformułowanie jest mylące. To nie są martwe szkielety, tylko powłoki paywalla. Przez nie studenci kupują dostęp i do nich (po dzisiejszej poprawce) zapisuje się 54 tys. sesji. Chodzi o to, żeby nie wpisywać do nich treści, bo treść idzie do `anatomia`. Proponuję: „Treść tylko w `anatomia`; `lek-/stoma-anatomia` to powłoki paywalla, nie ruszaj ich”. Inaczej przyszły agent może uznać je za śmieci do posprzątania.
- **„3136 powiązań question_concepts”:** liczba jest prawdziwa, ale 234 z tych powiązań wiszą na nieaktywnych duplikatach z dedupu. Na aktywnych pytaniach jest 2902. Warto to dopisać, żeby F1 nie liczył hasła na podstawie wyłączonych pytań.
- **Folder z książkami:** prompt podaje `~/Downloads/anatomia`, a raport UFO3 wskazuje `Downloads/Anatomia-czlowieka-Repetytorium`. Któraś ścieżka jest nieaktualna, więc trzeba sprawdzić, gdzie naprawdę leży PDF.
- **Brak informacji o dzisiejszych zmianach:**
  - dwa pytania mają dopisaną piątą opcję (`ana-zal-075`, `ana-obw-054`),
  - 100 wyłączonych duplikatów ma znów wypełnione `duplicate_of`,
  - `theme_label` jest pusty u wszystkich pytań od przebudowy z 17.11.

  To nie blokuje pracy, ale F1 powinien o tym wiedzieć.
- **ANA-MIE (24 pytania):** to za mało na samodzielny rozdział według Kanonu (6–12 sekcji). Prompt sam sugeruje połączenie z ANA-JAM i to bym od razu przesądził w F2.
- **`stoma-narzad-zucia`:** prompt mówi „tylko odsyłacze”, a ten przedmiot ma 6 pustych tematów. To osobna sprawa, ale warto o niej pamiętać przy planowaniu odsyłaczy.

Mogę od razu zrobić punkt 0 i F1 w tym czacie, nic nie zapisując na prod. Ten czat jest już jednak długi, więc przy pracy na kilka sesji czystszy będzie nowy czat z poprawionym promptem. Jeśli chcesz, wprowadzę te poprawki do pliku i podeślę go z powrotem.

## Human

owszem, dawaj

## Assistant

Nanoszę poprawki do promptu i odsyłam plik.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

**Claude shared: PROMPT-ANATOMIA-START.md**

Poprawiony prompt jest w pliku `PROMPT-ANATOMIA-START.md`. Wystarczy wkleić go w nowy czat w tym projekcie. Reszty nie ruszałem, zmieniłem tylko te miejsca:

- **Powłoki paywalla:** zamiast „puste szkielety, nie używaj” jest teraz jasno napisane, że treść idzie tylko do `anatomia`, a `lek-` i `stoma-anatomia` to powłoki, których nie wolno ruszać ani „sprzątać”.
- **`question_concepts`:** zostaje 3136 powiązań z dopiskiem, że 2902 dotyczy aktywnych pytań. Statystyki haseł liczy się tylko z aktywnych.
- **Folder z książkami:** w prompcie są obie ścieżki. Agent ma sprawdzić, gdzie naprawdę leży PDF, i poprosić o dostęp tylko do tego folderu.
- **Zmiany z 27–28.11:**
  - dwa pytania z dopisaną piątą opcją,
  - odtworzone `duplicate_of`,
  - przepięte sesje i PR #288.

  Wszystkie oznaczone jako „już na prod, nie powtarzaj”.
- **`theme_label`:** odnotowane, że jest pusty od 17.11, a stare etykiety leżą w kopii zapasowej. Agent nie może ich przywracać bez Twojej decyzji.
- **`stoma-narzad-zucia`:** doprecyzowane, że wszystkie 111 pytań są w NZ-01, a pozostałe 6 tematów jest pustych.
- **ANA-MIE:** z „ewentualnie” zrobiłem decyzję, że łączy się z ANA-JAM. Do tego polecenie, żeby inne zbyt małe tematy (np. ANA-OGL z 15 pytaniami) agent zgłosił z propozycją.

[attachment: PROMPT-ANATOMIA-START.md]

## Human

czyli my mamy ryciny czy nie?

## Assistant

Sprawdzam na nowo bazę i repo, bo od ostatniego razu minęła doba.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

W `docs/ryciny` jest paczka „anat-*”. Sprawdzam, co to dokładnie jest, czy aplikacja z niej korzysta i skąd się wzięła.

_[Claude used Bash]_

_[Claude used Bash]_

To są ilustracje dekoracyjne, nie dydaktyczne. Sprawdzam jeszcze, które z nich faktycznie siedzą w aplikacji i do czego służą.

_[Claude used Bash]_

Rycin dydaktycznych do anatomii nie mamy. Mamy tylko ilustracje dekoracyjne.

**Ryciny dydaktyczne (tabela `figures`, te z pinami i podpisami do podręcznika): 0 dla anatomii.** Takie ryciny mają przedmioty LDEW (400–900 sztuk na przedmiot) i biochemia (154). Anatomia i reszta przedmiotów KNNP nie mają żadnej.

**Ilustracje dekoracyjne: mamy około 33 rysunków „anat-*”.** Leżą w `docs/ryciny/wg-paczek`:
- **Pochodzenie:** wektoryzowane z plansz Graya, domena publiczna. Bez podpisów i bez tekstu, jednokolorowa kreska. Według README to celowe („zero liter”), bo projektowano je jako ozdoby.
- **Zakres:**
  - czaszka (z boku, z przodu, podstawa), żuchwa, szczęka, staw skroniowo-żuchwowy, oczodół,
  - nerwy czaszkowe, nerw trójdzielny, nerw twarzowy, naczynia głowy, mięśnie mimiczne, żwacz, ślinianki, język, podniebienie, łuki zębowe,
  - oko, ucho, mózg w przekroju,
  - serce, aorta, płuca, klatka piersiowa, nerka, żołądek, kręgosłup, kręg, ręka, stopa.
- **Użycie w aplikacji:** 14 z nich trafiło do `public/img/ryciny` i służy wyłącznie za tło kart przedmiotów. Anatomia ma na karcie czaszkę z boku, narząd żucia ma żwacz.
- **Braki:** nie ma miednicy ani wątroby (odrzucona w kontroli jakości), nie ma też pełnego szkieletu.

Co to oznacza dla podręcznika:
- **Tak jak leżą, rysunki się nie nadają.** Bez oznaczeń struktur student nie dowie się z nich, co jest czym.
- **Mogą posłużyć za bazę.** Tabela `figures` ma kolumny `pins` i `overlays`, więc na gotowy obraz da się nałożyć ponumerowane oznaczenia bez dorysowywania czegokolwiek. Najlepiej rokują czaszka, podstawa czaszki, żuchwa, nerwy czaszkowe i nerw trójdzielny, czyli dokładnie rdzeń głowy i szyi dla stomy. Czy jakość wektoryzacji pozwoli przypiąć oznaczenia do drobnych struktur (otwory w podstawie czaszki, gałęzie nerwu trójdzielnego), trzeba sprawdzić na 2–3 próbkach.
- **Reszta wymaga nowych źródeł.** Miednica, kończyny w przekrojach czy otrzewna potrzebują innych plansz z domeny publicznej albo zamówienia.

W poprawionym prompcie ryciny są w F3 („sprawdź `figures` i istniejące SVG, zaproponuj listę brakujących”). Mogę tam dopisać wprost, że dekoracyjne rysunki Graya to baza do rycin z oznaczeniami i że zaczynamy od próby na czaszce i nerwie trójdzielnym.
