#!/usr/bin/env python3
"""Ręczne poprawki polszczyzny — każda para napisana i sprawdzona osobno."""
import sys

FIXES = {
"pilot/zac01-batch01.txt": [
 ("należą do czynników wprost wymienionych jako wpływające na przebieg leczenia stomatologicznego",
  "należą do czynników wpływających na przebieg leczenia stomatologicznego"),
 ("**Numer telefonu** lekarza nie jest stosowany jako obowiązkowy element tych danych.",
  "**Numer telefonu** lekarza nie należy do obowiązkowych elementów tych danych."),
],
"pilot/zac02-batch01.txt": [
 ("Zaawansowana ciąża należy wprost do **przeciwwskazań** wymienionych dla metody pracy przy leżącym pacjencie",
  "Zaawansowana ciąża należy do **przeciwwskazań** do pracy przy leżącym pacjencie"),
 ("a nie użycie ssaka, który opisuje się jako odrębną, mniejszą niedogodność tej metody.",
  "a nie użycie ssaka, które stanowi odrębną, znacznie mniejszą niedogodność tej metody."),
 ("a wśród jej zainteresowań wymienia się wprost zdrowie, bezpieczeństwo i higienę pracy zespołu.",
  "a wśród jej zainteresowań mieszczą się zdrowie, bezpieczeństwo i higiena pracy zespołu."),
 ("Zakres obowiązków asystentki obejmuje wprost **przygotowanie gabinetu do pracy**",
  "Zakres obowiązków asystentki obejmuje **przygotowanie gabinetu do pracy**"),
 ("Znane są wprost, że wiertarka turbinowa osiąga obroty",
  "Wiertarka turbinowa osiąga obroty"),
 ("Znane są wprost, że pacjent w **pozycji leżącej** jest podparty",
  "Pacjent w **pozycji leżącej** jest podparty"),
 ("Znane są też, że w niektórych unitach ssaki są zbyt hałaśliwe",
  "Prawdą jest też, że w niektórych unitach ssaki bywają zbyt hałaśliwe"),
],
"pilot/zac03-batch01.txt": [
 ("to natomiast realne nazwy systemów opisywane, ale należące do **systemu bezpośredniego**",
  "to natomiast realne nazwy systemów, ale należących do **systemu bezpośredniego**"),
 ("są wprost wymienione jako oczekiwane od współczesnej kamery.",
  "należą do cech oczekiwanych od współczesnej kamery."),
 ("**Diagnodent** jest wprost wymieniony jako przykład urządzenia do diagnostyki próchnicy",
  "**Diagnodent** jest przykładem urządzenia do diagnostyki próchnicy"),
 ("Materiał wprost zastrzega też, że proste urządzenia tego typu nie mają możliwości przechowywania danych ani typowego interfejsu komputera",
  "Trzeba przy tym pamiętać, że proste urządzenia tego typu nie mają możliwości przechowywania danych ani typowego interfejsu komputera"),
 ("znane są wprost przeciwną informację, że zdjęcia są w takich sytuacjach niezwykle przydatne.",
  "jest wprost przeciwnie: zdjęcia bywają w takich sytuacjach niezwykle przydatne."),
 ("Oceń poprawność stwierdzeń dotyczących korzyści radiografii cyfrowej opisywanych:",
  "Oceń poprawność stwierdzeń dotyczących korzyści radiografii cyfrowej:"),
 ("Radiografia cyfrowa oferuje wprost opisywane korzyści:",
  "Radiografia cyfrowa oferuje następujące korzyści:"),
 ("co wprost przeczy warunkowi z winietki.",
  "co przeczy warunkowi z winietki."),
],
"pilot/zac04-batch01-final.txt": [
 ("ale niewykazujący opisywanego wyraźnego działania przeciwbakteryjnego charakterystycznego dla eugenolu",
  "ale niewykazujący wyraźnego działania przeciwbakteryjnego charakterystycznego dla eugenolu"),
 ("jego zastosowanie obejmuje wprost **pośrednie przykrycie miazgi**",
  "jego zastosowanie obejmuje **pośrednie przykrycie miazgi**"),
 ("Nie wiąże się kwasowości wyłącznie z proporcją proszku do płynu ani nie twierdzi, że cement nigdy nie osiąga pH obojętnego.",
  "Kwasowości nie wiąże się wyłącznie z proporcją proszku do płynu; nieprawdą jest też, że cement nigdy nie osiąga pH obojętnego."),
 ("Opisuje się jego pH jako obojętne, a nie silnie kwaśne, a cement nie wykazuje adhezji do szkliwa i zębiny — wprost przeciwnie, wymienia się brak takiej adhezji jako jego cechę.",
  "Jego pH jest obojętne, a nie silnie kwaśne. Cement nie wykazuje też adhezji do szkliwa i zębiny — brak takiej adhezji jest jedną z jego charakterystycznych cech."),
 ("a znane są obie wartości liczbowe, więc twierdzenie o ich nieokreśloności jest fałszywe.",
  "a obie wartości liczbowe są dobrze udokumentowane, więc twierdzenie o ich nieokreśloności jest fałszywe."),
 ("są natomiast wprost wymienione jako **zalety** tych cementów, a nie wady.",
  "zalicza się natomiast do **zalet** tych cementów, a nie do wad."),
 ("a kondensowane glass-jonomery z tej podgrupy mają wprost opisany **krótki**, a nie dłuższy, czas pracy",
  "a kondensowane glass-jonomery z tej podgrupy mają **krótki**, a nie dłuższy, czas pracy"),
 ("Który rok wskazuje się jako moment wprowadzenia wzmocnionego cementu glass-jonomerowego (cermetu)?",
  "W którym roku wprowadzono wzmocniony cement glass-jonomerowy (cermet)?"),
 ("Nie ustalono nazwisk twórców MTA ani Biodentine, jedynie opisuje same materiały i ich właściwości.",
  "Twórcy MTA i preparatu Biodentine nie są natomiast wiązani z żadnym konkretnym nazwiskiem tak jak Herman z wodorotlenkiem wapnia."),
 ("Stosuje się go też wśród środków stosowanych w leczeniu resorpcji wewnętrznej i zewnętrznej, w apeksyfikacji oraz do odkażania zainfekowanych kanałów korzeniowych",
  "Stosuje się go również w leczeniu resorpcji wewnętrznej i zewnętrznej, w apeksyfikacji oraz do odkażania zainfekowanych kanałów korzeniowych"),
 ("Biodentine wprost **może** być stosowany jako podkład pod wypełnienie ostateczne",
  "Biodentine **może** być stosowany jako podkład pod wypełnienie ostateczne"),
],
"pilot/zac04-batch02-final.txt": [
 ("Pozostałe cztery stwierdzenia są prawdziwe i wprost potwierdzone — dotyczą realnych wartości liczbowych",
  "Pozostałe cztery stwierdzenia są prawdziwe — dotyczą realnych wartości liczbowych"),
 ("Który z poniższych jest wprost wymienioną zaletą, a nie wadą, wypełnień amalgamatowych?",
  "Który z poniższych jest zaletą, a nie wadą, wypełnień amalgamatowych?"),
 ("są wprost wymienione wśród **wad** tego materiału.",
  "zalicza się do **wad** tego materiału."),
 ("nie wytrzymałości na ściskanie, a znane są obie wartości liczbowe, więc twierdzenie o ich nieokreśloności jest fałszywe.",
  "nie wytrzymałości na ściskanie. Obie wartości liczbowe są dobrze udokumentowane, więc twierdzenie o ich nieokreśloności jest fałszywe."),
 ("Wypolerowanie amalgamatu wprost **usuwa** efekt matowienia",
  "Wypolerowanie amalgamatu **usuwa** efekt matowienia"),
 ("Wszystkie pięć stwierdzeń jest prawdziwych i wprost potwierdzonych:",
  "Wszystkie pięć stwierdzeń jest prawdziwych:"),
 ("jest jednym z sześciu realnych preparatów amalgamatu wysokomiedziowego opisywanych, z podanym producentem (Kerr) i zawartością miedzi (13%).",
  "to realny preparat amalgamatu wysokomiedziowego firmy Kerr, o zawartości miedzi 13% i cząstkach sferycznych."),
 ("niż amalgamat o cząstkach nieregularnych lub mieszanych — materiał wprost to potwierdza dwukrotnie:",
  "niż amalgamat o cząstkach nieregularnych lub mieszanych. Zależność ta jest dobrze ugruntowana:"),
 ("a nie twierdzi się, że kształt cząstek jest nieistotny, ani że ma znaczenie wyłącznie w amalgamatach niskomiedziowych",
  "nieprawdą jest też, że kształt cząstek jest nieistotny albo że ma znaczenie wyłącznie w amalgamatach niskomiedziowych"),
 ("ograniczenie do siedmiu wypełnień i powolna eliminacja rtęci prowadząca do akumulacji — są wprost potwierdzone.",
  "ograniczenie do siedmiu wypełnień i powolna eliminacja rtęci prowadząca do akumulacji — są prawdziwe."),
],
}

miss = 0
for path, pairs in FIXES.items():
    txt = open(path, encoding="utf-8").read()
    applied = 0
    for old, new in pairs:
        if old not in txt:
            print(f"  !! NIE ZNALEZIONO w {path}: {old[:70]}")
            miss += 1
            continue
        txt = txt.replace(old, new)
        applied += 1
    open(path, "w", encoding="utf-8").write(txt)
    print(f"{path}: {applied}/{len(pairs)} poprawek")
print("nieznalezione:", miss)
