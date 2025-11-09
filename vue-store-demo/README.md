# Vue Store Demo - Interview Preparation Project

A comprehensive e-commerce application built with Vue 3 and .NET Core, designed to demonstrate key Vue concepts for intermediate-level interviews.

## Table of Contents
- [Learning Objectives](#learning-objectives)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Key Vue Concepts Demonstrated](#key-vue-concepts-demonstrated)
- [Interview Topics Covered](#interview-topics-covered)
- [Code Examples and Explanations](#code-examples-and-explanations)
- [Vue vs React Comparison](#vue-vs-react-comparison)

---

## Learning Objectives

By studying and understanding this project, you will be able to:

1. **Vue 3 Composition API**
   - Use `setup()` and `<script setup>` syntax
   - Understand `ref` and `reactive` for reactive state
   - Use `computed` for derived state
   - Master `watch` and `watchEffect`

2. **Template Syntax & Directives**
   - Use `v-if`, `v-else`, `v-show` for conditional rendering
   - Use `v-for` for list rendering
   - Use `v-model` for two-way data binding
   - Use `v-bind` (`:`) and `v-on` (`@`) shorthands
   - Understand event modifiers (`.prevent`, `.stop`, etc.)

3. **Component Communication**
   - Pass data with props (`defineProps`)
   - Emit events to parent (`defineEmits`)
   - Use slots for content distribution (not shown but important)

4. **State Management with Pinia**
   - Create stores with setup syntax
   - Define state, getters, and actions
   - Access stores in components
   - Persist state to localStorage

5. **Vue Router**
   - Set up routing with `createRouter`
   - Create nested routes
   - Use route parameters (`:id`)
   - Navigate programmatically with `useRouter`
   - Access route params with props

6. **Composables**
   - Create reusable composition functions
   - Extract logic into composables
   - Use built-in composables (`useRoute`, `useRouter`)

7. **Lifecycle Hooks**
   - Understand `onMounted`, `onUnmounted`, etc.
   - Use lifecycle hooks in Composition API

8. **Reactivity System**
   - Understand Vue's reactivity fundamentals
   - Know when to use `ref` vs `reactive`
   - Use `.value` to access ref values
   - Understand deep reactivity

---

## Tech Stack

### Frontend
- **Vue 3** - Progressive JavaScript framework
- **Vue Router 4** - Official routing library
- **Pinia** - Official state management library
- **Vite** - Build tool and dev server
- **Composition API** - Modern way to write Vue components

### Backend
- **.NET 8 Core** - REST API (shared with React demo)
- **ASP.NET Core Web API** - Framework
- **Swagger** - API documentation

---

## Project Structure

```
vue-store-demo/
└── src/
    ├── composables/
    │   ├── useFetch.js              # Custom composable for data fetching
    │   ├── useLocalStorage.js       # Persist state to localStorage
    │   └── useDebounce.js           # Debounce reactive values
    │
    ├── stores/
    │   └── cart.js                  # Pinia store for cart state
    │
    ├── router/
    │   └── index.js                 # Vue Router configuration
    │
    ├── components/
    │   ├── Layout.vue               # App layout with nested routes
    │   ├── Navbar.vue               # Navigation with cart badge
    │   ├── Footer.vue               # Footer component
    │   ├── ProductCard.vue          # Reusable product card
    │   └── SearchBar.vue            # Search with v-model
    │
    ├── pages/
    │   ├── Home.vue                 # Home page
    │   ├── Products.vue             # Product listing with filters
    │   ├── ProductDetail.vue        # Single product view
    │   ├── Cart.vue                 # Shopping cart
    │   └── NotFound.vue             # 404 page
    │
    ├── assets/
    │   └── main.css                 # Global styles
    │
    ├── App.vue                      # Root component
    └── main.js                      # App entry point
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- .NET 8 SDK
- A code editor (VS Code recommended)

### Backend Setup (Same as React Demo)

1. Navigate to the React demo's backend directory:
   ```bash
   cd react-store-demo/backend/StoreAPI
   ```

2. Restore dependencies and run:
   ```bash
   dotnet restore
   dotnet run
   ```

3. The API will start at `http://localhost:5000`

### Frontend Setup

1. Navigate to the Vue frontend directory:
   ```bash
   cd vue-store-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The app will open at `http://localhost:3001`

### Verify Setup
- Backend: Visit `http://localhost:5000/api/products`
- Frontend: Visit `http://localhost:3001`

---

## Key Vue Concepts Demonstrated

### 1. Reactivity with ref and reactive

**Location:** Throughout components

```vue
<script setup>
import { ref, reactive } from 'vue'

// ref for primitive values
const count = ref(0)
const message = ref('Hello')

// reactive for objects
const user = reactive({
  name: 'John',
  age: 30
})

// Access ref values with .value
console.log(count.value) // 0
count.value++

// reactive objects don't need .value
console.log(user.name) // 'John'
</script>
```

**Interview Points:**
- `ref` creates a reactive reference (use for primitives, arrays)
- `reactive` creates a reactive object (use for objects)
- Must use `.value` to access/modify ref in `<script>`
- In templates, `.value` is automatically unwrapped
- Refs are tracked for reactivity updates

### 2. Computed Properties

**Location:** `src/stores/cart.js`, `src/pages/Home.vue`

```vue
<script setup>
import { ref, computed } from 'vue'

const items = ref([
  { name: 'Item 1', price: 10, quantity: 2 },
  { name: 'Item 2', price: 20, quantity: 1 }
])

// Computed property - cached and reactive
const total = computed(() => {
  return items.value.reduce((sum, item) => {
    return sum + (item.price * item.quantity)
  }, 0)
})

console.log(total.value) // 40
</script>

<template>
  <p>Total: ${{ total }}</p>
</template>
```

**Interview Points:**
- Computed properties are cached based on reactive dependencies
- Only re-compute when dependencies change
- Use for derived state or expensive calculations
- Better than methods for display logic
- Return a ref (access with `.value` in script)

### 3. Template Directives

**Location:** All `.vue` files

```vue
<template>
  <!-- v-if for conditional rendering -->
  <div v-if="isLoggedIn">Welcome!</div>
  <div v-else>Please log in</div>

  <!-- v-show (uses display: none) -->
  <div v-show="isVisible">Toggle me</div>

  <!-- v-for for lists (key required) -->
  <div v-for="item in items" :key="item.id">
    {{ item.name }}
  </div>

  <!-- v-model for two-way binding -->
  <input v-model="message" />

  <!-- v-bind shorthand with : -->
  <img :src="imageUrl" :alt="description" />

  <!-- v-on shorthand with @ -->
  <button @click="handleClick">Click me</button>

  <!-- Event modifiers -->
  <form @submit.prevent="onSubmit">
    <!-- .prevent is like e.preventDefault() -->
  </form>

  <!-- Multiple modifiers can be chained -->
  <button @click.stop.prevent="doSomething">
    Stop and Prevent
  </button>
</template>
```

**Interview Points:**
- `v-if` removes from DOM, `v-show` toggles CSS
- `v-for` requires unique `:key` for performance
- `v-model` creates two-way binding (syntactic sugar)
- `:` is shorthand for `v-bind`
- `@` is shorthand for `v-on`
- Event modifiers simplify common patterns

### 4. Component Props and Emits

**Location:** `src/components/ProductCard.vue`, `src/components/SearchBar.vue`

```vue
<!-- Child Component -->
<template>
  <div>
    <p>{{ title }}</p>
    <button @click="handleClick">Click</button>
  </div>
</template>

<script setup>
// Define props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  count: {
    type: Number,
    default: 0
  }
})

// Define emits
const emit = defineEmits(['update', 'delete'])

const handleClick = () => {
  emit('update', props.count + 1)
}
</script>

<!-- Parent Component -->
<template>
  <ChildComponent
    :title="pageTitle"
    :count="counter"
    @update="handleUpdate"
  />
</template>
```

**Interview Points:**
- Props pass data down from parent to child
- Emits send events up from child to parent
- Props are reactive and read-only
- Use `defineProps` in `<script setup>`
- Use `defineEmits` to declare events
- Type validation and defaults supported

### 5. Watchers

**Location:** `src/composables/useDebounce.js`, `src/components/SearchBar.vue`

```vue
<script setup>
import { ref, watch } from 'vue'

const searchTerm = ref('')
const results = ref([])

// Watch a single source
watch(searchTerm, (newValue, oldValue) => {
  console.log(`Search changed from ${oldValue} to ${newValue}`)
  fetchResults(newValue)
})

// Watch multiple sources
watch([firstName, lastName], ([newFirst, newLast]) => {
  console.log(`Name: ${newFirst} ${newLast}`)
})

// Watch with options
watch(
  searchTerm,
  (newValue) => {
    fetchResults(newValue)
  },
  {
    immediate: true, // Run immediately
    deep: true       // Watch nested properties
  }
)
</script>
```

**Interview Points:**
- `watch` runs when reactive data changes
- Like `useEffect` with dependencies in React
- Can watch single value or array of values
- `immediate: true` runs on mount
- `deep: true` for nested object watching
- Returns cleanup function

### 6. Composables

**Location:** `src/composables/`

```javascript
// useFetch.js
import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)

  const fetchData = async () => {
    try {
      loading.value = true
      const response = await fetch(url)
      data.value = await response.json()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  fetchData()

  return { data, loading, error, refetch: fetchData }
}

// Usage in component
<script setup>
import { useFetch } from '@/composables/useFetch'

const { data, loading, error } = useFetch('/api/products')
</script>
```

**Interview Points:**
- Composables are reusable composition functions
- Similar to React custom hooks
- Start with `use` prefix by convention
- Can use any Vue APIs inside
- Return reactive state and methods
- Enable logic reuse across components

### 7. Pinia Stores

**Location:** `src/stores/cart.js`

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref([])

  // Getters (computed)
  const itemCount = computed(() => {
    return items.value.reduce((total, item) => {
      return total + item.quantity
    }, 0)
  })

  // Actions
  const addItem = (product) => {
    items.value.push(product)
  }

  return { items, itemCount, addItem }
})

// Usage in component
<script setup>
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

// Access state
console.log(cartStore.items)

// Access getters
console.log(cartStore.itemCount)

// Call actions
cartStore.addItem(product)
</script>
```

**Interview Points:**
- Pinia is Vue's official state management
- Simpler than Vuex (predecessor)
- Setup stores use Composition API
- State is reactive automatically
- Getters are computed properties
- Actions can be sync or async
- TypeScript support out of the box

### 8. Vue Router

**Location:** `src/router/index.js`

```javascript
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

// In component
<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Access params
console.log(route.params.id)

// Navigate programmatically
router.push('/products')
router.back()
</script>

<template>
  <!-- Declarative navigation -->
  <router-link to="/products">Products</router-link>

  <!-- Render matched component -->
  <router-view />
</template>
```

**Interview Points:**
- `createRouter` configures routing
- `createWebHistory` uses HTML5 history mode
- Nested routes with children
- Route params with `:paramName`
- `props: true` passes params as props
- `useRouter` for navigation
- `useRoute` for route info
- `<router-link>` creates navigation links
- `<router-view>` renders matched component

---

## Interview Topics Covered

### Common Vue Interview Questions:

1. **What is the Vue Composition API?**
   - See: All components using `<script setup>`

2. **What's the difference between ref and reactive?**
   - See: Multiple examples throughout

3. **How does Vue's reactivity system work?**
   - See: Composables and state management examples

4. **What are computed properties and when should you use them?**
   - See: `cart.js`, `Home.vue`, `Cart.vue`

5. **What's the difference between v-if and v-show?**
   - See: Conditional rendering examples in pages

6. **How do you handle forms in Vue?**
   - See: `SearchBar.vue`, `Products.vue` (filters)

7. **What are composables and when would you create one?**
   - See: All files in `src/composables/`

8. **How does component communication work in Vue?**
   - See: Props in `ProductCard.vue`, Emits in `SearchBar.vue`

9. **What is Pinia and why use it over Vuex?**
   - See: `stores/cart.js`

10. **How do you handle side effects in Vue?**
    - See: Watchers and lifecycle hooks in composables

---

## Code Examples and Explanations

### Example 1: Two-Way Binding with v-model

```vue
<template>
  <!-- v-model on input -->
  <input v-model="name" />

  <!-- Equivalent to: -->
  <input
    :value="name"
    @input="name = $event.target.value"
  />

  <!-- v-model with modifiers -->
  <input v-model.number="age" />      <!-- Convert to number -->
  <input v-model.trim="username" />   <!-- Trim whitespace -->
  <input v-model.lazy="description" /> <!-- Update on change, not input -->
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const age = ref(0)
const username = ref('')
const description = ref('')
</script>
```

### Example 2: Lifecycle Hooks

```vue
<script setup>
import { ref, onMounted, onUnmounted, onUpdated } from 'vue'

const data = ref(null)

// Runs after component is mounted
onMounted(() => {
  console.log('Component mounted')
  fetchData()
})

// Runs before component is unmounted
onUnmounted(() => {
  console.log('Component unmounted')
  // Cleanup: remove event listeners, cancel requests, etc.
})

// Runs after any reactive update
onUpdated(() => {
  console.log('Component updated')
})
</script>
```

### Example 3: Template Refs

```vue
<template>
  <input ref="inputElement" />
  <button @click="focusInput">Focus</button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Create a template ref
const inputElement = ref(null)

const focusInput = () => {
  // Access DOM element
  inputElement.value.focus()
}

onMounted(() => {
  // inputElement.value now contains the DOM element
  console.log(inputElement.value)
})
</script>
```

---

## Vue vs React Comparison

| Feature | Vue 3 | React |
|---------|-------|-------|
| **State** | `ref()`, `reactive()` | `useState()` |
| **Derived State** | `computed()` | `useMemo()` |
| **Side Effects** | `watch()`, `watchEffect()` | `useEffect()` |
| **Lifecycle** | `onMounted()`, etc. | `useEffect()` |
| **Custom Logic** | Composables | Custom Hooks |
| **Global State** | Pinia | Context API / Redux |
| **Routing** | Vue Router | React Router |
| **Templates** | Template syntax | JSX |
| **Two-way Binding** | `v-model` | Value + onChange |
| **Conditionals** | `v-if`, `v-show` | `&&`, ternary |
| **Lists** | `v-for` | `.map()` |
| **Class Binding** | `:class` | className |
| **Event Handling** | `@click` | onClick |

### Key Differences:

1. **Templates vs JSX**
   - Vue uses HTML-like templates
   - React uses JSX (JavaScript with XML syntax)

2. **Reactivity**
   - Vue has built-in reactivity system
   - React requires explicit state setters

3. **Two-Way Binding**
   - Vue has `v-model` for two-way binding
   - React uses controlled components

4. **Learning Curve**
   - Vue is often considered easier for beginners
   - React requires more JavaScript knowledge

5. **File Structure**
   - Vue uses Single File Components (.vue)
   - React uses .jsx or .tsx files

---

## Common Pitfalls and Solutions

### 1. Forgetting .value with refs

```javascript
// ❌ Bad - missing .value
const count = ref(0)
count++ // Doesn't work!

// ✅ Good
const count = ref(0)
count.value++ // Correct

// Note: In templates, .value is automatic
<template>
  <p>{{ count }}</p> <!-- No .value needed -->
</template>
```

### 2. Losing Reactivity with Destructuring

```javascript
// ❌ Bad - loses reactivity
const { items } = useCartStore()
items.value.push(newItem) // Won't be reactive!

// ✅ Good - keep the store reference
const cartStore = useCartStore()
cartStore.items.push(newItem)

// Or use storeToRefs for reactive destructuring
import { storeToRefs } from 'pinia'
const { items } = storeToRefs(useCartStore())
```

### 3. Not Using Keys in v-for

```vue
<!-- ❌ Bad - no key -->
<div v-for="item in items">
  {{ item.name }}
</div>

<!-- ✅ Good - unique key -->
<div v-for="item in items" :key="item.id">
  {{ item.name }}
</div>
```

---

## Study Resources

### Official Documentation
- [Vue 3 Official Guide](https://vuejs.org/guide/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Composition API FAQ](https://vuejs.org/guide/extras/composition-api-faq.html)

### Video Courses
- Vue Mastery
- Vue School
- YouTube: "Vue 3 Composition API" tutorials

### Practice
- [Vue Interview Questions](https://github.com/sudheerj/vuejs-interview-questions)
- Build your own project using these concepts

---

## Next Steps

Want to enhance this project? Try adding:

1. **Transitions** - Vue's `<Transition>` component
2. **Suspense** - Async component loading
3. **Teleport** - Render content elsewhere in DOM
4. **Provide/Inject** - Dependency injection
5. **Custom Directives** - Create your own `v-` directives
6. **TypeScript** - Add type safety
7. **Vitest** - Unit testing
8. **Vueuse** - Collection of composition utilities

---

## Questions to Ask Yourself

1. When should you use `ref` vs `reactive`?
2. What's the difference between `watch` and `computed`?
3. How does Vue track reactive dependencies?
4. When would you create a composable?
5. How does `v-model` work under the hood?
6. What's the difference between `v-if` and `v-show`?
7. How do you prevent memory leaks in watchers?
8. Why do we need keys in `v-for`?
9. How does Pinia differ from Vuex?
10. When should you use Pinia vs composables for state?

Good luck with your Vue interview preparation!
