import { enhanceConfig } from './config';
import { random } from './random';
import { slots } from './player';
import type { Band, Player, RNG } from './types';
export interface EnhanceResult {
  result: 'success' | 'downgrade' | 'reset' | 'destroyed'; levelBefore: number; levelAfter: number;
  luckBefore: Player['luck']; luckAfter: Player['luck']; gemConsumed: { type: string; count: number }; guardUsed: boolean;
}
export function enhancementRule(target: number) {
  const config = enhanceConfig.levels.find(l => l.targetLevel === target);
  if (!config) throw new RangeError('Target enhancement must be 1..15');
  return config;
}
export function successRate(target: number, luck: Player['luck']): number {
  const c = enhancementRule(target);
  const bonus = c.band === 'safe' ? 0 : Math.min(enhanceConfig.maxLuckBonus, luck[c.band as Band] * enhanceConfig.luckBonusPerPoint);
  return Math.min(1, c.successRate + bonus);
}
export function enhance(player: Player, equipmentId: string, options: { guard?: boolean; rng?: RNG } = {}): EnhanceResult {
  const item = player.bag.find(e => e.id === equipmentId) ?? slots.map(s => player.equipment[s]).find(e => e?.id === equipmentId);
  if (!item || !Number.isInteger(item.enhanceLevel) || item.enhanceLevel < 0) throw new Error('Invalid equipment');
  const c = enhancementRule(item.enhanceLevel + 1);
  if ((player.inventory[c.gemType] ?? 0) < c.gemCount) throw new Error('Insufficient gems');
  const guardUsed = options.guard === true;
  if (guardUsed && (player.inventory.guard ?? 0) < 1) throw new Error('Missing 星盾符');
  const rng = options.rng ?? Math.random, levelBefore = item.enhanceLevel, luckBefore = { ...player.luck };
  let result: EnhanceResult['result'] = 'success', levelAfter = c.targetLevel;
  if (random(rng) >= successRate(c.targetLevel, player.luck)) {
    if (c.failure === 'downgrade') { result = 'downgrade'; levelAfter = levelBefore - 1; }
    else if (c.failure === 'breakOrReset' || c.failure === 'destroy') {
      const destroyed = c.destroyChance === 1 || random(rng) < c.destroyChance;
      result = destroyed && !guardUsed ? 'destroyed' : 'reset'; levelAfter = result === 'destroyed' ? 0 : 7;
    }
  }
  // Commit only after all validation and RNG draws succeed.
  player.inventory[c.gemType] = (player.inventory[c.gemType] ?? 0) - c.gemCount;
  if (guardUsed) player.inventory.guard!--;
  if (c.band !== 'safe') player.luck[c.band as Band] = result === 'success' ? 0 : player.luck[c.band as Band] + enhanceConfig.luckPerFailure;
  if (result === 'destroyed') {
    player.bag = player.bag.filter(e => e.id !== equipmentId);
    for (const slot of slots) if (player.equipment[slot]?.id === equipmentId) player.equipment[slot] = null;
  } else item.enhanceLevel = levelAfter;
  return { result, levelBefore, levelAfter, luckBefore, luckAfter: { ...player.luck }, gemConsumed: { type: c.gemType, count: c.gemCount }, guardUsed };
}
