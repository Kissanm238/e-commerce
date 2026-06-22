

import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* BRAND */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo" style={{ gap: '12px' }}>
            <img src="/logo.svg" alt="SoleStride Logo" className="logo-img" style={{ height: '36px', width: '36px', objectFit: 'contain' }} />
            <span>SOLE<span className="logo-highlight">SPORTIF</span></span>
          </Link>
          <p className="footer-desc">
            Your premium destination for high-performance athletic, casual, and formal footwear. Elevate your daily stride.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
          </div>
        </div>

        {/* SHOP */}
        <div className="footer-col">
          <h4>Shop Categories</h4>
          <ul>
            <li><Link to="/products?category=Sneakers">Sneakers</Link></li>
            <li><Link to="/products?category=Boots">Hiking & Utility Boots</Link></li>
            <li><Link to="/products?category=Running">Running & Training</Link></li>
            <li><Link to="/products?category=Formal">Dress Oxfords & Heels</Link></li>
          </ul>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-col">
          <h4>Customer Service</h4>
          <ul>
            <li><Link to="/profile">My Account</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><a href="#faq">FAQs & Help Center</a></li>
            <li><a href="#shipping">Shipping & Returns</a></li>
            <li><a href="#warranty">Warranty Claims</a></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col newsletter-col">
          <h4>Stay Connected</h4>
          <p>Subscribe to receive special sales, new shoe arrivals, and streetwear inspiration.</p>
          <form className="footer-form" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}>
            <input type="email" placeholder="Enter your email" required className="form-control footer-input" />
            <button type="submit" className="btn btn-primary footer-btn">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container flex-between footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} SoleStride. All rights reserved. </p>
          <div className="footer-policy-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
