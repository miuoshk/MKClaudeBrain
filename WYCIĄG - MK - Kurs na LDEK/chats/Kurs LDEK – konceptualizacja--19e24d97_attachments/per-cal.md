---
id: per-cal
nazwa: "Kliniczna utrata przyczepu CAL"
aliasy: [CAL, Clinical Attachment Loss, Clinical Attachment Level, utrata przyczepu łącznotkankowego, utrata przyczepu klinicznego, poziom przyczepu klinicznego, kliniczne położenie przyczepu]
przedmiot: ldew-periodontologia
temat: PER-05
typ: pomiar
B: true
strony: "57, 62"
poza_podrecznikiem: false
powiazane:
  - { id: per-ppd, relacja: para, opis: "PD liczy od brzegu dziąsła, CAL od CEJ" }
  - { id: per-recesja, relacja: czesc, opis: "przy recesji CAL = PD + recesja" }
  - { id: per-kieszonka-przyzebna, relacja: zob, opis: "utrata przyczepu odróżnia ją od kieszonki rzekomej" }
  - { id: per-kieszonka-rzekoma, relacja: roznicuj, opis: "głęboko, ale bez utraty przyczepu" }
  - { id: per-bl, relacja: para, opis: "radiologiczny odpowiednik: utrata kości" }
  - { id: per-algorytmy-efp, relacja: zob, opis: "CAL zastępuje RTG, gdy zdjęcia brak" }
pytania: [per-05-028, per-05-029, per-05-034, cem-d13s2-118, cem-d14s1-109, per-05-026]
karty: [per-05-k010, per-05-k011]
status: szkic
wersja: "0.1"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> CAL to odległość **od połączenia szkliwno-cementowego (CEJ) do dna kieszonki**. Punkt startu jest stały, więc CAL pokazuje rzeczywistą utratę przyczepu niezależnie od tego, gdzie akurat leży brzeg dziąsła.

## Jak się mierzy (s. 57)

- Sonda idzie wzdłuż długiej osi zęba, w kontakcie z jego powierzchnią, z siłą 0,25 N.
- W pierwotnie zdrowym przyzębiu sonda nie wyczuwa CEJ, czyli przeskoku z gładkiego szkliwa na chropowaty cement.
- Gdy CEJ jest widoczne, mierzy się wprost od CEJ do dna kieszonki.
- Gdy dziąsło zakrywa CEJ, robi się pomiar pomocniczy: odległość od CEJ (wyczutego sondą) do brzegu dziąsła odejmuje się od PD.

## Trzy położenia brzegu dziąsła

| Brzeg dziąsła względem CEJ | Wzór | Relacja |
|---|---|---|
| dowierzchołkowo (recesja, CEJ widoczne) | CAL = PD + recesja | CAL > PD |
| na poziomie CEJ | CAL = PD | CAL = PD |
| dokoronowo (CEJ zakryte, np. obrzęk lub rozrost) | CAL = PD − odległość CEJ–brzeg dziąsła | CAL < PD |

Przykłady z pytań:

- PD 5 mm, CAL 7 mm → recesja 2 mm.
- PD 7 mm, CAL 9 mm → brzeg dziąsła 2 mm dowierzchołkowo od CEJ, czyli recesja 2 mm.

## Kiedy utrata CAL nie oznacza zapalenia przyzębia (s. 62)

Algorytm 2 EFP każe wykluczyć przyczyny czysto miejscowe:

- zmiany endo-perio,
- pionowe złamanie korzenia,
- próchnicę,
- nieprawidłową pozycję lub zatrzymanie trzeciego zęba trzonowego.

Gdy radiogramu o dobrej jakości brak, CAL jest parametrem, na którym opiera się stwierdzenie zapalenia przyzębia.

> [!LANCUCH] Skąd bierze się utrata przyczepu
> Przewlekłe zapalenie w przyzębiu → destrukcja włókien łącznotkankowych przyczepionych do cementu → nabłonek łączący przesuwa się dowierzchołkowo → dno kieszonki schodzi poniżej CEJ → CAL robi się większy od zera. W zapaleniu dziąseł ten ciąg się nie uruchamia, dlatego dno zostaje na CEJ.

> [!ANALOGIA] Kreska na filarze
> CEJ to kreska wymalowana na filarze mostu. Woda (dziąsło) może się podnieść albo opaść, a kreska stoi. CAL mówi, ile dna ubyło pod kreską. PD mówi tylko, ile jest od lustra wody do dna.

> [!PULAPKA] Co łatwo pomylić
> - **„CAL zawsze większy od PD".** Tylko przy recesji, czyli gdy CEJ jest widoczne. Nazwa choroby ani typ ubytku kości tego nie przesądzają: w zapaleniu przyzębia dziąsło może nadal zakrywać CEJ.
> - **CAL mniejszy od PD.** Tak jest przy brzegu dziąsła położonym dokoronowo od CEJ, na przykład w rozroście.
> - **Punkt odniesienia.** CEJ, a nie brzeg dziąsła i nie linia śluzówkowo-dziąsłowa.
> - **CAL to nie recesja.** CAL obejmuje razem kieszonkę i recesję. Recesja to różnica CAL − PD.

> [!POZA] Poza podręcznikiem
> - Konsensus 2017 ocenia stadium po **międzyzębowym** CAL w miejscu największej utraty: stadium I 1–2 mm, stadium II 3–4 mm, stadia III i IV 5 mm i więcej. Tabela 5.1 podręcznika podaje dla stadium II „2–3 mm", co jest niezgodne z konsensusem.
> - Definicja przypadku zapalenia przyzębia wymaga międzyzębowej utraty CAL przy co najmniej 2 zębach niesąsiadujących. W podręczniku zdanie o zębach niesąsiadujących (s. 62) jest zredagowane niejasno.

> [!SPRAWDZ]
> 1. PD 6 mm, brzeg dziąsła leży 2 mm dokoronowo od CEJ. Ile wynosi CAL?
> 2. PD 3 mm, recesja 4 mm. Ile wynosi CAL?
> 3. Kiedy CAL jest zawsze większy od PD?

> [!ODPOWIEDZ]
> 1. 6 − 2 = 4 mm.
> 2. 3 + 4 = 7 mm. Płytka kieszonka nie wyklucza dużej utraty przyczepu.
> 3. Gdy jest recesja, czyli brzeg dziąsła leży dowierzchołkowo od CEJ.

## Źródła

- Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 57, 62, 64.
- Tonetti M.S., Greenwell H., Kornman K.S. Staging and grading of periodontitis: Framework and proposal of a new classification and case definition. J Periodontol 2018;89(Suppl 1):S159–S172.

## Uwagi redakcyjne (nie do publikacji)

- Definicja, pomiar pomocniczy i lista przyczyn miejscowych: z tekstu rozdziału 5, sprawdzone z nim.
- Tabela trzech położeń to moje uporządkowanie tego, co podręcznik opisuje słownie; wiersz „CAL = PD" wynika z definicji, w książce nie jest wypisany.
- Przykłady liczbowe pochodzą z pytań cem-d14s1-109 i per-05-034.
- Blok „Poza podręcznikiem" podaję z pamięci, do sprawdzenia przez recenzenta. Poprawne wartości stadiów powinny mieć swoje hasło w PER-04.
- Łańcuch to moje objaśnienie patomechanizmu, nie cytat z rozdziału 5.
