import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Search, Grid, Package, Shield, ClipboardList, Menu, X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = ({ keyword, setKeyword }) => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="glass navbar-header" style={{ position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--primary), #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          <Package size={28} style={{ stroke: 'url(#brand-grad)' }} />
          <span>NEXUS</span>
          <svg width="0" height="0">
            <linearGradient id="brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </svg>
        </Link>

        {/* Real-time Keyword Search Bar */}
        <form onSubmit={handleSearchSubmit} className="search-form" style={{ flex: 1, maxWidth: '400px', margin: '0 30px', position: 'relative', display: 'none' /* Will override in CSS or display inline block */ }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ width: '100%', paddingLeft: '45px', height: '42px', borderRadius: '25px', fontSize: '0.9rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        </form>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
            <Grid size={18} />
            <span>Shop</span>
          </Link>

          {/* Cart Icon Link */}
          <Link to="/cart" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', position: 'relative', paddingRight: '8px' }}>
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="flex-center" style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--primary)', color: 'white', fontSize: '0.7rem', fontWeight: 700, borderRadius: '50%', minWidth: '18px', height: '18px', padding: '0 4px', boxShadow: '0 0 10px var(--primary-glow)' }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* Customer Logged-in Orders */}
          {user && (
            <Link to="/orders" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
              <ClipboardList size={18} />
              <span>Orders</span>
            </Link>
          )}

          {/* Admin Dashboard Access */}
          {user && user.role === 'admin' && (
            <Link to="/admin" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 500, color: 'var(--secondary)' }}>
              <Shield size={18} />
              <span>Admin</span>
            </Link>
          )}

          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 5px' }}></div>

          {/* User Sign-In/Register Menu */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div className="flex-center" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm btn-icon" title="Log Out" style={{ border: 'none', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                Register
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="glass mobile-drawer animate-fade-in" style={{ position: 'absolute', top: '80px', left: 0, width: '100%', borderBottom: '1px solid var(--glass-border)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', zIndex: 99 }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
            <Grid size={18} />
            <span>Shop</span>
          </Link>
          <Link to="/cart" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
            <ShoppingCart size={18} />
            <span>Cart ({cartCount})</span>
          </Link>
          {user && (
            <Link to="/orders" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
              <ClipboardList size={18} />
              <span>Orders</span>
            </Link>
          )}
          {user && user.role === 'admin' && (
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border-color)', color: 'var(--secondary)' }}>
              <Shield size={18} />
              <span>Admin Dashboard</span>
            </Link>
          )}
          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '5px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', fontWeight: 700 }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-danger btn-sm" style={{ width: '100%', marginTop: '10px' }}>
                <LogOut size={16} /> Log Out
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                Sign In
              </Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                Register
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Inline styles helper for responsive Navbar rendering */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .search-form { margin: 0 15px !important; }
        }
        @media (min-width: 576px) {
          .search-form { display: block !important; }
        }
        .nav-link {
          padding: 8px 12px;
          border-radius: var(--radius-sm);
        }
        .nav-link:hover {
          color: var(--primary) !important;
          background: rgba(255, 255, 255, 0.03);
        }
      `}</style>
    </header>
  );
};

export default Navbar;
