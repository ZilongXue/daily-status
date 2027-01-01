# 雪岛：坐标为右、前、上，导出时转 Blender 坐标
# /opt/bl/bin/python tools/blender/snow_v75.py site/models
# /opt/bl/bin/python tools/blender/quantize.py site/models/sn2_*.glb
import random
from math import sin, cos, pi, tau, sqrt
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import common

SNOW, ICE, LIP = 0xe8edf8, 0xc0d8ee, 0xdce5f6
CREAM, RED, GOLD = 0xfff2d9, 0xd63b32, 0xffbd42
V, C, F, flat = [], [], [], []

def vert(p, c):
    V.append((p[0], -p[1], p[2]))
    C.append(c)
    return len(V)-1

def face(ids, sharp=False):
    F.append(tuple(reversed(ids)))
    flat.append(sharp)

def strip(a, b, closed=True, sharp=False):
    for i in range(0 if closed else 1, len(a)):
        face([a[i-1], a[i], b[i], b[i-1]], sharp)

def loft(rows, caps=True, sharp=False):
    for a,b in zip(rows, rows[1:]):
        strip(a,b,sharp=sharp)
    if caps:
        face(rows[0][::-1], True)
        face(rows[-1], True)

def ring(n, fn, c):
    return [vert(fn(tau*i/n), c) for i in range(n)]

def oval(x,y,z,w,d,h,c,n=10,levels=5,tilt=0):
    rows = []
    for j in range(1,levels):
        t = pi*(j/levels-.5)
        rows.append(ring(n, lambda a:(x+w*cos(a)*cos(t)+tilt*sin(t), y+d*sin(a)*cos(t), z+h*sin(t)), c))
    loft(rows,False)
    for k,s in [(0,-1),(-1,1)]:
        v = vert((x+s*tilt,y,z+s*h),c)
        r = rows[k][::s]
        for i in range(n):
            face([r[i-1],r[i],v])

# 截角木料，长轴两端可单独收口
def rect(w,d,b):
    a,h = w/2,d/2
    if not b:
        return [(-a,-h),(a,-h),(a,h),(-a,h)]
    return [(-a+b,-h),(a-b,-h),(a,-h+b),(a,h-b),(a-b,h),(-a+b,h),(-a,h-b),(-a,-h+b)]

def beam(x,y,z,w,d,h,c,b=.008,axis=2,lean=0,shingle=0,open_ends=False):
    a,e,l = [(d,h,w),(h,w,d),(w,d,h)][axis]
    rows = []
    for t in [-l/2,l/2]:
        row = []
        for u,v in rect(a,e,b):
            dx,dy,dz = [(t,u,v),(v,t,u),(u,v,t)][axis]
            row.append(vert((x+dx,y+dy,z+dz+lean*dy),c))
        rows.append(row)
    if shingle:
        # 瓦片只露出端面、下缘与窄侧边
        face(rows[1 if shingle>0 else 0][::shingle],True)
        strip(rows[0][5:]+rows[0][:2],rows[1][5:]+rows[1][:2],False,True)
    else:
        loft(rows,not open_ends,sharp=True)

def save(name, radius=.1, strength=.39, normals=None):
    scene = common.reset()
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = 1
    me = bpy.data.meshes.new(name)
    me.from_pydata(V, [], F)
    me.update()
    for p,f in zip(me.polygons,flat):
        p.use_smooth = not f
    if normals:
        me.normals_split_custom_set_from_vertices([normals.get(i,(0,0,0)) for i in range(len(V))])
    o = bpy.data.objects.new(name,me)
    scene.collection.objects.link(o)
    col = me.color_attributes.new('Col','FLOAT_COLOR','POINT')
    me.color_attributes.active_color = col
    # 短程余弦半球采样，缝隙略暖
    bvh = BVHTree.FromPolygons(V,F)
    samples = []
    for i in range(40):
        u = (i+.5)/40
        samples.append(Vector((sqrt(u)*cos(i*common.GOLD),sqrt(u)*sin(i*common.GOLD),sqrt(1-u))))
    for i,v in enumerate(me.vertices):
        n = normals.get(i,v.normal) if normals else v.normal
        q = n.to_track_quat('Z','Y')
        p = v.co + n * .00045
        occ = 0
        for direction in samples:
            dist = bvh.ray_cast(p,q @ direction,radius)[3]
            if dist is not None:
                occ += 1-dist/radius
        k = min(.4,occ*strength/len(samples))
        col.data[i].color = [((C[i]>>shift & 255)/255)**2.2 * (1-k*f) for shift,f in [(16,.89),(8,.96),(0,1)]]+[1.]
    common.export('sn2_'+name,[o])
    for a in (V,C,F,flat):
        a.clear()

def fir(seed,tiers):
    rng = random.Random(seed)
    normals = {}
    loft([ring(9,lambda a:(r*cos(a),r*sin(a),h),0x794832) for r,h in [(.055,-.05),(.042,.08),(.032,.33)]])
    # 每层一圈下垂的松枝，雪沿略微外卷
    for j in range(tiers):
        k = j/(tiers-1)
        tip = j==tiers-1
        z = .147+(.549 if tiers==4 else .473)*k
        r = .325-.184*k
        h = (1.07 if tiers==4 else 1.008)-z if tip else .355
        count = (6,6,5,4)[j] if tiers==4 else (6,5,4)[j]
        n = count*4
        phase = rng.uniform(0,6)
        shift = .032*sin(phase+j)
        green = [0x438e72,0x378164,0x508f70][(j+seed)%3]
        limbs = [(rng.uniform(.876,1.067), rng.uniform(-.024,.019),rng.uniform(.572,.936)) for _ in range(count)]
        def edge(s,t,fold,c,snow=0):
            row = []
            for i in range(n):
                a = tau*(i+.024*sin(i*pi*.5))/n + phase + .12*t
                u = (i+2)//4
                amp,dip,cover = limbs[u%count]
                if i%4==2:
                    # 枝间平分两侧的高度和积雪量
                    amp,dip,cover = [(a+b)/2 for a,b in zip((amp,dip,cover),limbs[u-1])]
                lobe = [1,.754,.17,.754][i%4]
                wave = (dip + .041*(1-lobe))*(1-t)
                rr = r*s*(1+fold*(amp-1-.186*(1-lobe)) + snow*(cover-.78))
                x = rr*cos(a)+shift*k*t
                y = rr*sin(a)+.008*k
                row.append(vert((x,y,z+h*t+wave-.211*snow*(cover-.78)),c))
            return row
        root = vert((0,0,z+.028),0x215744)
        lip = edge(.919,-.022,1,0x28644f)
        rim = edge(1,.092,1,green)
        joint = edge(.74,.34,.87,0x316852,1)
        loft([lip,rim,joint],False)
        for i in range(n):
            face([root,lip[i],lip[i-1]])
        snow = [edge(.74,.34,.87,0xb7cee2,1), edge(.852,.353,.92,LIP,1),
                edge(.789,.486,.8,SNOW,.83), edge(.409,.778,.42,0xd6e3f4,.26)]
        if tip:
            snow += [edge(.24,.933,.15,SNOW),edge(.118,1,.08,SNOW)]
        # 沿圆弧连续转动法线，弱化枝间折痕
        for row,slope in zip([lip,rim,joint]+snow,[-1.32,-.08,1.08,-1.61,-.26,.59,.85,.68,1.94]):
            for i,v in enumerate(row):
                x,y,_ = V[v]
                radial = Vector((x,y,0)).normalized()
                tangent = Vector((radial.y,-radial.x,0))
                a = i*pi/2
                normal = radial + tangent*(.225*sin(a)) + Vector((0,0,slope+.09*cos(a)))
                normals[v] = normal.normalized()
        loft(snow,False)
        face(snow[-1],True)
    save('fir_'+str(seed),.16,normals=normals)


def roof(name,L,B,H,thick):
    rng = random.Random(712)
    shop = name=='shop'
    half = L/2
    pitch = H/B
    c = [0x84472f,0x93563a,0x75412d,0x9c6040]
    for side in [-1,1]:
        # 檐口有错缝的木瓦，山墙外留封檐板
        beam(0,side*(B/2-.01),H/2,L,B+.026,.065,0x633826,0,lean=-side*pitch)
        n = round(L/.148)
        for i in range(n):
            d = .16+rng.uniform(-.018,.018)
            beam((i+.5)*L/n-half,side*(B-.042),.041*pitch+.024,L/n-.003,d,.079,c[i%4],.01,1,-side*pitch,side)
        for s in [-1,1]:
            beam(s*(half-.015),side*B/2,H/2-.002,.064,B+.04,.115,0x78402b,.009,1,-side*pitch)

    # 一张连续的雪被：横剖面从后檐卷至前檐，屋脊压圆
    rows = []
    n = round(L*12)
    sections = [(half-.085)*(-1+2*i/n) for i in range(n+1)]
    for x in [-half-.042,-half-.016]+sections+[half+.016,half+.042]:
        end = max(0,(abs(x)-half+.085)/.127)
        row = []
        for s in (-1,1):
            u = 2*x/L
            a = .5+.25*sin(x*13+s*3.6)+.25*sin(x*21+s)
            dip = (a**1.7)*.088-.054
            inset = .078 if shop and s>0 and abs(x)<.37 else 0
            edge = B+.048+.054*a-.031*end**2-inset
            cap = thick+.06-.083*end**3
            pts = [(B-.117,.024,0xc0cee3), (edge-.045,.011-dip+.035*end,0xbdcfe7),
                   (edge,.057-dip+.022*end,0xd5e1f3),(edge-.013,cap*.84-dip*.6,LIP),
                   (edge-.095,cap+.015-dip*.34,SNOW)]
            for f in (.73,.41,.11):
                bulge = .089*(1-u*u)+.044*cos(7*x+4*f+s)+.018*sin(x*10-9*f)
                pts.append((B*f,H*(1-f)+cap+bulge,0xe4e9f4 if f<.7 else 0xd5e0f2))
            if s<0:
                pts.append((0,H+cap+.039+.029*sin(8*x),SNOW))
            else:
                pts.reverse()
            for d,z,c in pts:
                row.append(vert((x,d*s,z),c))
        if rows:
            strip(row,rows[-1],False)
        rows.append(row)
    # 侧檐随坡折回木板底下
    for side,row in [(-1,rows[0]),(1,rows[-1])]:
        base = []
        for v in row[4:-4]:
            y = -V[v][1]
            base.append(vert((side*(half-.017),y,H-pitch*abs(y)+.013),ICE))
        outer = row[4:-4]
        if side==1:
            strip(base,outer,False)
        else:
            strip(outer,base,False)
        for end in [-1,1]:
            ids = row[:5]+[base[0]] if end==-1 else [base[-1]]+row[-5:]
            face(ids[::-side])
    for s in (-1,1):
        for i in range(round(half*10)):
            x = rng.uniform(-half+.05,half-.05)
            if shop and abs(x)<.34 and s==1:
                continue
            for offset in (0,.04) if i%3==0 else (0,):
                d = s*(B+.059)
                h = rng.uniform(.08,.21)*(1 if name=='cabin' else .77)-offset
                bot = vert((x+offset,d,-h-.045),0xb0daf1)
                r = ring(5,lambda a:(x+offset+.018*cos(a),d+.018*sin(a),.108),0xe4f2fb)
                for j in range(5):
                    face([r[j],r[j-1],bot])
    save('roof_'+name,.145,.34)

def stone(cliff=False):
    # 圆角岩层与独立的雪帽
    rows = []
    foot = [(.82,-1.45,0x64738f),(.92,-.87,0x737f96),(.85,-.46,0x6b738d),(.96,-.356,0x5b637b)] if cliff else [(.78,-.64,0x586174)]
    for r,h,c in foot+[(1,-.28,0x6b7288),(1,.12,0x8892ac),(.84,.44,0x747d93),(.56,.59,0x898fa0)]:
        def p(a):
            f = r*(.965+.048*sin(3*a+.7)+.043*cos(4*a+h))
            return (f*cos(a)+.1*h,f*sin(a)*.92+(.322*min(0,h) if cliff else 0),h+.083*cos(2*a)+.056*sin(a))
        grey = (c >> 8) & 255
        rows.append(ring(10,p,grey * 0x010101))
    loft(rows)
    rows = []
    for r,h,c in [(.74,.326,ICE),(.963,.315,0xc6d7ec),(.993,.485,LIP),(.83,.706,SNOW),(.54,.816,SNOW)]:
        def p(a):
            f = r*(.96+.055*sin(3*a+.7)+.043*cos(4*a+.45))
            return (f*cos(a)+.044,f*sin(a)*.92,h+r*r*(.1*cos(2*a)+.048*sin(a)+.064*cos(4*a+.6)))
        rows.append(ring(11,p,c))
    loft(rows)
    save('ledge' if cliff else 'rock',.4)

def step():
    rows = []
    for x in (-.39,-.35,-.17,.02,.2,.33,.361):
        r = .052+.01*sin(29*x)-.027*(abs(x)>.35)
        rows.append(ring(7,lambda a:(x,.009+r*cos(a),.026+.025*sin(a)+.009*cos(17*x)+.012*cos(a)),LIP))
    loft(rows)
    save('step',.035)

# 原木两端留树皮圈与偏心的年轮
def log(axis,offset,h,reach,c):
    def section(t,r,col,dz=0):
        return ring(10,lambda a:(t,offset+r*cos(a),h+r*sin(a)+dz) if axis==0 else
                    (offset+r*sin(a),t,h+r*cos(a)+dz),col)
    body = []
    for s in [-1,1]:
        rows = [section(s*(reach-.012),.076,c),section(s*reach,.066,0x915935),
                section(s*(reach+.001),.060,0xe9b779)]
        rows += [section(s*(reach+.002),.038,0xba7847,.004),section(s*(reach+.003),.029,0xf3c588,.004)]
        loft(rows[::s],False)
        face(rows[-1][::s],True)
        body.append(rows[0])
    if axis==1:
        # 侧墙原木在横木交叉处上下开槽
        seats = []
        for t,depth in [(-.75,.53),(-.661,1),(.661,1),(.75,.53)]:
            seats.append(ring(10,lambda a:(offset+.076*sin(a),t,h+.076*cos(a)*depth),c))
        loft([body[0]]+seats+[body[1]],False)
    else:
        strip(*body)

def cabin():
    timber = [0xba7946,0xb97f4f,0xc48b58,0xae703d]
    # 半层错位搭角
    for i in range(7):
        z = .192+i*.14
        for s in [-1,1]:
            log(0,s*.75,z,1.138-.012*(i%2),timber[i%4])
            log(1,s,z+.066,.888-.013*((i+1)%2),timber[(i+2)%4])
    for i in range(5):
        beam((i-2)*.087,.841,.522,.086,.052,.8,[RED,0xcb3128,0xdb4131][i%3],.006)
    for s in [-1,1]:
        beam(.244*s,.834,.537,.056,.088,.833,CREAM)
        beam(-.161,.872,.29+(s+1)*.257,.102,.012,.022,0x643d32,0)
    beam(0,.839,.943,.565,.098,.068,CREAM,axis=0)
    for x in [-.62,.62]:
        for s in [-1,1]:
            beam(x+s*.19,.837,.67,.042,.073,.419,CREAM)
            beam(x,.837,.67+s*.189,.38,.073,.041,CREAM,axis=0)
            u = x+s*.288
            beam(u,.83,.67,.139,.036,.428,0xa02e26)
            for i in range(5):
                beam(u,.855,.497+i*.084,.136,.028,.077,RED,.006,0,-.24)
        beam(x,.87,.43,.494,.158,.057,CREAM,axis=0)
        oval(x,.888,.468,.237,.079,.038,SNOW)
    save('cabin',.175,.434)

def chimney():
    colors = [0x9d9d9d,0x999999,0x848484,0xadadad,0x8e8e8e]
    for j in range(5):
        for i in [-1,1]:
            x,y = (i*.07,0) if j%2 else (0,i*.07)
            w,d = (.139,.28) if j%2 else (.28,.139)
            beam(x,y,.162+j*.098,w,d,.097,colors[(j+i)%5],.015,j%2)
    beam(0,0,.628,.35,.35,.068,0x767676,.022)
    rows = []
    for w,z,b,c in [(.19,.63,.03,0x342632),(.16,.70,.04,0x646464),(.161,.72,.04,LIP),
                     (.24,.747,.06,SNOW),(.34,.711,.067,SNOW),(.366,.656,.05,LIP),(.31,.641,.056,ICE)]:
        rows.append([vert((x,y,z+.009*sin(x*27+y*6)),c) for x,y in rect(w,w,b)])
    loft(rows[::-1],False)
    save('chimney',.095)

def crate():
    # 三层倒角板，端面藏进角柱
    for side in [-1,1]:
        for i,c in enumerate([0xc08b56,0xd2a16b,0xbd8752]):
            z = (i+.5)*.7/3
            beam(0,side*.451,z,.846,.074,.226,c,.015,0,open_ends=True)
            beam(side*.451,0,z,.074,.846,.226,c,.015,1,open_ends=True)
        for end in [-1,1]:
            beam(side*.452,end*.452,.35,.096,.096,.7,0xa97042,0)
    save('crate',.19)

def market():
    t = [0xb47a4a,0xc48a57,0xb37746,0xb77c50,0xc08551]
    for i in range(12):
        x=(i-5.5)*1.4/12
        beam(x,.249,.385,.116,.059,.778,t[i%5],.009,open_ends=True)
        beam(x,-.301,.747,.116,.061,1.499,t[(i+3)%5],.009,open_ends=True)
    for s in [-1,1]:
        for i in range(5):
            beam(s*.708,-.25+i*.123,.747,.061,.122,1.499,t[(i+2)%5],.008,open_ends=True)
        for y in [-.29,.295]:
            beam(s*.705,y,.767,.087,.088,1.55,0x86502f,.012)
        beam(s*.706,.295,.942,.102,.103,.075,0xc78949)
        for z in [.14,1.4]:
            beam(s*.731,0,z,.042,.59,.068,0x986037,.006,1)
    for z in [.06,1.394]:
        beam(0,-.33,z,1.422,.065,.083,0x965732,axis=0)
    beam(0,.264,.062,1.42,.068,.082,0x965732,axis=0)
    for i in range(5):
        beam(0,.03+(i-2)*.144,.802,1.526,.143,.076,[0xd1975b,0xdca56c,0xdda163][i%3],.011,0)
    save('market',.23)

def igloo():
    # 每块砖沿球面弯曲，砖缝内收
    def block(point,pad,shade):
        rows = []
        for t,r,c in [(0,-.037,0xa2c1db),(.036,-.012,0xcde1ef),(.085,.004,shade)]:
            a,b = .5-t*pad,.5-t
            uv = [(-a,-b),(0,-b),(a,-b),(a,b),(0,b),(-a,b)]
            rows.append([vert(point(u,v,r),c) for u,v in uv])
        loft(rows,False)
        mid = vert(point(0,0,.009),shade)
        for i in range(6):
            face([rows[-1][i-1],rows[-1][i],mid])
    shades = [0xe1edfa,0xd5e6f4,0xe8f1fa,0xdbe9f7]
    for j,n in enumerate([15,14,12,10,7]):
        for i in range(n):
            def dome(u,v,r):
                a = (i+u+.5*(j%2)+.25*n)*tau/n
                phi = -.036+(j+v+.5)*.29
                f = (1+r)*cos(phi)
                return (f*cos(a),f*sin(a),(.86+r)*sin(phi))
            block(dome,.69,shades[(i*3+2*j+i//3)%4])
    oval(0,0,.832,.232,.232,.074,SNOW,14)
    for i in range(9):
        def arch(u,v,r):
            a = (i+.5+u)*pi/9
            return ((.46+r)*cos(a),.955-v*.35,(.46+r)*sin(a))
        block(arch,1,shades[i%4])
        # 门洞内壁、正面拱石
        seam = []
        for r in [.325,.448]:
            seam.append([vert((r*cos(a),1.121,r*sin(a)),0xafc8de) for a in
                         [i*pi/9,(i+.5)*pi/9,(i+1)*pi/9]])
        strip(seam[0],seam[1],False)
        rows = []
        for y,r,g,c in [(1.13,.423,0,0x88b2d2),(1.146,.436,.034,LIP),
                        (1.151,.35,.05,SNOW),(1.13,.336,0,ICE),(1.009,.336,0,0x93b0d1)]:
            row = []
            for u in (g,.5,1-g):
                a = (i+u)*pi/9
                row.append(vert((r*cos(a),y,r*sin(a)),c))
            if rows:
                strip(row,rows[-1],False)
            rows.append(row)
    save('igloo',.168,.32)

def tomte():
    for s in [-1,1]:
        oval(.064*s,.048,.038,.056,.073,.038,0x51312a,8,4)
        oval(.117*s,.013,.181,.043,.052,.096,0x8292a8,8,4,-s*.035)
        oval(.131*s,.067,.144,.038,.046,.042,0xba3028,8,4)
    loft([ring(12,lambda a:(r*cos(a),r*.81*sin(a),z),c) for z,r,c in [
        (.044,.11,0x455476),(.064,.153,0x5b7092),(.091,.149,0x8699b5),(.246,.111,0x7d8ca7),(.326,.088,0x5f7895)]])
    # 分绺白胡子、绒帽和小手套
    oval(0,.073,.239,.11,.065,.119,CREAM,10)
    for s in [-1,1,0]:
        oval(.055*s,.112,.224-.03*(1-abs(s)),.043,.038,.09,0xfff6e6,8,5,s*.021)
    loft([ring(14,lambda a:(r*cos(a)+x,r*.89*sin(a)+y,z+.009*cos(a)),c) for x,y,z,r,c in [
        (0,0,.32,.12,0xb42925),(0,0,.341,.134,0xb42925),(0,0,.373,.123,0xe04336),
        (0,0,.393,.121,RED),(-.005,-.005,.47,.089,RED),(-.027,-.03,.59,.056,0xd6332c),
        (-.064,-.047,.652,.032,0xdb4134),(-.11,-.036,.643,.01,0xd6332c)]])
    oval(-.113,-.034,.637,.043,.041,.043,CREAM,9)
    oval(0,.128,.324,.046,.043,.043,0xf4957a)
    save('tomte',.077)

def dala():
    # 木雕轮廓，鞍、鬃毛、缰绳和两面彩绘
    blue,green,ink = 0x2866a8,0x238061,0x452524
    # 横向截面
    def carve(profile,n=12):
        rows = []
        for x,z,r,h,c in profile:
            rows.append(ring(n,lambda a:(x,r*sin(a),z-h*cos(a)),c))
        loft(rows)
    carve([(-.22,.33,.04,.043,RED),(-.195,.323,.076,.078,RED),
           (-.149,.32,.095,.098,RED),(-.115,.32,.098,.101,GOLD),(-.101,.32,.099,.102,blue),
           (.064,.319,.1,.103,blue),(.082,.316,.097,.105,GOLD),(.116,.315,.093,.11,RED),
           (.181,.315,.077,.096,RED),(.213,.326,.046,.055,RED)])
    for x,s in [(-.142,-1),(.14,1)]:
        for f in [-1,1]:
            rows = []
            for z,r,d,c in [(0,.059,.039,0x963320),(.018,.063,.04,0x99321d),(.03,.062,.04,GOLD),
                             (.047,.06,.039,RED),(.167,.054,.033,RED),(.284,.077,.047,RED)]:
                rows.append(ring(8,lambda a:(x+r*cos(a)+s*.027*(1-z/.284),f*.044+d*sin(a),z),c))
            loft(rows)
    for profile in [
        [(-.188,.25,.036,.034,RED),(-.241,.31,.048,.058,RED),(-.275,.394,.04,.045,RED),(-.269,.434,.025,.019,RED)],
        [(.136,.312,.085,.079,RED),(.151,.39,.087,.086,RED),(.178,.466,.085,.076,RED),
         (.195,.497,.084,.073,GOLD),(.203,.518,.08,.072,RED),(.208,.604,.069,.055,RED)],
        [(.064,.386,.03,.024,ink),(.085,.461,.04,.028,ink),(.116,.551,.044,.026,ink),(.163,.617,.046,.022,ink)]]:
        loft([ring(10,lambda a:(x+r*cos(a),d*sin(a),z),c) for x,z,r,d,c in profile])
    carve([(.137,.59,.04,.045,RED),(.167,.604,.068,.075,RED),(.216,.6,.079,.082,RED),
           (.261,.585,.074,.065,RED),(.32,.554,.057,.055,RED),(.333,.548,.06,.056,GOLD),
           (.35,.543,.059,.055,GOLD),(.36,.538,.058,.054,RED),(.386,.529,.05,.047,RED),(.404,.53,.029,.03,RED)],10)

    for s in [-1,1]:
        oval(.189,s*.043,.667,.03,.022,.057,RED,8,4,-.009)
        oval(.251,s*.075,.607,.016,.006,.017,CREAM,8,4)
        oval(.255,s*.08,.607,.009,.004,.011,ink,7,4)
        oval(.38,s*.053,.535,.008,.004,.007,0x85231b,6,3)
        # 鞍边与花瓣
        for i in range(6):
            a = tau*i/6
            def petal(u,v):
                return (-.019+u*cos(a)-v*sin(a),s*.103,.323+u*sin(a)+v*cos(a))
            face([vert(petal(u,v),CREAM if i%2 else 0xffd564) for u,v in
                  [(.012,0),(.032,.01),(.043,.007),(.048,0),(.043,-.007),(.032,-.01)]][::s])
        oval(-.019,s*.103,.323,.015,.004,.015,RED,7,3)
        for k in [-1,1]:
            oval(-.018+k*.067,s*.102,.329,.009,.003,.012,CREAM,6,3)
        for z,c in [(.266,green),(.386,GOLD)]:
            a = .1-.19*abs(z-.32)
            beam(-.018,s*a,z,.179,.012,.017,c,0)
        for i,c in enumerate([CREAM,green,CREAM]):
            oval(.142+i*.021,s*.085,.397+i*.029,.012,.004,.014,c,6,3)
    save('dala',.057,.35)

def main():
    for seed in range(3):
        fir(seed,3 if seed==2 else 4)
    roof('cabin',2.5,1.042,.7*1.042/.822,.145)
    roof('hut',1.19,.58,.42*.58/.41,.095)
    roof('shop',1.78,.6,.4,.115)
    stone()
    stone(True)
    step()
    cabin()
    chimney()
    market()
    crate()
    igloo()
    tomte()
    dala()

if __name__ == '__main__':
    main()
