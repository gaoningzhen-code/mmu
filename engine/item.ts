import { getItemTemplate } from './config';
import { integer } from './random';
import type { Equipment, Quality, RNG, StackItem } from './types';
export const qualityWeight: Record<Quality, number> = { white: 0, blue: 25, purple: 100, gold: 300 };
const qualityScale: Record<Quality, number> = { white: 1, blue: 1.25, purple: 1.6, gold: 2 };
export function createEquipment(templateId: string, quality: Quality = 'white', rng: RNG = Math.random): Equipment {
  const t = getItemTemplate(templateId);
  if (t.kind !== 'equipment' || !t.slot || !(quality in qualityWeight)) throw new Error('Invalid equipment template or quality');
  const pool = [...t.affixPool];
  const count = integer(rng, 1, quality === 'gold' ? 3 : quality === 'purple' ? 2 : 1);
  const affixes: Equipment['affixes'] = [];
  for (let i = 0; i < count && pool.length; i++) {
    const stat = pool.splice(integer(rng, 0, pool.length - 1), 1)[0]!;
    affixes.push({ stat, value: stat === 'critChance' ? .03 : stat === 'lifeSteal' ? .02 : .05 });
  }
  return { kind: 'equipment', id: templateId, templateId, name: t.name, quality, slot: t.slot,
    level: t.level, attrs: { attack: t.attrs.attack * qualityScale[quality], defense: t.attrs.defense * qualityScale[quality] },
    affixes, enhanceLevel: 0 };
}
export function stackItem(id: string, count = 1): StackItem {
  const t = getItemTemplate(id);
  if (t.kind === 'equipment' || !Number.isSafeInteger(count) || count < 1) throw new Error('Invalid stack');
  return { kind: t.kind, id, name: t.name, quality: t.quality, level: t.level, attrs: { ...t.attrs }, count };
}
export function equipmentAttributes(item: Equipment) {
  const multiplier = 1 + .05 * item.enhanceLevel;
  return { attack: item.attrs.attack * multiplier, defense: item.attrs.defense * multiplier };
}
export function equipmentPower(item: Equipment): number {
  const attrs = equipmentAttributes(item);
  const attackBonus = item.affixes.filter(a => a.stat === 'attackPercent').reduce((n, a) => n + a.value, 0);
  const defenseBonus = item.affixes.filter(a => a.stat === 'defensePercent').reduce((n, a) => n + a.value, 0);
  return attrs.attack * (1 + attackBonus) + attrs.defense * (1 + defenseBonus) + qualityWeight[item.quality];
}
export function compareEquipment(current: Equipment | null, candidate: Equipment) {
  if (current && current.slot !== candidate.slot) throw new Error('Equipment slots must match');
  const powerDelta = equipmentPower(candidate) - (current ? equipmentPower(current) : 0);
  return { powerDelta, verdict: powerDelta > 0 ? 'better' as const : powerDelta < 0 ? 'worse' as const : 'equal' as const,
    better: powerDelta > 0 };
}
