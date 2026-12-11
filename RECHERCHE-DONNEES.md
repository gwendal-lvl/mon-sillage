# Données et conseils de Mon Sillage

Bilan du **10 décembre 2026**, sur les **420 parfums** du catalogue.

- **414 prix** avec montant en EUR, contenance et lien source.
- **405 profils communautaires** de tenue et de sillage.
- **400 fiches** avec une année ou un parfumeur documentés.

## Prix : ce que représente un relevé

Les fabricants et les vendeurs publient des prix par format. Chaque relevé associe explicitement un prix à un volume de flacon et à la référence concernée. Les échantillons, coffrets, recharges, autres concentrations et devises étrangères ne sont pas utilisés comme prix d’un flacon EUR. Certains relevés concernent un produit indisponible ; cette information est affichée lorsqu’elle est connue.

La date indique la lecture de la source, pas une garantie de prix en temps réel. Certains contenus indexés par le moteur peuvent avoir été capturés plusieurs semaines ou mois auparavant. Les prix promotionnels affichés sont conservés lorsqu’ils sont explicites, sans appliquer de code supplémentaire. Les anciens relevés encore utilisés gardent leur date d’origine. Aucun taux de change n’est appliqué.

Le coût pour 100 ml correspond à montant / volume × 100. Il sert à comparer les formats réellement relevés, sans garantir qu’un flacon de 100 ml soit commercialisé à ce prix. Les sources restent accessibles dans chaque fiche, via les liens du bloc prix/performances.

## Tenue, sillage et projection

Les nouveaux profils proviennent de la section agrégée Ratings des fiches Parfumo : score de tenue, score de sillage, échelle sur 10 et nombre de votes pour chaque critère. Les notes individuelles apparaissant dans les commentaires ne sont pas reprises comme moyenne de la communauté. Les références dont le nom, la concentration ou la version restent ambigus sont exclues. Les valeurs historiques Fragrantica, si elles restent utilisées, conservent leur méthode et leur provenance.

Le site affiche le score sur son échelle d’origine, les effectifs et la source. Il ne transforme pas une moyenne en durée en heures, en mètres de projection ou en résultat de laboratoire. Le sillage décrit la diffusion/trace ressentie ; il n’est pas une mesure de distance autour de la peau.

Pour conserver les filtres qualitatifs existants, un indice de classement interne est calculé : tenue = plafond(score / 2), borné de 1 à 5 ; diffusion = plafond(score / 2,5), borné de 1 à 4. Ce classement n’est pas un vote de catégorie publié par Parfumo. Le comparateur utilise les scores d’origine quand les deux données partagent la même échelle et la même méthode. Il ne départage pas arbitrairement une observation personnelle et une moyenne communautaire.

## Saisons, occasions et parfums similaires

Les saisons et occasions sont des **suggestions éditoriales calculées à partir des accords documentés**. Les facettes fraîches favorisent les jours chauds, les facettes chaleureuses les jours froids ; les facettes florales interviennent pour les intersaisons et certaines occasions. Le bureau exige un sillage renseigné et un indice de diffusion au plus égal à 2/4. Ce ne sont pas des votes saisonniers collectés sur un site externe. Les règles sont visibles dans `src/utils/discovery.js`.

Les suggestions de parfums proches comparent la proportion de notes et accords communs, par indice de Jaccard : 65 % notes et 35 % accords. Elles expliquent leurs points communs sans affirmer une odeur identique, ni publier un pourcentage de compatibilité.

## Couverture par maison

| Maison                   | Catalogue | Prix | Tenue et sillage | Année ou parfumeur |
| ------------------------ | --------: | ---: | ---------------: | -----------------: |
| Amouage                  |        13 |   13 |               13 |                 13 |
| Azzaro                   |        11 |   10 |               11 |                 11 |
| BDK Parfums              |        11 |   11 |                9 |                  9 |
| Byredo                   |        14 |   14 |               14 |                 14 |
| Chanel                   |        12 |   12 |               12 |                 12 |
| Creed                    |        12 |   12 |               12 |                 12 |
| Dior                     |        12 |   12 |                9 |                  9 |
| Dolce & Gabbana          |        11 |   11 |               10 |                 10 |
| Ex Nihilo                |        12 |   12 |               12 |                 12 |
| Frédéric Malle           |        34 |   33 |               33 |                 34 |
| Giorgio Armani           |        12 |   12 |                9 |                  9 |
| Givenchy                 |        12 |   11 |               11 |                 11 |
| Goldfield & Banks        |        20 |   20 |               20 |                 20 |
| Gucci                    |        11 |   10 |               11 |                 11 |
| Hermès                   |        11 |   11 |               11 |                 11 |
| Initio                   |        14 |   14 |               14 |                 14 |
| Jean Paul Gaultier       |        12 |   12 |               12 |                 12 |
| Kilian Paris             |        12 |   12 |               12 |                 12 |
| Maison Francis Kurkdjian |        13 |   13 |               13 |                 13 |
| Mancera                  |        12 |   12 |               12 |                 12 |
| Matière Première         |        10 |   10 |               10 |                 10 |
| Montale                  |        12 |   12 |               12 |                  9 |
| Nishane                  |        13 |   13 |               13 |                 13 |
| Parfums de Marly         |        17 |   17 |               17 |                 17 |
| Prada                    |        12 |   12 |               11 |                 11 |
| Rabanne                  |        12 |   12 |               12 |                 12 |
| Stéphane Humbert Lucas   |        11 |   11 |               11 |                 11 |
| Tom Ford                 |        11 |   11 |                9 |                  9 |
| Valentino                |        12 |   10 |               12 |                  9 |
| Versace                  |        12 |   12 |               12 |                 12 |
| Xerjoff                  |        15 |   15 |               15 |                 15 |
| Yves Saint Laurent       |        12 |   12 |               11 |                 11 |

## Prix restant non renseignés

Les références ci-dessous ne disposent pas d’un prix EUR/format suffisamment clair dans les sources consultées. Une autre concentration, un autre produit ou une recharge ne remplace pas une référence manquante.

- Azzaro — Chrome Extreme (Eau de parfum).
- Valentino — Uomo (Eau de toilette).
- Valentino — Uomo Intense (Eau de parfum).
- Givenchy — L'Interdit Intense (Eau de parfum intense).
- Gucci — Bloom Profumo di Fiori (Eau de parfum).
- Frédéric Malle — Cologne Indélébile (Eau de parfum).

## Performances restant non renseignées

Aucun agrégat de la bonne référence n’a été retenu de manière non ambiguë pour les fiches suivantes. Leur concentration ne sert pas à inventer une tenue ou un sillage.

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

## Données personnelles

Les observations du journal restent identifiées comme personnelles. Elles peuvent compléter ou remplacer le prix et les performances affichés pour les tris de ce navigateur ; elles ne modifient pas les fichiers publics. Les exports JSON ne contiennent que les listes et observations personnelles du catalogue connu.

Les données chiffrées et leurs liens détaillés sont dans `src/data/market-data.json`. Les informations de création sont dans `src/data/fragrance-info.json`. La liste des parfums et les 200 notes restent inchangées dans cet enrichissement.
