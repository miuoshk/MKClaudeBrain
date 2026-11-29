# -*- coding: utf-8 -*-
"""Lista rycin — dokument produkcyjny A4 (HTML → PDF)."""
import os, sys, html, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shotlist import SHOTS, KINDS

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def E(s):
    return html.escape(s or "")


SECTIONS = {
    "7.1": "Aparaty w uzębieniu mlecznym i mieszanym",
    "7.2": "Aparaty czynnościowe",
    "7.3": "Aparaty sprężynowe",
    "7.4": "Aparaty mechaniczne",
    "7.5": "Aparaty stałe czynnościowe",
    "7.6": "Biomechanika ruchu zębów",
    "7.7": "Miniimplanty ortodontyczne",
    "7.8": "Aparaty stałe grubołukowe",
    "7.9": "Aparaty stałe cienkołukowe",
    "7.10": "Inne aparaty",
    "7.11": "Retencja wyników leczenia",
}


def sec_key(s):
    parts = s["sec"].split(".")
    return ".".join(parts[:2])


CSS = r"""
@page{size:A4 portrait;margin:14mm 13mm 16mm}
:root{
 --ink:#0F1B2D;--inksoft:#3A4A61;--paper:#FAF8F4;--surface:#ECE6DC;--line:#C9C1B4;
 --teal:#0F8B8D;--teald:#0A6265;--teall:#D3EAEA;--orange:#E36414;--orangel:#FBE3D2;
 --violet:#6D5BD0;--violetl:#E4E0F8;--gold:#C99A2E;--goldl:#F7EBCF;--red:#C42E2E;--redl:#F8DCDC;
 --green:#2E7D5B;--greenl:#D8EDE3;--muted:#7C8AA0;
 --sans:"Calibri","Carlito","Trebuchet MS",system-ui,sans-serif;
 --serif:"Cambria","Caladea",Georgia,serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--sans);color:var(--ink);background:#fff;font-size:10pt;line-height:1.45}
h1,h2,h3{font-family:var(--serif);font-weight:700;line-height:1.15}
.cover{background:var(--ink);color:#fff;padding:26mm 18mm;margin:-14mm -13mm 10mm;
 page-break-after:always;min-height:255mm;display:flex;flex-direction:column}
.cover .kick{font-size:8.5pt;letter-spacing:.18em;text-transform:uppercase;color:var(--teall);font-weight:700}
.cover h1{font-size:30pt;margin:8mm 0 4mm}
.cover .sub{font-size:12pt;color:var(--teall);max-width:130mm;line-height:1.5}
.cover .rule{width:34mm;height:1.2mm;background:var(--teal);margin:8mm 0}
.legend{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.lg{background:#1c2739;border-radius:3mm;padding:5mm}
.lg b{display:block;font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase;margin-bottom:2mm}
.lg p{font-size:8.5pt;color:#c3cdda;line-height:1.45}
.lg .cnt{float:right;font-family:var(--serif);font-size:14pt;color:#fff;line-height:1}
.rules{margin-top:6mm;background:#2a1a16;border-left:1.2mm solid var(--orange);border-radius:2mm;padding:5mm}
.rules b{color:#ffb287;font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase}
.rules p{font-size:8.5pt;color:#e4d6cf;margin-top:2mm;line-height:1.5}

h2.sec{font-size:15pt;margin:7mm 0 3mm;padding-bottom:2mm;border-bottom:.6mm solid var(--ink);
 page-break-after:avoid}
h2.sec span{font-family:var(--sans);font-size:9pt;font-weight:700;color:var(--muted);
 letter-spacing:.1em;text-transform:uppercase;display:block;margin-bottom:1mm}
.card{border:.35mm solid var(--line);border-radius:3mm;padding:4.5mm 5mm;margin-bottom:4mm;
 page-break-inside:avoid;background:var(--paper)}
.hd{display:grid;grid-template-columns:20mm 1fr auto;gap:4mm;align-items:start;
 border-bottom:.3mm solid var(--line);padding-bottom:3mm;margin-bottom:3mm}
.id{font-family:var(--serif);font-size:17pt;font-weight:700;color:var(--k)}
.id small{display:block;font-family:var(--sans);font-size:7pt;color:var(--muted);font-weight:700;
 letter-spacing:.08em;margin-top:.5mm}
.nm{font-size:11.5pt;font-weight:700;line-height:1.25}
.nm em{display:block;font-style:normal;font-size:8pt;color:var(--muted);font-weight:400;margin-top:1mm}
.badge{background:var(--k);color:#fff;font-size:7.5pt;font-weight:700;letter-spacing:.08em;
 text-transform:uppercase;padding:1.5mm 3mm;border-radius:6mm;white-space:nowrap}
.chk{width:6mm;height:6mm;border:.4mm solid var(--muted);border-radius:1.2mm;margin-top:2mm}
.row{display:grid;grid-template-columns:26mm 1fr;gap:4mm;margin-bottom:2.5mm}
.row b{font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:700;
 padding-top:.6mm}
.row p{font-size:9.5pt;line-height:1.5}
.row.cap p{font-style:italic;background:var(--surface);border-radius:2mm;padding:2.5mm 3.5mm;font-size:9pt}
.row.alt p{color:var(--muted);font-size:9pt}
.risk{background:var(--kl);border-radius:2mm;padding:2.5mm 3.5mm;font-size:8.5pt;color:var(--ink);
 margin-top:1mm}
.risk b{color:var(--k);font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase}
.opt{display:inline-block;background:var(--surface);color:var(--muted);font-size:7pt;font-weight:700;
 letter-spacing:.1em;text-transform:uppercase;padding:1mm 2.5mm;border-radius:5mm;margin-left:2mm}
.k-teal{--k:var(--teal);--kl:var(--teall)} .k-orange{--k:var(--orange);--kl:var(--orangel)}
.k-violet{--k:var(--violet);--kl:var(--violetl)} .k-gold{--k:var(--gold);--kl:var(--goldl)}
.k-green{--k:var(--green);--kl:var(--greenl)} .k-red{--k:var(--red);--kl:var(--redl)}
.foot{margin-top:8mm;padding-top:3mm;border-top:.3mm solid var(--line);font-size:8pt;color:var(--muted)}
"""


def build_html():
    from collections import Counter
    cnt = Counter(s["kind"] for s in SHOTS)
    order = ["MODEL", "APARAT", "KLINIKA", "RTG", "STOCK", "CC"]
    legend = ""
    for k in order:
        if not cnt.get(k):
            continue
        lab, col, risk = KINDS[k]
        legend += (f'<div class="lg k-{col}"><span class="cnt">{cnt[k]}</span>'
                   f'<b style="color:var(--k)">{E(lab)}</b><p>{E(risk)}</p></div>')

    body = ""
    last = None
    for s in sorted(SHOTS, key=lambda x: (float(sec_key(x).split(".")[1]), x["id"])):
        sk = sec_key(s)
        if sk != last:
            last = sk
            body += f'<h2 class="sec"><span>Rozdział {E(sk)}</span>{E(SECTIONS[sk])}</h2>'
        lab, col, risk = KINDS[s["kind"]]
        opt = '<span class="opt">opcjonalna</span>' if s.get("optional") else ""
        body += f"""<div class="card k-{col}">
 <div class="hd">
   <div class="id">{E(s['id'])}<small>{E(s['sec'])}</small></div>
   <div class="nm">{E(s['name'])}{opt}<em>Slajd oznaczony w decku tym samym numerem</em></div>
   <div style="text-align:right"><div class="badge">{E(lab)}</div><div class="chk"></div></div>
 </div>
 <div class="row"><b>Co ma być widoczne</b><p>{E(s['what'])}</p></div>
 <div class="row"><b>Skąd to wziąć</b><p>{E(s['src'])}</p></div>
 <div class="row cap"><b>Podpis pod ryciną</b><p>{E(s['caption'])}</p></div>
 <div class="row alt"><b>Jeśli nie zdobędziesz</b><p>{E(s['alt'])}</p></div>
 <div class="risk"><b>{E(lab)}</b><br>{E(risk)}</div>
</div>"""

    n_opt = sum(1 for s in SHOTS if s.get("optional"))
    doc = f"""<!doctype html><html lang="pl"><head><meta charset="utf-8">
<title>Lista rycin — Aparaty profilaktyczne i lecznicze</title><style>{CSS}</style></head><body>
<div class="cover">
  <div class="kick">Kurs na LDEK · dokument produkcyjny</div>
  <h1>Lista rycin</h1>
  <div class="rule"></div>
  <div class="sub">Ortodoncja, rozdział 7 — „Aparaty profilaktyczne i lecznicze”.<br>
  {len(SHOTS)} ponumerowanych rycin (R-01…R-{len(SHOTS):02d}), z czego {n_opt} opcjonalne.
  Numer w tym dokumencie odpowiada numerowi na placeholderze w prezentacji.</div>
  <div class="rules">
    <b>Czego NIE wolno użyć na kursie komercyjnym</b>
    <p>Skany z podręczników — objęte prawem autorskim. · Radiopaedia — licencja CC BY-NC-SA, człon
    <i>non-commercial</i> wyklucza kurs płatny. · Obrazy medyczne generowane przez AI — halucynują
    anatomię (dodatkowe korzenie, kanały donikąd), a kursanci to wyłapią i stracisz wiarygodność.</p>
    <p><b style="color:#ffb287">Anonimizacja RTG:</b> dane pacjenta są w DWÓCH miejscach — w metadanych
    DICOM oraz wypalone bezpośrednio w rogu obrazu. Sam eksport do JPG nie usuwa nadruku, trzeba wykadrować.</p>
    <p><b style="color:#ffb287">Zdjęcia wewnątrzustne:</b> pisemna zgoda pacjenta na wykorzystanie
    w materiałach edukacyjnych. Kadr od czubka nosa do bródki — bez oczu i bez cech identyfikujących.</p>
  </div>
  <div class="legend">{legend}</div>
</div>
{body}
<div class="foot">Kolejność pracy, która oszczędza najwięcej czasu: najpierw jedno popołudnie w pracowni
technicznej (11 rycin typu MODEL GIPSOWY i APARAT NA STOLE — bez zgód i bez licencji), potem seria zdjęć
podczas normalnych wizyt, na końcu to, co wymaga polowania na konkretny przypadek.</div>
</body></html>"""
    return doc


if __name__ == "__main__":
    out_html = os.path.join(ROOT, "Lista-rycin.html")
    with open(out_html, "w", encoding="utf-8") as f:
        f.write(build_html())
    print(f"HTML: {out_html}")
