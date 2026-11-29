# Lista do weryfikacji merytorycznej — Kasia / Laura
**Data:** 2026-06-04
**Kontekst:** batch flag po pełnej redakcji (fix_redakcja_2026-06-04.sql). 134 pytania zredagowane.
Poniżej **21 pytań**, które wymagają ludzkiego oka — reszta (113) to klucze pewne, wiedza podstawowa.

Priorytet malejąco: NAPRAWIONE > SŁABE ITEMY > NIESPÓJNOŚĆ.

---

## A. PYTANIA PRZEBUDOWANE PRZEZ CLAUDE (4) — najwyższy priorytet
Tu zmieniono OPCJE i/lub KLUCZ, nie tylko styl. Trzeba potwierdzić, że konstrukcja jest OK.

| id | temat | co zrobiono | do sprawdzenia |
|---|---|---|---|
| HIST-03-001 | LSD (lizosomy) | opcja D zmieniona z "krystalizacja kinazy kreatynowej" → "defekt białek błonowych lizosomu"; klucz e (A,B,C,D) | czy "choroba Danona / LAMP-2" jest akceptowalna jako 4. mechanizm LSD na poziomie LDEK |
| ana-trz-140 | żołądek / torba sieciowa | opcja b poprawiona "tylną"→"przednią ścianę"; klucz b | czy sformułowanie opcji b jest teraz jednoznacznie poprawne |
| HIST-13-044 | choroby autoimmunologiczne | opcja e "Goodpasture" → "Mukowiscydoza (CFTR)"; klucz e | czy podmiana na mukowiscydozę jako odpowiedź "nieautoimmunologiczna" jest OK |
| HIST-22-043 | rozwój półkul mózgu | przebudowane wszystkie opcje; klucz zmieniony d→b (trójwarstwowość ściany) | czy nowy zestaw opcji + klucz b jest poprawny dydaktycznie |

---

## B. SŁABE ITEMY — klucz broniony, ale >1 opcja obronna lub kontrowersja (13)
Klucz NIE zmieniony (poza tym co wyżej). Pytanie: czy zostawić, przeredagować pytanie, czy wymienić dystraktor.

| id | temat | problem |
|---|---|---|
| ana-cza-034 | zatoki przynosowe | klucz "brak poprawnej" opiera się na tym, że zatoka klinowa bywa "funkcjonalnie nieparzysta" — sporne |
| ana-nac-041 | szczelina mm. pochyłych | opcja d (żyła podobojczykowa + n. przeponowy) też częściowo prawdziwa obok klucza c |
| ana-trz-039 | tętnice płucne | opcje "dzielą się na segmentowe" i "unaczyniają opłucną trzewną" też prawdziwe; klucz a wybrany jako "najważniejsza cecha" |
| ana-trz-160 | gałęzie osierdziowe | opcja b (t. piersiowa wewnętrzna) też jest źródłem osierdziowym obok klucza a (aorta) |
| ana-trz-167 | torebka nerki | klasyczna odpowiedź to "błona włóknista" (a); klucz d (błona podwłóknista) jest szczegółowy wg Bochenka |
| HIST-02-001 | rozwój trąbki słuchowej | trąbka rozwija się z I KIESZONKI gardłowej, nie z łuku; klucz a (łuk I) jako "najbliższy" |
| HIST-03-038 | białko G | białko G to transduser, nie "efektor"; klucz a wybrany z mizernych opcji (autor: DO WERYFIKACJI) |
| HIST-13-052 | strefa grasiczozależna | śledziona (PALS) też ma strefę T-zależną obok węzła chłonnego (klucz e) |
| mju-zal-189 | przetrwalniki bakteryjne | NAPRAWIONO typo (Clostridium diphtheriae→tetani); potwierdzić że klucz c nadal OK |
| mju-zal-230 | diagnostyka krętków | opcja c (immunofluorescencja DFA) też jest poprawną metodą obok ciemnego pola (klucz d) |
| mju-zal-233 | zmiany jamy ustnej w HIV | klucz a (Sjögren) sporny — w HIV występuje DILS (Sjögren-like); konstrukcja "co NIE jest typowe dla HIV" |
| mju-zal-241 | paciorkowce kieszonek | klucz a (S. anginosus); klasycznie głębokie kieszonki to beztlenowce Gram-ujemne — pytanie zawęża do paciorkowców |
| HIST-19-038 | endometrium fazy wydzielniczej | klucz d (B,C fałszywe) — poprawne, ale warto potwierdzić logikę "które fałszywe" |

---

## C. NIESPÓJNOŚĆ MIĘDZY BATCHAMI (1) — wymaga decyzji obejmującej całą bazę
NIE ruszane w tym fixie.

| id | temat | problem |
|---|---|---|
| ana-trz-069 | powłoki powrózka nasiennego | klucz "e" (powięź podskórna); w INNYM batchu to samo pytanie ma klucz "b" (rozcięgno m. skośnego zewn.). Trzeba ujednolicić standard w CAŁEJ bazie, nie tylko tu. |

---

## Uwaga metodyczna
Wszystkie 134 wyjaśnienia napisane od zera z wiedzy (nie cytaty z podręcznika).
Przy faktach podstawowych pewne; przy detalach (wartości, rzadkie warianty, markery)
zalecana wyrywkowa kontrola ze źródłem. Rollback: rollback_redakcja_2026-06-04.json
