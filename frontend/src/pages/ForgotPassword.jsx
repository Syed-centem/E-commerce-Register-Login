import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ShieldCheck, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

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
    <div className="auth-card">
      <div className="auth-header">
        <h1>Forgot Password</h1>
        <p>{step === 1 ? 'Enter your email or mobile to receive an OTP' : 'Verify OTP & Set New Password'}</p>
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

          <button type="submit" className="btn-primary" disabled={loading} id="request-otp-btn">
            {loading ? 'Generating OTP...' : (
              <>
                <span>Send OTP</span>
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
              <span style={{ fontSize: '0.8rem', color: 'var(--success)', marginTop: '0.35rem', display: 'block' }}>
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
                placeholder="Enter strong new password"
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

          <button type="submit" className="btn-primary" disabled={loading} id="reset-password-btn">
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
        <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
          Sign In
        </Link>
      </div>
    </div>
  );
};
