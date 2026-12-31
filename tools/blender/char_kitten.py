# 奶油小猫。造型、关节和动画均以游戏坐标表示，建网格时才换轴。
from pathlib import Path
from math import sin, cos, pi, sqrt, atan2, exp
import numpy as np
import bpy
from mathutils import Euler
exec(Path(__file__).with_name('common.py').read_text())

scene = reset()
scene.render.fps = 30
scene.frame_start = 0
scene.frame_end = 120
preview = Path('/tmp/astra_kitten')
preview.mkdir(exist_ok=True)
V = Vector
TAU = 2*pi
sides = [(-1, '0'), (1, '1')]
P, C, W, F, UV = [], [], [], [], []
pivots = {'hips': (None, (0,.30,0)), 'chest': ('hips', (0,.43,0)),
          'head': ('chest', (0,.98,0))}
for s,i in sides:
    pivots['ear_'+i] = 'head', (s*.3,1.31,0)
    pivots['arm_'+i] = 'chest', (s*.37,.56,.12)
    pivots['foot_'+i] = None, (s*.2,.06,.17)

def linear(h):
    return V([((v+.055)/1.055)**2.4 if v>.04045 else v/12.92
              for v in [((h>>k)&255)/255 for k in (16,8,0)]])

cream, ivory, honey, stripe, pink, shell = map(linear, (
    0xffedd2,0xfffcf3,0xf6c997,0xe9a66d,0xff94a4,0xffdacd))

def smooth(x,a,b):
    u = min(1,max(0,(x-a)/(b-a)))
    return u*u*(3-2*u)

def rotate(p,a):
    x,y,z = p
    return V((cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z))

def blender(p):
    return p[0],-p[2],p[1]

def vertex(p,c,w):
    P.append(V(p))
    C.append(c)
    W.append({w:1} if isinstance(w,str) else w)
    return len(P)-1

# 每个面按所在区域展开，保留接缝两侧的焊接顶点。
def face(ids,uv):
    F.append(ids)
    UV.append(uv(ids))

def disc(center,radii):
    def project(ids):
        front = sum(P[i].z-center[2] for i in ids) >= 0
        out = []
        for i in ids:
            x,y,z = [(P[i][k]-center[k])/radii[k] for k in range(3)]
            a = atan2(math.hypot(x,y),z if front else -z)
            k = (.92*a+.08*sin(a))/max(1e-7,math.hypot(x,y))
            out.append((k*x*radii[0],k*y*radii[1]))
        return out
    return project

def tube(coords):
    def project(ids):
        seam = max(coords[i][0] for i in ids)-min(coords[i][0] for i in ids) > .5
        return [((u+int(seam and u<.5))*width,v) for u,v,width in (coords[i] for i in ids)]
    return project

def join_rings(a,b,uv,aa=None,bb=None):
    # 按角度缝合疏密不同的两圈
    m,n = len(a),len(b)
    aa = aa or [i/m for i in range(m)]
    bb = bb or [i/n for i in range(n)]
    i = j = 0
    while i<m or j<n:
        ta = aa[i+1] if i+1<m else (1 if i<m else 2)
        tb = bb[j+1] if j+1<n else (1 if j<n else 2)
        ids = [a[i%m]]
        if ta <= tb+1.e-6:
            i += 1
            ids.append(a[i%m])
        if tb <= ta+1.e-6:
            ids.append(b[(j+1)%n])
            j += 1
        ids.append(b[(j-1)%n] if tb <= ta+1.e-6 else b[j%n])
        face(ids,uv)

def cap(ring,pole,uv):
    for i,v in enumerate(ring):
        face([ring[i-1],v,pole],uv)

# 身体经线在肩、脚踝和尾根让出开口，再从同一圈长出四肢。
holes = [(s*8,13,2,2) for s,i in sides]+[(s*5,4,3,2) for s,i in sides]+[(20,8,2,2)]
N = 40
levels = [.015,.026,.042,.068,.103,.144,.189,.234,.28,.329,.37,.414,.46,.506,.552,.594,.618,.641,.664,.68]
def inside(x,y):
    return any(abs((x-a+N/2)%N-N/2)<w and abs(y-b)<h for a,b,w,h in holes)

def torso(j,k):
    a = j*TAU/N
    y = levels[k]
    t = (y-.402)/.39
    r = sqrt(1-t*t)
    x,z = r*sin(a),r*cos(a)
    X,Z = x*.392*(1-.17*t), .413*(z*(1-.1*t)+.09*t)
    # 圆后腿和收紧的腋下
    bulge = exp(-((abs(X)-.32)/.15)**2-((y-.18)/.144)**2-((Z+.065)/.225)**2)
    X += math.copysign(.088*bulge,X)
    X *= 1-.188*exp(-((y-.408)/.127)**2-((Z-.18)/.15)**2)
    if k>=15:
        rx,rz,dz = [(.326,.366,.016),(.342,.356,.012),(.387,.36,.006),
                    (.433,.375,.002),(.469,.390312,0)][k-15]
        X,Z = rx*sin(a),rz*cos(a)+dz
    if k>=18:
        v = (y-.98)/.48
        u = sqrt(1-v*v)
        X = .56*u*sin(a)*(1+.145*smooth(abs(u*sin(a)),.38,.96))
        Z = .5*u*cos(a)
    bib = z-.38*abs(x)+.18*t*t
    c = honey.lerp(cream,smooth(z,-.85,.62)).lerp(ivory,smooth(bib,.36,.64))
    chest = smooth(y,.25,.535)
    neck = smooth(y,.568,.682)
    return vertex((X,y,Z),c,dict(hips=1-chest,chest=chest-neck,head=neck))

grid = {(j,k):torso(j,k) for k in range(len(levels)) for j in range(N) if not inside(j,k)}
def point(j,k):
    return grid[j%N,k]

def rim(x,y,w,h,s=1):
    # 从正上方起顺时针走一圈
    chain = [(0,h),(w,h),(w,-h),(-w,-h),(-w,h),(0,h)]
    ring = []
    for (u,v),(a,b) in zip(chain,chain[1:]):
        n = abs(u-a)+abs(v-b)
        ring.extend(point(x+s*(u+(a-u)*j//n),y+v+(b-v)*j//n) for j in range(n))
    return ring

body_uv = disc((0,.36,0),(.408,.392,.415))
for k in range(len(levels)-1):
    for j in range(N):
        if not inside(j+.5,k+.5):
            face([point(j,k),point(j+1,k),point(j+1,k+1),point(j,k+1)],body_uv)
cap([point(j,0) for j in range(N)],vertex((0,.012,-.037),cream,'hips'),body_uv)

# 还原画布上的三条贝塞尔纹。在纹路两侧各布一条经线。
def tabby(y,s):
    end = 78 if s else 94
    lo,hi = 0.,1.
    for _ in range(18):
        t = (lo+hi)/2
        if 117*(1-t)**2*t+end*t*t*(3-2*t) < y:
            lo = t
        else:
            hi = t
    return s*(24*(1-t)**3+60*(1-t)**2*t+11*t*t*(3-2*t)), 9*(1-t)

def meridians(h):
    if h>=97 or h<9:
        n = 64 if h>=9 else 16
        return [(j/n,0,j/n) for j in range(n)]
    result = []
    for side in [0,128]:
        points = []
        for s in [-1,0,1]:
            mid,w = tabby(h,s)
            at_tip = h==(78 if s else 94)
            if at_tip:
                w = .88
            d = min(.68,max(.24,w*.45))
            if w>.1:
                k = .32 if at_tip else 1
                if s==0: points.append((0,k))
                points.extend([(mid-w-d,0),(mid-w+d,k),(mid+w-d,k),(mid+w+d,0)])

        points.sort()
        # 用固定的缝合参数追踪同一条纹的内外边
        refs = [-6,-4,0,4,6]
        if h<=78:
            refs = [-23,-21,-11,-9]+refs+[9,11,21,23]
        assert len(refs)==len(points)
        for j,(x,value) in enumerate(points):
            u = (side+refs[j])%256
            result.append((((side+x)%256)/256,value,u/256))
            step = (refs[(j+1)%len(refs)]-refs[j])%128 or 128
            gap = (points[j+1][0] if j+1<len(points) else 128+points[0][0])-x
            n = max(1,round(gap/(4.35/max(.2,sin(h*pi/256)))))
            for k in range(1,n):
                result.append((((side+x+gap*k/n)%256)/256,0,((u+step*k/n)%256)/256))
    return sorted(result)

def skull():
    uv = disc((0,.98,0),(.56,.48,.5))
    ring = [point(j,len(levels)-1) for j in range(N)]
    angles = [j/N for j in range(N)]
    actual = angles
    for h in [176,168,160,152,144,136,128,120,112,104,97,94,91,86,81,78,75,68,60,52,44,36,28,20,12,6]:
        r,y = sin(h*pi/256),cos(h*pi/256)
        nxt,theta,params = [],[],[]
        for u,strength,stitch in meridians(h):
            x,z = r*sin(TAU*u),r*cos(TAU*u)
            mask = z-.52*y-.36*abs(x)
            color = honey.lerp(cream,smooth(mask,-.81,.69)).lerp(ivory,smooth(mask,.83,1.14))
            band = (linear(0xffffff).lerp(linear(0xf4c69c),max(0,(h-10)/48)) if h<58 else
                    linear(0xf4c69c).lerp(linear(0xffe7ca),(h-58)/52))
            cheeks = 1+.145*smooth(abs(x),.38,.96)*smooth(-y,-.1,.45)
            p = (.56*cheeks*x,.98+.48*y,.5*z)
            nxt.append(vertex(p,color.lerp(color*band,strength),'head'))
            theta.append(stitch)
            params.append(u)
        if h in (94,78,6):
            join_rings(ring,nxt,uv,actual,params)
        else:
            join_rings(ring,nxt,uv,angles,theta)
        actual = params
        angles,ring = theta,nxt
    cap(ring,vertex((0,1.46,0),honey,'head'),uv)

skull()
print('头身',len(P))
# 肩根到掌心逐圈转向，手掌和肉垫共用同一局部坐标系。
def arm(s,i):
    bone = 'arm_'+i
    def hand(x,y,z):
        return V(pivots[bone][1])+rotate((x+s*.042,y-.118,z+.09),s*.25)
    ring = rim(8*s,13,2,2,s)
    coords = {}
    def row(center,rx,rz,tilt,depth,w,t):
        nonlocal ring
        nxt = []
        for j in range(20):
            a = j*TAU/20
            x,z = cos(a)*rx,-sin(a)*rz
            u,v = x*cos(tilt), x*sin(tilt)
            pos = center+V((s*(u*cos(depth)-z*sin(depth)),v,u*sin(depth)+z*cos(depth)))
            if t>.015:
                pos.x += s*min(0,cos(a))**2 * (.012-.043*smooth(t,.03,.14))
            col = cream.lerp(ivory,smooth(t,.075,-.049))
            nxt.append(vertex(pos,col,{bone:w,'chest':1-w}))
            coords[nxt[-1]] = ((j/20+.5)%1,t,TAU*.108)
        join_rings(ring,nxt,tube(coords))
        ring = nxt
    for j,v in enumerate(ring):
        coords[v] = ((j/16+.5)%1,.205,TAU*.12)
    row(V((s*.364,.524,.133)),.088,.107,1.19,.34,.18,.166)
    row(V((s*.395,.526,.152)),.092,.098,.976,.29,.41,.139)
    row(V((s*.413,.512,.176)),.095,.099,.727,.19,.71,.103)
    for a,w in [(.29,.93),(.11,1),(-.1,1),(-.32,1),(-.54,1),(-.76,1),(-.98,1),(-1.2,1),(-1.39,1)]:
        t = .155*sin(a)
        row(hand(0,t,0),.111*cos(a),.112*cos(a),.25,0,w,t)
    pole = vertex(hand(0,-.155,0),ivory,bone)
    cap(ring,pole,disc(hand(0,0,0),(.111,.155,.112)))
    # 顺掌面弧度做隆起，背面埋入白毛
    for k in [None,-1,0,1]:
        x,y,rx,ry,d = (0,-.033,.047,.037,.019) if k is None else (k*.047,.044-abs(k)*.015,.018,.023,.014)
        coords = {}
        def bean(u,v,h):
            b = rotate((u*rx,v*ry,0),-(k or 0)*.35)
            X,Y = x+b.x,y+b.y
            Z = .112*sqrt(max(0,1-(X/.111)**2-(Y/.155)**2))+d*h
            idx = vertex(hand(X,Y,Z),pink,bone)
            coords[idx] = (X,Y)
            return idx
        def uv(ids):
            return [coords[j] for j in ids]
        n = 14 if k is None else 10
        ring = None
        for r,h in [(1,-.26),(.98,.24),(.72,.8),(.4,.98)]:
            nxt = [bean(r*cos(j*TAU/n),r*sin(j*TAU/n),h) for j in range(n)]
            if ring:
                join_rings(ring,nxt,uv)
            else:
                cap(nxt,bean(0,0,-.6),uv)
            ring = nxt
        cap(ring,bean(0,0,1.03),uv)

# 脚跟朝下，往前翻到脚尖。三瓣脚趾是一整张曲面。
ankle = {}
sole = set()
def foot(s,i):
    start = len(P)
    bone = 'foot_'+i
    ring = rim(5*s,4,3,2,s)
    coords = {}
    for j,v in enumerate(ring):
        coords[v] = ((j/len(ring)+.5)%1,-.058,.73)
    for v in ring:
        W[v] = {bone:.22,'hips':.78}
    for k,v in enumerate(ring):
        ankle[v] = s,k*TAU/20,.012
    for k,(x,y,z,rx,ry,tilt,yaw,w) in enumerate([
            (.194,.095,.189,.12,.108,.95,.62,.39),
            (.205,.078,.216,.121,.114,.77,.36,.58),
            (.209,.076,.239,.133,.105,.52,.21,.78),
            (.215,.081,.266,.141,.097,.32,.08,.94),
            (.215,.081,.291,.141,.089,.14,.03,1),
            (.215,.079,.314,.134,.078,0,0,1)]):
        nxt = []
        for j in range(24):
            a = j*TAU/24
            u,v = sin(a)*rx,cos(a)*ry
            X = x+u*cos(yaw)+v*sin(tilt)*sin(yaw)
            Z = z-u*sin(yaw)+v*sin(tilt)*cos(yaw)
            Y = y+v*cos(tilt)
            Y = max(0,.5*(Y+sqrt(Y**2+.00016))-.0026)
            t = smooth(Z,.09,.33)
            nxt.append(vertex((s*X,Y,Z),cream.lerp(ivory,t),{bone:w,'hips':1-w}))
            ankle[nxt[-1]] = s,a,[.024,.027,.019,.008,0,0][k]
            coords[nxt[-1]] = ((j/24+.5)%1,k*.033,.734)
        join_rings(ring,nxt,tube(coords))
        ring = nxt
    # 趾缝在正面最深，向脚背渐隐
    def toe(x,y,z):
        crease = exp(-((abs(x)-.040)/.016)**2)
        tip = .314+z*(.099-.022*(x/.1)**2-.023*crease)
        h = .077+y*(.074-.009*crease*z)-.003*z
        return vertex((s*(.215+x),h,tip),ivory,bone)
    uv = disc((s*.215,.077,.314),(.134,.076,.095))
    for k in range(1,11):
        b = k*pi/22
        n = 48 if k<8 else 32
        nxt = [toe(.134*sin(j*TAU/n)*cos(b),cos(j*TAU/n)*cos(b),sin(b)) for j in range(n)]
        join_rings(ring,nxt,uv)
        ring = nxt
    cap(ring,toe(0,0,1),uv)
    sole.update(range(start,len(P)))

for s,i in sides:
    arm(s,i)
    foot(s,i)
print('四肢',len(P))

# 按弧长重采样向上卷的尾巴，截面平行移动，避免扭转。
def tail():
    origin = V((0,.24,-.34))
    knots = [origin+V(p) for p in [
        (0,.035,.105),(.095,-.003,-.126),(.37,-.035,-.265),(.63,.03,-.292),
        (.753,.23,-.222),(.75,.43,-.108),(.68,.61,-.095),(.718,.75,-.173),(.842,.82,-.315)]]
    knots = [2*knots[0]-knots[1]]+knots+[2*knots[-1]-knots[-2]]
    samples = []
    for a,b,c,d in zip(knots,knots[1:],knots[2:],knots[3:]):
        for k in range(40):
            t = k/40
            samples.append(b+(c-a)*(.5*t*(1-t)**2)+(c-b)*t*t*(3-2*t)-(d-b)*(.5*t*t*(1-t)))
    samples.append(knots[-2])
    length = np.cumsum([0]+[(p-q).length for p,q in zip(samples,samples[1:])])
    def path(u):
        return V([np.interp(u*length[-1],length,axis) for axis in zip(*samples)])
    bones = ['hips']+['tail_'+str(k) for k in range(1,5)]
    start = [.055,.305,.532,.73]
    for k,u in enumerate(start):
        pivots[bones[k+1]] = bones[k], origin if not k else path(u)
    ring = rim(20,8,2,2,-1)
    axis = V((0,1,0))
    coords = {idx:(j/16,.052*length[-1],.67) for j,idx in enumerate(ring)}
    for k in range(3,48):
        u = min(k,40)/44
        tangent = (path(u+.001)-path(u-.001)).normalized()
        axis = (axis-tangent.dot(axis)*tangent).normalized()
        side = tangent.cross(axis)
        r = .12*(.84+.24*sin(pi*u)-.23*u)
        a = max(0,k-40)*pi/16
        center = path(u)+r*sin(a)*tangent
        band = min(abs(u-t) for t in (.4,.59,.77))
        col = honey.lerp(cream,.45).lerp(stripe,1-smooth(band,.022,.062)).lerp(ivory,smooth(u,.82,.895))
        weights = [1]+[smooth(u,t-.103,t+.103) for t in start]+[0]
        nxt = []
        for j in range(16):
            b = j*TAU/16
            p = center+r*cos(a)*(axis*cos(b)+side*sin(b))
            nxt.append(vertex(p,col,{name:weights[l]-weights[l+1] for l,name in enumerate(bones)}))
            coords[nxt[-1]] = (j/16,u*length[-1]+a*r,TAU*r)
        join_rings(ring,nxt,tube(coords))
        ring = nxt
    cap(ring,vertex(path(u)+r*tangent,ivory,bones[-1]),disc(center,(r,r,r)))

tail()
print('尾巴',len(P))
def tuft(center,w,h,angle,color,bone,transform=V):
    def add(x,y,z):
        return vertex(transform(V(center)+rotate((w*x,h*y,w*.75*z),angle)),color,bone)
    ring = None
    uv = disc(transform(V(center)),(w,h,w*.75))
    for t in [-.95,-.76,-.45,-.04,.34,.66,.88,.97]:
        r = sqrt(1-t*t)*(.92-.57*t)
        nxt = [add(r*sin(j*TAU/9),t,r*cos(j*TAU/9)) for j in range(9)]
        if ring:
            join_rings(ring,nxt,uv)
        else:
            cap(nxt,add(0,-1,0),uv)
        ring = nxt
    cap(ring,add(0,1,0),uv)

# 耳背、翻边、粉色耳窝共用一圈轮廓。
def ear(s,i):
    bone = 'ear_'+i
    def local(p):
        return V(pivots[bone][1])+rotate(p,-s*.3)
    uv = disc(local((s*.065,.072,.023)),(.192,.224,.132))
    def add(u,v,z,dye):
        x = u*(.92-.57*v)
        p = local((s*.065+x*.192,.072+.224*v,.023+.132*z))
        outer = cream.lerp(honey,smooth(v-.36*z,-.45,.86))
        c = outer.lerp(shell.lerp(pink,smooth(v,-.68,.26)),dye)
        a = smooth(p.y+abs(p.x)*.55,1.35,1.58)
        return vertex(p,c,{bone:a,'head':1-a})
    ring = None
    for r,z,dye in [(.22,-.975,0),(.44,-.89,0),(.63,-.78,0),(.80,-.60,0),(.92,-.39,0),
                    (.982,-.19,0),(1,0,0),(.977,.26,0),(.916,.52,0),(.831,.734,0),
                    (.761,.826,0),(.706,.82,.08),(.665,.756,1),(.56,.675,1),(.43,.61,1),(.23,.56,1)]:
        nxt = []
        for j in range(24):
            a = TAU*j/24
            v = r*cos(a)
            nxt.append(add(r*sin(a),v,z*(1-.28*v),dye))
        if ring:
            join_rings(ring,nxt,uv)
        else:
            cap(nxt,add(0,0,-1,0),uv)
        ring = nxt
    cap(ring,add(0,0,.55,1),uv)
    tuft((s*.098,-.007,.15),.038,.09,-s*.15,ivory,bone,local)
    tuft((s*.058,-.006,.155),.036,.063,s*.38,ivory,bone,local)

for s,i in sides:
    ear(s,i)
    tuft((s*.529,.856,.137),.086,.119,-s*1.48,cream,'head')
    tuft((s*.482,.774,.121),.08,.124,-s*2.09,cream,'head')
tuft((-.047,1.442,.04),.042,.074,-.54,cream,'head')
tuft((.008,1.444,.044),.038,.056,-.91,cream,'head')

# 缓和各个开口的方角和肩胯过渡。
neighbors = [set() for p in P]
for f in F:
    for a,b in zip(f,f[1:]+f[:1]):
        neighbors[a].add(b)
        neighbors[b].add(a)
region = set()
for x,y,w,h in holes:
    region.update(rim(x,y,w,h))
steps = {j:0 for j in region}
for r in range(1,6):
    for v in list(steps):
        for n in neighbors[v]:
            steps.setdefault(n,r)
for iteration in range(14):
    changed = {}
    for j,r in steps.items():
        amount = [.41,.46,.42,.31,.16,.06][r]
        if P[j].y>.614:
            continue
        near = neighbors[j]
        changed[j] = P[j].lerp(sum((P[n] for n in near),V())/len(near),amount)
    for j,p in changed.items():
        P[j] = p


# 在脚背留出收脚时的折弯余量。
for j,(s,a,amt) in ankle.items():
    P[j].y += .7*amt*(.42+.58*cos(a))
    P[j].x -= s*amt*.95*max(0,-sin(a))**2

for (j,k),v in grid.items():
    side = min(j,N-j)
    if 0<side<4 and 2<=k<=7:
        tuck = exp(-((k-4)/2.2)**2-((side-1.8)/1.65)**2)
        P[v].x -= math.copysign(.013*tuck,P[v].x)

# 从髋部向外撑出圆腿，腹部与脚背之间留一道软弧。
for j in set(grid.values()) | sole:
    p = P[j]
    x,y,z = abs(p.x),p.y,p.z
    if y>.47:
        continue
    s = 1 if p.x>0 else -1
    d = V((x-.261,y-.215,z+.063))
    r = V((d.x/.19,d.y/.194,d.z/.231)).length
    hip = smooth(x,.115,.238)*smooth(r,1.34,.92)
    if hip:
        delta = max(0,1-r)+max(0,.19-abs(1-r))**2/.76
        p += V((s*d.x,d.y,d.z))*(hip*delta*smooth(z,.125,-.04)*smooth(y,.02,.115)/max(.4,r))
        fur = honey.lerp(cream,smooth(d.z/.225-.4*d.y/.20,-.7,.5))
        C[j] = C[j].lerp(fur,hip)
    paw = smooth(x,.035,.17)*smooth(z,.09,.205)
    cuff = exp(-((y-.205)/.048)**2)*paw
    p.z -= .033*cuff
    p.x -= s*.017*cuff
    if j in sole:
        p.z += .025*smooth(z,.16,.31)*smooth(x,.08,.145)
        p.x += s*.015*smooth(x,.215,.34)
        C[j] = cream.lerp(ivory,smooth(z,.18,.31))
    if j in ankle:
        _,a,_ = ankle[j]
        thick = smooth(z,.32,.22)*smooth(x,.09,.15)
        p.y += .022*max(0,cos(a))*thick
        p.z += .024*cos(a)*thick
        p.x += s*.023*max(0,sin(a))*thick*smooth(z,.085,.175)
        C[j] = C[j].lerp(cream,.8*thick)

# 柔化腿根的轮廓。
for _ in range(3):
    changes = {}
    for j in grid.values():
        x,y,z = P[j]
        w = .42*smooth(abs(x),.14,.27)*smooth(y,.4,.26)*smooth(z,.16,.04)
        if w:
            changes[j] = P[j].lerp(sum((P[n] for n in neighbors[j]),V())/len(neighbors[j]),w)
    for j,p in changes.items():
        P[j] = p

# 跨过脚踝和肩口扩散权重，掌心与趾尖保留刚性。
for _ in range(5):
    blend = {}
    for j,r in steps.items():
        if r>=4 or P[j].y>.594:
            continue
        nearby = [W[n] for n in neighbors[j]]
        names = set(W[j]).union(*nearby)
        amount = .48 if r<3 else .16
        weights = {n:(1-amount)*W[j].get(n,0)+amount*sum(w.get(n,0) for w in nearby)/len(nearby) for n in names}
        top = sorted(weights,key=weights.get,reverse=True)[:4]
        total = sum(weights[n] for n in top)
        blend[j] = {n:weights[n]/total for n in top}
    for j,w in blend.items():
        W[j] = w

# 压出贴地的小平底。
for p in P:
    if p.y<.028:
        p.y = max(0,p.y-.0035*(1-smooth(p.y,.004,.028)))

mesh = bpy.data.meshes.new('skin')
mesh.from_pydata(list(map(blender,P)),[],F)
mesh.update()
uv = mesh.uv_layers.new(name='fur')
for poly,coords in zip(mesh.polygons,UV):
    poly.use_smooth = True
    for j,(u,v) in zip(poly.loop_indices,coords):
        uv.data[j].uv = u/.55,v/.55
bm = bmesh.new()
bm.from_mesh(mesh)
assert all(e.is_manifold for e in bm.edges)
bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
bm.to_mesh(mesh)
bm.free()
mesh.update()
# 以原有毛流为初值，按三角形在切平面上的真实边长松弛 UV。
def relax_uv():
    layer = mesh.uv_layers.active.data
    keys = {}
    loops = []
    for j,loop in enumerate(mesh.loops):
        key = (loop.vertex_index,*layer[j].uv)
        loops.append(keys.setdefault(key,len(keys)))
    vid,u,v = np.array(list(keys)).T
    flat = (u+1j*v)*.55
    tri = np.array(loops)[[list(t.loops) for t in mesh.loop_triangles]]
    p = np.array(P)[vid.astype(int)[tri]]
    a,b = p[:,1]-p[:,0],p[:,2]-p[:,0]
    length = np.linalg.norm(a,axis=1)
    area = np.linalg.norm(np.cross(a,b),axis=1)
    q = flat[tri]
    sign = np.sign(((q[:,1]-q[:,0]).conj()*(q[:,2]-q[:,0])).imag)
    ref = np.column_stack((length*0,length,((a*b).sum(1)+1j*area*sign)/length))
    edges = ref-np.roll(ref,1,axis=1)
    i,j = tri.ravel(),np.roll(tri,1,axis=1).ravel()
    weight = np.clip(area[:,None]/abs(edges)**2,.12,6)
    norm = np.bincount(i,weight.ravel())+np.bincount(j,weight.ravel())
    for _ in range(100):
        delta = (flat[i]-flat[j]).reshape(-1,3)
        angle = (delta*edges.conj()*weight).sum(1)
        rot = angle/np.maximum(1e-15,abs(angle))
        d = (weight*(edges*rot[:,None]-delta)).ravel()
        shift = np.bincount(i,d.real)-np.bincount(j,d.real)+1j*(np.bincount(i,d.imag)-np.bincount(j,d.imag))
        flat += .76*shift/norm
    for j,xy in enumerate(flat[loops]/.55):
        layer[j].uv = xy.real,xy.imag

relax_uv()
print('顶点',len(P),'三角面',len(mesh.loop_triangles))
skin = bpy.data.objects.new('skin',mesh)
scene.collection.objects.link(skin)
ca = mesh.color_attributes.new('Col','FLOAT_COLOR','POINT')
for j,c in enumerate(C):
    ca.data[j].color = (*c,1)
mesh.color_attributes.active_color = ca
scene.cycles.samples = 64
# 只烘焙自身遮挡，避免地面把肚皮和四肢染灰。
skin.select_set(True)
bpy.context.view_layer.objects.active = skin
mesh.materials.append(bpy.data.materials.new('AO'))
scene.render.bake.target = 'VERTEX_COLORS'
bpy.ops.object.bake(type='AO')
mesh.materials.clear()
# 只滤阴影，保留条纹和粉色掌垫的清晰边缘。
ca = mesh.color_attributes['Col']
shade = [ca.data[j].color[0] for j,c in enumerate(C)]
for _ in range(3):
    shade = [.48*x+.52*sum(shade[n] for n in neighbors[j])/len(neighbors[j]) for j,x in enumerate(shade)]
for j,c in enumerate(C):
    # 亮面保持原色，窝缝偏蜜桃色，耳粉只留轻微阴影。
    occlusion = smooth(shade[j],.74,.12)
    if c.y<.55 and c.x>.98:
        occlusion *= .16
    ca.data[j].color = (*(c*V((1-.18*occlusion,1-.36*occlusion,1-.45*occlusion))),1)

# 骨骼的局部轴与游戏坐标一致。脚独立于骨盆，支撑相不跟着身体起伏。
data = bpy.data.armatures.new('kitten')
rig = bpy.data.objects.new('kitten',data)
scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
for name,(parent,origin) in pivots.items():
    b = data.edit_bones.new(name)
    b.head = blender(origin)
    b.tail = b.head+V((0,0,.09))
    if parent:
        b.parent = data.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
skin.parent = rig
skin.modifiers.new('rig','ARMATURE').object = rig
groups = {name:skin.vertex_groups.new(name=name) for name in pivots}
for j,ws in enumerate(W):
    for name,wt in ws.items():
        if wt>0:
            groups[name].add([j],wt,'REPLACE')
bones = rig.pose.bones
def pose(name,angles=(0,0,0),offset=(0,0,0)):
    b = bones[name]
    b.rotation_quaternion = Euler(angles,'ZYX').to_quaternion()
    b.location = offset

def clear():
    for name in pivots:
        pose(name)

stride = .6
def walk(t):
    a = TAU*t
    pose('hips',(.024*sin(2*a),.086*cos(a),.046*sin(a)),
         (-.029*sin(a),.024-.0175*cos(2*a-.43),.006*sin(2*a)))
    pose('chest',(.036,-.155*cos(a-.12),-.074*sin(a-.14)))
    pose('head',(-.031-.018*sin(2*a-.25),.052*cos(a-.21),.023*sin(a-.32)))
    for s,i in sides:
        phase = (t+(.5 if s>0 else 0))%1
        u = max(0,(phase-.5)*2)
        lift = sin(pi*u)**2
        roll = .22*sin(2*pi*u)*sin(pi*u)+.06*lift
        z = .035+stride*(.25-phase+u*u*(3-2*u))
        pose('foot_'+i,(roll,0,s*.05*lift),(s*.018*lift,.082*lift+.118*max(roll,0),z))
        pose('arm_'+i,(-s*.35*cos(a-.16)-.005,0,s*(.082+.043*cos(2*a-.3))))
        pose('ear_'+i,(.047*sin(2*a-.8),0,s*.03*cos(2*a-.65)))
    for j in range(4):
        u = a-j*.67
        pose('tail_'+str(j+1),(.048*sin(2*u-.5),.085*sin(u),.058*cos(u)))

def idle(t):
    a = TAU*t
    breath = sin(2*a-.3)
    pose('hips',(0,.016*sin(a),.008*sin(a)),(.007*sin(a),0,0))
    pose('chest',(-.011*breath,0,-.013*sin(a)),(0,.005*breath,.004*breath))
    pose('head',(.012*sin(2*a-.65),-.029*sin(a-.48),.019*sin(a-.24)))
    for s,i in sides:
        u = (t-.61-.045*s)/.13
        flick = sin(u*pi)**3*sin(2*pi*u) if 0<u<1 else 0
        pose('ear_'+i,(.085*flick,0,s*(.018*breath+.23*flick)))
        pose('arm_'+i,(-.025*breath,0,s*.018*breath))
    for j in range(4):
        u = a-.53*j
        pose('tail_'+str(j+1),(.052*sin(u),.115*cos(u),.064*sin(u-.68)))

def animate(fn,frames):
    action = bpy.data.actions.new(fn.__name__)
    rig.animation_data_create().action = action
    for f in range(frames+1):
        clear()
        fn(f/frames)
        for b in bones:
            b.keyframe_insert('rotation_quaternion',frame=f)
            b.keyframe_insert('location',frame=f)
    action.use_fake_user = True
    rig.animation_data.action = None
    clear()

animate(idle,120)
animate(walk,30)
scene.frame_set(0)
bpy.ops.object.select_all(action='DESELECT')
rig.select_set(True)
skin.select_set(True)
path = Path(OUT)/'char_kitten.glb'
bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',use_selection=True,
    export_vertex_color='ACTIVE',export_materials='NONE',export_texcoords=True,export_normals=True,
    export_animation_mode='ACTIONS',export_optimize_animation_size=True,export_optimize_animation_keep_anim_armature=False)
print('stride',stride,'bytes',path.stat().st_size)

# 用漫反射顶点色检查轮廓和极限动作，不导出灯光和材质。
def turnaround():
    clear()
    mat = bpy.data.materials.new('绒毛')
    nt = mat.node_tree
    attr = nt.nodes.new('ShaderNodeVertexColor')
    attr.layer_name = 'Col'
    diffuse = nt.nodes.new('ShaderNodeBsdfDiffuse')
    nt.links.new(attr.outputs[0],diffuse.inputs[0])
    nt.links.new(diffuse.outputs[0],nt.nodes.get('Material Output').inputs[0])
    skin.data.materials.append(mat)
    scene.world = bpy.data.worlds.new('天光')
    scene.world.node_tree.nodes.get('Background').inputs[0].default_value = (.788,.852,.875,1)
    scene.world.node_tree.nodes.get('Background').inputs[1].default_value = .86
    scene.view_settings.view_transform = 'Standard'
    scene.cycles.samples = 10
    scene.cycles.max_bounces = 0
    scene.cycles.use_denoising = True
    scene.render.resolution_percentage = 100
    scene.render.resolution_x = scene.render.resolution_y = 480
    bpy.ops.object.light_add(type='SUN',location=(3,-5,7))
    sun = bpy.context.object
    sun.rotation_euler = (-sun.location).to_track_quat('-Z','Y').to_euler()
    sun.data.energy = 1.08
    sun.data.angle = .46
    bpy.ops.object.camera_add()
    cam = scene.camera = bpy.context.object
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = 2.10
    def shot(name,yaw,pitch=.115):
        target = V((.12*cos(yaw),.13*abs(sin(yaw)),.69 if name=="ride" else .78))
        cam.location = target+V((sin(yaw),-cos(yaw),pitch))*6
        cam.rotation_euler = (target-cam.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath = str(preview/(name+'.png'))
        bpy.ops.render.render(write_still=True)
    shot('front',0)
    shot('three_quarter',.77,.22)
    shot('side',pi/2)
    shot('back',pi,.22)
    pose('arm_1',(0,0,2.4-.25))
    shot('wave',.39)
    clear()
    for s,i in sides:
        pose('foot_'+i,(.5,0,s*.55),(s*.27,-.11,-.04))
        pose('arm_'+i,(-.6,0,0))
    pose('tail_1',(-.35,0,0))
    shot('ride',.48)
    clear()
    for j in range(4):
        walk(j/4)
        shot('walk_'+str(j),.93)
    clear()
    pose('head',(.35,.8,.2))
    pose('arm_1',(-1.3,0,0))
    shot('reach',.95)

turnaround()
