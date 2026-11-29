# Weryfikacja przed merge — temat wirtualny "2025"

Podejście (Opcja A, VIRTUAL_THEME_TOPIC_DEFINITIONS) jest dobre. Zanim zmergujesz, potwierdź 3 edge-case'y — odpowiedz konkretnie, najlepiej pokazując fragment kodu:

## 1. Kolizja ID wirtualnego topiku z realnym
ID wirtualnego tematu to `biofizyka-THEME-2025`. Potwierdź, że:
- `startSession.ts` rozpoznaje ten ID ZANIM spróbuje `fetchTopicQuestionIds` (WHERE topic_id=?) — inaczej query poleci z nieistniejącym topic_id i zwróci 0 pytań po cichu.
- Parser ID (`parse/build` w virtualThemeTopics.ts) nie złapie przypadkiem realnego topiku zawierającego "THEME" w nazwie. Pokaż regex/warunek rozpoznania.

## 2. Tryby sesji i pula pytań
Kafelek "2025" przechodzi przez `TopicSessionConfigDialog` jak zwykły temat. Potwierdź, że dla wirtualnego tematu działają wszystkie tryby (nauka / egzamin / powtórka), a pula = dokładnie 70 pytań z `theme_label='2025'` w obrębie kanonu `biofizyka`:
- Czy filtr to `subject_id = canonical('biofizyka') AND theme_label = '2025'`? Pokaż query z `fetchThemeLabelQuestions.ts`.
- Czy `is_active` jest respektowane (nie wciąga ewentualnych nieaktywnych)?

## 3. Liczniki — brak podwójnego liczenia
Potwierdź dwoma osobnymi miejscami:
- Górny pasek przedmiotu: `totalQuestions` NIE zawiera 70 pytań theme (pokaż, gdzie odejmujesz/wykluczasz).
- Suma liczników działów merytorycznych (C1..W5) NADAL zawiera te 70 pytań (bo one fizycznie tam są) — czyli kafelek "2025" to widok DODATKOWY, a nie zamiast. Potwierdź, że licznik działu Bioreologia wciąż liczy pytania z theme_label='2025', które mają topic_id=BIOF-C3.

## Dodatkowo (jeśli szybkie)
- Smoke na obu powłokach: zaloguj się jako STOMA i jako LEK — czy kafelek "2025" widoczny w obu, z licznikiem 70?
- Co się stanie, gdy student ukończy sesję "2025" — czy postęp pytania zapisuje się tak, że jego ukończenie w widoku "2025" odznacza je też w widoku działu merytorycznego (bo to to samo pytanie / ten sam question_id)? To pożądane — potwierdź, że progres jest per-question-id, nie per-(topic,question).
