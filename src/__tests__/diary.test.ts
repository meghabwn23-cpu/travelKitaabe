import {
  cleanNote,
  isFutureDate,
  isValidVisitDate,
  normalizeVisited,
  NOTE_MAX,
  parseISODate,
  toISODate,
} from '@/lib/diary';

const NOW = new Date(2026, 11, 25, 15, 0); // 25 Dec 2026, 3 pm local

describe('visit dates', () => {
  it('writes dates as YYYY-MM-DD in local time', () => {
    expect(toISODate(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
  });

  it('rejects dates that do not exist', () => {
    expect(parseISODate('2026-02-30')).toBeUndefined();
    expect(parseISODate('25/12/2026')).toBeUndefined();
    expect(parseISODate('2024-02-29')).toBeDefined();
  });

  it('treats today and earlier as allowed, tomorrow as the future', () => {
    expect(isFutureDate('2026-12-25', NOW)).toBe(false);
    expect(isFutureDate('2026-12-24', NOW)).toBe(false);
    expect(isFutureDate('2026-12-26', NOW)).toBe(true);
    expect(isValidVisitDate('2027-01-01', NOW)).toBe(false);
    expect(isValidVisitDate('2019-03-10', NOW)).toBe(true);
  });
});

describe('notes', () => {
  it('trims spaces and treats an empty note as no note', () => {
    expect(cleanNote('  Loved the sunset  ')).toBe('Loved the sunset');
    expect(cleanNote('   ')).toBeUndefined();
  });

  it(`keeps notes within ${NOTE_MAX} characters`, () => {
    expect(cleanNote('a'.repeat(NOTE_MAX + 50))).toHaveLength(NOTE_MAX);
  });
});

describe('loading saved data', () => {
  it('keeps everything from an older save and adds a visit date', () => {
    const oldSave = {
      'amber-fort': {
        visitedAt: new Date(2026, 11, 20, 10).toISOString(),
        photos: ['1.jpg', '2.jpg'],
        note: 'Amazing mirrors',
      },
    };
    const loaded = normalizeVisited(oldSave, NOW);
    expect(loaded['amber-fort']).toEqual({
      visitedAt: oldSave['amber-fort'].visitedAt,
      visitDate: '2026-12-20',
      photos: ['1.jpg', '2.jpg'],
      note: 'Amazing mirrors',
    });
  });

  it('keeps a visit date the user chose', () => {
    const loaded = normalizeVisited(
      { pushkar: { visitedAt: NOW.toISOString(), visitDate: '2025-11-05', photos: [] } },
      NOW,
    );
    expect(loaded.pushkar.visitDate).toBe('2025-11-05');
  });

  it('remembers that the user deleted the visit date', () => {
    const loaded = normalizeVisited({ pushkar: { visitedAt: NOW.toISOString(), visitDate: null, photos: [] } }, NOW);
    expect(loaded.pushkar.visitDate).toBeNull();
  });

  it('never loads a visit date in the future', () => {
    const loaded = normalizeVisited(
      { pushkar: { visitedAt: NOW.toISOString(), visitDate: '2030-01-01', photos: [] } },
      NOW,
    );
    expect(loaded.pushkar.visitDate).toBe('2026-12-25');
  });

  it('survives broken or empty data without crashing', () => {
    expect(normalizeVisited(null, NOW)).toEqual({});
    expect(normalizeVisited('nonsense', NOW)).toEqual({});
    const loaded = normalizeVisited({ x: { photos: ['a.jpg', 42] }, y: 'bad' }, NOW);
    expect(loaded.x.photos).toEqual(['a.jpg']);
    expect(loaded.y).toBeUndefined();
  });

  it('gives the same result when loaded twice (saved and reopened)', () => {
    const first = normalizeVisited(
      { 'hawa-mahal': { visitedAt: NOW.toISOString(), photos: ['p.jpg'], note: 'Breezy' } },
      NOW,
    );
    const reopened = normalizeVisited(JSON.parse(JSON.stringify(first)), NOW);
    expect(reopened).toEqual(first);
  });
});
