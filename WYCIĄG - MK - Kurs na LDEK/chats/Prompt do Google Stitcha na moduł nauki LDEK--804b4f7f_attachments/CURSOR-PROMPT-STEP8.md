# CURSOR PROMPT — Krok 8: Panel użytkownika, płatności Stripe, responsywność, dopracowanie

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/shared/components/Sidebar.tsx, features/gamification/

---

## CZĘŚĆ A: Panel ustawień użytkownika (/ustawienia)

### Pliki do stworzenia:

```
app/(dashboard)/ustawienia/page.tsx                            — Strona ustawień
features/settings/components/ProfileSection.tsx                 — Sekcja profilu (avatar, imię, email)
features/settings/components/SubscriptionSection.tsx            — Sekcja subskrypcji
features/settings/components/StudyPreferencesSection.tsx        — Preferencje nauki
features/settings/components/NotificationsSection.tsx           — Ustawienia powiadomień
features/settings/components/AccountSection.tsx                 — Zarządzanie kontem
features/settings/components/AchievementsBadgesPreview.tsx      — Podgląd osiągnięć (mini)
features/settings/api/updateProfile.ts                          — Server action: aktualizacja profilu
```

### Layout strony:

Nagłówek: "Ustawienia" w font-heading text-heading-xl
Max-width: max-w-2xl (wąska kolumna, formularzowy layout)

Sekcje rozdzielone dividerami (border-t border-[rgba(255,255,255,0.06)] py-8):

---

### ProfileSection:

Nagłówek sekcji: "PROFIL" w uppercase text-body-xs tracking-widest text-muted font-medium

- Avatar: duże kółko (80px), bg-brand-accent-2, inicjały w font-mono text-2xl text-brand-gold
- Obok: przycisk "Zmień inicjały" (tekst link, text-brand-sage)
- Pod spodem:
  - Label "Imię i nazwisko" + input (prefilled z profilu)
  - Label "Email" + input (disabled, szary, tekst z auth)
  - Label "Ścieżka" + select: Stomatologia / Lekarski
  - Label "Rok studiów" + select: 1 / 2 / 3 (dla KNNP)
- Przycisk "Zapisz zmiany" — bg-brand-gold text-brand-bg rounded-btn px-6 py-2.5 font-semibold
  - Disabled jeśli nic się nie zmieniło
  - Po zapisie: toast "Zmiany zapisane"

Inputy: bg-brand-bg border border-[rgba(255,255,255,0.1)] rounded-btn px-4 py-3 text-white font-body
  focus:border-brand-gold focus:outline-none transition-colors

Select: ten sam styl + custom dropdown arrow (ChevronDown icon)

---

### SubscriptionSection:

Nagłówek sekcji: "SUBSKRYPCJA"

- Status: pill "Aktywna" (bg-success/10 text-success) lub "Nieaktywna" (bg-error/10 text-error)
- "Ważna do: 30.06.2027" w text-body-md text-secondary (z profilu — subscription_ends_at)
- Link "Zarządzaj subskrypcją →" w text-brand-sage hover:text-brand-gold
  - Na razie: link do Stripe Customer Portal (jeśli mamy stripe_customer_id)
  - Jeśli brak subskrypcji: przycisk "Wykup dostęp" → `/cennik` lub Stripe Checkout

Na razie nie implementuj pełnego Stripe flow — wystarczy statyczna sekcja z odpowiednimi stanami. Stripe Checkout dodamy w osobnym kroku.

---

### StudyPreferencesSection:

Nagłówek sekcji: "NAUKA"

- "Cel dzienny" — stepper (- / wartość / +)
  - Wartość: font-mono text-body-lg (np. "25 pytań")
  - Przyciski +/-: bg-brand-card-1 rounded-btn w-10 h-10, ikony Minus/Plus (lucide), hover:bg-brand-sage/20
  - Zakres: 5-100, krok 5
- "Domyślny tryb sesji" — select: Nauka / Egzamin / Powtórka
- "Domyślna liczba pytań" — select: 10 / 25 / 50

Zmiany zapisują się automatycznie (autosave z debounce 500ms) + mały tekst "Zapisano" pojawiający się na chwilę po zapisie.

---

### NotificationsSection:

Nagłówek sekcji: "POWIADOMIENIA"

Toggle rows (Switch z Radix UI):
- "Przypomnienie o powtórkach" — domyślnie włączone
  - Opis: "Powiadomienie gdy masz zaległe powtórki" w text-body-xs text-muted
- "Raport tygodniowy" — domyślnie wyłączone
  - Opis: "Cotygodniowe podsumowanie postępów na email" w text-body-xs text-muted

Switch styl: kiedy włączony — bg-brand-gold, kiedy wyłączony — bg-[rgba(255,255,255,0.1)]

---

### AccountSection:

Nagłówek sekcji: "KONTO"

- "Zmień hasło" — text link z ikoną Lock, text-secondary hover:text-white
  → Na razie: wywołuje supabase.auth.resetPasswordForEmail z emailem usera + toast "Link do zmiany hasła został wysłany na twój email"
- "Usuń konto" — text link z ikoną Trash2, text-error/60 hover:text-error
  - Pod linkiem: "Tej operacji nie można cofnąć" w text-body-xs text-muted
  - Po kliknięciu: dialog potwierdzenia (Radix Dialog):
    - "Czy na pewno chcesz usunąć konto?"
    - "Wszystkie Twoje dane, postępy i osiągnięcia zostaną trwale usunięte."
    - Dwa przyciski: "Anuluj" (outline) i "Tak, usuń konto" (bg-error text-white)
    - Na razie: po potwierdzeniu wywołaj supabase.auth.admin.deleteUser (lub oznacz profil jako deleted) + signOut + redirect /login

---

### AchievementsBadgesPreview (na dole strony ustawień):

Nagłówek sekcji: "OSIĄGNIĘCIA"

- Grid 6 kółek (mini badge circles, 40px każde)
- 3 odblokowane (brand-gold border + ikona), 3 zablokowane (muted border + Lock icon)
- Pod gridem: "Zobacz wszystkie osiągnięcia →" link do /osiagniecia

---

## CZĘŚĆ B: Responsywność mobilna

Przejrzyj WSZYSTKIE strony i komponenty. Upewnij się że:

### Sidebar:
- Desktop (≥1024px): rozwinięty, 260px
- Tablet/mobile (<1024px): automatycznie zwinięty do ikon (64px)
- Na mobile (<768px): sidebar jest ukryty domyślnie, dostępny przez hamburger button w TopBarze
  - Hamburger: ikona Menu (lucide) w lewym rogu TopBara, widoczna tylko na mobile
  - Kliknięcie otwiera sidebar jako overlay (fixed, z-50, bg-brand-bg, pełna wysokość) z przyciskiem X do zamknięcia
  - Tło pod overlayem: bg-black/50 z kliknięciem = zamknij

### TopBar:
- Desktop: pełny (breadcrumb + search + streak + bell + avatar)
- Mobile: hamburger + uproszczony breadcrumb (tylko ostatni segment) + avatar

### Moje przedmioty:
- Desktop: grid-cols-2 lub grid-cols-3
- Tablet: grid-cols-2
- Mobile: grid-cols-1

### Subject Dashboard:
- Stats row: grid-cols-4 → grid-cols-2 na tablet → grid-cols-1 na mobile (stack pionowy, mniejszy padding)
- SmartSessionCTA: config row wraps na mobile (flex-wrap)

### Sesja nauki:
- Mobile: sidebar ukryty, pytanie i opcje full-width, mniejszy font (text-body-md zamiast text-body-lg na pytaniu)
- Sticky bottom bar: pełna szerokość, przycisk "Następne pytanie" rozciągnięty

### Statystyki:
- Wykresy: grid-cols-2 → grid-cols-1 na mobile
- Radar chart: zmniejsz outerRadius na mobile

### Osiągnięcia:
- Grid: grid-cols-4 → grid-cols-2 na mobile
- Leaderboard: horizontal scroll na wąskich ekranach (overflow-x-auto) lub ukryj mniej ważne kolumny

### Podsumowanie sesji:
- SummaryHero: 3 kolumny → 1 kolumna na mobile (stack pionowy)
- Answer strip: wrap na wiele wierszy

---

## CZĘŚĆ C: Dopracowanie wizualne (polish pass)

### Loading states:
Każda strona ładująca dane z Supabase powinna mieć skeleton loader:
- Karty: bg-brand-card-1 rounded-card, pulsujący element w środku (animate-pulse bg-[rgba(255,255,255,0.04)])
- Tekst: prostokąty 60-80% szerokości, 12px height, rounded-sm, animate-pulse
- Wykresy: prostokąt placeholder o wymiarach wykresu

Stwórz reużywalny komponent:
```
features/shared/components/Skeleton.tsx
```
Props: `width`, `height`, `className`, `variant` ('text' | 'card' | 'circle')

### Empty states:
Każda strona/sekcja bez danych powinna mieć czytelny empty state:
- Ikona tematyczna (lucide, 48px, text-muted)
- Tytuł: font-heading text-heading-sm text-secondary
- Opis: text-body-md text-muted, max-w-md, text-center
- CTA jeśli sensowne (np. "Rozpocznij pierwszą sesję →")

Przykłady:
- Statystyki bez sesji: "Brak danych do wyświetlenia. Odpowiedz na pytania, a tutaj pojawią się Twoje statystyki."
- Słabe ogniwa bez danych: "Odpowiedz na więcej pytań, aby zidentyfikować słabe obszary."
- Osiągnięcia: "Zacznij naukę, aby zdobywać osiągnięcia!"

### Toast notifications:
Stwórz prosty toast system używając Radix Toast lub custom:
```
features/shared/components/Toast.tsx
features/shared/components/ToastProvider.tsx
```
- Pojawia się na dole-po prawej
- bg-brand-card-2 border border-[rgba(255,255,255,0.1)] rounded-card px-4 py-3 shadow-lg
- Auto-dismiss po 3s
- Warianty: success (border-success/30), error (border-error/30), info (border-brand-sage/30)
- Używany w: zapis profilu, zapis odpowiedzi (błąd), odblokowanie osiągnięcia

### Hover i focus states:
Przejrzyj wszystkie interaktywne elementy i upewnij się że mają:
- hover: zmiana koloru/tła, transition-colors duration-200
- focus-visible: outline 2px solid brand-gold, outline-offset 2px
- active: lekkie scale(0.98) na przyciskach

### Page transitions:
Dodaj subtelne fade-in na mount każdej strony dashboardowej:
```typescript
// W każdym page.tsx dashboardowym (wrapper div):
<div className="animate-fade-in">
  {/* content */}
</div>
```
Animacja `fade-in` jest już zdefiniowana w tailwind.config (keyframes).

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Mobile-first: testuj na 375px (iPhone SE) i 768px (tablet)
- Accessibility: każdy interaktywny element musi mieć focus-visible state
- Dark mode only (na razie nie implementuj light mode)
