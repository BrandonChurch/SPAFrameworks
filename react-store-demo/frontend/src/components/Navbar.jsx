import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

/**
 * Navigation bar component
 * Demonstrates: useContext (via useCart), Link component, conditional rendering
 */
const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            React Store
          </Link>

          <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Products</Link>
            <Link to="/cart" className="nav-link cart-link">
              Cart
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
