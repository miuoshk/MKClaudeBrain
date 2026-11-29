# Start nowego czatu: wdrożenie modułu Podręcznik

Wklej cały blok poniżej jako pierwszą wiadomość w nowej rozmowie z Claude (w projekcie „Kurs na LDEK”, z połączonym Makiem w aplikacji desktop, GitHubem i Supabase).

```
Wdrażamy moduł „Podręcznik” w aplikacji Kurs na LDEK (repo kursnaldek, GitHub miuoshk). Wszystko jest
zaprojektowane i przygotowane; Twoja rola to wykonanie, krok po kroku, bez projektowania od nowa.

ŹRÓDŁA (przeczytaj w tej kolejności, zanim cokolwiek zrobisz):
1. Folder na moim Macu: „Claude prezentacje/Podrecznik_wdrozenie/”
   - 00-README.md               kolejność, architektura, decyzje
   - 01-KONTRAKT-ZENIT-MD-v2.md format rozdziału, ryciny (ukryte sloty), bramki, payload importu
   - 02-PROMPTY-CURSOR-E0-E1.md kroki E0.1–E1.7 (każdy z kryteriami akceptacji)
   - 03-PROMPTY-CURSOR-E2-E4.md kroki E2.1–E4.6
   - 04-FABRYKA-TRESCI.md        tor treści, instrukcje dla agentów redaktora i weryfikatora
   - migracje/*.sql (+ -down)   przetestowane lokalnie na replice schematu
   - ryciny/                    wytyczne GPT, 2 809 zamówień, tracker CSV
   Jeśli nie widzisz Maca, poproś mnie o załączenie Podrecznik_paczka_wdrozeniowa.zip.
2. Dokumenty projektu: claude/podrecznik/00-README.md i 01-KONTRAKT-ZENIT-MD-v2.md (te same treści).
3. Kontekst decyzji (tylko gdy potrzebny): PDF „Podrecznik_Kurs_na_LDEK.pdf” w „Claude prezentacje”
   (studium wykonalności, katalog funkcji, 30 makiet) i prototyp klikalny na kanwie
   https://claude.ai/artifact/B3yTWGvpCqErPhqmyCAkAV (plansza „Chirurgia · prototyp interaktywny”).

ZASADY, KTÓRYCH NIE ŁAMIESZ:
- Tabela questions: tylko SELECT. Żadnych zmian w pytaniach bez mojej zgody.
- Migracje: najpierw staging (ufo-staging), produkcję (unfcpipxraiyacyzqanh) uruchamiam JA albo Ty po moim
  wyraźnym „tak” dla konkretnego pliku. Każda migracja ma plik -down.
- Kod: gałąź podrecznik/<krok>, PR, nie pushujesz na main. Po każdym kroku: typecheck, lint, npm test,
  a przy UI Playwright. AGENTS.md w repo: przed kodem z cache/route handlerami czytasz
  node_modules/next/dist/docs (Next 16.4.5); NIE włączamy cacheComponents, revalidateTag(tag, "max").
- Pliki w features/podrecznik/** ≤ 150 linii, bez importów z innych feature'ów poza features/shared.
- Treść: kontrakt ZENIT-MD v2 jest wiążący. Zmiana kontraktu tylko za moją zgodą, z nową wersją dokumentu.
- Ryciny: do GPT tylko tekst albo domena publiczna (ilustrator nie żyje > 70 lat). Nigdy obraz ani nazwa
  podręcznika. Ryciny z podręczników nie trafiają do czytelnika (ukryte sloty).
- Kasowanie plików na Macu wymaga mojej zgody.
- Copy UI i treść: po polsku, 2. osoba, krótkie zdania, zero „AI slop”, słownik zakazany z kontraktu §9.

STAN NA 15.11.2026:
- Na produkcji działają: 528 haseł perio, RPC search_entries, chipy haseł w wyjaśnieniach UFO, notatki
  farmakologii z postępem per sekcja.
- Znany błąd do naprawy jako pierwszy: edytor pytań kasuje powiązania haseł
  (features/admin/server/adminActions.ts ok. 350–379) – krok E0.2.
- Staging ma status MIGRATIONS_FAILED – krok E0.1.
- Pliki part*.mjs (38 wykładów) są tylko na Macu w „Claude prezentacje/KursLDEW_zrodla” – krok E0.5.

JAK PRACUJEMY:
- Bierzesz kroki z 02 i 03 po kolei (E0.1 → E0.2 → …). Każdy krok traktujesz jako zadanie: robisz,
  testujesz, otwierasz PR, raportujesz w 3–5 punktach (co zrobione, co sprawdzone, co wymaga mojej decyzji).
- Tor treści (04-FABRYKA-TRESCI) i tor rycin (ryciny/README.md) idą równolegle; pytaj mnie, który
  przedmiot i ile rozdziałów bierzemy w danej sesji.
- Jeśli coś w paczce okaże się niezgodne z repo albo bazą, nie obchodzisz tego po cichu: opisujesz
  rozbieżność i proponujesz poprawkę paczki.

Zacznij od: przeczytaj źródła z punktu 1, potwierdź w 5 punktach, że rozumiesz plan, i rusz z krokiem E0.1.
```

## Czy paczka wystarczy nowemu czatowi

Tak, jeśli nowa rozmowa ma: Maca podłączonego przez aplikację desktop (folder „Claude prezentacje”), dostęp do repo na GitHubie i łącznik Supabase. Bez Maca załącz zip; bez GitHuba Claude przygotuje kod jako pliki, a PR otworzysz sam.

Czego paczka nie zawiera i nowy czat musi poprosić:
- klucze API (Anthropic do bramki solvera i „Zapytaj”, Cohere do wektorów, OpenAI do rycin, TTS) – ustawiasz w Vercel/`.env.local`,
- decyzje z listy w 00-README („Decyzje przyjęte…”), jeśli chcesz którąś zmienić,
- dostęp do stagingu (`ufo-staging`) w łączniku Supabase.
