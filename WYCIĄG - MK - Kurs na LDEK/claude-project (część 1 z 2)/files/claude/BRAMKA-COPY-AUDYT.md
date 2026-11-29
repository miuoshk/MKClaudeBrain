# BRAMKA-COPY-AUDYT — ekran „Wybierz kierunek i rok" (KNNP / Studia)

> Audyt copy zrzutu z 2026-09-02 (konto admina, wszystkie 4 karty w stanie `owned`).
> Fakty: `PRODUKT-MATRYCA.md`. Komponent: `PROMPT-CURSOR-BRAMKA-DOSTEPU.md`.
> Liczby pytań poniżej = stan prod 2026-08-29; w komponencie ładować z bazy, nie hardkodować.

---

## 1. Błędy merytoryczne (do poprawy przed wypuszczeniem na realne konta)

| # | Gdzie | Co jest | Dlaczego źle | Co ma być |
|---|-------|---------|--------------|-----------|
| B1 | price-row owned (wszystkie karty) | „Dostęp opłacony — ważny do egzaminu." | KNNP paid = **45 dni od `granted_at`**, nie „do egzaminu". Placeholder z makiety LDEK przeciekł do KNNP. | „Dostęp aktywny do **17 października 2026**" (data z `getEntitlementExpiresAt`) |
| B2 | price-row owned, karta Rok 2 (free) | „Dostęp opłacony — ważny do egzaminu." | Nikt nic nie opłacił; `free_test` nie wygasa (`expiresAt = null`). | „Dostęp bezpłatny — aktywny." |
| B3 | includes Rok 3 | „Przygotowanie do kolejnego roku" | Pusta obietnica, nic nie znaczy. Rok 3 stoma na prod = farmakologia (1 738) + choroby zakaźne (882). | Nazwać przedmioty po imieniu. |
| B4 | includes Rok 2 | „Pełny dostęp w okresie testowym", „Te same narzędzia co w płatnym" | To copy ceny/stanu, nie zawartości. Student nie dowiaduje się, CO tam jest. | Przedmioty + liczba, a argument „te same narzędzia" zostaje jako 3. bullet. |
| B5 | lede | „darmowy rok **testowy**" | „Testowy" sugeruje: gorsza jakość / zaraz się skończy / beta. Strona publiczna mówi „otwarty za darmo" — niespójność. | „Rok 2 stomatologii jest otwarty za darmo — bez karty." (Jeśli darmowość ma być czasowa: „w roku akademickim 2026/27" — uczciwa presja zamiast mglistego „testowy".) |
| B6 | eyebrow Lekarski | „LEKARSKI" | Strona publiczna: „kierunek lekarski". | „KIERUNEK LEKARSKI" |
| B7 | flaga „Twój rok" | Na Rok 1 | Sprawdzić `profiles.current_year` na koncie testowym — jeśli user jest na roku 2, featured wskazuje zły rocznik. | Featured = rok z profilu; zawsze jedna karta. |
| B8 | brak stanu | `GateCardState = locked \| trial \| owned` | Po 45 dniach karta wraca do `locked` i wygląda jak dla nowego usera. Moment wygaśnięcia to najlepszy moment sprzedażowy (re-purchase) i nie ma dla niego copy. | Dodać `expired` (patrz §3). |

## 2. Problemy copy (nie błędy, ale kosztują konwersję)

1. **Includes są wymienne.** „Sesje adaptacyjne i powtórki" / „Śledzenie postępów na bieżąco" pasują do każdej karty i do każdego konkurenta. Bullet ma odpowiadać na pytanie studenta: *czy jest tu moja anatomia i ile tego jest?* Reguła: bullet 1 = liczba z bazy, bullet 2 = nazwy przedmiotów (najbardziej bolesny pierwszy), bullet 3 = jeden wyróżnik silnika.
2. **„Sesje adaptacyjne"** to nie jest termin z aplikacji. W apce jest „Inteligentna sesja". Jedna nazwa wszędzie.
3. **Lede nie zna stanu.** Osobie, która już zapłaciła, ekran wciąż tłumaczy model płatności. Lede musi być zależny od entitlements (§3).
4. **Dwa konkurujące akcenty.** Złota ramka „Twój rok" na Rok 1 vs. lede zachwalające darmowy Rok 2. Oko nie wie, gdzie iść. Rozwiązanie: ramka = rok użytkownika (zawsze), darmowy Rok 2 dostaje tylko chip; lede wspomina go jednym zdaniem jako „zajrzyj, jak to działa".
5. **CTA „Przejdź do pulpitu" ×4.** Poprawne dla `owned`, ale na karcie trial CTA powinno sprzedawać wejście: „Zacznij za darmo".
6. **Cisza po 45 dniach.** Nigdzie nie ma zdania, co się dzieje z postępem po wygaśnięciu. Student boi się, że straci powtórki → nie kupuje. Jedno zdanie w pasku zaufania rozbraja to.
7. **Brak dowodu.** Pasek zaufania (Stripe · BLIK · Apple Pay) jest logistyką. Brakuje jednej liczby-dowodu. Kandydat z sesji letniej 2026: „4 mln odpowiedzi, trafność użytkowników z ~55% do 80%+" — **zweryfikować przed publikacją** (liczby od Miłosza, nie z zapytania do prod).

## 3. Copy docelowe — per stan

### Nagłówek i lede (zależne od entitlements)

| Stan usera | H1 | Lede |
|---|---|---|
| brak entitlements | Wybierz kierunek i rok | **Rok 2 stomatologii jest otwarty za darmo** — bez karty. Pozostałe roczniki odblokowujesz jedną płatnością na 45 dni. **Bez subskrypcji**, nic nie odnawia się samo. |
| ≥1 owned | Wybierz kierunek i rok | Masz aktywny dostęp: **Stomatologia · Rok 1** (do 17 października). Pozostałe roczniki odblokujesz w każdej chwili — postęp i powtórki są wspólne dla całego konta. |
| ≥1 expired, 0 owned | Wybierz kierunek i rok | Twój dostęp do **Stomatologia · Rok 1** wygasł 17 października. Postęp, powtórki i statystyki czekają — przedłuż, żeby wrócić w to samo miejsce. |

### Chipy (krótkie — layout przy „STOMATOLOGIA" łamie się od ~12 znaków)

locked „Płatny" · trial „Za darmo" · owned „Aktywny" · expired „Wygasł"

### Includes (3 × ≤45 znaków; liczby z bazy, zaokrąglone w dół do setek)

**Stomatologia · Rok 1** (anatomia 1 552 · histologia 1 184 · biofizyka 852 · angielski med. 1 361 · socjologia 64 ≈ 5 000)
- 5 000+ pytań z 5 przedmiotów
- Anatomia, histologia, biofizyka, angielski
- Wyjaśnienie przy każdym pytaniu

**Stomatologia · Rok 2 — za darmo** (fizjologia 933 · mikrobiologia 560 · patomorfologia 576 · narząd żucia 111 ≈ 2 100; `stoma-mikrobio-ju` 465 ukryte; biochemia 0)
- 2 100+ pytań z 4 przedmiotów
- Fizjologia, mikrobiologia, patomorfologia
- Pełna platforma — bez różnic wobec płatnego

**Stomatologia · Rok 3** (farmakologia 1 738 · choroby zakaźne 882 ≈ 2 600)
- 2 600+ pytań: farmakologia i choroby zakaźne
- Farmakologia: największy przedmiot w bazie
- Powtórki z roku 2 zostają na Twoim koncie

**Kierunek lekarski · Rok 1** (anatomia 1 552 · histologia 1 184 · biofizyka 852 · profesjonalizm 608 ≈ 4 100)
- 4 100+ pytań z 4 przedmiotów
- Anatomia, histologia, biofizyka
- Wyjaśnienie przy każdym pytaniu

Uwaga uczciwości: karta Rok 2 nie ma biochemii (0 aktywnych). Nie pisać „przedmioty 2. roku" — pisać nazwy.

### Price-row + CTA

| Stan | Kwota | Nota | CTA |
|---|---|---|---|
| locked | [XX] zł | jednorazowo · 45 dni od zakupu | Odblokuj Rok 1 · 45 dni |
| trial | 0 zł | bez karty · bez daty końca *(lub: w roku 2026/27)* | Zacznij za darmo |
| owned paid | — | Dostęp aktywny do 17 października 2026 | Przejdź do pulpitu |
| owned free | — | Dostęp bezpłatny — aktywny | Przejdź do pulpitu |
| expired | [XX] zł | Wygasł 17 października · postęp zachowany | Przedłuż o 45 dni |

### Pasek zaufania (pod gridem)

🔒 Płatności obsługuje Stripe · BLIK · karta · Apple Pay · Google Pay · Dostęp natychmiast po płatności · **Po wygaśnięciu dostępu postęp i powtórki zostają na koncie.**
Opcjonalny wiersz dowodu (po weryfikacji liczb): „Sesja letnia 2026: 4 mln odpowiedzi. Trafność użytkowników wzrosła z ok. 55% do ponad 80%."

## 4. Na której karcie zależy nam najbardziej

**Stomatologia · Rok 1.** Powody:
1. **Timing.** Rok akademicki startuje 1 października; pierwsze wejściówki z osteologii/histologii to 3.–4. tydzień października. Okno sprzedażowe: 15.09–25.10. Strach roku 1 jest największy i najbardziej płatny.
2. **Największy bank per rocznik** (~5 000 pytań) i przedmioty, które bolą najbardziej (anatomia, histologia).
3. **LTV.** Klient z roku 1 zostaje na rok 2 (za darmo — retencja bez kosztu), rok 3 (płatny), a w 2031 zdaje LDEK. Jeden użytkownik = 5 lat lejka. Rok 3 daje 2 lata, LDEW zero.
4. **Efekt rocznika.** Rok kupuje stadnie: ~10 uczelni ze stomą × ~100–130 osób w roczniku, jedna grupa FB per uczelnia. Jeden starosta = 100 leadów.

**Szybkie pieniądze (równolegle): Stomatologia · Rok 3.** Jeśli ludzie z darmowego roku 2 (2025/26) idą teraz na rok 3 — to najcieplejsze leady na platformie: mają konto, streak, XP i postęp. Copy „Powtórki z roku 2 zostają" + mail/baner „Twój rocznik przeszedł na rok 3 — farmakologia czeka" to konwersja z istniejącej bazy, zero kosztu pozyskania.

**Kierunek lekarski · Rok 1 — opcja z prawie zerowym kosztem.** Treść w 90% wspólna (anatomia/histologia/biofizyka), a roczniki lekarskie są ~8× większe od stomy. Nie robić z tego głównego bohatera (marka = LDEK), ale nie ignorować: osobny landing „/studia", kod rocznika, test na 1–2 uczelniach.

## 5. Jak promować Rok 1 stomatologii (plan lean — jedna osoba)

1. **Trial dopasowany do kupującego.** Darmowy Rok 2 nie jest trialem dla pierwszaka — fizjologia nic mu nie mówi. Otworzyć **jeden temat roku 1 za darmo** (np. osteologia / kości czaszki, ~100 pytań) jako „Wejściówka z osteologii — sprawdź się". To zmiana produktowa (entitlement na temat, nie na rok), ale to jedyny trial, który konwertuje pierwszaka.
2. **Wejście przez starostów i grupy rocznika.** Każda uczelnia ma grupę „Stomatologia 2026 [miasto]". Kod rocznika per uczelnia (SUM26, WUM26…) = pomiar konwersji + rabat grupowy „kup z rokiem". Starosta / PTSS dostaje dostęp za darmo za post w grupie.
3. **Jeden format contentu, codziennie, 5 tygodni.** „Pytanie dnia z anatomii" (IG/TikTok/grupa FB) — screenshot pytania z apki + wyjaśnienie w komentarzu. Zero produkcji, buduje nawyk i pokazuje wyjaśnienia (filar 2 przekazu).
4. **Kotwica ceny w kalendarzu, nie w kawie.** „45 dni — dokładnie do pierwszych kolokwiów". Nie „mniej niż kawa dziennie".
5. **Dowód zamiast opinii.** Liczby z sesji letniej (po weryfikacji) na landingu /studia i w pasku zaufania. Zero zmyślonych testimoniali (zasada z koncepcji strony).

## 6. Poza copy — jedna decyzja produktowa

SKU 45 dni na rocznik trwający 9 miesięcy = 5–6 zakupów w roku, każdy to moment rezygnacji. Rozważyć wariant **„semestr" (do końca sesji zimowej)** obok 45 dni: wyższa cena, mniej churnu, i kopia „do sesji" sama się broni. Kwoty: [DO DECYZJI].
