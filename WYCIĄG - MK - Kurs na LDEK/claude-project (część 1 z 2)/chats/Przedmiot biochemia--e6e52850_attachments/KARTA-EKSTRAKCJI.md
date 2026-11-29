# Karta ekstrakcji: pytania egzaminacyjne z biochemii (lekarski SUM) → JSONL

Zamieniasz plik z pytaniami (wspomnienia studentów i stara baza z komentarzami) na czysty JSONL. NIE poprawiasz merytoryki, NIE oceniasz kluczy, NIE dopisujesz opcji. Wiernie przepisujesz to, co jest w pliku, i rozpoznajesz, którą odpowiedź autorzy pliku zaznaczyli jako poprawną.

## Wejście
Plik(i) z `/home/claude/bchlek/ekstrakcja/wej/`. Każdy akapit z dokumentu Word to jedna linia. Znaczniki:
- `⟦n:5.⟧`, `⟦n:a)⟧`, `⟦n:A.⟧`, `⟦n:I.⟧` – automatyczna numeracja Worda (numer pytania, litera opcji, numer stwierdzenia). Numeracja bywa rozjechana (np. opcje numerowane `1.` zamiast `a.`): decyduje sens.
- `⟦hl:green⟧…⟦/⟧` podświetlenie, `⟦shd:D9EAD3⟧…⟦/⟧` tło, `⟦b⟧` pogrubienie, `⟦u⟧` podkreślenie, `⟦c:666666⟧` kolor czcionki, `⟦s⟧` przekreślenie. Znaczniki mogą się łączyć: `⟦hl:green,b⟧`.
- `⟦IMG:plik.png⟧` – rycina; pliki leżą w `/home/claude/bchlek/img/` (możesz je obejrzeć narzędziem Read).
- Linie `| … | … |` – wiersze tabeli.

## Jak rozpoznać zaznaczoną odpowiedź
Najpierw przejrzyj cały plik i ustal konwencję TEGO pliku (zwykle: zielone podświetlenie `hl:green` lub zielone/niebieskie tło `shd:…` + pogrubienie na treści opcji). Inne sygnały: dopisek „odp. c”, „prawidłowa: …”, gwiazdka, „(+)”. Komentarze studentów (często szary kolor `c:666666`, akapity pod opcjami: „I – prawda, Lippin s. 295…”) to NIE opcje, tylko `komentarz`.
- Jeśli zaznaczono kilka opcji albo konwencja jest niejasna, wpisz wszystkie kandydatury do `zaznaczone` i opisz wątpliwość w `uwagi`.
- Jeśli zaznaczenie jest tylko w komentarzu („odpowiedź to c”), też je bierzesz.
- Jeśli autorzy podali poprawną odpowiedź jako tekst, bez listy opcji („w odpowiedziach różne kombinacje, w tym prawidłowa: wszystkie prawidłowe”), wpisz ten tekst do `odpowiedz_tekst`.
- Różne kolory oznaczeń (np. zielony i czerwony) mogą znaczyć „dobrze” i „źle” albo „pewne” i „niepewne”: opisz to w `uwagi`.

## Wyjście
Jeden plik JSONL na plik wejściowy: `/home/claude/bchlek/ekstrakcja/wyj/<nazwa-wejścia-bez-.txt>.jsonl`, jedna linia = jedno pytanie, w kolejności z pliku:

```json
{"src": "e2024-1", "nr": "5", "text": "trzon pytania; jeśli są stwierdzenia, dopisz je po pustej linii jako \"1) …\\n2) …\" (cyframi arabskimi, w kolejności z pliku; zapisz mapowanie rzymskich w polu roman=true)", "roman": false, "options": [{"id": "a", "text": "…"}, …], "zaznaczone": ["c"], "odpowiedz_tekst": null, "status": "pelne", "negacja": false, "komentarz": "skrót komentarza studentów, zachowaj odwołania do stron i uzasadnienia stwierdzeń", "zrodla": ["Lippincott s. 263", "wykład X slajd 5"], "ryciny": ["plik.png"], "uwagi": null}
```

- `src`: `e2022-1`, `e2023-1`, …, `stara_baza` (dla wszystkich kawałków stara_baza-NN).
- `nr`: numer pytania z pliku (tekst). Gdy brak – kolejny numer w pliku z przedrostkiem `x`.
- `text`: dosłownie, bez znaczników formatowania; podkreślone słowa typu „nieprawdziwe” zostawiasz jako zwykły tekst i ustawiasz `negacja: true`. Popraw tylko oczywiste artefakty składu (podwójne spacje, `​` zero-width, rozbite wyrazy), nie poprawiasz literówek ani stylu.
- Stwierdzenia rzymskie (I., II., …) zamieniasz na „1) …”, a w opcjach kombinacje „I, III, IV” → „1, 3 i 4” (ostatni element przez „i”), „wszystkie odpowiedzi są prawdziwe” zostaje; ustaw `roman: true`.
- `options`: litery a, b, c… w kolejności z pliku (opcje numerowane 1./A. zamieniasz na a/b/c). Puste opcje pomijasz (zanotuj w `uwagi`).
- `status`:
  - `pelne` – trzon + ≥ 4 opcje + zaznaczenie,
  - `niepelne_opcje` – mniej niż 4 opcje (np. student pamiętał tylko część),
  - `tylko_odpowiedz` – brak opcji, jest tylko poprawna odpowiedź,
  - `bez_odpowiedzi` – brak jakiegokolwiek zaznaczenia,
  - `fragment` – urywek, opis pytania („pytanie o syntezę kolagenu, dopasować enzymy”), pytanie typu dopasowanie/obrazek bez treści do odtworzenia.
- `ryciny`: gdy pytanie lub opcja odwołuje się do ryciny (wzór, wykres). Obejrzyj rycinę i w `uwagi` krótko opisz, co przedstawia (np. „wzór strukturalny ATP”, „wykres Lineweavera-Burka z dwiema prostymi przecinającymi się na osi Y”), bo pytanie trzeba będzie przepisać na tekst.
- Ryciny-ozdobniki (memy, logo) ignoruj.
- Nie pomijasz żadnego pytania. Duplikaty w obrębie pliku też przepisujesz (dedup robimy później).

## Na koniec
1. Sprawdź swój JSONL skryptem: `python3 -c "import json,sys; [json.loads(l) for l in open(sys.argv[1])]; print('ok')" <plik>`.
2. Raport (krótko, po polsku): liczba pytań w pliku, rozkład `status`, wykryta konwencja zaznaczeń, liczba niejasnych zaznaczeń, pytania z rycinami.

Nie ruszasz niczego poza swoim plikiem wyjściowym. Nie używasz bazy ani sieci.
