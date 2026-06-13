import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag, CreditCard, ShieldCheck } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      // Directs to login with a redirect query to checkout!
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container flex-center" style={{ minHeight: '65vh', padding: '60px 24px' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '50px 40px', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
          <ShoppingBag size={64} style={{ color: 'var(--text-muted)', marginBottom: '20px' }} />
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.95rem' }}>
            Looks like you haven't added anything to your cart yet. Explore our premium store to get started!
          </p>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', gap: '8px' }}>
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px' }}>
      
      {/* Title */}
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '30px' }}>
        Shopping Cart
      </h1>

      {/* Main Grid split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px' }} className="cart-layout">
        
        {/* Left Column: Cart items table list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th style={{ textAlign: 'center' }}>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.product}>
                      {/* Product details cell */}
                      <td style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '70px', height: '70px', background: '#111827', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, border: '1px solid var(--border-color)' }}>
                          <img
                            src={`/${item.image}`}
                            alt={item.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div>
                          <Link to={`/product/${item.product}`} style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem', display: 'block', marginBottom: '4px' }}>
                            {item.name}
                          </Link>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Stock: {item.stock} left</span>
                        </div>
                      </td>

                      {/* Price Cell */}
                      <td style={{ fontWeight: 500 }}>${item.price.toFixed(2)}</td>

                      {/* Quantity Cell */}
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden', height: '36px', width: '105px' }}>
                          <button
                            onClick={() => updateQuantity(item.product, item.quantity - 1)}
                            style={{ width: '30px', height: '100%', fontSize: '1rem', cursor: 'pointer', borderRight: '1px solid var(--border-color)' }}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            readOnly
                            style={{ width: '45px', height: '100%', textAlign: 'center', fontWeight: 600, fontSize: '0.85rem' }}
                          />
                          <button
                            onClick={() => updateQuantity(item.product, item.quantity + 1)}
                            style={{ width: '30px', height: '100%', fontSize: '1rem', cursor: 'pointer', borderLeft: '1px solid var(--border-color)' }}
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Row Total Cell */}
                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>

                      {/* Remove Button Cell */}
                      <td style={{ textAlign: 'center' }}>
                        <button
                          onClick={() => removeFromCart(item.product)}
                          className="btn btn-secondary btn-icon"
                          style={{ width: '36px', height: '36px', background: 'rgba(239, 68, 68, 0.05)', border: 'none', color: 'var(--danger)' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }} className="back-btn">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
            
            <button
              onClick={clearCart}
              className="btn btn-secondary btn-sm"
              style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
            >
              Clear Entire Cart
            </button>
          </div>

        </div>

        {/* Right Column: Checkout Summary Box */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              Order Summary
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal ({cartItems.reduce((a, c) => a + c.quantity, 0)} items)</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>${cartTotal.toFixed(2)}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <span>Shipping</span>
                <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>FREE COD</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Total Cost</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>${cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="btn btn-primary"
              style={{ width: '100%', height: '48px', gap: '10px', fontSize: '0.95rem', boxShadow: '0 4px 15px var(--primary-glow)' }}
            >
              <CreditCard size={18} />
              <span>Proceed to Checkout</span>
            </button>
          </div>

          {/* Secure Shopping Info */}
          <div className="glass-card" style={{ padding: '16px 20px', display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.15)' }}>
            <ShieldCheck size={28} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Secure Transaction</strong>
              Cash on Delivery guaranteed checkouts, inspect your products on arrival!
            </div>
          </div>

        </aside>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .cart-layout {
            grid-template-columns: 1fr !important;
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

export default Cart;
