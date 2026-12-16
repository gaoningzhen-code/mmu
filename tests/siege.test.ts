import {expect,it} from 'vitest'
import {campaign,forge,risk,settle,Siege} from '../engine/siege'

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
   const s=new Siege(1,campaign().p)
   s.add(0,0)
   if(full) for(const i of [1,2,3,4,5])s.add(i%2,Math.floor(i/2))
   s.skill(0)
   s.tick()
   s.skill(0)
   expect(s.boost).toBe(49)
   for(let i=0;i<900&&!s.done;i++)s.tick()
   expect(s.done).toBe(true)
   expect(s.hp[1]!<=0).toBe(full)
 }
})
