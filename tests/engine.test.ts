import {it,expect} from 'vitest';
import * as E from '../engine';
const fresh=()=>{const p=E.createPlayer();const eq=E.createEquipment('map_1_weapon','blue',()=>0);eq.id='e1';p.nextItemId=2;p.equipment.weapon=eq;return {p,eq}};
it('level, points, stats and damage',()=>{
 const p=E.createPlayer();expect(E.gainExp(p,120)).toEqual([2]);E.allocatePoints(p,'strength',5);
 expect(E.deriveStats(p)).toMatchObject({attack:18,defense:8,maxHp:110,attackSpeed:.2,critChance:.05,power:37});
 expect(E.calculateDamage(10,3,true)).toBe(10);expect(E.calculateDamage(1,99)).toBe(1);
 E.gainExp(p,1e12);expect(p.level).toBe(500);
});
it('100k normal drops',()=>{const rng=E.seededRng(7), counts:Record<string,number>={};
 for(let i=0;i<100000;i++)for(const e of E.rollLoot('map_1_mob_1','map_1','easy','online',rng).items)if(e.kind==='equipment')counts[e.quality]=(counts[e.quality]??0)+1;
 for(const [q,rate] of Object.entries({white:.2,blue:.05,purple:.01,gold:.001}))expect(Math.abs(counts[q]!/100000-rate)).toBeLessThan(.002);
});
it.each(Array.from({length:15},(_,i)=>i+1))('100k independent attempts targeting +%i',target=>{
 const {p,eq}=fresh(),rule=E.enhancementRule(target),rng=E.seededRng(target);let wins=0;
 for(let i=0;i<100000;i++){eq.enhanceLevel=target-1;p.equipment.weapon=eq;p.luck={risk:0,break:0,extreme:0};p.inventory[rule.gemType]=rule.gemCount;
 if(E.enhance(p,eq.id,{rng}).result==='success')wins++;}
 expect(Math.abs(wins/100000-rule.successRate)).toBeLessThan(.01);
});
it('guard, band luck and reset',()=>{const {p,eq}=fresh();p.inventory={guard:50,genesis:500};eq.enhanceLevel=12;
 for(let i=0;i<30;i++){eq.enhanceLevel=12;expect(E.enhance(p,eq.id,{guard:true,rng:()=>.99}).result).toBe('reset');}
 expect(p.luck).toEqual({risk:0,break:0,extreme:60});expect(E.successRate(13,p.luck)).toBeCloseTo(.45);
 eq.enhanceLevel=12;E.enhance(p,eq.id,{rng:()=>.44});expect(p.luck.extreme).toBe(0);
});
it('offline efficiency, whitelist and cap',()=>{
 const off=(t:number)=>E.calculateOffline(t,1,'map_1',E.seededRng(1));
 const box=off(28800);expect(off(40000)).toEqual(box);
 const online=E.farmRewards(7200,1,'map_1','online',E.seededRng(1));
 for(const k of ['exp','gold'] as const){expect(box[k]).toBeLessThan(online[k]*.5);expect(off(7200)[k]).toBeCloseTo(online[k]*.3);}
 expect(box.items.every(e=>e.quality==='white')).toBe(true);
});
it('daily quota crosses midnight and survives save',()=>{const {p}=fresh();const t=Date.parse('2026-12-07T23:59:59+08:00');
 for(let i=0;i<3;i++)expect(E.challengeDailyBoss(p,1000,'easy',t,()=>0).result).toBe('win');
 const copy=E.deserialize(E.serialize(p));expect(copy).toEqual(p);expect(E.hasAttemptsLeft(copy,t)).toBe(false);expect(E.consumeAttempt(copy,t+1000)).toBe(true);
});
it('combat fixed steps, kill and cooldown',()=>{const a=new E.Combat(E.createPlayer(),'map_1',()=>0),b=new E.Combat(E.createPlayer(),'map_1',()=>0);
 for(const c of [a,b])c.playerMove(1,0);a.update(1);for(let i=0;i<20;i++)b.update(.05);expect(a.hero).toEqual(b.hero);
 a.spawnMonster('map_1_mob_1',a.hero.x,0);expect(a.playerAttack()).toBe(true);expect(a.playerAttack()).toBe(false);a.castSkill('star_burst');expect(a.drainEvents().filter(e=>e.type==='kill')).toHaveLength(1);
});
it('timed event rewards only after ordered waves',()=>{const p=E.createPlayer();E.gainExp(p,1e7);E.allocatePoints(p,'strength',p.freePoints);
 const t=Date.parse('2026-12-07T10:00:00+08:00'),event=new E.EventController(p,()=>0);
 expect(E.isEventActive('ash_corridor',t+900000)).toBe(false);
 const {waves}=event.startEvent('ash_corridor',t);expect(()=>event.completeEvent(t)).toThrow();
 for(const w of waves)event.completeWave(w.id,t);expect(event.completeEvent(t).items).toHaveLength(2);expect(()=>event.completeEvent(t)).toThrow();
});
it('sacrificial failures boost another item in the same band',()=>{
 const {p,eq}=fresh();const spare={...eq,id:'e2',enhanceLevel:6};p.bag.push(spare);
 eq.enhanceLevel=6;p.inventory.dawn=4;p.luck.break=8;
 expect(E.enhance(p,spare.id,{rng:()=>.99}).result).toBe('downgrade');
 expect(E.enhance(p,eq.id,{rng:()=>.76}).result).toBe('success');
 expect(p.luck).toEqual({risk:0,break:8,extreme:0});
});
it('insufficient guard leaves gear and currency intact; unguarded +12 can break',()=>{
 const {p,eq}=fresh();eq.enhanceLevel=12;p.inventory.genesis=5;const before=E.serialize(p);
 expect(()=>E.enhance(p,eq.id,{guard:true})).toThrow();expect(E.serialize(p)).toBe(before);
 expect(E.enhance(p,eq.id,{rng:()=>.99}).result).toBe('destroyed');expect(p.equipment.weapon).toBeNull();
});
it('elite warning precedes spawn at the warned position',()=>{
 const c=new E.Combat(E.createPlayer(),'map_1',()=>0);c.update(178);
 const warning=c.drainEvents().find(e=>e.type==='eliteWarning')!;expect(warning.type).toBe('eliteWarning');
 c.update(3);const event=c.drainEvents().find(e=>e.type==='eliteSpawn');
 expect(event).toMatchObject({eliteId:warning.eliteId,x:warning.x,y:warning.y});
});
it('boss drops high gems and purple-or-better gear',()=>{
 const rng=E.seededRng(9);
 for(let i=0;i<100;i++){
 const d=E.rollLoot('map_3_boss','map_3','hell','online',rng);
 expect(d.items.some(e=>e.kind==='equipment'&&['purple','gold'].includes(e.quality))).toBe(true);
 expect(d.items.some(e=>e.kind==='gem'&&['evernight','genesis'].includes(e.id)&&e.count>=3&&e.count<=5)).toBe(true);
 }
});
it('ground beams belong only to colored equipment, gems glow on their surface',()=>{
 const gem=E.stackItem('genesis');
 expect(E.dropAppearance(gem)).toEqual({beam:'none',surfaceGlow:'subtle'});
 expect(E.batchBeam([gem,E.stackItem('guard')])).toBe('none');
 for(const quality of ['white','blue','purple','gold'] as const){
   const eq=E.createEquipment('map_1_helmet',quality,()=>0);
   expect(E.batchBeam([eq,gem])).toBe(quality==='white'?'none':quality);
 }
});
it('manual pickup awards currency on kill and equipment only on collection',()=>{
 const player=E.createPlayer(), fight=new E.Combat(player,'map_1',()=>0,'manual');
 fight.spawnMonster('map_1_mob_1',1,0);fight.playerAttack();fight.castSkill('star_burst');
 const kill=fight.drainEvents().find(event=>event.type==='kill');
 if(!kill || kill.type!=='kill')throw new Error('Expected kill');
 expect(player.gold).toBe(kill.drops.gold);expect(player.bag).toHaveLength(0);
 E.applyDrops(player,{...E.emptyDrops(),items:kill.drops.items});
 expect(player.bag).toHaveLength(1);expect(player.gold).toBe(kill.drops.gold);
});
