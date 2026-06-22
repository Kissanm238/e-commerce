/**
 * SoleStride - Product Details Page Component (ProductDetail.jsx)
 * 
 * Features:
 * 1. Product details from ProductsContext.
 * 2. Shoe Size Selector dropdown (US sizes 7 to 11).
 * 3. Quantity controls with stock boundaries checks.
 * 4. Technical specs grids.
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import { useCart } from '../context/CartContext';
import { FaArrowLeft, FaShoppingCart, FaCheckCircle, FaExclamationTriangle, FaPlus, FaMinus } from 'react-icons/fa';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  
  const [prevId, setPrevId] = useState(id);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('9'); // Default shoe size
  const [adding, setAdding] = useState(false);

  if (id !== prevId) {
    setPrevId(id);
    setQuantity(1);
    setSelectedSize('9');
  }

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="product-detail-page container main-content flex-center flex-column" style={{ minHeight: '400px' }}>
        <h2>Product Not Found</h2>
        <p>The shoe model you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>
          <FaArrowLeft /> Return to Shop
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  const handleAddToCart = () => {
    setAdding(true);
    // Add product with selected quantity and selected shoe size
    addToCart(product, quantity, selectedSize);
    
    setTimeout(() => {
      setAdding(false);
    }, 800);
  };

  const shoeSizes = ['7', '8', '9', '10', '11'];

  return (
    <div className="product-detail-page container main-content animate-fade-in">
      <Link to="/products" className="back-btn flex-center">
        <FaArrowLeft /> Back to Catalog
      </Link>

      <div className="product-detail-grid">
        {/* LEFT COLUMN: IMAGE */}
        <div className="detail-image-panel glass-card">
          <span className="detail-category-tag">{product.category}</span>
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
        </div>

        {/* RIGHT COLUMN: DETAILS */}
        <div className="detail-info-panel">
          <span className="info-brand">{product.brand}</span>
          <h1 className="info-title">{product.name}</h1>
          
          <div className="info-rating flex-center">
            <span className="rating-score">★ {product.rating}</span>
            <span className="rating-count">({product.reviewsCount} customer reviews)</span>
          </div>

          <div className="info-price">
            <span className="price-symbol">$</span>
            <span className="price-value">{product.price.toFixed(2)}</span>
          </div>

          <p className="info-desc">{product.description}</p>

          <div className="info-stock">
            {isOutOfStock ? (
              <span className="stock-badge badge-danger">
                <FaExclamationTriangle /> Out of Stock
              </span>
            ) : isLowStock ? (
              <span className="stock-badge badge-warning">
                <FaExclamationTriangle /> Only {product.stock} pairs left!
              </span>
            ) : (
              <span className="stock-badge badge-success">
                <FaCheckCircle /> In Stock (Available: {product.stock})
              </span>
            )}
          </div>

          {/* SIZES & QUANTITIES PANEL */}
          <div className="info-actions-panel glass-card">
            
            {/* Shoe Size Dropdown */}
            <div className="size-selector-group">
              <span className="size-label">Size (US):</span>
              <select 
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                disabled={isOutOfStock}
                className="form-control size-select"
              >
                {shoeSizes.map(size => (
                  <option key={size} value={size}>US {size}</option>
                ))}
              </select>
            </div>

            {/* Quantity +/- */}
            <div className="quantity-selector-group">
              <span className="qty-label">Quantity:</span>
              <div className="qty-control flex-center">
                <button 
                  onClick={handleDecrement} 
                  disabled={quantity <= 1 || isOutOfStock} 
                  className="qty-btn"
                >
                  <FaMinus />
                </button>
                <span className="qty-value">{isOutOfStock ? 0 : quantity}</span>
                <button 
                  onClick={handleIncrement} 
                  disabled={quantity >= product.stock || isOutOfStock} 
                  className="qty-btn"
                >
                  <FaPlus />
                </button>
              </div>
            </div>

            {/* Checkout CTA */}
            <button 
              onClick={handleAddToCart}
              disabled={isOutOfStock || adding}
              className={`btn btn-primary detail-add-btn ${adding ? 'btn-added' : ''}`}
            >
              <FaShoppingCart />
              <span>{adding ? 'Added!' : isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* TECH SPECS */}
      <section className="specifications-section glass-card">
        <h2>Shoe Details & Build</h2>
        <div className="specs-table">
          {Object.keys(product.specifications || {}).length === 0 ? (
            <p>No specifications available.</p>
          ) : (
            Object.entries(product.specifications).map(([key, value], idx) => (
              <div key={idx} className="spec-row flex-between">
                <span className="spec-key">{key}</span>
                <span className="spec-value">{value}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
