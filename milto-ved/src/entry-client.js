import {createApp} from '@/main'
import {createHead} from '@unhead/vue/client'


const { app, router, i18n } = createApp();
app.use(createHead());
// wait until router.ts is ready before mounting to ensure hydration match
router.isReady().then(() => {
    app.mount('#app')
    console.log('hydrated')
    console.log('hydrated. Current locale:', i18n.global.locale.value)
})