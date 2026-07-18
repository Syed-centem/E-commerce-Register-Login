import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Calendar, Key, CheckCircle2, AlertCircle, ShieldCheck, ShoppingBag, Heart, Award, Sparkles, Clock } from 'lucide-react';

export const Dashboard = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'orders', 'security'
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setError('New Password must contain at least 8 characters, an uppercase letter, a lowercase letter, a digit, and a special character.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to change password');
      }

      setMessage('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1080px', display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'slideUp 0.4s ease-out' }}>
      {/* Header Member Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(17, 22, 34, 0.9) 0%, rgba(30, 38, 56, 0.9) 100%)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '2.5rem',
        backdropFilter: 'blur(16px)',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{
            width: 76,
            height: 76,
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 800,
            color: '#fff',
            boxShadow: 'var(--gold-glow)'
          }}>
            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h1 style={{ fontSize: '1.85rem' }}>Welcome, {user?.fullName}</h1>
              <span style={{ padding: '0.25rem 0.65rem', background: 'rgba(245,158,11,0.15)', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-full)', color: 'var(--accent-gold)', fontSize: '0.75rem', fontWeight: 700 }}>
                Gold Privilege Member
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="var(--success)" />
              Authenticated Session Active (JWT Verified)
            </p>
          </div>
        </div>

        {/* Member Quick Stats */}
        <div style={{ display: 'flex', gap: '1.5rem', background: 'rgba(10, 13, 20, 0.5)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-gold)' }}>100</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Night Trial Active</div>
          </div>
          <div style={{ width: 1, background: 'var(--border-color)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-gold)' }}>#1</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Priority Delivery</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <button
          onClick={() => setActiveTab('profile')}
          className={`btn-secondary ${activeTab === 'profile' ? 'active-tab' : ''}`}
          style={{
            width: 'auto',
            padding: '0.65rem 1.25rem',
            background: activeTab === 'profile' ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.04)',
            borderColor: activeTab === 'profile' ? 'transparent' : 'var(--border-color)',
            color: activeTab === 'profile' ? '#fff' : 'var(--text-secondary)'
          }}
        >
          <User size={16} />
          <span>My Profile</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`btn-secondary ${activeTab === 'orders' ? 'active-tab' : ''}`}
          style={{
            width: 'auto',
            padding: '0.65rem 1.25rem',
            background: activeTab === 'orders' ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.04)',
            borderColor: activeTab === 'orders' ? 'transparent' : 'var(--border-color)',
            color: activeTab === 'orders' ? '#fff' : 'var(--text-secondary)'
          }}
        >
          <ShoppingBag size={16} />
          <span>Orders & Wishlist</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`btn-secondary ${activeTab === 'security' ? 'active-tab' : ''}`}
          style={{
            width: 'auto',
            padding: '0.65rem 1.25rem',
            background: activeTab === 'security' ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.04)',
            borderColor: activeTab === 'security' ? 'transparent' : 'var(--border-color)',
            color: activeTab === 'security' ? '#fff' : 'var(--text-secondary)'
          }}
        >
          <Key size={16} />
          <span>Security Settings</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {/* Account Details Card */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            backdropFilter: 'blur(16px)'
          }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={20} color="var(--accent-gold)" />
              Personal Details
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <User size={18} color="var(--text-muted)" />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Full Name</span>
                  <strong style={{ fontSize: '0.95rem' }}>{user?.fullName}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <Mail size={18} color="var(--text-muted)" />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Email Address</span>
                  <strong style={{ fontSize: '0.95rem' }}>{user?.email}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <Phone size={18} color="var(--text-muted)" />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Mobile Contact</span>
                  <strong style={{ fontSize: '0.95rem' }}>{user?.mobileNumber}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <Calendar size={18} color="var(--text-muted)" />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>FurniHub Member ID</span>
                  <strong style={{ fontSize: '0.95rem' }}>#FH-00{user?.id}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Member Benefits */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            backdropFilter: 'blur(16px)'
          }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={20} color="var(--accent-gold)" />
              FurniHub Privilege Benefits
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.85rem', padding: '0.85rem', background: 'rgba(245,158,11,0.08)', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)' }}>
                <Sparkles size={20} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '0.9rem', color: '#fff' }}>White-Glove Assembly Included</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Complimentary in-room placement and packaging cleanup for all orders.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', padding: '0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <Heart size={20} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '0.9rem', color: '#fff' }}>100-Night Home Trial</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Experience FurniHub furniture in your living space with free return guarantee.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          backdropFilter: 'blur(16px)'
        }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={20} color="var(--accent-gold)" />
            Recent Orders & Curated Collections
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
              <img src="/images/furnihub_hero.png" alt="Living Lounge" style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
              <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <strong style={{ fontSize: '0.95rem' }}>Nordic Oak Armchair</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--success)', background: 'var(--success-bg)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Delivered</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={14} /> Delivered July 12, 2026 • Order #FH-88421
                </div>
              </div>
            </div>

            <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
              <img src="/images/furnihub_detail.png" alt="Velvet Lounge Chair" style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
              <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <strong style={{ fontSize: '0.95rem' }}>Velvet Architectural Lounger</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', background: 'rgba(245,158,11,0.15)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>In Transit</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={14} /> Expected Delivery Tomorrow • Order #FH-99120
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          backdropFilter: 'blur(16px)',
          maxWidth: '600px'
        }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Key size={20} color="var(--accent-gold)" />
            Security & Password Settings
          </h2>

          {error && (
            <div className="alert alert-danger">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div className="alert alert-success">
              <CheckCircle2 size={18} />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} id="change-password-form">
            <div className="form-group">
              <label className="form-label" htmlFor="currentPassword">Current Password</label>
              <input
                id="currentPassword"
                type="password"
                className="form-input no-icon"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="newPassword">New Password</label>
              <input
                id="newPassword"
                type="password"
                className="form-input no-icon"
                placeholder="Min 8 chars (1 Upper, 1 Lower, 1 Digit, 1 Special)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading} id="change-password-btn">
              {loading ? 'Updating Password...' : 'Update Security Password'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
