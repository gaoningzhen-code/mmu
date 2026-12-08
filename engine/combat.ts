import { getMap, getMonster, monsters } from './config';
import { rollLoot } from './loot';
import { applyDrops, deriveStats } from './player';
import { nonNegative, random } from './random';
import type { Drops, DropItem, Player, RNG } from './types';
export type AIState = 'patrol' | 'discovered' | 'chase' | 'attack' | 'dead';
export interface Entity {
  id: string; templateId?: string; x: number; y: number; hp: number; maxHp: number;
  attack: number; defense: number; attackRange: number; moveSpeed: number;
  attackCooldown: number; cooldownRemaining: number; state: AIState;
  patrolRemaining: number; patrolX: number; patrolY: number;
}
export type CombatEvent =
  | { type: 'kill'; monsterId: string; drops: Drops }
  | { type: 'levelup'; newLevel: number }
  | { type: 'eliteWarning'; eliteId: string; x: number; y: number; seconds: number }
  | { type: 'eliteSpawn'; eliteId: string; x: number; y: number }
  | { type: 'lootDrop'; items: DropItem[]; x: number; y: number };
export const FIXED_STEP = .05;
export function calculateDamage(attack: number, defense: number, critical = false): number {
  nonNegative(attack, 'attack'); nonNegative(defense, 'defense');
  return Math.max(1, Math.floor(Math.max(1, attack - defense) * (critical ? 1.5 : 1)));
}
const distance = (a: Entity, b: Entity) => Math.hypot(a.x - b.x, a.y - b.y);
export class Combat {
  readonly hero: Entity;
  readonly entities = new Map<string, Entity>();
  private events: CombatEvent[] = [];
  private accumulator = 0;
  private direction = { x: 0, y: 0 };
  private skillCooldown = 0;
  private nextId = 1;
  private eliteRemaining: number;
  private warning: { eliteId: string; x: number; y: number } | null = null;
  constructor(readonly player: Player, readonly mapId: string, private rng: RNG = Math.random, private pickup: 'automatic' | 'manual' = 'automatic') {
    const map = getMap(mapId);
    if (player.level < map.requiredLevel) throw new Error('Map locked');
    const s = deriveStats(player);
    this.hero = { id: 'player', x: 0, y: 0, hp: s.maxHp, maxHp: s.maxHp, attack: s.attack, defense: s.defense,
      attackRange: 2, moveSpeed: 4, attackCooldown: 1 / s.attackSpeed, cooldownRemaining: 0,
      state: 'patrol', patrolRemaining: 0, patrolX: 0, patrolY: 0 };
    this.eliteRemaining = this.eliteInterval();
  }
  private eliteInterval() { return 180 + random(this.rng) * 120; }
  private emit(event: CombatEvent) { this.events.push(event); }
  drainEvents(): CombatEvent[] { const events = this.events; this.events = []; return events; }
  spawnMonster(monsterId: string, x: number, y: number): Entity {
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new RangeError('Invalid coordinates');
    const map = getMap(this.mapId), t = getMonster(monsterId);
    if (!map.monsterIds.includes(monsterId) && map.bossId !== monsterId) throw new Error('Monster does not belong to map');
    const entity: Entity = { id: `monster_${this.nextId++}`, templateId: monsterId, x, y, hp: t.hp, maxHp: t.hp,
      attack: t.attack, defense: t.defense, attackRange: 1.5, moveSpeed: 2, attackCooldown: 1,
      cooldownRemaining: 0, state: 'patrol', patrolRemaining: 0, patrolX: 0, patrolY: 0 };
    this.entities.set(entity.id, entity); return entity;
  }
  playerMove(dx: number, dy: number): void {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) throw new RangeError('Invalid direction');
    const length = Math.hypot(dx, dy), scale = length > 1 ? 1 / length : 1;
    this.direction = { x: dx * scale, y: dy * scale };
  }
  private refreshHero() {
    const s = deriveStats(this.player), hero = this.hero;
    hero.hp = Math.min(s.maxHp, hero.hp + Math.max(0, s.maxHp - hero.maxHp));
    hero.maxHp = s.maxHp; hero.attack = s.attack; hero.defense = s.defense;
    hero.attackCooldown = s.attackSpeed > 0 ? 1 / s.attackSpeed : Infinity;
  }
  playerAttack(): boolean {
    if (this.hero.hp <= 0 || this.hero.cooldownRemaining > 1e-9) return false;
    this.refreshHero();
    const target = [...this.entities.values()].filter(e => e.hp > 0 && distance(e, this.hero) < this.hero.attackRange)
      .sort((a, b) => distance(a, this.hero) - distance(b, this.hero))[0];
    if (!target || !Number.isFinite(this.hero.attackCooldown)) return false;
    this.hero.cooldownRemaining = this.hero.attackCooldown; this.hit(target, 1); return true;
  }
  castSkill(skillId: string): boolean {
    if (skillId !== 'star_burst') throw new Error('Unknown skill');
    if (this.hero.hp <= 0 || this.skillCooldown > 1e-9) return false;
    this.refreshHero(); this.skillCooldown = 8;
    for (const entity of [...this.entities.values()]) if (entity.hp > 0 && distance(entity, this.hero) < 5) this.hit(entity, 1.8);
    return true;
  }
  private hit(target: Entity, multiplier: number) {
    const stats = deriveStats(this.player);
    const damage = calculateDamage(this.hero.attack * multiplier, target.defense, random(this.rng) < stats.critChance);
    const actual = Math.min(target.hp, damage); target.hp -= actual;
    this.hero.hp = Math.min(this.hero.maxHp, this.hero.hp + actual * stats.lifeSteal);
    if (target.hp <= 0 && target.state !== 'dead') {
      target.state = 'dead'; this.entities.delete(target.id);
      const drops = rollLoot(target.templateId!, this.mapId, 'easy', 'online', this.rng);
      // Rewards are applied here once; consumers use events for presentation only.
      const levels = applyDrops(this.player, this.pickup === 'manual' ? { ...drops, items: [] } : drops);
      this.emit({ type: 'kill', monsterId: target.templateId!, drops });
      this.emit({ type: 'lootDrop', items: drops.items, x: target.x, y: target.y });
      for (const newLevel of levels) this.emit({ type: 'levelup', newLevel });
      this.refreshHero();
    }
  }
  update(dt: number): void {
    nonNegative(dt, 'dt');
    if (dt > 600) throw new RangeError('Use updates of at most 600 seconds');
    this.accumulator += dt;
    while (this.accumulator + 1e-10 >= FIXED_STEP) {
      this.accumulator = Math.max(0, this.accumulator - FIXED_STEP); this.step(FIXED_STEP);
    }
  }
  private step(dt: number) {
    if (this.hero.hp <= 0) { this.hero.state = 'dead'; return; }
    this.refreshHero();
    this.hero.cooldownRemaining = Math.max(0, this.hero.cooldownRemaining - dt);
    this.skillCooldown = Math.max(0, this.skillCooldown - dt);
    this.hero.x += this.direction.x * this.hero.moveSpeed * dt;
    this.hero.y += this.direction.y * this.hero.moveSpeed * dt;
    for (const e of this.entities.values()) {
      if (e.hp <= 0) continue;
      e.cooldownRemaining = Math.max(0, e.cooldownRemaining - dt);
      const d = distance(e, this.hero);
      if (e.state === 'patrol' && d < 10) { e.state = 'discovered'; continue; }
      if (e.state !== 'patrol') {
        if (d >= 15) e.state = 'patrol';
        else if (d < e.attackRange) {
          e.state = 'attack';
          if (e.cooldownRemaining <= 1e-9) {
            this.hero.hp = Math.max(0, this.hero.hp - calculateDamage(e.attack, this.hero.defense));
            e.cooldownRemaining = e.attackCooldown;
            if (this.hero.hp === 0) { this.hero.state = 'dead'; break; }
          }
        } else {
          e.state = 'chase'; const move = Math.min(e.moveSpeed * dt, Math.max(0, d - e.attackRange + .01));
          e.x += (this.hero.x - e.x) / d * move; e.y += (this.hero.y - e.y) / d * move;
        }
      }
      if (e.state === 'patrol') {
        e.patrolRemaining -= dt;
        if (e.patrolRemaining <= 0) {
          const angle = random(this.rng) * Math.PI * 2;
          e.patrolX = Math.cos(angle); e.patrolY = Math.sin(angle); e.patrolRemaining = 1 + random(this.rng) * 2;
        }
        e.x += e.patrolX * e.moveSpeed * .3 * dt; e.y += e.patrolY * e.moveSpeed * .3 * dt;
      }
    }
    if (this.hero.hp <= 0) return;
    this.eliteRemaining -= dt;
    if (this.eliteRemaining <= 3 && !this.warning) {
      const id = getMap(this.mapId).monsterIds.find(id => monsters.find(m => m.id === id)?.kind === 'elite')!;
      this.warning = { eliteId: id, x: this.hero.x + random(this.rng) * 16 - 8, y: this.hero.y + random(this.rng) * 16 - 8 };
      this.emit({ type: 'eliteWarning', ...this.warning, seconds: 3 });
    }
    if (this.eliteRemaining <= 1e-9 && this.warning) {
      this.spawnMonster(this.warning.eliteId, this.warning.x, this.warning.y);
      this.emit({ type: 'eliteSpawn', ...this.warning }); this.warning = null; this.eliteRemaining = this.eliteInterval();
    }
  }
}
