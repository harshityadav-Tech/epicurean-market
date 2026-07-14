import React, { useState } from 'react';
import { Leaf, Mail, Send, Award, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer id="about" style={{
      backgroundColor: 'var(--bg-card)',
      borderTop: '1px solid var(--border-color)',
      padding: '60px 5% 30px 5%',
      color: 'var(--text-main)',
      transition: 'var(--transition-smooth)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr',
        gap: '40px',
        marginBottom: '40px'
      }}
      className="footer-grid"
      >
        {/* Col 1: Brand details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)' }}>
            <Leaf size={24} strokeWidth={2.5} />
            <h3 className="font-serif" style={{ fontSize: '22px', fontWeight: 700 }}>Epicurean</h3>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Premium certified organic food shop catering to fine culinary tastes. We curate products of uncompromised caliber from ethical micro-farms across India and abroad.
          </p>
          <div style={{ display: 'flex', gap: '12px', fontSize: '13px', color: 'var(--primary-color)', fontWeight: 600, marginTop: '8px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Award size={16} /> FSSAI Certified
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={16} /> ISO 22000
            </span>
          </div>
        </div>

        {/* Col 2: Shop links */}
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Shop Delicacies</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
            <li><a href="#catalog" className="footer-link">Artisanal Cheeses</a></li>
            <li><a href="#catalog" className="footer-link">Specialty Sourdoughs</a></li>
            <li><a href="#catalog" className="footer-link">Cold-Pressed Oils</a></li>
            <li><a href="#catalog" className="footer-link">Kashmiri Teas & Coffees</a></li>
          </ul>
        </div>

        {/* Col 3: Support links */}
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Our Heritage</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
            <li><a href="#" className="footer-link">Sourcing Policy</a></li>
            <li><a href="#" className="footer-link">Organic Standards</a></li>
            <li><a href="#" className="footer-link">Shipping & Returns</a></li>
            <li><a href="#" className="footer-link">Contact Support</a></li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ fontSize: '16px', fontWeight: 600 }}>The Connoisseur Newsletter</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Subscribe to receive exclusive recipes, culinary updates, and early access to rare seasonal provisions.
          </p>

          <form onSubmit={handleSubscribe} style={{ display: 'flex', position: 'relative' }}>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 48px 12px 16px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-body)',
                color: 'var(--text-main)',
                borderRadius: '30px',
                outline: 'none',
                fontSize: '13px',
                transition: 'var(--transition-smooth)'
              }}
              className="footer-email-input"
              required
            />
            <button
              type="submit"
              style={{
                position: 'absolute',
                right: '4px',
                top: '4px',
                bottom: '4px',
                width: '38px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-smooth)'
              }}
              className="footer-subscribe-btn"
            >
              <Send size={14} />
            </button>
          </form>

          {subscribed && (
            <p className="animate-fade-in" style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: 600 }}>
              ✓ Subscribed! Welcome to our tasting table.
            </p>
          )}
        </div>
      </div>

      {/* Under Footer */}
      <div style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        fontSize: '12px',
        color: 'var(--text-muted)',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <span>© {new Date().getFullYear()} Epicurean Market. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
        </div>
      </div>

      <style>{`
        .footer-link {
          text-decoration: none;
          color: var(--text-muted);
          transition: var(--transition-smooth);
        }
        .footer-link:hover {
          color: var(--primary-color);
          transform: translateX(3px);
        }
        .footer-email-input:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }
        .footer-subscribe-btn:hover {
          background-color: var(--primary-light);
        }
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
