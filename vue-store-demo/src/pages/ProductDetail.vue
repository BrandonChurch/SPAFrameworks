<template>
  <!--
    Product Detail Page
    Demonstrates: Route params as props, useRouter, reactive state
  -->
  <div class="product-detail-page">
    <div class="container">
      <!-- useRouter for programmatic navigation -->
      <button @click="router.back()" class="btn btn-secondary back-button">
        ← Back
      </button>

      <!-- Loading state -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="error">
        Error loading product: {{ error }}
      </div>

      <!-- Product not found -->
      <div v-else-if="!data" class="error">
        Product not found
      </div>

      <!-- Product detail -->
      <div v-else class="product-detail">
        <div class="product-detail-image">
          <img :src="data.imageUrl" :alt="data.name" />
        </div>

        <div class="product-detail-info">
          <span class="badge badge-primary">{{ data.category }}</span>
          <h1 class="product-detail-title">{{ data.name }}</h1>

          <div class="product-rating-detail">
            <span class="stars">{{ productStars }}</span>
            <span class="rating-text">
              {{ data.rating }} ({{ data.reviewCount }} reviews)
            </span>
          </div>

          <p class="product-detail-price">${{ data.price.toFixed(2) }}</p>

          <!-- Complex conditional rendering -->
          <div class="stock-info">
            <span v-if="data.stock > 10" class="in-stock">
              In Stock ({{ data.stock }} available)
            </span>
            <span v-else-if="data.stock > 0" class="low-stock">
              Low Stock ({{ data.stock }} remaining)
            </span>
            <span v-else class="out-of-stock">Out of Stock</span>
          </div>

          <p class="product-detail-description">{{ data.description }}</p>

          <!-- Quantity selector -->
          <div class="quantity-selector">
            <label for="quantity">Quantity:</label>
            <div class="quantity-controls">
              <button
                @click="decreaseQuantity"
                class="btn btn-secondary"
                :disabled="quantity <= 1"
              >
                -
              </button>
              <!-- v-model with number modifier for two-way binding -->
              <input
                id="quantity"
                type="number"
                v-model.number="quantity"
                min="1"
                :max="data.stock"
                class="quantity-input"
              />
              <button
                @click="increaseQuantity"
                class="btn btn-secondary"
                :disabled="quantity >= data.stock"
              >
                +
              </button>
            </div>
          </div>

          <div class="product-actions">
            <button
              @click="handleAddToCart"
              class="btn btn-primary btn-lg"
              :disabled="data.stock === 0"
            >
              Add to Cart
            </button>
            <button
              @click="handleBuyNow"
              class="btn btn-secondary btn-lg"
              :disabled="data.stock === 0"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Demonstrates: Props from route params, computed, methods, router navigation
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFetch } from '../composables/useFetch'
import { useCartStore } from '../stores/cart'

// Define props - these come from route params (props: true in router)
const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()

// Local state
const quantity = ref(1)

// Fetch product data
const { data, loading, error } = useFetch(`http://localhost:5000/api/products/${props.id}`)

// Computed property for stars
const productStars = computed(() => {
  return data.value ? '★'.repeat(Math.round(data.value.rating)) : ''
})

// Methods
const increaseQuantity = () => {
  if (data.value && quantity.value < data.value.stock) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const handleAddToCart = () => {
  if (data.value) {
    for (let i = 0; i < quantity.value; i++) {
      cartStore.addToCart(data.value)
    }
    alert(`Added ${quantity.value} ${data.value.name}(s) to cart!`)
  }
}

const handleBuyNow = () => {
  handleAddToCart()
  router.push('/cart')
}
</script>

<style scoped>
.product-detail-page {
  padding: 2rem 0;
  min-height: 100%;
}

.back-button {
  margin-bottom: 2rem;
}

.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
}

.product-detail-image {
  width: 100%;
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: var(--bg-light);
}

.product-detail-image img {
  width: 100%;
  height: auto;
  display: block;
}

.product-detail-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.product-detail-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
}

.product-rating-detail {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stars {
  color: #fbbf24;
  font-size: 1.25rem;
}

.product-detail-price {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-color);
  margin: 0;
}

.stock-info {
  font-size: 0.875rem;
  font-weight: 500;
}

.in-stock {
  color: var(--secondary-color);
}

.low-stock {
  color: #f59e0b;
}

.out-of-stock {
  color: var(--danger-color);
}

.product-detail-description {
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0;
}

.quantity-selector {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quantity-selector label {
  font-weight: 500;
}

.quantity-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.quantity-input {
  width: 80px;
  text-align: center;
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 0.375rem;
  font-size: 1rem;
}

.product-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.product-actions .btn {
  flex: 1;
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .product-detail-title {
    font-size: 1.5rem;
  }

  .product-detail-price {
    font-size: 1.5rem;
  }

  .product-actions {
    flex-direction: column;
  }
}
</style>
