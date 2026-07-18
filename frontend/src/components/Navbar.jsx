import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Armchair, LogOut, User as UserIcon, LogIn, UserPlus, Search, ShoppingBag } from 'lucide-react';

export const Navbar = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <div className="logo-badge">
          <Armchair size={22} />
        </div>
        <div>
          <span className="brand-text text-gradient">FurniHub</span>
          <span className="brand-tag" style={{ display: 'block' }}>Luxury Living</span>
        </div>
      </Link>

      <div className="nav-center-search">
        <Search size={16} color="var(--accent-gold)" />
        <span>Search handcrafted chairs, tables, lighting...</span>
      </div>

      <div className="nav-links">
        {token && user ? (
          <>
            <Link to="/dashboard" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.45rem 0.9rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
              <UserIcon size={16} color="var(--accent-gold)" />
              <span style={{ fontWeight: 600 }}>{user.fullName}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="btn-secondary"
              style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>
            <Link to="/register" className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.25rem', fontSize: '0.875rem', textDecoration: 'none' }}>
              <UserPlus size={16} />
              <span>Register</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};
