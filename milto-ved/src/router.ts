import {createMemoryHistory, createRouter, createWebHistory} from "vue-router";
import { routes, handleHotUpdate } from 'vue-router/auto-routes';

const  router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            if (to.hash) {
                return {
                    el: to.hash,
                    top: 130,
                    behavior: 'smooth', // Плавная прокрутка
                }}
        }

        return { top: 0 } // По умолчанию скроллим вверх
    }
});

if (import.meta.hot) {
    handleHotUpdate(router)
}
export default router