import './style.css'
import {createSSRApp} from "vue";
import App from './App.vue';
import router from "./router.ts";

export function createApp() {
    const app = createSSRApp(App);
    app.use(router);
    return {app, router}
}
