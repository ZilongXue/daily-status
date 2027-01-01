# 火山岛：玄武岩、椰林与竹屋。/opt/bl/bin/python tools/blender/volcano_v75.py site/models
from math import sin, cos, pi, sqrt
exec(open(__file__.rsplit("/", 1)[0] + "/parts.py").read())
from mathutils.bvhtree import BVHTree

tau = pi * 2
V = Vector
up = V((0, 0, 1))
def radial(a):
    return V((cos(a), sin(a), 0))

def begin(seed):
    global pts, faces, colors, rng
    sc = reset()
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = 1
    pts, faces, colors = [], [], []
    rng = random.Random(seed)

def vertex(p, color, k=1):
    pts.append(tuple(p))
    colors.append(hexc(color, k))
    return len(pts) - 1

def link(a, b, loop=True):
    for i in range(0 if loop else 1, len(a)):
        faces.append((a[i-1], a[i], b[i], b[i-1]))

def loft(rows, caps=True):
    for a, b in zip(rows, rows[1:]):
        link(a, b)
    if caps:
        faces.extend([rows[0][::-1], rows[-1]])

def pole(p, q, r, c, n=7, r2=None, caps=True):
    p, q = V(p), V(q)
    d = (q - p).normalized()
    x = d.orthogonal().normalized()
    y = d.cross(x)
    dirs = [x*cos(i*tau/n) + y*sin(i*tau/n) for i in range(n)]
    loft([[vertex(v + w*u, c) for w in dirs] for v, u in [(p, r), (q, r2 or r)]], caps)

def save(name, distance=.25, strength=.39):
    # 短射线烘焙暖色遮蔽，薄叶正反面分开计算
    me = bpy.data.meshes.new(name)
    me.from_pydata(pts, [], faces)
    me.update()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    smooth(obj, 68)
    tree = BVHTree.FromPolygons(pts, faces)
    rays = [radial(i*GOLD)*sqrt((i+.5)/32) + up*sqrt(1-(i+.5)/32) for i in range(32)]
    ca = me.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(me.vertices):
        n = v.normal
        rot = up.rotation_difference(n)
        origin = v.co + n * .00035
        occ = 0
        for d in rays:
            hit = tree.ray_cast(origin, rot @ d, distance)[3]
            if hit is not None:
                occ += (1 - hit/distance)
        k = min(.45, strength*occ/len(rays))
        ca.data[i].color = tuple(x**2.2*(1-k*t) for x,t in zip(colors[i], (.83,.95,1))) + (1,)
    me.color_attributes.active_color = ca
    export('vo2_'+name, [obj])

# 微斜的节理面，圆角、窄底、较平的石顶
def basalt(i):
    begin(54 + i)
    rows = []
    n = 10
    tilt = [.16, -.23, .08][i]
    for h,r,c in [(-.88,.66,0x52495c),(-.38,.94,0x584f65),(.26,1,0x635870),
                  (.59,.963,0x6c627d),(.79,.8,0x8a8097),(.82,.59,0x81798e)]:
        row = []
        for k in range(n):
            a = tau*k/n + .07*sin(k*3+i)
            scale = r*(1+.067*sin(a*3+i)+.045*sin(5*a+.4)+.03*cos(2*a+i+h))
            x = cos(a)*scale + h*.11
            y = sin(a)*scale*(.79+.06*i) + h*tilt*.55
            if abs(x)>.55: x += math.copysign(.087*(abs(y)-.21),x)
            if h>.2: x += .082*h*cos(a*2+i)
            z = h + x*tilt + .06*sin(a*2+1)*r + .036*cos(a*3+h)
            row.append(vertex((x,y,z),c,1+.059*sin(a*3+i)))
        rows.append(row)
    loft(rows)
    save('rock_'+'abc'[i])

def palm():
    begin(795)
    rows = []
    for j in range(9):
        for k,scale,c in [(0,1,0x855336),(.14,1.055,0xb8885c),(.91,.95,0x976542)]:
            t = (j+k)/9
            r = (.096 - .034*t + .045*(1-t)**17 + .025*t**13)*scale
            row = []
            for i in range(6):
                a = tau*i/6 + .14*t
                z = 2.1*t + .013*sin(a+j) - .02*(1-t)**8
                row.append(vertex(radial(a)*r + up*z,c,1+.055*cos(4*a+j)))
            rows.append(row)
    loft(rows)
    # 果实和叶鞘
    for i in range(3):
        a = i*tau/3+.15
        p = radial(a)*.123+up*(1.955+.03*cos(a*2))
        colr = [0x9e6936,0xb58539,0x8a552e][i]
        loft([[vertex(p+up*h+radial(k*tau/6)*w,colr,shade) for k in range(6)]
              for h,w,shade in [(-.093,.036,.77),(-.025,.081,1),(.073,.058,.91)]])
        pole(p,up*2.13,.021,0x6f8130,5,caps=False)
    save('palm')
    begin(821)
    for i in range(9):
        a = i*2.4
        f = radial(a)
        g = up.cross(f)
        low = i < 6
        reach = rng.uniform(.98,1.12) if low else rng.uniform(.71,.85)
        arch = rng.uniform(.13,.23) if low else .365
        drop = rng.uniform(.37,.65) if low else .075
        base = [0x459b55,0x4da64c,0x68b749,0x398e4a,0x60b249,0x51a94e,0x80c74b,0x76c95c,0x90cf54][i]
        def rib(t):
            return f*(reach*(1.19*t-.19*t*t)) + up*(arch*4*t*(1-t)-drop*t*t+.035) + g*(.088*sin(pi*t))
        # 折叠的小叶依次包住中脉
        for side in [-1,1]:
            for j in range(6):
                t = .03+j*.153
                w = (.054+.157*sin(pi*(t+.054))**.78)*(.83 if not low else 1)
                end = min(1.02,t+.29)
                dv = g*side*w - up*(w*(.55+rng.uniform(-.1,.1)))
                ps = [rib(t),rib(t+.16),rib(end)+dv*(.31 if j==5 else .91),rib(t+.118)+dv*.86,
                      rib(t+.146)+dv*.47+up*.018]
                # 围绕叶脊闭合
                ids = [vertex(p,base,k*rng.uniform(.96,1.04)) for p,k in zip(ps,[.87,1,1.09,.91,1.06])]
                if side < 0: ids[:4] = reversed(ids[:4])
                for m in range(4):
                    faces.append((ids[(m-1)%4],ids[m],ids[4]))
                faces.append(tuple(ids[3::-1]))
        rows = []
        for j in range(7):
            t = j/6
            w = .022*(1-.77*t)
            p = rib(t)
            rows.append([vertex(p+g*(s*w)+up*(h*w),0xb2ce57 if h else 0x77ae43) for s,h in [(1,0),(0,1),(-1,0)]])
        for a1,a2 in zip(rows,rows[1:]): link(a1,a2,False)
    save('crown',.32)


# 倒角木料，位置用游戏坐标
def plank(x,h,z,w,H,d,c,b=.01,angle=0):
    b = min(b,w*.34,H*.36,d*.34)
    rows = []
    for y,inset,tint in [(-H/2,b,.84),(-H/2+b,0,.96),(H/2-b,0,1),(H/2,b,1)]:
        row = []
        a, e = w/2-inset, d/2-inset
        r = b*(.4 if inset else 1.1)
        corners = [(a,-e+r),(a,e-r),(a-r,e),(-a+r,e),(-a,e-r),(-a,-e+r),(-a+r,-e),(a-r,-e)]
        if b <= .01: corners = [(a,-e),(a,e),(-a,e),(-a,-e)]
        for u,v in corners:
            row.append(vertex((x+u*cos(angle)-y*sin(angle),v-z,h+y*cos(angle)+u*sin(angle)),c,tint))
        rows.append(row)
    loft(rows)

def bamboo(x,z,h,r,c,y=0,n=7,joints=2):
    rings = [(y,r,c)]
    for j in range(joints):
        t = y+h*(j+.5+rng.uniform(-.16,.16))/joints
        rings += [(t-r*.32,r*.98,c),(t-r*.19,r*1.085,0xa78247),(t,r*1.06,c)]
    rings.append((h+y,r*.965,c))
    loft([[vertex(V((x,-z,hh))+radial(k*tau/n)*rr,cc) for k in range(n)] for hh,rr,cc in rings])

def binding(x,z,y,r):
    for j in [-1,0,1]:
        c = 0xd6ab6b if j else 0xb9844f
        pole((x,-z,y+j*.017-.009),(x,-z,y+j*.017+.009),r,c,7,caps=False)
    pole((x-r*.52,-z-r*.89,y-.035),(x+r*.58,-z-r*.89,y+.035),.009,0xf3ce87,5)

# 叠扎的茅草：上层压住下层的根，束梢有长短与卷边
def thatch(z, tiers, scale=1):
    for j,(a,b,h,A,B,H) in enumerate(tiers):
        contour = []
        for side in range(4):
            n = max(2,round((a if side%2==0 else b)*14))
            for k in range(n):
                length = rng.uniform(-.023,.055)
                straw = rng.choice([0xebba65,0xe6af56,0xf6ca74,0xe3ad5b,0xf0bc61])
                for m in range(3):
                    t = -1+2*(k+m/3)/n
                    u,v = [(t,-1),(1,t),(-t,1),(-1,-t)][side]
                    inset = .96 if abs(t)>.999 else 1
                    contour.append((u*inset,v*inset,m,length,straw))
        rows = []
        for layer in range(1 if j else 0,4):
            row = []
            for u,v,m,length,straw in contour:
                l = (length + [.0,.032,.015][m])*scale
                r = [.0,.018,.014][m]*scale
                sag = .033*scale*(u*u+v*v-1)
                if layer == 0:
                    w,d,y,c,k = a*.88,b*.88,h-.052*scale,0x95612f,1
                elif layer == 1:
                    w,d,y,c,k = a+r,b+r,h-l,0xc3873f,.94 if m else .84
                elif layer == 2:
                    w,d,y,c,k = a+r*.96-.009,b+r*.96-.009,h+.052*scale-l*.37,straw,1 if m else .87
                else:
                    w,d,y,c,k = A,B,H,straw,.71 if j<len(tiers)-1 else 1
                row.append(vertex((u*w,v*d-z,y+sag),c,k))
            rows.append(row)
        for p,q in zip(rows,rows[1:]):
            link(p,q)
        # 细草梢
        for i in range(1,len(contour),3):
            p,q = V(pts[rows[-2][i]]), V(pts[rows[-2][i+1]])
            root = V(pts[rows[-1][i]])
            out = V((p.x,p.y+z,0)).normalized()
            stem = p.lerp(root,.68) + up*.011
            dv = (q-p)*.35
            tip = V(pts[rows[-3][i]])+out*.014-up*rng.uniform(.005,.046)*scale
            c = rng.choice([0xf3c878,0xd59746,0xe3a553])
            ids = [vertex(x,c) for x in (stem,p+up*.014+out*.012,tip,p.lerp(q,.61)+up*.012+out*.012,stem+dv)]
            faces.extend([(ids[0],ids[1],ids[3],ids[4]),(ids[1],ids[2],ids[3])])
            if i%9 != 1:
                e = q+out*.016
                wisps = [vertex(x,c,.96) for x in (q.lerp(root,.46)+up*.024,e+up*.01,
                        e.lerp(tip,.68)-up*(.017*scale),e+dv*.71)]
                faces.append(wisps)
        if not j: faces.append(rows[0][::-1])
        if j == len(tiers)-1: faces.append(rows[-1])

def mask(x,y,w,c):
    s = w/.2
    plank(x,y,.565,w,.265*s,.085,c,.025)
    plank(x,y+.103*s,.61,w*.95,.049,.047,0x7b452b,.013)
    for i in [-1,1]:
        a = x+i*.046*s
        # 圆眼窝与斜眉
        for z,r,colr in [(.616,.045,0x653429),(.629,.033,0xffedbd),(.638,.018,0x392329)]:
            pole((a,-z+.015,y+.006),(a,-z,y+.006),r*s,colr,9)
        plank(a,y+.054*s,.639,.107*s,.036,.053,c,.011,.27*i)
        plank(a,y+.106*s,.637,.024,.022,.01,0xf5c966,.003,.74)
    plank(x,y-.074*s,.619,.155*s,.064,.043,0x482229,.014)
    for i in range(-2,3):
        plank(x+.026*i*s,y-.061*s-.003*abs(i),.642,.019,.022,.012,0xffe5ab,.003)
    pole((x,-.665,y-.034),(x,-.644,y+.044),.025,0xe7a54d,6,.012)

def shop():
    begin(2011)
    thatch(-.06,[(1.2,.91,1.59,.87,.65,1.80),(.974,.728,1.758,.62,.455,1.984),
                  (.749,.56,1.921,.43,.31,2.16),(.54,.409,2.075,.215,.16,2.32),
                  (.321,.241,2.242,.036,.025,2.477)])
    for i in range(9):
        plank(0,.04,-.722+i*.155,2,.08,.155,[0xbb8250,0xc18e5b,0xcb9662][i%3],.007)
    for i in range(15):
        bamboo(-.77+i*.11,.36,.72,.055,[0xd7be69,0xe3c877,0xc5b060][i%3],.08,6)
    plank(0,.83,.3,1.74,.07,.42,0xe4b67d,.019)
    plank(0,.789,.3,1.76,.032,.44,0x98582e)
    for y in [.15,.73]:
        pole((-.92,-.422,y),(.92,-.422,y),.029,0x915630,7)
    for x in [-.9,.9]:
        for z in [-.62,.5]:
            bamboo(x,z,1.68,.063,0xa37240,0,8,4)
            for y in [.17,.765,1.374]:
                binding(x,z,y,.074)
        pole((x,-.77,1.49),(x,.83,1.49),.047,0x885430,7)
    for z in [-.65,.5]:
        pole((-1.1,-z,1.48),(1.1,-z,1.48),.049,0x885430)
    for i in range(13):
        plank(-.792+i*.132,.58,-.6,.132,1,.05,[0xbfa45b,0xc7b068][i%2],.008)
    plank(0,1,-.52,1.5,.04,.16,0xa8774f)
    for i,c in enumerate([0x4ab8a0,0xf2a03a,0xe8473a,0x8ad04a,0xf2d04a,0x6a8ae8]):
        x = -.6+i*.24
        pole((x,.52,1.02),(x,.52,1.15),.04,c)
        pole((x,.52,1.14),(x,.52,1.22),.025,c,6,.016)
    mask(-.9,1.05,.2,0x349f9b)
    mask(.9,1.05,.2,0xee8532)
    mask(-.9,.62,.18,0xdd4d3b)
    save('bar',.29,.45)

def museum():
    begin(544)
    thatch(-.44,[(.945,.129,1.132,.88,.043,1.207),(.9,.077,1.184,.851,.012,1.25)],.54)
    for x in [-.86,.86]:
        bamboo(x,-.44,1.2,.047,0x875736,0,7,3)
        for y in [.34,1.045]:
            binding(x,-.44,y,.061)
    plank(0,.72,-.44,1.66,.74,.03,0x2f6f78)
    for y in [.34,1.1]:
        plank(0,y,-.44,1.79,.058,.071,0x925932)
    for i in range(9):
        plank(-.72+.18*i,-.035,0,.179,.07,1,[0xd4a26d,0xbc8757,0xc58f5b][i%3],.007)
    plank(0,-.085,0,1.66,.03,1.04,0x7a5236)
    plank(0,.11,-.08,1.62,.22,.56,0x875536,.024)
    plank(0,.2375,-.08,1.66,.035,.6,0x3f7480)
    for i in [-1,0,1]:
        plank(.521*i,.103,.2,.484,.113,.02,0xb17b4d,.006)
        plank(.521*i,.103,.212,.45,.086,.01,0x754732,.004)
        plank(.521*i,.103,.219,.043,.043,.01,0xf1c36a,.004,.785)
    save('museum',.23)

# 成束的竹篱，可沿地形排放
def screen():
    begin(47)
    for i in range(8):
        x = (i-3.5)*.068
        h = .82*rng.uniform(.93,1.01)
        bamboo(x,0,h,.034,[0xe9ce77,0xc9b462,0xd6c26c][i%3],0,6,1)
        faces.append([vertex(V((x,0,h+.001))+radial(tau*k/6)*.021,0x96733d) for k in range(6)])
    for x in [-.272,0]:
        pole((x,.034,0),(x,.034,.904),.044,0x97603a,7)
    for y in [.181,.511]:
        pole((-.273,-.043,y),(.273,-.043,y),.023,0x925e37,7)
        for x in [-.236,.034]:
            for side in (-1,1):
                pole((x-.032,-.064,y+.038*side),(x+.032,-.064,y-.038*side),.009,0x68402a,4)
    save('screen',.12)

# 弧形桥面与楔形券石，沿桥拱放置
def bridge():
    begin(98)
    def arch(x): return .2*(1-(x/.95)**2)
    for i in range(11):
        x = (i-5)*1.9/11
        plank(x,arch(x)-.037,0,.172*sqrt(1+(.44*x)**2),.074,.59,
              [0x948ba2,0x8a839b,0xa198ac][i%3],.01,-math.atan(.44*x))
    save('deck',.13)
    begin(91)
    for side in [-1,1]:
        z = side*.32
        for i in range(9):
            x = (i-4)*.225
            plank(x,arch(x)+.147,z,.223*sqrt(1+(.44*x)**2),.085,.146,
                  [0x9d95b0,0x8c84a0,0xaea4b4][i%3],.01,-math.atan(.44*x))
        for i in range(13):
            x = (i-6)*.156
            start = len(pts)
            plank(x,0,z,.155,1,.104,[0x716887,0x7f758b,0x655e78][i%3],.009)
            for k in range(start,len(pts)):
                u,v,h = pts[k]
                bottom = -.32+.36*sqrt(max(0,1-(u/.62)**2))
                pts[k] = (u,v,bottom+(h+.5)*(arch(u)+.113-bottom))
    save('bridge',.16)

# 原木断面的年轮与侧面的树皮
def seat():
    begin(843)
    n = 20
    rows = []
    for h,r in [(-.41,.131),(-.392,.143),(-.23,.14),(.12,.136),(.39,.137),(.41,.126)]:
        row = []
        for i in range(n):
            a = tau*i/n+.055*sin(i*4+h*7)
            depth = .92 if i%4==0 else 1
            p = radial(a)*r*(depth+.037*sin(i*3+h)) + up*h
            row.append(vertex(p,[0x693e29,0x996040,0xad7245,0x925835][i%4],1+.05*sin(i+h*9)))
        rows.append(row)
    loft(rows,False)
    ends = {1:rows[-1],-1:[rows[0][0]]+rows[0][:0:-1]}
    for side in [-1,1]:
        rows = []
        for j,(r,c) in enumerate([(.123,0xe0b47b),(.102,0xf2ca8e),(.096,0xcc894e),(.086,0xe8af68),(.052,0xd89154),(.045,0xf2c381)]):
            rows.append([vertex(radial(tau*i/n*side)*r*(1+.032*sin(i))+up*(.411+j*.0004)*side,c) for i in range(n)])
        loft(rows,False)
        faces.append(rows[-1])
        link(ends[side],rows[0])
    save('log',.1)

# 叶片：边缘向下翻，背面简化
def blade(ring,mid,c):
    ids = [vertex(p,c, .84 if i==0 else 1) for i,p in enumerate(ring)]
    m = vertex(mid,c,1.06)
    for i,v in enumerate(ids): faces.append((ids[i-1],v,m))
    faces.append(ids[::-1])

def plants():
    begin(915)
    for i in range(5):
        a = i*GOLD
        f = radial(a)
        g = up.cross(f)
        reach = .5-.042*i
        def p(t):
            return reach*f*t+up*(.013+(.26+i*.03)*sin(2.41*t))
        rows = []
        for j in range(6):
            t = j/5
            w = .01-.008*t
            rows.append([vertex(p(t)+g*s*w+up*h*w,0x9ec446) for s,h in [(1,0),(0,1),(-1,0)]])
        for row,nextrow in zip(rows,rows[1:]): link(row,nextrow,False)
        for j in range(5):
            t = .175*j+.08
            colr = [0x419345,0x57ae45,0x84c848,0x65b638,0x90ce49][(i+j//3)%5]
            for side in [-1,1]:
                tip = p(t+.21)+side*g*(.054+.067*sin(t*pi))+up*.012
                ring = [p(t),p(t+.17),tip,p(t+.042).lerp(tip,.65)-f*.034]
                if side<0: ring.reverse()
                mid = (p(t+.08)+tip)*.5+up*.012
                blade(ring,mid,colr)
    save('fern',.12)
    begin(734)
    for i in range(6):
        f = radial(i*GOLD)
        g = up.cross(f)
        o = f*.115+up*(.266+.045*i)
        pole((0,0,0),o,.012,0x508a43,5,.008,False)
        c = [0x258762,0x399556,0x409f5f,0x43ab61,0x60b95a,0x80c74e][i]
        def vein(t): return o+f*(.406*t)+up*(.085*sin(pi*t)-.15*t+t*i*.015)
        # 心形缺口，叶缘分裂
        for side in [-1,1]:
            rim = [(-.105,.16),(.02,.37),(.18,.45),(.25,.18),(.29,.47),(.45,.43),(.51,.17),(.54,.39),(.76,.275),(.8,.1),(.82,.195),(1,0)]
            ids = [vertex(o,c,.76)]
            for t,w in rim:
                ids.append(vertex(vein(t)+g*w*.4*side-up*(w*.176),c,.86+.12*t+.06*sin(27*t)))
            ids += [vertex(vein(.72),c,1.04),vertex(vein(.38),c,1.04)]
            tris = [(m,k+1,k) for l,r,m in [(0,4,14),(4,7,14),(7,10,13),(10,12,13)] for k in range(l,r)]
            tris.append((7,13,14))
            back = [vertex(pts[v],c,.88) for v in ids]
            for tri in tris:
                t = tri if side>0 else tri[::-1]
                faces.extend([[ids[k] for k in t],[back[k] for k in t[::-1]]])
        for j in range(3):
            pole(vein(j/3),vein((j+1)/3),.006-.0015*j,0xc0d863,3,caps=False)
    save('monstera',.22)
    begin(821)
    # 叶丛中心与下垂的外圈叶
    loft([[vertex((cos(i*tau/9)*r,sin(i*tau/9)*r*.77,h),0x398c42) for i in range(9)]
          for h,r in [(-.01,.133),(.104,.302),(.241,.244),(.36,.154)]])
    for i in range(30):
        a = i*GOLD
        f,g = radial(a),radial(a+pi/2)
        high = i/30
        p = f*(.181-.14*high)+up*(.068+.243*high)
        d = f*(.211-.06*high)+up*(-.054+.149*high)
        def leaf(t,v,lift):
            q = p+d*t+g*v+up*lift
            q.y *= .79
            return q
        c = [0x3a9045,0x479c40,0x6ab340,0x368947,0x55a445][i%5]
        blade([leaf(t,v,h) for t,v,h in [(0,0,0),(.33,-.092,.038),(.69,-.116,.047),(1,0,0),(.64,.119,.044),(.34,.106,.046)]],leaf(.49,0,.091),c)
    for i in range(6):
        f = radial(i*GOLD+.32)
        g = up.cross(f)
        p = f*(.275 if i<4 else .133)+up*(.277 if i<4 else .401)
        p.y *= .76
        normal = (up+f*(1.15 if i<4 else .52)).normalized()
        v = normal.cross(g)
        for j in range(5):
            a = j*tau/5
            u,w = g*cos(a)+v*sin(a),v*cos(a)-g*sin(a)
            petals = [vertex(p+u*dist+w*wid+normal*h,0xfe4d56,k) for dist,wid,h,k in [
                      (0,0,-.014,.73),(.048,-.041,.019,.94),(.092,-.022,.029,1.14),
                      (.082,.036,.035,1.1),(.04,.034,.01,1)]]
            mid = vertex(p+u*.055+normal*.014,0xfa3c4c)
            for k in range(5): faces.append((petals[k-1],petals[k],mid))
        pole(p,p+normal*.063,.008,0xffd447,4)
        pole(p+normal*.054,p+normal*.071,.016,0xffec68,5,.011)
    save('hibiscus',.125)

def grill():
    begin(84)
    # 两层石砌炉膛
    for layer in range(2):
        y = .092+layer*.178
        for side in [-1,1]:
            widths = [.31,.35,.33] if layer==0 else [.205,.279,.286,.22]
            x = -.495
            for w in widths:
                plank(x+w/2,y,side*rng.uniform(.235,.26),w-.004,.181,.182,rng.choice([0x655868,0x594b5f,0x53465c,0x756575]),.043,rng.uniform(-.037,.037))
                x += w
            plank(side*.403,y,0,.182,.179,.303,0x524458,.028)
    plank(0,.414,0,1.08,.134,.70,0x483846,.035)
    # 裂纹沿不规则的冷凝块展开
    grid = [[V((-.51+i*.17+(.0 if i in (0,6) else rng.uniform(-.061,.061)),
               -.32+j*.16+(.0 if j in (0,4) else rng.uniform(-.054,.054)),.485)) for i in range(7)] for j in range(5)]
    for j in range(4):
        for i in range(6):
            ring = [grid[j][i],grid[j][i+1],grid[j+1][i+1],grid[j+1][i]]
            mid = sum(ring,V((0,0,0)))*.25
            rows = []
            for t,h,c in [(0,-.003,0xff7826),(.056,-.002,0xfa5521),(.115,0,rng.choice([0x47374a,0x554350,0x3e3244]))]:
                rows.append([vertex(v.lerp(mid,t)+up*h,c) for v in ring])
            for a,b in zip(rows,rows[1:]): link(a,b)
            faces.append(rows[-1])
    save('grill',.2)

# 火山岩柱群：倾斜的柱状节理和断面
def columns():
    begin(411)
    for x,z,r,h in [(-.19,0,.163,.74),(.075,-.05,.191,1),(.268,.027,.125,.61),(.006,.151,.142,.495),(-.251,.151,.092,.273)]:
        rows = []
        phase = rng.uniform(-.35,.35)
        tint = rng.uniform(.88,1.04)
        for t,w,c in [(-.96,1.16,0x594e60),(.25,1.07,0x625471),(.85,1,0x72637a),(.98,.8,0x87788a)]:
            row = []
            for i in range(6):
                a = tau*i/6 + phase
                y = t*h+.038*cos(a+phase*3)
                row.append(vertex((x+cos(a)*r*w,-z+sin(a)*r*w+.38*abs(y),y),c,tint*(1+.058*cos(a*3))))
            rows.append(row)
        loft(rows,False)
        faces.append(rows[-1])
    save('columns',.32,.45)

for i in range(3):
    basalt(i)
columns()
palm()
shop()
museum()
screen()
bridge()
seat()
plants()
grill()
