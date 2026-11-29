#!/usr/bin/env python3
"""
fabryka.py — lokalny runner fabryki pytań LDEK/LDEW.

Wszystkie bramki (audyt, weryfikacja cytatów, permutacja, SQL) działają
LOKALNIE i nic nie kosztują. Model wołany jest tylko tam, gdzie naprawdę
trzeba: do napisania pytań i do ślepej recenzji.

Trzy oszczędności wobec pracy w czacie:
  1. brak narastającej historii rozmowy (to główny koszt czatu)
  2. prompt caching — SKILL.md + referencje zapisane raz, potem 10% ceny
  3. naprawa punktowa — do modelu wracają TYLKO wadliwe pytania, nie cały batch

Użycie:
    export ANTHROPIC_API_KEY=...          # klucz NIGDY w repo
    export FABRYKA_DIR=~/fabryka-ldek-praca  # domyślnie; tam materialy/, robocze/, wyniki/
    python3 fabryka.py prep     materialy/zac06.txt
    python3 fabryka.py plan     ZAC-06 --n 30
    python3 fabryka.py pisz     ZAC-06 --zakres 1,120
    python3 fabryka.py napraw   ZAC-06
    python3 fabryka.py finish   ZAC-06
    python3 fabryka.py recenzja ZAC-06
    python3 fabryka.py koszt
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

# Kod i skille: z repo MKClaudeBrain. Dane robocze: POZA repo (mózg nie trzyma batchy).
REPO = Path(__file__).resolve().parents[1]
FAB = REPO / "skills" / "ldek-fabryka" / "scripts"
EKS = REPO / "skills" / "ldek-eksport" / "scripts"
REF = REPO / "skills" / "ldek-fabryka"
ROOT = Path(os.environ.get("FABRYKA_DIR", Path.home() / "fabryka-ldek-praca")).expanduser()
WORK = ROOT / "robocze"
MAT = ROOT / "materialy"
OUT = ROOT / "wyniki"
LOG = WORK / "koszty.jsonl"

MODEL_PISZ = "claude-sonnet-4-6"      # generacja pytań
MODEL_SOLVER = "claude-sonnet-4-6"    # ślepa recenzja
CENA = {"in": 3.0, "out": 15.0, "cache_w": 3.75, "cache_r": 0.30}  # USD / 1M


# ─────────────────────────── narzędzia ───────────────────────────

def sh(*cmd) -> str:
    """Uruchamia skrypt fabryki lokalnie. Zero kosztów."""
    r = subprocess.run([sys.executable, *map(str, cmd)],
                       capture_output=True, text=True)
    out = r.stdout + r.stderr
    print(out, end="")
    return out


def zapisz_koszt(etap: str, u: dict) -> None:
    WORK.mkdir(parents=True, exist_ok=True)
    usd = (u.get("input_tokens", 0) / 1e6 * CENA["in"]
           + u.get("output_tokens", 0) / 1e6 * CENA["out"]
           + u.get("cache_creation_input_tokens", 0) / 1e6 * CENA["cache_w"]
           + u.get("cache_read_input_tokens", 0) / 1e6 * CENA["cache_r"])
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(json.dumps({"etap": etap, **u, "usd": round(usd, 4)},
                           ensure_ascii=False) + "\n")
    print(f"  [koszt] {etap}: ${usd:.4f}  "
          f"(in {u.get('input_tokens',0)}, out {u.get('output_tokens',0)}, "
          f"cache_r {u.get('cache_read_input_tokens',0)})")


def api(system_blocks: list, user: str, max_tokens: int = 32000,
        model: str = MODEL_PISZ, etap: str = "?") -> str:
    """Wywołanie API z prompt cachingiem na blokach systemowych."""
    try:
        from anthropic import Anthropic
    except ImportError:
        sys.exit("Brakuje pakietu: pip install anthropic")
    client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))
    resp = client.messages.create(
        model=model,
        max_tokens=max_tokens,
        system=system_blocks,
        messages=[{"role": "user", "content": user}],
    )
    zapisz_koszt(etap, resp.usage.model_dump())
    return "".join(b.text for b in resp.content if b.type == "text")


def reguly() -> list:
    """Bloki systemowe ze skilla — identyczne przy każdym wywołaniu, więc cache."""
    txt = "\n\n".join(
        (REF / p).read_text(encoding="utf-8")
        for p in ["SKILL.md", "references/styl-cem.md",
                  "references/dystraktory.md", "references/audyt.md"]
        if (REF / p).exists()
    )
    return [{"type": "text", "text": txt,
             "cache_control": {"type": "ephemeral"}}]


def wytnij(tekst: str, zakres: str) -> str:
    a, b = (int(x) for x in zakres.split(","))
    return "\n".join(tekst.split("\n")[a - 1:b])


def bloki(batch: str) -> list:
    return [b for b in batch.split("\n---\n") if "ID:" in b]


# ─────────────────────────── komendy ───────────────────────────

def cmd_prep(args):
    """Lokalnie: sprawdza materiał. Zero kosztów."""
    sh(FAB / "prep_source.py", args.plik)


def cmd_plan(args):
    """Lokalnie: plan + kombinacje T-ZEST. Zero kosztów."""
    WORK.mkdir(parents=True, exist_ok=True)
    plan = sh(FAB / "plan_batch.py", args.n, "--seed", args.temat)
    (WORK / f"{args.temat}-plan.txt").write_text(plan, encoding="utf-8")

    klucze = re.findall(r"T-ZEST\s+(\w)\s", plan)
    if klucze:
        zest = sh(FAB / "zest_builder.py", len(klucze),
                  "--seed", args.temat, "--keys", ",".join(klucze))
        (WORK / f"{args.temat}-zest.txt").write_text(zest, encoding="utf-8")
    print(f"\nZapisano plan i kombinacje w {WORK}/")


def cmd_pisz(args):
    """PŁATNE: jedno wywołanie API generujące cały batch."""
    mat = (MAT / f"{args.temat.lower().replace('-','')}.txt").read_text(encoding="utf-8")
    if args.zakres:
        mat = wytnij(mat, args.zakres)
    plan = (WORK / f"{args.temat}-plan.txt").read_text(encoding="utf-8")
    zest_p = WORK / f"{args.temat}-zest.txt"
    zest = zest_p.read_text(encoding="utf-8") if zest_p.exists() else ""

    user = f"""Napisz batch pytań zgodnie z regułami z promptu systemowego.

TEMAT: {args.temat}

=== PLAN (wiążący — typ, klucz, rodzina, flagi) ===
{plan}

=== KOMBINACJE T-ZEST (kopiuj DOSŁOWNIE, w kolejności slotów T-ZEST) ===
{zest}

=== MATERIAŁ ŹRÓDŁOWY ===
{mat}

Zwróć WYŁĄCZNIE gotowy plik batcha w formacie z SKILL.md, bloki oddzielone `---`.
Bez komentarzy przed ani po. Pamiętaj o regule zero: żadnych odwołań do materiału
źródłowego w trzonie, opcjach ani wyjaśnieniu."""

    batch = api(reguly(), user, etap=f"pisz:{args.temat}")
    p = WORK / f"{args.temat}-batch.txt"
    p.write_text(batch.strip() + "\n", encoding="utf-8")
    print(f"\nZapisano: {p}")
    sh(FAB / "audit_batch.py", p)


def cmd_napraw(args):
    """PŁATNE, ale tanio: do modelu idą TYLKO wadliwe pytania."""
    p = WORK / f"{args.temat}-batch.txt"
    mat_p = MAT / f"{args.temat.lower().replace('-','')}.txt"

    for runda in range(1, args.max_rund + 1):
        raport = sh(FAB / "audit_batch.py", p)
        ile = re.search(r"^Błędy:\s*(\d+)", raport, re.M)
        if ile and ile.group(1) == "0":
            print(f"\n✓ 0 błędów po {runda-1} rundach napraw")
            break

        wadliwe = sorted(set(re.findall(r"^\s{2}(\S+-\d+)\s*$", raport, re.M))
                         & set(re.findall(r"(\S+-\d+)", raport)))
        # bierz tylko te ID, które w raporcie mają pod sobą [BŁĄD]
        zle = []
        biezace = None
        for ln in raport.split("\n"):
            m = re.match(r"^\s{2}(\S+-\d+)\s*$", ln)
            if m:
                biezace = m.group(1)
            elif "[BŁĄD]" in ln and biezace:
                zle.append(biezace)
        zle = sorted(set(zle))
        if not zle:
            print("\nBłędy batch-level (rozkład kluczy) — naprawi apply_plan.py")
            break

        print(f"\n── Runda {runda}: do naprawy {len(zle)} pytań: {', '.join(zle)}")
        batch = p.read_text(encoding="utf-8")
        do_naprawy = "\n---\n".join(b for b in bloki(batch)
                                    if any(f"ID: {i}" in b for i in zle))

        user = f"""Popraw poniższe pytania tak, by przeszły audyt. Poniżej raport błędów.

=== RAPORT AUDYTU (fragmenty dotyczące tych pytań) ===
{raport}

=== PYTANIA DO POPRAWY ===
{do_naprawy}

Zasady naprawy:
- klucza NIE zmieniaj, kombinacji T-ZEST NIE zmieniaj
- klucz skracaj usuwając słowa poboczne, NIGDY nie okrajaj nazw jednostek
  chorobowych ani terminów łacińskich — zamiast tego wydłuż dystraktor
- żaden dystraktor nie może być podzbiorem ani równoważnikiem klucza
- cytaty w PROJEKT muszą pozostać dosłowne

Zwróć WYŁĄCZNIE poprawione bloki, w tym samym formacie, oddzielone `---`."""

        popr = api(reguly(), user, max_tokens=16000,
                   etap=f"napraw:{args.temat}:r{runda}")
        nowe = {re.search(r"ID: (\S+)", b).group(1): b
                for b in bloki(popr) if re.search(r"ID: (\S+)", b)}
        scalony = [nowe.get(re.search(r"ID: (\S+)", b).group(1), b)
                   for b in bloki(batch)]
        p.write_text("\n---\n".join(x.strip() for x in scalony) + "\n---\n",
                     encoding="utf-8")

    if mat_p.exists():
        sh(FAB / "verify_source.py", p, "--source", mat_p)


def cmd_finish(args):
    """Lokalnie: permutacja, walidacja, SQL, arkusz. Zero kosztów."""
    OUT.mkdir(parents=True, exist_ok=True)
    p = WORK / f"{args.temat}-batch.txt"
    fin = OUT / f"{args.temat}-final.txt"
    sh(FAB / "apply_plan.py", p, "--seed", f"{args.temat}-keys", "--output", fin)
    sh(FAB / "audit_batch.py", fin)
    mat_p = MAT / f"{args.temat.lower().replace('-','')}.txt"
    if mat_p.exists():
        sh(FAB / "verify_source.py", fin, "--source", mat_p)
    sh(EKS / "validate.py", fin)
    sh(EKS / "to_sql.py", fin, "--topic-id", args.temat, "--id-prefix",
       args.prefix, "--schema", "ldew", "--batch-label", args.label,
       "--output", OUT / f"{args.temat}.sql")
    sh(FAB / "blind_review.py", "sheet", fin,
       "--output", OUT / f"{args.temat}-arkusz.md")


def cmd_recenzja(args):
    """PŁATNE, tanio: solver dostaje sam arkusz + materiał, bez kluczy."""
    ark = (OUT / f"{args.temat}-arkusz.md").read_text(encoding="utf-8")
    mat = (MAT / f"{args.temat.lower().replace('-','')}.txt").read_text(encoding="utf-8")
    if args.zakres:
        mat = wytnij(mat, args.zakres)

    user = f"""Rozwiąż poniższy test wyłącznie na podstawie materiału.

Format odpowiedzi, po jednym wierszu na pytanie, bez komentarza wstępnego:
ID | litera | pewność 1-5 | uwagi

W uwagach zgłoś, jeśli: dwie odpowiedzi są poprawne, żadna nie jest poprawna,
albo pytanie jest niejednoznaczne. Pewność <5 tylko wtedy, gdy masz zastrzeżenie.

=== MATERIAŁ ===
{mat}

=== ARKUSZ ===
{ark}"""

    # solver NIE dostaje reguł fabryki — ma rozwiązywać, nie oceniać konstrukcję
    odp = api([{"type": "text", "text": "Jesteś studentem stomatologii "
                "rozwiązującym test egzaminacyjny."}],
              user, max_tokens=8000, model=MODEL_SOLVER,
              etap=f"recenzja:{args.temat}")
    p = WORK / f"{args.temat}-odpowiedzi.txt"
    p.write_text(odp.strip() + "\n", encoding="utf-8")
    print(f"\nZapisano: {p}")
    sh(FAB / "blind_review.py", "compare", OUT / f"{args.temat}-final.txt",
       "--answers", p)


def cmd_koszt(args):
    if not LOG.exists():
        return print("Brak zapisanych kosztów.")
    rows = [json.loads(l) for l in LOG.read_text(encoding="utf-8").splitlines()]
    per = {}
    for r in rows:
        k = r["etap"].split(":")[0]
        per[k] = per.get(k, 0) + r["usd"]
    print("KOSZTY WG ETAPU")
    for k, v in sorted(per.items(), key=lambda x: -x[1]):
        print(f"  {k:12s} ${v:7.4f}")
    print(f"  {'RAZEM':12s} ${sum(per.values()):7.4f}  ({len(rows)} wywołań)")


# ─────────────────────────── CLI ───────────────────────────

def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)

    s = sub.add_parser("prep", help="sprawdź materiał (lokalnie, za darmo)")
    s.add_argument("plik"); s.set_defaults(f=cmd_prep)

    s = sub.add_parser("plan", help="plan + kombinacje (lokalnie, za darmo)")
    s.add_argument("temat"); s.add_argument("--n", default="30")
    s.set_defaults(f=cmd_plan)

    s = sub.add_parser("pisz", help="wygeneruj batch (PŁATNE, 1 wywołanie)")
    s.add_argument("temat"); s.add_argument("--zakres", help="np. 1,120")
    s.set_defaults(f=cmd_pisz)

    s = sub.add_parser("napraw", help="pętla napraw (PŁATNE, tylko wadliwe pytania)")
    s.add_argument("temat"); s.add_argument("--max-rund", type=int, default=4)
    s.set_defaults(f=cmd_napraw)

    s = sub.add_parser("finish", help="permutacja, SQL, arkusz (lokalnie, za darmo)")
    s.add_argument("temat"); s.add_argument("--prefix", default="zac")
    s.add_argument("--label", default="e_zac_2026/1")
    s.set_defaults(f=cmd_finish)

    s = sub.add_parser("recenzja", help="ślepa recenzja (PŁATNE, tanio)")
    s.add_argument("temat"); s.add_argument("--zakres")
    s.set_defaults(f=cmd_recenzja)

    s = sub.add_parser("koszt", help="podsumowanie wydatków")
    s.set_defaults(f=cmd_koszt)

    a = ap.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
