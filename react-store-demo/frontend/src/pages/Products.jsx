import { useState, useEffect } from 'react';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import './Products.css';

/**
 * Products page with filtering and search
 * Demonstrates: Multiple state variables, useEffect with dependencies,
 * conditional rendering, event handlers
 */
const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const debouncedSearch = useDebounce(searchTerm, 500);

  // Build query parameters
  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (selectedCategory) params.append('category', selectedCategory);
    if (debouncedSearch) params.append('search', debouncedSearch);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    return params.toString();
  };

  const queryString = buildQueryString();
  const url = `http://localhost:5000/api/products${queryString ? `?${queryString}` : ''}`;

  const { data: products, loading, error } = useFetch(url);
  const { data: categories } = useFetch('http://localhost:5000/api/categories');

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
  };

  const hasActiveFilters = selectedCategory || searchTerm || minPrice || maxPrice;

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">Products</h1>

        <div className="filters-section">
          <SearchBar onSearch={setSearchTerm} />

          <div className="filters">
            <div className="filter-group">
              <label htmlFor="category">Category:</label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                <option value="">All Categories</option>
                {categories?.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="minPrice">Min Price:</label>
              <input
                id="minPrice"
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="$0"
                className="filter-input"
                min="0"
              />
            </div>

            <div className="filter-group">
              <label htmlFor="maxPrice">Max Price:</label>
              <input
                id="maxPrice"
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="$999"
                className="filter-input"
                min="0"
              />
            </div>

            {hasActiveFilters && (
              <button onClick={handleClearFilters} className="btn btn-secondary btn-sm">
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        )}

        {error && (
          <div className="error">
            Error loading products: {error}
          </div>
        )}

        {products && products.length === 0 && (
          <div className="no-results">
            <p>No products found matching your criteria.</p>
          </div>
        )}

        {products && products.length > 0 && (
          <>
            <p className="results-count">
              Showing {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-3">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Products;
