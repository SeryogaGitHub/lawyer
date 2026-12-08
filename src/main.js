import {createApp} from 'vue'
import '@/assets/scss/main.scss'
import App from './App.vue'
import router from "./router/index.js";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

createApp(App)
    .use(router)
    .mount('#app')
