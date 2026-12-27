// Travel data, organised as Country > State > Town > Places,
// for example India > Rajasthan > Jaipur > Hawa Mahal.
// Each state has its own file. To add a new state, make its file and add it to `india.states`; to add a town, add an entry to a state's `towns`.

import { himachalPradesh } from './himachalPradesh';
import { rajasthan } from './rajasthan';

export type BuyItem = {
  name: string;
  description: string;
};

export type MapLocation = {
  lat: number;
  lng: number;
  /** What the directions lead to, shown under the button. */
  label: string;
};

export type Place = {
  id: string;
  name: string;
  /** The exact locality, such as "Amer, near Jaipur". The town itself comes from the Town it sits in. */
  city: string;
  summary: string;
  hook: string;
  location: MapLocation;
  didYouKnow: string[];
  history: string[];
  explore: string[];
  buy: BuyItem[];
};

export type Town = {
  id: string;
  name: string;
  places: Place[];
};

export type State = {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  towns: Town[];
};

export type Country = {
  id: string;
  name: string;
  states: State[];
};

export const india: Country = {
  id: 'india',
  name: 'India',
  states: [rajasthan, himachalPradesh],
};

export function getState(stateId: string): State | undefined {
  return india.states.find((s) => s.id === stateId);
}

/** A place together with the town and state it belongs to. */
export type FoundPlace = { place: Place; town: Town; state: State };

/** Every place in a state, across all its towns. */
export function placesIn(state: State): Place[] {
  return state.towns.flatMap((town) => town.places);
}

export function everyPlace(): FoundPlace[] {
  return india.states.flatMap((state) =>
    state.towns.flatMap((town) => town.places.map((place) => ({ place, town, state }))),
  );
}

export function getTown(townId: string): { town: Town; state: State } | undefined {
  for (const state of india.states) {
    const town = state.towns.find((t) => t.id === townId);
    if (town) return { town, state };
  }
}

export function getPlace(placeId: string): FoundPlace | undefined {
  return everyPlace().find(({ place }) => place.id === placeId);
}

export function searchPlaces(query: string): FoundPlace[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return everyPlace().filter(({ place, town, state }) =>
    [place.name, place.city, town.name, state.name, place.summary].join(' ').toLowerCase().includes(q),
  );
}
