import { eventConfigs } from './config';
import { stackItem } from './item';
import { batchBeam, emptyDrops, rollLoot } from './loot';
import { deriveStats } from './player';
import { nonNegative } from './random';
import type { Player, RNG, Drops } from './types';
function config(eventId: string) {
  const event = eventConfigs.find(e => e.id === eventId);
  if (!event) throw new Error('Unknown event'); return event;
}
function cronMatch(field: string, value: number): boolean {
  if (field === '*') return true;
  if (/^\*\/\d+$/.test(field)) { const step = Number(field.slice(2)); return step > 0 && value % step === 0; }
  if (/^\d+(,\d+)*$/.test(field)) return field.split(',').map(Number).includes(value);
  throw new Error(`Unsupported cron field: ${field}`);
}
/** Supports '*', step and comma-separated integer fields in five-field cron.
 * Uses configured UTC offset; event windows are half-open [start, end).
 */
export function eventWindow(eventId: string, currentTime: number): number | null {
  nonNegative(currentTime, 'time'); const c = config(eventId), fields = c.cron.split(' ');
  if (fields.length !== 5) throw new Error('Expected five-field cron');
  const minute = Math.floor(currentTime / 60000) * 60000;
  for (let i = 0; i <= Math.ceil(c.durationSeconds / 60); i++) {
    const start = minute - i * 60000;
    if (currentTime >= start + c.durationSeconds * 1000) continue;
    const d = new Date(start + c.timezoneOffsetMinutes * 60000);
    if (cronMatch(fields[0]!, d.getUTCMinutes()) && cronMatch(fields[1]!, d.getUTCHours()) && cronMatch(fields[3]!, d.getUTCMonth() + 1)) {
      const dom = cronMatch(fields[2]!, d.getUTCDate()), dow = cronMatch(fields[4]!, d.getUTCDay());
      // Standard cron: when both day fields are constrained, either may match.
      if (fields[2] !== '*' && fields[4] !== '*' ? dom || dow : dom && dow) return start;
    }
  }
  return null;
}
export function isEventActive(eventId: string, currentTime: number): boolean { return eventWindow(eventId, currentTime) !== null; }
/** One controller per player/session. Tracks claimed windows and ordered waves. */
export class EventController {
  private session: { id: string; window: number; wave: number; complete: boolean } | null = null;
  private claimed = new Map<string, number>();
  constructor(private player: Player, private rng: RNG = Math.random) {}
  startEvent(eventId: string, currentTime = Date.now()) {
    const c = config(eventId), window = eventWindow(eventId, currentTime);
    if (window === null || this.player.level < c.requiredLevel || deriveStats(this.player).power < c.requiredPower) throw new Error('Event entry unavailable');
    if (this.session && !this.session.complete) {
      const old = config(this.session.id);
      if (currentTime < this.session.window + old.durationSeconds * 1000) throw new Error('Event already in progress');
    }
    if ((this.claimed.get(eventId) ?? -1) >= window) throw new Error('Window already claimed');
    this.session = { id: eventId, window, wave: 0, complete: false };
    return { eventId, waves: c.waves.map(w => ({ ...w, monsterIds: [...w.monsterIds] })), bossId: c.bossId };
  }
  private active(currentTime: number) {
    const s = this.session;
    if (!s || s.complete || currentTime < s.window || currentTime >= s.window + config(s.id).durationSeconds * 1000) throw new Error('No active event session');
    return s;
  }
  completeWave(waveId: string, currentTime = Date.now()): Drops {
    const s = this.active(currentTime), c = config(s.id), wave = c.waves[s.wave];
    if (!wave || wave.id !== waveId) throw new Error('Waves must be completed once and in order');
    const monsterMap = wave.dropMonsterId.split('_').slice(0, 2).join('_');
    const rewards = rollLoot(wave.dropMonsterId, monsterMap, 'easy', 'online', this.rng);
    s.wave++; return rewards;
  }
  completeEvent(currentTime = Date.now()): Drops {
    const s = this.active(currentTime), c = config(s.id);
    if (s.wave !== c.waves.length) throw new Error('Unfinished waves');
    const drops = emptyDrops();
    for (const [id, count] of Object.entries(c.finalRewards)) drops.items.push(stackItem(id, count));
    drops.visualEffect = batchBeam(drops.items); s.complete = true; this.claimed.set(s.id, s.window); return drops;
  }
}
