import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, ArrowLeft, ClipboardList, CheckCircle2, ChevronRight, Truck, ShieldCheck } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Shipping details form
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');

  // Page state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null); // Stores order receipt on success

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError(null);

    if (!address || !city || !postalCode || !phone) {
      setError('Please fill in all shipping details');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your shopping cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        image: item.image,
        price: item.price,
        product: item.product,
      }));

      const shippingAddress = {
        address,
        city,
        postalCode,
        phone,
      };

      const { data } = await axios.post('/api/orders', {
        orderItems,
        shippingAddress,
        totalPrice: cartTotal,
      });

      // Clear Cart state on successful placement
      clearCart();
      setPlacedOrder(data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If order is successfully placed, render high-end success receipt splash!
  if (placedOrder) {
    return (
      <div className="container flex-center" style={{ minHeight: '75vh', padding: '60px 24px' }}>
        <div className="glass-card animate-fade-in" style={{ maxWidth: '600px', width: '100%', padding: '50px 40px', textAlign: 'center', position: 'relative' }}>
          
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--secondary)', filter: 'blur(70px)', opacity: 0.15, borderRadius: '50%' }}></div>

          <CheckCircle2 size={72} style={{ color: 'var(--secondary)', marginBottom: '20px', filter: 'drop-shadow(0 0 10px var(--secondary-glow))' }} />
          
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>Order Placed Successfully!</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '35px' }}>
            Thank you for shopping with Nexus. Your order is pending processing.
          </p>

          {/* Receipt Card */}
          <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', textAlign: 'left', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span>Order ID: <strong style={{ color: 'var(--text-primary)' }}>{placedOrder._id}</strong></span>
              <span>Date: {new Date(placedOrder.createdAt).toLocaleDateString()}</span>
            </div>
            
            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Shipping Address</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.4' }}>
                {placedOrder.shippingAddress.address}, {placedOrder.shippingAddress.city}<br />
                Postal Code: {placedOrder.shippingAddress.postalCode}<br />
                Phone: {placedOrder.shippingAddress.phone}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '15px', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Payment Mode:</span>
              <span className="badge badge-pending">Cash on Delivery</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '15px', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '1rem' }}>Total Paid:</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>${placedOrder.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/orders" className="btn btn-primary" style={{ flex: 1, gap: '10px' }}>
              <ClipboardList size={18} />
              <span>Track Orders</span>
            </Link>
            <Link to="/" className="btn btn-secondary" style={{ flex: 1 }}>
              Keep Shopping
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px' }}>
      
      {/* Back Button */}
      <Link to="/cart" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '30px', fontSize: '0.9rem' }} className="back-btn">
        <ArrowLeft size={16} />
        <span>Return to Cart</span>
      </Link>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '35px' }}>Checkout</h1>

      {/* Grid splits */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '40px' }} className="checkout-layout">
        
        {/* Left Column: Shipping details form */}
        <div>
          <div className="glass-card" style={{ padding: '30px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Truck size={20} style={{ color: 'var(--primary)' }} />
              <span>Shipping Details</span>
            </h2>

            {error && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '12px 16px', color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '20px' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmitOrder} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div className="form-group">
                <label className="form-label">Delivery Address</label>
                <input
                  type="text"
                  placeholder="Street name, building, apartment number"
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row-mobile">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    placeholder="New York"
                    className="form-control"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Postal / ZIP Code</label>
                  <input
                    type="text"
                    placeholder="10001"
                    className="form-control"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone Number</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              {/* Payment selector: Forced COD */}
              <div className="form-group" style={{ marginTop: '10px' }}>
                <label className="form-label">Payment Method</label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Cash on Delivery</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pay cash when the courier delivers to your door</span>
                  </div>
                  <span className="badge badge-pending">COD ONLY</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-success"
                style={{ width: '100%', height: '50px', fontSize: '1rem', marginTop: '10px' }}
              >
                {loading ? <div className="spinner-sm"></div> : 'Confirm & Place Order'}
              </button>

            </form>
          </div>
        </div>

        {/* Right Column: Checkout receipt summary breakdown */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              Your Items
            </h3>
            
            {/* Scrollable Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '300px', overflowY: 'auto', paddingRight: '5px' }}>
              {cartItems.map((item) => (
                <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '8px', background: '#111827', overflow: 'hidden', flexShrink: 0, border: '1px solid var(--border-color)' }}>
                    <img src={`/${item.image}`} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                      {item.name}
                    </h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity} x ${item.price.toFixed(2)}</span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>COD Shipping Fee</span>
                <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Final Total</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#34d399' }}>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>

          {/* Secure transaction box */}
          <div className="glass-card" style={{ padding: '16px 20px', display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(99, 102, 241, 0.05)', borderColor: 'rgba(99, 102, 241, 0.15)' }}>
            <ShieldCheck size={28} style={{ color: 'var(--primary)', flexShrink: 0 }} />
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Verified Buyer Guarantee</strong>
              Review, unwrap, inspect, and approve your items before giving the cash!
            </div>
          </div>

        </aside>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 576px) {
          .form-row-mobile {
            grid-template-columns: 1fr !important;
            gap: 0px !important;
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

export default Checkout;
