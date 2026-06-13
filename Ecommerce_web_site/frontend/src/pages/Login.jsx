import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, AlertCircle, LogIn, UserPlus } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const { login, error, user, loading, setError } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already logged in
  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
    // Clear errors when entering page
    setError(null);
  }, [user, navigate, redirect, setError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!email || !password) {
      setValidationError('Please enter all credentials');
      return;
    }

    try {
      await login(email, password);
    } catch (err) {
      // Handled in AuthContext
    }
  };

  return (
    <div className="container flex-center" style={{ minHeight: '80vh', padding: '60px 24px' }}>
      
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '40px 30px', position: 'relative' }}>
        
        {/* Glow Effects */}
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '100px', height: '100px', background: 'var(--primary)', filter: 'blur(50px)', opacity: 0.2, borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '100px', height: '100px', background: 'var(--secondary)', filter: 'blur(50px)', opacity: 0.1, borderRadius: '50%' }}></div>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Sign in to continue your premium shopping</p>
        </div>

        {/* Error Banners */}
        {(validationError || error) && (
          <div className="flex-center" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '12px 16px', gap: '10px', marginBottom: '20px', color: 'var(--danger)', fontSize: '0.85rem', width: '100%', justifyContent: 'flex-start' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{validationError || error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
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

          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                placeholder="••••••••"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', paddingLeft: '45px' }}
              />
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', marginTop: '10px', display: 'flex', gap: '10px', fontSize: '0.95rem' }}
          >
            {loading ? (
              <div className="spinner-sm"></div>
            ) : (
              <>
                <LogIn size={18} />
                <span>Sign In</span>
              </>
            )}
          </button>

        </form>

        {/* Footer Redirect */}
        <div style={{ textAlign: 'center', marginTop: '30px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <span>Don't have an account? </span>
          <Link to={redirect !== '/' ? `/register?redirect=${redirect}` : '/register'} style={{ color: 'var(--primary)', fontWeight: 600 }} className="auth-footer-link">
            Register here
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

export default Login;
