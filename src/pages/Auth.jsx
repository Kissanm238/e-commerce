/**
 * SoleStride - Standalone Auth Page (Auth.jsx)
 * 
 * Features:
 * 1. Toggles between Login and Register views.
 * 2. Authenticates details locally against localStorage database records.
 * 3. Supports redirect queries.
 */

import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserPlus, FaSignInAlt, FaLock, FaEnvelope, FaUser } from 'react-icons/fa';
import './Auth.css';

const Auth = () => {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get('redirect') || '';
  const [isLogin, setIsLogin] = useState(true);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Statuses
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(redirect ? `/${redirect}` : '/');
    }
  }, [user, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (!name) {
          setError("Name is required.");
          setLoading(false);
          return;
        }
        await register(name, email, password);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to authenticate.");
    } finally {
      setLoading(false);
    }
  };

  const toggleView = () => {
    setIsLogin(!isLogin);
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="auth-page container main-content flex-center animate-fade-in">
      <div className="auth-card glass-card">
        
        {/* Toggle selectors */}
        <div className="auth-tabs flex-between">
          <button 
            type="button" 
            onClick={() => { if (!isLogin) toggleView(); }} 
            className={`auth-tab ${isLogin ? 'active-tab' : ''}`}
          >
            Login
          </button>
          <button 
            type="button" 
            onClick={() => { if (isLogin) toggleView(); }} 
            className={`auth-tab ${!isLogin ? 'active-tab' : ''}`}
          >
            Register
          </button>
        </div>

        <div className="auth-header text-center">
          {isLogin ? (
            <>
              <h3>Welcome Back</h3>
              <p>Sign in to continue your SoleStride shopping</p>
            </>
          ) : (
            <>
              <h3>Create Account</h3>
              <p>Register to unlock checkouts and track orders</p>
            </>
          )}
        </div>

        {error && <div className="auth-error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-icon-wrapper">
                <FaUser className="input-field-icon" />
                <input 
                  type="text" 
                  id="name"
                  placeholder="Enter name " 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control padded-input"
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-icon-wrapper">
              <FaEnvelope className="input-field-icon" />
              <input 
                type="email" 
                id="email"
                placeholder="developer@example.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control padded-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-icon-wrapper">
              <FaLock className="input-field-icon" />
              <input 
                type="password" 
                id="password"
                placeholder="••••••••" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control padded-input"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary auth-submit-btn"
          >
            {loading ? (
              "Please wait..."
            ) : isLogin ? (
              <>
                <FaSignInAlt /> <span>Sign In</span>
              </>
            ) : (
              <>
                <FaUserPlus /> <span>Sign Up</span>
              </>
            )}
          </button>
        </form>

     

      </div>
    </div>
  );
};

export default Auth;
