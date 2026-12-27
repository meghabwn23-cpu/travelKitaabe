# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

travelKitaabe is an iOS travel guide app for India, built with Expo SDK 58, Expo Router and TypeScript. It must keep running in **Expo Go**, with no login and no server: all data stays on the phone. Read `AGENTS.md` for the Expo rules (check the SDK 58 docs before using any Expo API, and install packages with `npx @expo/agent-cli install`).

## Commands

- Start the app: `npx expo start`, then scan the QR code with the iPhone Camera. Both the computer and Expo Go must be signed in to the same Expo account.
- Type check: `npx @expo/agent-cli typecheck` (or `npx tsc --noEmit`). Run it before every commit.
- Tests: `npm test` (Jest with the `jest-expo` preset; tests live in `src/__tests__/`). Run them before every commit. `react-dom` is a dev dependency pinned to the React version only so npm can install the test tools.
- Search eval: `npm run eval:search` scores search on the searches in `evals/searchQueries.ts`. Run it after changing search and add the score to `evals/README.md`. Never change a search or its answer just to raise the score.
- Check the iOS bundle builds while the dev server is running: `curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:8081/node_modules/expo-router/entry.bundle?platform=ios&dev=true"` should print `200`.
- There is no Xcode on the development Mac, so there is no simulator. The user tests on their iPhone in Expo Go.
- `npx @expo/agent-cli lint` currently fails to install ESLint (dependency conflict). If it adds `eslint` entries to `package.json` without installing them, remove those entries.

## Saving work to Git and GitHub

Commit and push regularly while working, so that no work is ever lost and any earlier version can be restored. This is standing permission: do not ask before each commit or push.

- Commit each new feature or fix as soon as it is finished and the type check passes, and push to `origin main` straight after. Do not save up several changes for the end of a session.
- For larger work, commit and push at each step that leaves the app working.
- Keep each commit to one change, with a short message that says what it does, such as `Add places dropdown` or `Fix photo delete`.
- When a feature changes what the app does, update `README.md` in its own commit.
- Commit with the GitHub no-reply email set in this repository (`371057935+meghabwn23-cpu@users.noreply.github.com`), never a personal address. Never commit passwords, keys or `.env` files.
- Before ending a session, run `git status -sb` and make sure nothing is uncommitted or unpushed.
- If a push fails, say so and fix it. Work that is only on the laptop is not backed up.
- To go back to an earlier version, use `git revert` so the history is kept. Ask before force-pushing, discarding uncommitted work, or making the repository public.

The repository is public: https://github.com/meghabwn23-cpu/travelKitaabe

## Architecture

- **Screens** live in `src/app/` (Expo Router: each file is a screen). The root `_layout.tsx` is a Stack wrapping the `VisitedProvider`; `(tabs)/` holds the Explore and My places tabs; `state/[stateId].tsx` lists a state's towns, `town/[townId].tsx` a town's places, and `place/[placeId].tsx` is the place page (tabs: About, Plan, Shopping, My diary). The diary is `src/components/Diary.tsx`; it stays mounted while hidden so an unsaved note is kept.
- **Look and feel**: use the shared `CoverCard` (states, towns), `PlaceCard`, `PlaceRow`, `SaveButton` and `Icon` components rather than new styles or emoji. `Icon` uses SF Symbols on iPhone, so check a new symbol name exists.
- **Categories** are in `src/data/categories.ts`: every place id must be in exactly one (a test checks). State cover photos are chosen in `src/data/covers.ts`.
- **Data**: each state has its own file (`src/data/rajasthan.ts`, `src/data/himachalPradesh.ts`); the types, `india` and the lookups are in `src/data/places.ts`, shaped Country › State › Town › Places (for example Himachal Pradesh › Jibhi › Jibhi Waterfall). Every place must sit in a town; use `placesIn(state)` for all of a state's places. A new state is a new entry in `india.states` with `id`, `name`, `tagline`, `icon` and `towns`; a new town is an entry in `towns` with `id`, `name` and `places`; it then appears on Explore and in search. Keep existing place `id`s unchanged, because saved visits and photo folders are keyed by them.
- **Facts**: check history and shopping details against reliable public sources before adding them. Where sources disagree, give a range or say so rather than picking one.
- **Visited places and diaries** (`src/lib/visited.tsx`) are saved in AsyncStorage under the key `travelKitaabe.visited.v1` as `{ [placeId]: { visitedAt, visitDate, photos, note } }`. Keep that key so earlier saves still load. All loading goes through `normalizeVisited` in `src/lib/diary.ts`, which repairs older or broken data; `visitDate` is `YYYY-MM-DD` local time, `null` when the user deleted it, and never in the future. Notes are at most 500 characters. Changes are ignored until saved data has loaded, so an early tap cannot overwrite it.
- **Want to visit** is saved under `travelKitaabe.wantToVisit.v1` as a list of `{ placeId, addedAt }`, cleaned by `normalizeWant` in `src/lib/wantToVisit.ts`. A place is never on both lists: marking it visited removes it from Want to visit, and loading drops any visited place from it.
- **Photos** (`src/lib/photos.ts`) are copied into `Paths.document/memories/<placeId>/`. Only file names are stored, because the iOS Documents path can change after an app update. The 5 MB limit is `MAX_PHOTO_BYTES`; a photo over it is refused with a clear message. Unmarking a place deletes its photos.
- **Directions** (`src/lib/maps.ts`) use each place's `location` (checked coordinates). Expo Go cannot declare `LSApplicationQueriesSchemes`, so Google Maps is opened by trying `comgooglemaps://` and falling back to the Google Maps website if that fails. Ranthambore's location is Ranthambore Fort, because the park's centre has no road. The Great Himalayan National Park uses Banjar town for the same reason, and the Kalka–Shimla Railway uses Shimla station. When adding a state, add its rough map box to `src/__tests__/maps.test.ts`.
- **Practical details** live in `src/data/practical.ts`. Each field is a value with a source id, or `null`, which the app shows as "Not confirmed". Only use official sources (the venue's own site, Incredible India, Rajasthan Tourism, Himachal's district and tourism sites, ASI, the Forest Department); never fill a field from a travel blog or from memory. Update `PRACTICAL_LAST_CHECKED` (Rajasthan) or `HIMACHAL_LAST_CHECKED` (Himachal Pradesh, also used by the buying guide) whenever you re-check them.
- **Buying guide** lives in `src/data/buyingGuide.ts`. `getBuyingGuide(place)` builds one card per item in the place's `buy` list; extra details are keyed by that item's exact name. Missing details are `null` and show as "Not confirmed". Same source rules as practical details: no prices or fake-spotting tips from seller sites or memory. Product photos are in `assets/buy/`, checked by eye, and credited on the page.
- Places in one Rajasthan town share a shopping list (such as `udaipurShopping`), and a product without its own details reuses those of the same product elsewhere in the state.
- Users never upload a photo to identify a place; photos are only memories on visited places.
