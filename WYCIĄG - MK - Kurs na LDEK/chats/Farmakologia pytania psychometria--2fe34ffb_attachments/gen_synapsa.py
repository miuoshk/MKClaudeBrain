"""Generator schematu: synapsa adrenergiczna (poziom 3) wg KONTRAKT-SVG v1.
Warstwy: #base (nieklikalna), #hotspots (g.hs[data-cel]), #labels (żywy tekst), #pins (puste — wypełnia aplikacja)."""
import math

W, H = 900, 680
out = []
def a(s): out.append(s)

def rec7(x, y, color, flip=False):
    """Receptor GPCR: 7 przejść przez błonę (wężyk), środek w (x, y)."""
    h = 20; w = 9; d = []
    x0 = x - 3 * w
    for i in range(7):
        xi = x0 + i * w
        y1, y2 = (y - h, y + h) if i % 2 == 0 else (y + h, y - h)
        if i == 0:
            d.append(f"M{xi-10} {y1-10} Q{xi-4} {y1-12} {xi} {y1}")
        d.append(f"L{xi} {y2}")
        if i < 6:
            nx = xi + w
            d.append(f"Q{xi + w/2} {y2 + (8 if y2 > y else -8)} {nx} {y2}")
    d.append(f"Q{x0 + 6*w + 6} {y + h + 12} {x0 + 6*w + 14} {y + h + 6}")
    return f'<path d="{" ".join(d)}" fill="none" stroke="var(--d-{color})" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'

def barrel(x, y, color, label=None):
    return (f'<rect x="{x-16}" y="{y-24}" width="14" height="48" rx="7" fill="var(--d-{color})"/>'
            f'<rect x="{x+2}" y="{y-24}" width="14" height="48" rx="7" fill="var(--d-{color})" opacity=".8"/>')

def pill(x, y, w, txt, color):
    return (f'<rect x="{x-w/2}" y="{y-13}" width="{w}" height="26" rx="13" fill="var(--d-{color})"/>'
            f'<text x="{x}" y="{y+4.5}" text-anchor="middle" class="t-on" pointer-events="none">{txt}</text>')

def na(x, y, r=7):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="var(--d-na)" stroke="var(--d-na-line)" stroke-width="1.2"/>'

def arrow(d, cls="arr"):
    return f'<path d="{d}" class="{cls}" marker-end="url(#ah)"/>'

a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" data-schemat="synapsa-adrenergiczna" data-poziom="3" data-wersja="1">')
a('''<defs>
<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--d-ink2)"/></marker>
<marker id="ahi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--d-inhib)"/></marker>
<radialGradient id="gPre" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="var(--d-cell-hi)"/><stop offset="1" stop-color="var(--d-cell)"/></radialGradient>
<linearGradient id="gPost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--d-cell2-hi)"/><stop offset="1" stop-color="var(--d-cell2)"/></linearGradient>
<radialGradient id="gVes" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="var(--d-ves-hi)"/><stop offset="1" stop-color="var(--d-ves)"/></radialGradient>
<pattern id="pMem" width="9" height="16" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="3" r="2.6" fill="var(--d-mem)"/><circle cx="4.5" cy="13" r="2.6" fill="var(--d-mem)"/><path d="M3.3 5 L3.3 11 M5.7 5 L5.7 11" stroke="var(--d-mem)" stroke-width=".8"/></pattern>
</defs>''')

# ---------- BASE ----------
a('<g id="base">')
a(f'<rect width="{W}" height="{H}" fill="var(--d-bg)"/>')
# szczelina
a('<text x="30" y="372" class="t-cap">SZCZELINA SYNAPTYCZNA</text>')
# zakończenie presynaptyczne
pre = "M390 0 L390 44 Q150 58 128 196 Q118 300 214 322 L686 322 Q782 300 772 196 Q750 58 510 44 L510 0 Z"
a(f'<path d="{pre}" fill="url(#gPre)"/>')
a(f'<path d="{pre}" fill="none" stroke="url(#pMem)" stroke-width="16"/>')
a('<text x="400" y="24" class="t-cap">AKSON WSPÓŁCZULNY</text>')
# komórka postsynaptyczna
a(f'<rect x="40" y="404" width="{W-80}" height="{H-404}" rx="18" fill="url(#gPost)"/>')
a(f'<path d="M58 404 L{W-58} 404" stroke="url(#pMem)" stroke-width="16"/>')
a(f'<text x="58" y="{H-18}" class="t-cap">KOMÓRKA EFEKTOROWA (MIĘSIEŃ GŁADKI, KARDIOMIOCYT…)</text>')
# mitochondrium
a('<ellipse cx="660" cy="150" rx="78" ry="34" fill="var(--d-mito)" stroke="var(--d-mito-line)" stroke-width="2"/>')
a('<path d="M600 150 q10-22 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="var(--d-mito-line)" stroke-width="2"/>')
a('<text x="660" y="196" text-anchor="middle" class="t-small">mitochondrium</text>')
# pęcherzyk magazynujący
a('<circle cx="470" cy="196" r="50" fill="url(#gVes)" stroke="var(--d-ves-line)" stroke-width="2.5"/>')
for (x, y) in [(452,180),(478,172),(492,198),(462,206),(482,222),(448,226),(470,192)]:
    a(na(x, y, 6))
a('<text x="470" y="262" text-anchor="middle" class="t-small">pęcherzyk: DA → NA (β-hydroksylaza dopaminy)</text>')
# drugi mniejszy pęcherzyk
a('<circle cx="330" cy="268" r="26" fill="url(#gVes)" stroke="var(--d-ves-line)" stroke-width="2"/>')
for (x, y) in [(322,262),(338,272),(330,258)]:
    a(na(x, y, 5))
# pęcherzyk w fuzji
a('<path d="M548 322 Q548 282 580 282 Q612 282 612 322" fill="url(#gVes)" stroke="var(--d-ves-line)" stroke-width="2.5"/>')
for (x, y) in [(566,304),(592,300),(580,340),(560,356),(604,350),(588,372)]:
    a(na(x, y, 6))
# NA w szczelinie przy receptorach
for (x, y) in [(232,382),(452,380),(640,380),(700,346),(270,346)]:
    a(na(x, y, 6))
# szlak syntezy
a('<text x="196" y="112" class="t-mol">tyrozyna</text>')
a(arrow("M228 120 L260 150"))
a('<text x="232" y="194" class="t-mol">DOPA</text>')
a(arrow("M268 200 L318 214"))
a('<text x="316" y="232" class="t-mol">dopamina</text>')
a(arrow("M384 222 L414 210"))
# szlaki: wychwyt, rozkład, sprzężenie zwrotne
a(arrow("M712 360 Q760 330 744 300"))            # wychwyt NET
a(arrow("M720 254 Q700 218 690 188"))            # NA → MAO
a('<path d="M268 350 Q238 336 244 310" class="arr-i" marker-end="url(#ahi)"/>')  # α2 hamuje
a('<path d="M250 300 Q400 320 540 300" class="arr-i" stroke-dasharray="4 5" marker-end="url(#ahi)"/>')
a('<text x="300" y="296" class="t-small t-inhib">α₂ hamuje uwalnianie NA</text>')
# odpowiedzi postsynaptyczne
a('<text x="128" y="476" class="t-path">Gq → PLC → IP₃, DAG</text><text x="128" y="494" class="t-path">→ ↑ Ca²⁺ → skurcz mięśni gładkich naczyń</text>')
a('<text x="392" y="476" class="t-path">Gs → ↑ cAMP → PKA</text><text x="392" y="494" class="t-path">→ ↑ HR, ↑ kurczliwość, ↑ renina</text>')
a('<text x="590" y="476" class="t-path">Gs → ↑ cAMP</text><text x="590" y="494" class="t-path">→ rozkurcz oskrzeli i macicy</text>')
a(arrow("M760 560 L800 560"))
a('<text x="700" y="590" class="t-small">NA → normetanefryna</text>')
a('<text x="58" y="636" class="t-note">Receptory α₁, β₁ i β₂ leżą w różnych tkankach — na schemacie zebrane w jednej komórce.</text>')
a('</g>')

# ---------- HOTSPOTS ----------
def hs(cel, inner, name):
    a(f'<g class="hs" data-cel="{cel}" data-nazwa="{name}" tabindex="0" role="button" aria-label="{name}">{inner}</g>')

a('<g id="hotspots">')
hs("hydroksylaza-tyrozyny", pill(258, 166, 108, "hydroksylaza Tyr", "enz"), "hydroksylaza tyrozyny")
hs("dekarboksylaza-aminokwasow-aromatycznych", pill(290, 216, 92, "DDC", "enz"), "dekarboksylaza DOPA")
hs("vmat2", barrel(420, 196, "trans"), "VMAT2 (pęcherzykowy transporter monoamin)")
hs("proces-uwalnianie-noradrenaliny", '<circle cx="580" cy="322" r="40" fill="var(--d-hit)" opacity="0"/>', "uwalnianie NA z pęcherzyka")
hs("mao-a", pill(660, 116, 74, "MAO-A", "enz"), "monoaminooksydaza A")
hs("net", barrel(740, 322, "trans"), "NET (wychwyt zwrotny NA)")
hs("receptor-alfa2", rec7(268, 322, "rec-a2"), "receptor α₂ (presynaptyczny)")
hs("receptor-alfa1", rec7(232, 404, "rec-a1"), "receptor α₁")
hs("receptor-beta1", rec7(452, 404, "rec-b"), "receptor β₁")
hs("receptor-beta2", rec7(642, 404, "rec-b2"), "receptor β₂")
hs("comt", pill(724, 560, 74, "COMT", "enz"), "katecholo-O-metylotransferaza")
a('</g>')

# ---------- LABELS ----------
a('<g id="labels" pointer-events="none">')
for (x, y, t, anc) in [(420,140,"VMAT2","middle"),(784,322,"NET","start"),(196,326,"α₂","end"),
                       (232,446,"α₁","middle"),(452,446,"β₁","middle"),(642,446,"β₂","middle"),
                       (590,270,"egzocytoza (Ca²⁺)","middle")]:
    a(f'<text x="{x}" y="{y}" text-anchor="{anc}" class="t-lbl">{t}</text>')
a('</g>')
a('<g id="pins"></g>')
a('</svg>')
open('/home/claude/mapa/pilot/synapsa-adrenergiczna.svg', 'w').write('\n'.join(out))
print('ok', len('\n'.join(out)))
