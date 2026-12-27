// Travel data, organised as Country > State > Town > Places,
// for example India > Rajasthan > Jaipur > Hawa Mahal.
// To add a new state, add an entry to `india.states`; to add a town, add an entry to a state's `towns`.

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

const rajasthan: State = {
  id: 'rajasthan',
  name: 'Rajasthan',
  tagline: 'Forts, palaces, deserts and lakes in the land of kings',
  icon: '🏰',
  towns: [
    {
      id: 'jaipur',
      name: 'Jaipur',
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
      ],
    },
    {
      id: 'udaipur',
      name: 'Udaipur',
      places: [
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
      ],
    },
    {
      id: 'jodhpur',
      name: 'Jodhpur',
      places: [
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
      ],
    },
    {
      id: 'jaisalmer',
      name: 'Jaisalmer',
      places: [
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
      ],
    },
    {
      id: 'chittorgarh',
      name: 'Chittorgarh',
      places: [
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
      ],
    },
    {
      id: 'sawai-madhopur',
      name: 'Sawai Madhopur',
      places: [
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
      ],
    },
    {
      id: 'pushkar',
      name: 'Pushkar',
      places: [
        {
          id: 'pushkar',
          name: 'Pushkar Lake and Brahma Temple',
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
      ],
    },
    {
      id: 'mount-abu',
      name: 'Mount Abu',
      places: [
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
      ],
    },
    {
      id: 'kumbhalgarh',
      name: 'Kumbhalgarh',
      places: [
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
    },
  ],
};

const himachalPradesh: State = {
  id: 'himachal-pradesh',
  name: 'Himachal Pradesh',
  tagline: 'Snowy peaks, pine valleys and mountain monasteries',
  icon: '🏔️',
  towns: [
    {
      id: 'shimla',
      name: 'Shimla',
      places: [
        {
          id: 'shimla-ridge',
          name: 'The Ridge and Mall Road',
          city: 'Shimla',
          summary: 'The open heart of the old summer capital, with Christ Church and mountain views.',
          location: { lat: 31.1043, lng: 77.176, label: 'Christ Church, The Ridge, Shimla' },
          hook: 'Stroll through a car-free hilltop town where a pale yellow church glows against the Himalayas.',
          didYouKnow: [
            'Shimla’s main water tanks are hidden right under the Ridge, so you walk on top of them.',
            'Ordinary traffic isn’t allowed on Mall Road; only emergency vehicles may drive there.',
          ],
          history: [
            'Shimla became the summer capital of British India in 1864. Each year the government moved up here from the hot plains.',
            'Christ Church, on the Ridge, was finished in 1857 after 11 years of work. Its clock was a gift from Colonel Dumbleton in 1860.',
            'The Ridge is still the town’s meeting place, where fairs, festivals and public functions are held.',
          ],
          explore: [
            'Christ Church and its stained-glass windows',
            'Scandal Point, where the Ridge meets Mall Road',
            'The Gaiety Heritage Cultural Complex, a Victorian theatre',
            'Lakkar Bazaar, the wooden crafts market at the east end of the Ridge',
            'Jakhu Temple on the hill above, with its giant statue of Hanuman',
          ],
          buy: [
            {
              name: 'Wooden crafts from Lakkar Bazaar',
              description: 'Carved and turned wooden items from the town’s wooden crafts market, next to the Ridge.',
            },
            {
              name: 'Himachali caps',
              description: 'Round woollen caps with a colourful band, worn across Himachal Pradesh.',
            },
            {
              name: 'Woollen shawls and scarves',
              description: 'Warm woven shawls and scarves, one of the traditional crafts sold in Shimla’s markets.',
            },
          ],
        },
        {
          id: 'kalka-shimla-railway',
          name: 'Kalka–Shimla Railway',
          city: 'Kalka to Shimla',
          summary: 'The narrow-gauge “toy train” that climbs through tunnels and over arched bridges to Shimla.',
          location: { lat: 31.1025, lng: 77.16, label: 'Shimla Railway Station' },
          hook: 'Hop on a little train that wriggles up the mountains through more than 100 tunnels.',
          didYouKnow: [
            'The rails are only 762 mm (2 ft 6 in) apart, less than half the width of India’s main railway lines.',
            'The longest tunnel, at Barog, is more than 1.1 km long.',
          ],
          history: [
            'The line was built between 1898 and 1903 to connect Shimla, the summer capital, with the rest of India’s railways. It opened on 9 November 1903.',
            'It runs for about 96 km from Kalka to Shimla.',
            'In 2008 it joined the Darjeeling and Nilgiri lines in the UNESCO World Heritage Site “Mountain Railways of India”.',
          ],
          explore: [
            'The full ride between Kalka and Shimla, with valley views the whole way',
            'The multi-storey arched stone bridges',
            'Barog station, beside the longest tunnel',
            'Shimla’s hillside railway station',
          ],
          buy: [
            {
              name: 'Himachali caps',
              description: 'Round woollen caps with a colourful band, sold in the markets of Shimla at the end of the line.',
            },
            {
              name: 'Wooden crafts from Lakkar Bazaar',
              description: 'Carved and turned wooden items from Shimla’s wooden crafts market.',
            },
          ],
        },
      ],
    },
    {
      id: 'manali',
      name: 'Manali',
      places: [
        {
          id: 'hadimba-temple',
          name: 'Hadimba Temple',
          city: 'Manali',
          summary: 'A tiered wooden temple from 1553, standing in a forest of tall cedars.',
          location: { lat: 32.2484, lng: 77.1809, label: 'Hadimba Devi Temple, Manali' },
          hook: 'Walk into a hushed cedar forest and find a wooden temple that looks straight out of a fairy tale.',
          didYouKnow: [
            'It honours Hadimba, who legend says was born a demoness and married Bhima of the Mahabharata.',
            'Inside there is a huge rock with a carved footprint, worshipped as the goddess’s own.',
          ],
          history: [
            'Maharaja Bahadur Singh of Kullu built the temple in 1553.',
            'It is about 24 metres high, with three square roofs of timber tiles and a cone-shaped brass roof on top.',
            'The wooden doorway is carved with the goddess Durga, animals, dancers, leafy patterns and scenes from Krishna’s life.',
            'A fair is held here every May to mark Hadimba Devi’s birthday.',
          ],
          explore: [
            'The carved wooden doorway',
            'The Dhungri cedar forest around the temple',
            'The shrine of Ghatotkacha, Hadimba’s son, nearby',
            'The Museum of Himachal Culture and Folk Art',
            'The hot springs and old temples of Vashisht village',
          ],
          buy: [
            {
              name: 'Kullu shawls',
              description: 'Handwoven woollen shawls with bright patterned bands at the ends. A GI-tagged craft of the Kullu Valley.',
            },
            {
              name: 'Himachali caps',
              description: 'Round woollen caps with a colourful patterned band, often woven in the Kullu Valley.',
            },
          ],
        },
        {
          id: 'solang-valley',
          name: 'Solang Valley',
          city: 'Near Manali',
          summary: 'A bowl of meadows and snow slopes, known for skiing, paragliding and cable car rides.',
          location: { lat: 32.3161, lng: 77.1566, label: 'Solang Valley, near Manali' },
          hook: 'Ski it in winter, fly over it in summer: this valley is Manali’s giant outdoor playground.',
          didYouKnow: [
            'The name joins “Solang”, a nearby village, with “nullah”, a mountain stream.',
            'The same slopes used for skiing in winter are used for zorbing and paragliding in summer.',
          ],
          history: [
            'Solang lies about 13 km from Manali, near the head of the Kullu Valley.',
            'Manali was the start of an old trade route over the Rohtang and Baralacha passes to Lahaul, Ladakh and Kashmir.',
            'The Atal Tunnel now carries the road under the Rohtang Pass, linking this side of the mountains with Lahaul.',
          ],
          explore: [
            'The ropeway (cable car), for wide mountain views',
            'Skiing and snow play in winter',
            'Paragliding and zorbing in the warmer months',
            'The Atal Tunnel and the Lahaul Valley beyond it',
          ],
          buy: [
            {
              name: 'Kullu shawls',
              description: 'Handwoven woollen shawls with bright patterned bands at the ends. A GI-tagged craft of the Kullu Valley.',
            },
            {
              name: 'Lahauli socks and gloves',
              description: 'Thick hand-knitted woollens with bold patterns from Lahaul, beyond the Atal Tunnel. GI-tagged since 2021.',
            },
          ],
        },
      ],
    },
    {
      id: 'banjar',
      name: 'Banjar',
      places: [
        {
          id: 'great-himalayan-national-park',
          name: 'Great Himalayan National Park',
          city: 'Kullu district',
          summary: 'A UNESCO-listed wilderness of forests, high meadows and glaciers, explored only on foot.',
          location: { lat: 31.6375, lng: 77.3444, label: 'Banjar, the town on the way to the Tirthan Valley side of the park' },
          hook: 'Leave the roads behind and trek into the wild home of snow leopards and rainbow-bright pheasants.',
          didYouKnow: [
            'The park has the world’s largest known population of the western tragopan, a rare and colourful pheasant.',
            'A little over half of the park lies above 4,000 metres.',
          ],
          history: [
            'Scientists surveyed the Kullu district in the early 1980s and chose the Banjar area as the best place for a park.',
            'It was officially declared a national park in 1999.',
            'UNESCO made it a World Heritage Site on 23 June 2014 for its rich mountain wildlife.',
          ],
          explore: [
            'Day walks and longer treks in the Tirthan and Sainj valleys',
            'Birdwatching: 209 species have been confirmed here',
            'Village homestays in the ecozone, the area around the park',
            'Trout fishing in the permitted parts of the ecozone',
          ],
          buy: [
            {
              name: 'Kullu shawls',
              description: 'Handwoven woollen shawls with bright patterned bands at the ends. A GI-tagged craft of the Kullu Valley.',
            },
            {
              name: 'Himachali caps',
              description: 'Round woollen caps with a colourful patterned band, often woven in the Kullu Valley.',
            },
          ],
        },
      ],
    },
    {
      id: 'jibhi',
      name: 'Jibhi',
      places: [
        {
          id: 'jibhi-waterfall',
          name: 'Jibhi Waterfall',
          city: 'Jibhi, Banjar valley',
          summary: 'A slender waterfall in a shady, fern-covered gorge close to Jibhi village.',
          location: { lat: 31.586, lng: 77.3518, label: 'Jibhi Waterfall, near Jibhi village' },
          hook: 'Follow the stream over little wooden bridges to a waterfall hidden among mossy rocks and ferns.',
          didYouKnow: [
            'The Pushpabhadra stream flows through Jibhi and joins the Tirthan River at Banjar.',
            'The Tirthan River is protected by law in Himachal Pradesh as a free-flowing river.',
          ],
          history: [
            'We found no reliable written history of the waterfall itself. It is a natural spot, and the sign on its gate carries the name of the Himachal Pradesh Forest Department.',
            'Jibhi is part of the Banjar region of Kullu district. The region belongs to Seraj, a cultural area with its own dialect, Seraji.',
            'Floods in 2023 destroyed a bridge at the waterfall.',
          ],
          explore: [
            'The waterfall and the pool at its foot',
            'The arched wooden footbridges over the stream',
            'Chehni Kothi, the tower-like fort of the deity Shringa Rishi, in the Banjar area',
            'Shoja, a quiet hamlet on the road to Jalori Pass',
            'Jalori Pass, with wide views of snowy ranges and a day hike to Serolsar Lake',
          ],
          buy: [
            {
              name: 'Kullu shawls',
              description: 'Handwoven woollen shawls with bright patterned bands at the ends. A GI-tagged craft of the Kullu Valley.',
            },
            {
              name: 'Himachali caps',
              description: 'Round woollen caps with a colourful patterned band, often woven in the Kullu Valley.',
            },
          ],
        },
      ],
    },
    {
      id: 'mcleod-ganj',
      name: 'McLeod Ganj',
      places: [
        {
          id: 'tsuglagkhang',
          name: 'Tsuglagkhang Complex',
          city: 'McLeod Ganj, Dharamshala',
          summary: 'The Dalai Lama’s temple, the centre of Tibetan life in exile.',
          location: { lat: 32.2325, lng: 76.3244, label: 'Tsuglagkhang Complex, McLeod Ganj' },
          hook: 'Spin the prayer wheels, listen to the chanting and feel a little piece of Tibet in the Indian hills.',
          didYouKnow: [
            'On most afternoons you can watch monks debate here, clapping and stamping to make their point.',
            'McLeod Ganj is nicknamed “Little Lhasa”, after the capital of Tibet.',
          ],
          history: [
            'McLeod Ganj began as a British hill settlement, named after Donald McLeod, a lieutenant governor of Punjab.',
            'It has been home to a large Tibetan community since 1959, when the Dalai Lama left Tibet.',
            'The complex holds the main temple, the Namgyal Monastery and the Dalai Lama’s home, which is not open to visitors.',
            'The Kalachakra Temple beside it was built in 1992 and has detailed “Wheel of Time” murals.',
          ],
          explore: [
            'The main temple and its 3-metre gilded statue of the Buddha',
            'Monks debating in the afternoon',
            'The Kalachakra Temple murals',
            'The church of St John in the Wilderness, built in 1852',
            'Norbulingka Institute, where artisans practise Tibetan crafts',
          ],
          buy: [
            {
              name: 'Thangka paintings',
              description: 'Tibetan Buddhist scroll paintings of deities and mandalas, painted by hand on cloth.',
            },
            {
              name: 'Tibetan handicrafts',
              description: 'Prayer flags, carved wood, textiles and other crafts made by the Tibetan community.',
            },
            {
              name: 'Kangra tea',
              description: 'Tea grown on the slopes below the Dhauladhar mountains. It has a GI tag.',
            },
          ],
        },
      ],
    },
    {
      id: 'kangra',
      name: 'Kangra',
      places: [
        {
          id: 'kangra-fort',
          name: 'Kangra Fort',
          city: 'Kangra',
          summary: 'The largest fort in the Himalayas, on a cliff with the Dhauladhar peaks behind.',
          location: { lat: 32.0873, lng: 76.2552, label: 'Kangra Fort, Old Kangra' },
          hook: 'Climb through gate after gate of a fort so strong people said: “He who holds Kangra holds the hills.”',
          didYouKnow: [
            'Legend tells of 21 treasure wells in the fort, eight of them still waiting to be found.',
            'Several gates carry the names of those who captured the fort, such as Jahangir and Ranjit Singh.',
          ],
          history: [
            'The fort was built by the Katoch kings of Kangra. Its exact age is uncertain, but it is among the oldest forts in India.',
            'It held out against a Mughal siege in 1615, then fell to Emperor Jahangir’s army in 1620.',
            'Raja Sansar Chand II won it back for the Katoch family in the 1780s. In 1809 it passed to Maharaja Ranjit Singh, and in 1846 to the British.',
            'The great Kangra earthquake of 4 April 1905 badly damaged the fort, and the garrison left. The Archaeological Survey of India now protects it.',
          ],
          explore: [
            'The line of gates, including the Jahangiri and Ranjit Singh gates',
            'The carved stone Laxmi Narayan and Ambika Devi temples',
            'The watchtower, for views over the rivers and mountains',
            'The Kapoorsagar stepwell',
          ],
          buy: [
            {
              name: 'Kangra paintings',
              description: 'Delicate miniature paintings, often of Radha and Krishna, in a style loved by the hill kings. GI-tagged.',
            },
            {
              name: 'Kangra tea',
              description: 'Tea grown on the slopes below the Dhauladhar mountains. It has a GI tag.',
            },
          ],
        },
      ],
    },
    {
      id: 'dalhousie',
      name: 'Dalhousie',
      places: [
        {
          id: 'khajjiar',
          name: 'Khajjiar',
          city: 'Near Dalhousie, Chamba district',
          summary: 'A green, saucer-shaped meadow ringed by cedar forest, with a small lake in the middle.',
          location: { lat: 32.5464, lng: 76.058, label: 'Khajjiar Lake' },
          hook: 'Step out of a dark cedar forest onto a bright green meadow they call India’s “Mini Switzerland”.',
          didYouKnow: [
            'A Swiss envoy named it “Mini Switzerland” on 7 July 1992.',
            'A stone from Khajjiar was taken to Bern, the Swiss capital, to become part of a sculpture.',
          ],
          history: [
            'Khajjiar takes its name from Khajji Naga, the serpent god of its old temple.',
            'The temple is said to date back to the 10th century. Its wooden carvings mix Hindu and Mughal styles.',
            'Nearby Chamba became a royal capital in 920, when Raja Sahil Varman moved there from Bharmour.',
          ],
          explore: [
            'The meadow and its little lake',
            'Khajji Naga Temple and its carved wooden figures',
            'Kalatop Wildlife Sanctuary',
            'Dainkund Peak, the “Singing Hill”, near Dalhousie',
            'The old temples and Bhuri Singh Museum in Chamba town',
          ],
          buy: [
            {
              name: 'Chamba rumal',
              description: 'A square cloth embroidered with scenes like a miniature painting, the same on both sides. GI-tagged.',
            },
            {
              name: 'Chamba chappal',
              description: 'Handmade leather slippers decorated with bright silk and golden embroidery. GI-tagged since 2021.',
            },
          ],
        },
      ],
    },
    {
      id: 'kaza',
      name: 'Kaza',
      places: [
        {
          id: 'key-monastery',
          name: 'Key Monastery',
          city: 'Near Kaza, Spiti',
          summary: 'The largest monastery in the Spiti Valley, stacked up a cone-shaped hill.',
          location: { lat: 32.2978, lng: 78.0119, label: 'Key Monastery, Spiti' },
          hook: 'High in a cold desert, a jumble of white rooms climbs a hill like a castle made of building blocks.',
          didYouKnow: [
            'The monastery has a collection of old weapons, which may have been used to keep raiders away.',
            'Its rooms are joined by dark passages, twisting stairs and small doors, like a maze.',
          ],
          history: [
            'Tradition says it was founded in the 11th century by Dromtön, a pupil of the teacher Atisha, but its exact age is uncertain.',
            'It was attacked several times over the centuries, and an earthquake in 1975 damaged it. It has since been restored.',
            'In August 2000 the Dalai Lama led a Kalachakra ceremony here, attended by thousands of people.',
            'It is still a working monastery where many lamas are trained.',
          ],
          explore: [
            'The prayer rooms, with their murals and thangkas',
            'The view over the Spiti River from the top',
            'Kibber village, high above the monastery',
            'Tabo Monastery, built in 996, and cliff-top Dhankar',
            'Langza, a village known for its fossils and giant Buddha statue',
          ],
          buy: [
            {
              name: 'Spiti carpets and shawls',
              description: 'Handmade woollen carpets and shawls from Spiti villages such as Langza.',
            },
            {
              name: 'Spiti pottery',
              description: 'Handcrafted pottery from Langza village.',
            },
            {
              name: 'Lahauli socks and gloves',
              description: 'Thick hand-knitted woollens with bold patterns from neighbouring Lahaul. GI-tagged since 2021.',
            },
          ],
        },
      ],
    },
    {
      id: 'sangla',
      name: 'Sangla',
      places: [
        {
          id: 'chitkul',
          name: 'Chitkul',
          city: 'Baspa Valley, Kinnaur',
          summary: 'The last and highest village in the Baspa Valley, near the Tibet border.',
          location: { lat: 31.3518, lng: 78.4368, label: 'Chitkul village' },
          hook: 'Follow the road until it runs out, and you’ll find wooden houses, a clear river and huge snowy peaks.',
          didYouKnow: [
            'At about 3,450 metres, Chitkul is higher than any other village in the Baspa Valley.',
            'The village goddess, Mathi, has an ark made of walnut wood topped with yak-tail hair.',
          ],
          history: [
            'Chitkul lies on the old Indo-Tibetan road, near a border once crossed by traders and pilgrims.',
            'It has three temples to the goddess Mathi. The main one is said to have been built about 500 years ago by someone from Garhwal.',
            'People in Kinnaur follow both Hindu and Buddhist traditions, and the village has a small Buddhist temple too.',
          ],
          explore: [
            'The Baspa River and its meadows',
            'The Mathi Devi temple and old wooden houses',
            'The day walk to the Nagashi border-police post, about 4 km away',
            'Sangla and Kamru Fort, further down the valley',
            'Batseri village, known for its handicrafts',
          ],
          buy: [
            {
              name: 'Kinnauri shawls',
              description: 'Fine woollen shawls with geometric patterns and Buddhist symbols. GI-tagged.',
            },
            {
              name: 'Kinnauri caps',
              description: 'Round woollen caps, usually grey or white with a coloured velvet band. Green is the favourite.',
            },
            {
              name: 'Chilgoza (pine nuts)',
              description: 'Long, thin pine nuts gathered from the chilgoza pines of Kinnaur.',
            },
          ],
        },
      ],
    },
  ],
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

function everyPlace(): FoundPlace[] {
  return india.states.flatMap((state) =>
    state.towns.flatMap((town) => town.places.map((place) => ({ place, town, state }))),
  );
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
