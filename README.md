# Mon Sillage

Carnet de parfums disponible en français et en anglais, réalisé avec Vue 3, JavaScript et Vite. Le projet est local : aucun compte, paiement ou serveur de base de données n'est nécessaire.

Projet étudiant pour le cours **Advanced Programming / Advanced Web Programming**. Le catalogue contient **420 parfums**, **32 maisons** et **200 notes**. Les sources et la méthode de recherche sont incluses dans ce dépôt.

![Aperçu du catalogue Mon Sillage](docs/apercu.png)

## Installer depuis GitHub

Prérequis : Git, Node.js **22.12 ou plus récent** et npm.

```bash
git clone https://github.com/gwendal-lvl/mon-sillage.git
cd mon-sillage
npm ci
npm run dev
```

Dans PowerShell, utiliser `npm.cmd ci` et `npm.cmd run dev` si l'exécution de `npm.ps1` est bloquée. Ouvrir ensuite l'adresse locale affichée dans le terminal. Pour récupérer le projet sur un autre compte GitHub, utiliser **Fork**, puis cloner son propre dépôt.

Le dépôt inclut le code, les images, les données et `package-lock.json`. Les dossiers `node_modules/` et `dist/` sont générés par npm et ne sont pas versionnés. Les favoris et les observations personnelles restent dans le navigateur de chaque utilisateur.

## Aperçu du comparateur

![Conseils d'usage et comparaison de deux parfums](docs/comparateur.png)

## Lancer dans VS Code

Ouvrir le dossier `mon-sillage`, puis le terminal intégré : **Terminal > Nouveau terminal**.

Les dépendances sont déjà installées sur cet ordinateur. Les commandes `npm.cmd` fonctionnent dans le terminal PowerShell de VS Code sans modifier sa politique de scripts. Sur macOS ou Linux, utiliser `npm` à la place de `npm.cmd`. Pour démarrer :

```bash
npm.cmd run dev
```

Ouvrir l'adresse **Local** affichée dans le terminal. Garder le terminal ouvert pendant la visite. Arrêter le serveur avec **Ctrl + C**.

Sur un autre ordinateur, installer d'abord les dépendances :

```bash
npm.cmd install
npm.cmd run dev
```

Le fichier `index.html` ne se lance pas par double-clic : Vite transforme les composants `.vue` pour le navigateur.

## Langue du site

Le sélecteur **FR / EN**, dans l'en-tête, traduit les pages, les filtres, les fiches, les descriptions, les notes et le questionnaire. Le choix est mémorisé dans ce navigateur. Changer de langue ne modifie pas les favoris, les parfums possédés ou les filtres.

Les noms commerciaux des marques et des parfums restent identiques.

## Ce qui fonctionne

- **Explorer** : 420 parfums de 32 maisons, dont 245 parfums de niche ; recherche par nom ou marque, filtres par univers, accords, maison et notes, tri alphabétique.
- **Fiche détaillée** : concentration, description, notes, parfumeur et année lorsqu'ils sont documentés, avec les sources. Cinq parfums proches sont expliqués par leurs notes ou accords communs.
- **Ma collection** : favoris, à tester et parfums possédés. Un parfum peut appartenir à plusieurs listes.
- **Comparer** : deux parfums côte à côte, conseil selon la saison ou l'occasion choisie, différences olfactives, coût pour 100 ml et comparaison des performances lorsque les sources sont comparables.
- **Les notes** : guide consultable et recherche ; chaque note ouvre les parfums correspondants.
- **Trouve ton parfum** : plusieurs accords et notes, et 3, 6 ou 12 suggestions expliquées, basées sur des règles simples.
- **Responsive** : présentation adaptée au téléphone et à l'ordinateur.

La collection est enregistrée avec `localStorage`, uniquement dans ce navigateur et pour cette adresse du site. Effacer les données du navigateur efface la sélection. Le comparateur est temporaire.

Le catalogue contient 420 fiches : 175 parfums designer et 245 parfums de niche, appartenant à 32 maisons. Les 366 fiches précédentes et leurs identifiants sont conservés. Les deux nouvelles maisons sont Goldfield & Banks (20 références, dont Ingenious Ginger) et Frédéric Malle (34 références, dont Portrait of a Lady et Musc Ravageur). Le guide compte 200 notes bilingues.

Les 54 nouveaux parfums et leurs sources sont documentés dans [CATALOGUE-AJOUTS-420.md](CATALOGUE-AJOUTS-420.md). Le lot précédent de 150 ajouts reste documenté dans [CATALOGUE-AJOUTS-366.md](CATALOGUE-AJOUTS-366.md).

## Recherche avancée et données sourcées

- 84 accords consultables, avec recherche, sélection multiple « tous / au moins un » et facettes calculées à partir des notes documentées.
- Un guide des 7 grandes familles et 25 sous-familles recensées sur la page officielle accessible de Fragrantica.
- Filtres par concentration, marque, famille, notes à inclure ou exclure, collection, prix pour 100 ml, tenue et diffusion.
- Tris par nom ou maison dans les deux sens, prix du flacon, prix pour 100 ml, tenue et projection/sillage.
- Prix datés avec volume et source, profils communautaires de tenue/sillage avec leurs scores d'origine et effectifs lorsqu'ils sont disponibles. Le bilan exact figure dans `RECHERCHE-DONNEES.md`. Les données absentes restent « Non renseigné » et à la fin des tris, même décroissants.
- Observations personnelles facultatives dans les fiches : prix payé ou repéré, volume, tenue et projection ressenties. Elles sont enregistrées dans ce navigateur, identifiées comme personnelles et peuvent compléter ou remplacer les relevés externes pour les tris.

Le prix pour 100 ml est un calcul de comparaison, pas une offre commerciale pour ce format. Les prix ne constituent pas un flux en temps réel. Les niveaux de tenue et de diffusion sont des catégories qualitatives, pas des heures mesurées. Le sillage communautaire ne mesure pas précisément la projection autour de la peau.

Le dictionnaire d'accords associe des libellés vérifiés sur des fiches Fragrantica et un inventaire communautaire plus large. Il ne garantit pas une liste officielle exhaustive de tous les accords existants. Les couleurs et associations aux notes sont éditoriales ; aucun pourcentage ou poids de dominance n'est inventé.

Voir `TAXONOMIE-SOURCES.md` pour les méthodes, les sources et les limites, `src/data/market-data.json` pour les relevés, et `src/utils/catalogue.js` pour les règles de filtre et de tri.

## Conseils d'usage, découverte et collection

Les filtres et le questionnaire proposent quatre saisons et quatre occasions. Le comparateur permet de choisir l'usage pour lequel on cherche à départager les deux parfums. Les conseils sont **éditoriaux** : ils comparent les facettes fraîches, florales et chaleureuses documentées, selon des règles lisibles dans `src/utils/discovery.js`. Ils ne prétendent pas reproduire des votes saisonniers ou mesurer la tenue. Le bureau exige un sillage renseigné ; un niveau inconnu ne devient jamais une promesse de discrétion.

Les parfums similaires sont classés par la proportion de notes et d'accords en commun (indice de Jaccard, pondération 65 % notes et 35 % accords). Les correspondances sont affichées, sans pourcentage de ressemblance olfactive. La référence consultée est exclue des résultats.

Quatre sélections thématiques ouvrent des filtres du catalogue : gingembre, vanilles gourmandes, fraîcheur marine et niche. Le catalogue affiche 24 parfums au départ, avec un bouton pour en voir davantage, des lots de 48 et une option pour tout afficher. Une modification de filtre remet l'affichage au premier lot.

Le journal de tests conserve le dernier essai de chaque parfum : note de 0 à 10, date et commentaire (500 caractères), en plus du prix et des performances ressenties. Il est accessible depuis **Ma collection > Journal de tests**.

Dans **Ma collection > Sauvegarder ou restaurer ma collection**, un export JSON versionné permet de retrouver ses listes et observations sur un autre navigateur. Un import invalide ne modifie rien ; un fichier valide affiche un aperçu avant remplacement des données actuelles. Les références inconnues sont ignorées et comptées. Aucun compte ou transfert de ces données vers un serveur n'est nécessaire.

## Questionnaire enrichi

Le questionnaire présente 20 accords et 20 notes essentiels, dont lavande, menthe, bergamote et citron. Il permet plusieurs choix à la fois, des recherches bilingues, l'affichage de tous les accords et de toutes les notes, et la suppression des préférences individuellement.

Les résultats montrent le nombre exact de choix retrouvés ainsi que les accords et notes correspondants. Il s'agit d'un classement de correspondances documentées, sans pourcentage de compatibilité ni promesse de ressemblance. Une correspondance partielle reste explicitement visible. Le choix Niche / Designer est un filtre strict.

Les 20 choix initiaux sont configurés dans `src/data/quiz-options.json`. La logique de classement est dans `src/utils/recommendations.js`. Le calcul compte trois points par accord retrouvé et quatre points par note retrouvée ; le score reste interne et les préférences réellement retrouvées sont affichées.

Si la maison ne divulgue pas les notes, la fiche l'indique (`noteStructure: "undisclosed"`) sans reconstituer de pyramide. Les nouvelles descriptions et notes sont disponibles en français et en anglais.

## Comprendre le code du cours

Le projet utilise l'**Options API**, comme les exemples du professeur : pas de TypeScript, de Pinia ni de framework de serveur.

| Notion                                   | Où la retrouver                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `createApp` et montage                   | `src/main.js` relie Vue à `#app` dans `index.html`                      |
| `data()`                                 | `src/App.vue` contient les filtres, les listes et la page sélectionnée  |
| Interpolation `{{ }}`                    | Nom, marque et nombre de résultats dans les templates                   |
| `v-bind` / `:`                           | Images, classes et propriétés transmises aux composants                 |
| `v-if` / `v-else-if`                     | Choix de la page, fiche ouverte et états sans résultat                  |
| `v-for`                                  | Cartes du catalogue, filtres et notes                                   |
| Événements `@click`, `@input`, `@change` | Boutons, recherche et sélections                                        |
| `v-model`                                | Questionnaire et recherche du guide                                     |
| Classes conditionnelles                  | Favoris actifs, filtres sélectionnés et navigation                      |
| `computed`                               | Catalogue filtré, maisons distinctes et suggestions                     |
| `methods`                                | Ajouter un favori, ouvrir une fiche et comparer                         |
| Composants, `props`, `emits`             | `PerfumeCard.vue` reçoit un parfum et prévient le parent lors des clics |

Le cours parle aussi de Vue par CDN. Ici, Vite permet de ranger chaque composant dans un fichier `.vue` ; les notions Vue utilisées restent les mêmes. La navigation de cette première version utilise une variable de page, sans Vue Router.

Les notions des leçons 1 à 9 du parcours [Intro to Vue 3 — Options API](https://www.vuemastery.com/courses/intro-to-vue-3/intro-to-vue3/) se retrouvent dans ce tableau : création et montage de l'application, liaisons d'attributs, conditions, listes, événements, classes et styles, propriétés calculées, composants et `props`.

## Où modifier quoi ?

```text
mon-sillage/
├── index.html                  Page HTML d'entrée
├── package.json                Dépendances et commandes
├── vite.config.js              Configuration de Vite
├── CATALOGUE-SOURCES.md         Sources et méthode des fiches
├── public/
│   ├── favicon.svg
│   └── images/                 Photos locales des flacons et des notes
│       └── ASSET-SOURCES.json   Origines des images
└── src/
    ├── main.js                 Démarrage de Vue
    ├── App.vue                 Données partagées et logique principale
    ├── assets/styles/
    │   ├── variables.css       Couleurs et polices
    │   └── main.css            Mise en page et adaptation mobile
    ├── components/             Éléments réutilisables
    │   ├── layout/             En-tête et pied de page
    │   ├── perfume/            Carte, filtres et fiche détaillée
    │   ├── notes/              Carte d'une note
    │   └── quiz/               Question du questionnaire
    ├── views/                  Les cinq espaces du site
    ├── data/
    │   ├── perfumes.json       Les fiches des parfums
    │   └── notes.json          Les notes olfactives
    └── utils/
        ├── recommendations.js Calcul simple des suggestions
        └── storage.js         Sauvegarde dans le navigateur
```

Pour ajouter un parfum, ajouter une fiche à `perfumes.json`, sa photo dans `public/images/perfumes/` et les notes manquantes dans `notes.json`. Les cartes et les listes se mettent à jour automatiquement.

## Données et images

Les fiches présentent des notes documentées, parfois partielles. Lorsqu'une source donne uniquement des notes clés, la fiche l'indique et ne leur attribue pas artificiellement une place dans une pyramide. Les accords sont des catégories éditoriales pour faciliter les filtres.

Les descriptions sont rédigées pour le projet. Aucun prix, score client ou durée de tenue n'est inventé. Les recommandations expliquent des correspondances de notes ; elles ne garantissent pas un goût personnel ou une ressemblance entre deux parfums.

Les origines des images sont conservées dans `public/images/ASSET-SOURCES.json`. Leur téléchargement ne transfère aucun droit sur les photos de marques ; vérifier les autorisations avant une éventuelle publication publique.

## Vérifications

```bash
npm.cmd run build
```

Cette commande crée le dossier `dist/`, ignoré par Git. Pour consulter ce résultat localement :

```bash
npm.cmd run preview
```

Les parcours recherche, filtres, favoris, persistance après rechargement, collection, comparateur, questionnaire, guide et fermeture clavier de la fiche ont été vérifiés dans Chrome sans interface, ainsi que l'absence de débordement horizontal de 360 à 1440 pixels. Aucun accès à un compte personnel n'est nécessaire pour ces tests.

## Références du professeur

- [Vue Basic App](https://github.com/anmarjarjees/vue.js-basic-app)
- [Vue Introduction](https://github.com/anmarjarjees/vue.js-intro)
- [Advanced Web Programming](https://github.com/anmarjarjees/advanced-web-programming)

## Modifier les traductions

Les dictionnaires de l'interface sont `src/data/ui-translations.json` et `src/data/app-translations.json`. La fonction `$t` dans les templates affiche la phrase française ou sa traduction anglaise.

Dans les fiches, `descriptionEn` contient la description anglaise du parfum. Dans le guide, `nameEn` et `descriptionEn` contiennent le nom et la description anglais de chaque note. Conserver les identifiants, les marques et les noms commerciaux lors des traductions : les filtres et les listes utilisent ces identifiants stables.

La logique du choix de langue, sa sauvegarde et les fonctions de traduction se trouvent dans `src/utils/i18n.js`.
