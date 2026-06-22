/**
 * SoleStride - Product Card Component (ProductCard.jsx)
 * 
 * Features:
 * 1. Shows shoe thumbnail and price.
 * 2. Adds shoe to cart with a default size of "9".
 * 3. Handles out-of-stock states.
 */


import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault(); // Stop navigation when clicking add
    // Add shoe to cart with default size "9"
    addToCart(product, 1, '9');
  };

  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar 
          key={i} 
          className={i <= floorRating ? "star-filled" : "star-empty"} 
        />
      );
    }
    return stars;
  };

  return (
    <div className={`product-card card ${isOutOfStock ? 'card-out-of-stock' : ''}`}>
      <Link to={`/product/${product.id}`} className="card-image-link">
        <span className="product-card-badge">{product.category}</span>
        <div className="product-image-container">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            loading="lazy"
            className="product-image"
          />
        </div>
      </Link>

      <div className="product-card-info">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name" title={product.name}>{product.name}</h3>
        </Link>

        <div className="product-rating">
          <div className="stars-wrapper">{renderStars(product.rating)}</div>
          <span className="reviews-count">({product.reviewsCount})</span>
        </div>

        <div className="product-card-footer">
          <div className="price-tag">
            <span className="price-currency">$</span>
            <span className="price-value">{product.price.toFixed(2)}</span>
          </div>

          <button 
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`btn ${isOutOfStock ? 'btn-secondary out-of-stock-btn' : 'btn-primary add-to-cart-btn'}`}
          >
            {isOutOfStock ? (
              'Sold Out'
            ) : (
              <>
                <FaShoppingCart />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
