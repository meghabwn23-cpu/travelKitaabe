// Rules for the "Want to visit" list, kept free of React so they can be tested.
// A place is never on both lists: visited always wins.

export type WantEntry = {
  placeId: string;
  /** When it was added (ISO timestamp). */
  addedAt: string;
};

/** Turns whatever was saved into a clean list without duplicates or visited places. */
export function normalizeWant(raw: unknown, visitedIds: Iterable<string>, now: Date = new Date()): WantEntry[] {
  if (!Array.isArray(raw)) return [];
  const visited = new Set(visitedIds);
  const seen = new Set<string>();
  const out: WantEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const { placeId, addedAt } = item as Record<string, unknown>;
    if (typeof placeId !== 'string' || !placeId || seen.has(placeId) || visited.has(placeId)) continue;
    seen.add(placeId);
    out.push({
      placeId,
      addedAt: typeof addedAt === 'string' && !isNaN(Date.parse(addedAt)) ? addedAt : now.toISOString(),
    });
  }
  return out;
}

/** Adds a place unless it is already listed or already visited. */
export function addWant(
  list: WantEntry[],
  placeId: string,
  isVisited: boolean,
  now: Date = new Date(),
): WantEntry[] {
  if (isVisited || list.some((e) => e.placeId === placeId)) return list;
  return [{ placeId, addedAt: now.toISOString() }, ...list];
}

export function removeWant(list: WantEntry[], placeId: string): WantEntry[] {
  return list.some((e) => e.placeId === placeId) ? list.filter((e) => e.placeId !== placeId) : list;
}
