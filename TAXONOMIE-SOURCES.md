# Taxonomie, prix et performances : sources et limites

Relevé du **9 décembre 2026**. Ces fichiers constituent un jeu de données pédagogique documenté, à enrichir. Ils ne constituent pas une copie exhaustive de Fragrantica ni un flux de prix en temps réel.

## Familles olfactives

`src/data/families.json` contient les **7 familles et 25 sous-familles** présentes dans la page officielle [Fragrantica — Groups](https://beta.fragrantica.com/groups/) accessible lors du relevé. Les sous-familles ont un `parentId`. Les libellés anglais de la source sont conservés dans `sourceLabel` ; les libellés français sont traduits pour le site.

Les sept familles observées sont Aromatic, Chypre, Citrus, Floral, Leather, Oriental et Woody. Dans MonSillage, **Oriental est affiché « Ambré / Amber »** : c'est une convention de vocabulaire du projet, et non le libellé exact de cette page.

La présence d'une famille dans ce dictionnaire ne signifie pas que chaque parfum du catalogue a été classé dans cette famille par Fragrantica. Les associations calculées à partir des notes du catalogue sont des **facettes éditoriales du projet**.

## Accords

`src/data/accords.json` contient **84 libellés**, avec deux niveaux de provenance :

- **25 accords `fragrantica-observed`** ont été directement observés dans les blocs « main accords » de fiches officielles accessibles ou indexées : [Layton](https://beta.fragrantica.com/perfume/Parfums-de-Marly/Layton-39314.html), [Naxos](https://www.fragrantica.com/perfume/-30529.html), [Delina](https://www.fragrantica.com/perfume/Parfums%20de%20Marly/Parfums-de-Marly-Delina-43871.html), [Acqua di Giò](https://www.fragrantica.com/perfumes/Giorgio-Armani/Acqua-di-Gio-410.html), [Tobacco Vanille](https://www.fragrantica.com/perfume/Tom-Ford/Private-Blend-Tobacco-Vanille-1825.html), [Arabians Tonka](https://beta.fragrantica.com/perfume/Montale/Arabians-Tonka-57384.html) et [Bleu de Chanel EDP](https://www.fragrantica.com/perfume/Chanel/Bleu-de-Chanel-Eau-de-Parfum-25967.html).
- **59 accords `community-inventory`** complètent le vocabulaire à partir de cet [inventaire communautaire manuel de 2024](https://www.reddit.com/r/fragrance/comments/1el70dw/a_list_of_all_main_accords_from_fragrantica/). Il cite des accords rares et reconnaît la possibilité d'oublis. Cette provenance secondaire reste explicitement distincte d'une validation officielle.

Les pages générales de recherche par accords ou ingrédients n'ont pas toutes pu être lues. Certaines requêtes ont échoué ou rencontré des restrictions ; **aucun contournement n'a été utilisé**. La liste de 84 accords n'est donc **pas présentée comme la liste universelle et complète de Fragrantica**, ni comme un export officiel à jour.

Les identifiants anglais normalisés, traductions françaises, regroupements `group` et couleurs servent à l'interface de MonSillage. Les couleurs et regroupements sont des choix du projet. Aucun poids, pourcentage ni classement de puissance des accords n'a été inventé. Déduire « tabac » ou « cannelle » de notes déclarées est une règle éditoriale ; cela ne reproduit pas les proportions des barres d'une fiche Fragrantica.

## Prix

`src/data/market-data.json` contient **23 offres en euros avec volume identifié**, associées à l'identifiant exact du parfum du catalogue. Chaque offre conserve son URL, sa date de relevé, son volume et sa méthode. Il s'agit du prix du flacon indiqué ; le prix pour 100 ml est un calcul d'affichage (`amount / volumeMl × 100`), pas une autre offre commerciale.

Les données publiques des pages ont été lues de deux façons :

- les variantes publiques du fabricant Nishane permettent d'associer explicitement le format 100 ml, son prix et la devise EUR ;
- les offres JSON-LD publiques de Mancera et Montale associent nom, format, référence et prix ; les autres fiches ont un prix et un volume lisibles dans leur contenu public ou dans leur version indexée par le moteur de recherche.

| Parfum                                          | Volume | Prix relevé | Source                                                                                                     |
| ----------------------------------------------- | -----: | ----------: | ---------------------------------------------------------------------------------------------------------- |
| Nishane Ani                                     | 100 ml |       325 € | [Nishane](https://nishane.com/product/ani/)                                                                |
| Nishane Hundred Silent Ways                     | 100 ml |       325 € | [Nishane](https://nishane.com/product/hundred-silent-ways/)                                                |
| Nishane Wulong Cha                              | 100 ml |       325 € | [Nishane](https://nishane.com/product/wulong-cha/)                                                         |
| Nishane Hacivat                                 | 100 ml |       345 € | [Nishane](https://nishane.com/product/hacivat/)                                                            |
| Mancera Cedrat Boise                            | 120 ml |       135 € | [Mancera](https://www.manceraparfums.com/fr/boise/16-16-cedrat-boise.html)                                 |
| Mancera Red Tobacco                             | 120 ml |       170 € | [Mancera](https://www.manceraparfums.com/en/oriental/67-102-red-tobacco.html)                              |
| Montale Arabians Tonka                          | 100 ml |       140 € | [Montale](https://www.montaleparfums.com/fr/oriental/282-484-arabians-tonka.html)                          |
| Montale Intense Café                            | 100 ml |       130 € | [Montale](https://www.montaleparfums.com/fr/gourmand/176-224-intense-cafe.html)                            |
| Montale Roses Musk                              | 100 ml |       130 € | [Montale](https://www.montaleparfums.com/en/floral/68-220-roses-musk-rose.html)                            |
| Montale Chocolate Greedy                        | 100 ml |       100 € | [Montale](https://www.montaleparfums.com/fr/gourmand/35-24-chocolate-greedy.html)                          |
| BDK Gris Charnel                                | 100 ml |       225 € | [Breuninger](https://www.breuninger.com/de/marken/bdk-parfums/gris-charnel/1001210003/p/)                  |
| BDK Pas Ce Soir                                 | 100 ml |       225 € | [BDK](https://bdkparfums.com/products/pas-ce-soir?variant=45174211969308)                                  |
| BDK Rouge Smoking                               | 100 ml |       225 € | [BDK](https://bdkparfums.com/products/rouge-smoking?variant=45617251615004)                                |
| Matière Première Vanilla Powder                 |  50 ml |       170 € | [Verso](https://www.verso.com/products/matiere-premiere-vanilla-powder-eau-de-parfum-1)                    |
| Matière Première Santal Austral                 | 100 ml |       250 € | [Printemps](https://www.printemps.com/fr/fr/matierepremiere-santal-austral-eau-de-parfum-6263424)          |
| Maison Francis Kurkdjian Grand Soir             |  70 ml |       205 € | [MFK](https://www.franciskurkdjian.com/eu-en/p/grand-soir-eau-de-parfum-10225021.html)                     |
| Maison Francis Kurkdjian Gentle Fluidity Gold   |  70 ml |       205 € | [MFK](https://www.franciskurkdjian.com/eu-en/p/gentle-fluidity-gold-edition---eau-de-parfum-10228021.html) |
| Maison Francis Kurkdjian Baccarat Rouge 540 EDP |  70 ml |       265 € | [MFK](https://www.franciskurkdjian.com/int-en/p/baccarat-rouge-540-eau-de-parfum-RA122321.html)            |
| Maison Francis Kurkdjian Oud Satin Mood EDP     |  70 ml |       255 € | [MFK](https://www.franciskurkdjian.com/eu-fr/p/oud-satin-mood-eau-de-parfum-RA122221.html)                 |
| Maison Francis Kurkdjian Aqua Universalis EDT   |  70 ml |       195 € | [MFK](https://www.franciskurkdjian.com/eu-de/p/aqua-universalis-eau-de-toilette-10303021.html)             |
| Parfums de Marly Layton                         |  75 ml |       225 € | [Fragrens](https://fragrens.de/products/parfums-de-marly-layton)                                           |
| Hermès Terre d'Hermès EDT                       | 100 ml |       128 € | [Hermès](https://www.hermes.com/fr/fr/product/terre-d-hermes-eau-de-toilette-V107188V0/)                   |
| Chanel Bleu de Chanel EDP                       | 100 ml |       148 € | [Chanel](https://www.chanel.com/fr/parfums/p/107360/bleu-de-chanel-eau-de-parfum-vaporisateur/)            |

Pour Layton, le contenu indexé associe 225 € à 3 000 €/l, soit 75 ml, format proposé par cette fiche. La lecture directe de ce commerçant étant restreinte, la source est une observation du contenu indexé. Pour Cedrat Boise, l'offre 120 ml était indiquée indisponible : `inStock: false` est conservé. Un prix observé ne garantit donc pas que le flacon soit commandable.

`checkedAt` désigne la date de lecture de la source, et non la date de modification de son contenu. Les résultats indexés peuvent être plus anciens. Promotions, disponibilité, taxes, pays de livraison et prix peuvent évoluer. Les formats, concentrations et références doivent être revérifiés avant un achat. Aucun prix « à partir de » sans format identifié n'a été utilisé.

## Tenue et sillage communautaires

Les tableaux publics de votes Fragrantica ont permis de relever **4 paires tenue/sillage**. Ce sont des appréciations communautaires subjectives, pas des mesures en laboratoire ni des garanties d'heures de tenue. Les avis marketing du fabricant et les résumés automatiques d'avis n'ont pas été convertis en scores.

La valeur est la **catégorie ayant reçu le plus de votes** (`method: modal-category`). Elle n'est ni une moyenne ni une note sur 10. Les compteurs abrégés tels que `7.7k` sont conservés tels qu'affichés, sans inventer un nombre exact de votes.

| Valeur | Tenue : 5 catégories de la source | Valeur | Sillage : 4 catégories de la source |
| -----: | --------------------------------- | -----: | ----------------------------------- |
|      1 | very weak — très faible           |      1 | intimate — intime                   |
|      2 | weak — faible                     |      2 | moderate — modéré                   |
|      3 | moderate — modérée                |      3 | strong — fort                       |
|      4 | long lasting — longue             |      4 | enormous — très fort                |
|      5 | eternal — très longue             |        |                                     |

| Parfum           | Tenue majoritaire | Sillage majoritaire | Source                                                                                   |
| ---------------- | ----------------- | ------------------- | ---------------------------------------------------------------------------------------- |
| Layton           | 4 / 5             | 3 / 4               | [Fragrantica](https://beta.fragrantica.com/perfume/Parfums-de-Marly/Layton-39314.html)   |
| Naxos            | 4 / 5             | 3 / 4               | [Fragrantica](https://www.fragrantica.com/perfume/-30529.html)                           |
| Acqua di Giò EDT | 3 / 5             | 2 / 4               | [Fragrantica](https://www.fragrantica.com/perfumes/Giorgio-Armani/Acqua-di-Gio-410.html) |
| Arabians Tonka   | 5 / 5             | 4 / 4               | [Fragrantica](https://beta.fragrantica.com/perfume/Montale/Arabians-Tonka-57384.html)    |

Le champ technique `projection` contient ici le **sillage** voté sur Fragrantica (`metric: sillage`). Sillage et projection ne sont pas des mesures physiques identiques ; l'interface doit le préciser. La peau, la quantité appliquée, les conditions et les perceptions individuelles influencent le résultat.

## Données absentes

Les informations non vérifiées restent `null`, ou le parfum n'a pas d'entrée dans `market-data.json`. L'absence de valeur n'équivaut pas à une mauvaise tenue, un faible sillage ou un prix nul. Le tri doit placer les valeurs manquantes après les valeurs connues. L'objectif d'une couverture complète n'est pas atteint : la couverture vérifiée est limitée aux comptes indiqués ci-dessus.
