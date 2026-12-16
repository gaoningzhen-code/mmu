"""Blender 5.3. Run with --background --factory-startup -P scripts/tidewarden.py -- output_dir [draft]."""
import bpy as b, bmesh, sys, math, json
from math import pi, sin, cos, sqrt
from mathutils import Vector as V
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:]
out=Path(args[0])
out.mkdir(exist_ok=True,parents=True)
draft='draft' in args
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=5 if draft else 24
s.cycles.use_denoising=True
s.cycles.max_bounces=4
s.render.resolution_percentage=100
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Deep cool fill')
s.world.color=(.21,.24,.31)
def group(name):
    global col
    col=b.data.collections.new(name)
    s.collection.children.link(col)
    return col
def obj(name,d):
    o=b.data.objects.new(name,d)
    col.objects.link(o)
    return o
def metal(name,low,high,m,r,scale=36):
    mat=b.data.materials.new(name)
    mat.diffuse_color=(*high,1)
    mat.use_nodes=True
    nt=mat.node_tree
    def node(t,x,y):
        n=nt.nodes.new('ShaderNode'+t);n.location=x,y
        return n
    def wire(a,i,d,j):nt.links.new(a.outputs[i],d.inputs[j])
    bs=nt.nodes.get('Principled BSDF')
    bs.inputs['Metallic'].default_value=m
    co=node('TexCoord',-1150,0)
    a=node('TexNoise',-920,200)
    a.inputs['Scale'].default_value=scale
    a.inputs['Detail'].default_value=6
    wire(co,'Object',a,'Vector')
    ramp=node('ValToRGB',-540,220)
    for e,v,c in zip(ramp.color_ramp.elements,[.32,.69],[low,high]):
        e.position=v;e.color=(*c,1)
    wire(a,'Fac',ramp,0);wire(ramp,0,bs,'Base Color')
    noise=node('TexNoise',-900,-180)
    noise.inputs['Scale'].default_value=1450
    wire(co,'Object',noise,'Vector')
    bump=node('Bump',-350,-320)
    bump.inputs['Distance'].default_value=.000085
    bump.inputs['Strength'].default_value=.36
    wire(noise,0,bump,'Height');wire(bump,0,bs,'Normal')
    spread=node('MapRange',-590,-80)
    spread.inputs[3].default_value=r-.065;spread.inputs[4].default_value=r+.065
    wire(a,0,spread,0);wire(spread,0,bs,'Roughness')
    return mat
steel=metal('01 / Midnight steel',(.048,.075,.121),(.089,.13,.185),.89,.34,195)
gold=metal('02 / Aged brass',(.19,.079,.023),(.69,.405,.155),.91,.29,110)
trim=metal('03 / Burnished rim',(.32,.16,.058),(.86,.62,.32),.94,.21,160)
stone=metal('04 / Turquoise',(.004,.045,.056),(.015,.29,.31),.24,.16,126)
dark=metal('05 / Leather',(.009,.005,.004),(.046,.022,.014),.04,.6,130)
cloth=metal('06 / Drape',(.005,.013,.017),(.012,.055,.062),.01,.77)
clay=metal('07 / Fitting dummy',(.057,.064,.073),(.085,.092,.102),.08,.62)
base=metal('08 / Slate',(.012,.014,.02),(.028,.034,.044),.22,.54)
def mesh(name,verts,faces,mat,thick=0):
    d=b.data.meshes.new(name);d.from_pydata(verts,[],faces);d.update()
    d.materials.append(mat)
    for p in d.polygons:p.use_smooth=True
    o=obj(name,d)
    if thick:
        h=o.modifiers.new('Plate gauge','SOLIDIFY');h.thickness=thick;h.offset=0
        h=o.modifiers.new('Polished edge','BEVEL');h.width=thick*.27;h.segments=3;h.limit_method='ANGLE'
    return o
def oval(name,pos,scale,mat,rot=0):
    bm=bmesh.new()
    bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=28,radius=1)
    for v in bm.verts:
        v.co=V([a*c for a,c in zip(v.co,scale)])
    d=b.data.meshes.new(name);bm.to_mesh(d);bm.free()
    for p in d.polygons:p.use_smooth=True
    o=obj(name,d);o.location=pos;o.rotation_euler.y=rot;d.materials.append(mat)
    return o
def line(name,points,r,mat,loop=False):
    cu=b.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=2
    sp=cu.splines.new('POLY');sp.points.add(len(points)-1)
    for p,v in zip(sp.points,points):p.co=(*v,1)
    sp.use_cyclic_u=loop
    cu.materials.append(mat)
    return obj(name,cu)
def grid(name,fn,w,h,mat,t,wrap=False):
    n=w if wrap else w+1
    vs=[fn(i/w,j/h) for j in range(h+1) for i in range(n)]
    fs=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(h) for i in range(w)]
    return mesh(name,vs,fs,mat,t)
plates=[]
# X is the wearer's left. Each articulated lamella has its own centre and rim.
for k in range(5):
    group('L.%02d | Shell'%(k+1))
    def shell(u,v,extra=0):
        a=2*pi*u
        angle=(.022 if not k else .27+.135*k)*(1-v)+(1.16+.125*k-.22*cos(a)+.065*cos(2*a))*v
        rad=sin(angle)*(.146-.007*k+extra+.002*cos(9*a)*sin(angle)**3)
        return V((.231+.019*k+rad*cos(a),rad*1.08*sin(a),1.548-.043*k+(.159-.008*k+extra)*cos(angle)-.018*sin(angle)*cos(a)+.004*sin(angle)**2*cos(5*a)))
    plates.append(grid('Tide %d'%(k+1),shell,128,24,steel,.0036,True))
    if k==0:oval('Cap boss',(.231,0,1.706),(.006,.006,.004),trim)
    for v,r,m in [(1,.0029,trim),(.95,.00075,gold),(.79 if k else .87,.00055,gold)]:
        line('Fillet',[shell(i/256,v,.002) for i in range(256)],r,m,True)
    # Hand-laid repeating crest and return on the outward arc
    for j in range(-6,6):
        start=j/22
        def pattern(x,y):
            return shell(start+x/22,(.91 if not k else .87)+(.031 if not k else .067)*y,.00245)
        line('Swell',[pattern(i/48,.66*sin(i/48*2*pi)) for i in range(49)],.00065,gold)
        line('Curl',[pattern(.31+.19*(1-i/54)*cos(-pi/2+i*.154),-.14+.75*(1-i/54)*sin(-pi/2+i*.154)) for i in range(48)],.00048,trim)
    for j in range(10):
        oval('Rivet',shell((j+.5)/10,.78 if not k else .52,.0025),(.0033,)*3,trim)
group('L.06 | Talisman')
center=V((.183,-.145,1.606))
def jewel(x,d,z):
    return center+V((x*.88-z*.475,-d,z*.88+x*.475))
for rad,depth,t,m in [(1,.003,.005,gold),(.89,.008,.0013,trim),(.68,.014,.003,trim),(.77,.011,.001,dark)]:
    line('Bezel',[jewel(rad*.049*cos(i*pi/64),depth,rad*.059*sin(i*pi/64)) for i in range(128)],t,m,True)
oval('Mount',center,(.05,.014,.059),gold,-.495)
oval('Sea glass',jewel(0,.014,0),(.032,.015,.039),stone,-.495)
for j in range(32):
    a=j*pi/16
    oval('Bead',jewel(.04*cos(a),.012,.048*sin(a)),(.002,.002,.002),trim)
group('Body | Proportion study')
def lathe(name,rings,mat,x=0):
    n=72
    vs=[(x+rx*cos(i*2*pi/n),ry*sin(i*2*pi/n),z) for z,rx,ry in rings for i in range(n)]
    fs=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(rings)-1) for i in range(n)]
    fs.extend([tuple(reversed(range(n))),tuple(range(len(vs)-n,len(vs)))])
    return mesh(name,vs,fs,mat)
lathe('Torso',[(.83,.13,.095),(.96,.179,.129),(1.14,.155,.113),(1.28,.18,.125),(1.44,.228,.148),(1.55,.237,.125),(1.604,.117,.092),(1.65,.071,.07),(1.74,.07,.067)],clay)
lathe('Head volume',[(1.674,.043,.088),(1.71,.076,.103),(1.79,.088,.109),(1.85,.089,.106),(1.899,.069,.084),(1.92,.029,.043)],clay)
for sign in (-1,1):
    for name,a,c,r in [('Thigh',(.10,0,.98),(.135,-.01,.535),.099),('Calf',(.135,-.01,.54),(.165,0,.098),.073),('Upper arm',(.223,0,1.544),(.325,.01,1.21),.073),('Forearm',(.325,.01,1.21),(.372,-.08,.946),.058)]:
        a,c=V(a),V(c);a.x*=sign;c.x*=sign
        o=oval(name,(a+c)/2,(r,r,(a-c).length*.61),clay)
        o.rotation_euler=(a-c).to_track_quat('Z','Y').to_euler()
    oval('Boot',(.166*sign,-.053,.067),(.071,.14,.063),clay)
    oval('Hand',(.38*sign,-.083,.891),(.044,.055,.092),clay)
    oval('Knee',(.135*sign,-.023,.53),(.071,.078,.075),clay)
group('Torso | Fitting shell')
oval('Padded sleeve',(.283,0,1.434),(.097,.101,.213),dark,-.29)
oval('Mantle',(-.215,0,1.533),(.101,.111,.108),dark)
for i in range(3):
    def collar(u,v):
        a=2*pi*u
        r=(.012+.113*sin(v*pi/2)) if i==0 else .106+.019*v+.008*i
        return (-.244-.018*i+r*cos(a),1.115*r*sin(a),(1.653-.088*v*v if i==0 else 1.63-.044*i-.065*v)+.014*cos(a)*v)
    grid('Mantle layer',collar,80,12,steel,.004,True)
    line('Mantle lip',[collar(j/144,1) for j in range(144)],.003,gold,True)
def neck(u,v):
    a=2*pi*u
    return ((.204-.095*v)*cos(a),(.146-.034*v)*sin(a),1.501+.169*v)
grid('Open gorget',neck,80,18,steel,.005,True)
lathe('High neck',[(1.51,.143,.127),(1.646,.102,.106)],dark)
for z,r,h in [(1.669,.109,.112),(1.658,.111,.113)]:
    line('Collar binding',[(r*cos(i*pi/72),h*sin(i*pi/72),z) for i in range(144)],.0023,gold,True)
for i in range(3):
    def waist(u,v):
        a=2*pi*u
        return ((.165+.022*v+.006*i)*cos(a),(.128+.012*v+.004*i)*sin(a),1.106+.064*i+.098*v+.031*abs(cos(a)))
    grid('Abdominal lame',waist,80,10,steel,.004,True)
    line('Waist lip',[waist(j/144,0) for j in range(144)],.0026,gold,True)

def chest(u,v):
    a=u*2*pi
    balloon=sin(pi*v)
    return (.233*cos(a)*(.78+.22*v+.093*balloon),.155*sin(a)*(.87+.09*v+.14*balloon),1.247+.332*v-.055*abs(sin(a))**4*(1-v)+.017*cos(2*a)*v)
grid('Cuirass blank',chest,96,28,steel,.005,True)
for v in [0,1,.966]:line('Rolled rim',[chest(i/144,v) for i in range(144)],.0033,gold,True)
for sign in [-1,1]:
    line('Princess line',[chest(.75+sign*(.014+.078*(i/99)**.68),i/99) for i in range(100)],.0032,gold)
lathe('Girdle',[(1.052,.174,.13),(1.138,.172,.13)],dark)
for z in (1.06,1.13):line('Stitch',[(.175*cos(i*pi/72),.131*sin(i*pi/72),z) for i in range(144)],.001,gold,True)
def cape(u,v):
    return (.215+(u-.5)*(.21+.37*v)+v*.09,.125+.17*v+.028*sin(31*u+v*3)+.07*sin(v*pi),1.57-1.36*v+.046*sin(11*u)*v)
grid('Cape blockout',cape,80,36,cloth,.004)
group('Studio')
lathe('Slate plinth',[(-.08,.52,.52),(-.012,.52,.52),(.0,.504,.504)],base)
lathe('Inlay',[(-.023,.521,.521),(-.018,.521,.521)],gold)
mesh('Floor',[(-20,-20,-.082),(20,-20,-.082),(20,20,-.082),(-20,20,-.082)],[(0,1,2,3)],base)
def aim(o,at):o.rotation_euler=(V(at)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(name,pos,power,w,h,color):
    d=b.data.lights.new(name,'AREA');d.energy=power;d.shape='RECTANGLE';d.size=w;d.size_y=h;d.color=color
    o=obj(name,d);o.location=pos;aim(o,(.2,0,1.46))
lamp('Key',(-1,-1.3,2.64),66,1.1,1.5,(.85,.93,1))
lamp('Strip',(1.45,-.57,2.05),31,.16,1.25,(.8,.89,1))
lamp('Sun edge',(.6,.8,2.2),82,.43,1.1,(1,.62,.31))
lamp('Fill',(.21,-1,.88),9,.8,.35,(1,.77,.55))
def camera(name,pos,target,width):
    d=b.data.cameras.new(name);d.type='ORTHO';d.ortho_scale=width
    o=obj(name,d);o.location=pos;aim(o,target);return o
macro=camera('01 | Detail',(1.32,-1.25,1.99),(.255,-.052,1.54),.54)
body=camera('02 | Proportions',(.86,-3,1.8),(0,0,.94),2.29)
side=camera('03 | Flank',(1.95,-.47,1.73),(.255,-.052,1.54),.54)
# Local attachment pivots, preserving world coordinates.
for collection in list(s.collection.children):
    if not collection.name.startswith('L.'):continue
    col=collection
    pivot=obj('Pivot '+col.name,None)
    pivot.empty_display_size=.025
    pivot.location=(.231,0,1.548)
    for part in list(col.objects):
        if part==pivot:continue
        part.parent=pivot
        part.location-=pivot.location
s.camera=macro
s.render.resolution_x=1280;s.render.resolution_y=1120

report=[]
for o in plates:
    m=o.evaluated_get(b.context.evaluated_depsgraph_get()).data
    bm=bmesh.new();bm.from_mesh(m)
    report.append([o.name,sum(not e.is_manifold for e in bm.edges),len(m.loop_triangles)])
    bm.free()
print('GEOMETRY',report,flush=True)
if not draft:
    for area in b.context.screen.areas:
        if area.type=='VIEW_3D':
            view=area.spaces.active
            view.overlay.show_overlays=False
            view.shading.color_type='MATERIAL'
            view.region_3d.view_perspective='CAMERA'
    b.ops.wm.save_as_mainfile(filepath=str(out/'Tidewarden.blend'))
for cam,n,w,h in [(macro,'Plate',1280,1120),(body,'Fit',720,1080),(side,'Side',1080,1080)]:
    s.camera=cam;s.render.resolution_x=w;s.render.resolution_y=h
    s.render.resolution_percentage=50 if draft else 100
    s.render.filepath=str(out/(n+'.png'))
    b.ops.render.render(write_still=True)
print(json.dumps(report))
