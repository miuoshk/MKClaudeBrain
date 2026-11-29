from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

wb = Workbook()

# ============================================================
# SHEET 1: Główna tabela referencyjna
# ============================================================
ws = wb.active
ws.title = "Anatomia zębów"

COLOR_SIEKACZE = "E6F1FB"
COLOR_KLY = "FAEEDA"
COLOR_PREMOLARY = "EAF3DE"
COLOR_TRZONOWCE = "EEEDFE"
COLOR_OSMKI = "F1EFE8"

COLOR_HEADER = "051615"
COLOR_HEADER_TEXT = "FFFFFF"
COLOR_GOLD = "C9A84C"

COLOR_SZCZEKA = "FBEAF0"
COLOR_ZUCHWA = "E1F5EE"

thin = Side(border_style="thin", color="B4B2A9")
border_all = Border(left=thin, right=thin, top=thin, bottom=thin)

headers = [
    "FDI",
    "Haderup",
    "Zsigmondy",
    "Łuk",
    "Grupa",
    "Nazwa pełna",
    "Strona",
    "Korzenie",
    "Kanały (typ.)",
    "Guzki",
    "Kształt korony",
    "Kształt bruzd",
    "Funkcja",
    "Cecha unikalna",
]

for col_idx, header in enumerate(headers, start=1):
    cell = ws.cell(row=1, column=col_idx, value=header)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all

data = [
    # ====== SZCZĘKA PRAWA (kwadrant 1) ======
    ("11", "1+", "⌐1", "szczęka", "siekacze", "siekacz centralny górny prawy", "prawa",
     "1", "1", "brzeg sieczny + 3 mamelony u młodych",
     "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
     "brak (brzeg sieczny)",
     "odcinanie kęsów, estetyka, mowa",
     "największy z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej"),

    ("12", "2+", "⌐2", "szczęka", "siekacze", "siekacz boczny górny prawy", "prawa",
     "1", "1", "brzeg sieczny pochylony dystalnie",
     "smuklejsza łopata, brzeg sieczny ukośny",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku"),

    ("13", "3+", "⌐3", "szczęka", "kły", "kieł górny prawy", "prawa",
     "1", "1", "1 guzek sieczny zaostrzony",
     "pięciokąt z wyraźnym szpicem, mocne wypukłości",
     "brak",
     "odrywanie, estetyka, prowadzenie kła",
     "NAJDŁUŻSZY KORZEŃ w uzębieniu; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej"),

    ("14", "4+", "⌐4", "szczęka", "premolary", "pierwszy przedtrzonowiec górny prawy", "prawa",
     "2 (policzkowy + podniebienny)", "2",
     "2 (guzek policzkowy wyższy, podniebienny niższy)",
     "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
     "pojedyncza bruzda przednio-tylna",
     "rozdrabnianie",
     "JEDYNY PREMOLAR Z 2 KORZENIAMI; wcięcie 'na kła' na pow. mezjalnej"),

    ("15", "5+", "⌐5", "szczęka", "premolary", "drugi przedtrzonowiec górny prawy", "prawa",
     "1 (czasem 2)", "1 (czasem 2)",
     "2 guzki równe wysokością",
     "symetryczny sześcian, owalna pow. żująca",
     "pojedyncza bruzda przednio-tylna",
     "rozdrabnianie",
     "symetria guzków; BRAK wcięcia na kła (odróżnia od 14)"),

    ("16", "6+", "⌐6", "szczęka", "trzonowce", "pierwszy trzonowiec górny prawy", "prawa",
     "3 (MB + DB + P)", "4 (MB1 + MB2 + DB + P)",
     "4 + guzek Carabellego u ~25%",
     "romboidalny / czworokątny",
     "litera H (dwie pionowe + jedna pozioma)",
     "miażdżenie",
     "SKOŚNY WAŁEK łączy guzek MP z DB (tylko górne trzonowce!); słynny kanał MB2"),

    ("17", "7+", "⌐7", "szczęka", "trzonowce", "drugi trzonowiec górny prawy", "prawa",
     "3", "3 (czasem 4)",
     "3-4 (3 odmiany wg Zuckerkandla)",
     "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
     "H spłaszczona lub trójkątna",
     "miażdżenie",
     "zanikający guzek dystalno-językowy; większa zmienność niż 16"),

    ("18", "8+", "⌐8", "szczęka", "ósemki", "ząb mądrości górny prawy", "prawa",
     "zmienne (1-3, często zlane)", "zmienne",
     "3-8 (ogromna zmienność)",
     "nieregularny, często szczątkowy 'soplowaty'",
     "promieniste bruzdy zbiegające się centralnie",
     "szczątkowa / rezerwa protetyczna",
     "NAJWIĘKSZA ZMIENNOŚĆ w uzębieniu; ~20% populacji bez zawiązka"),

    # ====== SZCZĘKA LEWA (kwadrant 2) ======
    ("21", "1+", "1¬", "szczęka", "siekacze", "siekacz centralny górny lewy", "lewa",
     "1", "1", "brzeg sieczny + mamelony",
     "łopata",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "lustrzane odbicie 11"),

    ("22", "2+", "2¬", "szczęka", "siekacze", "siekacz boczny górny lewy", "lewa",
     "1", "1", "brzeg sieczny",
     "smuklejsza łopata",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "lustrzane odbicie 12; listewki Y + foramen caecum"),

    ("23", "3+", "3¬", "szczęka", "kły", "kieł górny lewy", "lewa",
     "1", "1", "1",
     "pięciokąt",
     "brak",
     "odrywanie, estetyka, prowadzenie kła",
     "lustrzane odbicie 13"),

    ("24", "4+", "4¬", "szczęka", "premolary", "pierwszy przedtrzonowiec górny lewy", "lewa",
     "2", "2", "2",
     "sześcian",
     "bruzda przednio-tylna",
     "rozdrabnianie",
     "lustrzane odbicie 14; 2 korzenie"),

    ("25", "5+", "5¬", "szczęka", "premolary", "drugi przedtrzonowiec górny lewy", "lewa",
     "1", "1", "2",
     "sześcian symetryczny",
     "bruzda przednio-tylna",
     "rozdrabnianie",
     "lustrzane odbicie 15"),

    ("26", "6+", "6¬", "szczęka", "trzonowce", "pierwszy trzonowiec górny lewy", "lewa",
     "3", "4", "4 + Carabelli",
     "czworokątny",
     "litera H",
     "miażdżenie",
     "lustrzane odbicie 16; skośny wałek + MB2"),

    ("27", "7+", "7¬", "szczęka", "trzonowce", "drugi trzonowiec górny lewy", "lewa",
     "3", "3", "3-4",
     "zmienny",
     "H spłaszczona",
     "miażdżenie",
     "lustrzane odbicie 17"),

    ("28", "8+", "8¬", "szczęka", "ósemki", "ząb mądrości górny lewy", "lewa",
     "zmienne", "zmienne", "3-8",
     "nieregularny",
     "promieniste",
     "szczątkowa",
     "lustrzane odbicie 18"),

    # ====== ŻUCHWA LEWA (kwadrant 3) ======
    ("31", "1-", "1⌐", "żuchwa", "siekacze", "siekacz centralny dolny lewy", "lewa",
     "1", "1 (czasem 2)",
     "brzeg sieczny prosty, prostopadły do osi",
     "dłuto — wąski, symetryczny",
     "brak",
     "odcinanie kęsów, mowa",
     "NAJMNIEJSZY ZĄB W UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone"),

    ("32", "2-", "2⌐", "żuchwa", "siekacze", "siekacz boczny dolny lewy", "lewa",
     "1", "1 (czasem 2)",
     "brzeg sieczny lekko skośny (2-3°)",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "nieco większy od 31; cecha kąta dyskretna"),

    ("33", "3-", "3⌐", "żuchwa", "kły", "kieł dolny lewy", "lewa",
     "1", "1", "1",
     "pięciokąt smuklejszy niż górny",
     "brak",
     "odrywanie, estetyka",
     "korzeń krótszy od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty"),

    ("34", "4-", "4⌐", "żuchwa", "premolary", "pierwszy przedtrzonowiec dolny lewy", "lewa",
     "1", "1",
     "2 (DUŻY policzkowy + MAŁY językowy)",
     "skośny sześcian — spad językowy",
     "bruzda przednio-tylna skrócona",
     "rozdrabnianie",
     "KORONA POCHYLONA JĘZYKOWO; najmniejszy premolar; guzek językowy prawie szczątkowy"),

    ("35", "5-", "5⌐", "żuchwa", "premolary", "drugi przedtrzonowiec dolny lewy", "lewa",
     "1", "1",
     "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
     "sześcian pochylony językowo",
     "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
     "rozdrabnianie",
     "korona też pochylona językowo; guzek językowy w pełni rozwinięty"),

    ("36", "6-", "6⌐", "żuchwa", "trzonowce", "pierwszy trzonowiec dolny lewy", "lewa",
     "2 (mezjalny + dystalny)", "3 (MB + ML + D)",
     "5 (3 policzkowe + 2 językowe)",
     "prostokąt wydłużony mezjo-dystalnie",
     "Y5 (klasyczna) lub +5",
     "miażdżenie",
     "JEDYNY ZĄB Z 5 GUZKAMI BEZ NAZWY WŁASNEJ; otwór ślepy na pow. policzkowej"),

    ("37", "7-", "7⌐", "żuchwa", "trzonowce", "drugi trzonowiec dolny lewy", "lewa",
     "2", "3",
     "4 (2 policzkowe + 2 językowe, równe)",
     "kwadratowy",
     "krzyż (+)",
     "miażdżenie",
     "4 równe guzki; jedna bruzda z otworem ślepym na policzkowej"),

    ("38", "8-", "8⌐", "żuchwa", "ósemki", "ząb mądrości dolny lewy", "lewa",
     "2 (często zlane)", "2-3",
     "4-5",
     "nieregularny",
     "zmienne",
     "szczątkowa",
     "radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów"),

    # ====== ŻUCHWA PRAWA (kwadrant 4) ======
    ("41", "1-", "⌐1", "żuchwa", "siekacze", "siekacz centralny dolny prawy", "prawa",
     "1", "1", "brzeg sieczny",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "lustrzane odbicie 31; najmniejszy ząb"),

    ("42", "2-", "⌐2", "żuchwa", "siekacze", "siekacz boczny dolny prawy", "prawa",
     "1", "1", "brzeg sieczny",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "lustrzane odbicie 32"),

    ("43", "3-", "⌐3", "żuchwa", "kły", "kieł dolny prawy", "prawa",
     "1", "1", "1",
     "pięciokąt",
     "brak",
     "odrywanie, estetyka",
     "lustrzane odbicie 33"),

    ("44", "4-", "⌐4", "żuchwa", "premolary", "pierwszy przedtrzonowiec dolny prawy", "prawa",
     "1", "1", "2",
     "skośny sześcian",
     "bruzda skrócona",
     "rozdrabnianie",
     "lustrzane odbicie 34; korona pochylona językowo"),

    ("45", "5-", "⌐5", "żuchwa", "premolary", "drugi przedtrzonowiec dolny prawy", "prawa",
     "1", "1", "2 lub 3",
     "sześcian",
     "Y lub +",
     "rozdrabnianie",
     "lustrzane odbicie 35"),

    ("46", "6-", "⌐6", "żuchwa", "trzonowce", "pierwszy trzonowiec dolny prawy", "prawa",
     "2", "3", "5",
     "prostokąt",
     "Y5 / +5",
     "miażdżenie",
     "lustrzane odbicie 36; 5 guzków; otwór ślepy na policzkowej"),

    ("47", "7-", "⌐7", "żuchwa", "trzonowce", "drugi trzonowiec dolny prawy", "prawa",
     "2", "3", "4",
     "kwadrat",
     "krzyż (+)",
     "miażdżenie",
     "lustrzane odbicie 37"),

    ("48", "8-", "⌐8", "żuchwa", "ósemki", "ząb mądrości dolny prawy", "prawa",
     "2", "2-3", "4-5",
     "nieregularny",
     "zmienne",
     "szczątkowa",
     "lustrzane odbicie 38; radix entomolaris"),
]

group_colors = {
    "siekacze": COLOR_SIEKACZE,
    "kły": COLOR_KLY,
    "premolary": COLOR_PREMOLARY,
    "trzonowce": COLOR_TRZONOWCE,
    "ósemki": COLOR_OSMKI,
}

for row_idx, row in enumerate(data, start=2):
    group = row[4]
    fill_color = group_colors.get(group, "FFFFFF")
    for col_idx, value in enumerate(row, start=1):
        cell = ws.cell(row=row_idx, column=col_idx, value=value)
        cell.font = Font(name="Arial", size=10)
        cell.fill = PatternFill("solid", start_color=fill_color)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        if col_idx in (1, 2, 3):
            cell.font = Font(name="Arial", size=10, bold=True)
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

column_widths = {
    "A": 7,
    "B": 9,
    "C": 10,
    "D": 9,
    "E": 11,
    "F": 32,
    "G": 8,
    "H": 18,
    "I": 18,
    "J": 32,
    "K": 32,
    "L": 28,
    "M": 22,
    "N": 48,
}
for col_letter, width in column_widths.items():
    ws.column_dimensions[col_letter].width = width

ws.freeze_panes = "A2"
ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{len(data)+1}"

ws.row_dimensions[1].height = 32
for r in range(2, len(data) + 2):
    ws.row_dimensions[r].height = 56

# ============================================================
# SHEET 2: Self-test (do zakrywania kolumn)
# ============================================================
ws2 = wb.create_sheet("Self-test")

ws2.cell(row=1, column=1, value="Instrukcja").font = Font(name="Arial", bold=True, size=12, color=COLOR_HEADER_TEXT)
ws2.cell(row=1, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws2.merge_cells("A1:H1")
ws2.cell(row=1, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws2.row_dimensions[1].height = 22

instrukcja = (
    "Tryb nauki: ukryj kolumny C-H (kliknij prawym na nagłówek kolumny → 'Ukryj'), zostaw tylko numer FDI i spróbuj "
    "odpowiedzieć z pamięci na każde pole. Potem odkryj kolumny i sprawdź. Alternatywnie: ukryj samą kolumnę F (nazwa) "
    "i spróbuj odszyfrować numer FDI na nazwę anatomiczną. Działa też w drugą stronę: ukryj A-C i spróbuj zapisać "
    "numer we wszystkich trzech systemach na podstawie nazwy zęba."
)
ws2.cell(row=2, column=1, value=instrukcja).font = Font(name="Arial", size=10, italic=True)
ws2.cell(row=2, column=1).alignment = Alignment(wrap_text=True, vertical="top")
ws2.merge_cells("A2:H2")
ws2.row_dimensions[2].height = 56

test_headers = ["FDI", "Haderup", "Zsigmondy", "Nazwa", "Korzenie", "Kanały", "Guzki", "Cecha unikalna"]
for col_idx, header in enumerate(test_headers, start=1):
    cell = ws2.cell(row=3, column=col_idx, value=header)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all
ws2.row_dimensions[3].height = 24

# Self-test ciągnie dane formułami z arkusza głównego — pozwala modyfikować główny bez dublowania
for row_idx in range(2, 34):
    target_row = row_idx + 2  # offset bo nagłówek self-test jest w wierszu 3
    ws2.cell(row=target_row, column=1, value=f"='Anatomia zębów'!A{row_idx}")
    ws2.cell(row=target_row, column=2, value=f"='Anatomia zębów'!B{row_idx}")
    ws2.cell(row=target_row, column=3, value=f"='Anatomia zębów'!C{row_idx}")
    ws2.cell(row=target_row, column=4, value=f"='Anatomia zębów'!F{row_idx}")
    ws2.cell(row=target_row, column=5, value=f"='Anatomia zębów'!H{row_idx}")
    ws2.cell(row=target_row, column=6, value=f"='Anatomia zębów'!I{row_idx}")
    ws2.cell(row=target_row, column=7, value=f"='Anatomia zębów'!J{row_idx}")
    ws2.cell(row=target_row, column=8, value=f"='Anatomia zębów'!N{row_idx}")

    group_name = data[row_idx - 2][4]
    fill_color = group_colors.get(group_name, "FFFFFF")
    for col_idx in range(1, 9):
        cell = ws2.cell(row=target_row, column=col_idx)
        cell.font = Font(name="Arial", size=10)
        cell.fill = PatternFill("solid", start_color=fill_color)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        if col_idx in (1, 2, 3):
            cell.font = Font(name="Arial", size=10, bold=True)
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws2.row_dimensions[target_row].height = 42

test_widths = {
    "A": 8,
    "B": 10,
    "C": 11,
    "D": 34,
    "E": 20,
    "F": 18,
    "G": 32,
    "H": 50,
}
for col_letter, width in test_widths.items():
    ws2.column_dimensions[col_letter].width = width

ws2.freeze_panes = "A4"

# ============================================================
# SHEET 3: Mnemoniki i zasady
# ============================================================
ws3 = wb.create_sheet("Mnemoniki")

ws3.cell(row=1, column=1, value="8 zasad zapamiętywania anatomii zębów").font = Font(
    name="Arial", bold=True, size=14, color="FFFFFF"
)
ws3.cell(row=1, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws3.merge_cells("A1:C1")
ws3.cell(row=1, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws3.row_dimensions[1].height = 30

zasady = [
    ("1. Symetria diagonalna",
     "Każdy ząb ma 3 lustrzane bliźniaki — 16 = 26 = 36 = 46 pod względem strukturalnym. Uczysz się 8 zębów prawej dolnej połowy, reszta leci sama przez symetrię.",
     "Mnemonika: 'Uczę się prawej dolnej, reszta leci sama'"),

    ("2. Piramida korzeni",
     "Górne (szczęka): 1→1→1→2→1→3→3→zmienne. Dolne (żuchwa): 1→1→1→1→1→2→2→zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową), dolne siedzą w litej żuchwie na 2 korzeniach.",
     "Wyjątek KILLER: 14/24 ma 2 korzenie — jedyny taki premolar"),

    ("3. Kanały = korzenie + wyjątki endo",
     "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (MB1+MB2+DB+P) — słynny 'MB2 endodoncji'. 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
     "Mezjalny korzeń prawie zawsze ma większą szansę na 2 kanały"),

    ("4. Guzki od 0 do 5",
     "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne 16/26 — 4 + Carabelli u 25%. Trzonowce górne 17/27 — 3-4. Trzonowce dolne 36/46 — 5. Trzonowce dolne 37/47 — 4.",
     "Funkcja dyktuje kształt: 'przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą'"),

    ("5. Bruzdy = 3 wzory",
     "H (dwie pionowe + jedna pozioma) — pierwszy trzonowiec górny (16/26). Y5 (trójramienna) — pierwszy trzonowiec dolny z 5 guzkami. Krzyż + — drugi trzonowiec dolny (37/47) z 4 guzkami.",
     "Mnemonika: 'Górne trzonowce mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +'"),

    ("6. Skośny wałek = górny trzonowiec",
     "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach (16, 26, 17, 27). Widzisz go → natychmiast wiesz, że to ząb szczęki.",
     "Na OSCE wskaż skośny wałek — egzaminator wie, że umiesz"),

    ("7. Cechy Mühlreitera (K-K-W)",
     "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Spełnia każdy ząb, ale z różną jasnością: kły — 3/3 najostrzej, siekacze górne — wyraźnie, siekacze dolne — ledwo, trzonowce — cecha korzenia wyraźna.",
     "Dla identyfikacji strony zacznij od kła, tam cechy są najostrzejsze"),

    ("8. Dolne premolary pochylone językowo",
     "TYLKO 34, 35, 44, 45 mają koronę pochyloną językowo względem osi korzenia. Łuk dolny jest węższy niż górny, więc korony dolnych muszą 'nadgonić' aby trafić w bruzdy górnych trzonowców przy okluzji.",
     "Widzisz przekrzywiony premolar → to dolny"),
]

header_names = ["Zasada", "Opis", "Skojarzenie / mnemonika"]
for col_idx, name in enumerate(header_names, start=1):
    cell = ws3.cell(row=2, column=col_idx, value=name)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all
ws3.row_dimensions[2].height = 24

for row_idx, (tytul, opis, skojarzenie) in enumerate(zasady, start=3):
    ws3.cell(row=row_idx, column=1, value=tytul).font = Font(name="Arial", bold=True, size=11, color="854F0B")
    ws3.cell(row=row_idx, column=2, value=opis).font = Font(name="Arial", size=10)
    ws3.cell(row=row_idx, column=3, value=skojarzenie).font = Font(name="Arial", size=10, italic=True, color="0F6E56")
    for col_idx in range(1, 4):
        cell = ws3.cell(row=row_idx, column=col_idx)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        cell.fill = PatternFill("solid", start_color="FAEEDA" if row_idx % 2 == 0 else "FFFFFF")
    ws3.row_dimensions[row_idx].height = 72

# Sekcja — protokół identyfikacji na OSCE
start_row = 3 + len(zasady) + 2
ws3.cell(row=start_row, column=1, value="Protokół identyfikacji zęba na OSCE (5 kroków)").font = Font(
    name="Arial", bold=True, size=13, color="FFFFFF"
)
ws3.cell(row=start_row, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws3.merge_cells(start_row=start_row, start_column=1, end_row=start_row, end_column=3)
ws3.cell(row=start_row, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws3.row_dimensions[start_row].height = 28

kroki = [
    ("Krok 1 — górny czy dolny?",
     "Liczba korzeni: 3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar (14/24). Kształt korony: łopata = górny siekacz, dłuto = dolny siekacz."),
    ("Krok 2 — która grupa?",
     "Patrz na liczbę guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec. Kształt korony potwierdza: klin → siekacz, szpic → kieł, sześcian → premolar/trzonowiec."),
    ("Krok 3 — który z grupy?",
     "Pierwszy trzonowiec górny — skośny wałek + bruzda H. Pierwszy trzonowiec dolny — 5 guzków + bruzda Y5. Kieł górny — najdłuższy korzeń. Zastosuj cechę unikalną z tabeli."),
    ("Krok 4 — lewy czy prawy?",
     "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową. Korzeń odchylony dystalnie wskazuje kierunek 'od środka'. Dla trzonowców: guzek DB jest zawsze mniejszy od MB."),
    ("Krok 5 — numer FDI + konwersja",
     "Zapisz FDI (kwadrant + pozycja). Konwertuj na Haderup (cyfra + znak kwadrantu: + górne, - dolne, znak po cyfrze = prawa, przed cyfrą = lewa). Konwertuj na Zsigmondy (cyfra + kątownik kwadrantu)."),
]
for idx, (nazwa_kroku, opis) in enumerate(kroki, start=start_row + 1):
    ws3.cell(row=idx, column=1, value=nazwa_kroku).font = Font(name="Arial", bold=True, size=11)
    ws3.cell(row=idx, column=2, value=opis).font = Font(name="Arial", size=10)
    ws3.merge_cells(start_row=idx, start_column=2, end_row=idx, end_column=3)
    for col_idx in (1, 2):
        cell = ws3.cell(row=idx, column=col_idx)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        cell.fill = PatternFill("solid", start_color="F1EFE8")
    ws3.row_dimensions[idx].height = 54

ws3.column_dimensions["A"].width = 28
ws3.column_dimensions["B"].width = 60
ws3.column_dimensions["C"].width = 40

wb.save("/home/claude/anatomia_zebow.xlsx")
print("done")
