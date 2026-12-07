import { createPlayer, applyDrops, equip, allocatePoints, deriveStats, slots, gainExp, expToNextLevel, equipmentPower, farmRewards, calculateOffline, enhance, enhancementRule, challengeDailyBoss, seededRng, rollLoot } from '../engine';
import { maps } from '../engine/config';
const seed = Number(process.argv[2] ?? 42);
for (const [profile, sessions] of [['普通',10],['肝帝',30],['佛系',0]] as const) {
  const p = createPlayer(), rng = seededRng(seed);
  // The boss-only cohort starts at the entry threshold so all 21 encounters are playable.
  if (!sessions) {
    while (deriveStats(p).power < 1000) {
      gainExp(p,expToNextLevel(p.level)); allocatePoints(p,'strength',p.freePoints);
    }
    p.highestMap = maps.filter(m => m.requiredLevel <= p.level).at(-1)!.id;
    console.log('佛系挑战起点', p.level, '级，战力', deriveStats(p).power);
  }
  let attempts = 0;
  function town() {
    if (p.freePoints) allocatePoints(p,'strength',p.freePoints);
    p.highestMap = maps.filter(m => m.requiredLevel <= p.level).at(-1)!.id;
    for (const slot of slots) {
      const current = p.equipment[slot];
      const best = p.bag.filter(e=>e.slot===slot && e.level<=p.level).sort((a,b)=>equipmentPower(b)-equipmentPower(a))[0];
      if (best && (!current || (!current.enhanceLevel && equipmentPower(best)>equipmentPower(current)))) equip(p,best.id);
    }
    // A conservative player invests in two pieces and banks the remaining stones.
    for (const slot of ['weapon','armor'] as const) {
      const e=p.equipment[slot]; if (!e) continue;
      while(e.enhanceLevel<9) {
        const rule=enhancementRule(e.enhanceLevel+1);
        if ((p.inventory[rule.gemType]??0)<rule.gemCount) break;
        enhance(p,e.id,{rng});
      }
    }
    p.bag=[];
  }
  for(let day=0;day<7;day++) {
    applyDrops(p,calculateOffline(28800,p.level,p.highestMap,rng)); town();
    for(let i=0;i<sessions;i++) { applyDrops(p,farmRewards(600,p.level,p.highestMap,'online',rng)); town(); }
    if (!sessions) for(let i=0;i<3;i++) {
      const battle=challengeDailyBoss(p,deriveStats(p).power,'easy',Date.UTC(2026,11,7+day),rng);
      if(battle.canChallenge) attempts++;
      applyDrops(p,battle.drops); town();
    }
  }
  const levels=slots.map(s=>p.equipment[s]?.enhanceLevel??0);
  console.log(profile,{level:p.level,gold:p.gold,highest:Math.max(...levels),plus9:levels.filter(n=>n===9).length,gems:Object.fromEntries(['starlight','dawn','evernight','genesis'].map(k=>[k,p.inventory[k]??0])),bossAttempts:attempts});
  if(profile==='普通' && (p.level<150 || p.level>200 || levels.filter(n=>n===9).length<1)) process.exitCode=1;
}
// Replacement benchmark: same map and gold quality, any slot, 1000 normal kills/day.
const waits:number[]=[], rng=seededRng(seed);
for(let sample=0;sample<200;sample++) {
  let kills=0;
  do { kills++; } while(!rollLoot('map_4_mob_1','map_4','easy','online',rng).items.some(e=>e.kind==='equipment'&&e.quality==='gold'));
  waits.push(kills/1000);
}
console.log('同图金装替换平均天数（任意部位，未重新强化）',waits.reduce((a,b)=>a+b)/waits.length);
