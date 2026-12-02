import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import AboutView from "@/views/AboutView.vue";
import CaseView from "@/views/CaseView.vue";
import ContactView from "@/views/ContactView.vue";

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/case',
    name: 'case',
    component: CaseView
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView
  },
  // {
  //   path: `/:pathMatch(.*)*`,
  //   name: 'not-found',
  //   component: NotFoundView,
  //   meta: {
  //     robots: 'noindex, follow'
  //   }
  // }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  }
})

export default router