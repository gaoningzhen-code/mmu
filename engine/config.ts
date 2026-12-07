import mapData from '../data/maps.json';
import monsterData from '../data/monsters.json';
import itemData from '../data/items.json';
import dropData from '../data/drops.json';
import enhanceData from '../data/enhance.json';
import eventData from '../data/events.json';
import type { Attributes, Quality, Slot, Affix, Difficulty } from './types';
export interface ItemTemplate {
  id: string; name: string; kind: 'equipment' | 'gem' | 'guard' | 'material';
  quality: Quality; level: number; slot?: Slot; attrs: Attributes; affixPool: Affix['stat'][];
}
export interface MonsterTemplate {
  id: string; name: string; kind: 'normal' | 'elite' | 'boss'; level: number;
  hp: number; attack: number; defense: number; exp: number; gold: number; dropTableId: string;
}
export const maps = mapData;
export const monsters = monsterData as MonsterTemplate[];
export const itemTemplates = itemData as ItemTemplate[];
export const dropsConfig = dropData as {
  difficultyMultipliers: Record<Difficulty, number>;
  tables: Record<string, { mapId: string; monsterId: string;
    equipment: { itemIds: string[]; quality: Quality; probability: number }[];
    gemChance: number; gemIds: string[]; gemCount: number[] }>;
};
export const enhanceConfig = enhanceData;
export const eventConfigs = eventData;
export function getMap(id: string) {
  const map = maps.find(m => m.id === id);
  if (!map) throw new Error(`Unknown map: ${id}`);
  return map;
}
export function getMonster(id: string): MonsterTemplate {
  const monster = monsters.find(m => m.id === id);
  if (!monster) throw new Error(`Unknown monster: ${id}`);
  return monster;
}
export function getItemTemplate(id: string): ItemTemplate {
  const item = itemTemplates.find(i => i.id === id);
  if (!item) throw new Error(`Unknown item: ${id}`);
  return item;
}
