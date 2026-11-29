# -*- coding: utf-8 -*-
"""Arkusz do odhaczania rycin: status, terminy, pełny brief."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shotlist import SHOTS, KINDS
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
INK, TEAL, MUTED, YELLOW = "0F1B2D", "0F8B8D", "7C8AA0", "FFF6D6"
HEAD = PatternFill("solid", fgColor=INK)
BANDS = PatternFill("solid", fgColor="F2EFE9")
EDIT = PatternFill("solid", fgColor=YELLOW)
THIN = Side(style="thin", color="D5CFC4")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
F = "Arial"


def slide_map():
    m = {}
    sb = json.load(open(os.path.join(ROOT, "storyboard.json"), encoding="utf-8"))
    for i, d in enumerate(sb["slides"], 1):
        if d.get("type") == "photo":
            m[d["shot"]["id"]] = i
        elif d.get("type") == "photostrip":
            for x in d["shots"]:
                m[x["id"]] = i
    return m


def style_header(ws, row, cols, widths):
    for j, (c, w) in enumerate(zip(cols, widths), 1):
        cell = ws.cell(row=row, column=j, value=c)
        cell.font = Font(name=F, bold=True, size=9, color="FFFFFF")
        cell.fill = HEAD
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        cell.border = BOX
        ws.column_dimensions[get_column_letter(j)].width = w
    ws.row_dimensions[row].height = 30


def build():
    SM = slide_map()
    wb = Workbook()

    # ── arkusz 1: postęp ────────────────────────────────────────────
    ws = wb.active
    ws.title = "Lista rycin"
    ws.sheet_view.showGridLines = False

    ws["A1"] = "LISTA RYCIN — Aparaty profilaktyczne i lecznicze (ortodoncja, rozdz. 7)"
    ws["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws["A2"] = "Wypełniaj TYLKO kolumny na żółtym tle: Status, Kto robi, Termin, Plik, Uwagi. Reszta jest opisem ryciny."
    ws["A2"].font = Font(name=F, size=9, color=MUTED)

    first = 8                      # pierwszy wiersz danych
    last = first + len(SHOTS) - 1
    stat_col = "F"

    kpi = [("Rycin łącznie", f'=COUNTA(A{first}:A{last})'),
           ("Zrobione", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"zrobione")'),
           ("W toku", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"w toku")'),
           ("Do zrobienia", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"do zrobienia")'),
           ("Pominięte", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"pominięta")'),
           ("% ukończenia", f'=IFERROR(COUNTIF({stat_col}{first}:{stat_col}{last},"zrobione")'
                            f'/(COUNTA(A{first}:A{last})-COUNTIF({stat_col}{first}:{stat_col}{last},"pominięta")),0)')]
    for j, (lab, formula) in enumerate(kpi):
        c1 = ws.cell(row=4, column=1 + j * 2, value=lab)
        c1.font = Font(name=F, bold=True, size=8, color=MUTED)
        c2 = ws.cell(row=5, column=1 + j * 2, value=formula)
        c2.font = Font(name=F, bold=True, size=16, color=TEAL)
        if lab.startswith("%"):
            c2.number_format = "0%"

    cols = ["ID", "Rozdz.", "Rycina", "Typ źródła", "Slajd",
            "Status", "Kto robi", "Termin", "Plik / lokalizacja", "Uwagi"]
    widths = [8, 8, 46, 22, 7, 15, 14, 12, 30, 34]
    style_header(ws, 7, cols, widths)

    for i, s in enumerate(sorted(SHOTS, key=lambda q: q["id"])):
        r = first + i
        lab = KINDS[s["kind"]][0]
        name = s["name"] + (" — OPCJONALNA" if s.get("optional") else "")
        vals = [s["id"], s["sec"], name, lab, SM.get(s["id"], ""),
                "do zrobienia", "", "", "", ""]
        for j, v in enumerate(vals, 1):
            c = ws.cell(row=r, column=j, value=v)
            c.font = Font(name=F, size=9,
                          bold=(j == 1),
                          color=TEAL if j == 1 else INK)
            c.alignment = Alignment(vertical="center", wrap_text=(j == 3 or j >= 9))
            c.border = BOX
            if i % 2 == 0 and j <= 5:
                c.fill = BANDS
            if j >= 6:
                c.fill = EDIT
        ws.row_dimensions[r].height = 26

    dv = DataValidation(type="list",
                        formula1='"do zrobienia,w toku,zrobione,pominięta"',
                        allow_blank=False, showDropDown=False)
    dv.error = "Wybierz jedną z czterech wartości z listy."
    ws.add_data_validation(dv)
    dv.add(f"{stat_col}{first}:{stat_col}{last}")

    ws.freeze_panes = f"A{first}"
    ws.auto_filter.ref = f"A7:J{last}"

    # ── arkusz 2: pełny brief ───────────────────────────────────────
    ws2 = wb.create_sheet("Brief")
    ws2.sheet_view.showGridLines = False
    ws2["A1"] = "PEŁNA SPECYFIKACJA KAŻDEJ RYCINY"
    ws2["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws2["A2"] = "Arkusz wyłącznie do czytania — te same treści co w pliku Lista-rycin.pdf."
    ws2["A2"].font = Font(name=F, size=9, color=MUTED)
    cols2 = ["ID", "Rycina", "Typ źródła", "Co ma być widoczne", "Skąd to wziąć",
             "Podpis pod ryciną", "Jeśli nie zdobędziesz", "Uwagi prawne / RODO"]
    widths2 = [8, 34, 20, 58, 52, 52, 46, 46]
    style_header(ws2, 4, cols2, widths2)
    for i, s in enumerate(sorted(SHOTS, key=lambda q: q["id"])):
        r = 5 + i
        lab, col, risk = KINDS[s["kind"]]
        vals = [s["id"], s["name"], lab, s["what"], s["src"], s["caption"], s["alt"], risk]
        for j, v in enumerate(vals, 1):
            c = ws2.cell(row=r, column=j, value=v)
            c.font = Font(name=F, size=9, bold=(j == 1), color=TEAL if j == 1 else INK)
            c.alignment = Alignment(vertical="top", wrap_text=True)
            c.border = BOX
            if i % 2 == 0:
                c.fill = BANDS
        ws2.row_dimensions[r].height = 88
    ws2.freeze_panes = "A5"

    # ── arkusz 3: instrukcja + przykład ─────────────────────────────
    ws3 = wb.create_sheet("Instrukcja")
    ws3.sheet_view.showGridLines = False
    ws3["A1"] = "JAK KORZYSTAĆ Z TEGO ARKUSZA"
    ws3["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws3.column_dimensions["A"].width = 26
    ws3.column_dimensions["B"].width = 96
    rows = [
        ("Co wypełniasz", "W arkuszu „Lista rycin” edytujesz WYŁĄCZNIE kolumny na żółtym tle: Status, Kto robi, Termin, Plik / lokalizacja, Uwagi."),
        ("Status", "Lista rozwijana: do zrobienia · w toku · zrobione · pominięta. Liczniki u góry arkusza przeliczają się same."),
        ("% ukończenia", "Liczony jako zrobione ÷ (wszystkie − pominięte). Ryciny świadomie pominięte nie psują statystyki."),
        ("Slajd", "Numer slajdu prezentacji, na którym stoi dany placeholder — po wstawieniu zdjęcia szukasz właśnie tego numeru."),
        ("Kolejność pracy", "Najpierw MODEL GIPSOWY i APARAT NA STOLE (11 rycin, bez zgód i licencji), potem dokumentacja kliniczna, na końcu polowanie na konkretny przypadek."),
        ("Czego nie wolno", "Skany z podręczników · Radiopaedia (licencja CC BY-NC-SA — człon non-commercial wyklucza kurs płatny) · obrazy medyczne generowane przez AI."),
        ("Anonimizacja RTG", "Dane pacjenta są w metadanych DICOM ORAZ wypalone w rogu obrazu. Eksport do JPG nie usuwa nadruku — trzeba wykadrować."),
    ]
    for i, (a, b) in enumerate(rows):
        r = 3 + i
        ca = ws3.cell(row=r, column=1, value=a)
        ca.font = Font(name=F, bold=True, size=9, color=TEAL)
        ca.alignment = Alignment(vertical="top")
        cb = ws3.cell(row=r, column=2, value=b)
        cb.font = Font(name=F, size=9, color=INK)
        cb.alignment = Alignment(vertical="top", wrap_text=True)
        ws3.row_dimensions[r].height = 34

    r0 = 3 + len(rows) + 1
    ws3.cell(row=r0, column=1, value="PRZYKŁAD WYPEŁNIENIA").font = Font(name=F, bold=True, size=10, color=INK)
    style_header(ws3, r0 + 1, ["ID", "Status", "Kto robi", "Termin", "Plik / lokalizacja", "Uwagi"],
                 [8, 15, 14, 12, 30, 40])
    ex = ["R-13", "zrobione", "Miłosz", "2026-09-05", "ryciny/R-13_plyta_schwarza.jpg",
          "Dodać strzałki opisujące klamrę grotową przy wstawianiu na slajd"]
    for j, v in enumerate(ex, 1):
        c = ws3.cell(row=r0 + 2, column=j, value=v)
        c.font = Font(name=F, size=9, bold=(j == 1), color=TEAL if j == 1 else INK)
        c.fill = EDIT
        c.border = BOX
        c.alignment = Alignment(vertical="center", wrap_text=(j == 6))
    ws3.row_dimensions[r0 + 2].height = 26

    out = os.path.join(ROOT, "Lista-rycin-tracker.xlsx")
    wb.save(out)
    print(f"XLSX: {out}")
    return out


if __name__ == "__main__":
    build()
