# Ryciny: zamówienia dla GPT

## Liczby

- **3 312** unikalnych obrazów w 38 wykładach (z `part*.mjs`, stan 15.11.2026).
- **2 809 zamówień dla GPT** (obrazy z podręczników i artykułów bez licencji): kliniczne 1 758, sprzęt 423, technika 303, RTG 213, histologia 69, anatomia 43.
- **17 schematów** do narysowania kodem (nie GPT).
- **486 rycin, których nie zamawiamy**: własne schematy (353) i CC (133). Własne „wg …” sprawdzamy przy imporcie.
- Priorytet: A 231 (slajdy ze złotą kropką), B 2 555, C 23 (aneksy).

Kategoria zamówienia jest przypisana automatycznie z tytułu slajdu i notatki. Około 1 na 10 może być nietrafiona (np. zdjęcie kliniczne oznaczone jako „technika”). Przed generowaniem zmień ją w prompcie albo w CSV, jeśli widać, że nie pasuje.

## Pliki

| Plik | Do czego |
|---|---|
| `WYTYCZNE-GPT-RYCINY.md` | pełne wytyczne: zasady prawne, plansza i paleta, 6 stylów, format, kontrola jakości |
| `INSTRUKCJA-PROJEKTU-CHATGPT.md` | skrót do wklejenia w instrukcje projektu ChatGPT |
| `ZAMOWIENIA/01-zachowawcza.md` … `08-ortodoncja.md` | zamówienia z gotowymi promptami, kolejność wg wagi na LDEK, w każdym wykładzie najpierw priorytet A |
| `ZAMOWIENIA.csv` | tracker: id, slajd, kategoria, priorytet, rozmiar, decyzja, prompt, status, plik, recenzent |
| `zamowienia_api.jsonl` | to samo dla API (prompt = instrukcja stylu + zamówienie), do wsadowego generowania |
| `_build_orders.py` | generator zamówień z `_ryciny_wszystkie.json` (uruchom ponownie po zmianie slajdów) |
| `_ryciny_wszystkie.json` | (na Macu) surowy spis wszystkich obrazów z kontekstem slajdów |

## Jak pracujemy

1. W ChatGPT tworzysz projekt „Ryciny Kurs na LDEK” i wklejasz instrukcję z `INSTRUKCJA-PROJEKTU-CHATGPT.md`.
2. Bierzesz zamówienia z `ZAMOWIENIA/<przedmiot>.md` od góry. Jeden blok promptu = jedna wiadomość = jeden obraz.
3. Zapisujesz obraz jako `<id>.png` w folderze `ryciny_gpt/<przedmiot>/`. W CSV: status `wygenerowana`, plik.
4. Przy dużej liczbie (setki) lepsze jest API: skrypt w repo czyta `zamowienia_api.jsonl`, generuje i zapisuje pliki. Koszt ok. $0,05–0,21 za obraz, czyli przy 2 809 zamówieniach i ok. 2 próbach średnio ok. $300–1 200.
5. Import: `npm run podrecznik:figures -- --files ryciny_gpt/<przedmiot>` (WebP, znak wodny, status `draft`).
6. Recenzja i pinezki w panelu redakcji (Etykieciarka), potem `--publish`: rycina sama pojawia się w rozdziale (ukryty slot się otwiera).

## Czego pilnować

- Do GPT nie trafia żaden obraz z podręcznika ani nazwa podręcznika. Prompty są oczyszczone z nazwisk autorów i numerów rycin; jeśli coś przeoczyliśmy, usuń przed wysłaniem.
- Zdjęcia kliniczne, RTG i histologia z AI to ilustracje. W aplikacji podpis zawsze mówi „Ilustracja”, a akceptuje je lekarz.
- Obraz łudząco podobny do konkretnej ryciny z podręcznika odrzucamy.
