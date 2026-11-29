# Roadmapa wdrożenia feedbacku Laury — Cursor Prompts

Kolejność jest ważna — krok 1 (typografia) jest fundamentem, bo wpływa na wygląd wszystkiego dalej. Potem kroki 2-4 to core UX quiz flow, 5-6 to profile/gamification, 7-8 to bug fixy, 9 to polish, 10 to quality-of-life.

---

## KROK 1 — Globalna zmiana typografii (font cleanup)

```
In `globals.css` and `tailwind.config.ts`: remove DM Mono from all body/UI text usage. The font stack should be: DM Serif Display for all headings (h1-h6), subject card titles, and section titles. DM Sans for all body text, labels, stats, buttons, and UI elements. DM Mono ONLY for code snippets or explicitly technical contexts. Find and replace any `font-mono` utility classes in components with `font-sans`. Update the achievement panel stats (pytań rozwiązanych, średnia trafność, streak, czas nauki) from monospace to DM Sans. Reduce any wide letter-spacing (`tracking-wider`, `tracking-widest`) on stats to `tracking-normal`.
```

---

## KROK 2 — Quiz answer tiles: spacing + kolor selekcji

```
In the quiz/session answer component: add `gap-3` (or 12px margin-bottom) between answer option tiles so they don't feel cramped. Change the selected-answer border/highlight color from the current yellow (`#C9A84C`) to a subtler sage outline (`#367368`) with a slight bg tint (`#367368/10`). The 'Sprawdź odpowiedź' button: change from gold/yellow background to sage (`#367368`) bg with white text, with hover state brightening to `#4a9085`. Keep gold only for confirmed-correct feedback state post-check.
```

---

## KROK 3 — Confidence buttons: pozycja + overlap fix

```
In the post-answer confidence rating component (Nie wiedziałem / Trochę wiedziałem / Wiedziałem na pewno): move the three buttons ABOVE the question progress dots, not beside them. Ensure no visual overlap between the dot indicators and the buttons. Add `mt-4` spacing between the answer feedback area and the confidence buttons. The buttons should be full-width on mobile, row layout on desktop. Also add a 'Pomiń ocenę' small text-link below the confidence buttons for users who want to skip self-rating and go straight to next question.
```

---

## KROK 4 — Button style unification

```
Audit all button styles across the subject dashboard page. Currently there are 3 different button variants in one view: 'Rozpocznij' (outlined), 'Przeglądaj' (text-only), and topic card actions. Unify to TWO variants only: (1) PRIMARY: sage bg (`#367368`), white text, rounded-lg, subtle hover glow — used for 'Rozpocznij' and primary CTAs. (2) SECONDARY: transparent bg, sage text, sage border, rounded-lg — used for 'Przeglądaj', 'Szybki przegląd', secondary actions. On hover, secondary buttons get sage bg with 10% opacity. Remove any other button style variants from this page.
```

---

## KROK 5 — User avatar → settings link

```
In the sidebar user profile section (avatar + name + 'Rok 2 · Stomatologia · 2 dni'): wrap the avatar/profile area in a clickable link that navigates to `/ustawienia` (or the settings route). Add `cursor-pointer` and a subtle hover opacity transition (`hover:opacity-80 transition-opacity`). The entire profile block (avatar + name + subtitle) should be the click target, not just the avatar image.
```

---

## KROK 6 — Achievement panel: ranga label + positioning

```
In the achievements/profile panel component: add a small label 'RANGA' (uppercase, DM Sans, text-xs, tracking-wide, gold color `#C9A84C`, opacity 60%) positioned above the rank letter/icon circle. Move the rank icon/circle slightly left so it doesn't hug the right edge of its container — add `mr-2` or equivalent padding. The rank letter inside the circle should use DM Serif Display.
```

---

## KROK 7 — Notifications button fix

```
Debug the notifications bell button in the top bar. The bell icon shows a badge indicator (suggesting pending notifications) but clicking it does nothing. Ensure the bell button: (1) has an onClick handler that either opens a notifications dropdown/panel or navigates to a notifications page, (2) if no notification system is built yet, show an empty state dropdown with 'Brak nowych powiadomień' message on click. The button must be visually responsive — add hover and active states.
```

---

## KROK 8 — Question browser: explanation overlap fix

```
In the question catalog/browser view ('Przeglądaj pytania'): fix the layout where the explanation text overlaps the answer options. The explanation section should appear BELOW all answer options with a clear visual separator (a subtle `border-t border-white/10` with `pt-4 mt-4`). Ensure all answer options are fully visible and not obscured by the explanation panel. On mobile, the explanation should be in a collapsible accordion so it doesn't push content off-screen.
```

---

## KROK 9 — Subject card titles: DM Serif

```
In the subject/topic card components on the 'Moje przedmioty' dashboard: change the subject title text (Patomorfologia, OSCE, Biochemia, Fizjologia, Mikrobiologia, Mikrobiologia jamy ustnej) from the current font to DM Serif Display. Keep the metadata below (pytań count, 'Dostępne w abonamencie', 'Ostatnio') in DM Sans regular. The section header 'Moje przedmioty' and 'POSTĘP OGÓLNY ROKU 2' should also use DM Serif Display.
```

---

## KROK 10 — Keyboard nav + mobile consideration

```
In the quiz session component: add keyboard navigation support — pressing the right arrow key should advance to the next question (equivalent to clicking 'Dalej' or selecting a confidence level with a default). Left arrow goes back to previous question if allowed. On mobile: add a visible swipe hint or 'Dalej →' button in an accessible position. Ensure keyboard shortcuts do NOT interfere with mobile users — only activate keyboard listeners when `window.matchMedia('(pointer: fine)')` matches (i.e., desktop/laptop with mouse).
```
