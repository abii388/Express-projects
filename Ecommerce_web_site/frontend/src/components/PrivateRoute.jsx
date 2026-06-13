import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '15px' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-secondary)' }}>Authenticating...</p>
        <style>{`
          .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid var(--border-color);
            border-top: 4px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
};

export const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '15px' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-secondary)' }}>Checking permissions...</p>
        <style>{`
          .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid var(--border-color);
            border-top: 4px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (user && user.role === 'admin') {
    return children;
  }

  return (
    <div className="container" style={{ margin: '80px auto', maxWidth: '600px', textAlign: 'center' }}>
      <div className="glass-card animate-fade-in" style={{ padding: '40px' }}>
        <h2 style={{ color: 'var(--danger)', marginBottom: '15px' }}>Access Denied</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '25px' }}>
          You do not have administrative privileges to access this area.
        </p>
        <Navigate to="/" replace />
      </div>
    </div>
  );
};
