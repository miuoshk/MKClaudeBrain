# FOLLOW-UP EMAIL — DO WYSŁANIA WTOREK WIECZÓR

> **Kiedy wysłać:** 2-3 godziny po spotkaniu, nie wcześniej, nie później. Wysyłając za szybko wyglądasz na zdesperowanego, wysyłając następnego dnia — na niezainteresowanego.

> **Jak używać ten template:** to jest szkielet — **nie wysyłaj go bez personalizacji.** W polu `[KONKRETNA ODPOWIEDŹ]` wstaw odpowiedź na TO pytanie, które padło na spotkaniu i zostawiłeś niedopowiedziane. Jeśli wszystko poszło gładko — wstaw 2-3 zdania rozwinięcia najważniejszego wątku rozmowy.

> **Kto dostaje:** wszyscy, którzy byli na call. To znaczy: Weronika Suplewska, Martyna Wiącek, Michał Bańka, Maciej Majewski. W CC: Darek.

---

## WERSJA DO EMAILA

**Temat:** Zenit Labs — follow-up po sesji pitch AccelBoost Runda 7

---

Szanowni Państwo,

serdecznie dziękuję za dzisiejszą rozmowę. Doceniam zarówno zaproszenie do sesji pitch, jak i precyzyjne pytania, które zadaliście Państwo — zwłaszcza wokół architektury ANTARES i proponowanego zakresu kolaboracji z Aigorithmics. To był dla nas wartościowy feedback.

Chciałem wrócić z jedną konkretną rzeczą, która podczas dyskusji wymagała dopowiedzenia:

**[KONKRETNA ODPOWIEDŹ na pytanie, które padło i zostało niedopowiedziane — 3-5 zdań, konkretne.]**

*[Przykłady jakie mogą tu wpaść — wpisz jedną z tych wersji dopasowaną do realnego pytania, które padnie:]*

*[WARIANT A — jeśli było pytanie o ML approach:]*
Martyna — wracam do Państwa pytania o sample efficiency. Po ponownej analizie naszego pipeline potwierdzam: najprostszą początkową architekturą dla pass-fail classifier jest gradient boosting (LightGBM) na ręcznie zaprojektowanych features, z walidacją leave-one-out na obecnej kohorcie (n=444), a następnie prospective validation na wrześniowej LDEK kohorcie. Dla personalized scheduling rozważamy LSTM na sekwencjach accuracy/response-time, ale Phase 1 priorytet to prostsze modele — co daje lepsze sample efficiency przy obecnej wielkości datasetu. Chętnie pokażę Państwu schema pipeline'u w technical deep-dive.

*[WARIANT B — jeśli było pytanie o strukturę spółki/compliance:]*
Odnośnie struktury Zenit Labs sp. z o.o. — załączam dla pełnej jasności scan Declaration of Intent z 27 marca 2026 zawierający szczegóły planowanej struktury kapitałowej i timelined rejestracji. Potwierdzam gotowość do uruchomienia rejestracji przez S24 w pierwszym tygodniu po zaakceptowaniu aplikacji do programu.

*[WARIANT C — jeśli było pytanie o metryki / walidację:]*
Wracam do pytania o RCT design dla Phase 2 IPA. Proponujemy następujący protokół: 50% LDEK kohorty wrzesień 2026 jako treatment group (z ML-enhanced ANTARES), 50% jako control group (z baseline rule-based delivery). Metryki primary: first-attempt LDEK pass rate, time-to-mastery per topic. Metryki secondary: engagement (session frequency, completion rate). Statistical power przy obecnej wielkości kohorty wystarcza na wykrycie różnicy >8pp w pass rate przy α=0.05.

*[WARIANT D — uniwersalny gdyby nic konkretnego nie było niedopowiedziane:]*
Po naszym spotkaniu chcę podkreślić jeden wymiar współpracy, na który nie zdążyłem w pełni wyeksponować w pitchu: Aigorithmics wchodzi w edtech vertical w dokładnie tym momencie, gdy polski rynek medycznej edukacji przechodzi strukturalną restrukturyzację przez UD384. Jesteśmy prawdopodobnie jedynym startupem w Państwa naborze, który jednocześnie ma live deployment, active paying users, i produkt zaprojektowany pod konkretną zmianę regulacyjną za 18 miesięcy. To jest dla Państwa rzadka sytuacja w której case study pisze się sam — bo outcomes będą widoczne we wrześniowej sesji egzaminacyjnej.

W załączeniu przesyłam:

- Pitch deck (EN, PDF)
- Declaration of Intent to Establish Zenit Labs sp. z o.o. (PDF, podpisany 27.03.2026)
- [Opcjonalnie — jeśli chcecie pokazać tech depth]: Architecture overview ANTARES (PDF, 2-strony) — *[PRZYGOTUJEMY OSOBNO JEŚLI POTRZEBA]*

Pozostaję w gotowości do technical deep-dive z Martyną oraz szczegółowego omówienia budżetu i milestones z Panem Maciejem w dowolnym terminie w tym tygodniu. Jeśli pomocne byłoby przesłanie dodatkowych materiałów lub dokumentów — daj mi znać, co konkretnie.

Jeszcze raz dziękuję za czas i uwagę.

Pozdrawiam serdecznie,

**Miłosz Krysiak**
CEO & Founder, Zenit Labs
+48 660 209 461
mk@zenitlabs.pl

---

## 🔴 LINKEDIN — OSOBNE WIADOMOŚCI (wysłać ten sam wieczór)

### Do Martyny Wiącek (LinkedIn connection request):

*"Cześć Martyno, dziękuję za dzisiejszą rozmowę AccelBoost z Zenit Labs. Doceniam Twoje pytania — były precyzyjne i dotykały rdzenia tego, co budujemy. Chętnie kontynuuję connection na przyszłość niezależnie od outcome aplikacji. Tematycznie bardzo interesuje mnie przecięcie modelowania stochastycznego i medical education — jeśli kiedyś znajdziesz moment na koleżeńską kawę w Krakowie albo online, zapraszam. — Miłosz"*

### Do Michała Bańki (LinkedIn connection request):

*"Dzień dobry Panie Doktorze, dziękuję za dzisiejszą rozmowę pitch AccelBoost. Pana praca nad open innovation i startup-corporate collaboration była dla nas ważnym framework podczas projektowania kolaboracji z Aigorithmics. Gdyby kiedyś był Pan ciekaw, jak medicznoedukacyjny startup rozwija się post-AccelBoost — będzie mi bardzo miło update'ować. — Miłosz Krysiak, Zenit Labs"*

---

## 🟢 JEŚLI ODRZUCĄ

Możliwy scenariusz — odpowiedź profesjonalna, bez żalu, otwierająca drzwi na przyszłość:

> Szanowni Państwo,
>
> Dziękuję za informację i za czas poświęcony naszej aplikacji w 7 edycji AccelBoost.
>
> Rozumiem decyzję. Byłbym wdzięczny za krótki feedback — co było decydującym czynnikiem i na czym powinniśmy popracować przed ewentualną aplikacją do kolejnej rundy lub innego programu Accelpoint. Konstruktywna krytyka jest dla nas cenniejsza niż grant.
>
> Zenit Labs kontynuuje rozwój zgodnie z roadmapą — Kurs na LDEK launch wrzesień 2026, planujemy Series A pitch Q1 2027 po udokumentowanej trakcji. Chętnie wrócę do Państwa z update'em w tym czasie.
>
> Pozdrawiam,
> Miłosz Krysiak

To jest **pro-level move** — większość startupów po odrzuceniu pisze emocjonalnie albo milczy. Pytanie o feedback + deklaracja kontynuacji = zostawia dobry ślad pamięciowy + daje ci merytoryczną informację na przyszłość.

---

## 🔶 JEŚLI PRZYJMĄ

Response w ciągu 2-3 godzin max:

> Szanowni Państwo,
>
> Dziękuję za pozytywną informację. To dla całego zespołu Zenit Labs moment, do którego przygotowywaliśmy się przez ostatnie miesiące.
>
> Potwierdzam: (1) rejestrację sp. z o.o. Zenit Labs uruchamiamy w tym tygodniu przez S24 zgodnie z Declaration of Intent, (2) jestem do Państwa dyspozycji na organizację kick-off meeting z Martyną i zespołem Aigorithmics w dowolnym terminie najbliższych dwóch tygodni, (3) przygotowuję szczegółowy draft BIPA zgodnie z Państwa template — prosiłbym o najaktualniejszą wersję wzoru.
>
> Dziękujemy za zaufanie.
>
> Miłosz Krysiak
> CEO & Founder, Zenit Labs
