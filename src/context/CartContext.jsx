/**
 * SoleStride - Cart Context (CartContext.jsx)
 * 
 * What is this?
 * A standalone cart context that manages shopping sessions.
 * 
 * Features:
 * 1. Supports selected shoe sizes. Adds items with different sizes as separate rows.
 * 2. Enforces stock validation from ProductsContext.
 * 3. Simulates checkout transactions and decrements inventory stock.
 */

import { createContext, useState, useEffect, useContext } from 'react';
import { useProducts } from './ProductsContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { products, updateProductStock } = useProducts();

  // Initialize cart state from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('solestride_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart state with localStorage
  useEffect(() => {
    localStorage.setItem('solestride_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  /**
   * Add item to cart (with shoe size)
   */
  const addToCart = (product, quantity = 1, size = '9') => {
    // Look up the freshest product stock from context state
    const currentProduct = products.find(p => p.id === product.id) || product;

    setCartItems(prevItems => {
      // Find if item with same ID and same shoe size already exists in the cart
      const existingItem = prevItems.find(
        item => item.id === product.id && item.size === size
      );

      if (existingItem) {
        const newQty = existingItem.quantity + quantity;
        
        // Enforce inventory stock limit
        if (newQty > currentProduct.stock) {
          alert(`Cannot add more. Only ${currentProduct.stock} items left in stock.`);
          return prevItems;
        }

        return prevItems.map(item =>
          (item.id === product.id && item.size === size)
            ? { ...item, quantity: newQty }
            : item
        );
      } else {
        // Enforce inventory stock limit for first addition
        if (quantity > currentProduct.stock) {
          alert(`Cannot add. Only ${currentProduct.stock} items left in stock.`);
          return prevItems;
        }

        return [...prevItems, {
          id: currentProduct.id,
          name: currentProduct.name,
          price: currentProduct.price,
          imageUrl: currentProduct.imageUrl,
          stock: currentProduct.stock,
          quantity: quantity,
          size: size // Selected shoe size (e.g. "9", "10")
        }];
      }
    });
  };

  /**
   * Remove item from cart (requires ID and selected size)
   */
  const removeFromCart = (productId, size) => {
    setCartItems(prevItems =>
      prevItems.filter(item => !(item.id === productId && item.size === size))
    );
  };

  /**
   * Update quantity (requires ID and selected size)
   */
  const updateQuantity = (productId, size, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems(prevItems => {
      const item = prevItems.find(i => i.id === productId && i.size === size);
      if (!item) return prevItems;

      // Find original product database stock limits
      const dbProduct = products.find(p => p.id === productId);
      if (dbProduct && newQuantity > dbProduct.stock) {
        alert(`Cannot increase quantity. Only ${dbProduct.stock} items left in stock.`);
        return prevItems;
      }

      return prevItems.map(i =>
        (i.id === productId && i.size === size)
          ? { ...i, quantity: newQuantity }
          : i
      );
    });
  };

  /**
   * Clear cart
   */
  const clearCart = () => {
    setCartItems([]);
  };

  /**
   * Place Order (Simulates checkout checkout)
   * Decrements stock in ProductsContext and saves order details to localStorage.
   */
  const placeOrder = (shippingAddress, paymentMethod, userId) => {
    if (cartItems.length === 0) {
      throw new Error("Your cart is empty.");
    }

    // A. Validate stock once more
    for (const item of cartItems) {
      const p = products.find(prod => prod.id === item.id);
      if (!p) throw new Error(`Product ${item.name} not found in catalog.`);
      if (p.stock < item.quantity) {
        throw new Error(`Insufficient stock for "${item.name}". Only ${p.stock} units left.`);
      }
    }

    // B. Decrement catalog stock levels (group by product ID first to reduce stock totals)
    const stockDecrements = {};
    cartItems.forEach(item => {
      stockDecrements[item.id] = (stockDecrements[item.id] || 0) + item.quantity;
    });

    Object.keys(stockDecrements).forEach(productId => {
      const p = products.find(prod => prod.id === productId);
      updateProductStock(productId, p.stock - stockDecrements[productId]);
    });

    // C. Calculate final totals
    const shippingFee = cartTotal >= 50 ? 0 : 9.99;
    const tax = cartTotal * 0.08;
    const finalAmount = cartTotal + shippingFee + tax;

    // D. Compile new invoice object
    const newOrder = {
      id: "ord_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
      userId,
      items: [...cartItems],
      subtotal: Math.round(cartTotal * 100) / 100,
      shippingFee: Math.round(shippingFee * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      totalAmount: Math.round(finalAmount * 100) / 100,
      shippingAddress,
      paymentMethod: paymentMethod || 'Card',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // E. Save to orders list in localStorage
    const allOrders = JSON.parse(localStorage.getItem('solestride_orders') || '[]');
    allOrders.push(newOrder);
    localStorage.setItem('solestride_orders', JSON.stringify(allOrders));

    // F. Reset cart state
    clearCart();

    return newOrder;
  };

  /**
   * Retrieve orders for a specific user
   */
  const getUserOrders = (userId) => {
    const allOrders = JSON.parse(localStorage.getItem('solestride_orders') || '[]');
    return allOrders
      .filter(o => o.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  // Calculations
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      placeOrder,
      getUserOrders
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
