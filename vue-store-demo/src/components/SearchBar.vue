<template>
  <!--
    Search Bar Component
    Demonstrates: v-model, emit, computed, watchers
  -->
  <div class="search-bar">
    <!-- v-model creates two-way data binding -->
    <input
      type="text"
      placeholder="Search products..."
      v-model="searchTerm"
      class="search-input"
    />
    <!-- v-show is like v-if but uses display: none -->
    <button
      v-show="searchTerm"
      @click="clearSearch"
      class="clear-button"
      aria-label="Clear search"
    >
      ×
    </button>
  </div>
</template>

<script setup>
/**
 * Demonstrates: ref, watch, emit in Composition API
 */
import { ref, watch } from 'vue'

// Define emits (like props but for events going up to parent)
const emit = defineEmits(['search'])

const searchTerm = ref('')

// Watch for changes to searchTerm
// Vue's watch is like React's useEffect with dependencies
watch(searchTerm, (newValue) => {
  // Debounce logic could be added here
  // or use the useDebounce composable
  emit('search', newValue)
})

const clearSearch = () => {
  searchTerm.value = ''
}
</script>

<style scoped>
.search-bar {
  position: relative;
  width: 100%;
  max-width: 500px;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  padding-right: 2.5rem;
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  font-size: 1rem;
  outline: none;
  transition: all 0.2s;
}

.search-input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.clear-button {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-secondary);
  padding: 0.25rem 0.5rem;
  cursor: pointer;
  line-height: 1;
}

.clear-button:hover {
  color: var(--text-primary);
}
</style>
