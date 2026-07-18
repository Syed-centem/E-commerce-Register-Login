import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, Sparkles, Star, X, Check } from 'lucide-react';

export const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(identifier, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSelect = async (accountName, accountEmail) => {
    setShowGoogleModal(false);
    setLoading(true);
    setError('');

    const simulatedPassword = 'GPass#' + Math.floor(100000 + Math.random() * 900000);
    const simulatedMobile = '987' + Math.floor(1000000 + Math.random() * 9000000);

    try {
      try {
        await login(accountEmail, simulatedPassword);
        navigate('/dashboard');
        return;
      } catch {
        await register(accountName, accountEmail, simulatedMobile, simulatedPassword);
        await login(accountEmail, simulatedPassword);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* Left Side: Clean & Simple FurniHub Showcase */}
      <div className="auth-left-showcase">
        <div className="showcase-content">
          <div className="showcase-badge-pill">
            <Sparkles size={13} />
            <span>FurniHub Member Lounge</span>
          </div>

          <h1 className="showcase-thought">
            Welcome back to<br />your sanctuary.
          </h1>

          <p className="showcase-subthought">
            Log in to manage your orders, saved pieces, and white-glove home delivery.
          </p>

          <div className="simple-highlights">
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>10-Year Warranty Guaranteed</span>
            </div>
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>Priority Concierge Service</span>
            </div>
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>Member Privilege Pricing</span>
            </div>
          </div>
        </div>

        {/* Clean Minimal Quote */}
        <div className="showcase-testimonial">
          <p className="quote-text">
            "Thoughtful living begins with exceptional comfort."
          </p>
          <div className="author-name">FurniHub Concierge Member</div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="auth-right-container">
        <div className="form-header">
          <h2>Sign In to FurniHub</h2>
          <p>Enter your details to access your account</p>
        </div>

        {error && (
          <div className="alert alert-danger" id="login-error-alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} id="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="identifier">Email or Mobile Number</label>
            <div className="input-container">
              <Mail className="input-icon" size={18} />
              <input
                id="identifier"
                type="text"
                className="form-input"
                placeholder="user@example.com or 10-digit mobile"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <label className="form-label" htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
              <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 600 }}>
                Forgot password?
              </Link>
            </div>
            <div className="input-container">
              <Lock className="input-icon" size={18} />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading} id="login-submit-btn" style={{ marginTop: '0.4rem' }}>
            {loading ? 'Authenticating...' : (
              <>
                <span>Sign In</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Divider & Google Sign In Button */}
        <div className="auth-divider">
          <span>or sign in with</span>
        </div>

        <button
          type="button"
          className="btn-google"
          onClick={() => setShowGoogleModal(true)}
          id="google-login-btn"
        >
          <svg viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Sign in with Google</span>
        </button>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent-gold)', fontWeight: 700, textDecoration: 'none' }}>
            Create Account
          </Link>
        </div>
      </div>

      {/* Interactive Google Sign In Simulation Modal */}
      {showGoogleModal && (
        <div className="modal-overlay" onClick={() => setShowGoogleModal(false)}>
          <div className="google-modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <strong style={{ fontSize: '1.05rem' }}>Sign in with Google</strong>
              </div>
              <button onClick={() => setShowGoogleModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5f6368' }}>
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#5f6368', textAlign: 'left', marginBottom: '1rem' }}>
              Choose a Google account to continue to <strong>FurniHub</strong>:
            </p>

            <div className="google-account-chip" onClick={() => handleGoogleSelect('Alex Johnson', 'alex.johnson@gmail.com')}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#1a73e8', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                A
              </div>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#202124' }}>Alex Johnson</div>
                <div style={{ fontSize: '0.775rem', color: '#5f6368' }}>alex.johnson@gmail.com</div>
              </div>
            </div>

            <div className="google-account-chip" onClick={() => handleGoogleSelect('Sophia Laurent', 'sophia.laurent@designers.com')}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#e37400', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                S
              </div>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#202124' }}>Sophia Laurent</div>
                <div style={{ fontSize: '0.775rem', color: '#5f6368' }}>sophia.laurent@designers.com</div>
              </div>
            </div>

            <div style={{ fontSize: '0.725rem', color: '#70757a', marginTop: '1.25rem' }}>
              FurniHub will receive your name, email address, and profile picture in accordance with Google Privacy Policy.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
