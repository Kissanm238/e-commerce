
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        {/* LOGO */}
        <Link to="/" className="navbar-logo" style={{ gap: '12px' }}>
          <img src="/logo.svg" alt="SoleStride Logo" className="logo-img" style={{ height: '36px', width: '36px', objectFit: 'contain' }} />
          <span>SOLE<span className="logo-highlight">SPORTIF</span></span>
        </Link>

        {/* NAV LINKS */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Shop Shoes</Link>
        </div>

        {/* ACTIONS */}
        <div className="navbar-actions">
          {/* Cart Icon */}
          <Link to="/cart" className="navbar-cart-icon">
            <FaShoppingCart />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {/* User auth details */}
          {user ? (
            <div className="navbar-user-menu">
              <Link to="/profile" className="navbar-profile-btn flex-center">
                <FaUser className="action-icon" />
                <span className="username-text">{user.name.split(' ')[0]}</span>
              </Link>
              
              <button onClick={handleLogout} className="navbar-logout-btn" title="Logout">
                <FaSignOutAlt />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary login-nav-btn">
              <FaUser style={{ marginRight: '6px' }} /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
