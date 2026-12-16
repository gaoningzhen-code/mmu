"""Run Blender in background with Tidewarden.blend -P scripts/idle.py -- output [render]."""
import bpy as b, math, random, sys
from pathlib import Path
from math import sin,cos,pi,tau
from mathutils import Vector as V
out=Path(sys.argv[sys.argv.index('--')+1])
breeze='breeze' in sys.argv
s=b.context.scene
objects=b.data.objects
s.frame_start=1
N=96
s.frame_end=N
s.render.fps=24
s.render.resolution_x=512
s.render.resolution_y=640
s.render.use_persistent_data=True
s.cycles.samples=4
s.cycles.use_adaptive_sampling=False
s.cycles.max_bounces=2
s.cycles.seed=4
s.cycles.use_animated_seed=False
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGB'
rng=random.Random(13)
col=b.data.collections.new('Tidewarden | Idle')
s.collection.children.link(col)
def new(name,data=None):
    o=objects.new(name,data)
    col.objects.link(o)
    return o
def ctrl(name,xyz,parent=None):
    o=new(name)
    o.empty_display_size=.035
    o.location=xyz
    if parent:
        o.parent=parent
        o.location-=parent.location
    return o
def attach(o,parent,pos):
    o.parent=parent
    o.location-=V(pos)
def mat(name,c,r=.46,m=0):
    a=b.data.materials.new(name);a.use_nodes=True;a.diffuse_color=(*c,1)
    p=a.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Roughness'].default_value=r
    p.inputs['Metallic'].default_value=m
    return a
skin=mat('Warm umber',(.117,.049,.029),.54)
black=mat('Short fade',(.016,.012,.011),.68)
silver=mat('Grey curls',(.19,.175,.158))
pepper=mat('Slate curls',(.055,.048,.044))
thread=mat('Silk embroidery',(.49,.278,.099),.4,.56)
teal=mat('Deep ocean',(.008,.055,.068),.64)
brass=b.data.materials['03 / Burnished rim']
ch=(0,0,1.14);hp=(0,0,1.675)
root=ctrl('01 | Breath',ch)
head=ctrl('02 | Neck',hp,root)
arm=ctrl('03 | Pauldrons',(0,0,1.54),root)
for o in list(s.objects):
    if o.parent or o in [root,head,arm]:continue
    if o.name=='Head volume':
        o.data.materials[0]=skin
        o.hide_render=True;o.hide_viewport=True
        attach(o,head,hp)
    elif o.name.startswith(('Pivot ','Upper arm','Forearm','Hand','Padded sleeve','Mantle')):
        attach(o,arm,(0,0,1.54))
        if o.name.startswith(('Upper arm','Forearm','Hand')):o.data.materials[0]=b.data.materials['05 / Leather']
    elif o.name.startswith(('Torso','Gorget','Open gorget','High neck','Collar','Cuirass','Princess','Rolled','Abdominal','Waist lip')):
        attach(o,root,ch)
def ball(name,pos,size,m,parent=head,pivot=hp):
    b.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,location=pos)
    o=b.context.object;o.name=name;o.scale=size;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    attach(o,parent,pivot)
    return o
def path(name,m,r,parent=head,pivot=hp):
    d=b.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=1
    d.materials.append(m)
    o=new(name,d);attach(o,parent,pivot)
    return d
def strand(d,pts,taper=False):
    sp=d.splines.new('POLY');sp.points.add(len(pts)-1)
    for i,(p,a) in enumerate(zip(sp.points,pts)):
        p.co=(*a,1)
        if taper:p.radius=1-.78*(i/(len(pts)-1))**3
for body in s.objects:
    if body.name.startswith(("Thigh","Calf","Boot","Knee")):body.data.materials[0]=b.data.materials["05 / Leather"]
    if body.name.startswith("Torso"):body.data.materials[0]=teal
ball('Nape',(0,.0,1.767),(.089,.11,.103),skin)
ball('Neck',(0,0,1.69),(.075,.089,.119),skin)
ball('Cropped hair',(0,.004,1.838),(.094,.114,.083),black)
for sign in [-1,1]:
    ball('Ear',(.087*sign,.004,1.782),(.014,.019,.033),skin)
    strand(path('Hoop',brass,.0019),[(sign*(.094+.009*cos(i*pi/18)),.009+.003*cos(i*pi/18),1.752+.011*sin(i*pi/18)) for i in range(37)])
# Rooted curly locks; two alternating groups sway slightly above the scalp.
locks=[]
for j in range(2):
    p=(0,0,1.832)
    lock=ctrl('04 | Locks '+str(j),p,head)
    lock.location=V(p)-V(hp)
    locks.append(lock)
    curls=[path('Curl',m,r,lock,p) for m,r in [(black,.0033),(pepper,.0021),(silver,.0012)]]
    for i in range(410):
        a=i*2.39996+j*pi
        t=-.29+1.29*(i+.5)/410
        n=V((cos(a)*math.sqrt(1-t*t),sin(a)*math.sqrt(1-t*t),t))
        u=V((-sin(a),cos(a),0));v=n.cross(u)
        start=V((.091*n.x,.004+.112*n.y,1.834+.091*t))
        length=(.013+.017*t)*rng.uniform(.72,1.15)
        for k,d in enumerate(curls):
            if k==2 and rng.random()>.52:continue
            phase=rng.uniform(0,tau)
            pts=[]
            for l in range(20):
                w=l/19;theta=w*7.8+phase
                pts.append(start+n*(length*w)+(.004+.004*t)*(u*cos(theta)+v*sin(theta))+V((w*.009,0,-.005*w*w)))
            strand(d,pts,True)
# Back panel fanning from a turquoise clasp
for sign in [-1,1]:
    for i in range(3):
        pts=[]
        for j in range(64):
            f=j/63;v=.88-i*.23+f*.15
            a=pi/2+sign*f*1.24
            pts.append((.233*cos(a)*(.78+.22*v+.093*sin(pi*v)),.155*sin(a)*(.87+.09*v+.14*sin(pi*v))+.003,1.247+.332*v-.055*abs(sin(a))**4*(1-v)+.017*cos(2*a)*v))
        strand(path('Back ridge',brass,.0023,root,ch),pts)
ball('Clasp',(0,.163,1.508),(.037,.012,.047),brass,root,ch)
ball('Inlay',(0,.174,1.508),(.026,.009,.035),b.data.materials['04 / Turquoise'],root,ch)
cape=objects['Cape blockout']
attach(cape,root,ch)
cape.data.materials[0]=teal
cape.data.materials.append(thread)
for face in cape.data.polygons:
    if face.index%80 in (2,77) or face.index//80 in (31,33):face.material_index=1
for i,v in enumerate(cape.data.vertices):
    u=i%81/80;h=(i//81)/36
    v.co=(.21+(u-.5)*(.126+.40*h)+h*.17,.045+.19*h+.015*sin(25*u+2*h)+.132*min(1,h*10)+.053*sin(pi*h),1.589-1.30*h+.029*sin(11*u)*h)
cape.shape_key_add(name='Pinned folds')
waves=[]
for freq in [1,2,3]:
    for phase in [0,pi/2]:
        key=cape.shape_key_add(name='Breeze %d'%freq,from_mix=False)
        key.slider_min=-1
        for i,v in enumerate(key.data):
            u=i%81/80;h=(i//81)/36
            a=phase-h*(4+freq*2)+u*freq
            v.co+=V((sin(a),.68*cos(a),.15*sin(a+.4)))*h**1.21*[0,.073,.031,.012][freq]
        waves.append((key,freq,phase))
def pose(o,rot,offset):
    o.rotation_euler=rot
    o.location=rest[o]+V(offset)
    for channel in ['location','rotation_euler']:o.keyframe_insert(data_path=channel,group=o.name)
rest={o:o.location.copy() for o in [root,head,arm,*locks]}
for f in range(N+1):
    s.frame_set(f+1)
    a=tau*f/N
    def breath(t):return -cos(t-.18*cos(t)+.18)
    q=breath(a);lag=breath(a-.21)
    pose(root,(.016*q,.008*sin(a),.009*sin(a-.6)),(.002*sin(a),-.0015*q,.0055*q))
    pose(arm,(-.007*lag,.006*lag,.008*sin(a-.4)),(0,.002*lag,.004*lag))
    pose(head,(-.022*breath(a-.27),-.012*sin(a-.26),.044*sin(a-.49)),(0,0,-.0015*q))
    for j,l in enumerate(locks):
        pose(l,(.009*sin(a*2-j*.36),.016*sin(a-.4*j)+.007*sin(3*a),.008*cos(a-.3)),(0,0,0))
    for k,freq,phase in waves:
        k.value=cos(freq*a-phase)*(1 if breeze else .27)
        k.keyframe_insert('value')
s.camera=objects['02 | Proportions']
s.camera.location=(-.30,2.85,1.96)
s.camera.rotation_euler=(V((.044,.06,1.422))-s.camera.location).to_track_quat('-Z','Y').to_euler()
s.camera.data.ortho_scale=1.22
if not breeze:
    s.camera.rotation_euler=(V((.01,.06,1.53))-s.camera.location).to_track_quat('-Z','Y').to_euler()
    s.camera.data.ortho_scale=1.065
    s.render.resolution_x=560
    s.render.resolution_y=560
for o in s.objects:
    if o.type=='LIGHT':
        o.location.y*=-1
        o.rotation_euler=(V((0,0,1.5))-o.location).to_track_quat('-Z','Y').to_euler()
s.frame_set(1)
s.render.filepath=str(out/'frames'/ 'idle-')
if 'render' in sys.argv:
    b.ops.wm.save_as_mainfile(filepath=str(out/'Tidewarden-Idle.blend'))
    b.ops.render.render(animation=True)
else:
    s.render.filepath=str(out/'test.png')
    b.ops.render.render(write_still=True)
