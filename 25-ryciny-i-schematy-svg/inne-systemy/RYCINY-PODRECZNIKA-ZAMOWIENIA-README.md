# Ryciny: zamówienia dla GPT

## Liczby

- **3 312** unikalnych obrazów w 38 wykładach (z `part*.mjs`, stan 15.11.2026).
- **535 zamówień dla GPT**: sprzęt 423, histologia 69, anatomia 43.
- **2 274 zdjęć z otwartych licencji (harvest)**: kliniczne 1 758, zdjęcia z zabiegów 303, RTG 213. Lista i zasady w `HARVEST/`. Decyzja z 15.11.2026 po teście z kleszczami: GPT rysuje przekonująco, ale błędnie w szczegółach technik i obrazów diagnostycznych, więc te kategorie bierzemy z prawdziwych przypadków.
- **17 schematów** do narysowania kodem (nie GPT).
- **486 rycin, których nie zamawiamy**: własne schematy (353) i CC (133). Własne „wg …” sprawdzamy przy imporcie.
- Priorytet GPT: A 30, B 501, C 4. Priorytet harvest: A 201, B 2 054, C 19.

Kategoria zamówienia jest przypisana automatycznie z tytułu slajdu i notatki. Około 1 na 10 może być nietrafiona (np. zdjęcie kliniczne oznaczone jako „technika”). Przed generowaniem zmień ją w prompcie albo w CSV, jeśli widać, że nie pasuje.

## Pliki

| Plik | Do czego |
|---|---|
| `WYTYCZNE-GPT-RYCINY.md` | pełne wytyczne: zasady prawne, plansza i paleta, 6 stylów, format, kontrola jakości |
| `INSTRUKCJA-PROJEKTU-CHATGPT.md` | skrót do wklejenia w instrukcje projektu ChatGPT |
| `ZAMOWIENIA/01-zachowawcza.md` … `08-ortodoncja.md` | zamówienia z gotowymi promptami, kolejność wg wagi na LDEK, w każdym wykładzie najpierw priorytet A |
| `ZAMOWIENIA.csv` | tracker: id, slajd, kategoria, priorytet, rozmiar, decyzja, prompt, status, plik, recenzent |
| `zamowienia_api.jsonl` | to samo dla API (prompt = instrukcja stylu + zamówienie), do wsadowego generowania |
| `HARVEST/00-SPIS.md` | spis zamówienia na zdjęcia kliniczne, RTG i z zabiegów, z liczbami per przedmiot |
| `HARVEST/WYTYCZNE-HARVEST-KEJSY.md` | licencje, źródła, trafność, jakość, dane pacjenta, metadane, plan B, instrukcja dla harvestera |
| `HARVEST/LISTY/01-…08-*.md` | pełne listy do szukania, per wykład, priorytet A na górze |
| `HARVEST/ZAMOWIENIE-KEJSY.csv` | tracker harvestu: zamówienie + kolumny na metadane licencji i ocenę |
| `_build_orders.py` | generator zamówień z `_ryciny_wszystkie.json` (uruchom ponownie po zmianie slajdów) |
| `_ryciny_wszystkie.json` | (na Macu) surowy spis wszystkich obrazów z kontekstem slajdów |

## Jak pracujemy

1. W ChatGPT tworzysz projekt „Ryciny Kurs na LDEK” i wklejasz instrukcję z `INSTRUKCJA-PROJEKTU-CHATGPT.md`.
2. Bierzesz zamówienia z `ZAMOWIENIA/<przedmiot>.md` od góry. Jeden blok promptu = jedna wiadomość = jeden obraz.
3. Zapisujesz obraz jako `<id>.png` w folderze `ryciny_gpt/<przedmiot>/`. W CSV: status `wygenerowana`, plik.
4. Przy dużej liczbie (setki) lepsze jest API: skrypt w repo czyta `zamowienia_api.jsonl`, generuje i zapisuje pliki. Koszt ok. $0,05–0,21 za obraz, czyli przy 535 zamówieniach i ok. 2 próbach średnio ok. $60–230.
5. Import: `npm run podrecznik:figures -- --files ryciny_gpt/<przedmiot>` (WebP, znak wodny, status `draft`).
6. Recenzja i pinezki w panelu redakcji (Etykieciarka), potem `--publish`: rycina sama pojawia się w rozdziale (ukryty slot się otwiera).

## Czego pilnować

- Do GPT nie trafia żaden obraz z podręcznika ani nazwa podręcznika. Prompty są oczyszczone z nazwisk autorów i numerów rycin; jeśli coś przeoczyliśmy, usuń przed wysłaniem.
- Histologia z AI to ilustracja. W aplikacji podpis zawsze mówi „Ilustracja”, a akceptuje je lekarz.
- Obraz łudząco podobny do konkretnej ryciny z podręcznika odrzucamy.
