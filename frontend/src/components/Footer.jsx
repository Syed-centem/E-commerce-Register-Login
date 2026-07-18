import React from 'react';
import { Armchair, ShieldCheck, Truck, Clock, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <Armchair size={18} />
            </div>
            <strong style={{ fontSize: '1.25rem', color: '#fff' }} className="text-gradient">FurniHub</strong>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem', maxWidth: '320px' }}>
            Handcrafting heirloom-quality furniture, Scandinavian lounge seating, and bespoke interior spaces since 2018.
          </p>
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--accent-gold)', fontSize: '0.8rem', fontWeight: 600 }}>
            <span>✓ 10-Yr Warranty</span>
            <span>✓ White Glove Shipping</span>
          </div>
        </div>

        <div>
          <h4 className="footer-col-title">Collections</h4>
          <ul className="footer-links">
            <li><a href="#living">Living Room Loungers</a></li>
            <li><a href="#dining">Solid Teak Dining Sets</a></li>
            <li><a href="#bedroom">Nordic Bed Frames</a></li>
            <li><a href="#lighting">Architectural Lighting</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-col-title">Customer Care</h4>
          <ul className="footer-links">
            <li><a href="#trial">100-Night Home Trial</a></li>
            <li><a href="#care">Leather & Wood Care</a></li>
            <li><a href="#faq">Order Tracking & Returns</a></li>
            <li><a href="#concierge">Interior Design Concierge</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-col-title">VIP Interior Insider</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
            Subscribe for early access to private seasonal drops & design catalogs.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '0.55rem 0.85rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
            <button style={{
              padding: '0.55rem 1rem',
              background: 'var(--accent-gradient)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}>
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div>
          © {new Date().getFullYear()} FurniHub Inc. All rights reserved.
        </div>
        <div style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
          developed by Codestrikers
        </div>
      </div>
    </footer>
  );
};
