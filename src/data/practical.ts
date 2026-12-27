// Practical visiting details. Only values found on official sources are filled in;
// everything else is null and shows as "Not confirmed". Never guess a value here.

export type Source = { name: string; url: string };

/** A confirmed value and where it came from, or null when not confirmed. */
export type Fact = { value: string; source: string } | null;

export type PracticalDetails = {
  bestTime: Fact;
  openingHours: Fact;
  feeIndian: Fact;
  feeForeign: Fact;
  timeNeeded: Fact;
  /** When this place was checked, if different from PRACTICAL_LAST_CHECKED (YYYY-MM-DD). */
  lastChecked?: string;
  /** Optional extra caution shown under the details. */
  note?: string;
};

/** The day these details were last checked (YYYY-MM-DD). */
export const PRACTICAL_LAST_CHECKED = '2026-12-25';
/** The Himachal Pradesh places were added and checked later. */
export const HIMACHAL_LAST_CHECKED = '2026-12-27';

export const sources: Record<string, Source> = {
  'ii-amber': {
    name: 'Incredible India (Ministry of Tourism): Amber Fort',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur/amber-fort',
  },
  'ii-hawa': {
    name: 'Incredible India (Ministry of Tourism): Hawa Mahal',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur/hawa-mahal',
  },
  'ii-city-palace': {
    name: 'Incredible India (Ministry of Tourism): City Palace',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/udaipur/city-palace',
  },
  'cpm-visit': {
    name: 'City Palace Museum, Udaipur: Plan your visit',
    url: 'https://www.citypalacemuseum.org/planyourvisit',
  },
  'mehrangarh-trust': {
    name: 'Mehrangarh Museum Trust: Visit',
    url: 'https://www.mehrangarh.org/visit/mehrangarh-museum/',
  },
  'ii-jaisalmer': {
    name: 'Incredible India (Ministry of Tourism): Jaisalmer',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer',
  },
  'ii-chittorgarh-fort': {
    name: 'Incredible India (Ministry of Tourism): Chittorgarh Fort',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/chittorgarh/chittorgarh-fort',
  },
  'rt-ranthambore': {
    name: 'Rajasthan Tourism: Ranthambore',
    url: 'https://tourism.rajasthan.gov.in/ranthambore.html',
  },
  'ii-mount-abu': {
    name: 'Incredible India (Ministry of Tourism): Mount Abu',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/mount-abu',
  },
  'ii-dilwara': {
    name: 'Incredible India (Ministry of Tourism): Dilwara Jain Temples',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/mount-abu/dilwara-jain-temples',
  },
  'ii-kumbhalgarh': {
    name: 'Incredible India (Ministry of Tourism): Kumbhalgarh Fort',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/udaipur/kumbhalgarh-fort',
  },
  'ii-shimla': {
    name: 'Incredible India (Ministry of Tourism): Shimla',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla',
  },
  'ii-christ-church': {
    name: 'Incredible India (Ministry of Tourism): Christ Church',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla/christ-church',
  },
  'ii-hidimba': {
    name: 'Incredible India (Ministry of Tourism): Hidimba Temple',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/manali/hidimba-temple',
  },
  'ii-solang': {
    name: 'Incredible India (Ministry of Tourism): Solang Nullah',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/manali/solang-nullah',
  },
  'ii-ghnp': {
    name: 'Incredible India (Ministry of Tourism): Great Himalayan National Park',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/kullu/great-himalayan-national-park',
  },
  'ghnp-seasons': {
    name: 'Great Himalayan National Park (official site): Activities by season',
    url: 'https://greathimalayannationalpark.org/activities/season-based-activities-ghnp/',
  },
  'ii-kangra-fort': {
    name: 'Incredible India (Ministry of Tourism): Kangra Fort',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/dharamshala/kangra-fort',
  },
  'ii-dalhousie': {
    name: 'Incredible India (Ministry of Tourism): Dalhousie',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/dalhousie',
  },
  'ii-spiti': {
    name: 'Incredible India (Ministry of Tourism): Spiti Valley',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/spiti-valley',
  },
  'ii-chitkul': {
    name: 'Incredible India (Ministry of Tourism): Chhitkul',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla/chhitkul',
  },
  'ii-reckong-peo': {
    name: 'Incredible India (Ministry of Tourism): Reckong Peo',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/reckong-peo',
  },
};

export const practicalDetails: Record<string, PracticalDetails> = {
  'amber-fort': {
    bestTime: null,
    openingHours: {
      value: '9:00 am – 6:00 pm. Light show at 7:30 pm (English) and 8:00 pm (Hindi).',
      source: 'ii-amber',
    },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'hawa-mahal': {
    bestTime: null,
    openingHours: { value: '9:00 am – 4:30 pm', source: 'ii-hawa' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'city-palace-udaipur': {
    bestTime: null,
    openingHours: { value: 'City Palace Museum: 9:00 am – 9:00 pm', source: 'cpm-visit' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Incredible India lists shorter hours (9:30 am – 5:30 pm), so check before you go.',
  },
  'mehrangarh-fort': {
    bestTime: null,
    openingHours: { value: '9:00 am – 5:00 pm, every day (ticket sales close at 5:00 pm)', source: 'mehrangarh-trust' },
    feeIndian: { value: '₹200 (students and senior citizens ₹100)', source: 'mehrangarh-trust' },
    feeForeign: { value: '₹800, audio guide included (students ₹500)', source: 'mehrangarh-trust' },
    timeNeeded: null,
    note: 'The lift costs ₹50 one way. Entry is free for everyone on 12 May (Jodhpur Foundation Day).',
  },
  'jaisalmer-fort': {
    bestTime: { value: 'November to March, when temperatures are mild', source: 'ii-jaisalmer' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'chittorgarh-fort': {
    bestTime: null,
    openingHours: { value: 'Sunrise to sunset', source: 'ii-chittorgarh-fort' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  ranthambore: {
    bestTime: { value: 'The park is open from October to June', source: 'rt-ranthambore' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Visits are by safari. Book in advance on the Rajasthan Forest Department website.',
  },
  pushkar: {
    bestTime: null,
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'dilwara-temples': {
    bestTime: {
      value: 'Open all year; November to February is the most popular time in Mount Abu',
      source: 'ii-mount-abu',
    },
    openingHours: { value: 'Open to tourists from 12:00 pm to 5:00 or 6:00 pm', source: 'ii-dilwara' },
    feeIndian: { value: 'Free', source: 'ii-dilwara' },
    feeForeign: { value: 'Free', source: 'ii-dilwara' },
    timeNeeded: null,
  },
  'kumbhalgarh-fort': {
    bestTime: null,
    openingHours: { value: '9:00 am – 6:00 pm', source: 'ii-kumbhalgarh' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'shimla-ridge': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to June for mild weather in Shimla', source: 'ii-shimla' },
    openingHours: { value: 'Christ Church: 10:30 am – 5:00 pm', source: 'ii-christ-church' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'kalka-shimla-railway': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to June for mild weather in Shimla', source: 'ii-shimla' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Train times and fares change, so check with Indian Railways before you travel.',
  },
  'hadimba-temple': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: null,
    openingHours: { value: '8:00 am – 6:00 pm', source: 'ii-hidimba' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'solang-valley': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to June, and September to January', source: 'ii-solang' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'great-himalayan-national-park': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to June, and September to November, for trekking', source: 'ghnp-seasons' },
    openingHours: { value: '10:00 am – 5:30 pm', source: 'ii-ghnp' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'You need a permit from the park before you enter. Multi-day trekkers must hire certified guides and porters, and some areas are closed to visitors, so check with the park first.',
  },
  'jibhi-waterfall': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: null,
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Floods destroyed a bridge here in 2023, so ask locally before going in the rainy season. Himachal Tourism says Jalori Pass, on the road from Shimla, is closed by snow from December to March.',
  },
  tsuglagkhang: {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: null,
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'kangra-fort': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: null,
    openingHours: { value: '9:00 am – 6:00 pm', source: 'ii-kangra-fort' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  khajjiar: {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'March to June for sightseeing around Dalhousie; October to February for snow', source: 'ii-dalhousie' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
  },
  'key-monastery': {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to October for the Spiti Valley', source: 'ii-spiti' },
    openingHours: null,
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Snow can close roads: the route from Manali over Kunzum Pass is usually shut from about October or November to June or July, so check road conditions first. Foreign visitors coming through Kinnaur need an Inner Line Permit.',
  },
  chitkul: {
    lastChecked: HIMACHAL_LAST_CHECKED,
    bestTime: { value: 'April to June, and September to November, for the Kinnaur area', source: 'ii-reckong-peo' },
    openingHours: { value: 'Sunrise to sunset', source: 'ii-chitkul' },
    feeIndian: null,
    feeForeign: null,
    timeNeeded: null,
    note: 'Heavy snow and icy roads can make winter travel difficult, so check road conditions before you go.',
  },
};
