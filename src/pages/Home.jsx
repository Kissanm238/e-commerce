/**
 * SoleStride - Home Page Component (Home.jsx)
 * 
 * Features:
 * 1. Footwear Hero header.
 * 2. Categories selector for footwear types.
 * 3. Latest arrivals lists.
 */


import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import ProductCard from '../components/ProductCard';
import { FaShippingFast, FaShieldAlt, FaUndo, FaHeadset, FaBolt, FaArrowRight } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  const categories = [
    { name: 'Sneakers', label: 'Sneakers', count: 'Athletic & Streetwear', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400' },
    { name: 'Boots', label: 'Hiking & Utility Boots', count: 'Weatherproof Leather', image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=400' },
    { name: 'Running', label: 'Running & Training', count: 'Gel Carbon Cushioning', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400' },
    { name: 'Casual', label: 'Casual & Slippers', count: 'Knit Slip-ons & Velvet', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=400' },
    { name: 'Formal', label: 'Dress Oxfords & Heels', count: 'Patent Leather Dress Shoes', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* HERO */}
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="hero-subtitle"><FaBolt className="pulse-red" /> SOLESTRIDE FOOTWEAR CO.</span>
          <h1 className="hero-title">
            ELEVATE YOUR <br />
            <span className="text-gradient">DAILY STRIDE</span>
          </h1>
          <p className="hero-desc">
            Discover our premium shoe collection designed for comfort, athletic speed, and formal elegance. Engineered for active lifestyles.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary hero-btn-main">
              Explore Store <FaArrowRight />
            </Link>
            <a href="#featured" className="btn btn-glass hero-btn-sub">
              View Latest
            </a>
          </div>
        </div>
      </header>

      {/* VALUE BADGES */}
      <section className="features-section container">
        <div className="feature-item glass-card">
          <div className="feature-icon"><FaShippingFast /></div>
          <div>
            <h3>Free Fast Delivery</h3>
            <p>On all shoe orders above $50</p>
          </div>
        </div>
        <div className="feature-item glass-card">
          <div className="feature-icon"><FaShieldAlt /></div>
          <div>
            <h3>1-Year Warranty</h3>
            <p>100% certified replacements</p>
          </div>
        </div>
        <div className="feature-item glass-card">
          <div className="feature-icon"><FaUndo /></div>
          <div>
            <h3>30-Day Fit Guarantee</h3>
            <p>Free size exchanges & returns</p>
          </div>
        </div>
        <div className="feature-item glass-card">
          <div className="feature-icon"><FaHeadset /></div>
          <div>
            <h3>Expert Footwear Support</h3>
            <p>Ready to assist your size choices</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/products" className="view-all-link">Browse all shoes <FaArrowRight /></Link>
        </div>
        <div className="categories-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={`/products?category=${cat.name}`} 
              className="category-card"
              style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), #080c16), url(${cat.image})` }}
            >
              <div className="category-info">
                <h3>{cat.label}</h3>
                <p>{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ARRIVALS */}
      <section id="featured" className="featured-section container">
        <div className="section-header">
          <h2>Latest Footwear Arrivals</h2>
          <Link to="/products" className="view-all-link">View Full Catalog <FaArrowRight /></Link>
        </div>

        <div className="grid-cols-4 featured-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
