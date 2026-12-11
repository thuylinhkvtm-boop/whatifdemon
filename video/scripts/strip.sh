#!/bin/sh
# usage: scripts/strip.sh <Comp> <out.png> frame...
comp=$1; out=$2; shift 2
d=$(mktemp -d)
i=0
for f in "$@"; do npx remotion still $comp $d/$(printf %03d $i).png --frame=$f --gl=angle --scale=0.25 >/dev/null 2>&1 || echo "fail $f"; i=$((i+1)); done
python -c "
import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/*.png')); ims=[Image.open(f) for f in fs]
w,h=ims[0].size; s=Image.new('RGB',(w*len(ims),h))
for i,im in enumerate(ims): s.paste(im,(i*w,0))
s.save(sys.argv[2])" $d $out
rm -rf $d
