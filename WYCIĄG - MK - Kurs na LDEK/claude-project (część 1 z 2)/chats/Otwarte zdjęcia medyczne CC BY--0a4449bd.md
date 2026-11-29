# Otwarte zdjęcia medyczne CC BY

## Human

Przekop internet, zrób analizę rynku i sprawdź, czy jest jakaś strona, gdzie mamy przypadki medyczne do użycia w podręczniku, w sensie zdjęcia na licencji tej otwartej czyli chyba cc by 4.0

## Assistant

Sprawdzam licencje kluczowych źródeł. Najważniejsze kryterium: kursnaldek.pl jest komercyjny, więc źródła NC (non-commercial) odpadają.

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

Dobra wiadomość: **jest tego sporo**, ale nie w formie gotowego „atlasu stomatologicznego na CC BY”. Taki atlas trzeba złożyć samemu, głównie z czasopism open access. Popularne serwisy edukacyjne w większości odpadają przez klauzulę **NC**, bo kursnaldek.pl jest komercyjny.

## Złota zasada licencji (jak dla 5-latka)

- **CC BY / CC BY-SA / CC0** → bierzesz do płatnego produktu, podpisujesz autora. SA oznacza dodatkowo, że Twoja przeróbka musi mieć tę samą licencję. Przy atlasie bywa to upierdliwe, ale jest legalne.
- **Cokolwiek z NC** → do płatnej platformy **nie wolno**. Creative Commons definiuje NC jako użycie "not primarily intended for or directed towards commercial advantage or monetary compensation", a płatny kurs to dokładnie „commercial advantage”.
- **ND** → nie wolno przerabiać: bez kadrowania, strzałek i polskich podpisów na obrazie. Do atlasu się nie nada.

## 🟢 Źródła, które się nadają (CC BY)

**1. Cureus. Najlepsze źródło, licencja jest jednolita**
Cureus applies the Creative Commons Attribution (CC-BY) license to all articles we publish, czyli dotyczy to każdego artykułu, bez wyjątków. Mają mnóstwo case reportów stomatologicznych i szczękowo-twarzowych. Jest też bonus: Arrows should be used to identify points of interest, więc ryciny są już opisane strzałkami.

**2. Case Reports in Dentistry (Wiley, dawniej Hindawi)**
Czasopismo publikuje case reports and case series in all areas of dentistry, including periodontal diseases, dental implants, oral pathology, as well as oral and maxillofacial surgery. ⚠️ Pułapka: Wiley dopuszcza tam kilka licencji: CC BY-NC-ND CC BY-NC CC BY. Każdy artykuł trzeba więc sprawdzić osobno.

**3. Clinical Case Reports (Wiley)**
Przykładowa rycina ma licencję creativecommons.org/licenses/by/4.0/ License, which permits use, distribution and reproduction in any medium. Czasopismo jest ogólnomedyczne, ale stomatologii jest tam dużo.

**4. Inne czasopisma dentystyczne na CC BY 4.0** (znalazłem przykłady):
- The Open Dentistry Journal: Creative Commons Attribution 4.0 International Public License (CC-BY 4.0)
- Journal of Clinical Pediatric Dentistry, przydatny do pedodoncji: open access article under the CC BY 4.0 license
- Frontiers in Dentistry (Teheran): Creative Commons Attribution 4.0 License
- Bez sprawdzania w tej sesji: BMC Oral Health, Journal of Medical Case Reports (BMC) i Dentistry Journal (MDPI) mają standardowo CC BY. Przed użyciem i tak sprawdź licencję konkretnego artykułu.

**5. PubMed Central z filtrem licencji. To jest prawdziwa „wyszukiwarka”**
PubMed ma filtry pod konkretne licencje CC, np. "pmc cc by license"[filter], a do tego jest filtr na domenę publiczną (`"pmc cc0 license"[Filter]`). Wpisujesz np. `ameloblastoma case report AND "pmc cc by license"[filter]` i dostajesz wyłącznie artykuły, których ryciny możesz legalnie wziąć.

**6. Open-i (NLM). Wyszukiwarka samych obrazów**
Baza daje dostęp do over 3.7 million images from about 1.2 million PubMed Central® articles. Wyniki filter by license type (e.g., attribution, attribution noncommercial, etc.), więc szukasz od razu po obrazku, a nie po artykule. Uwaga: NLM cannot grant permissions to use images. Copyright remains with the authors or the journal. Licencję i tak weryfikujesz u źródła.

**7. Wikimedia Commons i Openverse**
Licencje są mieszane (CC BY, CC BY-SA, PD), a jakość nierówna. Przydają się do zdjęć anatomicznych i instrumentarium, słabiej do klinicznych przypadków.

**8. Datasety RTG na Mendeley Data (pantomogramy)**
Jest kilka świeżych zbiorów, np. PanoraDent: 1,295 de-identified adult dental panoramic radiographs z adnotacjami zmian okołowierzchołkowych, zatrzymanych ósemek, korzeni itd. Są też MOPG-7 i Panoramic Dental Xray Dataset. ⚠️ Z wyników wyszukiwania nie widać licencji poszczególnych zbiorów, więc każdy trzeba sprawdzić w sekcji „Licence”. Część jest na CC BY 4.0, ale nie wszystkie. Uważaj zwłaszcza na zbiory z dopiskiem „for research purposes”. Jeden z nich w ogóle nie jest publiczny: The complete dataset is not publicly accessible because of institutional and ethical restrictions.

## 🔴 Źródła, które odpadają (NC/ND)

- **Radiopaedia** to najbardziej kusząca pułapka. Licencja to modified Creative Commons Attribution-Non-commercial-Share Alike 3.0 Unported License, a warunek brzmi wprost: your use must be non-commercial. Furtka istnieje: If you would like to obtain permission to use content from Radiopaedia.org outside of this license it is certainly possible. Pytają wtedy autora konkretnego przypadku.
- **DermNet, EyeRounds, NIGMS, HEAL** mają głównie NC i/lub ND.
- **MedPix** ma niejasną licencję. Projekt NC Commons wrzuca go do worka „non-commercial” razem z Radiopaedią.

## Pułapki, na które trzeba uważać

- **Licencja artykułu ≠ licencja każdej ryciny.** Jeśli w podpisie jest „reprinted with permission from…”, ta rycina CC BY nie jest objęta.
- **Uznanie autorstwa przy każdym zdjęciu**: autor, tytuł, DOI, licencja z linkiem i informacja, czy coś zmieniłeś (np. „przycięto, dodano polskie opisy”). Najlepiej trzymać to w bazie jako osobne pola, a nie wklejać ręcznie.
- **Zgoda pacjenta** jest po stronie czasopisma, które ją zebrało. Ty tylko nie usuwasz anonimizacji i nie łączysz zdjęć z danymi identyfikującymi.

## Wniosek rynkowy

Nikt nie zrobił polskiego, uporządkowanego atlasu przypadków stomatologicznych na wolnej licencji z opisami pod LDEK. Jest Radiopaedia (NC) i rozproszony PMC. Twoja przewaga to **agregacja + polskie opisy + powiązanie z pytaniami**.

Mogę następnie napisać harvester: skrypt, który przez API Europe PMC/PMC Open Access ściąga z artykułów CC BY / CC0 ryciny razem z podpisami, DOI i polami do atrybucji, pogrupowane pod działy atlasu (chirurgia, perio, endo, pedo…). Robić?

Sources:
- [Radiopaedia – licencja](https://images.radiopaedia.org/licence)
- [Radiopaedia – using our images](https://radiopaedia.org/blog/using-our-images-is-even-easier?lang=us)
- [Cureus – Copyright and Licensing](https://cureus.com/author_guide/policies-and-procedures/copyright-and-licensing)
- [Cureus – Figure requirements](https://cureus.com/media_guide/figures/figure-requirements)
- [Case Reports in Dentistry – MPDL](https://oapublishing.mpdl.mpg.de/journals/Record/Wiley-CRID)
- [JMLA – filtry licencji w PubMed](https://jmla.pitt.edu/ojs/jmla/article/view/2210/2728)
- [UAMS – Open Access Medical Images (Open-i)](https://libguides.uams.edu/open-access-medical-images)
- [Regis College – Open-i filtr licencji](https://libguides.regiscollege.edu/copyright-permissions/resources)
- [NC Commons](https://backiee.wasmer.app/https_nccommons_org/wiki/Main_Page)
- [PanoraDent – Mendeley Data](https://data.mendeley.com/datasets/2w8ppb94s4)
- [Open Dentistry Journal – przykład CC BY 4.0](https://opendentistryjournal.com/VOLUME/19/ELOCATOR/e18742106390289/PDF)
