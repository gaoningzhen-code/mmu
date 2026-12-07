import { createEquipment, stackItem } from './item';
import { emptyDrops } from './loot';
import { random, nonNegative } from './random';
import type { Player, Difficulty, RNG } from './types';
export const bossRequirements = { easy: 1000, hard: 3000, hell: 5000 };
/** UTC+8 calendar boundary, independent of host timezone. */
export function dayKey(currentTime: number): string {
  nonNegative(currentTime, 'time'); return new Date(currentTime + 480 * 60000).toISOString().slice(0, 10);
}
export function hasAttemptsLeft(player: Player, currentTime = Date.now()): boolean {
  const day = dayKey(currentTime);
  // Clock rollback cannot open an earlier day's fresh quota.
  return day >= player.dailyBoss.day && (day > player.dailyBoss.day || player.dailyBoss.attempts < 3);
}
export function consumeAttempt(player: Player, currentTime = Date.now()): boolean {
  if (!hasAttemptsLeft(player, currentTime)) return false;
  const day = dayKey(currentTime);
  if (player.dailyBoss.day !== day) player.dailyBoss = { day, attempts: 0 };
  player.dailyBoss.attempts++; return true;
}
export function challengeDailyBoss(player: Player, power: number, difficulty: Difficulty, currentTime = Date.now(), rng: RNG = Math.random) {
  nonNegative(power, 'power');
  const requirement = bossRequirements[difficulty];
  if (!requirement) throw new Error('Unknown difficulty');
  const drops = emptyDrops();
  if (power < requirement || !hasAttemptsLeft(player, currentTime)) return { canChallenge: false, result: 'unavailable' as const, drops };
  const winChance = difficulty === 'easy' ? 1 : Math.min(.98, (difficulty === 'hard' ? .7 : .5) + (power / requirement - 1) * .3);
  const win = random(rng) < winChance;
  // Compute rewards before consuming the attempt so invalid RNG cannot partially charge.
  if (win) {
    const multiplier = difficulty === 'hell' ? 2 : 1;
    drops.items.push(stackItem(difficulty === 'easy' ? 'evernight' : 'genesis', (difficulty === 'easy' ? 2 : 5) * multiplier));
    drops.items.push(stackItem('guard', (difficulty === 'easy' ? 1 : 2) * multiplier));
    const setChance = difficulty === 'easy' ? 0 : difficulty === 'hard' ? .2 : .5;
    if (setChance && random(rng) < setChance) {
      const quality = difficulty === 'hell' || random(rng) < .25 ? 'gold' : 'purple';
      const set = createEquipment('map_2_armor', quality, rng); set.setId = 'star_oath'; set.name = '星誓·' + set.name;
      drops.items.push(set);
    }
    drops.gold = 500 * multiplier; drops.exp = 1000 * multiplier;
    drops.visualEffect = difficulty === 'easy' ? 'purple' : 'gold';
  }
  consumeAttempt(player, currentTime);
  return { canChallenge: true, result: win ? 'win' as const : 'loss' as const, drops };
}
