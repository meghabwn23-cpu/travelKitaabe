import { Linking } from 'react-native';

import { india, placesIn } from '@/data/places';
import { appleMapsUrl, googleMapsAppUrl, googleMapsWebUrl, openDirections } from '@/lib/maps';

const allPlaces = india.states.flatMap(placesIn);
const amber = allPlaces.find((p) => p.id === 'amber-fort')!.location;

describe('map links', () => {
  it('builds an Apple Maps directions link', () => {
    expect(appleMapsUrl(amber)).toBe('https://maps.apple.com/?daddr=26.9859,75.8507&dirflg=d');
  });

  it('builds a Google Maps app link', () => {
    expect(googleMapsAppUrl(amber)).toBe('comgooglemaps://?daddr=26.9859,75.8507&directionsmode=driving');
  });

  it('builds a Google Maps web link', () => {
    expect(googleMapsWebUrl(amber)).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=26.9859,75.8507&travelmode=driving',
    );
  });
});

describe('place locations', () => {
  // Rough box around each state.
  const boxes: Record<string, { lat: [number, number]; lng: [number, number] }> = {
    rajasthan: { lat: [23, 30.2], lng: [69.4, 78.3] },
    'himachal-pradesh': { lat: [30.3, 33.3], lng: [75.5, 79.1] },
  };
  const located = india.states.flatMap((s) => placesIn(s).map((p) => [p.id, s.id, p.location] as const));

  it.each(located)('%s is inside %s', (_id, stateId, loc) => {
    const box = boxes[stateId];
    expect(box).toBeDefined();
    expect(loc.lat).toBeGreaterThan(box.lat[0]);
    expect(loc.lat).toBeLessThan(box.lat[1]);
    expect(loc.lng).toBeGreaterThan(box.lng[0]);
    expect(loc.lng).toBeLessThan(box.lng[1]);
    expect(loc.label).toBeTruthy();
  });

  it('gives every place its own location', () => {
    const keys = allPlaces.map((p) => `${p.location.lat},${p.location.lng}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('opening directions', () => {
  const openURL = jest.spyOn(Linking, 'openURL');
  afterEach(() => openURL.mockReset());

  it('opens Apple Maps', async () => {
    openURL.mockResolvedValue(undefined);
    await openDirections(amber, 'apple');
    expect(openURL).toHaveBeenCalledWith(appleMapsUrl(amber));
  });

  it('opens the Google Maps app when it is installed', async () => {
    openURL.mockResolvedValue(undefined);
    await openDirections(amber, 'google');
    expect(openURL).toHaveBeenCalledTimes(1);
    expect(openURL).toHaveBeenCalledWith(googleMapsAppUrl(amber));
  });

  it('falls back to Google Maps in the browser when the app is missing', async () => {
    openURL.mockRejectedValueOnce(new Error('Unable to open URL')).mockResolvedValue(undefined);
    await openDirections(amber, 'google');
    expect(openURL).toHaveBeenLastCalledWith(googleMapsWebUrl(amber));
  });
});
