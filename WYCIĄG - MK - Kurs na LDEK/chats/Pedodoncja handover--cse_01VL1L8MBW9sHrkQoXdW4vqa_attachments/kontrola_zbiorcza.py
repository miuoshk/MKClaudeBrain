#!/usr/bin/env python3
"""
Kontrole, których NIE robi żadna bramka fabryki. Uruchamia sesja główna
na wszystkich plikach finalnych naraz, po scaleniu rozdziałów dzielonych.

    python3 narzedzia/kontrola_zbiorcza.py ort

Sprawdza w każdym pytaniu:
  · obecność i poprawność pola KLUCZ
  · dokładnie 5 linii literowych A:–E: w bloku PROJEKT
  · dokładnie jedną linię `KLUCZ` w PROJEKT, zgodną z polem KLUCZ:
      (check_design tego NIE robi — pętla jawnie pomija literę klucza)
  · dokładnie 5 opcji A.–E. w trzonie
  · kwantyfikator absolutny występujący TYLKO w jednej opcji (cue)
      (check_absolutes tego NIE łapie — wzorzec z ogonkami vs tekst bez ogonków)
  · odwołania do materiału źródłowego w trzonie (reguła zero)
  · T-ZEST: zgodność opcji-klucza z maską `prawda:` oraz duplikat zbioru w opcjach
Dodatkowo: rozkład kluczy i wykrycie trzech identycznych kluczy pod rząd
(audit_batch daje wtedy twardy błąd, a serie powstają najczęściej NA SZWIE
scalanych części rozdziału).
"""
import re, sys, glob, unicodedata, collections

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()

def fold(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower())
                   if unicodedata.category(c) != 'Mn')

ABS = ['wylacznie', 'zawsze', 'nigdy', 'kazdy', 'kazda', 'kazde', 'kazdym', 'kazdej',
       'zaden', 'zadna', 'zadne', 'zadnym', 'wszystkie z powyzszych',
       'zadna z powyzszych', 'jedynie']
ZERO = ['zgodnie z materialem', 'w materiale', 'material wymienia', 'material podaje',
        'material opisuje', 'w tabeli', 'wprost wymienione', 'w rozdziale',
        'na rycinie', 'ryc.']

err, keys = [], collections.Counter()
pliki = sorted(glob.glob(f'wyniki/{prefix}??-CALY-ROZDZIAL-final.txt'))
if not pliki:
    sys.exit(f'Brak plików wyniki/{prefix}??-CALY-ROZDZIAL-final.txt')

for f in pliki:
    tresc = open(f, encoding='utf-8').read()
    ids_w_pliku = re.findall(r'^ID:\s*(\S+)', tresc, re.M)
    bloki = [b for b in tresc.split('\n---') if 'ID: ' in b]
    if len(bloki) != len(ids_w_pliku):
        err.append(f'{f}: {len(bloki)} bloków wobec {len(ids_w_pliku)} ID '
                   f'— brak separatora `---`, dwa pytania sklejone w jedno')

    kolejnosc = []
    for blk in bloki:
        qid = re.search(r'ID:\s*(\S+)', blk).group(1)
        key = re.search(r'^KLUCZ:\s*([a-e])\s*$', blk, re.M)
        if not key:
            err.append(f'{qid}: brak albo zły KLUCZ')
            continue
        keys[key.group(1)] += 1
        kolejnosc.append((qid, key.group(1)))

        proj = blk.split('PROJEKT:')[-1]
        letters = re.findall(r'^([A-E]):\s*(.*)$', proj, re.M)
        if len(letters) != 5:
            err.append(f'{qid}: PROJEKT ma {len(letters)} linii literowych')
        kl = [l for l, v in letters if v.strip().startswith('KLUCZ')]
        if len(kl) != 1:
            err.append(f'{qid}: PROJEKT ma {len(kl)} linii KLUCZ')
        elif kl[0].lower() != key.group(1):
            err.append(f'{qid}: PROJEKT KLUCZ niezgodny z polem KLUCZ:')

        body = blk.split('PROJEKT:')[0]
        opts = re.findall(r'^([A-E])\.\s+(.+)$', body, re.M)
        if len(opts) != 5:
            err.append(f'{qid}: {len(opts)} opcji w trzonie')
        for a in ABS:
            hits = [l for (l, o) in opts if a in fold(o)]
            if len(hits) == 1:
                err.append(f'{qid}: kwantyfikator "{a}" tylko w opcji {hits[0]}')
        stem = body.split('PYTANIE:')[-1]
        for z in ZERO:
            if z in fold(stem):
                err.append(f'{qid}: odwołanie do materiału "{z}"')

        if 'TYP: T-ZEST' in blk:
            pr = re.search(r'^prawda:\s*(.+)$', blk, re.M)
            if not pr:
                err.append(f'{qid}: T-ZEST bez linii prawda:')
            else:
                truth = set(re.findall(r'\d', pr.group(1)))
                ko = dict((l.lower(), o) for l, o in opts).get(key.group(1), '')
                if set(re.findall(r'\d', ko)) != truth:
                    err.append(f'{qid}: opcja-klucz != maska prawda')
                dup = [l for l, o in opts if l.lower() != key.group(1)
                       and set(re.findall(r'\d', o)) == truth]
                if dup:
                    err.append(f'{qid}: DUPLIKAT ZBIORU w opcjach {dup}')

    for i in range(len(kolejnosc) - 2):
        if kolejnosc[i][1] == kolejnosc[i + 1][1] == kolejnosc[i + 2][1]:
            err.append(f'SERIA 3 kluczy "{kolejnosc[i][1]}" pod rząd: '
                       f'{kolejnosc[i][0]}, {kolejnosc[i+1][0]}, {kolejnosc[i+2][0]}'
                       f'  (audit_batch da twardy BŁĄD — zamień opcje w środkowym)')

print('Plików:', len(pliki))
print('Klucze:', dict(sorted(keys.items())), '· suma', sum(keys.values()))
print('Błędy:', len(err))
for e in err[:80]:
    print('  ', e)
if len(err) > 80:
    print(f'   … i {len(err) - 80} więcej')
