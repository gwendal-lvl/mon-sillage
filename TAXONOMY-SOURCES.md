# Taxonomy, prices and performance: sources and limitations

**Initial research snapshot: 9 December 2026.** Its price and performance counts are historical. See [Data research](DATA-RESEARCH.md) for the expanded snapshot of 10 December 2026. This educational dataset is neither a complete copy of Fragrantica nor a live price feed.

## Fragrance families

`src/data/families.json` contains the **7 families and 25 subfamilies** found on the accessible official [Fragrantica Groups page](https://beta.fragrantica.com/groups/). Subfamilies have a `parentId`. Original source labels remain in `sourceLabel`.

The seven observed families were Aromatic, Chypre, Citrus, Floral, Leather, Oriental and Woody. Mon Sillage displays Oriental as Amber, an editorial vocabulary choice rather than that page's exact label. A family in the dictionary does not mean Fragrantica assigned every catalogue perfume to that family. Facets inferred from documented notes are project editorial rules.

## Accords

`src/data/accords.json` contains **84 labels** with two provenance levels:

- **25 `fragrantica-observed` accords** were observed in accessible or indexed main-accord blocks: [Layton](https://beta.fragrantica.com/perfume/Parfums-de-Marly/Layton-39314.html), [Naxos](https://www.fragrantica.com/perfume/-30529.html), [Delina](https://www.fragrantica.com/perfume/Parfums%20de%20Marly/Parfums-de-Marly-Delina-43871.html), [Acqua di Giò](https://www.fragrantica.com/perfumes/Giorgio-Armani/Acqua-di-Gio-410.html), [Tobacco Vanille](https://www.fragrantica.com/perfume/Tom-Ford/Private-Blend-Tobacco-Vanille-1825.html), [Arabians Tonka](https://beta.fragrantica.com/perfume/Montale/Arabians-Tonka-57384.html), and [Bleu de Chanel EDP](https://www.fragrantica.com/perfume/Chanel/Bleu-de-Chanel-Eau-de-Parfum-25967.html).
- **59 `community-inventory` accords** extend the vocabulary using a [manual community inventory from 2024](https://www.reddit.com/r/fragrance/comments/1el70dw/a_list_of_all_main_accords_from_fragrantica/), whose author acknowledges possible omissions. This remains a secondary source.

Some general accord and ingredient search pages were inaccessible or restricted; no restriction was bypassed. The list is not a universal, exhaustive or current official Fragrantica export. English labels, IDs, groups and colors serve this project's interface. Colors and note associations are editorial. No dominance weights, percentages or intensity rankings are invented.

## Initial price observations

The initial snapshot contained **23 EUR offers with identified volumes**. Records keep source URL, observation date, volume and method. Cost per 100 ml is calculated as `amount / volumeMl * 100`, rather than treated as another retail offer.

Nishane's public variants associate the 100 ml format, price and EUR currency. Mancera and Montale public JSON-LD offers associate names, sizes, references and prices. Other offers were read from public pages or indexed content.

| Perfume                                         | Volume | Recorded price | Source                                                                                                     |
| ----------------------------------------------- | -----: | -------------: | ---------------------------------------------------------------------------------------------------------- |
| Nishane Ani                                     | 100 ml |          325 € | [Nishane](https://nishane.com/product/ani/)                                                                |
| Nishane Hundred Silent Ways                     | 100 ml |          325 € | [Nishane](https://nishane.com/product/hundred-silent-ways/)                                                |
| Nishane Wulong Cha                              | 100 ml |          325 € | [Nishane](https://nishane.com/product/wulong-cha/)                                                         |
| Nishane Hacivat                                 | 100 ml |          345 € | [Nishane](https://nishane.com/product/hacivat/)                                                            |
| Mancera Cedrat Boise                            | 120 ml |          135 € | [Mancera](https://www.manceraparfums.com/fr/boise/16-16-cedrat-boise.html)                                 |
| Mancera Red Tobacco                             | 120 ml |          170 € | [Mancera](https://www.manceraparfums.com/en/oriental/67-102-red-tobacco.html)                              |
| Montale Arabians Tonka                          | 100 ml |          140 € | [Montale](https://www.montaleparfums.com/fr/oriental/282-484-arabians-tonka.html)                          |
| Montale Intense Café                            | 100 ml |          130 € | [Montale](https://www.montaleparfums.com/fr/gourmand/176-224-intense-cafe.html)                            |
| Montale Roses Musk                              | 100 ml |          130 € | [Montale](https://www.montaleparfums.com/en/floral/68-220-roses-musk-rose.html)                            |
| Montale Chocolate Greedy                        | 100 ml |          100 € | [Montale](https://www.montaleparfums.com/fr/gourmand/35-24-chocolate-greedy.html)                          |
| BDK Gris Charnel                                | 100 ml |          225 € | [Breuninger](https://www.breuninger.com/de/marken/bdk-parfums/gris-charnel/1001210003/p/)                  |
| BDK Pas Ce Soir                                 | 100 ml |          225 € | [BDK](https://bdkparfums.com/products/pas-ce-soir?variant=45174211969308)                                  |
| BDK Rouge Smoking                               | 100 ml |          225 € | [BDK](https://bdkparfums.com/products/rouge-smoking?variant=45617251615004)                                |
| Matière Première Vanilla Powder                 |  50 ml |          170 € | [Verso](https://www.verso.com/products/matiere-premiere-vanilla-powder-eau-de-parfum-1)                    |
| Matière Première Santal Austral                 | 100 ml |          250 € | [Printemps](https://www.printemps.com/fr/fr/matierepremiere-santal-austral-eau-de-parfum-6263424)          |
| Maison Francis Kurkdjian Grand Soir             |  70 ml |          205 € | [MFK](https://www.franciskurkdjian.com/eu-en/p/grand-soir-eau-de-parfum-10225021.html)                     |
| Maison Francis Kurkdjian Gentle Fluidity Gold   |  70 ml |          205 € | [MFK](https://www.franciskurkdjian.com/eu-en/p/gentle-fluidity-gold-edition---eau-de-parfum-10228021.html) |
| Maison Francis Kurkdjian Baccarat Rouge 540 EDP |  70 ml |          265 € | [MFK](https://www.franciskurkdjian.com/int-en/p/baccarat-rouge-540-eau-de-parfum-RA122321.html)            |
| Maison Francis Kurkdjian Oud Satin Mood EDP     |  70 ml |          255 € | [MFK](https://www.franciskurkdjian.com/eu-fr/p/oud-satin-mood-eau-de-parfum-RA122221.html)                 |
| Maison Francis Kurkdjian Aqua Universalis EDT   |  70 ml |          195 € | [MFK](https://www.franciskurkdjian.com/eu-de/p/aqua-universalis-eau-de-toilette-10303021.html)             |
| Parfums de Marly Layton                         |  75 ml |          225 € | [Fragrens](https://fragrens.de/products/parfums-de-marly-layton)                                           |
| Hermès Terre d'Hermès EDT                       | 100 ml |          128 € | [Hermès](https://www.hermes.com/fr/fr/product/terre-d-hermes-eau-de-toilette-V107188V0/)                   |
| Chanel Bleu de Chanel EDP                       | 100 ml |          148 € | [Chanel](https://www.chanel.com/fr/parfums/p/107360/bleu-de-chanel-eau-de-parfum-vaporisateur/)            |

For Layton, indexed content associated EUR 225 with EUR 3,000/l, implying the listed 75 ml format. Direct retailer access was restricted. Cedrat Boise's 120 ml offer was unavailable and keeps `inStock: false`.

`checkedAt` records when a source was read, rather than when it was updated. Indexed content may be older. Promotions, stock, taxes, delivery markets and prices can change. No unspecified-volume starting prices were used.

## Initial community performance observations

Four Fragrantica longevity/sillage pairs were recorded from public vote tables. These are subjective community assessments, not laboratory measurements or guaranteed hours. Marketing claims and automated review summaries were not converted into scores.

The stored value uses the category with the most votes (`method: modal-category`), rather than an average or rating out of 10. Abbreviated counts such as `7.7k` are preserved without inventing exact totals.

| Value | Longevity category | Value | Sillage category |
| ----: | ------------------ | ----: | ---------------- |
|     1 | Very weak          |     1 | Intimate         |
|     2 | Weak               |     2 | Moderate         |
|     3 | Moderate           |     3 | Strong           |
|     4 | Long lasting       |     4 | Enormous         |
|     5 | Eternal            |       |                  |

| Perfume          | Modal longevity | Modal sillage | Source                                                                                   |
| ---------------- | --------------- | ------------- | ---------------------------------------------------------------------------------------- |
| Layton           | 4 / 5           | 3 / 4         | [Fragrantica](https://beta.fragrantica.com/perfume/Parfums-de-Marly/Layton-39314.html)   |
| Naxos            | 4 / 5           | 3 / 4         | [Fragrantica](https://www.fragrantica.com/perfume/-30529.html)                           |
| Acqua di Giò EDT | 3 / 5           | 2 / 4         | [Fragrantica](https://www.fragrantica.com/perfumes/Giorgio-Armani/Acqua-di-Gio-410.html) |
| Arabians Tonka   | 5 / 5           | 4 / 4         | [Fragrantica](https://beta.fragrantica.com/perfume/Montale/Arabians-Tonka-57384.html)    |

The technical `projection` field stores voted sillage (`metric: sillage`). Sillage is not a precise physical measurement of projection distance. Skin, application quantity, conditions and individual perception affect the result.

## Missing data

Unverified values remain `null` or absent from `market-data.json`. Missing data does not mean poor longevity, weak sillage or a zero price. Sorts keep missing values after known ones in both directions.
