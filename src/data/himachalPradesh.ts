import type { BuyItem, State } from './places';

// Shopping lists shared by the places in an area.

const shimlaShopping: BuyItem[] = [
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
];

const kulluShopping: BuyItem[] = [
  {
    name: 'Kullu shawls',
    description: 'Handwoven woollen shawls with bright patterned bands at the ends. A GI-tagged craft of the Kullu Valley.',
  },
  {
    name: 'Himachali caps',
    description: 'Round woollen caps with a colourful patterned band, often woven in the Kullu Valley.',
  },
];

const dharamshalaShopping: BuyItem[] = [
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
];

const kangraShopping: BuyItem[] = [
  {
    name: 'Kangra paintings',
    description: 'Delicate miniature paintings, often of Radha and Krishna, in a style loved by the hill kings. GI-tagged.',
  },
  {
    name: 'Kangra tea',
    description: 'Tea grown on the slopes below the Dhauladhar mountains. It has a GI tag.',
  },
];

const chambaShopping: BuyItem[] = [
  {
    name: 'Chamba rumal',
    description: 'A square cloth embroidered with scenes like a miniature painting, the same on both sides. GI-tagged.',
  },
  {
    name: 'Chamba chappal',
    description: 'Handmade leather slippers decorated with bright silk and golden embroidery. GI-tagged since 2021.',
  },
];

const spitiShopping: BuyItem[] = [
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
];

const kinnaurShopping: BuyItem[] = [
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
];

const lahaulShopping: BuyItem[] = [
  {
    name: 'Lahauli socks and gloves',
    description: 'Thick hand-knitted woollens with bold patterns, made in Lahaul. GI-tagged since 2021.',
  },
];

const capsAndShawls: BuyItem[] = [
  {
    name: 'Himachali caps',
    description: 'Round woollen caps with a colourful band, worn across Himachal Pradesh.',
  },
  {
    name: 'Woollen shawls and scarves',
    description: 'Warm woven shawls and scarves, a traditional craft of the hills.',
  },
];

export const himachalPradesh: State = {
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
          buy: shimlaShopping,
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
        {
          id: 'jakhu-temple',
          name: 'Jakhu Temple',
          city: 'Shimla',
          summary: 'Hilltop Hanuman temple with a 108-foot statue, on the highest peak in Shimla.',
          location: { lat: 31.10117, lng: 77.18183, label: 'Jakhu Temple, Shimla' },
          hook: 'A 108-foot Hanuman stands above the treetops here, on the highest hill in Shimla.',
          didYouKnow: [
            'The giant Hanuman statue is 108 feet high and was unveiled on 4 November 2010.',
            'You can reach the temple on foot, by taxi or by a ropeway that opened in 2017.',
          ],
          history: [
            'The temple is old and is dedicated to Lord Hanuman. A postcard from 1912 already shows it with its monkeys.',
            'A festival is held here every Dussehra. Before 1972 it took place at Annandale.',
          ],
          explore: [
            'The giant statue and the temple beside it',
            'The ropeway ride from near the centre of town',
            'Views over Shimla from the hilltop',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'viceregal-lodge',
          name: 'Viceregal Lodge (Rashtrapati Niwas)',
          city: 'Shimla',
          summary: 'Grand stone mansion on Observatory Hill, once the summer home of the British Viceroys.',
          location: { lat: 31.10374, lng: 77.14174, label: 'Rashtrapati Niwas, Shimla' },
          hook: 'Talks about India’s freedom were held in this mansion, which looks like a Scottish castle in the hills.',
          didYouKnow: [
            'The final cost was around 38 lakh rupees in the 1880s.',
            'Its woodwork uses teak brought from Burma, with local cedar and walnut.',
          ],
          history: [
            'Architect Henry Irwin designed it, and Viceroy Lord Dufferin moved in on 23 July 1888.',
            'The Simla Conference of 1945, on plans for Indian self-government, was held here.',
            'Today it is the home of the Indian Institute of Advanced Study.',
          ],
          explore: [
            'The blue-grey stone front and towers',
            'The carved wooden interior',
            'The gardens on Observatory Hill',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'himachal-state-museum',
          name: 'Himachal State Museum',
          city: 'Shimla',
          summary: 'Museum of Pahari paintings, stone sculpture and dolls in an old hill mansion.',
          location: { lat: 31.10314, lng: 77.15082, label: 'Himachal State Museum, Shimla' },
          hook: 'Bride and groom dolls share this old mansion with stone carvings from the 8th century.',
          didYouKnow: [
            'The museum has a gallery of dolls dressed as brides and grooms.',
            'Its oldest stone images date back to the 8th century.',
          ],
          history: [
            'The museum is in an old hill mansion called Inverarm, near the Indian Institute of Advanced Study.',
          ],
          explore: [
            'Pahari miniature paintings',
            'Stone sculptures from across Himachal',
            'The doll gallery',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'gaiety-theatre',
          name: 'Gaiety Theatre',
          city: 'Shimla',
          summary: 'Victorian Gothic theatre on the Mall, open since 1887 and still used for plays.',
          location: { lat: 31.1046, lng: 77.17369, label: 'Gaiety Theatre, The Mall, Shimla' },
          hook: 'Rudyard Kipling once acted on this small stage, and plays are still performed on it.',
          didYouKnow: [
            'Actors such as Prithviraj Kapoor, Naseeruddin Shah and Anupam Kher have performed here.',
            'The building once held a ballroom, an armoury and a police office as well as the theatre.',
          ],
          history: [
            'The theatre opened on 30 May 1887, designed by Henry Irwin, who also designed the Viceregal Lodge.',
            'About twenty years later the building was found to be unsafe and part of it was pulled down, but the theatre was left untouched.',
          ],
          explore: [
            'The small Victorian auditorium',
            'The Gothic stone front on the Mall',
            'Exhibitions and evening plays',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'annandale',
          name: 'Annandale',
          city: 'Shimla',
          summary: 'Wide green valley floor below Shimla, with an Army Heritage Museum.',
          location: { lat: 31.1095, lng: 77.15913, label: 'Army Heritage Museum, Annandale, Shimla' },
          hook: 'The British came to this green meadow for picnics, polo and fancy dress shows.',
          didYouKnow: [
            'Local people called it Company ka Baag, the Company’s garden.',
            'One story says it is named after a valley in Scotland. Another says a British officer named it after Anna, the woman he loved.',
          ],
          history: [
            'The name was first recorded in 1834. The ground was used for fairs, polo and cricket during British rule.',
            'It is now an army area with a helipad, a golf course and the Army Heritage Museum.',
          ],
          explore: [
            'The Army Heritage Museum',
            'The meadow ringed by tall trees',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'tara-devi',
          name: 'Tara Devi Temple',
          city: 'Shimla',
          summary: 'Carved wooden hilltop temple to the goddess Tara, among deodar trees.',
          location: { lat: 31.054, lng: 77.142, label: 'Tara Devi Temple, Shimla' },
          hook: 'A king saw the goddess in a vision, and his family built her this temple on a hilltop.',
          didYouKnow: [
            'The temple stands at about 7,200 feet.',
            'Its idol is made of ashtadhatu, a mix of eight metals.',
          ],
          history: [
            'It was built by the Sen kings of Junga about 250 years ago. One account gives the date as around 1766.',
            'A later king, Balbir Sen, moved the temple to the hilltop after his own vision.',
          ],
          explore: [
            'The carved wooden doors and front',
            'Views of the hills around Shimla',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'kufri',
          name: 'Kufri',
          city: 'Kufri, near Shimla',
          summary: 'Snowy hill resort near Shimla with a Himalayan nature park.',
          location: { lat: 31.10066, lng: 77.26338, label: 'Kufri' },
          hook: 'In winter, a path through the potato fields here turns into a ski track.',
          didYouKnow: [
            'The name comes from kufr, a local word for lake.',
            'The Himalayan Nature Park here is home to birds and animals of the high mountains, including the monal pheasant.',
          ],
          history: [
            'The area was part of the Kingdom of Nepal until it passed to the British under the Sugauli Treaty.',
          ],
          explore: [
            'The Himalayan Nature Park',
            'Mahasu Peak, the highest point of Kufri',
            'Snow and winter sports in the cold months',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'mashobra',
          name: 'Mashobra',
          city: 'Mashobra, near Shimla',
          summary: 'Quiet forest town near Shimla, close to the President’s summer retreat.',
          location: { lat: 31.13079, lng: 77.22716, label: 'Mashobra' },
          hook: 'The President of India moves office to a wooden house near this quiet town for a few days each year.',
          didYouKnow: [
            'The President has two retreats: one near Mashobra and one in Secunderabad.',
            'The forests here protect the springs that supply water to Shimla.',
          ],
          history: [
            'Mashobra lies on the Hindustan–Tibet Road, built in 1850 under Lord Dalhousie.',
            'Lord and Lady Mountbatten stayed at the retreat in May 1948 before they left India, and Jawaharlal Nehru visited them there.',
          ],
          explore: [
            'Walks through pine and cedar forest',
            'Apple orchards and valley views',
          ],
          buy: shimlaShopping,
        },
        {
          id: 'naldehra',
          name: 'Naldehra',
          city: 'Naldehra, near Shimla',
          summary: 'Cedar-ringed meadow with one of India’s oldest golf courses.',
          location: { lat: 31.18337, lng: 77.18853, label: 'Naldehra' },
          hook: 'A Viceroy loved this meadow so much that he gave its name to his daughter.',
          didYouKnow: [
            'Lord Curzon named his daughter Alexandra Naldehra after this place.',
            'Legend says two local gods fought here so fiercely that the trees burnt and the stones melted, leaving a bare meadow.',
          ],
          history: [
            'The place is named after the local god Nal Deo.',
            'Lord Curzon had a nine-hole golf course made here. It now has 18 holes.',
          ],
          explore: [
            'The golf course among the cedars',
            'Easy walks in the forest',
          ],
          buy: shimlaShopping,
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
          buy: kulluShopping,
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
        {
          id: 'vashisht',
          name: 'Vashisht Temple and Hot Springs',
          city: 'Manali',
          summary: 'Old temples and hot sulphur baths in a village above the Beas.',
          location: { lat: 32.2656, lng: 77.18783, label: 'Vashisht Temple, Manali' },
          hook: 'Hot water rises straight out of the mountain here, beside a temple to a great sage.',
          didYouKnow: [
            'There are separate baths for men and women.',
            'The village has temples to Sage Vashisht, Lord Shiva and Lord Rama beside the springs.',
          ],
          history: [
            'Legend says Sage Vashisht found peace here, beside the river now called the Beas.',
            'The temple is built in kath-kuni style, with layers of wood and stone and no mortar.',
          ],
          explore: [
            'The hot spring baths',
            'The carved wooden temple',
            'The walk to Jogini Falls',
          ],
          buy: kulluShopping,
        },
        {
          id: 'manu-temple',
          name: 'Manu Temple',
          city: 'Old Manali',
          summary: 'Wooden temple to Sage Manu in the lanes of Old Manali.',
          location: { lat: 32.25701, lng: 77.17604, label: 'Manu Temple, Old Manali' },
          hook: 'Manali takes its name from Manu, the sage who began the human race again after a great flood.',
          didYouKnow: [
            'Manu is believed to be the creator of humanity.',
            'The temple is about 3 km from Manali’s main bazaar.',
          ],
          history: [
            'In Hindu tradition, Manu survived a great flood and human life began again with him.',
          ],
          explore: [
            'The wood and stone temple',
            'The narrow lanes, old houses and cafés of Old Manali',
          ],
          buy: kulluShopping,
        },
        {
          id: 'jogini-falls',
          name: 'Jogini Falls',
          city: 'Vashisht, near Manali',
          summary: 'Tall waterfall reached by a short walk through orchards from Vashisht.',
          location: { lat: 32.27519, lng: 77.188, label: 'Jogini Falls, Vashisht' },
          hook: 'Follow a path through apple orchards and the sound of falling water leads you here.',
          didYouKnow: [
            'The water drops about 150 feet in several steps.',
            'A small shrine to the goddess Jogini Mata stands at the foot of the falls.',
          ],
          history: [
            'The falls are sacred to local people, who visit them together with the Vashisht temple and hot springs.',
          ],
          explore: [
            'The path through orchards and forest',
            'The falls and the small shrine',
          ],
          buy: kulluShopping,
        },
        {
          id: 'rohtang-pass',
          name: 'Rohtang Pass',
          city: 'Rohtang, near Manali',
          summary: 'High snowy pass between the green Kullu Valley and dry Lahaul.',
          location: { lat: 32.371, lng: 77.24626, label: 'Rohtang Pass' },
          hook: 'The name is said to mean pile of corpses, because so many travellers lost their lives here.',
          didYouKnow: [
            'The pass is 3,978 metres high.',
            'Kullu, on one side, is green. Lahaul, on the other, is dry and bare.',
          ],
          history: [
            'This is an ancient trade route between the people on both sides of the Pir Panjal mountains.',
          ],
          explore: [
            'Snow even in early summer',
            'Views of peaks and glaciers',
            'The winding road up from Manali',
          ],
          buy: kulluShopping,
        },
        {
          id: 'atal-tunnel',
          name: 'Atal Tunnel',
          city: 'Near Manali',
          summary: 'Nine-kilometre road tunnel under the mountains to Lahaul.',
          location: { lat: 32.40185, lng: 77.14847, label: 'Atal Tunnel' },
          hook: 'Drive in from green forests and come out, nine kilometres later, in a high mountain desert.',
          didYouKnow: [
            'The tunnel is 9.02 km long.',
            'It cuts the journey between Manali and Keylong by about 3 to 4 hours.',
          ],
          history: [
            'The tunnel was announced in 2000 by Prime Minister Atal Bihari Vajpayee, and it is named after him.',
            'Digging from the two ends met on 13 October 2017.',
          ],
          explore: [
            'The drive from the Kullu Valley into Lahaul',
            'Sissu village and its waterfall, just beyond',
          ],
          buy: kulluShopping,
        },
        {
          id: 'bhrigu-lake',
          name: 'Bhrigu Lake',
          city: 'Near Manali',
          summary: 'High glacial lake reached on a trek from Vashisht or Gulaba.',
          location: { lat: 32.29326, lng: 77.24249, label: 'Bhrigu Lake' },
          hook: 'A sage is said to have sat beside this cold, clear lake to meditate.',
          didYouKnow: [
            'The lake is at about 14,100 feet.',
            'Trekkers start from Vashisht or from Gulaba, on the Rohtang road.',
          ],
          history: [
            'The lake is named after Maharishi Bhrigu, one of the seven great sages, and local people hold it sacred.',
          ],
          explore: [
            'The trek across high meadows',
            'The lake with snow peaks around it',
          ],
          buy: kulluShopping,
        },
        {
          id: 'jagatsukh',
          name: 'Jagatsukh',
          city: 'Near Manali',
          summary: 'Old village near Manali that was once the capital of Kullu.',
          location: { lat: 32.19887, lng: 77.2023, label: 'Jagatsukh village temples' },
          hook: 'Kings ruled from this quiet village before Naggar or Kullu became the capital.',
          didYouKnow: [
            'The village was the capital for more than ten generations.',
            'Its old name was Nast.',
          ],
          history: [
            'Jagatsukh was the early capital of the Kullu kings. Its stone Gauri Shankar temple is a reminder of that time.',
          ],
          explore: [
            'The old Gauri Shankar temple',
            'Village lanes and mountain views',
          ],
          buy: kulluShopping,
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
          buy: kulluShopping,
        },
        {
          id: 'chehni-kothi',
          name: 'Chehni Kothi',
          city: 'Chehni, near Banjar',
          summary: 'Tall old tower of wood and stone, built without cement or nails.',
          location: { lat: 31.62774, lng: 77.35844, label: 'Chehni Kothi' },
          hook: 'This tower has stood for centuries, and there is not one nail in it.',
          didYouKnow: [
            'It is built in kath-kuni style, with layers of wood and stone.',
            'The tower was first a fort. Now it has a temple inside.',
          ],
          history: [
            'Its exact age is not known, but it is often dated to the 17th century.',
            'A shorter tower beside it held the temple’s treasure.',
          ],
          explore: [
            'The tower and its sloping slate roof',
            'The wooden houses of Chehni village',
            'The walk up from the valley',
          ],
          buy: kulluShopping,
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
          buy: kulluShopping,
        },
        {
          id: 'jalori-pass',
          name: 'Jalori Pass and Serolsar Lake',
          city: 'Near Jibhi',
          summary: 'Windy mountain pass with a forest walk to a small sacred lake.',
          location: { lat: 31.53724, lng: 77.37175, label: 'Jalori Pass' },
          hook: 'From this pass you can see snow peaks, and an oak forest path leads to a hidden lake.',
          didYouKnow: [
            'The pass divides the rivers that flow to the Satluj from those that flow to the Beas.',
            'The walk to Serolsar Lake and back takes a day.',
          ],
          history: [
            'The pass has long linked the Banjar valley with the villages on the other side.',
          ],
          explore: [
            'Views from the top of the pass',
            'The day walk to Serolsar Lake',
          ],
          buy: kulluShopping,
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
          buy: dharamshalaShopping,
        },
        {
          id: 'bhagsunath-temple',
          name: 'Bhagsunag Temple',
          city: 'Bhagsu, near McLeod Ganj',
          summary: 'Old Shiva temple with a spring-fed pool.',
          location: { lat: 32.24548, lng: 76.33405, label: 'Bhagsunag Temple' },
          hook: 'A king stole a snake god’s water, and this temple marks where they made peace.',
          didYouKnow: [
            'The temple is named after King Bhagsu and the snake god Nag.',
            'You can take a dip in the cold pool beside the temple.',
          ],
          history: [
            'Legend says King Bhagsu took water from the lake of the snake god to save his people from a drought. They fought, the king lost and was forgiven.',
          ],
          explore: [
            'The temple and its pool',
            'The path on to Bhagsu Waterfall',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'bhagsu-waterfall',
          name: 'Bhagsu Waterfall',
          city: 'Bhagsu, near McLeod Ganj',
          summary: 'Popular waterfall a short walk beyond Bhagsunag Temple.',
          location: { lat: 32.24747, lng: 76.33834, label: 'Bhagsu Waterfall' },
          hook: 'A short climb past little cafés ends at a waterfall that roars in the rains.',
          didYouKnow: [
            'The falls are about 20 to 30 metres high.',
            'They are strongest in the monsoon, from July to September.',
          ],
          history: [
            'The falls are linked with the old Bhagsunag Temple below, and pilgrims often visit both.',
          ],
          explore: [
            'The falls and rock pools',
            'Cafés along the path',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'triund',
          name: 'Triund',
          city: 'Above McLeod Ganj',
          summary: 'Grassy ridge with close views of the Dhauladhar mountains.',
          location: { lat: 32.26144, lng: 76.35455, label: 'Triund' },
          hook: 'Climb 22 bends through the forest and the mountains suddenly stand right in front of you.',
          didYouKnow: [
            'The last part of the path is known for its 22 steep curves.',
            'Triund is about 2,875 metres high.',
          ],
          history: [
            'Gaddi shepherds have rested here with their goats and sheep for generations.',
            'A forest rest house was built here in 1899–1900 and destroyed in the 1905 earthquake.',
          ],
          explore: [
            'The day trek through oak and rhododendron forest',
            'Views of the Dhauladhar range and the Kangra valley',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'st-john-wilderness',
          name: 'St. John in the Wilderness Church',
          city: 'Forsyth Ganj, near McLeod Ganj',
          summary: 'Stone church in a deodar forest, with stained-glass windows.',
          location: { lat: 32.24254, lng: 76.31828, label: 'St. John in the Wilderness Church' },
          hook: 'An earthquake flattened the town around it, but this forest church stayed standing.',
          didYouKnow: [
            'Lord Elgin, a Viceroy of India who died in Dharamshala in 1863, is buried here.',
            'His wife gave the church its Belgian stained-glass windows.',
          ],
          history: [
            'The church was built in 1852 in neo-Gothic style and is dedicated to John the Baptist.',
            'Much of it survived the great earthquake of 1905.',
          ],
          explore: [
            'The stained-glass windows',
            'Lord Elgin’s memorial',
            'The old graveyard among the trees',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'dal-lake-dharamshala',
          name: 'Dal Lake, Dharamshala',
          city: 'Near McLeod Ganj',
          summary: 'Small green lake ringed by deodar trees, with a Shiva temple.',
          location: { lat: 32.24713, lng: 76.31053, label: 'Dal Lake, Naddi' },
          hook: 'Kashmir is not the only place with a Dal Lake. This one is small, green and quiet.',
          didYouKnow: [
            'Dal simply means lake in several languages of the western Himalayas.',
            'The lake is about 1,775 metres above sea level.',
          ],
          history: [
            'The lake is sacred to local people. A temple to Lord Shiva stands on its bank, and a fair is held here in August.',
          ],
          explore: [
            'A walk around the lake',
            'The small Shiva temple',
            'The August fair',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'kareri-lake',
          name: 'Kareri Lake',
          city: 'Near Dharamshala',
          summary: 'Clear snow-fed lake in the Dhauladhar mountains, reached on foot.',
          location: { lat: 32.32564, lng: 76.27388, label: 'Kareri Lake' },
          hook: 'The water is so clear that you can see the bottom of the lake.',
          didYouKnow: [
            'The lake is 2,934 metres above sea level.',
            'It stays frozen from about December to March or April.',
          ],
          history: [
            'Gaddi shepherds graze their animals beside the lake. A temple to Shiva and Shakti looks down on it from a hill.',
          ],
          explore: [
            'The 13 km trek through pine forest and grassland',
            'The lake and the hilltop temple',
          ],
          buy: dharamshalaShopping,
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
          buy: kangraShopping,
        },
        {
          id: 'bajreshwari-temple',
          name: 'Bajreshwari Devi Temple',
          city: 'Kangra',
          summary: 'Famous goddess temple in Kangra town, rebuilt after an earthquake.',
          location: { lat: 32.10186, lng: 76.27004, label: 'Bajreshwari Devi Temple, Kangra' },
          hook: 'Raiders carried off its gold and an earthquake knocked it down, but pilgrims never stopped coming.',
          didYouKnow: [
            'It is a Shakti Peeth, one of the places where parts of Goddess Sati are believed to have fallen.',
            'The temple was known for its great wealth, and Mahmud of Ghazni plundered it.',
          ],
          history: [
            'Legend says the Pandavas built the first temple after Goddess Durga came to them in a dream.',
            'The great earthquake of 1905 destroyed the old building, and it was built again.',
          ],
          explore: [
            'The temple and its courtyard',
            'The busy bazaar leading to it',
          ],
          buy: kangraShopping,
        },
        {
          id: 'masroor-temples',
          name: 'Masroor Rock Cut Temples',
          city: 'Masroor, near Kangra',
          summary: 'Group of 8th-century temples carved out of a single rock.',
          location: { lat: 32.07275, lng: 76.13725, label: 'Masroor Rock Cut Temples' },
          hook: 'Nobody stacked a single stone here. The whole temple was carved out of one rock.',
          didYouKnow: [
            'The temples are reflected in a pool in front of them.',
            'The builders planned something even bigger, but never finished it.',
          ],
          history: [
            'The temples were carved around the 8th century.',
            'Earthquakes damaged them, including the one in 1905.',
          ],
          explore: [
            'The carved towers and doorways',
            'The reflection in the pool',
            'Views of the Dhauladhar mountains',
          ],
          buy: kangraShopping,
        },
        {
          id: 'jwala-ji',
          name: 'Jwala Ji Temple',
          city: 'Jawalamukhi',
          summary: 'Goddess temple where natural flames burn from the rock.',
          location: { lat: 31.8754, lng: 76.32453, label: 'Jwala Ji Temple, Jawalamukhi' },
          hook: 'There is no idol in this temple. People pray to a flame that comes out of the rock.',
          didYouKnow: [
            'The flame burns naturally from a crack in the rock.',
            'Maharaja Ranjit Singh had the dome covered in gold.',
          ],
          history: [
            'The temple is one of the Shakti Peeths, the sacred places of Goddess Sati.',
            'Large fairs are held here twice a year, during the Navratras.',
          ],
          explore: [
            'The natural flames',
            'The golden dome',
            'The Navratra fairs',
          ],
          buy: kangraShopping,
        },
        {
          id: 'chamunda-devi',
          name: 'Chamunda Devi Temple',
          city: 'Near Palampur',
          summary: 'Riverside goddess temple below the Dhauladhar mountains.',
          location: { lat: 32.14835, lng: 76.41869, label: 'Chamunda Devi Temple, Dadh' },
          hook: 'The goddess came to a priest in a dream and told him where her idol was hidden.',
          didYouKnow: [
            'The name Chamunda joins the names of two demons, Chanda and Munda, whom the goddess defeated.',
            'The temple is believed to be about 400 years old.',
          ],
          history: [
            'Legend says a king and a priest asked the goddess to let them move her temple to an easier place. She agreed, and showed the priest where to find her idol.',
          ],
          explore: [
            'The temple and its water tank',
            'The river and mountain setting',
          ],
          buy: kangraShopping,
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
          buy: chambaShopping,
        },
        {
          id: 'dainkund-peak',
          name: 'Dainkund Peak',
          city: 'Near Dalhousie',
          summary: 'Highest hill around Dalhousie, with a goddess temple on the ridge.',
          location: { lat: 32.52694, lng: 76.04289, label: 'Dainkund Peak trail' },
          hook: 'From this ridge you can see valleys and snow peaks on every side.',
          didYouKnow: [
            'The peak is 2,755 metres high.',
            'The Pholani Devi temple on the ridge has a trident instead of an idol.',
          ],
          history: [
            'The name Dainkund is said to mean the pond of the witches, and local people still tell the old stories behind it.',
          ],
          explore: [
            'The easy ridge walk to the temple',
            'Views of Khajjiar from above',
          ],
          buy: chambaShopping,
        },
        {
          id: 'panchpula',
          name: 'Panchpula',
          city: 'Dalhousie',
          summary: 'Stream and small waterfalls near Dalhousie, with a freedom fighter’s memorial.',
          location: { lat: 32.52623, lng: 75.98945, label: 'Panchpula, Dalhousie' },
          hook: 'Five little bridges cross a mountain stream at this green picnic spot.',
          didYouKnow: [
            'Panchpula means five bridges.',
            'The stream here supplies water to Dalhousie.',
          ],
          history: [
            'A memorial here honours the freedom fighter Ajit Singh, the uncle of Bhagat Singh.',
          ],
          explore: [
            'The stream and small falls',
            'Satdhara Falls on the way',
            'Walks under pine and deodar trees',
          ],
          buy: chambaShopping,
        },
        {
          id: 'st-johns-church-dalhousie',
          name: 'St. John’s Church',
          city: 'Dalhousie',
          summary: 'The oldest church in Dalhousie, near Gandhi Chowk.',
          location: { lat: 32.5367, lng: 75.97649, label: 'St. John’s Church, Gandhi Chowk, Dalhousie' },
          hook: 'This was the first church built when Dalhousie was a new hill town.',
          didYouKnow: [
            'Paintings of St. Peter and St. John hang inside.',
            'The church has a small library with books about Dalhousie.',
          ],
          history: [
            'The church was built in 1863, in the early years of the town.',
          ],
          explore: [
            'The quiet stone church',
            'The library',
            'The Mall Road close by',
          ],
          buy: chambaShopping,
        },
        {
          id: 'st-francis-church-dalhousie',
          name: 'St. Francis Church',
          city: 'Dalhousie',
          summary: 'Victorian church of 1894 with coloured Belgian glass.',
          location: { lat: 32.53499, lng: 75.96636, label: 'St. Francis Church, Subhash Chowk, Dalhousie' },
          hook: 'Army officers and townspeople, not architects, built this church.',
          didYouKnow: [
            'The coloured glass inside came from Belgium.',
            'It is close to Subhash Chowk, named after Subhash Chandra Bose, who stayed in Dalhousie in 1937.',
          ],
          history: [
            'British army officers and residents built the church in 1894 because they wanted a place to worship.',
          ],
          explore: [
            'The coloured glass and stonework',
            'A walk to Subhash Chowk',
          ],
          buy: chambaShopping,
        },
        {
          id: 'kalatop',
          name: 'Kalatop Wildlife Sanctuary',
          city: 'Near Dalhousie',
          summary: 'Forest reserve of tall deodars between Dalhousie and Khajjiar.',
          location: { lat: 32.55177, lng: 76.01852, label: 'Kalatop, Dalhousie' },
          hook: 'Black bears and bright pheasants live in this dark cedar forest.',
          didYouKnow: [
            'The sanctuary covers about 30 square kilometres.',
            'Leopards, black bears, langurs and pheasants live here.',
          ],
          history: [
            'The sanctuary protects the forest between Kalatop and Khajjiar.',
          ],
          explore: [
            'Forest walks to Kalatop',
            'Bird watching',
          ],
          buy: chambaShopping,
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
          buy: spitiShopping,
        },
        {
          id: 'tabo-monastery',
          name: 'Tabo Monastery',
          city: 'Tabo, Spiti',
          summary: 'Thousand-year-old monastery filled with wall paintings.',
          location: { lat: 32.09369, lng: 78.38209, label: 'Tabo Monastery' },
          hook: 'Paintings and clay statues cover almost every wall inside this thousand-year-old monastery.',
          didYouKnow: [
            'It is the oldest Buddhist monastery in India that has never stopped working.',
            'Monks once meditated in the caves on the cliff above.',
          ],
          history: [
            'It was founded in 996 by the translator Rinchen Zangpo for King Yeshe-Ö of Guge.',
            'The Dalai Lama held the Kalachakra ceremony here in 1983 and 1996.',
          ],
          explore: [
            'Wall paintings and clay statues',
            'The nine old temples',
            'The caves above the village',
          ],
          buy: spitiShopping,
        },
        {
          id: 'dhankar-monastery',
          name: 'Dhankar Monastery',
          city: 'Dhankar, Spiti',
          summary: 'Cliff-top monastery above the meeting of two rivers.',
          location: { lat: 32.08954, lng: 78.21267, label: 'Dhankar Monastery' },
          hook: 'This monastery hangs on the edge of a cliff, 300 metres above the rivers.',
          didYouKnow: [
            'Dhankar means fort on a cliff.',
            'In 2006 it was named one of the 100 most endangered sites in the world.',
          ],
          history: [
            'It was built as a fort monastery and once guarded the valley. Sources differ on its age, but say it is about 1,000 to 1,200 years old.',
          ],
          explore: [
            'The old monastery on the cliff',
            'The view of the Spiti and Pin rivers',
            'The walk up to Dhankar Lake',
          ],
          buy: spitiShopping,
        },
        {
          id: 'kibber',
          name: 'Kibber',
          city: 'Kibber, Spiti',
          summary: 'High stone village and the best base for seeing snow leopards.',
          location: { lat: 32.33217, lng: 78.00856, label: 'Kibber village' },
          hook: 'Snow leopards live in the hills around this village, and visitors come hoping to see one.',
          didYouKnow: [
            'About 30 snow leopards live in the Kibber sanctuary.',
            'The houses here are stone, while most others in Spiti are mud.',
          ],
          history: [
            'Kibber was the last village in Spiti on the old trade route to Ladakh and Tibet, and traders came to its fairs.',
          ],
          explore: [
            'The white village houses',
            'Blue sheep and ibex in the hills',
            'Walks towards the high pastures',
          ],
          buy: spitiShopping,
        },
        {
          id: 'langza',
          name: 'Langza',
          city: 'Langza, Spiti',
          summary: 'Tiny village with a giant Buddha and fossils from an ancient sea.',
          location: { lat: 32.27559, lng: 78.08581, label: 'Langza Buddha statue' },
          hook: 'You can find sea fossils in this mountain village.',
          didYouKnow: [
            'Langza is called the fossil village of Spiti.',
            'Only about 136 people live here.',
          ],
          history: [
            'The fossils are ammonites, sea creatures from the time before the Himalayas rose out of an ancient sea.',
          ],
          explore: [
            'The large Buddha statue facing the peaks',
            'Views of Chau Chau Kang Nilda mountain',
            'Local pottery',
          ],
          buy: spitiShopping,
        },
        {
          id: 'hikkim',
          name: 'Hikkim Post Office',
          city: 'Hikkim, Spiti',
          summary: 'Village with one of the highest post offices in the world.',
          location: { lat: 32.2472, lng: 78.09987, label: 'Hikkim Post Office' },
          hook: 'Post a card from here and it starts its journey from one of the highest post offices on Earth.',
          didYouKnow: [
            'The post office is also a savings bank for the villagers.',
            'Snow cuts the area off for about half the year.',
          ],
          history: [
            'The post office connects small, far-off villages with the rest of the world.',
          ],
          explore: [
            'Sending a postcard home',
            'The village and its mountain views',
          ],
          buy: spitiShopping,
        },
        {
          id: 'komic',
          name: 'Komic and Tangyud Monastery',
          city: 'Komic, Spiti',
          summary: 'One of the highest villages you can drive to, with an old monastery.',
          location: { lat: 32.23288, lng: 78.10988, label: 'Komic village' },
          hook: 'Komic is one of the highest villages in the world that you can reach by road.',
          didYouKnow: [
            'Only about 130 people lived here at the 2011 census.',
            'The monastery is about 500 years old.',
          ],
          history: [
            'Tangyud, the monastery at Komic, was built like a fort, as Dhankar and Key were.',
          ],
          explore: [
            'The monastery',
            'The wide, bare mountain landscape',
          ],
          buy: spitiShopping,
        },
        {
          id: 'pin-valley',
          name: 'Pin Valley National Park',
          city: 'Mudh, Spiti',
          summary: 'Cold desert park, home of snow leopards and ibex.',
          location: { lat: 31.959, lng: 78.03241, label: 'Mudh village, Pin Valley' },
          hook: 'Snow leopards and ibex live on the bare slopes of this cold desert valley.',
          didYouKnow: [
            'The park became protected in 1987.',
            'It is part of the Cold Desert Biosphere Reserve.',
          ],
          history: [
            'The valley has many Tibetan Buddhist monasteries and villages, including Kungri Monastery.',
          ],
          explore: [
            'Mudh village at the end of the road',
            'Kungri Monastery',
            'Treks towards the Pin Parbati Pass',
          ],
          buy: spitiShopping,
        },
        {
          id: 'chandratal',
          name: 'Chandratal Lake',
          city: 'Near Kunzum Pass',
          summary: 'Moon-shaped blue lake high in the mountains.',
          location: { lat: 32.48261, lng: 77.61574, label: 'Chandratal Lake' },
          hook: 'The lake is shaped like a crescent moon, and that is how it got its name.',
          didYouKnow: [
            'Chandra Taal means moon lake.',
            'It is a protected wetland of world importance, called a Ramsar site.',
          ],
          history: [
            'The lake lies near the source of the Chandra River, which later joins the Bhaga to form the Chenab.',
          ],
          explore: [
            'The walk around the lake',
            'Changing blue and green colours in the water',
          ],
          buy: spitiShopping,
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
          buy: kinnaurShopping,
        },
        {
          id: 'kamru-fort',
          name: 'Kamru Fort',
          city: 'Kamru, near Sangla',
          summary: 'Old wooden tower fort above the village of Kamru.',
          location: { lat: 31.43655, lng: 78.25805, label: 'Kamru Fort' },
          hook: 'The kings of Bushahr first ruled from this wooden tower above the apple orchards.',
          didYouKnow: [
            'The main gate has a carving of the Buddha.',
            'You climb to the fort through a series of low gates.',
          ],
          history: [
            'This wood and stone fort was the first seat of the rulers of Kinnaur.',
          ],
          explore: [
            'The tall wooden tower',
            'The village lanes and orchards',
            'Views over the Baspa valley',
          ],
          buy: kinnaurShopping,
        },
      ],
    },
    {
      id: 'narkanda',
      name: 'Narkanda',
      places: [
        {
          id: 'hatu-peak',
          name: 'Hatu Peak',
          city: 'Narkanda',
          summary: 'High forest peak above Narkanda, topped by the wooden Hatu Mata temple.',
          location: { lat: 31.24256, lng: 77.50025, label: 'Hatu Mata Temple, Narkanda' },
          hook: 'A narrow road climbs through dark forest to a carved wooden temple on top of the world.',
          didYouKnow: [
            'The peak is about 3,400 metres high.',
            'Narkanda, below it, is a skiing town in winter.',
          ],
          history: [
            'Local stories say the Pandavas sheltered here during their exile and built a temple to Goddess Durga.',
          ],
          explore: [
            'The carved wooden Hatu Mata temple',
            'Wide mountain views from the top',
            'The forest road from Narkanda, about 8 km',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'sarahan',
      name: 'Sarahan',
      places: [
        {
          id: 'bhimakali-temple',
          name: 'Bhimakali Temple',
          city: 'Sarahan',
          summary: 'Twin-towered stone and wood temple of the Bushahr kings.',
          location: { lat: 31.50933, lng: 77.79301, label: 'Sarahan town (for Bhimakali Temple)' },
          hook: 'People say an earthquake tilted this tower, and the next one pushed it straight again.',
          didYouKnow: [
            'A legend tells of a secret tunnel that priests used to reach the next village.',
            'You pass gates covered in gold and silver on the way to the main towers.',
          ],
          history: [
            'The temple is about 800 years old by tradition. Bhimakali was the family goddess of the Bushahr rulers.',
            'The main tower tilted in the 1905 earthquake and is said to have straightened in a later tremor. Raja Padam Singh helped rebuild the temple in the 1920s.',
          ],
          explore: [
            'The twin towers of layered stone and wood',
            'The carved gold and silver gates',
            'The old royal palace beside the temple',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'kasauli',
      name: 'Kasauli',
      places: [
        {
          id: 'kasauli-church',
          name: 'Christ Church, Kasauli',
          city: 'Kasauli',
          summary: 'Old stone church in the middle of the quiet hill town of Kasauli.',
          location: { lat: 30.90097, lng: 76.96511, label: 'Christ Church, Kasauli' },
          hook: 'Services in Kasauli began in an army barrack, because the town had no church yet.',
          didYouKnow: [
            'Kasauli is also known for Manki Point, a small Hanuman temple on a hill at about 6,500 feet.',
            'Legend says Hanuman set his foot on that hill while looking for the Sanjeevani herb.',
          ],
          history: [
            'Christian services began here in 1844, and the church was opened on 24 July 1853.',
          ],
          explore: [
            'The stone church and its clock tower',
            'Shady walks through Kasauli’s lanes',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'chail',
      name: 'Chail',
      places: [
        {
          id: 'chail-palace',
          name: 'Chail Palace',
          city: 'Chail',
          summary: 'Summer palace of the Maharaja of Patiala, among thick cedar forests.',
          location: { lat: 30.97373, lng: 77.19902, label: 'Chail Palace' },
          hook: 'The Maharaja of Patiala made his own summer capital in these cedar forests.',
          didYouKnow: [
            'The Maharajas also built a cricket ground high in the hills at Chail, where teams from England and Australia came to play.',
            'Maharaja Bhupinder Singh held a chess tournament at the palace every year.',
          ],
          history: [
            'The hills of Chail came to the Patiala state in 1815, after the Anglo-Gurkha war.',
            'The palace was built in 1892 and rebuilt in 1951.',
          ],
          explore: [
            'The palace and its lawns',
            'The cedar forest around it',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'naggar',
      name: 'Naggar',
      places: [
        {
          id: 'naggar-castle',
          name: 'Naggar Castle',
          city: 'Naggar',
          summary: 'Castle of the Kullu kings, built of stone and wood without mortar.',
          location: { lat: 32.11199, lng: 77.16464, label: 'Naggar Castle' },
          hook: 'Legend says people stood in a line across the river and passed the stones for this castle by hand.',
          didYouKnow: [
            'The 1905 earthquake ruined most houses nearby, but the castle stayed standing.',
            'It has been a heritage hotel since 1978.',
          ],
          history: [
            'Raja Sidh Singh built it more than 500 years ago, around 1460.',
            'Naggar was the capital of the Kullu kings until Raja Jagat Singh moved the capital to Kullu.',
          ],
          explore: [
            'The kath-kuni walls of stone and timber',
            'The Jagatipatt temple in the courtyard',
            'Balcony views over the Beas valley',
          ],
          buy: kulluShopping,
        },
        {
          id: 'roerich-estate',
          name: 'Roerich Art Gallery',
          city: 'Naggar',
          summary: 'Home and gallery of the Russian painter Nicholas Roerich.',
          location: { lat: 32.11673, lng: 77.16766, label: 'Roerich Museum and Art Gallery, Naggar' },
          hook: 'A Russian painter made his home on this hillside and filled it with paintings of the mountains.',
          didYouKnow: [
            'Jawaharlal Nehru and his daughter Indira Gandhi visited Roerich here in Kullu in 1942.',
            'Roerich made more than 7,000 artworks in his life.',
          ],
          history: [
            'Nicholas Roerich lived in Naggar until he died on 13 December 1947.',
            'He set up the Urusvati institute, just uphill, to study Himalayan medicine and culture.',
          ],
          explore: [
            'Roerich’s mountain paintings',
            'The Urusvati institute further uphill',
          ],
          buy: kulluShopping,
        },
      ],
    },
    {
      id: 'kullu',
      name: 'Kullu',
      places: [
        {
          id: 'raghunath-temple',
          name: 'Raghunath Temple',
          city: 'Kullu',
          summary: 'Temple of the god who is honoured as the ruler of the Kullu Valley.',
          location: { lat: 31.96395, lng: 77.11014, label: 'Sultanpur, Kullu (for Raghunath Temple)' },
          hook: 'A guilty king gave his throne to a god, and the god still rules this valley.',
          didYouKnow: [
            'Lord Raghunath, a form of Rama, was declared the ruling god of the whole valley.',
            'His idol rides out in a wooden chariot at Kullu Dussehra.',
          ],
          history: [
            'Raja Jagat Singh built the temple in the 17th century to make up for a wrong he had done.',
          ],
          explore: [
            'The carved and painted temple',
            'The old streets of Sultanpur',
          ],
          buy: kulluShopping,
        },
        {
          id: 'bijli-mahadev',
          name: 'Bijli Mahadev Temple',
          city: 'Near Kullu',
          summary: 'Hilltop Shiva temple named after lightning.',
          location: { lat: 31.92329, lng: 77.15037, label: 'Bijli Mahadev Temple' },
          hook: 'Lightning is said to shatter the Shiva linga here, and the priest puts it back together with butter.',
          didYouKnow: [
            'Bijli means lightning. Local belief says it strikes the temple every 12 years.',
            'The priest joins the broken pieces with butter and flour.',
          ],
          history: [
            'Legend says Lord Shiva killed a demon here who wanted to drown the valley.',
            'The temple is built in kath-kuni style, with layers of stone and wood.',
          ],
          explore: [
            'The walk up through the forest',
            'The tall wooden pole beside the temple',
            'Views over the Kullu Valley',
          ],
          buy: kulluShopping,
        },
        {
          id: 'kullu-dussehra',
          name: 'Kullu Dussehra (Dhalpur Ground)',
          city: 'Kullu',
          summary: 'Week-long October festival when village gods gather in Kullu.',
          location: { lat: 31.95717, lng: 77.11027, label: 'Dhalpur Ground, Kullu' },
          hook: 'When Dussehra ends in the rest of India, it is only just beginning in Kullu.',
          didYouKnow: [
            'The festival starts on Vijay Dashmi, the day other places finish, and goes on for seven days.',
            'About 4 to 5 lakh people come to see it.',
          ],
          history: [
            'It dates back to the 17th century, when Raja Jagat Singh placed an idol of Raghunath on his throne.',
          ],
          explore: [
            'The procession of Lord Raghunath’s wooden chariot',
            'Village gods arriving on decorated palanquins',
            'Folk music, dance and market stalls',
          ],
          buy: kulluShopping,
        },
      ],
    },
    {
      id: 'kasol',
      name: 'Kasol',
      places: [
        {
          id: 'kasol',
          name: 'Kasol Village',
          city: 'Parvati Valley',
          summary: 'Riverside backpacker village among the pines of the Parvati Valley.',
          location: { lat: 32.01043, lng: 77.3166, label: 'Kasol' },
          hook: 'Backpackers from all over the world meet in this small village beside a Himalayan river.',
          didYouKnow: [
            'Kasol is nicknamed Mini Israel because so many Israeli travellers come here.',
            'It is a base for treks to Malana and Kheerganga.',
          ],
          history: [
            'Kasol was a small quiet village. It has grown quickly as travellers discovered the Parvati Valley.',
          ],
          explore: [
            'Walks beside the Parvati River',
            'Cafés and the small market',
            'Treks into the valley',
          ],
          buy: kulluShopping,
        },
        {
          id: 'manikaran',
          name: 'Manikaran',
          city: 'Manikaran',
          summary: 'Holy town of hot springs, sacred to both Hindus and Sikhs.',
          location: { lat: 32.02732, lng: 77.3464, label: 'Manikaran Sahib' },
          hook: 'The spring water is so hot that people cook rice in it.',
          didYouKnow: [
            'Legend says Goddess Parvati lost an earring here, and the serpent Shesha carried it underground.',
            'Hindu temples and a Sikh gurdwara stand side by side at the springs.',
          ],
          history: [
            'Hindus believe Manu brought human life back here after the great flood.',
            'Sikhs believe Guru Nanak visited with his companion Mardana.',
          ],
          explore: [
            'The gurdwara beside the river',
            'The steaming hot springs',
            'Temples to Rama, Krishna and Vishnu',
          ],
          buy: kulluShopping,
        },
        {
          id: 'kheerganga',
          name: 'Kheerganga',
          city: 'Parvati Valley',
          summary: 'Mountain meadow with a hot spring at the end of a forest trek.',
          location: { lat: 31.99861, lng: 77.48917, label: 'Kheerganga trail' },
          hook: 'Walk all day through forest, then sink into a hot spring with snow peaks in front of you.',
          didYouKnow: [
            'Kheerganga is in the Khirganga National Park.',
            'The way there passes pine forests, streams and waterfalls.',
          ],
          history: [
            'The hot springs are held sacred, and trekkers rest in them at the end of the walk.',
          ],
          explore: [
            'The trek through the forest',
            'The hot spring',
            'Mountain views from the meadow',
          ],
          buy: kulluShopping,
        },
        {
          id: 'malana',
          name: 'Malana',
          city: 'Parvati Valley',
          summary: 'Remote village with its own language, laws and customs.',
          location: { lat: 32.0618, lng: 77.26002, label: 'Malana village' },
          hook: 'In this village, visitors must not touch the people, the houses or the temples.',
          didYouKnow: [
            'Only about 1,700 people speak the village language, Kanashi.',
            'To avoid touching, people put money on the ground when they buy and sell.',
          ],
          history: [
            'Legend says the sage Jamlu lived in Malana and made its rules.',
          ],
          explore: [
            'The old wooden houses, seen from the path',
            'The mountain setting below Deo Tibba',
          ],
          buy: kulluShopping,
        },
        {
          id: 'tosh',
          name: 'Tosh',
          city: 'Parvati Valley',
          summary: 'Mountainside village of wooden houses near the end of the Parvati Valley.',
          location: { lat: 32.01439, lng: 77.45186, label: 'Tosh village' },
          hook: 'The road runs out near this village, and the glaciers begin beyond it.',
          didYouKnow: [
            'Blue poppies and irises grow in the meadows around the village.',
            'Most families live from apples and tourism.',
          ],
          history: [
            'Tosh is a traditional village that later became a favourite of backpackers.',
          ],
          explore: [
            'Traditional wooden houses',
            'Views of snow peaks',
            'Walks in the meadows',
          ],
          buy: kulluShopping,
        },
      ],
    },
    {
      id: 'dharamshala',
      name: 'Dharamshala',
      places: [
        {
          id: 'norbulingka',
          name: 'Norbulingka Institute',
          city: 'Sidhpur, Dharamshala',
          summary: 'Tibetan arts centre with workshops, gardens, a temple and a doll museum.',
          location: { lat: 32.19842, lng: 76.35855, label: 'Norbulingka Institute' },
          hook: 'Watch painters, woodcarvers and metalworkers keep the old arts of Tibet alive.',
          didYouKnow: [
            'The temple has 1,173 painted images of the Buddha.',
            'The Losel Doll Museum shows scenes of Tibetan life with dolls in traditional dress.',
          ],
          history: [
            'The institute was founded in 1995 to protect Tibetan culture. It is named after the Dalai Lama’s summer palace in Lhasa.',
          ],
          explore: [
            'Craft workshops',
            'The temple and its tall gilded Buddha',
            'Gardens with streams and prayer flags',
            'The doll museum',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'hpca-stadium',
          name: 'Dharamshala Cricket Stadium',
          city: 'Dharamshala',
          summary: 'International cricket ground with the Dhauladhar mountains behind it.',
          location: { lat: 32.19759, lng: 76.3259, label: 'HPCA Stadium, Dharamshala' },
          hook: 'Few cricket grounds in the world have a wall of snowy mountains behind the bowler.',
          didYouKnow: [
            'The first One Day International here was India against England on 27 January 2013.',
            'India beat Australia in the first Test match here, in March 2017.',
          ],
          history: [
            'The first international team to play here was Pakistan, in a warm-up match in 2005.',
          ],
          explore: [
            'The view of the mountains from the stands',
            'A match, if one is on',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'war-memorial-dharamshala',
          name: 'War Memorial, Dharamshala',
          city: 'Dharamshala',
          summary: 'Black stone memorial to Himachal’s soldiers, in a pine forest.',
          location: { lat: 32.19898, lng: 76.3198, label: 'State War Memorial, Dharamshala' },
          hook: 'Three curved walls of black stone carry the names of soldiers who never came home.',
          didYouKnow: [
            'Each wall is about 24 feet high. The three walls stand for the Army, Navy and Air Force.',
            'A pool with 21 water jets lies at the centre.',
          ],
          history: [
            'It honours soldiers from Himachal who died in the wars of 1947–48, 1962, 1965 and 1971, and in UN peace operations.',
          ],
          explore: [
            'The memorial walls',
            'The war museum next door',
            'Paths through the pine trees',
          ],
          buy: dharamshalaShopping,
        },
        {
          id: 'gyuto-monastery',
          name: 'Gyuto Monastery',
          city: 'Sidhbari, Dharamshala',
          summary: 'Tibetan monastery below the mountains, once home to the Karmapa.',
          location: { lat: 32.18683, lng: 76.3684, label: 'Gyuto Monastery' },
          hook: 'This Tibetan monastery sits right below the snow peaks, and visitors are welcome to look inside.',
          didYouKnow: [
            'The 17th Karmapa, a senior Tibetan lama, lived here for some years.',
            'It is close to the Norbulingka Institute, so you can see both together.',
          ],
          history: [
            'Gyuto is one of the great tantric colleges of Tibetan Buddhism. Its monks set up a new home in India after leaving Tibet.',
          ],
          explore: [
            'The main prayer hall',
            'Mountain views from the courtyard',
          ],
          buy: dharamshalaShopping,
        },
      ],
    },
    {
      id: 'bir',
      name: 'Bir and Baijnath',
      places: [
        {
          id: 'bir-billing',
          name: 'Bir Billing',
          city: 'Bir',
          summary: 'India’s best-known place for paragliding, with a Tibetan village below.',
          location: { lat: 32.04452, lng: 76.72551, label: 'Bir landing site' },
          hook: 'Run off a green hilltop at Billing and glide down to the monasteries of Bir.',
          didYouKnow: [
            'You take off at Billing and land at Bir, 14 km away by road.',
            'Bir has a Tibetan settlement with several monasteries.',
          ],
          history: [
            'Tibetan refugees settled in Bir in the 1960s. In 1966 a lama called Neten Chokling bought land here and gave 300 families space to build homes.',
          ],
          explore: [
            'Paragliding with a trained pilot',
            'Chokling Monastery',
            'Tea gardens and village walks',
          ],
          buy: kangraShopping,
        },
        {
          id: 'baijnath-temple',
          name: 'Baijnath Temple',
          city: 'Baijnath',
          summary: 'Beautiful stone Shiva temple built in 1204.',
          location: { lat: 32.05064, lng: 76.64564, label: 'Baijnath Temple' },
          hook: 'Two merchant brothers built this temple more than 800 years ago, and their story is carved on its wall.',
          didYouKnow: [
            'Dussehra is not celebrated here, because Ravana is said to have worshipped Shiva at this place.',
            'The temple came through the 1905 earthquake with only minor damage.',
          ],
          history: [
            'Two brothers, Ahuka and Manyuka, built it in 1204. The inscriptions say an older Shiva temple stood here before.',
            'Raja Sansar Chand had it repaired in the late 18th century.',
          ],
          explore: [
            'Stone carvings on the outer walls',
            'The old inscriptions',
            'The gardens and the river Binwa below',
          ],
          buy: kangraShopping,
        },
      ],
    },
    {
      id: 'chamba',
      name: 'Chamba',
      places: [
        {
          id: 'lakshmi-narayan-chamba',
          name: 'Lakshmi Narayan Temples',
          city: 'Chamba',
          summary: 'Row of six old stone temples in the middle of Chamba town.',
          location: { lat: 32.55586, lng: 76.12309, label: 'Hari Rai Temple, Chamba old town (for Lakshmi Narayan Temples)' },
          hook: 'Six tall stone temples stand in a row here, wearing wooden roofs to keep off the snow.',
          didYouKnow: [
            'The temples have round slate and wood roofs on top to protect them from snow.',
            'The group has six temples.',
          ],
          history: [
            'Raja Sahil Varman, who founded Chamba town in the 10th century, built the main temple for Lord Vishnu.',
          ],
          explore: [
            'Stone carvings on the towers',
            'The courtyard of temples',
          ],
          buy: chambaShopping,
        },
        {
          id: 'bhuri-singh-museum',
          name: 'Bhuri Singh Museum',
          city: 'Chamba',
          summary: 'One of the oldest museums in the hills, full of Chamba art.',
          location: { lat: 32.55474, lng: 76.12457, label: 'Chamba Chaugan (for Bhuri Singh Museum)' },
          hook: 'A king gave away his family’s own treasures to start this museum.',
          didYouKnow: [
            'The museum has more than 8,500 objects.',
            'The art gallery on the ground floor shows fine needlework from the region.',
          ],
          history: [
            'The museum opened in 1908 with the collection of Raja Bhuri Singh, helped by the scholar J. Ph. Vogel.',
          ],
          explore: [
            'Miniature paintings',
            'Needlework and crafts',
            'Old stone inscriptions',
          ],
          buy: chambaShopping,
        },
        {
          id: 'chamunda-devi-chamba',
          name: 'Chamunda Devi Temple, Chamba',
          city: 'Chamba',
          summary: 'Wooden hilltop temple with a fine view over Chamba town.',
          location: { lat: 32.55283, lng: 76.12976, label: 'Chamunda Devi Temple, Chamba' },
          hook: 'Climb up to this old wooden temple and the whole town lies at your feet.',
          didYouKnow: [
            'Unlike Chamba’s tall stone temples, this one is a single storey of stone and wood.',
            'You can climb up by a stairway from the old bus stand, or drive.',
          ],
          history: [
            'The temple is more than 300 years old and is dedicated to the goddess Chamunda, also worshipped as Kali.',
          ],
          explore: [
            'The carved wood inside and out',
            'Views of Chamba and the river Ravi',
          ],
          buy: chambaShopping,
        },
        {
          id: 'chamera-lake',
          name: 'Chamera Lake',
          city: 'Between Dalhousie and Chamba',
          summary: 'Blue-green lake behind a dam on the river Ravi, popular for boating.',
          location: { lat: 32.59686, lng: 75.98552, label: 'Chamera Dam' },
          hook: 'A dam turned the river Ravi into a calm lake between the hills.',
          didYouKnow: [
            'The lake was made by the Chamera Dam.',
            'It is about 25 km from Dalhousie.',
          ],
          history: [
            'Work on the dam began in 1984, and its first power station opened in 1994.',
          ],
          explore: [
            'Boating',
            'Sunset over the water',
          ],
          buy: chambaShopping,
        },
      ],
    },
    {
      id: 'bharmour',
      name: 'Bharmour',
      places: [
        {
          id: 'chaurasi-temple',
          name: 'Chaurasi Temples',
          city: 'Bharmour',
          summary: 'Old temple square with 84 shrines in the first capital of Chamba.',
          location: { lat: 32.44129, lng: 76.53565, label: 'Chaurasi Temples, Bharmour' },
          hook: 'Chaurasi means 84, and that is how many shrines stand around this square.',
          didYouKnow: [
            'The carved wooden Lakshana Devi temple is the oldest here.',
            'A life-size metal bull stands in front of the main Shiva temple.',
          ],
          history: [
            'The temples date from about the 7th century, when Bharmour was the capital of the Chamba kingdom.',
            'The capital moved to Chamba town in about 920.',
          ],
          explore: [
            'The tall Manimahesh Shiva temple',
            'The carved door of the Lakshana Devi temple',
            'The metal Nandi bull',
          ],
          buy: chambaShopping,
        },
        {
          id: 'manimahesh-lake',
          name: 'Manimahesh Lake',
          city: 'Near Bharmour',
          summary: 'Sacred high lake below Manimahesh Kailash peak.',
          location: { lat: 32.395, lng: 76.63722, label: 'Manimahesh Lake' },
          hook: 'Pilgrims walk for days to bathe in this icy lake below Shiva’s mountain.',
          didYouKnow: [
            'The name means the jewel on Shiva’s crown.',
            'Local people call the snowfield below the peak Shiva’s playground.',
          ],
          history: [
            'The yearly pilgrimage, the Manimahesh Yatra, is held in August or September.',
            'For pilgrims, this lake is second in holiness only to Lake Manasarovar in Tibet.',
          ],
          explore: [
            'The trek from Hadsar village',
            'The reflection of the peak in the lake',
          ],
          buy: chambaShopping,
        },
      ],
    },
    {
      id: 'keylong',
      name: 'Lahaul',
      places: [
        {
          id: 'sissu',
          name: 'Sissu',
          city: 'Lahaul Valley',
          summary: 'Lahaul village with a waterfall, just beyond the Atal Tunnel.',
          location: { lat: 32.46885, lng: 77.13232, label: 'Sissu' },
          hook: 'Come out of the Atal Tunnel and a waterfall drops down the mountain ahead.',
          didYouKnow: [
            'The village is 3,120 metres above sea level.',
            'Gyephang Goh, the 5,870-metre peak nearby, is named after a local god.',
          ],
          history: [
            'Lord Gyephang, the best-known god of Lahaul, has his home in the next village, Shashin.',
          ],
          explore: [
            'The waterfall across the river',
            'The small lake',
            'Views of Gyephang peak',
          ],
          buy: lahaulShopping,
        },
        {
          id: 'suraj-tal',
          name: 'Suraj Tal',
          city: 'Baralacha La, Lahaul',
          summary: 'Blue roadside lake just below the Baralacha pass.',
          location: { lat: 32.76271, lng: 77.39767, label: 'Suraj Tal' },
          hook: 'The road to Leh runs right beside this blue lake near the top of a mountain pass.',
          didYouKnow: [
            'It is said to be the third-highest lake in India.',
            'Its name means lake of the sun.',
          ],
          history: [
            'The Bhaga River starts near here. It joins the Chandra to form the river Chenab.',
          ],
          explore: [
            'The lake, seen from the road',
            'The Baralacha pass',
          ],
          buy: lahaulShopping,
        },
      ],
    },
    {
      id: 'kalpa',
      name: 'Kalpa',
      places: [
        {
          id: 'kalpa',
          name: 'Kalpa Village',
          city: 'Kalpa',
          summary: 'Orchard village facing the Kinnaur Kailash mountains.',
          location: { lat: 31.53316, lng: 78.24983, label: 'Kalpa' },
          hook: 'At sunrise the snow peaks across the valley turn red and gold.',
          didYouKnow: [
            'Shyam Saran Negi, known as India’s first voter, was from Kalpa.',
            'Many people here follow both Hindu and Buddhist traditions.',
          ],
          history: [
            'Kalpa has the carved Narayan-Nagini temple and the Hu-Bu-Lan-Kar Buddhist monastery.',
          ],
          explore: [
            'Sunrise over Kinnaur Kailash',
            'The Narayan-Nagini temple',
            'Walks through apple orchards',
          ],
          buy: kinnaurShopping,
        },
      ],
    },
    {
      id: 'nako',
      name: 'Nako',
      places: [
        {
          id: 'nako-lake',
          name: 'Nako Lake',
          city: 'Nako',
          summary: 'Small lake at the edge of a high mud-and-stone village.',
          location: { lat: 31.8797, lng: 78.6279, label: 'Nako Lake' },
          hook: 'Willows and poplars ring this little lake in the middle of a high, dry desert.',
          didYouKnow: [
            'Nako is the largest village in the Hangrang Valley.',
            'Reo Purgyal, the highest mountain in Himachal, rises behind it.',
          ],
          history: [
            'A rock near the lake is believed to carry the footprints of the saint Padmasambhava.',
          ],
          explore: [
            'The walk around the lake',
            'The old lanes of the village',
          ],
          buy: kinnaurShopping,
        },
        {
          id: 'nako-monastery',
          name: 'Nako Monastery',
          city: 'Nako',
          summary: 'Eleventh-century Buddhist temples with old paintings and clay statues.',
          location: { lat: 31.88169, lng: 78.62551, label: 'Nako Monastery' },
          hook: 'Plain white walls hide thousand-year-old paintings of the Buddha.',
          didYouKnow: [
            'The monastery has four temple halls.',
            'One of its names, Lotsava Jhakang, means the translator’s temples.',
          ],
          history: [
            'The monastery dates from the 11th century and honours the translator Rinchen Zangpo, who also founded Tabo.',
          ],
          explore: [
            'Wall paintings and clay statues',
            'The four old temples',
          ],
          buy: kinnaurShopping,
        },
      ],
    },
    {
      id: 'mandi',
      name: 'Mandi',
      places: [
        {
          id: 'bhutnath-temple',
          name: 'Bhootnath Temple',
          city: 'Mandi',
          summary: 'Shiva temple at the heart of Mandi’s old town.',
          location: { lat: 31.71013, lng: 76.9316, label: 'Bhootnath Temple, Mandi' },
          hook: 'Mandi grew up around this temple about 500 years ago.',
          didYouKnow: [
            'Mandi is called Chhoti Kashi, or little Varanasi, because it has so many temples.',
            'The big Shivratri fair starts with a visit to this temple.',
          ],
          history: [
            'Raja Ajbar Sen founded the town around the temple in the early 16th century.',
          ],
          explore: [
            'The stone temple in the bazaar',
            'The week-long Shivratri fair in February or March',
            'Panchvaktra Temple where two rivers meet',
          ],
          buy: capsAndShawls,
        },
        {
          id: 'panchvaktra-temple',
          name: 'Panchvaktra Temple',
          city: 'Mandi',
          summary: 'Old stone Shiva temple where two rivers meet.',
          location: { lat: 31.71131, lng: 76.93563, label: 'Panchvaktra Temple, Mandi' },
          hook: 'This stone temple stands right at the edge of two rivers, and Shiva has five faces here.',
          didYouKnow: [
            'Panchvaktra means five-faced, a form of Lord Shiva.',
            'It stands where the Suketi stream joins the river Beas.',
          ],
          history: [
            'The Archaeological Survey of India protects this temple because of its historical importance.',
          ],
          explore: [
            'The carved stone tower',
            'The meeting of the two rivers',
            'The other old temples of Mandi',
          ],
          buy: capsAndShawls,
        },
        {
          id: 'rewalsar-lake',
          name: 'Rewalsar Lake',
          city: 'Rewalsar, near Mandi',
          summary: 'Small lake holy to Hindus, Buddhists and Sikhs.',
          location: { lat: 31.63427, lng: 76.83327, label: 'Rewalsar Lake' },
          hook: 'Three religions share this one small lake.',
          didYouKnow: [
            'Tibetans call it Tso Pema. Their legend tells of a lotus that bloomed in the middle of the lake.',
            'Islands of reeds float on the water.',
          ],
          history: [
            'Buddhists believe the lake is linked with Guru Padmasambhava, who took Buddhism to Tibet.',
            'Hindus believe the sage Lomas prayed to Shiva here, and the Sikh Guru Gobind Singh also came.',
          ],
          explore: [
            'The giant statue of Padmasambhava',
            'Monasteries, temples and a gurdwara',
            'The walk around the lake',
          ],
          buy: capsAndShawls,
        },
        {
          id: 'prashar-lake',
          name: 'Prashar Lake',
          city: 'Near Mandi',
          summary: 'Round mountain lake with a floating island and a pagoda temple.',
          location: { lat: 31.75447, lng: 77.10164, label: 'Prashar Lake' },
          hook: 'A small island of grass drifts around this lake by itself.',
          didYouKnow: [
            'Nobody knows for certain how deep the lake is.',
            'The three-storey wooden temple is said to have taken 12 years to build.',
          ],
          history: [
            'The temple honours the sage Prashar. It was built in the 13th or 14th century by a king of Mandi.',
          ],
          explore: [
            'The floating island',
            'The carved wooden temple',
            'Views of the snow peaks',
            'The June fair',
          ],
          buy: capsAndShawls,
        },
        {
          id: 'shikari-devi',
          name: 'Shikari Devi Temple',
          city: 'Janjehli, near Mandi',
          summary: 'Hilltop temple with no roof, on the highest peak in Mandi district.',
          location: { lat: 31.48104, lng: 77.16857, label: 'Shikari Devi Temple' },
          hook: 'This temple has no roof, and people say snow never settles on the goddess.',
          didYouKnow: [
            'Shikari means hunter. Hunters used to pray here for luck.',
            'It is the highest peak in Mandi district.',
          ],
          history: [
            'Legend says the Pandavas saw the goddess here as a deer, and built the temple for her.',
          ],
          explore: [
            'The open-air shrine',
            'Views on every side',
            'The 15 km trek from Janjehli',
          ],
          buy: capsAndShawls,
        },
        {
          id: 'barot',
          name: 'Barot',
          city: 'Barot Valley',
          summary: 'Quiet river valley known for trout fishing.',
          location: { lat: 32.03772, lng: 76.8452, label: 'Barot' },
          hook: 'Engineers opened up this hidden valley in the 1920s to make electricity from its river.',
          didYouKnow: [
            'The river Uhl here is stocked with trout from a local breeding centre.',
            'There was no road to the village until 1975.',
          ],
          history: [
            'Barot grew in the 1920s for the Shanan hydro-electric project.',
          ],
          explore: [
            'The river and trout farm',
            'Walks in cedar forest',
            'The Nargu Wildlife Sanctuary across the river',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'nahan',
      name: 'Nahan and Renuka Ji',
      places: [
        {
          id: 'renuka-lake',
          name: 'Renuka Lake',
          city: 'Renuka Ji, near Nahan',
          summary: 'The largest lake in Himachal, shaped like a sleeping woman.',
          location: { lat: 30.60907, lng: 77.46155, label: 'Renuka Lake' },
          hook: 'Seen from above, this lake looks like a woman lying down.',
          didYouKnow: [
            'It is the largest lake in Himachal Pradesh.',
            'It is a Ramsar site, a wetland of world importance.',
          ],
          history: [
            'Legend says the lake is Renuka, the mother of Lord Parashurama.',
            'A five-day fair on Prabodhini Ekadashi, in the Hindu month of Kartik, marks her son’s visit to her.',
          ],
          explore: [
            'The walk around the lake',
            'Boating',
            'The temples of Renuka and Parashurama',
          ],
          buy: capsAndShawls,
        },
      ],
    },
    {
      id: 'naina-devi',
      name: 'Naina Devi',
      places: [
        {
          id: 'naina-devi',
          name: 'Naina Devi Temple',
          city: 'Naina Devi, Bilaspur',
          summary: 'Hilltop goddess temple above Gobind Sagar Lake.',
          location: { lat: 31.30819, lng: 76.53622, label: 'Naina Devi town' },
          hook: 'A cow gave her milk to a stone on this hill, and a cowherd boy found out why.',
          didYouKnow: [
            'It is a Shakti Peeth. The eyes of Goddess Sati are believed to have fallen here.',
            'You can go up on foot, by road or by ropeway.',
          ],
          history: [
            'Legend says a boy called Naina saw his cow pouring milk on a stone. The goddess came to him in a dream, and Raja Bir Chand built a temple there.',
          ],
          explore: [
            'The ropeway ride',
            'Views of Gobind Sagar Lake',
            'Navratri celebrations',
          ],
          buy: capsAndShawls,
        },
      ],
    },
  ],
};
