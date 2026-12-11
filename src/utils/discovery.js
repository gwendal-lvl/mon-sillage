import { allNotes } from "./catalogue.js";

export const seasons = [
  { id: "spring", label: "Printemps" },
  { id: "summer", label: "Été" },
  { id: "autumn", label: "Automne" },
  { id: "winter", label: "Hiver" },
];
export const occasions = [
  { id: "daily", label: "Quotidien" },
  { id: "office", label: "Bureau" },
  { id: "evening", label: "Soirée" },
  { id: "date", label: "Rendez-vous" },
];
export const edits = [
  {
    id: "ginger",
    label: "Autour du gingembre",
    notes: ["gingembre", "fleur-gingembre"],
  },
  {
    id: "vanilla",
    label: "Vanilles gourmandes",
    accords: ["vanilla", "sweet"],
  },
  { id: "marine", label: "Fraîcheur marine", accords: ["marine", "aquatic"] },
  { id: "niche", label: "Découvrir la niche", type: "niche" },
];

// Suggestions éditoriales fondées sur les facettes documentées. Aucune mesure
// de tenue ou de sillage n'est déduite de la composition ou de la concentration.
export function usageProfile(perfume) {
  const ids = perfume.accordIds || [];
  const fresh = ids.filter((id) =>
    ["fresh", "citrus", "aquatic", "marine", "green", "aromatic"].includes(id),
  );
  const warm = ids.filter((id) =>
    [
      "amber",
      "vanilla",
      "sweet",
      "tobacco",
      "leather",
      "smoky",
      "alcoholic",
      "warm-spicy",
    ].includes(id),
  );
  const floral = ids.filter((id) =>
    ["floral", "white-floral", "rose", "powdery", "musky"].includes(id),
  );
  const f = Math.min(4, fresh.length),
    w = Math.min(4, warm.length),
    b = Math.min(3, floral.length);
  const scores = {
    summer: f * 2 - w,
    winter: w * 2 - f,
    spring: f + b,
    autumn: w + b,
    daily: f + b - Math.max(0, w - 2),
    evening: w + b,
    date: w + b,
  };
  // Le bureau implique la diffusion réelle : sans renseignement, pas de conseil
  // affirmant qu'un parfum est discret.
  const projection = perfume.metrics?.projection?.value;
  scores.office = projection ? (projection <= 2 ? 4 + f : -3) : null;
  return {
    fresh,
    warm,
    floral,
    scores,
    seasons: seasons
      .filter(
        (s) => scores[s.id] >= (["summer", "winter"].includes(s.id) ? 3 : 2),
      )
      .map((s) => s.id),
    occasions: occasions
      .filter((o) => scores[o.id] !== null && scores[o.id] >= 3)
      .map((o) => o.id),
  };
}

export function matchesEdit(perfume, id) {
  const edit = edits.find((e) => e.id === id);
  if (!edit) return true;
  return (
    (!edit.type || edit.type === perfume.type) &&
    (!edit.notes || edit.notes.some((n) => allNotes(perfume).includes(n))) &&
    (!edit.accords ||
      edit.accords.every((a) => (perfume.accordIds || []).includes(a)))
  );
}

// Jaccard compare la part de notes/accords en commun ; il évite de favoriser
// automatiquement les fiches dont la liste de notes est très longue.
export function similarPerfumes(reference, catalogue, limit = 5) {
  const notes = allNotes(reference),
    accords = reference.accordIds || [];
  const overlap = (a, b) => a.filter((id) => b.includes(id));
  const ratio = (a, b, common) =>
    new Set([...a, ...b]).size ? common.length / new Set([...a, ...b]).size : 0;
  return catalogue
    .filter((p) => p.id !== reference.id)
    .map((perfume) => {
      const otherNotes = allNotes(perfume),
        otherAccords = perfume.accordIds || [];
      const sharedNotes = overlap(notes, otherNotes),
        sharedAccords = overlap(accords, otherAccords);
      return {
        perfume,
        sharedNotes,
        sharedAccords,
        score:
          0.65 * ratio(notes, otherNotes, sharedNotes) +
          0.35 * ratio(accords, otherAccords, sharedAccords),
      };
    })
    .filter(
      (r) =>
        r.score > 0 && (r.sharedNotes.length || r.sharedAccords.length >= 2),
    )
    .sort(
      (a, b) =>
        b.score - a.score || a.perfume.name.localeCompare(b.perfume.name, "fr"),
    )
    .slice(0, limit);
}
