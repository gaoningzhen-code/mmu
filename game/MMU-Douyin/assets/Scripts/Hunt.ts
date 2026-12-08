import { movementPad, Wilderness } from "./Wilderness";
import { Vec4, EffectAsset, resources, Texture2D, Camera, _decorator, Component, Node, Label, Color, Mesh, view, ResolutionPolicy, profiler, Graphics, UITransform, Layers, MeshRenderer, Material, utils, primitives, Vec3, EventTouch } from 'cc';
import { Combat, createPlayer, applyDrops, equip, enhance, enhancementRule, createEquipment, stackItem, emptyDrops, dropAppearance } from './Rules.ts';
const {ccclass}=_decorator;
@ccclass('Hunt')
export class Hunt extends Component {
  player=createPlayer();
  fight=new Combat(this.player,'map_1', Math.random,'manual');
  hero!:Node; sword!:Material; enemy!:Node; target:any; hud!:Node;
  status!:Label; message!:Label; action!:Label;
  pending:any[]=[]; markers:Node[]=[]; kills=0; stage='hunt';
  private forms=new Map<boolean,Mesh>();
  private surfaces=new Map<string,Material>();
  private engaged=false;
  private moving=false;
  private landscape!: Wilderness;
  private knightMesh!: MeshRenderer;
  private armorFinish?: Material;
  private swingTime = -1;
  private stepPhase = 0;
  private swingWeights = [0, 0, 0, 0];
  private vitals!: Graphics;
  private lastHp = -1;
  start(){
    view.setDesignResolutionSize(720,1280,ResolutionPolicy.SHOW_ALL);
    profiler.hideStats();
    const scene=this.node.scene!;
    this.hero=scene.getChildByName('骑士')!;
    this.hud=scene.getChildByName('Canvas')!;
    this.knightMesh=this.hero.getComponent(MeshRenderer)!;
    this.sword=this.knightMesh.getMaterialInstance(2)!;
    this.applyEmissionMap('BladeHeat', [this.sword]);
    this.applyArmorFinish();
    this.glow(0);
    this.landscape=new Wilderness(scene.getChildByName('Main Camera')!.getComponent(Camera)!);
    this.landscape.shadow(this.hero,-.95,1.1);
    const field=new Node('点击荒兽出击');this.hud.addChild(field);field.layer=Layers.Enum.UI_2D;
    field.addComponent(UITransform).setContentSize(720,660);
    field.on(Node.EventType.TOUCH_END,()=>{if(this.stage==='hunt')this.act();},this);
    this.text('荒野平原',220,563,25);
    const gauge=new Node('生命');this.hud.addChild(gauge);gauge.layer=Layers.Enum.UI_2D;gauge.setPosition(-278,570);this.vitals=gauge.addComponent(Graphics);
    this.status=this.text('',-150,512,19);this.message=this.text('',0,-405,22);
    this.action=this.button('出击',227,-510,()=>this.act());
    movementPad(this.hud,(x,z)=>{
      this.moving=this.stage==='hunt' && Math.hypot(x,z)>.08;
      this.fight.playerMove(this.moving?x:0,this.moving?z:0);
      if(this.moving){
        this.engaged=true;
        this.hero.setRotationFromEuler(0,Math.atan2(x,z)*180/Math.PI,0);
      }
    });
    this.spawn();this.refresh();
  }
  block(name:string,pos:Vec3,size:Vec3,color:Color,round=true,parent=this.node.scene! as Node){
    const n=new Node(name);parent.addChild(n);n.setPosition(pos);n.setScale(size);
    const r=n.addComponent(MeshRenderer);
    let mesh=this.forms.get(round);
    if(!mesh){mesh=utils.createMesh(round?primitives.sphere(.5,{segments:10}):primitives.box());this.forms.set(round,mesh);}
    r.mesh=mesh;
    const key=color.toHEX();let material=this.surfaces.get(key);
    if(!material){material=new Material();material.initialize({effectName:'builtin-standard'});material.setProperty('mainColor',color);this.surfaces.set(key,material);}
    r.setMaterial(material,0);return n;
  }
  onDestroy(){this.armorFinish?.destroy();this.landscape?.destroy();for(const mesh of this.forms.values())mesh.destroy();for(const mat of this.surfaces.values())mat.destroy();}
  text(value:string,x:number,y:number,size:number){
    const n=new Node(value||'说明');this.hud.addChild(n);n.layer=Layers.Enum.UI_2D;n.setPosition(x,y);const l=n.addComponent(Label);l.string=value;l.fontSize=size;l.lineHeight=size+8;l.color=new Color(255,235,191);return l;
  }
  button(value:string,x:number,y:number,run:()=>void){
    const n=new Node('操作');this.hud.addChild(n);n.layer=Layers.Enum.UI_2D;n.setPosition(x,y);n.addComponent(UITransform).setContentSize(164,112);
    const g=n.addComponent(Graphics);g.fillColor=new Color(54,33,23);g.strokeColor=new Color(195,143,69);g.lineWidth=3;g.roundRect(-78,-42,156,84,38);g.fill();g.stroke();
    const l=this.text(value,0,0,25);l.node.setParent(n);l.node.setPosition(0,0);
    n.on(Node.EventType.TOUCH_END,(_e:EventTouch)=>run(),this);return l;
  }
  spawn(){
    this.fight.playerMove(0,0);this.moving=false;this.engaged=false;this.stage='hunt';this.target=this.fight.spawnMonster('map_1_mob_1',.9,-1.4);
    this.enemy=new Node('荒兽');this.enemy.setPosition(this.target.x,-.94,this.target.y);this.node.scene!.addChild(this.enemy);
    this.landscape.beast(this.enemy);
    this.message.string='拖动摇杆移动 · 点荒兽出击';this.action.string='出击';
  }
  act(){
    if(this.stage==='hunt'){
      // Strike, then cast the area skill when available. Combat owns damage and cooldowns.
      this.engaged=true;

      const hp=this.target.hp;
      const struck = this.fight.playerAttack();
      const cast = this.fight.castSkill('star_burst');
      if (struck || cast) this.swingTime = 0;
      this.message.string=this.target.hp<hp?'命中 · 荒兽剩余生命 '+this.target.hp:'攻击恢复中 · 荒兽剩余生命 '+this.target.hp;
      for(const e of this.fight.drainEvents())if(e.type==='kill'){
        this.kills++;this.stage='loot';this.pending=[...e.drops.items];
        if(this.kills===1)this.pending.push(createEquipment('map_1_weapon','white'),stackItem('starlight',1));
        this.enemy.destroy();
        this.pending.forEach((item,i)=>{
          const x=this.target.x+(i%3)*.28,z=this.target.y+Math.floor(i/3)*.35;const a=dropAppearance(item);
          this.markers.push(this.block('掉落',new Vec3(x,-.84,z),new Vec3(.17,.18,.2),item.kind==='gem'?new Color(210,201,156):new Color(164,159,148)));
          if(a.beam!=='none')this.markers.push(this.block('光柱',new Vec3(x,-.52,z),new Vec3(.025,.7,.025),a.beam==='blue'?new Color(86,164,255):a.beam==='purple'?new Color(196,101,255):new Color(255,205,81),false));
        });
        this.action.string='拾取战利品';this.message.string=this.kills===1?'首杀奖励 · 晨砂刃与星辉石':'已击败荒兽';
      }
    }else if(this.stage==='loot'){
      const id=this.player.nextItemId;applyDrops(this.player,{...emptyDrops(),items:this.pending});
      if(!this.player.equipment.weapon){const w=this.player.bag.find((e:any)=>e.slot==='weapon'&&Number(e.id.slice(1))>=id);if(w)equip(this.player,w.id);}
      this.pending=[];this.markers.forEach(n=>n.destroy());this.markers=[];
      const rule=this.rule();const affordable=rule&&(this.player.inventory[rule.gemType]||0)>=rule.gemCount;
      this.stage=affordable?'forge':'next';this.action.string=affordable?'强化武器':'继续狩猎';this.message.string=affordable?'回到营地，可消耗宝石打造武器':'战利品已入包';
    }else if(this.stage==='forge'){
      const w=this.player.equipment.weapon;
      const r=enhance(this.player,w.id);this.glow(r.levelAfter);
      this.message.string=r.result==='success'?'强化成功 · 剑刃亮度提升':'强化结果 · '+r.result;
      this.stage='next';this.action.string='继续狩猎';
    }else{this.fight.hero.hp=this.fight.hero.maxHp;this.spawn();}
    this.refresh();
  }
  rule(){const w=this.player.equipment.weapon;return w&&w.enhanceLevel<15?enhancementRule(w.enhanceLevel+1):null;}
  private applyArmorFinish() {
    resources.load('Knight/TemperedPlate',EffectAsset,(effectError,effect)=>{
      if(effectError){console.error(effectError);return;}
      if(!this.isValid)return;
      resources.load(['Knight/ForgedPlate/texture','Knight/ForgedFinish/texture'],Texture2D,(err,textures)=>{
        if(err){console.error(err);return;}
        if(!this.isValid)return;
        const material=new Material();
        material.initialize({effectAsset:effect});
        material.setProperty('plateColor',textures[0]);
        material.setProperty('plateFinish',textures[1]);
        for(const slot of [0,1])this.knightMesh.setMaterial(material,slot);
        this.armorFinish=material;
        this.refreshArmorLevels();
      });
    });
  }
  private refreshArmorLevels(){
    const {helmet,armor,pants,boots}=this.player.equipment;
    this.armorFinish?.setProperty('levels',new Vec4(helmet?.enhanceLevel??0,armor?.enhanceLevel??0,
      pants?.enhanceLevel??0,boots?.enhanceLevel??0));
  }
  private applyEmissionMap(name: string, materials: Material[]) {
    resources.load('Knight/'+name+'/texture',Texture2D,(err,texture)=>{
      if(err){console.error(err);return;}
      if(!this.isValid)return;
      for(const material of materials){
        material.recompileShaders({USE_EMISSIVE_MAP:true});
        material.setProperty('emissiveMap',texture);
      }
    });
  }
  glow(level:number){
    const ember = Math.min(level / 9, 1);
    const gold = Math.max(0, (level - 9) / 6);
    this.sword.setProperty('emissiveScale',new Vec3(
      .78*ember + 2.45*gold, .42*ember + 1.60*gold, .2*ember + 1.05*gold));
  }
  refresh(){this.refreshArmorLevels();const w=this.player.equipment.weapon;this.status.string=(w?w.name+' +'+w.enhanceLevel:'训练剑')+'    星辉石 '+(this.player.inventory.starlight||0)+'    金币 '+this.player.gold;}
  private drawHealth() {
    const {hp,maxHp}=this.fight.hero;
    if(hp===this.lastHp)return;
    this.lastHp=hp;
    const g=this.vitals;
    g.clear();g.fillColor=new Color(42,30,27,230);g.strokeColor=new Color(187,151,87);
    g.lineWidth=3;g.roundRect(0,-10,152,20,7);g.fill();g.stroke();
    g.fillColor=new Color(143,37,29);g.rect(6,-6,139*hp/maxHp,12);g.fill();
    g.fillColor=new Color(72,20,18);g.circle(0,0,22);g.fill();g.stroke();
    g.fillColor=new Color(185,57,38);g.circle(-4,4,10);g.fill();
  }
  private updateSwing(dt: number) {
    const walking=this.moving && this.stage==='hunt';
    if(this.swingTime<0 && !walking && !this.swingWeights[2] && !this.swingWeights[3])return;
    if(walking)this.stepPhase=(this.stepPhase+dt*10)%(2*Math.PI);
    const stride=walking?Math.sin(this.stepPhase):0;
    this.swingWeights[2]=Math.max(0,stride);this.swingWeights[3]=Math.max(0,-stride);
    if(this.swingTime>=0)this.swingTime += dt;
    const t = this.swingTime<0?0:this.swingTime;
    const smooth = (fraction: number) => fraction * fraction * (3 - 2 * fraction);
    const raise = smooth(Math.min(t / .16, 1));
    const cut = smooth(Math.max(0, Math.min((t - .16) / .12, 1)));
    const recover = smooth(Math.max(0, Math.min((t - .28) / .22, 1)));
    this.swingWeights[0] = raise * (1 - cut);
    this.swingWeights[1] = cut * (1 - recover);
    const parts = this.knightMesh.mesh!.struct.primitives.length;
    for (let part = 0; part < parts; part++) this.knightMesh.setWeights(this.swingWeights, part);
    if (t >= .50) this.swingTime = -1;
  }
  update(dt:number){
    this.drawHealth();
    this.updateSwing(dt);
    if(!this.enemy||!this.engaged||this.stage!=='hunt')return;
    this.fight.update(Math.min(dt,.1));
    const actor=this.fight.hero;
    actor.x=Math.max(-1.85,Math.min(1.85,actor.x));
    actor.y=Math.max(-4,Math.min(3.1,actor.y));
    this.hero.setPosition(actor.x,0,actor.y);
    this.enemy.setPosition(this.target.x,-.94,this.target.y);
    if(this.fight.hero.hp<=0){this.stage='next';this.enemy.destroy();this.fight=new Combat(this.player,'map_1',Math.random,'manual');this.message.string='已退回营地';this.action.string='重新挑战';}
  }
}
