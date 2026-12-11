# Mon Sillage

**Created by Karl-Anthony Garozzo and Gwendal Lavolée.**

A personal fragrance journal built for the **Advanced Programming / Advanced Web Programming** course with Vue 3, JavaScript and Vite. Explore **420 perfumes from 32 houses**, compare fragrances and keep your own collection. The interface and documentation are in English.

**Tags:** `vue3` `javascript` `vite` `options-api` `perfume` `fragrance` `student-project` `localstorage`

## Getting started

Install Git, Node.js **22.12 or later** and npm, then run:

```bash
git clone https://github.com/gwendal-lvl/mon-sillage.git
cd mon-sillage
npm ci
npm run dev
```

Open the local address printed by Vite. In VS Code, open the project folder and use **Terminal > New Terminal**. On Windows, use `npm.cmd` instead of `npm` if PowerShell blocks `npm.ps1`. Keep the terminal open while browsing and stop the server with **Ctrl+C**. Vite compiles the Vue files, so opening `index.html` directly will not run the application.

## Features

- **Explore:** search by perfume or house, filter by notes, accords, family, concentration, season, occasion, price and performance, and sort the results. Display starts at 24 perfumes, with options to show more.
- **Perfume details:** documented notes, descriptions, sources, and release year or perfumer where available. Missing information stays marked as unknown.
- **My collection:** favourites, a list to try, owned perfumes and a testing journal with a date, rating and comment.
- **Compare:** two perfumes side by side, shared and distinctive notes, cost per 100 ml, and advice for a selected season or occasion.
- **Notes and taxonomy:** 200 fragrance notes, 84 accords, and a guide to 7 families and 25 subfamilies.
- **Find your fragrance:** choose multiple notes and accords, then receive 3, 6 or 12 suggestions with the actual matches explained.
- **Backup:** export a versioned JSON file and preview an import before replacing the current collection.

## Simple course architecture

The project uses Vue's **Options API**: `data`, `computed`, `methods`, components, `props` and `emits`. `App.vue` owns shared state and switches views with `activePage`. Small JavaScript modules handle filtering, recommendations and storage. The only application dependency is Vue; Vite handles development and production builds.

```text
index.html                 HTML entry point and English metadata
src/main.js                Create and mount the Vue application
src/App.vue                Shared state, navigation and component events
src/views/                 Catalogue, collection, comparison, notes and quiz
src/components/            Reusable layout, perfume, note and quiz components
src/data/                  English fragrance records and documented datasets
src/utils/catalogue.js     Filtering, sorting, accord facets and metrics
src/utils/discovery.js     Season/occasion rules and similar perfumes
src/utils/recommendations.js  Quiz scoring
src/utils/storage.js       Browser persistence and JSON backups
src/utils/text.js          Named placeholders in dynamic messages
src/assets/styles/         Shared colors, typography and page styles
public/images/             Local images and their source manifest
docs/AI-USAGE.md            Authorship and AI assistance declaration
```

| Course concept                           | Example in this project                                |
| ---------------------------------------- | ------------------------------------------------------ |
| `createApp` and mounting                 | `src/main.js` mounts the app on `#app`                 |
| `data()`                                 | Filters, collection and selected view in `src/App.vue` |
| Interpolation `{{ }}` and `v-bind` / `:` | Perfume names, images and component properties         |
| `v-if` and `v-for`                       | View selection, catalogue cards and empty states       |
| `v-model` and events                     | Search, quiz choices and button clicks                 |
| Conditional classes                      | Active navigation, selected filters and favourites     |
| `computed` and `methods`                 | Filtered catalogue and collection actions              |
| Components, `props`, `emits`             | `PerfumeCard.vue` receives a perfume and emits actions |

The course also introduces Vue through a CDN. This project uses Vite and `.vue` files to organize those same fundamentals. It keeps plain JavaScript, local JSON data and browser storage, without a router or a separate state management library.

### Professor's references

- [Vue Basic App](https://github.com/anmarjarjees/vue.js-basic-app)
- [Vue Introduction](https://github.com/anmarjarjees/vue.js-intro)
- [Advanced Web Programming](https://github.com/anmarjarjees/advanced-web-programming)

## Authorship and AI assistance

For the **original project**, AI was used to help populate all perfume records and fragrance datasets, design the architecture, and resolve specific development blockers. **Karl-Anthony Garozzo and Gwendal Lavolée developed the remaining original implementation.** This statement records the authors' account of their work.

The later English translation, documentation updates and code cleanup also received AI assistance. The full scope is recorded in [AI usage and authorship](docs/AI-USAGE.md) and summarized in the website footer.

The running site uses deterministic JavaScript rules for its suggestions. It does not call an AI service or require an API key.

## How the suggestions work

The quiz awards three internal points for each matched accord and four for each matched note. It displays the preferences actually found, rather than a compatibility percentage. Niche/designer selection is a strict filter.

Similar perfumes use shared notes and accords with a Jaccard score weighted **65% notes / 35% accords**. Season and occasion advice uses editorial rules based on documented facets. Office advice requires recorded sillage. These rules do not predict personal taste or infer measured longevity from concentration.

## Data and privacy

The catalogue contains **175 designer perfumes and 245 niche perfumes**. The latest recorded research snapshot, dated **10 December 2026**, contains 414 prices with EUR amounts, bottle volumes and sources; 405 community performance profiles; and 400 records with a documented year or perfumer.

Prices are dated observations. Cost per 100 ml is calculated as `amount / volumeMl * 100`; it is a comparison value, not a separate retail offer. Community longevity and sillage scores keep their original scales and sources. Missing values remain unknown and sort after known values in either direction.

Collections and personal observations stay in `localStorage` in the current browser and site origin. Clearing browser data removes them, so export a backup when needed. The comparison selection is temporary. Import validation leaves the current collection unchanged if a backup is invalid.

Names of brands, perfumes and standard fragrance concentrations retain their established spelling. Existing record IDs and image paths remain stable for saved collections and backups.

### Source documentation

- [Catalogue sources and method](CATALOG-SOURCES.md)
- [150 additions: catalogue of 366 perfumes](CATALOG-ADDITIONS-366.md)
- [54 additions: catalogue of 420 perfumes](CATALOG-ADDITIONS-420.md)
- [Taxonomy sources and initial research snapshot](TAXONOMY-SOURCES.md)
- [Latest data coverage and limitations](DATA-RESEARCH.md)
- [Image origins](public/images/ASSET-SOURCES.json)

Descriptions are short texts prepared for this project. Documented key notes are not an exhaustive formula or an invented top/heart/base pyramid. Editorial accords are not measured ingredient proportions. Image provenance does not grant redistribution rights; the source manifest records the available rights information.

## Editing the catalogue

Add an English record to `src/data/perfumes.json`, its image to `public/images/perfumes/`, and any missing notes to `src/data/notes.json`. Keep unique, stable IDs and source links. Keep `noteStructure: "undisclosed"` when the house does not disclose notes. The cards and filters read these files directly.

When a new note should contribute to an editorial accord, add its ID to `noteFacets` in `src/utils/catalogue.js`.

## Build and preview

```bash
npm run build
npm run preview
```

The build generates `dist/`. Dependencies in `node_modules/` and build output are ignored by Git. To check a change manually, exercise search and filters, a perfume detail dialog, favourites after reload, comparison, the quiz, the notes guide, and backup import/export at both desktop and mobile widths.
