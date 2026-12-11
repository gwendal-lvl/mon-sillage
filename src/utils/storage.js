// Data stays in this browser; JSON backups let users move it.
const collectionKey = "mon-sillage-collection-v1";
const observationsKey = "mon-sillage-observations-v1";
const collectionLists = ["favorites", "toTry", "owned"];
export const backupFormat = "mon-sillage-collection";
export const backupVersion = 1;
export const commentMaxLength = 500;
export const backupMaxBytes = 2 * 1024 * 1024;

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isDateOnly(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function optionalNumber(value, min, max, integer = false) {
  if (value === "" || value === null || value === undefined) return "";
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !value.trim()) return "";
  const number = Number(value);
  return Number.isFinite(number) &&
    number >= min &&
    number <= max &&
    (!integer || Number.isInteger(number))
    ? number
    : null;
}

// Lenient mode recovers valid legacy fields even if another field is damaged.
// Strict mode rejects invalid observations before restoring a backup.
function readObservation(value, strict) {
  if (!isRecord(value))
    return { ok: false, error: "An observation is invalid." };
  const result = {};
  const numbers = [
    ["priceAmount", 0.01, 1000000, false],
    ["volumeMl", 1, 5000, true],
    ["longevity", 1, 5, true],
    ["projection", 1, 4, true],
    ["rating", 0, 10, false],
  ];
  for (const [key, min, max, integer] of numbers) {
    const number = optionalNumber(value[key], min, max, integer);
    if (number === null && strict)
      return {
        ok: false,
        error: "A number is outside the allowed range.",
      };
    result[key] = number === null ? "" : number;
  }
  if (result.volumeMl === "") result.volumeMl = 100;
  for (const key of ["testedAt", "updatedAt"]) {
    const date = value[key];
    const empty = date === undefined || date === null || date === "";
    if (!empty && (typeof date !== "string" || !isDateOnly(date))) {
      if (strict)
        return {
          ok: false,
          error: "A date is invalid. Use the YYYY-MM-DD format.",
        };
      result[key] = "";
    } else result[key] = empty ? "" : date;
  }
  const comment = value.comment ?? "";
  if (typeof comment !== "string" || comment.length > commentMaxLength) {
    if (strict)
      return {
        ok: false,
        error: "A comment is invalid or exceeds 500 characters.",
      };
    result.comment =
      typeof comment === "string" ? comment.slice(0, commentMaxLength) : "";
  } else result.comment = comment;
  return { ok: true, value: result };
}

export function normalizeObservation(value = {}) {
  return (
    readObservation(value, false).value || readObservation({}, false).value
  );
}
export function validateObservation(value) {
  return readObservation(value, true);
}

function cleanCollection(value) {
  return Object.fromEntries(
    collectionLists.map((key) => [
      key,
      [
        ...new Set(
          Array.isArray(value?.[key])
            ? value[key].filter((id) => typeof id === "string" && id.length > 0)
            : [],
        ),
      ],
    ]),
  );
}
function cleanObservations(value) {
  if (!isRecord(value)) return {};
  return Object.fromEntries(
    Object.entries(value)
      .filter(
        ([id, observation]) =>
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && isRecord(observation),
      )
      .map(([id, observation]) => [id, normalizeObservation(observation)]),
  );
}

export function loadCollection() {
  try {
    return cleanCollection(JSON.parse(localStorage.getItem(collectionKey)));
  } catch {
    return cleanCollection({});
  }
}
export function saveCollection(collection) {
  try {
    localStorage.setItem(
      collectionKey,
      JSON.stringify(cleanCollection(collection)),
    );
    return true;
  } catch {
    return false;
  }
}
export function loadObservations() {
  try {
    return cleanObservations(JSON.parse(localStorage.getItem(observationsKey)));
  } catch {
    return {};
  }
}
export function saveObservations(observations) {
  try {
    localStorage.setItem(
      observationsKey,
      JSON.stringify(cleanObservations(observations)),
    );
    return true;
  } catch {
    return false;
  }
}

// This pure function exports personal data for known catalogue entries only.
export function createCollectionBackup(
  collection,
  observations,
  perfumes,
  now = new Date(),
) {
  const knownIds = new Set(perfumes.map((perfume) => perfume.id));
  const clean = cleanCollection(collection);
  for (const key of collectionLists)
    clean[key] = clean[key].filter((id) => knownIds.has(id));
  return {
    format: backupFormat,
    version: backupVersion,
    exportedAt: now.toISOString(),
    collection: clean,
    observations: Object.fromEntries(
      Object.entries(cleanObservations(observations)).filter(([id]) =>
        knownIds.has(id),
      ),
    ),
  };
}

// Validate without writing to localStorage so rejected files leave data intact.
export function parseCollectionBackup(text, perfumes) {
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    return { ok: false, error: "The file is not valid JSON." };
  }
  if (
    !isRecord(saved) ||
    saved.format !== backupFormat ||
    saved.version !== backupVersion
  )
    return {
      ok: false,
      error: "This file is not a compatible Mon Sillage backup (version 1).",
    };
  if (!isRecord(saved.collection) || !isRecord(saved.observations))
    return {
      ok: false,
      error: "The file is missing its collection or observations.",
    };
  if (
    typeof saved.exportedAt !== "string" ||
    !Number.isFinite(Date.parse(saved.exportedAt))
  )
    return { ok: false, error: "The backup date is invalid." };
  const knownIds = new Set(perfumes.map((perfume) => perfume.id));
  const unknownIds = new Set();
  const collection = {};
  for (const key of collectionLists) {
    const ids = saved.collection[key];
    if (
      !Array.isArray(ids) ||
      ids.some((id) => typeof id !== "string" || !id.length)
    )
      return {
        ok: false,
        error: "Collection lists must contain perfume identifiers.",
      };
    collection[key] = [...new Set(ids)].filter((id) => {
      if (knownIds.has(id)) return true;
      unknownIds.add(id);
      return false;
    });
  }
  const observations = {};
  for (const [id, observation] of Object.entries(saved.observations)) {
    if (!knownIds.has(id)) {
      unknownIds.add(id);
      continue;
    }
    const checked = validateObservation(observation);
    if (!checked.ok) return { ok: false, error: checked.error };
    observations[id] = checked.value;
  }
  return {
    ok: true,
    payload: { collection, observations, ignoredUnknownCount: unknownIds.size },
  };
}
