export type RNG = () => number;
export type Quality = 'white' | 'blue' | 'purple' | 'gold';
export type Slot = 'weapon' | 'helmet' | 'armor' | 'pants' | 'boots';
export type Band = 'risk' | 'break' | 'extreme';
export type Difficulty = 'easy' | 'hard' | 'hell';
export type Attributes = { attack: number; defense: number };
export type Affix = { stat: 'attackPercent' | 'defensePercent' | 'critChance' | 'lifeSteal'; value: number };
export interface Equipment {
  kind: 'equipment'; id: string; templateId: string; name: string; quality: Quality;
  level: number; slot: Slot; attrs: Attributes; affixes: Affix[]; enhanceLevel: number; setId?: string;
}
export interface StackItem {
  kind: 'gem' | 'guard' | 'material'; id: string; name: string; quality: Quality;
  level: number; attrs: Attributes; count: number;
}
export type DropItem = Equipment | StackItem;
export type DropBeam = Exclude<Quality, 'white'> | 'none';
export interface Drops { items: DropItem[]; gold: number; exp: number; visualEffect: DropBeam }
export interface Player {
  level: number; exp: number; freePoints: number;
  stats: { strength: number; agility: number; vitality: number; intelligence: number };
  gold: number; inventory: Record<string, number>; bag: Equipment[];
  equipment: Record<Slot, Equipment | null>;
  luck: Record<Band, number>; dailyBoss: { day: string; attempts: number };
  highestMap: string; nextItemId: number;
}
export interface DerivedStats {
  attack: number; defense: number; maxHp: number; attackSpeed: number;
  critChance: number; lifeSteal: number; power: number;
}
