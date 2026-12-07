import { dropsConfig, getMap, getMonster } from './config';
import { createEquipment, stackItem, qualityWeight } from './item';
import { integer, random } from './random';
import type { Drops, Difficulty, RNG, DropBeam, DropItem } from './types';
// Ground renderer uses this per item. Batch visualEffect is only a summary.
export function dropAppearance(item: DropItem): { beam: DropBeam; surfaceGlow: 'subtle' | 'none' } {
  const beam = item.kind === 'equipment' && item.quality !== 'white' ? item.quality : 'none';
  return { beam, surfaceGlow: item.kind === 'gem' ? 'subtle' : 'none' };
}
function brighter(a: DropBeam, b: DropBeam): DropBeam {
  if (a === 'none') return b;
  if (b === 'none') return a;
  return qualityWeight[a] >= qualityWeight[b] ? a : b;
}
export function batchBeam(items: DropItem[]): DropBeam {
  return items.reduce<DropBeam>((beam, item) => brighter(beam, dropAppearance(item).beam), 'none');
}
export function rollLoot(monsterId: string, mapId: string, difficulty: Difficulty = 'easy', mode: 'online' | 'offline' = 'online', rng: RNG = Math.random): Drops {
  const monster = getMonster(monsterId), map = getMap(mapId), table = dropsConfig.tables[monster.dropTableId];
  const multiplier = dropsConfig.difficultyMultipliers[difficulty];
  if (!table || table.mapId !== map.id || !multiplier || !['online', 'offline'].includes(mode)) throw new Error('Invalid drop context');
  const drops: Drops = { items: [], gold: Math.floor(monster.gold * multiplier), exp: Math.floor(monster.exp * multiplier), visualEffect: 'none' };
  const roll = random(rng); let cumulative = 0;
  for (const entry of table.equipment) {
    // Offline has its own distribution: 20% white regardless of elite/boss identity.
    if (mode === 'offline') break;
    cumulative += entry.probability;
    if (roll < cumulative) { drops.items.push(createEquipment(entry.itemIds[integer(rng, 0, entry.itemIds.length - 1)]!, entry.quality, rng)); break; }
  }
  if (mode === 'offline' && roll < .2) drops.items.push(createEquipment(map.equipmentIds[integer(rng, 0, map.equipmentIds.length - 1)]!, 'white', rng));
  if (random(rng) < table.gemChance) {
    const gemId = mode === 'offline' ? 'starlight' : monster.kind === 'boss'
      ? table.gemIds[integer(rng, 2, 3)]! : table.gemIds[integer(rng, 0, 3)]!;
    drops.items.push(stackItem(gemId, mode === 'offline' ? 1 : integer(rng, table.gemCount[0]!, table.gemCount[1]!)));
  }
  drops.visualEffect = batchBeam(drops.items);
  return drops;
}
export function combineDrops(a: Drops, b: Drops): Drops {
  const items = [...a.items];
  for (const item of b.items) {
    if (item.kind === 'equipment') { items.push(item); continue; }
    const match = items.find(i => i.kind !== 'equipment' && i.id === item.id);
    if (match && match.kind !== 'equipment') { const index = items.indexOf(match); items[index] = { ...match, count: match.count + item.count }; }
    else items.push({ ...item });
  }
  const visualEffect = brighter(a.visualEffect, b.visualEffect);
  return { items, gold: a.gold + b.gold, exp: a.exp + b.exp, visualEffect };
}
export function emptyDrops(): Drops { return { items: [], gold: 0, exp: 0, visualEffect: 'none' }; }
