/**
 * SoleStride - Shoe Catalog Page (Products.jsx)
 * 
 * What is this?
 * A simplified shoe catalog page.
 * It removes all complex filtering sidebars and keyword searches.
 * It renders all available footwear in a clean, responsive grid.
 * 
 * Features:
 * 1. Checks if a category filter parameter is present in the URL (e.g. ?category=Sneakers)
 *    to display shoes of a clicked category.
 * 2. Clean responsive catalog display.
 */


import { useSearchParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();

  // Read clicked category from the URL parameter (e.g., ?category=Sneakers)
  const categoryParam = searchParams.get('category');

  // Filter products locally (a single line of clear JavaScript code!)
  const displayProducts = categoryParam
    ? products.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase())
    : products;

  return (
    <div className="products-page container main-content animate-fade-in">
      <div className="catalog-header flex-between">
        <div>
          <h1 className="catalog-title">
            {categoryParam ? `${categoryParam} Collection` : "All Footwear"}
          </h1>
          <p className="catalog-subtitle">
            Showing {displayProducts.length} premium products in this shelf
          </p>
        </div>

        {categoryParam && (
          <Link to="/products" className="btn btn-glass clear-category-btn">
            View All Shoes
          </Link>
        )}
      </div>

      {/* Simplified Shoes Grid */}
      {displayProducts.length === 0 ? (
        <div className="empty-catalog flex-center flex-column glass-card" style={{ height: '300px' }}>
          <h3>No Shoes Found</h3>
          <p>No products exist in this category yet.</p>
          <Link to="/products" className="btn btn-primary">Return to Catalog</Link>
        </div>
      ) : (
        <div className="grid-cols-4 catalog-grid" style={{ marginTop: '20px' }}>
          {displayProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
