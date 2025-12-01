/**
 * Centralized routes file.
 * Add, remove or manage route records here. Use `meta` for layout selection.
 */

import Home from '../views/Home.vue'
import About from '../views/About.vue'
import UserDetails from '../views/UserDetails.vue'
import NotFound from '../views/NotFound.vue'

export const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { layout: 'MainLayout' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { layout: 'MainLayout' }
  },
  // dynamic route example with param `id`
  {
    path: '/users/:id',
    name: 'UserDetails',
    component: UserDetails,
    props: true,
    meta: { layout: 'MainLayout' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
]
