# Prompt dla bota: strona albo aplikacja webowa w rodzinie ZENIT

Wklej całość do czatu (Claude, Cursor, inny agent) razem z folderem `Materialy marki/` albo dostępem do niego. Wypełnij nawiasy kwadratowe.

```
Zbuduj [co: landing / stronę gabinetów / rezerwację online / portal pacjenta / wizytówkę produktu / ekran aplikacji]
dla marki [zenit.stomatologia / Crux / Kurs na LDEK / Kurs na LDEW / ZENIT LABS], po polsku.
Technologia: [statyczny HTML / Next.js App Router + Tailwind v4 / inna]. Treść i liczby: [źródło].

Zanim napiszesz pierwszą linię, przeczytaj w tej kolejności:
1. Materialy marki/strony-www/STRONY-WWW.md (wiążący dla stron; sekcja 1 mówi, co jest co).
2. Materialy marki/GUIDELINE-APLIKACJI.md (aplikacje, wykresy, model kuleczkowy, ton).
3. Dla Crux dodatkowo crux/docs/06-design-system.md (wygrywa przy sprzeczności).
Szablon startowy strony: Materialy marki/strony-www/szablon/index.html.

Zasady (skrót, pełne w STRONY-WWW.md):
- Tokeny wyłącznie z Materialy marki/tokeny/tokens.css (kopiuj plik bez zmian). Zero HEX-ów w komponentach.
  Kurs na LDEK: dodatkowo role z strony-www/kurs-na-ldek/tokens-kurs-na-ldek.css.
- Krój: Hanken Grotesk 400–800 z Materialy marki/font/ (lokalnie, woff2), liczby tabular-nums, polskie formaty
  (1 234,50 zł · 82% · 14 lutego 2027 · 10:30).
- Kość #F7F3E8 tło, białe karty z linią 1 px mgły #CFDBD1 i zaokrągleniem 22 px, butelka #173A2A w nawigacji
  i sekcjach nocnych, zieleń #2F5A33 w jedynym pełnym przycisku (pigułka, tekst krem #EFE4C6).
- Bursztyn #E9A53A tylko: znak, kropka w „zenit.”/„crux.”, wskaźnik „teraz” (linia 2 px), obwódka fokusu.
  Nigdy tło, tekst, seria danych ani „ważne”.
- Skala strony: display clamp(44px,6.4vw,88px)/800/−0,05em, H1 clamp(34px,4.4vw,56px)/800/−0,045em, H3 22/800,
  lead 20/400 w kolorze las #4A6E52, tekst 16–17/1,55, etykieta 12/700 wersaliki +0,16em.
- Sekcje: treść do 1240 px, padding clamp(96px,12vw,168px), nagłówek sekcji w dwóch kolumnach (tytuł | lead).
  Nawigacja przyklejona 72 px. Odstępy tylko 4/8/12/16/24/32/48/64.
- Znak i ryciny wyłącznie z plików (zenit/logo, crux/logo, paczka Kursu, zenit-labs/logo, ryciny-kohler/svg).
  Kolor pliku do tła: zielen na jasnym, krem na ciemnym. Ryciny: mech na jasnym, krem na ciemnym, bez krawędzi.
  Pacjent nigdy nie widzi marki Crux.
- Liczba z naturalnym „100%”: łuk 16 kuleczek (geometria z luk-geometria.json) albo siatka 10 × N.
  Bez wykresów kołowych, 3D, gradientów i bursztynu w danych.
- Ruch 120–200 ms ease-out, bez sprężyn i konfetti, prefers-reduced-motion respektowane.
- Copy: krótko, konkretnie, liczby sprawdzalne w produkcie. Bez wykrzykników, emoji, „Ups”,
  „to nie X, tylko Y”, „X, a nie Y”, „innowacyjny”, „kompleksowo”, „najwyższa jakość”, „odkryj”, „przełomowy”.
  zenit.stomatologia: strona na Ty, dokumenty i SMS na Pan/Pani; gabinet, lekarz dentysta, pacjent, wizyta;
  „01 Nowodworska”, „02 Białowieska”. Kurs na LDEK: na Ty, pisownia zawsze „Kurs na LDEK”.
- Nie kopiuj wyjątków Kursu na LDEK (STRONY-WWW.md, sekcja 12) do innych marek.
- Dostępność WCAG 2.2 AA, cele dotyku 44 px, lang="pl", meta + Open Graph + favicony + sitemap.

Brakuje tokena, pliku znaku albo zasady: zatrzymaj się i napisz, czego brakuje. Nie wymyślaj wartości.
Przed oddaniem przejdź listę kontrolną z STRONY-WWW.md, sekcja 13, i napisz, które punkty sprawdziłeś.
Dołącz zrzuty ekranu w 390, 768 i 1440 px.
```
