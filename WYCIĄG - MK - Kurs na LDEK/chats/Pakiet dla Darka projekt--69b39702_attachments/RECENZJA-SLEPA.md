# Prompt: ślepa recenzja UFO 3.0 (osobne okno)

Recenzent nie widzi PROJEKT, PIVOT ani rozmowy z pisarzem. Przygotuj dwa pliki:

```bash
# A: same pytania bez klucza (do rozwiązania)
python3 ../ldek-fabryka/scripts/blind_review.py sheet batch.txt --output slepy-arkusz.md
# B: bloki po buildzie, bez pivot (recenzent ma go wskazać sam)
python3 - <<'PY'
import json
with open("out/batch.full.jsonl") as f, open("bloki-bez-pivot.jsonl", "w") as g:
    for line in f:
        r = json.loads(line); r["blocks"].pop("pivot", None)
        g.write(json.dumps(r, ensure_ascii=False) + "\n")
PY
```

Prompt (wklej w nowym oknie, najpierw tylko arkusz A):

```
Etap 1. Rozwiąż pytania z arkusza. Przy każdym podaj: odpowiedź, pewność
(na pewno / trochę / nie wiem) i dystraktor, który był najbliżej.

[po odpowiedziach wklejam plik B]

Etap 2. Masz bloki wyjaśnień w standardzie UFO 3.0 (załącznik). Dla każdego
pytania odpowiedz krótko na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego.
2. Który dystraktor był najsilniejszy (z etapu 1)? Czy akapit 1 Wyjaśnienia
   go odcina?
3. Czy któryś blok można usunąć bez straty? Który?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomoże w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę
   bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie ten element, przez który opcja jest
   fałszywa, z jej kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności,
   nazewnictwo CEM)?
Format: tabela id | 1–8 (OK albo zarzut w ≤ 15 słowach). Pod tabelą lista
zarzutów krytycznych (1, 6, 8).
```

Po recenzji: porównaj odpowiedź z p. 2 z `PIVOT` pisarza. Rozjazd = pisarz
przepisuje PIVOT i akapit 1 albo uzasadnia w PROJEKT, czemu recenzent się myli.
Rozjazd w ≥ 30% partii = cała partia wraca do pisarza.
