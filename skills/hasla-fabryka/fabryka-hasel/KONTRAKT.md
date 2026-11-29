# Kontrakt treści haseł: jeden format dla wszystkich przedmiotów

Stan na 13.11.2026. Ten plik idzie do repo jako `docs/hasla/KONTRAKT.md`. Opisuje, jak wygląda wsad haseł niezależnie od przedmiotu, tak żeby importer, walidator i aplikacja nie miały ani jednej linijki pisanej „pod periodontologię".

## 1. Drzewo plików

```
content/
  <folder-przedmiotu>/
    hasla/
      <TEMAT>/                      np. PER-05
        <id>.md                     hasło
        <id>.karty.jsonl            karty tego hasła (opcjonalnie)
        _lista.md                   lista robocza tematu, importer ją pomija
      _ryciny/
        <id>-<n>.svg                ryciny autorskie
```

- Pliki i foldery z podkreślnikiem na początku są robocze i nie trafiają do bazy.
- Jedno hasło to jeden plik. Nazwa pliku równa się `id`.
- Farmakologia zostaje w swoim układzie (`content/farmakologia/notatki`, `karty`, `atlas.json`). Hasła są nowym, równoległym typem treści.

## 2. Rejestr przedmiotów

| subject_id (kanon) | Folder | Prefiks tematów | Prefiks haseł | Tematy |
|---|---|---|---|---:|
| ldew-periodontologia | periodontologia | PER | per- | 16 |
| ldew-endodoncja | endodoncja | END | end- | 24 |
| ldew-chirurgia-stomatologiczna | chirurgia-stomatologiczna | CHS | chs- | 25 |
| ldew-stomatologia-zachowawcza | stomatologia-zachowawcza | ZAC | zac- | 23 |
| ldew-protetyka | protetyka | PRO | pro- | 28 |
| ldew-stomatologia-dziecieca | stomatologia-dziecieca | PED | ped- | 19 |
| ldew-ortodoncja | ortodoncja | ORT | ort- | 12 |
| ldew-choroby-sluzowki | choroby-sluzowki | SLU | slu- | 14 |
| ldek-medycyna-ratunkowa | medycyna-ratunkowa | MRA | mra- | 5 |
| ldek-bioetyka-prawo-medyczne | bioetyka-prawo-medyczne | BIP | bip- | 5 |
| ldek-zdrowie-publiczne | zdrowie-publiczne | ZPU | zpu- | 5 |
| ldek-orzecznictwo | orzecznictwo | ORZ | orz- | 4 |

- Liczby tematów pochodzą z bazy produkcyjnej (13.11.2026), bez tematu technicznego INBOX.
- Rejestr żyje w kodzie w jednym miejscu (`scripts/hasla/lib/subjects.ts`) i jest jedynym źródłem mapowania folder → `subject_id` → prefiks.
- Przedmiot kliniczny ma treść w kanonie `ldew-*`. Powłoka `ldek-*` widzi ją przez istniejące `getSubjectScopeIds`. Cztery przedmioty tylko-LDEK trzymają hasła pod swoim `ldek-*`.
- Przedklinika wchodzi w kolejnej fazie przez dopisanie wiersza do rejestru. Kontrakt się nie zmienia.

## 3. Identyfikator hasła

- Wzór: `<prefiks>-<slug>`, znaki `a-z`, `0-9`, `-`, najwyżej 60 znaków. Przykłady: `per-bop`, `per-kieszonka-przyzebna`.
- `id` jest też slugiem w adresie: `/przedmioty/<subjectId>/atlas/haslo/<id>`.
- `id` jest niezmienne. Zmiana nazwy hasła nie zmienia `id`. Scalenie dwóch haseł: zostaje jedno `id`, drugie trafia do pola `zastepuje` i dostaje przekierowanie.
- `id` nie może mieć postaci identyfikatora pytania (`per-05-027`) ani karty (`per-05-k004`).
- W bazie: `concepts.slug = id`, `concepts.source = 'entry'`, `concepts.parent_id` wskazuje pojęcie tematu (`slug = 'topic:<TEMAT>'`), które już istnieje.

## 4. Frontmatter

| Pole | Typ | Wymagane | Opis |
|---|---|---|---|
| `id` | tekst | tak | patrz sekcja 3 |
| `nazwa` | tekst | tak | tytuł hasła; skrót na końcu, jeśli to on jest szukany („Krwawienie przy zgłębnikowaniu BoP") |
| `aliasy` | lista | tak (może być pusta) | skróty, nazwy angielskie, eponimy, potoczne nazwy; po nich działa wyszukiwarka |
| `przedmiot` | tekst | tak | `subject_id` z rejestru |
| `temat` | tekst | tak | kod tematu, np. `PER-05` |
| `typ` | enum | tak | patrz niżej |
| `B` | bool | tak | „często pytane": pojęcie występuje w pytaniu pochodzenia egzaminacyjnego; w UI złota kropka |
| `strony` | tekst | tak (może być pusty) | strony podręcznika bazowego |
| `poza_podrecznikiem` | bool | tak | całe hasło spoza podręcznika bazowego |
| `powiazane` | lista obiektów | nie | `{ id, relacja, opis }` |
| `pytania` | lista | nie | identyfikatory pytań z banku, które dotykają hasła |
| `pytania_glowne` | lista | nie | podzbiór `pytania`: pytania, dla których to hasło jest pojęciem głównym |
| `karty` | lista | nie | identyfikatory kart (własnych i cudzych) |
| `zastepuje` | lista | nie | dawne `id` wchłonięte przez to hasło |
| `status` | enum | tak | `szkic` albo `zatwierdzone` |
| `zatwierdzil`, `zatwierdzono`, `podstawa` | tekst | przy `zatwierdzone` | kto, kiedy, na jakiej podstawie |
| `wersja` | tekst | tak | wersja treści |

Wartości `typ`: `wskaznik`, `pomiar`, `klasyfikacja`, `objaw`, `struktura`, `pojecie`, `narzedzie`, `badanie`, `algorytm`, `jednostka` (choroba), `zabieg`, `material`, `lek`, `eponim`. Lista jest zamknięta; nowa wartość wymaga zmiany kontraktu i filtra w atlasie.

Wartości `relacja`: `roznicuj`, `para`, `leczenie`, `powiklanie`, `klasyfikacja`, `czesc`, `zob`.

- `roznicuj` i `para` są symetryczne: importer dopisuje kierunek odwrotny, jeśli druga strona go nie ma.
- Pozostałe są kierunkowe.
- Powiązanie może wskazywać hasło z innego przedmiotu.
- Powiązanie do hasła, którego jeszcze nie ma, jest dozwolone. Importer zapisuje je w raporcie i pomija do czasu, aż cel się pojawi.

## 5. Treść

- Format ZENIT-MD, ten sam co w notatkach: ramki `[!ZAPAMIETAJ]`, `[!LANCUCH]`, `[!ANALOGIA]`, `[!PULAPKA]`, `[!POZA]`, `[!SPRAWDZ]`, `[!ODPOWIEDZ]`, znacznik strony `(s. N)`, pogrubiony termin jako kandydat na link.
- Pierwsza ramka `[!ZAPAMIETAJ]` jest obowiązkowa. Importer wycina z niej tekst do `concept_entries.summary` (podgląd w palecie i w panelu pytania).
- Sekcja `## Źródła` jest publikowana.
- Sekcja `## Uwagi redakcyjne (nie do publikacji)` nigdy nie trafia do bazy. Importer ucina plik na tym nagłówku przed zapisem `md` i przed liczeniem `content_hash` treści publicznej.
- Pogrubiony termin równy nazwie albo aliasowi innego hasła staje się linkiem do niego (indeks haseł obok indeksu leków w `remarkZenit`).
- W treści nie ma nazwisk prowadzących ani oznaczeń sesji egzaminacyjnych.

## 6. Karty

- Plik `<id>.karty.jsonl`, jedna karta na wiersz, schemat jak w farmakologii: `id`, `blok`, `temat`, `typ`, `czestosc`, `przod`, `tyl`, `kluczowe`, `strony`.
- `blok` i `temat` mają wartość kodu tematu (`PER-05`).
- `id` karty: `<temat małymi literami>-kNNN`, unikalne w przedmiocie.
- Karta leży w pliku jednego hasła. Inne hasła mogą ją wskazać w swoim polu `karty`. Tabelę `concept_cards` importer buduje z frontmatterów.
- Każda grupa `kluczowe` musi trafiać w `tyl` i nie może występować w `przod` (sprawdza walidator, tą samą funkcją `matchAnswer`, której używa aplikacja).

## 7. Pytania

- `pytania` łączą hasło z bankiem przez `question_concepts`.
- Dla pytań z `pytania_glowne` importer ustawia relację `primary`, dla pozostałych `transfer`.
- Istniejące powiązania pytanie → pojęcie tematu (`relation = 'topic'`) zostają nietknięte.
- Pytanie nieistniejące albo nieaktywne to ostrzeżenie w raporcie, nie błąd.

## 8. Status i publikacja

| W pliku | W bazie | Widoczne dla studenta |
|---|---|---|
| `szkic` | nie jest importowane (chyba że `--with-drafts` na stagingu) | nie |
| `zatwierdzone` | `concept_entries.status = 'reviewed'` | nie |
| po kroku publikacji | `published` | tak |

- Publikacja to osobna komenda (`publish-entries --subject … --topic …`), żeby dało się wgrać temat, obejrzeć go na stagingu i dopiero potem pokazać.
- Hasło usunięte z plików dostaje `is_active = false`. Importer niczego nie kasuje.

## 9. Walidator (`check-entries`)

Uruchamiany lokalnie i w CI, bez dostępu do bazy (poza trybem `--db`).

- `id` zgodne ze wzorem, równe nazwie pliku, unikalne w całym repo.
- `przedmiot` i `temat` zgodne z rejestrem i z folderem.
- `typ`, `relacja`, `status` z list zamkniętych.
- Zdublowany alias w obrębie przedmiotu: ostrzeżenie z listą kolidujących haseł.
- Brak ramki `[!ZAPAMIETAJ]`: błąd.
- `zatwierdzone` bez pól zatwierdzenia: błąd.
- Karty: schemat, unikalność `id`, test `matchAnswer`.
- Każda karta z pliku jest wskazana przez co najmniej jedno hasło.
- Tryb `--db`: pytania istnieją i są aktywne, temat istnieje, cele powiązań istnieją w plikach albo w bazie.
- Raport „lustro" per temat: hasła bez pytań, pytania tematu bez hasła.

## 10. Skala

- Rozdział 5 Górskiej (13 stron) dał 61 haseł. Periodontologia skończy na kilkuset.
- Bank kliniczny ma 13 229 pytań w 8 przedmiotach i 959 w 4 przedmiotach tylko-LDEK. Rząd wielkości dla całej stomatologii klinicznej to kilka tysięcy haseł.
- Wnioski dla architektury: wyszukiwanie po stronie serwera (indeks trigramowy), indeks atlasu stronicowany po temacie, treść hasła ładowana pojedynczo, nigdy cały przedmiot naraz.
