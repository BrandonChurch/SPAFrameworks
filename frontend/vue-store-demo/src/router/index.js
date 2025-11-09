import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout.vue'
import Home from '../pages/Home.vue'
import Products from '../pages/Products.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Cart from '../pages/Cart.vue'
import NotFound from '../pages/NotFound.vue'

/**
 * Vue Router Configuration
 * Demonstrates: Vue Router, nested routes, route parameters
 *
 * createWebHistory uses HTML5 History API (like BrowserRouter in React)
 */
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home
        },
        {
          path: 'products',
          name: 'products',
          component: Products
        },
        {
          path: 'products/:id',
          name: 'product-detail',
          component: ProductDetail,
          props: true // Pass route params as props
        },
        {
          path: 'cart',
          name: 'cart',
          component: Cart
        },
        {
          path: '/:pathMatch(.*)*',
          name: 'not-found',
          component: NotFound
        }
      ]
    }
  ],
  // Scroll to top on route change
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
