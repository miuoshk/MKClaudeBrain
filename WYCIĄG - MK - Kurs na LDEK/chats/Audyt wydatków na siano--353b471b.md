# Audyt wydatków na siano

## Human

Weź mi to przeaudytuj prosze, czemu tyle siana wyjebujemy

[attachment: vercel-costs.csv]

## Assistant

_[Claude used view]_

_[Claude used view]_

Robię pełny audit przez bash, bo na oko już widać dramat.

_[Claude used bash_tool]_

Mam całość. No to siadaj, bo jest jeden gruby winowajca i kilku pomniejszych.

## Werdykt w jednym zdaniu

**Observability Events to 56,6% Twojego rachunku — $139.84 z $247.12.** Reszta to drobnica. Czyli płacisz nie za to, że apka działa, tylko za to, że apka *gada o tym, jak działa*. To jakbyś wynajął ochroniarza do sklepu, a potem płacił drugie tyle za to, że ten ochroniarz na bieżąco spisuje raport z każdego mrugnięcia oka.

## Rozkład kosztów (cała prawda)

| Metryka | Koszt | % | Co to jest |
|---|---|---|---|
| **Observability Events** | **$139.84** | **56,6%** | Logi/telemetria — każdy event apki | 
| Fluid Active CPU | $20.79 | 8,4% | Realny czas pracy serwera |
| Pro (subskrypcja) | $20.00 | 8,1% | Stała opłata planu |
| Fluid Provisioned Memory | $19.48 | 7,9% | Pamięć funkcji |
| Function Invocations | $18.00 | 7,3% | 29,5 mln wywołań funkcji |
| Fast Origin Transfer | $16.53 | 6,7% | Transfer z serwera |
| Edge Requests | $11.90 | 4,8% | 15,2 mln requestów |
| reszta | <$1 | ~0% | szum |

## Gdzie leży trup — Observability Events

**116,5 miliona eventów** w niecały miesiąc. Dla apki, która jeszcze nie wystartowała (launch wrzesień 2026) i jest w fazie dev/test, to jest absurdalna liczba. To nie ruch userów — to Twój własny kod zasypuje Vercel logami.

Przyczynowo-skutkowo, jak dla 6-latka (ale po naukowemu): Observability w Vercel zlicza *każdy* emitowany event telemetryczny — `console.log`, trace'y, spany OpenTelemetry, logi z każdego `Function Invocation`. Masz 29,5 mln invocations → jeśli każde wypluwa kilka logów, robi się z tego 116 mln eventów. **Mnożnik ~4 eventy na wywołanie.** To klasyczny *logging amplification*.

## Drugi sygnał alarmowy — trend dzienny 🚨

Popatrz na krzywą:
- 21 maja: **$1.82/dzień**
- 16 czerwca: **$35.81/dzień**

To **20-krotny wzrost** w 4 tygodnie, a userów realnych nie masz. To nie organiczny wzrost — to coś się rozjebało/zapętliło. 16 czerwca masz pik 18 mln eventów w jeden dzień. Albo:
1. wdrożyłeś verbose logging i zapomniałeś wyłączyć,
2. masz polling/retry loop, który wali requestami,
3. jakiś webhook albo cron bije w kółko.

## Plan ataku (od najgrubszego do drobiazgu)

**1. Ubij Observability — natychmiast, ~$140 oszczędności/mc**
W Vercel → Settings → Observability. Albo wyłącz sampling do minimum, albo zredukuj log retention, albo zrezygnuj z droższego tieru. Na etapie przed-launchowym **nie potrzebujesz** 116 mln eventów telemetrii. Wyczyść `console.log` z hot-pathów w produkcji (zostaw `error`, wytnij `info`/`debug`).

**2. Zdiagnozuj pik z 16.06**
Wejdź w Vercel Logs i zobacz, która funkcja generuje najwięcej invocations. Podejrzany numer jeden: jakiś endpoint w pętli (sprawdź ANTARES / cokolwiek robi requesty do Claude API / Pinecone w retry).

**3. Function Invocations — 29,5 mln to też dużo**
$18 to nie tragedia, ale 29 mln wywołań dla apki bez userów = coś się samo wywołuje. Sprawdź crony, ISR revalidation, middleware.

Chcesz, żebym Ci napisał konkretny zestaw zmian (wyłączenie verbose logów w `next.config`, sampling OpenTelemetry, audyt cronów) pod Cursor Composer? Mogę przygotować od ręki — tylko powiedz, czy wolisz najpierw sam zerknąć w Vercel Logs na ten pik z 16.06, bo to da nam pewność, *co* się zapętliło, zanim zaczniemy ciąć.

## Human

tak wygladaja statystuki XD

[attachment: Zrzut ekranu 2026-06-19 o 23.14.56.png]

[attachment: Zrzut ekranu 2026-06-19 o 23.15.13.png]

## Assistant

No i teraz wszystko się spina w całość. **To nie jest żaden bug ani zapętlony cron — to po prostu Twoja apka ŻYJE.** 😄

Patrz na liczby z dashboardu:
- **656 użytkowników**, z czego **477 z aktywną subskrypcją** (płacących!)
- **582 aktywnych w ostatnie 7 dni**, 606 w 30 dniach
- **857 tys. odpowiedzi w 7 dni**, **1,8 mln w 30 dniach**
- **27,2 tys. sesji w 7 dni**
- Top user (Majaa) sam wbił **46 675 pytań** i 1463 sesje w 30 dni

## Czyli — rewizja poprzedniego audytu

Wczoraj waliłem w Ciebie tezą "apka bez userów, coś się zapętliło, ubij Observability". **Myliłem się co do diagnozy źródła ruchu.** Te 116 mln eventów i 29,5 mln invocations to NIE jest logging amplification ze zjebanego kodu — to realni ludzie, którzy ostro mielą pytania przed sesją (czerwiec = szczyt, bo egzaminy/zaliczenia). Trend dzienny z $1.82 → $35.81 idealnie pokrywa się z rampą userów i sezonem. Brutalna szczerość zgodnie z umową: dałem Ci złą hipotezę, bo nie miałem kontekstu ruchu. Teraz mam.

**ALE** — i to ważne — wniosek operacyjny zostaje w 80% ten sam, tylko zmienia się *dlaczego*.

## Co dalej (zaktualizowany plan)

**1. Observability Events ($139.84) — nadal do cięcia, ale z głową**
Skoro to realny ruch, nie wyłączasz telemetrii w czambuł. Robisz **sampling**. Przyczynowo-skutkowo: nie potrzebujesz logować 100% z 116 mln eventów, żeby wiedzieć, co się dzieje — wystarczy 5–10% próbka, żeby łapać błędy i trendy. To Ci utnie ~$120/mc bez utraty wglądu w produkcję. To największy lewar jednym ruchem.

**2. Tu jest prawdziwy news: jednostkowa ekonomia**
$247/mc Vercel ÷ 477 płacących subów = **~$0.52/user/mc** na hostingu. Jeśli sub kosztuje powiedzmy 30–50 zł/mc, to hosting zżera grosze z przychodu. **To jest zdrowe.** Apka nie pali kasy — apka skaluje się sensownie. Martwiłbym się dopiero, gdyby koszt/usera rósł szybciej niż przychód/usera.

**3. Function Invocations 29,5 mln — sprawdź, ale to prawdopodobnie OK**
Przy 1,8 mln odpowiedzi/mc i RAG-u (ANTARES wala do Claude API + Pinecone per pytanie), 29 mln wywołań jest w zasięgu normy. Warto tylko zerknąć, czy ANTARES nie robi zbędnych roundtripów per render — ale to optymalizacja, nie pożar.

## Jedna rzecz, która mnie zastanawia 🤨

W Twoich notatkach landing miał statystyki "99.2% pass rate, 790k answers" do potwierdzenia czy są realne czy placeholder. Patrząc na te dashboardy — **odpowiedzi już dawno przebiły 790k** (1,8 mln/30d), więc ta liczba na landingu jest już nieaktualna *w dół*. Ironia: bałeś się, że zawyżona, a jest zaniżona.

Chcesz, żebym przygotował konkretny config samplingu Observability pod Vercel + krótki audyt ANTARES pod kątem roundtripów per pytanie? To dwie rzeczy, które realnie utną rachunek, a nie ruszą działania platformy. Mogę walić od ręki — tylko powiedz, czy najpierw sampling (szybki win, ~$120), czy od razu komplet.
