import { Camera, Color, EventTouch, Graphics, Layers, Material, MeshRenderer, Node, resources, Texture2D, UITransform, utils, Vec3 } from 'cc';

// Both paintings use the same fixed view as the live knight.
export class Wilderness {
  private quad = utils.createMesh({
    positions: [-.5,-.5,0, .5,-.5,0, .5,.5,0, -.5,.5,0],
    uvs: [0,1,1,1,1,0,0,0], indices: [0,1,2,0,2,3],
    minPos: new Vec3(-.5,-.5,0), maxPos: new Vec3(.5,.5,0),
  });
  private materials = new Map<string, Material>();
  private disposed = false;
  constructor(private camera: Camera) {
    const backdrop = this.paint('Road', camera.node, false);
    backdrop.setPosition(0,0,-40);
    backdrop.setScale(camera.orthoHeight * 2 * 9 / 16, camera.orthoHeight * 2, 1);
  }
  shadow(parent: Node, y: number, width: number) {
    const shadow=this.paint('Shadow',parent,true);
    shadow.setRotationFromEuler(-90,0,0);
    shadow.setPosition(0,y,0);
    shadow.setScale(width,width*.8,1);
  }
  beast(parent: Node) {
    this.shadow(parent,0,1.42);
    const boar = this.paint('Boar',parent,true);
    boar.setRotation(this.camera.node.worldRotation);
    boar.setPosition(0,.45,0);
    boar.setScale(1.25,1.05,1);
  }
  private paint(asset: string, parent: Node, transparent: boolean) {
    const node = new Node(asset);
    parent.addChild(node);
    const renderer = node.addComponent(MeshRenderer);
    renderer.mesh = this.quad;
    let mat = this.materials.get(asset);
    if (!mat) {
      mat = new Material();
      mat.initialize({effectName:'builtin-unlit',technique:transparent?1:0,defines:{USE_TEXTURE:true}});
      this.materials.set(asset,mat);
      const target = mat;
      resources.load('Wilderness/'+asset+'/texture',Texture2D,(err,tex)=>{
        if (!this.disposed && !err) target.setProperty('mainTexture',tex);
        if (err) console.error(err);
      });
    }
    renderer.setMaterial(mat,0);
    return node;
  }
  destroy() {
    this.disposed=true;
    this.quad.destroy();
    for(const material of this.materials.values()) material.destroy();
  }
}

export function movementPad(hud: Node, steer: (x:number,y:number)=>void) {
  const ring = new Node('移动摇杆');
  hud.addChild(ring); ring.layer=Layers.Enum.UI_2D;ring.setPosition(-245,-510);
  const area=ring.addComponent(UITransform);area.setContentSize(166,166);
  const disc=(node:Node,radius:number,alpha:number)=>{
    const g=node.addComponent(Graphics);
    g.fillColor=new Color(34,26,19,alpha);g.strokeColor=new Color(174,142,95,190);
    g.lineWidth=2;g.circle(0,0,radius);g.fill();g.stroke();
  };
  disc(ring,68,146);
  const knob=new Node('摇杆中心');ring.addChild(knob);knob.layer=ring.layer;disc(knob,28,215);
  let finger:number|null=null;
  const move=(e:EventTouch)=>{
    if(e.getID()!==finger)return;
    const p=e.getUILocation();
    const local=area.convertToNodeSpaceAR(new Vec3(p.x,p.y,0));
    const scale=Math.max(42,Math.hypot(local.x,local.y));
    const x=local.x/scale,y=local.y/scale;
    knob.setPosition(x*42,y*42);steer(x,-y);
  };
  const end=(e:EventTouch)=>{
    if(e.getID()!==finger)return;
    finger=null;knob.setPosition(0,0);steer(0,0);
  };
  ring.on(Node.EventType.TOUCH_START,(e:EventTouch)=>{if(finger===null){finger=e.getID();move(e);}});
  ring.on(Node.EventType.TOUCH_MOVE,move);
  ring.on(Node.EventType.TOUCH_END,end);
  ring.on(Node.EventType.TOUCH_CANCEL,end);
}
