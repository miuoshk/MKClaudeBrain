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
