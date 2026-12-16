import {expect,it} from 'vitest'
import {loadout,campaign,forge,risk,settle,Siege} from '../engine/siege'

it('protects reserves and restores the original item without stacking losses',()=>{
 const c=campaign(), bag=c.p.bag.slice(), item=c.p.equipment.weapon!
 forge(c.p,item,()=>0)
 expect([c.p.gold,c.p.inventory.starlight,item.enhanceLevel]).toEqual([1120,11,1])
 expect(risk(c)).toBe(0)
 c.stage=3
 expect(risk(c)).toBe(.25)
 settle(c,false,()=>0)
 expect(c.lost).toBe(item)
 expect(c.p.equipment.weapon).toBeNull()
 settle(c,false,()=>0)
 expect(c.p.bag).toEqual(bag)
 expect(c.p.equipment.armor).toBeTruthy()
 settle(c,true,()=>0)
 expect(c.p.bag).toContain(item)
 expect(c.lost).toBeNull()
 expect(c.stage).toBe(4)
})
it('plays to a win and a defeat, with cooldowns',()=>{
 for(const full of [true,false]){
   const s=new Siege(1,campaign().p,()=>.9)
   s.add(100,421,0)
   if(full) for(const i of [1,2,3,4,5])s.add(100+i*36,421,Math.floor(i/2))
   s.skill(0)
   s.tick()
   s.skill(0)
   expect(s.boost).toBe(49)
   for(let i=0;i<900&&!s.done;i++)s.tick()
   expect(s.done).toBe(true)
   expect(s.won).toBe(full)
 }
})
it('enforces perimeter placement and retargets destroyed towers',()=>{
 const s=new Siege(1,campaign().p)
 expect(s.add(200,220,2)).toBe(false)
 expect(s.add(34,150,2)).toBe(true)
 const u=s.allies[0]!
 s.tick()
 expect(u.x).toBeGreaterThan(34)
 for(let i=0;i<10;i++)s.tick()
 expect(u.target).toBe(s.buildings[1])
 s.buildings[1]!.hp=0
 const x=u.x
 s.tick()
 expect(u.x).not.toBe(x)
})
it('activates set perks only for matching armor and removes them on unequip',()=>{
 const {p}=campaign()
 const two=loadout(p)
 expect(two.count).toBe(2)
 p.equipment.pants=p.bag.find(e=>e.slot==='pants')!
 const three=loadout(p)
 expect(three.health).toBeGreaterThan(two.health)
 p.equipment.boots=p.bag.find(e=>e.slot==='boots')!
 expect(loadout(p).critChance).toBeCloseTo(two.critChance+.1)
 p.equipment.armor=p.bag.find(e=>e.slot==='armor')!
 expect(loadout(p).count).toBe(3)
 expect(loadout(p).critChance).toBe(two.critChance)
})
it('allows reinforcements from another edge and limits total deployed',()=>{
 const s=new Siege(1,campaign().p)
 s.add(80,420,0)
 s.tick()
 expect(s.add(370,215,1)).toBe(true)
 for(let i=0;i<4;i++)s.add(80+i*40,50,1)
 expect(s.add(25,90,2)).toBe(false)
})
