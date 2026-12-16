import {createPlayer, deriveStats, equip} from './player'
import {createEquipment} from './item'
import {enhance, enhancementRule} from './enhance'
import type {Equipment, Player, RNG, Quality, Slot} from './types'

export const troops = [
  {name:'圣盾骑士', role:'前排承伤', hp:280, damage:12, range:5, speed:4.8},
  {name:'星霜法师', role:'远程速射', hp:98, damage:24, range:21, speed:5.6},
  {name:'熔岩巨灵', role:'攻城双伤', hp:146, damage:17, range:10, speed:4.3}
]
export type Campaign = {p:Player, stage:number, lost:Equipment|null}
export const parts:Slot[]=['weapon','helmet','armor','pants','boots']
const names={weapon:'魔刃',helmet:'角盔',armor:'战铠',pants:'护腿',boots:'战靴'}
const series={white:'暮铁',blue:'赤焰',purple:'极光',gold:'日冕'}
export function dress(e:Equipment){
  e.name=series[e.quality]+names[e.slot]
  e.setId=e.slot==='weapon'||e.quality==='white'?undefined:series[e.quality]
}
export function loadout(p:Player){
  const stats=deriveStats(p)
  const counts=new Map<string,number>()
  for(const e of Object.values(p.equipment))if(e?.setId) counts.set(e.setId,(counts.get(e.setId)??0)+1)
  const [set,count]=[...counts].sort((a,b)=>b[1]-a[1])[0]??['',0]
  const attack=(1+(stats.attack-12)/36)*(count>=2?1.08:1)
  const health=(1+(stats.defense-8)/16)*(count>=3?1.12:1)
  return {...stats,set,count,attack,health,critChance:stats.critChance+(count===4?.1:0)}
}
export function supply(p:Player, slot:Slot, quality:Quality, rng:RNG){
  const e=createEquipment('map_1_'+slot,quality,rng)
  e.id='s'+p.nextItemId++
  dress(e)
  p.bag.push(e)
  return e
}
export function campaign():Campaign {
  const p=createPlayer()
  p.gold=1200
  p.inventory={starlight:12,dawn:8,evernight:3,genesis:0}
  for(const slot of ['weapon','armor'] as const){
    equip(p,supply(p,slot,'blue',()=>0).id)
    supply(p,slot,'white',()=>0)
  }
  equip(p,supply(p,'helmet','blue',()=>0).id)
  for(const slot of ['pants','boots'] as const)supply(p,slot,'blue',()=>0)
  return {p,stage:1,lost:null}
}
export const price=(e:Equipment)=>80+40*e.enhanceLevel
export function forge(p:Player,e:Equipment,rng:RNG=Math.random){
  const cost=price(e)
  if(p.gold<cost || p.equipment[e.slot]!==e) throw Error('请检查金币和装备')
  const rule=enhancementRule(e.enhanceLevel+1)
  if((p.inventory[rule.gemType]??0)<rule.gemCount) throw Error('宝石不足')
  const result=enhance(p,e.id,{rng})
  p.gold-=cost
  return result.result
}
export function risk(c:Campaign){
  return c.stage>2 && !c.lost && Object.values(c.p.equipment).some(Boolean) ? .25 : 0
}
export function settle(c:Campaign,won:boolean,rng:RNG=Math.random){
  const p=c.p
  if(!won){
    if(rng()<risk(c)){
      const carried=Object.values(p.equipment).filter((e):e is Equipment=>!!e)
      const item=carried[Math.floor(rng()*carried.length)]!
      c.lost=item
      p.equipment[item.slot]=null
      return item.name+' 被扣押，攻克本关可原级追回。追缴期间不会再掉装。'
    }
    return '本次没有新增损失。调整阵型后再出发。'
  }
  const back=c.lost
  if(back) p.bag.push(back)
  c.lost=null
  const gold=400+50*c.stage++
  p.gold+=gold
  const gem=['starlight','dawn','evernight','genesis'][Math.floor(rng()*4)]!
  p.inventory[gem]=(p.inventory[gem]??0)+6
  const roll=rng()
  const loot=supply(p,parts[Math.floor(rng()*5)]!,roll<.05?'gold':roll<.3?'purple':roll<.8?'blue':'white',rng)
  p.level=Math.min(500,c.stage)
  loot.level=1+Math.floor((p.level-1)/3)*3
  const scale=1+(loot.level-1)*.06
  loot.attrs.attack*=scale
  loot.attrs.defense*=scale
  return (back?'已追回 '+back.name+' +'+back.enhanceLevel+'。':'')+'金币 +'+gold+' · '+gems[gem]+' ×6 · '+loot.name+' 已入库'
}
export const gems:Record<string,string>={starlight:'星辉石',dawn:'破晓石',evernight:'永夜石',genesis:'创世石'}
type Point={x:number,y:number}
export type Unit=Point & {kind:number,hp:number,max:number,r:number,cd:number,target?:Unit,hit:number}
const dist=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y)
function unit(x:number,y:number,kind:number,max:number,r:number):Unit{
  return {x,y,kind,max,hp:max,r,cd:0,hit:0}
}
export function allowed(x:number,y:number){
  return x>=16&&x<=384&&y>=34&&y<=479&&(x<=55||x>=345||y<=83||y>=397)
}
export class Siege {
  time=0
  boost=0
  cooldown=[0,0]
  stats
  allies:Unit[]=[]
  guards:Unit[]=[]
  buildings:Unit[]
  constructor(public stage:number,p:Player,private rng:RNG=Math.random){
    this.stats=loadout(p)
    this.buildings=[unit(200,235,5,920+stage*160,60)]
    for(const x of [92,308])for(const y of [143,340]){
      this.buildings.push(unit(x,y,4,190+stage*30,17))
      this.guards.push(unit(x+(x<200?32:-32),y,3,100+stage*16,10))
    }
  }
  add(x:number,y:number,k:number){
    if(!allowed(x,y)||!troops[k]||this.allies.length>=6||this.won||this.time>=900)return false
    this.allies.push(unit(x,y,k,troops[k]!.hp*this.stats.health,10))
    return true
  }
  skill(i:number){
    if(this.done||this.cooldown[i]!==0)return
    if(i===0)this.boost=50
    else for(const u of this.allies)if(u.hp>0)u.hp=Math.min(u.max,u.hp+.45*u.max)
    this.cooldown[i]=i===0?140:180
  }
  get won(){return this.buildings[0]!.hp<=0}
  get done(){return this.won||this.time>=900||!this.allies.some(u=>u.hp>0)}
  // Test the straight path, then progressively wider detours around solid buildings.
  private move(u:Unit,t:Unit,speed:number,group:Unit[]){
    let dx=t.x-u.x,dy=t.y-u.y
    for(const v of group)if(v!==u&&v.hp>0&&dist(u,v)<24){
      dx+=(u.x-v.x)*2
      dy+=(u.y-v.y)*2
    }
    const angle=Math.atan2(dy,dx)
    for(const offset of [0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2,-2]){
      const x=u.x+speed*Math.cos(angle+offset),y=u.y+speed*Math.sin(angle+offset)
      if(this.buildings.some(b=>b!==t&&b.hp>0&&dist({x,y},b)<b.r+u.r))continue
      u.x=x;u.y=y;return
    }
  }
  tick(){
    if(this.done)return
    for(const u of [...this.allies,...this.guards,...this.buildings]){
      if(u.hp<=0)continue
      u.cd=Math.max(0,u.cd-1)
      const ally=u.kind<3, troop=troops[u.kind]
      const score=(v:Unit)=>dist(u,v)-v.r+(u.kind===2&&v.kind===4?-135:u.kind===0&&v.kind===3?-65:0)
      const t=(ally?[...this.guards,...this.buildings]:this.allies).filter(v=>v.hp>0)
        .sort((a,b)=>score(a)-score(b))[0]
      if(!t)continue
      const d=dist(u,t)-t.r
      const range=troop?troop.range*4:u.kind===3?16:u.kind===4?129:154
      if(d>range){
        if(troop)this.move(u,t,troop.speed*.69,this.allies)
        else if(u.kind===3&&d<118)this.move(u,t,2.8,this.guards)
        continue
      }
      if(u.cd)continue
      u.target=t
      u.cd=10
      const base=troop?troop.damage*this.stats.attack*(this.boost?1.8:1)*(this.rng()<this.stats.critChance?1.5:1)
        :(u.kind===3?12:u.kind===4?15:23)*(.8+this.stage*.17)
      u.hit=base*(u.kind===2&&t.kind>=4?2:1)
      if(ally)u.hp=Math.min(u.max,u.hp+Math.min(t.hp,u.hit)*this.stats.lifeSteal)
      t.hp-=u.hit
    }
    this.time++
    this.boost=Math.max(0,this.boost-1)
    this.cooldown=this.cooldown.map(x=>Math.max(0,x-1))
  }
}
