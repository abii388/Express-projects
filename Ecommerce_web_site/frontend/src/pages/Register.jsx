import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, AlertCircle, UserPlus, Shield } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('customer'); // Default to customer, allow toggling for easy demo testing!
  const [validationError, setValidationError] = useState('');

  const { register, error, user, loading, setError } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
    setError(null);
  }, [user, navigate, redirect, setError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!name || !email || !password || !confirmPassword) {
      setValidationError('Please fill in all registration fields');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }

    try {
      await register(name, email, password, role);
    } catch (err) {
      // Handled in AuthContext
    }
  };

  return (
    <div className="container flex-center" style={{ minHeight: '85vh', padding: '60px 24px' }}>
      
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '460px', padding: '40px 30px', position: 'relative' }}>
        
        {/* Glow Effects */}
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '100px', height: '100px', background: 'var(--primary)', filter: 'blur(50px)', opacity: 0.2, borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '100px', height: '100px', background: 'var(--secondary)', filter: 'blur(50px)', opacity: 0.1, borderRadius: '50%' }}></div>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>Create Account</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Join Nexus for a premium shopping experience</p>
        </div>

        {/* Error Banners */}
        {(validationError || error) && (
          <div className="flex-center" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '12px 16px', gap: '10px', marginBottom: '20px', color: 'var(--danger)', fontSize: '0.85rem', width: '100%', justifyContent: 'flex-start' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{validationError || error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="John Doe"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', paddingLeft: '45px' }}
              />
              <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                placeholder="you@example.com"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', paddingLeft: '45px' }}
              />
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                placeholder="Min 6 characters"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', paddingLeft: '45px' }}
              />
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                placeholder="Re-enter password"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ width: '100%', paddingLeft: '45px' }}
              />
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          {/* Role selection tab (super useful for local tests!) */}
          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label className="form-label">Choose Role (For Demo Testing)</label>
            <div style={{ display: 'flex', gap: '10px', background: 'rgba(255, 255, 255, 0.03)', padding: '6px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
              <button
                type="button"
                onClick={() => setRole('customer')}
                style={{ flex: 1, padding: '8px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, color: role === 'customer' ? 'white' : 'var(--text-secondary)', background: role === 'customer' ? 'var(--primary)' : 'transparent', transition: 'var(--transition)', cursor: 'pointer' }}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                style={{ flex: 1, padding: '8px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, color: role === 'admin' ? 'white' : 'var(--secondary)', background: role === 'admin' ? 'rgba(16, 185, 129, 0.2)' : 'transparent', border: role === 'admin' ? '1px solid var(--secondary)' : 'none', transition: 'var(--transition)', cursor: 'pointer' }}
              >
                Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', display: 'flex', gap: '10px', fontSize: '0.95rem' }}
          >
            {loading ? (
              <div className="spinner-sm"></div>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>

        </form>

        {/* Redirect */}
        <div style={{ textAlign: 'center', marginTop: '30px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <span>Already have an account? </span>
          <Link to={redirect !== '/' ? `/login?redirect=${redirect}` : '/login'} style={{ color: 'var(--primary)', fontWeight: 600 }} className="auth-footer-link">
            Sign In here
          </Link>
        </div>

      </div>

      <style>{`
        .spinner-sm {
          width: 20px;
          height: 20px;
          border: 2.5px solid rgba(255, 255, 255, 0.2);
          border-top: 2.5px solid white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .auth-footer-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Register;
