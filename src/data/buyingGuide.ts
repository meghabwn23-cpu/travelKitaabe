// Smart buying guide: one entry for every "thing to buy" on each place page.
// Only details found on official or craft-body sources are filled in; anything else
// is left out and shows as "Not confirmed". Never guess a value here.

import { getPlace, type Place, placesIn } from './places';
import { Fact, HIMACHAL_LAST_CHECKED, Source } from './practical';

export type ProductPhoto = {
  source: number;
  caption: string;
  credit: string;
  license: string;
  link: string;
};

/** Extra details for one product, keyed by the product's name in places.ts. */
type ProductDetails = {
  moreAbout?: Fact;
  spotFake?: Fact;
  /** Approximate fair price range in rupees. */
  priceRange?: Fact;
  market?: Fact;
  photo?: ProductPhoto;
};

export type GuideProduct = {
  name: string;
  /** The product's description from places.ts, checked when the place was added. */
  whatItIs: string;
  moreAbout: Fact;
  spotFake: Fact;
  priceRange: Fact;
  market: Fact;
  photo?: ProductPhoto;
};

/** The day these details were last checked (YYYY-MM-DD). */
export const GUIDE_LAST_CHECKED = '2026-12-25';

/** The day a place's guide was checked. Himachal Pradesh was added and checked later. */
export function guideLastChecked(placeId: string): string {
  return getPlace(placeId)?.state.id === 'himachal-pradesh' ? HIMACHAL_LAST_CHECKED : GUIDE_LAST_CHECKED;
}

export const guideSources: Record<string, Source> = {
  'aiaca-blue-pottery': {
    name: 'All India Artisans and Craftworkers Welfare Association: Blue Pottery',
    url: 'https://www.aiacaonline.org/craftkatha-pop-up/blue-pottery',
  },
  'ii-jaipur': {
    name: 'Incredible India (Ministry of Tourism): Jaipur',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur',
  },
  'ii-udaipur-shopping': {
    name: 'Incredible India (Ministry of Tourism): Udaipur shopping',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/udaipur/discover-udaipurs-ultimate-shopping-paradise',
  },
  'ii-jodhpur': {
    name: 'Incredible India (Ministry of Tourism): Jodhpur',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jodhpur',
  },
  'ii-jodhpur-shopping': {
    name: 'Incredible India (Ministry of Tourism): Jodhpur shopping',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/jodhpur/a-colourful-shopping-experience',
  },
  'ii-thewa': {
    name: 'Incredible India (Ministry of Tourism): Thewa Art Work',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/thewa-art-work',
  },
  'ii-molela': {
    name: 'Incredible India (Ministry of Tourism): Molela Clay Work',
    url: 'https://www.incredibleindia.gov.in/en/rajasthan/molela-clay-work',
  },
  'himcoste-gi': {
    name: 'Himachal Pradesh Council for Science, Technology & Environment: GI products of Himachal Pradesh',
    url: 'https://himcoste.hp.gov.in/Patent%20Information%20Centre/Pdf/GIs%20of%20H.P.pdf',
  },
  'aiaca-chamba-chappal': {
    name: 'All India Artisans and Craftworkers Welfare Association: Chamba Chappal',
    url: 'https://www.aiacaonline.org/craftkatha-pop-up/chamba-chappal',
  },
  'ii-shimla': {
    name: 'Incredible India (Ministry of Tourism): Shimla',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla',
  },
  'ii-manali': {
    name: 'Incredible India (Ministry of Tourism): Manali',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/manali',
  },
  'ii-spiti': {
    name: 'Incredible India (Ministry of Tourism): Spiti Valley',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/spiti-valley',
  },
  'ii-sangla': {
    name: 'Incredible India (Ministry of Tourism): Sangla Valley',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla/sangla-valley',
  },
  'ii-kangra': {
    name: 'Incredible India (Ministry of Tourism): Kangra',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/kangra',
  },
  'ii-norbulingka': {
    name: 'Incredible India (Ministry of Tourism): Norbulingka Institute',
    url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/kangra/norbulingka-institute',
  },
  'kinnaur-culture': {
    name: 'District Kinnaur, Government of Himachal Pradesh: Culture & Heritage',
    url: 'https://hpkinnaur.nic.in/culture-heritage/',
  },
};

const photo = (
  source: number,
  caption: string,
  credit: string,
  license: string,
  file: string,
): ProductPhoto => ({ source, caption, credit, license, link: `https://commons.wikimedia.org/wiki/File:${file}` });

// Photos used by more than one product.
const blockPrintingPhoto = photo(
  require('../../assets/buy/hand-block-printing.jpg'),
  'Hand block printing with a carved wooden block (an example photo)',
  'Ketayun, Katz',
  'CC BY-SA 4.0',
  'Hand_Printing_with_wooden_block.jpg',
);
const kavadPhoto = photo(
  require('../../assets/buy/kavad.jpg'),
  'A painted wooden Kavad from Rajasthan, early 20th century',
  'Hiart',
  'CC0',
  'Kavad_from_Rajasthan,_early_20th_century,_paint_on_wood,_maker_unknown.JPG',
);
const mojariPhoto = photo(
  require('../../assets/buy/mojaris.jpg'),
  'A 19th-century Indian mojari in velvet with gold embroidery, Bata Shoe Museum',
  'Daderot',
  'CC0',
  'Indian_mojari,_19th_century,_red_velvet_with_gold_embroidery_and_sequins_-_Bata_Shoe_Museum_-_DSC00132.JPG',
);
const jaipurBlockPrints: Fact = {
  value: 'Jaipur is famous for its block-print textiles, including Sanganeri, Bagru and Dabu prints.',
  source: 'ii-jaipur',
};

// Himachal Pradesh details used by more than one place.
const kangraTeaPhoto = photo(
  require('../../assets/buy/kangra-tea.jpg'),
  'A tea garden at Nagri in the Kangra Valley',
  'UnpetitproleX',
  'CC BY-SA 4.0',
  'Tea_garden_at_Nagri_in_the_Kangra_Valley_of_Himachal_Pradesh,_India.jpg',
);
const himachaliSocksPhoto = photo(
  require('../../assets/buy/himachali-socks.jpg'),
  'Hand-knitted socks of the kind made in Lahaul–Spiti and Kullu',
  'Rajani Gairshail',
  'CC BY-SA 4.0',
  'Hand-knitted_Himachali_socks,2.jpg',
);
const kulluShawl: ProductDetails = {
  moreAbout: {
    value:
      'Look for the bands of bright patterns, about 2 to 7 cm wide, across each end of the shawl. It may be made of local, merino, angora, pashmina or yak wool, so ask which. The Kullu shawl got its GI tag in 2004.',
    source: 'himcoste-gi',
  },
};
const manaliMarkets: Fact = {
  value: 'Manali’s markets, including Mall Road, Manu Market and the Himachal Emporium',
  source: 'ii-manali',
};
const kulluShawlInManali: ProductDetails = { ...kulluShawl, market: manaliMarkets };
const lakkarBazaar: ProductDetails = {
  market: { value: 'Lakkar Bazaar in Shimla, known for its wooden crafts', source: 'ii-shimla' },
};
const shimlaWoollens: ProductDetails = {
  market: {
    value: 'Himachal Emporium in Shimla for local weaves and crafts, or the shops on Mall Road',
    source: 'ii-shimla',
  },
};
const kangraTea: ProductDetails = {
  moreAbout: {
    value:
      'Real Kangra tea comes from the Kangra Valley and a few nearby areas, at about 900 to 1,400 metres. It won medals in London and Amsterdam in the late 1800s, and got its GI tag in 2012.',
    source: 'himcoste-gi',
  },
  market: { value: 'The tea-growing area around Palampur, in the Kangra Valley', source: 'ii-kangra' },
  photo: kangraTeaPhoto,
};
const norbulingka: Fact = {
  value: 'Norbulingka Institute at Sidhpur, near Dharamshala, where you can watch artisans at work',
  source: 'ii-norbulingka',
};

export const guideDetails: Record<string, Record<string, ProductDetails>> = {
  'amber-fort': {
    'Jaipur Blue Pottery': {
      moreAbout: {
        value: 'It is made from quartz powder, powdered glass, fuller’s earth, borax and gum, with no clay at all.',
        source: 'aiaca-blue-pottery',
      },
      spotFake: {
        value:
          'Real blue pottery has no clay in its body. Look for a see-through blue glaze, a smooth finish and hand-painted cobalt-blue designs with slightly uneven brush strokes, a sign of hand work.',
        source: 'aiaca-blue-pottery',
      },
      photo: photo(
        require('../../assets/buy/blue-pottery.jpg'),
        'A Jaipur blue pottery vase, late 19th century, Albert Hall Museum, Jaipur',
        'Neek-Theri',
        'CC BY-SA 4.0',
        'Jaipur_Blue_Pottery_Vase_with_Raja-Rani_Design.jpg',
      ),
    },
    'Sanganeri hand block prints': { moreAbout: jaipurBlockPrints, photo: blockPrintingPhoto },
    'Bagru dabu prints': {
      moreAbout: jaipurBlockPrints,
      photo: photo(
        require('../../assets/buy/bagru-printing.jpg'),
        'Block printing at Bagru village, near Jaipur',
        'Anildiggiwal',
        'CC0',
        'Woman_doing_Block_Printing_at_Bagru_village,_Jaipur,_India.jpg',
      ),
    },
  },
  'hawa-mahal': {
    'Lac bangles': {
      market: { value: 'Tripolia Bazar, a busy market selling bangles, fabrics, carpets and rugs', source: 'ii-jaipur' },
    },
    'Gems and silver jewellery': {
      market: { value: 'Johari Bazaar, famous for Rajasthani jewellery, clothing and textiles', source: 'ii-jaipur' },
      photo: photo(
        require('../../assets/buy/silver-jewellery.jpg'),
        'Silver bracelets from Rajasthan, National Museum, New Delhi',
        'SpeakingArch',
        'CC BY-SA 4.0',
        'Bracelets,_silver,_Rajasthan_housed_at_National_Museum_New_Delhi.jpg',
      ),
    },
    'Jaipuri razai and mojaris': {
      market: { value: 'Bapu Bazar, known for mojaris, camel-skin shoes and Rajasthani textiles', source: 'ii-jaipur' },
      photo: mojariPhoto,
    },
  },
  'city-palace-udaipur': {
    'Miniature paintings': {
      market: {
        value:
          'Rajasthali, the government emporium, sells paintings, textiles, blue pottery and silver jewellery. Art galleries on Fateh Sagar Road also show local artwork.',
        source: 'ii-udaipur-shopping',
      },
      photo: photo(
        require('../../assets/buy/miniature-mewar.jpg'),
        'A Mewar miniature painting, 1705, V&A Museum, London',
        'SpeakingArch',
        'CC BY-SA 4.0',
        'Maharana_Amar_Singh_II_of_Mewar_Worshipping_Vishnu,_1705_CE,_Mewar_Kalam_of_Rajasthani_School_of_Art,_V&A_Museum,_London.jpg',
      ),
    },
    'Pichwai paintings': {
      photo: photo(
        require('../../assets/buy/shrinathji.jpg'),
        'A painting of Shrinathji, the form of Krishna shown in pichwai paintings',
        'Unknown author',
        'Public domain',
        'Sri_nathji.jpg',
      ),
    },
    'Wooden toys and Kavad': { photo: kavadPhoto },
  },
  'mehrangarh-fort': {
    'Bandhej (tie-dye) textiles': {
      market: {
        value: 'Nai Sarak, known for bandhej suit pieces, sarees, dupattas and turbans',
        source: 'ii-jodhpur-shopping',
      },
      photo: photo(
        require('../../assets/buy/bandhej.jpg'),
        'Bandhani (tie-dye) work on a saree',
        'Mandayamr',
        'Public domain',
        'Bandhani_print_open.JPG',
      ),
    },
    'Jodhpuri mojaris': {
      market: {
        value: 'Mochi Bazaar, famous for Jodhpuri juttis (mojaris), and also lac bangles',
        source: 'ii-jodhpur-shopping',
      },
      photo: mojariPhoto,
    },
    'Spices from Sardar Market': {
      market: {
        value: 'Sardar Market, around the Ghanta Ghar (clock tower), sells handicrafts, textiles and spices',
        source: 'ii-jodhpur',
      },
      photo: photo(
        require('../../assets/buy/jodhpur-clock-tower-market.jpg'),
        'The market around the Clock Tower (Ghanta Ghar), Jodhpur',
        'Nishant.chawla123',
        'CC BY-SA 4.0',
        'Jodhpur_Bazaar.jpg',
      ),
    },
  },
  'jaisalmer-fort': {
    'Pokaran pottery': {
      photo: photo(
        require('../../assets/buy/pokaran-pottery.jpg'),
        'A potter with red clay pots in Pokaran, Jaisalmer district',
        'Contact Base (WB)',
        'CC BY-SA 4.0',
        'Pokaran_Pottery.jpg',
      ),
    },
    'Mirror-work embroidery': {
      photo: photo(
        require('../../assets/buy/mirror-work.jpg'),
        'Mirror-work textiles in Jaisalmer',
        'Vyacheslav Argenberg',
        'CC BY 4.0',
        'Jaisalmer,_India,_Art_ornaments,_Textiles,_Fabric.jpg',
      ),
    },
    'Yellow-stone carvings': {
      photo: photo(
        require('../../assets/buy/yellow-stone.jpg'),
        'Carved yellow stone from a village in Jaisalmer district',
        'Anupam Mishra',
        'CC BY-SA 4.0',
        'Stone_carving_Jaisalmer.jpg',
      ),
    },
  },
  'chittorgarh-fort': {
    'Akola dabu prints': { photo: blockPrintingPhoto },
    'Bassi wooden crafts': { photo: kavadPhoto },
    'Thewa jewellery': {
      moreAbout: {
        value:
          'Thin sheets of gold are worked into fine designs and set on coloured glass, entirely by hand. One piece can take about a month. Thewa received its GI tag in 2014.',
        source: 'ii-thewa',
      },
      photo: photo(
        require('../../assets/buy/thewa.jpg'),
        'Thewa jhumkas (earrings), Rajasthan',
        'SpeakingArch',
        'CC BY-SA 4.0',
        'Thewa_jhumkis,_Rajasthan.jpg',
      ),
    },
  },
  ranthambore: {
    'Guavas (in season)': {
      photo: photo(
        require('../../assets/buy/guavas.jpg'),
        'A ripe guava on the tree',
        'Sasipriya Narayanaswamy',
        'CC BY-SA 4.0',
        'Guava_fruit_well_ripen.jpg',
      ),
    },
  },
  pushkar: {
    'Rose products': {
      photo: photo(
        require('../../assets/buy/gulkand.jpg'),
        'Gulkand, a sweet rose-petal preserve, next to a rose',
        'Dforest',
        'CC BY-SA 4.0',
        'Gulkand-homemade.jpg',
      ),
    },
    'Silver jewellery': {
      photo: photo(
        require('../../assets/buy/silver-necklace.jpg'),
        'A silver necklace from Rajasthan, early 20th century, National Museum, New Delhi',
        'SpeakingArch',
        'CC BY-SA 4.0',
        'Silver_necklace,_Rajasthan,_circa_early_20th_century_CE,_National_Museum,_New_Delhi.jpg',
      ),
    },
    Malpua: {
      photo: photo(
        require('../../assets/buy/malpua.jpg'),
        'Malpua, a sweet fried pancake',
        'Ramandeep018',
        'CC BY-SA 4.0',
        'Malpua-_Indian_sweet-dish.JPG',
      ),
    },
  },
  'dilwara-temples': {
    'Marble handicrafts': {
      photo: photo(
        require('../../assets/buy/marble.jpg'),
        'A carved white marble showpiece (an example, not from Mount Abu)',
        'Rakzika',
        'CC BY-SA 4.0',
        'White_marble_showpiece.jpg',
      ),
    },
    'Rajasthani textiles': {
      photo: photo(
        require('../../assets/buy/rajasthan-textile.jpg'),
        'A Rajasthani textile with mirror work, 1980s, East-West Center',
        'Hiart',
        'CC0',
        'Mukke_from_Rajasthan,_East-West_Center.JPG',
      ),
    },
  },
  'kumbhalgarh-fort': {
    'Molela terracotta': {
      spotFake: {
        value:
          'Real Molela work is made entirely by hand, without moulds. It is a flat plaque with the figure modelled on it by hand, unlike terracotta made elsewhere.',
        source: 'ii-molela',
      },
      market: { value: 'Buy directly from the artisans in Molela village, Rajsamand district', source: 'ii-molela' },
    },
    'Pichwai paintings': {
      photo: photo(
        require('../../assets/buy/shrinathji-temple.jpg'),
        'A gathering at the Shrinathji temple in Nathdwara, painted in Mewar style, about 1880',
        'Unknown author',
        'Public domain',
        'A_gathering_at_the_Shrinathji_temple,_c.1880,_in_Mewar_style.jpg',
      ),
    },
  },
  'shimla-ridge': {
    'Wooden crafts from Lakkar Bazaar': lakkarBazaar,
    'Himachali caps': shimlaWoollens,
    'Woollen shawls and scarves': shimlaWoollens,
  },
  'kalka-shimla-railway': {
    'Himachali caps': shimlaWoollens,
    'Wooden crafts from Lakkar Bazaar': lakkarBazaar,
  },
  'hadimba-temple': {
    'Kullu shawls': kulluShawlInManali,
    'Himachali caps': { market: manaliMarkets },
  },
  'solang-valley': {
    'Kullu shawls': kulluShawlInManali,
    'Lahauli socks and gloves': { photo: himachaliSocksPhoto },
  },
  'great-himalayan-national-park': { 'Kullu shawls': kulluShawl },
  'jibhi-waterfall': { 'Kullu shawls': kulluShawl },
  tsuglagkhang: {
    'Thangka paintings': {
      market: norbulingka,
      photo: photo(
        require('../../assets/buy/thangka-mcleodganj.jpg'),
        'Buddhist wall hangings at the Tsuglagkhang Complex',
        'Adam Jones',
        'CC BY-SA 2.0',
        'Detail_of_Buddhist_Wall_Hangings_-_Tsuglagkhang_Complex_-_McLeod_Ganj_-_Himachal_Pradesh_-_India_(26492933430).jpg',
      ),
    },
    'Tibetan handicrafts': {
      market: norbulingka,
      photo: photo(
        require('../../assets/buy/mcleodganj-handicrafts.jpg'),
        'A handicrafts shop in McLeod Ganj',
        'Wojciech Kocot',
        'CC BY-SA 4.0',
        'BirG084-Dharamsala.jpg',
      ),
    },
    'Kangra tea': kangraTea,
  },
  'kangra-fort': {
    'Kangra paintings': {
      moreAbout: {
        value:
          'The style grew under the hill rulers of Guler, Kangra and Nurpur. It uses cool, fresh colours made from minerals and plants, with an enamel-like shine. It got its GI tag in 2012.',
        source: 'himcoste-gi',
      },
      photo: photo(
        require('../../assets/buy/kangra-painting.jpg'),
        'A Kangra-style painting, mid-19th century, Honolulu Museum of Art',
        'Unknown author',
        'Public domain',
        '\'Navodha\'_(Newlywed_Heroine),_anonymous,_Kangra_style,_mid-19th_century,_Honolulu_Museum_of_Art,_1085.1.JPG',
      ),
    },
    'Kangra tea': kangraTea,
  },
  khajjiar: {
    'Chamba rumal': {
      moreAbout: {
        value:
          'It is made on hand-spun khaddar or fine muslin, with outlines drawn by painters trained in the Pahari style. It got its GI tag in 2007.',
        source: 'himcoste-gi',
      },
      spotFake: {
        value:
          'Turn it over. The double satin stitch (dorukha tanka) makes the picture look the same on both sides, and no knots show in the thread.',
        source: 'himcoste-gi',
      },
      photo: photo(
        require('../../assets/buy/chamba-rumal.jpg'),
        'An embroidered Chamba rumal, made as a ceremonial cover',
        'Unknown artist',
        'Public domain',
        'Artist,_maker_unknown,_India_-_Ceremonial_Cover_(Chamba_Rumal)_-_Google_Art_Project.jpg',
      ),
    },
    'Chamba chappal': {
      moreAbout: {
        value: 'A pair takes one or two days to make. The embroidery style comes from the Chamba rumal.',
        source: 'aiaca-chamba-chappal',
      },
      spotFake: {
        value:
          'Look for fine chain-stitch embroidery done by hand, a natural leather sole with visible handwork, and even, traditional flower patterns.',
        source: 'aiaca-chamba-chappal',
      },
    },
  },
  'key-monastery': {
    'Spiti carpets and shawls': {
      market: { value: 'Langza village, known for its handmade carpets, shawls and pottery', source: 'ii-spiti' },
    },
    'Spiti pottery': {
      market: { value: 'Langza village, known for its handmade carpets, shawls and pottery', source: 'ii-spiti' },
    },
    'Lahauli socks and gloves': { photo: himachaliSocksPhoto },
  },
  chitkul: {
    'Kinnauri shawls': {
      moreAbout: {
        value:
          'The patterns are mostly geometric, with Buddhist symbols. Five colours stand for the elements: white for water, yellow for earth, red for fire, green for ether and blue for air. It got its GI tag in 2008.',
        source: 'himcoste-gi',
      },
      market: { value: 'Batseri village, near Sangla', source: 'ii-sangla' },
      photo: photo(
        require('../../assets/buy/kinnauri-shawl.jpg'),
        'A traditional woollen Kinnauri shawl',
        'Rajani Gairshail',
        'CC BY-SA 4.0',
        'Kinnauri_woollen_shawl,_01.jpg',
      ),
    },
    'Kinnauri caps': {
      moreAbout: {
        value: 'The cap is called a thepang in the local language, and both men and women wear it.',
        source: 'kinnaur-culture',
      },
      market: { value: 'Batseri village, near Sangla', source: 'ii-sangla' },
    },
    'Chilgoza (pine nuts)': {
      market: { value: 'Batseri village, near Sangla', source: 'ii-sangla' },
      photo: photo(
        require('../../assets/buy/chilgoza.jpg'),
        'A cone of the chilgoza pine, which holds the nuts',
        'Dr A. Rajasekaran',
        'Public domain',
        'Pinus_gerardiana_female_cone.jpg',
      ),
    },
  },
};

/** Details for a product: the place's own, or those of another place in the state with the same product. */
function findDetails(place: Place, product: string): ProductDetails {
  const own = guideDetails[place.id]?.[product];
  if (own) return own;
  const state = getPlace(place.id)?.state;
  const match = state && placesIn(state).find((p) => guideDetails[p.id]?.[product]);
  return match ? guideDetails[match.id][product] : {};
}

/** The buying guide for a place: every thing to buy, with details or "Not confirmed". */
export function getBuyingGuide(place: Place): GuideProduct[] {
  return place.buy.map((item) => {
    const d = findDetails(place, item.name);
    return {
      name: item.name,
      whatItIs: item.description,
      moreAbout: d.moreAbout ?? null,
      spotFake: d.spotFake ?? null,
      priceRange: d.priceRange ?? null,
      market: d.market ?? null,
      photo: d.photo,
    };
  });
}
