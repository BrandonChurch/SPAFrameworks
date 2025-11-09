<template>
  <!--
    Product Card Component
    Demonstrates: Props, events, v-bind shorthand (:), v-on shorthand (@),
    conditional rendering, template interpolation
  -->
  <router-link :to="`/products/${product.id}`" class="product-card">
    <div class="product-image-wrapper">
      <!-- v-bind:src shorthand is :src -->
      <img :src="product.imageUrl" :alt="product.name" class="product-image" />

      <!-- Multiple conditional rendering examples -->
      <span v-if="product.stock < 10 && product.stock > 0" class="badge badge-warning">
        Low Stock
      </span>
      <span v-else-if="product.stock === 0" class="badge badge-danger">
        Out of Stock
      </span>
    </div>

    <div class="product-info">
      <!-- {{ }} is template interpolation -->
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ product.category }}</p>

      <div class="product-rating">
        <!-- Computed property usage in template -->
        <span class="stars">{{ stars }}</span>
        <span class="rating-text">
          {{ product.rating }} ({{ product.reviewCount }})
        </span>
      </div>

      <p class="product-description">{{ product.description }}</p>

      <div class="product-footer">
        <!-- Formatting with methods -->
        <span class="product-price">${{ formatPrice(product.price) }}</span>
        <!-- v-on:click shorthand is @click -->
        <!-- .prevent is an event modifier (like e.preventDefault()) -->
        <button
          class="btn btn-primary btn-sm"
          @click.prevent="handleAddToCart"
          :disabled="product.stock === 0"
        >
          {{ product.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </router-link>
</template>

<script setup>
/**
 * Demonstrates: defineProps, computed, methods in Composition API
 */
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

// Define props using defineProps (Composition API)
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

// Computed property - cached and reactive
const stars = computed(() => {
  return '★'.repeat(Math.round(props.product.rating))
})

// Methods
const formatPrice = (price) => {
  return price.toFixed(2)
}

const handleAddToCart = () => {
  cartStore.addToCart(props.product)
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  overflow: hidden;
  transition: all 0.2s;
  text-decoration: none;
  color: inherit;
  height: 100%;
}

.product-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 75%;
  background-color: var(--bg-light);
  overflow: hidden;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-image-wrapper .badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
}

.product-info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-name {
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0 0 0.25rem 0;
  color: var(--text-primary);
}

.product-category {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0 0 0.5rem 0;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.stars {
  color: #fbbf24;
  font-size: 1rem;
}

.rating-text {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.product-description {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0 0 1rem 0;
  flex: 1;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-color);
}
</style>
