# Zlecenie: hasła atlasu anatomii – grupa {GRUPA}

Piszesz hasła atlasu Kurs na LDEK z jednej grupy (najwyżej 9 haseł). Pliki zapisujesz do `/home/claude/kursnaldek/content/anatomia/hasla/{TEMAT}/` (utwórz folder, jeśli go nie ma). Inni agenci piszą równolegle inne grupy tego samego tematu do tego samego folderu: tworzysz **wyłącznie** pliki swoich haseł, niczego innego nie ruszasz.

## Wejście
- `/home/claude/f4/grupy/{GRUPA}.json` – Twoje hasła: `id`, `nazwa`, `aliasy`, `typ`, `sekcja` (kotwica w rozdziale), `waga`, `pytania`, `pytania_glowne`, `czesto_pytane`, `powiazane` / `zob`, `karty_id` (dwa zarezerwowane identyfikatory kart dla hasła), `pytania_tresc` (treść pytań z kluczem `k` i zasadą `z`), plus ścieżka i tytuł rozdziału.
- **Rozdział podręcznika** (ścieżka `rozdzial_plik`) – to jest baza każdego hasła. Rozdział przeszedł recenzję merytoryczną. Przeczytaj w całości sekcję, z której hasło pochodzi (`::::sekcja{#<sekcja> …}`), oraz miejsca, gdzie nazwa hasła pada w innych sekcjach.
- Źródła pomocnicze, tylko gdy rozdział nie wystarcza do odpowiedzi na pytania hasła: `/home/claude/hasla/repetytorium.txt` i `/home/claude/hasla/boch_t1.txt` … `boch_t5.txt` (surowy tekst z PDF, litery bywają rozstrzelone – szukaj po fragmentach słów).
- Wzorzec formatu (budowa, ramki, karty): `/home/claude/kursnaldek/content/farmakologia/hasla/FARM-01/far-interakcje-na-etapie-wchlaniania.md` i jego `.karty.jsonl`. Wzorzec ma „(s. 648)” i strony – **u nas stron nie ma w ogóle**.
- Kontrakt: `/home/claude/kursnaldek/docs/hasla/KONTRAKT.md` oraz rozdział „Kanon po audycie” w `/home/claude/kursnaldek/docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (wygrywa przy sprzeczności).

## Decyzje Miłosza (wiążące)
- **Źródła: tylko podręcznik platformy (rozdział), Repetytorium i Bochenek.** Nic spoza. Żadnych ramek `[!POZA]`, żadnej wiedzy „z pamięci”, której nie ma w tych tekstach. `poza_podrecznikiem: false` zawsze.
- **Zero numerów stron**: `strony: ""`, w treści i kartach żadnych „(s. N)”, numerów rycin, rozdziałów cudzych książek.
- Głos wiedzy, druga osoba albo bezosobowo, czas teraźniejszy. Zero „Bochenek podaje”, „według repetytorium”, „podręcznik mówi”.
- Zakazane słowa: egzamin, kolokwium, wejściówka, klucz, dystraktor, „pytanie” w znaczeniu testu, kluczowy/kluczowa/kluczowe, LDEK, LDEW, LEK, CEM, zenit, „warto zauważyć”, „należy podkreślić”, „istotne jest”, „odgrywa ważną rolę”. Myślnik jako wtrącenie w środku zdania – nie. Zdania średnio ~13 słów, żadne ponad 25.
- Haczyk kliniczny stomatologiczny, gdy rozdział go ma albo anatomia go wprost daje (znieczulenia przewodowe, szerzenie zakażeń, ból odniesiony). Bez wymyślania; poza głową i szyją haczyk ogólny z książek albo brak.
- Eponimy tylko jako nazwy (aliasy) struktur.
- Gdy pytanie z `pytania_tresc` ma klucz sprzeczny z rozdziałem, piszesz wersję rozdziału i odnotowujesz to w uwagach redakcyjnych i w raporcie (nie „pod klucz”).

## Budowa pliku `<id>.md`
Frontmatter (dokładnie te pola):
```yaml
---
id: <id>
nazwa: "<nazwa>"
aliasy: [<aliasy z listy; usuń te, które nazywają INNE pojęcie albo kolidują z innym hasłem>]
przedmiot: anatomia
temat: {TEMAT}
typ: <typ>
B: <czesto_pytane true/false>
strony: ""
poza_podrecznikiem: false
powiazane:
  - { id: <id>, relacja: <roznicuj|para|czesc|zob|…>, opis: "<krótko>" }
pytania: [<pytania>]
pytania_glowne: [<pytania_glowne>]
karty: [<id kart, które tworzysz>]
status: szkic
wersja: "1.0"
---
```
- `powiazane`: z listy (`powiazane`, `zob`) – zachowaj wszystkie relacje `roznicuj` z listy. Możesz dodać `zob`/`czesc` do haseł anatomii (`ana-*`), które istnieją w listach `/home/claude/hasla/*.lista.json`; nie wymyślaj id.
- Treść:
  1. `> [!ZAPAMIETAJ]` **bez tytułu**, 1–3 zdania, najważniejsza myśl hasła (to idzie do podglądu).
  2. 1–3 sekcje `##` z treścią (tabela, gdy porównanie/lista cech; przebieg, gałęzie, unerwienie, unaczynienie, czynność, topografia – co pasuje do typu).
  3. `> [!ANALOGIA]` – **obowiązkowa** (krótka, trafna, bez nowych faktów).
  4. `> [!LANCUCH]` gdy jest ciąg przyczynowy (porażenie → objaw, przebieg krok po kroku). Opcjonalnie.
  5. `> [!PULAPKA]` – rzecz, którą się myli (z rozdziału / z zasad `z` pytań).
  6. `> [!SPRAWDZ]` + `> [!ODPOWIEDZ]` – jedno pytanie otwarte z odpowiedzią.
  7. `## Źródła` – dokładnie:
     - `Kurs na LDEK, podręcznik anatomii, rozdział „<rozdzial_tytul>”, sekcja #<sekcja>.`
     - `Anatomia człowieka. Repetytorium. PZWL, Warszawa 2014.`
     - `Bochenek A., Reicher M. Anatomia człowieka, t. <rzymskie>. PZWL.` – tylko tomy, z których naprawdę korzystałeś.
  8. `## Uwagi redakcyjne (nie do publikacji)` – skąd co wziąłeś (sekcja rozdziału, Repetytorium, Bochenek t. X), rozbieżności z kluczami pytań.
- Długość: 150–450 słów części publicznej; hasło z wagą 3 może więcej (do ~600).
- Pogrubienia: termin główny i nazwy innych haseł (pogrubiony termin = nazwa/alias innego hasła stanie się linkiem).
- Treść ma pozwolić odpowiedzieć na **każde** pytanie z `pytania` tego hasła (sprawdź to na końcu).

## Karty `<id>.karty.jsonl`
- Co najmniej 1 karta na hasło; dla `waga: 3` możesz 2. Używaj **tylko** identyfikatorów z `karty_id` hasła (pierwszy, ewentualnie drugi), wpisz je w polu `karty` frontmattera.
- Wiersz: `{"id": "...", "blok": "{TEMAT}", "temat": "{TEMAT}", "typ": "<formatka|wymien|lancuch|porownanie>", "czestosc": "<B gdy czesto_pytane, inaczej pusty>", "przod": "...", "tyl": ["...", "..."], "kluczowe": [["rdzeń1"], ["rdzeń2", "wariant"]]}` – bez pola `strony`.
- Typy rozkładaj: `formatka` (cechy), `wymien` (wylicz gałęzie/zawartość), `lancuch` (przyczyna → skutek), `porownanie` (A vs B dla par różnicowania).
- Każda grupa `kluczowe` (rdzenie słów, małe litery) musi trafiać w `tyl` i **nie** może występować w `przod`. Tył: 2–6 krótkich punktów. Żadnych pozycji bibliografii ani numerów stron w kartach.

## Kontrola przed oddaniem
Uruchom: `cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject anatomia 2>&1 | grep -E "<id1>|<id2>|…"` (wzorzec z id Twoich haseł i kart) i popraw wszystkie błędy dotyczące Twoich plików. Ostrzeżenia o powiązaniach do haseł, których jeszcze nie ma (piszą je inni), są w porządku. Nie poprawiaj cudzych plików.

## Raport (krótko, po polsku)
- lista plików, liczba kart;
- pytania, na które hasło nie daje pewnej odpowiedzi, i klucze sprzeczne z rozdziałem/książkami;
- gdzie sięgnąłeś poza rozdział (Repetytorium/Bochenek, co);
- aliasy usunięte i dlaczego.
