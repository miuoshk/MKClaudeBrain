# Mikrobiologia – wzorzec pytań i kody tematyczne

## Kody tematyczne (topic)

| Kod | QuizScope | Temat |
|-----|-----------|-------|
| C-1 | MICRO_C1 | Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii |
| C-2 | MICRO_C2 | Dezynfekcja i sterylizacja |
| C-3 | MICRO_C3 | Immunologia I - odporność wrodzona |
| C-4 | MICRO_C4 | Immunologia II - odporność nabyta |
| C-5 | MICRO_C5 | Surowice, szczepionki, Mycobacterium |
| C-6 | MICRO_C6 | Grzyby, promieniowce, laseczki, maczugowce |
| C-7 | MICRO_C7 | Choroby weneryczne, krętki |
| C-8 | MICRO_C8 | Ziarniaki Gram(+) i Gram(-) |
| C-9 | MICRO_C9 | Pałeczki Gram(-) |
| C-10 | MICRO_C10 | Wirusologia ogólna, wirusy DNA |
| C-11 | MICRO_C11 | Wirusy RNA |
| C-12 | MICRO_C12 | Antybiotykoterapia |

---

## Wzorzec pytania (format)

```typescript
{
  id: 'micro-exam-XXX',           // lub micro-static-XXX, micro-val-c1-001
  text: 'Treść pytania...',
  imageUrl: '/images/micro/nazwa-obrazu.png',  // opcjonalnie
  options: [
    { id: 'a', text: 'Opcja A' },
    { id: 'b', text: 'Opcja B', imageUrl: '/images/micro/wzor.png' },  // opcjonalnie przy opcji
    { id: 'c', text: 'Opcja C' },
    { id: 'd', text: 'Opcja D' },
    { id: 'e', text: 'Opcja E' }
  ],
  correctOptionId: 'b',
  explanation: 'Wyjaśnienie...',
  explanationImageUrl: '/images/micro/schemat.png',  // opcjonalnie
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
}
```

---

## Skrócona forma topic (do mapowania)

W polu `topic` możesz użyć:
- **Pełnej formy:** `'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'`
- **Krótkiej formy:** `'C-1'` (aplikacja mapuje na scope przez `mapTopicToScope`)

---

## Konwencja ID

| Źródło | Format | Przykład |
|--------|--------|----------|
| Egzamin | micro-exam-XXX | micro-exam-001 |
| Ćwiczenia (static) | micro-static-XXX | micro-static-042 |
| Valkyria (AI) | micro-val-cX-XXX | micro-val-c1-001, micro-val-c8-015 |

---

## Super opcje edycji (rich content)

Treść pytania, opcji i wyjaśnienia są renderowane przez **RichContent** — możesz używać:

| Opcja | Składnia | Gdzie działa |
|-------|----------|--------------|
| **Tabela Markdown** | `\| Kol1 \| Kol2 \|\n\|---\|---\|\n\| a \| b \|` | text, options[].text, explanation |
| **Wzory matematyczne** | inline: `$E = mc^2$`, blok: `$$\int_0^1 x \, dx$$` | wszędzie |
| **Wzory chemiczne** | `\ce{H2O}`, `\ce{CO2}` (mhchem) | wszędzie |
| **Pogrubienie** | `**tekst**` | wszędzie |
| **Listy** | `- punkt` lub `1. punkt` | przy pełnym Markdown |
| **Obrazki w tekście** | `![alt](ścieżka)` | gdy jest też tabela/math |
| **Kod** | `` `kod` `` inline, blok przez Markdown | wszędzie |

**Przykład tabeli w pytaniu:**

```text
| Bakteria        | Barwienie | Kształt   |
|-----------------|-----------|-----------|
| Staphylococcus  | Gram(+)   | ziarniaki |
| E. coli         | Gram(−)   | pałeczki  |
```

**Przykład wzoru w opcji:** `Stężenie wynosi $\frac{n}{V}$ mol/dm³.`

**Uwaga:** Aby tabela się wyrenderowała, w tekście musi być `|---` (separator nagłówka). Obrazki w treści: `imageUrl` w obiekcie pytania lub `![opis](/images/micro/plik.png)` w Markdown.

---

## ID wolne / luki (mikro)

| Status | Zakres |
|--------|--------|
| **Wolne (kolejne)** | `micro-exam-597` i dalej |
| **Luki (wcześniejsze)** | np. 111, 113, 115, 161–170, 174, 185, 245–249, 555–559, 572, 574, 577–588 — można użyć, jeśli chcesz uzupełnić numerację |

**Ostatnie użyte ID:** `micro-exam-596`

Dla **nowych** pytań używaj po prostu **`micro-exam-597`**, **`micro-exam-598`** itd.

Format **Valkyria (AI)** do nowych tematycznie: `micro-val-c1-001`, `micro-val-c2-001` … `micro-val-c12-XXX` (cX = temat C-1…C-12).

---

## Przykład kompletnego pytania

```typescript
{
  id: 'micro-val-c8-001',
  text: 'Na podstawie barwienia Gram przedstawionego na obrazku wskaż prawidłową identyfikację:',
  imageUrl: '/images/micro/barwienie-gram-gronkowce.png',
  options: [
    { id: 'a', text: 'Staphylococcus aureus' },
    { id: 'b', text: 'Streptococcus pyogenes' },
    { id: 'c', text: 'Escherichia coli' },
    { id: 'd', text: 'Pseudomonas aeruginosa' },
    { id: 'e', text: 'Neisseria meningitidis' }
  ],
  correctOptionId: 'a',
  explanation: 'Obraz przedstawia ziarniaki Gram-dodatnie w charakterystycznych gronach – typowe dla Staphylococcus aureus.',
  explanationImageUrl: '/images/micro/schemat-identyfikacji.png',
  topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
}
```
