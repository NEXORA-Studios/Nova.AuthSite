import { createApp } from "vue";
import App from "./App.vue";
import "./assets/main.css";
import { i18nModule } from "./modules/i18n";

createApp(App).use(i18nModule).mount("#app");
