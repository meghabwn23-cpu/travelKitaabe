import { placePhotos, type PlacePhoto } from './photos';
import { type Place, placesIn, type State, type Town } from './places';

// The photo that stands for each state. Any other state uses its first place with a photo.
const stateCovers: Record<string, string> = {
  rajasthan: 'mehrangarh-fort',
  'himachal-pradesh': 'key-monastery',
};

export const mainPhoto = (placeId: string): PlacePhoto | undefined => placePhotos[placeId]?.[0];

const firstPhoto = (places: Place[]) => places.map((p) => mainPhoto(p.id)).find((p) => !!p);

export const townCover = (town: Town) => firstPhoto(town.places);

export const stateCover = (state: State) => mainPhoto(stateCovers[state.id] ?? '') ?? firstPhoto(placesIn(state));
