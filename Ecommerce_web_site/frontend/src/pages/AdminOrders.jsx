import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldAlert, ArrowLeft, RefreshCw, Mail, Phone, Calendar, ClipboardCheck, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch all global orders
  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get('/api/orders');
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to retrieve global orders registry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status trigger
  const handleStatusChange = async (id, newStatus) => {
    setError(null);
    setSuccessMsg('');
    try {
      await axios.put(`/api/orders/${id}/status`, { status: newStatus });
      setSuccessMsg(`Order #${id.slice(-8).toUpperCase()} updated to ${newStatus}`);
      fetchOrders(); // Refresh log
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update order delivery status');
    }
  };

  const getStatusSelectStyle = (status) => {
    switch (status) {
      case 'Pending': return { borderColor: 'var(--warning)', color: 'var(--warning)' };
      case 'Processing': return { borderColor: 'var(--primary)', color: 'var(--primary)' };
      case 'Shipped': return { borderColor: '#3b82f6', color: '#3b82f6' };
      case 'Delivered': return { borderColor: 'var(--secondary)', color: 'var(--secondary)' };
      default: return {};
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px' }}>
      
      {/* Back to dashboard */}
      <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '30px', fontSize: '0.9rem' }} className="back-btn">
        <ArrowLeft size={16} />
        <span>Return to Dashboard</span>
      </Link>

      {/* Title */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ClipboardCheck size={28} style={{ color: 'var(--secondary)' }} />
            <span>Manage Customer Orders</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '5px' }}>
            Inspect buyer details, shipping addresses, items lists, and update delivery logs.
          </p>
        </div>
        
        <button onClick={fetchOrders} className="btn btn-secondary btn-sm" style={{ display: 'flex', gap: '8px' }}>
          <RefreshCw size={14} />
          <span>Refresh List</span>
        </button>
      </div>

      {/* Success banner */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '10px', padding: '12px 16px', color: 'var(--secondary)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <CheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Error banner */}
      {error && (
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '12px 16px', color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Main logs table */}
      {loading ? (
        <div className="flex-center" style={{ minHeight: '40vh', flexDirection: 'column', gap: '15px' }}>
          <div className="spinner"></div>
          <p style={{ color: 'var(--text-muted)' }}>Retrieving global purchases...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-card flex-center" style={{ minHeight: '30vh', flexDirection: 'column', gap: '15px' }}>
          <ShieldAlert size={48} style={{ color: 'var(--text-muted)' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>No orders recorded in system database.</p>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order Reference</th>
                  <th>Customer Profile</th>
                  <th>Purchase Items</th>
                  <th>Delivery Address</th>
                  <th>Total Due (COD)</th>
                  <th style={{ textAlign: 'center' }}>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((ord) => (
                  <tr key={ord._id}>
                    
                    {/* ID */}
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      #{ord._id.slice(-8).toUpperCase()}
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400, marginTop: '4px' }}>
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Customer */}
                    <td>
                      <strong style={{ color: 'var(--text-primary)', display: 'block' }}>{ord.user?.name || 'Guest User'}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                        <Mail size={12} />
                        <span>{ord.user?.email || 'N/A'}</span>
                      </span>
                    </td>

                    {/* Items */}
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '240px' }}>
                        {ord.orderItems.map((item, idx) => (
                          <div key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', flexShrink: 0 }}>x{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Address details */}
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      <strong>{ord.shippingAddress.address}</strong>
                      <span style={{ display: 'block' }}>{ord.shippingAddress.city}, ZIP: {ord.shippingAddress.postalCode}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', color: 'var(--text-muted)' }}>
                        <Phone size={11} />
                        <span>{ord.shippingAddress.phone}</span>
                      </span>
                    </td>

                    {/* Total price */}
                    <td style={{ fontWeight: 800, color: '#34d399', fontSize: '1rem' }}>
                      ${ord.totalPrice.toFixed(2)}
                    </td>

                    {/* Status selection select dropdown */}
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <select
                          value={ord.status}
                          onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                          className="form-control"
                          style={{
                            ...getStatusSelectStyle(ord.status),
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            height: '34px',
                            padding: '4px 10px',
                            borderRadius: '8px',
                            background: 'rgba(255, 255, 255, 0.02)',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          <option value="Pending" style={{ background: 'var(--bg-surface)', color: 'var(--warning)' }}>Pending</option>
                          <option value="Processing" style={{ background: 'var(--bg-surface)', color: 'var(--primary)' }}>Processing</option>
                          <option value="Shipped" style={{ background: 'var(--bg-surface)', color: '#3b82f6' }}>Shipped</option>
                          <option value="Delivered" style={{ background: 'var(--bg-surface)', color: 'var(--secondary)' }}>Delivered</option>
                        </select>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style>{`
        .back-btn:hover {
          color: var(--primary) !important;
          transform: translateX(-4px);
        }
      `}</style>
    </div>
  );
};

export default AdminOrders;
