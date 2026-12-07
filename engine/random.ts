import type { RNG } from './types';
export function random(rng: RNG): number {
  const n = rng();
  if (!Number.isFinite(n) || n < 0 || n >= 1) throw new RangeError('rng must return [0, 1)');
  return n;
}
export function integer(rng: RNG, min: number, max: number): number {
  return min + Math.floor(random(rng) * (max - min + 1));
}
export function seededRng(seed: number): RNG {
  let state = seed >>> 0;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}
export function nonNegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${name} must be finite and nonnegative`);
}
