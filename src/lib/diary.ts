// Rules for the travel diary, kept free of React so they can be tested.

export const NOTE_MAX = 500;

export type VisitRecord = {
  /** When the place was marked as visited (ISO timestamp). */
  visitedAt: string;
  /**
   * The day of the visit, as YYYY-MM-DD in the phone's local time.
   * `null` means the user deleted it; missing means an older save that
   * has not been given one yet.
   */
  visitDate?: string | null;
  /** Saved memory photo file names. */
  photos: string[];
  /** Short note about the visit. */
  note?: string;
};

export type VisitedMap = Record<string, VisitRecord>;

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** A Date as YYYY-MM-DD in local time. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** YYYY-MM-DD to a local Date at midday, or undefined if it is not a real date. */
export function parseISODate(iso: string): Date | undefined {
  const m = ISO_DATE.exec(iso);
  if (!m) return undefined;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d, 12);
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return undefined;
  return date;
}

export function isFutureDate(iso: string, now: Date = new Date()): boolean {
  return iso > toISODate(now);
}

export function isValidVisitDate(iso: string, now: Date = new Date()): boolean {
  return parseISODate(iso) !== undefined && !isFutureDate(iso, now);
}

export function formatDate(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Trims a note and keeps it within the limit. Empty means no note. */
export function cleanNote(note: string): string | undefined {
  const trimmed = note.trim().slice(0, NOTE_MAX).trim();
  return trimmed ? trimmed : undefined;
}

/**
 * Turns whatever was saved on the phone into a safe VisitedMap.
 * Older saves keep everything they had; a missing visit date is filled in
 * with the day the place was marked as visited.
 */
export function normalizeVisited(raw: unknown, now: Date = new Date()): VisitedMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: VisitedMap = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const v = value as Record<string, unknown>;

    const markedAt = typeof v.visitedAt === 'string' && !isNaN(Date.parse(v.visitedAt)) ? v.visitedAt : now.toISOString();
    const photos = Array.isArray(v.photos) ? v.photos.filter((p): p is string => typeof p === 'string') : [];
    const note = typeof v.note === 'string' ? cleanNote(v.note) : undefined;

    let visitDate: string | null;
    if (v.visitDate === null) {
      visitDate = null;
    } else if (typeof v.visitDate === 'string' && isValidVisitDate(v.visitDate, now)) {
      visitDate = v.visitDate;
    } else {
      const fromMarked = toISODate(new Date(markedAt));
      visitDate = isFutureDate(fromMarked, now) ? toISODate(now) : fromMarked;
    }

    out[id] = { visitedAt: markedAt, visitDate, photos, ...(note ? { note } : {}) };
  }
  return out;
}
