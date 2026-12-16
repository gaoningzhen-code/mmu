"""Finish the back-view study. Blender 5.3: Regalia.blend -P scripts/atelier.py -- OUTPUT [render]."""
import bpy as b
import sys, math, random
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector as V
import numpy as np
s=b.context.scene
out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(parents=True,exist_ok=True)
s.frame_set(1)
O=b.data.objects
head,body,arm=(O[n] for n in ('02 | Neck','01 | Breath','03 | Pauldrons'))
pivot={head:1.675,body:1.14,arm:1.54}
steel,gold,brass,leather,skin,hair=[b.data.materials[n] for n in ('01 / Midnight steel','03 / Burnished rim','02 / Aged brass','05 / Leather','Warm umber','Short fade')]
def group(name):
    global col
    col=b.data.collections.new(name)
    s.collection.children.link(col)
def attach(name,d,mat,parent):
    ob=O.new(name,d);col.objects.link(ob);d.materials.append(mat)
    ob.parent=parent;ob.location.z=-pivot[parent]
    return ob
def surface(name,fn,n,m,mat,p,thickness=0,closed=False,sub=False):
    mesh=b.data.meshes.new(name)
    w=n if closed else n+1
    vs=[fn(i/n,j/m) for j in range(m+1) for i in range(w)]
    fs=[(j*w+i,j*w+(i+1)%w,(j+1)*w+(i+1)%w,(j+1)*w+i) for j in range(m) for i in range(n)]
    mesh.from_pydata(vs,[],fs);mesh.update()
    for f in mesh.polygons:f.use_smooth=True
    ob=attach(name,mesh,mat,p)
    if sub:
        mod=ob.modifiers.new('Continuous profile','SUBSURF');mod.levels=2;mod.render_levels=2
    if thickness:
        t=ob.modifiers.new('Gauge','SOLIDIFY');t.thickness=thickness;t.offset=0
        bevel=ob.modifiers.new('Edge break','BEVEL');bevel.width=thickness*.26;bevel.segments=2
    return ob
def line(name,pts,r,mat,p):
    d=b.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=2
    seg=d.splines.new('POLY');seg.points.add(len(pts)-1)
    for point,xyz in zip(seg.points,pts):point.co=(*xyz,1)
    return attach(name,d,mat,p)
def oval(name,xyz,scale,mat,p):
    d=O['Heart of the Sea'].data.copy();d.materials.clear()
    ob=attach(name,d,mat,p);ob.location+=V(xyz);ob.scale=scale
    return ob
def hide(ob):
    ob.hide_render=True;ob.hide_viewport=True
def grain(mat,strength,scale,height):
    nt=mat.node_tree
    bs=nt.nodes.get('Principled BSDF')
    tex=nt.nodes.new('ShaderNodeTexCoord');tex.location=(-900,-410)
    noise=nt.nodes.new('ShaderNodeTexNoise');noise.location=(-700,-410)
    noise.inputs['Scale'].default_value=scale
    bump=nt.nodes.new('ShaderNodeBump');bump.location=(-260,-360)
    bump.inputs['Strength'].default_value=strength;bump.inputs['Distance'].default_value=height
    nt.links.new(tex.outputs['Generated'],noise.inputs['Vector'])
    nt.links.new(noise.outputs[0],bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return noise
group('Atelier | nape and ears')
for ob in list(s.objects):
    if ob.name.startswith(('Ear','Hand','Neck','Skirt segment','Skirt binding')) or ob.name=='Nape':hide(ob)
grain(skin,.32,135,.00022)
skin.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.57
rings=[(1.565,.115,.095),(1.638,.09,.088),(1.693,.072,.084),(1.724,.072,.085),(1.75,.079,.097),(1.79,.088,.111),(1.835,.089,.112),(1.87,.082,.09),(1.9,.055,.07)]
def neck(u,v):
    z,x,y=rings[round(v*(len(rings)-1))]
    a=u*tau
    cord=math.exp(-((abs(cos(a))-.54)/.22)**2)*.006*math.exp(-((z-1.69)/.055)**2)
    return ((x+cord)*cos(a),(y+cord)*sin(a),z)
surface('Occiput',neck,64,len(rings)-1,skin,head,closed=True,sub=True)
def fade(u,v):
    a=tau*u
    z=1.759+.047*abs(cos(a))**3+.002*cos(8*a)
    return ((.095+.001*v)*cos(a),(.113+.005*v)*sin(a),z+v*(1.856-z))
fade_material=hair.copy()
fade_material.name='Temples | short curls'
grain(fade_material,.74,52,.001)
surface('Tapered crop',fade,72,10,fade_material,head,closed=True)
rng=random.Random(14)
for j in range(3):
    fuzz=line('Undercoat',[(0,0,1.79),(0,0,1.791)],.00072,[hair,b.data.materials['Slate curls'],b.data.materials['Grey curls']][j],head)
    for i in range([1750,950,225][j]):
        u=rng.random();v=rng.random()*.66
        pt=V(fade(u,v));n=V((cos(u*tau),sin(u*tau),0))
        tangent=V((-n.y,n.x,0))
        seg=fuzz.data.splines.new('POLY');seg.points.add(3)
        for k,vert in enumerate(seg.points):
            vert.co=(*(pt+tangent*(.001*sin(k*1.9+u*100))+.0005*k*n+V((0,0,k*.0018))),1)
            vert.radius=1-k*.2
for sign in [-1,1]:
    oval('Pinna',(.088*sign,.002,1.78),(.012,.014,.031),skin,head)
    for j in range(2):
        line('Ear fold',[(sign*(.091+(.011-j*.006)*cos(a/9)),.014+.004*sin(a/9),1.78+(.031-.011*j)*sin(a/9)) for a in range(-12,31)],.0035 if j==0 else .002,skin,head)
# Flexed glove digits and separate overlapping knuckles. Hands stay in the arm control space.
group('Atelier | gauntlets')
for sign in [-1,1]:
    oval('Palm',(.381*sign,-.078, .906),(.049,.039,.07),leather,arm)
    oval('Metacarpal guard',(.384*sign,-.05,.921),(.05,.021,.046),steel,arm)
    for i in range(4):
        x=.346+i*.023
        z=.882-[.006,.0,.004,.014][i]
        length=[.073,.084,.08,.067][i]
        def finger(u,v):
            rad=.0117*(1-.17*v)*min(1,.23+(1-v)*6)
            return (sign*(x+.008*v+rad*cos(tau*u)),-.058-.039*v**2+rad*sin(tau*u),z-length*v)
        surface('Flexed digit',finger,16,14,leather,arm,closed=True)
        oval('Knuckle',(sign*x,-.043,z+.008),(.012,.012,.016),steel,arm)
        oval('Rivet',(sign*x,-.031,z+.008),(.0038,)*3,gold,arm)
        for j in [.22,.51]:
            line('Finger band',[finger(a/24,j) for a in range(25)],.0015,brass,arm)
    ob=oval('Thumb',(.342*sign,-.102,.891),(.017,.018,.049),leather,arm)
    ob.rotation_euler.y=.37*sign
    oval('Leather cuff',(.375*sign,-.081,.952),(.056,.061,.047),leather,arm)
    line('Wrist trim',[(sign*(.375+.056*cos(a/12)),-.081+.062*sin(a/12),.942+.004*cos(a/12)) for a in range(77)],.003,brass,arm)
group('Atelier | overlapping fauld')
for k in range(4):
    for j in range(10):
        def panel(u,v):
            a=(j+u*1.04)*tau/10+v*.067
            r=.197+.006*k+.034*v+.006*(1-u)
            z=1.10-.058*k-.091*v+.024*cos(2*a)-(.035-.011*k/3)*v*(1-abs(2*u-1))
            return (r*cos(a),r*.807*sin(a),z)
        surface('Scale',panel,16,9,steel,body,.004)
        line('Binding',[panel(t/32,1) for t in range(33)],.0027,gold,body)
        line('Scale ridge',[panel(.5,t/24) for t in range(25)],.0014,brass,body)
        for t in [.12,.88]:
            oval('Belt stud',panel(t,.72),(.0034,)*3,gold,body)
def belt(u,v):
    a=tau*u
    return (.219*cos(a),.187*sin(a),1.053+.082*v+.015*cos(a))
surface('Harness',belt,100,8,leather,body,.006,True)
for v in [.08,.92]:
    line('Sewn edge',[belt(i/128,v) for i in range(129)],.002,brass,body)
for i in range(12):
    def tab(u,v):
        a=i/12+.023*u
        x,y,z=belt(a,v)
        return (x*1.04,y*1.04,z)
    surface('Keeper',tab,8,6,leather,body,.005)
    oval('Boss',tab(.5,.5),(.005,)*3,brass,body)
group('Atelier | fasteners')
for sign in [-1,1]:
    oval('Elbow joint',(.325*sign,0,1.21),(.074,.075,.076),leather,arm)
    oval('Elbow cop',(.325*sign,.039,1.21),(.072,.047,.063),steel,arm)
for sign in (-1,1):
    for j in range(3):
        x=.337+.012*j
        line('Vambrace rib',[(sign*(x+.002*sin(t*pi/20)),.04-.0028*t,1.194-.008*t) for t in range(21)],.0016,brass,arm)
for i in range(3):
    def inlay(u):
        a=.25+u*2.61
        radius=.125+.011*i
        return (-.244-.018*i+radius*cos(a),1.115*radius*sin(a),1.565-.044*i+.014*cos(a))
    for t in [.25,.5,.75]:oval('Shoulder pin',inlay(t),(.004,)*3,gold,arm)
    line('Shoulder binding',[inlay(t/80) for t in range(81)],.0021,gold,arm)
group('Atelier | indigo brocade')
cloth=O['Cape blockout'].data.materials[0]
nt=cloth.node_tree
bs=nt.nodes['Principled BSDF']
bs.inputs['Sheen Weight'].default_value=.23
bs.inputs['Sheen Roughness'].default_value=.49
tex=nt.nodes.get('Image Texture')
# Attach both thread roughness and relief to the embroidered UVs.
coord=nt.nodes.new('ShaderNodeTexCoord');coord.location=(-1180,-180)
wave=nt.nodes.new('ShaderNodeTexWave');wave.location=(-920,-180)
wave.inputs['Scale'].default_value=137
wave.inputs['Distortion'].default_value=1.5
nt.links.new(coord.outputs['UV'],wave.inputs[0])
last=None
for source,distance in [(wave,.00018),(tex,.00073)]:
    bump=nt.nodes.new('ShaderNodeBump');bump.location=(-600 if not last else -310,-190)
    bump.inputs['Strength'].default_value=.46;bump.inputs['Distance'].default_value=distance
    nt.links.new(source.outputs[0],bump.inputs['Height'])
    if last:nt.links.new(last.outputs[0],bump.inputs['Normal'])
    last=bump
nt.links.new(last.outputs[0],bs.inputs['Normal'])
bs.inputs['Roughness'].default_value=.69
# Draw the thread pattern in texture coordinates. Separate fine strands follow the curl.
mask=b.data.images['Crest embroidery']
N=mask.size[0]
pix=np.zeros((N,N,4),dtype=np.float32);pix[:,:,3]=1
def stitch(x,y,w,value):
    x,y,r=round(x*N),round((1-y)*N),max(1,round(w*N))
    if not (r<x<N-r and r<y<N-r):return
    patch=pix[y-r:y+r+1,x-r:x+r+1,:3]
    a,c=np.ogrid[-r:r+1,-r:r+1]
    patch[a*a+c*c<=r*r]=value
def bezier(coords,width,level):
    t=np.linspace(0,1,520)
    v=1-t
    xy=np.stack([v**3,3*v*v*t,3*v*t*t,t**3],axis=1)@np.array(coords)
    for (x,y),a in zip(xy,t):
        stitch(x,y,width*(.14+sin(pi*a)**.56),level)
for j in range(8):
    q=j/7
    bezier([(.92,.55+.105*q),(.49-.51*q,.59+.036*q),(.94-.25*q,.29+.076*q),(.29+.09*q,.402+.044*q)],.003,.78)
    bezier([(.29+.09*q,.402+.044*q),(.204+.098*q,.414+.027*q),(.205,.457),(.26+.026*q,.467-.014*q)],.003,.86)
for j in range(12):
    x=.19+j*.031
    y=.396+.016*sin(j*.71)
    bezier([(x+.084,y+.022),(x+.021,y-.023),(x-.015,y-.012),(x-.022,y+.026)],.006,.92)
for j in range(6):
    q=j/5
    bezier([(.08,.53+.036*q),(.24,.462+.084*q),(.26,.742-.10*q),(.94,.59+.07*q)],.003,.79)
rng=random.Random(73)
for i in range(96):
    x=rng.uniform(.13,.65)
    stitch(x,rng.gauss(.381,.022),rng.uniform(.001,.005),.88)
for i in range(4):
    for x in np.linspace(.058,.942,1100):
        stitch(x,.686+i*.009+.009*sin(10*x),.002,.81)
for j in range(12):
    for a in np.linspace(0,tau,120):
        stitch(.09+j*.073+.029*cos(a),.745+.01*sin(a),.0016,.75)
mask.pixels.foreach_set(pix.ravel());mask.update();mask.pack()
# A low-key studio sweep, without camera movement.
s.world.color=(.017,.019,.026)
s.render.resolution_x=560;s.render.resolution_y=720
s.frame_set(1)
if 'render' in sys.argv:
    s.render.filepath=str(out/'frames'/'idle-')
    b.ops.wm.save_as_mainfile(filepath=str(out/'Atelier.blend'))
    b.ops.render.render(animation=True)
else:
    s.frame_set(44)
    s.render.filepath=str(out/'preview.png')
    b.ops.render.render(write_still=True)
