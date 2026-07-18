import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ShieldCheck, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight, Sparkles, Star } from 'lucide-react';

export const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: Send OTP, 2: Verify & Reset
  const [identifier, setIdentifier] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [mockedOtp, setMockedOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send OTP');
      }

      setMockedOtp(data.data.mockOtp);
      setMessage(`Mock OTP generated: ${data.data.mockOtp} (Valid for 15 mins)`);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setError('Password must contain at least 8 characters, an uppercase letter, a lowercase letter, a digit, and a special character.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier,
          otpCode,
          newPassword
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to reset password');
      }

      setMessage('Password reset successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1800);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* Left Side: Brand Showcase */}
      <div className="auth-left-showcase">
        <div className="showcase-content">
          <div className="showcase-badge-pill">
            <Sparkles size={14} />
            <span>FurniHub Account Recovery</span>
          </div>

          <h1 className="showcase-heading">
            Secure Account Access Recovery
          </h1>

          <p className="showcase-subheading">
            Reset your FurniHub password securely using 2-Factor OTP verification sent directly to your registered contact.
          </p>
        </div>

        <div className="showcase-testimonial">
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={15} fill="#fbbf24" stroke="none" />
            ))}
          </div>
          <p className="quote-text">
            "Your security and privacy are protected by 256-bit encrypted token management."
          </p>
          <div className="author-info">
            <ShieldCheck size={28} color="var(--accent-gold)" />
            <div>
              <div className="author-name">FurniHub Security Operations</div>
              <div className="author-role">OAuth 2.0 & JWT Encrypted Protection</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="auth-right-container">
        <div className="form-header">
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.2rem' }}>
            Account Security
          </span>
          <h2>{step === 1 ? 'Forgot Password?' : 'Reset Password'}</h2>
          <p>{step === 1 ? 'Enter registered email or mobile to receive OTP' : 'Enter 6-digit OTP code & new password'}</p>
        </div>

        {error && (
          <div className="alert alert-danger" id="forgot-error-alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="alert alert-success" id="forgot-success-alert">
            <CheckCircle2 size={18} />
            <span>{message}</span>
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleRequestOtp} id="request-otp-form">
            <div className="form-group">
              <label className="form-label" htmlFor="identifier">Registered Email or Mobile Number</label>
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

            <button type="submit" className="btn-primary" disabled={loading} id="request-otp-btn" style={{ marginTop: '0.5rem' }}>
              {loading ? 'Generating OTP...' : (
                <>
                  <span>Send Recovery OTP</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} id="reset-password-form">
            <div className="form-group">
              <label className="form-label" htmlFor="otpCode">One-Time Password (OTP)</label>
              <div className="input-container">
                <ShieldCheck className="input-icon" size={18} />
                <input
                  id="otpCode"
                  type="text"
                  className="form-input"
                  placeholder="Enter 6-digit OTP"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  maxLength={6}
                  required
                />
              </div>
              {mockedOtp && (
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginTop: '0.35rem', display: 'block' }}>
                  Auto-filled test code: <strong>{mockedOtp}</strong>
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="newPassword">New Password</label>
              <div className="input-container">
                <Lock className="input-icon" size={18} />
                <input
                  id="newPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Min 8 chars (1 Upper, 1 Lower, 1 Digit, 1 Special)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} id="reset-password-btn" style={{ marginTop: '0.5rem' }}>
              {loading ? 'Resetting Password...' : (
                <>
                  <span>Reset Password & Log In</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Back to{' '}
          <Link to="/login" style={{ color: 'var(--accent-gold)', fontWeight: 700, textDecoration: 'none' }}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
