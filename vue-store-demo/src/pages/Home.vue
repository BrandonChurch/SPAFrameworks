<template>
  <!--
    Home Page
    Demonstrates: Composables, v-if/v-else, v-for, conditional classes
  -->
  <div class="home-page">
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">Welcome to Vue Store</h1>
        <p class="hero-subtitle">
          A demonstration of Vue 3 concepts for intermediate-level interviews
        </p>
        <router-link to="/products" class="btn btn-primary btn-lg">
          Browse Products
        </router-link>
      </div>
    </section>

    <section class="featured-products">
      <div class="container">
        <h2 class="section-title">Featured Products</h2>

        <!-- Loading state -->
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
        </div>

        <!-- Error state -->
        <div v-else-if="error" class="error">
          Error loading products: {{ error }}
        </div>

        <!-- Success state with data -->
        <div v-else-if="data" class="grid grid-cols-4">
          <!-- v-for for list rendering (like map in React) -->
          <!-- :key is required for performance (like key prop in React) -->
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <h2 class="section-title">Vue 3 Concepts Covered</h2>
        <div class="grid grid-cols-3">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="feature-card"
          >
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
/**
 * Demonstrates: Composition API, composables, computed, reactive data
 */
import { computed } from 'vue'
import { useFetch } from '../composables/useFetch'
import ProductCard from '../components/ProductCard.vue'

// Using our custom composable (like custom hooks in React)
const { data, loading, error } = useFetch('http://localhost:5000/api/products')

// Computed property for featured products
const featuredProducts = computed(() => {
  return data.value ? data.value.slice(0, 4) : []
})

// Static data
const features = [
  {
    title: 'Reactivity System',
    description: 'ref, reactive, computed for reactive state management'
  },
  {
    title: 'Composition API',
    description: 'Modern way to organize component logic with setup()'
  },
  {
    title: 'Vue Router',
    description: 'Client-side routing with nested routes and navigation'
  },
  {
    title: 'Data Fetching',
    description: 'Composables for async operations and loading states'
  },
  {
    title: 'Pinia Store',
    description: 'Official state management with actions and getters'
  },
  {
    title: 'Template Directives',
    description: 'v-if, v-for, v-model, v-bind, v-on and more'
  }
]
</script>

<style scoped>
.home-page {
  min-height: 100%;
}

.hero {
  background: linear-gradient(135deg, #42b983 0%, #33a06f 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin: 0 0 1rem 0;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin: 0 0 2rem 0;
  opacity: 0.9;
}

.featured-products {
  padding: 3rem 0;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 2rem 0;
  text-align: center;
}

.features {
  background-color: var(--bg-light);
  padding: 3rem 0;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  text-align: center;
}

.feature-card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: var(--primary-color);
}

.feature-card p {
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }
}
</style>
