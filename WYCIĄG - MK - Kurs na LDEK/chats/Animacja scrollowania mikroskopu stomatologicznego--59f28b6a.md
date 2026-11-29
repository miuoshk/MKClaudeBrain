# Animacja scrollowania mikroskopu stomatologicznego

## Human

czy będziemy w stanie zrobić animacje z tego? Zależy mi żeby przy scrollowaniu w dół szło przybliżenie na środek mikroskopu stomatologicznego, a następnie odwrót na tą twarz XD

[attachment: AdobeStock_129208142_Preview.jpeg]

[attachment: AdobeStock_484271759_Preview.jpeg]

## Assistant

_[Claude used view]_

Tak, da się zrobić i będzie wyglądać naprawdę spoko! Zaraz to skleję — zoom do obiektywu mikroskopu na scroll, a potem reveal twarzy z kapsułką. 🎬

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude shared: scroll_animation.html**

_[Artifact: scroll animation]_

Gotowe! 🎬 Pobierz plik i otwórz w przeglądarce — jest za duży żeby wyrenderować go inline (oba zdjęcia bitmapowe wbite w base64, ~700KB łącznie).

Co się dzieje po kolei na scrollu:

**Faza 1 (0–50% scrolla)** — kamera "wlatuje" w obiektyw mikroskopu. Zdjęcie dentysta rośnie do ~5.5x zoom, skoncentrowane na centrum obiektywu. Iris (czarna przysłona) zamyka się jak oko aparatu.

**Faza 2 (50–65%)** — pełna czerń. Krótki moment napięcia jak cięcie w filmie.

**Faza 3 (65–100%)** — iris otwiera się od tego samego centrum, ale teraz odsłania twarz z kapsułką. Na końcu pojawia się napis *"Witaj w gabinecie 😬"*.

Jeśli chcesz to dostosować — mogę zmienić: prędkości faz, pozycję centrum obiektywu, tekst, kolory, dodać dźwięk kliknięcia, albo przemontować pod konkretną stronę Zenit Labs.

## Human

Przygotuj to pod stronę kurs na LDEK - dołóż napisy coś w stylu dołącz do 444 zadowolonych użytkowników na tej mordzie. Dodatkowo - dokładniej traf w środek obiektywu mikroskopu, zrób taką animację "rotacji" że jak wchodzimy do mikroskopu to obracamy kamere i wtedy jest usmiech

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude shared: ldek_scroll.html**

_[Artifact: ldek scroll]_

Gotowe — pobierz i otwórz w przeglądarce. Co tam siedzi:

**Animacja (3 fazy na scrollu):**
- **Faza 1 (0–55%)** — zoom do 6x + rotacja do 390° z pivotą dokładnie na środku obiektywu mikroskopu. Iris (jak przysłona aparatu) zamyka się softowym gradientem. W tle pojawia się napis *"Wchodzimy głębiej…"*
- **Faza 2 (55–68%)** — pełna czerń, napięcie, dentysta znika
- **Faza 3 (68–100%)** — iris otwiera się odsłaniając mordę z kapsułką, wjeżdża cały UI

**Branding Kurs na LDEK (forest green + gold):**
- Logo + wordmark na górze, znika podczas driveu
- Badge: *"Platforma nr 1 dla dentystów w Polsce"*
- Headline: **"Dołącz do 444 zadowolonych użytkowników"**
- Podnagłówek: *"Zdaj LDEK za pierwszym podejściem. Naprawdę."*
- Statsy: 790k pytań, 99.2% zdawalność, break-even M1
- Przyciski CTA: **"Zacznij za darmo →"** + *"Sprawdź program"*

Jeśli lens center nadal lekko nie trafia — powiedz, przesuniemy `LENS_X`/`LENS_Y` o 2-3%.

## Human

lens trafia, ale animacja w mikroskop musi się zaczac ciut później i robić twist o 180 stopni max, który się bedzie odkręcał w miarę powiększania na usta pacjentki. W ustach pacjentki albo nad nimi jedynie DM Serif Display i jakiś taki hook-upowy tekst przyciagajacy uwage.

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude shared: ldek_scroll_v2.html**

_[Artifact: ldek scroll v2]_

Gotowe, pobierz i odpal w przeglądarce. Co się zmieniło:

**Animacja:**
- **0–12% scrolla** — nic się nie rusza, logo + scroll hint stoją spokojnie
- **12–62%** — dopiero teraz wchodzi zoom (do 6.2x) + twist **maks. 180°**, obie narastają na `easeInOutCubic` więc ruch jest płynny, nie skokowy
- **62–74%** — pełna czerń
- **74–100%** — iris otwiera się na uśmiechu, a zdjęcie ust jednocześnie **odkręca się 180°→0°** (kamera "wraca do pionu"), lekko też dezooms z 1.8x→1x dla dramatyzmu

**Tekst nad ustami — tylko DM Serif Display:**
```
444 dentystów już wie          ← złoty kicker, DM Sans caps
Jedna kapsułka wiedzy
dziennie.
Zdaj za pierwszym razem.       ← italic, złoty
— Kurs na LDEK. Bez przypadku. — ← subline, italic, szary
```

Jeśli chcesz zmienić copy albo dostroić timing faz (np. twist zaczynaj jeszcze później) — jedno słowo.
