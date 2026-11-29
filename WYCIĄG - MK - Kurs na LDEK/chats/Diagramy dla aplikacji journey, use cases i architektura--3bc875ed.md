# Diagramy dla aplikacji: journey, use cases i architektura

## Human

Czego potrzebujesz żeby stworzyć Następujące diagramy:
* User Journey
* Use Cases
* App Architecture

## Assistant

Hej Miłosz! Świetny pomysł — te trzy diagramy dadzą solidny fundament pod dokumentację i komunikację z potencjalnymi inwestorami czy deweloperami.

Mam już sporo kontekstu o Kurs na LDEK z naszych rozmów, ale żeby zrobić to porządnie, muszę doprecyzować kilka rzeczy. Pozwól, że najpierw przeszukam nasze wcześniejsze rozmowy, bo mogłem coś już zebrać:

_[Claude used conversation_search]_

_[Claude used conversation_search]_

_[Claude used conversation_search]_

Ok Miłosz, przekopałem nasze rozmowy i mam już naprawdę dużo materiału. Pozwól, że podsumowam co wiem i czego jeszcze potrzebuję dla każdego diagramu:

---

**User Journey** — tu jestem prawie gotowy. Z naszych rozmów mam:
- Discovery (ambassador → kod rabatowy, social media, word of mouth)
- Landing page → bramka Stomatologia/Lekarski → wybór roku → Stripe Checkout
- Onboarding na platformie → nauka (testy, ANTARES wyjaśnienia, spaced repetition)
- Gamifikacja (XP, streaki, leaderboard, duele 1v1)
- Retencja → konwersja z Valkyria na Kurs na LDEK

Czego brakuje: jak wygląda **pierwszy kontakt po rejestracji**? Czy jest jakiś onboarding flow (tutorial, wybór preferencji, diagnostyczny test na start)? Czy user od razu wskakuje w pytania?

---

**Use Cases** — też mam solidną bazę. Widzę aktorów: Student, Ambassador, Admin/Content Team, ANTARES (system). Znam feature set: pytania, wyjaśnienia, analytics dashboard, gamifikacja, Stripe, spaced repetition, Pareto priorytetyzacja.

Czego brakuje: czy jest **panel admina**? Co tam można robić — dodawać pytania, moderować, widzieć statystyki użytkowników, zarządzać kodami rabatowymi? Czy faculty reviewer ma osobny dostęp?

---

**App Architecture** — tu mam **największą lukę**. Wiem że to web platform, Stripe, ANTARES, weekly releases. Ale nie wiem:

- Backend: co to jest? Node.js? Python/Django/Flask? PHP?
- Baza danych: PostgreSQL? MongoDB? MySQL?
- Frontend: React? Vue? Vanilla JS? Czy to server-rendered?
- Hosting platformy (nie landing page): OVH? AWS? Vercel? VPS?
- Jak technicznie działa ANTARES — API call do zewnętrznego LLM (OpenAI, Claude) czy coś custom?
- Czy jest REST API? GraphQL?
- Auth: jak się logują usery — email/hasło, Google OAuth, coś innego?
- CI/CD: jak wygląda deployment pipeline?

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Jak chcesz podejść do Architecture diagram?",
      "options": [
        "Opiszę Ci cały stack techniczny",
        "Zrób na bazie tego co wiesz + zaznacz luki",
        "To dopiero planowane — zróbmy target architecture"
      ],
      "type": "single_select"
    },
    {
      "question": "Czy istnieje panel admina / CMS do zarządzania pytaniami i userami?",
      "options": [
        "Tak, mamy panel admina",
        "Nie, wszystko ręcznie / baza bezpośrednio",
        "Jest podstawowy, planuję rozbudować"
      ],
      "type": "single_select"
    },
    {
      "question": "Jak wygląda onboarding nowego usera po rejestracji?",
      "options": [
        "Od razu wskakuje w pytania",
        "Jest tutorial / wybór preferencji",
        "Jest test diagnostyczny na start",
        "Opiszę custom flow"
      ],
      "type": "single_select"
    }
  ]
}
```

Odpowiedz na te trzy i mogę ruszać. Jeśli wybierzesz "opiszę stack" przy architekturze, to rzuć mi listę technologii — nawet w formie "React + Node + Postgres + Vercel" i mi wystarczy na dobry start.
