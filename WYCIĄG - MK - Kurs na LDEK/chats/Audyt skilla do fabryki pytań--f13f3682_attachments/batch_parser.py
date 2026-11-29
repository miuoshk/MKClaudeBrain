#!/usr/bin/env python3
"""Wspólny parser formatu TXT fabryki LDEK + wykrywanie problemów technicznych."""

from __future__ import annotations

import json
import re
from pathlib import Path

LETTERS = ("a", "b", "c", "d", "e")

# proste cudzysłowy rozwalają parsowanie JSONB
STRAIGHT_QUOTE = "\u0022"
CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")

LETTER_REF = re.compile(
    r"(?i:odpowied\w+|opcj\w+|wariant\w*|podpunk\w*|dystraktor\w*)\s+[A-E]\b"
    r"|\b[A-E]\)\s"
    r"|(?i:punkt)\s+[A-E]\b",
    re.UNICODE,
)


def normalize_quotes(text: str) -> str:
    """Zamienia proste cudzysłowy na typograficzne, parami."""
    result, opening = [], True
    for ch in text:
        if ch == STRAIGHT_QUOTE:
            result.append("\u201e" if opening else "\u201d")
            opening = not opening
        else:
            result.append(ch)
    return "".join(result)


def strip_controls(text: str) -> str:
    return CONTROL_CHARS.sub("", text)


def parse_txt(raw: str) -> tuple[list[dict], list[str]]:
    """Parsuje format TXT fabryki. Zwraca (pytania, błędy)."""
    blocks = [b.strip() for b in re.split(r"^---\s*$", raw, flags=re.MULTILINE)]
    blocks = [b for b in blocks if b]
    items: list[dict] = []
    errors: list[str] = []

    for index, block in enumerate(blocks, 1):
        item: dict = {"_index": index, "options": {}}

        for field, target in (("ID", "id"), ("TEMAT", "topic_id"),
                              ("TYP", "type"), ("POZIOM", "level")):
            match = re.search(rf"^{field}:\s*(.+)$", block, re.MULTILINE)
            if match:
                item[target] = match.group(1).strip()

        label = item.get("id") or f"blok {index}"

        stem = re.search(r"^PYTANIE:\s*\n(.*?)(?=\n\s*[A-E]\.\s)",
                         block, re.MULTILINE | re.DOTALL)
        if stem:
            item["stem"] = stem.group(1).strip()
        else:
            errors.append(f"{label}: brak bloku PYTANIE lub opcji")

        for letter in "ABCDE":
            opt = re.search(
                rf"^{letter}\.\s*(.+?)(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:|\Z)",
                block, re.MULTILINE | re.DOTALL,
            )
            if opt:
                item["options"][letter.lower()] = " ".join(opt.group(1).split())

        if len(item["options"]) != 5:
            missing = [l for l in "ABCDE" if l.lower() not in item["options"]]
            errors.append(f"{label}: brakuje opcji {', '.join(missing)}")

        key = re.search(r"^KLUCZ:\s*([A-Ea-e])\s*$", block, re.MULTILINE)
        if key:
            item["key"] = key.group(1).lower()
            item["_key_was_upper"] = key.group(1).isupper()
        else:
            errors.append(f"{label}: brak poprawnego pola KLUCZ")

        expl = re.search(r"^WYJAŚNIENIE:\s*\n(.*?)(?=\n\s*PROJEKT:|\Z)",
                         block, re.MULTILINE | re.DOTALL)
        if expl:
            item["explanation"] = expl.group(1).strip()
        else:
            errors.append(f"{label}: brak bloku WYJAŚNIENIE")

        if re.search(r"^\s*\d\)\s", block, re.MULTILINE):
            item["has_statements"] = True
        if re.search(r"imageUrl|!\[", block):
            item["needs_image"] = True

        items.append(item)

    return items, errors


def parse_json(raw: str) -> tuple[list[dict], list[str]]:
    data = json.loads(raw)
    if isinstance(data, dict):
        data = data.get("questions") or data.get("pytania") or []
    items, errors = [], []
    for index, entry in enumerate(data, 1):
        item = {
            "_index": index,
            "id": entry.get("id"),
            "topic_id": entry.get("topic_id") or entry.get("temat"),
            "type": entry.get("type") or entry.get("typ"),
            "stem": (entry.get("stem") or entry.get("question_text") or "").strip(),
            "explanation": (entry.get("explanation") or "").strip(),
            "options": {},
        }
        raw_options = entry.get("options") or {}
        if isinstance(raw_options, dict):
            item["options"] = {str(k).lower(): str(v).strip()
                               for k, v in raw_options.items()}
        elif isinstance(raw_options, list):
            item["options"] = {LETTERS[i]: str(v).strip()
                               for i, v in enumerate(raw_options[:5])}
        key = entry.get("key") or entry.get("correct_option_id") or ""
        item["key"] = str(key).lower().strip()
        item["_key_was_upper"] = str(key).isupper()
        if item["key"] not in LETTERS:
            errors.append(f"{item.get('id') or index}: klucz „{key}” poza a–e")
        if len(item["options"]) != 5:
            errors.append(f"{item.get('id') or index}: {len(item['options'])} opcji zamiast 5")
        items.append(item)
    return items, errors


def load(path: Path) -> tuple[list[dict], list[str]]:
    raw = path.read_text(encoding="utf-8")
    if path.suffix.lower() == ".json" or raw.lstrip().startswith(("[", "{")):
        return parse_json(raw)
    return parse_txt(raw)


def needs_safe_tag(items: list[dict]) -> bool:
    """Czy w treści jest '$' (LaTeX) — wtedy tag $E$ koliduje."""
    for item in items:
        blob = " ".join([
            item.get("stem", ""),
            item.get("explanation", ""),
            *item.get("options", {}).values(),
        ])
        if "$" in blob:
            return True
    return False
