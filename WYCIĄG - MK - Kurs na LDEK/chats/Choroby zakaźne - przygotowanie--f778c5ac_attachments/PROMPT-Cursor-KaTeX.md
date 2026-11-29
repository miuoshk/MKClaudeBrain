# Prompt dla Cursora — render LaTeX (KaTeX) w wyjaśnieniach i pytaniach

## Kontekst
Pytania biofizyki zawierają wzory matematyczne w składni LaTeX inline: `$...$` (np. `$\lambda = \dfrac{h}{mv}$`, `$1/\sqrt{n}$`). Obecnie front renderuje markdown (`**bold**`, `*italic*`), ale NIE renderuje LaTeX — student widzi gołe dolary i backslashe. Trzeba dodać KaTeX, zachowując istniejący markdown.

## Zadanie
W komponencie renderującym `text`, `options[].text` i `explanation` pytań dodaj obsługę LaTeX przez KaTeX, łącznie z istniejącym rendererem markdown.

## Kroki

1. Instalacja:
```bash
npm i katex react-katex
npm i -D @types/katex
```

2. Jeśli używacie `react-markdown` — dodaj remark/rehype math:
```bash
npm i remark-math rehype-katex
```
I w komponencie markdown:
```tsx
import 'katex/dist/katex.min.css';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

<ReactMarkdown
  remarkPlugins={[remarkGfm, remarkMath]}
  rehypePlugins={[rehypeKatex]}
>
  {content}
</ReactMarkdown>
```

3. Jeśli renderujecie markdown własnym parserem (regex na `**`), dodaj przed nim krok KaTeX:
```tsx
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

// Rozbij tekst po $...$ i renderuj fragmenty matematyczne przez <InlineMath>
function renderWithMath(text: string) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, i) =>
    part.startsWith('$') && part.endsWith('$')
      ? <InlineMath key={i} math={part.slice(1, -1)} />
      : <span key={i} dangerouslySetInnerHTML={{ __html: renderMarkdown(part) }} />
  );
}
```

4. WAŻNE — kolejność: KaTeX musi działać NA RÓWNI z markdown w tych samych polach. Wyjaśnienie może mieć jednocześnie `**pogrubienie**` i `$wzór$`. Upewnij się, że oba się renderują w tym samym bloku.

5. Import CSS KaTeX globalnie (raz, np. w root layout): `import 'katex/dist/katex.min.css';`

## Weryfikacja
Po wdrożeniu sprawdź pytanie `biofiz-c3-041` (prawo Ficka) — powinno pokazać ładny wzór `dn/dt = -D·S·dc/dx`, nie gołe `$\dfrac{dn}{dt}$`. Oraz `biofiz-w1-001`-ish z `$1/\sqrt{n}$`.

## Uwaga
LaTeX w bazie używa podwójnych backslashy w JSON (`\\dfrac`), co po deserializacji JSONB daje pojedynczy `\dfrac` — czyli poprawny LaTeX. Nie trzeba nic konwertować po stronie danych.
