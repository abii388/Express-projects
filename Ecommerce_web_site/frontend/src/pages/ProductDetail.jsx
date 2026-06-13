import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShoppingCart, ShoppingBag, CheckCircle, AlertTriangle } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Interactive product states
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/cart');
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '15px' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-muted)' }}>Loading product details...</p>
        <style>{`
          .spinner {
            width: 45px;
            height: 45px;
            border: 3.5px solid var(--border-color);
            border-top: 3.5px solid var(--primary);
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '60px 24px', maxWidth: '600px', textAlign: 'center' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '40px' }}>
          <AlertTriangle size={48} style={{ color: 'var(--danger)', marginBottom: '15px' }} />
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Oops! Error</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '25px' }}>{error}</p>
          <Link to="/" className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '8px' }}>
            <ArrowLeft size={16} /> Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  // Map image path safely
  const imagesList = product.images && product.images.length > 0 ? product.images : ['uploads/placeholder.png'];
  const primaryImageUrl = `/${imagesList[selectedImageIndex]}`;

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      
      {/* Back Button */}
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '40px', fontSize: '0.95rem' }} className="back-btn">
        <ArrowLeft size={16} />
        <span>Back to Products</span>
      </Link>

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '60px' }} className="product-detail-layout">
        
        {/* Left Column: Interactive Multi-Image Viewer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-card" style={{ padding: '10px', borderRadius: 'var(--radius-lg)', background: '#111827', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
            <div style={{ position: 'relative', width: '100%', paddingTop: '100%', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img
                src={primaryImageUrl}
                alt={product.name}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* Thumbnail Rows if there are multiple */}
          {imagesList.length > 1 && (
            <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '5px' }}>
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className="glass"
                  style={{ width: '80px', height: '80px', flexShrink: 0, borderRadius: 'var(--radius-sm)', padding: '4px', border: selectedImageIndex === idx ? '2px solid var(--primary)' : '1px solid var(--glass-border)', background: '#111827', cursor: 'pointer', overflow: 'hidden' }}
                >
                  <img
                    src={`/${img}`}
                    alt={`${product.name} thumbnail ${idx}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Column: Spec details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div>
            {/* Category */}
            <span className="badge badge-processing" style={{ marginBottom: '15px', display: 'inline-block' }}>
              {product.category}
            </span>
            
            {/* Name */}
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px', lineHeight: '1.2' }}>
              {product.name}
            </h1>
            
            {/* Stock Level Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', marginBottom: '20px' }}>
              {product.stock > 0 ? (
                <>
                  <CheckCircle size={16} style={{ color: 'var(--secondary)' }} />
                  <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>In Stock ({product.stock} units available)</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />
                  <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Currently Out of Stock</span>
                </>
              )}
            </div>

            {/* Price */}
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#34d399', background: 'rgba(52, 211, 153, 0.05)', display: 'inline-block', padding: '5px 15px', borderRadius: '10px', border: '1px solid rgba(52, 211, 153, 0.15)' }}>
              ${product.price.toFixed(2)}
            </div>
          </div>

          {/* Description */}
          <div style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '25px 0' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>Description</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
              {product.description}
            </p>
          </div>

          {/* Purchase panel */}
          {product.stock > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Spinner quantity adjust */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Quantity:</span>
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255, 255, 255, 0.04)', border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden', height: '42px' }}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                    style={{ width: '40px', height: '100%', fontSize: '1.2rem', cursor: 'pointer', borderRight: '1px solid var(--border-color)' }}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(Math.max(Number(e.target.value), 1), product.stock))}
                    style={{ width: '50px', height: '100%', textAlign: 'center', fontWeight: 600 }}
                  />
                  <button
                    onClick={() => setQuantity((q) => Math.min(q + 1, product.stock))}
                    style={{ width: '40px', height: '100%', fontSize: '1.2rem', cursor: 'pointer', borderLeft: '1px solid var(--border-color)' }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '15px' }}>
                <button
                  onClick={handleAddToCart}
                  className="btn btn-primary"
                  style={{ flex: 1, height: '50px', gap: '10px', fontSize: '1rem', boxShadow: '0 4px 20px var(--primary-glow)' }}
                >
                  <ShoppingCart size={18} />
                  <span>Add To Cart</span>
                </button>
                
                <button
                  onClick={handleBuyNow}
                  className="btn btn-success"
                  style={{ flex: 1, height: '50px', gap: '10px', fontSize: '1rem' }}
                >
                  <ShoppingBag size={18} />
                  <span>Buy Now</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-detail-layout {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        .back-btn:hover {
          color: var(--primary) !important;
          transform: translateX(-4px);
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
