"""Painted cottage. Executed by house.py --painted after building the timbers."""
import numpy as np
import json, struct, subprocess
from pathlib import Path

# Covered woodshed on the east wall, overlapping copper-green courses.
for y in (-.42,.3):
    board((.48,y,.74),(.735,y,.49),.048,.066,oak,caps=(True,True))
    board((.691,y,0),(.691,y,.54),.065,.065,cedar,caps=(True,True))
    board((.69,y,.3),(.54,y,.61),.036,.038,oak)
for i in range(4):
    x=.512+.072*i
    for j in range(6):
        parts.append(col(box(.124,.153,.036,(x,-.458+.155*j,.757-i*.066),
                             rot=(0,.74,0),bevel=0),hexc(random.choice([0x46958b,0x5aaf9b,0x529d95]))))
board((.747,-.54,.506),(.747,.393,.506),.044,.056,cedar,caps=(True,True))
for i in range(3):
    for j in range(3-i):
        x=.543+j*.086+i*.043
        z=.159+i*.077
        y=-.46-random.random()*.024
        for r,d,c in ((.043,.31,0x81472a),(.033,.004,0xffbb6d),(.014,.008,0xc97e42)):
            parts.append(col(cyl(r,d,(x,y+d/2-(.01 if d<.1 else 0),z),(math.pi/2,0,0),v=9),hexc(c)))

# Bowed porch hood with narrow standing seams and a turned bronze lip.
for i in range(12):
    a,b=i/12,(i+1)/12
    def hood(t,y):
        return DX+.279*(2*t-1),y,.735+.115*math.sin(t*math.pi)+.17*(y+.75)
    p,q=hood(a,-.805),hood(b,-.805)
    piece("hood",[p,q,hood(b,-.47),hood(a,-.47)],[(0,1,2,3)],hexc([0x388578,0x479c8e][i%2]))
    board(p,q,.032,.035,0xe39a50)
    board(p,hood(a,-.48),.013,.014,0x8cc6a7)
board((-.388,-.703,.56),(-.388,-.703,.83),.016,.016,oak)
for x in (-.439,.079):
    board((x,-.45,.57),(x,-.73,.746),.028,.034,cedar)
for x in (.06,.435):
    board((x,-.435,.656),(.25,-.435,.818),.037,.044,oak)
board((.028,-.434,.665),(.48,-.434,.665),.041,.041,cedar)

# Wild roses winding around the corner post.
last=None
for i in range(15):
    x=-.505+.041*math.sin(i*.62)
    z=.155+i*.049
    p=(x,-.48,z)
    if last: board(last,p,.014,.014,0x587039)
    last=p
    for s in (-1,1):
        leaf=ball(.041,(x+s*.031,-.491,z+.009),1)
        leaf.scale=(1.2,.44,.62)
        leaf.rotation_euler.y=-s*.56
        parts.append(col(leaf,hexc(random.choice((0x699d34,0x368355,0x9fc940)))))
    if i%3==1:
        for j in range(5):
            a=j*math.tau/5
            parts.append(col(ball(.023,(x+.026*math.cos(a),-.52,z+.026*math.sin(a)),1),hexc([0xff5681,0xffb8ab][i%2])))
        parts.append(col(ball(.015,(x,-.542,z),1),hexc(0xffcb53)))

# Gable braces, brass rosettes and cedar trim at the woodshed.
for s in (-1,1):
    board((s*.515,.38,.65),(s*.515,.19,.824),.04,.05,oak)
    board((s*.515,-.38,.65),(s*.515,-.19,.824),.04,.05,oak)
    board((s*.513,.19,.14),(s*.513,.396,.37),.036,.044,cedar)
    board((s*.513,-.19,.14),(s*.513,-.396,.37),.036,.044,cedar)
    for i in range(4):
        x=DX+s*(.064+i*.043)
        parts.append(col(ball(.011,(x,-.727,1.244-i*.044),1),hexc(0xffcf71)))
board((.48,-.541,.765),(.775,-.541,.49),.042,.055,0xaf6038,caps=(True,True))
board((.694,-.515,.32),(.694,-.515,.548),.049,.052,oak,caps=(True,True))
board((.464,-.495,.334),(.464,-.495,.77),.042,.05,oak)
for i in range(4):
    board((.532+i*.067,-.537,.786-i*.062),(.532+i*.067,.39,.786-i*.062),.013,.014,0x90c3a6)
# Faceted stones under the shed and broad copper flashing below the flue.
for i in range(5):
    parts.append(col(box(.208,.156,.118,(.61,-.29+i*.157,.053),bevel=.015,seg=1),
                     hexc(random.choice([0x9e9092,0xbcaba0,0xa39890]))))
parts.append(col(box(.25,.31,.05,(CX,CY,1.217),rot=(.80,0,0),bevel=.009,seg=1),hexc(0x854352)))

board((.50,-.468,.097),(.746,-.468,.097),.119,.044,oak,caps=(True,True))
for x in (.539,.701):
    parts.append(col(box(.132,.128,.088,(x,-.442,.035),bevel=.012,seg=1),hexc(0xb8a694)))
house=ground_bake(parts,.39)
mesh=house.data
for v in mesh.vertices: v.co.x*=1.15
mesh.update()
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.002,margin_method='FRACTION',rotate_method='AXIS_ALIGNED')
bpy.ops.object.mode_set(mode='OBJECT')
mesh.calc_loop_triangles()
N=1024
vertices={}
indices=[[]]
result=np.zeros((N,N,3))
weight=np.full((N,N),-1e8)
colors=mesh.color_attributes['Col'].data
def game(v): return v.x,v.z,-v.y
# Rasterize the baked point AO and paint in object space so grain continues over UV seams.
for tri in mesh.loop_triangles:
    coords=[]; tint=[]; tex=[]
    for k in tri.loops:
        i=mesh.loops[k].vertex_index
        pos=game(mesh.vertices[i].co)
        normal=tuple(round(v,3) for v in game(mesh.corner_normals[k].vector))
        uv=tuple(round(v,5) for v in mesh.uv_layers.active.data[k].uv)
        key=pos+normal+uv
        indices[0].append(vertices.setdefault(key,len(vertices)))
        coords.append(pos); tint.append(colors[i].color[:3]); tex.append(uv)
    t=np.array(tex)*N-.5
    x,y=np.maximum(0,np.floor(t.min(0)-1)).astype(int)
    u,v=np.minimum(N,np.ceil(t.max(0)+2)).astype(int)
    A=np.column_stack((t,np.ones(3)))
    if abs(np.linalg.det(A))<1e-8: continue
    yy,xx=np.mgrid[y:v,x:u]
    b=np.stack([xx,yy,np.ones_like(xx)],-1)@np.linalg.inv(A)
    score=b.min(2)
    sel=score>weight[y:v,x:u]
    weight[y:v,x:u][sel]=score[sel]
    w=np.maximum(b[sel],0)
    w/=w.sum(1,keepdims=True)
    X,Y,Z=(w@coords).T
    C=w@tint
    r,g,blue=np.mean(tint,axis=0)
    if r>g*1.18 and g>blue*1.25:
        axis=np.argmax(np.ptp(coords,axis=0))
        across=(X+Z if axis==1 else Y)
        grain=across*385+np.sin(Y*23+X*6)*1.9+np.sin(Z*55+X*45)
        shade=.97+.13*np.sin(grain)+.065*np.sin(grain*2.2)
    else:
        shade=.99+.035*np.sin(X*53+Y*36)*np.cos(Z*70-Y*27)+.023*np.cos(X*165+Z*132)
    result[y:v,x:u][sel]=C*shade[:,None]
for _ in range(5):
    for axis in (0,1):
        for step in (-1,1):
            mask=(weight<-1e7)&(np.roll(weight,step,axis)>-1e7)
            result[mask]=np.roll(result,step,axis)[mask]; weight[mask]=0
verts,norm,uv=np.split(np.array(list(vertices)),[3,6],axis=1)
print('triangles',len(indices[0])//3,'vertices',len(verts))
assert len(indices[0])<=60000 and len(verts)<65536
pixels=np.round(np.clip(result,0,1)**(1/2.2)*255).astype('u1').tobytes()

# Compact glTF with quantized vertices and a single textured material.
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
    if len(data)+len(image)<417000: break
view=blob(image)
data.extend(bytes(-len(data)%4))
ext=['KHR_mesh_quantization','EXT_texture_webp']
doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(mesh=0,scale=[1/8191]*3)],
         meshes=[dict(name='mn_cabin_painted',primitives=prims)],extensionsRequired=ext,extensionsUsed=ext,
         buffers=[dict(byteLength=len(data))],accessors=accessors,bufferViews=views,
         materials=[dict(name=name,pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0)) for name in ['cottage']],
         textures=[dict(extensions=dict(EXT_texture_webp=dict(source=0)))],images=[dict(bufferView=view,mimeType='image/webp')])
j=json.dumps(doc,separators=(',',':')).encode()
j+=b' '*(-len(j)%4)
glb=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(data),len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data
print('bytes, quality',len(glb),quality)
assert len(glb)<=420000
(Path(OUT)/'mn_cabin_painted.glb').write_bytes(glb)
