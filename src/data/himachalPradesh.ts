import type { State } from './places';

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
