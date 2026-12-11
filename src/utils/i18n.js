import { reactive } from "vue";
import interfaceTranslations from "../data/ui-translations.json";
import appTranslations from "../data/app-translations.json";
import advancedTranslations from "../data/advanced-translations.json";
import quizTranslations from "../data/quiz-translations.json";
import discoveryTranslations from "../data/discovery-translations.json";
import journalTranslations from "../data/journal-translations.json";
import accords from "../data/accords.json";
import families from "../data/families.json";

// Un dictionnaire simple suffit : les identifiants et les données des filtres
// restent identiques, seuls les textes affichés changent.
const taxonomyTranslations = Object.fromEntries(
  [...accords, ...families].map((item) => [item.label, item.labelEn]),
);
const english = {
  ...taxonomyTranslations,
  ...interfaceTranslations,
  ...appTranslations,
  ...advancedTranslations,
  ...quizTranslations,
  ...discoveryTranslations,
  ...journalTranslations,
};
let savedLanguage = "fr";
try {
  if (localStorage.getItem("mon-sillage-language") === "en")
    savedLanguage = "en";
} catch {
  // La sélection de langue reste utilisable sans stockage local.
}

export const language = reactive({ locale: savedLanguage });

export function translate(text, values = {}) {
  let result = language.locale === "en" ? (english[text] ?? text) : text;
  for (const key in values) {
    result = result.replaceAll(`{${key}}`, String(values[key]));
  }
  return result;
}

export function setLanguage(locale) {
  language.locale = locale === "en" ? "en" : "fr";
  document.documentElement.lang = language.locale;
  document.title = translate("Mon Sillage — Le parfum, à votre image");
  const description = document.querySelector('meta[name="description"]');
  if (description)
    description.content = translate(
      "Découvrez les parfums qui vous ressemblent. Explorez leurs notes, comparez vos découvertes et composez votre collection personnelle.",
    );
  try {
    localStorage.setItem("mon-sillage-language", language.locale);
  } catch {
    // Ne pas bloquer la navigation si le navigateur refuse la sauvegarde.
  }
}

export function noteLabel(note) {
  return language.locale === "en" ? note.nameEn || note.name : note.name;
}

export function accordLabel(accord) {
  return language.locale === "en" ? accord.labelEn : accord.label;
}

export function noteDescription(note) {
  return language.locale === "en"
    ? note.descriptionEn || note.description
    : note.description;
}

export function perfumeDescription(perfume) {
  return language.locale === "en"
    ? perfume.descriptionEn || perfume.description
    : perfume.description;
}
