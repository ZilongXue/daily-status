# 鱼王剧情的手写字体：从 npm 包 lxgw-wenkai-webfont（霞鹜文楷，OFL）里挑出剧情用到的字，合成一个小 woff2。
#   pip install fonttools brotli；npm i lxgw-wenkai-webfont --no-save；python3 tools/trial/kingfont.py <包里的 files 目录>
import glob, os, sys, tempfile
from fontTools.ttLib import TTFont
from fontTools import subset, merge
site = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../site")
text = "".join(open(os.path.join(site, f), encoding="utf8").read() for f in ("kingdata.js", "king1.js", "king2.js", "king3.js", "king4.js", "king5.js", "king6.js", "kings.js", "kingintro.js")) + "小西瓜豆阿绿跳年糕芝麻团圆花生汤元宝泡一二三四五六七八九十百千"
want = {ord(c) for c in text if 0x2000 < ord(c) < 0xffff} | set(range(32, 127)); got = set(); out = []; tmp = tempfile.mkdtemp()
for p in sorted(glob.glob(os.path.join(sys.argv[1], "lxgwwenkai-regular-subset-*.woff2"))):
    f = TTFont(p); c = (set(f.getBestCmap()) & want) - got
    if not c: continue
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.drop_tables += ["GSUB", "GPOS", "vhea", "vmtx", "BASE"]
    s = subset.Subsetter(o); s.populate(unicodes=c); s.subset(f); f.flavor = None; q = os.path.join(tmp, f"{len(out)}.ttf"); f.save(q); out.append(q); got |= c
m = merge.Merger().merge(out); m.flavor = "woff2"; d = os.path.join(site, "vendor/king-wenkai.woff2"); m.save(d)
print(len(got), "字", os.path.getsize(d), "字节；字体里没有：", "".join(map(chr, sorted(want - got))))
