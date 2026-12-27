<p align="center"><img src="assets/logo/wordmark.png" alt="travelKitaabe logo: an open book with a map pin" width="560"></p>

# travelKitaabe 🏰

An iOS travel guide app for exploring places in India, built with [Expo](https://expo.dev) and React Native. It runs in **Expo Go** and needs no login and no server: everything is stored on your phone.

It covers two states so far, **Rajasthan** and **Himachal Pradesh**, with 158 places to visit, grouped by town.

## Features

- **Browse by state:** places are organised as Country (India) › State › Town › Places, for example Himachal Pradesh › Jibhi › Jibhi Waterfall. Tap a state's photo card on the Explore tab to see its towns, then a town to see its places. Explore also has rows of towns to swipe through.
- **Search:** find places by name, town or state.
- **Categories:** filter every place by Forts, Palaces, Temples, Lakes, Nature or Culture.
- **One-tap save:** tap the heart on any place to add it to **Want to visit**.
- **Place pages:** each place shows:
  - photos to swipe through, an exciting opening line and the opening hours
  - **About**, **Plan** and **Shopping** tabs, plus **My diary** once visited
  - Directions and Mark visited buttons that stay at the bottom of the screen
  - a share button, and more places in the same town
  - "Did you know?" fun facts
  - its history
  - things to explore
  - authentic things to buy there (local crafts, including GI-tagged products where they apply)
- **Mark as visited:** save a place to your **Visited** list on the **My places** tab. It stays on the phone after the app is closed.
- **Authentic things to buy:** a buying guide for every product on each place page, with a photo where a suitable free one was found, what it is, how to spot a fake, an approximate fair price in rupees and where to buy, plus a "Last checked" date and sources. Details not confirmed by an official or craft-body source say "Not confirmed".
- **Practical details:** best time to visit, opening hours, entry fees for Indian and foreign visitors, and how long to spend, with the source and a "Last checked" date. Only details confirmed by official sources are shown; the rest say "Not confirmed".
- **Get directions:** one button on each place page opens directions in Apple Maps or Google Maps. If the Google Maps app isn't installed, Google Maps opens in the browser.
- **Want to visit:** save places you'd love to see to a **Want to visit** list, next to Visited on the **My places** tab. Marking a place as visited moves it off this list, so a place is never on both.
- **Travel diary:** on a visited place, keep a diary just for you:
  - a **visit date** picked from a calendar (it can't be in the future)
  - a short **note** about your experience (up to 500 characters)
  - **memory photos** from your photo library, up to **5 MB** each, with a clear message if a photo is too large
  - change or delete any of these later; deleting always asks first. Deleting a photo removes only the app's copy; the original stays in your photo library.
- **Private by design:** there are no accounts, no uploads and no server. You never upload a photo to identify a place.

## Places in Rajasthan

| Town | Places |
|------|--------|
| Jaipur | Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal, Nahargarh Fort, Jaigarh Fort, Albert Hall Museum, Birla Mandir, Galtaji Temple, Govind Dev Ji Temple, Panna Meena ka Kund, Royal Gaitor |
| Udaipur | City Palace, Lake Pichola, Jag Mandir, Ambrai Ghat, Saheliyon ki Bari, Fateh Sagar Lake, Shri Manshapurna Karni Mata Temple, Jagdish Temple, Bagore ki Haveli, Monsoon Palace (Sajjangarh), Shilpgram, Moti Magri, Ahar Cenotaphs, Badi Lake |
| Jodhpur | Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Mandore Gardens, Ghanta Ghar and Sardar Market, Toorji ka Jhalra, Rao Jodha Desert Rock Park, Kaylana Lake |
| Jaisalmer | Jaisalmer Fort, Patwon ki Haveli, Salim Singh ki Haveli, Nathmal ki Haveli, Gadisar Lake, Sam Sand Dunes, Bada Bagh, Kuldhara, Desert National Park, Tanot Mata Temple, Longewala War Memorial |
| Chittorgarh | Chittorgarh Fort, Vijay Stambh, Rani Padmini’s Palace, Rana Kumbha Palace, Meera Temple, Kirti Stambh |
| Sawai Madhopur | Ranthambore National Park, Ranthambore Fort, Trinetra Ganesh Temple |
| Pushkar | Pushkar Lake and Brahma Temple, Savitri Temple, Pushkar Camel Fair |
| Mount Abu | Dilwara Temples, Nakki Lake, Guru Shikhar, Achalgarh Fort, Adhar Devi Temple |
| Kumbhalgarh | Kumbhalgarh Fort, Kumbhalgarh Wildlife Sanctuary |
| Ranakpur | Ranakpur Jain Temple |

Place photos come from [Wikimedia Commons](https://commons.wikimedia.org) under free licences (Creative Commons or public domain). Each photo's author and licence are credited under “Photo credits” at the bottom of its place page and listed in `src/data/photos.ts`.

The history and facts were checked against public sources such as Wikipedia, Incredible India (Government of India), the Indian Culture portal and the Wildlife Institute of India. Where sources disagree on a date, the app gives a range or notes the difference.

## Places in Himachal Pradesh

| Town | Places |
|------|--------|
| Shimla | The Ridge and Mall Road, Kalka–Shimla Railway, Jakhu Temple, Viceregal Lodge (Rashtrapati Niwas), Himachal State Museum, Gaiety Theatre, Annandale, Tara Devi Temple, Kufri, Mashobra, Naldehra |
| Manali | Hadimba Temple, Solang Valley, Vashisht Temple and Hot Springs, Manu Temple, Jogini Falls, Rohtang Pass, Atal Tunnel, Bhrigu Lake, Jagatsukh |
| Banjar | Great Himalayan National Park, Chehni Kothi |
| Jibhi | Jibhi Waterfall, Jalori Pass and Serolsar Lake |
| McLeod Ganj | Tsuglagkhang Complex, Bhagsunag Temple, Bhagsu Waterfall, Triund, St. John in the Wilderness Church, Dal Lake, Dharamshala, Kareri Lake |
| Kangra | Kangra Fort, Bajreshwari Devi Temple, Masroor Rock Cut Temples, Jwala Ji Temple, Chamunda Devi Temple |
| Dalhousie | Khajjiar, Dainkund Peak, Panchpula, St. John’s Church, St. Francis Church, Kalatop Wildlife Sanctuary |
| Kaza | Key Monastery, Tabo Monastery, Dhankar Monastery, Kibber, Langza, Hikkim Post Office, Komic and Tangyud Monastery, Pin Valley National Park, Chandratal Lake |
| Sangla | Chitkul, Kamru Fort |
| Narkanda | Hatu Peak |
| Sarahan | Bhimakali Temple |
| Kasauli | Christ Church, Kasauli |
| Chail | Chail Palace |
| Naggar | Naggar Castle, Roerich Art Gallery |
| Kullu | Raghunath Temple, Bijli Mahadev Temple, Kullu Dussehra (Dhalpur Ground) |
| Kasol | Kasol Village, Manikaran, Kheerganga, Malana, Tosh |
| Dharamshala | Norbulingka Institute, Dharamshala Cricket Stadium, War Memorial, Dharamshala, Gyuto Monastery |
| Bir and Baijnath | Bir Billing, Baijnath Temple |
| Chamba | Lakshmi Narayan Temples, Bhuri Singh Museum, Chamunda Devi Temple, Chamba, Chamera Lake |
| Bharmour | Chaurasi Temples, Manimahesh Lake |
| Lahaul | Sissu, Suraj Tal |
| Kalpa | Kalpa Village |
| Nako | Nako Lake, Nako Monastery |
| Mandi | Bhootnath Temple, Panchvaktra Temple, Rewalsar Lake, Prashar Lake, Shikari Devi Temple, Barot |
| Nahan and Renuka Ji | Renuka Lake |
| Naina Devi | Naina Devi Temple |

## Run it on your iPhone

You need [Node.js](https://nodejs.org), the **Expo Go** app from the App Store, and a free [Expo account](https://expo.dev/signup).

```sh
git clone https://github.com/meghabwn23-cpu/travelKitaabe.git
cd travelKitaabe
npm install
npx expo login        # sign in with your Expo account
npx expo start
```

Then:

1. Sign in to Expo Go on your iPhone with the same Expo account.
2. Make sure your iPhone and computer are on the same Wi-Fi.
3. Scan the QR code shown in the terminal with the iPhone Camera app.

## Tech stack

- [Expo SDK 58](https://docs.expo.dev) with TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for screens and tabs
- [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) to save the visited places list
- [expo-file-system](https://docs.expo.dev/versions/latest/sdk/filesystem/) to keep memory photos in the app's own storage
- [expo-image-picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) to choose photos
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/) to show photos

## Project structure

```
src/
  app/                    Screens (Expo Router: each file is a screen)
    _layout.tsx           Root navigation
    (tabs)/index.tsx      Explore tab: search and state dropdown
    (tabs)/visited.tsx    My places tab: Visited and Want to visit lists
    place/[placeId].tsx   Place page: details, visited button, photos
  components/PlaceRow.tsx A place row used in lists
  components/PracticalCard.tsx The practical details card
  components/BuyingGuide.tsx   The Authentic things to buy guide
  data/places.ts          India › States › Places data
  data/photos.ts          Place photos and their credits (files in assets/places/)
  data/practical.ts       Practical details with their official sources
  data/buyingGuide.ts     Buying guide details, sources and product photos (files in assets/buy/)
  lib/diary.ts            Travel diary rules (dates, notes, loading saved data)
  lib/wantToVisit.ts      Want to visit list rules
  lib/maps.ts             Apple Maps and Google Maps directions links
  lib/visited.tsx         Saves visited places, diaries and the Want to visit list on the phone
  lib/photos.ts           Saves, checks (5 MB) and deletes photos
  lib/theme.ts            Colours
```

## Adding a new state

Open `src/data/places.ts`, create a new state in the same shape as `rajasthan` (`id`, `name`, `tagline`, `icon`, `places`), and add it to `india.states`. It then shows up on the Explore tab and in search automatically.

## Type check and tests

```sh
npm run typecheck
npm test
```

## Search eval

`npm run eval:search` scores search on 50 example searches. The scores so far are in [evals/README.md](evals/README.md).

## License

See [LICENSE](LICENSE).

## Logo

The logo is an open book (*kitaab*) with a map pin rising from its spine and a dotted travel route across the pages. The source drawings are in `assets/logo/` as SVG files: `icon.svg` (app icon), `mark-only.svg` (the mark on a transparent background) and `logo-wordmark.svg` (the mark with the name).
