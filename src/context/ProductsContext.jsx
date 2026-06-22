import { createContext, useState, useCallback, useContext } from 'react';
import { initialProducts } from '../data/products';

const ProductsContext = createContext(null);

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('solestride_products_v2');
    if (savedProducts) {
      try {
        return JSON.parse(savedProducts);
      } catch (e) {
        console.error('Failed to parse saved products from localStorage', e);
      }
    }
    // Seed initial shoes list if empty
    localStorage.setItem('solestride_products_v2', JSON.stringify(initialProducts));
    return initialProducts;
  });

  /**
   * Update the stock of a product (called after customer checkouts)
   */
  const updateProductStock = useCallback((id, newStock) => {
    setProducts(prevProducts => {
      const updated = prevProducts.map(p => {
        if (p.id === id) {
          return { ...p, stock: parseInt(newStock) };
        }
        return p;
      });
      localStorage.setItem('solestride_products_v2', JSON.stringify(updated));
      return updated;
    });
  }, []);

  /**
   * Retrieve a single product by ID
   */
  const getProductById = useCallback((id) => {
    return products.find(p => p.id === id);
  }, [products]);

  /**
   * Get list of unique categories
   */
  const getCategories = useCallback(() => {
    return [...new Set(products.map(p => p.category))];
  }, [products]);

  return (
    <ProductsContext.Provider value={{
      products,
      updateProductStock,
      getProductById,
      getCategories
    }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};
