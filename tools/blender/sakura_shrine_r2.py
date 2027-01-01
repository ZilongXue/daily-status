"""Build with /opt/bl/bin/python tools/blender/sakura_shrine_r2.py site/models
Requires bpy, numpy and ImageMagick with WebP support. Coordinates here are glTF Y-up.
"""
import json, struct, sys, subprocess
from pathlib import Path
from math import sin, cos, pi, exp, ceil
import bpy
import numpy as np

red='d63b21'
scarlet='f55328'
wine='88221c'
dark='502932'
wood='86402b'
gold='ffbd42'
cream='ffeabc'
slate='354066'
blue='515f83'
stone='cabeb1'
white='f4e3c9'
light='ffcc75'
signs=(-1,1)
charts=[]

# Parameterized UV islands. Keep shared normals across each continuous sweep.
def patch(col,n,m,fn,style=0):
    p=np.array([[fn(i/n,j/m) for i in range(n+1)] for j in range(m+1)],float)
    h,w=[np.linalg.norm(np.diff(p,axis=k),axis=2).sum(axis=k).max() for k in (0,1)]
    charts.append((col,p,w,h,style))

def box(x,y,z,w,h,d,c):
    for s in signs:
        patch(c,1,1,lambda u,v:(x+s*(u-.5)*w,y+(v-.5)*h,z+s*d/2))
        patch(c,1,1,lambda u,v:(x+s*w/2,y+(v-.5)*h,z-s*(u-.5)*d))
        patch(c,1,1,lambda u,v:(x+(u-.5)*w,y+s*h/2,z-s*(v-.5)*d))

def lathe(x,y,z,profile,c,n=10):
    def point(u,v):
        dy,r=profile[round(v*(len(profile)-1))]
        return x+r*cos(2*pi*u),y+dy,z-r*sin(2*pi*u)
    patch(c,n,len(profile)-1,point)

def post(x,y,z,r,h,c,n=10):
    lathe(x,y,z,[(-h/2,r),(h/2,r)],c,n)

def rod(a,b,r,c,n=7):
    a,b=np.array(a),np.array(b)
    d=b-a
    axis=np.cross(d,[0,1,0] if abs(d[0])+abs(d[2])>.001 else [1,0,0])
    axis=axis/np.linalg.norm(axis)
    perp=np.cross(d,axis)/np.linalg.norm(d)
    patch(c,n,1,lambda u,v:a+d*v+r*(axis*cos(2*pi*u)+perp*sin(2*pi*u)))

def disc(x,y,z,r,c,n=10):
    def point(u,v):
        a=2*pi*u
        dx,dy=(r*v*cos(a),-r*v*sin(a))
        return (x+dx,y+dy,z) if z>=-.09 else (x-dx,y+dy,z)
    patch(c,n,1,point)

# Terrace and battered foundation extending into the rear cliff
box(0,-.16,-.12,3.4,.65,2.74,'96887f')
for s in signs:
    patch('857779',1,1,lambda u,v:(s*(u-.5)*(2.8+.6*v),-2.45+2.4*v,-.12+s*(1.1+.27*v)))
    patch('857779',1,1,lambda u,v:(s*(1.4+.3*v),-2.45+2.4*v,-.12-s*(u-.5)*(2.2+.54*v)))
box(0,.166,-.12,3.53,.085,2.82,stone)
for i in range(8):
    for j in range(6):
        if 1<i<6 and 0<j<5: continue
        box((i-3.5)*.44,.226,(j-2.5)*.47-.12,.433,.047,.464,[white,'ddcfc5','e8dacf'][((i*7)^j)%3])
box(0,.23,-.1,2.14,.04,1.94,stone)
for i in range(3):
    box(0,.035+.041*i,1.615-.127*i,1.17-.045*i,.095+.082*i,.15,white)
for s in signs:
    for i in range(4):
        z=-1.42+.86*i
        x=s*1.66
        box(x,.445,z,.134,.41,.134,stone)
        box(x,.65,z,.168,.064,.168,white)
        lathe(x,.68,z,[(0,.078),(.072,.044),(.098,.001)],white,8)
        if i<3:
            for y in (.314,.562): box(x,y,z+.43,.09,.074,.86,white)
            for k in range(1,5): box(x,.44,z+k*.172,.059,.22,.06,stone)
    for y in (.314,.562): box(s*.83,y,-1.42,1.66,.076,.09,white)
    for i in range(1,8): box(s*.205*i,.44,-1.42,.06,.22,.065,stone)
box(0,.44,-1.42,.06,.22,.065,stone)
# dais, timbers, spandrels
for y,w,d,h,c in [(.304,2.43,1.94,.11,wood),(.382,2.52,1.98,.055,gold),(.44,2.42,1.93,.08,red),
                  (.98,2.14,1.62,1.04,wine),(1.5,2.5,1.93,.115,red),(1.585,2.65,2.06,.06,cream),
                  (1.65,2.78,2.16,.09,wine),(2.19,2.09,1.53,.49,red),(2.236,2.18,1.65,.072,gold),
                  (2.32,2.3,1.76,.075,wine)]:
    box(0,y,-.09,w,h,d,c)
for s in signs:
    for x in (-1.09,-.37,.37,1.09):
        z=-.09+s*.845
        post(x,.98,z,.086,1.14,scarlet,12)
        for y,c in [(.521,dark),(.57,gold),(1.4,gold)]: post(x,y,z,.094,.055,c)
        box(x,1.47,z,.225,.094,.27,wine)
        box(x,1.54,z,.322,.07,.38,scarlet)
        for k in signs: box(x+.1*k,1.601,z+s*.145,.078,.079,.16,cream)
    post(s*1.094,.99,-.09,.075,1.05,red)
    for x in (-.72,.72):
        z=-.09+s*.822
        box(x,1.026,z,.594,.656,.026,light)
        for i in range(-2,3): box(x+i*.112,1.025,z+s*.025,.022,.66,.033,wood)
        for i in (-1,0,1): box(x,1.024+i*.198,z+s*.027,.59,.025,.032,wood)
        for y in (.67,1.385): box(x,y,z+s*.033,.616,.063,.068,scarlet)
        box(x,.57,z,.518,.111,.022,red)
        box(s*1.079,1.016,x*.58-.09,.027,.641,.608,light)
        for j in range(-2,3): box(s*1.103,1.016,x*.58-.09+j*.114,.03,.65,.027,wood)
        for j in (-1,1): box(s*1.11,1.016+j*.13,x*.58-.09,.032,.027,.62,wood)
    box(.157*s,.95,.754,.295,.958,.055,red)
    for y in (.713,1.197): box(.157*s,y,.79,.231,.385,.035,wine)
    disc(.064*s,.944,.82,.037,gold)
    box(.157*s,.95,-.927,.295,.958,.042,red)
    disc(.064*s,.944,-.958,.037,gold)
    box(s*.281,.374,1.064,.04,.26,.247,gold)
box(0,.399,1.062,.55,.25,.255,wood)
box(0,.536,1.06,.654,.045,.31,dark)
for i in range(-3,4): box(i*.078,.564,1.06,.036,.022,.276,'c67843')
disc(0,.407,1.193,.074,gold)
for i in range(5):
    disc(.039*sin(2*pi*i/5),.407+.039*cos(2*pi*i/5),1.195,.018,wine,8)

# Two hipped sweeps, a bell-shaped karahafu on the lower front only
for upper in (False,True):
    A,B,Y,H,R,D=(1.52,1.23,2.396,.724,.89,.046) if upper else (1.68,1.376,1.736,.46,1.02,.765)
    for side in range(4):
        count=(24 if upper else 26) if side%2==0 else 18
        def roof(u,v,lift=0,over=0):
            a=2*u-1
            w=A+(R-A)*v
            d=B+(D-B)*v
            bend=(.33*abs(a)**5+.066*a*a)*(1-v)**2
            gable=.342*exp(-(a/.246)**2)*(1-v)**1.3 if not upper and side==0 else 0
            y=Y+H*(v*.17+.83*v**2.3)+bend+gable+lift
            x,z=[(a*w,d+over),(w+over,-a*d),(-a*w,-d-over),(-w-over,a*d)][side]
            return np.array([x,y,z-.09])
        def tiles(u,v):
            # Taper raised tile ribs where the hipped ends narrow into the ridge.
            taper=1-v*(1-D/B) if side%2 else 1
            return roof(u,v,.012*taper*(1+cos(2*pi*count*u)))
        patch(blue,count*2,7,tiles,count)
        patch(wood,32,3,lambda u,v:roof(1-u,v,-.119))
        for lo,hi,c,o in [(-.124,-.075,red,.01),(-.075,-.044,gold,.01),(-.044,.022,slate,.01)]:
            patch(c,32,1,lambda u,v:roof(u,0,lo+(hi-lo)*v,o))
        for i in range(1,count):
            p=roof(i/count,0,.003,.014)
            def cap(u,v):
                a=u*2*pi
                return p+.038*v*(cos(a)*np.array([(1,0,-1,0)[side],0,(0,-1,0,1)[side]])-sin(a)*np.array([0,1,0]))
            patch('909cb7',8,1,cap,-2)
        # Raised hip and gold-tipped curled shoe
        def hip(u,v):
            a=pi*u
            return roof(1,v,.065*sin(a))+np.array([(1,1,-1,-1)[side]*.046*cos(a),0,(-1,1,1,-1)[side]*.046*cos(a)])
        patch(slate,5,7,lambda u,v:hip(1-u,v))
        p=roof(1,0)
        q=p+np.array([(1,1,-1,-1)[side]*.058,.142,(1,-1,-1,1)[side]*.058])
        rod(p-[0,.054,0],q-[0,.025,0],.051,slate)
        lathe(*q,[(-.06,.072),(.014,.052),(.083,.001)],gold,8)
    if not upper:
        patch(red,36,1,lambda u,v:roof(.29+.42*u,0,-.132-.27*(1-v)*exp(-((u-.5)/.28)**2),-.025))
        for s in signs:
            # Little bronze bells and red tassels under the front hip beams.
            x=s*1.573
            post(x,1.778,1.205,.012,.236,dark,6)
            lathe(x,1.652,1.205,[(-.054,.064),(-.022,.071),(.037,.056),(.068,.004)],gold,9)
            lathe(x,1.534,1.205,[(-.073,.037),(.049,.019),(.078,.032)],scarlet,8)
        disc(0,1.78,1.28,.104,gold)
        for i in range(5):
            disc(.057*sin(2*pi*i/5),1.78+.057*cos(2*pi*i/5),1.287,.03,wine,8)
box(0,3.12,-.09,1.94,.13,.153,slate)
box(0,3.184,-.09,2.035,.043,.18,gold)
for s in signs:
    rod((s*.916,3.088,-.09),(s*1.055,3.332,-.09),.076,slate,10)
    lathe(s*1.054,3.37,-.09,[(-.092,.105),(.021,.078),(.103,.001)],gold)
    # gilded inward scroll
    rod((s*.986,3.238,-.09),(s*.88,3.296,-.09),.041,gold)
    lathe(s*.867,3.291,-.09,[(-.063,.01),(0,.066),(.049,.039),(.061,.002)],gold,8)
for x in [-.56,0,.56]:
    rod((x,3.221,-.24),(x,3.221,.06),.071,wood,10)
    for z in (.06,-.24): disc(x,3.221,z,.073,gold)
# Straw rope, folded shide, bell, and striped pull
patch('f3ce7a',8,32,lambda u,v:((v-.5)*1.974,1.401+.16*(2*v-1)**2+.049*cos(2*pi*u),1.026+.049*sin(2*pi*u)), -1)
for x in (-.639,-.253,.253,.639):
    patch('fffcf2',1,7,lambda u,v:(x+.08*(u-.5)+(.04 if round(v*7)%4 in (1,2) else 0),1.135+.164*x*x+.25*v,1.068+.018*(round(v*7)%2)))
lathe(0,1.436,1.15,[(-.1,.004),(-.086,.102),(-.044,.118),(.035,.102),(.083,.073),(.099,.003)],gold,14)
post(0,1.303,1.15,.034,.196,dark)
post(0,1.393,1.15,.121,.021,wood,14)
disc(0,1.429,1.269,.025,dark)
post(0,1.643,1.15,.027,.298,red)
for i in range(10): post(0,.758+i*.061,1.15,.028,.061,red if i%2 else cream,8)
lathe(0,.703,1.15,[(-.08,.062),(.021,.033),(.05,.047),(.082,.03)],gold)
for s in signs:
    x=s*1.133
    box(x,1.607,1.025,.149,.084,.238,scarlet)
    for i in range(5):
        box(s*1.246,1.527,i*.34-.77,.265,.094,.149,scarlet)
        box(s*1.36,1.53,i*.34-.77,.053,.066,.094,cream)
    post(x,1.422,1.083,.023,.33,dark)
    lathe(x,1.222,1.083,[(-.16,.064),(-.111,.112),(0,.132),(.113,.113),(.16,.064)],light,12)
    for y in (1.056,1.388): post(x,y,1.083,.075,.036,dark)
    for y in (1.127,1.317): post(x,y,1.083,.12,.014,red)
    disc(x,1.222,1.218,.058,red)
    disc(x,1.222,1.22,.028,cream)

# Shelf-pack with gutters. Each chart is padded independently after baking.
N=1024
def pack(scale):
    layout=[]
    x=y=row=0
    for col,p,w,h,style in sorted(charts,key=lambda c:-c[3]):
        factor=1.58 if style>0 else (0.33 if p[:,:,1].mean()<.24 or col==wine else .92)
        a,b=[max(6 if style==-2 else 3,ceil(t*scale*factor))+6 for t in (w,h)]
        if x+a>N:
            x=0
            y+=row
            row=0
        if y+b>N: return None
        layout.append((col,p,x,y,a,b,style))
        x+=a
        row=max(row,b)
    return layout
for scale in range(100,10,-1):
    layout=pack(scale)
    if layout: break
verts=[]
uv=[]
norm=[]
indices=[[],[]]
for col,p,x,y,a,b,style in layout:
    h,w=p.shape[:2]
    start=len(verts)
    # Leave some sky above the ridge in the island camera.
    p[:,:,1]-=.145*np.clip((p[:,:,1]-2.34)/.77,0,1)
    # Collapse each disk's UV pole to a fan center, preserving its radial paint.
    fan=np.allclose(p[0],p[0,0])
    verts.extend(p[1 if fan else 0:].reshape(-1,3))
    if fan:
        verts.append(p[0,0])
    du,dv=np.gradient(p,axis=(1,0))
    normals=np.cross(du,dv)
    if np.allclose(p[:,0],p[:,-1]): normals[:,0]=normals[:,-1]=(normals[:,0]+normals[:,-1])*.5
    normals/=np.maximum(np.linalg.norm(normals,axis=2,keepdims=True),1e-12)
    if fan:
        assert h==2
        norm.extend(normals[1])
        norm.append(normals[1,0])
        for i in range(w):
            uv.append(((x+3+i*(a-6)/(w-1))/N,(y+b-3)/N))
            if i: indices[col==light].append((start+w,start+i,start+i-1))
        uv.append(((x+a/2)/N,(y+3)/N))
        continue
    norm.extend(normals.reshape(-1,3))
    for j in range(h):
        for i in range(w):
            uv.append(((x+3+i*(a-6)/(w-1))/N,(y+3+j*(b-6)/(h-1))/N))
            k=start+j*w+i
            if i and j:
                indices[col==light].append((k-w-1,k-w,k))
                indices[col==light].append((k-w-1,k,k-1))
faces=indices[0]+indices[1]
print('scale, charts, vertices, triangles',scale,len(layout),len(verts),len(faces),flush=True)
assert len(faces)<=30000

def bake(paint):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.render.engine='CYCLES'
    sc.render.threads_mode='FIXED'
    sc.render.threads=1
    sc.cycles.device='CPU'
    sc.cycles.samples=4
    me=bpy.data.meshes.new('shrine')
    me.from_pydata(verts,[],faces)
    obj=bpy.data.objects.new('shrine',me)
    sc.collection.objects.link(obj)
    obj.select_set(True)
    bpy.context.view_layer.objects.active=obj
    me.uv_layers.new().data.foreach_set('uv',np.array(uv,np.float32)[faces].ravel())
    mat=bpy.data.materials.new('Diffuse occlusion')
    if not mat.use_nodes: mat.use_nodes=True
    me.materials.append(mat)
    nodes=mat.node_tree.nodes
    occ=nodes.new('ShaderNodeAmbientOcclusion')
    occ.inputs['Distance'].default_value=.36
    occ.samples=5
    # Bake albedo via emission so the runtime sun remains the only key light.
    # AO blends the brushwork with a warm fill at 60% ambient visibility.
    src=nodes.new('ShaderNodeTexImage')
    src.image=bpy.data.images.new('brushwork',N,N,float_buffer=True)
    src.image.pixels.foreach_set(np.pad(paint.astype('f'),((0,0),(0,0),(0,1)),constant_values=1).ravel())
    src.interpolation='Closest'
    link=mat.node_tree.links.new
    shade=nodes.new('ShaderNodeVectorMath')
    shade.operation='MULTIPLY_ADD'
    link(src.outputs[0],shade.inputs[0])
    shade.inputs[1].default_value=(.60,.60,.60)
    shade.inputs[2].default_value=(.043,.013,.005)
    mix=nodes.new('ShaderNodeMixRGB')
    link(occ.outputs['AO'],mix.inputs[0])
    link(shade.outputs[0],mix.inputs[1])
    link(src.outputs[0],mix.inputs[2])
    emit=nodes.new('ShaderNodeEmission')
    link(mix.outputs[0],emit.inputs[0])
    mat.node_tree.links.new(emit.outputs[0],nodes.get('Material Output').inputs[0])
    img=bpy.data.images.new('sk3_shrine_albedo',N,N,float_buffer=True)
    tex=nodes.new('ShaderNodeTexImage')
    tex.image=img
    nodes.active=tex
    bpy.ops.object.bake(type='EMIT',margin=3,margin_type='EXTEND')
    return np.array(img.pixels[:]).reshape(N,N,4)[:,:,:3]


# Composite diffuse paint in linear space. Broken brush streaks and edge scuffs,
# peach reflected fill in sheltered corners, porcelain highlights on tile rolls.
canvas=np.zeros((N,N,3))
rng=np.random.default_rng(54)
for col,p,x,y,a,b,style in layout:
    rgb=(np.array(list(bytes.fromhex(col)))/255)**2.2
    v,u=np.mgrid[:b-6,:a-6]+.5
    u/=(a-6)
    v/=(b-6)
    grain=np.sin(21*u+np.sin(v*13))*np.cos(9*v+2*u)
    stroke=np.sin(39*v+2*grain+u*5)
    wash=1+.046*grain+.029*stroke+.047*np.cos(8*u+7*v)+rng.uniform(-.045,.045)
    edge=np.exp(-np.minimum(np.minimum(u,1-u)*(a-6),np.minimum(v,1-v)*(b-6))*.86)
    if style>0:
        phase=u*2*pi*style
        wash*=1+.29*np.cos(phase)+.11*np.sin(phase)+.1*np.cos(v*42)-.26*(v*7%1<.095)
    if style==-2: wash*=.60+.26*np.cos(9*v)
    if style==-1: wash*=1+.22*np.cos(2*pi*(v*28-u))
    paint=rgb*wash[:,:,None]+edge[:,:,None]*(.06+.022*grain[:,:,None])*[1,.79,.52]
    canvas[y:y+b,x:x+a]=np.pad(paint,((3,3),(3,3),(0,0)),mode='edge')
result=bake(canvas)
# Extend rectangular gutters into diagonal corners too, to keep black out of mipmaps.
for _,_,x,y,a,b,_ in layout:
    interior=result[y+3:y+b-3,x+3:x+a-3]
    result[y:y+b,x:x+a]=np.pad(interior,((3,3),(3,3),(0,0)),mode='edge')
pixels=np.round(np.clip(result,0,1)**(1/2.2)*255).astype('u1').tobytes()

# Compact glTF with shared quantized vertex buffers and two index ranges.
data=bytearray()
views=[]
accessors=[]
def blob(raw):
    data.extend(bytes(-len(data)%4))
    views.append(dict(buffer=0,byteOffset=len(data),byteLength=len(raw)))
    data.extend(raw)
    return len(views)-1
def attribute(arr,typ,ct,**extra):
    view=blob(arr.tobytes())
    if typ=='VEC3': views[view]['byteStride']=arr.strides[0]
    accessors.append(dict(bufferView=view,componentType=ct,count=len(arr),type=typ,**extra))
    return len(accessors)-1
q=np.round(np.array(verts)*8191).astype('<i2')
attributes=dict(POSITION=attribute(np.pad(q,((0,0),(0,1))),'VEC3',5122,min=q.min(0).tolist(),max=q.max(0).tolist()),
                NORMAL=attribute(np.pad(np.round(np.array(norm)*127).astype('i1'),((0,0),(0,1))),'VEC3',5120,normalized=True),
                TEXCOORD_0=attribute(np.round(np.array(uv)*65535).astype('<u2'),'VEC2',5123,normalized=True))
prims=[dict(attributes=attributes,indices=attribute(np.array(idx,'<u2').ravel(),'SCALAR',5123),material=i) for i,idx in enumerate(indices)]
print('geometry bytes',len(data),flush=True)
for quality in (91,85,78,72,65,55,45,35):
    image=subprocess.check_output(['convert','-size','1024x1024','-depth','8','rgb:-','-quality',str(quality),'webp:-'],input=pixels)
    if len(data)+len(image)<447000: break
view=blob(image)
data.extend(bytes(-len(data)%4))
ext=['KHR_mesh_quantization','EXT_texture_webp']
doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(mesh=0,scale=[1/8191]*3)],
         meshes=[dict(name='sk3_shrine',primitives=prims)],extensionsRequired=ext,extensionsUsed=ext,
         buffers=[dict(byteLength=len(data))],accessors=accessors,bufferViews=views,
         materials=[dict(name=name,pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0)) for name in ['lacquer','paper']],
         textures=[dict(extensions=dict(EXT_texture_webp=dict(source=0)))],images=[dict(bufferView=view,mimeType='image/webp')])
j=json.dumps(doc,separators=(',',':')).encode()
j+=b' '*(-len(j)%4)
glb=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(data),len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data
print('bytes, quality',len(glb),quality)
assert len(glb)<=450000
(Path(sys.argv[1])/'sk3_shrine.glb').write_bytes(glb)
