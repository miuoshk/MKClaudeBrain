#!/usr/bin/env python3
"""Wikimedia Commons helper.
  python3 tools/commons.py search "lichen planus oral" [n]   -> lista tytułów plików + rozmiar + opis
  python3 tools/commons.py get "File:Xxx.jpg" assets/web_xxx.jpg [width]
Działa też dla dowolnego URL obrazka:  python3 tools/commons.py url https://... assets/web_x.jpg
"""
import sys, json, urllib.parse, re, subprocess
UA = {'User-Agent': 'Mozilla/5.0 (educational slides)'}
API = 'https://commons.wikimedia.org/w/api.php?'

def j(params):
    out = subprocess.run(['curl','-sL','--max-time','30','-A',UA['User-Agent'],API + urllib.parse.urlencode(params)],capture_output=True).stdout
    return json.loads(out)

def search(q, n=12):
    r = j({'action': 'query', 'list': 'search', 'srsearch': q, 'srnamespace': 6, 'srlimit': n, 'format': 'json'})
    for p in r.get('query', {}).get('search', []):
        sn = re.sub('<[^>]+>', '', p.get('snippet', ''))[:140]
        print(f"{p['title']} | {sn}")

def get(title, out, width=1400):
    r = j({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url', 'iiurlwidth': width, 'format': 'json'})
    page = list(r['query']['pages'].values())[0]
    url = page['imageinfo'][0].get('thumburl') or page['imageinfo'][0]['url']
    geturl(url, out)
    print('desc page:', page['imageinfo'][0].get('descriptionurl'))

def geturl(url, out):
    subprocess.run(['curl','-sL','--max-time','60','-A',UA['User-Agent'],'-o',out,url])
    t = subprocess.run(['file','-b',out],capture_output=True,text=True).stdout
    print('saved', out, t.strip()[:60], 'from', url)

if __name__ == '__main__':
    c = sys.argv[1]
    if c == 'search': search(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 12)
    elif c == 'get': get(sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 1400)
    elif c == 'url': geturl(sys.argv[2], sys.argv[3])
