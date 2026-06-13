import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, Calendar, Truck, ClipboardList, AlertCircle, MapPin, DollarSign, PackageOpen } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get('/api/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to fetch order history');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'badge-pending';
      case 'Processing': return 'badge-processing';
      case 'Shipped': return 'badge-shipped';
      case 'Delivered': return 'badge-delivered';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '15px' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-muted)' }}>Loading order history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '60px 24px', maxWidth: '600px', textAlign: 'center' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '40px' }}>
          <AlertCircle size={48} style={{ color: 'var(--danger)', marginBottom: '15px' }} />
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Failed to Load</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '25px' }}>{error}</p>
          <button onClick={() => window.location.reload()} className="btn btn-primary btn-sm">Retry Request</button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container flex-center" style={{ minHeight: '65vh', padding: '60px 24px' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '50px 40px', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
          <ClipboardList size={64} style={{ color: 'var(--text-muted)', marginBottom: '20px' }} />
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>No Orders Yet</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.95rem' }}>
            You haven't placed any Cash on Delivery orders yet. Add items to your cart and place your first order!
          </p>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', gap: '8px' }}>
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px', maxWidth: '900px' }}>
      
      {/* Title */}
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <ShoppingBag size={28} style={{ color: 'var(--primary)' }} />
        <span>Your Orders</span>
      </h1>

      {/* Orders list cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {orders.map((order) => (
          <div key={order._id} className="glass-card" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
            
            {/* Top Status Panel */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', gap: '15px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
                
                {/* ID */}
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Order Reference</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>#{order._id}</strong>
                </div>
                
                {/* Date */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>

              </div>

              {/* Status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status:</span>
                <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                  {order.status}
                </span>
              </div>
            </div>

            {/* Middle: Items List inside order */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
              {order.orderItems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ width: '55px', height: '55px', borderRadius: '8px', background: '#111827', overflow: 'hidden', flexShrink: 0, border: '1px solid var(--border-color)' }}>
                    <img src={`/${item.image}`} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                      {item.name}
                    </h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Quantity: {item.quantity} x ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Row: Address and Total */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>
              
              {/* Address details */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', maxWidth: '450px' }}>
                <MapPin size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Delivery Address</span>
                  {order.shippingAddress.address}, {order.shippingAddress.city}, ZIP: {order.shippingAddress.postalCode}<br />
                  Phone Contact: {order.shippingAddress.phone}
                </div>
              </div>

              {/* Price calculation summary */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Truck size={14} />
                  <span>Free Cash on Delivery</span>
                </span>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Amount Due:</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#34d399' }}>
                    ${order.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Orders;
