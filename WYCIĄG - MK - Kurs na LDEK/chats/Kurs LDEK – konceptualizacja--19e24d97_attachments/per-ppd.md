---
id: per-ppd
nazwa: "Głębokość sondowania PD"
aliasy: [PD, PPD, Pocket Probing Depth, Probing Depth, głębokość pomiarowa, głębokość kieszonki, głębokość sondowania, głębokość kieszonek]
przedmiot: ldew-periodontologia
temat: PER-05
typ: pomiar
B: true
strony: "56, 62–64"
poza_podrecznikiem: false
powiazane:
  - { id: per-cal, relacja: para, opis: "ten sam punkt końcowy, inny punkt startu" }
  - { id: per-recesja, relacja: zob, opis: "recesja = CAL − PD" }
  - { id: per-szczelina-dziaslowa, relacja: roznicuj, opis: "do 3 mm przy dnie na CEJ" }
  - { id: per-kieszonka-rzekoma, relacja: roznicuj, opis: "ponad 3 mm bez utraty przyczepu" }
  - { id: per-kieszonka-przyzebna, relacja: roznicuj, opis: "ponad 3 mm z utratą przyczepu" }
  - { id: per-sila-sondowania, relacja: czesc, opis: "siła 0,25 N" }
  - { id: per-miejsca-pomiarowe, relacja: czesc, opis: "6 punktów każdego zęba" }
  - { id: per-cpitn-psr, relacja: zob, opis: "kody 3 i 4 to przedziały głębokości" }
pytania: [per-05-009, per-05-026, per-05-034, cem-d13s2-118, per-05-012]
karty: [per-05-k009]
status: szkic
wersja: "0.1"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> PD to odległość **od brzegu dziąsła do dna kieszonki**. Do 3 mm przyzębie jest zdrowe, powyżej 5 mm pacjent powinien trafić do periodontologa.

## Jak się mierzy (s. 56)

- Sonda idzie w miarę możliwości wzdłuż długiej osi zęba.
- Siła nacisku: **0,25 N**.
- Pomiar w **6 punktach** każdego zęba.
- Odczytuje się odległość od dna kieszonki do brzegu dziąsła.

## Progi, które warto mieć w głowie

| PD | Co oznacza | Skąd |
|---|---|---|
| do 3 mm | zdrowe przyzębie | s. 56 |
| > 3 mm | kieszonka: dziąsłowa albo przyzębna, zależnie od położenia dna względem CEJ | s. 57 |
| > 4 mm przy stwierdzonej utracie przyczepu | zapalenie przyzębia, dalej ustala się stadium i stopień | algorytm 2, s. 64 |
| > 5 mm | możliwa poważna choroba przyzębia, leczenie u specjalisty | s. 56 |

## Od czego zależy dokładność odczytu

- Od średnicy sondy, jej angulacji i siły nacisku (s. 56).
- Od stanu tkanek: w zapalnie zmienionym dziąśle sonda penetruje głębiej.
- Liczba miejsc pomiarowych (4 albo 6) decyduje o tym, ile odczytów powstanie. Na błąd pojedynczego odczytu nie wpływa.
- Sondowanie ręczne jest konieczne klinicznie, ale mało powtarzalne. W badaniach naukowych używa się sond elektronicznych (s. 58).

> [!LANCUCH] Dlaczego sam PD nie wystarcza
> PD startuje od brzegu dziąsła, a brzeg dziąsła się przesuwa. Obrzęk lub rozrost → brzeg idzie dokoronowo → PD rośnie, choć przyczep jest nietknięty (kieszonka rzekoma). Recesja → brzeg idzie dowierzchołkowo → PD jest mała, choć przyczepu ubyło dużo. Dlatego obok PD zawsze potrzebny jest **CAL**, liczony od stałego punktu, czyli od CEJ.

> [!ANALOGIA] Wodowskaz
> PD to głębokość wody mierzona od lustra. Lustro raz się podnosi, raz opada. CAL to odczyt od kreski wymalowanej na filarze mostu: kreska (CEJ) stoi w miejscu, więc widać, ile naprawdę ubyło dna.

> [!PULAPKA] Co łatwo pomylić
> - **Ponad 3 mm to jeszcze nie zapalenie przyzębia.** Taka głębokość występuje też w zapaleniu dziąseł. Rozstrzyga położenie dna względem CEJ i utrata przyczepu.
> - **PD a CAL.** Oba pomiary kończą się na dnie kieszonki. PD zaczyna się od brzegu dziąsła, CAL od CEJ.
> - **6 mm przy trzonowcach.** To wskazanie do leczenia u periodontologa, a nie do samego instruktażu higieny z kontrolą za pół roku.
> - **Liczba punktów a precyzja.** Więcej punktów to więcej danych, nie dokładniejszy pojedynczy odczyt.

> [!SPRAWDZ]
> 1. PD przy zębie 36 wynosi 4 mm, dno leży na poziomie CEJ. Co to za struktura?
> 2. PD 7 mm, CAL 9 mm. Gdzie leży brzeg dziąsła?
> 3. Które z czterech: kalibracja sondy, kąt wprowadzenia, stan zapalny tkanek, liczba miejsc pomiarowych, nie wpływa na błąd pojedynczego pomiaru?

> [!ODPOWIEDZ]
> 1. Kieszonka dziąsłowa (rzekoma): ponad 3 mm przy dnie na CEJ.
> 2. 2 mm dowierzchołkowo od CEJ. To recesja 2 mm.
> 3. Liczba miejsc pomiarowych.

## Źródła

- Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 56–58, 62–64.

## Uwagi redakcyjne (nie do publikacji)

- Sposób pomiaru i progi 3, 4 i 5 mm: z tekstu rozdziału 5, sprawdzone z nim.
- Podręcznik pisze o PD jako o „największej wartości od dna kieszonki do brzegu dziąsła, mierzonej w 6 punktach". Uprościłem to do definicji pojedynczego pomiaru.
- Punkt „stan tkanek zmienia penetrację sondy" pochodzi z wyjaśnienia pytania per-05-026, nie z rozdziału 5. Do potwierdzenia przez recenzenta.
- Książka używa skrótów PPD i PD wymiennie. Nazwą hasła jest PD, bo tak piszą pytania egzaminacyjne.
