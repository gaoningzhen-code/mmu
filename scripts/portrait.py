"""Blender 5.3: Tide.blend -P scripts/portrait.py -- output [quality]."""
import bpy as b, sys, random, math
from pathlib import Path
from math import sin,cos,pi,tau,exp,sqrt
from mathutils import Vector as V
out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True,parents=True)
s=b.context.scene
s.frame_set(1)
O=b.data.objects
head=O['02 | Neck']
for ob in s.objects:
    if ob.type=='LIGHT':
        # Switch the studio lighting to the portrait side.
        ob.location.y*=-1
        if ob.name=="Cool rim":ob.data.energy*=.27
        ob.rotation_euler=(V((0,-.05,1.78))-ob.location).to_track_quat('-Z','Y').to_euler()
rng=random.Random(271)
def hide(ob):
    ob.hide_render=True;ob.hide_viewport=True
for ob in list(s.objects):
    if ob.name in ('Ear','Occiput','Cropped hair','Tapered crop') or ob.name.startswith('Undercoat'): hide(ob)
    if ob.name.startswith(('Curl','Neck','Nape','Head volume','Ear.')):hide(ob)
def group(name):
    global collection
    collection=b.data.collections.new(name);s.collection.children.link(collection)
group('Portrait | anatomy')
def material(name,rgb,rough=.53):
    m=b.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*rgb,1)
    bs=m.node_tree.nodes['Principled BSDF']
    bs.inputs['Base Color'].default_value=(*rgb,1)
    bs.inputs['Roughness'].default_value=rough
    return m
skin=b.data.materials['Warm umber']
nodes=skin.node_tree.nodes
wire=skin.node_tree.links.new
bs=next(n for n in nodes if n.type=='BSDF_PRINCIPLED')
noise=nodes.new('ShaderNodeTexNoise')
noise.inputs['Scale'].default_value=185
bump=nodes.new('ShaderNodeBump')
bump.inputs['Distance'].default_value=.00023
bump.inputs['Strength'].default_value=.52
wire(noise.outputs['Fac'],bump.inputs['Height'])
wire(bump.outputs[0],bs.inputs['Normal'])
tone=nodes.new('ShaderNodeValToRGB')
tone.color_ramp.elements[0].color=(.05,.016,.009,1)
tone.color_ramp.elements[1].color=(.205,.085,.042,1)
wire(noise.outputs['Fac'],tone.inputs[0])
wire(tone.outputs[0],bs.inputs['Base Color'])
lip=material('Vermilion',(.143,.048,.038))
crease=material('Occlusion',(.019,.004,.003))
shadow=material('Warm shadow',(.065,.019,.011))
hair=b.data.materials['Short fade']
salt=b.data.materials['Grey curls']
pepper=b.data.materials['Slate curls']
sclera=material('Sclera',(.19,.145,.115),.25)
iris=material('Hazel',(.068,.041,.018),.18)
pupil=material('Limbus',(.003,.002,.001),.23)
glint=material('Glint',(.97,.93,.85),.11)
def add(name,data,mat):
    ob=O.new(name,data);collection.objects.link(ob)
    ob.parent=head;ob.location.z=.020
    ob.scale=(.001,)*3
    data.materials.append(mat)
    return ob
def grid(name,f,w,h,mat,loop=False):
    n=w if loop else w+1
    vs=[f(i/w,j/h) for j in range(h+1) for i in range(n)]
    fs=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(h) for i in range(w)]
    d=b.data.meshes.new(name);d.from_pydata(vs,[],fs);d.update()
    for p in d.polygons:p.use_smooth=True
    return add(name,d,mat)
def dot(name,x,y,z,a,bsize,c,mat):
    ob=grid(name,lambda u,v:(a*cos(tau*u)*sin(pi*v),-bsize*sin(tau*u)*sin(pi*v),-c*cos(pi*v)),36,20,mat,True)
    ob.location+=V((x,-y,z))*.001
    return ob
def fibers(name,r,mat):
    d=b.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=1
    add(name,d,mat)
    return d
def draw(d,points,taper=True):
    a=d.splines.new('POLY');a.points.add(len(points)-1)
    for i,(p,loc) in enumerate(zip(a.points,points)):
        p.co=(*loc,1)
        if taper:p.radius=.09+.91*abs(sin(pi*i/(len(points)-1)))**.45
def G(v,r):return exp(-(v/r)**2)
# Profiles in millimetres, height measured from menton.
rings=[(-108,89,78,94),(-54,87,71,92),(-18,79,70,87),(-7,78,75,85),(-1,77,102,84),(4,76,116,84),(15,75,121,85),(26,73,118,87),(39,73,119,90),(55,75,117,94),(69,76,114,100),(82,79,111,105),(96,82,111,109),(112,82,109,112),(126,82,113,114),(144,84,111,115),(166,85,107,114),(184,82,95,106),(200,73,75,90),(217,40,42,55),(226,2,3,3)]
def spline(rows,t):
    for j in range(len(rows)-1):
        if rows[j+1][0]>=t:break
    a,b1,c,d=rows[max(0,j-1)],rows[j],rows[j+1],rows[min(len(rows)-1,j+2)]
    f=(t-b1[0])/(c[0]-b1[0]);g=1-f
    return [b1[k]*g*g*(1+2*f)+c[k]*f*f*(3-2*f)+f*g*((c[k]-a[k])*g*(c[0]-b1[0])/(c[0]-a[0])-(d[k]-b1[k])*f*(c[0]-b1[0])/(d[0]-b1[0])) for k in range(1,len(a))]
def depth(x,z):
    w,front,back=spline(rings,z)
    X=abs(x);q=min(1,X/w)
    y=front*sqrt(max(0,1-q*q))*(1+.20*q*q)
    y-=21*G(z-6,19)*(q**1.6)*(1-q**10)
    y+=6*G(X-17,21)*G(z-16,12)-4*G(z-26,5)*G(x,27)
    y+=6*G(z-46,16)*G(x,26)
    y-=4*G(X-35,12)*G(z-47,15)
    y+=9*G(X-46,19)*G(z-91,14)-6*G(X-56,16)*G(z-64,15)
    y-=10*G(X-33,22)*G(z-111,12)
    y+=13*G(X-30,26)*G(z-121-.17*X,8)+5*G(x,10)*G(z-125,12)
    y+=12*G(x,10)*G(z-95,29)+7*G(x,14)*G(z-80,16)
    y+=14*G(x,16)*G(z-76,9)+8*G(X-16,8)*G(z-70,7)
    y-=2.8*G(X-21-(65-z)*.53,2.7)*G(z-54,14)
    y+=1.6*G(X-6,3)*G(z-59,7)
    for L in (143,151,159):
        y-=.72*G(z-L-.002*X**2,.83)*G(x,40)
    y-=1.65*G(X-5-.13*(z-130),1.7)*G(z-132,8)
    return y
def skull(u,v):
    z=-108+334*v
    a=(u-.5)*tau
    w,front,back=spline(rings,z);x=w*sin(a)
    y=depth(x,z) if cos(a)>0 else back*cos(a)
    return (x,-y,z)
face=grid('Facial planes',skull,272,320,skin,True)
# low taper follows the temple rather than covering the forehead
def cap(u,v):
    a=(u-.5)*tau
    t=abs(a)
    z0=66+42*G(t,1.87)+59*exp(-(t/1.06)**6)-11*G(t-.99,.13)
    z=z0+(224-z0)*v
    w,f,back=spline(rings,z)
    x=w*sin(a)
    y=depth(x,z) if cos(a)>0 else back*cos(a)
    return (x*1.024,-y*1.025,z)
grid('Hairline',cap,136,38,hair,True)
stubble=[fibers('Coils',r,m) for r,m in [(1,hair),(.55,pepper),(.36,salt)]]
for i in range(8000):
    u=rng.random();v=rng.uniform(-.018,1)
    x,y,z=cap(u,v)
    d=rng.choices(stubble,[.36,.41,.23])[0]
    phase=rng.uniform(0,tau)
    r=rng.uniform(1.2,3.2)
    h=rng.uniform(.4,1.55)
    draw(d,[(x+r*cos(phase+j*.85)+j*.11,y+r*sin(phase+j*.85)+j*.43,z+j*h+1.8*sin(j*.73)) for j in range(10)])
group('Portrait | eyes')
def lid(side,u,v):
    t=2*u-1
    x=side*(34+t*17)
    z=109+1.9*t+(1-t*t)*(v*7-3.8)
    return (x,z)
def eyeY(x,z):
    return 88.5+sqrt(max(0,21.5**2-(abs(x)-32)**2-(z-109)**2))-.19*(abs(x)-32)
for side in [-1,1]:
    # Relief on the front surface of each pinna.
    dot('Concha',side*89,11,86,5,2,13,shadow)
    for offset,length in [(0,2.9),(3,1.9)]:
        pts=[]
        for j in range(41):
            a=-1.12+j*length/40
            pts.append((side*(87+(10-offset)*cos(a)),-8-offset,85+(26-2*offset)*sin(a)))
        draw(fibers('Helix',1.9,skin),pts)
    def eyeball(u,v):
        x,z=lid(side,u,v)
        return (x,-eyeY(x,z),z)
    eye=grid('Eye',eyeball,80,32,sclera)
    for m in [iris,pupil]:eye.data.materials.append(m)
    for poly in eye.data.polygons:
        x,y,z=poly.center
        r=math.hypot(abs(x)-33,z-110)
        poly.material_index=2 if r<2.5 or 6.1<r<6.8 else 1 if r<=6.1 else 0
    x=side*33-1.7
    dot('Catchlight',x,eyeY(x,112)+.22,112,.75,.45,.70,glint)
    for top in [0,1]:
        def rim(u,v):
            x,z=lid(side,u,top)
            z0=z
            z+=(1 if top else -1)*v*(4+9*sin(pi*u))
            x+=side*(2*u-1)*v*5
            y0=eyeY(side*(17+u*34),z0)
            y=(1-v)*y0+v*(depth(x,z)-1)+sin(v*pi)*2
            return x,-y,z
        grid('Lid',rim,58,14,skin)
        draw(fibers('Lash',.95 if top else .42,crease),[rim(i/60,0) for i in range(61)])
        draw(fibers('Crease',.47,shadow),[rim(i/60,.51) for i in range(61)])
    brow=fibers('Brow',.62,hair)
    for i in range(170):
        a=rng.random()
        x=10+49*a
        z=118+10*sin(pi*a*.86)+rng.uniform(-3,3)
        if side==1 and 43<x<46:continue
        pts=[]
        for j in range(6):
            xx=side*(x+j*1.45);zz=z+j*(1.5-a*1.9)-.09*j*j
            pts.append((xx,-depth(xx,zz)-.75,zz))
        draw(brow,pts)
    dot('Nostril',side*12.5,depth(12.5,67)+.6,67,5,1.7,2.3,crease)
    for i in range(3):
        draw(fibers('Canthus',.32,shadow),[(side*x,-depth(x,z)-.12,z) for x,z in [(51+t,110+i*1.4+t*(.24*i-.37)) for t in range(14)]])
group('Portrait | beard')
def lips(u,v):
    x=(u-.5)*60;t=abs(x)/30
    z=42-2.8*t*t+v*(1-t**1.7)*(8-2*G(x,4) if v>0 else 9)
    return (x,-depth(x,z)-(1-t*t)*(3+3.1*sin(pi*abs(v)))+abs(v)**4,z)
grid('Lips',lambda u,v:lips(u,2*v-1),84,28,lip)
draw(fibers('Oral seam',.92,crease),[lips(u/84,0) for u in range(85)])
whiskers=[fibers('Whiskers',r,m) for r,m in [(.52,hair),(.46,pepper),(.31,salt)]]
for i in range(8200):
    x=rng.uniform(-71,71);X=abs(x)
    moustache=i<1250
    if moustache:
        x*=.43;X=abs(x)
        z=rng.uniform(51,60)-.014*X**2
        if X<1:continue
    else:
        z=rng.uniform(4,24+.009*X**2)
        if X>57:z+=rng.random()*(X-57)*2.7
        if X>62 and z<rng.uniform(1,42):continue
        if X<28 and z>25 and X>7:continue
    y=depth(x,z)
    dv=rng.uniform(5,11) if moustache else rng.uniform(6,13)
    dx=(1 if x>0 else -1)*(6 if moustache else 1)
    pts=[]
    for j in range(6):
        t=j/5
        pts.append((x+dx*t+rng.uniform(-.6,.6),-y-2.8*sin(2.3*t)-.3,z-dv*t))
    draw(rng.choices(whiskers,[.58,.34,.08] if moustache or X>40 else [.35,.4,.25])[0],pts)


quality='quality' in sys.argv
base=s.camera
s.render.resolution_x=960 if quality else 480
s.render.resolution_y=1080 if quality else 540
s.cycles.samples=18 if quality else 6
views=[('Study',1.3,-2.2,1.55),('Front',0,-2.2,1.80),('Profile',2.3,-.04,1.80)]
for name,x,y,z in views:
    cam=base.copy()
    cam.data=base.data.copy()
    cam.name=name
    s.collection.objects.link(cam)
    cam.location=(x,y,z)
    cam.rotation_euler=(V((0,-.012,1.787))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=.385
    s.camera=cam
    s.render.filepath=str(out/(name+'.png' if quality else 'test.png'))
    b.ops.render.render(write_still=True)
    if not quality:break
if quality:
    s.camera=O['Study']
    s.render.filepath=str(out/'Study.png')
    b.ops.wm.save_as_mainfile(filepath=str(out/'Portrait.blend'))
