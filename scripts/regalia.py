"""Blender 5.3: open Quiet/Tidewarden-Idle.blend, -P scripts/regalia.py -- OUT [render]."""
import bpy as b, math, sys, numpy as np
from mathutils import Vector as V
from math import pi, sin, cos, tau
from pathlib import Path
s=b.context.scene
out=Path(sys.argv[sys.argv.index('--')+1])
o=b.data.objects
s.frame_set(1)
body=o['01 | Breath']
arm=o['03 | Pauldrons']
steel,brass,gold,gem=[b.data.materials[x] for x in ('01 / Midnight steel','02 / Aged brass','03 / Burnished rim','04 / Turquoise')]
for c in b.data.collections:
    if c.name.startswith('L.'):
        c.hide_render=True;c.hide_viewport=True
def group(name):
    global col
    col=b.data.collections.new(name);s.collection.children.link(col)
def add(name,data,mat,p=arm):
    ob=b.data.objects.new(name,data);col.objects.link(ob);data.materials.append(mat)
    ob.parent=p
    ob.location.z=-1.54 if p==arm else -1.14
    return ob
def sheet(name,f,n=56,m=22):
    d=b.data.meshes.new(name)
    pts=[f(i/n,j/m) for j in range(m+1) for i in range(n+1)]
    d.from_pydata(pts,[],[(k,k+1,k+n+2,k+n+1) for j in range(m) for i in range(n) for k in [j*(n+1)+i]])
    d.update()
    for poly in d.polygons:poly.use_smooth=True
    ob=add(name,d,steel)
    solid=ob.modifiers.new('Thickness','SOLIDIFY');solid.offset=0;solid.thickness=.003
    bev=ob.modifiers.new('Edge','BEVEL');bev.width=.0008;bev.segments=2
    return ob
def wire(name,points,r=.002,mat=gold,p=arm):
    d=b.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=2
    seg=d.splines.new('POLY');seg.points.add(len(points)-1)
    for a,v in zip(seg.points,points):a.co=(*v,1)
    return add(name,d,mat,p)
original_stone=next(v for v in o if v.name.startswith('Inlay') and v.parent==body)
def stud(name,pos,size,mat=gold,p=arm):
    ob=add(name,original_stone.data.copy(),mat,p)
    ob.data.materials[0]=mat;ob.location+=V(pos);ob.scale=size
    return ob
# Five hand-profiled scallop blades, curling from a shared rear clasp.
for k in range(5):
    group('Tide / vane %d'%(k+1))
    def vane(u,v):
        a=1.27-.371*k-.396*v+.22*sin(pi*u)-.07*u
        length=[.313,.377,.418,.436,.393][k]
        r=.025+u*(length-.025-.028*v+.036*sin(pi*v))
        x=.014+r*cos(a)
        z=1.488+r*sin(a)*.92-.048*u**3
        y=.215+.059*sin(pi*u)-.189*u**5+.021*(1-v)+.016*sin(pi*v)+.008*k
        return V((x,y,z))
    sheet('Spiral blade %d'%k,vane)
    for edge in (0,1):
        wire('Raised rim',[vane(i/96,edge) for i in range(97)],.0027)
    wire('Crest',[vane(1,i/48) for i in range(49)],.0025)
    for v in (.13,.8):
        wire('Inset',[vane(i/96,v)+V((0,.0018,0)) for i in range(15,97)],.00082,brass)
    for j in range(4):
        pts=[]
        for i in range(90):
            t=i/89
            pts.append(vane(.39+j*.15+.054*t*cos(7.8*t),.48+.23*t*sin(7.8*t))+V((0,.0019,0)))
        wire('Scroll',pts,.0009,brass)
    for u in (.33,.88):stud('Rivet',vane(u,.52),(.0036,)*3)
o['Padded sleeve'].hide_render=True
o['Padded sleeve'].hide_viewport=True
group('Tide / compass')
for name,y in [('Clasp',.259)]:
    ob=o[name];ob.location.y=y;ob.location.z=1.49-1.14
    ob.scale*=1.12
original_stone.hide_render=True
original_stone.hide_viewport=True
b.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32)
heart=b.context.object
heart.name='Heart of the Sea'
heart.parent=body;heart.location=(0,.276,.35);heart.scale=(.029,.022,.037)
heart.data.materials.append(gem)
for f in heart.data.polygons:f.use_smooth=True
wire('Stone rim',[(.03*cos(i*pi/48),.276,1.49+.038*sin(i*pi/48)) for i in range(97)],.003,gold,body)
for radius,y,r in [(1,.261,.004),(.8,.273,.002),(.69,.276,.0025)]:
    wire('Cabochon seat',[(.047*radius*cos(a*pi/64),y,1.49+.056*radius*sin(a*pi/64)) for a in range(129)],r,gold,body)
for i in range(16):
    a=tau*i/16
    stud('Setting',(.042*cos(a),.268,1.49+.05*sin(a)),(.003,)*3,brass,body)
# Layered lames between the right shoulder and elbow.
for k in range(6):
    def sleeve(u,v):
        a=tau*u
        r=.089+.005*v-.0015*k
        return (-.25-.012*k-.013*v+r*cos(a),.006+r*sin(a),1.48-.041*k-.057*v-.014*cos(a))
    sheet('Sleeve scale',sleeve,48,6)
    wire('Sleeve trim',[sleeve(j/72,1) for j in range(73)],.0012,brass)
for sign in (-1,1):
    for i in range(4):
        def bracer(u,v):
            a=tau*u
            h=i*.059+.078*v
            r=.061+.012*v+.009*sin(pi*h/.28)
            return (sign*(.375-h*.175)+r*cos(a),-.084+.35*h+r*sin(a),.94+h+.023*cos(a))
        sheet('Gauntlet',bracer,60,8)
        wire('Cuff',[bracer(j/90,1) for j in range(91)],.002)
# Generate the thread pattern in cloth UV space, so it moves with every fold.
cape=o['Cape blockout']
uv=cape.data.uv_layers.new(name='Weave')
for l in cape.data.loops:
    i=l.vertex_index;uv.data[l.index].uv=(i%81/80,1-i//81/36)
N=1024
pixels=np.zeros((N,N,4),dtype=np.float32);pixels[:,:,3]=1
def dab(x,y,w):
    x,y,r=int(x*N),int((1-y)*N),max(1,int(w*N))
    if min(x,y,N-1-x,N-1-y)<r:return
    dy,dx=np.ogrid[-r:r+1,-r:r+1]
    patch=pixels[y-r:y+r+1,x-r:x+r+1,:3]
    patch[dx*dx+dy*dy<=r*r]=1
def crest(coords,w):
    for t in np.linspace(0,1,620):
        v=1-t
        x,y=np.array([v**3,3*v*v*t,3*v*t*t,t**3])@np.array(coords)
        dab(x,y,w*(.19+.81*sin(pi*t)**.45))
for j in range(9):
    q=j/8
    crest([(.06,.648-.06*q),(.58,.69-.104*q),(.20-.19*q,.318),(.77-.18*q,.436-.052*q)],.004)
    crest([(.77-.18*q,.436-.052*q),(.86-.12*q,.456-.071*q),(.83-.03*q,.481-.082*q),(.82-.021*q,.483-.068*q)],.0042)
for j in range(6):
    t=j*.045
    crest([(.38+t,.422-.015*sin(j*.65)),(.46+t,.365),(.56+t,.38+.004*j),(.57+t,.41+.006*j)],.008)
    crest([(.24+t,.65),(.57+t,.69),(.61+t,.53),(.88,.56+.014*j)],.003)
for j in range(3):
    for t in np.linspace(.08,.92,800):
        dab(t,.676+.011*j+.014*sin(10*t+j*.4),.0025)
for j in range(36):
    dab(.44+.42*abs(sin(j*4)),.354+.066*abs(cos(j*6.4)),.003+j%4*.0014)
im=b.data.images.new('Crest embroidery',N,N,alpha=True)
im.pixels.foreach_set(pixels.ravel());im.pack()
mat=cape.data.materials[0];nt=mat.node_tree
tex=nt.nodes.new('ShaderNodeTexImage');tex.image=im;tex.location=(-620,210)
mix=nt.nodes.new('ShaderNodeMixRGB');mix.location=(-310,200)
mix.inputs[1].default_value=(.005,.029,.043,1);mix.inputs[2].default_value=(.55,.335,.135,1)
nt.links.new(tex.outputs[0],mix.inputs[0])
nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
# Keep the mantle pinned to the collar and clear of the shell tips.
keys=list(cape.data.shape_keys.key_blocks)
for index,key in enumerate(keys):
    for i,pt in enumerate(key.data):
        h=(i//81)/36;u=i%81/80
        # Older studies captured the active mix when adding each new key.
        if index:
            freq=(index+1)//2
            phase=0 if index%2 else pi/2
            a=phase-h*(4+freq*2)+u*freq
            delta=V((sin(a),.68*cos(a),.15*sin(a+.4)))*h**1.21*[0,.073,.031,.012][freq]
            pt.co=keys[0].data[i].co+delta
            continue
        pt.co.x-=.034+.085*h
        pt.co.y-=.065*max(0,1-h/.29)
        pt.co.y+=.012*sin(37*u+h*3)*h
o['Torso'].data.materials[0]=b.data.materials['05 / Leather']
# Articulated waist protection over fitting body
group('Tide / Fauld')
for k in range(5):
    def fauld(u,v):
        a=tau*u
        r=.184+.011*k+.022*v
        return (r*cos(a),r*.781*sin(a),1.103-.069*k-.108*v+.052*cos(a)**2)
    plate=sheet('Skirt segment',fauld,96,12)
    plate.parent=body;plate.location.z=-1.14
    wire('Skirt binding',[fauld(j/128,1) for j in range(129)],.002,brass,body)
s.camera.location=(-.24,3.05,1.75)
s.camera.rotation_euler=(V((.045,.08,1.34))-s.camera.location).to_track_quat('-Z','Y').to_euler()
s.camera.data.ortho_scale=1.41
s.render.resolution_x=560;s.render.resolution_y=720
s.render.resolution_percentage=100
s.cycles.samples=5
if 'render' in sys.argv:
    s.render.filepath=str(out/'frames'/'regalia-')
    b.ops.wm.save_as_mainfile(filepath=str(out/'Regalia.blend'))
    b.ops.render.render(animation=True)
else:
    s.frame_set(44)
    s.render.filepath=str(out/'preview.png')
    b.ops.render.render(write_still=True)
