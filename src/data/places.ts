// Travel data, organised as Country > State > Places.
// To add a new state later, add another entry to `india.states`.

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
  city: string;
  summary: string;
  hook: string;
  location: MapLocation;
  didYouKnow: string[];
  history: string[];
  explore: string[];
  buy: BuyItem[];
};

export type State = {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  places: Place[];
};

export type Country = {
  id: string;
  name: string;
  states: State[];
};

const rajasthan: State = {
  id: 'rajasthan',
  name: 'Rajasthan',
  tagline: 'Forts, palaces, deserts and lakes in the land of kings',
  icon: '🏰',
  places: [
    {
      id: 'amber-fort',
      name: 'Amber Fort',
      city: 'Amer, near Jaipur',
      summary: 'A hilltop fort-palace of red sandstone and marble above Maota Lake.',
      location: { lat: 26.9859, lng: 75.8507, label: "Amber Fort, Amer" },
      hook: "Climb up to a grand hilltop palace where walls covered in tiny mirrors sparkle like a starry sky.",
      didYouKnow: ["Amer was the Kachwaha capital for more than a century before Jaipur was even built.", "The fort is part of a UNESCO World Heritage Site, along with five other Rajasthan hill forts."],
      history: [
        'Raja Man Singh I, a general in the Mughal emperor Akbar’s army, began building the fort in 1592 on the site of an older stronghold. His palace and the zenana (women’s quarters) are its oldest parts.',
        'Later rulers, notably Mirza Raja Jai Singh I in the 17th century, added the public halls, gardens and the mirrored Sheesh Mahal.',
        'Amer was the capital of the Kachwaha Rajputs until 1727, when Sawai Jai Singh II moved the capital to his new city of Jaipur.',
        'In 2013 the fort was listed as a UNESCO World Heritage Site as one of the six Hill Forts of Rajasthan.',
      ],
      explore: [
        'Sheesh Mahal (Hall of Mirrors), whose walls and ceiling are set with mirror and coloured glass',
        'Ganesh Pol, the painted gateway to the private palace',
        'Diwan-i-Aam (Hall of Public Audience)',
        'Maota Lake and the Kesar Kyari garden below the fort',
        'The evening light-and-sound show',
        'Jaigarh Fort on the hill above, linked by fortified walls',
      ],
      buy: [
        {
          name: 'Jaipur Blue Pottery',
          description: 'Cobalt-blue glazed pottery made from quartz rather than clay. It has a Geographical Indication (GI) tag.',
        },
        {
          name: 'Sanganeri hand block prints',
          description: 'Fine floral block-printed cotton from Sanganer near Jaipur, a GI-tagged craft.',
        },
        {
          name: 'Bagru dabu prints',
          description: 'Earthy mud-resist (dabu) block prints from Bagru village near Jaipur, also GI-tagged.',
        },
      ],
    },
    {
      id: 'hawa-mahal',
      name: 'Hawa Mahal',
      city: 'Jaipur',
      summary: 'The “Palace of Winds”, a honeycomb façade of pink sandstone in the old city.',
      location: { lat: 26.9239, lng: 75.8267, label: "Hawa Mahal, Jaipur" },
      hook: "Stand in front of Jaipur’s pink “Palace of Winds” and count the windows. Spoiler: there are 953 of them!",
      didYouKnow: ["Royal women watched festivals through the latticed windows without being seen.", "All those little windows let breezes flow through, which is how it got its name."],
      history: [
        'Maharaja Sawai Pratap Singh built Hawa Mahal in 1799. The architect is recorded as Lal Chand Ustad.',
        'Its five-storey front has 953 small windows (jharokhas) with fine latticework. They let the royal women watch festivals and street life without being seen.',
        'The many openings also let breezes flow through the building, which gave it its name.',
      ],
      explore: [
        'The street-side façade, best seen in the early morning light',
        'The upper floors, with views over Siredeori Bazaar and the City Palace',
        'The small museum inside',
        'Rooftop cafés across the road for a full view of the façade',
        'City Palace and Jantar Mantar, a short walk away',
      ],
      buy: [
        {
          name: 'Lac bangles',
          description: 'Bright lacquer bangles set with glass and stones, made in the lanes of the old city.',
        },
        {
          name: 'Gems and silver jewellery',
          description: 'Johari Bazaar, next to Hawa Mahal, has been Jaipur’s jewellers’ market for generations. Buy from shops that give a certificate for gemstones.',
        },
        {
          name: 'Jaipuri razai and mojaris',
          description: 'Light cotton-filled quilts and embroidered leather slippers, sold in Bapu Bazaar and Nehru Bazaar.',
        },
      ],
    },
    {
      id: 'city-palace-udaipur',
      name: 'City Palace',
      city: 'Udaipur',
      summary: 'A vast palace complex rising above the east bank of Lake Pichola.',
      location: { lat: 24.576, lng: 73.683, label: "City Palace, Udaipur" },
      hook: "A dreamy white palace floating above Lake Pichola, where Maharanas kept building for about 400 years.",
      didYouKnow: ["Legend says a sage meditating on this hill told Udai Singh II to build his capital here.", "It’s really many palaces joined together, each added by a later Maharana."],
      history: [
        'Maharana Udai Singh II of Mewar began the palace in the mid-1500s, when he moved the Sisodia capital from Chittorgarh to the shores of Lake Pichola.',
        'Local tradition says a sage meditating on the hill advised him to build here. The spot is remembered in the Rai Angan (Royal Courtyard).',
        'Later Maharanas kept adding to it for about four centuries, so the palace is a group of many palaces joined together.',
      ],
      explore: [
        'City Palace Museum, with Mewar paintings, armour and royal rooms',
        'Mor Chowk (Peacock Courtyard), with glass-mosaic peacocks',
        'Views of Lake Pichola, Jag Mandir and the Lake Palace',
        'A boat ride on Lake Pichola at sunset',
        'Jagdish Temple, just outside the palace gate',
      ],
      buy: [
        {
          name: 'Miniature paintings',
          description: 'Detailed paintings in the Mewar style, often on paper or silk, made by local artists.',
        },
        {
          name: 'Pichwai paintings',
          description: 'Large cloth paintings of Shrinathji (Krishna), a tradition from nearby Nathdwara.',
        },
        {
          name: 'Wooden toys and Kavad',
          description: 'Painted wooden toys and Kavad, folding wooden storytelling shrines, from the Mewar region.',
        },
      ],
    },
    {
      id: 'mehrangarh-fort',
      name: 'Mehrangarh Fort',
      city: 'Jodhpur',
      summary: 'A towering fort on a rocky hill above the blue houses of Jodhpur.',
      location: { lat: 26.29806, lng: 73.01889, label: "Mehrangarh Fort, Jodhpur" },
      hook: "A giant fort towering over the blue city of Jodhpur. The views from the ramparts are breathtaking!",
      didYouKnow: ["Rao Jodha founded both the fort and the city of Jodhpur in 1459.", "The fort stands on a hill about 120 metres above the city."],
      history: [
        'Rao Jodha, ruler of the Rathore clan, founded the fort in 1459 when he moved his capital from Mandore. He also founded the city of Jodhpur.',
        'The fort stands on a hill about 120 metres (400 feet) above the city. Most of the buildings you see today were added in the 17th century and later.',
        'Jayapol, the “Victory Gate”, was built by Maharaja Man Singh in the early 19th century to celebrate victories over the armies of Jaipur and Bikaner.',
      ],
      explore: [
        'Mehrangarh Museum: palanquins, howdahs, arms, paintings and textiles',
        'Moti Mahal (Pearl Palace) and Phool Mahal (Flower Palace)',
        'The seven gates, including Jayapol and Lohapol',
        'Chamunda Mata Temple at the southern end of the fort',
        'Ramparts with views over the blue city',
        'Jaswant Thada, a white marble memorial nearby',
      ],
      buy: [
        {
          name: 'Bandhej (tie-dye) textiles',
          description: 'Dotted tie-and-dye sarees, dupattas and turbans, a Marwar speciality.',
        },
        {
          name: 'Jodhpuri mojaris',
          description: 'Hand-stitched leather slippers, often embroidered.',
        },
        {
          name: 'Spices from Sardar Market',
          description: 'Local spices, including Mathania red chillies, from the market around the Ghanta Ghar (clock tower).',
        },
      ],
    },
    {
      id: 'jaisalmer-fort',
      name: 'Jaisalmer Fort',
      city: 'Jaisalmer',
      summary: 'The golden “Sonar Quila”, a living fort of yellow sandstone in the Thar Desert.',
      location: { lat: 26.9127, lng: 70.9126, label: "Jaisalmer Fort" },
      hook: "A golden fort that glows like honey at sunset, and people still live inside it today!",
      didYouKnow: ["Around 3,000 people live, work and run shops inside its walls.", "Seven carved Jain temples hide in its narrow lanes."],
      history: [
        'Rawal Jaisal, a Bhati Rajput ruler, founded the fort in 1156 (some sources say 1155) on Trikuta hill, moving from his older capital at Lodhruva.',
        'It is one of the few “living forts” in the world: around 3,000 people still live, work and run shops inside its walls.',
        'Inside are seven Jain temples of yellow sandstone, built between the 12th and 16th centuries.',
        'In 2013 it was listed as a UNESCO World Heritage Site as one of the Hill Forts of Rajasthan.',
      ],
      explore: [
        'The Jain temples inside the fort',
        'Raj Mahal (the royal palace) and its museum',
        'Lanes of houses, shops and cafés within the walls',
        'Patwon ki Haveli and other carved havelis in the town',
        'Gadisar Lake',
        'Sunset over the sand dunes at Sam or Khuri',
      ],
      buy: [
        {
          name: 'Pokaran pottery',
          description: 'Pinkish clay pottery from Pokaran in Jaisalmer district, with a GI tag.',
        },
        {
          name: 'Mirror-work embroidery',
          description: 'Bags, cushion covers and wall hangings stitched with tiny mirrors, made in nearby desert villages.',
        },
        {
          name: 'Yellow-stone carvings',
          description: 'Small items carved from the same golden sandstone used to build the fort.',
        },
      ],
    },
    {
      id: 'chittorgarh-fort',
      name: 'Chittorgarh Fort',
      city: 'Chittorgarh',
      summary: 'One of India’s largest forts, a symbol of Rajput courage and sacrifice.',
      location: { lat: 24.88722, lng: 74.64694, label: "Chittorgarh Fort" },
      hook: "Walk through centuries of Rajput courage at one of the largest forts in India.",
      didYouKnow: ["Rana Kumbha built the Vijay Stambh to celebrate a victory in the 1440s.", "After Akbar’s siege of 1567–68, Mewar’s capital moved to Udaipur."],
      history: [
        'The fort was the capital of Mewar for centuries. It stands on a hill about 180 metres high above the Berach river.',
        'It faced three famous sieges: by Alauddin Khalji in 1303, by Bahadur Shah of Gujarat in 1535, and by the Mughal emperor Akbar in 1567–68. The later sieges ended in jauhar, the mass self-immolation of the fort’s women.',
        'Rana Kumbha built the Vijay Stambh (Victory Tower) in the 1440s to mark his victory over Mahmud Khalji of Malwa.',
        'After Akbar’s siege, the Mewar capital moved to Udaipur. The fort is one of the six UNESCO-listed Hill Forts of Rajasthan (2013).',
      ],
      explore: [
        'Vijay Stambh, the nine-storey Victory Tower',
        'Kirti Stambh, a 12th-century Jain tower dedicated to Adinath',
        'Rani Padmini’s Palace beside a water tank',
        'Meera Temple, linked to the poet-saint Meera Bai',
        'Rana Kumbha’s Palace ruins',
        'Gaumukh Kund, a spring-fed reservoir',
      ],
      buy: [
        {
          name: 'Akola dabu prints',
          description: 'Mud-resist block-printed fabric from Akola village in Chittorgarh district.',
        },
        {
          name: 'Bassi wooden crafts',
          description: 'Brightly painted wooden figures, toys and Kavad from Bassi village near Chittorgarh.',
        },
        {
          name: 'Thewa jewellery',
          description: 'Gold leaf fused onto coloured glass, a GI-tagged craft from nearby Pratapgarh.',
        },
      ],
    },
    {
      id: 'ranthambore',
      name: 'Ranthambore National Park',
      city: 'Sawai Madhopur',
      summary: 'One of the best places in India to see wild tigers, with a 1,000-year-old fort inside.',
      location: { lat: 26.02038, lng: 76.455, label: "Ranthambore Fort, inside the national park" },
      hook: "Jungle, lakes, ancient ruins and, if you’re lucky, a tiger strolling right past your jeep!",
      didYouKnow: ["Ranthambore was among India’s first nine Project Tiger reserves in 1973.", "There is a fort more than 1,000 years old inside the park."],
      history: [
        'The forests were once the private hunting grounds of the Maharajas of Jaipur.',
        'Ranthambore was among the first nine tiger reserves chosen when India launched Project Tiger in 1973. Its core area became a national park in 1980.',
        'Ranthambore Fort, inside the park, is more than a thousand years old. It is one of the six UNESCO-listed Hill Forts of Rajasthan (2013).',
      ],
      explore: [
        'Jeep or canter safaris to look for tigers, leopards and sloth bears',
        'Ranthambore Fort and the Trinetra Ganesh Temple inside it',
        'Padam Talao, Rajbagh and Malik Talao lakes, with old ruins on their banks',
        'Birdwatching: over 300 bird species have been recorded in the area',
        'Book safaris in advance on the official Rajasthan Forest Department website',
      ],
      buy: [
        {
          name: 'Village crafts',
          description: 'Patchwork, embroidery and block prints made by women’s craft groups in villages around the park.',
        },
        {
          name: 'Tiger-themed art',
          description: 'Paintings and prints of wildlife by local artists in Sawai Madhopur.',
        },
        {
          name: 'Guavas (in season)',
          description: 'Sawai Madhopur is known for its guava orchards; look for them in winter.',
        },
      ],
    },
    {
      id: 'pushkar',
      name: 'Pushkar',
      city: 'Pushkar, near Ajmer',
      summary: 'A holy lakeside town of ghats and temples, home to a rare Brahma temple.',
      location: { lat: 26.48722, lng: 74.55417, label: "Brahma Temple and Pushkar Lake" },
      hook: "A magical lakeside town of 52 ghats, glowing evening aartis and one of the world’s rare Brahma temples.",
      didYouKnow: ["Legend says the lake formed where a lotus fell from Lord Brahma’s hand.", "Every Kartik month the town fills up for the famous Pushkar Camel Fair."],
      history: [
        'Pushkar is one of the oldest pilgrimage towns in India. Legend says the lake formed where a lotus fell from the hand of Lord Brahma.',
        'Its Brahma Temple is one of the very few temples in the world dedicated to Brahma, the Hindu creator god.',
        'The lake is ringed by 52 ghats (bathing steps). Pilgrims bathe here especially in the month of Kartik.',
        'Each year around Kartik Purnima (October–November) the town hosts the Pushkar Fair, famous for its camel and livestock trading.',
      ],
      explore: [
        'Brahma Temple, with its red spire',
        'The ghats of Pushkar Lake, especially at the evening aarti',
        'Savitri Temple on the hilltop: walk or take the ropeway for sunset',
        'The main bazaar along the lake',
        'Pushkar Camel Fair, if you visit in October or November',
      ],
      buy: [
        {
          name: 'Rose products',
          description: 'Rose water, gulkand (rose-petal preserve) and rose oils from the rose farms around Pushkar.',
        },
        {
          name: 'Silver jewellery',
          description: 'Tribal-style silver rings, anklets and earrings sold in the main bazaar.',
        },
        {
          name: 'Malpua',
          description: 'A sweet deep-fried pancake soaked in syrup, a Pushkar favourite to try fresh.',
        },
      ],
    },
    {
      id: 'dilwara-temples',
      name: 'Dilwara Temples',
      city: 'Mount Abu',
      summary: 'Five Jain temples famed for some of the finest marble carving in India.',
      location: { lat: 24.60931, lng: 72.72306, label: "Dilwara Temples, Mount Abu" },
      hook: "Plain on the outside, jaw-dropping on the inside: marble carved so finely it looks like lace.",
      didYouKnow: ["The oldest temple, Vimal Vasahi, was built by 1031, almost 1,000 years ago.", "Photography isn’t allowed inside, so take the time to soak it all in."],
      history: [
        'The oldest, Vimal Vasahi, dedicated to Adinath, was built by 1031 by Vimal Shah, a minister of the Solanki (Chaulukya) king Bhima I of Gujarat.',
        'Luna Vasahi, dedicated to Neminath, was built around 1230 by the brothers Vastupala and Tejpala, ministers of the Vaghela ruler of Gujarat.',
        'The other three temples were added between the 15th and 16th centuries.',
        'Plain on the outside, the temples are covered inside with delicate white marble carving on ceilings, pillars and doorways.',
      ],
      explore: [
        'Vimal Vasahi and its carved domed ceiling',
        'Luna Vasahi, known for the marble lotus hanging from its central ceiling',
        'Pittalhar temple, with a large metal idol of Rishabhdev',
        'Note: photography is not allowed inside the temples, and visiting hours for tourists are limited',
        'Nakki Lake and Sunset Point in Mount Abu',
      ],
      buy: [
        {
          name: 'Marble handicrafts',
          description: 'Small marble idols, boxes and coasters made by local carvers.',
        },
        {
          name: 'Rajasthani textiles',
          description: 'Bandhej and block-printed fabrics from the government emporiums near Nakki Lake.',
        },
      ],
    },
    {
      id: 'kumbhalgarh-fort',
      name: 'Kumbhalgarh Fort',
      city: 'Rajsamand district, near Udaipur',
      summary: 'A mountain fort whose walls run for about 36 km through the Aravalli hills.',
      location: { lat: 25.14889, lng: 73.58028, label: "Kumbhalgarh Fort" },
      hook: "Walk along the “Great Wall of India”, a fort wall that snakes about 36 km over the Aravalli hills.",
      didYouKnow: ["Maharana Pratap, Mewar’s most famous warrior king, was born here in 1540.", "More than 300 old temples stand inside the fort walls."],
      history: [
        'Rana Kumbha of Mewar ordered the fort built in the 15th century; an inscription dates the start to 1448. It was designed by the architect Mandan.',
        'Its outer wall runs for about 36 km, which is why it is often called the “Great Wall of India”.',
        'Maharana Pratap, Mewar’s most famous warrior king, was born here in 1540.',
        'It is one of the six UNESCO-listed Hill Forts of Rajasthan (2013).',
      ],
      explore: [
        'Walk a stretch of the great wall',
        'Badal Mahal (Palace of Clouds) at the top of the fort',
        'More than 300 old temples inside the walls, including Neelkanth Mahadev',
        'The evening light-and-sound show',
        'Kumbhalgarh Wildlife Sanctuary around the fort',
      ],
      buy: [
        {
          name: 'Molela terracotta',
          description: 'Hand-made clay plaques of folk gods from Molela village in Rajsamand district, a GI-tagged craft.',
        },
        {
          name: 'Pichwai paintings',
          description: 'Cloth paintings of Shrinathji from nearby Nathdwara.',
        },
        {
          name: 'Silver meenakari',
          description: 'Enamelled silver jewellery and items, a speciality of the Nathdwara area.',
        },
      ],
    },
  ],
};

export const india: Country = {
  id: 'india',
  name: 'India',
  states: [rajasthan],
};

export function getState(stateId: string): State | undefined {
  return india.states.find((s) => s.id === stateId);
}

export function getPlace(placeId: string): { place: Place; state: State } | undefined {
  for (const state of india.states) {
    const place = state.places.find((p) => p.id === placeId);
    if (place) return { place, state };
  }
  return undefined;
}

export function searchPlaces(query: string): { place: Place; state: State }[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: { place: Place; state: State }[] = [];
  for (const state of india.states) {
    for (const place of state.places) {
      const haystack = [place.name, place.city, state.name, place.summary].join(' ').toLowerCase();
      if (haystack.includes(q)) results.push({ place, state });
    }
  }
  return results;
}
