// Smart buying guide: one entry for every "thing to buy" on each place page.
// Only details found on official or craft-body sources are filled in; anything else
// is left out and shows as "Not confirmed". Never guess a value here.

import type { Place } from './places';
import { Fact, Source } from './practical';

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
};

/** The buying guide for a place: every thing to buy, with details or "Not confirmed". */
export function getBuyingGuide(place: Place): GuideProduct[] {
  const details = guideDetails[place.id] ?? {};
  return place.buy.map((item) => {
    const d = details[item.name] ?? {};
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
