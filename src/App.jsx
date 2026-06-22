


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Providers
import { ProductsProvider } from './context/ProductsContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Profile from './pages/Profile';

function App() {
  return (
    <ProductsProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="app-container">
              {/* Header */}
              <Navbar />
              
              {/* View page viewport */}
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={
                    <div className="container flex-center flex-column" style={{ minHeight: '400px' }}>
                      <h2>404 - Page Not Found</h2>
                      <p>The page you are looking for does not exist.</p>
                    </div>
                  } />
                </Routes>
              </main>
              
              {/* Footer */}
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ProductsProvider>
  );
}

export default App;
