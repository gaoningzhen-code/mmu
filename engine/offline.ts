import { getMap } from './config';
import { rollLoot, emptyDrops, combineDrops } from './loot';
import { nonNegative } from './random';
import type { RNG } from './types';
export const OFFLINE_CAP_SECONDS = 28800;
/** First 2h: 30%; remaining 6h: 5%. An 8h chest equals 0.9h online. */
export function offlineEquivalentSeconds(seconds: number): number {
  nonNegative(seconds, 'seconds'); const t = Math.min(seconds, OFFLINE_CAP_SECONDS);
  return Math.min(t, 7200) * .3 + Math.max(0, t - 7200) * .05;
}
export function onlineKillCount(seconds: number, level: number, mapId: string): number {
  nonNegative(seconds, 'seconds');
  const map = getMap(mapId);
  if (!Number.isInteger(level) || level < map.requiredLevel || level > 500) throw new RangeError('Invalid level or locked map');
  return Math.floor(seconds / map.secondsPerKill);
}
/** Headless farming budget derived from farm(): time advances and rewards accrue per kill.
 * Uses a fixed benchmark of 1 normal kill / 6s, not an actual combat-victory promise.
 */
export function farmRewards(seconds: number, level: number, mapId: string, mode: 'online' | 'offline', rng: RNG = Math.random) {
  const effective = mode === 'offline' ? offlineEquivalentSeconds(seconds) : seconds;
  const count = onlineKillCount(effective, level, mapId), map = getMap(mapId);
  let rewards = emptyDrops();
  for (let i = 0; i < count; i++) rewards = combineDrops(rewards, rollLoot(map.monsterIds[i % 5]!, mapId, 'easy', mode, rng));
  return { ...rewards, kills: count, secondsUsed: mode === 'offline' ? Math.min(seconds, OFFLINE_CAP_SECONDS) : seconds, equivalentOnlineSeconds: effective };
}
export function calculateOffline(seconds: number, level: number, highestMap: string, rng: RNG = Math.random) {
  return farmRewards(seconds, level, highestMap, 'offline', rng);
}
