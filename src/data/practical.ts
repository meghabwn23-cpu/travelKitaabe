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
  /** Optional extra caution shown under the details. */
  note?: string;
};

/** The day these details were last checked (YYYY-MM-DD). */
export const PRACTICAL_LAST_CHECKED = '2026-12-25';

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
};
