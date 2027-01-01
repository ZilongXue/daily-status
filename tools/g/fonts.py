"""把字体裁到只剩文案用到的字。用法：python3 fonts.py 文案.json 输出目录 楷体切片目录 标题字体切片目录 英文字体.ttf
切片来自 npm：lxgw-wenkai-webfont（霞鹜文楷，OFL）、@fontsource/zcool-kuaile（OFL）；英文是 Grand Hotel（OFL）。"""
import glob, json, sys, tempfile, os
from fontTools.ttLib import TTFont
from fontTools import subset, merge

src, out, kai, zcool, latin = sys.argv[1:6]
need = {ord(c) for c in json.dumps(json.load(open(src)), ensure_ascii=False)} | set(range(32, 127)) | {ord(c) for c in "，。！？、：；“”‘’（）…—「」·＋的一是了我不在人有他这中大来上个国到说们为子和你地出道也时年得就那要下以生会自着去之过家学对可她里后小么心多天而能好都然没日于起还发成事只作当想看文无开手用主行方又如前所本见经头面起情已最新乐吃玩猫岛爱"}
def cut(files, name):
    tmp, parts, left = tempfile.mkdtemp(), [], set(need)
    for f in files:
        t = TTFont(f); have = set(t.getBestCmap()) & left
        if not have: continue
        left -= have
        o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.name_IDs = [1, 2]
        s = subset.Subsetter(o); s.populate(unicodes=have); s.subset(t); t.flavor = None
        for tag in ("vhea", "vmtx", "GSUB", "GPOS", "GDEF", "BASE", "VORG"):
            if tag in t: del t[tag]
        p = os.path.join(tmp, f"{len(parts)}.ttf"); t.save(p); parts.append(p)
    t = merge.Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
    t.flavor = "woff2"; p = os.path.join(out, name); t.save(p)
    print(name, len(parts), "片", os.path.getsize(p), "字节；缺：", "".join(chr(c) for c in sorted(left))[:80])
cut(sorted(glob.glob(kai)), "kai.woff2")
cut(sorted(glob.glob(zcool)), "title.woff2")
cut([latin], "latin.woff2")
