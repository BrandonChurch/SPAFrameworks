import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import ProductCard from '../components/ProductCard';
import './Home.css';

/**
 * Home page component
 * Demonstrates: useFetch custom hook, conditional rendering, mapping over arrays
 */
const Home = () => {
  const { data: products, loading, error } = useFetch('http://localhost:5000/api/products');

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Welcome to React Store</h1>
          <p className="hero-subtitle">
            A demonstration of React concepts for intermediate-level interviews
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Browse Products
          </Link>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>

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

          {products && (
            <div className="grid grid-cols-4">
              {products.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">React Concepts Covered</h2>
          <div className="grid grid-cols-3">
            <div className="feature-card">
              <h3>State Management</h3>
              <p>useState, useReducer, and Context API for global state</p>
            </div>
            <div className="feature-card">
              <h3>Hooks</h3>
              <p>Custom hooks like useFetch, useLocalStorage, useDebounce</p>
            </div>
            <div className="feature-card">
              <h3>Routing</h3>
              <p>React Router with BrowserRouter, Routes, and nested routes</p>
            </div>
            <div className="feature-card">
              <h3>Data Fetching</h3>
              <p>Async operations with fetch API and loading states</p>
            </div>
            <div className="feature-card">
              <h3>Component Patterns</h3>
              <p>Reusable components, props, and component composition</p>
            </div>
            <div className="feature-card">
              <h3>Side Effects</h3>
              <p>useEffect for data fetching, localStorage, and cleanup</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
