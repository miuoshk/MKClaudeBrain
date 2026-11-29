#!/bin/bash
# Pobiera stronę lub PDF i zwraca czysty tekst (bez pytań o zgodę).
# użycie: webtext.sh URL [plik_wyjściowy.txt]
u="$1"; o="${2:-/tmp/web_$(date +%s%N).txt}"; t=$(mktemp)
curl -sSL -m 90 -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36" -o "$t" "$u" || { echo "BŁĄD pobrania: $u"; exit 1; }
if head -c 5 "$t" | grep -q "%PDF"; then pdftotext -layout "$t" "$o"
else python3 -I -c "
import sys,re,html
s=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
s=re.sub(r'(?is)<(script|style|nav|footer|header)[^>]*>.*?</\1>',' ',s)
s=re.sub(r'(?i)<br\s*/?>|</p>|</li>|</h[1-6]>|</tr>','\n',s)
s=html.unescape(re.sub(r'<[^>]+>',' ',s))
s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n\n',s)
open(sys.argv[2],'w').write(s.strip())" "$t" "$o"; fi
rm -f "$t"; echo "$o ($(wc -w < "$o") słów)"
