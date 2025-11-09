<template>
  <!--
    Navigation Component
    Demonstrates: Template syntax, v-if directive, router-link, Pinia store usage
  -->
  <nav class="navbar">
    <div class="container">
      <div class="navbar-content">
        <!-- router-link is Vue's equivalent of React's Link -->
        <router-link to="/" class="navbar-brand">
          Vue Store
        </router-link>

        <div class="navbar-links">
          <router-link to="/" class="nav-link">Home</router-link>
          <router-link to="/products" class="nav-link">Products</router-link>
          <router-link to="/cart" class="nav-link cart-link">
            Cart
            <!-- v-if directive for conditional rendering -->
            <span v-if="cartStore.cartCount > 0" class="cart-badge">
              {{ cartStore.cartCount }}
            </span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
/**
 * Demonstrates: Composition API setup, Pinia store usage
 *
 * script setup is syntactic sugar for Composition API
 * Variables and imports are automatically available in template
 */
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
/* Scoped styles only apply to this component */
.navbar {
  background-color: white;
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
}

.navbar-brand {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
}

.navbar-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: var(--text-primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
  position: relative;
}

.nav-link:hover {
  color: var(--primary-color);
}

/* router-link-active is automatically added by Vue Router */
.nav-link.router-link-active {
  color: var(--primary-color);
}

.cart-link {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -12px;
  background-color: var(--danger-color);
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.4rem;
  border-radius: 9999px;
  min-width: 18px;
  text-align: center;
}

@media (max-width: 640px) {
  .navbar-links {
    gap: 1rem;
  }

  .navbar-brand {
    font-size: 1.25rem;
  }
}
</style>
