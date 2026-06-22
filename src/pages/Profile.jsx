/**
 * SoleStride - Standalone User Profile (Profile.jsx)
 * 
 * Features:
 * 1. Reads order histories directly from CartContext.
 * 2. Visual card lists.
 */

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaUserCircle, FaShoppingBag, FaClock, FaMapMarkerAlt, FaFileInvoiceDollar, FaChevronRight } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const { getUserOrders } = useCart();
  const navigate = useNavigate();

  // Security check
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const orders = getUserOrders(user.id);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Shipped': return <span className="badge badge-theme-maroon">{status}</span>;
      case 'Delivered': return <span className="badge badge-success">{status}</span>;
      case 'Cancelled': return <span className="badge badge-danger">{status}</span>;
      default: return <span className="badge badge-warning">{status}</span>;
    }
  };

  return (
    <div className="profile-page container main-content animate-fade-in">
      <div className="profile-layout">
        
        {/* PROFILE SIDEBAR */}
        <aside className="profile-card glass-card text-center">
          <FaUserCircle className="profile-avatar text-theme-red" />
          <h2 className="user-name">{user.name}</h2>
          <span className="user-email">{user.email}</span>
          <div className="user-role-badge">
            <span className={`badge ${user.role === 'admin' ? 'badge-theme-maroon' : 'badge-theme-red'}`}>
              {user.role === 'admin' ? 'Administrator' : 'Customer Account'}
            </span>
          </div>
        </aside>

        {/* ORDERS PANEL */}
        <main className="orders-panel">
          <h3 className="section-title flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
            <FaShoppingBag /> Order History
          </h3>

          {orders.length === 0 ? (
            <div className="empty-orders glass-card text-center">
              <h4>No Orders Placed Yet</h4>
              <p style={{ marginTop: '8px', marginBottom: '20px' }}>
                You haven't ordered any shoes yet. Browse the catalog to find amazing products!
              </p>
              <Link to="/products" className="btn btn-primary">
                Browse Products <FaChevronRight />
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card glass-card">
                  
                  <div className="order-card-header flex-between">
                    <div>
                      <span className="order-id-label">Order ID: <strong className="text-theme-red">{order.id}</strong></span>
                      <span className="order-date"><FaClock /> {new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div>{getStatusBadge(order.status)}</div>
                  </div>

                  <div className="order-items-grid">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-row flex-between">
                        <div className="flex-center" style={{ gap: '12px' }}>
                          <img src={item.imageUrl} alt={item.name} className="order-item-img" />
                          <div>
                            <span className="item-name">{item.name}</span>
                            <span className="item-size text-muted" style={{ display: 'block', fontSize: '0.85rem' }}>Size: US {item.size}</span>
                            <span className="item-details">${item.price.toFixed(2)} x {item.quantity}</span>
                          </div>
                        </div>
                        <span className="item-total-price">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-footer flex-between">
                    <div className="order-footer-details">
                      <div className="detail-line flex-center">
                        <FaMapMarkerAlt />
                        <span>Deliver to: {order.shippingAddress.street}, {order.shippingAddress.city}</span>
                      </div>
                      <div className="detail-line flex-center" style={{ marginTop: '4px' }}>
                        <FaFileInvoiceDollar />
                        <span>Payment: {order.paymentMethod}</span>
                      </div>
                    </div>

                    <div className="order-total-block text-right">
                      <span className="total-label">Total Paid:</span>
                      <span className="total-amount text-theme-red">${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default Profile;
