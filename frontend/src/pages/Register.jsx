import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight, Sparkles, Star, X, Check } from 'lucide-react';

export const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getPasswordStrength = (pass) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++;
    if (/\d/.test(pass)) score++;
    if (/[@$!%*?&#]/.test(pass)) score++;
    return score;
  };

  const passwordScore = getPasswordStrength(formData.password);

  const validate = () => {
    if (formData.fullName.trim().length < 3 || formData.fullName.trim().length > 100) {
      return 'Full Name must be between 3 and 100 characters.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return 'Please enter a valid email address.';
    }
    if (!/^[0-9]{10}$/.test(formData.mobileNumber)) {
      return 'Mobile Number must be exactly 10 digits.';
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      return 'Password must contain at least 8 characters, an uppercase letter, a lowercase letter, a digit, and a special character.';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await register(formData.fullName, formData.email, formData.mobileNumber, formData.password);
      setSuccessMsg('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSelect = async (accountName, accountEmail) => {
    setShowGoogleModal(false);
    setLoading(true);
    setError('');
    setSuccessMsg('');

    const simulatedMobile = '987' + Math.floor(1000000 + Math.random() * 9000000);
    const simulatedPassword = 'GPass#' + Math.floor(100000 + Math.random() * 900000);

    try {
      await register(accountName, accountEmail, simulatedMobile, simulatedPassword);
      setSuccessMsg(`Welcome ${accountName}! Google Account registered successfully. Redirecting to login...`);
      setTimeout(() => {
        navigate('/login');
      }, 1600);
    } catch (err) {
      if (err.message && err.message.toLowerCase().includes('already')) {
        setError('This Google email is already registered. Please sign in instead.');
      } else {
        setError(err.message || 'Google signup failed');
      }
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
            <span>FurniHub Living</span>
          </div>

          <h1 className="showcase-thought">
            Designed for comfort.<br />Built for home.
          </h1>

          <p className="showcase-subthought">
            Explore handcrafted furniture made to bring warmth and timeless elegance to every space.
          </p>

          <div className="simple-highlights">
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>Handcrafted Teak & Oak</span>
            </div>
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>100-Night Home Trial</span>
            </div>
            <div className="simple-pill">
              <Check size={14} color="var(--accent-gold)" />
              <span>Free Delivery & Assembly</span>
            </div>
          </div>
        </div>

        {/* Clean Minimal Quote */}
        <div className="showcase-testimonial">
          <p className="quote-text">
            "Simple, beautiful design and exceptionally crafted furniture."
          </p>
          <div className="author-name">FurniHub Furniture Collection</div>
        </div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="auth-right-container">
        <div className="form-header">
          <h2>Create Account</h2>
          <p>Register to get started with FurniHub</p>
        </div>

        {error && (
          <div className="alert alert-danger" id="register-error-alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="alert alert-success" id="register-success-alert">
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} id="register-form">
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">Full Name</label>
            <div className="input-container">
              <User className="input-icon" size={18} />
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="form-input"
                placeholder="e.g. Alex Johnson"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-container">
              <Mail className="input-icon" size={18} />
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="alex.johnson@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="mobileNumber">Mobile Number (10 Digits)</label>
            <div className="input-container">
              <Phone className="input-icon" size={18} />
              <input
                id="mobileNumber"
                name="mobileNumber"
                type="tel"
                className="form-input"
                placeholder="9876543210"
                value={formData.mobileNumber}
                onChange={handleChange}
                maxLength={10}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-container">
              <Lock className="input-icon" size={18} />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Min 8 chars (1 Upper, 1 Lower, 1 Digit, 1 Special)"
                value={formData.password}
                onChange={handleChange}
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

            {formData.password && (
              <div className="password-strength-meter">
                <div className={`strength-step ${passwordScore >= 1 ? (passwordScore <= 2 ? 'active-weak' : passwordScore === 3 ? 'active-medium' : 'active-strong') : ''}`} />
                <div className={`strength-step ${passwordScore >= 2 ? (passwordScore === 2 ? 'active-weak' : passwordScore === 3 ? 'active-medium' : 'active-strong') : ''}`} />
                <div className={`strength-step ${passwordScore >= 3 ? (passwordScore === 3 ? 'active-medium' : 'active-strong') : ''}`} />
                <div className={`strength-step ${passwordScore >= 4 ? 'active-strong' : ''}`} />
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={loading} id="register-submit-btn" style={{ marginTop: '0.4rem' }}>
            {loading ? 'Creating Account...' : (
              <>
                <span>Register Now</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Divider & Google Sign Up Button */}
        <div className="auth-divider">
          <span>or sign up with</span>
        </div>

        <button
          type="button"
          className="btn-google"
          onClick={() => setShowGoogleModal(true)}
          id="google-signup-btn"
        >
          <svg viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Sign up with Google</span>
        </button>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-gold)', fontWeight: 700, textDecoration: 'none' }}>
            Sign In
          </Link>
        </div>
      </div>

      {/* Interactive Google Sign In / Sign Up Simulation Modal */}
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
                <strong style={{ fontSize: '1.05rem' }}>Sign up with Google</strong>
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
