import { getItemTemplate, getMap } from './config';
import { expToNextLevel, slots } from './player';
import type { Player, Equipment } from './types';
function record(value: unknown): asserts value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid save object');
}
function number(value: unknown, min = 0, max = Number.MAX_SAFE_INTEGER, integer = true): asserts value is number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max || (integer && !Number.isSafeInteger(value))) throw new Error('Invalid save number');
}
function exact(value: Record<string, unknown>, keys: string[]) {
  if (Object.keys(value).length !== keys.length || keys.some(k => !Object.hasOwn(value, k))) throw new Error('Invalid save fields');
}
function validateEquipment(value: unknown): asserts value is Equipment {
  record(value);
  const required = ['kind','id','templateId','name','quality','level','slot','attrs','affixes','enhanceLevel'];
  exact(value, value.setId === undefined ? required : [...required, 'setId']);
  if (value.kind !== 'equipment' || typeof value.id !== 'string' || !/^e[1-9]\d*$/.test(value.id) || typeof value.templateId !== 'string' || typeof value.name !== 'string') throw new Error('Invalid equipment identity');
  const template = getItemTemplate(value.templateId);
  if (template.kind !== 'equipment' || template.slot !== value.slot || !['white','blue','purple','gold'].includes(String(value.quality))) throw new Error('Invalid equipment template');
  number(value.level, 1, 500); number(value.enhanceLevel, 0, 15);
  if (value.level !== template.level) throw new Error('Invalid equipment level');
  record(value.attrs); exact(value.attrs, ['attack','defense']); number(value.attrs.attack, 0, 1e9, false); number(value.attrs.defense, 0, 1e9, false);
  if (!Array.isArray(value.affixes) || value.affixes.length < 1 || value.affixes.length > 3) throw new Error('Invalid affixes');
  const seen = new Set<string>();
  for (const affix of value.affixes) {
    record(affix); exact(affix, ['stat','value']);
    if (!['attackPercent','defensePercent','critChance','lifeSteal'].includes(String(affix.stat)) || seen.has(String(affix.stat))) throw new Error('Invalid affix stat');
    seen.add(String(affix.stat)); number(affix.value, 0, 1, false);
  }
  if (value.setId !== undefined && value.setId !== 'star_oath') throw new Error('Invalid set');
}
function validatePlayer(value: unknown): asserts value is Player {
  record(value); exact(value, ['level','exp','freePoints','stats','gold','inventory','bag','equipment','luck','dailyBoss','highestMap','nextItemId']);
  number(value.level, 1, 500); number(value.exp); number(value.freePoints); number(value.gold); number(value.nextItemId, 1);
  if (value.exp >= expToNextLevel(value.level) || (value.level === 500 && value.exp !== 0)) throw new Error('Unsettled experience');
  record(value.stats); exact(value.stats, ['strength','agility','vitality','intelligence']);
  for (const n of Object.values(value.stats)) number(n, 10);
  if (Object.values(value.stats).reduce<number>((sum,n) => sum + (n as number), 0) + value.freePoints !== 40 + (value.level - 1) * 5) throw new Error('Invalid point budget');
  record(value.luck); exact(value.luck, ['risk','break','extreme']);
  for (const luck of Object.values(value.luck)) number(luck);
  record(value.dailyBoss); exact(value.dailyBoss, ['day','attempts']); number(value.dailyBoss.attempts, 0, 3);
  const day = value.dailyBoss.day;
  if (typeof day !== 'string' || (day !== '' && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || new Date(day).toISOString().slice(0,10) !== day)) || (day === '' && value.dailyBoss.attempts !== 0)) throw new Error('Invalid daily quota');
  if (typeof value.highestMap !== 'string' || getMap(value.highestMap).requiredLevel > value.level) throw new Error('Invalid map');
  record(value.inventory);
  for (const [id,count] of Object.entries(value.inventory)) { if (getItemTemplate(id).kind === 'equipment') throw new Error('Equipment in material inventory'); number(count); }
  record(value.equipment); exact(value.equipment, slots);
  if (!Array.isArray(value.bag)) throw new Error('Invalid bag');
  const seen = new Set<string>();
  const checkId = (eq: Equipment) => {
    if (seen.has(eq.id) || Number(eq.id.slice(1)) >= (value.nextItemId as number)) throw new Error('Duplicate or invalid equipment id');
    seen.add(eq.id);
  };
  for (const eq of value.bag) { validateEquipment(eq); checkId(eq); }
  for (const [slot,eq] of Object.entries(value.equipment)) {
    if (eq === null) continue; validateEquipment(eq); checkId(eq);
    if (eq.slot !== slot || eq.level > value.level) throw new Error('Invalid equipped slot or level');
  }
}
export function serialize(player: Player): string { validatePlayer(player); return JSON.stringify({ version: 1, player }); }
export function deserialize(json: string): Player {
  if (json.length > 20_000_000) throw new Error('Save too large');
  const data: unknown = JSON.parse(json); record(data); exact(data, ['version','player']);
  if (data.version !== 1) throw new Error('Unsupported save version');
  validatePlayer(data.player); return data.player;
}
