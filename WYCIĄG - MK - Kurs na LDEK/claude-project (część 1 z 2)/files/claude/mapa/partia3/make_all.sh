set -e
cd /home/claude/mapa && python3 -c "exec(open('organy.py').read())" >/dev/null
cd /home/claude/servier && python3 build_cialo.py
cd /home/claude/mapa/build && python3 build0.py >/dev/null
python3 build1.py >/dev/null && python3 build_hub.py >/dev/null && python3 build2.py >/dev/null && python3 build3.py >/dev/null && python3 build4.py >/dev/null
S=/home/claude/mapa/svg
python3 fix_anchors.py $S/cialo.svg $S/zab.svg $S/jama-ustna.svg $S/hiv.svg $S/bakteria.svg $S/patogeny.svg $S/mozg.svg $S/synapsa-dopaminergiczna.svg $S/synapsa-serotoninergiczna.svg $S/synapsa-gaba.svg $S/zoladek.svg $S/jelito.svg $S/watroba.svg $S/hepatocyt.svg $S/krzepniecie.svg $S/sciana-naczynia.svg $S/pluca.svg $S/trzustka.svg $S/plytka-nm.svg $S/skora.svg $S/odpornosc.svg $S/oko.svg $S/kosc.svg
python3 build_mapa.py
