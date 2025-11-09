import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Cart Store using Pinia
 * Demonstrates: Pinia store, ref, computed, state management
 *
 * Pinia is Vue's official state management library (successor to Vuex)
 * This uses the Composition API style (setup stores)
 */
export const useCartStore = defineStore('cart', () => {
  // State (using ref for primitive/arrays, reactive for objects)
  const items = ref([])

  // Load cart from localStorage on initialization
  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem('vue-cart')
      if (savedCart) {
        items.value = JSON.parse(savedCart)
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error)
    }
  }

  // Save cart to localStorage
  const saveCart = () => {
    try {
      localStorage.setItem('vue-cart', JSON.stringify(items.value))
    } catch (error) {
      console.error('Error saving cart to localStorage:', error)
    }
  }

  // Getters (computed properties)
  // Computed values are cached and only recalculate when dependencies change
  const cartCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  // Actions (methods that modify state)
  const addToCart = (product) => {
    const existingItem = items.value.find(item => item.id === product.id)

    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }

    saveCart()
  }

  const removeFromCart = (productId) => {
    items.value = items.value.filter(item => item.id !== productId)
    saveCart()
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    const item = items.value.find(item => item.id === productId)
    if (item) {
      item.quantity = quantity
      saveCart()
    }
  }

  const clearCart = () => {
    items.value = []
    saveCart()
  }

  // Initialize cart
  loadCart()

  // Return state, getters, and actions
  return {
    // State
    items,
    // Getters
    cartCount,
    cartTotal,
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
