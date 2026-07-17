import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Armchair, LogOut, User as UserIcon, LogIn, UserPlus } from 'lucide-react';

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
        <div style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: 'var(--accent-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: '0 0 15px rgba(236, 72, 153, 0.4)'
        }}>
          <Armchair size={22} />
        </div>
        <span className="text-gradient" style={{ fontSize: '1.45rem', fontWeight: 800 }}>FurniHub</span>
      </Link>

      <div className="nav-links">
        {token && user ? (
          <>
            <Link to="/dashboard" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <UserIcon size={18} />
              <span>{user.fullName}</span>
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
            <Link to="/login" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>
            <Link to="/register" className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.1rem', fontSize: '0.875rem', textDecoration: 'none' }}>
              <UserPlus size={16} />
              <span>Register</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};
