# STAN-ANATOMIA

Stan przedmiotu `anatomia` (podręcznik, hasła, spięcie pytań). Aktualizowany na koniec każdej sesji.

## Sesja 1 · 28.11.2026 · F1 inwentaryzacja (tylko odczyt)

Zero zapisów na prod. Dane z prod (`unfcpipxraiyacyzqanh`), repo `main` @ `180f9c1a`, folderów na Macu.

### 1. Źródła

Folder `~/Downloads/Anatomia` (6 PDF-ów, wszystkie z warstwą tekstową, OCR niepotrzebny):

| Plik | Strony | Tekst |
|---|---:|---|
| Anatomia człowieka. Repetytorium (PZWL 2014) | 741 | czysty OCR, ok. 139 tys. słów; ok. 90 stron to same ryciny |
| Bochenek T1 (anatomia ogólna, kości, stawy, mięśnie) | 979 | dobry |
| Bochenek T2 (trzewa) | 837 | dobry |
| Bochenek T3 (naczynia) | 526 | dobry |
| Bochenek T4 (OUN) | 492 | dobry |
| Bochenek T5 (obwodowy, autonomiczny, skóra, zmysły) | 611 | dobry |

- Numeracja repetytorium: strona PDF = strona druku + 1. Raport UFO3 cytuje `[s.N]` jako stronę PDF. W podręczniku trzeba wybrać jedną konwencję (propozycja: strona druku, bo tę student widzi w książce).
- Gotowy tekst ze znacznikami `[s.N]` (wymóg `hasla-fabryka`): `~/Downloads/Anatomia-czlowieka-Repetytorium/_claude_praca/repetytorium.txt` (729 stron z tekstem). Tam też kopia całej pracy UFO3 (`ana_praca_kopia.tgz`).
- Artefakty OCR: dzielenie wyrazów („skrzy dłowo-”), ligatury („ﬁ”). Przy cytatach normalizacja.

### 2. Bank pytań (zgodny z promptem)

- 1451 aktywnych, 117 nieaktywnych; 100% `uczelnia`, 100% UFO v3 `draft`/`writer`, 100% z 5 opcjami.
- 17 tematów, liczby zgodne co do sztuki (OGL 15 … NER 133).
- `theme_label` pusty u wszystkich; `subtheme_label` wypełniony u wszystkich (611 różnych wartości).
- `kolos_scopes`: 0 dla anatomii (wzorzec: biochemia ma 2 zakresy, pola `topic_ids`, `series`, `tracks`, `exam_date`).
- `notes`: 0. `figures`: 0 dla anatomii.

### 3. Hasła: co naprawdę jest w bazie

„782 concepts” = **17 węzłów tematów** (`topic-bootstrap`) + **765 podtematów** (`subtheme-bootstrap`). Zero `concept_entries`, zero aliasów, slugi typu `subtheme:<md5>`.

- To nie jest lista haseł, tylko automatyczny zrzut starych etykiet `subtheme_label`. Każde aktywne pytanie ma dokładnie jeden podtemat (relacja `primary`) i jeden temat (`topic`): 1451 + 1451 = 2902 powiązań. Pozostałe 234 = 117 + 117 na nieaktywnych duplikatach.
- Rozkład: 481 podtematów ma 1 pytanie, 106 ma 2, 19 ma 0 aktywnych (wiszą tylko na wyłączonych duplikatach), max 17 (Opłucna).
- **Duplikaty: 118 grup w obrębie tematu, 134 nadmiarowe wpisy.** Powstały przy łączeniu 11 starych tematów w 17 (np. „Trójkąt udowy” dwa razy w KDO, „Staw łokciowy” dwa razy w KON, „Moczowód - przebieg” vs „Moczowód — przebieg”). Między tematami tylko 2 kolizje (m. dwubrzuścowy MIE/NER, mięśnie nadgnykowe NER/SZY).
- Ziarnistość mieszana:
  - za szerokie (33 z ≥ 6 pytaniami i nazwą 1–2 słowa): Serce, Żołądek, Wątroba, Śródmózgowie, Rdzeń kręgowy, Trójkąty szyi;
  - fasety zamiast haseł (95 nazw „X — przebieg / płaty / budowa / ujście”);
  - prawie-duplikaty („Położenie serca” vs „Śródpiersie — położenie serca”);
  - tematy z innych przedmiotów („Embriologia OUN”, „Komórki nerwowe”).
- Importer haseł (`scripts/hasla/lib/applyEntries.ts`) zarządza tylko `source='entry'`. Podtematów nie rusza (farmakologia ma 1196 haseł obok 1300 podtematów), więc nowe hasła nie wymagają ani DELETE, ani wyłączania podtematów.
- Pełna lista z grupami duplikatów: `anatomia-concepts-f1.csv` (obok tego pliku).

### 4. Pokrywanie z innymi przedmiotami (kandydaci na odsyłacze)

- **Protetyka** (najsilniej): SSŻ budowa, mięśnie unoszące/opuszczające żuchwę, m. skrzydłowy boczny, podniebienie kostne, szczęka budowa, kresa żuchwowo-gnykowa.
- **Chirurgia**: blokady nerwów (V2, V3, n. podniebienny większy, bródkowy), błona Schneidera i unerwienie zatoki, dostępy do oczodołu i żuchwy.
- **Periodontologia**: unaczynienie tętnicze przyzębia, odpływ chłonki i poziomy węzłów.
- **Błona śluzowa**: podniebienie twarde i miękkie, ujścia przewodów ślinianek.
- **Ortodoncja**: wzrost szczęki i żuchwy, chrząstka Meckela, kostnienie czaszki.
- **Endodoncja / zachowawcza**: morfologia zębów i kanałów (anatomia ogólna zębów tylko jako odsyłacz).
- **Histologia**: 23 wspólne nazwy narządów (podtematy, bez haseł). Kanon: anatomia = budowa makro, histologia = budowa mikro, odsyłacz w obie strony.
- **Narząd żucia, fizjologia**: brak haseł, nic do scalania.

Kierunek kanonu: czysta struktura anatomiczna ma dom w anatomii, a przedmiot kliniczny trzyma hasło kliniczne i odsyła `:h{slug przedmiot}`.

### 5. Stan UFO (z plików roboczych 05.11; w bazie te linie nie istnieją)

| Linia w PROJEKT | Pytań |
|---|---:|
| `dowód:` z `[s.N]` | 1461 / 1461 (każde ma co najmniej jeden zweryfikowany cytat) |
| `wiedza-ogólna:` | 755 (751 aktywnych) |
| `korekta-legacy:` | 433 |
| `do-recenzji:` | 250 (249 aktywnych) |
| `spór-klucza:` | 41 |
| `zmiana-treści:` | 109 |

- **Liczby 287 („bez cytatu z repetytorium”) z raportu nie da się odtworzyć z plików.** Każde pytanie ma `dowód:` z numerem strony. Najpewniej chodziło o pytania, w których rozstrzyga linia `wiedza-ogólna`, a nie cytat.
- **250 „do recenzji” jest nadal otwartych.** Od 05.11 w `question_edits` są tylko 2 wpisy (5. opcja), a `blocks_status` = draft u wszystkich.
- Udział `wiedza-ogólna` według nowych tematów: SZY 82%, TRZ/MIE/TUL 67%, ODD 66%, NAC 56% … OBW 33%, CZA 34%. Repetytorium jest najcieńsze na topografii szyi i klatki. Tu podręcznik musi sięgnąć do Bochenka T2–T3 i tu da najwięcej lepszych cytatów do bloków (F5).

### 6. Figury

- Anatomia: 0 w `figures`.
- W repo 13 SVG `public/img/ryciny/anat-*.svg` (aorta, mózg strzałkowy, oko, ręka, serce, płuca, klatka, język, żwacz, łuk zębowy stały, czaszka boczna, naczynia głowy, przekrój SSŻ) + `public/landing/img/anat-mozg-przekroj.svg`.
- W przedmiotach klinicznych jest ok. 700 opublikowanych rycin z treścią anatomiczną (chirurgia 236, BSL 136, protetyka 81, ortodoncja 77, dziecięca 66, endo 65). To kandydaci do ponownego użycia, ale `::rycina` szuka w katalogu przedmiotu, więc wymaga to decyzji (kopie z nowym id albo odczyt z innego przedmiotu w walidatorze).
- Listę brakujących rycin na rozdział robię w F2/F3, nie rysuję w ciemno.

### 7. Repo: co trzeba dobudować przed F3/F4

- `anatomia` nie ma wpisu w `scripts/podrecznik/lib/subjects.ts` ani w `scripts/hasla/lib/subjects.ts`. To mała zmiana kodu (osobny PR), wzór: biochemia.
- `study_blocks` dla anatomii: 0 wierszy (biochemia ma 18). Karty mają FK do bloku, więc przed F4 trzeba dodać 17 bloków (INSERT jak w `docs/hasla/IMPORT.md`, na prod po akcepcie).
- Folder `fabryka-hasel/` (wymagany przez skill `hasla-fabryka`) nie leży w repo. Trzeba go wskazać albo wgrać zip.
- Lokalna kopia repo na Macu jest 312 commitów za `origin/main`, z niezacommitowanymi zmianami. Nie ruszałem jej.

### 8. Decyzje Miłosza (28.11, 00:37)

1. Kolejność: głowa i szyja najpierw (NER → CZA → NAC → SZY → MIE+JAM), potem OUN, RDZ, OBW, reszta. **OK.**
2. ANA-OGL: bez własnego rozdziału, treść i pytania rozbite do najlepiej pasujących rozdziałów.
3. Zostaje obecny podział na 17 tematów; 1 temat = 1 rozdział (wyjątki: OGL rozbity, MIE w jednym rozdziale z JAM).
4. Bez numerów stron w podręczniku (zero „(s. N)”).
5. Źródło: repetytorium główne, Bochenek T1–T5 pomocniczo. Nic spoza Bochenka, zero ramek „Uzupełnienie”.
6. Hasła: nowa lista `ana-<slug>` z podtematów jako surowca, podtematy nietknięte. **OK.**
7. Fabryka haseł: agenci równolegle, wszystkie tematy.
8. Kolokwia: zwykły tryb tematów, bez zakresów w `kolos_scopes` (potwierdzone 00:43).
9. Ryciny: kopiujemy z przedmiotów klinicznych, wycinamy z Bochenka i z Nettera (polskie mianownictwo, wyd. 7, dodany do folderu). Nic nie rysujemy od zera. Skany jak w innych przedmiotach: licencja `quote`, podpis „Źródło: …” (decyzja 17.11). Netter: PDF i EPUB to te same skany stron 839×1077 bez warstwy tekstu, tniemy z PDF.
11. Rozdział MIE+JAM: „Twarz i jama ustna” (temat-dom ANA-JAM, ANA-MIE bez osobnego rozdziału).
10. 250 pytań „do recenzji”: domykam w F5.

### 9. Pierwotna lista decyzji do F2

1. Kolejność rozdziałów: głowa i szyja najpierw (NER → CZA → NAC → SZY → MIE+JAM), potem OUN/RDZ/OBW, potem reszta.
2. ANA-OGL (15 pytań): połączyć z innym tematem w jeden rozdział czy rozdział „Anatomia ogólna” z 6 krótkimi sekcjami?
3. ANA-RDZ (51) i ANA-ODD (61): pełne rozdziały czy łączyć (RDZ+OUN, ODD+SER)?
4. Strony: druk czy PDF w „(s. N)”?
5. Bochenek T1–T5 jako drugie źródło tam, gdzie repetytorium jest cienkie (SZY, TUL, TRZ). Wymaga to ramki „Uzupełnienie”, czy wystarczy oznaczenie książki przy stronie?
6. Hasła: budujemy nową listę (`ana-<slug>`, `source='entry'`) z podtematów jako surowca, podtematy zostają nietknięte. Docelowo szacuję 400–500 haseł zamiast 765. Pytania dostają hasła przez `pytania`/`pytania_glowne`.
7. Koszt fabryki haseł: według skilla ok. 80 tys. tokenów na hasło, czyli ok. 35–40 mln na całość. Puszczamy temat po temacie?
8. Kolokwia: lista kolokwiów i tematów na każde (do `kolos_scopes`).
9. Ryciny z przedmiotów klinicznych: kopie pod `anatomia` czy odczyt między przedmiotami?
10. 250 pytań „do recenzji”: czy F5 ma je domknąć cytatami z podręcznika/Bochenka, czy czekają na katedrę?
