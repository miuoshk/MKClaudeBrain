# Biochemia Lippincott → TXT — ustalenia (od Darka, 2026-11-17)

Źródło: `biochemia/Biochemia Lippincott.pdf` (folder Darka). Wydanie 7, Edra Urban & Partner, 2018. Skan z CamScannera: 582 strony, bez warstwy tekstowej. Przepisujemy z renderów stron, OCR (tesseract pol) służy tylko jako szkic.

Bazą jest `HANDOVER_PDF_DO_TXT_v2`, z poniższymi uzupełnieniami (zatwierdzone przez Darka).

- Jeden rozdział = jeden plik `NN_Tytul_CZYSTY_TEKST.txt`, zapis do folderu `biochemia`.
- Strona książki = strona PDF − 3 (sprawdzone dla rozdziału 1). Przy każdym rozdziale weryfikujemy wydrukowane numery w narożnikach stron.
- Pusta strona przed kolejnym rozdziałem: `[s.N]` + `[STRONA PUSTA]`. Tak jest przed każdym rozdziałem.
- Podręcznik ma konspekt I./A./1./a., a nie numerację „1.4.1.”. Punkty „1.” zapisujemy jako „1)”, numery pytań jako „1.1)”.
- Pytania sprawdzające z kluczem i wyjaśnieniem na końcu rozdziału ZOSTAJĄ.
- Ryciny: znacznik `[RYCINA USUNIĘTA: …]`. Jeśli rycina zawiera wartościowe fakty spoza tekstu głównego (wartości pK, tabele skrótów, mapy pojęć, wypunktowania w ramkach), pod znacznikiem dodajemy blok `[TEKST Z RYCINY N]` … `[KONIEC TEKSTU Z RYCINY N]`: same napisy z ryciny plus resztę podpisu, bez opisywania obrazu własnymi słowami.
- Nietypowych zapisów autora nie poprawiamy (kropki dziesiętne, „–2”, powtórzone zdania).
- Kontrola: `prep_source.py` na zielono, ciągłość `[s.N]`, porównanie z OCR (żaden blok tekstu nie może wypaść).

Gotowe: rozdział 1 (s. 1–14).
