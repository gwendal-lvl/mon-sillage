// Filters use stable IDs shared by the catalogue and saved collections.
export function normaliseText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function allNotes(perfume) {
  return [
    ...new Set([
      ...perfume.topNotes,
      ...perfume.heartNotes,
      ...perfume.baseNotes,
      ...(perfume.keyNotes || []),
    ]),
  ];
}

// Editorial rules associate documented notes with fragrance facets.
// These are not Fragrantica votes or formula proportions.
const noteFacets = {
  citrus: [
    "bergamote",
    "fleur-oranger",
    "citron",
    "mandarine",
    "orange",
    "pamplemousse",
    "citron-vert",
    "yuzu",
    "cedrat",
    "citron-caviar",
    "orange-amere",
  ],
  vanilla: ["vanille"],
  tobacco: ["tabac"],
  rum: ["rhum"],
  cinnamon: ["cannelle"],
  woody: [
    "santal",
    "oud",
    "vetiver",
    "bois-ambres",
    "cachemire",
    "gaiac",
    "cedre",
    "framboise",
    "bois",
    "patchouli",
    "bois-rose",
    "chene",
    "bois-rose-desert",
  ],
  musky: ["musc", "musc-blanc", "muscade"],
  amber: [
    "ambre-gris",
    "ambre-noir",
    "ambre",
    "benjoin",
    "bois-ambres",
    "labdanum",
    "ambrette",
    "ambroxan",
  ],
  powdery: ["iris", "violette", "feuille-violette", "heliotrope"],
  floral: [
    "rose",
    "jasmin",
    "fleur-oranger",
    "poivre-rose",
    "iris",
    "tubereuse",
    "ylang-ylang",
    "pivoine",
    "bois-rose",
    "magnolia",
    "laurier-rose",
    "fleurs-blanches",
    "fleur-gingembre",
    "bois-rose-desert",
  ],
  "white-floral": ["jasmin", "fleur-oranger", "tubereuse", "gardenia"],
  rose: [
    "rose",
    "poivre-rose",
    "bois-rose",
    "laurier-rose",
    "bois-rose-desert",
  ],
  iris: ["iris"],
  violet: ["violette", "feuille-violette"],
  lavender: ["lavande"],
  fruity: [
    "figue",
    "mangue",
    "fruits",
    "ananas",
    "cassis",
    "framboise",
    "litchi",
    "poire",
    "pomme",
    "peche",
    "cerise",
    "prune",
    "fraise",
    "peche-desert",
  ],
  sweet: [
    "vanille",
    "caramel",
    "tonka",
    "miel",
    "praline",
    "sucre-brun",
    "guimauve",
  ],
  "warm-spicy": [
    "cannelle",
    "gingembre",
    "muscade",
    "safran",
    "girofle",
    "fleur-gingembre",
  ],
  "fresh-spicy": [
    "cardamome",
    "poivre-noir",
    "genevrier",
    "basilic",
    "coriandre",
    "poivre-timut",
  ],
  aromatic: [
    "lavande",
    "menthe",
    "romarin",
    "sauge",
    "genevrier",
    "basilic",
    "thym",
  ],
  green: ["feuille-violette", "herbes", "galbanum"],
  leather: ["cuir"],
  oud: ["oud"],
  patchouli: ["patchouli"],
  vetiver: ["vetiver"],
  earthy: [
    "vetiver",
    "mousse-chene",
    "pamplemousse",
    "patchouli",
    "mousse",
    "mousse-cotiere",
  ],
  mossy: ["mousse-chene", "pamplemousse", "mousse", "mousse-cotiere"],
  smoky: ["encens"],
  balsamic: [
    "benjoin",
    "encens",
    "labdanum",
    "myrrhe",
    "sapin",
    "baume-perou",
    "baume-tolu",
  ],
  aquatic: ["bouleau", "coumarine", "notes-marines", "romarin"],
  marine: ["coumarine", "notes-marines", "romarin", "algues"],
  salty: ["sel"],
  coconut: ["coco", "cire-coco"],
  coffee: ["cafe"],
  chocolate: ["cacao"],
  honey: ["miel"],
  caramel: ["caramel"],
  almond: ["amande"],
  nutty: ["noisette", "amande", "pistache"],
  lactonic: ["coco"],
  alcoholic: ["cognac", "rhum", "whisky"],
  fresh: ["bergamote", "menthe", "the", "jacinthe"],
};

const aliases = {
  ambery: "amber",
  fresh: "fresh",
  gourmand: "sweet",
  spicy: "warm-spicy",
  "fresh spicy": "fresh-spicy",
  "warm spicy": "warm-spicy",
  vanillic: "vanilla",
  leathery: "leather",
  chypre: "mossy",
  boozy: "alcoholic",
};

export function accordIdsFor(perfume, taxonomy) {
  const ids = [];
  const add = (id) => {
    if (id && taxonomy.some((a) => a.id === id) && !ids.includes(id))
      ids.push(id);
  };
  for (const label of perfume.accords) {
    const text = normaliseText(label);
    const match = taxonomy.find((a) =>
      [a.label, a.id].some((value) => normaliseText(value) === text),
    );
    add(match?.id || aliases[text]);
  }
  const documentedNotes = allNotes(perfume);
  for (const id in noteFacets) {
    if (documentedNotes.some((noteId) => noteFacets[id].includes(noteId)))
      add(id);
  }
  return ids;
}

export function metricsFor(id, marketData, observations) {
  const source = marketData[id] || {};
  const personal = observations[id] || {};
  const price =
    Number(personal.priceAmount) > 0 && Number(personal.volumeMl) > 0
      ? {
          amount: Number(personal.priceAmount),
          volumeMl: Number(personal.volumeMl),
          currency: "EUR",
          kind: "personal",
          checkedAt: personal.updatedAt,
        }
      : source.price;
  const validPrice =
    price &&
    Number(price.amount) > 0 &&
    Number(price.volumeMl) > 0 &&
    price.currency === "EUR";
  return {
    price: validPrice ? price : null,
    price100: validPrice
      ? (Number(price.amount) / Number(price.volumeMl)) * 100
      : null,
    longevity:
      Number(personal.longevity) > 0
        ? {
            value: Number(personal.longevity),
            kind: "personal",
            checkedAt: personal.updatedAt,
          }
        : source.longevity || null,
    projection:
      Number(personal.projection) > 0
        ? {
            value: Number(personal.projection),
            kind: "personal",
            checkedAt: personal.updatedAt,
          }
        : source.projection || null,
  };
}

// Missing values stay last in both sorting directions.
export function compareOptional(first, second, direction = 1) {
  const missingFirst = first === null || first === undefined;
  const missingSecond = second === null || second === undefined;
  if (missingFirst || missingSecond)
    return missingFirst === missingSecond ? 0 : missingFirst ? 1 : -1;
  return (first - second) * direction;
}

export function filterCatalogue(catalogue, filters, collection) {
  const search = normaliseText(filters.search);
  return catalogue.filter((perfume) => {
    const notes = allNotes(perfume);
    const accordMatches =
      filters.accordMode === "any"
        ? !filters.accords.length ||
          filters.accords.some((id) => perfume.accordIds.includes(id))
        : filters.accords.every((id) => perfume.accordIds.includes(id));
    const noteMatches =
      filters.noteMode === "all"
        ? filters.notes.every((id) => notes.includes(id))
        : !filters.notes.length ||
          filters.notes.some((id) => notes.includes(id));
    const metrics = perfume.metrics;
    return (
      normaliseText(`${perfume.name} ${perfume.brand}`).includes(search) &&
      (filters.type === "all" || perfume.type === filters.type) &&
      (!filters.family ||
        perfume.family === filters.family ||
        perfume.accords.includes(filters.family)) &&
      (!filters.brand || perfume.brand === filters.brand) &&
      (!filters.season || perfume.usage?.seasons.includes(filters.season)) &&
      (!filters.occasion ||
        perfume.usage?.occasions.includes(filters.occasion)) &&
      (!filters.concentration ||
        perfume.concentration === filters.concentration) &&
      (filters.collection === "all" ||
        collection[filters.collection].includes(perfume.id)) &&
      accordMatches &&
      noteMatches &&
      !filters.excludedNotes.some((id) => notes.includes(id)) &&
      (!filters.hasPrice || metrics.price100 !== null) &&
      (!filters.hasPerformance || (metrics.longevity && metrics.projection)) &&
      (filters.priceMin === "" ||
        (metrics.price100 !== null &&
          metrics.price100 >= Number(filters.priceMin))) &&
      (filters.priceMax === "" ||
        (metrics.price100 !== null &&
          metrics.price100 <= Number(filters.priceMax))) &&
      (!filters.minimumLongevity ||
        (metrics.longevity &&
          metrics.longevity.value >= Number(filters.minimumLongevity))) &&
      (!filters.minimumProjection ||
        (metrics.projection &&
          metrics.projection.value >= Number(filters.minimumProjection)))
    );
  });
}

export function sortCatalogue(items, sort) {
  const result = [...items];
  const selected = [
    "pdm-layton",
    "shl-god-of-fire",
    "bdk-gris-charnel",
    "xerjoff-naxos",
    "pdm-althair",
    "mfk-baccarat-rouge-540",
  ];
  const getNumber = (p, field) =>
    field === "price100"
      ? p.metrics.price100
      : field === "price"
        ? p.metrics.price?.amount
        : p.metrics[field]?.value;
  result.sort((a, b) => {
    if (sort === "selection")
      return (
        (selected.includes(a.id) ? selected.indexOf(a.id) : 100) -
        (selected.includes(b.id) ? selected.indexOf(b.id) : 100)
      );
    const [field, order = "asc"] = sort.split("-");
    const direction = order === "desc" ? -1 : 1;
    if (field === "name" || field === "brand")
      return a[field].localeCompare(b[field], "en") * direction;
    return (
      compareOptional(getNumber(a, field), getNumber(b, field), direction) ||
      a.name.localeCompare(b.name, "en")
    );
  });
  return result;
}
