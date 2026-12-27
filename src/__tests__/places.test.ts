import { placePhotos } from '@/data/photos';
import { getPlace, india, searchPlaces } from '@/data/places';

const allPlaces = india.states.flatMap((s) => s.places);

describe('place data', () => {
  it.each(['rajasthan', 'himachal-pradesh'])('has %s with 10 places', (stateId) => {
    const state = india.states.find((s) => s.id === stateId);
    expect(state?.places).toHaveLength(10);
  });

  it('gives every place a unique id', () => {
    const ids = allPlaces.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(allPlaces.map((p) => [p.id, p] as const))('%s has every section filled in', (_id, place) => {
    expect(place.name).toBeTruthy();
    expect(place.city).toBeTruthy();
    expect(place.summary).toBeTruthy();
    expect(place.hook).toBeTruthy();
    expect(place.didYouKnow.length).toBeGreaterThan(0);
    expect(place.history.length).toBeGreaterThan(0);
    expect(place.explore.length).toBeGreaterThan(0);
    expect(place.buy.length).toBeGreaterThan(0);
  });
});

describe('place photos', () => {
  it.each(allPlaces.map((p) => [p.id] as const))('%s has a main photo and up to 5 gallery photos', (id) => {
    const photos = placePhotos[id];
    expect(photos).toBeDefined();
    const gallery = photos.length - 1;
    expect(gallery).toBeGreaterThanOrEqual(1);
    expect(gallery).toBeLessThanOrEqual(5);
  });

  it('credits every photo with an author, licence and link', () => {
    for (const photos of Object.values(placePhotos)) {
      for (const photo of photos) {
        expect(photo.credit).toBeTruthy();
        expect(photo.license).toMatch(/^(CC|Public domain)/);
        expect(photo.link).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      }
    }
  });

  it('only has photos for places that exist', () => {
    for (const id of Object.keys(placePhotos)) {
      expect(getPlace(id)).toBeDefined();
    }
  });
});

describe('search', () => {
  it('finds a place by name, ignoring capitals', () => {
    expect(searchPlaces('hawa').map((r) => r.place.id)).toEqual(['hawa-mahal']);
  });

  it('finds places by city', () => {
    const ids = searchPlaces('udaipur').map((r) => r.place.id);
    expect(ids).toContain('city-palace-udaipur');
  });

  it('finds every place by state name', () => {
    expect(searchPlaces('rajasthan')).toHaveLength(10);
    expect(searchPlaces('himachal')).toHaveLength(10);
  });

  it('returns nothing for an empty search', () => {
    expect(searchPlaces('   ')).toEqual([]);
  });
});
