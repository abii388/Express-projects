import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Shield, ShoppingBag, Package, DollarSign, ArrowRight, Activity, Clock, FileSpreadsheet, PlusCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get('/api/orders/stats');
        setStats(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to retrieve admin dashboard stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '15px' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-muted)' }}>Fetching dashboard diagnostics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '60px 24px', maxWidth: '600px', textAlign: 'center' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '40px', borderLeft: '4px solid var(--danger)' }}>
          <h2 style={{ color: 'var(--danger)', marginBottom: '15px' }}>Dashboard Error</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{error}</p>
          <button onClick={() => window.location.reload()} className="btn btn-secondary btn-sm">Refresh Dashboard</button>
        </div>
      </div>
    );
  }

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'badge-pending';
      case 'Processing': return 'badge-processing';
      case 'Shipped': return 'badge-shipped';
      case 'Delivered': return 'badge-delivered';
      default: return '';
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 80px' }}>
      
      {/* Admin Title Banner */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Shield size={28} style={{ color: 'var(--secondary)' }} />
            <span>Admin Console</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '5px' }}>
            Overview of store inventory, earnings, and delivery statuses.
          </p>
        </div>
        
        {/* Shortcut Action Buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/admin/products" className="btn btn-secondary btn-sm" style={{ display: 'flex', gap: '8px' }}>
            <Package size={16} />
            <span>Manage Catalog</span>
          </Link>
          <Link to="/admin/orders" className="btn btn-primary btn-sm" style={{ display: 'flex', gap: '8px' }}>
            <ShoppingBag size={16} />
            <span>Track Orders</span>
          </Link>
        </div>
      </div>

      {/* Grid of 3 Stat Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '50px' }}>
        
        {/* Stat Revenue */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px' }}>
          <div className="flex-center" style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(52, 211, 153, 0.1)', color: 'var(--secondary)' }}>
            <DollarSign size={28} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Sales (COD)</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34d399', marginTop: '4px' }}>
              ${stats.totalRevenue.toFixed(2)}
            </h2>
          </div>
        </div>

        {/* Stat Orders */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px' }}>
          <div className="flex-center" style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
            <ShoppingBag size={28} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Orders</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
              {stats.totalOrders}
            </h2>
          </div>
        </div>

        {/* Stat Products */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px' }}>
          <div className="flex-center" style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
            <Package size={28} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Catalog</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
              {stats.totalProducts}
            </h2>
          </div>
        </div>

      </div>

      {/* Split view: Recent Orders Table & Category charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '40px' }} className="admin-split-layout">
        
        {/* Left Column: Recent Orders Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={18} style={{ color: 'var(--primary)' }} />
              <span>Recent Activity</span>
            </h3>
            
            <Link to="/admin/orders" style={{ fontSize: '0.85rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }} className="dashboard-text-link">
              <span>View All Orders</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
            {stats.recentOrders.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No recent orders placed.
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Placed</th>
                      <th>Total</th>
                      <th>Delivery Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((ord) => (
                      <tr key={ord._id}>
                        <td>
                          <Link to={`/admin/orders`} style={{ fontWeight: 600, color: 'var(--primary)' }}>
                            #{ord._id.slice(-8).toUpperCase()}
                          </Link>
                        </td>
                        <td>{ord.user?.name || 'Guest User'}</td>
                        <td>{new Date(ord.createdAt).toLocaleDateString()}</td>
                        <td style={{ fontWeight: 700 }}>${ord.totalPrice.toFixed(2)}</td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(ord.status)}`}>
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Inventory Category Counts */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={18} style={{ color: 'var(--secondary)' }} />
            <span>Product Distribution</span>
          </h3>

          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {Object.keys(stats.categoryCounts).length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No items in catalog yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {Object.entries(stats.categoryCounts).map(([cat, val]) => {
                  const percent = (val / stats.totalProducts) * 100;
                  return (
                    <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{cat}</span>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{val} items ({percent.toFixed(0)}%)</span>
                      </div>
                      
                      {/* Premium indicator track */}
                      <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '4px' }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </aside>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .admin-split-layout {
            grid-template-columns: 1fr !important;
          }
        }
        .dashboard-text-link:hover span {
          text-decoration: underline;
        }
        .dashboard-text-link:hover svg {
          transform: translateX(4px);
          transition: transform 0.2s;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
