# Mikrobiologia jamy ustnej - kluczowe zagadnienia

## Human

prześledź te wszytskie pytania z zaliczenia mikrobiologii jamy ustnej i mi o tym opiwiedz tak, żebym zrozumiał jak najwiecej (zasada pareto)

[attachment: mju-zal-zaliczenie.md]

## Assistant

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used bash_tool]_

Przejrzałem cały plik — wszystkie 245 pytań. Dobra wiadomość, Miłosz: to **nie są 245 osobne fakty do wkucia**. To jakieś **10 mechanizmów przebranych za 245 pytań**. Egzamin recyklinguje te same idee i te same pułapki w kółko. Jak ogarniesz rdzeń, większość pytań rozwiążesz na zasadzie „przecież to wynika z X", a nie z pamięci.

Zrobiłem Ci z tego porządną ściągę-przewodnik w duchu Pareto: skupiam się na tych ~20% pojęć, które odblokowują ~80% pytań, i wszędzie wypisuję **pułapki**, które ten konkretny egzamin uwielbia. Daj mi chwilę, składam to w jeden plik.

_[Claude used bash_tool]_

**Claude created `mikrobiologia-jamy-ustnej-pareto.md`**

```markdown
# Mikrobiologia jamy ustnej — przewodnik Pareto
### 245 pytań zaliczeniowych sprowadzone do ~10 mechanizmów

Założenie: nie wkuwasz 245 faktów. Uczysz się **kilkunastu maszynek logicznych**, a potem patrzysz na pytanie i mówisz „aha, to jest pytanie typu X, więc odpowiedź wynika z mechanizmu Y". Egzamin recyklinguje te same idee i — co ważniejsze — te same **pułapki**. Pułapki masz w tym dokumencie wypisane osobno, bo to one decydują o punktach.

Czytaj rozdziały po kolei. Rozdziały 1–3 to absolutny rdzeń (jak je ogarniesz, masz ~połowę egzaminu). Reszta to dobudowa.

---

## 0. Mapa egzaminu — gdzie są punkty

Zanim wskoczysz w treść — zobacz, co ile waży. Inwestuj czas proporcjonalnie.

| Blok tematyczny | Ile mniej więcej pytań | Priorytet |
|---|---|---|
| Sterylizacja / dezynfekcja / dekontaminacja | ~35 | wysoki — łatwe punkty, czysta logika |
| Próchnica (cukry, S. mutans, fluor, ksylitol) | ~35 | krytyczny |
| Biofilm i kolonizacja (osłonka, sukcesja, QS) | ~25 | krytyczny |
| Choroby przyzębia (kompleksy, NUG, AA) | ~30 | krytyczny |
| Konkretne rodzaje bakterii (bestiariusz) | ~30 | wysoki — dużo pojedynczych punktów |
| Streptococcus — klasyfikacja i grupy | ~20 | wysoki |
| Ślina i płyn dziąsłowy | ~15 | średni |
| Diagnostyka — podłoża, barwienia | ~20 | wysoki — łatwe, jak ogarniesz „narzędziownik" |
| Wirusy | ~15 | średni — to głównie „obrazki patognomoniczne" |
| Grzyby (Candida) | ~8 | niski, ale tani |
| Ogólna mikrobiologia (budowa, wzrost) | ~12 | niski |

**Wniosek Pareto:** cztery bloki krytyczne (próchnica, biofilm, przyzębie, sterylizacja) to ~135 pytań, czyli ponad połowa. Tu masz mieć żelazną pewność. Reszta to dobieranie punktów.

---

## 1. MASTER KEY — Dwa światy jednej jamy ustnej

To jest **najważniejsza idea w całym przedmiocie**. Jak ją zrozumiesz, kilkanaście pytań rozwiązuje się samo, bo wystarczy zapytać: „o którym świecie jest to pytanie?"

Jama ustna to nie jeden ekosystem. To **dwa przeciwstawne biegunowe światy**, oddzielone linią dziąsła:

```
        NADDZIĄSŁOWO                    PODDZIĄSŁOWO
        (płytka na koronie)             (kieszonka dziąsłowa)
   ─────────────────────────      ─────────────────────────
   substrat:  CUKRY                substrat:  BIAŁKA
   proces:    fermentacja          proces:    proteoliza
              (sacharoliza)                   (gnicie białek)
   produkt:   KWASY organiczne     produkt:   amoniak, aminy,
              (mlekowy, octowy)               siarczki (H2S)
   pH spada:  ~4,5–5,5             pH rośnie: ~7,4–7,8
   tlen:      jest (góra płytki)   tlen:      brak (beztlenowo)
   GŁÓWNY GRACZ: S. mutans         GŁÓWNY GRACZ: P. gingivalis
   CHOROBA:   PRÓCHNICA            CHOROBA:   PERIODONTOZA
   skutek:    demineralizacja      skutek:    niszczenie kolagenu
              szkliwa                         i kości wyrostka
```

Wytłumaczenie „jak dla 6-latka, ale fachowo": na koronie zęba bakterie **jedzą cukier i robią siku w postaci kwasu** — kwas rozpuszcza kamień (szkliwo) = próchnica. W kieszonce pod dziąsłem nie ma cukru, więc bakterie **jedzą białko (kolagen) i robią siku w postaci amoniaku i siarki** — to niszczy więzadła i kość, plus śmierdzi (halitoza) = periodontoza.

**Ciągi przyczynowo-skutkowe, które z tego wynikają:**

- Naddziąsłowo kwaśno → przeżywają tylko bakterie **kwasolubne i kwasotwórcze** (acidofilne/aciduryczne): *S. mutans*, *Lactobacillus*. Stąd to są patogeny **próchnicy**.
- Poddziąsłowo zasadowo i beztlenowo → przeżywają **beztlenowce proteolityczne**: *P. gingivalis*, *Tannerella*, *Treponema*. Stąd to są patogeny **periodontozy**.
- Dlatego *P. gingivalis* rośnie lepiej w pH zasadowym, a *S. mutans* w kwaśnym — to nie przypadek, to ich nisza.

**PUŁAPKA EGZAMINU (klasyk):** w pytaniu o etiologię dostajesz zestaw `S. mutans + Lactobacillus` jako rzekomą przyczynę **zapalenia przyzębia**. To celowe pomylenie dwóch światów. *S. mutans + Lactobacillus = PRÓCHNICA, nigdy przyzębie.* Periodontoza to `P. gingivalis + T. denticola + T. forsythia` (kompleks czerwony — patrz rozdz. 5).

---

## 2. MASTER KEY — Próchnica: to nie cukier, to SACHAROZA

Druga maszynka. Egzamin ma ~35 pytań o próchnicę i wszystkie kręcą się wokół kilku faktów.

### 2.1. Dlaczego akurat sacharoza (a nie „cukier" w ogóle)

Sacharoza to arcyzłoczyńca próchnicy z **trzech niezależnych powodów** — i to potrójne uzasadnienie jest pointą pytania:

1. Jest **fermentowalna** → bakterie robią z niej kwas → spada pH → demineralizacja. (To samo robi glukoza, fruktoza, maltoza — sam ten punkt sacharozy nie wyróżnia.)
2. Jest **jedynym substratem dla glukozylotransferazy (GTF)** *S. mutans* → GTF buduje z niej **glukany (mutany)** — nierozpuszczalny klej, matrycę biofilmu.
3. Dostarcza fruktozę dla **fruktozylotransferazy (FTF)** → **lewan** (zapas energii w płytce).

Skojarzenie: **glukoza i fruktoza tylko zakwaszają. Sacharoza zakwasza I BUDUJE DOM dla bakterii.** Dlatego ma najwyższy potencjał kariogenny.

```
SACHAROZA  ──GTF──►  GLUKANY (glukoza)  → klej, szkielet biofilmu  → S. MUTANS
           ──FTF──►  LEWAN  (fruktoza)  → magazyn energii          → S. SALIVARIUS
```

To rozróżnienie `GTF/glukany/S.mutans` vs `FTF/lewan/S.salivarius` jest testowane wielokrotnie. Zapamiętaj jako parę.

### 2.2. Duet patogenów próchnicy

- **Streptococcus mutans** — **inicjator**. Kwasolubny, sacharozozależny, pierwszy daje spadek pH na zdrowym szkliwie.
- **Lactobacillus acidophilus** — **kontynuator**. Wchodzi później, gdy ubytek sięga zębiny i robi się jeszcze bardziej kwaśno i beztlenowo. Lactobacillus jest skrajnie kwasooporny (przeżyje pH 3,5–4) — dlatego dominuje w **głębokiej próchnicy zębiny**.

Skojarzenie sukcesji: **mutans otwiera drzwi, Lactobacillus wchodzi i demoluje resztę mieszkania.**

### 2.3. Próchnica wg lokalizacji — kto gdzie rządzi

| Lokalizacja | Główny sprawca | Klucz |
|---|---|---|
| Szkliwo (bruzdy, powierzchnie styczne) | **S. mutans** + paciorkowce | krytyczne pH **5,5** |
| Zębina (głęboka) | + **Lactobacillus** | kwasooporny do pH 3,5 |
| Cement korzeniowy | **Actinomyces** (naeslundii, viscosus) + Rothia | krytyczne pH **6,2–6,7** |

**Dlaczego cement koroduje łatwiej:** cement jest słabiej zmineralizowany niż szkliwo → jego **krytyczne pH jest wyższe (6,2–6,7 vs 5,5)** → rozpuszcza go nawet słabszy kwas. Wystarcza kwas octowy/mlekowy *Actinomyces*.

**Próchnica korzenia = choroba seniorów (>60 r.ż.).** Ciąg przyczynowy: wiek → recesja dziąseł → odsłonięcie cementu → cement po raz pierwszy w kontakcie z płytką → próchnica. U dziecka czy 20-latka cement jest jeszcze schowany pod dziąsłem, więc nie ma jak.

### 2.4. Próchnica „specjalna" — wspólny mianownik to SUCHOŚĆ

Pytania o próchnicę ostrą (*rampant caries*) lubią dawać listę grup ryzyka i pytać „która jest podatna" — odpowiedź prawie zawsze brzmi **wszystkie**, bo łączy je jeden mechanizm: **brak ochronnej śliny (kserostomia)** albo **stały kontakt z cukrem**.

- zespół Sjögrena → autoimmunologiczne zniszczenie ślinianek → kserostomia
- radioterapia głowy/szyi → popromienne uszkodzenie ślinianek → kserostomia
- kserostomia polekowa (leki kardiologiczne, antydepresanty)
- **próchnica butelkowa** (*baby bottle caries*) — niemowlę zasypiające z butelką; mleko/sok stale oblewa siekacze górne, a w nocy ślina nie płynie. Obejmuje kilka przednich zębów szczęki.

Pointa: nie ma śliny → nie ma buforu, nie ma spłukiwania, nie ma IgA → próchnica galopuje.

### 2.5. Obrona — fluor, ksylitol, chlorheksydyna (mechanizmy!)

Egzamin pyta nie „czy działa", tylko **jak działa**:

- **Fluor** — hamuje **enolazę**, kluczowy enzym glikolizy bakterii → bakterie nie robią kwasu. Plus: wbudowuje się w szkliwo (fluoroapatyt, twardszy, mniej rozpuszczalny). Skrót: *fluor = inhibitor metaboliczny bakterii + utwardzacz szkliwa.*
- **Ksylitol** — alkohol cukrowy (poliol), którego *S. mutans* **nie potrafi sfermentować**. Bakteria wciąga go do środka, zużywa energię na próbę metabolizmu i… nic. „Jałowy cykl" — bakteria głodzi się sama. Stąd ksylitol jest wręcz **anty-kariogenny**.
- **Chlorheksydyna (CHX)** — kationowy antyseptyk, **uszkadza błonę komórkową** bakterii. Złoty standard, ale: przebarwia zęby i wypełnienia, zaburza smak.

**Substytuty cukru — podział, który egzamin lubi:**
- *intensywne słodziki* — słodzą setki razy mocniej, używane w śladach: **sacharyna, cyklamat, aspartam**.
- *substytuty objętościowe* (bulk) — słodycz jak cukier, dawkowane gram za gram: **sorbitol, ksylitol, mannitol** (poliole). „Objętościowy" = wypełnia objętość jak cukier.

---

## 3. MASTER KEY — Biofilm: kto pierwszy, kto most, kto ostatni

Trzecia maszynka. Płytka nazębna to **biofilm**, a biofilm powstaje wg sztywnego scenariusza. Egzamin testuje każdy etap osobno.

### 3.1. Osłonka nabyta — zanim przyjdą bakterie

Na czyste szkliwo w ciągu **sekund** osadzają się białka śliny — to **osłonka nabyta** (*acquired pellicle*). Jej główny składnik to **białka bogate w prolinę (PRP)** + statheryny, mucyny. Osłonka to **platforma receptorowa** — bakterie nie przyklejają się do szkliwa, tylko do osłonki.

Skojarzenie: szkliwo to gładka ściana, osłonka to **tapeta z rzepami** — dopiero do rzepów łapią się bakterie.

### 3.2. Pięć faz biofilmu

```
1. ADHEZJA ODWRACALNA   → siły FIZYCZNE, niespecyficzne (van der Waalsa,
                          hydrodynamiczne, grawitacja, ruchy Browna).
                          Bakteria może jeszcze odpłynąć. = teoria DLVO
2. ADHEZJA NIEODWRACALNA → ADHEZYNY (fimbrie, lektyny) wiążą się
                          SPECYFICZNIE z receptorami osłonki. Zakotwiczenie.
3. MIKROKOLONIE         → proliferacja, początek matrycy.
4. DOJRZEWANIE          → produkcja EPS, struktura 3D z kanałami wodnymi,
                          quorum sensing. Pełny „dojrzały" biofilm.
5. DYSPERSJA            → komórki odrywają się i lecą kolonizować nowe miejsca.
```

**Teoria DLVO** (Derjaguin-Landau-Verwey-Overbeek) opisuje **fazę 1** — adhezję. To gra dwóch sił: **van der Waalsa przyciągają**, a **elektrostatyka odpycha** (i bakteria, i szkliwo mają ładunek ujemny — minus odpycha minus). Bakteria pokonuje tę barierę na dystansie ~10–20 nm dzięki adhezynom. Skrót: **DLVO = fizyka przyklejania się bakterii.**

**EPS** = *extracellular polymeric substances* — zewnątrzkomórkowy śluz, w którym tonie biofilm (cukry, białka, DNA). Wzmożona synteza EPS to znak **fazy dojrzewania**.

### 3.3. Sukcesja — kto przychodzi w jakiej kolejności

To jest często testowane. Trzy kategorie:

```
PIONIERZY (early colonizers)        MOST              PÓŹNI (late colonizers)
─────────────────────────       ──────────        ──────────────────────
paciorkowce grupy MITIS:         FUSOBACTERIUM     KOMPLEKS CZERWONY:
  S. sanguinis, S. oralis,       (nucleatum)         P. gingivalis
  S. mitis, S. gordonii            łączy             T. denticola
Actinomyces                        pionierów         T. forsythia
Neisseria                          z późnymi
Haemophilus
```

- **Pionierzy** = paciorkowce mitis-group + Actinomyces + Neisseria + Haemophilus. To oni adsorbują się na osłonce jako pierwsi.
- **Most (bridge organism)** = ***Fusobacterium nucleatum***. Nie jest pionierem! Pojawia się w fazie sukcesji i fizycznie spina pionierów z późnymi patogenami (koagregacja).
- **Późni** = kompleks czerwony — beztlenowe patogeny przyzębia.

**PUŁAPKA:** pytanie „który NIE jest pionierem" w zestawie samych paciorkowców + *Haemophilus* + *Fusobacterium*. Studenci wskazują *Haemophilus* jako „dziwnego w towarzystwie" — błąd. *Haemophilus jest prawidłowym pionierem.* Odpowiedź to **Fusobacterium** (most, nie pionier).

Drugie skojarzenie: **powierzchnie styczne (aproksymalne)** — trudno dostępne dla śliny i szczotki, beztlenowo → dominują tam **Actinomyces** (nitkowate, beztlenowe, świetnie się trzymają osłonki).

### 3.4. Quorum sensing — bakterie gadają

Bakterie „liczą się" przez wydzielanie cząsteczek sygnałowych (**autoinduktory**). Gdy stężenie przekroczy próg (**kworum**), cała populacja jednocześnie włącza geny (np. produkcji EPS, zjadliwości).

**To MUSISZ znać — autoinduktory wg Grama:**

| Typ autoinduktora | Kto używa | Dlaczego |
|---|---|---|
| **AHL** (laktony homoseryny, acylowane) | **Gram-UJEMNE** | swobodnie dyfundują przez błonę |
| **Oligopeptydy / AIP** | **Gram-DODATNIE** | potrzebują transportera ABC (peptyd sam nie przejdzie) |
| **AI-2** (furanozylo-borany) | uniwersalne (oba Gram) | „wspólny język" międzygatunkowy |

**PUŁAPKA (klasyczna):** zdanie „AHL to autoinduktory bakterii Gram-DODATNICH" — **fałsz**. AHL = Gram-ujemne. Zamiana Gram na Gram to ulubiona manipulacja egzaminu.

**Quorum quenching** = strategia anty-biofilmowa — celowe zaburzanie tej komunikacji (np. enzymy laktonazy rozkładające AHL).

### 3.5. Dlaczego biofilm jest groźny

Bakterie w biofilmie są **dużo bardziej oporne na antybiotyki i dezynfektanty** niż bakterie planktoniczne (pływające swobodnie) — bo EPS jest barierą, a część komórek w głębi jest spowolniona metabolicznie (a leki celują w aktywny metabolizm). Uwaga na pułapkę: bakterie w biofilmie NIE mają „bardziej zaawansowanego metabolizmu" — wręcz przeciwnie, w głębi są spowolnione.

---

## 4. MASTER KEY — Gram(+) vs Gram(-) i oś tlenu

Dwie proste osie, z których wyprowadzisz dziesiątki pojedynczych pytań typu „wskaż Gram-dodatni" albo „co NIE jest charakterystyczne dla X".

### 4.1. Gram(+) vs Gram(-) — co masz, czego nie masz

```
GRAM-DODATNIA (fioletowa)            GRAM-UJEMNA (różowo-czerwona)
──────────────────────────          ──────────────────────────
GRUBY peptydoglikan                  CIENKI peptydoglikan
kwasy tejchojowe + LIPOTEJCHOJOWE    BŁONA ZEWNĘTRZNA
NIE MA błony zewnętrznej             ma LPS (lipopolisacharyd, endotoksyna)
NIE MA LPS                           NIE ma kwasów tejchojowych
przykład: S. mutans, Actinomyces     przykład: P. gingivalis, Neisseria,
                                     Veillonella, Fusobacterium
```

**Najważniejszy ciąg przyczynowy:** Gram-dodatnia nie ma błony zewnętrznej → **fizycznie nie może mieć LPS**. To rozwiązuje całą serię pytań.

**PUŁAPKA (powtarzalna):** „która cząsteczka NIE jest charakterystyczna dla *S. mutans*" — odpowiedź to **LPS**, bo *S. mutans* jest Gram-dodatni. Antygeny I/II (= PAc = P1 = SpaP — to wszystko **synonimy** tej samej adhezyny!), antygen B, kwas lipotejchojowy — wszystko ma. LPS — nie ma.

Kolor w barwieniu Grama: **fioletowy = dodatni**, **różowy/czerwony = ujemny** (kontrastowa fuksyna/safranina). Jak pytanie mówi „w barwieniu Grama różowo-czerwony" — to od razu Gram-ujemny.

### 4.2. Oś tlenu

| Typ | Co znaczy | Przykłady oralne |
|---|---|---|
| Bezwzględny tlenowiec | musi mieć tlen | — |
| **Bezwzględny beztlenowiec** | tlen go zabija | **Veillonella**, P. gingivalis, Fusobacterium, Treponema, Actinomyces |
| Względny (fakultatywny) | woli tlen, ale poradzi sobie bez | Streptococcus, większość paciorkowców |
| **Kapnofil** | potrzebuje podwyższonego CO2 (5–10%) | **Neisseria, Haemophilus, Capnocytophaga, Aggregatibacter** |

Skojarzenie nisz: **dno kieszonki = beztlenowo**, **język i powierzchnie żujące = tlenowo**. Bakteria mówi Ci, gdzie mieszka.

---

## 5. Choroby przyzębia — kompleksy i ich gwiazdy

~30 pytań. Cała periodontologia mikrobiologiczna stoi na **kompleksach Socranskyego** + kilku konkretnych patogenach.

### 5.1. Kompleksy Socranskyego (1998)

Socransky pokolorował bakterie płytki poddziąsłowej wg tego, jak mocno wiążą się z chorobą:

- **KOMPLEKS CZERWONY** = najgroźniejszy, klasyczna triada przewlekłego periodontitis dorosłych:
  - **Porphyromonas gingivalis** — produkuje **gingipainy** (proteazy cysteinowe Rgp/Kgp) → tnie IgA, kolagen, składniki dopełniacza.
  - **Treponema denticola** — krętek, produkuje **dentilizynę** (proteazę) + jest ruchliwy → wnika do nabłonka.
  - **Tannerella forsythia** (dawniej *Bacteroides forsythus*).
- **KOMPLEKS POMARAŃCZOWY** = prekursor czerwonego, „przygotowuje grunt": **Prevotella intermedia**, **Fusobacterium nucleatum**, Peptostreptococcus. Pomarańczowy rekrutuje czerwony do biofilmu.

Skrót: **czerwony = P.g. + T.d. + T.f.** Wbij sobie ten tercet jak pacierz.

**PUŁAPKA:** w opcjach pojawia się `P. gingivalis + Prevotella intermedia + Peptostreptococcus` — to **pomarańczowy** (z domieszką), nie czerwony. Pełny czerwony musi mieć Treponema i Tannerella.

### 5.2. Aggregatibacter actinomycetemcomitans (AA) — gwiazda agresywnego periodontitis

To kluczowy patogen **dziecięcego / lokalizowanego agresywnego zapalenia przyzębia** (dawne LJP). Jego główny czynnik zjadliwości to:

- **LEUKOTOKSYNA** — białko z rodziny **RTX** (*repeats in toxin*). Robi **pory w błonach leukocytów** (neutrofili, makrofagów) → liza komórek odpornościowych → lokalna immunosupresja → bakteria omija obronę gospodarza. To wyjaśnia agresywny, szybki przebieg.
- dodatkowo **CDT** (*cytolethal distending toxin*) — zatrzymuje cykl komórkowy nabłonka w fazie G2/M.

**Mapa „toksyna → patogen"** (egzamin to miesza):

| Toksyna / enzym | Patogen |
|---|---|
| **Leukotoksyna (RTX)** | **Aggregatibacter actinomycetemcomitans** |
| **Gingipainy (Rgp, Kgp)** | **Porphyromonas gingivalis** |
| **Dentilizyna** | **Treponema denticola** |
| Streptolizyna O | Streptococcus pyogenes (angina — to spoza jamy ustnej) |
| Egzotoksyna A | Pseudomonas aeruginosa |

### 5.3. Dziecięce zapalenie przyzębia — „piątka młodzieżowa"

Etiologia u dzieci/młodzieży: **Aggregatibacter actinomycetemcomitans, Eikenella corrodens, Capnocytophaga, Prevotella intermedia**. Jak pytanie daje listę tych nazw i opcję „wszystkie powyższe" — to prawie zawsze **wszystkie**. Szybka destrukcja kości wokół pierwszych zębów stałych (siekacze, pierwsze trzonowce).

### 5.4. NUG / choroba Vincenta — ostre wrzodziejące zapalenie dziąseł

Klasyczna **triada objawów**:
1. **ból** (silny — to odróżnia od zwykłego zapalenia dziąseł)
2. **krwawienie** przy dotyku
3. **szara pseudobłona** — martwica brodawek międzyzębowych, „kratery" brodawek

**Etiologia = kompleks krętkowo-wrzecionowaty:** *Fusobacterium nucleatum* (bakteria wrzecionowata) **+** *Treponema* (krętki — *T. vincentii*, *T. denticola*). Jak w preparacie widzisz „dużo krętków i bakterii wrzecionowatych" — myśl NUG.

Czynniki sprzyjające — skrót **„SPN": Stres, Palenie, Niedożywienie/immunosupresja.** Leczenie: oczyszczenie + **metronidazol** (lek na beztlenowce).

### 5.5. Ciążowe zapalenie dziąseł

Mechanizm: ciąża → wzrost **estradiolu i progesteronu** → te hormony są **czynnikiem wzrostowym dla *Prevotella intermedia*** (zastępuje nią witaminę K). Stąd główny patogen ciążowego zapalenia dziąseł to **Prevotella intermedia**. Skojarzenie: *hormony ciąży karmią Prevotellę.*

### 5.6. Płyn dziąsłowy (GCF) vs ślina

Płyn dziąsłowy to **przesięk surowicy** sączący się z kieszonki — to nie ślina.

| | Ślina | Płyn dziąsłowy |
|---|---|---|
| pochodzenie | ślinianki | przesięk z naczyń |
| dominująca immunoglobulina | **IgA wydzielnicza** | **IgG** (jak w surowicy) |
| komórki | mało | dużo **neutrofili** |
| białko | mniej | **więcej** |
| odczyn | obojętny/lekko kwaśny | **alkaliczny** (proteoliza → amoniak) |

W kieszonce trawienie białek podnosi pH do **7,4–7,8** — to ten sam mechanizm co w rozdz. 1.

---

## 6. Bestiariusz — kluczowe rodzaje bakterii w pigułce

~30 pytań to „rozpoznaj rodzaj po opisie". Każdy rodzaj ma **jedną cechę-klucz**, która go zdradza. Naucz się kluczy, nie całych opisów.

| Rodzaj / gatunek | Cecha-KLUCZ (po tym poznasz) | Dodatkowo warto |
|---|---|---|
| **Streptococcus mutans** | kwasolubny, GTF → glukany, antygen I/II | inicjator próchnicy szkliwa |
| **Streptococcus salivarius** | FTF → **lewan**, język, wielkie śluzowate kolonie | grupa salivarius |
| **Streptococcus sanguinis/mitis/oralis/gordonii** | grupa **mitis** — pionierzy zdrowej płytki | S. sanguinis antagonizuje S. mutans; ryzyko endocarditis |
| **Streptococcus anginosus** (grupa „milleri") | „abscess-former" — patogen **ropni** | najczęstszy paciorkowiec głębokiej kieszonki |
| **Neisseria** | Gram(-) **tlenowy sacharolityczny ziarniak**, kapnofil, agar czekoladowy | N. subflava → zielonożółty pigment |
| **Veillonella** | Gram(-) **bezwzględny beztlenowiec**, **niesacharolityczna** — je kwas mlekowy | **anty-kariogenna** (zamienia mocny kwas na słabszy) |
| **Actinomyces** | Gram(+) nitkowata beztlenowa pałeczka | próchnica cementu; A. israelii → promienica |
| **Lactobacillus** | skrajnie **kwasooporny** (pH 3,5) | głęboka próchnica zębiny |
| **Fusobacterium** | Gram(-) **wrzecionowata** pałeczka beztlenowa | „most" biofilmu; współsprawca NUG |
| **Capnocytophaga** | kapnofil, proteazy tkankowe | dziecięce zapalenie przyzębia |
| **Haemophilus** | Gram(-) pałeczka, wymaga czynników **X i V** → agar czekoladowy | pionier kolonizacji |
| **Rothia mucilaginosa** | Gram(+) ziarniak, **katalaza-DODATNI**, język, śluz | „the tongue coccus" |
| **Mycoplasma** | **brak ściany komórkowej** (brak peptydoglikanu) | jedyny wyjątek od „bakteria = peptydoglikan" |

**Najważniejsze rozróżnienie diagnostyczne:** **paciorkowce (Streptococcus) są katalaza-UJEMNE.** Jeśli opis mówi „Gram-dodatni ziarniak, **katalaza-dodatni**" — to NIE paciorkowiec (to np. gronkowiec albo Rothia). Test katalazy to pierwsza rozgałęź drzewka diagnostycznego ziarniaków Gram(+).

### Promienica (actinomycosis) — zestaw obrazków patognomonicznych

Częste pytanie. Sprawca: **Actinomyces israelii** (Gram+, beztlenowy, nitkowaty, rozgałęziający się).
- **„lumpy jaw"** — twardy, niebolesny obrzęk szczęki/żuchwy
- **przetoki skórne** z ropą
- **ziarna siarkowe** (*sulfur granules*) — żółtawe agregaty bakterii w ropie, widoczne gołym okiem
- postać **szyjno-twarzowa = 50–70% przypadków**
- hodowla: beztlenowo, agar Schaedlera, 5–7 dni, kolonie „molar tooth"
- leczenie: **penicylina** przez miesiące

**PUŁAPKA:** opcje typu „promienica — Actinomyces odontolyticus" albo „płonica — Actinomyces israelii". To miks poprawnych fragmentów: *A. odontolyticus* to gatunek próchnicowy (nie promienicowy), a *płonica* (szkarlatyna) to choroba paciorkowcowa. Czytaj **całą parę nazwa choroby + patogen** — często poprawna odpowiedź to „żadna z powyższych".

---

## 7. Diagnostyka — narzędziownik (podłoża i barwienia)

~20 łatwych punktów, jeśli ogarniesz, które narzędzie do czego. Myśl o tym jak o skrzynce z narzędziami: każde podłoże/barwienie ma jedno zadanie.

### 7.1. Podłoża hodowlane

| Podłoże | Do czego | Klucz / czynnik |
|---|---|---|
| **Agar czekoladowy** | Haemophilus, Neisseria (wybredne kapnofile) | krwawy **podgrzany** → uwalnia czynniki **X i V** |
| **Agar Chapmana** (mannitolowy) | gronkowce (Staphylococcus) | selektor: **7,5% NaCl**; mannitol = substrat; czerwień fenolowa = wskaźnik pH |
| **Agar MacConkeya** | pałeczki jelitowe Gram(-) | selektor: **sole żółci** |
| **Agar Mueller-Hinton** | **antybiogram** (lekowrażliwość, metoda Kirby-Bauer) | „widzisz Mueller-Hinton → myślisz antybiotyki" |
| **Löwenstein-Jensen, Ogawa, Stonebrink, Middlebrook** | **prątki** (Mycobacterium) | podłoża jajowe/syntetyczne dla mykobakterii |
| **Agar Sabourauda** | **grzyby** (Candida) | niskie pH hamuje bakterie |
| **Agar Schaedlera** | beztlenowce (np. Actinomyces) | hodowla beztlenowa |

**PUŁAPKA (one-letter trap):** w pytaniu o Chapmana pojawia się opcja „**7,5% NaOH**". To wodorotlenek, nie chlorek — zabiłby wszystko. Selektorem jest **NaCl** (chlorek sodu). Czytaj literki.

### 7.2. Barwienia

| Barwienie / metoda | Do czego | Klucz |
|---|---|---|
| **Grama** | podział bakterii | fioletowy = (+), różowy = (–) |
| **Ziehl-Neelsen** | bakterie **kwasooporne** | prątki (Mycobacterium), częściowo Nocardia |
| **Mikroskop ciemnego pola** | **krętki** (Treponema) | krętki za cienkie/bezbarwne do zwykłego barwienia — trzeba je „podświetlić" |
| **Germ tube test** (test filamentacji) | **Candida albicans** | identyfikacja drożdżaka |

Skojarzenie: krętki to „duchy" — w zwykłym mikroskopie ich nie widać, dlatego **ciemne pole** (albo immunofluorescencja).

---

## 8. Wirusy — głównie „obrazki patognomoniczne"

~15 pytań. Wirusologia na tym egzaminie to w 80% **rozpoznawanie znaków rozpoznawczych**. Naucz się par „obrazek → wirus".

| Znak rozpoznawczy | Wirus / choroba |
|---|---|
| **Plamki Koplika** (białe punkty na śluzówce policzka, naprzeciw trzonowców) | **odra** (Measles) — pojawiają się 2–4 dni PRZED wysypką |
| **Ciałka Negriego** (wtręty w neuronach, róg Ammona) | **wścieklizna** (Rabies) — skojarzenie: *Negri = Nerve = Neuron* |
| **Owl-eye cells** („sowie oczy", wtręty wewnątrzjądrowe) | **CMV** (cytomegalia) |
| **Ciałka Cowdry typ A** (wewnątrzjądrowe) | **HSV** (opryszczka) |
| **„Choroba pocałunków"** / mononukleoza (gardło + węzły + splenomegalia + wysypka po ampicylinie) | **EBV** (HHV-4) |

**EBV — warto rozumieć całość:** mononukleoza zakaźna, przenoszona przez ślinę („kissing disease"), nastolatki/młodzi dorośli. Triada: gorączka + zapalenie gardła z nalotem + powiększone węzły. Uwaga na **splenomegalię** (ryzyko pęknięcia śledziony) i **atypowe limfocyty** we krwi. W jamie ustnej EBV daje też leukoplakię włochatą (klasycznie u pacjentów z HIV).

Inne pojęcia: budowa **ikosaedralna** (dwudziestościenna) — typowa np. dla adenowirusów; pierwsza szczepionka (Jenner, 1796, ospa prawdziwa — zawierała wirusa **krowianki**).

---

## 9. Grzyby — Candida w pigułce

~8 tanich punktów. Wszystko kręci się wokół **Candida albicans**.

- **Drożdżak fakultatywnie tlenowy.** Identyfikacja: **germ tube test** (filamentacja) + hodowla na **agarze Sabourauda**.
- **Kandydoza** rozwija się przy spadku odporności: immunosupresja, antybiotykoterapia (zabija konkurencję bakteryjną), kserostomia, cukrzyca. Klinicznie biały, ścierający się nalot.
- **Stomatopatia protetyczna** — zapalenie błony pod płytą protezy. Akryl jest porowaty → biofilm gęstszy, trudniejszy do czyszczenia → po pionierach bakteryjnych wchodzi *Candida*. Skojarzenie: na protezie **pierwsze są paciorkowce** (jak na szkliwie), *Candida* dochodzi **później**, nie jako pionier.
- **Zajady** (kątowe zapalenie warg) — w obrazie mikroskopowym strzępki grzyba w białej błonie kącika ust.

---

## 10. Sterylizacja i dezynfekcja — najłatwiejsze punkty na egzaminie

~35 pytań, a to czysta logika. Tu nie ma co się uczyć na pamięć — trzeba zrozumieć **hierarchię** i kilka liczb.

### 10.1. Trzy pojęcia — hierarchia czystości

```
MYCIE  <  DEZYNFEKCJA  <  STERYLIZACJA
usuwa     zabija formy      niszczy WSZYSTKO,
brud      WEGETATYWNE       łącznie z przetrwalnikami
mechan.   (nie przetrwalniki)
```

- **Dekontaminacja** = pojęcie-parasol, obejmuje **wszystkie trzy** (mycie + dezynfekcja + sterylizacja). Pełna procedura redukcji bioobciążenia sprzętu.
- **Sterylizacja** = najwyższy poziom — zero żywych drobnoustrojów, w tym przetrwalników.
- **Antyseptyka** ≠ dezynfekcja: antyseptyka dotyczy **tkanek żywych** (skóra, błony śluzowe), dezynfekcja — przedmiotów. To częsta pułapka definicyjna.
- **Aseptyka** = postępowanie zapobiegające skażeniu (zapobieganie), w odróżnieniu od zabijania już obecnych drobnoustrojów.

### 10.2. Drabina oporności drobnoustrojów

Im wyżej, tym trudniej zabić. To uzasadnia, dlaczego sterylizacja musi być „mocniejsza" niż dezynfekcja:

```
PRIONY                          ← najbardziej oporne (białko, nie żyje — nie da się "zabić")
przetrwalniki bakterii (spory)
mykobakterie (woskowa ściana)
wirusy bezotoczkowe
grzyby, formy wegetatywne bakterii
wirusy OTOCZKOWE                ← najłatwiejsze (otoczka lipidowa = pięta achillesowa)
```

Skojarzenie: **otoczka lipidowa = słaby punkt** (rozpuszcza ją alkohol, detergent). Dlatego wirus otoczkowy pada od zwykłego środka, a prion przeżyje niejedną sterylizację.

### 10.3. Kontrola sterylizacji — pięć rodzajów, pięć testów

Egzamin daje to jako zadanie na dopasowanie. Zapamiętaj logiką:

| Kontrola czego | Test | Skojarzenie |
|---|---|---|
| **Ekspozycji** | taśmy wskaźnikowe (typ 1) na zewnątrz pakietu | „z zewnątrz" — tylko potwierdza, że pakiet *był* w autoklawie |
| **Biologiczna** | wskaźniki z **organizmem wzorcowym** (przetrwalniki) | „przetrwalnik" — jedyny test potwierdzający **biobójczość** |
| **Pakietu** | wskaźniki chemiczne wewnątrz pakietu | „wewnątrz" — warunki w środku ładunku |
| **Techniczna sterylizatora** | wydruk rejestratora cyklu (T, p, czas) | „wydruk" — parametry fizyczne maszyny |
| **Czystości narzędzi** (przed pakowaniem) | testy na pozostałości **białek** | „białko" — czy mycie usunęło bioładunek |

**Wskaźnik biologiczny** to nośnik zaszczepiony **PRZETRWALNIKAMI** (nie komórkami wegetatywnymi!) szczepu wzorcowego. Logika: spory są najtrudniejsze do zabicia — jeśli zginą one, zginie wszystko. Komórki wegetatywne byłyby za łatwym testem.
- *Geobacillus stearothermophilus* — wzorzec dla **pary wodnej**
- *Bacillus atrophaeus* — wzorzec dla tlenku etylenu, ciepła suchego, plazmy
- (Sporal S — polski wskaźnik biologiczny)

### 10.4. Temperatury metod sterylizacji

Reguła kciuka: **im delikatniejszy materiał, tym niższa temperatura.**

| Metoda | Temperatura | Do czego |
|---|---|---|
| Para wodna (autoklaw) | **121°C** (15–30 min) lub **134°C** (3–7 min) | klasyka, większość narzędzi |
| Parowo-formaldehydowa | 50–65°C | materiały termolabilne |
| Tlenek etylenu (EO) | 37°C lub 55°C | najwrażliwsze (elektronika, polimery) |
| Plazmowa (H2O2) | 40–55°C | szybka, bez toksycznych pozostałości |
| Ciepło suche | **180°C** (lub 160°C/2h, 170°C/1h) | szkło, metal, oleje |

W autoklawie czynnikiem jest **nasycona para wodna pod ciśnieniem**. NIE sterylizuje się w nim materiałów termolabilnych, niektórych tworzyw, materiałów wrażliwych na wilgoć/wysoką temperaturę.

### 10.5. Mechanizmy środków dezynfekcyjnych

Pytania „który działa przez X" — pogrupuj środki wg mechanizmu:

| Mechanizm | Środki |
|---|---|
| **Utlenianie** | nadtlenek wodoru (H2O2), kwas nadoctowy, nadmanganian potasu, chlor, jod |
| **Alkilacja** (blokowanie grup funkcyjnych białek/DNA) | aldehyd glutarowy, formaldehyd, tlenek etylenu |
| **Uszkodzenie błony / denaturacja** | alkohole, fenol, chlorheksydyna, czwartorzędowe sole amoniowe (QAC) |

**Priony** — osobny problem. Zwykła sterylizacja nie wystarcza. Inaktywacja: przedłużony autoklaw w **134°C** + mocne ługi (NaOH) lub podchloryn sodu. Prion to białko — „nie zabijesz", możesz tylko zdenaturować.

**Filtracja** — sterylizacja płynów termolabilnych (np. surowic, roztworów leków) przez **filtry membranowe** (pory ~0,22 µm zatrzymują bakterie). **Tyndalizacja** — sterylizacja frakcjonowana: kilka cykli ogrzewania w odstępach, by zabić kolejno kiełkujące spory.

---

## 11. Ogólna mikrobiologia — to, co spina resztę

Kilkanaście pytań o „bakterię w ogóle". Najważniejsze:

- **Rozmnażanie = podział binarny** (jedna komórka → dwie). Czas generacji od ~20 min (*E. coli*) do ~24 h (prątki). Przykładowe zadanie: „2 bakterie, podwajanie co 20 min, po 2 h" → 6 podwojeń → 2 × 2⁶ = **128**.
- **Sporulacja to NIE rozmnażanie** — to mechanizm **obronny**. Z jednej komórki powstaje **jeden** przetrwalnik (endospora) — forma spoczynkowa odporna na ciepło, wysuszenie, dezynfektanty. To częsta pułapka („bakterie rozmnażają się przez sporulację" = fałsz).
- **Spory tworzą tylko dwa rodzaje Gram(+):** ***Bacillus*** (tlenowiec — wąglik, B. cereus, B. subtilis) i ***Clostridium*** (beztlenowiec — tężec, botulizm, zgorzel, C. difficile).
- **Plazmidy** — pozachromosomowe DNA; niosą m.in. geny **oporności na antybiotyki** (plazmidy R). Nie kodują podstawowych funkcji życiowych (te są na chromosomie).
- **Otoczki** (polisacharydowe, u *B. anthracis* polipeptydowa) — chronią przed fagocytozą, ułatwiają adhezję; czynnik zjadliwości.
- **Peptydoglikan** jest w ścianie praktycznie każdej bakterii — **wyjątek: Mycoplasma** (brak ściany w ogóle).

---

## 12. Ściągawka pułapek — to wkuj na koniec

Egzamin zarabia na tych konkretnych myłkach. Przejrzyj tuż przed wejściem:

1. **S. mutans + Lactobacillus = PRÓCHNICA**, nie zapalenie przyzębia. Przyzębie to kompleks czerwony.
2. **AHL = Gram-UJEMNE.** Oligopeptydy = Gram-dodatnie. Zamiana Grama to ulubiona manipulacja.
3. **S. mutans NIE MA LPS** (jest Gram-dodatni). LPS to wyłącznie Gram-ujemne.
4. **Fusobacterium to MOST, nie pionier** kolonizacji. Pionierzy to mitis-group, Actinomyces, Neisseria, Haemophilus.
5. **Streptococcus = katalaza-UJEMNY.** „Gram+ ziarniak katalaza-dodatni" to NIE paciorkowiec.
6. **GTF → glukany → S. mutans** vs **FTF → lewan → S. salivarius.** Nie pomyl polimerów.
7. **NaCl ≠ NaOH** — selektorem w Chapmanie jest 7,5% **NaCl** (chlorek), nie wodorotlenek.
8. **Wskaźnik biologiczny = przetrwalniki**, nie komórki wegetatywne.
9. **Sporulacja = obrona, nie rozmnażanie.**
10. **Antyseptyka (tkanki żywe) ≠ dezynfekcja (przedmioty).**
11. **S. sanguinis należy do grupy mitis**, NIE do grupy mutans — mimo podobnej nazwy.
12. **Plamki Koplika = odra** (nie różyczka, nie świnka). Ciałka Negriego = wścieklizna.
13. **Krytyczne pH: szkliwo 5,5, cement 6,2–6,7.** Cement rozpuszcza się łatwiej.
14. **Veillonella jest niesacharolityczna** i wręcz **anty-kariogenna** (zjada kwas mlekowy) — mimo że jest w płytce.
15. Przy zadaniach „nazwa choroby + patogen" — czytaj **całą parę**; często poprawna jest „żadna z powyższych".

---

## 13. Plan nauki Pareto — kolejność, nie chaos

Masz ADHD, więc nie „ucz się mikrobiologii" (za duże, mózg się zacina). Rozbij na konkretne sesje z jasnym celem:

**Sesja 1 (rdzeń, ~45 min).** Tylko rozdziały 1–3. Cel: umieć z głowy narysować schemat „dwóch światów" i „pięciu faz biofilmu + sukcesji". Jak to umiesz — masz fundament pod ~50% pytań.

**Sesja 2 (~40 min).** Rozdziały 4–5. Cel: tabela „toksyna → patogen" i tercet kompleksu czerwonego z pamięci. Plus triada NUG.

**Sesja 3 (~30 min).** Rozdział 6 (bestiariusz) — przykryj prawą kolumnę, patrz na klucz, zgadnij rodzaj. Powtarzaj aż 16/16.

**Sesja 4 (~30 min).** Rozdziały 7 + 10 — narzędziownik diagnostyczny i hierarchia sterylizacji. To najłatwiejsze punkty, ale trzeba je raz uporządkować.

**Sesja 5 (~20 min).** Rozdziały 8–9–11 — wirusy, grzyby, mikrobiologia ogólna. Lekko, to głównie skojarzenia.

**Tuż przed egzaminem (~10 min).** Tylko rozdział 12 — ściągawka pułapek. Nic więcej, żeby nie zaśmiecać głowy.

Po każdej sesji zrób jedną rzecz: weź 5 losowych pytań z tego bloku z pliku i sprawdź, czy odpowiadasz „z mechanizmu", a nie zgadujesz. Jak tak — blok zaliczony, idź dalej. Jak nie — wróć do schematu, nie do pojedynczych pytań.

Powodzenia. To naprawdę jest do ogarnięcia w kilka skupionych sesji — 245 pytań wygląda strasznie, ale Ty uczysz się kilkunastu schematów, a nie 245 fiszek.

```

**Claude shared: mikrobiologia-jamy-ustnej-pareto.md**

_[Artifact: mikrobiologia-jamy-ustnej-pareto]_

Gotowe. Przejrzałem wszystkie 245 pytań i zamiast wtypować Ci 245 osobnych faktów (przepis na ścięcie się z ADHD), wyłuskałem **rdzeń: jakieś 10 mechanizmów, które się powtarzają w kółko**.

Najważniejsze rzeczy, które chcę, żebyś wyniósł zanim w ogóle otworzysz plik:

**Pierwsza wielka idea — „dwa światy".** Jama ustna to nie jeden ekosystem, tylko dwa przeciwstawne. Naddziąsłowo: cukier → kwas → próchnica, gracz to *S. mutans*. Poddziąsłowo: białko → amoniak/siarka → periodontoza, gracz to *P. gingivalis*. Jak złapiesz tę oś, kilkanaście pytań rozwiązujesz pytaniem „o którym świecie to jest?". I od razu rozbrajasz ulubioną pułapkę egzaminu — wciskanie Ci `S. mutans + Lactobacillus` jako rzekomej przyczyny zapalenia przyzębia (to zawsze próchnica, nigdy przyzębie).

**Druga — biofilm ma sztywny scenariusz.** Osłonka nabyta → pionierzy (paciorkowce grupy mitis, Actinomyces, Neisseria, Haemophilus) → most (*Fusobacterium*, NIE pionier — to częsta wpadka) → późni (kompleks czerwony). Pięć faz, znana kolejność.

**Trzecia — sterylizacja to czysta logika, najtańsze ~35 punktów na egzaminie.** Hierarchia mycie < dezynfekcja < sterylizacja, drabina oporności (prion na górze, wirus otoczkowy na dole), pięć kontroli. Nic do wkuwania, wszystko do zrozumienia.

W pliku masz to rozpisane na 13 rozdziałów ze schematami, ciągami przyczynowo-skutkowymi i — co najważniejsze dla punktów — **rozdział 12 to czysta ściągawka 15 pułapek**, które ten egzamin recyklinguje (zamiana Gram+/Gram−, NaCl vs NaOH, glukany vs lewan itd.). Plus na końcu konkretny plan nauki rozbity na 5 krótkich sesji, żeby mózg nie dostał zawału na widok „245 pytań".

Jak chcesz, mogę teraz wejść głębiej w dowolny pojedynczy blok (np. zrobić Ci osobny rozkład samych paciorkowców albo całą periodontologię z drzewkami decyzyjnymi), albo przerobić to na fiszki/pytania testowe do auto-sprawdzania. Daj znać, gdzie się najbardziej zacinasz.

## Human

Jakie są wszystkie gram ujemne z tego zakresu? Może będzie łatwiej zapamiętać xd

## Assistant

_[Claude used bash_tool]_

Dobry pomysł — i akurat w mikrobiologii jamy ustnej to działa, bo Gram-ujemnych jest sporo, ale układają się w logiczne paczki. Przeszukałem cały plik. Najpierw najważniejsza sztuczka:

## Trik na skróty: ucz się Gram-DODATNICH, bo jest ich mniej

W jamie ustnej Gram-dodatnie to garstka rodzajów — **„SACL + Rothia"**:
**S**treptococcus, **A**ctinomyces, **C**orynebacterium, **L**actobacillus, + **Rothia** (i beztlenowy ziarniak **Peptostreptococcus**, na protezach jeszcze Staphylococcus/Enterococcus).

**Wszystko inne z jamy ustnej = Gram-ujemne.** Zamiast wkuwać 12 nazw, wkuwasz 5 i robisz „odwrotność". To jest Pareto tego pytania.

## Pełna lista Gram-ujemnych z tego zakresu

Egzamin lubi testować **kształt + Gram naraz**, więc grupuję po morfologii:

| Bakteria | Kształt | Tlen | Gdzie / po co |
|---|---|---|---|
| **Neisseria** (subflava, sicca, mucosa) | ziarniak (dwoinka) | tlenowiec, kapnofil | jedyne **tlenowe sacharolityczne** ziarniaki |
| **Veillonella** (parvula, atypica) | ziarniak | bezwzględny beztlenowiec | je kwas mlekowy, anty-kariogenna |
| **Moraxella / Branhamella catarrhalis** | dwoinka | bezwzględny tlenowiec | drogi oddechowe |
| **Porphyromonas gingivalis** | pałeczka | beztlenowiec | **kompleks czerwony**, gingipainy |
| **Prevotella intermedia** | pałeczka | beztlenowiec | kompleks pomarańczowy, ciążowe gingivitis |
| **Tannerella forsythia** | pałeczka | beztlenowiec | **kompleks czerwony** |
| **Fusobacterium** (nucleatum, sulci) | pałeczka **wrzecionowata** | beztlenowiec | „most" biofilmu, współsprawca NUG |
| **Aggregatibacter actinomycetemcomitans** | ziarniako-pałeczka | kapnofil | leukotoksyna, dziecięce periodontitis |
| **Capnocytophaga** | pałeczka | kapnofil | kieszonka dziąsłowa |
| **Eikenella corrodens** | pałeczka | beztlenowiec/mikroaerofil | dziecięce periodontitis |
| **Haemophilus influenzae** | pałeczka | fakultatywny | czynniki X i V, agar czekoladowy |
| **Campylobacter** | pałeczka **spiralna** | mikroaerofil | oportunista |
| **Treponema** (denticola, vincentii, pallidum) | **krętek** | beztlenowiec | NUG, kiła; *słabo barwi się Gramem* |

**Spoza jamy ustnej, ale w pytaniach się pojawiają** (głównie diagnostyka/oporność): *Enterobacter cloacae, Serratia marcescens, Klebsiella, E. coli, Pseudomonas aeruginosa, Bordetella pertussis* — wszystkie Gram-ujemne pałeczki.

## Dwa skojarzenia, żeby to wbić

**Skojarzenie 1 — „periodontopatogen = prawie zawsze Gram-ujemny".** Cała czarna lista zapalenia przyzębia (czerwony + pomarańczowy kompleks, AA, Capno, Eikenella, Fusobacterium, krętki) to Gram-ujemne. Logika: Gram-ujemne mają **LPS** w błonie zewnętrznej = endotoksynę, która napędza zapalenie. Gram-dodatnie LPS nie mają w ogóle.

**Skojarzenie 2 — ziarniaki Gram-ujemne to TYLKO DWA rodzaje:** Neisseria (tlen) i Veillonella (beztlen). Para antagonistów. Jak w pytaniu masz „Gram-ujemny ziarniak" — to na 95% jedno z tych dwóch. Wszystkie inne ważne Gram-ujemne to pałeczki (albo krętek/wrzeciono).

**Pułapka, którą egzamin uwielbia:** zamiana Gram w zdaniu. Np. *„Fusobacterium to Gram-dodatnia pałeczka"* — fałsz, Gram-ujemna. Albo *„AHL to autoinduktory Gram-dodatnich"* — fałsz, Gram-ujemnych. Jak widzisz słowo „Gram" w zdaniu do oceny prawda/fałsz — sprawdzaj je w pierwszej kolejności.

Chcesz, to zrobię analogiczną rozpiskę Gram-dodatnich albo dorzucę to jako osobny rozdział do tamtego pliku ze ściągą.

## Human

Weź mi zrób ściągę: bakteria + czy gram czy nie + jakaś cecha charakterystyczna typu ze vestibularis rozkłada ureaze, pierwsi kolonizatorzy i wszystko inne, co można zrobić i co się przyda

## Assistant

_[Claude used bash_tool]_

Jasne — robię z tego pełną ściągę „bakteria → Gram → cecha-klucz". Zbieram fakty z całego pliku (245 pytań), grupuję tak, żeby się samo układało w głowie, i na końcu dorzucam tabele przekrojowe (kto produkuje co, kto w jakim kompleksie, kolonizatorzy itd.).

**Claude created `sciaga-bakterie-mikrobiologia.md`**

```markdown
# Ściąga: bakterie jamy ustnej — Gram + cecha-klucz

Zasada korzystania: dla każdej bakterii masz **jedną cechę-zdrajcę** — to po niej ją poznasz w pytaniu opisowym. Kolumna „Gram/kształt" mówi też o tlenie skrótem: `bzgl. beztlen.` = bezwzględny beztlenowiec, `fakult.` = fakultatywny, `kapnofil` = lubi 5–10% CO2.

Notacja: **G+** = Gram-dodatnia (fioletowa), **G−** = Gram-ujemna (różowa).

---

## 1. STREPTOCOCCUS — paciorkowce (wszystkie G+, ziarniaki, katalaza-UJEMNE, fakultatywne)

Katalaza-ujemność to cecha całego rodzaju — jak opis mówi „katalaza-dodatni ziarniak G+", to NIE paciorkowiec.

### Grupa mutans (kariogenne)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **S. mutans** | G+ ziarniak, fakult. | **inicjator próchnicy szkliwa**; GTF → **glukany**; antygen I/II; kwasolubny i kwasotwórczy; serotypy u ludzi: **c (najczęstszy), e, f** |
| **S. sobrinus** | G+ ziarniak | grupa mutans, kariogenny; razem z mutans |
| S. cricetus, S. rattus, S. ferus, S. macacae, S. downei | G+ ziarniak | pozostałe gatunki grupy mutans (7 razem) |

### Grupa mitis (pionierzy zdrowej płytki, „viridans")

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **S. sanguinis** | G+ ziarniak | **pionier** zdrowej płytki; **antagonista S. mutans**; pierwszy kolonizator akrylu protezy; ryzyko infekcyjnego zapalenia wsierdzia |
| **S. mitis** | G+ ziarniak | pionier osłonki nabytej; ma neuraminidazę odsłaniającą receptory galaktozylowe |
| **S. oralis** | G+ ziarniak | komensal, kwasochwiejny; bardzo podobny do S. mitis |
| **S. gordonii** | G+ ziarniak | **koagreguje z Actinomyces** — „pomost" pierwszych kolonizatorów |

> Cała grupa mitis **NIE produkuje** glukanów ani lewanu (brak EPS-polimerów).

### Grupa salivarius

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **S. salivarius** | G+ ziarniak | FTF → **lewan**; **grzbiet języka**; wielkie śluzowate kolonie na agarze z sacharozą |
| **S. vestibularis** | G+ ziarniak | **wytwarza UREAZĘ + H2O2**; **przedsionek jamy ustnej** (vestibulum); α-hemoliza |

### Grupa anginosus (= dawna „milleri")

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **S. anginosus** | G+ ziarniak, kapnofil | **„abscess-former"** — patogen **ropni** (mózg, wątroba, płuca); małe kolonie; najczęstszy paciorkowiec głębokiej kieszonki poddziąsłowej |
| S. constellatus, S. intermedius | G+ ziarniak | pozostałe dwa gatunki grupy anginosus |

### Paciorkowce chorobotwórcze (spoza komensalnej flory ust)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **S. pyogenes** | G+ ziarniak | **grupa A Lancefield (GAS)**; β-hemoliza; **streptolizyna O** (odczyn ASO); angina, szkarlatyna, róża |
| **S. pneumoniae** | G+ dwoinka („lancet") | **wrażliwy na optochinę + rozpuszczalny w żółci**; otoczka (>90 serotypów); **niesklasyfikowany w Lancefield**; α-hemoliza |
| **S. agalactiae** | G+ ziarniak | **grupa B Lancefield**; zakażenia noworodków |

> Lancefield do zapamiętania: **A = pyogenes, B = agalactiae, D = enterokoki, pneumoniae = niesklasyfikowany, viridans = brak grupy.**

---

## 2. INNE GRAM-DODATNIE PAŁECZKI / NITKOWATE

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Actinomyces israelii** | G+ nitkowata pałeczka, bzgl. beztlen. | **PROMIENICA**; **ziarna siarkowe**; „lumpy jaw"; agar Schaedlera, kolonie „molar tooth"; **NIE kwasooporny** (różni od Nocardii) |
| **Actinomyces naeslundii / viscosus** | G+ nitkowata pałeczka, beztlen. | **próchnica cementu korzeniowego**; wczesny kolonizator (24–72h); fimbrie do osłonki nabytej |
| **Lactobacillus** (acidophilus, casei) | G+ pałeczka, fakult./mikroaerofil | **skrajnie kwasooporny** (przeżyje pH 3,5); **głęboka próchnica zębiny**; katalaza-ujemny; **NIE sporuje** |
| **Corynebacterium matruchotii** | G+ pałeczka | morfologia **„szczotki do probówek"** (test tube brush); tworzy struktury **„kolby kukurydzy"** (corn cob) z paciorkowcami |
| **Rothia mucilaginosa** (dawniej *Stomatococcus*) | G+ ziarniak | **katalaza-DODATNI ziarniak izolowany z języka**; produkuje śluz, kleiste kolonie |
| **Rothia dentocariosa** | G+ pałeczka/nitkowata | współudział w próchnicy cementu (obok Actinomyces) |
| **Eubacterium** | G+ pałeczka, beztlen. | komensal beztlenowy płytki poddziąsłowej |

---

## 3. GRAM-DODATNIE ZIARNIAKI SPOZA STREPTOCOCCUS

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Staphylococcus aureus** | G+ ziarniak (grona) | **katalaza-DODATNI + koagulaza-DODATNI**; rośnie na agarze Chapmana (7,5% NaCl), fermentuje mannitol |
| **Staphylococcus epidermidis** | G+ ziarniak | katalaza+, **koagulaza-UJEMNY**; skóra; infekcje na ciałach obcych |
| **Peptostreptococcus anaerobius** | G+ ziarniak, **bzgl. beztlen.** | jedyny G+ ziarniak będący bezwzględnym beztlenowcem; ropnie zębopochodne i okołowierzchołkowe |
| **Enterococcus faecalis** | G+ ziarniak | jelito; **przetrwałe infekcje kanałów korzeniowych** (endodoncja); rośnie w żółci i NaCl, bardzo oporny |

---

## 4. GRAM-DODATNIE SPORUJĄCE (jedyne dwa rodzaje robiące przetrwalniki!)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Bacillus** (anthracis, cereus, subtilis) | G+ pałeczka, **tlenowiec**, sporująca | sporujący **TLENOWIEC**; *B. anthracis* — wąglik, otoczka **polipeptydowa** |
| **Bacillus atrophaeus** | G+ pałeczka sporująca | **wskaźnik biologiczny** sterylizacji EO / ciepła suchego / plazmy |
| **Geobacillus stearothermophilus** | G+ pałeczka sporująca | **wskaźnik biologiczny** sterylizacji **parą wodną** (134°C) |
| **Clostridium** (tetani, botulinum, perfringens, difficile) | G+ pałeczka, **bzgl. beztlen.**, sporująca | sporujący **BEZTLENOWIEC**; tężec / botulizm / zgorzel / rzekomobłoniaste zapalenie jelit |

---

## 5. GRAM-UJEMNE ZIARNIAKI (tylko trzy rodzaje — łatwe!)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Neisseria** (subflava, sicca, mucosa) | G− dwoinka, **tlenowiec**, kapnofil | jedyne **tlenowe sacharolityczne** ziarniaki ust; oksydaza-dodatnie; agar czekoladowy; **N. subflava → zielonożółty pigment** |
| **Veillonella** (parvula, atypica) | G− ziarniak, **bzgl. beztlen.** | **niesacharolityczna** — je **kwas mlekowy**, robi z niego słabsze kwasy → **anty-kariogenna** |
| **Moraxella / Branhamella catarrhalis** | G− dwoinka, **bzgl. tlenowiec** | **asacharolityczna** (różni od Neisserii); >90% produkuje **β-laktamazy**; brak pigmentu |

> Neisseria chorobotwórcze: **N. meningitidis** — zapalenie opon, **zespół Waterhouse'a-Friderichsena** (krwotok do nadnerczy); **N. gonorrhoeae** — rzeżączka, fermentuje tylko glukozę.

---

## 6. GRAM-UJEMNE PAŁECZKI — PERIODONTOPATOGENY (czarna lista przyzębia)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Porphyromonas gingivalis** | G− pałeczka, bzgl. beztlen. | **KOMPLEKS CZERWONY**; **gingipainy** (Rgp/Kgp); **asacharolityczna**; czarno-pigmentowana na agarze krwawym; rośnie na hemie |
| **Tannerella forsythia** | G− pałeczka, bzgl. beztlen. | **KOMPLEKS CZERWONY**; dawniej *Bacteroides forsythus* |
| **Treponema denticola** | G− krętek, bzgl. beztlen. | **KOMPLEKS CZERWONY**; **dentilizyna**; ruchliwy, wnika do nabłonka |
| **Prevotella intermedia** | G− pałeczka, bzgl. beztlen. | **kompleks pomarańczowy**; **ciążowe zapalenie dziąseł** (karmiona estradiolem/progesteronem); czarno-pigmentowana |
| **Fusobacterium nucleatum** | G− **wrzecionowata** pałeczka, bzgl. beztlen. | **„most" biofilmu** (bridge organism); współsprawca **NUG** razem z krętkami |
| **Fusobacterium sulci** | G− wrzecionowata pałeczka | izolowana ze **szczeliny dziąsłowej** (sulcus) |
| **Aggregatibacter actinomycetemcomitans** | G− **ziarniako-pałeczka**, kapnofil | **LEUKOTOKSYNA (RTX)** + CDT; **dziecięce/agresywne zapalenie przyzębia**; niszczy neutrofile |
| **Capnocytophaga** (gingivalis, ochracea) | G− pałeczka, **kapnofil** | „capno" = lubi CO2; ruch ślizgowy; kieszonka dziąsłowa; *C. canimorsus* — psie ugryzienie |
| **Eikenella corrodens** | G− pałeczka, mikroaerofil | **„koroduje" agar** — kolonie z wżerami/dołkami; dziecięce periodontitis; grupa HACEK |

---

## 7. GRAM-UJEMNE PAŁECZKI — INNE (diagnostyka, oportunizm, choroby ogólne)

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Haemophilus influenzae** | G− pałeczka, fakult., kapnofil | wymaga **czynnika X (hemina) i V (NAD)** → **agar czekoladowy**; **satelityzm** wokół S. aureus |
| **Campylobacter** (jejuni, rectus) | G− pałeczka **spiralna** („mewka") | mikroaerofil; biegunka zakaźna (jejuni), w jamie ustnej oportunistycznie |
| **Bordetella pertussis** | G− pałeczka | krztusiec; rośnie tylko na podłożu **Bordet-Gengou** |
| **Enterobacter cloacae** | G− pałeczka, fakult. | *Enterobacteriaceae*; patogen szpitalny, grupa **ESKAPE**; AmpC β-laktamaza |
| **Serratia marcescens** | G− pałeczka, fakult. | *Enterobacteriaceae*; **czerwony pigment — prodygiozyna**; zakażenia szpitalne |
| **Klebsiella pneumoniae** | G− pałeczka | gruba **otoczka śluzowa**; zapalenie płuc, infekcje szpitalne |
| **Escherichia coli** | G− pałeczka, fakult. | modelowa bakteria; agar MacConkeya (sole żółci) |
| **Pseudomonas aeruginosa** | G− pałeczka, tlenowiec | **egzotoksyna A** (blokuje EF-2); niebieskozielona piocyjanina; grupa ESKAPE |
| **Bacteroides fragilis** | G− pałeczka, bzgl. beztlen. | dominant **flory jelitowej**; oddzielony taksonomicznie od Porphyromonas/Prevotella |
| **Simonsiella** | G− pałeczka | rzadki komensal jamy ustnej |

---

## 8. KRĘTKI (Treponema) — G−, ale słabo barwią się Gramem

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Treponema denticola** | krętek (technicznie G−) | periodontopatogen, kompleks czerwony (patrz wyżej) |
| **Treponema vincentii** | krętek | współsprawca **NUG** (choroba Vincenta) razem z Fusobacterium |
| **Treponema pallidum** | krętek | **kiła** (syphilis); zmiany w jamie ustnej |

> Krętki są za cienkie do zwykłego Grama → obserwacja w **mikroskopie ciemnego pola** lub immunofluorescencją.

---

## 9. KWASOOPORNE I ATYPOWE

| Bakteria | Gram/kształt | Cecha-KLUCZ |
|---|---|---|
| **Mycobacterium tuberculosis** | kwasooporny prątek | **barwienie Ziehl-Neelsena**; podłoże **Löwenstein-Jensen**; kwasy mikolowe w ścianie; wolny wzrost (~24h generacja) |
| **Nocardia asteroides** | częściowo kwasoodporna, nitkowata | **TLENOWA** (różni od Actinomyces, który beztlenowy); nokardioza u immunosupresyjnych |
| **Mycoplasma** | **brak ściany komórkowej** | **brak peptydoglikanu** → naturalna oporność na β-laktamy; jedyny wyjątek od reguły „bakteria = peptydoglikan"; kolonie „sadzonego jaja" |

---

## 10. GRZYBY (nie bakterie — „Gram" się nie stosuje)

| Drobnoustrój | Typ | Cecha-KLUCZ |
|---|---|---|
| **Candida albicans** | drożdżak | **germ tube test DODATNI** (filamentacja); podłoże **Sabourauda**; **stomatopatia protetyczna**, zajady, kandydoza rzekomobłoniasta |
| **Candida glabrata** | drożdżak | **nie tworzy strzępków** (germ tube ujemny); fakultatywny tlenowiec |

---

# CZĘŚĆ PRZEKROJOWA — „co się przyda"

Tu nie chodzi o pojedynczą bakterię, tylko o **wzorce między nimi**. Egzamin to uwielbia.

## A. Sukcesja biofilmu — kto kiedy przychodzi

```
0–24h   PIONIERZY        → paciorkowce grupy mitis (S. sanguinis,
        (early)            S. mitis, S. oralis, S. gordonii)
                           + Neisseria + Veillonella + Haemophilus
24–72h  WCZEŚNI          → Actinomyces, Corynebacterium, Capnocytophaga
~72h    MOST (bridge)    → Fusobacterium nucleatum
>1 tydz PÓŹNI            → kompleks czerwony: P. gingivalis,
        (kieszonka)        T. denticola, T. forsythia
```

Kluczowa pułapka: **Fusobacterium NIE jest pionierem** — jest mostem. Pierwsi to paciorkowce mitis + Neisseria.

## B. Kompleksy Socranskyego (patogeny przyzębia wg ryzyka)

| Kompleks | Skład | Znaczenie |
|---|---|---|
| **Czerwony** | P. gingivalis, T. denticola, T. forsythia | najgroźniejszy, przewlekły periodontitis |
| **Pomarańczowy** | Prevotella intermedia, Fusobacterium nucleatum, Peptostreptococcus | prekursor czerwonego |
| **Zielony** | Aggregatibacter actinomycetemcomitans, Capnocytophaga, Eikenella | dziecięce/agresywne periodontitis |

## C. Kto produkuje jaki polimer zewnątrzkomórkowy (z sacharozy)

| Polimer | Enzym | Producent |
|---|---|---|
| **Glukany** (mutany) — szkielet biofilmu | GTF (glukozylotransferaza) | **S. mutans** |
| **Lewan** — magazyn energii | FTF (fruktozylotransferaza) | **S. salivarius** (też S. vestibularis — nie!, vestibularis NIE robi lewanu) |

Uwaga: w grupie salivarius lewan produkuje **tylko S. salivarius**; S. vestibularis NIE — to ulubiona pułapka pokrewieństwa.

## D. Kto produkuje jaką toksynę / enzym zjadliwości

| Toksyna / enzym | Producent |
|---|---|
| **Leukotoksyna (RTX)** + CDT | Aggregatibacter actinomycetemcomitans |
| **Gingipainy** (Rgp, Kgp) | Porphyromonas gingivalis |
| **Dentilizyna** | Treponema denticola |
| **Streptolizyna O** | Streptococcus pyogenes |
| **Egzotoksyna A** | Pseudomonas aeruginosa |
| **Toksyna błonicza** (ADP-rybozylacja EF-2) | Corynebacterium diphtheriae |

## E. Producenci pigmentu (pytania „barwnik")

| Kolor | Bakteria |
|---|---|
| **zielonożółty** | Neisseria subflava |
| **czarny** (na agarze krwawym, z hemu) | Porphyromonas gingivalis, Prevotella intermedia |
| **czerwony** (prodygiozyna) | Serratia marcescens |
| niebieskozielony (piocyjanina) | Pseudomonas aeruginosa |

## F. Testy biochemiczne — kto dodatni

| Test | Dodatni u | Po co |
|---|---|---|
| **Katalaza** | gronkowce, Rothia, Neisseria | odróżnia **paciorkowce (ujemne)** od gronkowców i Rothii |
| **Koagulaza** | S. aureus | odróżnia S. aureus od S. epidermidis |
| **Oksydaza** | Neisseria, Moraxella | odróżnia Neisseriaceae od Enterobacteriaceae |
| **Ureaza** | S. vestibularis, Proteus | rozkład mocznika → NH3 → wzrost pH (antypróchnicowo) |
| **Kwasooporność (ZN)** | Mycobacterium, częściowo Nocardia | identyfikacja prątków |

## G. Kto na jakim podłożu rośnie

| Podłoże | Dla kogo | Klucz |
|---|---|---|
| Agar czekoladowy | Haemophilus, Neisseria | krew podgrzana → czynniki X i V |
| Agar Chapmana | Staphylococcus | selektor 7,5% NaCl |
| Agar MacConkeya | pałeczki jelitowe G− | selektor: sole żółci |
| Mueller-Hinton | antybiogram (wszystkie) | metoda Kirby-Bauer |
| Löwenstein-Jensen / Ogawa | Mycobacterium | podłoża jajowe |
| Sabourauda | Candida i grzyby | niskie pH hamuje bakterie |
| Schaedlera | beztlenowce (Actinomyces) | hodowla beztlenowa |
| Bordet-Gengou | Bordetella pertussis | krztusiec |

## H. Szybkie skojarzenia mnemoniczne

- **G+ w jamie ustnej = „SACL + R"**: Streptococcus, Actinomyces, Corynebacterium, Lactobacillus, Rothia (+ Peptostreptococcus). Reszta = G−.
- **Ziarniaki G− = tylko 3**: Neisseria (tlen), Veillonella (beztlen), Moraxella (tlen). Wszystkie inne ważne G− to pałeczki/krętki/wrzeciono.
- **Sporują tylko 2 rodzaje**: Bacillus (tlenowiec), Clostridium (beztlenowiec) — oba G+.
- **Próchnica wg lokalizacji**: szkliwo → S. mutans; zębina → + Lactobacillus; cement → Actinomyces + Rothia.
- **Nazwa zdradza siedlisko**: salivarius → ślina/język; vestibularis → przedsionek; sulci → szczelina dziąsłowa; gingivalis → dziąsło.
- **Patognomoniczne morfologie**: ziarna siarkowe → A. israelii; test tube brush / corn cob → C. matruchotii; coffee bean → Neisseria; wrzeciono → Fusobacterium; spirala → Treponema/Campylobacter.

## I. Najczęstsze pułapki Gram (do oceny prawda/fałsz)

Egzamin manipuluje przez zamianę Gram albo kształtu. Sprawdzaj te dwa parametry w pierwszej kolejności:

- Fusobacterium → G− (nie G+)
- P. gingivalis → G− **pałeczka** (nie ziarniako-pałeczka, nieruchliwa)
- S. mutans → G+ ziarniak, fakultatywny (nie beztlenowa nitkowata)
- Lactobacillus → G+, katalaza-ujemny, **bez spor**
- Veillonella → G− ziarniak (mimo że ziarniak — jest G−)
- AHL (autoinduktory QS) → bakterie G− (nie G+; G+ używają oligopeptydów)
- LPS → tylko G−; LTA/kwasy tejchojowe → tylko G+

```

**Claude shared: sciaga-bakterie-mikrobiologia.md**

_[Artifact: sciaga-bakterie-mikrobiologia]_

Gotowe. Masz pełną ściągę — ~70 drobnoustrojów, każdy z kolumną **Gram/kształt** i **cechą-kluczem** (tą jedną rzeczą, po której go poznasz w pytaniu opisowym, dokładnie w stylu „vestibularis → ureaza").

Jak to jest poukładane:

**Część 1 (rozdziały 1–10) — katalog.** Bakterie pogrupowane tak, żeby się uczyły paczkami, a nie losowo: paciorkowce wg grup (mutans / mitis / salivarius / anginosus), potem pozostałe G+, ziarniaki G−, periodontopatogeny G−, krętki, kwasooporne, grzyby. W każdej tabeli trzecia kolumna to esencja — np. *Eikenella corrodens → „koroduje agar"*, *AA → leukotoksyna RTX*, *S. anginosus → abscess-former*.

**Część 2 — tabele przekrojowe, czyli „co się przyda".** To jest ta część, o którą Ci chodziło z „wszystko inne":
- **sukcesja biofilmu** — kto pionier, kto most, kto późny (z osią czasową)
- **kompleksy Socranskyego** — czerwony / pomarańczowy / zielony
- **kto produkuje jaki polimer** (glukany vs lewan), **jaką toksynę**, **jaki pigment**
- **testy biochemiczne** — kto katalazo/koagulazo/oksydazo/ureazo-dodatni
- **kto na jakim podłożu rośnie**
- **mnemoniki** + osobna lista **pułapek Gram** do zdań prawda/fałsz

Dwie rzeczy warte uwagi, bo to częste myłki:
- *S. vestibularis* robi ureazę i H2O2, ale **lewan robi tylko S. salivarius** — mimo że są w tej samej grupie. Twój przykład z ureazą był strzałem w dziesiątkę, to dokładnie ten typ pułapki pokrewieństwa.
- „Kolba kukurydzy" (corn cob) — w ściądze przypisałem ją do *Corynebacterium matruchotii* (klasyka podręcznikowa, i tak sugeruje pytanie o matruchotii w Twoim pliku). Ale uczciwie: w jednym pytaniu z Twojego zestawu (to o *F. sulci*) klucz przypisuje corn cob do *Treponema denticola*. Źródło samo sobie tu trochę przeczy — jakby corn cob wyskoczył przy *Treponema*, to wiedz, że to dyskusyjne.

Chcesz, mogę z tego zrobić wersję „odwróconą" do auto-sprawdzania (cecha → zgadnij bakterię), albo zbić to w fiszki.

## Human

Forma na długopis = lity tekst bez enterów i nagłówków, pojęcia boldem, nazwy bakterii bold i kursywa, skróty i skrótowce

## Assistant

**Claude created `sciaga-na-dlugopis.md`**

```markdown
**SKRÓTY:** G+ Gram-dod., G− Gram-ujem., zarn. ziarniak, pał. pałeczka, dwoin. dwoinka, beztl. beztlenowiec, bzgl. bezwzględny, fakult. fakultatywny, tlen. tlenowiec, kapn. kapnofil (5–10% CO2), mikroaer. mikroaerofil, prób. próchnica, kompl. kompleks, kolon. kolonizator, nds naddziąsłowy, pds poddziąsłowy, ju jama ustna, hemol. hemoliza, katal. katalaza, oksyd. oksydaza, koag. koagulaza. **PACIORKOWCE** — wszystkie **G+ zarn., katal.-UJEMNE, fakult.** (katal.+ zarn. G+ → to NIE paciorkowiec). **Grupa mutans** (kariogenne): ***S. mutans*** = **inicjator prób. szkliwa**, GTF→**glukany**, **antygen I/II**, kwasolubny+kwasotwórczy, serotypy u ludzi c/e/f; ***S. sobrinus*** kariogenny (grupa 7 gatunków). **Grupa mitis** (pionierzy, viridans, **BEZ polimerów EPS**): ***S. sanguinis*** = **pionier zdrowej płytki + antagonista S. mutans**, 1. kolon. akrylu protezy, ryzyko zapalenia wsierdzia; ***S. mitis*** = pionier osłonki nabytej, ma neuraminidazę; ***S. oralis*** = komensal kwasochwiejny; ***S. gordonii*** = **koagreguje z Actinomyces**. **Grupa salivarius**: ***S. salivarius*** = FTF→**lewan**, **grzbiet języka**, wielkie śluzowate kolonie na agarze z sacharozą; ***S. vestibularis*** = **wytwarza UREAZĘ + H2O2**, **przedsionek ju** (vestibulum), α-hemol. **Grupa anginosus (=dawna milleri)**: ***S. anginosus*** = **„abscess-former"** (ropnie mózgu/wątroby/płuc), najczęstszy paciorkowiec głębokiej kieszonki pds, kapn., małe kolonie; ***S. constellatus***, ***S. intermedius***. **Paciorkowce chorobotwórcze**: ***S. pyogenes*** = **grupa A Lancefield (GAS)**, β-hemol., **streptolizyna O** (odczyn ASO), angina/szkarlatyna/róża; ***S. pneumoniae*** = dwoin. lancetowata, **wrażliwy na optochinę + rozpuszczalny w żółci**, otoczka >90 serotypów, **niesklasyfik. w Lancefield**, α-hemol.; ***S. agalactiae*** = **grupa B**, zakażenia noworodków. **Lancefield:** A=pyogenes, B=agalactiae, D=enterokoki, pneumoniae=niesklas., viridans=brak grupy. **INNE G+ PAŁ./NITKOWATE:** ***Actinomyces israelii*** = G+ nitkowata pał. beztl., **PROMIENICA**, **ziarna siarkowe**, „lumpy jaw", agar Schaedlera/kolonie „molar tooth", **NIE kwasooporny**; ***A. naeslundii/viscosus*** = G+ nitkowate pał. beztl., **prób. cementu korzeniowego**, wczesny kolon. (24–72h), fimbrie; ***Lactobacillus*** (acidophilus, casei) = G+ pał., **skrajnie kwasooporny (pH 3,5)**, **głęboka prób. zębiny**, katal.-ujemny, **NIE sporuje**; ***Corynebacterium matruchotii*** = G+ pał., morfologia **„szczotki do probówek" (test tube brush)**, tworzy **„kolby kukurydzy" (corn cob)** z paciorkowcami; ***Rothia mucilaginosa*** (dawniej *Stomatococcus*) = **G+ zarn. KATALAZO-DODATNI z języka**, śluz/kleiste kolonie; ***Rothia dentocariosa*** = współudział w prób. cementu; ***Eubacterium*** = G+ pał. beztl. komensal pds. **G+ ZARN. SPOZA STREPTO:** ***Staphylococcus aureus*** = G+ zarn. (grona), **katal.+ i koag.+**, agar Chapmana (7,5% NaCl), fermentuje mannitol; ***S. epidermidis*** = katal.+, **koag.-UJEMNY**, skóra/ciała obce; ***Peptostreptococcus anaerobius*** = jedyny **G+ zarn. będący BZGL. BEZTL.**, ropnie zębopochodne; ***Enterococcus faecalis*** = G+ zarn., jelito, **przetrwałe infekcje kanałów korzeniowych**, rośnie w żółci+NaCl, oporny. **G+ SPORUJĄCE** (jedyne 2 rodzaje robiące przetrwalniki!): ***Bacillus*** (anthracis/cereus/subtilis) = G+ pał. sporująca **TLENOWIEC**, *B. anthracis* otoczka **polipeptydowa**; ***B. atrophaeus*** = **wskaźnik biolog.** sterylizacji EO/ciepła suchego/plazmy; ***Geobacillus stearothermophilus*** = **wskaźnik biolog.** sterylizacji **parą wodną (134°C)**; ***Clostridium*** (tetani/botulinum/perfringens/difficile) = G+ pał. sporująca **BZGL. BEZTL.**, tężec/botulizm/zgorzel/rzekomobłoniaste zap. jelit. **G− ZARN.** (tylko 3 rodzaje!): ***Neisseria*** (subflava/sicca/mucosa) = G− dwoin., **TLENOWIEC kapn.**, jedyne **tlenowe sacharolityczne** zarn. ju, **oksyd.+**, agar czekoladowy, ***N. subflava*** → **zielonożółty pigment**, ***N. meningitidis*** → zap. opon + **zespół Waterhouse'a-Friderichsena**, ***N. gonorrhoeae*** → rzeżączka; ***Veillonella*** (parvula/atypica) = G− zarn. **BZGL. BEZTL.**, **NIESACHAROLITYCZNA — je kwas mlekowy** → słabsze kwasy → **anty-kariogenna**; ***Moraxella/Branhamella catarrhalis*** = G− dwoin. **BZGL. TLENOWIEC**, **asacharolityczna**, >90% produkuje **β-laktamazy**, brak pigmentu. **G− PAŁ. PERIODONTOPATOGENY (czarna lista przyzębia):** ***Porphyromonas gingivalis*** = G− pał. beztl., **KOMPL. CZERWONY**, **gingipainy (Rgp/Kgp)**, **asacharolityczna**, czarny pigment na agarze krwawym, rośnie na hemie; ***Tannerella forsythia*** = G− pał. beztl., **KOMPL. CZERWONY** (dawniej *Bacteroides forsythus*); ***Treponema denticola*** = G− krętek beztl., **KOMPL. CZERWONY**, **dentilizyna**, ruchliwy; ***Prevotella intermedia*** = G− pał. beztl., **kompl. pomarańczowy**, **ciążowe zap. dziąseł** (rośnie na estradiolu/progesteronie), czarny pigment; ***Fusobacterium nucleatum*** = G− **wrzecionowata** pał. beztl., **„MOST" biofilmu (bridge organism)**, współsprawca **NUG** z krętkami; ***F. sulci*** = G− wrzecionowata pał., **szczelina dziąsłowa (sulcus)**; ***Aggregatibacter actinomycetemcomitans*** = G− **ziarniako-pał.**, kapn., **LEUKOTOKSYNA (RTX) + CDT**, **dziecięce/agresywne zap. przyzębia**, niszczy neutrofile; ***Capnocytophaga*** (gingivalis/ochracea) = G− pał. **kapn.**, ruch ślizgowy, kieszonka pds, *C. canimorsus* → psie ugryzienie; ***Eikenella corrodens*** = G− pał. mikroaer., **„koroduje" agar** (kolonie z wżerami), dziecięce periodontitis, grupa HACEK. **G− PAŁ. INNE:** ***Haemophilus influenzae*** = G− pał. fakult. kapn., wymaga **czynnika X (hemina) + V (NAD)** → **agar czekoladowy**, **satelityzm** wokół *S. aureus*; ***Campylobacter*** (jejuni/rectus) = G− pał. **spiralna („mewka")**, mikroaer., biegunka zakaźna; ***Bordetella pertussis*** = G− pał., krztusiec, podłoże **Bordet-Gengou**; ***Enterobacter cloacae*** = G− pał. fakult. (*Enterobacteriaceae*), patogen szpitalny, grupa **ESKAPE**, AmpC β-laktamaza; ***Serratia marcescens*** = G− pał. fakult., **czerwony pigment — prodygiozyna**; ***Klebsiella pneumoniae*** = G− pał., gruba **otoczka śluzowa**; ***Escherichia coli*** = G− pał. fakult., agar MacConkeya; ***Pseudomonas aeruginosa*** = G− pał. tlen., **egzotoksyna A** (blokuje EF-2), piocyjanina; ***Bacteroides fragilis*** = G− pał. beztl., dominant flory **jelitowej**; ***Simonsiella*** = G− pał., rzadki komensal ju. **KRĘTKI** (G−, ale słabo barwią się Gramem — obserwacja w **ciemnym polu**/immunofluorescencją): ***Treponema denticola*** (kompl. czerwony, wyżej); ***T. vincentii*** = współsprawca **NUG** (choroba Vincenta); ***T. pallidum*** = **kiła**. **KWASOOPORNE/ATYPOWE:** ***Mycobacterium tuberculosis*** = kwasooporny prątek, **barwienie Ziehl-Neelsena**, podłoże **Löwenstein-Jensen**, kwasy mikolowe, wolny wzrost; ***Nocardia asteroides*** = częściowo kwasoodporna, nitkowata, **TLENOWA** (różni od beztl. Actinomyces), nokardioza u immunosupres.; ***Mycoplasma*** = **BRAK ŚCIANY KOMÓRKOWEJ → brak peptydoglikanu**, oporna na β-laktamy, kolonie „sadzonego jaja", jedyny wyjątek od reguły „bakteria=peptydoglikan". **GRZYBY** (nie bakterie, „Gram" się nie stosuje): ***Candida albicans*** = drożdżak, **germ tube test DODATNI** (filamentacja), podłoże **Sabourauda**, **stomatopatia protetyczna**/zajady/kandydoza rzekomobłoniasta; ***Candida glabrata*** = **nie tworzy strzępków** (germ tube ujemny), fakult. **SUKCESJA BIOFILMU:** 0–24h **PIONIERZY** = paciorkowce mitis (*S. sanguinis/mitis/oralis/gordonii*) + *Neisseria* + *Veillonella* + *Haemophilus*; 24–72h **WCZEŚNI** = *Actinomyces*, *Corynebacterium*, *Capnocytophaga*; ~72h **MOST** = *Fusobacterium nucleatum*; >1 tydz. **PÓŹNI** (kieszonka) = kompl. czerwony — *P. gingivalis*, *T. denticola*, *T. forsythia* (pułapka: ***Fusobacterium*** to MOST, NIE pionier!). **KOMPLEKSY SOCRANSKYEGO:** **czerwony** = *P. gingivalis* + *T. denticola* + *T. forsythia* (przewlekły periodontitis); **pomarańczowy** = *Prevotella intermedia* + *F. nucleatum* + *Peptostreptococcus* (prekursor czerwonego); **zielony** = *A. actinomycetemcomitans* + *Capnocytophaga* + *Eikenella* (dziecięce periodontitis). **POLIMERY z sacharozy:** **glukany (mutany)** przez **GTF** → ***S. mutans***; **lewan** przez **FTF** → ***S. salivarius*** (UWAGA: *S. vestibularis* z tej samej grupy lewanu NIE robi). **TOKSYNY/ENZYMY ZJADLIWOŚCI:** **leukotoksyna (RTX)+CDT** → *A. actinomycetemcomitans*; **gingipainy (Rgp/Kgp)** → *P. gingivalis*; **dentilizyna** → *T. denticola*; **streptolizyna O** → *S. pyogenes*; **egzotoksyna A** → *P. aeruginosa*; **toksyna błonicza** (ADP-rybozylacja EF-2) → *C. diphtheriae*. **PIGMENTY:** zielonożółty → *N. subflava*; czarny (z hemu, agar krwawy) → *P. gingivalis*, *Prevotella intermedia*; czerwony (prodygiozyna) → *S. marcescens*; niebieskozielony (piocyjanina) → *P. aeruginosa*. **TESTY BIOCHEM.:** **katal.+** → gronkowce, *Rothia*, *Neisseria* (odróżnia od katal.-ujemnych paciorkowców); **koag.+** → *S. aureus* (odróżnia od *S. epidermidis*); **oksyd.+** → *Neisseria*, *Moraxella* (odróżnia Neisseriaceae od Enterobacteriaceae); **ureaza+** → *S. vestibularis* (mocznik→NH3→wzrost pH, antypróchnicowo); **kwasooporność (ZN)** → *Mycobacterium*, częściowo *Nocardia*. **PODŁOŻA:** agar czekoladowy = *Haemophilus*+*Neisseria* (krew podgrzana → czynniki X+V); Chapman = gronkowce (selektor 7,5% NaCl); MacConkey = pał. jelitowe G− (sole żółci); Mueller-Hinton = antybiogram Kirby-Bauer; Löwenstein-Jensen/Ogawa = prątki; Sabouraud = grzyby; Schaedler = beztl./Actinomyces; Bordet-Gengou = *Bordetella*. **MNEMONIKI:** G+ w ju = **„SACL+R"** = *Streptococcus*, *Actinomyces*, *Corynebacterium*, *Lactobacillus*, *Rothia* (+*Peptostreptococcus*) — reszta G−; **zarn. G− = tylko 3** = *Neisseria* (tlen), *Veillonella* (beztl.), *Moraxella* (tlen); **sporują tylko 2** = *Bacillus* (tlen), *Clostridium* (beztl.); **prób. wg lokalizacji** = szkliwo→*S. mutans*, zębina→+*Lactobacillus*, cement→*Actinomyces*+*Rothia*; **nazwa zdradza siedlisko** = salivarius→ślina/język, vestibularis→przedsionek, sulci→szczelina, gingivalis→dziąsło; **morfologie patognomoniczne** = ziarna siarkowe→*A. israelii*, test tube brush/corn cob→*C. matruchotii*, coffee bean→*Neisseria*, wrzeciono→*Fusobacterium*, spirala→*Treponema*/*Campylobacter*. **PUŁAPKI GRAM (prawda/fałsz):** *Fusobacterium*→G− (nie G+); *P. gingivalis*→G− pał. nieruchliwa; *S. mutans*→G+ zarn. fakult. (nie beztl. nitkowata); *Lactobacillus*→G+, katal.-ujemny, **bez spor**; *Veillonella*→G− (mimo że zarn.); **AHL** (autoinduktory QS)→bakterie **G−** (G+ używają oligopeptydów/AIP, AI-2 uniwersalny); **LPS** tylko G−, **LTA/kwasy tejchojowe** tylko G+.

```

**Claude shared: sciaga-na-dlugopis.md**

_[Artifact: sciaga-na-dlugopis]_

Gotowe — wersja „na długopis". Cała treść w jednym litym bloku, zero nagłówków i enterów, **pojęcia boldem**, ***bakterie bold + kursywą***, skróty wszędzie gdzie się dało (G+/G−, zarn., pał., beztl., bzgl., fakult., kapn., prób., kompl. itd.).

Na początku masz legendę skrótów, więc jak będziesz przepisywać na papier, rozszyfrujesz wszystko. Strukturę trzymają **boldowane etykiety w tekście** (PACIORKOWCE, G− ZARN., SUKCESJA BIOFILMU, PUŁAPKI GRAM…) — zamiast nagłówków, tak jak chciałeś.

Praktyczna uwaga do przepisywania: ten blok to ok. 1100 słów. Na standardową kartkę A4 drobnym maczkiem wejdzie, ale jak ściąga ma być mała (np. ćwiartka), to albo tnij część przekrojową (toksyny/pigmenty/podłoża zostaw, resztę odpuść), albo daj znać — zrobię wersję „mini" okrojoną do absolutnego rdzenia.

Jakbyś chciał, mogę też złożyć to do PDF już sformatowane w dwie kolumny drobną czcionką (gotowe do druku i wycięcia) — wtedy nie musisz przepisywać ręcznie.
