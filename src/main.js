import { createApp } from "vue";
import App from "./App.vue";
import "./assets/styles/variables.css";
import "./assets/styles/main.css";
import "./assets/styles/discovery.css";
import "./assets/styles/journal.css";
import {
  language,
  setLanguage,
  translate,
  noteLabel,
  noteDescription,
  perfumeDescription,
  accordLabel,
} from "./utils/i18n.js";

const app = createApp(App);
// Ces fonctions sont accessibles dans les templates avec $t, $noteLabel, etc.
app.config.globalProperties.$t = translate;
app.config.globalProperties.$noteLabel = noteLabel;
app.config.globalProperties.$noteDescription = noteDescription;
app.config.globalProperties.$perfumeDescription = perfumeDescription;
app.config.globalProperties.$accordLabel = accordLabel;
setLanguage(language.locale);
app.mount("#app");
