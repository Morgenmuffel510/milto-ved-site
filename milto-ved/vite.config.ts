import { defineConfig } from 'vite'
import {fileURLToPath, URL} from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import Vue from '@vitejs/plugin-vue'
import VueRouter from 'vue-router/vite'

export default defineConfig({
    plugins: [
        tailwindcss(),
        VueRouter({routesFolder: 'src/pages'}),
        Vue()
    ],
    ssr: {
        noExternal: /./,
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        }},
    server: {
        port: 4000,
        host: "0.0.0.0",
    }
})