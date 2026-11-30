# Zasady treści (podręcznik, hasła, ryciny)

## Co widzi student

- Nigdy ID pytań ani "wyjaśnienie pytania".
- "Podręcznik" = tylko nasz. Zewnętrzne książki po autorze.
- Bibliografia na dole, zwinięta, tylko książka (bez stron).
- Ramka treści spoza książki bazowej `[!POZA]` nazywa się **"Uzupełnienie"**.
- Bez nazwisk prowadzących w materiałach. Częste pytania oznaczamy markerem high-yield (złota kropka), nie nazwiskiem.
- Bez plakietki "Nowa".
- ~~TTS (odtwarzanie audio rozdziałów) ukryte, bo polski głos czyta źle.~~ (zastąpione 29.11.2026: nagrania lektora, niżej; synteza przeglądarki nadal wyłączona)
- Zero AI dla studenta: brak "Zapytaj podręcznik", brak embeddingów. Wyszukiwanie leksykalne (wpisujesz "GI" → hasło z dobrą notatką).

## Podręcznik

- Priorytet: UX. Wchodzisz, od razu masz to, czego szukasz, dobrze wyjaśnione. Najlepsze narzędzie w MedEdTech, ale nieprzekombinowane.
- Zrobione raz, porządnie, na lata. Najnowocześniejsze funkcje.
- Mapy i atlasy wchłaniane do standardowego Podręcznika bez usuwania treści.
- Ujednolicenie post factum wszystkich podręczników (audyt → poprawa istniejącego, nie przepisywanie).
- Lektor a „Sprawdź się” (na produkcji od 30.11.2026): odtwarzacz pomija pytanie z odpowiedzią, gdy odpowiedź stoi zaraz po pytaniu (`[!SPRAWDZ]`, potem `[!ODPOWIEDZ]`, bez treści pomiędzy). Trzymaj ten układ. Nie podbijaj `SPOKEN_VERSION`: ukryłoby wszystkie nagrania.
- Tabele w rozdziale (na produkcji od 30.11.2026): na telefonie 3+ kolumny z długimi opisami stają się kartami, więc każda kolumna poza pierwszą ma mieć nazwę, bez wzorów w nagłówku.
- Odsłuch: nagrania lektora per sekcja (ElevenLabs, głos „Piotr”), robione skryptem `npm run podrecznik:audio -- <TEMAT>`. Przed nagraniem nowego rozdziału: przegląd merytoryczny z książkami i wdrożone poprawki, potem wersje mówione wszystkich tabel i równań (`tables`, `formulas`) oraz zamiany wymowy (`replace`) w `content/<przedmiot>/podrecznik/.audio/<TEMAT>.json` (`--dry` pokazuje braki). Po zmianie treści sekcji nagraj ją ponownie, inaczej znika z odtwarzacza.
- Gdy świeżego nagrania nie widać na stronie: odśwież tag rozdziału na produkcji (`vercel cache invalidate --tag chapter:<id rozdziału> --project kurs-na-ldek --scope milosz-krysiaks-projects --yes`), potem wejdź na stronę dwa razy, bo pierwsze wejście może pokazać starą wersję. Od PR #361 `podrecznik:audio` robi to sam po nagraniu.

## Hasła (Atlas)

- Krótkie i precyzyjne: ktoś szuka "API" i dostaje API z małym schematem.
- Pisane z gotowych rozdziałów podręcznika (tańsza ścieżka). Pełna fabryka ~80k tokenów/hasło jest nieakceptowalna.
- Karty haseł bez cytatów i bibliografii jako punktów, bo to wiedza powszechna (28.11.2026).
- Claude zatwierdza hasła sam, na podstawie podręcznika. Nie ma osobnego recenzenta klinicznego.
- Hasła mają mieć obrazki i schematy.

## Ryciny i obrazy

- Schematy z prezentacji Miłosza (robione z Claude) są jego autorskie, więc używaj szeroko w podręczniku i hasłach.
- Skany z książek z prezentacji idą do podręcznika w pełnej jakości (prawo cytatu). Podpis: najpierw co to jest, potem źródło (tylko książka, bez stron i numeru ryciny). Obraz bez źródła w prezentacji = własny, bez podpisu źródła.
- Luki: lepiej kolorowe HQ ryciny z angielskich podręczników z Drive'a niż polskie skany.
- Zdjęcia z twarzami pacjentów: tak, jak opublikowali autorzy, bez zasłaniania.
- GPT jako ilustrator (od 15.11.2026), wg reguł radczyni prawnej (Alicja Oleksy):
  - wejście tylko z rycin, których autor zmarł 70+ lat temu, albo z własnego opisu + wytycznych stylu;
  - lege artis; ilustracje są nasze, ze znakiem wodnym;
  - GPT ok do anatomii (styl Black), histologii; NIE do scen technik klinicznych (test chwytu kleszczy oblał), więc zdjęcia kliniczne bierzemy z otwartych licencji.
- Ryciny marki: skany domeny publicznej → potrace, nigdy obrazy AI ani ścieżki pisane ręcznie.
- **Schematy własne (SVG):** standard i pakiet w `../25-ryciny-i-schematy-svg/` (start: `ZASADY.md`). Najpierw `::schemat` / `::szlak` / `::algorytm` / KaTeX; własny SVG tylko, gdy nic z tego nie pasuje, rysowany `zsvg.py` v2 (marka 1.0) z `qa.py` i niezależną recenzją (29.11.2026).

## Przedmioty i tracki

- Przedmioty szkolne propagują się per rok studiów (KNNP); egzaminy CEM to osobny świat.
- Tematy mogą być widoczne w aplikacji, zanim zostaną wypełnione.
