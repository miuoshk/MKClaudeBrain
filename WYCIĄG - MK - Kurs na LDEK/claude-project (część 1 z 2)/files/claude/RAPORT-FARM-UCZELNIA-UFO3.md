# Farmakologia: bank uczelniany → UFO 3.0 (CZAT 3, 10.10.2026)

## Stan w bazie (prod `unfcpipxraiyacyzqanh`, sprawdzony)
- Pula: 1741 pytań `source='uczelnia'`, FARM-01…19. Aktywnych 1738; 3 nieaktywnych nie ruszałem.
- **1708 pytań ma bloki v3**: `blocks_source='converter'`, `blocks_status='draft'`. Każde `explanation` jest renderem z bloków i zaczyna się od „**Poprawna odpowiedź:**”. Stare wyjaśnienie trigger przeniósł do `explanation_legacy`; to 1708/1708 identyczne z kopią.
- **30 pytań bez bloków** (KONFLIKTY niżej). Mają nadal starą prozę, nic się w nich nie zmieniło.
- Treść pytań (trzon, opcje, klucz) jest nietknięta: 0 różnic wobec kopii.
- Suma kontrolna: md5 z (id:md5 bloków) dla 1708 pytań = `6e67106d3d8de3cdffe1ffd636713c2b`. Jest taka sama w bazie i lokalnie.
- Kopia zapasowa sprzed zmian: `private.questions_backup_farm_uczelnia_20261010` (1741 wierszy). Każdy wsad ma wpis w `question_edits`, więc da się go cofnąć przez `rollback_explanation_blocks(ids)`.

## Jak to powstało
1. **Eksport.** 44 partie po ≤ 50 pytań, z kontrolą md5 każdego wiersza wobec bazy (100%).
2. **Konwersja.** 44 agentów (1 partia = 1 agent), konwerter „ze źródłem”. Pracowali na podręczniku Olszanecki 2023 (53 rozdziały txt ze znacznikami `[s.N]`).
   - Każde pytanie zostało rozwiązane od zera i sprawdzone z podręcznikiem.
   - 10 364 cytaty `dowód:`, wszystkie potwierdzone przez `verify_source`.
   - 752 wiersze `wiedza-ogólna`, 94 `korekta-legacy`: błędy starych wyjaśnień, nieprzeniesione do bloków.
3. **Audyt.** `ufo3_audit --strict` daje 0 FAIL. WARN ma 8 pytań, każdy uzasadniony w PROJEKT; to głównie E11 przy trzonach typu „Wskaż zdanie prawdziwe”.
4. **Skan bloków.** Bez meta-odwołań do podręcznika, katedry ani egzaminu. Jedyny wyjątek to formuła „Klucz egzaminacyjny: …; obecnie: …”.
5. **Ślepy solver.** 176 pytań (10%, po 4 z każdej partii), 4 recenzentów bez dostępu do kluczy. Zgodność z kluczem **173/176 (98,3%)**:
   - FARM-01-060 i FARM-08-053 były już oznaczone jako `spór-klucza`;
   - FARM-06-028 to spór klasyfikacyjny: diltiazem a „grupa werapamilu”. Klucz się broni.
6. **Wsad.** `apply_explanation_blocks(…, 'converter', false)` w `BEGIN; DO … COMMIT;`.
   - DO-blok sprawdza stan przed wsadem (`explanation_blocks IS NULL`, `source='uczelnia'`), a każdy wiersz musi mieć status `applied`. Inaczej `RAISE` i cała partia się wycofuje.
   - Potem kontrola md5 bloków wiersz po wierszu wobec plików lokalnych: 1708/1708 zgodnych.
   - 12 partii trzeba było pociąć na kawałki po 10 pytań, bo duże wywołania zatrzymywał filtr narzędzia. Nic się wtedy nie zapisało częściowo.

## Klucze nieaktualne: 22 pytania, w Wyjaśnieniu formuła „Klucz egzaminacyjny: X; obecnie: Y”
FARM-01-048, 01-082, 16-018 (antybiotyki a antykoncepcja: tylko induktory enzymów, FSRH) · farm-03-007 (alwimopan → PAMORA) · FARM-03-071 (COX-3) · 03-101 (morfina w obrzęku płuc, ESC 2021) · 05-100 (rywaroksaban w HIT) · 06-037 (doksazosyna nie jest pierwszym rzutem, ESH 2023) · 07-066, 07-077 (mipomersen) · 10-055 (triamcynolon w rzucie SM → metyloprednizolon i.v.) · farm-13-009, 13-070, 13-085, 13-102, 13-103 (C. difficile: wankomycyna p.o. / fidaksomycyna) · 13-066 (streptomycyna to II rzut) · 13-119 (klindamycyna w profilaktyce IZW, ESC 2023/AHA 2021) · 14-076 (Ebola) · 14-130 (tafenochina) · 14-152 (boceprewir) · 16-033 (wazopresyna we wstrząsie septycznym).
Lista ze źródłami: `zalaczniki/klucz-nieaktualny.txt`.

## KONFLIKTY: 30 pytań bez bloków, czekają na Twoją decyzję
Każde ma albo klucz sprzeczny z podręcznikiem lub aktualną wiedzą, albo dwie równie obronne odpowiedzi, albo żadnej poprawnej. Pełne uzasadnienia z cytatami są w `zalaczniki/konflikty-wszystkie.txt`.

**Ewidentny błąd klucza, proponuję zmienić klucz**
- FARM-04-062: M1 w węźle zatokowo-przedsionkowym (tam jest M2) → **c (2, 4)**
- farm-13-004: amoksycylina nie daje reakcji disulfiramowej → **c (1, 2)**
- FARM-13-141: NDM nie rozkłada aztreonamu → **a (aztreonam)**
- FARM-14-015: rzęsistkowica w ciąży, klotrimazol jej nie leczy → **a (metronidazol)**
- FARM-14-136: to samo co 14-015 → **d**
- FARM-01-016: tolerancja na nitraty to nie tachyfilaksja (tachyfilaksja trwa minuty, ta tolerancja 12–24 h) → **a (tolerancja farmakodynamiczna)**
- FARM-02-033: H1 I generacji są lekami pierwszego wyboru w wymiotach ciężarnych, więc ciąża nie jest przeciwwskazaniem → **b (II, IV)**
- FARM-13-077, FARM-13-201: zdania łączy „ale”, nie związek przyczynowy → odpowiednio **e** i **b**
- FARM-05-039: HIT z ZTP; podręcznik wprost dopuszcza fondaparynuks → **a**

**Żadna opcja nie jest poprawna, trzeba zmienić treść (klucz zostaje)**
- FARM-01-092: deacetylacja to I faza → opcja b na „Acetylacja”
- FARM-14-138: iwermektyna działa na owsika [s.233] → przeredagować
- FARM-08-057: wszystkie 5 zdań jest prawdziwych → opcja e na fałsz
- FARM-14-083: emtrycytabina działa na WZW B → opcja na „WZW typu C”
- FARM-14-088: „słaba penetracja do tkanek” → „słabo penetruje do OUN”
- FARM-15-022: sukralfat a nerki → przeredagować opcję c
- FARM-17-059: metformina a utlenianie kwasów tłuszczowych → przepisać opcję c

**Dwie obronne odpowiedzi (wymiana dystraktora albo zmiana klucza)**
- FARM-01-012: PI3Kγ jest aktywowana przez βγ białek G
- FARM-02-028: klonidyna też nie przerywa napadu migreny
- FARM-03-076: metadon jest stosowany także w detoksykacji
- farm-05-006: klopidogrel i prasugrel też wiążą P2Y12 nieodwracalnie
- FARM-13-041, FARM-13-104: oktenidyna, płyn Dakina
- FARM-13-233: syntaza dihydrofolianu
- farm-14-013: Fansidar w toksoplazmozie
- FARM-14-039: oporność
- FARM-14-066: terbinafina „tylko miejscowo”
- FARM-14-124, FARM-14-161: pirantel nie jest lekiem pierwszego wyboru w owsicy, są nim albendazol i mebendazol
- FARM-14-166: foskarnet, CMV i HSV oporny na acyklowir

## Do wiadomości (bloki napisane, klucz bez zmian)
- **135 × `spór-klucza`.** Klucz się broni, ale słabo, najczęściej przez nieprecyzyjną opcję: `zalaczniki/spor-klucza.txt`. Siła „wysoka” w dwóch pytaniach:
  - FARM-05-051: ASA „5 dni”, a podręcznik podaje 7–10 dni;
  - FARM-13-095: cyprofloksacyna jako lek „nefrotoksyczny”.
- **867 pytań z wpisem `treść:`.** Propozycje poprawek treści są w `zalaczniki/tresc.txt`. Najczęstsze wady:
  - opcje odwołujące się do liter („A i C”, „wszystkie odpowiedzi prawidłowe”);
  - zestawy stwierdzeń zapisane w jednej linii, przez co nie mogą być `statement_set`;
  - literówki;
  - nazwy leków w formie ChPL zamiast nazw z Olszaneckiego;
  - kilka nieistniejących leków: „chloroksetyna”, „ramiwir”, „opramodil”, „Pentetynat”.
- **Duplikaty.** 59 grup identycznych pytań (119 pytań), lista w `zalaczniki/duplikaty-identyczne.txt`. Prawie identycznych jest dużo więcej (raporty partii). Bloki są napisane dla wszystkich.
- **Błędy druku w podręczniku** (odnotowane w PROJEKT, bloki zgodne z prawdą):
  - [s.178] chinuprystyna/dalfoprystyna A/B;
  - [s.163] „paciorkowce” przy MRSA;
  - [s.170] metronidazol jako I rzut w CDI;
  - [s.704] czynnik V wśród czynników zależnych od witaminy K;
  - [s.711] chrom „200 mg”;
  - [s.364] „WIDAGLIPTYNA”;
  - [s.360] glargina „kwas asparaginowy”;
  - [s.421]/[s.434] kierunek przemiany amoniaku przy laktulozie.

## Otwarte
1. Decyzja w 30 KONFLIKTACH. Po decyzji: UPDATE treści lub klucza, potem bloki dla tych 30 tą samą ścieżką.
2. Przegląd kliniczny 752 wierszy `wiedza-ogólna`, zwłaszcza tam, gdzie klucz stoi na wiedzy spoza podręcznika (np. FARM-05-020/033, 053, 063; FARM-13-030/037; FARM-17-012/017/021/029/038).
3. Zmiana `blocks_status` z `draft` na `reviewed` po Twojej akceptacji, jednym UPDATE dla `blocks_source='converter'` w FARM uczelnia.
4. Opcjonalnie: masowe poprawki treści z pliku `tresc.txt`, zwłaszcza opcje literowe i zestawy stwierdzeń w jednej linii. Wtedy bloki tych pytań trzeba przebudować.


---

## Aktualizacja 10.10 (popołudnie): poprawki treści, wszystkie 1738 pytań z blokami v3

Decyzja właściciela: pytanie ma być poprawne merytorycznie dziś. Wyjaśnienie nie może mówić „X, ale klucz/katedra podaje Y”. Usunięto formułę „Klucz egzaminacyjny: …; obecnie: …” i każde meta-gadanie o kluczu.

**Stan w bazie (sprawdzony):**
- 1738/1738 aktywnych pytań ma bloki v3 (`converter`, `draft`).
- 0 bloków zawiera „klucz”, „egzamin”, „katedra” albo „obecnie:”.
- 2 bloki zawierają słowo „tradycyjny” w sensie merytorycznym: „tradycyjne leki inotropowe”, „tradycyjny podział cefalosporyn”.

**Poprawiono 98 pytań** (`question_edits` ma 98 wpisów before/after, więc da się je cofnąć):
- 30 konfliktów;
- 22 klucze nieaktualne;
- 2 spory o wysokiej sile (FARM-05-051, FARM-13-095);
- 18 pytań, w których bloki mówiły o „kluczu” (samo przepisanie bloków);
- 7 kolejnych spornych pytań wyłapanych po drodze (FARM-13-110, 14-129/159, 14-052, 05-099/104, 14-002);
- duplikaty wszystkich powyższych, z tą samą decyzją.

**Rodzaje zmian:**
- 80 pytań ma zmienioną treść (trzon lub opcje);
- 21 ma zmieniony klucz;
- 18 ma tylko nowe bloki.

**Kontrola jakości:**
- ślepy solver na wszystkich 80 pytaniach ze zmienioną treścią: **80/80 zgodnych z kluczem**;
- po jego uwagach poprawiono jeszcze trzy pytania:
  - FARM-02-028: klucz „metronidazol” był zgadywalny, zamieniony na erenumab, czyli lek tylko do profilaktyki;
  - FARM-13-070 i 13-085: opcja o „eradykacji C. difficile”;
- `verify_source`: 0 niepotwierdzonych cytatów; audyt `--strict`: 0 FAIL, 0 WARN;
- wsad w BEGIN/COMMIT z kontrolą „treść = kopia sprzed zmian”; suma kontrolna 98 wierszy (bloki + treść + klucz) jest taka sama w bazie i lokalnie (`fd740a93…221c`).

Pełna lista zmian, stare → nowe, z uzasadnieniem: `zalaczniki/poprawki-tresci-98.jsonl`.

### Co zostało (opcjonalne, nie blokuje)
1. `blocks_status`: `draft` → `reviewed`, jednym UPDATE, po Twojej akceptacji.
2. Wady formy w puli (ok. 850 pytań): opcje literowe („A i C”, „wszystkie odpowiedzi prawidłowe”), zestawy stwierdzeń w jednej linii, literówki, nazwy ChPL. Merytorycznie pytania są poprawne. Propozycje są w `zalaczniki/tresc.txt`.
3. Duplikaty: 59 grup identycznych pytań. Do decyzji, czy wyłączyć kopie (`is_active=false`).
4. Przegląd kliniczny wierszy `wiedza-ogólna`, czyli faktów spoza Olszaneckiego (wytyczne ESC/ESCMID/FSRH/ASH/CDC).
