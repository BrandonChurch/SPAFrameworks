<template>
  <!--
    Products Page with Filtering
    Demonstrates: Multiple reactive refs, computed, watch, v-model
  -->
  <div class="products-page">
    <div class="container">
      <h1 class="page-title">Products</h1>

      <div class="filters-section">
        <!-- Component with event handling -->
        <SearchBar @search="handleSearch" />

        <div class="filters">
          <!-- v-model on select creates two-way binding -->
          <div class="filter-group">
            <label for="category">Category:</label>
            <select
              id="category"
              v-model="selectedCategory"
              class="filter-select"
            >
              <option value="">All Categories</option>
              <option
                v-for="cat in categories"
                :key="cat.id"
                :value="cat.name"
              >
                {{ cat.name }}
              </option>
            </select>
          </div>

          <div class="filter-group">
            <label for="minPrice">Min Price:</label>
            <!-- v-model with number modifier -->
            <input
              id="minPrice"
              type="number"
              v-model.number="minPrice"
              placeholder="$0"
              class="filter-input"
              min="0"
            />
          </div>

          <div class="filter-group">
            <label for="maxPrice">Max Price:</label>
            <input
              id="maxPrice"
              type="number"
              v-model.number="maxPrice"
              placeholder="$999"
              class="filter-input"
              min="0"
            />
          </div>

          <!-- Computed property for conditional rendering -->
          <button
            v-if="hasActiveFilters"
            @click="clearFilters"
            class="btn btn-secondary btn-sm"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="error">
        Error loading products: {{ error }}
      </div>

      <!-- Empty state -->
      <div v-else-if="data && data.length === 0" class="no-results">
        <p>No products found matching your criteria.</p>
      </div>

      <!-- Products grid -->
      <div v-else-if="data">
        <p class="results-count">
          Showing {{ data.length }} product{{ data.length !== 1 ? 's' : '' }}
        </p>
        <div class="grid grid-cols-3">
          <ProductCard
            v-for="product in data"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Demonstrates: Reactive state, computed, watch, URL building
 */
import { ref, computed, watch } from 'vue'
import { useFetch } from '../composables/useFetch'
import ProductCard from '../components/ProductCard.vue'
import SearchBar from '../components/SearchBar.vue'

// Reactive state with ref
const selectedCategory = ref('')
const searchTerm = ref('')
const minPrice = ref('')
const maxPrice = ref('')

// Build API URL based on filters
const apiUrl = computed(() => {
  const params = new URLSearchParams()
  if (selectedCategory.value) params.append('category', selectedCategory.value)
  if (searchTerm.value) params.append('search', searchTerm.value)
  if (minPrice.value) params.append('minPrice', minPrice.value)
  if (maxPrice.value) params.append('maxPrice', maxPrice.value)

  const queryString = params.toString()
  return `http://localhost:5000/api/products${queryString ? `?${queryString}` : ''}`
})

// Fetch products - will re-fetch when apiUrl changes
const { data, loading, error } = useFetch(apiUrl)

// Fetch categories separately
const { data: categories } = useFetch('http://localhost:5000/api/categories')

// Computed property for checking active filters
const hasActiveFilters = computed(() => {
  return selectedCategory.value || searchTerm.value || minPrice.value || maxPrice.value
})

// Event handler
const handleSearch = (value) => {
  searchTerm.value = value
}

const clearFilters = () => {
  selectedCategory.value = ''
  searchTerm.value = ''
  minPrice.value = ''
  maxPrice.value = ''
}
</script>

<style scoped>
.products-page {
  padding: 2rem 0;
  min-height: 100%;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 2rem 0;
}

.filters-section {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  margin-bottom: 2rem;
}

.filters {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;
  align-items: flex-end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 150px;
}

.filter-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.filter-select,
.filter-input {
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 0.375rem;
  font-size: 0.875rem;
  outline: none;
  transition: all 0.2s;
}

.filter-select:focus,
.filter-input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.results-count {
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.no-results {
  text-align: center;
  padding: 3rem;
  color: var(--text-secondary);
}

.no-results p {
  font-size: 1.125rem;
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    min-width: 100%;
  }
}
</style>
