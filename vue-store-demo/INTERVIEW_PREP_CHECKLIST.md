# Vue 3 Interview Preparation Checklist

Use this checklist to ensure you understand all the key Vue concepts in this project.

## Core Vue 3 Concepts

### 1. Composition API Fundamentals
- [ ] Understand `<script setup>` syntax
- [ ] Know how to use `setup()` function
- [ ] Understand the benefits over Options API
- [ ] Can explain when to use each API style

**Files to study:** All `.vue` files

**Practice Question:** "What are the advantages of Composition API over Options API?"

### 2. Reactivity - ref and reactive
- [ ] Understand when to use `ref` vs `reactive`
- [ ] Know how to access ref values with `.value`
- [ ] Understand automatic unwrapping in templates
- [ ] Can explain Vue's reactivity system

**Files to study:** All composables, `cart.js`, component scripts

**Practice Question:** "What's the difference between `ref` and `reactive`?"

### 3. Computed Properties
- [ ] Can create computed properties
- [ ] Understand computed vs methods
- [ ] Know that computed are cached
- [ ] Can use computed for derived state

**Files to study:** `cart.js` (cartCount, cartTotal), `Home.vue`, `Cart.vue`

**Practice Question:** "Why use computed instead of a method?"

### 4. Watchers
- [ ] Can watch single reactive source
- [ ] Can watch multiple sources
- [ ] Understand watch options (immediate, deep)
- [ ] Know when to use watch vs computed

**Files to study:** `useFetch.js`, `useLocalStorage.js`, `SearchBar.vue`

**Practice Question:** "What's the difference between watch and computed?"

### 5. Template Directives
- [ ] Understand `v-if`, `v-else-if`, `v-else`
- [ ] Know difference between `v-if` and `v-show`
- [ ] Can use `v-for` with `:key`
- [ ] Master `v-model` for two-way binding
- [ ] Know `v-bind` (`:`) and `v-on` (`@`) shorthands
- [ ] Can use event modifiers (`.prevent`, `.stop`)

**Files to study:** All `.vue` files, especially `Products.vue`, `Cart.vue`

**Practice Question:** "When should you use v-if vs v-show?"

### 6. Component Props
- [ ] Can define props with `defineProps`
- [ ] Understand prop validation
- [ ] Know props are read-only
- [ ] Can use props in templates and script

**Files to study:** `ProductCard.vue`, `ProductDetail.vue`

**Practice Question:** "How do you validate props in Vue 3?"

### 7. Component Events
- [ ] Can emit events with `defineEmits`
- [ ] Understand parent-child communication
- [ ] Can pass data with events
- [ ] Know naming conventions for events

**Files to study:** `SearchBar.vue`

**Practice Question:** "How does child-to-parent communication work in Vue?"

### 8. Composables
- [ ] Can create composable functions
- [ ] Understand composable naming convention
- [ ] Know when to extract logic to composable
- [ ] Can use composables in components

**Files to study:** `src/composables/useFetch.js`, `useLocalStorage.js`, `useDebounce.js`

**Practice Question:** "What are composables and when should you create one?"

### 9. Pinia Store
- [ ] Can create a Pinia store with setup syntax
- [ ] Understand state, getters, actions
- [ ] Can access store in components
- [ ] Know how to use `storeToRefs`

**Files to study:** `stores/cart.js`, usage in `Navbar.vue`, `ProductCard.vue`, `Cart.vue`

**Practice Question:** "What are the benefits of Pinia over Vuex?"

### 10. Vue Router
- [ ] Can configure routes
- [ ] Understand nested routes
- [ ] Can use route parameters
- [ ] Know how to navigate programmatically
- [ ] Understand `<router-link>` and `<router-view>`

**Files to study:** `router/index.js`, all page components

**Practice Question:** "How do you pass route params as props?"

## Advanced Concepts

### 11. Lifecycle Hooks
- [ ] Understand `onMounted`, `onUnmounted`
- [ ] Know `onUpdated`, `onBeforeMount`, etc.
- [ ] Can use lifecycle hooks in Composition API
- [ ] Understand when each hook runs

**Files to study:** Composables with mount/unmount logic

**Practice Question:** "What lifecycle hooks are available in Composition API?"

### 12. Template Refs
- [ ] Can create template refs with `ref()`
- [ ] Understand when refs are populated
- [ ] Can access DOM elements
- [ ] Know how to use refs with v-for

**Practice Question:** "How do you access DOM elements in Vue 3?"

### 13. Scoped Styles
- [ ] Understand `<style scoped>`
- [ ] Know how scoped styles work
- [ ] Can use deep selectors when needed

**Files to study:** All `.vue` component styles

### 14. Dynamic Classes and Styles
- [ ] Can bind classes with `:class`
- [ ] Can bind inline styles with `:style`
- [ ] Understand object and array syntax

## Common Interview Questions

### Beginner Level
- [ ] What is Vue?
- [ ] What is the Virtual DOM?
- [ ] What are Single File Components?
- [ ] What is the Composition API?
- [ ] What are directives?

### Intermediate Level
- [ ] Explain Vue's reactivity system
- [ ] What's the difference between ref and reactive?
- [ ] How does v-model work?
- [ ] What are composables?
- [ ] How do you handle forms in Vue?
- [ ] Explain component communication
- [ ] What are computed properties?

### Advanced Level
- [ ] How does Vue's reactivity tracking work?
- [ ] When would you use Pinia vs composables?
- [ ] How do you optimize Vue performance?
- [ ] What are provide/inject?
- [ ] How do you handle async components?
- [ ] What are custom directives?

## Coding Challenges

Practice implementing these features:

### Challenge 1: Add Product Sorting
Add a sort dropdown to the Products page
- **Concepts:** v-model, computed, array methods

### Challenge 2: Add Product Comparison
Let users select products to compare side-by-side
- **Concepts:** Pinia store, refs, computed

### Challenge 3: Add Product Reviews
Display and add reviews for products
- **Concepts:** v-for, forms, emits, local state

### Challenge 4: Add Favorites/Wishlist
Create a wishlist feature with Pinia
- **Concepts:** Pinia store, localStorage, composables

### Challenge 5: Add Transitions
Animate route changes and list updates
- **Concepts:** `<Transition>`, CSS transitions

## Study Plan

### Day 1-2: Reactivity Fundamentals
- Study ref and reactive
- Understand .value usage
- Practice creating reactive state

### Day 3-4: Template Syntax
- Master all directives
- Practice v-for and :key
- Understand v-model

### Day 5-6: Composition API
- Study composables in depth
- Create your own composables
- Understand computed and watch

### Day 7-8: Pinia and Routing
- Master Pinia store setup
- Study Vue Router configuration
- Practice navigation

### Day 9-10: Integration
- Trace data flow through the app
- Practice explaining concepts
- Compare with React if you know it

## Pre-Interview Checklist

Before your interview:

- [ ] Can explain every Vue concept used
- [ ] Understand the reactivity system
- [ ] Know when to use ref vs reactive
- [ ] Comfortable with template syntax
- [ ] Can create composables from scratch
- [ ] Understand Pinia vs local state
- [ ] Can set up Vue Router
- [ ] Practiced explaining code out loud
- [ ] Can implement a feature from scratch
- [ ] Reviewed common interview questions

## Code Reading Exercise

Pick a feature and trace its complete flow:

Example: "Add to Cart" feature
1. User clicks button in `ProductCard.vue`
2. Calls `cartStore.addToCart()` from Pinia
3. Store's `addToCart` action runs
4. Reactive state `items` is updated
5. All components using the store re-render
6. `Navbar.vue` shows updated cart count (computed)
7. Changes saved to localStorage via watch

Practice this with:
- [ ] Search products
- [ ] Filter by category
- [ ] View product details
- [ ] Update cart quantity
- [ ] Clear cart

## Comparison Exercise

If you know React, compare concepts:

- [ ] ref/reactive vs useState
- [ ] computed vs useMemo
- [ ] watch vs useEffect
- [ ] composables vs custom hooks
- [ ] Pinia vs Context/Redux
- [ ] v-model vs controlled components
- [ ] Templates vs JSX

## Resources

### Must Read
- [Vue 3 Documentation](https://vuejs.org/)
- [Composition API Guide](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Guide](https://router.vuejs.org/)

### Video Resources
- Vue Mastery - Composition API course
- Vue School tutorials
- "Vue 3 Composition API" on YouTube

### Practice
- [Vue Interview Questions](https://github.com/sudheerj/vuejs-interview-questions)
- Build features in this project
- Create your own Vue app

## Final Tips

1. **Understand, don't memorize** - Know why, not just how
2. **Practice the Composition API** - It's the modern way
3. **Compare with Options API** - Know both styles
4. **Build something** - Modify this project
5. **Read Vue source code** - Understand internals
6. **Explain out loud** - Practice verbalizing concepts
7. **Learn the ecosystem** - Pinia, Vue Router, Vite
8. **Debug intentionally** - Break things to learn

## Quick Reference Card

Keep this handy during study:

```javascript
// Reactivity
const count = ref(0)           // Primitive
const user = reactive({})      // Object

// Computed
const double = computed(() => count.value * 2)

// Watch
watch(count, (newVal, oldVal) => {})

// Lifecycle
onMounted(() => {})
onUnmounted(() => {})

// Props & Emits
const props = defineProps(['name'])
const emit = defineEmits(['update'])

// Router
const router = useRouter()
const route = useRoute()

// Pinia
const store = useMyStore()
const { state } = storeToRefs(store)
```

Good luck with your Vue interview!
