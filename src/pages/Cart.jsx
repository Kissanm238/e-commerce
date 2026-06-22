/**
 * SoleStride - Standalone Cart Page (Cart.jsx)
 * 
 * Features:
 * 1. Double column summary grid.
 * 2. Incremental buttons.
 * 3. Free shipping bounds checks.
 */


import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaArrowLeft, FaShoppingCart, FaCreditCard } from 'react-icons/fa';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Price calculations
  const shippingThreshold = 50;
  const shippingFee = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 9.99;
  const estimatedTax = cartTotal * 0.08;
  const orderTotal = cartTotal + shippingFee + estimatedTax;

  const handleCheckoutRedirect = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page container main-content flex-center flex-column animate-fade-in" style={{ minHeight: '400px' }}>
        <div className="empty-cart-circle flex-center">
          <FaShoppingCart className="empty-cart-icon text-theme-red" />
        </div>
        <h2>Your Shopping Cart is Empty</h2>
        <p style={{ marginTop: '8px', maxWidth: '400px', textAlign: 'center' }}>
          It looks like you haven't added any shoes yet. Discover premium footwear in our catalog!
        </p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page container main-content animate-fade-in">
      <h1 className="page-title">Shopping Cart</h1>
      
      <div className="cart-layout">
        {/* ITEMS PANEL */}
        <div className="cart-items-panel">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}`} className="cart-item glass-card">
              <img src={item.imageUrl} alt={item.name} className="cart-item-img" />
              
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`} className="cart-item-name">
                  <h4>{item.name}</h4>
                </Link>
                <div className="cart-item-meta" style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '4px' }}>
                  <span>Size: US {item.size}</span>
                </div>
                <span className="cart-item-price" style={{ marginTop: '4px', display: 'inline-block' }}>${item.price.toFixed(2)} each</span>
              </div>
              
              <div className="cart-item-qty flex-center">
                <button 
                  onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="qty-btn"
                >
                  -
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                  disabled={item.quantity >= item.stock}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
              
              <div className="cart-item-total">
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id, item.size)} 
                className="cart-item-remove-btn" 
                title="Remove Item"
              >
                <FaTrash />
              </button>
            </div>
          ))}

          <Link to="/products" className="continue-shopping flex-center">
            <FaArrowLeft /> Continue Shopping
          </Link>
        </div>

        {/* ORDER SUMMARY */}
        <div className="cart-summary-panel">
          <div className="summary-card glass-card">
            <h3>Order Summary</h3>
            
            <div className="summary-details">
              <div className="summary-row flex-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              
              <div className="summary-row flex-between">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? <span className="text-theme-red">FREE</span> : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              
              {shippingFee > 0 && (
                <div className="shipping-hint">
                  Add <span className="text-theme-red">${(shippingThreshold - cartTotal).toFixed(2)}</span> more for **FREE SHIPPING**!
                </div>
              )}

              <div className="summary-row flex-between">
                <span>Est. Tax (8%)</span>
                <span>${estimatedTax.toFixed(2)}</span>
              </div>

              <div className="summary-row total-row flex-between">
                <span>Estimated Total</span>
                <span className="text-theme-red">${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckoutRedirect} 
              className="btn btn-primary checkout-btn"
            >
              <FaCreditCard />
              <span>Proceed to Checkout</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
