from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment

OUT = "/mnt/user-data/outputs/DentIT-czlonkowie-kola.xlsx"

# Kurs na LDEK, motyw jasny
GREEN = "002A27"; GOLD = "C9A84C"; GOLD_INK = "7A5C14"; SAGE = "367368"
GROUND = "F4F0E8"; PANEL = "FFFFFF"; CHROME = "ECE6D8"; LINE = "DDD5C4"
INK = "002A27"; MUTED = "5E776E"; CREAM = "F4F0E8"

F = "Arial"
def font(sz=10, bold=False, color=INK, italic=False):
    return Font(name=F, size=sz, bold=bold, color=color, italic=italic)
def fill(c):
    return PatternFill("solid", start_color=c, end_color=c)
thin = Side(style="thin", color=LINE)
box = Border(left=thin, right=thin, top=thin, bottom=thin)
gold_bottom = Border(bottom=Side(style="thick", color=GOLD))
wrap_top = Alignment(wrap_text=True, vertical="top")
center = Alignment(horizontal="center", vertical="center", wrap_text=True)

wb = Workbook()

# ---------------- Słowniki ----------------
sl = wb.active
sl.title = "Słowniki"
specs = [
    "Chirurgia stomatologiczna",
    "Chirurgia szczękowo-twarzowa",
    "Ortodoncja",
    "Periodontologia",
    "Protetyka stomatologiczna",
    "Stomatologia dziecięca",
    "Stomatologia zachowawcza z endodoncją",
    "Jeszcze nie wiem",
    "Inna – wpisz w uwagach",
]
checi = [
    "Wysoka – chcę prowadzić własny projekt",
    "Średnia – chcę pracować w zespole projektu",
    "Niska – na początek obserwuję",
]
kierunki = [
    ("A · NFZ i osiemnastka", "Dostęp do leczenia: skutki końca refundacji endo zębów bocznych po 18. roku życia"),
    ("B · Traumometr", "Siła ekstrakcji mierzona czujnikami a resorpcja wyrostka i warunki do implantu"),
    ("C · Używki i biomarkery", "Nikotyna, e-papierosy, snus, kokaina, alkohol a gojenie zębodołu"),
    ("D · Stres, sen, kortyzol", "Kortyzol z włosa i sen z opaski a stabilność implantu (ISQ)"),
    ("E · GLP-1", "Ozempic i podobne leki a ślina, gojenie i osteointegracja"),
    ("F · Łańcuch pokoleń", "Przekaz lęku i zaniedbań: dziadkowie, rodzice, dziecko"),
    ("Kohorta ZĘBODÓŁ (B–E)", "Wspólna kohorta pacjentów katedry łącząca kierunki B, C, D i E"),
    ("Własny pomysł – opisz w uwagach", ""),
]
funkcje = ["Przewodniczący", "Zastępca przewodniczącego", "Sekretarz", "Członek"]

sl["A1"] = "SŁOWNIKI DO LIST ROZWIJANYCH"
sl["A1"].font = font(9, True, GOLD_INK)
heads = [("A", "Specjalizacja"), ("B", "Chęć pracy"), ("C", "Kierunek badań"), ("D", "Opis kierunku"), ("E", "Funkcja w kole")]
for col, h in heads:
    c = sl[f"{col}3"]; c.value = h
    c.font = font(10, True, CREAM); c.fill = fill(GREEN); c.alignment = center; c.border = box
for i, s in enumerate(specs):
    sl.cell(row=4 + i, column=1, value=s)
for i, s in enumerate(checi):
    sl.cell(row=4 + i, column=2, value=s)
for i, (k, d) in enumerate(kierunki):
    sl.cell(row=4 + i, column=3, value=k)
    sl.cell(row=4 + i, column=4, value=d)
for i, s in enumerate(funkcje):
    sl.cell(row=4 + i, column=5, value=s)
for r in range(4, 13):
    for c in range(1, 6):
        cell = sl.cell(row=r, column=c)
        cell.font = font(10); cell.alignment = wrap_top; cell.border = box
        cell.fill = fill(PANEL if r % 2 == 0 else CHROME)
for col, w in zip("ABCDE", [36, 40, 30, 70, 26]):
    sl.column_dimensions[col].width = w
sl.sheet_view.showGridLines = False
sl.sheet_properties.tabColor = MUTED

SPEC_RNG = "'Słowniki'!$A$4:$A$12"
CHEC_RNG = "'Słowniki'!$B$4:$B$6"
KIER_RNG = "'Słowniki'!$C$4:$C$11"
FUNK_RNG = "'Słowniki'!$E$4:$E$7"

# ---------------- Członkowie ----------------
ws = wb.create_sheet("Członkowie", 0)
ws.sheet_view.showGridLines = False
ws.sheet_properties.tabColor = GOLD

cols = [
    ("Nr", 5),
    ("Imię i nazwisko", 22),
    ("Funkcja w kole\n(lista)", 18),
    ("Rok i kierunek studiów", 20),
    ("Zainteresowania ogólne", 32),
    ("Chęć pracy\n(lista)", 24),
    ("Godzin tygodniowo", 11),
    ("Co interesuje Cię\nw stomatologii", 36),
    ("Co interesuje Cię\nw badaniach", 40),
    ("Kierunek z mapy badań\n(lista)", 24),
    ("Przyszłość – 1. wybór\n(lista)", 26),
    ("Przyszłość – 2. wybór\n(lista)", 26),
    ("Uwagi", 30),
]
last_col = len(cols)

# nagłówek dokumentu
ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=last_col)
ws["A1"] = "DENTIT · SKN PRZY KATEDRZE CHIRURGII STOMATOLOGICZNEJ · ŚUM"
ws["A1"].font = font(9, True, GOLD_INK)
ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=last_col)
ws["A2"] = "Członkowie koła: zainteresowania i plany"
ws["A2"].font = Font(name=F, size=18, color=INK)
ws.row_dimensions[2].height = 30
for c in range(1, last_col + 1):
    ws.cell(row=2, column=c).border = gold_bottom
ws.merge_cells(start_row=3, start_column=1, end_row=3, end_column=last_col)
ws["A3"] = ("Jak wypełnić: każdy uzupełnia swój wiersz w białych polach. Kolumny oznaczone „(lista)” "
            "mają listę rozwijaną. Wiersz Miłosza to przykład. Kierunki A–F opisuje zakładka Słowniki, "
            "zestawienie liczy się samo w zakładce Podsumowanie.")
ws["A3"].font = font(10, False, MUTED)
ws["A3"].alignment = Alignment(wrap_text=True, vertical="top")
ws.row_dimensions[3].height = 30

HR = 5
for i, (name, w) in enumerate(cols, start=1):
    c = ws.cell(row=HR, column=i, value=name)
    c.font = font(10, True, CREAM); c.fill = fill(GREEN); c.alignment = center; c.border = box
    ws.column_dimensions[c.column_letter].width = w
ws.row_dimensions[HR].height = 34

members = [
    {
        "name": "Miłosz Krysiak",
        "funkcja": "Przewodniczący",
        "rok": "III rok, kierunek lekarsko-dentystyczny",
        "zaint": "Konceptualizacja badań, IT i AI w medycynie, zarządzanie, języki obce, podróże",
        "chec": checi[0],
        "godz": None,
        "stoma": "Chirurgia stomatologiczna; dostępność leczenia; leczenie szybsze i mniej bolesne; odbudowa zgryzu po ekstrakcji",
        "bad": "Technika ekstrakcji a późniejsza implantacja; używki (nikotyna, e-papierosy, snus, kokaina, alkohol) a gojenie; stres, sen i kortyzol a powikłania poimplantacyjne; GLP-1 a zęby; przerywanie traum pokoleniowych",
        "kier": "Kohorta ZĘBODÓŁ (B–E)",
        "spec1": "Chirurgia stomatologiczna",
        "spec2": None,
        "uwagi": "Wiersz przykładowy. Cel: doktorat oparty na pracach koła.",
    },
    {"name": "Dariusz Leszega", "rok": "III rok, kierunek lekarsko-dentystyczny"},
    {"name": "Julia Głowania"},
    {"name": "Laura Szelest"},
    {"name": "Ola Janosz"},
    {"name": "Ola Oleksy"},
]
keys = ["name", "funkcja", "rok", "zaint", "chec", "godz", "stoma", "bad", "kier", "spec1", "spec2", "uwagi"]

first = HR + 1
EXTRA = 6  # wolne wiersze na nowych członków
last = first + len(members) + EXTRA - 1
for r in range(first, last + 1):
    idx = r - first
    m = members[idx] if idx < len(members) else {}
    ws.cell(row=r, column=1, value=idx + 1)
    for j, k in enumerate(keys, start=2):
        ws.cell(row=r, column=j, value=m.get(k))
    example = idx == 0
    for c in range(1, last_col + 1):
        cell = ws.cell(row=r, column=c)
        cell.border = box
        cell.alignment = Alignment(wrap_text=True, vertical="top",
                                   horizontal="center" if c in (1, 7) else "left")
        if c in (1, 2):
            cell.fill = fill(CHROME)
            cell.font = font(10, c == 2)
        else:
            cell.fill = fill(GROUND if example else PANEL)
            cell.font = font(10, False, MUTED if example else INK, italic=False)
    ws.row_dimensions[r].height = 96 if example else 60

ws.cell(row=first, column=2).comment = Comment("Wiersz przykładowy: tak wygląda wypełniony wiersz.", "DentIT")

def dv(rng_formula, col_letter, title, prompt):
    v = DataValidation(type="list", formula1=f"={rng_formula}", allow_blank=True)
    v.promptTitle = title; v.prompt = prompt; v.showInputMessage = True
    v.errorTitle = "Wybierz z listy"; v.error = "Wybierz wartość z listy rozwijanej."
    v.add(f"{col_letter}{first}:{col_letter}{last}")
    ws.add_data_validation(v)

dv(FUNK_RNG, "C", "Funkcja", "Wybierz funkcję w kole.")
dv(CHEC_RNG, "F", "Chęć pracy", "Jak bardzo chcesz się zaangażować?")
dv(KIER_RNG, "J", "Kierunek", "Który kierunek z mapy badań Cię kręci? Opisy w zakładce Słowniki.")
dv(SPEC_RNG, "K", "Specjalizacja", "Co chcesz robić po studiach?")
dv(SPEC_RNG, "L", "Specjalizacja", "Drugi wybór, opcjonalnie.")
hv = DataValidation(type="decimal", operator="between", formula1="0", formula2="40", allow_blank=True)
hv.promptTitle = "Godziny"; hv.prompt = "Ile godzin tygodniowo realnie dasz kołu (0–40)?"; hv.showInputMessage = True
hv.errorTitle = "Liczba godzin"; hv.error = "Wpisz liczbę od 0 do 40."
hv.add(f"G{first}:G{last}")
ws.add_data_validation(hv)

ws.freeze_panes = ws.cell(row=first, column=3)
ws.print_options.horizontalCentered = True
ws.page_setup.orientation = "landscape"
ws.page_setup.paperSize = ws.PAPERSIZE_A4
ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.print_title_rows = f"{HR}:{HR}"

# ---------------- Podsumowanie ----------------
ps = wb.create_sheet("Podsumowanie", 1)
ps.sheet_view.showGridLines = False
ps.sheet_properties.tabColor = SAGE
ps["A1"] = "DENTIT · PODSUMOWANIE"
ps["A1"].font = font(9, True, GOLD_INK)
ps["A2"] = "Kto czego chce: zestawienie liczone z zakładki Członkowie"
ps["A2"].font = Font(name=F, size=16, color=INK)
for c in range(1, 4):
    ps.cell(row=2, column=c).border = gold_bottom
ps.column_dimensions["A"].width = 44
ps.column_dimensions["B"].width = 16
ps.column_dimensions["C"].width = 16

M = "'Członkowie'!"
def block(start_row, title, items, col_letters, header2, header3=None):
    r = start_row
    ps.cell(row=r, column=1, value=title)
    ps.cell(row=r, column=2, value=header2)
    if header3:
        ps.cell(row=r, column=3, value=header3)
    ncols = 3 if header3 else 2
    for c in range(1, ncols + 1):
        cell = ps.cell(row=r, column=c)
        cell.font = font(10, True, CREAM); cell.fill = fill(GREEN); cell.border = box
        cell.alignment = center if c > 1 else Alignment(vertical="center")
    for i, it in enumerate(items):
        rr = r + 1 + i
        ps.cell(row=rr, column=1, value=it)
        ref = f"$A{rr}"
        rng1 = f"{M}${col_letters[0]}${first}:${col_letters[0]}${last}"
        ps.cell(row=rr, column=2, value=f"=COUNTIF({rng1},{ref})")
        if header3:
            rng2 = f"{M}${col_letters[1]}${first}:${col_letters[1]}${last}"
            ps.cell(row=rr, column=3, value=f"=COUNTIF({rng2},{ref})")
        for c in range(1, ncols + 1):
            cell = ps.cell(row=rr, column=c)
            cell.font = font(10); cell.border = box
            cell.fill = fill(PANEL if i % 2 == 0 else CHROME)
            cell.alignment = Alignment(horizontal="center") if c > 1 else Alignment(wrap_text=True)
    return r + len(items) + 2

r = 4
ps.cell(row=r, column=1, value="Wypełnione wiersze (osoby z imieniem)").font = font(10, True)
ps.cell(row=r, column=2, value=f"=COUNTA({M}$B${first}:$B${last})").font = font(10, True)
ps.cell(row=r + 1, column=1, value="Zadeklarowane godziny tygodniowo, razem").font = font(10, True)
ps.cell(row=r + 1, column=2, value=f"=SUM({M}$G${first}:$G${last})").font = font(10, True)
for rr in (r, r + 1):
    for c in (1, 2):
        ps.cell(row=rr, column=c).border = box
        ps.cell(row=rr, column=c).fill = fill(GROUND)
    ps.cell(row=rr, column=2).alignment = Alignment(horizontal="center")
r = block(r + 3, "Przyszła specjalizacja", specs, ["K", "L"], "1. wybór", "2. wybór")
r = block(r, "Chęć pracy", checi, ["F"], "Liczba osób")
r = block(r, "Kierunek z mapy badań", [k for k, _ in kierunki], ["J"], "Liczba osób")

wb.save(OUT)
print(OUT, first, last)
