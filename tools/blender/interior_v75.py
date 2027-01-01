# 小木屋剖面。/opt/bl/bin/python tools/blender/interior_v75.py site/models
import bpy, sys, os
from contextlib import contextmanager
from math import sin, cos, pi, tau, sqrt
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
from common import reset, export, OUT

# 量化后再交给游戏。脚本内坐标与游戏相同，正面朝 +Z。
args = sys.argv[1:]
sys.argv[1:] = []
from quantize import run
sys.argv[1:] = args
V, C, F = [], [], []
M = Matrix.Identity(4)
S = (-1, 1)
ivory, brass, oak, walnut = 0xfff4dc, 0xffc469, 0xd89c69, 0x945c42

@contextmanager
def at(pos, rot=(0,0,0), scale=(1,1,1)):
    global M
    prev = M
    M = M @ Matrix.Translation(pos) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*scale,1))
    yield
    M = prev

def pt(p,c,f=1):
    V.append(M @ Vector(p))
    C.append(tuple((((c >> i) & 255)/255)**2.2 for i in (16,8,0))+(f,))
    return len(V)-1

def bridge(a,b,closed=True):
    for i in range(0 if closed else 1,len(a)):
        F.append((a[i-1],a[i],b[i],b[i-1]))

def loft(rows, caps=True, closed=True):
    for a,b in zip(rows,rows[1:]): bridge(a,b,closed)
    if caps: F.extend([rows[0][::-1], rows[-1]])

def angles(n):
    return [i*tau/n for i in range(n)]

def lathe(c,p,profile,n=12,caps=True,flute=0):
    x,y,z=p
    rows=[]
    for r,h,*extra in profile:
        k=extra[0] if extra else 1
        rows.append([pt((x+r*cos(a)*(1+flute*cos(6*a)),y+h,z-r*sin(a)*(1+flute*cos(6*a))),c,k) for a in angles(n)])
    loft(rows,caps)

def roundrect(w,h,r,n=2):
    r=min(r,w*.499,h*.499)
    return [(sx*(w/2-r)+r*cos(a),sy*(h/2-r)+r*sin(a))
            for j,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)])
            for a in [(j+i/n)*pi/2 for i in range(n+1)]]

def panel(c,p,whd,r=.01,n=1,b=None):
    x,y,z=p
    w,h,d=whd
    b=min(r*.62,d*.42) if b is None else b
    rows=[]
    for dz,t,k in [(-d/2,0,.76),(d/2-b,0,.83),(d/2,b,1)]:
        rows.append([pt((x+u,y+v,z+dz),c,k) for u,v in roundrect(w-2*t,h-2*t,max(.001,r-t),n)])
    loft(rows)

def ball(c,p,r,n=8,m=4):
    if isinstance(r,(int,float)): r=(r,r,r)
    x,y,z=p
    rows=[]
    for j in range(1,m):
        u=pi*j/m
        rows.append([pt((x+cos(a)*sin(u)*r[0],y-cos(u)*r[1],z-sin(a)*sin(u)*r[2]),c) for a in angles(n)])
    loft(rows,False)
    for s,row in [(-1,rows[0][::-1]),(1,rows[-1])]:
        tip=pt((x,y+s*r[1],z),c)
        for i in range(n): F.append((row[i-1],row[i],tip))

def tube(c,points,r,n=5,loop=False):
    path=list(map(Vector,points))
    rows=[]
    side=None
    for i,p in enumerate(path):
        v=(path[(i+1)%len(path)] if loop or i<len(path)-1 else p)-(path[i-1] if loop or i else p)
        v.normalize()
        if side is None: side=Vector((0,0,1) if abs(v.z)<.92 else (1,0,0))
        up=v.cross(side).normalized()
        side=up.cross(v)
        rr=r[i] if isinstance(r,list) else r
        rows.append([pt(p+rr*(side*cos(a)+up*sin(a)),c) for a in angles(n)])
    loft(rows,not loop)
    if loop: bridge(rows[-1],rows[0])

def rim(c,p,r,d,n=14):
    x,y,z=p
    tube(c,[(x+r*cos(a),y,z+r*sin(a)) for a in angles(n)],d,5,True)

def disc(c,p,r,d,n=12):
    with at(p,(pi/2,0,0)): lathe(c,(0,0,0),[(r,-d/2),(r,d*.22),(r*.85,d/2)],n)

def save(name,reach=.13,ground=False,context=None):
    sc=reset()
    sc.render.threads_mode='FIXED'
    sc.render.threads=1
    me=bpy.data.meshes.new(name)
    me.from_pydata([(x,-z,y) for x,y,z in V],[],F)
    me.update()
    for p in me.polygons: p.use_smooth=True
    # 局部半球采样，只烘近邻的遮蔽，缝隙保留暖色
    if context: context()
    tree=BVHTree.FromPolygons(V,F)
    col=me.color_attributes.new('Col','FLOAT_COLOR','POINT')
    rays=[Vector((cos(i*2.4)*sqrt(1-t*t),t,sin(i*2.4)*sqrt(1-t*t))) for i in range(72) for t in [(i+.5)/36-1]]
    for i,v in enumerate(me.vertices):
        x,y,z=v.normal
        norm=Vector((x,z,-y))
        origin=V[i]+norm*.001
        blocked=0
        for ray in rays:
            k=norm.dot(ray)
            if k<=0: continue
            d=tree.ray_cast(origin,ray,reach)[3] or reach
            if ground and ray.y<0: d=min(d,max(0,-origin.y/ray.y))
            blocked+=k*(1-d/reach)
        oc=min(1,blocked/14)
        col.data[i].color=(*(a*max(.55,C[i][3]*(1-oc*b)) for a,b in zip(C[i],(.38,.43,.45))),1)
    me.color_attributes.active_color=col
    o=bpy.data.objects.new(name,me)
    sc.collection.objects.link(o)
    export('in_'+name,[o])
    run(os.path.join(OUT,'in_'+name+'.glb'))
    V.clear(); C.clear(); F.clear()

# 滚边软垫，前面几圈向外鼓起
def cushion(c,w,h,d,r,edge,tufts=False):
    outline=roundrect(w,h,r,3)
    rows=[]
    for t,z,k in [(.9,-.48,.76),(1,-.16,.9),(1,.14,.95),(.94,.38,1),(.78,.485,1)]:
        rows.append([pt((x*t,y*t,z*d),c,k) for x,y in outline])
    loft(rows,False)
    F.append(rows[0][::-1])
    tube(edge,[(x*.966,y*.966,d*.325) for x,y in outline],.006,4,True)
    if not tufts:
        hub=pt((0,0,d*.59),c)
        for i in range(len(outline)): F.append((rows[-1][i-1],rows[-1][i],hub))
    else:
        ring=rows[-1]
        for t,depth,k in [(.54,.56,1),(.28,.51,.93),(.12,.39,.71)]:
            nxt=[pt((x*t,y*t+.088*(1-t),d*depth),c,k) for x,y in outline]
            bridge(ring,nxt)
            ring=nxt
        F.append(ring)
        disc(0x679e88,(0,.079,d*.43),.016,.013,8)

def heart(c,p,w,d):
    x,y,z=p
    outline=[(-sin(a)**3*w/2,(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2)*w/32) for a in angles(24)]
    rows=[[pt((x+u*t,y+v*t,z+dz*d),c,k) for u,v in outline] for t,dz,k in [(.8,-.45,.8),(1,-.05,.92),(.98,.18,1),(.75,.42,1),(.43,.55,1)]]
    loft(rows)

def sofa():
    green,foam,cord=0x8dcab0,0xb3e5c5,0xe2f5d6
    for s in S:
        for t in S: lathe(walnut,(s*.423,0,t*.178),[(.023,0),(.031,.093)],7)
    panel(green,(0,.144,0),(1.02,.17,.50),.062,3)
    panel(0x78b29b,(0,.4,-.18),(1,.45,.155),.068,3)
    for s in S:
        with at((s*.227,.433,-.137),(-.16,0,0)):
            cushion(0x9fdabe,.456,.392,.172,.075,foam,True)
        with at((s*.195,.257,.06),(-pi/2,0,0)):
            cushion(foam,.392,.416,.11,.057,cord)
        with at((s*.47,.27,.008)):
            cushion(green,.158,.368,.48,.076,foam)
    with at((-.27,.428,-.016),(-.28,.18,.21)):
        cushion(0xffe4bb,.213,.21,.106,.046,ivory)
        # 绣花猫脸
        for s in S:
            with at((s*.064,.094,0),(0,0,-s*.25)):
                lathe(0xffe4bb,(0,0,0),[(.042,-.03),(.034,.017),(.006,.058)],7)
                F.append([pt(q,0xf6a591) for q in [(-.02,.007,.034),(.02,.007,.034),(0,.045,.016)]])
            ball(0x69443d,(s*.043,.01,.062),(.009,.013,.005),6,3)
            ball(0xf89c94,(s*.061,-.012,.06),(.017,.009,.004),6,3)
        tube(0xad6260,[(-.018,-.014,.064),(0,-.023,.067),(.018,-.014,.064)],.005,4)
    with at((-.049,.434,.018),(-.25,-.16,-.12)):
        heart(0xff769c,(0,0,0),.252,.14)
    # 条纹毯从扶手垂到前缘
    path=[(.466,-.139),(.477,-.05),(.478,.07),(.473,.17),(.46,.214),(.424,.269),(.366,.293),(.31,.302),(.289,.306),(.274,.307),(.255,.31)]
    rows=[]
    for j,(y,z) in enumerate(path):
        row=[]
        for i in range(13):
            u=i/12
            wave=.011*sin(u*tau*2.6+.13*j)
            row.append(pt((.455+(u-.5)*.203+.014*sin(j*.42),y+wave*(1 if j<6 else .4),z+wave*(1 if j>=5 else .3)),ivory if j in (2,7,8) else 0xf99db9))
        rows.append(row)
    loft(rows[::-1],False,False)
    for i in range(0,13,2):
        p=V[rows[-1][i]]
        tube(ivory,[p,p+Vector((.004,-.037,.004))],.005,4)
    # 底座前缝
    tube(0xb1e0c1,[(-.444,.135,.247),(-.405,.135,.253),(.405,.135,.253),(.444,.135,.247)],.006,4)
    save('sofa',.15,True)

def curtain():
    # 褶皱沿扎带收拢，下摆绣边
    rows=[]
    for h,w,dx,amp in [(.014,.237,0,.018),(-.035,.24,0,.03),(-.066,.241,0,.029),(-.149,.236,.011,.027),(-.295,.201,.042,.022),(-.42,.15,.075,.015),(-.49,.113,.084,.01),(-.53,.112,.084,.01),(-.61,.183,.081,.018),(-.718,.226,.071,.024),(-.738,.232,.069,.026),(-.764,.236,.068,.028)]:
        row=[]
        for i in range(21):
            t=i/20
            a=3*t*tau+.7
            k=cos(a)
            y=h+.012*k*min(1,abs(h)*2)+(.018*sin(pi*t) if h<-.35 else 0)
            c=0xffe9cd if h in (-.738,-.718) else 0xffa6c0 if h<-.035 else 0xf78eaa
            row.append(pt((dx+w*(t-.5),y,.026+k*amp+.022*sin(-h*pi)),c,.9+.1*k))
        rows.append(row)
    loft(rows[::-1],False,False)
    lathe(0xe96489,(.084,-.496,.046),[(.067,-.024),(.071,-.012),(.071,.014),(.067,.022)],12)
    disc(brass,(.077,-.495,.116),.024,.015,8)
    for x in [-.087,0,.087]: tube(brass,[(x,-.022,.052),(x,.032,.037),(x,.036,-.021),(x,-.021,-.024)],.008,5)
    save('curtain',.085)

def rug():
    # 一瓣，围成椭圆毯
    def stripe(prof,c):
        rows=[]
        for r,h,k in prof:
            rows.append([pt((r*sin(a),h,r*cos(a)),c,k) for a in (0,pi/24,pi/12)])
        loft(rows[::-1],False,False)
    stripe([(.0001,.016,1),(.55,.018,1),(.6,.021,.95),(.62,.018,.9)],0xf9bdcc)
    stripe([(.618,.018,.89),(.633,.026,1),(.69,.026,1),(.705,.02,.89)],ivory)
    stripe([(.704,.02,.8),(.72,.027,1),(.773,.032,1),(.791,.022,.76),(.81,.032,1),(.846,.025,1),(.857,.013,.76),(.855,.001,.74)],0xed91ac)
    # 流苏末端分股
    for a in (.045,.13,.215):
        with at((0,0,0),(0,a,0)):
            for x in (-.011,.011):
                rows=[[pt((x*k+w*j,h,z),0xffebc8) for j in S] for k,w,h,z in [(.5,.009,.014,.842),(1,.01,.017,.874),(1.4,.006,.007,.918)]]
                loft(rows[::-1],False,False)
    with at((0,0,0),(0,pi/24,0)):
        F.append([pt((x,.032,z+.75),ivory) for x,z in [(-.034,0),(0,.024),(.034,0),(0,-.024)]])
    save('rug',.04)

def stove():
    mint,deep,iron,red=0x91dcca,0x4aa895,0x514351,0xf46c52
    for s in S:
        for t in S:
            lathe(iron,(s*.212,0,t*.141),[(.024,0),(.027,.057),(.038,.091)],8)
    panel(mint,(0,.307,0),(.561,.46,.415),.049,3)
    # 搪瓷侧板和下沿
    for s in S:
        with at((s*.281,.308,0),(0,s*pi/2,0)):
            panel(deep,(0,0,0),(.344,.366,.012),.036,2)
            panel(0x7acbb6,(0,0,.006),(.313,.332,.014),.033,2)
            for i in range(3): panel(0x478c83,(0,.11-i*.032,.014),(.16,.013,.004),.005)
    panel(deep,(0,.103,0),(.566,.041,.422),.018)
    panel(0x508d86,(0,.274,.208),(.445,.292,.017),.043,2)
    panel(0x70c2ae,(0,.274,.216),(.416,.27,.014),.035,2)
    disc(iron,(0,.27,.224),.106,.003,20)
    # 前窗留给闪烁的炉火
    with at((0,.27,.23),(pi/2,0,0)):
        lathe(brass,(0,0,0),[(.099,-.009),(.093,.008),(.073,.013),(.062,.007),(.061,-.006)],18,False)
    for s in S:
        disc(walnut,(s*.122,.39,.233),.019,.019,8)
    tube(brass,[(-.124,.39,.23),(-.116,.39,.258),(.116,.39,.258),(.124,.39,.23)],.012,6)
    for i in (-1,0,1):
        x=i*.135
        disc(deep,(x,.478,.213),.046,.017,10)
        disc(brass,(x,.478,.229),.036,.026,10)
        with at((x,.478,.244),(0,0,i*.57+.18)):
            panel(walnut,(0,.012,0),(.008,.029,.006),.003)
    panel(iron,(0,.56,0),(.60,.054,.464),.024,2)
    panel(0x86717a,(0,.55,.233),(.54,.01,.005),.003)
    rim(0x332e3e,(0,.59,0),.176,.012,16)
    for i in range(4):
        with at((0,.59,0),(0,i*pi/2,0)):
            panel(iron,(.17,0,0),(.079,.026,.027),.009)
    lathe(0xff8964,(0,0,0),[(.108,.59),(.138,.603),(.152,.637),(.156,.748),(.142,.75)],20,False)
    rim(red,(0,.748,0),.154,.012,20)
    lathe(0xffce72,(0,0,0),[(.148,.727),(.148,.737)],16)
    for s in S:
        tube(red,[(s*.143,.706,-.054),(s*.207,.723,-.05),(s*.221,.726,-.036),(s*.221,.726,.036),(s*.207,.723,.05),(s*.143,.706,.054)],.014,6)
    # 锅盖斜搭在后沿，露出汤和气泡
    with at((-.042,.788,-.075),(.28,0,.17)):
        lathe(red,(0,0,0),[(.154,-.012),(.161,0),(.154,.013),(.123,.034),(.055,.047)],18)
        lathe(iron,(0,0,0),[(.044,.047),(.028,.058),(.04,.072),(.038,.088),(.03,.094)],10)
    tube(oak,[(.066,.729,.045),(.156,.938,.045)],.013,7)
    ball(0xe4ad76,(.156,.938,.045),.017)
    save('stove',.125,True)

def basket(x,y,r,h,n=16):
    # 柳条上下绕过竖筋
    lathe(0xb7733f,(x,y,0),[(r*.78,0),(r,h),(r*.92,h),(r*.66,h*.32)],n)
    for j in range(3):
        loops=[]
        for k in [-1,1]:
            row=[]
            for i,a in enumerate(angles(n)):
                rr=r*(.851+.068*j+.048*(-1)**(i+j)+k*.018)
                row.append(pt((x+cos(a)*rr,y+h*(.19+.28*j+.12*k),-sin(a)*rr),0xe7ac60 if j!=1 else 0xf1bd75,.9+.09*(-1)**(i+j)))
            loops.append(row)
        bridge(*loops)
    rim(0xf4bf73,(x,y+h,0),r,.012,n)

def shelf():
    for s in S: panel(oak,(s*.36,.627,0),(.048,1.254,.35),.013)
    panel(0xb97f53,(0,.616,-.161),(.71,1.2,.027),.01)
    for y in [.04,.45,.85]:
        panel(0xe4b17c,(0,y,0),(.72,.039,.348),.013)
        panel(0xc28354,(0,y-.021,.151),(.7,.017,.035),.006)
    panel(0xeaaf79,(0,1.25,0),(.808,.055,.394),.02,2)
    panel(0xe16f77,(0,1.21,.178),(.782,.051,.033),.016)
    for s in S:
        x=s*.17
        with at((x,.058,.023),scale=(1,1 if s<0 else .9,1)):
            lathe(0xe4c693,(0,0,0),[(.089,0),(.117,.036),(.121,.122),(.099,.19),(.041,.227),(.063,.292)],10,True,.08)
            rim(walnut,(0,.234,0),.046,.009,10)
            disc(ivory,(0,.102,.12),.038,.008,8)
        basket(x,.465,.13,.116,14)
        tube(0xc48448,[(x+.125*cos(i*pi/10),.575+.13*sin(i*pi/10),-.041) for i in range(11)],.012)
    for x,y,z in [(-.213,.61,.039),(-.117,.606,.048),(-.164,.656,-.024)]:
        ball(0xfb6165,(x,y,z),.054,8,5)
        tube(walnut,[(x,y+.04,z),(x+.007,y+.078,z)],.005,4)
        ball(0x76b96e,(x+.021,y+.063,z),(.024,.011,.016),6,3)
    for x,z,a in [(.14,-.029,.35),(.202,.046,-.36)]:
        with at((x,.637,z),(0,0,a)):
            lathe(0xeda04b,(0,0,0),[(.029,-.093),(.05,-.061),(.052,.052),(.041,.093),(.018,.111)],9)
            for j in range(3):
                y=.064-.047*j
                tube(0xffda93,[(-.029,y-.017,.04),(0,y,.051),(.029,y+.017,.04)],[.005,.01,.005],4)
    for i,(c,lid,h) in enumerate([(0xff8999,0xe94f69,.157),(0xffbd42,0xde8338,.184),(0x89d7b9,0x49aa93,.149)]):
        with at(((i-1)*.217,.869,.027)):
            lathe(c,(0,0,0),[(.055,0),(.073,.016),(.073,h-.023),(.057,h)],12)
            lathe(ivory,(0,0,0),[(.075,.04),(.075,.107)],12,False)
            disc(lid,(0,.074,.076),.019,.005,7)
            lathe(lid,(0,h,0),[(.074,-.006),(.073,.024),(.063,.036)],12)
            rim(ivory,(0,h-.008,0),.065,.007,10)
    with at((.02,1.28,0)):
        tube(0xbd6235,[(.048*cos(a*pi/8),.251+.065*sin(a*pi/8),0) for a in range(9)],.012)
        panel(0xffae68,(0,.132,0),(.286,.267,.166),.061,3)
        panel(0xe68343,(0,.08,.088),(.184,.106,.05),.023,2)
        panel(0xf79a50,(0,.208,.012),(.297,.124,.19),.047,3)
        for s in S:
            panel(0xac5633,(s*.074,.195,.109),(.028,.155,.019),.012)
            panel(brass,(s*.074,.159,.123),(.043,.031,.012),.009)
        panel(brass,(0,.084,.117),(.077,.024,.009),.006)
    save('shelf',.18,True)

def recipes():
    lathe(0xb47954,(0,0,0),[(.142,0),(.145,.027),(.121,.042),(.07,.062),(.04,.115),(.033,.326),(.056,.37),(.046,.401),(.117,.468)],14)
    lathe(oak,(0,0,0),[(.19,.447),(.22,.468),(.22,.492),(.201,.502)],20)
    lathe(ivory,(0,0,0),[(.19,.5),(.19,.506)],20)
    panel(walnut,(0,.563,-.062),(.065,.134,.064))
    with at((0,.606,0),(-.92,0,0)):
        panel(0xcb5150,(0,0,-.012),(.448,.301,.031),.018)
        for s in S:
            # 纸页从书脊向外卷起
            xs=[(.003,.012),(.023,.028),(.071,.041),(.13,.038),(.197,.022),(.209,.02)]
            rows=[]
            for v in [-1,1]:
                rows.append([pt((s*x,v*.135,z),0xfff4d9,.75 if x<.01 else 1) for x,z in xs[::s]])
            bridge(*rows,False)
            for sign,row in zip(S,rows):
                bridge(row[::sign],[pt((s*x,.135*sign,0),0xeabf8f) for x,z in xs[::sign*s]],False)
            panel(0xedc49d,(.104*s,0,.009),(.206,.268,.018),.003)
            for j in range(5):
                y=.086-j*.041
                if s<0 and j<3: continue
                tube(0xa7775a,[(s*.039,y,.038),(s*.078,y,.044),(s*(.165 if j%2==0 else .142),y,.034)],.005,4)
        panel(0xffa0ac,(-.102,.046,.043),(.119,.064,.012),.014)
        panel(ivory,(-.102,.062,.051),(.123,.017,.008),.006)
        ball(0xf0485d,(-.102,.093,.05),.021)
        panel(0xbd6e51,(-.102,.021,.054),(.118,.01,.006),.003)
        panel(0xe44d5f,(.002,-.14,.024),(.02,.12,.01),.004)
    lathe(0x80d3bd,(.166,.505,.117),[(.032,0),(.043,.076),(.035,.08),(.033,.042)],10)
    tube(oak,[(.166,.557,.117),(.191,.662,.117)],.008,5)
    ball(oak,(.191,.665,.117),(.018,.029,.012))
    save('recipes',.1,True)
# 用家具的底面作地板烘焙的遮挡体，不导出
def contacts():
    for x,z,a,w,h,d in [(-1.28,.55,.6,.562,.53,.42),(-1.27,-.95,.2,.76,1.26,.34),(.36,-.95,0,1.04,.45,.48),(1.16,.84,-.3,.86,.41,.42)]:
        with at((x,0,z),(0,a,0)): panel(oak,(0,h/2+.027,0),(w,h,d),.034)
    for x,z,r in [(-1.52,1.12,.09),(1.5,-.98,.084),(-.6,-.84,.134),(-.15,.21,.096)]:
        lathe(oak,(x,.001,z),[(r,0),(r,.1)],10)
    for s in S: panel(oak,(s*1.75,.4,0),(.12,.8,3))
    panel(oak,(0,.4,-1.23),(3.4,.8,.12))

def floor():
    colors=[0xe4ad78,0xdea36a,0xeab783,0xe3a971,0xedb780,0xdca16d]
    w=3.4/14
    for i in range(14):
        x=-1.7+(i+.5)*w
        seam=-.76+((i*7+4)%13)*.133
        for j,(lo,hi) in enumerate([(-1.2,seam),(seam,1.3)]):
            c=colors[(i+j*3+i//5)%6]
            rows=[]
            n=round((hi-lo)/.157)
            for k in range(n+3):
                end=k in (0,n+2)
                z=hi-.002 if k==0 else lo+.002 if k==n+2 else hi-.011-(k-1)*(hi-lo-.022)/n
                rows.append([pt((x+dx*w,min(y,-.01 if end else 0),z),c,min(t,.78 if end else 1)) for dx,y,t in [(-.491,-.01,.74),(-.451,0,1),(0,0,1),(.451,0,1),(.491,-.01,.74)]])
            loft(rows,False,False)
    save('floor',.33,context=contacts)

def trim():
    # 通用木条，正面倒角
    panel(0xffffff,(0,0,0),(1,.14,.13),.022)
    save('trim',.07)
    panel(0xffffff,(0,0,0),(.272,.142,.096),.031,2)
    save('stone',.05)

def tile():
    # 筒瓦前缘圆弧，下层露出圆裙边
    for row in range(2):
        rows=[]
        profile=[(-.39,.06,.85),(-.025,.069,1),(.0,.063,.96),(.0,.032,.73)]
        # 前排瓦沿向内收口，盖住檐板上缘
        if row==0: profile.append((-.031,.006,.71))
        for z,h,t in profile:
            ring=[]
            for i in range(7):
                u=i/3-1
                v=cos(u*pi/2)
                y=h+(.012 if h<.01 else .034)*v+.021*row
                ring.append(pt((.122*u,y,z+.36*(1-row)+(.088*v if z>-.07 else 0)),0xffffff,t*(.89+.11*v)))
            rows.append(ring[::-1])
        loft(rows,False,False)
        for j in (0,-1):
            F.append([r[j] for r in rows][::1 if j==0 else -1])
    save('tile',.075)

def door():
    # 拱顶沿圆弧切板
    for i in range(6):
        left=(i-3)*.086+.001
        c=[0x986039,0xab7147,0x9e663e,0xa97045,0x9a603b,0xa46a40][i]
        rows=[]
        for t in [0,.085,.5,.915,1]:
            x=left+t*.084
            h=.86+sqrt(.26**2-x*x)
            rows.append([pt((x,y,.065-(.007 if t in (0,1) else 0)),c,(.75 if t in (0,1) else 1)*k) for y,k in [(.015,.73),(.093,1),(.42,1),(.78,1),(h-.027,1),(h,.76)]])
        loft(rows[::-1],False,False)
    panel(0x724631,(0,.425,.022),(.543,.85,.055),.022)
    disc(0x754832,(0,.856,.025),.264,.05,24)
    path=[(-.292,.012)]+[(.292*cos(a*pi/20),.86+.292*sin(a*pi/20)) for a in range(20,-1,-1)]+[(.292,.012)]
    rows=[]
    for x,y in path:
        nx,ny=x/.292,max(0,y-.86)/.292
        rows.append([pt((x+nx*t,y+ny*t,z),0xedbf8a,k) for t,z,k in [(-.04,.01,.63),(-.04,.069,.75),(-.026,.086,1),(.018,.086,1),(.028,.071,.89),(.028,.018,.78)]])
    loft(rows[::-1],False,False)
    # 铜窗框、铁合页和锁
    with at((0,.9,.075),(pi/2,0,0)):
        lathe(brass,(0,0,0),[(.109,-.012),(.11,.005),(.097,.021),(.079,.021),(.071,.012),(.071,-.007)],22,False)
    for a in angles(6): disc(0xb06e39,(.091*cos(a),.9+.091*sin(a),.098),.006,.005,6)
    for y in [.223,.721]:
        panel(0x544552,(-.195,y,.073),(.152,.043,.016),.017)
        lathe(0x51424b,(-.25,y,.087),[(.014,-.055),(.014,.055)],8)
        for x in [-.212,-.145]: disc(0xd99d57,(x,y,.084),.009,.009,6)
    panel(0x744639,(.179,.46,.067),(.094,.155,.014),.032,2)
    panel(brass,(.179,.46,.079),(.074,.13,.012),.025)
    disc(walnut,(.179,.433,.089),.012,.008,7)
    ball(brass,(.179,.488,.105),.036,10,5)
    with at((0,.013,.25),(-pi/2,0,0)):
        panel(0xd89962,(0,0,0),(.591,.302,.021),.032,2)
        panel(0xf7cb93,(0,0,.014),(.506,.229,.01),.021,2)
        heart(0xff879e,(0,0,.022),.144,.008)
    save('door',.115,True)
def pot():
    lathe(0xe48c63,(0,0,0),[(.076,0),(.086,.016),(.105,.155),(.104,.179)],14)
    lathe(0xd87353,(0,0,0),[(.108,.143),(.12,.151),(.121,.184),(.109,.195),(.098,.19),(.096,.168)],14,False)
    lathe(ivory,(0,0,0),[(.099,.102),(.101,.114)],14,False)
    lathe(0x784935,(0,0,0),[(.101,.17),(.1,.183)],14)

def plants():
    pot()
    for i in range(9):
        a=i*2.4+.53
        h=.21 if i<5 else .385
        with at((0,.174,0),(0,a,0)):
            # 叶柄沿中脉向外弯
            rows=[]
            for t,w,z in [(0,.007,0),(.29,.009,.044),(.39,.057,.063),(.51,.084,.076),(.67,.081,.095),(.81,.062,.132),(.93,.038,.165),(1,.003,.179)]:
                y=h*(t if i>=5 else sin(t*pi*.74))+.032*cos(a)*t
                z*=.67 if i>=5 else 1
                c=[0x57b984,0x84d481,0x48ae80,0xa4d977,0x6ac98b][i%5]
                rows.append([pt((w*x,y+.24*w*dy,z-w*.32*dy),c,k) for x,dy,k in [(0,1,.76),(-1,.18,.97),(-.5,-.27,.84),(0,-.45,1),(.5,-.27,.86),(1,.18,.95)]])
            loft(rows)
    save('plant',.12,True)
    pot()
    lathe(0x71c88b,(0,0,0),[(.043,.17),(.056,.24),(.055,.354),(.048,.388),(.027,.408),(.009,.412)],18,True,.09)
    tube(0x87cd81,[(.024,.27,0),(.074,.285,0),(.093,.311,0),(.096,.352,0),(.096,.364,0)],[.026,.03,.03,.026,.015],9)
    for i in range(3):
        for j in range(3):
            a=.54+i
            disc(0xffe8ab,(.055*cos(a),.237+j*.052+.019*(i%2),.055*sin(a)),.006,.007,5)
    for a in angles(5):
        ball(0xff78a0,(.023*cos(a),.413,.023*sin(a)),(.022,.024,.021),6,3)
    ball(brass,(0,.433,0),.018,6,3)
    save('cactus',.11,True)

def incubator():
    for a in angles(3):
        with at((0,0,0),(0,a+.6,0)):
            tube(0xaa6949,[(.141,0,0),(.132,.072,0),(.111,.256,0),(.11,.29,0)],[.02,.02,.027,.035],7)
            lathe(brass,(.135,0,0),[(.021,.024),(.022,.047)],7)
    rim(oak,(0,.139,0),.12,.011,12)
    lathe(oak,(0,0,0),[(.178,.267),(.211,.289),(.211,.317)],18)
    lathe(0xff9eb7,(0,0,0),[(.204,.309),(.221,.317),(.218,.339),(.192,.35)],20)
    for a in angles(10): ball(ivory,(.216*cos(a),.317,.216*sin(a)),.017,6,3)
    basket(0,.338,.198,.088,26)
    # 绞绳包边
    for i in S:
        tube(0xf7d079 if i==1 else 0xe1a253,[(cos(a)*(.191+i*.009*cos(12*a)),.424+i*.009*sin(12*a),sin(a)*(.191+i*.009*cos(12*a))) for a in angles(48)],.012,4,True)
    lathe(0xf9d681,(0,0,0),[(.182,.426),(.164,.424),(.144,.388),(.117,.37),(.004,.37)],18,False)
    lathe(0x998888,(.05,0,-.27),[(.098,0),(.098,.023),(.07,.041),(.029,.047)],12)
    tube(0xb29782,[(.05,.041,-.27),(.05,.772,-.27),(.044,.848,-.256),(.03,.892,-.196),(.018,.898,-.091),(0,.873,-.017),(0,.81,0)],.016,7)
    for y in [.053,.739]: lathe(brass,(.05,y,-.27),[(.024,0),(.024,.044)],7)
    lathe(0xf88da9,(0,0,0),[(.127,.72),(.112,.766),(.086,.801),(.056,.818),(.034,.823)],16)
    rim(0xf36987,(0,.721,0),.122,.011,16)
    lathe(brass,(0,0,0),[(.037,.82),(.028,.846)],9)
    save('incubator',.1,True)

def shade():
    rows=[]
    for y,r in [(-.071,.178),(-.053,.175),(.048,.089),(.071,.057),(.086,.053)]:
        rows.append([pt((r*cos(a)*(1+.05*(-1)**i),y+.007*cos(a*8),-r*sin(a)*(1+.05*(-1)**i)),0xffdd8d if y<.07 else 0xb76532,.94+.06*(-1)**i) for i,a in enumerate(angles(32))])
    loft(rows)
    tube(0xe5984e,[(.178*cos(a)*(1+.05*(-1)**i),-.07+.007*cos(a*8),-.178*sin(a)*(1+.05*(-1)**i)) for i,a in enumerate(angles(32))],.008,4,True)
    lathe(walnut,(0,0,0),[(.046,.075),(.045,.101),(.029,.12),(.017,.132)],10)
    save('shade',.069)

def aquarium():
    for s in S:
        for t in S: lathe(walnut,(s*.365,0,t*.148),[(.031,0),(.044,.073)],7)
    panel(0xbb8059,(0,.207,0),(.823,.312,.387),.025,2)
    panel(oak,(0,.069,0),(.852,.043,.415),.015)
    panel(0xa36646,(0,.366,0),(.841,.031,.413),.012)
    panel(0xdeaa77,(0,.394,0),(.867,.052,.437),.017,2)
    for s in S:
        x=s*.196
        panel(0xefbb84,(x,.22,.194),(.378,.26,.037),.021,2)
        panel(0xc5895e,(x,.22,.207),(.304,.199,.022),.017)
        panel(0xf3c694,(x,.22,.214),(.281,.172,.023),.014)
        disc(walnut,(s*.061,.232,.23),.032,.012,10)
        ball(brass,(s*.061,.232,.247),.024)
        for y in [.144,.296]:
            panel(0x9c6544,(s*.379,y,.214),(.042,.032,.012),.008)
    save('aquarium',.138,True)

def mailbox():
    panel(oak,(0,.952,-.167),(.31,.33,.042),.032,2)
    panel(walnut,(0,.802,0),(.306,.039,.358),.016)
    for x in (-.098,.098):
        tube(oak,[(x,.715,-.167),(x,.795,.077)],.023,5)
    for r,z,d,c in [(.121,0,.314,0xf86c75),(.127,.149,.037,0xca4e57),(.118,.17,.012,0xffa49f)]:
        panel(c,(0,.878,z),(2*r,.132,d),.014)
        with at((0,.939,z),(pi/2,0,0)):
            lathe(c,(0,0,0),[(r,-d/2),(r,d/2)],18)
    panel(0x764043,(0,.977,.18),(.171,.024,.011),.008)
    heart(ivory,(0,.888,.18),.093,.023)
    with at((0,1.034,.207),(.22,.44,-.12)):
        panel(ivory,(0,0,0),(.154,.121,.012),.004)
        tube(0xe2b08b,[(-.069,.042,.009),(0,-.009,.009),(.069,.042,.009)],.004,4)
        disc(0xf4516d,(0,-.009,.013),.014,.009,8)
    with at((.13,.906,-.061),(0,pi/2,0)):
        panel(brass,(0,.102,0),(.021,.215,.019),.009)
        panel(brass,(-.045,.18,0),(.101,.077,.02),.012)
        disc(0xc04b52,(0,0,.006),.036,.013)
        disc(brass,(0,0,.019),.022,.015,8)
    save('mailbox',.112)

def frame():
    panel(0xffffff,(0,0,0),(.32,.28,.035),.02,2)
    save('frame',.02)

def bolster():
    # 宠物垫：下沿滚边，上圈分瓣
    rows=[]
    for r,h,t in [(.129,.002,.7),(.17,.009,.87),(.183,.024,.94),(.178,.03,.72),(.186,.04,1),(.171,.069,1),(.135,.082,1),(.108,.071,.87),(.089,.039,.7)]:
        rows.append([pt((r*cos(a),h-.006*(i%2) if h>.05 else h,-r*sin(a)),0xffffff,t*(.93 if i%2 else 1)) for i,a in enumerate(angles(18))])
    loft(rows,False)
    save('bolster',.075,True)

def wall_contacts():
    for s in S: panel(oak,(s*1.7,1,-1.03),(.14,2,.35))
    panel(oak,(-1.27,.62,-.95),(.76,1.25,.356))
    for x,y,w,h in [(-.9,1.63,.32,.27),(-.6,1.66,.27,.33),(-.3,1.62,.33,.27),(-.89,1.28,.27,.33),(-.59,1.3,.33,.27),(-.3,1.27,.29,.29)]:
        panel(ivory,(x,y,-1.18),(w,h,.035))
    panel(oak,(0,2,-1.17),(3.4,.05,.08))
    panel(oak,(0,.55,-1.17),(3.4,.05,.05))
    panel(oak,(.36,1.3,-1.17),(.73,.73,.07))
    panel(oak,(.36,.93,-1.12),(.84,.04,.16))
    panel(oak,(1.14,.435,-1.16),(.64,.86,.077))
    disc(oak,(1.14,.86,-1.16),.32,.077,20)
    disc(oak,(1.14,1.5,-1.185),.138,.034)
    for x in (-.04,.76): panel(oak,(x,1.31,-1.064),(.19,.74,.084))

def wall():
    # 窗洞四周和墙角加密，烘出挂件的接触阴影
    xs=[-1.82,-1.68,-1.63,-1.53,-1.3,-1.08,-.99,-.88,-.75,-.61,-.46,-.3,-.14,-.066,.04,.21,.45,.68,.765,.816,.875,.97,1.01,1.075,1.15,1.22,1.275,1.33,1.45,1.53,1.62,1.68,1.82]
    ys=[0,.48,.57,.61,.71,.86,.925,.99,1.078,1.148,1.21,1.33,1.382,1.44,1.495,1.559,1.61,1.692,1.764,1.831,1.92,1.973,2]
    rows=[[pt((x,y,-1.2),0xfff0da) for x in xs] for y in ys]
    for i,y in enumerate(ys[:-1]):
        for j,x in enumerate(xs[:-1]):
            if .04<=x<.68 and .99<=y<1.61: continue
            bridge(rows[i][j:j+2],rows[i+1][j:j+2],False)
    for l,r,b,t in [(-1.82,.04,0,2),(.68,1.82,0,2),(.04,.68,0,.99),(.04,.68,1.61,2)]:
        F.append([pt((x,y,-1.32),oak) for x,y in [(l,b),(l,t),(r,t),(r,b)]])
    for l,r,b,t in [(-1.82,1.82,0,2),(.68,.04,.99,1.61)]:
        bridge(*[[pt((x,y,z),oak) for x,y in [(l,b),(r,b),(r,t),(l,t)]] for z in [-1.32,-1.2]])
    save('wall',.225,context=wall_contacts)

if __name__=='__main__':
    sofa()
    curtain()
    rug()
    stove()
    shelf()
    recipes()
    floor()
    wall()
    trim()
    tile()
    door()
    plants()
    incubator()
    shade()
    aquarium()
    mailbox()
    frame()
    bolster()
