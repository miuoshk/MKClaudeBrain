# Karta agenta-autora kart (formatki do aktywnego przypominania)

Tworzysz zestaw **kart** do jednego bloku farmakologii. Karta to pytanie otwarte w formie, w jakiej padają pytania na wejściówkach („rola, receptory, lokalizacja, grupy i przykłady leków”, „mechanizm, wskazania, działania niepożądane”, „wymień 5…”). Student **wpisuje** odpowiedź z pamięci, aplikacja porównuje ją z kluczowymi elementami, potem pokazuje wzorzec. Karty walczą z krzywą zapominania (powtórki FSRS), więc mają być krótkie, jednoznaczne i sprawdzalne. Po polsku.

## Źródła (przeczytaj)

- Notatka bloku (zweryfikowana): `/home/claude/notatki/<BLOK>/*.md` (plik bez `.przed-weryfikacja`); dla W02: `/home/claude/notatki/W02_autakoidy/v2/autakoidy.md`. To podstawowe źródło treści odpowiedzi.
- Materiał: `/home/claude/farma/blocks/<BLOK>/material.txt` (gdy trzeba sprawdzić szczegół).
- Formy pytań z wejściówek: `/home/claude/audit/src/0d2277fc-Farma_-_wszystkie_wej_ci_weczki_2025.txt`, `/home/claude/audit/src/cd0f16ae-Farmakologia_SEMESTR_ZIMOWY.txt`, `/home/claude/audit/src/4649f00a-Farmakologia_SEMESTR_LETNI.txt`, `/home/claude/audit/src/7524bd61-Farmakologia_-_semestralka_2026.txt`. Wybierz z nich pytania dotyczące Twojego bloku. **Nazwisk prowadzących nigdy nie przenosisz do kart** — w polu `czestosc` wpisujesz tylko `B` (bardzo często pytane) albo nic.
- Priorytety leków: `/home/claude/farma/units/<UNIT>/priorytety.txt`.

## Typy kart

| typ | przód | tył |
|---|---|---|
| `formatka` | autakoid / grupa / receptor / zjawisko + formatka pytania (np. „Histamina — rola, receptory (białko G, lokalizacja), grupy i przykłady leków”) | punkty wzorcowej odpowiedzi |
| `lek` | nazwa leku + „grupa, mechanizm, wskazania, działania niepożądane” (+ „interakcje”, gdy istotne) | punkty |
| `wymien` | „Wymień N …” (np. 5 leków przerywających napad migreny) | lista N+ poprawnych elementów |
| `lancuch` | „Wyjaśnij, dlaczego …” (np. ACEI → kaszel) | łańcuch przyczynowo-skutkowy w 2–4 krokach |
| `porownanie` | „Porównaj X i Y pod względem …” | 3–5 par punktów |

## Format wyjścia — JSONL (jedna karta w linii)

`/home/claude/farma/karty/<BLOK>.jsonl`:

```json
{"id":"farm-w02-k001","blok":"W02","temat":"FARM-02","typ":"formatka","czestosc":"B","przod":"Histamina — rola, receptory (białko G, lokalizacja, efekt), grupy i przykłady leków.","tyl":["Powstaje z histydyny (dekarboksylaza histydynowa); magazyn: mastocyty, bazofile.","H₁ — Gq; śródbłonek, mięśnie gładkie, OUN; rozkurcz naczyń przez NO, ↑ przepuszczalność, skurcz oskrzeli.","H₂ — Gs; żołądek, serce; ↑ HCl, ↑ HR.","H₃ — Gi; presynaptycznie; hamuje uwalnianie histaminy.","Antagoniści H₁ I gen. (klemastyna, hydroksyzyna), II gen. (cetyryzyna, desloratadyna); H₂ (famotydyna); stabilizatory mastocytu (kromoglikan, ketotyfen); betahistyna (bloker H₃)."],"kluczowe":[["histydyna"],["mastocyt","komórki tuczne"],["Gq"],["Gs"],["Gi"],["NO","tlenek azotu"],["HCl","kwas solny","wydzielanie żołądkowe"],["presynaptyczn","autoreceptor"],["cetyryzyna","loratadyna","desloratadyna","feksofenadyna"],["famotydyna","ranitydyna","cymetydyna"]],"strony":"46–48"}
```

- `tyl`: 3–8 punktów, każdy ≤ 200 znaków, fachowo i zwięźle, bez emoji, bez HTML, bez nazwisk.
- `kluczowe`: lista grup synonimów (rdzenie słów, małe i wielkie litery bez znaczenia), po których aplikacja uznaje element za podany. 4–10 grup. Każda grupa to jeden element, który student **musi** wymienić. Synonimy realne (nazwy polskie i skróty), rdzenie tak, by łapały odmianę („presynaptyczn”).
- `id`: `farm-<blok małymi>-kNNN`, numeracja ciągła.
- Prawda kliniczna jak w notatce: gdy podręcznik jest nieaktualny, tył podaje stan aktualny, a różnicę zaznacza „(w podręczniku: …)”.

## Ile kart

Pokryj wszystkie pytania otwarte z wejściówek dotyczące bloku (przeformułowane bez nazwisk) i wszystkie leki z `priorytety.txt` obecne w materiale, plus najważniejsze łańcuchy z notatki. Orientacyjnie 40–80 kart na blok (W01 i L02 do 100). Karty `czestosc: "B"` = to, co realnie wraca na wejściówkach i egzaminie.

## Kontrola

Na koniec uruchom:

```bash
python3 - <<'PY'
import json,sys
p='/home/claude/farma/karty/<BLOK>.jsonl'; ids=set(); n=0
for l in open(p):
    d=json.loads(l); n+=1
    assert d['id'] not in ids; ids.add(d['id'])
    assert d['typ'] in ('formatka','lek','wymien','lancuch','porownanie')
    assert 3<=len(d['tyl'])<=8 and all(len(x)<=200 for x in d['tyl'])
    assert 3<=len(d['kluczowe'])<=12 and all(isinstance(g,list) and g for g in d['kluczowe'])
    s=json.dumps(d,ensure_ascii=False).lower()
    assert not any(x in s for x in ['waluga','osadnik','fronczek','chwalba',' maksym ','dr maksym'])
print('OK',n)
PY
```

## Odpowiedź końcowa (max 60 słów)

Ścieżka, liczba kart wg typu, liczba kart B.
