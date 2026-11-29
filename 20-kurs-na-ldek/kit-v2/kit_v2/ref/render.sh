#!/bin/bash
# użycie: tools/render.sh partX/out/Plik.pptx  -> partX/render/s-NN.png + PDF
set -e
PPTX=$(realpath "$1"); DIR=$(dirname $(dirname "$PPTX"))/render
rm -rf "$DIR"; mkdir -p "$DIR"; cd "$DIR"
timeout 280 soffice -env:UserInstallation=file:///tmp/lo_$$ --headless --convert-to pdf --outdir . "$PPTX" >/dev/null 2>&1
PDF=$(ls *.pdf); pdfinfo "$PDF" | grep Pages
pdftoppm -r 96 -png "$PDF" s
python3 - <<'P'
from PIL import Image
import glob
fs=sorted(glob.glob('s-*.png'))
for i in range(0,len(fs),2):
    ims=[Image.open(f) for f in fs[i:i+2]]
    w=ims[0].width; h=sum(im.height for im in ims)+10*(len(ims)-1)
    s=Image.new('RGB',(w,h),'#f0f'); y=0
    for im in ims: s.paste(im,(0,y)); y+=im.height+10
    s.save(f'pair{i+1:02d}.png')
print(len(fs),'slajdów wyrenderowano')
P
