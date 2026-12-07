import { equipmentAttributes, qualityWeight } from './item';
import { nonNegative } from './random';
import type { Player, DerivedStats, Equipment, Drops, Slot } from './types';
export const MAX_LEVEL = 500;
export const slots: Slot[] = ['weapon', 'helmet', 'armor', 'pants', 'boots'];
export function createPlayer(): Player {
  return { level: 1, exp: 0, freePoints: 0, stats: { strength: 10, agility: 10, vitality: 10, intelligence: 10 },
    gold: 0, inventory: {}, bag: [], equipment: { weapon: null, helmet: null, armor: null, pants: null, boots: null },
    luck: { risk: 0, break: 0, extreme: 0 }, dailyBoss: { day: '', attempts: 0 }, highestMap: 'map_1', nextItemId: 1 };
}
export function expToNextLevel(level: number): number {
  if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL) throw new RangeError('Invalid level');
  return Math.round(120 * 1.03 ** (level - 1));
}
export function gainExp(player: Player, amount: number): number[] {
  nonNegative(amount, 'exp');
  const levels: number[] = [];
  if (player.level === MAX_LEVEL) return levels;
  player.exp += amount;
  while (player.level < MAX_LEVEL && player.exp >= expToNextLevel(player.level)) {
    player.exp -= expToNextLevel(player.level);
    player.level++; player.freePoints += 5; levels.push(player.level);
  }
  if (player.level === MAX_LEVEL) player.exp = 0;
  return levels;
}
export function allocatePoints(player: Player, stat: keyof Player['stats'], points: number): void {
  if (!(stat in player.stats) || !Number.isSafeInteger(points) || points <= 0 || points > player.freePoints) throw new RangeError('Invalid allocation');
  player.freePoints -= points; player.stats[stat] += points;
}
export function deriveStats(player: Player): DerivedStats {
  let attack = player.stats.strength * 1.2, defense = player.stats.agility * .8, qualityPower = 0;
  const bonuses = { attackPercent: 0, defensePercent: 0, critChance: 0, lifeSteal: 0 };
  for (const slot of slots) {
    const eq = player.equipment[slot]; if (!eq) continue;
    const attrs = equipmentAttributes(eq); attack += attrs.attack; defense += attrs.defense;
    qualityPower += qualityWeight[eq.quality];
    for (const a of eq.affixes) bonuses[a.stat] += a.value;
  }
  attack *= 1 + bonuses.attackPercent; defense *= 1 + bonuses.defensePercent;
  const maxHp = player.stats.vitality * 10 + player.level * 5;
  return { attack, defense, maxHp, attackSpeed: Math.min(2.5, player.stats.agility / 50),
    critChance: Math.min(.5, player.stats.agility / 200 + bonuses.critChance), lifeSteal: Math.min(1, bonuses.lifeSteal),
    power: attack + defense + maxHp / 10 + qualityPower };
}
export function equip(player: Player, id: string): Equipment | null {
  const index = player.bag.findIndex(e => e.id === id);
  const item = player.bag[index];
  if (!item || item.level > player.level) throw new Error('Equipment unavailable or level too low');
  const previous = player.equipment[item.slot];
  player.bag.splice(index, 1); if (previous) player.bag.push(previous);
  player.equipment[item.slot] = item;
  return previous;
}
export function applyDrops(player: Player, drops: Drops): number[] {
  player.gold += drops.gold;
  for (const item of drops.items) {
    if (item.kind === 'equipment') player.bag.push({ ...item, attrs: { ...item.attrs }, affixes: item.affixes.map(a => ({ ...a })), id: `e${player.nextItemId++}` });
    else player.inventory[item.id] = (player.inventory[item.id] ?? 0) + item.count;
  }
  return gainExp(player, drops.exp);
}
