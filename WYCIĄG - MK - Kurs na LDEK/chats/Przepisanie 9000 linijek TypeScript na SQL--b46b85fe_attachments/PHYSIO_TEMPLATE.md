# Fizjologia – wzorzec pytań i kody tematyczne

## Kody tematyczne (topic)

| Kod | QuizScope | Temat |
|-----|-----------|-------|
| S-1 | PHYSIO_S1 | Pobudliwość. Mięśnie. |
| S-2 | PHYSIO_S2 | Homeostaza. Krew. |
| S-3 | PHYSIO_S3 | Układ nerwowy. |
| S-4 | PHYSIO_S4 | Receptory. |
| S-5 | PHYSIO_S5 | Układ oddechowy. |
| S-6 | PHYSIO_S6 | Układ krążenia. |
| S-7 | PHYSIO_S7 | Układ wydalniczy. |
| S-8 | PHYSIO_S8 | Układ pokarmowy. |
| S-9 | PHYSIO_S9 | Układ wewnątrzwydzielniczy i rozrodczy. |
| CX | PHYSIO_CX | Zaliczenie ćwiczeń. |

---

## Wzorzec pytania (format)

```typescript
{
  id: 'physio-exam-XXX',
  text: 'Treść pytania...',
  imageUrl: '/images/physio/nazwa-obrazu.png',  // opcjonalnie
  options: [
    { id: 'a', text: 'Opcja A' },
    { id: 'b', text: 'Opcja B', imageUrl: '/images/physio/wzor.png' },
    { id: 'c', text: 'Opcja C' },
    { id: 'd', text: 'Opcja D' },
    { id: 'e', text: 'Opcja E' }
  ],
  correctOptionId: 'b',
  explanation: 'Wyjaśnienie...',
  explanationImageUrl: '/images/physio/schemat.png',  // opcjonalnie
  topic: 'S-5: Układ oddechowy.'
}
```

---

## Skrócona forma topic

W polu `topic` możesz użyć:
- **Pełnej formy:** `'S-5: Układ oddechowy.'`
- **Krótkiej formy:** `'S-5'` (aplikacja mapuje na scope przez `mapTopicToScope`)

---

## Konwencja ID

| Źródło | Format | Przykład |
|--------|--------|----------|
| Egzamin | physio-exam-XXX | physio-exam-001, physio-exam-420 |
| Ćwiczenia (static) | physio-static-XXX | physio-static-001 |

---

## ID wolne / luki

| Status | Zakres |
|--------|--------|
| **Luka** | `physio-exam-059` – brakuje (po 058 jest od razu 060) |
| **Wolne** | `physio-exam-421` i dalej |

**Ostatnie użyte ID:** `physio-exam-420`

---

## Przykład kompletnego pytania

```typescript
{
  id: 'physio-exam-421',
  text: 'Na podstawie przedstawionego zapisu EKG wskaż prawidłową interpretację:',
  imageUrl: '/images/physio/ekg-przyklad.png',
  options: [
    { id: 'a', text: 'Rytm zatokowy prawidłowy' },
    { id: 'b', text: 'Migotanie przedsionków' },
    { id: 'c', text: 'Blok AV III stopnia' },
    { id: 'd', text: 'Częstoskurcz komorowy' },
    { id: 'e', text: 'Zespół WPW' }
  ],
  correctOptionId: 'a',
  explanation: 'Zapis wykazuje regularne załamki P, odstęp PR 120–200 ms, wąski QRS – typowy rytm zatokowy prawidłowy.',
  topic: 'S-6: Układ krążenia.'
}
```
