# Kurs LDEW — źródła prezentacji (stan 14.11.2026)

Z tych plików budują się wszystkie 38 wykładów (pptx). Edycja = zmiana pliku `part*.mjs` → ponowny build. Nie trzeba niczego wyciągać z PowerPointów.

## Struktura

```
KursLDEW_zrodla/
├── kit_v2/                  # builder (pptxgenjs, Hanken Grotesk, logo, ryciny dekoracyjne)
│   ├── build.mjs            # budowanie wykładu
│   ├── lib/                 # typy slajdów (29 typów treści + konstrukcyjne)
│   ├── SCHEMA.md            # opis pól każdego typu slajdu
│   ├── art/ fonts/          # znak „Kurs na LDEK”, ryciny dekoracyjne, fonty
│   └── render.sh            # pptx → pdf + arkusze podglądu
├── <PRZEDMIOT>/<WYKŁAD>/    # BSL, CHIR, ENDO, ORTO, PED, PERIO, PROT, ZACH
│   ├── deck.json            # tytuł, zakres (okładka), roślina przekładek, rycina okładki
│   ├── partAB.mjs …         # treść: bloki A–D, slajd po slajdzie (tytuł, hasła, notatka, źródło)
│   ├── assets/              # ryciny użyte w wykładzie (+ src_k/, svg_src/: generatory własnych schematów)
│   └── KOMPLETNOSC*.md, KLUCZOWE*.md, RAPORT*.md   # raporty kontroli
├── INSTRUKCJA.md            # zasady kursu (v2.1): treść, styl, §17 zakazane słowa, kolory
├── KOMPLETNOSC.md, KLUCZOWE.md, HASLA.md, RYCINY_PODMIANA.md   # standardy z rund 1–2
└── DECYZJE_DO_PRZEJRZENIA.md
```

Każdy slajd w `part*.mjs` to obiekt danych, np.:
`{ type: 'lancuch', title: 'Pemfigoid: przeciwciała odrywają nabłonek od podłoża', lead: '…definicja…', nodes: [...], note: '…notatka prelegenta…', ref: 'Górska R. (red.) …' }`
Pola są opisane w `kit_v2/SCHEMA.md`. Dzięki temu treść da się wprost wyeksportować do JSON/MDX (np. interaktywne podręczniki na KursNaLDEK).

## Jak zbudować wykład

1. Raz: `cd kit_v2 && npm install` (Node 18+). Do podglądu PDF potrzebny LibreOffice.
2. `cd <PRZEDMIOT>/<WYKŁAD> && node ../../kit_v2/build.mjs --deck` → `out/<tytuł>.pptx` (raport różnorodności w `out/*.stats.txt`, ostrzeżenia `WARN` o przepełnieniach).
3. Podgląd: `bash ../../kit_v2/render.sh "out/<tytuł>.pptx"`.

Zweryfikowane: z samej tej paczki budują się wszystkie 38 wykładów, 0 ostrzeżeń, liczby slajdów jak w dostarczonych plikach.

## Liczby
38 wykładów, ok. 7100 slajdów; ok. 430 tys. słów na slajdach i ok. 1 mln w notatkach; 628 kluczowych pojęć zweryfikowanych z bazą pytań (raporty `KLUCZOWE_*.md`).

## Uwaga o rycinach
Część zdjęć i rysunków pochodzi z podręczników (Neville, Cohen, Hupp, Rosenstiel, McDonald, Lindhe, Rahnama i in.) — źródło jest w polu `ref`/bibliografii. Do użytku poza kursem (publikacja, platforma komercyjna) wymagają licencji albo podmiany. Własne schematy mają prefiks `k_`/`kl_` i generator w `assets/src_k` lub `svg_src`.
