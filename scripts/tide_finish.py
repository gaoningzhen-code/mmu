"""Blender 5.3, Atelier.blend -P scripts/tide_finish.py -- output [render]."""
import bpy as b
import sys
from pathlib import Path
from math import pi,cos,sin,exp,tau
from mathutils import Vector as V
s=b.context.scene
s.frame_set(1)
out=Path(sys.argv[sys.argv.index('--')+1])
O=b.data.objects
root=O['01 | Breath']
arm=O['03 | Pauldrons']
steel,bronze,gold,leather=[b.data.materials[n] for n in ('01 / Midnight steel','02 / Aged brass','03 / Burnished rim','05 / Leather')]
def group(label):
    global col
    col=b.data.collections.new(label)
    s.collection.children.link(col)
def put(name,data,m,p=root):
    ob=O.new(name,data)
    col.objects.link(ob)
    ob.parent=p
    ob.location.z=-1.14 if p==root else -1.54
    data.materials.append(m)
    return ob
def raised(name,fn,mat=steel,p=root,n=52,m=14,gauge=.004):
    d=b.data.meshes.new(name)
    d.from_pydata([fn(i/n,j/m) for j in range(m+1) for i in range(n+1)],[],
                  [(q,q+1,q+n+2,q+n+1) for j in range(m) for i in range(n) for q in [j*(n+1)+i]])
    d.update()
    for f in d.polygons:f.use_smooth=True
    ob=put(name,d,mat,p)
    mod=ob.modifiers.new('Gauge','SOLIDIFY');mod.thickness=gauge;mod.offset=0
    mod=ob.modifiers.new('Chamfer','BEVEL');mod.width=gauge*.32;mod.segments=3
    return ob
def cord(name,pts,r=.0016,m=bronze,p=root):
    d=b.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=2
    sp=d.splines.new('POLY');sp.points.add(len(pts)-1)
    for v,pt in zip(sp.points,pts):v.co=(*pt,1)
    return put(name,d,m,p)
def pin(pos,r=.004,p=root,mat=gold):
    d=O['Heart of the Sea'].data.copy();d.materials.clear()
    ob=put('Pin',d,mat,p);ob.scale=(r,r*.75,r);ob.location+=V(pos)
def ridge(name,fn,r=.0016,m=bronze,p=root):
    cord(name,[fn(i/80) for i in range(81)],r,m,p)
def distressed(mat,rough):
    nt=mat.node_tree
    bs=nt.nodes['Principled BSDF']
    def node(kind,x,y):
        a=nt.nodes.new('ShaderNode'+kind);a.location=(x,y)
        return a
    def link(a,i,z,j):nt.links.new(a.outputs[i],z.inputs[j])
    co=node('TexCoord',-1560,-750)
    noise=node('TexNoise',-1340,-750)
    noise.inputs['Scale'].default_value=29
    noise.inputs['Detail'].default_value=7
    noise.inputs['Roughness'].default_value=.67
    link(co,'Object',noise,'Vector')
    mr=node('MapRange',-1070,-770)
    for i,v in enumerate([.33,.68,rough-.105,rough+.125]):mr.inputs[i+1].default_value=v
    link(noise,0,mr,0);link(mr,0,bs,'Roughness')
    # Fine directional abrasion, intermittent across the brushed finish.
    vec=node('VectorMath',-1340,-1160);vec.operation='MULTIPLY'
    vec.inputs[1].default_value=(2,1,32)
    link(co,'Object',vec,0)
    tex=node('TexNoise',-1070,-1160);tex.inputs['Scale'].default_value=63
    link(vec,0,tex,'Vector')
    ramp=node('ValToRGB',-840,-1120)
    ramp.color_ramp.elements[0].position=.63;ramp.color_ramp.elements[1].position=.76
    link(tex,0,ramp,0)
    bump=node('Bump',-490,-920)
    bump.inputs['Distance'].default_value=.00016;bump.inputs['Strength'].default_value=.32
    bump.invert=True
    prior=bs.inputs['Normal'].links[0].from_socket
    nt.links.new(prior,bump.inputs['Normal'])
    link(ramp,0,bump,'Height');link(bump,0,bs,'Normal')
distressed(steel,.355);distressed(leather,.58);distressed(bronze,.32)
for ob in list(s.objects):
    if ob.name.startswith(('Back ridge','Waist lip','Girdle','Stitch')):
        ob.hide_render=True;ob.hide_viewport=True
group('Tide | Vertebral shell')
# Staggered overlap and central keel. Collar and bottom follow the chest taper.
for k in range(5):
    for side in [-1,1]:
        def lamella(u,v,h=0):
            a=1.35*u
            z=1.536-.071*k-.11*v+(.092-.011*k)*sin(1.37*a)-.022*sin(2*a+v*.34)
            rx=.25-.008*k+.013*v
            ry=.169-.003*k+.022*v+.009*sin(pi*v)+.009*exp(-u*15)
            return V((side*(.004+rx*sin(a)),(ry+h)*cos(a),z))
        raised('Tidal arc %d'%k,lamella)
        for v,r,ma in [(1,.0024,gold),(.919,.00082,bronze)]:
            ridge('Lip',lambda u:lamella(u,v,.002),r,ma)
        for u in [.065,.61]:
            pin(lamella(u,.831,.003),.0031)
        if k in [0,4]:
            ridge('Tide etching',lambda t:lamella(.09+t*.47,.808+.06*sin(6*pi*t),.0035),.00095,gold)
    def spine(u,v):
        w=.028*(1-.92*v**2)
        return V(((2*u-1)*w,.203-.003*k+.014*sin(pi*u)+.008*v,1.492-.071*k-.102*v))
    raised('Keystone',spine,steel,n=14)
    for edge in (0,1):ridge('Keel',lambda t:spine(edge,t),.002,bronze)
    pin(spine(.5,.37),.0038)
# Raised ornamental bezel spans the clasp-to-body gap.
for i in range(16):
    a=i*pi/8
    def petal(u,v):
        t=a+(u-.5)*.36*sin(pi*v)
        r=.042+.026*v*(1 if i%2==0 else .61)
        return (r*cos(t),.269-.038*v+.005*sin(pi*u),1.49+r*1.18*sin(t))
    raised('Chased ray',petal,bronze,n=7,m=8,gauge=.0016)
    ridge('Flute',lambda t:petal(.5,t),.00085,gold)
group('Tide | Harness')
def strap(u,v,h=0):
    x=-.244+.119*u+.055*v
    y=.201+.021*u+.006*sin(pi*v)+h-.109*(max(0,.25-u)/.25)**2-.043*(max(0,u-.8)/.2)**2
    return V((x,y,1.608-.122*u+.054*v))
raised('Baldric',strap,leather,n=30,gauge=.007)
for v in [.115,.885]:
    for i in range(19):
        cord('Saddle stitch',[strap((i+q)/19,v,.0042) for q in (.08,.73)],.00077,gold)
cord('Square clasp',[strap(u,v,.009) for u,v in ((.305,0),(.305,.5),(.305,1),(.611,1),(.611,.5),(.611,0),(.305,0))],.0046,gold)
cord('Tongue',[strap(.305,.5,.012),strap(.658,.5,.012)],.0026,gold)
for u in [.16,.81]:pin(strap(u,.5,.005))
def girdle(u,v,h=0):
    a=u*tau
    return V(((.234+h)*cos(a),(.209+h)*sin(a),1.048+.069*v+.018*cos(a)))
raised('Oiled leather',girdle,leather,n=144,gauge=.006)
for v in [.10,.9]:
    for i in range(55):
        cord('Double stitch',[girdle(.033+(i+t)/130,v,.004) for t in (.1,.72)],.00092,bronze)
for i in range(6):
    t=.043+i*.078
    raised('Belt bridge',lambda u,v:girdle(t+.023*u,v,.008),leather,n=12,m=7)
    for v in [.19,.81]:pin(girdle(t+.011,v,.013),.0038)
for x in [-.065,.065]:
    cord('Buckle',[(x,.222,1.041),(x,.222,1.118),(-x,.222,1.118)],.005,bronze)
cord('Buckle base',[(-.065,.222,1.041),(.065,.222,1.041)],.005,bronze)
cord('Buckle pin',[(0,.222,1.04),(0,.226,1.122)],.0037,gold)
# Echo the scallop on the opposing vambrace.
group('Tide | Vambrace')
for k in range(3):
    def shield(u,v):
        a=(u-.5)*2.54
        z=1.218-k*.081-.118*v+.036*abs(2*u-1)**1.5
        r=.073+.018*v+.004*sin(pi*u)
        return V((-.326-.18*(1.218-z)+r*sin(a),.008-.32*(1.218-z)+r*cos(a),z))
    raised('Vambrace plate',shield,steel,arm)
    ridge('Wrist binding',lambda t:shield(t,1),.002,gold,arm)
    for u in [.21,.79]:pin(shield(u,.8),.003,arm)
# Flexible dark underlayer remains behind the last metal lame.
raised('Underbelt',lambda u,v:(.194*cos(tau*u),.163*sin(tau*u),1.064+.111*v),leather,n=120)
for k in range(3):
    def band(t,v):
        a=t*pi
        r=.127+.011*k-.002*v
        return V((-.244-.018*k+r*cos(a),r*1.115*sin(a)+.003,1.565-.044*k+.014*cos(a)+.018*v))
    ridge('Pauldron etch',lambda t:band(t,.59+.22*sin(t*pi*14)),.0011,bronze,arm)
    for j in range(5):pin(band((j+.5)/5,.50),.0033,arm)
for j in range(3):
    def spline(t):
        a=t*pi
        return V(((.126+j*.007)*cos(a),(.121+j*.003)*sin(a),1.652-j*.013+.003*sin(a*10)))
    ridge('Torq',spline,.0016,gold)
# Weft-scale dye variations, anchored in the cape's own UVs.
fabric=O['Cape blockout'].data.materials[0]
nt=fabric.node_tree
mix=next(n for n in nt.nodes if n.type=='MIX_RGB')
coords=next(n for n in nt.nodes if n.type=='TEX_COORD')
grain=nt.nodes.new('ShaderNodeTexNoise');grain.location=(-960,620)
grain.inputs['Scale'].default_value=112
grain.inputs['Detail'].default_value=5
nt.links.new(coords.outputs['UV'],grain.inputs[0])
dye=nt.nodes.new('ShaderNodeValToRGB');dye.location=(-660,650)
dye.color_ramp.elements[0].position=.31;dye.color_ramp.elements[0].color=(.003,.014,.023,1)
dye.color_ramp.elements[1].position=.68;dye.color_ramp.elements[1].color=(.009,.047,.063,1)
nt.links.new(grain.outputs[0],dye.inputs[0])
nt.links.new(dye.outputs[0],mix.inputs[1])
mix.inputs[2].default_value=(.395,.234,.091,1)
# Soft rim helps separate hair, bronze and elbow from the backdrop.
ld=b.data.lights.new('Cool rim','AREA');ld.energy=26;ld.color=(.50,.68,1);ld.shape='RECTANGLE';ld.size=.22;ld.size_y=1.3
light=O.new('Cool rim',ld);col.objects.link(light);light.location=(-.92,-.72,1.82)
light.rotation_euler=(V((0,0,1.42))-light.location).to_track_quat('-Z','Y').to_euler()
s.cycles.samples=5
if 'render' in sys.argv:
    s.render.filepath=str(out/'frames'/'idle-')
    b.ops.wm.save_as_mainfile(filepath=str(out/'Tide.blend'))
    b.ops.render.render(animation=True)
else:
    s.frame_set(43)
    s.render.filepath=str(out/'preview.png')
    b.ops.render.render(write_still=True)
