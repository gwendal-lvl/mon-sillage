import { allNotes } from "./catalogue.js";

export const seasons = [
  { id: "spring", label: "Spring" },
  { id: "summer", label: "Summer" },
  { id: "autumn", label: "Autumn" },
  { id: "winter", label: "Winter" },
];
export const occasions = [
  { id: "daily", label: "Everyday" },
  { id: "office", label: "Office" },
  { id: "evening", label: "Evening" },
  { id: "date", label: "Date night" },
];
export const edits = [
  {
    id: "ginger",
    label: "Around ginger",
    notes: ["gingembre", "fleur-gingembre"],
  },
  {
    id: "vanilla",
    label: "Gourmand vanillas",
    accords: ["vanilla", "sweet"],
  },
  { id: "marine", label: "Marine freshness", accords: ["marine", "aquatic"] },
  { id: "niche", label: "Discover niche perfumery", type: "niche" },
];

// Editorial suggestions use documented facets. Composition and concentration
// are not used to infer measured longevity or sillage.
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
  // Office advice requires recorded sillage; missing data cannot support
  // a claim that a fragrance is discreet.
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

// Jaccard compares shared notes and accords without automatically favoring
// fragrances with longer lists of notes.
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
        b.score - a.score || a.perfume.name.localeCompare(b.perfume.name, "en"),
    )
    .slice(0, limit);
}
