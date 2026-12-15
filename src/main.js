import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import { reveal, count, progress } from '@/directives/animations.js'
import '@scss/main.scss'

createApp(App)
  .use(router)
  .directive('reveal', reveal)
  .directive('count', count)
  .directive('progress', progress)
  .mount('#app')
