# PROMPT CURSOR — Rework bramki dostępu „Wybierz kierunek i rok" (LDEK + LDEW)

> Wklej do Cursora w całości. Makieta klikalna (stan docelowy):
> https://claude.ai/code/artifact/381abdd0-2756-41fa-8ff7-00fd443c4f8d
> W makiecie na dole jest panel „Podgląd stanów" — pokazuje kartę w stanie kupionym. Panelu NIE implementujesz.

```
Zadanie: redesign ekranu wyboru kierunku i roku (bramka płatności przed pulpitem).
Ten sam komponent obsłuży docelowo 3 pricingi Kursu na LDEW — projektuj pod
reużywalność, nie pod jeden ekran.

Makieta pokazująca docelowy wygląd i stany (klikalna):
https://claude.ai/code/artifact/381abdd0-2756-41fa-8ff7-00fd443c4f8d

ZASADA NADRZĘDNA: to jest KOMPONENT, nie strona. Ekran to cienki wrapper,
który mapuje dane (roczniki + entitlements użytkownika) na listę propsów.
Jeśli kusi Cię hardkodowanie czterech kart w JSX — wróć do tego akapitu.

── 1. Komponent ────────────────────────────────────────────────────────────

PricingGate (server) + PricingGateCard (client, bo hover/click):

type GateCardState = 'locked' | 'trial' | 'owned';

interface GateCard {
  kierunek: string;          // "Stomatologia" | "Lekarski" — z danych, nie z enuma
  rok: string;               // "Rok 1"
  state: GateCardState;
  featured?: boolean;        // złota ramka + flaga "Twój rok"
  price?: { amount: string; note: string };   // brak przy owned
  includes: string[];        // 3 pozycje, max ~45 znaków każda
  stripePriceId?: string;    // tylko dla locked
  href?: string;             // dla trial/owned → pulpit
}

Reużycie w LDEW: ta sama para komponentów, inne dane wejściowe. Żadnych
"if (product === 'ldew')" w środku komponentu — różnice produktowe żyją
w loaderze danych, nie w UI.

── 2. Design tokens (dopisz do Tailwind v4 @theme, nie inline) ─────────────

--bg:         #0B1D16   tło ekranu (+ radial glow #143427 za nagłówkiem)
--surface:    #112620   karta (gradient 172deg od #163026 do #112620)
--line:       #24443A   bordery; #1B382E podziały wewnątrz karty
--ink:        #F3EFE3   tekst; --ink-dim #A7BCAF; --ink-faint #6E8579
--gold:       #D9B45B   akcent; --gold-hi #EED9A0; tekst na złocie #241A05
--trial:      #7FD6B4   chip roku testowego
--owned:      #9BC98F   chip "Aktywny"
radius kart: 18px; CTA: 12px

Jeżeli w projekcie istnieją już zmienne o tych rolach (sprawdź globals /
theme) — użyj istniejących i tylko uzupełnij brakujące. Fonty: te, których
apka już używa dla nagłówków serif i body sans (makieta używa Playfair
Display + Poppins jako stand-inów — NIE dodawaj nowych fontów, jeśli apka
ma swoje).

── 3. Anatomia karty (kolejność pionowa, flex column) ──────────────────────

1. wiersz: eyebrow kierunku (caps, letterspacing .18em, --ink-faint)
   + chip stanu po prawej (flex-wrap: wrap, chip może zejść niżej)
   - locked: ikona kłódki, "Płatny", złotawy (#CDB77E / border #4A3F22)
   - trial:  "Testowy", kolor --trial
   - owned:  ptaszek, "Aktywny", kolor --owned
2. tytuł serif ~30px: "Rok 1"
3. lista includes: 3 pozycje, ptaszki w kolorze stanu, border-top #1B382E
4. price-row (margin-top: auto — dociąga do dołu, karty w gridzie równe):
   - locked: "297 zł" serif bold + nota "jednorazowo · dostęp do egzaminu"
   - trial:  "0 zł" + "pełny dostęp w okresie testowym"
   - owned:  bez ceny, tylko "Dostęp opłacony — ważny do egzaminu."
5. CTA full-width:
   - locked: złoty gradient (120deg, --gold-hi → --gold → #C9A245),
     tekst "Odblokuj dostęp", ciemny tekst #241A05, glow shadow
   - trial/owned: ghost (border --line), "Przejdź do pulpitu"

featured: border 1px transparent + podwójny background (padding-box surface,
border-box złoty gradient 160deg) — technika z makiety, NIE outline.
Flaga "Twój rok" absolute -11px nad kartą. Featured wyznaczasz z danych
(rok użytkownika z profilu), nie hardkodem.

Hover karty: translateY(-3px) + cień; transition ~220ms; wszystkie
animacje za prefers-reduced-motion (w projekcie jest Framer Motion —
możesz użyć, ale CSS wystarczy).

── 4. Layout ekranu ────────────────────────────────────────────────────────

- max-width 1180px; grid repeat(auto-fill, minmax(255px, 1fr)), gap 20px;
  mobile 1 kolumna. auto-fill, nie auto-fit — 3 karty LDEW nie mają się
  rozciągać na pełną szerokość.
- Nagłówek: eyebrow "KURS NA LDEK · DOSTĘP" (u LDEW analogicznie) ze złotą
  linią po prawej, H1 serif "Wybierz kierunek i rok", lede z <strong> na
  nazwie darmowego rocznika i "bez subskrypcji".
- Pod gridem pasek zaufania (border-top, --ink-faint, 12px):
  kłódka + "Płatności obsługuje Stripe" · "BLIK · karta · Apple Pay ·
  Google Pay" · "Dostęp aktywny natychmiast po płatności".
  Ten pasek to element konwersyjny — nie pomijaj go.

── 5. Zachowanie ───────────────────────────────────────────────────────────

- locked → CTA odpala istniejący flow Stripe Checkout (server action, jak
  na /cennik); podczas requestu CTA disabled + spinner, żeby nie było
  podwójnych sesji checkout.
- trial/owned → nawigacja do pulpitu wybranego rocznika (obecne zachowanie
  "Przejdź do pulpitu" zostaje).
- Stan owned bierzesz z entitlements/purchases użytkownika po powrocie
  ze Stripe (webhook już istnieje) — karta ma się przełączyć na "Aktywny"
  bez zmian w API.
- CENY: kwoty w makiecie (297 zł) to PLACEHOLDERY. Źródłem prawdy są ceny
  ze Stripe/konfiguracji — nie hardkoduj kwot w komponencie.

── 6. Czego NIE robić ──────────────────────────────────────────────────────

- Żadnego osobnego przycisku "Przejdź do pulpitu" pod gridem (obecny złoty
  sierota na dole ekranu znika — jego rolę przejmują CTA na kartach).
- Nie zmieniaj copy chipów na dłuższe ("Do odblokowania" itp. łamie layout
  przy "STOMATOLOGIA" — sprawdzone).
- Nie dodawaj panelu "Podgląd stanów" z makiety — to narzędzie demo.
- Nie ruszaj sidebara, topbara ani logiki wyboru current_product.

Testy ręczne przed commitem:
- karta locked/trial/owned renderuje właściwy chip, price-row i CTA
- featured wygląda dobrze obok zwykłych kart (równe wysokości)
- 390px szerokości: 1 kolumna, chip nie wystaje poza kartę
- klawiatura: focus-visible na CTA widoczny (złoty outline)
```

---

## Notatki do replikacji na LDEW (3 pricingi)

Ten sam `PricingGate`, inny wsad danych. Przy 3 kartach grid `auto-fill`
z `minmax(255px, 1fr)` da 3 kolumny na desktopie i nie rozciągnie kart
absurdalnie. `featured` wskazuje wariant rekomendowany (środkowy pricing
albo rok użytkownika). Kwoty i `stripePriceId` per pricing — z konfiguracji,
nie z JSX.

Placeholdery do podmiany przed wdrożeniem: kwoty (297 zł), treść `includes`
(3 bullet'y — najlepiej z realnymi liczbami pytań per rocznik), tekst lede.
