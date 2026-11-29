---
id: per-pcr
nazwa: "Wskaźnik płytki PCR wg O'Leary'ego"
aliasy: [PCR, Plaque Control Record, wskaźnik O'Leary'ego, PI-PCR, wskaźnik kontroli płytki]
przedmiot: ldew-periodontologia
temat: PER-05
typ: wskaznik
B: false
strony: "56"
poza_podrecznikiem: false
powiazane:
  - { id: per-api, relacja: roznicuj, opis: "API liczy tylko powierzchnie styczne i ma niższy próg" }
  - { id: per-pi, relacja: zob, opis: "uproszczony PI wymieniony obok PCR" }
  - { id: per-pli, relacja: roznicuj, opis: "PlI stopniuje grubość płytki, PCR tylko ją odnotowuje" }
  - { id: per-wybarwianie, relacja: zob, opis: "wybarwienie ułatwia odczyt" }
pytania: [per-05-005]
karty: [per-05-k008]
status: szkic
wersja: "0.1"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> PCR to **odsetek wszystkich badanych powierzchni zębów, na których jest biofilm**. Poniżej 30% higiena jest dobra, poniżej 20% bardzo dobra.

## Jak się bada (s. 56)

- Sondę periodontologiczną wprowadza się do kieszonki i przesuwa w kontakcie z powierzchnią zęba.
- Dla każdej powierzchni odnotowuje się tylko, czy biofilm jest, czy go nie ma.
- PCR = powierzchnie z biofilmem / wszystkie powierzchnie badane × 100%.
- Autorzy: O'Leary i wsp. (1972).

## Jak czytać wynik

| PCR | Higiena |
|---|---|
| < 20% | bardzo dobra |
| < 30% | dobra |
| ≥ 30% | wymaga poprawy |

> [!ANALOGIA] Lista obecności
> PCR nie pyta, ile płytki leży na zębie. Sprawdza obecność: jest albo nie ma, powierzchnia po powierzchni. Wynik to frekwencja biofilmu w całej jamie ustnej.

> [!PULAPKA] Co łatwo pomylić
> - **PCR a API.** PCR obejmuje wszystkie badane powierzchnie, **API** tylko interproksymalne. Progi też są inne: PCR dobre poniżej 30%, API prawidłowe do 15%.
> - **Kierunek.** Im niższy odsetek, tym lepiej. To wskaźnik płytki, nie czystości.
> - **Nazwa.** W podręczniku wskaźnik występuje jako „PI-PCR". Nie jest to PlI Silnessa i Löego, który stopniuje grubość płytki w skali 0–3.

> [!POZA] Poza podręcznikiem
> W oryginalnym opisie O'Leary'ego ocenia się 4 powierzchnie każdego zęba (mezjalną, dystalną, przedsionkową i językową) po wybarwieniu płytki.

> [!SPRAWDZ]
> 1. Pacjent ma 28 zębów, oceniasz 4 powierzchnie każdego. Biofilm jest na 28 powierzchniach. Ile wynosi PCR i jak ocenisz higienę?
> 2. Ten sam pacjent ma API 45%. Czy to się kłóci z wynikiem PCR?

> [!ODPOWIEDZ]
> 1. 28/112 = 25%. Higiena dobra, ale nie bardzo dobra (próg 20%).
> 2. Nie. API ocenia tylko przestrzenie międzyzębowe i ma własny, niższy próg. Płytka może zalegać głównie tam.

## Źródła

- Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 56.
- O'Leary T.J., Drake R.B., Naylor J.E. The plaque control record. J Periodontol 1972;43(1):38.

## Uwagi redakcyjne (nie do publikacji)

- Definicja, sposób badania, wzór i progi 30% oraz 20%: z tekstu rozdziału 5, sprawdzone z nim.
- Wiersz „≥ 30% wymaga poprawy" to mój wniosek z progów; podręcznik nie nazywa tej kategorii.
- Blok „Poza podręcznikiem" podaję z pamięci, do sprawdzenia w pracy źródłowej. O'Leary jako cel terapii wskazywał wynik rzędu 10%; nie wstawiłem tego do treści, żeby nie mnożyć progów bez weryfikacji.
