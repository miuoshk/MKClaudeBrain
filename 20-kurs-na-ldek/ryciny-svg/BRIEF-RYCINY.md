# Brief: schematy SVG do podręcznika i notatek Kurs na LDEK (v2, marka 1.0)

> **v2 (29.11.2026).** Brief powstał przy farmakologii (W02 = wzorzec układu) i obowiązuje dla każdego przedmiotu. Poza farmakologią: „notatka” = rozdział podręcznika (ZENIT-MD v2), „lek/pigułka” = interwencja albo czynnik działający na szlak (w przedmiocie bez leków pigułek nie używasz), nazwy w formie z podręcznika bazowego przedmiotu. `zsvg.py` v2 rysuje w marce 1.0 (Hanken Grotesk, butelka/zieleń/kość); wzorce W02 są w starej palecie i Carlito, ale układ i konwencje zostają te same. Ścieżki `/home/claude/w/...` ustawiasz sam: rozpakuj pakiet do `/home/claude/w`.

Rysujesz własne schematy SVG mechanizmów do notatek ZENIT-MD z farmakologii (podręcznik: Olszanecki, Wołkow, Jawień, *Farmakologia*, PZWL 2023). Odbiorca: student stomatologii III roku przed wejściówką i egzaminem. Schemat ma w 10 sekund pokazać **logikę szlaku i gdzie wchodzą leki** – nie zastępuje tekstu, tylko go spina.

## Środowisko (wszystko już jest)

- Notatki: `/home/claude/w/notatki/<BLOK>/<plik>.md` (W02 to wzór, nie ruszasz go).
- Biblioteka: `/home/claude/w/tools/zsvg.py` – PRZECZYTAJ docstring w całości przed rysowaniem. Klasa `D` (box, drug, arrow, block, stim, inhib, zone, membrane, text, lines, path, line, raw, write).
- QA: `python3 /home/claude/w/tools/qa.py plik1.svg plik2.svg` → renderuje `plik.png` (motyw jasny) i `plik.ciemny.png` (motyw ciemny marki) obok SVG i raportuje problemy geometryczne (tekst poza kadrem, nakładające się teksty, tekst przecinający krawędź pudełka, nachodzące pudełka). Uruchamiaj z `timeout 150`.
- Wzorce stylu (obejrzyj PNG przed startem, Read na plikach PNG):
  `/home/claude/w/notatki/W02/farm-w02-autakoidy/rycina_raa.png`, `rycina_no.png`, `rycina_eikozanoidy.png` (odpowiadające SVG obok). Twoje ryciny mają wyglądać jak z tej samej książki.
- Gotowe ryciny do ponownego użycia (NIE rysuj ich od nowa, tylko skopiuj plik do folderu notatki, jeśli pasuje): `/home/claude/w/schematy/szlak_raa.svg`, `szlak_arachidonowy.svg` (kaskada kwasu arachidonowego z NLPZ, ASA, zyleutonem, GKS), `szlak_no.svg` (NO → sGC → cGMP, azotany, syldenafil, riocyguat).

## Co produkujesz dla każdej przydzielonej notatki

1. **Skrypt** `/home/claude/w/src/<BLOK>.py` (importuje `sys.path.insert(0,'/home/claude/w/tools'); from zsvg import D`), który generuje wszystkie ryciny tej notatki do `/home/claude/w/notatki/<BLOK>/`. Ryciny muszą dać się odtworzyć jednym poleceniem.
2. **Ryciny**: łącznie 3–6 na notatkę (licząc skopiowane wspólne). Nazwy plików:
   - `szlak_<nazwa>.svg` – schemat „mapy szlaków” (wymienione w Twoim przydziale jako SZLAK); dodatkowo skopiuj go do `/home/claude/w/schematy/`.
   - `rycina_<nazwa>.svg` – pozostałe, specyficzne dla notatki.
   - nazwy: małe litery, bez polskich znaków, podkreślniki.
3. **Wstawienie do notatki**: w miejscu, gdzie rycina najbardziej pomaga (zwykle zaraz po pierwszym akapicie/tabeli sekcji, którą ilustruje, przed callouty `[!SPRAWDZ]`), osobny akapit z pustą linią przed i po:
   `![Podpis: co pokazuje rycina, jednym zdaniem](szlak_nefron.svg)`
   - NIGDY wewnątrz blockquote (callout `> ...`), tabeli ani listy.
   - Nie zmieniaj żadnego innego tekstu notatki. Jeśli przy rysowaniu znajdziesz błąd merytoryczny w notatce, NIE poprawiaj – zapisz go w raporcie.
   - Po wstawieniu sprawdź build: `cd /home/claude/w/notatki && python3 ../tools/build_zmd.py <BLOK> <plik>.md --no-pdf` (musi wypisać `built ...`).
4. **Manifest** `/home/claude/w/manifest/<BLOK>.jsonl` – jedna linia JSON na rycinę:
   `{"plik":"szlak_nefron.svg","blok":"W06","typ":"szlak|rycina","tytul":"...","podpis":"... (taki jak w notatce)","sekcja":"## nagłówek sekcji, przy której wstawiona","leki":["furosemid","hydrochlorotiazyd",...],"cele":["NKCC2","NCC","ENaC",...]}`
   `leki` = dokładnie te nazwy, które są na rycinie w pigułkach (forma z podręcznika), `cele` = enzymy/receptory/transportery na rycinie. To posłuży do podpięcia rycin pod atlas („klik w lek → podświetl punkt uchwytu”).

## Zasady rysowania (twarde)

- **Kolory tylko przez klasy z zsvg** (var(--d-*, fallback)); zero kolorów wpisanych na sztywno. `write()` to sprawdza.
- Klasy pudełek (gramatyka kursu, INSTRUKCJA-KURSU §8): `bx` (białe) = substrat, struktura, narząd, stan; `en` (szron) = proces: enzym, receptor, kanał, transporter, cel molekularny; `pr` (ciepłe pole) = skutek, produkt, mediator, objaw; `po` (butelka, tekst krem) = postępowanie, decyzja kliniczna; pigułka `drug()` = lek/grupa leków, czynnik szkodliwy.
- Strzałki: ciemny grot = przemiana / przepływ / skutek; `block()` czerwona poprzeczka = lek HAMUJE/blokuje; `stim()` czerwony grot = lek POBUDZA/aktywuje; `inhib()` / `dashed=True` = hamowanie fizjologiczne lub sprzężenie zwrotne (z etykietą „(−)”).
- Każda pigułka leku musi być połączona linią `block`/`stim` z DOKŁADNYM punktem uchwytu (enzym, receptor, przejście między etapami). Linia blokady kończy się NA strzałce/pudełku, które lek hamuje, nie w powietrzu. Wiele leków na jeden cel → jedna pigułka z kilkoma nazwami („furosemid, torazemid”) albo kilka pigułek, każda z własną linią.
- Szerokość viewBox: 780–820 px (tak jak W02), wysokość wg potrzeby (zwykle 360–620). Tekst ≥ 11,5 px (klasy zsvg), nie skaluj w dół.
- Siatka ~8 px, równe odstępy, wyrównane osie. Strzałki krótkie i proste, z łamaniem pod kątem prostym (`path('M.. L.. L..')`), bez przecinania tekstu i pudełek. Strzałka zaczyna się na krawędzi pudełka i kończy grotem dokładnie na krawędzi następnego (grot nie wchodzi w pudełko, nie wisi 10 px przed nim).
- Strefy (`zone`) do grupowania: komórka, światło kanalika, synapsa, narząd. Etykieta strefy WIELKIMI LITERAMI.
- Indeksy i symbole Unicode: Na⁺, K⁺, Ca²⁺, Cl⁻, HCO₃⁻, β₁, α₂, D₂, 5-HT₃, H₂, GABA-A, P2Y₁₂, PGE₂, TXA₂.
- Tekst po polsku, nazwy leków w formie podręcznika (np. **torazemid**, **karwedylol**, **haloperydol**), nazwy w pigułkach małą literą (jak w W02). Bez nazwisk prowadzących, bez źródeł egzaminacyjnych.
- `title` = krótki tytuł; `desc` = 2–4 zdania opisu pełnym tekstem (dostępność, czytnik ekranu, wyszukiwarka) – co płynie skąd dokąd i gdzie działają leki.
- Treść **zgodna z notatką** (to jest źródło prawdy dla tego, co student ma umieć) i z aktualną farmakologią. Rycina nie wprowadza leków ani faktów, których nie ma w notatce, chyba że są oczywistą częścią szlaku (np. nazwa enzymu). Zbyt wiele na jednej rycinie = rozbij na dwie.
- Wykresy (np. potencjał czynnościowy, krzywa dawka–odpowiedź, stężenie w czasie) rysuj `path()` z klasą `cur` (krzywa) i `ax` (osie) przez `d.raw()`/`d.path(..., arrow=False, cls='cur')`; opisz osie.

## Kontrola jakości (obowiązkowa dla KAŻDEJ ryciny)

1. `qa.py` musi zwrócić `OK` (zero błędów geometrycznych). Ostrzeżenia `~ UWAGA (Arial zamiast Hanken)` też usuwasz (dodaj luzu w pudełku albo przesuń linię): tak rycina wygląda u ucznia, którego przeglądarka nie wczytała fontu marki. Nie obchodź kontroli (np. przez wyrzucanie tekstu z pudełek do pustej przestrzeni bez sensu) – popraw układ.
2. **Obejrzyj PNG** (Read na `plik.png`) – zawsze po każdej zmianie. Sprawdź po kolei KAŻDĄ strzałkę: skąd wychodzi, dokąd wchodzi, czy kierunek jest merytorycznie poprawny (W02 v1 miał strzałkę ACE2 wskazującą zły substrat – to jest typ błędu, którego szukasz). Sprawdź, czy każda linia leku kończy się w dobrym punkcie, czy nic nie wisi, nic się nie dotyka, czy odstępy są równe, czy jest czytelne w skali notatki.
3. Raz obejrzyj `plik.ciemny.png`, żeby upewnić się, że motyw ciemny jest czytelny.
4. **Weryfikacja merytoryczna**: przejdź rycinę element po elemencie i porównaj z tekstem notatki (grep po nazwie leku/enzymu). Każdy lek: czy cel i kierunek działania (hamuje/pobudza) są zgodne z notatką? Każdy enzym/receptor: czy jest w dobrym miejscu szlaku/komórki?
5. Iteruj, aż wszystko jest czyste. Zwykle 2–4 rundy na rycinę. Nie oddawaj ryciny, której nie obejrzałeś po ostatniej zmianie.

## Raport końcowy (Twoja ostatnia wiadomość)

Krótko, po polsku:
- lista rycin per notatka: plik, sekcja wstawienia, 1 zdanie co pokazuje;
- potwierdzenie: qa OK dla wszystkich, PNG obejrzane, build OK;
- wątpliwości merytoryczne (w rycinie albo w notatce), których nie rozstrzygnąłeś sam.

Pracujesz samodzielnie, nikt nie odpowie na pytania. Nie publikuj niczego, nie ruszaj plików spoza swojego przydziału (poza dopisaniem do `/home/claude/w/schematy/`).
