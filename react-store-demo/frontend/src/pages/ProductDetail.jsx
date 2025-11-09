import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

/**
 * Product detail page
 * Demonstrates: useParams, useNavigate, conditional rendering,
 * event handlers, working with Context
 */
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const { data: product, loading, error } = useFetch(`http://localhost:5000/api/products/${id}`);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    // Show success message (in a real app, you might use a toast notification)
    alert(`Added ${quantity} ${product.name}(s) to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">Error loading product: {error}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container">
        <div className="error">Product not found</div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>

        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.imageUrl} alt={product.name} />
          </div>

          <div className="product-detail-info">
            <span className="badge badge-primary">{product.category}</span>
            <h1 className="product-detail-title">{product.name}</h1>

            <div className="product-rating-detail">
              <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
              <span className="rating-text">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="product-detail-price">${product.price.toFixed(2)}</p>

            <div className="stock-info">
              {product.stock > 10 ? (
                <span className="in-stock">In Stock ({product.stock} available)</span>
              ) : product.stock > 0 ? (
                <span className="low-stock">Low Stock ({product.stock} remaining)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            <p className="product-detail-description">{product.description}</p>

            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="btn btn-secondary"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                  className="quantity-input"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="btn btn-secondary"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-actions">
              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-lg"
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="btn btn-secondary btn-lg"
                disabled={product.stock === 0}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
