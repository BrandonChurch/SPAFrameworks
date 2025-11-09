# Vue vs React: Side-by-Side Comparison

This guide compares the React and Vue implementations of the store demo to help you understand both frameworks.

## Project Overview

Both projects implement the same e-commerce store with:
- Product listing with search and filters
- Product detail pages
- Shopping cart functionality
- State persistence to localStorage
- Routing and navigation

---

## 1. State Management

### React (useState)

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

### Vue (ref)

```vue
<template>
  <div>
    <p>Count: {{ count }}</p>
    <button @click="count++">
      Increment
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>
```

**Key Differences:**
- React: Call setter function to update state
- Vue: Directly mutate ref.value (reactivity is automatic)
- React: Uses JSX for templates
- Vue: Uses HTML-like templates

---

## 2. Component Structure

### React Component

```jsx
// ProductCard.jsx
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleClick = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <button onClick={handleClick}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
```

### Vue Component

```vue
<!-- ProductCard.vue -->
<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <button @click="handleClick">Add to Cart</button>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

const handleClick = () => {
  cartStore.addToCart(props.product)
}
</script>

<style scoped>
.product-card {
  /* Scoped styles */
}
</style>
```

**Key Differences:**
- React: Single file with JSX
- Vue: Single File Component with template, script, and style sections
- React: Props passed directly to function
- Vue: Props defined with `defineProps`
- Vue: Built-in scoped styling

---

## 3. Conditional Rendering

### React

```jsx
function ProductStatus({ stock }) {
  return (
    <>
      {stock > 10 && <span>In Stock</span>}
      {stock > 0 && stock <= 10 && <span>Low Stock</span>}
      {stock === 0 && <span>Out of Stock</span>}
    </>
  );
}
```

### Vue

```vue
<template>
  <span v-if="stock > 10">In Stock</span>
  <span v-else-if="stock > 0">Low Stock</span>
  <span v-else>Out of Stock</span>
</template>

<script setup>
const props = defineProps({
  stock: Number
})
</script>
```

**Key Differences:**
- React: JavaScript expressions with `&&` and ternary operators
- Vue: Directives (`v-if`, `v-else-if`, `v-else`)
- Vue: More declarative and HTML-like

---

## 4. List Rendering

### React

```jsx
function ProductList({ products }) {
  return (
    <div>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}
```

### Vue

```vue
<template>
  <div>
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  products: Array
})
</script>
```

**Key Differences:**
- React: Use `.map()` array method
- Vue: Use `v-for` directive
- Both require unique `:key` / `key` prop

---

## 5. Form Handling

### React (Controlled Component)

```jsx
function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      value={value}
      onChange={handleChange}
    />
  );
}
```

### Vue (v-model)

```vue
<template>
  <input
    type="text"
    v-model="value"
    @input="emit('search', value)"
  />
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const value = ref('')
</script>
```

**Key Differences:**
- React: Manual two-way binding with value + onChange
- Vue: Automatic two-way binding with `v-model`
- Vue: Built-in directive for forms

---

## 6. Side Effects

### React (useEffect)

```jsx
import { useState, useEffect } from 'react';

function DataFetcher({ url }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(url);
      const result = await response.json();
      setData(result);
      setLoading(false);
    };

    fetchData();

    // Cleanup function
    return () => {
      // Cancel requests, remove listeners, etc.
    };
  }, [url]); // Re-run when url changes

  return <div>{loading ? 'Loading...' : data}</div>;
}
```

### Vue (watch)

```vue
<template>
  <div>{{ loading ? 'Loading...' : data }}</div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  url: String
})

const data = ref(null)
const loading = ref(true)

const fetchData = async () => {
  loading.value = true
  const response = await fetch(props.url)
  const result = await response.json()
  data.value = result
  loading.value = false
}

watch(() => props.url, fetchData, { immediate: true })

// Cleanup happens automatically when component unmounts
</script>
```

**Key Differences:**
- React: `useEffect` for all side effects
- Vue: `watch` for reactive side effects, `onMounted` for lifecycle
- React: Dependency array explicit
- Vue: Watch automatically tracks dependencies

---

## 7. Computed/Derived State

### React (useMemo)

```jsx
import { useMemo } from 'react';

function Cart({ items }) {
  const total = useMemo(() => {
    return items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }, [items]);

  return <div>Total: ${total.toFixed(2)}</div>;
}
```

### Vue (computed)

```vue
<template>
  <div>Total: ${{ total.toFixed(2) }}</div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: Array
})

const total = computed(() => {
  return props.items.reduce((sum, item) => {
    return sum + (item.price * item.quantity)
  }, 0)
})
</script>
```

**Key Differences:**
- React: `useMemo` for optimization
- Vue: `computed` is the standard way
- Vue: Computed is more integrated into the framework

---

## 8. Global State Management

### React (Context API)

```jsx
// CartContext.jsx
import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <CartContext.Provider value={{ items: state.items, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};

// Usage in component
import { useCart } from './CartContext';

function Component() {
  const { items, addToCart } = useCart();
  // ...
}
```

### Vue (Pinia)

```javascript
// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const itemCount = computed(() => {
    return items.value.reduce((total, item) => {
      return total + item.quantity
    }, 0)
  })

  const addToCart = (product) => {
    items.value.push(product)
  }

  return { items, itemCount, addToCart }
})

// Usage in component
<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>
```

**Key Differences:**
- React: Context API built-in, or use Redux
- Vue: Pinia is the official solution
- Pinia: More straightforward setup
- Pinia: Better TypeScript support

---

## 9. Routing

### React (React Router)

```jsx
// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Using router in component
import { useParams, useNavigate } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const goBack = () => navigate(-1);

  return <div>Product {id}</div>;
}
```

### Vue (Vue Router)

```javascript
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        { path: '', component: Home },
        { path: 'products/:id', component: ProductDetail, props: true }
      ]
    }
  ]
})

// Using router in component
<script setup>
import { useRouter, useRoute } from 'vue-router'

const props = defineProps({
  id: String
})

const router = useRouter()

const goBack = () => router.back()
</script>
```

**Key Differences:**
- React: JSX-based route configuration
- Vue: Object-based route configuration
- Vue: Can pass route params as props directly
- Similar navigation APIs

---

## 10. Custom Hooks / Composables

### React (Custom Hook)

```jsx
// useFetch.js
import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

// Usage
const { data, loading, error } = useFetch('/api/products');
```

### Vue (Composable)

```javascript
// useFetch.js
import { ref, watch } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)

  const fetchData = async () => {
    try {
      loading.value = true
      const response = await fetch(url)
      const result = await response.json()
      data.value = result
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  watch(() => url, fetchData, { immediate: true })

  return { data, loading, error }
}

// Usage
const { data, loading, error } = useFetch('/api/products')
```

**Key Differences:**
- Very similar concept in both frameworks
- React: Custom hooks with `use` prefix
- Vue: Composables with `use` prefix
- Vue: Explicit watch for reactivity

---

## Quick Reference Table

| Feature | React | Vue |
|---------|-------|-----|
| **State** | `useState()` | `ref()` / `reactive()` |
| **Computed** | `useMemo()` | `computed()` |
| **Side Effects** | `useEffect()` | `watch()` / `watchEffect()` |
| **Lifecycle** | `useEffect()` | `onMounted()`, etc. |
| **Props** | Function parameters | `defineProps()` |
| **Events** | Callback props | `defineEmits()` |
| **Conditionals** | `&&`, ternary | `v-if`, `v-show` |
| **Lists** | `.map()` | `v-for` |
| **Forms** | value + onChange | `v-model` |
| **Styling** | className, CSS-in-JS | class, scoped styles |
| **Global State** | Context API / Redux | Pinia |
| **Routing** | React Router | Vue Router |

---

## When to Choose Which?

### Choose React When:
- You prefer JavaScript-centric approach (JSX)
- You want more flexibility in structure
- Large ecosystem and job market important
- Working with React Native for mobile

### Choose Vue When:
- You prefer template-based approach
- You want a gentler learning curve
- You like official solutions (Pinia, Vue Router)
- You want built-in directives and features

---

## Learning Path Suggestion

### If You Know React, Learning Vue:
1. Start with templates (like HTML)
2. Learn `ref` and `reactive` (like useState)
3. Understand `computed` (like useMemo)
4. Learn `watch` (like useEffect)
5. Study composables (like custom hooks)
6. Learn Pinia (simpler than Redux)

### If You Know Vue, Learning React:
1. Start with JSX (JavaScript with XML)
2. Learn `useState` (like ref)
3. Understand `useMemo` (like computed)
4. Learn `useEffect` (like watch + lifecycle)
5. Study custom hooks (like composables)
6. Learn Context API or Redux (like Pinia)

---

## Summary

Both frameworks are excellent choices for building modern web applications. The concepts are similar, but the syntax and approach differ:

- **React**: More JavaScript-centric, flexible, explicit
- **Vue**: More template-centric, opinionated, declarative

Understanding both makes you a better developer regardless of which you use!
