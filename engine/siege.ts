import {createPlayer, deriveStats, equip} from './player'
import {createEquipment} from './item'
import {enhance, enhancementRule} from './enhance'
import type {Equipment, Player, RNG, Quality} from './types'

export const troops = [
  {name:'圣盾骑士', role:'前排承伤', hp:280, damage:12, range:5, speed:4.8},
  {name:'星霜法师', role:'远程速射', hp:98, damage:24, range:21, speed:5.6},
  {name:'熔岩巨灵', role:'攻城双伤', hp:146, damage:17, range:10, speed:4.3}
]
export type Campaign = {p:Player, stage:number, lost:Equipment|null}
export function supply(p:Player, slot:'armor'|'weapon', quality:Quality, rng:RNG){
  const e=createEquipment('map_1_'+slot,quality,rng)
  e.id='s'+p.nextItemId++
  e.name=(quality==='gold'?'日冕':quality==='purple'?'极光':quality==='blue'?'赤焰':'暮铁')+(slot==='armor'?'战铠':'魔刃')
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
  const loot=supply(p,rng()<.5?'armor':'weapon',roll<.05?'gold':roll<.3?'purple':roll<.8?'blue':'white',rng)
  return (back?'已追回 '+back.name+' +'+back.enhanceLevel+'。':'')+'金币 +'+gold+' · '+gems[gem]+' ×6 · '+loot.name+' 已入库'
}
export const gems:Record<string,string>={starlight:'星辉石',dawn:'破晓石',evernight:'永夜石',genesis:'创世石'}
export type Unit={lane:number,kind:number,side:number,pos:number,hp:number,max:number,cd:number,target?:Unit}
export class Siege {
  units:Unit[]=[]
  time=0
  hp=[900,900]
  max:number[]
  cooldown=[0,0]
  boost=0
  wave=0
  stats
  constructor(public stage:number,p:Player){
    this.stats=deriveStats(p)
    this.hp[1]=550+stage*115
    this.max=this.hp.slice()
  }
  add(lane:number,kind:number,side=0){
    const count=this.units.filter(u=>u.side===side && u.lane===lane).length
    const hp=troops[kind]!.hp*(side? .64+this.stage*.105:1+(this.stats.defense-8)/16)
    this.units.push({lane,kind,side,pos:side?97:3-count*4,hp,max:hp,cd:0})
  }
  skill(i:number){
    if(this.done || this.cooldown[i]!==0)return
    if(i===0)this.boost=50
    else for(const u of this.units)if(!u.side&&u.hp>0)u.hp=Math.min(u.max,u.hp+.45*u.max)
    this.cooldown[i]=i===0?140:180
  }
  get done(){return this.hp.some(h=>h<=0)||this.time>=900||!this.units.some(u=>!u.side&&u.hp>0)}
  // Fixed 100 ms simulation step. Both roads terminate at the same fortress.
  tick(){
    if(this.done)return
    if(this.time%110===0 && this.wave<5){
      for(let l=0;l<2;l++){
        this.add(l,this.wave%3,1)
        if((this.wave+l)%2===0)this.add(l,1,1)
      }
      this.wave++
    }
    for(const u of this.units){
      if(u.hp<=0)continue
      const t=troops[u.kind]!,dir=u.side?-1:1
      let dist=u.side?u.pos:100-u.pos
      let enemy:Unit|undefined
      for(const v of this.units){
        const d=Math.abs(v.pos-u.pos)
        if(v.side!==u.side&&v.lane===u.lane&&v.hp>0&&d<dist){enemy=v;dist=d}
      }
      u.cd=Math.max(0,u.cd-1)
      if(dist>t.range){u.pos+=dir*t.speed/10;continue}
      if(u.cd)continue
      u.cd=10
      u.target=enemy
      const dmg=t.damage*(u.side?.65+.105*this.stage:(1+(this.stats.attack-12)/36)*(this.boost?1.8:1))
      if(enemy)enemy.hp-=dmg
      else this.hp[1-u.side]!-=dmg*(u.kind===2?2:1)
    }
    this.units=this.units.filter(u=>u.hp>0)
    this.time++
    this.boost=Math.max(0,this.boost-1)
    this.cooldown=this.cooldown.map(x=>Math.max(0,x-1))
  }
}
