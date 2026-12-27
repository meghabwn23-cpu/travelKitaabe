import { india, placesIn } from '@/data/places';
import { GUIDE_LAST_CHECKED, getBuyingGuide, guideDetails, guideSources } from '@/data/buyingGuide';
import { parseISODate } from '@/lib/diary';

const allPlaces = india.states.flatMap(placesIn);
const FACTS = ['moreAbout', 'spotFake', 'priceRange', 'market'] as const;

describe('buying guide', () => {
  it('has a valid last-checked date', () => {
    expect(parseISODate(GUIDE_LAST_CHECKED)).toBeDefined();
  });

  it.each(allPlaces.map((p) => [p.id] as const))('%s covers every thing to buy, with every field', (id) => {
    const place = allPlaces.find((p) => p.id === id)!;
    const guide = getBuyingGuide(place);
    expect(guide.map((g) => g.name)).toEqual(place.buy.map((b) => b.name));
    for (const product of guide) {
      expect(product.whatItIs.trim()).not.toBe('');
      for (const field of FACTS) {
        // A sourced value, or null, which the app shows as "Not confirmed".
        const fact = product[field];
        if (fact !== null) {
          expect(fact.value.trim()).not.toBe('');
          expect(guideSources[fact.source]).toBeDefined();
        }
      }
    }
  });

  it('only has details for products the place actually lists', () => {
    for (const [placeId, products] of Object.entries(guideDetails)) {
      const place = allPlaces.find((p) => p.id === placeId);
      expect(place).toBeDefined();
      const names = place!.buy.map((b) => b.name);
      for (const name of Object.keys(products)) expect(names).toContain(name);
    }
  });

  it('reuses confirmed details for the same product at another place in the state', () => {
    const jagMandir = allPlaces.find((p) => p.id === 'jag-mandir')!;
    const paintings = getBuyingGuide(jagMandir).find((g) => g.name === 'Miniature paintings');
    expect(paintings?.market).not.toBeNull();
  });

  it('credits every product photo', () => {
    for (const place of allPlaces) {
      for (const p of getBuyingGuide(place)) {
        if (!p.photo) continue;
        expect(p.photo.caption).toBeTruthy();
        expect(p.photo.credit).toBeTruthy();
        expect(p.photo.license).toBeTruthy();
        expect(p.photo.link).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      }
    }
  });

  it('only lists https sources', () => {
    for (const s of Object.values(guideSources)) expect(s.url).toMatch(/^https:\/\//);
  });
});
