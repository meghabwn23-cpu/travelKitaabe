import { india, placesIn } from '@/data/places';
import { PRACTICAL_LAST_CHECKED, practicalDetails, sources } from '@/data/practical';
import { parseISODate } from '@/lib/diary';

const allPlaces = india.states.flatMap(placesIn);
const FIELDS = ['bestTime', 'openingHours', 'feeIndian', 'feeForeign', 'timeNeeded'] as const;

describe('practical details', () => {
  it('has a valid last-checked date', () => {
    expect(parseISODate(PRACTICAL_LAST_CHECKED)).toBeTruthy();
    for (const d of Object.values(practicalDetails)) {
      if (d.lastChecked) expect(parseISODate(d.lastChecked)).toBeTruthy();
    }
  });

  it.each(allPlaces.map((p) => [p.id] as const))('%s has every field, confirmed or not', (id) => {
    const details = practicalDetails[id];
    expect(details).toBeDefined();
    for (const field of FIELDS) {
      // Every field must be present: either a confirmed value or null ("Not confirmed").
      expect(field in details).toBe(true);
      const fact = details[field];
      if (fact !== null) {
        expect(fact.value.trim()).not.toBe('');
        expect(sources[fact.source]).toBeDefined();
      }
    }
  });

  it('only lists official sources with working-looking links', () => {
    for (const source of Object.values(sources)) {
      expect(source.name).toBeTruthy();
      expect(source.url).toMatch(/^https:\/\//);
    }
  });

  it('has no details for places that do not exist', () => {
    const ids = new Set(allPlaces.map((p) => p.id));
    for (const id of Object.keys(practicalDetails)) expect(ids.has(id)).toBe(true);
  });
});
