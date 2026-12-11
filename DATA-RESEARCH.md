# Mon Sillage data and advice

Snapshot of **10 December 2026**, covering the **420 perfumes** in the catalogue:

- **414 prices** with EUR amounts, bottle volumes and source links.
- **405 community profiles** for longevity and sillage.
- **400 records** with a documented year or perfumer.

## What a recorded price means

Each observation explicitly associates a bottle price, size and exact reference. Samples, sets, refills, other concentrations and foreign currencies are not substituted for EUR bottle offers. Some observed products were unavailable; this is displayed where known.

The date records when the source was read. Indexed content may be weeks or months older. Explicit promotional prices are retained without applying extra codes. Older observations keep their original dates. No currency conversion is applied.

Cost per 100 ml is `amount / volumeMl * 100`. It compares the observed formats without promising a 100 ml bottle at that price. Source links are accessible in each perfume's price/performance section.

## Longevity, sillage and projection

New profiles use the aggregated Ratings section of Parfumo pages: longevity and sillage scores out of 10, with vote counts for each criterion. Individual comments are not treated as community averages. Ambiguous names, concentrations and versions are excluded. Historical Fragrantica observations retain their own method and provenance where used.

The interface shows original scales, counts and sources. It does not convert averages into hours, meters or laboratory results. Sillage describes a perceived scent trail or diffusion, rather than a measured distance around the skin.

Qualitative filters use internal indices: longevity = `ceil(score / 2)`, bounded from 1 to 5; diffusion = `ceil(score / 2.5)`, bounded from 1 to 4. These are not Parfumo category votes. The comparator uses original scores when both observations share a scale and method, and does not arbitrarily rank a personal observation against a community average.

## Seasons, occasions and similar perfumes

Season and occasion suggestions are editorial rules based on documented accords. Fresh facets favor warm days; warm facets favor cold days; floral facets contribute to transitional seasons and some occasions. Office advice requires recorded sillage and a diffusion index no higher than 2/4. These are not seasonal votes from external sites. Rules are in `src/utils/discovery.js`.

Similar perfumes use Jaccard overlap weighted 65% notes and 35% accords. Suggestions explain shared features without claiming an identical smell or displaying a compatibility percentage.

## Coverage by house

| House                   | Catalogue | Prices | Longevity and sillage | Year or perfumer |
| ----------------------- | --------: | -----: | --------------------: | ---------------: |
| Amouage                 |        13 |     13 |                    13 |               13 |
| Azzaro                  |        11 |     10 |                    11 |               11 |
| BDK Parfums             |        11 |     11 |                     9 |                9 |
| Byredo                  |        14 |     14 |                    14 |               14 |
| Chanel                  |        12 |     12 |                    12 |               12 |
| Creed                   |        12 |     12 |                    12 |               12 |
| Dior                    |        12 |     12 |                     9 |                9 |
| Dolce & Gabbana         |        11 |     11 |                    10 |               10 |
| Ex Nihilo               |        12 |     12 |                    12 |               12 |
| Frédéric Malle          |        34 |     33 |                    33 |               34 |
| Giorgio Armani          |        12 |     12 |                     9 |                9 |
| Givenchy                |        12 |     11 |                    11 |               11 |
| Goldfield & Banks       |        20 |     20 |                    20 |               20 |
| Gucci                   |        11 |     10 |                    11 |               11 |
| Hermès                  |        11 |     11 |                    11 |               11 |
| Initio                  |        14 |     14 |                    14 |               14 |
| Jean Paul Gaultier      |        12 |     12 |                    12 |               12 |
| Kilian Paris            |        12 |     12 |                    12 |               12 |
| House Francis Kurkdjian |        13 |     13 |                    13 |               13 |
| Mancera                 |        12 |     12 |                    12 |               12 |
| Matière Première        |        10 |     10 |                    10 |               10 |
| Montale                 |        12 |     12 |                    12 |                9 |
| Nishane                 |        13 |     13 |                    13 |               13 |
| Parfums de Marly        |        17 |     17 |                    17 |               17 |
| Prada                   |        12 |     12 |                    11 |               11 |
| Rabanne                 |        12 |     12 |                    12 |               12 |
| Stéphane Humbert Lucas  |        11 |     11 |                    11 |               11 |
| Tom Ford                |        11 |     11 |                     9 |                9 |
| Valentino               |        12 |     10 |                    12 |                9 |
| Versace                 |        12 |     12 |                    12 |               12 |
| Xerjoff                 |        15 |     15 |                    15 |               15 |
| Yves Saint Laurent      |        12 |     12 |                    11 |               11 |

## Prices still unknown

These references lack a sufficiently clear EUR price and size in the consulted sources. Another concentration, product or refill does not replace a missing reference.

- Azzaro — Chrome Extreme (Eau de parfum).
- Valentino — Uomo (Eau de toilette).
- Valentino — Uomo Intense (Eau de parfum).
- Givenchy — L'Interdit Intense (Eau de parfum intense).
- Gucci — Bloom Profumo di Fiori (Eau de parfum).
- Frédéric Malle — Cologne Indélébile (Eau de parfum).

## Performance still unknown

No unambiguous aggregate for the exact reference was retained for these records. Concentration is not used to invent longevity or sillage.

- Givenchy — L'Interdit (Eau de parfum).
- Dior — Dior Homme Intense (Eau de parfum).
- Dolce & Gabbana — The One for Men (Eau de parfum).
- Tom Ford — Fucking Fabulous (Eau de parfum).
- Giorgio Armani — Armani Code (Eau de parfum).
- Giorgio Armani — Acqua di Giò Profondo (Eau de parfum).
- Prada — Infusion d'Iris (Eau de parfum).
- BDK Parfums — Tabac Rose (Eau de parfum).
- Dior — Dior Homme (Eau de toilette).
- Dior — Miss Dior Blooming Bouquet (Eau de toilette).
- Yves Saint Laurent — Y Le Parfum (Parfum).
- Giorgio Armani — Sì Intense (Eau de parfum).
- Tom Ford — Ombré Leather (Eau de parfum).
- BDK Parfums — Sel d’Argent (Eau de parfum).
- Frédéric Malle — Promise (Eau de parfum).

## Personal observations

Journal observations stay labeled as personal. They can supplement or replace displayed prices and performance for sorting in the current browser; they do not change public dataset files. JSON backups contain only personal lists and observations for known catalogue entries.

Values and detailed source links are in `src/data/market-data.json`. Creation information is in `src/data/fragrance-info.json`. This enrichment retained the perfume list and 200-note vocabulary.
