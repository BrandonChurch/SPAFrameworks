<template>
  <!--
    Shopping Cart Page
    Demonstrates: Pinia store usage, computed, v-for, methods
  -->
  <div class="cart-page">
    <div class="container">
      <!-- Empty cart state -->
      <template v-if="cartStore.items.length === 0">
        <h1 class="page-title">Shopping Cart</h1>
        <div class="empty-cart">
          <p>Your cart is empty</p>
          <router-link to="/products" class="btn btn-primary">
            Continue Shopping
          </router-link>
        </div>
      </template>

      <!-- Cart with items -->
      <template v-else>
        <div class="cart-header">
          <h1 class="page-title">Shopping Cart</h1>
          <button @click="cartStore.clearCart" class="btn btn-danger btn-sm">
            Clear Cart
          </button>
        </div>

        <div class="cart-content">
          <div class="cart-items">
            <!-- v-for with index -->
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="cart-item"
            >
              <img
                :src="item.imageUrl"
                :alt="item.name"
                class="cart-item-image"
              />

              <div class="cart-item-info">
                <router-link
                  :to="`/products/${item.id}`"
                  class="cart-item-name"
                >
                  {{ item.name }}
                </router-link>
                <p class="cart-item-category">{{ item.category }}</p>
                <p class="cart-item-price">${{ item.price.toFixed(2) }}</p>
              </div>

              <div class="cart-item-controls">
                <div class="quantity-controls">
                  <button
                    @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                    class="btn btn-secondary btn-sm"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span class="quantity-display">{{ item.quantity }}</span>
                  <button
                    @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                    class="btn btn-secondary btn-sm"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  @click="cartStore.removeFromCart(item.id)"
                  class="btn btn-danger btn-sm"
                >
                  Remove
                </button>
              </div>

              <div class="cart-item-total">
                ${{ (item.price * item.quantity).toFixed(2) }}
              </div>
            </div>
          </div>

          <!-- Cart summary -->
          <div class="cart-summary">
            <h2>Order Summary</h2>

            <div class="summary-row">
              <span>Subtotal:</span>
              <span>${{ cartStore.cartTotal.toFixed(2) }}</span>
            </div>

            <div class="summary-row">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>

            <div class="summary-row">
              <span>Tax (estimated):</span>
              <span>${{ taxAmount }}</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-row summary-total">
              <span>Total:</span>
              <span>${{ totalWithTax }}</span>
            </div>

            <button class="btn btn-primary btn-lg checkout-button">
              Proceed to Checkout
            </button>

            <router-link to="/products" class="continue-shopping">
              Continue Shopping
            </router-link>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
/**
 * Demonstrates: Pinia store, computed properties, template ref
 */
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

// Computed properties based on store state
const taxAmount = computed(() => {
  return (cartStore.cartTotal * 0.1).toFixed(2)
})

const totalWithTax = computed(() => {
  return (cartStore.cartTotal * 1.1).toFixed(2)
})
</script>

<style scoped>
.cart-page {
  padding: 2rem 0;
  min-height: 100%;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
}

.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
}

.empty-cart p {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin: 0 0 2rem 0;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto;
  gap: 1.5rem;
  align-items: center;
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
}

.cart-item-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 0.375rem;
  background-color: var(--bg-light);
}

.cart-item-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cart-item-name {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
}

.cart-item-name:hover {
  color: var(--primary-color);
}

.cart-item-category {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
}

.cart-item-price {
  font-size: 1rem;
  font-weight: 500;
  color: var(--primary-color);
  margin: 0;
}

.cart-item-controls {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
}

.quantity-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.quantity-display {
  min-width: 30px;
  text-align: center;
  font-weight: 500;
}

.cart-item-total {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  min-width: 100px;
  text-align: right;
}

.cart-summary {
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.cart-summary h2 {
  font-size: 1.5rem;
  margin: 0 0 1.5rem 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  color: var(--text-secondary);
}

.summary-divider {
  border-top: 2px solid var(--border-color);
  margin: 1.5rem 0;
}

.summary-total {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.checkout-button {
  width: 100%;
  margin-top: 1.5rem;
}

.continue-shopping {
  display: block;
  text-align: center;
  margin-top: 1rem;
  color: var(--primary-color);
  text-decoration: none;
  font-size: 0.875rem;
}

.continue-shopping:hover {
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-summary {
    position: static;
  }
}

@media (max-width: 640px) {
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
  }

  .cart-item-image {
    width: 80px;
    height: 80px;
  }

  .cart-item-controls,
  .cart-item-total {
    grid-column: 1 / -1;
    text-align: left;
  }

  .cart-item-controls {
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
