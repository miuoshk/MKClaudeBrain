# Karta agenta mapy leków (dane do interaktywnej mapy farmakologii)

Wyciągasz z jednego bloku **ustrukturyzowane dane**: cele molekularne (receptory, enzymy, kanały, transportery…) i leki, które na nie działają. Z danych wszystkich bloków powstanie jedna klikalna mapa: **cel → leki → efekt → karta leku**. Po polsku, fachowo, zwięźle, bez nazwisk prowadzących, bez emoji, bez HTML.

## Źródła

- Notatka bloku (zweryfikowana, podstawowe źródło): podana w poleceniu. Nie czytaj `*.przed-weryfikacja.md` ani katalogów `czesci/`, `parts/`, plików `p1.md`…
- Materiał: `/home/claude/farma/blocks/<BLOK>/material.txt` (gdy trzeba sprawdzić szczegół lub stronę).
- Karty bloku: `/home/claude/farma/karty/<BLOK>.jsonl` — dla każdego leku, który ma kartę typu `lek`, wpisz jej `id` w pole `karta`.
- Priorytety: podane w poleceniu (`priorytety.txt`) — leki z wysoką liczbą pytań i oznaczone [B] w notatce dostają `"B": true`.

## Wyjście: `/home/claude/farma/mapa/<BLOK>.json`

```json
{
  "blok": "W04",
  "temat": "FARM-04",
  "tytul": "Autonomiczny układ nerwowy",
  "cele": [
    {
      "id": "receptor-beta1",
      "nazwa": "receptor β₁-adrenergiczny",
      "rodzaj": "receptor GPCR",
      "lokalizacja": "serce (węzeł SA, AV, kardiomiocyty), aparat przykłębuszkowy nerki",
      "sygnal": "Gs → ↑ cAMP → PKA",
      "efekt": "↑ HR, ↑ kurczliwość, ↑ przewodzenie AV, ↑ renina",
      "ligand": "noradrenalina, adrenalina"
    }
  ],
  "leki": [
    {
      "id": "metoprolol",
      "nazwa": "metoprolol",
      "grupa": "β-adrenolityk kardioselektywny",
      "cele": [{"cel": "receptor-beta1", "dzialanie": "antagonista"}],
      "mechanizm": "Blokuje β₁ w sercu i nerce → ↓ cAMP w kardiomiocytach.",
      "efekt": "↓ HR, ↓ kurczliwość, ↓ zapotrzebowanie na O₂, ↓ renina → ↓ RR",
      "wskazania": ["nadciśnienie", "choroba wieńcowa", "HFrEF", "tachyarytmie"],
      "dn": ["bradykardia", "blok AV", "zmęczenie", "maskowanie hipoglikemii"],
      "przeciwwskazania": ["blok AV II/III st.", "ciężka bradykardia"],
      "interakcje": ["werapamil/diltiazem → bradykardia, blok AV"],
      "stomatologia": "",
      "B": true,
      "strony": "214",
      "karta": "farm-w07-k014"
    }
  ]
}
```

### Zasady

- **`cele[].id`** — kanoniczny slug ASCII, małe litery, myślniki, **zawsze w tej konwencji**, bo bloki są potem scalane po `id`:
  - receptory: `receptor-<nazwa>` (np. `receptor-beta1`, `receptor-alfa1`, `receptor-m3`, `receptor-h1`, `receptor-5ht3`, `receptor-mu-opioidowy`, `receptor-gaba-a`, `receptor-nmda`, `receptor-d2`, `receptor-at1`, `receptor-mineralokortykoidowy`, `receptor-ppar-gamma`, `receptor-glp1`);
  - enzymy: nazwa enzymu (np. `cox-1`, `cox-2`, `ace`, `ache`, `mao-b`, `comt`, `hmg-coa-reduktaza`, `vkorc1`, `czynnik-xa`, `trombina`, `pde5`, `pompa-protonowa`, `dpp-4`, `wegloanhydraza`, `transpeptydaza-pbp`, `gyraza-dna`, `odwrotna-transkryptaza`, `14-alfa-demetylaza`);
  - kanały: `kanal-na-bramkowany-napieciem`, `kanal-ca-typu-l`, `kanal-k-atp`, `kanal-hcn`…;
  - transportery: `nkcc2`, `ncc`, `enac`, `sglt2`, `sert`, `net`, `vmat2`, `na-k-atpaza`…;
  - struktury drobnoustrojów: `podjednostka-30s`, `podjednostka-50s`, `ergosterol-blona`, `sciana-komorkowa-peptydoglikan`…;
  - gdy lek nie ma jednego celu molekularnego (np. osmotyczne, adsorbenty, witaminy jako substrat), użyj celu-procesu: `proces-<nazwa>` (np. `proces-osmoza-cewkowa`, `proces-wiazanie-kwasow-zolciowych`).
- `rodzaj`: jedno z: `receptor GPCR`, `receptor jonotropowy`, `receptor jądrowy`, `receptor kinazowy`, `enzym`, `kanał jonowy`, `transporter`, `struktura drobnoustroju`, `proces`, `inny`.
- `dzialanie` leku na cel: `agonista`, `częściowy agonista`, `antagonista`, `odwrotny agonista`, `modulator allosteryczny (+)`, `modulator allosteryczny (−)`, `inhibitor`, `aktywator`, `bloker`, `otwieracz`, `substrat/prekursor`, `inny`.
- **Pokrycie:** wszystkie leki z notatki, które mają mechanizm (pomiń same nazwy handlowe i wzmianki bez treści). Każdy cel występujący u choć jednego leku musi być w `cele`. Lek z kilkoma celami (np. klozapina, karwedilol, amiodaron) ma kilka wpisów w `cele`.
- **Pola:** `mechanizm` ≤ 200 znaków (łańcuch ze strzałkami), `efekt` ≤ 160 znaków, listy 1–6 krótkich pozycji (≤ 60 znaków każda). Puste listy dozwolone. `stomatologia`: jedno zdanie, gdy lek ma znaczenie w gabinecie (interakcje z wazokonstryktorem, krwawienie, kserostomia, przerost dziąseł, MRONJ, kandydoza, przebarwienia zębów…), inaczej `""`.
- **Prawda kliniczna jak w notatce:** gdy podręcznik jest nieaktualny, wpisujesz stan aktualny (notatka ma to w ramkach [!POZA]).
- `id` leku: slug ASCII nazwy (np. `kwas-acetylosalicylowy`, `amoksycylina-z-klawulanianem`). `nazwa` po polsku jak w notatce.
- Nie wymyślaj stron — `strony` jak w notatce `(s. N)` lub materiale; gdy nie wiesz, `""`.

## Kontrola

```bash
python3 - <<'PY'
import json
p='/home/claude/farma/mapa/<BLOK>.json'; d=json.load(open(p))
cid={c['id'] for c in d['cele']}; lid=set()
import re
for c in d['cele']: assert re.fullmatch(r'[a-z0-9-]+',c['id']), c['id']
for l in d['leki']:
    assert re.fullmatch(r'[a-z0-9-]+',l['id']) and l['id'] not in lid, l['id']; lid.add(l['id'])
    assert l['cele'] and all(x['cel'] in cid for x in l['cele']), l['id']
    assert len(l['mechanizm'])<=200 and len(l['efekt'])<=160, l['id']
s=json.dumps(d,ensure_ascii=False).lower()
assert not any(x in s for x in ['waluga','osadnik','fronczek','chwalba',' maksym '])
used={x['cel'] for l in d['leki'] for x in l['cele']}
print('OK', len(d['cele']),'celów', len(d['leki']),'leków', 'nieużyte cele:', sorted(cid-used))
PY
```

Nieużyte cele usuń albo przypisz do leków.

## Odpowiedź końcowa (max 60 słów)

Ścieżka, liczba celów i leków, liczba leków B, leki bez jednoznacznego celu (jak potraktowane).
