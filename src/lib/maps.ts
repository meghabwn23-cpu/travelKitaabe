import { Linking } from 'react-native';

import type { MapLocation } from '@/data/places';

export type MapsApp = 'apple' | 'google';

const coords = (loc: MapLocation) => `${loc.lat},${loc.lng}`;

/** Opens Apple Maps on iPhone with directions to the place. */
export function appleMapsUrl(loc: MapLocation): string {
  return `https://maps.apple.com/?daddr=${coords(loc)}&dirflg=d`;
}

/** Opens the Google Maps app, if it is installed. */
export function googleMapsAppUrl(loc: MapLocation): string {
  return `comgooglemaps://?daddr=${coords(loc)}&directionsmode=driving`;
}

/** Google Maps in the browser, used when the app is not installed. */
export function googleMapsWebUrl(loc: MapLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${coords(loc)}&travelmode=driving`;
}

/**
 * Opens directions in the chosen app. Expo Go cannot ask iOS whether
 * Google Maps is installed, so we try the app and fall back to the browser.
 */
export async function openDirections(loc: MapLocation, app: MapsApp): Promise<void> {
  if (app === 'apple') {
    await Linking.openURL(appleMapsUrl(loc));
    return;
  }
  try {
    await Linking.openURL(googleMapsAppUrl(loc));
  } catch {
    await Linking.openURL(googleMapsWebUrl(loc));
  }
}
