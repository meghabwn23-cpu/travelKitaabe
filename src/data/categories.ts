import type { FoundPlace, Place } from './places';
import { everyPlace } from './places';

export type CategoryId = 'forts' | 'palaces' | 'temples' | 'lakes' | 'nature' | 'history';

export type Category = { id: CategoryId; name: string; label: string; icon: { ios: string; android: string } };

/** The filters on Explore. `label` is the fuller name shown on a place. */
export const categories: Category[] = [
  { id: 'forts', name: 'Forts', label: 'Forts', icon: { ios: 'shield.fill', android: 'fort' } },
  { id: 'palaces', name: 'Palaces', label: 'Palaces and havelis', icon: { ios: 'crown.fill', android: 'castle' } },
  { id: 'temples', name: 'Temples', label: 'Temples and monasteries', icon: { ios: 'sparkles', android: 'temple_hindu' } },
  { id: 'lakes', name: 'Lakes', label: 'Lakes and waterfalls', icon: { ios: 'drop.fill', android: 'water_drop' } },
  { id: 'nature', name: 'Nature', label: 'Nature', icon: { ios: 'leaf.fill', android: 'forest' } },
  { id: 'history', name: 'Culture', label: 'History and culture', icon: { ios: 'building.columns.fill', android: 'account_balance' } },
];

const placeIds: Record<CategoryId, string[]> = {
  forts: [
    'amber-fort', 'nahargarh-fort', 'jaigarh-fort', 'mehrangarh-fort', 'jaisalmer-fort', 'chittorgarh-fort',
    'ranthambore-fort', 'achalgarh', 'kumbhalgarh-fort', 'kangra-fort',
    'chehni-kothi', 'kamru-fort',
  ],
  palaces: [
    'hawa-mahal', 'city-palace-jaipur', 'jal-mahal', 'city-palace-udaipur', 'jag-mandir', 'bagore-ki-haveli',
    'monsoon-palace', 'umaid-bhawan', 'patwon-ki-haveli', 'salim-singh-ki-haveli', 'nathmal-ki-haveli',
    'padmini-palace', 'rana-kumbha-palace',
    'viceregal-lodge', 'chail-palace', 'naggar-castle',
  ],
  temples: [
    'birla-mandir-jaipur', 'galtaji', 'govind-dev-ji', 'karni-mata-udaipur', 'jagdish-temple', 'tanot-mata',
    'meera-temple', 'trinetra-ganesh', 'savitri-temple', 'dilwara-temples', 'adhar-devi', 'ranakpur',
    'hadimba-temple', 'tsuglagkhang', 'key-monastery',
    'jakhu-temple', 'tara-devi', 'hatu-peak', 'bhimakali-temple', 'vashisht', 'manu-temple',
    'raghunath-temple', 'bijli-mahadev', 'manikaran', 'bhagsunath-temple', 'gyuto-monastery',
    'bajreshwari-temple', 'masroor-temples', 'jwala-ji', 'chamunda-devi', 'baijnath-temple',
    'lakshmi-narayan-chamba', 'chamunda-devi-chamba', 'chaurasi-temple', 'tabo-monastery', 'dhankar-monastery',
    'komic', 'nako-monastery', 'bhutnath-temple', 'panchvaktra-temple', 'shikari-devi', 'naina-devi',
  ],
  lakes: [
    'lake-pichola', 'ambrai-ghat', 'fateh-sagar-lake', 'badi-lake', 'kaylana-lake', 'gadisar-lake', 'pushkar',
    'nakki-lake', 'jibhi-waterfall',
    'jogini-falls', 'bhrigu-lake', 'bhagsu-waterfall', 'dal-lake-dharamshala', 'kareri-lake', 'panchpula',
    'chamera-lake', 'manimahesh-lake', 'chandratal', 'suraj-tal', 'nako-lake', 'rewalsar-lake', 'prashar-lake',
    'renuka-lake',
  ],
  nature: [
    'saheliyon-ki-bari', 'rao-jodha-park', 'sam-sand-dunes', 'desert-national-park', 'ranthambore', 'guru-shikhar',
    'kumbhalgarh-sanctuary', 'solang-valley', 'great-himalayan-national-park', 'khajjiar', 'chitkul',
    'kufri', 'mashobra', 'naldehra', 'rohtang-pass', 'kasol', 'kheerganga', 'tosh', 'jalori-pass', 'triund',
    'bir-billing', 'dainkund-peak', 'kalatop', 'kibber', 'pin-valley', 'sissu', 'kalpa', 'barot',
  ],
  history: [
    'jantar-mantar-jaipur', 'albert-hall-museum', 'panna-meena-ka-kund', 'gaitore', 'shilpgram', 'moti-magri',
    'ahar-cenotaphs', 'jaswant-thada', 'mandore', 'ghanta-ghar-jodhpur', 'toorji-ka-jhalra', 'bada-bagh', 'kuldhara',
    'longewala', 'vijay-stambh', 'kirti-stambh', 'pushkar-fair', 'shimla-ridge', 'kalka-shimla-railway',
    'himachal-state-museum', 'gaiety-theatre', 'annandale', 'kasauli-church', 'atal-tunnel', 'jagatsukh',
    'roerich-estate', 'kullu-dussehra', 'malana', 'st-john-wilderness', 'norbulingka', 'hpca-stadium',
    'war-memorial-dharamshala', 'st-johns-church-dalhousie', 'st-francis-church-dalhousie',
    'bhuri-singh-museum', 'langza', 'hikkim',
  ],
};

export function categoryOf(place: Place): Category | undefined {
  return categories.find((c) => placeIds[c.id].includes(place.id));
}

export function placesInCategory(id: CategoryId): FoundPlace[] {
  return everyPlace().filter(({ place }) => placeIds[id].includes(place.id));
}
