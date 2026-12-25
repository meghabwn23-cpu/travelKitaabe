import { addWant, normalizeWant, removeWant, WantEntry } from '@/lib/wantToVisit';

const NOW = new Date(2026, 11, 25, 15, 0);

describe('want to visit list', () => {
  it('adds a place to the top of the list', () => {
    const list = addWant([{ placeId: 'pushkar', addedAt: '2026-12-01T00:00:00.000Z' }], 'hawa-mahal', false, NOW);
    expect(list.map((e) => e.placeId)).toEqual(['hawa-mahal', 'pushkar']);
  });

  it('never adds a place twice', () => {
    const once = addWant([], 'pushkar', false, NOW);
    expect(addWant(once, 'pushkar', false, NOW)).toBe(once);
  });

  it('never adds a place that is already visited', () => {
    expect(addWant([], 'pushkar', true, NOW)).toEqual([]);
  });

  it('removes a place', () => {
    const list: WantEntry[] = [
      { placeId: 'pushkar', addedAt: NOW.toISOString() },
      { placeId: 'hawa-mahal', addedAt: NOW.toISOString() },
    ];
    expect(removeWant(list, 'pushkar').map((e) => e.placeId)).toEqual(['hawa-mahal']);
  });

  it('leaves the list unchanged when removing a place that is not on it', () => {
    const list: WantEntry[] = [{ placeId: 'pushkar', addedAt: NOW.toISOString() }];
    expect(removeWant(list, 'amber-fort')).toBe(list);
  });
});

describe('loading the saved list', () => {
  it('drops places that are on the visited list, so no place is on both', () => {
    const saved = [
      { placeId: 'pushkar', addedAt: NOW.toISOString() },
      { placeId: 'amber-fort', addedAt: NOW.toISOString() },
    ];
    expect(normalizeWant(saved, ['amber-fort'], NOW).map((e) => e.placeId)).toEqual(['pushkar']);
  });

  it('drops duplicates and broken entries', () => {
    const saved = [
      { placeId: 'pushkar', addedAt: NOW.toISOString() },
      { placeId: 'pushkar', addedAt: NOW.toISOString() },
      { placeId: 42 },
      null,
      'oops',
    ];
    expect(normalizeWant(saved, [], NOW).map((e) => e.placeId)).toEqual(['pushkar']);
  });

  it('starts empty when nothing was saved', () => {
    expect(normalizeWant(null, [], NOW)).toEqual([]);
    expect(normalizeWant({ not: 'a list' }, [], NOW)).toEqual([]);
  });

  it('gives the same result when saved and reopened', () => {
    const first = normalizeWant([{ placeId: 'pushkar', addedAt: NOW.toISOString() }], [], NOW);
    expect(normalizeWant(JSON.parse(JSON.stringify(first)), [], NOW)).toEqual(first);
  });
});
