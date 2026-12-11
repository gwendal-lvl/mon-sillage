import { createApp } from "vue";
import App from "./App.vue";
import "./assets/styles/variables.css";
import "./assets/styles/main.css";
import "./assets/styles/discovery.css";
import "./assets/styles/journal.css";
import { formatText } from "./utils/text.js";

const app = createApp(App);
// A small helper fills named placeholders in dynamic messages.
app.config.globalProperties.$format = formatText;
app.mount("#app");
