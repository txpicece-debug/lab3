import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'

// ไอคอน Material Design (mdi) — โหลด webfont ให้ v-icon ใช้งานได้
import '@mdi/font/css/materialdesignicons.css'

// สไตล์รวมของแอป (จงใจดิบ ๆ ไม่มีระบบฟอนต์/สี)
import './style.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .use(vuetify)
  .mount('#app')
