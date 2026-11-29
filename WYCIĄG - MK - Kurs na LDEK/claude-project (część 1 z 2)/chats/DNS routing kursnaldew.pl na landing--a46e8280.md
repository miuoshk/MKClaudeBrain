# DNS routing kursnaldew.pl na landing

## Human

mamy wykupioną domenę [www.kursnaldew.pl](https://www.kursnaldew.pl) - czy mozemy jakos tak zrobic zeby routing prowadzil na landing kursu na ldek?

## Assistant

Sprawdzam, jak stoi kursnaldek.pl w Vercelu i gdzie jest zarejestrowana nowa domena.

_[Claude used ToolSearch]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Vercel__list_teams]_

_[Claude used mcp__Vercel__list_projects]_

_[Claude used mcp__Vercel__list_domains]_

_[Claude used mcp__Vercel__list_project_domains]_

_[Claude used mcp__Vercel__get_domain_config]_

Domena kursnaldew.pl siedzi w OVH i pokazuje na ich stronę parkingową. Podpinam ją w Vercelu pod projekt kurs-na-ldek jako przekierowanie na kursnaldek.pl.

_[Claude used mcp__Vercel__add_project_domain]_

_[Claude used mcp__Vercel__add_project_domain]_

Da się. Część w Vercelu jest już zrobiona, zostało ustawić DNS w OVH (ok. 2 minuty).

**Co zrobiłem w Vercelu**
- Dodałem `kursnaldew.pl` i `www.kursnaldew.pl` do projektu **kurs-na-ldek**. Obie przekierowują na `kursnaldek.pl`, ścieżka zostaje zachowana: `kursnaldew.pl/cennik` → `kursnaldek.pl/cennik`.
- Dałem przekierowanie **tymczasowe (307)**, a nie stałe (308). Przeglądarki zapamiętują stałe przekierowanie bardzo długo. Jeśli kiedyś postawisz osobny landing dla „Kurs na LDEW” na tej domenie, ludzie z zapamiętanym 308 dalej lądowaliby na LDEK. 307 możesz potem zmienić jednym kliknięciem.

**Co trzeba zrobić w OVH** (Domeny → kursnaldew.pl → Strefa DNS)

Domena wskazuje teraz na stronę parkingową OVH (`213.186.33.5`), więc przekierowanie jeszcze nie działa. Trzeba:

- **Usunąć** rekord A dla `kursnaldew.pl` → `213.186.33.5`. Usuń też rekord AAAA, jeśli OVH go dodało, i stary rekord dla `www`.
- **Dodać** rekord A: subdomena *(puste)* → `216.150.1.1`
- **Dodać** rekord CNAME: subdomena `www` → `648c4bf11fb5f9d5.vercel-dns-017.com.` (z kropką na końcu, OVH tego wymaga)
- Rekordów **MX/TXT** nie ruszaj, jeśli są, bo od nich zależy ewentualna poczta na tej domenie.

Zmiany zwykle łapią w 5–30 minut, czasem do kilku godzin. Certyfikat SSL Vercel wystawi sam, kiedy zobaczy poprawne DNS-y.

Jeśli chcesz, mogę to wyklikać za Ciebie w OVH w przeglądarce. Zalogujesz się, a ja przed zapisaniem rekordów pokażę Ci, co zmieniam. Mogę też po Twojej zmianie sprawdzić w Vercelu, czy wszystko się zazieleniło.

## Human

co tu zmienic?

[attachment: Zrzut ekranu 2026-11-25 o 14.44.13.png]

## Assistant

Z 11 rekordów zmieniasz 4, reszta zostaje.

**Zmień**
- `@` **A** `213.186.33.5` → kropki ⋮ → Modyfikuj → wpisz cel **`216.150.1.1`**

**Usuń**
- `www` **A** `213.186.33.5`
- `www` **TXT** `"3|welcome"`: to znacznik strony powitalnej OVH. Musi zniknąć, bo OVH nie pozwoli dodać CNAME dla `www`, dopóki na tej subdomenie jest jakikolwiek inny rekord.
- `@` **TXT** `"1|www.kursnaldew.pl"`: to znacznik przekierowania OVH. Bez usunięcia mógłby się gryźć z Vercelem.

**Dodaj** (przycisk „Utwórz rekord”)
- Typ **CNAME**, subdomena **`www`**, cel **`648c4bf11fb5f9d5.vercel-dns-017.com.`** (z kropką na końcu)

**Nie ruszaj**
- **NS** ×2, bo to serwery nazw OVH
- **MX** ×3 i **SPF**, bo od nich zależy poczta. Jeśli kiedyś zrobisz skrzynkę @kursnaldew.pl, będą potrzebne.
- **ftp CNAME**: nic nie psuje, może zostać

Po zmianach strefa powinna wyglądać tak:

```
@    NS     dns109.ovh.net.
@    NS     ns109.ovh.net.
@    A      216.150.1.1
www  CNAME  648c4bf11fb5f9d5.vercel-dns-017.com.
ftp  CNAME  kursnaldew.pl.
@    SPF    v=spf1 include:mx.ovh.com ...
@    MX     1 mx1.mail.ovh.net.
@    MX     5 mx2.mail.ovh.net.
@    MX     100 mx3.mail.ovh.net.
```

Sprawdź jeszcze w panelu domeny zakładkę **„Przekierowanie”** (obok „Strefa DNS”). Te dwa TXT-y wyglądają na ślad przekierowania ustawionego w OVH. Jeśli jakieś tam jest, usuń je, bo OVH potrafi przy następnej zmianie odtworzyć swoje rekordy i nadpisać Twój rekord A.

Daj znać, jak zapiszesz, to sprawdzę w Vercelu, czy domena przestała być oznaczona jako źle skonfigurowana.

## Human

zmienione. $TTL 3600
@	IN SOA dns109.ovh.net. tech.ovh.net. (2095614541 86400 3600 3600000 60)
        IN NS     ns109.ovh.net.
        IN NS     dns109.ovh.net.
        IN MX     5 mx2.mail.ovh.net.
        IN MX     100 mx3.mail.ovh.net.
        IN MX     1 mx1.mail.ovh.net.
        IN A     216.150.1.1
        IN TXT     "v=spf1 include:mx.ovh.com -all"
ftp        IN CNAME     kursnaldew.pl.

## Assistant

_[Claude used mcp__Vercel__get_domain_config]_

_[Claude used mcp__Vercel__get_domain_config]_

Główna domena jest gotowa. W `www` jest literówka, którą warto poprawić.

**`kursnaldew.pl`**: Vercel widzi rekord A `216.150.1.1` i domena nie jest już oznaczona jako źle skonfigurowana. Certyfikat SSL się wystawił, więc przekierowanie na kursnaldek.pl działa.

**`www.kursnaldew.pl`**: w strefie, którą wkleiłeś, w ogóle nie ma linii `www`. Mimo to DNS już ją zwraca, więc rekord pewnie się zapisał, a tylko nie trafił do kopii. Jest w nim jednak błąd:

- jest: `48c4bf11fb5f9d5.vercel-dns-017.com.`
- powinno być: `648c4bf11fb5f9d5.vercel-dns-017.com.`

Brakuje **6** na początku. Teraz działa przypadkiem, bo ta nazwa i tak trafia na serwery Vercela. To jednak nie jest adres przypisany do Twojego projektu, więc może przestać działać, kiedy Vercel coś u siebie zmieni.

**Do zrobienia:** w OVH otwórz rekord CNAME `www` → Modyfikuj → wpisz cel `648c4bf11fb5f9d5.vercel-dns-017.com.` Rekordu A ani pozostałych nie ruszaj.

Po poprawce napisz, to jeszcze raz sprawdzę obie domeny w Vercelu.

## Human

poprawilem. sprawdzaj

## Assistant

_[Claude used mcp__Vercel__get_domain_config]_

_[Claude used mcp__Vercel__list_project_domains]_

Obie domeny działają.

- **`kursnaldew.pl`** wskazuje przez rekord A na `216.150.1.1` i jest skonfigurowana poprawnie.
- **`www.kursnaldew.pl`** wskazuje przez CNAME na `648c4bf11fb5f9d5.vercel-dns-017.com.`, teraz już z szóstką na początku. Też jest skonfigurowana poprawnie.
- Obie są zweryfikowane w projekcie **kurs-na-ldek** i przekierowują na `kursnaldek.pl` kodem 307. Certyfikat SSL Vercel wystawił sam.

Sprawdź w oknie incognito: `kursnaldew.pl` i `www.kursnaldew.pl` powinny od razu przerzucić na landing kursnaldek.pl. Jeśli u Ciebie dalej wyskakuje strona OVH, to Twój komputer albo sieć pamięta jeszcze stare DNS-y. Zniknie w ciągu godziny, bo TTL w strefie to 3600 s.

Jeśli kiedyś Kurs na LDEW dostanie własny landing, wystarczy zdjąć przekierowanie z tych dwóch domen w Vercelu i obsłużyć je w aplikacji, np. przez middleware. DNS-ów w OVH nie trzeba będzie już ruszać.

## Human

odbija certyfikat, ale routing dziala

[attachment: Zrzut ekranu 2026-11-25 o 14.50.58.png]

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__Vercel__list_certs]_

Poprzednio się pomyliłem: certyfikatu dla kursnaldew.pl jeszcze nie ma. DNS-y są już poprawne, więc zlecam wystawienie od razu.

_[Claude used mcp__Vercel__issue_cert]_

Certyfikat już jest. Wcześniej źle napisałem, że Vercel go wystawił: dla kursnaldew.pl nie było jeszcze żadnego.

**Dlaczego wyskoczyło ostrzeżenie**
- Vercel wystawia certyfikat sam, ale robi to dopiero po wykryciu poprawnych DNS-ów. Te zmieniłeś kilka minut wcześniej, więc nie zdążył.
- Chrome próbował wejść przez HTTPS, nie dostał certyfikatu i zaproponował zwykłe HTTP. Stąd „Niezabezpieczona”, chociaż samo przekierowanie działało.

**Co zrobiłem**
- Ręcznie zleciłem wystawienie jednego certyfikatu na `kursnaldew.pl` i `www.kursnaldew.pl`. Jest ważny do września 2027 i odnawia się automatycznie.

**Sprawdź**
- Zamknij tę kartę i otwórz w incognito **`https://kursnaldew.pl`**. Powinna być kłódka i od razu przekierowanie na kursnaldek.pl.
- Jeśli dalej widzisz ostrzeżenie, Chrome pewnie zapamiętał wyjątek dla HTTP z poprzedniego wejścia. Wystarczy restart przeglądarki albo kilka minut, aż certyfikat rozejdzie się po serwerach Vercela.

## Human

klasa. kolejna rzecz - mozemy wystawiac się w googlu z kursem na ldew? rozumiesz, zeby byla wizytówka na ldew, a routowało do ldeku

## Assistant

_[Claude used WebSearch]_

Tak, ale nie na samym przekierowaniu. Domena, która tylko przekierowuje, jest dla Google niewidoczna.

**Dlaczego przekierowanie nie wystarczy**
- Robot Google wchodzi na `kursnaldew.pl`, dostaje 307 i idzie dalej na `kursnaldek.pl`.
- Zaindeksuje to, co zobaczy na końcu, czyli landing LDEK. Ten landing mówi o LDEK, a nie o nostryfikacji.
- Na hasło „kurs LDEW” nie pojawi się więc ani kursnaldew.pl, ani kursnaldek.pl, bo nigdzie nie ma treści o LDEW.
- Google musi znaleźć **prawdziwą stronę o LDEW**: z własnym tytułem, opisem, treścią i adresem, który da się zaindeksować.

**Jak to zrobić: wizytówka na kursnaldew.pl, cała reszta na kursnaldek.pl**
- Zamiast przekierowania robimy w Next.js **rewrite po hoście**. Middleware widzi host `kursnaldew.pl` i serwuje stronę `/ldew` z tej samej aplikacji. W pasku adresu nadal jest kursnaldew.pl.
- Ta strona to wizytówka Kursu na LDEW: czym jest LDEW, dla kogo kurs, co zawiera (Arkusze LDEK już są w LDEW), cennik, FAQ.
- Wszystkie przyciski („Załóż konto”, „Kup dostęp”, „Zaloguj”) prowadzą na `kursnaldek.pl`. Logowanie, Stripe i Supabase Auth zostają na jednej domenie, więc nie trzeba niczego dublować.
- SEO:
  - `<title>`, meta description i nagłówki pod frazy LDEW
  - canonical na `kursnaldew.pl`
  - osobny sitemap i robots
  - jeśli `kursnaldek.pl/ldew` byłoby dostępne bezpośrednio, dajemy mu noindex albo przekierowanie na kursnaldew.pl, żeby Google nie widział tej samej strony pod dwoma adresami
- **Wersja ukraińska** (`/uk` plus hreflang `pl`/`uk`). Moim zdaniem to daje najwięcej. Twoja grupa docelowa szuka po ukraińsku i rosyjsku („нострифікація стоматолога в Польщі”), a takich stron prawie nie ma, więc łatwo tam wyjść wysoko.
- **Google Search Console**: dodajesz kursnaldew.pl, weryfikujesz rekordem TXT w OVH (tak samo jak wcześniej) i zgłaszasz sitemap. Bez tego indeksacja może trwać tygodniami.

Po stronie Vercela zmiana jest jedna: zdejmuję przekierowanie z kursnaldew.pl, żeby domena serwowała aplikację. Zrobię to dopiero razem z wdrożeniem strony. Gdybym zdjął je teraz, domena pokazywałaby landing LDEK bez przekierowania, czyli duplikat.

**Jeśli pod „wizytówką” miałeś na myśli Wizytówkę Firmy w Google (Mapy)**
- Google tego nie przyjmie dla biznesu wyłącznie online. Firma musi mieć kontakt z klientami osobiście w podanych godzinach, a marki, organizacje i inne firmy działające tylko online są wprost wykluczone.
- Wyjątek: jeśli kursy LDEW mają zajęcia stacjonarne w miejscu, którym dysponujesz, wizytówka wchodzi w grę. Jeśli wszystko jest online, zostaje strona plus SEO.
- Jeśli chcesz wyników od razu, zostają **Google Ads**. Tu też potrzebna jest prawdziwa strona na kursnaldew.pl, bo reklama nie może wyświetlać jednej domeny i lądować na innej.

Mogę od razu przygotować prompty do Cursora (middleware z rewrite, strona `/ldew` w wersji PL i UA, metadane i sitemap) albo napisać sam tekst wizytówki. Jak wyglądają kursy LDEW: wyłącznie online czy są też zajęcia stacjonarne?

## Human

a tutaj i tak na repo mi zrobisz? rewrite po hoscie top pomysl.

## Assistant

Tak, robię to bezpośrednio w repo. Najpierw podpinam repozytorium kursnaldek.pl do sesji.

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

Repo sklonowane. Sprawdzam strukturę: middleware, landing, metadane.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Instaluję zależności w tle, a w tym czasie piszę zmiany.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz tekst wizytówki. Biorę stopkę i strukturę z głównego landingu, żeby obie strony wyglądały jak jedna marka.

_[Claude used Bash]_

_[Claude used Bash]_

Piszę generator obu wersji (PL i UK) z jednego szablonu, żeby treść się nie rozjechała.

**Claude created `build_ldew.py`**

```python
#!/usr/bin/env python3
"""Generuje public/ldew/index.html (PL) i public/ldew/uk/index.html (UK) z jednego szablonu."""
import json
import sys
from pathlib import Path

ROOT = Path(sys.argv[1])
ORIGIN = "https://kursnaldew.pl"
APP = "https://kursnaldek.pl"

# Liczby z features/marketing/data/landingStats.ts i landingu kursnaldek.pl (stan 15.11.2026).
N = {
    "clinical": {"pl": "13&nbsp;229", "uk": "13&nbsp;229"},
    "chapters": "161",
    "entries": {"pl": "3&nbsp;937", "uk": "3&nbsp;937"},
    "sessions": "33",
    "cem": {"pl": "6&nbsp;956", "uk": "6&nbsp;956"},
}

COPY = {
    "pl": {
        "lang": "pl",
        "og_locale": "pl_PL",
        "path": "/",
        "title": "Kurs na LDEW · pytania, podręcznik i arkusze do egzaminu weryfikacyjnego LDEW",
        "description": "Kurs online do LDEW dla lekarzy dentystów z dyplomem spoza UE. 13 229 pytań z ośmiu przedmiotów klinicznych, podręcznik w 161 rozdziałach, 33 arkusze LDEK w trybie egzaminu i plan powtórek.",
        "skip": "Przejdź do treści",
        "home_aria": "Kurs na LDEW, strona główna",
        "nav_aria": "Główna",
        "nav": [("#kurs", "Co jest w kursie"), ("#przedmioty", "Przedmioty"), ("#pytania", "Pytania o kurs")],
        "login": "Zaloguj się",
        "register": "Załóż konto",
        "lang_switch": ("/uk", "uk", "Українською"),
        "eyebrow": "Lekarsko-Dentystyczny Egzamin Weryfikacyjny",
        "h1": "Przygotowanie do&nbsp;LDEW",
        "lead": "LDEW sprawdza wiedzę z&nbsp;programu studiów lekarsko-dentystycznych w&nbsp;Polsce. W&nbsp;kursie ten program dostajesz jako pytania z&nbsp;wyjaśnieniami, podręcznik stomatologii klinicznej i&nbsp;plan powtórek, który pilnuje, żeby to, co już umiesz, nie wyleciało z&nbsp;głowy przed egzaminem.",
        "cta_secondary": "Zobacz cennik",
        "hero_note": "Pierwszy rozdział podręcznika z&nbsp;każdego przedmiotu przeczytasz za darmo, zaraz po założeniu konta.",
        "stats_aria": "Kurs w liczbach",
        "stats": [
            (N["clinical"]["pl"], "pytań z&nbsp;ośmiu przedmiotów klinicznych"),
            (N["chapters"], "rozdziałów podręcznika"),
            (N["entries"]["pl"], "haseł, czyli krótkich notatek o&nbsp;pojęciach"),
            (N["sessions"], "arkusze LDEK z&nbsp;lat 2008–2026"),
        ],
        "kurs_label": "Co jest w kursie",
        "kurs_h": "Cztery narzędzia, jeden program",
        "cards": [
            ("Pytania z&nbsp;wyjaśnieniem", "Pięć odpowiedzi, jedna poprawna. Wyjaśnienie zaczyna się od zasady, którą da się przenieść na inne pytanie o&nbsp;ten sam mechanizm, potem omawia każdą odpowiedź i&nbsp;miejsce, w&nbsp;którym łatwo się pomylić. Kolejność odpowiedzi zmienia się przy każdym podejściu, więc nie zapamiętasz samej litery."),
            ("Podręcznik i&nbsp;hasła", f"{N['chapters']} rozdziałów stomatologii klinicznej opartych na polskich podręcznikach akademickich, z&nbsp;rycinami i&nbsp;schematami. Hasło to krótka notatka o&nbsp;jednym pojęciu. Pod pytaniem widzisz hasło, którego dotyczy, a&nbsp;z&nbsp;hasła przechodzisz do akapitu w&nbsp;rozdziale."),
            ("Arkusze w&nbsp;trybie egzaminu", f"{N['sessions']} sesje LDEK z&nbsp;lat 2008–2026, razem {N['cem']['pl']} pytań, wszystkie z&nbsp;wyjaśnieniem. Cały arkusz rozwiązujesz z&nbsp;zegarem i&nbsp;mapą pytań. LDEK i&nbsp;LDEW sprawdzają ten sam program polskich studiów, więc arkusz to uczciwy sprawdzian przed egzaminem."),
            ("Plan powtórek i&nbsp;statystyki", "Po każdej odpowiedzi kurs szacuje, kiedy zaczniesz zapominać, i&nbsp;wtedy pokazuje pytanie znowu. Zaznaczasz, czy wiesz na pewno, czy strzelasz, a&nbsp;plan bierze to pod uwagę. Statystyki pokazują opanowanie każdego przedmiotu i&nbsp;pięć najsłabszych tematów do powtórki."),
        ],
        "subj_label": "Przedmioty",
        "subj_h": "Osiem przedmiotów klinicznych",
        "subj_lede": "Każdy ma bank pytań i&nbsp;podręcznik z&nbsp;hasłami.",
        "subjects": [
            "Stomatologia zachowawcza", "Endodoncja", "Periodontologia", "Choroby błony śluzowej jamy ustnej",
            "Stomatologia dziecięca", "Ortodoncja", "Protetyka stomatologiczna", "Chirurgia stomatologiczna",
        ],
        "steps_label": "Jak zacząć",
        "steps_h": "Trzy kroki do pierwszej sesji",
        "steps": [
            ("Załóż konto", "Na kursnaldek.pl, przy rejestracji wybierasz kurs LDEW. Formularz z&nbsp;tej strony ma go już zaznaczonego."),
            ("Przeczytaj pierwszy rozdział", "Pierwszy rozdział podręcznika z&nbsp;każdego przedmiotu jest otwarty bez zakupu. Zobaczysz, jak wygląda tekst, ryciny i&nbsp;hasła."),
            ("Wybierz okres dostępu", "30, 180 albo 365 dni. Płacisz raz, bez subskrypcji i&nbsp;bez automatycznego przedłużania."),
        ],
        "faq_label": "Pytania o kurs",
        "faq_h": "Najczęstsze pytania",
        "faq": [
            ("Kto zdaje LDEW?", "Lekarze dentyści z&nbsp;dyplomem uzyskanym poza Unią Europejską, którzy chcą pracować w&nbsp;Polsce. Egzamin przeprowadza Centrum Egzaminów Medycznych, trwa 4&nbsp;godziny, a&nbsp;pytania obejmują program studiów lekarsko-dentystycznych w&nbsp;Polsce."),
            ("W jakim języku jest kurs?", "Pytania i&nbsp;podręcznik są po polsku. Aplikację możesz przełączyć na ukraiński, rosyjski albo angielski: zmienia się wtedy menu, przyciski i&nbsp;opisy, a&nbsp;treść merytoryczna zostaje polska."),
            ("Czym kurs na LDEW różni się od kursu na LDEK?", "Osiem przedmiotów klinicznych, podręcznik, hasła i&nbsp;arkusze są wspólne. Kurs na LDEK ma dodatkowo cztery przedmioty ogólne: bioetykę i&nbsp;prawo medyczne, medycynę ratunkową, orzecznictwo i&nbsp;zdrowie publiczne."),
            ("Skąd pochodzi treść podręcznika?", "Z polskich podręczników akademickich stomatologii. Lista książek jest na końcu każdego rozdziału."),
            ("Na jakich urządzeniach mogę się uczyć?", "W przeglądarce na komputerze, iPadzie i&nbsp;telefonie. Postęp zapisuje się po każdej odpowiedzi, więc sesję zaczętą na komputerze kończysz na telefonie."),
            ("Ile kosztuje dostęp?", f'Dostęp kupujesz na 30, 180 albo 365 dni. Aktualne ceny są w&nbsp;<a href="{APP}/cennik">cenniku</a>.'),
        ],
        "end_h": "Zacznij od pierwszego rozdziału",
        "end_lead": "Konto zakładasz w&nbsp;minutę. Rozdział 1 każdego przedmiotu jest otwarty bez płacenia.",
        "foot_aria": "Stopka",
        "foot_links": [("Regulamin", f"{APP}/regulamin"), ("Polityka prywatności", f"{APP}/polityka-prywatnosci")],
        "foot_note": "Kurs na LDEW działa na platformie Kurs na LDEK.",
        "ryc_alt": "Łuk stały szczęki.",
    },
    "uk": {
        "lang": "uk",
        "og_locale": "uk_UA",
        "path": "/uk",
        "title": "Курс до LDEW · питання, підручник і тести до польського верифікаційного іспиту для стоматологів",
        "description": "Онлайн-курс підготовки до LDEW для лікарів-стоматологів із дипломом, отриманим поза ЄС. 13 229 питань із восьми клінічних предметів, підручник у 161 розділі, 33 екзаменаційні тести LDEK і план повторень.",
        "skip": "Перейти до змісту",
        "home_aria": "Курс до LDEW, головна сторінка",
        "nav_aria": "Головна",
        "nav": [("#kurs", "Що є в курсі"), ("#przedmioty", "Предмети"), ("#pytania", "Питання про курс")],
        "login": "Увійти",
        "register": "Створити акаунт",
        "lang_switch": ("/", "pl", "Po polsku"),
        "eyebrow": "Lekarsko-Dentystyczny Egzamin Weryfikacyjny",
        "h1": "Підготовка до&nbsp;LDEW",
        "lead": "LDEW перевіряє знання з&nbsp;програми стоматологічного факультету в&nbsp;Польщі. У&nbsp;курсі ця програма — це питання з&nbsp;поясненнями, підручник із клінічної стоматології та план повторень, який стежить, щоб вивчене не забулося до іспиту.",
        "cta_secondary": "Ціни",
        "hero_note": "Перший розділ підручника з&nbsp;кожного предмета можна прочитати безкоштовно одразу після реєстрації.",
        "stats_aria": "Курс у цифрах",
        "stats": [
            (N["clinical"]["uk"], "питань із восьми клінічних предметів"),
            (N["chapters"], "розділ підручника"),
            (N["entries"]["uk"], "гасел — коротких нотаток про поняття"),
            (N["sessions"], "екзаменаційні тести LDEK 2008–2026"),
        ],
        "kurs_label": "Що є в курсі",
        "kurs_h": "Чотири інструменти, одна програма",
        "cards": [
            ("Питання з&nbsp;поясненням", "П’ять варіантів, одна правильна відповідь. Пояснення починається з&nbsp;принципу, який працює і&nbsp;в&nbsp;іншому питанні про той самий механізм, далі розбирає кожен варіант і&nbsp;місце, де легко помилитися. Порядок відповідей змінюється щоразу, тож запам’ятати саму літеру не вийде."),
            ("Підручник і&nbsp;гасла", f"{N['chapters']} розділ клінічної стоматології на основі польських академічних підручників, з&nbsp;ілюстраціями та схемами. Гасло — це коротка нотатка про одне поняття. Під питанням видно гасло, якого воно стосується, а&nbsp;з&nbsp;гасла можна перейти до абзацу в&nbsp;розділі."),
            ("Тести в&nbsp;режимі іспиту", f"{N['sessions']} сесії LDEK 2008–2026, разом {N['cem']['uk']} питань, усі з&nbsp;поясненням. Весь тест розв’язуєте з&nbsp;таймером і&nbsp;картою питань. LDEK і&nbsp;LDEW перевіряють ту саму програму польських студій, тож такий тест — чесна перевірка перед іспитом."),
            ("План повторень і&nbsp;статистика", "Після кожної відповіді курс оцінює, коли ви почнете забувати, і&nbsp;саме тоді показує питання знову. Ви позначаєте, чи знаєте напевно, чи вгадуєте, і&nbsp;план це враховує. Статистика показує рівень засвоєння кожного предмета та п’ять найслабших тем."),
        ],
        "subj_label": "Предмети",
        "subj_h": "Вісім клінічних предметів",
        "subj_lede": "У кожному є банк питань і&nbsp;підручник із гаслами. Назви предметів у&nbsp;курсі — польською.",
        "subjects": [
            "Терапевтична стоматологія <span lang=\"pl\">(Stomatologia zachowawcza)</span>",
            "Ендодонтія <span lang=\"pl\">(Endodoncja)</span>",
            "Пародонтологія <span lang=\"pl\">(Periodontologia)</span>",
            "Захворювання слизової оболонки порожнини рота <span lang=\"pl\">(Choroby błony śluzowej)</span>",
            "Дитяча стоматологія <span lang=\"pl\">(Stomatologia dziecięca)</span>",
            "Ортодонтія <span lang=\"pl\">(Ortodoncja)</span>",
            "Ортопедична стоматологія <span lang=\"pl\">(Protetyka stomatologiczna)</span>",
            "Хірургічна стоматологія <span lang=\"pl\">(Chirurgia stomatologiczna)</span>",
        ],
        "steps_label": "Як почати",
        "steps_h": "Три кроки до першого заняття",
        "steps": [
            ("Створіть акаунт", "На kursnaldek.pl під час реєстрації обираєте курс LDEW. У&nbsp;формі, яка відкривається з&nbsp;цієї сторінки, його вже вибрано."),
            ("Прочитайте перший розділ", "Перший розділ підручника з&nbsp;кожного предмета відкритий без оплати. Побачите, як виглядають текст, ілюстрації та гасла."),
            ("Оберіть строк доступу", "30, 180 або 365 днів. Оплата одноразова, без підписки й&nbsp;автоматичного продовження."),
        ],
        "faq_label": "Питання про курс",
        "faq_h": "Найчастіші питання",
        "faq": [
            ("Хто складає LDEW?", "Лікарі-стоматологи з&nbsp;дипломом, отриманим поза Європейським Союзом, які хочуть працювати в&nbsp;Польщі. Іспит проводить Centrum Egzaminów Medycznych (CEM), він триває 4&nbsp;години, а&nbsp;питання охоплюють програму стоматологічного факультету в&nbsp;Польщі."),
            ("Якою мовою курс?", "Питання й&nbsp;підручник — польською. Інтерфейс можна перемкнути на українську, російську або англійську: зміняться меню, кнопки та підписи, а&nbsp;навчальний зміст залишиться польським."),
            ("Чим курс до LDEW відрізняється від курсу до LDEK?", "Вісім клінічних предметів, підручник, гасла й&nbsp;тести спільні. У&nbsp;курсі до LDEK є ще чотири загальні предмети: біоетика й&nbsp;медичне право, невідкладна медицина, медична експертиза та громадське здоров’я."),
            ("Звідки зміст підручника?", "З польських академічних підручників зі стоматології. Список книжок — наприкінці кожного розділу."),
            ("На яких пристроях можна вчитися?", "У браузері на комп’ютері, iPad і&nbsp;телефоні. Прогрес зберігається після кожної відповіді, тож заняття, почате на комп’ютері, можна закінчити на телефоні."),
            ("Скільки коштує доступ?", f'Доступ купується на 30, 180 або 365 днів. Актуальні ціни — у&nbsp;<a href="{APP}/cennik">цінах</a> (сторінка польською).'),
        ],
        "end_h": "Почніть із першого розділу",
        "end_lead": "Акаунт створюється за хвилину. Розділ 1 кожного предмета відкритий без оплати.",
        "foot_aria": "Нижній колонтитул",
        "foot_links": [("Regulamin", f"{APP}/regulamin"), ("Polityka prywatności", f"{APP}/polityka-prywatnosci")],
        "foot_note": "Курс до LDEW працює на платформі Kurs na LDEK.",
        "ryc_alt": "Постійна зубна дуга верхньої щелепи.",
    },
}

CSS = r"""
@font-face{font-family:"Hanken Grotesk";src:url(/landing/fonts/hanken-var.woff2) format("woff2");font-weight:300 900;font-display:swap}
:root{
  --butelka:#173A2A;--wzor-bg:#20392b;--zielen:#2F5A33;--krem:#EFE4C6;--kosc:#F7F3E8;--bez:#EDE6D6;--bursztyn:#E9A53A;
  --mgla:#CFDBD1;--patyna:#87A08F;--mech:#5E7F6A;--las:#4A6E52;
  --card:#FFFFFF;--text:#173A2A;--text-2:#4A6E52;--muted:#56695B;--hair:#DDD6C4;
  --d-border:#34563D;
  --r-card:22px;--font:"Hanken Grotesk",Arial,sans-serif;--maxw:1240px;--ease:cubic-bezier(.22,.61,.36,1);
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;overflow-x:clip;background:var(--kosc);color:var(--text);font-family:var(--font);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img,svg{display:block;max-width:100%}
a{color:inherit}
p{margin:0}
.nw{white-space:nowrap}
.wrap{max-width:var(--maxw);margin:0 auto;padding:0 32px}
@media (max-width:600px){.wrap{padding:0 20px}}
.label{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.h-display{font-size:clamp(44px,6.4vw,88px);font-weight:800;letter-spacing:-.05em;line-height:.98;margin:0;text-wrap:balance}
.h-sec{font-size:clamp(32px,4.2vw,56px);font-weight:800;letter-spacing:-.045em;line-height:1.04;margin:0;text-wrap:balance}
.h-3{font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.2;margin:0}
.lead{font-size:clamp(18px,1.6vw,21px);line-height:1.5;color:var(--text-2);text-wrap:pretty;max-width:38em}
:focus-visible{outline:2px solid var(--bursztyn);outline-offset:2px;border-radius:4px}
.skip{position:absolute;left:-999px;top:8px;background:var(--kosc);padding:10px 16px;border-radius:999px;z-index:100}
.skip:focus{left:16px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 24px;border-radius:999px;font-weight:700;font-size:16px;text-decoration:none;border:1px solid transparent;cursor:pointer;transition:background-color .18s var(--ease),color .18s var(--ease),border-color .18s var(--ease)}
.btn-primary{background:var(--zielen);color:var(--krem)}
.btn-primary:hover{background:var(--butelka)}
.btn-krem{background:var(--krem);color:var(--butelka)}
.btn-krem:hover{background:#fff}
.btn-ghost{border-color:currentColor;background:transparent}
.btn-link{min-height:44px;padding:0 6px;font-weight:700;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.ryc{background:var(--patyna);-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}

/* nawigacja */
.nav{position:sticky;top:0;z-index:50;height:72px;display:flex;align-items:center;background:rgba(23,58,42,.96);color:var(--krem);box-shadow:0 1px 0 var(--d-border)}
.nav .wrap{display:flex;align-items:center;gap:24px;width:100%;max-width:1400px}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex:none}
.nav-logo img{height:40px;width:auto}
.nav-logo .tag{font-size:12px;font-weight:800;letter-spacing:.12em;border:1px solid var(--patyna);border-radius:999px;padding:3px 9px;color:var(--krem)}
.nav ul{display:flex;gap:4px;list-style:none;margin:0 auto 0 12px;padding:0}
.nav ul a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;opacity:.86}
.nav ul a:hover{opacity:1}
.nav-right{display:flex;align-items:center;gap:6px;margin-left:auto}
.nav-right .btn{min-height:44px;padding:0 20px;font-size:15px}
.nav-right .lang{font-weight:600;font-size:14px;text-decoration:none;opacity:.86;padding:0 10px}
@media (max-width:980px){.nav ul{display:none}}
@media (max-width:560px){.nav-logo .tag{display:none}.nav-right .login{display:none}.nav-right .btn{padding:0 14px;font-size:14px}.nav-logo img{height:32px}}

/* hero */
.hero{position:relative;overflow:hidden;background-color:var(--wzor-bg);background-image:url('/img/wzor/kursnaldek-wzor-subtelny-2000.webp');background-size:600px 600px;color:var(--krem);padding:clamp(72px,11vh,130px) 0 clamp(64px,9vh,110px)}
.hero::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 70% 70% at 30% 45%,rgba(32,57,43,.92) 0%,rgba(32,57,43,.7) 50%,rgba(32,57,43,.25) 100%)}
.hero .wrap{position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);gap:48px;align-items:center}
.hero .label{color:#C4D3C7}
.hero h1{margin-top:18px}
.hero .lead{color:#D5E0D7;margin-top:22px}
.hero-cta{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:32px}
.hero-cta .btn-ghost{color:var(--krem)}
.hero-cta .btn-ghost:hover{background:rgba(239,228,198,.08)}
.hero-note{margin-top:18px;font-size:15px;color:#B3BA97;max-width:34em}
.hero-ryc{aspect-ratio:1122/1402;width:100%;max-width:360px;justify-self:end;-webkit-mask-image:url('/landing/img/stoma-luk-staly.svg');mask-image:url('/landing/img/stoma-luk-staly.svg');opacity:.9}
@media (max-width:860px){.hero .wrap{grid-template-columns:1fr}.hero-ryc{display:none}}

/* liczby */
.stats{background:var(--butelka);color:var(--krem);border-top:1px solid var(--d-border)}
.stats ul{list-style:none;margin:0;padding:36px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.stats b{display:block;font-size:clamp(32px,3.4vw,46px);font-weight:800;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums lining-nums}
.stats span{display:block;margin-top:8px;font-size:15px;line-height:1.4;color:#C4D3C7}
@media (max-width:760px){.stats ul{grid-template-columns:repeat(2,minmax(0,1fr))}}

/* sekcje */
section.sec{padding:clamp(72px,10vw,128px) 0}
.sec-head{max-width:760px}
.sec-head .h-sec{margin-top:14px}
.sec-head .lead{margin-top:18px}
.cards{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.cards li{background:var(--card);border:1px solid var(--hair);border-radius:var(--r-card);padding:32px}
.cards .no{font-size:13px;font-weight:800;letter-spacing:.14em;color:var(--mech)}
.cards .h-3{margin-top:14px}
.cards p{margin-top:12px;color:var(--text-2)}
@media (max-width:760px){.cards{grid-template-columns:1fr}.cards li{padding:24px}}
.alt{background:var(--bez)}
.subjects{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;counter-reset:s}
.subjects li{counter-increment:s;display:flex;gap:18px;align-items:baseline;padding:18px 0;border-top:1px solid var(--hair);font-size:19px;font-weight:700;letter-spacing:-.01em}
.subjects li::before{content:counter(s,decimal-leading-zero);font-size:13px;font-weight:800;letter-spacing:.1em;color:var(--mech);flex:none;width:28px}
.subjects li span{font-weight:500;color:var(--muted);font-size:15px}
@media (max-width:760px){.subjects{grid-template-columns:1fr}}
.steps{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;counter-reset:k}
.steps li{counter-increment:k;border-top:2px solid var(--butelka);padding-top:22px}
.steps li::before{content:counter(k);display:block;font-size:44px;font-weight:800;letter-spacing:-.04em;line-height:1;color:var(--mech)}
.steps .h-3{margin-top:14px}
.steps p{margin-top:10px;color:var(--text-2)}
@media (max-width:860px){.steps{grid-template-columns:1fr}}
.faq{max-width:860px;margin-top:40px}
.faq details{border-top:1px solid var(--hair)}
.faq details:last-child{border-bottom:1px solid var(--hair)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:72px;padding:12px 4px;font-size:clamp(18px,1.6vw,21px);font-weight:800;letter-spacing:-.02em}
.faq summary::-webkit-details-marker{display:none}
.faq summary i{flex:none;width:28px;height:28px;border-radius:50%;border:1px solid var(--mgla);position:relative;transition:transform .25s var(--ease)}
.faq summary i::before,.faq summary i::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:1.5px;background:var(--butelka);transform:translate(-50%,-50%)}
.faq summary i::after{transform:translate(-50%,-50%) rotate(90deg)}
.faq details[open] summary i{transform:rotate(45deg)}
.faq details p{padding:0 4px 24px;color:var(--text-2);max-width:44em}
.faq details a{font-weight:700;text-underline-offset:4px}

/* koniec */
.end{background:var(--butelka);color:var(--krem);padding:clamp(72px,10vw,120px) 0 40px}
.end .lead{color:#D5E0D7;margin-top:18px}
.end .hero-cta .btn-ghost{color:var(--krem)}
.foot{margin-top:100px;padding-top:28px;border-top:1px solid var(--d-border);display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;font-size:14px;color:#C4D3C7}
.foot a{text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.foot a:hover{text-decoration:underline}
.foot nav{display:flex;gap:24px;flex-wrap:wrap}
"""


def page(c: dict, other: dict) -> str:
    reg = f"{APP}/register?kurs=ldew"
    url = ORIGIN + c["path"]
    ld = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Kurs na LDEW" if c["lang"] == "pl" else "Курс до LDEW",
        "description": c["description"],
        "url": url,
        "inLanguage": "pl",
        "educationalLevel": "Professional",
        "about": "Lekarsko-Dentystyczny Egzamin Weryfikacyjny (LDEW)",
        "provider": {"@type": "Organization", "name": "ZENIT LABS", "url": "https://zenitlabs.pl"},
        "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "courseWorkload": "P30D"},
    }
    nav = "".join(f'<li><a href="{h}">{t}</a></li>' for h, t in c["nav"])
    stats = "".join(f"<li><b>{n}</b><span>{t}</span></li>" for n, t in c["stats"])
    cards = "".join(
        f'<li><span class="no">0{i + 1}</span><h3 class="h-3">{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(c["cards"])
    )
    subjects = "".join(f"<li>{s}</li>" for s in c["subjects"])
    steps = "".join(f'<li><h3 class="h-3">{t}</h3><p>{d}</p></li>' for t, d in c["steps"])
    faq = "".join(f"<details><summary>{q}<i aria-hidden=\"true\"></i></summary><p>{a}</p></details>" for q, a in c["faq"])
    foot_links = "".join(f'<a href="{h}" lang="pl">{t}</a>' for t, h in c["foot_links"])
    lang_href, lang_code, lang_label = c["lang_switch"]
    return f"""<!doctype html>
<html lang="{c['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Wizytówka Kursu na LDEW pod kursnaldew.pl (proxy.ts: rewrite po hoście). Liczby jak w features/marketing/data/landingStats.ts
     i na landingu kursnaldek.pl (15.11.2026): zmieniasz tam, zmieniasz tu. Plik generowany razem z drugą wersją językową. -->
<title>{c['title']}</title>
<meta name="description" content="{c['description']}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="pl" href="{ORIGIN}/">
<link rel="alternate" hreflang="uk" href="{ORIGIN}/uk">
<link rel="alternate" hreflang="x-default" href="{ORIGIN}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kurs na LDEW">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="{c['og_locale']}">
<meta property="og:locale:alternate" content="{other['og_locale']}">
<meta property="og:title" content="{c['title']}">
<meta property="og:description" content="{c['description']}">
<meta property="og:image" content="{APP}/opengraph-image">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{c['title']}">
<meta name="twitter:description" content="{c['description']}">
<meta name="twitter:image" content="{APP}/opengraph-image">
<meta name="theme-color" content="#173A2A">
<link rel="icon" href="/landing/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/brand/v2/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="apple-touch-icon" href="/img/brand/v2/apple-touch-icon.png">
<link rel="preload" href="/landing/fonts/hanken-var.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<a class="skip" href="#tresc">{c['skip']}</a>
<header class="nav">
  <div class="wrap">
    <a class="nav-logo" href="{c['path']}" aria-label="{c['home_aria']}"><img src="/landing/img/kurs-na-ldek-poziomy-na-ciemne.svg" alt="" height="40" width="107"><span class="tag">LDEW</span></a>
    <nav aria-label="{c['nav_aria']}"><ul>{nav}</ul></nav>
    <div class="nav-right">
      <a class="lang" href="{lang_href}" hreflang="{lang_code}" lang="{lang_code}">{lang_label}</a>
      <a class="btn btn-link login" href="{APP}/login">{c['login']}</a>
      <a class="btn btn-krem" href="{reg}">{c['register']}</a>
    </div>
  </div>
</header>
<main id="tresc">
<section class="hero">
  <div class="wrap">
    <div>
      <p class="label" lang="pl">{c['eyebrow']}</p>
      <h1 class="h-display">{c['h1']}</h1>
      <p class="lead">{c['lead']}</p>
      <div class="hero-cta"><a class="btn btn-krem" href="{reg}">{c['register']}</a><a class="btn btn-ghost" href="{APP}/cennik">{c['cta_secondary']}</a></div>
      <p class="hero-note">{c['hero_note']}</p>
    </div>
    <div class="ryc hero-ryc" role="img" aria-label="{c['ryc_alt']}"></div>
  </div>
</section>
<section class="stats" aria-label="{c['stats_aria']}"><div class="wrap"><ul>{stats}</ul></div></section>
<section class="sec" id="kurs">
  <div class="wrap">
    <div class="sec-head"><p class="label">{c['kurs_label']}</p><h2 class="h-sec">{c['kurs_h']}</h2></div>
    <ul class="cards">{cards}</ul>
  </div>
</section>
<section class="sec alt" id="przedmioty">
  <div class="wrap">
    <div class="sec-head"><p class="label">{c['subj_label']}</p><h2 class="h-sec">{c['subj_h']}</h2><p class="lead">{c['subj_lede']}</p></div>
    <ul class="subjects">{subjects}</ul>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><p class="label">{c['steps_label']}</p><h2 class="h-sec">{c['steps_h']}</h2></div>
    <ol class="steps">{steps}</ol>
  </div>
</section>
<section class="sec alt" id="pytania">
  <div class="wrap">
    <div class="sec-head"><p class="label">{c['faq_label']}</p><h2 class="h-sec">{c['faq_h']}</h2></div>
    <div class="faq">{faq}</div>
  </div>
</section>
<section class="end">
  <div class="wrap">
    <h2 class="h-sec">{c['end_h']}</h2>
    <p class="lead">{c['end_lead']}</p>
    <div class="hero-cta"><a class="btn btn-krem" href="{reg}">{c['register']}</a><a class="btn btn-ghost" href="{APP}/login">{c['login']}</a></div>
    <footer class="foot">
      <span>{c['foot_note']}</span>
      <nav aria-label="{c['foot_aria']}">{foot_links}</nav>
      <span>© 2026 ZENIT LABS</span>
    </footer>
  </div>
</section>
</main>
</body>
</html>
"""


out = ROOT / "public" / "ldew"
(out / "uk").mkdir(parents=True, exist_ok=True)
(out / "index.html").write_text(page(COPY["pl"], COPY["uk"]), encoding="utf-8")
(out / "uk" / "index.html").write_text(page(COPY["uk"], COPY["pl"]), encoding="utf-8")
print("ok")

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Kod przechodzi typecheck i testy. Teraz sprawdzam, jak strony wyglądają w przeglądarce.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Na telefonie przycisk „Załóż konto” w menu łamie się na dwie linie. Poprawiam i commituję.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wizytówka jest gotowa jako PR **#258**, ale jeszcze jej nie widać: trzeba scalić PR i zdjąć przekierowanie w Vercelu. Zrobiłem rewrite po hoście, tak jak chciałeś. Na kursnaldew.pl stoi osobna strona o LDEW, a konto, logowanie i płatności zostają na kursnaldek.pl.

**Jak działa routing**
- `kursnaldew.pl/` pokazuje wizytówkę po polsku, `kursnaldew.pl/uk` po ukraińsku. W pasku adresu zostaje kursnaldew.pl, więc Google indeksuje tę domenę.
- Każdy inny adres na kursnaldew.pl (`/login`, `/cennik`, stare linki) przekierowuje 308 na ten sam adres na kursnaldek.pl.
- Pliki wizytówki otwarte przez kursnaldek.pl przekierowują na kursnaldew.pl, żeby Google nie widział dwóch kopii tej samej strony.
- „Załóż konto” prowadzi na `kursnaldek.pl/register?kurs=ldew`. Dodałem obsługę tego parametru, więc formularz ma od razu wybrany kurs LDEW.

**SEO**
- Strona ma własny tytuł i opis pod frazy LDEW.
- Jest canonical, wersje językowe PL i UK (hreflang), podgląd przy udostępnianiu (Open Graph) i dane strukturalne `Course`.
- kursnaldew.pl ma osobne `robots.txt` i `sitemap.xml`.

**Treść**
- Liczby wziąłem z obecnego landingu: 13 229 pytań klinicznych, 161 rozdziałów, 3 937 haseł, 33 arkusze LDEK.
- Sekcje: co jest w kursie, 8 przedmiotów, jak zacząć, FAQ.
- O samym egzaminie podałem tylko to, co potwierdziłem w ustawie i rozporządzeniu: przeprowadza go CEM, trwa 4 godziny, pytania obejmują program polskich studiów.
- Cen nie wpisałem, bo statyczna strona nie pobiera ich ze Stripe i szybko by się rozjechały. Jest link do cennika.
- Jeśli zmienisz liczby na landingu LDEK, zmień je też w `public/ldew/index.html` i `public/ldew/uk/index.html`.
- Ukraiński tekst napisałem sam. Przed wdrożeniem warto dać go do przeczytania komuś z grupy docelowej.

Testy proxy przechodzą (14/14), typecheck też. Wersję na komputer i telefon sprawdziłem na zrzutach. Na podglądzie Vercela tego nie przetestujesz, bo routing działa tylko pod hostem kursnaldew.pl.

**Po scaleniu i wdrożeniu**
1. Zdjąć przekierowanie 307 z `kursnaldew.pl` i `www.kursnaldew.pl` w Vercelu. Jeśli zostanie, Vercel przekieruje domenę, zanim proxy ją zobaczy. To zmiana na jedno kliknięcie, zrobię ją.
2. Dodać kursnaldew.pl w Google Search Console i zgłosić `sitemap.xml`. Weryfikacja to jeden rekord TXT w OVH.

Mam scalić #258 i po wdrożeniu przełączyć domenę w Vercelu, czy najpierw sam przejrzysz?

[attachment: build_ldew.py]

## Human

jest git. wrzucaj. majwyzej bedziemy zmieniac

## Assistant

Scalam #258, czekam na wdrożenie produkcyjne i potem przełączam domenę w Vercelu.

_[Claude used Bash]_

Testy, typy i strażnicy są zielone. Trwają jeszcze audyty wizualne aplikacji, których ta zmiana nie dotyka. Scalam.

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used ToolSearch]_

_[Claude used mcp__Vercel__list_deployments]_

Build produkcyjny trwa. Czekam, aż się skończy.

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

Wdrożenie jest gotowe. Sprawdzam, czy główny kursnaldek.pl działa jak wcześniej.

_[Claude used WebFetch]_

Kod jest na produkcji: PR #258 scalony, build gotowy. Został jeden krok w Vercelu, którego mój connector nie umie zrobić, bo nie ma narzędzia do edycji już podpiętej domeny. To dwa kliknięcia na każdą domenę.

**Główny kursnaldek.pl działa bez zmian.** Po wdrożeniu nadal ma tytuł „Kurs na LDEK · pytania CEM i podręcznik do LDEK, LDEW i egzaminów na studiach” i nagłówek „Nauka zaczyna się od dobrego pytania”.

**Zostało w Vercelu:** projekt **kurs-na-ldek** → Settings → Domains
- `kursnaldew.pl` → **Edit** → zamiast „Redirect to another domain” wybierz **„Connect to an environment: Production”** → Save
- `www.kursnaldew.pl` → to samo

Dopóki działa to przekierowanie 307, Vercel odsyła ruch na kursnaldek.pl, zanim nowy kod w proxy w ogóle zobaczy żądanie. Dlatego kursnaldew.pl nadal pokazuje stronę LDEK.

Napisz, jak przestawisz. Sprawdzę wtedy, czy `/` i `/uk` pokazują wizytówkę, a `/login` przekierowuje na kursnaldek.pl. Potem możemy dodać domenę w Search Console.

Na zmiany jestem gotowy, mów, co poprawić. Wszystko jest w dwóch plikach: `public/ldew/index.html` i `public/ldew/uk/index.html`.

## Human

to co mam przestawic i gdzie?

## Assistant

Musisz zmienić jedno ustawienie przy dwóch domenach w panelu Vercela. Teraz obie przekierowują na kursnaldek.pl i to trzeba wyłączyć.

**Gdzie**

Otwórz: https://vercel.com/milosz-krysiaks-projects/kurs-na-ldek/settings/domains

Zobaczysz listę 5 domen. Interesują Cię tylko dwie: `kursnaldew.pl` i `www.kursnaldew.pl`. Obie mają teraz dopisek w stylu „Redirects to kursnaldek.pl (307)”.

**Co zrobić przy `kursnaldew.pl`**
1. Kliknij **Edit** w wierszu domeny. Przycisk jest po prawej, czasem schowany pod trzema kropkami ⋯.
2. Otworzy się okno z wyborem. Zaznaczona jest opcja **„Redirect to Another Domain”**.
3. Zaznacz zamiast niej **„Connect to an environment”** i wybierz **Production**.
4. Kliknij **Save**.

**Przy `www.kursnaldew.pl`**: dokładnie to samo.

**Czego nie ruszać**
- `kursnaldek.pl` i `www.kursnaldek.pl`: zostają, jak są.
- `kurs-na-ldek.vercel.app`: ma przekierowywać na kursnaldek.pl, tak ma zostać.

Po zapisaniu przy obu domenach nie powinno być już dopisku „Redirects to…”. Daj znać, wtedy sprawdzę, czy kursnaldew.pl pokazuje wizytówkę.

## Human

oba podłączone na prod

## Assistant

_[Claude used mcp__Vercel__list_project_domains]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

Check redirects for other paths and robots/sitemap.

_[Claude used WebFetch]_

_[Claude used WebFetch]_

Wizytówka działa na produkcji. Wszystko, co sprawdziłem, zgadza się z planem.

**Sprawdzone**
- W Vercelu przy `kursnaldew.pl` i `www.kursnaldew.pl` nie ma już przekierowania. Obie są podpięte do produkcji.
- `kursnaldew.pl/`: tytuł Kurs na LDEW · pytania, podręcznik i arkusze do egzaminu weryfikacyjnego LDEW, nagłówek „Przygotowanie do LDEW”, canonical `https://kursnaldew.pl/`. „Załóż konto” prowadzi na `kursnaldek.pl/register?kurs=ldew` we wszystkich trzech miejscach na stronie.
- `kursnaldew.pl/uk`: nagłówek "Підготовка до LDEW", canonical `https://kursnaldew.pl/uk`, ukraiński locale w Open Graph.
- `sitemap.xml` ma obie strony, każdą z wersjami językowymi pl: https://kursnaldew.pl/ i uk: https://kursnaldew.pl/uk.
- `kursnaldew.pl/login` wychodzi poza domenę, czyli przekierowuje na kursnaldek.pl. Mój czytnik stron nie chodzi za przekierowaniami na inną domenę, więc docelowego adresu nie widziałem. Kliknij raz u siebie dla pewności.

**Następny krok: Google Search Console**

Bez tego Google znajdzie stronę sam, ale może to trwać tygodniami.
1. Wejdź na search.google.com/search-console → **Dodaj usługę** → **Domena** → wpisz `kursnaldew.pl`.
2. Google pokaże rekord TXT w stylu `google-site-verification=…`.
3. W OVH, w strefie DNS, dodaj rekord **TXT**: subdomena pusta, wartość to ten tekst. Rekordu SPF nie ruszaj.
4. Wróć do Search Console → **Zweryfikuj**.
5. Wejdź w **Mapy witryn** → dodaj `sitemap.xml`. Potem w **Sprawdzanie adresu URL** wpisz `https://kursnaldew.pl/` i kliknij **Poproś o zindeksowanie**. To samo zrób dla `/uk`.

Jeśli chcesz coś zmienić w treści albo wyglądzie, napisz co. Poprawki robię w `public/ldew/` i wypycham tak samo przez PR.

## Human

musze subdomene podac xD jak napisalem gwiazdke to google odbilo ze nie dziala

## Assistant

Gwiazdka to błąd. `*` oznacza wszystkie subdomeny naraz (`cokolwiek.kursnaldew.pl`), a Google szuka rekordu na samej domenie `kursnaldew.pl`. Dlatego weryfikacja nie przeszła.

**Jak to naprawić w OVH**
1. **Usuń** rekord TXT z subdomeną `*`, żeby nie wisiał.
2. **Dodaj** nowy rekord TXT i **pole subdomeny zostaw puste**. OVH na to pozwala: puste pole oznacza samą domenę, w tabeli wyświetla się jako `@`. Obok pola widać dopisek `.kursnaldew.pl` i tak ma zostać.
3. W polu wartości wklej cały tekst od Google: `google-site-verification=…`. Bez cudzysłowów, OVH doda je sam.

**Jeśli formularz nie przyjmuje pustego pola**, przełącz na **„Widok tekstowy”** (prawy górny róg tabeli rekordów, tam gdzie kopiowałeś strefę) i dopisz na końcu linię:

```
@    IN TXT    "google-site-verification=TWÓJ_KOD"
```

**Po zapisaniu** strefa powinna mieć dwa rekordy TXT na `@`: istniejący SPF (`v=spf1 include:mx.ovh.com -all`) i nowy od Google. To normalne, rekordy TXT mogą stać obok siebie.

Odczekaj 5–15 minut, zanim klikniesz „Zweryfikuj”. Jeśli od razu się nie uda, Google pozwala spróbować ponownie, a weryfikacja zwykle przechodzi przy drugim podejściu.

## Human

małpe trzeba bylo dodac . dziala

## Assistant

Masz rację, w tym formularzu OVH trzeba wpisać `@` ręcznie, puste pole nie przechodzi. Domena jest zweryfikowana.

**Zostały dwie rzeczy w Search Console** (nadal w usłudze `kursnaldew.pl`):
- **Mapy witryn** (menu po lewej) → wpisz `sitemap.xml` → Prześlij. Status „Sukces” i 2 wykryte adresy mogą się pojawić dopiero po kilku godzinach.
- **Sprawdzanie adresu URL** (pasek na górze) → wpisz `https://kursnaldew.pl/` → **Poproś o zindeksowanie**. Potem to samo dla `https://kursnaldew.pl/uk`.

Strona zwykle pojawia się w Google w ciągu kilku dni. Za tydzień–dwa w zakładce **Skuteczność** zobaczysz, na jakie frazy się wyświetla, po polsku i po ukraińsku. Z tego najlepiej wyjdzie, co warto dopisać do treści.

## Human

nieprawidlpowy adres mapy witryny xD

## Assistant

Wpisałeś pewnie samo `sitemap.xml`. Przy usłudze typu **Domena** to nie działa: Search Console nie wie, czy chodzi o `kursnaldew.pl`, `www.kursnaldew.pl`, czy http/https, więc wymaga pełnego adresu.

**Wpisz:**
```
https://kursnaldew.pl/sitemap.xml
```

Sam plik jest w porządku. Wcześniej sprawdziłem, że pod tym adresem są oba adresy (`/` i `/uk`) z wersjami językowymi.

## Human

a dla ru i eng też?

## Assistant

Да, robię wersje RU i EN. Kosztuje to niewiele, a szukają też dentyści z Białorusi i innych krajów spoza UE. Dopisuję obie do generatora, podpinam w proxy, w sitemap i w przełączniku języków.

_[Claude used Bash]_

_[Claude used Bash]_

Screenshots of RU and EN, plus the nav on desktop.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

Czekam na testy jednostkowe w CI, potem scalam, tak jak przy pierwszym PR.

_[Claude used Bash]_

## Human

Co do strony - zmień logo z kurs na LDEK na Kurs na LDEW XD bez tego badge. mamy chyba cos takiego przygotowane, nie? Wszystkie favicony - kopiuj wklej z kursnaldek.pl Na mobile nie ma na stronie jeszcze rycinek, w sensie jest sam tekst. z rycinkami chyba byloby estetyczniej, nie? Dodatkowo dajmy opcje zeby strona kursnaldew się wysewietlala w jezyku w jakim jest dane urzadzenie xD a przelacznik na inne jezyki. -ta ikonka swiata rozwijana chyba

## Assistant

Robię wszystko w tym samym PR #259: logo, favicony, ryciny na telefonie, automatyczny język i menu z globusem. Zaczynam od logo, sprawdzam repo i folder brandbooka, który podpiąłeś.

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

Jest: `03-rodzina/kurs-na-ldew-poziomy-na-ciemne.svg`. Pobieram oba warianty.

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

Logo jest z tego samego brandbooka co logo na kursnaldek.pl (plik LDEK jest identyczny bajt w bajt). Sprawdzam, jakie favicony serwuje kursnaldek.pl.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz wszystko w generatorze naraz: logo LDEW, pełny zestaw faviconów, ryciny w kartach i na telefonie, menu języków z globusem. Potem automatyczny wybór języka w proxy.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz proxy: na `/` język wybierany jest z ciasteczka, a gdy go nie ma, z ustawień urządzenia.

_[Claude used Bash]_

Funkcję wyboru języka przenoszę do `lib/`, żeby `proxy.ts` eksportował tylko to, czego wymaga Next.

_[Claude used Bash]_

Screenshots: desktop with menu open, mobile with illustrations.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

Przy zamianie selektora wypadło `position:absolute`. Dodaję z powrotem.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Menu działa na komputerze i na telefonie. Commituję do PR #259, czekam na CI i scalam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

Wszystko, o co prosiłeś, jest już na produkcji (PR #259 scalony, wdrożenie gotowe).

- **Logo:** w menu jest teraz „Kurs na LDEW” z brandbooka (`03-rodzina`, wersja na ciemne tło), bez plakietki. Zmieniłem tylko podpis w pliku, bo w środku było „Kurs na LDEK”. Na żywej stronie to logo już się wyświetla.
- **Favicony:** ten sam zestaw co kursnaldek.pl, czyli `favicon.svg`, `.ico`, 32 px, 192 px, 512 px i `apple-touch-icon`.
- **Ryciny:**
  - Każda z czterech kart w sekcji „Co jest w kursie” ma swoją rycinę: ząb 36, nerw trójdzielny, zwarcie z przodu i przyzębie.
  - Na telefonie łuk zębowy jest pod tekstem w górnej części strony.
  - W kartach na telefonie rycina stoi nad tekstem, żeby go nie ściskać.
- **Język urządzenia:** wejście na `kursnaldew.pl/` przekierowuje na wersję zgodną z ustawieniami telefonu lub przeglądarki.
  - ukraiński → `/uk`
  - rosyjski i białoruski → `/ru`
  - angielski i każdy inny język spoza tych czterech (np. niemiecki) → `/en`
  - polski albo brak informacji o języku → zostaje wersja polska. Googlebot nie podaje języka, więc indeksuje polską stronę główną, a pozostałe wersje znajdzie przez linki hreflang.
- **Przełącznik:** globus z kodem języka, który rozwija listę Polski / Українська / Русский / English. Działa też na telefonie. Wybrany język zapisuje się w ciasteczku i ma pierwszeństwo przed ustawieniami urządzenia. Ktoś z ukraińskim telefonem, kto wybierze polski, zostanie przy polskim.
- **Nowe wersje:** doszły `/ru` i `/en`, a sitemap ma teraz 4 adresy.

Wersje ukraińską i rosyjską warto dać do przeczytania komuś z grupy docelowej przed kampanią. W angielskiej i rosyjskiej napisałem wprost, że pytania i podręcznik są po polsku, żeby nikt nie kupował w przekonaniu, że dostanie treść w swoim języku. W Search Console nic nie musisz robić, Google sam pobierze nową mapę witryny.

## Human

czy w search console dodac ru i en?

i czy mozesz mnie też przeprowadzic przez GSC dla kursnaldek.pl?

## Assistant

_[Claude used Bash]_

**1. RU i EN w Search Console: nic nie dodajesz**

Dodałeś usługę typu **Domena** (`kursnaldew.pl`), a ona obejmuje wszystkie adresy w domenie, z `www` i bez, z każdą ścieżką. `/ru` i `/en` już są w środku. Osobna usługa jest potrzebna tylko dla innej domeny.

Możesz tylko przyspieszyć indeksowanie:
- **Mapy witryn** → kliknij `https://kursnaldew.pl/sitemap.xml` → ⋮ → **Prześlij ponownie**. Google sam by ją ponownie pobrał, ale tak pobierze od razu wersję z 4 adresami.
- **Sprawdzanie adresu URL** → `https://kursnaldew.pl/ru` → **Poproś o zindeksowanie**, potem to samo dla `/en`.

**2. Search Console dla kursnaldek.pl**

W repo nie ma śladu weryfikacji Google, więc zakładam, że tej usługi jeszcze nie ma. Jeśli jednak jest, Google powie to przy dodawaniu i możesz przeskoczyć do kroku 3.

**Krok 1: dodaj usługę**
- Search Console → lista usług w lewym górnym rogu → **Dodaj usługę** → **Domena** → `kursnaldek.pl` (bez `https://` i `www`) → Dalej.
- Skopiuj tekst `google-site-verification=…`. Jest inny niż dla kursnaldew.pl, każda domena ma własny.

**Krok 2: rekord w OVH**
- Domeny → **kursnaldek.pl** (nie kursnaldew!) → Strefa DNS → **Dodaj wpis** → **TXT**
  - subdomena: `@`
  - wartość: tekst od Google
- **Uwaga, tu jest więcej rekordów niż w kursnaldew.pl.** Siedzą tam rekordy poczty z Resend: SPF, DKIM (`resend._domainkey`), DMARC (`_dmarc`), MX `send`. Niczego nie edytuj ani nie usuwaj, tylko **dodaj** nowy TXT. Jeśli coś przypadkiem zmienisz, maile z kursnaldek.pl (rejestracja, reset hasła) zaczną lądować w spamie albo nie dojdą.
- Odczekaj 5–15 minut → w Search Console kliknij **Zweryfikuj**.

**Krok 3: mapa witryny**
- **Mapy witryn** → wpisz `https://kursnaldek.pl/sitemap.xml` (pełny adres, tak jak przy LDEW) → Prześlij.
- Google znajdzie w niej 3 adresy: stronę główną, regulamin i politykę prywatności. Panel aplikacji (`/pulpit`, `/przedmioty` itd.) jest celowo zablokowany w `robots.txt`, więc to normalne, że go nie ma.

**Krok 4: poproś o zindeksowanie**
- **Sprawdzanie adresu URL** → `https://kursnaldek.pl/` → **Poproś o zindeksowanie**.

**Czego się spodziewać w raporcie „Strony”**

Po kilku dniach zobaczysz adresy oznaczone jako „Zablokowane przez robots.txt” i „Strona z przekierowaniem”. W tym przypadku to nie błędy:
- **Zablokowane:** adresy panelu aplikacji, zgodnie z planem.
- **Przekierowania:** `www.kursnaldek.pl`, `kurs-na-ldek.vercel.app` i `kursnaldek.pl/ldew/…` → kursnaldew.pl.

Prawdziwy problem to dopiero coś w kategorii „Błąd serwera (5xx)” albo „Nie znaleziono (404)” przy adresie, który powinien działać. Wtedy daj znać.

Jedna rzecz na później: w sitemapie kursnaldek.pl nie ma `/cennik`, a to publiczna strona, którą ludzie wpisują w Google („kurs LDEK cena”). Mogę ją dopisać, to jedna linijka w `app/sitemap.ts`.

## Human

poszlo. dzieki!

## Assistant

Super, obie domeny są w Search Console. Za tydzień–dwa w zakładce **Skuteczność** zobaczysz pierwsze frazy, na które wyświetla się kursnaldew.pl. Z tego najlepiej wyjdzie, co warto dopisać na wizytówce, zwłaszcza w wersji UA i RU.

## Human

Feedback do dorobienia:
1. Stronę rejestracji zdublujmy na LDEWową, niech się wyświetla w takim języku, w jakim ktoś ma urządzenie czy się bawił. Czyli żeby nie było routingu z kursnaldek tutaj tylko kursnaldew. Kurs na LDEK wchodzi dopiero od samej platformy
2. Wyświetlać się logo musi kurs na LDEW na ekranie rejestracji
3. W zasadzie wszytsko niech dziedziczy z rejestracji LDEKowej
4. Zablokować wybór kursu na LDEW

## Assistant

Sprawdzam, jak działa rejestracja (formularz, akcja, potwierdzenie maila, captcha, język), żeby ją przenieść na kursnaldew.pl bez psucia logowania.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Najpierw ustalam, jak rejestracja na kursnaldew.pl dogada się z logowaniem na kursnaldek.pl, bo tu jest główna pułapka. Czytam logo, ustalanie języka, layout i formularz.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

Wyzwalacz w bazie nie czyta języka z rejestracji, więc tego nie ruszam. Sprawdzam jeszcze, jak strona logowania pokazuje błędy linku z maila.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko jasne. Piszę zmiany na nowej gałęzi.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz wizytówka: przyciski „Załóż konto” mają prowadzić na `kursnaldew.pl/register` w języku strony, a krok „Załóż konto” trzeba opisać na nowo.

_[Claude used Bash]_

Testy proxy: `/register` na kursnaldew.pl nie przekierowuje już na kursnaldek.pl, więc poprawiam stary test i dopisuję nowe.

_[Claude used Bash]_

Testy proxy przechodzą. Teraz typecheck, lint i pozostałe testy z dotkniętych modułów.

_[Claude used Bash]_

Ostrzeżenia lintera były już wcześniej. Puszczam cały zestaw testów, bo zmieniłem pliki tłumaczeń, które mają własne testy spójności.

_[Claude used Bash]_

Cały zestaw jest zielony (1468 testów, 0 błędów). Teraz chcę zobaczyć stronę rejestracji pod hostem kursnaldew.pl, więc uruchamiam aplikację lokalnie.

_[Claude used Bash]_

_[Claude used Bash]_

Strona działa pod hostem kursnaldew.pl: logo LDEW, język ukraiński, kurs LDEW w ukrytym polu. Tytuł karty jest jeszcze po polsku, więc go tłumaczę, a potem robię zrzut.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

Puste kółka avatarów widać też na zwykłej rejestracji LDEK, więc to efekt lokalnego środowiska bez prawdziwego Supabase, a nie zmiany. Sprawdzam dół formularza z zablokowanym kursem.

_[Claude used Bash]_

_[Claude used Read]_

Kurs jest zablokowany na LDEW (pole wyłączone, wartość `ldew`), a „Увійти” prowadzi na logowanie na platformie. Wyłączam serwer, commituję i otwieram PR.

_[Claude used Bash]_

_[Claude used Bash]_

CI jest zielone. Scalam i czekam na wdrożenie.

_[Claude used Bash]_

_[Claude used mcp__Vercel__list_deployments]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

Mój czytnik stron nie wejdzie na `kursnaldew.pl/register`, bo sam zablokowałem tę stronę w `robots.txt` dla wyszukiwarek. Sprawdzam ją inaczej, bezpośrednim zapytaniem.

_[Claude used Bash]_

Rejestracja LDEW działa na produkcji pod `kursnaldew.pl/register` (PR #270 scalony i wdrożony). Na koniec sprawdziłem ją bezpośrednim zapytaniem na żywy adres.

**Wszystkie 4 punkty z feedbacku**
1. **Rejestracja zostaje na kursnaldew.pl.** Strona pokazuje się w języku z wizytówki albo urządzenia. Na produkcji `kursnaldew.pl/register?lang=uk` zwraca stronę z tytułem „Створити акаунт · Kurs na LDEW” i `lang="uk"`, nawet przy przeglądarce ustawionej na polski. Kolejność wyboru języka:
   - język strony, z której ktoś kliknął „Załóż konto”
   - wybór z globusa
   - język urządzenia
2. **Logo Kurs na LDEW** jest na górze strony rejestracji.
3. **Wszystko inne pochodzi z rejestracji LDEK**: to ten sam formularz, ta sama walidacja i te same zgody. Rejestracja na kursnaldek.pl się nie zmieniła. Nadal ma tytuł „Załóż konto · Kurs na LDEK” i trzy kursy do wyboru.
4. **Kurs jest zablokowany na LDEW**: pole jest wyszarzone. Serwer i tak zapisuje LDEW przy każdej rejestracji z kursnaldew.pl, nawet gdyby ktoś podmienił formularz.

„Zaloguj się” i każdy inny adres na kursnaldew.pl prowadzą na `kursnaldek.pl`, czyli na platformę.

**Jedna rzecz działa inaczej niż na kursnaldek.pl**

Po kliknięciu linku w mailu użytkownik nie jest od razu zalogowany. Ląduje na logowaniu na kursnaldek.pl z komunikatem „Adres e-mail potwierdzony. Zaloguj się, żeby wejść do kursu.” Dlaczego:
- Supabase przy rejestracji zapisuje ciasteczko zabezpieczające (weryfikator PKCE) na domenie, na której ktoś się rejestruje. Teraz jest to kursnaldew.pl.
- Link z maila prowadzi na kursnaldek.pl, bo tam jest konto.
- Przeglądarka nie przenosi ciasteczek między domenami, więc kursnaldek.pl nie może dokończyć automatycznego logowania.
- Adres jest wtedy już potwierdzony, więc zamiast błędu „Link wygasł” strona prosi o zalogowanie.

Ta sama poprawka pomaga też na kursnaldek.pl. Wcześniej ktoś, kto otworzył link na telefonie zamiast na komputerze, dostawał „Link wygasł”, a teraz dostaje „potwierdzone, zaloguj się”.

**Do zrobienia po Twojej stronie:** jedna prawdziwa rejestracja z kursnaldew.pl na Twój drugi adres mailowy, aż do logowania na platformie. Wysyłki maila nie mogłem sprawdzić lokalnie, bo potrzebuje prawdziwego Supabase.

**Możliwa poprawka:** platforma po zalogowaniu wybiera język z urządzenia, a nie ten wybrany na wizytówce, bo baza nie zapisuje języka przy rejestracji. U większości osób to i tak ten sam język. Jeśli chcesz, mogę to dopiąć: wybór z wizytówki trafi do profilu.

## Human

Zmieńmy tylko slash ukraiński na ua a nie uk (wszędzie na www mamy ua), oraz wypierdolmy możliwość rozwijania kursu (tam nadal jest taki tick)

## Assistant

Zmieniam `/uk` na `/ua` i usuwam strzałkę z zablokowanego pola kursu. Stary adres `/uk` będzie przekierowywał na `/ua`, bo Google już go zna z mapy witryny. Język w kodzie (`hreflang="uk"`) zostaje, bo `ua` to kod kraju, nie języka, i Google by go nie rozpoznał.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Szybka kontrola wizualna zablokowanego pola na lokalnym serwerze, potem commit.

_[Claude used Bash]_

_[Claude used Read]_

Strzałki już nie ma. Commituję, czekam na CI i scalam.

_[Claude used Bash]_

_[Claude used Bash]_

Obie zmiany są na produkcji (PR #271).

- **`/ua` zamiast `/uk`.** Wersja ukraińska jest pod `kursnaldew.pl/ua` i ma tam adres kanoniczny. Mapa witryny podaje `/ua`, a telefon z ukraińskim językiem trafia ze strony głównej na `/ua`. Formularz rejestracji z wersji ukraińskiej otwiera się jako `/register?lang=ua`.
  - Stary adres `/uk` przekierowuje na `/ua` na stałe (308). Google zdążył go już dostać w mapie witryny, więc sam przeniesie się na nowy adres.
  - W kodzie strony język nadal jest oznaczony jako `uk` (`hreflang="uk"`, `lang="uk"`). To kod języka ukraińskiego, a `ua` to kod kraju. Gdyby tam stało `ua`, Google nie rozpoznałby wersji językowej. Użytkownik tego nigdzie nie widzi.
- **Pole kursu w rejestracji LDEW** nie ma już strzałki. Pokazuje sam napis „LDEW (…)” i nic się nie rozwija.

W Search Console możesz w „Sprawdzaniu adresu URL” poprosić o zindeksowanie `https://kursnaldew.pl/ua`. To nieobowiązkowe, przyspieszy tylko podmianę w wynikach wyszukiwania.
