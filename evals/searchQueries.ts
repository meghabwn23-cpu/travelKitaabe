// 50 searches a traveller might really type, with the places that would be a good answer.
// Write the answer before running the eval. Never change one just to raise the score.

import { everyPlace } from '@/data/places';

export type SearchQuery = {
  query: string;
  /** Finding any one of these place ids counts as a good answer. */
  expected: string[];
};

/** Any place in these towns is a good answer. */
function inTowns(...names: string[]): string[] {
  return everyPlace()
    .filter(({ town }) => names.includes(town.name))
    .map(({ place }) => place.id);
}

export const searchQueries: Record<string, SearchQuery[]> = {
  'Exact names': [
    { query: 'Hawa Mahal', expected: ['hawa-mahal'] },
    { query: 'Amber Fort', expected: ['amber-fort'] },
    { query: 'lake pichola', expected: ['lake-pichola'] },
    { query: 'Mehrangarh Fort', expected: ['mehrangarh-fort'] },
    { query: 'kuldhara', expected: ['kuldhara'] },
    { query: 'Rohtang Pass', expected: ['rohtang-pass'] },
    { query: 'triund', expected: ['triund'] },
    { query: 'Atal Tunnel', expected: ['atal-tunnel'] },
    { query: 'city palace', expected: ['city-palace-jaipur', 'city-palace-udaipur'] },
    { query: 'Jaisalmer', expected: inTowns('Jaisalmer') },
  ],
  'Other spellings': [
    { query: 'hawamahal', expected: ['hawa-mahal'] },
    { query: 'Amer Fort', expected: ['amber-fort'] },
    { query: 'Mehrangad', expected: ['mehrangarh-fort'] },
    { query: 'Jaiselmer', expected: inTowns('Jaisalmer') },
    { query: 'chittaurgarh', expected: inTowns('Chittorgarh') },
    { query: 'Ranthambhore', expected: ['ranthambore', 'ranthambore-fort'] },
    { query: 'Mcleodganj', expected: inTowns('McLeod Ganj') },
    { query: 'Dharamsala', expected: inTowns('Dharamshala', 'McLeod Ganj') },
    { query: 'Hidimba temple', expected: ['hadimba-temple'] },
    { query: 'chandertal', expected: ['chandratal'] },
    { query: 'Parashar lake', expected: ['prashar-lake'] },
    { query: 'khajiar', expected: ['khajjiar'] },
  ],
  'Other names': [
    { query: 'Key Gompa', expected: ['key-monastery'] },
    { query: 'palace of winds', expected: ['hawa-mahal'] },
    { query: 'Sonar Quila', expected: ['jaisalmer-fort'] },
    { query: 'Dalai Lama temple', expected: ['tsuglagkhang'] },
    { query: 'mini switzerland', expected: ['khajjiar'] },
    { query: 'toy train', expected: ['kalka-shimla-railway'] },
    { query: 'Rashtrapati Niwas', expected: ['viceregal-lodge'] },
    { query: 'Brahma temple', expected: ['pushkar'] },
  ],
  'Several words': [
    { query: 'Jaipur fort', expected: ['amber-fort', 'nahargarh-fort', 'jaigarh-fort'] },
    {
      query: 'lake in Udaipur',
      expected: ['lake-pichola', 'fateh-sagar-lake', 'badi-lake'],
    },
    { query: 'city palace udaipur', expected: ['city-palace-udaipur'] },
    { query: 'jantar mantar jaipur', expected: ['jantar-mantar-jaipur'] },
    { query: 'Shimla mall road', expected: ['shimla-ridge'] },
    { query: 'waterfall near Manali', expected: ['jogini-falls'] },
    { query: 'pushkar brahma mandir', expected: ['pushkar'] },
    { query: 'monasteries in Spiti', expected: ['key-monastery', 'tabo-monastery', 'dhankar-monastery', 'komic'] },
    {
      query: 'temples in Mandi',
      expected: ['bhutnath-temple', 'panchvaktra-temple', 'shikari-devi'],
    },
    { query: 'kangra fort himachal', expected: ['kangra-fort'] },
  ],
  'Things to see or do': [
    { query: 'waterfall', expected: ['jogini-falls', 'jibhi-waterfall', 'bhagsu-waterfall'] },
    { query: 'desert safari', expected: ['sam-sand-dunes', 'desert-national-park'] },
    { query: 'tiger safari', expected: ['ranthambore'] },
    { query: 'paragliding', expected: ['bir-billing', 'solang-valley'] },
    { query: 'hot springs', expected: ['vashisht', 'manikaran', 'kheerganga'] },
    { query: 'cricket stadium', expected: ['hpca-stadium'] },
    { query: 'highest post office', expected: ['hikkim'] },
    { query: 'haunted village', expected: ['kuldhara'] },
    { query: 'camel fair', expected: ['pushkar-fair'] },
    { query: 'jain temples', expected: ['ranakpur', 'dilwara-temples'] },
  ],
};
