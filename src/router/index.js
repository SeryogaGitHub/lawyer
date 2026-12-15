import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Lawvare | Legal Support'
    }
    },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: 'Page not found | Lawvare',
      robots: 'noindex, follow'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition)
      return {
      ...savedPosition, behavior: 'instant'
    }

    const hash = to.hash && document.getElementById(to.hash.slice(1))

    if (hash) return {
      el: hash,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    }

    return {
      top: 0,
      behavior: 'instant'
    }
  }
})

router.afterEach(to => {
  document.title = to.meta.title || 'Lawvare'
  const current = document.querySelector('meta[name="robots"][data-router]')

  if (to.meta.robots) {
    const robots = current || document.createElement('meta')
    robots.name = 'robots'
    robots.content = to.meta.robots
    robots.dataset.router = ''
    if (!current) document.head.append(robots)
  } else {
    current?.remove()
  }
})

export default router
