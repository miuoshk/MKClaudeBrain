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
