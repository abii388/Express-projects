import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  // Fallback if no images
  const imageUrl = product.images && product.images.length > 0 
    ? `/${product.images[0]}` 
    : '/uploads/placeholder.png';

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="glass-card animate-fade-in product-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Product Image Section */}
      <div style={{ position: 'relative', width: '100%', paddingTop: '100%', overflow: 'hidden', background: '#111827' }}>
        <img
          src={imageUrl}
          alt={product.name}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          className="product-img-hover"
        />
        {/* Quick Stock Indicators */}
        {product.stock === 0 ? (
          <span style={{ position: 'absolute', top: '15px', right: '15px', background: 'var(--danger)', color: 'white', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 700, borderRadius: '20px' }}>
            Sold Out
          </span>
        ) : product.stock <= 5 ? (
          <span style={{ position: 'absolute', top: '15px', right: '15px', background: 'var(--warning)', color: '#000', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 700, borderRadius: '20px' }}>
            Only {product.stock} Left!
          </span>
        ) : null}
        
        {/* Hover overlay link to detail */}
        <Link to={`/product/${product._id}`} className="product-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(9, 13, 22, 0.4)', opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition)' }}>
          <button className="btn btn-primary btn-icon" style={{ transform: 'scale(0.8)', transition: 'var(--transition)' }}>
            <Eye size={20} />
          </button>
        </Link>
      </div>

      {/* Info Section */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, gap: '8px' }}>
        <span style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
          {product.category}
        </span>
        
        <Link to={`/product/${product._id}`}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
            {product.name}
          </h3>
        </Link>
        
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '40px', margin: 0 }}>
          {product.description}
        </p>

        {/* Pricing & Add to Cart Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '15px', borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399' }}>
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`btn btn-primary ${product.stock === 0 ? 'disabled' : ''}`}
            style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '0.8rem', cursor: product.stock === 0 ? 'not-allowed' : 'pointer' }}
          >
            <ShoppingCart size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>

      <style>{`
        .product-card:hover .product-img-hover {
          transform: scale(1.1);
        }
        .product-card:hover .product-overlay {
          opacity: 1 !important;
        }
        .product-card:hover .product-overlay button {
          transform: scale(1) !important;
        }
        .btn.disabled {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid var(--border-color) !important;
          color: var(--text-muted) !important;
          box-shadow: none !important;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
