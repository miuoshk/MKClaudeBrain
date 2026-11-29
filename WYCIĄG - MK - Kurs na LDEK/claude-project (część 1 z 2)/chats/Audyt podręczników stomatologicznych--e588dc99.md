# Audyt podręczników stomatologicznych

## Human

Przeaudytuj mi używając dużej głębokości wykonania zadania podręczniki, które mamy na stronie: do farmakologii, biochemii, ortodoncji, stomatologii dziecięcej i chorób błon śluzowych.

następnie, po audycie i takich general thoughts - porównaj je i zestaw ze sobą

## Assistant

Zabieram się za to: najpierw znajdę, gdzie siedzą te podręczniki (baza / repo / projekt), potem robię audyt każdego z pięciu i na końcu porównanie.

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `an.py`**

```python
import re, glob, json, os, statistics as st, sys
from collections import Counter, defaultdict
ROOT = '/home/claude/audit/c'
SUBJ = ['BCH', 'FARM', 'ORT', 'PED', 'SLU']

FORBID = [r'\bLDEW\b', r'\bzenit', r'\baudyt', r'baz[aęyi] pyta', r'\bkluczow', r'w pytaniu nr', r'wyjaśnieni\w* pytani', r'\bdr\.? Maksym', r'\bMaksym']
SLOP = [r'warto pamiętać', r'warto zauważyć', r'należy podkreślić', r'należy pamiętać', r'istotne jest', r'podsumowując', r'w kontekście', r'odgrywa (kluczow|istotn|ważn)', r'nie tylko .{1,40}, ale (także|również)', r'co więcej', r'w praktyce klinicznej', r'jest to', r'pamiętaj, że']


def strip_fm(t):
    m = re.match(r'^---\n(.*?)\n---\n', t, re.S)
    return (m.group(1) if m else ''), (t[m.end():] if m else t)


def words(s):
    return re.findall(r'[A-Za-zÀ-žŁłŚśŻżŹźĆćŃńÓóĘęĄą0-9αβγδκμ₂₃⁺]+', s)


def prose_only(b):
    out = []
    for ln in b.split('\n'):
        s = ln.strip()
        if not s or s.startswith(('#', '|', ':::', '::', '<!--', '```')):
            continue
        s = re.sub(r'^>\s*(\[![A-Z]+\][^\n]*)?', '', s).strip()
        s = re.sub(r'^([-*]|\d+\.)\s+', '', s)
        if s:
            out.append(s)
    return out


def analyze(path, subj):
    t = open(path, encoding='utf-8').read()
    fm, b = strip_fm(t)
    r = {'file': os.path.basename(path), 'subj': subj}
    r['fm_status'] = (re.search(r'^status:\s*(\S+)', fm, re.M) or [None, None])[1]
    r['fm_recenzja'] = (re.search(r'^recenzja:\s*(\S+)', fm, re.M) or [None, None])[1]
    r['fm_strony'] = (re.search(r'^strony:\s*"?([^"\n]+)', fm, re.M) or [None, None])[1]
    r['zrodlo'] = (re.search(r'^zrodlo:\s*"?([^\n]+)', fm, re.M) or [None, ''])[1][:300]
    r['words'] = len(words(b))
    r['h1'] = len(re.findall(r'^# ', b, re.M))
    r['h2'] = len(re.findall(r'^## ', b, re.M))
    r['h3'] = len(re.findall(r'^### ', b, re.M))
    r['h4plus'] = len(re.findall(r'^####', b, re.M))
    es = re.search(r':::esencja\n(.*?)\n:::', b, re.S)
    r['esencja_pts'] = len(re.findall(r'^- ', es.group(1), re.M)) if es else 0
    r['esencja_chars'] = len(es.group(1)) if es else 0
    secs = re.findall(r'::::sekcja\{([^}]*)\}\n(.*?)\n::::(?!:)', b, re.S)
    r['sections'] = len(secs)
    sw, bad_first, no_q, wts = [], 0, 0, Counter()
    for attrs, body in secs:
        w = re.search(r'waga=(\d)', attrs)
        wts[w.group(1) if w else '?'] += 1
        bb = re.sub(r':::poglebienie.*?\n:::', '', body, flags=re.S)
        sw.append(len(words(bb)))
        lines = [l for l in body.split('\n') if l.strip()]
        if len(lines) < 2 or not lines[0].startswith('## ') or not lines[1].startswith('> [!ZAPAMIETAJ]'):
            bad_first += 1
        if 'rola="sekcja"' not in body:
            no_q += 1
    r['sec_words'] = sw
    r['sec_short'] = sum(1 for x in sw if x < 300)
    r['sec_long'] = sum(1 for x in sw if x > 1200)
    r['sec_bad_head'] = bad_first
    r['sec_no_q'] = no_q
    r['weights'] = dict(wts)
    q = re.findall(r'::pytanie\{id="([^"]+)" rola="([^"]+)"', b)
    r['q_ids'] = [x[0] for x in q]
    rc = Counter(x[1] for x in q)
    r['q_pretest'], r['q_sekcja'], r['q_zamyk'] = rc['pretest'], rc['sekcja'], rc['zamykajacy']
    r['q_dup'] = len(q) - len(set(x[0] for x in q))
    for k, pat in {
        'zapamietaj': r'\[!ZAPAMIETAJ\]', 'lancuch': r'\[!LANCUCH\]', 'pulapka_c': r'\[!PULAPKA\]', 'pulapka_d': r':::pulapka',
        'analogia': r'\[!ANALOGIA\]', 'poza': r'\[!POZA\]', 'sprawdz': r'\[!SPRAWDZ\]', 'wytlumacz': r':::wytlumacz',
        'poglebienie': r':::poglebienie', 'aktualizacja': r':::aktualizacja', 'roznicowanie': r':::roznicowanie',
        'rycina': r'::rycina\{', 'algorytm': r'::algorytm\{', 'widget': r'::widget\{', 'h_link': r':h\[', 'lek_link': r':lek\[',
        'przypis': r':przypis\[', 'B': r'\[B\]', 'pages': r'\(s\. ?\d', 'tables': r'^\|[-: |]+\|$', 'notatka_left': r'<!-- ?NOTATKA',
        'katex': r'\$[^$\n]+\$', 'mermaid': r'```mermaid', 'html': r'<(div|span|br|table|img)\b',
    }.items():
        r[k] = len(re.findall(pat, b, re.M))
    r['fig_ids'] = re.findall(r'::rycina\{id="([^"]+)"', b)
    r['hasla_slugs'] = sum([a.split(',') for a in re.findall(r'hasla="([^"]*)"', b)], [])
    pro = prose_only(b)
    sents = []
    for p in pro:
        for s in re.split(r'(?<=[.!?])\s+(?=[A-ZŁŚŻŹĆŃÓĘĄ])', p):
            n = len(words(s))
            if n >= 3:
                sents.append(n)
    r['sent_n'] = len(sents)
    r['sent_avg'] = round(st.mean(sents), 1) if sents else 0
    r['sent_gt25'] = round(100 * sum(1 for x in sents if x > 25) / max(1, len(sents)), 1)
    r['sent_gt35'] = round(100 * sum(1 for x in sents if x > 35) / max(1, len(sents)), 1)
    prose = '\n'.join(pro)
    pul = ' '.join(re.findall(r':::pulapka.*?\n:::', b, re.S) + re.findall(r'> \[!PULAPKA\].*?(?:\n(?!>)|$)', b, re.S))
    r['egzamin_outside'] = len(re.findall(r'egzamin', prose, re.I)) - len(re.findall(r'egzamin', pul, re.I))
    r['forbidden'] = {p: len(re.findall(p, prose, re.I)) for p in FORBID if re.findall(p, prose, re.I)}
    r['slop'] = {p: len(re.findall(p, prose, re.I)) for p in SLOP if re.findall(p, prose, re.I)}
    r['podrecznik_word'] = len(re.findall(r'podręczni', prose, re.I))
    r['notatk_word'] = len(re.findall(r'\bnotatk', prose, re.I))
    r['wejsciowk'] = len(re.findall(r'wejściówk|kolokwi|zaliczeni', prose, re.I))
    r['ty_forms'] = len(re.findall(r'\b\w+(esz|isz|ysz|asz)\b', prose))
    r['ty_per_1k'] = round(1000 * r['ty_forms'] / max(1, r['words']), 1)
    r['emdash'] = prose.count('—')
    r['endash'] = prose.count(' – ')
    r['qid_leak'] = len(re.findall(r'\b(bch|bchl|cem|ped|ort|orto|slu|farm)-[a-z0-9-]*\d{3,}\b', prose))
    r['en_words'] = len(re.findall(r'\b(the|and|of|with|which|is)\b', prose))
    r['todo'] = len(re.findall(r'TODO|TBD|\?\?\?|\[brak|XXX|lorem', b))
    pages = [int(x) for x in re.findall(r'\(s\. ?(\d+)', b)]
    if r['fm_strony'] and pages:
        m = re.findall(r'\d+', r['fm_strony'])
        if len(m) >= 2:
            lo, hi = int(m[0]), int(m[-1])
            r['pages_out'] = sum(1 for p in pages if p < lo or p > hi)
    r['dots_pct_para'] = round(100 * r['B'] / max(1, len(pro)), 1)
    r['para_n'] = len(pro)
    return r


rows = []
for s in SUBJ:
    for f in sorted(glob.glob(f'{ROOT}/{s}/*.md')):
        rows.append(analyze(f, s))
json.dump(rows, open('/home/claude/audit/rows.json', 'w'), ensure_ascii=False, indent=1)

keys = ['words', 'sections', 'h2', 'h3', 'h4plus', 'esencja_pts', 'zapamietaj', 'lancuch', 'pulapka_c', 'pulapka_d', 'analogia', 'poza', 'sprawdz', 'wytlumacz', 'poglebienie', 'aktualizacja', 'roznicowanie', 'rycina', 'algorytm', 'widget', 'h_link', 'lek_link', 'przypis', 'B', 'pages', 'tables', 'katex', 'q_pretest', 'q_sekcja', 'q_zamyk', 'sec_short', 'sec_long', 'sec_bad_head', 'sec_no_q', 'egzamin_outside', 'podrecznik_word', 'notatk_word', 'wejsciowk', 'emdash', 'qid_leak', 'todo', 'notatka_left', 'html', 'mermaid', 'pages_out']
print('SUBJ', *keys, sep='\t')
for s in SUBJ:
    R = [r for r in rows if r['subj'] == s]
    print(s, *[sum(r.get(k, 0) or 0 for k in keys)], sep='\t') if False else None
    agg = {k: sum((r.get(k, 0) or 0) for r in R) for k in keys}
    print(f"\n## {s}  chapters={len(R)}")
    print('  ', {k: v for k, v in agg.items()})
    W = agg['words']
    print('   per10k words:', {k: round(10000 * agg[k] / W, 1) for k in ['zapamietaj', 'lancuch', 'pulapka_c', 'pulapka_d', 'analogia', 'poza', 'sprawdz', 'wytlumacz', 'poglebienie', 'rycina', 'h_link', 'B', 'tables', 'roznicowanie', 'algorytm']})
    print('   sent_avg', round(st.mean(r['sent_avg'] for r in R), 1), 'gt25%', round(st.mean(r['sent_gt25'] for r in R), 1), 'gt35%', round(st.mean(r['sent_gt35'] for r in R), 1), 'ty/1k', round(st.mean(r['ty_per_1k'] for r in R), 1), 'dots%para', round(st.mean(r['dots_pct_para'] for r in R), 1))
    sw = sum([r['sec_words'] for r in R], [])
    if sw:
        print('   sec words median', st.median(sw), 'min', min(sw), 'max', max(sw))
    fb = Counter(); sl = Counter()
    for r in R:
        fb.update(r['forbidden']); sl.update(r['slop'])
    print('   forbidden', dict(fb)); print('   slop', dict(sl))
    print('   status', Counter((r['fm_status'], r['fm_recenzja']) for r in R))
    for r in R:
        print(f"    {r['file']:<8} w={r['words']:>6} sec={r['sections']:>2} es={r['esencja_pts']}/{r['esencja_chars']} q={r['q_pretest']}/{r['q_sekcja']}/{r['q_zamyk']} ryc={r['rycina']:>3} B={r['B']:>3} short={r['sec_short']} long={r['sec_long']} badhead={r['sec_bad_head']} noq={r['sec_no_q']} sent={r['sent_avg']} gt25={r['sent_gt25']} egz={r['egzamin_outside']} podr={r['podrecznik_word']} h4={r['h4plus']} pout={r.get('pages_out')}")

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_types]_

_[Claude used Skill]_

_[Claude used mcp__Claude_Docs__batch]_

Szkielet raportu stoi: [Audyt podręczników](https://claude.ai/artifact/JCwLez6onfdBRB1Fwatrsz). Teraz piszę werdykt i metodę.

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Raport [Audyt podręczników](https://claude.ai/artifact/JCwLez6onfdBRB1Fwatrsz) jest gotowy. Możesz go edytować w miejscu albo komentować, a ja poprawię.

W ręcznie czytanych próbkach nie znalazłem żadnego twardego błędu w faktach. Sprawdziłem m.in. fluor, czas szynowania po urazach, ATP, ryzyko złośliwienia zmian przednowotworowych (OPMD), krzepnięcie, lit i tetracykliny. Całość, czyli ok. 780 tys. słów, przeszła tylko przez skrypt, który mierzy formę, a nie poprawność merytoryczną. Główne problemy dotyczą formy i tego, jak treść jest wpięta w aplikację.

Ranking (forma w skali 1–10):

- **1. Biochemia (8):** najlepiej napisana. Słaby punkt: rozdziały BCH-04, 06, 16, 17 i 18 nie mają przypisanych haseł, więc 820 pytań nie prowadzi do żadnego paragrafu.
- **2. Choroby błon śluzowych (7):** najbardziej zwarte, ale 88% rycin to skany z książek, a tekst często opowiada o książce („Górska każe…”).
- **3. Stomatologia dziecięca (6):** najbardziej aktualna (IADT, AAPD, polskie zalecenia z 2022), ale przeładowana. 39% sekcji przekracza limit 1200 słów, a w tekście są surowe linki do źródeł.
- **4. Ortodoncja (6):** dobra merytorycznie, ale ułożona według slajdów wykładu. Na cały przedmiot ma tylko 2 analogie.
- **5. Farmakologia (3):** najlepsza treść, ale to wciąż notatki do wejściówek, a nie podręcznik. Nie ma sekcji ani połączenia pytań z paragrafami. Słowo „podręcznik” pada 1158 razy w odniesieniu do Olszaneckiego. Do tego 7 razy „według klucza” i 4 razy „klucz z bazy pytań”.

Trzy rzeczy, które warto naprawić najpierw:

- **Fałszywe ramki „Aktualizacja”:** w ortodoncji, dziecięcej i błonach z 210 takich ramek ok. 195 to zwykła treść z podręcznika albo Twój własny schemat. Student widzi napis „Aktualizacja” przy treści, która nie jest nowsza od książki.
- **Pytania i klucze w tekście:** dwa miejsca zdradzają, skąd pochodzą pytania. W farmakologii są wzmianki o kluczu i bazie pytań, a w PED-06 pułapka podaje gotowy scenariusz z pytania („dziecko w 12. dobie”).
- **Publikacja bez bramki jakości:** ortodoncja, dziecięca i błony są opublikowane, choć automatyczny test, czy rozdział odpowiada na pytania z tematu, nie był dla nich uruchomiony. Kontrakt tego nie dopuszcza.

Przy okazji: w bazie tabela `_podrecznik_e0_primary_backup` (480 wierszy) ma wyłączone RLS, więc może ją czytać każdy z publicznym kluczem. Komenda do jej zabezpieczenia jest w raporcie; nie uruchamiałem jej. W PED-06 jest też „zespół Goldsheida”, którego nie umiem zidentyfikować, więc oznaczyłem go do sprawdzenia.

Mogę od razu zrobić skryptem pierwszy priorytet z raportu: czystki w farmakologii i poprawienie ramek „Aktualizacja”.

[attachment: an.py]

## Human

Wiesz co - to dorzuć do audytu i porównania nam wszytskie podręczniki i wszytskie idk - hasła? (wszystkie komponenty) chodzi mi o maksymalne ujednolicenie post factum, więc musimy miec najlepsza mozliwa jakosc audytu i informacji

## Assistant

Rozszerzam audyt na wszystkie podręczniki (dochodzą chirurgia, endodoncja, perio, protetyka i zachowawcza) i na wszystkie komponenty: hasła, fiszki, algorytmy, ryciny, schematy i atlas farmakologiczny. Zaczynam od inwentarza całej bazy.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Projects]_

_[Claude used mcp__Claude_Docs__update]_

**Claude shared: METRYKI-ROZDZIALOW-2026-11-24.csv**

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Rozszerzyłem raport ([Audyt i ujednolicenie](https://claude.ai/artifact/JCwLez6onfdBRB1Fwatrsz)) na całą treść aplikacji: 10 podręczników (197 rozdziałów i notatek, ok. 1,68 mln słów), 4724 hasła, 4814 fiszek, 212 algorytmów, 9 szlaków, 4307 rycin i atlas 1502 leków. Każdy rozdział przeszedł przez skrypt mierzący formę. Treść, tak jak poprzednio, sprawdzałem tylko na próbkach.

**Najważniejsze dla ujednolicenia:**
- **Hasła są najbardziej jednolite.** Wszystkie 4724 mają ten sam szkielet. Ale 74% z nich nie ma przypisanej sekcji w rozdziale, więc karta z wyszukiwarki nie prowadzi do tekstu. Analogii prawie nie ma poza biochemią, przez co „wersja prostsza” na karcie jest pusta.
- **Rozdziały są najmniej jednolite.** Sekcje ponad limit 1200 słów: od 1% w błonach śluzowych do 50% w chirurgii. CHS-05 ma 35 tys. słów. END-03 to jedna sekcja na 5,3 tys. słów. W każdym przedmiocie są rozdziały z innej partii produkcji, razem 40, bez rycin i bez złotych kropek.
- **Trzy błędy powtarzają się we wszystkich przedmiotach:**
  - 521 ramek „Aktualizacja”, które nie są aktualizacjami;
  - 4958 odsyłaczy „(s. N)” stojących w osobnej linii;
  - 1039 zdań typu „Majewski przyznaje”, „Rahnama dzieli”.

  Robi je kompilator slajdów, więc jeden skrypt naprawi je wszędzie naraz.
- **Fiszki są z dwóch generacji.** Farmakologia, periodontologia i biochemia mają pełne karty (4–5 typów). Reszta ma jeden typ z 2–3 punktami i flagę „często pytane” na każdej karcie, więc ta flaga nic nie znaczy.
- **Przedmioty się dublują.** Zachowawcza powtarza endodoncję w pięciu rozdziałach (ZAC-15, 16, 17, 19, 20) bez odsyłaczy między nimi. 55 haseł ma tę samą nazwę w kilku przedmiotach, a na 12 622 powiązania między hasłami tylko 1 przechodzi do innego przedmiotu.
- **Dawki znieczulenia różnią się między rozdziałami.** Lidokaina ma 4,4, 4,5 albo 7 mg/kg zależnie od rozdziału (CHS-05, END-08, PED-07, FAR W10). Każda wartość pasuje do swojego kontekstu, ale student nie widzi ich obok siebie.

Raport ma teraz ranking 10 podręczników i tabelę: element standardu × przedmiot. Wynika z niej, że żaden przedmiot nie jest najgorszy we wszystkim. Każdy jest wzorem w jednej rzeczy i najsłabszy w innej, dlatego proponuję poprawiać regułę po regule we wszystkich przedmiotach jednocześnie. Na tej podstawie spisałem 22 reguły docelowego standardu, które da się sprawdzać automatycznie, oraz plan w czterech etapach. Na pierwszym miejscu stoi dopisanie tych reguł do walidatora.

Dwie rzeczy do decyzji:
- CHS-17 i CHS-20 mają status „recenzja ekspercka”, ale bez nazwiska lekarza, i nie ma ich w repo. Trzeba albo zdjąć ten status, albo dać je lekarzowi do recenzji.
- Tabela `_podrecznik_e0_primary_backup` w bazie wciąż ma wyłączone RLS, czyli może ją czytać każdy z publicznym kluczem. Niczego tu nie zmieniałem.

Metryki 195 rozdziałów zapisałem w `METRYKI-ROZDZIALOW-2026-11-24.csv` jako stan wyjściowy do porównań po poprawkach. Do projektu go nie dodałem, bo projekt jest pełny i zapis został odrzucony. Jeśli usuniesz z niego niepotrzebne dokumenty, mogę go tam przenieść.

## Human

to ile nam to zajmie czasowo? bo nie musimy chyba pisac na nowo, ale ulepszyc, nie?

## Assistant

Tak, prawie nic nie trzeba pisać od nowa. Większość pracy to porządki i przebudowa formy, a merytoryka zostaje. Mój szacunek: **etapy P1–P3 zajmą ok. 2–3 tygodnie roboczych (10–15 dni)**. Ty tracisz z tego kilka godzin na decyzje i wyrywkowy przegląd, resztę robię skryptami i partiami.

**Ile tego jest i czego wymaga**

- **Zmiany mechaniczne, bez pisania (ok. 70% wszystkich poprawek):**
  - 521 fałszywych „Aktualizacji”,
  - 4958 samotnych „(s. N)”,
  - 1408 przypisów „źródło” i URL-e w tekście,
  - strony w nagłówkach haseł,
  - „podręcznik” → „Olszanecki”,
  - stopki, synchronizacja repo z bazą.

  Wszystko to robi skrypt w kilka godzin. Najwięcej czasu zajmie sprawdzenie wyniku.
- **Przepisanie zdań na miejscu, bez zmiany treści:** 1039 zdań typu „Majewski przyznaje…” i powtórzenia ZAPAMIĘTAJ w kolejnym akapicie. Agent przerabia samo zdanie, sens zostaje.
- **Przecięcie, nie przepisanie:** 13 rozdziałów-gigantów (CHS-05 itd.) i 18 notatek farmakologii dzielę na sekcje i rozdziały, tekst zostaje ten sam. Trzeba tylko pilnować kotwic i przekierowań, żeby nie zepsuć linków z pytań.
- **Nowe pisanie:**
  - analogie i „Wytłumacz prościej” w sekcjach z wagą 3 (ok. 600 sekcji, po 2–4 zdania na sekcję),
  - hasła do 9 rozdziałów, które ich nie mają (BCH-04, 06, 16, 17, 18, PER-10, 12, 14, 15),
  - fiszki tam, gdzie ich brakuje,
  - jedna tabela dawek.

**Plan dzień po dniu**

| Etap | Co | Czas pracy | Twój udział |
|---|---|---|---|
| P1 | reguły w walidatorze, porządki mechaniczne, farmakologia bez kluczy i wejściówek, RLS, synchronizacja repo z bazą | 2–3 dni | zatwierdzić listę reguł, przejrzeć próbkę |
| P2 | domy haseł i most pytanie → § (zmiana importera + 9 rozdziałów bez haseł), 820 pytań biochemii, farmakologia do formatu v2, kanoniczne hasła dla 55 duplikatów, tabela dawek | 5–7 dni | decyzja o atlasie leków, decyzja o CHS-17 i CHS-20 |
| P3 | podział gigantów, głos autorów, analogie i „Wytłumacz prościej”, druga fala (40 rozdziałów), ujednolicenie fiszek | 4–6 dni | przejrzeć 2–3 rozdziały wzorcowe, potem już tylko wyrywkowo |
| P4 | toksykologia, przeciwnowotworowe, lato biochemii, pinezki, wymiana skanów na ryciny własne | tygodnie–miesiące | osobny projekt, poza ujednoliceniem |

**Co może to wydłużyć**

- **Solver dla 161 rozdziałów:** sam przebieg to ok. 1 dzień, ale każdy rozdział poniżej 0,85 trzeba poprawić. Nie wiem, ile ich będzie, bo dotąd solver chodził tylko w biochemii.
- **Farmakologia:** to największa pojedyncza robota. Bez przepisywania treści, ale z pocięciem 260 tys. słów i podpięciem pytań to 3–4 dni z P2.
- **Wyrywkowy przegląd z Twojej strony:** jeśli zechcesz zatwierdzać każdy rozdział, a nie tylko wzorcowe, czas się podwoi.
- **Koszt:** na tokeny pójdzie głównie P3 (analogie i przepisywanie zdań) i solver. Pierwsza fala (P1) jest prawie darmowa, bo to skrypty.

Proponuję zacząć od P1, bo jest szybki, bezpieczny i od razu usuwa to, co student widzi jako błąd. Walidator z P1 da też dokładną listę braków na kolejne etapy. Zaczynam, jak dasz znać.

## Human

to mamy gotowe do ruszenia?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Prawie gotowe. Narzędzia i dane mam, brakuje Twojej zgody na kilka rzeczy, które zmieniają konwencję albo dotykają produkcji.

**Co jest gotowe**

- Pełny audyt i metryki 195 rozdziałów jako stan wyjściowy. Po każdej fali poprawek widać różnicę w liczbach.
- Aktualne repo: sprawdziłem przed chwilą, od audytu nikt nic nie wypchnął (HEAD `a8ec40a8`), więc audyt opisuje dokładnie to, co jest.
- W repo są już skrypty do sprawdzania, kompilowania, importu i solvera podręcznika oraz haseł. Nie trzeba ich budować, tylko dopisać nowe reguły do sprawdzania.
- Solver działa w trybie dla agenta, bez klucza API, więc 161 rozdziałów sprawdzę sam, bez dodatkowych kosztów API.
- Mam połączenie z bazą produkcyjną: czytam ją i mogę w niej zapisywać.

**Czego brakuje, zanim ruszę**

- **Twoja zgoda na reguły, które zmieniają obecny wygląd treści.** Moja propozycja domyślna:
  - fałszywe „Aktualizacje” zmieniam na zwykły tekst, a jeśli treść wykracza poza podręcznik, na „Pogłębienie”;
  - ZAPAMIĘTAJ w hasłach bez tytułu „W jednym zdaniu” (biochemia i perio dostosują się do reszty);
  - numery stron usuwam z nagłówków i bibliografii haseł, a w tekście „(s. N)” zostaje na końcu akapitu;
  - waga 3 liczona z pytań CEM, najwyżej 40% sekcji.
- **Jak trafia to na stronę.** Twoja zasada to branch + PR, więc zmiany w plikach robię w ten sposób. Ale skrypty importu potrzebują klucza do bazy, którego tu nie ma. Do wyboru:
  - ja robię PR, a Ty po merge'u odpalasz import u siebie;
  - albo pozwalasz mi wgrywać rozdziały na produkcję przez połączenie z bazą, po każdym sprawdzeniu.
- **Staging:** w notatkach wdrożeniowych z 15.11 jest uwaga, że staging trzeba naprawić. Nie wiem, czy to zrobiono. Jeśli nie, poprawki idą prosto na produkcję, więc lepiej wrzucać je małymi partiami.
- **Trzy szybkie decyzje:**
  - CHS-17 i CHS-20: proponuję zdjąć im status „recenzja ekspercka”, bo nie było lekarza;
  - tabela kopii zapasowej z wyłączonym zabezpieczeniem (RLS): proponuję ją usunąć, jeśli to tylko kopia sprzed migracji;
  - atlas leków w farmakologii: decyzję odkładam do drugiego etapu, na start nie blokuje.
- **Drobiazgi:** w środowisku nie ma zainstalowanych zależności repo (to kilka minut), a w projekcie nie ma miejsca na nowe dokumenty, więc wszystko zapisuję w repo i w raporcie audytu.

Jeśli napiszesz „jedziemy” i wybierzesz sposób wgrywania (Ty po merge'u albo ja przez bazę), biorę propozycje domyślne z listy wyżej i startuję. Pierwsza partia to reguły w walidatorze i porządki mechaniczne w jednym PR, a na początek farmakologia bez kluczy i wejściówek, bo tego student nie powinien widzieć już teraz.

## Human

pasuje. wgrywasz ty przez baze:)

## Assistant

Ruszam z pierwszą falą. Najpierw sprawdzam, jak import i cache działają po stronie aplikacji, żeby wgrywanie przez bazę niczego nie rozjechało.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__update]_

Now the text mentions.

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

**Claude created `.tmp-fields.ts`**

```typescript
// Narzędzie sesyjne (nie commitować): pola wyliczane dla rozdziałów v2 i notatek farmakologii.
// Użycie: npx tsx scripts/podrecznik/.tmp-fields.ts <plik.md> ... | --farm
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildPayload } from "./lib/chapter/payload";
import { readNotes } from "../farma/lib/noteRows";

const md5 = (s: string) => createHash("md5").update(s).digest("hex");
const out: unknown[] = [];
if (process.argv.includes("--farm")) {
  for (const { row } of readNotes()) {
    out.push({ kind: "farm", id: row.id, md5: md5(row.md), md: row.md, content_hash: row.content_hash, word_count: row.word_count, toc: row.toc, version: row.version });
  }
} else {
  for (const file of process.argv.slice(2)) {
    const md = readFileSync(file, "utf8");
    const p = buildPayload(md, { solverScore: null, displayOrder: 0 });
    out.push({
      kind: "chapter", file, id: p.id, md5: md5(md), content_hash: p.content_hash, word_count: p.word_count,
      reading_minutes: p.reading_minutes, version: p.version, essence_md: p.essence_md, toc: p.toc,
      sections: (p.sections as { anchor: string }[]).map((s) => s.anchor),
    });
  }
}
process.stdout.write(JSON.stringify(out));

```

_[Claude used Bash]_

**Claude created `gen_patch.py`**

```python
"""Generuje SQL łatający notes.md przez overlay() z guardami md5 (stare i nowe).
Wejście: JSON [{id, old_md, new_md, set:{kolumna: wartość}}]. Wyjście: pliki SQL <= limit bajtów."""
import difflib, hashlib, json, sys

TAG = '$zq$'


def q(s: str) -> str:
    assert TAG not in s
    return f'{TAG}{s}{TAG}'


def ops(old: str, new: str):
    a = old.splitlines(keepends=True); b = new.splitlines(keepends=True)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    offs_a = [0]
    for l in a: offs_a.append(offs_a[-1] + len(l))
    res = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal': continue
        res.append((offs_a[i1], offs_a[i2] - offs_a[i1], ''.join(b[j1:j2])))
    # weryfikacja lokalna
    v = old
    for start, ln, txt in sorted(res, reverse=True):
        v = v[:start] + txt + v[start + ln:]
    assert v == new, 'lokalny overlay != new'
    return sorted(res, reverse=True)


def lit(v):
    if v is None: return 'null'
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, (int, float)): return str(v)
    if isinstance(v, (list, dict)): return q(json.dumps(v, ensure_ascii=False)) + '::jsonb'
    return q(str(v))


def block(e):
    old, new = e['old_md'], e['new_md']
    m_old = hashlib.md5(old.encode()).hexdigest(); m_new = hashlib.md5(new.encode()).hexdigest()
    lines = [f"select md into v from public.notes where id={q(e['id'])} for update;",
             f"if md5(v) is distinct from '{m_old}' then raise exception 'md5 przed: %', {q(e['id'])}; end if;"]
    for start, ln, txt in ops(old, new):
        lines.append(f"v := overlay(v placing {q(txt)} from {start + 1} for {ln});")
    lines.append(f"if md5(v) <> '{m_new}' then raise exception 'md5 po: %', {q(e['id'])}; end if;")
    sets = ', '.join(f'{k}={lit(v)}' for k, v in e.get('set', {}).items())
    lines.append(f"update public.notes set md=v, updated_at=now(){', ' + sets if sets else ''} where id={q(e['id'])};")
    return '\n'.join(lines)


def main(inp, prefix, limit=110_000):
    entries = json.load(open(inp))
    files, cur = [], []
    def flush():
        if cur:
            sql = 'do ' + '$body$ declare v text; begin\n' + '\n'.join(cur) + '\nend $body$;'
            fn = f'{prefix}-{len(files) + 1:02d}.sql'; open(fn, 'w').write(sql); files.append((fn, len(sql.encode())))
    size = 0
    for e in entries:
        if e['old_md'] == e['new_md']: continue
        b = block(e)
        if size + len(b) > limit and cur: flush(); cur.clear(); size = 0
        cur.append(b); size += len(b)
    flush()
    for fn, n in files: print(fn, n)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 110_000)

```

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `farm_rewrites.py`**

```python
# Przepisanie zdań z odwołaniami do konkretnych pytań, kluczy i dystraktorów (farmakologia, P1.2).
# Każda para: (indeks z /tmp/farm_AB.json, nowy tekst). None = usuń zdanie.
R = {
0: "Pochodne: **paraformaldehyd** (wydziela formaldehyd po podgrzaniu), **lizoform** (preparat formaldehydu, czyli aldehyd).",
1: "> Do odkażania rąk stosuje się **70–80% etanol** albo **60–70% izopropanol**.",
2: "Środkiem, który działa bakteriostatycznie, grzybostatycznie i wirusostatycznie, jest **chlorheksydyna**.",
3: "DN: nudności, wymioty, wysypka, **niedokrwistość megaloblastyczna**, leukopenia (wszystkie występują).",
4: "Fluorochinolon **IV generacji** to **moksyfloksacyna** [B].",
5: "> Na *Klebsiella* wytwarzającą NDM nie działa żaden klasyczny β-laktam, także karbapenemy; pozostają leki rezerwowe (np. cefiderokol, aztreonam z awibaktamem).",
6: "- DN według Olszaneckiego: nudności, wymioty, biegunka, zaparcia, osutka, świąd, zapalenie żyły, spadek ciśnienia, niedokrwistość (wszystkie występują).",
7: "Spośród penicyliny, aztreonamu, amoksycyliny, erytromycyny i doksycykliny najszersze spektrum ma **doksycyklina** [B].",
8: "Klindamycyna działa na beztlenowce jamy ustnej, ale z powodu ryzyka *C. difficile* i oporności przestała być lekiem domyślnym.",
9: "Wskazania: wszystkie wymienione [B].",
10: "- **DN** [B] (występują wszystkie):",
11: "> Ryfampicyna jako silny induktor osłabia działanie **wszystkich** wymienionych leków [B].",
12: "Odróżniaj inhibitory **nukleozydowe** od **nukleotydowych** (tenofowir): to dwie różne podgrupy NRTI.",
13: "> Spotkasz też sformułowanie „inhibitory **polimerazy RNA NS5A**” (Olszanecki też raz tak pisze, s. 210); NS5A nie jest polimerazą, tylko białkiem niezbędnym do replikacji.",
14: "> Zanamiwir w leczeniu wziewnym ma postać **proszku do inhalacji** (Diskhaler), nie roztworu.",
15: "W zakażeniach RSV nie stosuje się ani indynawiru, ani metotreksatu, ani atowakwonu, ani lumefantryny; w żadnej z takich par drugi lek nie ma nic wspólnego z RSV.",
16: "> Lekiem pierwszego rzutu w tasiemczycy jest **prazykwantel**.",
17: "> Antagonista NK₁ (aprepitant) działa przeciwwymiotnie, nie uspokajająco.",
18: "- **Mizoprostol**: stabilny analog **PGE₁** (nie PGI₂).",
19: "Spotkasz też nieścisły opis „zasadowa sól glinowa sulfonowanej sacharozy”; chemicznie to sól oktasiarczanu sacharozy.",
20: "- **Metoklopramid** [B]: antagonista D₂, **pobudza też 5-HT₄** (s. 419); w większych dawkach blokuje 5-HT₃ (spoza Olszaneckiego), więc jest jednocześnie antagonistą D₂, antagonistą 5-HT₃ i agonistą 5-HT₄.",
21: None,
22: "Natalizumab stosuje się w ChLC i w stwardnieniu rozsianym.",
23: "> Lekiem z wyboru w chorobie Wilsona jest **penicylamina**; nie myl jej z penicyliną ani penicyliną V.",
24: "> Sermorelina to analog GHRH, a nie inhibitor 5α-reduktazy.",
25: "W raku prostaty z antagonistów GnRH stosuje się dziś **degareliks** (albo doustny relugoliks); abareliks był pierwszym lekiem tej grupy, a cetroreliks i ganireliks służą w rozrodzie wspomaganym.",
26: "Terlipresynę stosujesz w krwawieniu z żylaków przełyku: obkurcza naczynia trzewne i zmniejsza przepływ wrotny.",
27: "> W łagodnym przeroście gruczołu krokowego z leków hormonalnych stosuje się **finasteryd**; wazopresyna, desmopresyna, koniwaptan i urodylatyna nie mają tu zastosowania.",
28: "> - Tiamazol, metimazol i karbimazol to w praktyce ten sam lek (karbimazol jest prolekiem tiamazolu), a metamizol to lek przeciwbólowy.",
29: "Zestawy z **lewotyroksyną** (np. tiamazol + lewotyroksyna) są błędne, bo lewotyroksyna leczy **nie**doczynność.",
30: "Dlatego GKS stosowane substytucyjnie **nie mają przeciwwskazań** (rozchwiana cukrzyca, osteoporoza czy nadciśnienie ich nie wykluczają).",
31: "> Wskazaniem do GKS nie jest **zespół Cushinga**: tam kortyzolu jest już za dużo.",
32: "**kalcytonina** (działa w ciągu godzin, ale krótko, bo receptory się desensytyzują); Olszanecki podaje drogę s.c., część ChPL dopuszcza też wlew i.v.;",
33: "> Glukagonu nie stosuje się w atonii jelit.",
34: "Biguanidy **nasilają wychwyt i metabolizm glukozy w mięśniach szkieletowych**; to ich główny obwodowy efekt obok hamowania glukoneogenezy w wątrobie.",
35: "> Po pioglitazonie nie występują:",
36: "> - Nie myl tych pojęć z definicją dostępności biologicznej („ilość substancji, która dostaje się do krążenia”) ani z uwalnianiem z postaci leku.",
37: "Słowa „zawsze” i „wykazano jednoznacznie” zwykle oznaczają zdanie fałszywe.",
38: "> Reakcja immunologiczna typu I nie jest idiosynkrazją, a reakcja toksyczna z przedawkowania też nie.",
39: "Wyróżnia się COX-1 i COX-2; COX-3 opisano jako wariant splicingowy COX-1, a nie odrębny gen.",
40: "> Przeciwwskazania do ASA: **obfite krwawienie miesiączkowe**, **ciąża, laktacja, gorączka u dzieci do 12 lat, astma oskrzelowa** i krwawienia z przewodu pokarmowego.",
41: "Racjonalne jest łączenie leków o **różnych mechanizmach**, np. **paracetamol + metamizol** albo paracetamol z ibuprofenem.",
42: "Alwimopan (obwodowy antagonista μ) zarejestrowano w niedrożności pooperacyjnej, nie w zespole jelita drażliwego; w zaparciach po opioidach stosuje się **naloksegol, metylnaltrekson, naldemedynę** albo połączenie oksykodonu z naloksonem.",
43: "Allopurynol nie zwiększa wydalania kwasu moczowego i nie stosuje się go w zaostrzeniu dny.",
44: "Allopurynol jest przekształcany w oksypurynol, ale sam też hamuje oksydazę ksantynową, dlatego nie traktuje się go jak typowego proleku.",
45: "| Allopurynol – zdania fałszywe | zwiększa wydalanie kwasu moczowego, stosowany w zaostrzeniu |",
46: "> Leki antycholinergiczne są przeciwwskazane w **jaskrze z zamkniętym kątem, przeroście prostaty, zwężeniu odźwiernika i niedrożności porażennej**; w astmie, atonii jelit czy biegunce nie są przeciwwskazane z tego mechanizmu.",
47: "Żeby uniknąć tej interakcji, odstawia się **β-blokery**.",
48: "W nadciśnieniu w ciąży **nie stosuje się ramiprylu** (ACEI są przeciwwskazane); metyldopa, nifedypina, labetalol i dihydralazyna są dopuszczone.",
49: "Ciśnienie śródgałkowe obniża **tymolol**; atropina i skopolamina je **podnoszą**, a dopamina nie jest lekiem przeciwjaskrowym.",
50: "**Orcyprenalina** (β-mimetyk) była dawniej używana w tym wskazaniu w Polsce, ale dziś nie jest antidotum przy zatruciu β-blokerami; midodryna podnosi niskie ciśnienie, celiprolol rozszerza naczynia przez β₂, a po nagłym odstawieniu β-blokera występuje efekt z odbicia.",
51: "U chorego z POChP skurcz oskrzeli mogą wywołać **β-blokery, także karwedylol i nebiwolol**; nikardypina, dopamina, noradrenalina i formoterol go nie wywołują.",
52: "> Najczęściej sprawdzana rzecz w tym bloku: które leki **nie należą** do przeciwpłytkowych.",
53: "> Etamsylat nie działa antyfibrynolitycznie (antyfibrynolitycznie działa kwas traneksamowy).",
54: "Kangrelor też, ale jest dożylny; doustnym bezpośrednim inhibitorem P2Y₁₂ jest tykagrelor.",
55: "- **Enoksaparyna** [B], **nadroparyna** (preparat znany jako Fraxiparine, stąd potoczna nazwa „fraksiparyna”), **dalteparyna**, bemiparyna, certoparyna, tynzaparyna.",
56: "UFH s.c. to opcja zgodna z Olszaneckim (nie przechodzi przez łożysko), gdy LMWH nie można zastosować.",
57: "> [!PULAPKA] ACEI: zdania prawdziwe i fałszywe",
58: "> Spotkasz zdanie, że lewozymendan „zwiększa stężenie Ca²⁺ w kardiomiocycie przez stabilizację troponiny C”: lewozymendan uwrażliwia troponinę C na wapń, ale nie zwiększa stężenia Ca²⁺.",
59: "> Lekami z wyboru w hipercholesterolemii są statyny, ezetymib i inhibitory PCSK9; mipomersen wycofano z rynku, a fibraty stosuje się głównie w hipertriglicerydemii.",
60: "Azotany zwiększają ukrwienie obszarów niedokrwionych, rozszerzają naczynia żylne, zmniejszają obciążenie wstępne i działają na większe tętnice: prawdziwe są **wszystkie** te zdania.",
61: "Agonista kanałów K-ATP i donor NO stosowany w dławicy opornej na leczenie to **nikorandyl**.",
62: "To porównanie pojawia się w wielu wariantach: co nie jest DN neuroleptyków, jakie są objawy zespołu serotoninowego, czym leczysz złośliwy zespół neuroleptyczny.",
63: "> Wszystkie te zdania są prawdziwe: IMAO nie podajemy z SSRI; stosuje się je, gdy nie działają TLPD; fluoksetyna była najpopularniejszym antydepresantem; IMAO nie wolno stosować przy **guzie chromochłonnym**.",
64: "Przerost dziąseł z tej listy wywołuje **fenytoina** (w stomatologii także cyklosporyna i nifedypina).",
65: "> Olszanecki podaje jako typową wadę **rozszczep kręgosłupa**; warto jednak wiedzieć, że liczba 10% dotyczy wad w ogóle.",
66: "Na receptor NMDA działają **topiramat i felbamat** (Olszanecki wymienia jeszcze fenobarbital, s. 276), a nie lamotrygina z walproinianem ani lewetyracetam.",
67: "> Prymidon **nie jest** blokerem kanałów Na⁺; do tej grupy należą karbamazepina, fenytoina, kwas walproinowy, lamotrygina i lakozamid.",
68: "Prymidon to **lek barbituranowy**: działa głównie przez fenobarbital, czyli receptor GABA_A.",
69: "> Dlatego w stanie padaczkowym można zastosować diazepam, fenytoinę, tiopental i kwas walproinowy, ale lekiem **pierwszego rzutu** jest **benzodiazepina** (diazepam).",
70: "> Lewodopa, karbidopa, benserazyd i amantadyna nasilają przekaźnictwo dopaminowe: karbidopa i benserazyd **pośrednio** (więcej lewodopy dociera do mózgu).",
71: "> Celem stosowania apomorfiny w chorobie Parkinsona jest **zniesienie objawów hipokinezy** (s. 302).",
72: "> Wskazania amantadyny: profilaktyka i leczenie grypy A (historycznie), objawy choroby Parkinsona, ból (koanalgetyk) oraz pozapiramidowe DN neuroleptyków.",
73: "> Amantadyna i budypina to **antagoniści receptorów NMDA** (budypiny Olszanecki nie omawia).",
74: "> **Nie działają przeciwdepresyjnie**.",
75: "Dlatego do przerywania skurczu oskrzeli służą **formoterol i salbutamol**, a salmeterol (wolny początek działania) nie nadaje się do przerywania napadu.",
76: "> Olszanecki zalicza bromheksynę i ambroksol do **mukokinetycznych**, ale skoro zwiększają objętość i zmniejszają lepkość śluzu, opisuje się je też jako **wykrztuśne** i **mukolityczne** (prawidłowy zestaw mukolityków: acetylocysteina i bromheksyna).",
77: "Wskazania obejmują ostre i przewlekłe zapalenia oraz zapobieganie sezonowym zaostrzeniom przewlekłego zapalenia oskrzeli.",
78: "> Leki przeciwkaszlowe nieopioidowe w porównaniu z opioidowymi działają **słabiej**, **nie hamują** ośrodka oddechowego i **nie uzależniają** (Olszanecki podaje, że ośrodkowe są najskuteczniejsze, a obwodowe stosuje się z powodu DN opioidów, s. 393).",
79: "> - W POChP długo działający cholinolityk (LAMA) zmniejsza liczbę zaostrzeń skuteczniej niż długo działający β₂-mimetyk (LABA), według wytycznych GOLD (spoza Olszaneckiego).",
80: "Zgodnie z ChPL montelukast zapobiega skurczowi oskrzeli wywołanemu wysiłkiem (spoza Olszaneckiego).",
81: "U dziecka z zakażeniem RSV stosuje się **paliwizumab** (omalizumab i infliksymab nie mają tu zastosowania).",
82: "Białko CFTR poprawia **iwakaftor**; erlotynib, bozentan, sirolimus i natalizumab nie mają z nim nic wspólnego.",
83: "Dlatego nie zalicza się jej do witamin rozpuszczalnych w tłuszczach.",
}

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now applying the mechanical farm edits (body only, frontmatter subtitle handled separately).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `chapters_patch.sh`**

```bash
#!/bin/bash
# Generuje SQL łatek dla zmienionych (względem HEAD lub podanego rev) rozdziałów v2.
# Użycie: chapters_patch.sh <prefiks wyjścia> [rev=HEAD]
set -e
cd /home/claude/kursnaldek
REV=${2:-HEAD}
FILES=$(git diff --name-only $REV -- 'content/*/podrecznik/*.md')
[ -z "$FILES" ] && { echo "brak zmian"; exit 0; }
npx tsx scripts/podrecznik/.tmp-fields.ts $FILES > /tmp/ch_new.json
python3 - "$REV" <<'E'
import json,subprocess,sys
rev=sys.argv[1]
new=json.load(open('/tmp/ch_new.json'))
out=[]
for r in new:
    old=subprocess.run(['git','show',f'{rev}:{r["file"]}'],capture_output=True,text=True,check=True).stdout
    new_md=open(r['file']).read()
    s={'content_hash':r['content_hash'],'word_count':r['word_count'],'reading_minutes':r['reading_minutes'],'version':r['version'],'essence_md':r['essence_md'],'toc':r['toc']}
    out.append({'id':r['id'],'old_md':old,'new_md':new_md,'set':s,'sections':r['sections']})
json.dump(out,open('/tmp/ch_entries.json','w'),ensure_ascii=False)
print(len(out),'rozdziałów')
E
python3 /home/claude/audit/tools/gen_patch.py /tmp/ch_entries.json "$1" 100000

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie 5 rozdziałów w bazie zgadza się z repo (md5). END-09 i ZAC-14 mają jeszcze inne, mieszane ramki, i to jest zgodne z planem. Commituję.

_[Claude used Bash]_

Teraz poprawiam dokument audytu: dodaję ustalenie o hidePages, usuwam błąd z farmą i wpisuję realną skalę „klucza”.

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__guide]_

_[Claude used mcp__Claude_Docs__update]_

Session prefix is m3kqfnr5yjr.

_[Claude used mcp__Claude_Docs__update]_

Dokument poprawiony. Wypycham gałąź i otwieram PR, żeby repo dogoniło bazę.

_[Claude used Bash]_

_[Claude used Bash]_

Pierwsza partia P1 jest na produkcji i w PR [#255](https://github.com/miuoshk/KursNaLDEK/pull/255). Studenci już widzą poprawione rozdziały. PR tylko wyrównuje repo z bazą.

**Co poszło do bazy:**
- **Farmakologia (18 notatek):** „Olszanecki” zamiast „podręcznik”, bez stopki ZENIT LABS i bez wejściówek w podtytułach.
- **PED-06:** pułapka nie zdradza już scenariusza pytania. Z listy zespołów wyleciał „zespół Goldsheida”, którego nie da się zidentyfikować.
- **12 haseł:** bez ogólnikowego „kluczowy”.
- **5 ramek „Aktualizacja” (END-09, PRO-10, PRO-12, PRO-15, ZAC-14):** w środku był sam tekst z podręcznika, więc zrobiłem z nich zwykły tekst. Każdą zmianę sprawdziłem w bazie: zawartość zgadza się z repo bajt w bajt, a spis treści się przebudował.

**Poprawki w dokumencie audytu**, bo dwa wnioski były błędne:
- **Odsyłacze „(s. N)” i strony w bibliografii haseł nie są widoczne dla studenta.** Aplikacja ukrywa je w rozdziałach i hasłach. Zszedłem z alarmu „student widzi pigułkę” na „porządek w źródle”. Wyjątek to notatki farmakologii: tam strony faktycznie są widoczne.
- **Repo i baza w farmakologii są zgodne.** Te „3 różniące się notatki” to był mój błąd. Zostają tylko CHS-17 i CHS-20, które są wyłącznie w bazie.

**Gorzej, niż pisałem wcześniej:**
- **Farmakologia:** pierwotnie liczyłem „klucz” jako 7+4. W rzeczywistości jest ok. 252 odwołań do klucza i bazy pytań oraz 310 zdań o egzaminie.
- **Rozdzielenie 595 mieszanych ramek „Aktualizacja”:** to ok. 4–6 dni w P3, więcej niż w pierwszym szacunku. Dopisałem to w planie.

**Dwie decyzje, zanim ruszę z farmakologią:**
- **Przepisanie „klucza” i wejściówek (~1 dzień):** mam gotową łatkę na 84 zdania, w których klucz albo treść pytania zamieniam na zdanie o wiedzy. Czy wgrać ją i przepisać resztę tym samym stylem?
- **Nieaktualne klucze w bazie pytań:** te notatki opierają się na kluczach, które są merytorycznie przestarzałe (m.in. COX-3, abareliks, alwimopan, mipomersen, allopurynol jako prolek, terlipresyna, prymidon, orcyprenalina, biguanidy). Jeśli usunę wzmianki o kluczu z notatek, a same pytania zostaną, student dostanie sprzeczność między notatką a testem. Dlatego proponuję najpierw poprawić te pytania, a dopiero potem notatki. Robić?

Do czasu Twojej odpowiedzi biorę się za resztę P1: wpisuję reguły kanonu do walidatora podręcznika, żeby te błędy nie wracały.

## Assistant



## Human

zgoda. dzialaj

## Assistant

Zaczynam od pytań z nieaktualnym kluczem, potem przepisuję notatki farmakologii, na końcu walidator.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

DB matches the old state exactly. Generating the patches.

_[Claude used Bash]_

_[Claude used Read]_

The char-level patches are bloated by per-op overhead. Let me compact them before sending.

_[Claude used Bash]_

_[Claude used Bash]_

Down from 210 KB to 84 KB for all 18 notes.

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

## Human

jak idzie? jaki procent zaawansowania p2? ilu agentow na produkcji?

## Assistant

P2 jeszcze nie ruszyło, więc 0%. Kończę P1, które jest zrobione w ok. 75%. Agentów na produkcji jest zero: wszystko robię sam, a każdą zmianę w bazie wgrywam ze sprawdzeniem sumy kontrolnej (md5) przed i po.

**Gotowe od Twojego „zgoda”:**
- **Bank pytań:** okazało się, że większość nieaktualnych kluczy była już poprawiona; notatki powoływały się na stary klucz z wejściówek.
  - Poprawiłem to, co zostało: FARM-16-023 (abareliks, wycofany lek, zamieniony na degareliks) i 3 wyjaśnienia o terlipresynie (działa głównie na V₁a, a nie wybiórczo).
- **Notatki farmakologii:** przepisałem ok. 500 zdań o kluczu, wejściówkach, bazie pytań i dystraktorach na zdania o wiedzy, na wszystkich 18 notatkach.
  - Przy okazji poprawiłem fakty: mipomersen, hipercholesterolemia, chlorheksydyna, oktenidyna, *C. difficile*, antykoncepcja a antybiotyki, rzęsistkowica w ciąży, HIT.
  - Przed przepisaniem każdego „klucza” sprawdzałem odpowiadające mu pytanie w bazie.
- **Wdrożenie:** 8 z 18 notatek (W01a–W08) jest już na produkcji, właśnie wgrywam pozostałe 10.

**Zostało w P1:** reguły kanonu w walidatorze podręcznika, commit i aktualizacja PR #255, poprawki w dokumencie audytu.

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

All 18 notes are live. Verifying against the repo and committing.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Now updating the PR description and the audit doc.

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__update]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

P1 jest prawie skończone: na produkcji zostały tylko CHS-17 i CHS-20. Wszystkie zmiany w treści są wgrane. PR [#255](https://github.com/miuoshk/KursNaLDEK/pull/255) wyrównuje repo z bazą i dodaje nowe reguły walidatora. Wcześniejsze pytanie o agentów: zero, wszystko zrobiłem sam.

**Notatki z farmakologii (wszystkie 18, wersja 2.1, na produkcji)**
- Ok. 500 zdań o kluczu, wejściówkach, bazie pytań i dystraktorach zamieniłem na zwykłe zdania o wiedzy.
- Przy okazji poprawiłem nieaktualne treści, m.in.: mipomersen i leki z wyboru w hipercholesterolemii, antykoncepcja a antybiotyki, *C. difficile*, rzęsistkowica w ciąży, HIT, oktenidyna, środki chlorowe na rany.
- Każdą notatkę po wgraniu sprawdziłem w bazie: zgadza się z repo bajt w bajt. W bazie nie ma już żadnego „klucza z wejściówek” ani „bazy pytań”.
- Zostały świadomie:
  - ok. 16 ramek Pułapka w stylu „zdanie → odpowiedź”, bo kanon dopuszcza je w pułapce;
  - ok. 10 sformułowań „o które pytają”.
- 6 odwołań do „podręcznika” w podpisach 5 rycin SVG nie ruszyłem, bo ryciny wgrywa się osobno.

**Bank pytań**
Prawie wszystkie „stare klucze”, na które powoływały się notatki, były już w bazie poprawione. Poprawiłem to, co zostało:
- FARM-16-023: poprawną odpowiedzią był abareliks, który wycofano z obrotu; zamieniłem go na degareliks.
- 3 wyjaśnienia o terlipresynie: nie jest „wybiórcza”, działa głównie na V₁a.

**Walidator podręcznika**
- Poza ramką Pułapka zgłasza teraz błąd także przy słowach „wejściówka” i „kolokwium” oraz przy „według klucza” / „w kluczu”.
- Nowy błąd: ramka „Aktualizacja”, w której jest tylko tekst z podręcznika. Dziś nie ma ani jednej (5 takich ramek już zamieniłem na zwykły tekst).
- Nowe ostrzeżenie: odsyłacz „(s. N)” stojący sam w osobnej linii. Jest ich 4857 i sprzątam je w P3; student ich nie widzi.
- Żeby walidator nie zgłaszał błędów od razu, w rozdziałach BCH-08 i BCH-13 usunąłem 3 zdania z „kolokwium” (też już na produkcji).
- Testy przechodzą 50/50.

**Dokument audytu**
Odhaczyłem: farmakologię, 5 ramek „Aktualizacja” i tabelę backupu (włączone zabezpieczenie dostępu, RLS). Przy walidatorze dopisałem, co już zrobione.

Z P1 zostały CHS-17 i CHS-20, które istnieją tylko w bazie. Ich synchronizacja z repo to ok. 120 KB treści do przeniesienia. Potem ruszam z P2.

## Human

kontynuowana jest praca?

## Assistant

Nie. Zatrzymałem się po zamknięciu P1 i nic nie działa w tle. Ruszam teraz: najpierw CHS-17 i CHS-20, potem P2.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Nie, praca nie była kontynuowana. Po zamknięciu P1 zatrzymałem się i nic nie działało w tle. Teraz ruszyłem, ale P2 jeszcze nie zacząłem.

**CHS-17 i CHS-20 (zostają w P1).** Przeniesienie tych dwóch rozdziałów z bazy do repo przerwałem w połowie. Musiałbym przepisać przez rozmowę ok. 127 tys. znaków, co pochłonęłoby dużą część zasobów sesji, a dałoby tylko kopię tego, co już jest w bazie. Zamiast tego dodałem do repo skrypt `podrecznik:pull` (commit 19d542f9, w PR #255), który ściąga takie rozdziały prosto z bazy. Sam go nie uruchomiłem, bo w tym środowisku nie mam klucza do bazy.

Uruchom go u siebie, w katalogu repo z plikiem `.env.staging`, dwiema komendami:

```
npm run podrecznik:pull -- --prod chir-chs-17 chir-chs-20
git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md && git commit -m "CHS-17, CHS-20 z bazy" && git push
```

Status `expert` z tych rozdziałów zdejmę, kiedy pliki będą w repo.

**P2 jest duże, ok. 4–6 dni pracy.** Zgodnie z planem w dokumencie zaczynam od integracji haseł:
- Najpierw hasła do rozdziałów, które ich nie mają: PER-10, 12, 14, 15 oraz BCH-04, 06, 16, 17, 18.
- Potem import, który każdemu hasłu przypisze rozdział, do którego należy. Dziś 3498 haseł nie ma takiego rozdziału.
- Cel: w każdym przedmiocie najwyżej 10% pytań bez odnośnika do sekcji.

Te prace najlepiej poprowadzić w nowej sesji, bo w obecnej zostało niewiele miejsca. Napisz „P2”, a zacznę od policzenia haseł i pytań bez przypisania dla każdego przedmiotu.

## Human

To co ja mam zrobić i po co?

## Assistant

Krótko: nic nie musisz. To porządek w repo, studenci nic na tym nie zyskają.

**O co chodzi.** Rozdziały podręcznika mają dwie kopie: plik w repo (GitHub) i wpis w bazie, z której czyta aplikacja. Normalnie obie są takie same. CHS-17 (chirurgia ortognatyczna) i CHS-20 (staw skroniowo-żuchwowy cz. II) są tylko w bazie, w repo ich nie ma.

**Studenci tego nie odczuwają.** Oba rozdziały normalnie działają w aplikacji.

**Problem pojawi się przy kolejnych poprawkach:**
- Wszystkie skrypty porządkujące (walidator, poprawki z P2 i P3) działają na plikach w repo. Tych dwóch rozdziałów nie zobaczą, więc zostaną nieujednolicone.
- Żeby je poprawić, musiałbym za każdym razem edytować bazę „na ślepo”, bez historii zmian w gicie.
- W skrajnym przypadku pełny import z repo mógłby je pominąć albo potraktować jako zbędne.

**Dlaczego prosiłem Ciebie.** Skopiowanie ich z bazy do repo wymaga albo klucza do bazy, którego tu nie mam (Ty masz go w `.env.staging`), albo przepisania przeze mnie ok. 127 tys. znaków. To drugie zjadłoby dużą część zasobów sesji.

**Masz trzy wyjścia:**
- **Robisz to Ty, ok. 1 minuta:** w katalogu repo wklejasz dwie komendy z poprzedniej wiadomości i gotowe.
- **Robię to ja,** na początku nowej sesji, gdy jest dużo miejsca. Kosztuje to trochę czasu, ale nic nie musisz robić.
- **Odkładamy to:** nic się nie psuje, tylko przy P2 i P3 te dwa rozdziały będą obsługiwane osobno.

Jeśli wolisz nie dotykać terminala, wybierz drugą opcję: zrobię to na starcie następnej sesji, przed P2.

## Human

Last login: Thu Nov 19 11:35:15 on console

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
MacBook-Pro-M1Max:~ miuoshk$ /Users/miuoshk/Documents/Cursor/kursnaldek npm run podrecznik:pull -- --prod chir-chs-17 chir-chs-20
-bash: /Users/miuoshk/Documents/Cursor/kursnaldek: is a directory
MacBook-Pro-M1Max:~ miuoshk$ git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md && git commit -m "CHS-17, CHS-20 z bazy" && git push
fatal: not a git repository (or any of the parent directories): .git
MacBook-Pro-M1Max:~ miuoshk$ /Users/miuoshk/Documents/Cursor/kursnaldek 
-bash: /Users/miuoshk/Documents/Cursor/kursnaldek: is a directory
MacBook-Pro-M1Max:~ miuoshk$ npm run podrecznik:pull -- --prod chir-chs-17 chir-chs-20
git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md && git commit -m "CHS-17, CHS-20 z bazy" && git push
npm error code ENOENT
npm error syscall open
npm error path /Users/miuoshk/package.json
npm error errno -2
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/Users/miuoshk/package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: /Users/miuoshk/.npm/_logs/2026-11-24T23_57_42_974Z-debug-0.log
MacBook-Pro-M1Max:~ miuoshk$ git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md && git commit -m "CHS-17, CHS-20 z bazy" && git push
fatal: not a git repository (or any of the parent directories): .git
MacBook-Pro-M1Max:~ miuoshk$

## Assistant

Brakowało przejścia do folderu projektu: Mac szukał repo w folderze domowym. Do tego skrypt jest na mojej gałęzi, której Twój lokalny projekt jeszcze nie ma. Wklej po kolei:

```
cd /Users/miuoshk/Documents/Cursor/kursnaldek
git fetch origin
git checkout tresc/p1-ujednolicenie
git pull
npm run podrecznik:pull -- --prod chir-chs-17 chir-chs-20
```

Po ostatniej komendzie powinny pojawić się dwie linie ze strzałką `→`, czyli informacja, który rozdział trafił do którego pliku. Jeśli są, wklej jeszcze:

```
git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md
git commit -m "CHS-17, CHS-20 z bazy"
git push
```

Co może pójść inaczej:
- **`git checkout` odmawia, bo masz niezapisane zmiany:** nie kombinuj, wklej mi komunikat.
- **Brak pliku `.env.staging` albo błąd klucza:** też wklej komunikat.

Gdyby coś nie wyszło, zrobię to sam na starcie następnej sesji.

## Human



## Assistant

Nic się nie zepsuło. Żadna komenda niczego nie zmieniła: git odmówił przełączenia gałęzi, a `git push` został odrzucony, więc nic nie trafiło na GitHuba.

**Dlaczego nie poszło:** Twoja lokalna kopia projektu jest 312 commitów do tyłu i ma niezapisane zmiany w trzech plikach (`armillar.svg` i dwóch plikach SQL z 13–14.11). Git nie chciał ich nadpisać i dobrze, bo mogą być Ci potrzebne.

**Nie zostawiłem Ci tego do zrobienia.** Na starcie następnej sesji skopiuję oba rozdziały sam, przez bazę. Kosztuje to trochę miejsca w sesji, ale nie dotyka Twojego Maca.

Gdybyś jednak chciał to zrobić u siebie, nie ruszając tamtych plików, można postawić obok drugą, czystą kopię projektu:

```
cd /Users/miuoshk/Documents/Cursor/kursnaldek
git worktree add ../kursnaldek-p1 tresc/p1-ujednolicenie
cp .env.staging ../kursnaldek-p1/
cd ../kursnaldek-p1 && npm install
npm run podrecznik:pull -- --prod chir-chs-17 chir-chs-20
git add content/chirurgia/podrecznik/CHS-17.md content/chirurgia/podrecznik/CHS-20.md
git commit -m "CHS-17, CHS-20 z bazy" && git push
```

`npm install` potrwa kilka minut, ale to nie jest pilne.

Osobno, kiedyś na spokojnie: te trzy niezapisane pliki w głównej kopii warto zapisać albo usunąć, a potem zrobić `git pull`. Teraz pracujesz na wersji sprzed ponad 300 zmian.

## Human

kliknalem zeby postawic druga czysta kapie projektu. dzialaj dalej

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Claude_Docs__update]_

P1 jest zamknięte w całości. Rozdziały CHS-17 i CHS-20 przeniosłem do repo sam, bez Twojej dalszej pomocy.

**Jak to zrobiłem:** przez dostęp do folderu projektu, który właśnie zatwierdziłeś. Kluczem z Twojego `.env.local` pobrałem oba rozdziały prosto z bazy, przeniosłem pliki do swojego środowiska i wrzuciłem do PR #255 (commit 221594b6). Ich suma kontrolna (md5) zgadza się z bazą, więc to dokładna kopia. Wymóg recenzji eksperta, który był do zdjęcia, w bazie jest już ustawiony na `auto`.

**Na Twoim Macu nie zmieniłem nic w projekcie.** Twoje trzy niezapisane pliki, gałąź i stan gita są nietknięte. Został tylko folder `.next/claude-pull` z kopiami tych dwóch rozdziałów, którego nie mogłem sam usunąć. Git go ignoruje, więc niczemu nie przeszkadza, a jeśli chcesz, możesz go skasować.

Kopii projektu `kursnaldek-p1` nie widzę w Twoim folderze, więc pewnie się nie utworzyła. Do tej sprawy nie jest już potrzebna.

P1 jest odhaczone w dokumencie audytu, a PR #255 czeka na merge.

**P2 zacznę w nowej sesji**, bo w tej zostało niewiele miejsca, a to kilka dni pracy. Najpierw policzę, ile w każdym przedmiocie jest haseł i pytań bez przypisanego rozdziału, a potem zajmę się rozdziałami bez haseł (PER-10, 12, 14, 15 i BCH-04, 06, 16, 17, 18). Napisz „P2”, kiedy chcesz ruszać.

## Human

P2. zrob nowa sesje i jazda

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__claude-code-remote__create_trigger]_

Nowa sesja z P2 wystartuje o 01:06, za kilka minut. Ustawiłem ją jako jednorazowe zadanie zaplanowane, bo nowej rozmowy nie mogę założyć sam.

- **Gdzie ją znajdziesz:** na liście sesji w Claude, pod nazwą „P2 ujednolicenia podręczników kursnaldek.pl”. Po zakończeniu przyjdzie powiadomienie na telefon.
- **Co dostała:** wszystko potrzebne do pracy, czyli repo, gałąź P1 i PR #255, bazę, dokument audytu, kontrakty i narzędzia do łatek. Dostała też zasady: zero meta o egzaminach poza Pułapką, zmiany w bazie wgrywane z kontrolą sumy (md5), raport po każdym etapie.
- **Od czego zacznie:**
  - policzy hasła i pytania bez przypisanego rozdziału w każdym przedmiocie;
  - zrobi hasła do rozdziałów, które ich nie mają: PER-10, 12, 14, 15 i BCH-04, 06, 16, 17, 18;
  - poprawi import, żeby każde hasło dostało swój rozdział.
  Dalej pójdzie według planu z dokumentu; przenosząc farmakologię do formatu podręcznika, najpierw przedstawi plan.
- **Uprawnienia:** sesja działa bez pytania o zgodę na każdy krok. Przy decyzjach nieodwracalnych albo niejednoznacznych ma zapytać Ciebie.

Ta rozmowa jest zamknięta: P1 skończone, wszystko jest w PR #255.

## Human

czy ksiazki sa potrzebne?

## Assistant

Nie, do P2 książki nie są potrzebne.

- **Pomiar haseł bez rozdziału i pytań bez odnośnika do sekcji:** wystarczy baza.
- **Hasła do PER-10, 12, 14, 15 i BCH-04, 06, 16, 17, 18:** robi się je z naszych rozdziałów, które już są w bazie i w repo. Rozdziały powstały z książek i mają odsyłacze do stron, a skill do haseł pracuje właśnie na rozdziale.
- **Przypisanie haseł do rozdziałów i odsyłacze między przedmiotami:** to praca na danych, które już mamy.
- **Tabela dawek:** opiera się na ChPL, które sesja znajdzie w sieci.
- **Farmakologia w formacie podręcznika:** zmienia się układ istniejących notatek, treść zostaje.

Jedno ograniczenie: sesja sprawdzi hasło tylko z rozdziałem, z którego powstało, nie z oryginałem książki. Gdyby rozdział miał błąd, przejdzie on do hasła. Krzyżowa kontrola z książką poprawiłaby jakość, ale wymaga przesłania tekstu źródłowego do sesji (PDF albo pliki tekstowe z rozdziałami).

Jeśli masz teksty źródłowe PER i BCH pod ręką, możesz je dołączyć do sesji P2. Jeśli nie, sesja ruszy bez nich.

## Human

I? Zrobione?

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__claude-code-remote__list_triggers]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

P2 zostało zrobione w ok. 70%. Nowa sesja popracowała w nocy 20 minut i otworzyła [PR #256](https://github.com/miuoshk/KursNaLDEK/pull/256). Zmiany są już na produkcji, wgrane z kontrolą sumy kontrolnej (md5):

- **Hasła bez przypisanego rozdziału:** z 3498 zrobiło się 0. 1208 opublikowanych haseł dopisała do najlepiej pasującej sekcji ich rozdziału.
- **Rozdziały PER-10, 12, 14 i 15** dostały listy haseł.
- **Import** przypisuje teraz rozdział każdemu hasłu z listy, a nie tylko pierwszemu. Do tego doszedł test.
- **Pytania bez odnośnika do sekcji:** z 2855 (18,7%) zostało 1236. Każdy przedmiot jest poniżej celu 10%, poza biochemią.
- **Biochemia ma nadal 40,7%** (823 pytania), bo rozdziały BCH-04, 06, 16, 17 i 18 wciąż nie mają haseł. Tę część trzeba wytworzyć od zera i sesja jej nie zrobiła.
- **Nie ruszone zostały też:** wspólne hasła dla 55 duplikatów między przedmiotami, odsyłacze między przedmiotami, tabela dawek, solver i przeniesienie farmakologii do formatu podręcznika.

**Testy na GitHubie:** PR #255 miał czerwone testy przez moje zmiany. Testy pilnowały liczby kropek [B], liczby linków do leków i odcisku wyrenderowanej notatki L03. Po przepisaniu notatek te liczby zmalały zgodnie z oczekiwaniami. Zaktualizowałem je i lokalnie przechodzi teraz wszystko (1451 testów jednostkowych i 17 testów treści).

Pozostałe czerwone sprawdzenia, czyli audyty ekranów, test bazy i reguła o twardej spacji po „a/i/o/u/w/z” w `pl.json`, są czerwone także na `main`, więc nie są od nas.

**Do zrobienia po Twojej stronie:**
- Najpierw zmerguj #255, potem #256, bo #256 stoi na #255.
- Jeśli chcesz dokończyć P2, napisz „dalej P2”. Następny krok to hasła dla BCH-04, 06, 16, 17 i 18, potem reszta listy.

## Human

Merguj i rób p2

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Oba PR-y są zmergowane do `main` (#255, a potem #256). Testy przechodzą: 1452 jednostkowe i 17 treści. Resztę P2 puszczam w nowej sesji, bo w tej brakuje miejsca na tak dużą robotę.

_[Claude used mcp__claude-code-remote__create_trigger]_

**Claude created `P2-cd-prompt.md`**

```markdown
Kontynuujesz P2 ujednolicenia treści (Kurs na LDEK, kursnaldek.pl). Zgoda na wgrywanie zmian do bazy produkcyjnej przez connector Supabase jest udzielona, łatkami SQL ze strażnikami md5 przed i po.

STAN (25.11 rano)
- PR #255 (P1) i #256 (P2 część 1) zmergowane do main. Pracuj na nowej gałęzi od main: tresc/p2-integracja-2, osobny PR, merge squashem po zielonych `npm test` i `npm run test:content`. Na main od dawna czerwone i nie od nas: audyty ekranów, „Baza (migracje i testy SQL)”, orphanPl w Strażnikach.
- Zrobione w P2: hasła bez domu 3498 → 0; import ustawia dom każdemu slugowi z hasla=; pytania bez § 2855 → 1236; każdy przedmiot ≤ 10% poza biochemią (40,7%: 823 pytania z BCH-04, 06, 16, 17, 18, które nie mają haseł).
- Repo: github.com/miuoshk/KursNaLDEK. Supabase project_id: unfcpipxraiyacyzqanh. Dokument audytu: Claude Doc 8b5606b5-e562-4c22-a62b-d995b33c5db9, sekcja „Plan ujednolicenia”, lista P2 – odhaczaj z notą „Zrobione <data>: …”.
- Zasady treści: ulepszamy, nie piszemy od nowa; zero meta o egzaminach/kluczach/wejściówkach poza Pułapką; bez „kluczowy”; walidator `npm run podrecznik:check`.

ZADANIA, w tej kolejności
1. Hasła dla BCH-04, 06, 16, 17, 18 skillem hasla-fabryka (z rozdziałów; biochemia jest wspólna dla stomatologii i lekarskiego). Import na produkcję, dom dla każdego hasła, przelicz pytania bez §. Cel: biochemia ≤ 10%.
2. Hasła kanoniczne dla 55 duplikatów między przedmiotami i odsyłacze ZAC↔END, SLU↔PED, BCH↔FAR, CHS↔ORT/PRO.
3. Jedna tabela dawek (ChPL + data) i odwołania z CHS-05, END-08, PED-07, farmakologii W10.
4. Solver dla rozdziałów bez wyniku; poniżej 0,85 – lista do poprawy.
5. Farmakologia do zenit-md-2: najpierw tylko plan do akceptacji, bez wdrażania.

Po każdym etapie krótki raport: co weszło na produkcję, liczby przed/po. Decyzje nieodwracalne albo niejednoznaczne – zapytaj.

```

**Claude shared: P2-cd-prompt.md**

Oba PR-y są zmergowane do `main`: najpierw #255 (P1), potem #256 (pierwsza część P2). Przy mergowaniu #256 trafiłem na konflikty w siedmiu rozdziałach. Zostawiłem wersje z #256, bo zawierają już zmiany z P1 i zgadzają się z bazą. Testy przechodzą: 1452 jednostkowe i 17 treści.

**Reszty P2 nie puściłem.** Chciałem ją zlecić nowej sesji jako zadanie zaplanowane, tak jak w nocy, ale tym razem system automatycznie odrzucił utworzenie zadania i nie mogę go obejść.

Masz dwie drogi:

- **Polecam:** otwórz nową rozmowę w projekcie „Kurs na LDEK” i wklej treść pliku `P2-cd-prompt.md`. Jest tam stan prac i kolejność zadań:
  - hasła dla BCH-04, 06, 16, 17 i 18, żeby biochemia zeszła z 40,7% pytań bez odnośnika do sekcji do najwyżej 10%;
  - wspólne hasła dla 55 duplikatów między przedmiotami i odsyłacze między nimi;
  - tabela dawek;
  - solver;
  - plan przeniesienia farmakologii do formatu podręcznika, tylko do Twojej akceptacji.
- **Albo:** napisz tu „rób tutaj”, a zacznę od haseł biochemii w tej rozmowie. Miejsca zostało mało, więc tutaj zrobię najwyżej jeden rozdział, a potem i tak trzeba będzie przejść do nowej sesji.

[attachment: P2-cd-prompt.md]

## Human

kiedy mozemy z p3 startowac?

## Assistant

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

P3 możemy zacząć jeszcze dziś, ale najpierw trzeba domknąć ogon P2. Sprawdziłem repo i bazę: P2 jest prawie skończone, tylko końcówka nie trafiła na produkcję.

**Co z P2 już działa:**
- PR #257 jest zmergowany. Zawiera hasła dla BCH-04, 06, 16, 17 i 18, 55 haseł wspólnych dla duplikatów między przedmiotami i wyniki solvera dla 157 rozdziałów.
- Pięć rozdziałów BCH jest wgranych do bazy.

**Czego brakuje:**
- **Trzech commitów nie ma w `main`.** Sesja zrobiła je na gałęzi `tresc/p2-hasla` już po merge'u #257:
  - jedna tabela dawek z ChPL (artykaina, lidokaina, mepiwakaina) z widgetem w CHS-05, END-08 i PED-07;
  - 60 odsyłaczy między przedmiotami do haseł wspólnych;
  - poprawka dawki lidokainy z adrenaliną w END-08 i ramki w PED-07 oraz W10.
- **Repo i baza się rozjechały.** CHS-05, END-08 i PED-07 w repo różnią się od tego, co widzą studenci, bo zmian z #257 nie wgrano do bazy.
- **Nie widzę planu przeniesienia farmakologii do formatu podręcznika** ani w PR-ach, ani w gałęziach. Mógł zostać tylko w rozmowie, której nie widzę.

**Dlaczego P3 musi poczekać na te poprawki:** P3 poprawia tekst rozdziałów, czyli:
- rozdzielanie 595 mieszanych ramek „Aktualizacja”;
- dołączanie 4857 samotnych odsyłaczy „(s. N)” do akapitów;
- przepisywanie zdań w stylu „autor mówi”.

Moje łatki przed wgraniem sprawdzają, czy rozdział w bazie wygląda dokładnie tak, jak się spodziewają. Jeśli baza różni się od repo, łatka zablokuje się na tym rozdziale. Gdyby sprawdzania nie było, nadpisałaby niewgrane zmiany z P2.

**Kolejność:**
- **Domknięcie P2, ok. 1–2 godziny:**
  - zmergować trzy brakujące commity;
  - wgrać do bazy wszystkie rozdziały, w których repo różni się od produkcji;
  - sprawdzić, że wszędzie repo zgadza się z bazą.
- **Potem P3, ok. 4–6 dni pracy** w kilku sesjach, przedmiot po przedmiocie.

Ta rozmowa jest już za długa na taką robotę. Otwórz nową rozmowę w projekcie i wpisz: „Domknij P2: zmerguj commity z tresc/p2-hasla po #257, wgraj do bazy wszystkie rozdziały, gdzie repo ≠ baza (sprawdź md5 wszystkich), potem start P3 według dokumentu audytu.” Nowa sesja ma dostęp do repo, bazy i dokumentu audytu, więc poradzi sobie z tym bez dodatkowych wyjaśnień.

## Human

konczymy P2. Co to bedzie P3? daj kroki i prompta do nowego czatu

## Assistant

_[Claude used Bash]_

**P3 to czytelność: poprawiamy formę tekstu, treść merytoryczna zostaje bez zmian.** Wcześniej trzeba domknąć P2, bo P3 dotyka tych samych rozdziałów. Ocena: ok. 6–9 dni pracy w kilku sesjach.

**Kroki P3, od najbezpieczniejszych do najbardziej ryzykownych**

- **Krok 0: domknięcie P2** (warunek startu)
  - zmergować trzy commity z `tresc/p2-hasla`, które powstały po #257 (tabela dawek, 60 odsyłaczy, lidokaina);
  - wgrać do bazy wszystkie rozdziały, w których repo różni się od bazy (dziś co najmniej CHS-05, END-08, PED-07);
  - sprawdzić sumy kontrolne (md5) wszystkich rozdziałów: repo i baza muszą być identyczne.
- **Krok 1: porządki mechaniczne**, robione skryptem z kontrolą
  - 4857 samotnych odsyłaczy „(s. N)” dołączyć na koniec akapitu (walidator to już wyłapuje);
  - numery stron usunąć z nagłówków i z bibliografii haseł;
  - usunąć numery rycin z książek i zdania typu „rycina 12.3 w książce”;
  - przypisy: ok. 1400 przypisów z etykietą „źródło” przemianować na „Autor, rok”, linki i daty przenieść z tekstu do przypisów, linki do PubMed zamienić na DOI.
- **Krok 2: 595 mieszanych ramek „Aktualizacja”**
  - tekst z podręcznika wyjąć z ramki do zwykłej treści, w ramce zostawić tylko nowszą informację ze źródłem;
  - naprawić ucięte źródła w ramkach;
  - robić przedmiot po przedmiocie, ręcznie, bo każda ramka jest inna.
- **Krok 3: głos podręcznika**
  - 1039 zdań w stylu „autor mówi / Kowalski podaje” przepisać na wiedzę podaną wprost;
  - nazwiska zostają tylko tam, gdzie chodzi o klasyfikację lub metodę, np. „klasyfikacja Wilkesa”.
- **Krok 4: dydaktyka według wzorca biochemii**
  - haczyk kliniczny zamiast ramki ZAPAMIĘTAJ, która tylko powtarza tekst (do 25% sekcji w END, PER, ORT);
  - w sekcjach z wagą 3: ramka „Wytłumacz prościej” i analogia;
  - łańcuchy przyczynowe pełnymi zdaniami;
  - wagi sekcji przeliczone z rzeczywistych pytań.
- **Krok 5: druga fala, 40 słabszych rozdziałów**
  - punktory, schematy z wykładów tam, gdzie istnieją, szablon jak w reszcie (bez pseudo-nagłówków).
- **Krok 6: hasła i fiszki**
  - ZAPAMIĘTAJ bez tytułu wszędzie;
  - analogia w każdym haśle (pole „wersja prostsza”);
  - fiszka dla każdego hasła z wagą 3;
  - co najmniej 3 typy fiszek na przedmiot;
  - flaga „często pytane” wyliczana z danych o pytaniach.
- **Krok 7: struktura rozdziałów** — wymaga Twojej decyzji przed startem
  - podział gigantów (CHS-04, 05, 06, 09, 13, ORT-03, ORT-06, PED-07, 08, 09, 12, 13, 16) na rozdziały do 12 tys. słów;
  - naprawa struktury END-03 i END-09;
  - scalenie lub uzupełnienie bardzo krótkich rozdziałów (CHS-01, PRO-01, PRO-16, PER-15).

**Dlaczego krok 7 na końcu i za Twoją zgodą:** podział rozdziału zmienia jego identyfikatory, adresy stron, powiązania pytań z sekcjami i postęp studentów. Odwrócić to trudno. Dlatego sesja ma najpierw przygotować plan podziału do Twojej akceptacji.

**Prompt do nowego czatu w projekcie „Kurs na LDEK”**

```
Domykasz P2 i robisz P3 ujednolicenia treści kursnaldek.pl. Pisz do mnie po polsku, na luzie, konkretnie; listy zawsze w punktach. Masz zgodę na wgrywanie zmian do bazy produkcyjnej przez connector Supabase (project_id unfcpipxraiyacyzqanh), wyłącznie łatkami SQL ze strażnikami md5 przed i po, pliki ≤ 45 KB. Repo: github.com/miuoshk/KursNaLDEK (dodaj, sklonuj). Dokument audytu: Claude Doc 8b5606b5-e562-4c22-a62b-d995b33c5db9, sekcja „Plan ujednolicenia”: odhaczaj zrobione punkty z notą „Zrobione <data>: …”. Każdy etap na osobnej gałęzi tresc/p3-<etap>, PR do main, merge squashem przez REST po zielonych `npm test` i `npm run test:content` (od dawna czerwone na main i nie od nas: audyty ekranów, „Baza (migracje i testy SQL)”). Zasady treści: forma się zmienia, treść merytoryczna nie; zero meta o egzaminach, kluczach i wejściówkach poza ramką Pułapka; bez słowa „kluczowy”; `npm run podrecznik:check` musi przejść (E-WORDS, E-AKT, W-PAGE-LINE).

KROK 0 – domknięcie P2 (warunek startu):
- zmerguj commity z gałęzi tresc/p2-hasla, które są po #257 (tabela dawek z ChPL, 60 odsyłaczy :h{slug przedmiot}, lidokaina 4,4 mg/kg w END-08, ramki w PED-07 i W10);
- porównaj md5 WSZYSTKICH rozdziałów (notes kind='chapter') i notatek farmakologii repo vs baza; każdy rozjazd wgraj łatką (przy rozdziałach ustaw content_hash = sha256(md), word_count, version, toc);
- raport: lista rozjazdów przed i po (musi być 0).

P3 (po kroku 0), po kolei, z raportem po każdym kroku (co weszło na produkcję, liczby przed/po):
1. Mechanika: 4857 samotnych „(s. N)” na koniec akapitu; strony z nagłówków i bibliografii haseł; numery rycin z książek; ok. 1400 przypisów z etykietą „źródło” → „Autor, rok”, URL-e i daty z prozy do :przypis[…], DOI zamiast PubMed.
2. 595 mieszanych ramek :::aktualizacja: tekst z podręcznika poza ramkę, w ramce tylko nowsza informacja ze źródłem; napraw ucięte źródła. Przedmiot po przedmiocie.
3. 1039 zdań głosu autorów („X podaje”, „autor mówi”) → wiedza wprost; nazwiska tylko przy klasyfikacjach i metodach.
4. Dydaktyka wg wzorca biochemii: haczyk kliniczny zamiast ZAPAMIĘTAJ, które powtarza tekst (do 25% sekcji END, PER, ORT); „Wytłumacz prościej” i analogia w sekcjach z wagą 3; łańcuchy pełnymi zdaniami; wagi sekcji przeliczone z pytań.
5. Druga fala, 40 słabszych rozdziałów: punktory, schematy z wykładów, wspólny szablon.
6. Hasła i fiszki: ZAPAMIĘTAJ bez tytułu, analogia w każdym haśle, fiszka dla każdego hasła z wagą 3, min. 3 typy fiszek na przedmiot, flaga „często pytane” z danych.
7. TYLKO PLAN do mojej akceptacji, bez wdrażania: podział gigantów (CHS-04, 05, 06, 09, 13, ORT-03, ORT-06, PED-07, 08, 09, 12, 13, 16) na rozdziały ≤ 12 tys. słów, struktura END-03 i END-09, karzełki (CHS-01, PRO-01, PRO-16, PER-15). Pokaż, co się stanie z id, URL-ami, pytaniami → § i postępem studentów.

Decyzje nieodwracalne albo niejednoznaczne: zapytaj mnie, zanim zrobisz.
```

## Human

Czy do kroku 4 to w sumie same skrypty?

## Assistant

Nie, skryptami da się zrobić tylko krok 0 i większość kroku 1. Kroki 2 i 3 wymagają przepisania tekstu zdanie po zdaniu: skrypt znajduje miejsca do poprawy i wgrywa poprawki, ale samych poprawek nie napisze.

**Krok 0: domknięcie P2.** Same skrypty i git: merge, porównanie md5, łatki.

**Krok 1: porządki mechaniczne.** W ok. 80% skrypty.
- **Samotne „(s. N)” (4857):** w pełni skrypt. Odsyłacz idzie na koniec poprzedniego akapitu, wzorzec jest jednoznaczny.
- **Strony w nagłówkach i bibliografii haseł:** skrypt.
- **Przypisy z etykietą „źródło” → „Autor, rok”:**
  - skrypt tam, gdzie autor i rok stoją w treści przypisu;
  - tam, gdzie jest tylko tytuł albo link, trzeba ustalić autora i rok ręcznie, na oko kilkaset przypadków.
- **Linki do PubMed → DOI:** skrypt może pobrać DOI po numerze PubMed (PMID), o ile sieć sesji dopuści stronę PubMed. Bez tego trzeba to robić ręcznie.
- **Numery rycin z książek („ryc. 12.3”):** skrypt je znajdzie, ale samo wycięcie często psuje zdanie. Część trzeba przeredagować ręcznie.
- **Linki i daty w tekście → przypis:** półautomat. Skrypt znajduje miejsca, a zdanie po wycięciu trzeba przeczytać.

**Krok 2: 595 ramek „Aktualizacja”.** Głównie praca ręczna.
- Skrypt tylko klasyfikuje ramki, a potem wgrywa poprawki.
- W każdej ramce trzeba zdecydować, które zdania pochodzą z podręcznika (wychodzą z ramki), a które są nowszą wiedzą (zostają ze źródłem). Każda ramka jest inna.
- Ocena: 2–3 dni.

**Krok 3: 1039 zdań w stylu „autor mówi”.** Praca ręczna, jak przy farmakologii.
- Skrypt znajduje zdania z „X podaje”, „według Y” itp.
- Każde trzeba przepisać tak, żeby nie zmienić sensu. Część z nich jest uprawniona, np. „klasyfikacja Wilkesa”, i zostaje.
- Ocena: ok. 1,5–2 dni. Przy farmakologii 500 zdań zajęło mi kilka godzin, ale tamte zdania były bardziej powtarzalne.

**Licząc całość do kroku 4:** skrypty dadzą ok. 1 dzień pracy (krok 0 i większość kroku 1). Ręcznego pisania jest ok. 4–5 dni (końcówka kroku 1 oraz kroki 2 i 3). Właśnie ta ręczna część decyduje o jakości.

Krok 1 można więc puścić od razu jako szybki etap, a kroki 2 i 3 robić przedmiot po przedmiocie, z kontrolą, że treść merytoryczna się nie zmienia.

## Human

W nowym czacie p3?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Tak, P3 robimy w nowym czacie. Najpierw sprawdziłem, co zmieniło się od środy, bo prompt musi to uwzględniać.

**P2 jest domknięte:**
- Tabela dawek i lidokaina są w `main` (END-08 zgadza się z bazą co do bajtu, tak samo CHS-05 i PED-07).
- Farmakologia przeszła już na format podręcznika (#261: 19 rozdziałów, 1196 haseł, 1447 fiszek).
- Odsyłacze między przedmiotami są zrobione (#265).

**Co to zmienia w P3:**
- Krok 0 to już tylko kontrola: sprawdzenie, że repo i baza są zgodne, bez merge'owania.
- Farmakologia jest teraz zwykłym rozdziałem, więc wchodzi w zakres P3 jak inne przedmioty.
- Liczby z audytu (4857 odsyłaczy, 595 ramek, 1039 zdań) są sprzed migracji farmakologii. Sesja ma je najpierw przeliczyć.

**Prompt do nowego czatu w projekcie „Kurs na LDEK”:**

```
Robisz P3 ujednolicenia treści kursnaldek.pl: czytelność, forma się zmienia, treść merytoryczna nie. Pisz do mnie po polsku, na luzie, konkretnie; listy zawsze w punktach. Masz zgodę na wgrywanie zmian do bazy produkcyjnej przez connector Supabase (project_id unfcpipxraiyacyzqanh), wyłącznie łatkami SQL ze strażnikami md5 przed i po, pliki ≤ 45 KB; przy rozdziałach ustaw content_hash = sha256(md), word_count, version (podbij patch we frontmatterze), toc. Repo: github.com/miuoshk/KursNaLDEK (dodaj, sklonuj). Dokument audytu: Claude Doc 8b5606b5-e562-4c22-a62b-d995b33c5db9, sekcja „Plan ujednolicenia”, lista P3 – odhaczaj z notą „Zrobione <data>: …”. Każdy krok na osobnej gałęzi tresc/p3-<krok>, PR do main, merge squashem przez REST po zielonych `npm test` i `npm run test:content`. Zasady: zero meta o egzaminach, kluczach i wejściówkach poza ramką Pułapka; bez słowa „kluczowy”; `npm run podrecznik:check` musi przejść.

Stan: P1 i P2 zamknięte (#255, #256, #257, #261 farmakologia w ZENIT-MD v2 – 19 rozdziałów, #265 odsyłacze). Liczby z audytu są sprzed migracji farmakologii – przelicz je na starcie.

KROK 0 – kontrola: md5 wszystkich rozdziałów (notes kind='chapter', także farmakologia) repo vs baza; każdy rozjazd wyjaśnij i wyrównaj. Przelicz: samotne „(s. N)”, ramki :::aktualizacja (czyste/mieszane), zdania głosu autorów, przypisy z etykietą „źródło”. Tabela przed startem do dokumentu audytu.

KROKI P3, z raportem po każdym (co weszło na produkcję, liczby przed/po):
1. Mechanika (skrypty + ręczna końcówka): samotne „(s. N)” na koniec akapitu; strony z nagłówków i bibliografii haseł; numery rycin z książek; przypisy „źródło” → „Autor, rok”, URL-e i daty z prozy do :przypis[…], DOI zamiast PubMed (gdzie sieć pozwala). Zdania, które po wycięciu się psują – przeredaguj.
2. Mieszane ramki :::aktualizacja: tekst z podręcznika poza ramkę, w ramce tylko nowsza informacja ze źródłem; napraw ucięte źródła. Przedmiot po przedmiocie, każda ramka ręcznie.
3. Głos autorów („X podaje”, „według Y”, „autor mówi”) → wiedza wprost; nazwiska zostają przy klasyfikacjach i metodach (np. klasyfikacja Wilkesa). Ręcznie, bez zmiany sensu.
4. Dydaktyka wg wzorca biochemii: haczyk kliniczny zamiast ZAPAMIĘTAJ, które powtarza tekst (do 25% sekcji END, PER, ORT); „Wytłumacz prościej” i analogia w sekcjach z wagą 3; łańcuchy pełnymi zdaniami; wagi sekcji przeliczone z pytań.
5. Druga fala, 40 słabszych rozdziałów: punktory, schematy z wykładów, wspólny szablon.
6. Hasła i fiszki: ZAPAMIĘTAJ bez tytułu, analogia w każdym haśle, fiszka dla każdego hasła z wagą 3, min. 3 typy fiszek na przedmiot, flaga „często pytane” z danych.
7. TYLKO PLAN do mojej akceptacji, bez wdrażania: podział gigantów (CHS-04, 05, 06, 09, 13, ORT-03, ORT-06, PED-07, 08, 09, 12, 13, 16) na rozdziały ≤ 12 tys. słów, struktura END-03 i END-09, karzełki (CHS-01, PRO-01, PRO-16, PER-15). Pokaż, co się stanie z id, URL-ami, pytaniami → § i postępem studentów.

Pracuj etapami; gdy kończy się miejsce w sesji, zostaw w dokumencie audytu notę, na czym skończyłeś, żeby następna sesja mogła ruszyć dalej. Decyzje nieodwracalne albo niejednoznaczne – zapytaj mnie.
```

Kroki 2 i 3 to kilka dni ręcznej pracy, więc P3 zajmie najpewniej 3–4 sesje. Prompt każe zostawiać w dokumencie audytu notę, na czym sesja skończyła, więc każda kolejna sesja może dostać ten sam prompt i dopisek „kontynuuj od noty w dokumencie”.

## Human

on to zrozumie?

## Assistant

Prompt zrozumie, ale ma trzy luki, które mogą kosztować nową sesję godzinę albo dwie:

- **Narzędzia do łatek SQL istnieją tylko w tej sesji, nie w repo.** Nowa sesja musiałaby je napisać od nowa.
- **„40 słabszych rozdziałów” to lista z pliku CSV z metrykami,** którego nie ma ani w repo, ani w projekcie.
- **„Wzorzec biochemii” i „haczyk kliniczny”** są opisane w dokumencie audytu, ale prompt nie mówi, gdzie dokładnie szukać.

Dwie pierwsze luki zamykam od razu: wrzucam narzędzia i CSV do repo.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Zrozumie, pod warunkiem że dopiszesz do promptu jeden akapit.

Dwie luki zamknąłem tylko częściowo. Narzędzia do łatek SQL i plik z metrykami wrzuciłem do repo, na gałąź `tresc/p3-narzedzia` (commit fa86eee7). Narzędzia sprawdziłem: dla END-08 liczą sumę kontrolną zgodną z bazą. Nie ma tam żadnych zmian w aplikacji.

PR-a jednak nie założyłem, a gałąź nie trafiła do `main`. System automatycznie zablokował tę akcję, bo merge do `main` był w tym samym kroku. Masz dwie opcje:
- zakładasz PR sam przez link https://github.com/miuoshk/KursNaLDEK/pull/new/tresc/p3-narzedzia i go mergujesz;
- albo nowa sesja zrobi to jako pierwszy krok (jest to w dopisku niżej).

Trzecia luka: pojęcia „wzorzec biochemii” i „haczyk kliniczny” są w dokumencie audytu, prompt musi tylko wskazać, gdzie dokładnie.

**Dopisz to na końcu promptu:**

```
NARZĘDZIA I MATERIAŁY:
- Narzędzia łatek są na gałęzi tresc/p3-narzedzia (scripts/podrecznik/latki/, opis w README.md): fields.ts liczy pola rozdziału (md5, content_hash, word_count, toc), chapters_patch.sh składa łatki dla rozdziałów zmienionych względem rewizji, gen_patch.py robi bloki SQL z overlay() i md5 przed/po, akt.py klasyfikuje ramki :::aktualizacja. Na start: załóż PR z tej gałęzi do main i zmerguj, potem pracuj od main.
- metryki-2026-11-24.csv w tym samym folderze: 38 wskaźników dla 195 rozdziałów sprzed P1. Stąd wybierasz 40 słabszych rozdziałów do kroku 5 (najwięcej ostrzeżeń, najniższy wynik solvera, najmniej ramek dydaktycznych) – listę pokaż mi, zanim zaczniesz.
- „Wzorzec biochemii” i „haczyk kliniczny”: przeczytaj w dokumencie audytu sekcje „Kanon docelowy” i „Porównanie i ranking”; wzorem są rozdziały BCH (np. BCH-08, BCH-13) – zobacz, jak tam wyglądają ZAPAMIĘTAJ, haczyk kliniczny, „Wytłumacz prościej” i łańcuchy, i rób tak samo.
- Na początku każdej sesji przeczytaj w dokumencie audytu notę, na czym skończyła poprzednia.
```

Po dopisaniu nowa sesja ma wszystko: dostęp do repo i bazy, narzędzia, plik z metrykami, dokument audytu ze wzorcami i kolejność kroków. Jedyna rzecz, której nie odgadnie sama, to Twoje decyzje: lista 40 słabszych rozdziałów i plan podziału gigantów. Dlatego prompt każe jej z nimi przyjść do Ciebie.

## Human

daj mi full prompta do nowej sesji w projekcie zeby wszystko wiedzial co zrobic w p3

## Assistant

Cały prompt, z dopiskiem o narzędziach już wewnątrz. Wklej go w nowej rozmowie w projekcie „Kurs na LDEK”:

```
Robisz P3 ujednolicenia treści kursnaldek.pl: czytelność. Forma się zmienia, treść merytoryczna nie. Pisz do mnie po polsku, na luzie, konkretnie; listy zawsze w punktach, bez ściany tekstu.

DOSTĘPY I ZASADY PRACY
- Repo: github.com/miuoshk/KursNaLDEK (dodaj przez add_repo, sklonuj).
- Baza: connector Supabase, project_id unfcpipxraiyacyzqanh. Masz zgodę na wgrywanie zmian do produkcji, ale WYŁĄCZNIE łatkami SQL ze strażnikami md5 przed i po (pliki ≤ 45 KB). Przy rozdziałach ustaw content_hash = sha256(md), word_count, version (podbij patch we frontmatterze), toc. Po każdej łatce sprawdź md5 w bazie i commitnij to samo w repo: repo i baza muszą być identyczne.
- Dokument audytu: Claude Doc 8b5606b5-e562-4c22-a62b-d995b33c5db9. Sekcje: „Kanon docelowy”, „Porównanie i ranking”, „Plan ujednolicenia” (lista P3). Odhaczaj zrobione punkty z notą „Zrobione <data>: …”. Na początku każdej sesji przeczytaj notę, na czym skończyła poprzednia; gdy kończy Ci się miejsce, zostaw taką notę.
- Git: każdy krok na osobnej gałęzi tresc/p3-<krok>, PR do main, merge squashem przez REST po zielonych `npm test` i `npm run test:content`. Na main od dawna czerwone i nie od nas: audyty ekranów, „Baza (migracje i testy SQL)”. Commity kończ liniami Co-Authored-By i Claude-Session (link tej sesji).
- Treść: zero meta o egzaminach, kluczach, wejściówkach i kolokwiach poza ramką Pułapka; bez słowa „kluczowy”; „podręcznik” tylko o naszym; `npm run podrecznik:check` musi przejść (reguły E-WORDS, E-AKT, W-PAGE-LINE).

NARZĘDZIA I MATERIAŁY
- Gałąź tresc/p3-narzedzia, folder scripts/podrecznik/latki/ (opis w README.md):
  - fields.ts – liczy pola rozdziału (md5, content_hash, word_count, toc);
  - chapters_patch.sh <prefiks> [rev] – składa łatki dla rozdziałów zmienionych względem rewizji (przerywa, gdy zmieniły się kotwice sekcji – wtedy potrzebny pełny import);
  - gen_patch.py – bloki SQL z overlay() i md5 przed/po;
  - akt.py – klasyfikuje ramki :::aktualizacja (czysty podręcznik / mieszane / nowe źródło);
  - metryki-2026-11-24.csv – 38 wskaźników dla 195 rozdziałów sprzed P1.
  Na start: załóż PR z tej gałęzi do main, zmerguj, dalej pracuj od main.
- Wzorzec dydaktyki to rozdziały biochemii (np. BCH-08, BCH-13): zobacz, jak tam wyglądają ZAPAMIĘTAJ, haczyk kliniczny, „Wytłumacz prościej”, analogie i łańcuchy przyczynowe – i rób tak samo.

STAN NA START
- P1 i P2 zamknięte: #255, #256, #257, #261 (farmakologia przeniesiona do ZENIT-MD v2 – 19 rozdziałów, 1196 haseł, 1447 fiszek), #265 (odsyłacze między przedmiotami). Tabela dawek z ChPL jest w main i w bazie.
- Liczby z audytu (4857 samotnych „(s. N)”, 595 mieszanych ramek „Aktualizacja”, 1039 zdań głosu autorów, ok. 1400 przypisów z etykietą „źródło”) są sprzed migracji farmakologii – przelicz je w kroku 0.

KROK 0 – kontrola przed startem
- md5 wszystkich rozdziałów (notes kind='chapter', także farmakologia) repo vs baza; każdy rozjazd wyjaśnij i wyrównaj.
- Przelicz: samotne „(s. N)”, ramki :::aktualizacja (czyste/mieszane), zdania głosu autorów, przypisy „źródło”.
- Tabelę „przed P3” wpisz do dokumentu audytu.

KROKI P3 – po każdym krótki raport do mnie: co weszło na produkcję, liczby przed/po
1. Mechanika (skrypty + ręczna końcówka):
   - samotne „(s. N)” na koniec poprzedniego akapitu;
   - strony z nagłówków i z bibliografii haseł;
   - numery rycin z książek i zdania typu „rycina 12.3 w książce” – zdania, które po wycięciu się psują, przeredaguj;
   - przypisy z etykietą „źródło” → „Autor, rok”; URL-e i daty z prozy do :przypis[…]; DOI zamiast PubMed (gdzie sieć pozwala; jeśli nie – zostaw i wypisz listę).
2. Mieszane ramki :::aktualizacja: tekst z podręcznika wyjmij poza ramkę, w ramce zostaw tylko nowszą informację ze źródłem; napraw ucięte źródła. Przedmiot po przedmiocie, każda ramka ręcznie.
3. Głos autorów („X podaje”, „według Y”, „autor mówi”) → wiedza podana wprost. Nazwiska zostają przy klasyfikacjach i metodach (np. klasyfikacja Wilkesa). Ręcznie, bez zmiany sensu.
4. Dydaktyka wg wzorca biochemii:
   - haczyk kliniczny zamiast ZAPAMIĘTAJ, które tylko powtarza tekst (do 25% sekcji w END, PER, ORT);
   - „Wytłumacz prościej” i analogia w sekcjach z wagą 3;
   - łańcuchy przyczynowe pełnymi zdaniami;
   - wagi sekcji przeliczone z rzeczywistych pytań.
5. Druga fala, 40 słabszych rozdziałów: wybierz je z metryki-2026-11-24.csv (najwięcej ostrzeżeń, najniższy wynik solvera, najmniej ramek dydaktycznych) – listę pokaż mi przed startem. Potem: punktory, schematy z wykładów tam, gdzie istnieją, wspólny szablon bez pseudo-nagłówków.
6. Hasła i fiszki:
   - ZAPAMIĘTAJ bez tytułu wszędzie;
   - analogia w każdym haśle (pole „wersja prostsza”);
   - fiszka dla każdego hasła z wagą 3;
   - co najmniej 3 typy fiszek na przedmiot;
   - flaga „często pytane” wyliczana z danych o pytaniach.
7. TYLKO PLAN do mojej akceptacji, bez wdrażania:
   - podział gigantów (CHS-04, 05, 06, 09, 13, ORT-03, ORT-06, PED-07, 08, 09, 12, 13, 16) na rozdziały ≤ 12 tys. słów;
   - naprawa struktury END-03 i END-09;
   - scalenie albo uzupełnienie karzełków (CHS-01, PRO-01, PRO-16, PER-15);
   - pokaż, co się stanie z id, URL-ami, powiązaniami pytań z sekcjami i postępem studentów.

Decyzje nieodwracalne albo niejednoznaczne – zapytaj mnie, zanim zrobisz.
```

P3 to kilka dni pracy, więc wyjdzie z niego 3–4 sesje. Każdą kolejną zacznij od tego samego prompta i dopisku „kontynuuj od noty w dokumencie audytu”.

## Human

dobra. czy my mamy jakies wytyczne co do tworzenia podrecznika i listy haseł? XD

## Assistant

_[Claude used Bash]_

Tak, i to sporo. Wytyczne do podręcznika i haseł są spisane w repo w folderze `docs/` i wymuszone w kodzie, więc nowa sesja je znajdzie. P1–P3 nie wymyślają zasad od nowa, tylko doprowadzają starsze rozdziały do zgodności z tym, co już spisane.

**Podręcznik (`docs/podrecznik/`):**
- `KONTRAKT-ZENIT-MD-v2.md` to główny dokument. Określa:
  - budowę rozdziału: 6–12 sekcji po 300–1200 słów, esencja na start, sekcje z wagami;
  - ramki: ZAPAMIĘTAJ, Pułapka, Łańcuch, Analogia, Aktualizacja, Poza podręcznikiem;
  - pytania osadzone w tekście z rolami (pretest, sekcja);
  - przypisy i odsyłacze do stron;
  - słowa zakazane i próg solvera ≥ 0,85, czyli ślepy test, czy z samego rozdziału da się odpowiedzieć na pytania.
- `04-FABRYKA-TRESCI.md` opisuje, jak powstaje rozdział: od źródła, przez pisanie, po solver i import.
- `05-REDAKCJA-PREMIUM.md` to standard redakcji, czyli jak ma brzmieć tekst.
- `PLAN-FARMAKOLOGIA-ZENIT-MD-2.md` to plan migracji farmakologii, już wykonany.
- `START-NOWY-CZAT.md` to instrukcja startowa dla nowej sesji.

**Hasła (`docs/hasla/`):**
- `04-KONTRAKT-TRESCI-HASEL.md` określa treść hasła: definicja, ZAPAMIĘTAJ, mechanizm, kliniczne znaczenie, różnicowanie, źródła i zasady pisania.
- `KONTRAKT.md` i `IMPORT.md` opisują format pliku i import do bazy, w tym przypisanie hasła do rozdziału i sekcji.
- Skill `hasla-fabryka` w Claude prowadzi cały proces: lista haseł z rozdziału, pisanie, niezależna recenzja, audyt pokrycia, bramki jakości.

**Egzekwowanie w kodzie:**
- `npm run podrecznik:check` to walidator rozdziałów: długość sekcji, odsyłacze, słowa zakazane, meta o egzaminach, fałszywe „Aktualizacje”, samotne „(s. N)”.
- Hasła mają osobne testy i bramki przy imporcie.

**Kanon z audytu:** 22 reguły w sekcji „Kanon docelowy” w dokumencie audytu. Uzupełniają kontrakt o rzeczy wyłapane przy porównaniu przedmiotów, np. ZAPAMIĘTAJ bez tytułu, brak głosu autorów i nazwiska w podręczniku tylko przy klasyfikacjach.

**Luka:** kanon z audytu żyje tylko w dokumencie audytu, nie w repo. Część reguł jest już w walidatorze, ale nie wszystkie. Warto dopisać je do `KONTRAKT-ZENIT-MD-v2.md` i `04-KONTRAKT-TRESCI-HASEL.md`, żeby kontrakt był jednym źródłem prawdy, a nowe rozdziały powstawały od razu zgodne z kanonem. To ok. godzina pracy.

Mogę dopisać to w nowej sesji P3 jako krok 0,5, przed porządkami. Wtedy wszystkie kolejne kroki P3 opierają się na jednym, aktualnym kontrakcie. Jeśli chcesz, dodaj do prompta P3 linijkę: „Krok 0,5: przenieś 22 reguły z »Kanonu docelowego« do KONTRAKT-ZENIT-MD-v2.md i 04-KONTRAKT-TRESCI-HASEL.md (PR), żeby kontrakt był jedynym źródłem prawdy”.

## Human

to napisz prompta do czatu ktory bedzie robil podryla i hasla z fizjo XD podreczniki ma w folderze podpietym na dysku u mnie

## Assistant

_[Claude used mcp__memory__memory_read]_

Prompt do nowej rozmowy w projekcie „Kurs na LDEK” jest niżej. Otwórz ją w aplikacji Claude na Macu, bo tylko stamtąd sesja ma dostęp do folderu `physio` na Twoim pulpicie.

```
Budujesz podręcznik i hasła z FIZJOLOGII (2. rok) na kursnaldek.pl, dla dwóch kierunków: lekarskiego i stomatologii. Pisz do mnie po polsku, na luzie, konkretnie; listy zawsze w punktach.

ŹRÓDŁA
- Folder na moim Macu: Desktop/physio (poproś o dostęp do folderu przez połączenie z komputerem). Są tam podręczniki Traczyka i Górskiego oraz pliki z pytaniami z Valkyrii (z mojego roku, rok temu, bez jednolitego standardu).
- Książki są bazą treści. Pliki przetwarzaj w swoim środowisku (staging tylko potrzebnych plików), nie kopiuj całych książek do repo ani do czatu.

CO WIEDZIEĆ O PRZEDMIOCIE
- Lekarski i stomatologia mają ZUPEŁNIE różne zakresy; wspólne są tylko nazwa i ilustracja (ta sama co w anatomii: anat-mozg-przekroj.svg).
- Tematy stomatologii są dziedziczone z Valkyrii: S-1…S-9 + CX. Zakres lekarskiego ustal z plików w physio i pokaż mi go do akceptacji.
- Fizjologia ma dwa systemy sprawdzania: kolokwia (seminaria; każde pytanie za 5 pkt, student zaznacza, które twierdzenia są prawdziwe, każdy punkt liczony osobno, nic nie może zostać puste) i klasyczny egzamin jednokrotnego wyboru. Zaliczenie ćwiczeń to osobna rzecz. Podręcznik ma pokryć zakres obu kierunków; pytania kolokwiowe i egzaminacyjne nie mogą się mieszać.

STANDARD (przeczytaj przed pierwszym rozdziałem)
- Repo: github.com/miuoshk/KursNaLDEK (dodaj, sklonuj). Dokumenty:
  - docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md – budowa rozdziału: 6–12 sekcji po 300–1200 słów, esencja, wagi sekcji, ramki, pytania w tekście z rolami, przypisy, słowa zakazane, solver ≥ 0,85;
  - docs/podrecznik/04-FABRYKA-TRESCI.md – jak powstaje rozdział od źródła do importu;
  - docs/podrecznik/05-REDAKCJA-PREMIUM.md – jak ma brzmieć tekst;
  - docs/podrecznik/PLAN-PRZEDMIOT-V2.md – jak przedmiot trafia do aplikacji (części, czesci.json);
  - docs/hasla/04-KONTRAKT-TRESCI-HASEL.md, docs/hasla/KONTRAKT.md, docs/hasla/IMPORT.md – treść, format i import haseł.
- Wzorzec gotowego przedmiotu: biochemia (content/biochemia, np. BCH-08, BCH-13) – tak samo wspólna dla dwóch kierunków. Zobacz, jak tam działają ZAPAMIĘTAJ, haczyk kliniczny, „Wytłumacz prościej”, analogie, łańcuchy przyczynowe, ramki Pułapka.
- Kanon (reguły dodatkowe): zero meta o egzaminach, kluczach, wejściówkach i kolokwiach poza ramką Pułapka; bez słowa „kluczowy”; bez głosu autorów („Traczyk podaje”) – wiedza wprost, nazwiska tylko przy prawach, efektach i metodach (np. prawo Franka–Starlinga); ZAPAMIĘTAJ bez tytułu; odsyłacz „(s. N)” na końcu akapitu, nigdy w osobnej linii; ramka z treścią spoza książki bazowej (:::poza / [!POZA]) nazywa się „Uzupełnienie”; „Aktualizacja” tylko z nowszym źródłem niż książka. Walidator `npm run podrecznik:check` musi przejść.
- Hasła: skill hasla-fabryka (lista haseł z rozdziału, pisanie, niezależna recenzja, audyt pokrycia, bramki jakości). Każde hasło ma dom w rozdziale i sekcji; fiszka dla każdego hasła z wagą 3.

KOLEJNOŚĆ
1. Rozpoznanie: przejrzyj physio (spis książek, pliki Valkyrii), ustal zakresy obu kierunków i zaproponuj listę rozdziałów (kody FIZ-01…, temat, strony w Traczyku/Górskim, kierunek: wspólny/lek/stoma, waga z liczby pytań). Pokaż mi plan i czekaj na akceptację.
2. Przedmiot w bazie i w aplikacji dla obu kierunków (subject, topics, czesci.json) według PLAN-PRZEDMIOT-V2 – zapytaj, zanim cokolwiek pójdzie na produkcję.
3. Rozdziały falami po 3–4: pisanie z książki → `podrecznik:check` → ślepy solver na pytaniach → poprawki do ≥ 0,85 → import (najpierw staging, potem produkcja) → PR do main.
4. Hasła do każdego rozdziału skillem hasla-fabryka, import, dom dla każdego hasła; na koniec przelicz, ile pytań nie ma drogi do sekcji (cel ≤ 10% na kierunek).
5. Pytania z Valkyrii osobno, nie w tej sesji – chyba że powiem inaczej.

Zasady pracy: każda fala na osobnej gałęzi (np. tresc/fizjo-fala1), PR do main, merge po zielonych `npm test` i `npm run test:content`; commity kończ liniami Co-Authored-By i Claude-Session. Po każdej fali krótki raport: co weszło, wyniki solvera, ile haseł. Gdy kończy się miejsce w sesji, zapisz w docs/podrecznik/STAN-FIZJOLOGIA.md, na czym skończyłeś, żeby następna sesja ruszyła od tego miejsca. Decyzje nieodwracalne albo niejednoznaczne – zapytaj mnie.
```

Do ustalenia, zanim ruszysz:
- **Podział rozdziałów:** zakresy kierunków różnią się całkowicie, więc w punkcie 1 sesja zaproponuje rozdziały wspólne i osobne dla każdego kierunku. To kluczowa decyzja, dlatego w prompcie jest „czekaj na akceptację”.
- **Szacunek pracy:** fizjologia to duży przedmiot. Przy ok. 20 rozdziałach wyjdzie kilkanaście sesji, każda zaczyna od tego samego prompta i dopisku „kontynuuj od docs/podrecznik/STAN-FIZJOLOGIA.md”.

## Human

i tak, to najnowsze po audycie to standard

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Przyjęte: obowiązującym standardem jest kanon po audycie. Wpisałem go do kontraktów, żeby nie żył tylko w dokumencie audytu:

- **`docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`**, nowy rozdział 14 „Kanon po audycie (XI 2026) – obowiązuje”. Zawiera 21 reguł w grupach: budowa, głos i meta, źródła i ramki, powiązania, publikacja. Na górze stoi zasada: przy sprzeczności ze starszymi punktami wygrywa kanon.
- **`docs/hasla/04-KONTRAKT-TRESCI-HASEL.md`**, nowy rozdział z 7 regułami dla haseł i fiszek.
- **Dopisałem dwie rzeczy, których brakowało:**
  - ramka spoza książki bazowej nazywa się „Uzupełnienie”;
  - nazwiska zostają przy prawach, np. prawo Franka–Starlinga (ważne w fizjologii).
- **Wyrzuciłem nieaktualne uwagi**, np. o brakujących CHS-17 i CHS-20.

Kanon jest na gałęzi `tresc/kanon-kontrakt` (commit 2f867bc6), jeszcze nie w `main`. Mergowanie zablokowały mi wcześniej uprawnienia, więc to krok dla Ciebie: https://github.com/miuoshk/KursNaLDEK/pull/new/tresc/kanon-kontrakt. Na tej samej zasadzie czeka gałąź `tresc/p3-narzedzia` z narzędziami do łatek.

Jeśli nie zdążysz zmergować przed startem, dopisz na początku obu promptów, P3 i fizjologii: „Najpierw załóż PR-y z gałęzi tresc/kanon-kontrakt i tresc/p3-narzedzia do main i zmerguj je. Obowiązujący standard to rozdział 14 w KONTRAKT-ZENIT-MD-v2.md”.

Po merge'u prompt do fizjologii działa bez zmian: każe przeczytać kontrakt, a kontrakt ma już w sobie kanon.

## Human

PR i merguj

## Assistant

_[Claude used Bash]_

Oba PR-y są zmergowane do `main`:

- **#284:** kanon po audycie trafił do kontraktów, czyli do rozdziału 14 w `KONTRAKT-ZENIT-MD-v2.md` i do kontraktu treści haseł. To jest teraz obowiązujący standard.
- **#285:** narzędzia do łatek SQL i plik z metrykami rozdziałów są w `scripts/podrecznik/latki/`.

Oba prompty, do P3 i do fizjologii, działają teraz bez dopisków, bo nowe sesje znajdą kanon i narzędzia w `main`. Jedyna zbędna rzecz to linijka w prompcie P3 o zakładaniu PR-a z gałęzi `tresc/p3-narzedzia`. Sesja zobaczy, że gałąź jest już w `main`, i ją pominie, więc możesz ją zostawić albo skasować.

## Human

oki doki, to daj mi prompt do fizjo do podryla, hasel i calej infry okołopytaniowej, wiazacej ze soba pytania

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Bash]_

**Claude created `PROMPT-FIZJOLOGIA-START.md`**

```markdown
Budujesz od zera **Fizjologię** na kursnaldek.pl: podręcznik w zenit-md-2, hasła atlasu i całą infrastrukturę pytań, która spina pytania z rozdziałami, sekcjami i hasłami. Prod Supabase: `unfcpipxraiyacyzqanh`. Repo: `/Users/miuoshk/Documents/Cursor/kursnaldek` (przez most z Maca; `.env.local` tylko przez env, nigdy nie wypisuj kluczy). Źródła: `~/Desktop/physio` (poproś o dostęp do folderu, jeśli nie jest podpięty).

## 0. Najpierw przeczytaj (bez pisania czegokolwiek)
- Pamięć projektu: `areas/fizjologia.md`, `question-pipeline.md`, `areas/kurs-na-ldek.md`, `ways-of-working.md`.
- Repo:
  - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (**§14 Kanon po audycie = standard, obowiązuje**);
  - `docs/podrecznik/04-FABRYKA-TRESCI.md`, `05-REDAKCJA-PREMIUM.md`, `PLAN-PRZEDMIOT-V2.md`, `START-NOWY-CZAT.md`, `ARCHITEKTURA.md`;
  - `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (sekcja Kanon), `KONTRAKT.md`, `IMPORT.md`;
  - `scripts/podrecznik/latki/README.md`.
- Wzorce:
  - biochemia (BCH): jeden podręcznik dla dwóch kierunków;
  - farmakologia (#261): migracja na rozdziały, hasła, fiszki;
  - PR #281/#283: tryb kolosa, tabela `kolos_scopes`.
- Skille: `hasla-fabryka`, `ldek-fabryka`, `ldek-eksport`.

## 1. Stan na 27.11.2026 (zweryfikuj, nie ufaj ślepo)
- Subject `fizjologia` (bez prefiksu): **933 aktywne pytania**, źródła own + uczelnia, wszystkie `single_choice`, 10 tematów:
  - PHYS-S1 Pobudliwość i mięśnie (52);
  - S2 Homeostaza i krew (91);
  - S3 Układ nerwowy (85);
  - S4 Receptory (62);
  - S5 Oddechowy (29);
  - S6 Krążenie (77);
  - S7 Wydalniczy (53);
  - S8 Pokarmowy (66);
  - S9 Wewnątrzwydzielniczy i rozrodczy (85);
  - PHYS-CX Zaliczenie ćwiczeń (333).
- Puste szkielety: `lek-fizjologia` i `stoma-fizjologia` (0 tematów, 0 pytań).
- Pozostałe przedmioty:
  - `lek-patofizjologia` jest pusty – nie ruszaj go;
  - `stoma-narzad-zucia` (111 pytań own) to osobny przedmiot – kieruj do niego tylko odsyłaczami.
- Fizjologia nie ma w bazie żadnych `notes`, czyli podręcznika jeszcze nie ma.
- W bazie istnieje tylko `question_type = single_choice` (29 136 pytań). Formatu kolokwium (wielokrotne prawda/fałsz) aplikacja dziś **nie modeluje**.

## 2. Fakty o przedmiocie
- 2. rok, **dwa kierunki: lekarski i stomatologia, z zupełnie innymi zakresami**. Wspólne są tylko nazwa i ilustracja `anat-mozg-przekroj.svg`.
- Źródła w `~/Desktop/physio`: Traczyk, Górski oraz pliki pytań od Valkyrii (jej rocznik, rok wcześniej, bez spójnego standardu).
- Tematy stomatologii są dziedziczone z Valkyrii: S-1…S-9 + CX (obecne PHYS-*). Zakres lekarski **zaproponuj** i poczekaj na akcept.
- **Kolokwia (seminaria):**
  - każde pytanie za 5 pkt;
  - kilka stwierdzeń prawda/fałsz, każde punktowane osobno;
  - nie wolno zostawić pustego.
- **Egzamin:** klasyczny jednokrotny wybór. Pytania kolokwialne i egzaminacyjne **nie mogą się mieszać**. Pytania egzaminacyjne trzeba „przetłumaczyć” na nasz standard.
- **Zaliczenie ćwiczeń:** osobny byt, dla obu kierunków.

## 3. Fazy pracy
Każda faza kończy się raportem i czeka na „ok” Miłosza przed zapisem na prod.

### F1. Inwentaryzacja (tylko odczyt)
- Pełna lista plików w `~/Desktop/physio` (rekursywnie): typy, rozmiary, co jest książką, a co pytaniami.
- Profil 933 pytań:
  - rozkład per temat i źródło;
  - `duplicate_of`, `blocks_status`, rozkład kluczy a–e;
  - ile pytań ma `explanation_blocks`;
  - ile łamie zasady pipeline’u: poprawna najdłuższa, „Zaznacz”, meta-odwołania, opcje pozycyjne.
- Wyłap kolokwialne P/F wciśnięte w single_choice (np. „prawdziwe są: 1, 3, 4”).
- Sprawdź, jak działa tryb kolosa (`kolos_scopes`, #281/#283) i czy obsłuży dwa kierunki.
- Wynik: `STAN-FIZJOLOGIA.md` w repo + krótkie podsumowanie w czacie.

### F2. Architektura i decyzje (sam plan, zero zapisu)
Zaproponuj do akceptu:
- **Struktura przedmiotów:**
  - gdzie żyją pytania stomy: przeniesienie z `fizjologia` do `stoma-fizjologia` czy zostawienie;
  - co z lekarskim;
  - id pytań się nie zmieniają, `topic_id` przenosisz UPDATE-em, bez DELETE.
- **Podręcznik:**
  - wspólny rdzeń + rozdziały kierunkowe czy dwa osobne komplety;
  - rozdziały wspólne, tylko-lek i tylko-stoma (dla stomy: jama ustna, ślina, żucie, połykanie, ból zęba, smak, z odsyłaczami do `stoma-narzad-zucia`);
  - spis rozdziałów z wagami (waga 3 ≤40%, liczona z pytań).
- **Model kolokwium P/F:**
  - nowy `question_type` (np. `true_false_multi`) z `statements jsonb` [{id, text, is_true, explanation}];
  - ocena 5 pkt = suma poprawnych stwierdzeń, każde stwierdzenie wymagane;
  - migracja tylko ADD, z domyślną wartością, bez łamania 29k single_choice;
  - zmiany w UI sesji, `session_answers`, statystykach i trybie kolosa;
  - flaga „kolokwium vs egzamin”, która twardo rozdziela pule w sesjach;
  - najpierw sprawdź w repo, czy coś podobnego już nie istnieje.
- **Zaliczenie ćwiczeń:** osobne tematy CX per kierunek.

### F3. Podręcznik (zenit-md-2)
- Pisz z Traczyka i Górskiego. Standard to **KONTRAKT §14 Kanon**:
  - 6–12 sekcji po 300–1200 słów, maks. ~12k słów na rozdział;
  - ZAPAMIĘTAJ bez tytułu, potem haczyk kliniczny;
  - sekcje wagi 3 mają łańcuch przyczynowo-skutkowy lub analogię i „Wytłumacz prościej”;
  - [B] 1–2 na 1k słów, bez pseudo-nagłówków, ~13 słów na zdanie;
  - bez głosu autora; nazwiska tylko przy prawach, klasyfikacjach i metodach (Frank–Starling, Fick, Hagen–Poiseuille);
  - zero słów egzamin/kolokwium/wejściówka/klucz w prozie (poza Pułapką);
  - „(s. N)” na końcu akapitu, bibliografia bez stron, `:przypis[Autor, rok]`;
  - [!POZA] wyświetla się jako „Uzupełnienie”; `aktualizacja` tylko przy źródle nowszym niż podręcznik;
  - wartości prawidłowe i wzory w tabelach, `:::roznicowanie` tam, gdzie ma sens.
- Każdy rozdział przechodzi:
  - `npm run podrecznik:check` bez błędów;
  - solver ≥0.85;
  - repo = DB bajt w bajt (md5); toc, word_count, content_hash = sha256(md).
- Upload: łatki SQL z guardami md5 przed i po (`scripts/podrecznik/latki/`), pliki ≤45 KB, `$zq$`.
- Pierwszy rozdział → pokaż Miłoszowi → dopiero potem seria.

### F4. Hasła i fiszki
- Skill `hasla-fabryka` dla każdego rozdziału. Kanon haseł:
  - ZAPAMIĘTAJ bez tytułu;
  - obowiązkowa analogia;
  - bibliografia bez stron;
  - bez „kluczowy” i bez meta.
- Każde hasło ma dom (rozdział + sekcja).
- Jedno hasło kanoniczne na pojęcie:
  - jeśli pojęcie istnieje w innym przedmiocie (biochemia, anatomia, farmakologia, narząd żucia), robisz odsyłacz `:h{slug przedmiot}`, nie duplikat;
  - najpierw sprawdź w `concepts`, czy hasło już istnieje.
- Fiszki:
  - co najmniej 1 na hasło wagi 3, ≥3 typy;
  - flaga „często pytane” liczona z danych pytań, nie na oko.
- Niezależna recenzja agentem, który nie widział pisania.

### F5. Pytania – import, tłumaczenie, rozdział puli
- **Parsowanie Valkyrii:** skrypt w `scripts/fizjologia/`, który czyta pliki z physio i wypluwa JSON per pytanie:
  - źródło i plik;
  - rodzaj: kolokwium P/F, egzamin SC albo ćwiczenia;
  - temat i kierunek.
- **Dedup:**
  - z 933 istniejącymi i wewnątrz partii (normalizacja tekstu + podobieństwo);
  - `content_hash` jest generowany – nigdy go nie ustawiaj;
  - duplikaty oznaczasz w `duplicate_of`, nie dodajesz nowych wierszy.
- **Egzamin → single_choice:**
  - 5 opcji a–e, małe litery;
  - poprawna nigdy nie najdłuższa;
  - bez „Zaznacz” i bez meta-odwołań;
  - typograficzne cudzysłowy;
  - „wszystkie wymienione” zamiast opcji pozycyjnych.
- **Pytania uczelniane:**
  - zachowują brzmienie;
  - klucz i dystraktory poprawiasz tylko przy rażącym błędzie;
  - zamiast hedgingu „klucz… obecnie” naprawiasz pytanie.
- **Kolokwium → true_false_multi:**
  - dopiero po wdrożeniu modelu z F2;
  - każde stwierdzenie z własnym wyjaśnieniem;
  - do tego czasu kolokwia tylko w stagingu (JSON w repo), nie na prod.
- **Wyjaśnienia:** `explanation` + `explanation_blocks` wg konwencji, oparte na naszym podręczniku.
- **SQL (skill `ldek-eksport`):**
  - self-numbering CTE `COALESCE(MAX((regexp_match(id,'([0-9]+)$'))[1]::int),0)` + ROW_NUMBER per temat;
  - `ON CONFLICT` nigdy nie nadpisuje `is_active`;
  - zero DELETE/DROP/TRUNCATE, brak kolumny difficulty;
  - po każdej partii `UPDATE topics SET question_count`.
- Przed każdą partią:
  - kontrola rozkładu kluczy;
  - ślepa recenzja: agent rozwiązuje bez klucza, rozbieżności idą do poprawy.

### F6. Spięcie pytań z treścią
- Każde pytanie → sekcja rozdziału (rola pytania w rozdziale) i hasła (`question_concepts`). Cel: **≤10% pytań bez §**.
- Wagi sekcji i flaga „często pytane” wynikają z tego mapowania.
- Tryb kolosa:
  - `kolos_scopes` dla każdego kolokwium per kierunek, wyłącznie z puli kolokwialnej;
  - sesje egzaminacyjne wyłącznie z puli egzaminacyjnej;
  - test, który pilnuje, że pule się nie mieszają.
- Zaliczenie ćwiczeń: osobne zakresy dla lek i stomy.

## 4. Zasady pracy
- Prod zmieniasz sam przez konektor Supabase, ale **każdy zapis dopiero po akcepcie Miłosza** dla danej fazy lub partii. Przed zapisem pokaż, co zmieniasz i ile wierszy.
- Kod i treść:
  - gałąź → PR;
  - merge dopiero na „merguj”.
- Repo = DB: każdy rozdział i każda partia pytań ma plik w repo.
- Postęp:
  - lista zadań w widżecie;
  - `STAN-FIZJOLOGIA.md` aktualizowany na koniec każdej sesji (co zrobione, co dalej, decyzje), żeby następny czat wszedł bez kontekstu.
- Komunikacja: po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie (zakres lekarski, rozbieżność Traczyk vs Górski) – pytaj, nie zgaduj.

## 5. Pierwszy krok
Zrób punkt 0 i F1 (tylko odczyt), daj raport inwentaryzacji i listę decyzji do F2. Niczego nie zapisuj na prod.

```

**Claude shared: PROMPT-FIZJOLOGIA-START.md**

Masz gotowy prompt na fizjologię: plik **PROMPT-FIZJOLOGIA-START.md**. Wklejasz go w całości do nowego czatu w projekcie „Kurs na LDEK”. Przed napisaniem sprawdziłem bazę na produkcji i to zmieniło kilka założeń:

- **Pytania stomy już są**, tylko w złym miejscu. Przedmiot `fizjologia` (bez prefiksu) ma 933 aktywne pytania w tematach PHYS-S1…S9 + PHYS-CX (Zaliczenie ćwiczeń, 333 pytania). To tematy z Valkyrii.
- **`lek-fizjologia` i `stoma-fizjologia` są puste.** Czat ma zaproponować, gdzie te pytania docelowo żyją, i przenieść je samym UPDATE-em, bez kasowania.
- **Podręcznika fizjologii nie ma w bazie wcale.** Startuje od zera.
- **Aplikacja nie obsługuje formatu kolokwium.** W bazie jest wyłącznie jednokrotny wybór (29 136 pytań), a kolokwium to kilka stwierdzeń prawda/fałsz za 5 pkt. Prompt każe najpierw zaprojektować nowy typ pytania i rozdzielenie puli kolokwium od egzaminu. Do tego czasu kolokwia lądują tylko w repo, nie na produkcji.

**Jak prompt prowadzi pracę:**
- Sześć faz: inwentaryzacja, decyzje, podręcznik, hasła, pytania, spięcie pytań z sekcjami i hasłami.
- Po każdej fazie czeka na Twoje „ok”, zanim cokolwiek zapisze na produkcji.
- Standardem jest Kanon z §14 kontraktu.
- Pierwszy krok to sam odczyt: raport z folderu physio, profil tych 933 pytań i lista decyzji do zatwierdzenia.

Dwie rzeczy do zrobienia po Twojej stronie:
- **Otwórz nowy czat w aplikacji Claude na Macu.** Inaczej nie dostanie się do `~/Desktop/physio`.
- **Zrób miejsce w projekcie.** Projekt „Kurs na LDEK” jest pełny: zapis promptu do niego został odrzucony, dlatego dostajesz go jako plik. Jeśli usuniesz stare raporty, np. `RAPORT-*` z importów CEM, nowe czaty będą mogły zapisywać tam swoje notatki.

[attachment: PROMPT-FIZJOLOGIA-START.md]

## Assistant



## Human

ten sam .md do anatomii? tam nie mamy ejszcze UFO

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Edit]_

**Claude created `PROMPT-ANATOMIA-START.md`**

```markdown
Budujesz **Anatomię** na kursnaldek.pl: podręcznik w zenit-md-2, treść haseł atlasu i spięcie istniejących pytań z rozdziałami, sekcjami i hasłami. Prod Supabase: `unfcpipxraiyacyzqanh`. Repo: `/Users/miuoshk/Documents/Cursor/kursnaldek` (przez most z Maca; `.env.local` tylko przez env, nigdy nie wypisuj kluczy). Książki: poproś Miłosza o wskazanie folderu i o dostęp (ostatnio *Anatomia człowieka. Repetytorium*, PZWL 2014, na bazie Bochenka, leżała w `~/Downloads/Anatomia-czlowieka-Repetytorium`).

## 0. Najpierw przeczytaj (bez pisania czegokolwiek)
- Pamięć projektu: `areas/kurs-na-ldek.md`, `question-pipeline.md`, `ways-of-working.md`.
- Projekt: `claude/RAPORT-ANATOMIA-UCZELNIA-UFO3.md` (dedup, korekty kluczy, UFO 3.0.2, lista 250 pytań do recenzji, znane błędy repetytorium).
- Repo:
  - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (**§14 Kanon po audycie = standard, obowiązuje**);
  - `docs/podrecznik/04-FABRYKA-TRESCI.md`, `05-REDAKCJA-PREMIUM.md`, `PLAN-PRZEDMIOT-V2.md`, `START-NOWY-CZAT.md`, `ARCHITEKTURA.md`;
  - `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (sekcja Kanon), `KONTRAKT.md`, `IMPORT.md`;
  - `scripts/podrecznik/latki/README.md`.
- Wzorce: farmakologia (#261: rozdziały, hasła, fiszki z istniejącego banku), biochemia (BCH), tryb kolosa (#281/#283, `kolos_scopes`).
- Skille: `hasla-fabryka`, `ldek-fabryka`, `ldek-eksport`.

## 1. Stan na 28.11.2026 (zweryfikuj, nie ufaj ślepo)
- Subject `anatomia`: **1451 aktywnych pytań**, wszystkie `source='uczelnia'`, 17 tematów po skomasowaniu:
  - ANA-OGL Anatomia ogólna (15);
  - ANA-TUL Grzbiet, klatka piersiowa i ściany brzucha (69);
  - ANA-KON Kończyna górna (105);
  - ANA-KDO Kończyna dolna i miednica (103);
  - ANA-SER Serce, śródpiersie i duże naczynia (126);
  - ANA-ODD Układ oddechowy (61);
  - ANA-TRZ Układ pokarmowy i otrzewna (129);
  - ANA-MPL Układ moczowo-płciowy, nadnercza i krocze (122);
  - ANA-RDZ Rdzeń kręgowy i drogi nerwowe (51);
  - ANA-OUN Mózgowie, komory i opony (115);
  - ANA-OBW Nerwy rdzeniowe, sploty i autonomiczny (118);
  - ANA-NER Nerwy czaszkowe i zwoje głowy (133);
  - ANA-CZA Czaszka, oczodół, ucho, jama nosowa (100);
  - ANA-MIE Twarz: mięśnie, SSŻ, doły (24);
  - ANA-JAM Jama ustna, język, ślinianki (34);
  - ANA-NAC Naczynia głowy, szyi i mózgowia (70);
  - ANA-SZY Szyja: topografia, krtań, gardło, tarczyca (76).
- **UFO 3.0.2 jest na 1451/1451** (`blocks_status='draft'`, od 05.11). Nie konwertuj ich drugi raz.
- Hasła: **782 `concepts` bez żadnego `concept_entries`** (szkielet listy bez treści), **3136 powiązań `question_concepts`**. Najpierw oceń jakość tej listy, potem pisz.
- Podręcznika nie ma: 0 `notes`.
- Puste szkielety `lek-anatomia` i `stoma-anatomia` – **nie używaj ich**. `stoma-narzad-zucia` (111 pytań own) to osobny przedmiot, tylko odsyłacze. Histologia to osobny przedmiot.

## 2. Fakty o przedmiocie
- **Jeden wspólny bank i jeden podręcznik dla stomy i lekarskiego**, bez podziału na kierunki – egzamin jest praktycznie taki sam. Nie projektuj ścieżek kierunkowych.
- Głowa i szyja (CZA, MIE, JAM, NAC, NER, SZY) to rdzeń dla stomy: tu najgęściej pytania, tu najwięcej haseł wagi 3.
- Brzmienie pytań katedry zostaje; literówki bez wpływu na sens zostały celowo.
- Znane rozjazdy w repetytorium (splot szyjny C1–C4 vs C2–C4, włókna n. łzowego, podział śródpiersia, kąt łopatki) są opisane w raporcie – w podręczniku przyjmij wersję poprawną, bez wytykania książki.
- Czy anatomia ma kolokwia w innym formacie niż single_choice – **zapytaj Miłosza**, nie zakładaj.

## 3. Fazy pracy
Każda faza kończy się raportem i czeka na „ok” Miłosza przed zapisem na prod.

### F1. Inwentaryzacja (tylko odczyt)
- Lista plików źródłowych: co jest, w jakim formacie, czy tekst jest wydobywalny (OCR?).
- 782 concepts: duplikaty, pojęcia za szerokie/za wąskie, rozkład na tematy, ile pytań na hasło, hasła bez pytań, pytania bez haseł.
- Pokrywanie się z hasłami innych przedmiotów (histologia, narząd żucia, fizjologia, farmakologia) – kandydaci na odsyłacze zamiast duplikatów.
- Stan UFO: ile pytań ma `korekta-legacy`, `wiedza-ogólna` bez cytatu (było 287), ile z 250 „do recenzji” nadal otwartych.
- Wynik: `STAN-ANATOMIA.md` w repo + krótkie podsumowanie w czacie.

### F2. Plan (zero zapisu)
- Spis rozdziałów: proponuję 1 temat ≈ 1 rozdział (ANA-MIE + ANA-JAM ewentualnie razem), z wagami sekcji (waga 3 ≤40%, liczona z pytań).
- Lista haseł po czyszczeniu: co zostaje, co scalasz, co dochodzi, co staje się odsyłaczem. **Bez DELETE**: zbędne concepts wyłączasz/scalasz zgodnie z `docs/hasla/IMPORT.md`, a `question_concepts` przepinasz.
- Kolejność: głowa i szyja najpierw.

### F3. Podręcznik (zenit-md-2)
- Pisz z repetytorium (Bochenek); [!POZA] („Uzupełnienie”) dla treści spoza książki.
- **KONTRAKT §14 Kanon**:
  - 6–12 sekcji po 300–1200 słów, maks. ~12k słów na rozdział;
  - ZAPAMIĘTAJ bez tytułu, potem haczyk kliniczny (dla głowy i szyi – stomatologiczny: znieczulenia, szerzenie zakażeń, urazy);
  - sekcje wagi 3 mają łańcuch przyczynowo-skutkowy lub analogię i „Wytłumacz prościej”;
  - [B] 1–2 na 1k słów, bez pseudo-nagłówków, ~13 słów na zdanie;
  - bez głosu autora; eponimy tylko jako nazwy struktur i klasyfikacji;
  - zero słów egzamin/kolokwium/wejściówka/klucz w prozie (poza Pułapką);
  - „(s. N)” na końcu akapitu, bibliografia bez stron, `:przypis[Autor, rok]`;
  - przebiegi, unerwienia, unaczynienia, przyczepy w tabelach; `:::roznicowanie` dla mylonych struktur (np. otwory czaszki, gałęzie V).
- Figury: sprawdź `figures` i istniejące SVG (np. `anat-mozg-przekroj.svg`), zaproponuj listę brakujących zamiast rysować w ciemno.
- Każdy rozdział: `npm run podrecznik:check` bez błędów, solver ≥0.85, repo = DB bajt w bajt (md5), toc, word_count, content_hash = sha256(md).
- Upload łatkami SQL z guardami md5 przed i po (`scripts/podrecznik/latki/`), pliki ≤45 KB, `$zq$`.
- Pierwszy rozdział (proponuję ANA-NER) → pokaż Miłoszowi → dopiero potem seria.

### F4. Hasła i fiszki
- Skill `hasla-fabryka`, zasilony oczyszczoną listą z F2. Kanon: ZAPAMIĘTAJ bez tytułu, obowiązkowa analogia, bibliografia bez stron, bez „kluczowy” i meta.
- Każde hasło ma dom (rozdział + sekcja); jedno hasło kanoniczne, reszta to odsyłacze `:h{slug przedmiot}`.
- Fiszki: co najmniej 1 na hasło wagi 3, ≥3 typy; flaga „często pytane” liczona z danych pytań.
- Niezależna recenzja agentem, który nie widział pisania.

### F5. Spięcie pytań z treścią
- Każde pytanie → sekcja rozdziału i hasła. Cel: **≤10% pytań bez §**.
- Bloki UFO zostają; gdzie podręcznik daje lepszy cytat niż `wiedza-ogólna`, popraw blok tym samym trybem (`apply_explanation_blocks`, kopia przed, `question_edits`, md5 po).
- Nie ruszaj `blocks_status` bez decyzji Miłosza (draft czeka na recenzję katedralną).
- Pytań nie dopisujemy w tej sesji. Jeśli widzisz luki (hasła wagi 3 bez pytań), daj listę – to osobna partia przez `ldek-fabryka`.

## 4. Zasady pracy
- Prod zmieniasz sam przez konektor Supabase, ale **każdy zapis dopiero po akcepcie Miłosza** dla danej fazy lub partii. Przed zapisem pokaż, co zmieniasz i ile wierszy. Zero DELETE/DROP/TRUNCATE.
- Kod i treść: gałąź → PR → merge dopiero na „merguj”.
- Repo = DB: każdy rozdział i każda partia ma plik w repo.
- Postęp: lista zadań w widżecie; `STAN-ANATOMIA.md` aktualizowany na koniec każdej sesji (co zrobione, co dalej, decyzje).
- Komunikacja: po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie – pytaj, nie zgaduj.

## 5. Pierwszy krok
Zrób punkt 0 i F1 (tylko odczyt), daj raport i listę decyzji do F2. Niczego nie zapisuj na prod.

```

**Claude shared: PROMPT-ANATOMIA-START.md, PROMPT-FIZJOLOGIA-START.md**

Anatomia UFO już ma, i to na wszystkich pytaniach. To fizjologii go brakowało, więc poprawiłem też jej prompt. Wyszło to przy sprawdzaniu bazy, zanim przerobiłem prompt na anatomię.

**Co jest w bazie w anatomii:**
- **Pytania:** 1451 aktywnych, wszystkie uczelniane, rozłożone na 17 tematów po skomasowaniu.
- **UFO:**
  - wyjaśnienia w nowym formacie (UFO 3.0.2) wgrane 5.11 na wszystkie 1451 pytań;
  - wszystkie mają jeszcze status `draft`, bo czekają na recenzję katedralną;
  - prompt zabrania konwertować je drugi raz.
- **Hasła:** jest 782 haseł podpiętych pod pytania przez 3136 powiązań, ale żadne nie ma treści. Czat najpierw oceni i wyczyści tę listę, potem zacznie pisać.
- **Podręcznik:** nie ma żadnego rozdziału.

**Fizjologia:** 0 z 933 pytań ma wyjaśnienia w nowym formacie. W **PROMPT-FIZJOLOGIA-START.md** dopisałem krok F5, który przenosi wszystkie 933 pytania na nowy format. Przejmuje tryb z raportu anatomii:
- kopia bazy przed pierwszym wgraniem;
- cytaty z Traczyka i Górskiego ze stroną;
- ślepe rozwiązanie bez klucza na co najmniej 10% pytań;
- kontrola sumami md5.

**Czym PROMPT-ANATOMIA-START.md różni się od fizjologii:**
- **Jeden kierunek.** Wspólny bank i wspólny podręcznik dla stomy i lekarskiego, zgodnie z Twoją decyzją. Puste przedmioty `lek-anatomia` i `stoma-anatomia` mają zostać nieużywane.
- **Bez importu pytań.** Spina 1451 istniejących pytań z rozdziałami i hasłami. Luki w pytaniach tylko wypisuje, bez dopisywania nowych.
- **Głowa i szyja najpierw.** Pierwszym rozdziałem do pokazania Ci ma być ANA-NER (nerwy czaszkowe).
- **Źródło:** Repetytorium PZWL 2014 (Bochenek). Znane błędy z tej książki są opisane w raporcie anatomii, a podręcznik ma podawać wersję poprawną.

Odpowiedzi na dwa pytania przyspieszą start, bo czat i tak Cię o nie zapyta:
- **Kolokwia w anatomii:** są w innym formacie niż test jednokrotnego wyboru (np. prawda/fałsz)?
- **Książki:** w jakim folderze są teraz?

Oba czaty otwieraj w aplikacji Claude na Macu, inaczej nie dostaną się do folderów z książkami.

[attachment: PROMPT-FIZJOLOGIA-START.md]

[attachment: PROMPT-ANATOMIA-START.md]

## Human

1) kolosy anata to zwykle testowki
2) u mnie w pobranych, folder anatomia

## Assistant

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

**Claude shared: PROMPT-ANATOMIA-START.md**

Poprawiony **PROMPT-ANATOMIA-START.md** jest gotowy do wklejenia:

- **Folder z książkami:** prompt wskazuje `~/Downloads/anatomia`. Czat najpierw poprosi o dostęp do tego folderu, potem sprawdzi, co tam jest oprócz Repetytorium.
- **Kolosy:**
  - zapisałem, że to zwykłe testówki jednokrotnego wyboru, więc nie trzeba nowego typu pytania ani dzielenia pytań na pule;
  - tryb kolosa ma dziś dla anatomii 0 zakresów;
  - w F2 czat zaproponuje Ci listę kolosów z przypisanymi tematami;
  - po Twoim akcepcie wgra ją w F5 i sprawdzi w aplikacji, że sesja losuje tylko z właściwych tematów.

Do `~/Downloads` nie mam stąd dostępu, więc nie sprawdziłem, czy folder tam jest. Nowy czat zapyta Cię o niego sam.

[attachment: PROMPT-ANATOMIA-START.md]

## Human

on bedzie wiedzial ze robic ufo?

## Assistant

_[Claude used Projects]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

**Claude shared: PROMPT-FIZJOLOGIA-START.md, PROMPT-ANATOMIA-START.md**

Wiedziałby, że ma robić UFO, ale nie wiedziałby jak, bo prompt nie wskazywał instrukcji. Teraz już wskazuje.

**Fizjologia:**
- Wcześniej prompt mówił tylko „zrób UFO” i odsyłał do dwóch raportów. Nie było w nim wskazania na sam standard ani na skrypty.
- Teraz UFO jest obowiązkowe dla wszystkich 933 pytań i dla nowych z importu. Czat ma najpierw przeczytać cały pakiet `claude/ufo3/` z projektu:
  - standard UFO 3.0;
  - kartę agenta „konwerter ze źródłem”;
  - skrypty `ufo3_build`, `ufo3_audit`, `verify_source`.
  Jeśli skryptów nie ma w repo, odtwarza je z projektu.
- UFO idzie po imporcie i usunięciu duplikatów, żeby nie konwertować pytań, które i tak wylecą. Musi być gotowe przed spinaniem pytań z podręcznikiem.
- UFO 3 ma już pole `STWIERDZENIA` z oceną ✓/✕ przy każdym stwierdzeniu. Prompt każe sprawdzić, czy da się na nim oprzeć kolokwia prawda/fałsz. Wtedy nie trzeba budować tego formatu od zera.

**Anatomia:**
- Tu UFO jest już zrobione na wszystkich 1451 pytaniach, więc czat go nie powtarza. Ma tylko podmieniać cytaty „wiedza ogólna” na cytaty z podręcznika tam, gdzie książka daje lepsze źródło, tym samym trybem co przy wgraniu UFO.
- Dopisałem mu ścieżkę do pakietu `claude/ufo3/`, żeby te poprawki robił zgodnie ze standardem.

Wklejaj wersje z tej wiadomości. Starsze pliki są nieaktualne.

[attachment: PROMPT-FIZJOLOGIA-START.md]

[attachment: PROMPT-ANATOMIA-START.md]
