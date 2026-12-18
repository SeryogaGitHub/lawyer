import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import { gsapAnimation, count, progress } from '@/directives/animations.js'
import '@scss/main.scss'

createApp(App)
  .use(router)
  .directive('count', count)
  .directive('progress', progress)
  .directive('gsap', gsapAnimation)
  .mount('#app')
