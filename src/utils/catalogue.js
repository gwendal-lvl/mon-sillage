// Les filtres utilisent des identifiants stables, quelle que soit la langue.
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

// Correspondances éditoriales : une note documentée signale une facette.
// Elles ne représentent pas les votes ni les proportions de Fragrantica.
const noteFacets = {
  citrus: [
    "bergamote",
    "citron",
    "mandarine",
    "orange",
    "pamplemousse",
    "lime",
    "yuzu",
    "clementine",
    "cedrat",
  ],
  vanilla: ["vanille"],
  tobacco: ["tabac"],
  rum: ["rhum"],
  cinnamon: ["cannelle"],
  woody: ["santal", "cedre", "vetiver", "bois", "oud", "patchouli", "gaiac"],
  musky: ["musc"],
  amber: ["ambre", "labdanum", "benjoin", "ambroxan"],
  powdery: ["iris", "violette", "heliotrope"],
  floral: [
    "rose",
    "jasmin",
    "pivoine",
    "magnolia",
    "iris",
    "fleur",
    "tubereuse",
    "ylang",
  ],
  "white-floral": ["jasmin", "tubereuse", "fleur d oranger", "gardenia"],
  rose: ["rose"],
  iris: ["iris"],
  violet: ["violette"],
  lavender: ["lavande"],
  fruity: [
    "poire",
    "pomme",
    "peche",
    "mangue",
    "ananas",
    "cassis",
    "framboise",
    "fraise",
    "prune",
    "litchi",
    "cerise",
    "figue",
    "fruit",
  ],
  sweet: [
    "vanille",
    "caramel",
    "sucre",
    "miel",
    "praline",
    "chocolat",
    "guimauve",
    "tonka",
  ],
  "warm-spicy": ["cannelle", "girofle", "safran", "muscade", "gingembre"],
  "fresh-spicy": ["poivre", "cardamome", "basilic", "coriandre", "genievre"],
  aromatic: [
    "lavande",
    "sauge",
    "romarin",
    "basilic",
    "thym",
    "menthe",
    "genievre",
  ],
  green: ["feuille", "herbe", "galbanum", "the vert"],
  leather: ["cuir", "daim"],
  oud: ["oud"],
  patchouli: ["patchouli"],
  vetiver: ["vetiver"],
  earthy: ["patchouli", "vetiver", "mousse"],
  mossy: ["mousse"],
  smoky: ["encens", "fumee", "goudron"],
  balsamic: ["benjoin", "labdanum", "myrrhe", "baume", "encens"],
  aquatic: ["aquatique", "marin", "eau"],
  marine: ["marin", "algue", "sel"],
  salty: ["sel", "sale"],
  coconut: ["noix de coco", "coco"],
  coffee: ["cafe"],
  chocolate: ["chocolat", "cacao"],
  honey: ["miel"],
  caramel: ["caramel"],
  almond: ["amande"],
  nutty: ["noisette", "pistache", "amande"],
  lactonic: ["lait", "creme", "noix de coco"],
  alcoholic: ["rhum", "cognac", "whisky", "liqueur"],
  fresh: ["menthe", "aquatique", "the", "bergamote"],
};

const aliases = {
  boise: "woody",
  ambre: "amber",
  floral: "floral",
  frais: "fresh",
  gourmand: "sweet",
  epice: "warm-spicy",
  "epice frais": "fresh-spicy",
  "epice chaud": "warm-spicy",
  musque: "musky",
  poudre: "powdery",
  fruite: "fruity",
  vanille: "vanilla",
  aromatique: "aromatic",
  cuire: "leather",
  aquatique: "aquatic",
  mineral: "mineral",
  chypre: "mossy",
  fume: "smoky",
  sucre: "sweet",
  tabac: "tobacco",
  rhum: "rum",
  cannelle: "cinnamon",
  terreux: "earthy",
  agrume: "citrus",
  hesperide: "citrus",
};

export function accordIdsFor(perfume, taxonomy, notes) {
  const ids = [];
  const add = (id) => {
    if (id && taxonomy.some((a) => a.id === id) && !ids.includes(id))
      ids.push(id);
  };
  for (const label of perfume.accords) {
    const text = normaliseText(label);
    const match = taxonomy.find((a) =>
      [a.label, a.labelEn, a.id].some((value) => normaliseText(value) === text),
    );
    add(match?.id || aliases[text]);
  }
  const noteNames = allNotes(perfume).map((id) =>
    normaliseText(notes.find((n) => n.id === id)?.name || id),
  );
  for (const id in noteFacets) {
    if (
      noteNames.some((name) =>
        noteFacets[id].some((word) => name.includes(word)),
      )
    )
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

// Les valeurs absentes restent à la fin, pour les deux sens de tri.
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

export function sortCatalogue(items, sort, locale = "fr") {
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
      return a[field].localeCompare(b[field], locale) * direction;
    return (
      compareOptional(getNumber(a, field), getNumber(b, field), direction) ||
      a.name.localeCompare(b.name, locale)
    );
  });
  return result;
}
