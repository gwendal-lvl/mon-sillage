import { allNotes } from "./catalogue.js";

// Le score compte les préférences documentées retrouvées, sans IA ni pourcentage
// de compatibilité. Les notes choisies pèsent un peu plus que les accords.
export function recommendPerfumes(perfumes, preferences, limit = 6) {
  const selectedAccords = [...new Set(preferences.accords || [])];
  const selectedNotes = [...new Set(preferences.notes || [])];
  const requestedCount = selectedAccords.length + selectedNotes.length;
  if (!requestedCount) return [];

  return perfumes
    .filter(
      (perfume) =>
        preferences.type === "all" || perfume.type === preferences.type,
    )
    .filter(
      (perfume) =>
        (!preferences.season ||
          perfume.usage?.seasons.includes(preferences.season)) &&
        (!preferences.occasion ||
          perfume.usage?.occasions.includes(preferences.occasion)),
    )
    .map((perfume) => {
      const documentedNotes = allNotes(perfume);
      const matchedAccords = selectedAccords.filter((id) =>
        (perfume.accordIds || []).includes(id),
      );
      const matchedNotes = selectedNotes.filter((id) =>
        documentedNotes.includes(id),
      );
      return {
        perfume,
        score: matchedAccords.length * 3 + matchedNotes.length * 4,
        matchedAccords,
        matchedNotes,
        matchedCount: matchedAccords.length + matchedNotes.length,
        requestedCount,
      };
    })
    .filter((result) => result.matchedCount > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.matchedNotes.length - a.matchedNotes.length ||
        a.perfume.name.localeCompare(b.perfume.name, "fr"),
    )
    .slice(0, Math.min(12, Math.max(1, Number(limit) || 6)));
}
