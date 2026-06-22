/**
 * SoleStride - Standalone Checkout Page (Checkout.jsx)
 * 
 * Features:
 * 1. Address validations.
 * 2. Processes purchases via CartContext client-side logic.
 * 3. Shows digital invoice immediately on success.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaUser, FaCheckCircle, FaFileInvoiceDollar, FaTruck, FaArrowRight, FaCreditCard } from 'react-icons/fa';
import './Checkout.css';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal, placeOrder } = useCart();

  // Form inputs
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('Card');

  // Checkout states
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [error, setError] = useState('');

  // Calculations
  const shippingFee = cartTotal >= 50 ? 0 : 9.99;
  const estimatedTax = cartTotal * 0.08;
  const orderTotal = cartTotal + shippingFee + estimatedTax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const shippingAddress = { street, city, state, zipCode, country };
      
      // Simulate minor process delay for realism
      await new Promise(resolve => setTimeout(resolve, 800));

      // Invoke local order processing engine
      const order = placeOrder(shippingAddress, paymentMethod, user.id);
      setPlacedOrder(order);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to process order.");
    } finally {
      setLoading(false);
    }
  };

  // Case 1: Unauthorized check
  if (!user) {
    return (
      <div className="checkout-page container main-content flex-center flex-column animate-fade-in" style={{ minHeight: '400px' }}>
        <div className="checkout-unauth-card glass-card flex-center flex-column text-center">
          <FaUser className="unauth-icon text-theme-red" />
          <h3>Authentication Required</h3>
          <p>You must have an account and be logged in to complete your checkout purchase.</p>
          <Link to="/login?redirect=checkout" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Log In or Register <FaArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  // Case 2: Empty Cart check
  if (cartItems.length === 0 && !placedOrder) {
    return (
      <div className="checkout-page container main-content flex-center flex-column animate-fade-in" style={{ minHeight: '400px' }}>
        <h2>No items for Checkout</h2>
        <p>Your cart is empty. Please add shoes before checking out.</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Browse Shop
        </Link>
      </div>
    );
  }

  // Case 3: Success invoice display
  if (placedOrder) {
    return (
      <div className="checkout-page container main-content flex-center animate-fade-in">
        <div className="invoice-card glass-card">
          <div className="invoice-header text-center">
            <FaCheckCircle className="success-icon text-success" />
            <h2>Order Placed Successfully!</h2>
            <p className="invoice-id">Order ID: <span className="text-theme-red">{placedOrder.id}</span></p>
            <span className="invoice-date">Placed on: {new Date(placedOrder.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="invoice-body">
            <h3>Invoice Details</h3>
            
            <div className="invoice-items">
              {placedOrder.items.map((item, idx) => (
                <div key={idx} className="invoice-item-row flex-between">
                  <span>{item.name} <span className="item-size text-muted">(US {item.size})</span> <span className="item-qty text-theme-red">x{item.quantity}</span></span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="invoice-totals">
              <div className="flex-between">
                <span>Subtotal</span>
                <span>${(placedOrder.subtotal !== undefined ? placedOrder.subtotal : (placedOrder.totalAmount / 1.08)).toFixed(2)}</span>
              </div>
              <div className="flex-between">
                <span>Shipping</span>
                <span>{placedOrder.shippingFee !== undefined ? (placedOrder.shippingFee === 0 ? 'FREE' : `$${placedOrder.shippingFee.toFixed(2)}`) : 'Included'}</span>
              </div>
              <div className="flex-between">
                <span>Sales Tax (8%)</span>
                <span>${(placedOrder.tax !== undefined ? placedOrder.tax : (placedOrder.totalAmount - (placedOrder.totalAmount / 1.08))).toFixed(2)}</span>
              </div>
              <div className="flex-between invoice-final-row">
                <span>Total Paid</span>
                <span className="text-theme-red">${placedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="invoice-shipping-summary">
              <div className="summary-section">
                <h4><FaTruck /> Shipping Address</h4>
                <p>{placedOrder.shippingAddress.street}</p>
                <p>{placedOrder.shippingAddress.city}, {placedOrder.shippingAddress.state} {placedOrder.shippingAddress.zipCode}</p>
                <p>{placedOrder.shippingAddress.country}</p>
              </div>
              
              <div className="summary-section">
                <h4><FaFileInvoiceDollar /> Payment</h4>
                <p>Method: {placedOrder.paymentMethod}</p>
                <p>Status: <span className="badge badge-success">Completed</span></p>
              </div>
            </div>
          </div>

          <div className="invoice-footer flex-center">
            <Link to="/profile" className="btn btn-primary">
              View Order History
            </Link>
            <Link to="/products" className="btn btn-glass" style={{ marginLeft: '12px' }}>
              Return to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Case 4: Form template
  return (
    <div className="checkout-page container main-content animate-fade-in">
      <h1 className="page-title">Secure Checkout</h1>

      {error && <div className="checkout-error-banner">{error}</div>}

      <form onSubmit={handleSubmit} className="checkout-layout">
        {/* Form panel */}
        <div className="checkout-form-panel glass-card">
          <h3>1. Shipping Address</h3>
          
          <div className="form-group">
            <label htmlFor="street">Street Address</label>
            <input 
              type="text" 
              id="street"
              placeholder="123 Cyber Way" 
              required
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="form-grid-3">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input 
                type="text" 
                id="city"
                placeholder="Neo City" 
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input 
                type="text" 
                id="state"
                placeholder="California" 
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label htmlFor="zip">ZIP Code</label>
              <input 
                type="text" 
                id="zip"
                placeholder="90210" 
                required
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <select 
              id="country"
              value={country} 
              onChange={(e) => setCountry(e.target.value)}
              className="form-control"
            >
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
            </select>
          </div>

          <h3 style={{ marginTop: '30px' }}>2. Payment Method</h3>
          <div className="payment-options">
            <div 
              className={`payment-option flex-center ${paymentMethod === 'Card' ? 'payment-selected' : ''}`}
              onClick={() => setPaymentMethod('Card')}
            >
              <FaCreditCard className="option-icon" />
              <span>Credit / Debit Card</span>
            </div>
            <div 
              className={`payment-option flex-center ${paymentMethod === 'PayPal' ? 'payment-selected' : ''}`}
              onClick={() => setPaymentMethod('PayPal')}
            >
              <span className="paypal-text">PayPal</span>
            </div>
          </div>
        </div>

        {/* Side summary panel */}
        <div className="checkout-summary-panel">
          <div className="summary-card glass-card">
            <h3>Checkout Review</h3>

            <div className="checkout-items-list">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="checkout-item-row flex-between">
                  <div>
                    <span className="item-name">{item.name}</span>
                    <span className="item-size text-muted" style={{ display: 'block', fontSize: '0.85rem' }}>Size: US {item.size}</span>
                    <span className="item-qty">x{item.quantity}</span>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="summary-details">
              <div className="summary-row flex-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row flex-between">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? <span className="text-theme-red">FREE</span> : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="summary-row flex-between">
                <span>Tax (8%)</span>
                <span>${estimatedTax.toFixed(2)}</span>
              </div>
              <div className="summary-row total-row flex-between">
                <span>Grand Total</span>
                <span className="text-theme-red">${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn btn-primary checkout-btn"
            >
              {loading ? "Processing Order..." : `Pay $${orderTotal.toFixed(2)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
