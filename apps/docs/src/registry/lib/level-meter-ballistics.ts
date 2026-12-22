export const LEVEL_METER_RELEASE_DB_PER_SECOND = 24;
export const LEVEL_METER_PEAK_HOLD_MS = 1000;

export type LevelMeterRange = { minDb: number; maxDb: number };

export type LevelMeterReading = { levelDb: number; peakDb: number; peakHeldUntilMs: number };

export function clampLevelDb(levelDb: number, { minDb, maxDb }: LevelMeterRange) {
  if (Number.isNaN(levelDb)) return minDb;
  return Math.min(maxDb, Math.max(minDb, levelDb));
}

export function levelMeterFraction(levelDb: number, scale: LevelMeterRange) {
  const span = scale.maxDb - scale.minDb;
  if (!(span > 0)) return 0;
  return (clampLevelDb(levelDb, scale) - scale.minDb) / span;
}

/**
 * How far each tick is from every tick that matters more: both ends first, then whichever splits the widest gap left.
 * Labels that need more room than that stay hidden, and the ones still drawn never touch.
 */
export function levelMeterTickRooms(positions: readonly number[]): number[] {
  const rooms = positions.map(() => 1);
  const drawn: number[] = [];
  const roomAt = (position: number) => Math.min(1, ...drawn.map((other) => Math.abs(position - other)));
  const loudestFirst = positions.map((position, index) => ({ position, index })).sort((a, b) => b.position - a.position);
  const waiting = new Set(loudestFirst);

  for (const end of [loudestFirst[0], loudestFirst.at(-1)]) draw(end);
  while (waiting.size > 0) draw([...waiting].reduce((best, tick) => (roomAt(tick.position) > roomAt(best.position) ? tick : best)));
  return rooms;

  function draw(tick: (typeof loudestFirst)[number] | undefined) {
    if (!tick || !waiting.delete(tick)) return;
    rooms[tick.index] = roomAt(tick.position);
    drawn.push(tick.position);
  }
}

export function advanceLevelMeterReading(
  reading: LevelMeterReading,
  targetDb: number,
  elapsedMs: number,
  nowMs: number,
  scale: LevelMeterRange,
): LevelMeterReading {
  const target = clampLevelDb(targetDb, scale);
  const fallDb = (LEVEL_METER_RELEASE_DB_PER_SECOND * Math.max(0, elapsedMs)) / 1000;
  const levelDb = Math.max(target, reading.levelDb - fallDb);
  if (levelDb >= reading.peakDb) return { levelDb, peakDb: levelDb, peakHeldUntilMs: nowMs + LEVEL_METER_PEAK_HOLD_MS };
  const peakDb = nowMs < reading.peakHeldUntilMs ? reading.peakDb : Math.max(levelDb, reading.peakDb - fallDb);
  return { levelDb, peakDb, peakHeldUntilMs: reading.peakHeldUntilMs };
}

export function levelMeterReadingSettled(reading: LevelMeterReading, targetDb: number, scale: LevelMeterRange) {
  return reading.levelDb === clampLevelDb(targetDb, scale) && reading.peakDb === reading.levelDb;
}
