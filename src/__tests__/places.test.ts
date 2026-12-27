import { placePhotos } from '@/data/photos';
import { categories, placesInCategory } from '@/data/categories';
import { stateCover, townCover } from '@/data/covers';
import { everyPlace, getPlace, getTown, india, placesIn, searchPlaces } from '@/data/places';

const allPlaces = india.states.flatMap(placesIn);

describe('place data', () => {
  it.each([
    ['rajasthan', 66],
    ['himachal-pradesh', 92],
  ])('has %s with %i places', (stateId, count) => {
    const state = india.states.find((s) => s.id === stateId);
    expect(placesIn(state!)).toHaveLength(count);
  });

  it.each(india.states.map((s) => [s.id, s] as const))('%s groups its places into named towns', (_id, state) => {
    expect(state.towns.length).toBeGreaterThan(0);
    expect(new Set(state.towns.map((t) => t.id)).size).toBe(state.towns.length);
    for (const town of state.towns) {
      expect(town.name).toBeTruthy();
      expect(town.places.length).toBeGreaterThan(0);
    }
  });

  it('knows the town and state of a place', () => {
    const found = getPlace('hawa-mahal');
    expect(found?.town.name).toBe('Jaipur');
    expect(found?.state.name).toBe('Rajasthan');
  });

  it('puts Jibhi Waterfall under Himachal Pradesh, then Jibhi', () => {
    const found = getPlace('jibhi-waterfall');
    expect([found?.state.name, found?.town.name]).toEqual(['Himachal Pradesh', 'Jibhi']);
  });

  it('has the main sights of Udaipur and Jaisalmer', () => {
    const names = (townId: string) =>
      india.states.flatMap((s) => s.towns).find((t) => t.id === townId)!.places.map((p) => p.id);
    expect(names('udaipur')).toEqual(
      expect.arrayContaining(['lake-pichola', 'jag-mandir', 'ambrai-ghat', 'saheliyon-ki-bari', 'fateh-sagar-lake', 'karni-mata-udaipur']),
    );
    expect(names('jaisalmer')).toEqual(expect.arrayContaining(['longewala', 'tanot-mata', 'sam-sand-dunes']));
  });

  it('has the main sights of Shimla, Manali and Spiti', () => {
    const names = (townId: string) =>
      india.states.flatMap((s) => s.towns).find((t) => t.id === townId)!.places.map((p) => p.id);
    expect(names('shimla')).toEqual(expect.arrayContaining(['shimla-ridge', 'jakhu-temple', 'viceregal-lodge', 'kufri']));
    expect(names('manali')).toEqual(expect.arrayContaining(['hadimba-temple', 'solang-valley', 'vashisht', 'rohtang-pass']));
    expect(names('kaza')).toEqual(expect.arrayContaining(['key-monastery', 'tabo-monastery', 'chandratal']));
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
  // No suitable free photo found yet; the place page shows a plain title instead.
  const NO_PHOTO_YET = ['adhar-devi', 'panchpula', 'st-francis-church-dalhousie'];
  // Only one suitable free photo found, so there is no gallery.
  const ONE_PHOTO = ['war-memorial-dharamshala', 'nako-monastery'];

  it.each(allPlaces.filter((p) => !NO_PHOTO_YET.includes(p.id)).map((p) => [p.id] as const))('%s has a main photo and up to 5 gallery photos', (id) => {
    const photos = placePhotos[id];
    expect(photos).toBeDefined();
    const gallery = photos.length - 1;
    expect(gallery).toBeGreaterThanOrEqual(ONE_PHOTO.includes(id) ? 0 : 1);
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
    expect(searchPlaces('HAWA mahal').map((r) => r.place.id)).toEqual(['hawa-mahal']);
  });

  it('finds places by city', () => {
    const ids = searchPlaces('udaipur').map((r) => r.place.id);
    expect(ids).toContain('city-palace-udaipur');
  });

  it('finds every place in a town by the town name', () => {
    const ids = searchPlaces('manali').map((r) => r.place.id);
    expect(ids).toEqual(expect.arrayContaining(['hadimba-temple', 'solang-valley']));
  });

  it('finds every place by state name', () => {
    expect(searchPlaces('rajasthan')).toHaveLength(66);
    expect(searchPlaces('himachal')).toHaveLength(92);
  });

  it('returns nothing for an empty search', () => {
    expect(searchPlaces('   ')).toEqual([]);
  });
});

describe('browsing', () => {
  it('gives every place exactly one category', () => {
    const listed = categories.flatMap((c) => placesInCategory(c.id).map(({ place }) => place.id)).sort();
    expect(listed).toEqual(everyPlace().map(({ place }) => place.id).sort());
  });

  it('has unique town ids, and a cover photo for every town and state', () => {
    const towns = india.states.flatMap((s) => s.towns);
    expect(new Set(towns.map((t) => t.id)).size).toBe(towns.length);
    for (const state of india.states) {
      expect(stateCover(state)).toBeDefined();
      for (const town of state.towns) {
        expect(getTown(town.id)).toEqual({ town, state });
        expect(townCover(town)).toBeDefined();
      }
    }
  });
});
