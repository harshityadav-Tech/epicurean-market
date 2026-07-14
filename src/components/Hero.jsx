import React from 'react';
import { ArrowRight, Star, ShieldCheck, Sparkles } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section className="hero-section" style={{
      padding: '80px 5% 60px 5%',
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: '40px',
      alignItems: 'center',
      minHeight: '80vh',
      maxWidth: '1400px',
      margin: '0 auto',
      transition: 'var(--transition-smooth)'
    }}>
      {/* Left Info Column */}
      <div className="hero-left animate-fade-in">
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '30px',
          background: 'var(--accent-glow)',
          border: '1px solid var(--accent-light)',
          color: 'var(--accent-color)',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '20px'
        }}>
          <Sparkles size={14} />
          <span>Curated Indian & Global Delicacies</span>
        </div>
        
        <h1 style={{
          fontSize: 'clamp(36px, 5vw, 64px)',
          lineHeight: '1.1',
          color: 'var(--primary-color)',
          marginBottom: '24px'
        }}>
          A Fine Culinary <br/>
          <span style={{ fontStyle: 'italic', fontWeight: '400', color: 'var(--accent-color)' }}>Marketplace</span> for Connoisseurs.
        </h1>
        
        <p style={{
          fontSize: '18px',
          lineHeight: '1.6',
          color: 'var(--text-muted)',
          marginBottom: '36px',
          maxWidth: '540px'
        }}>
          Indulge in handpicked artisanal ingredients, organic forest harvests, single-origin chocolates, and award-winning cheeses delivered straight to your door.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
          <button 
            onClick={onExploreClick}
            style={{
              padding: '16px 32px',
              borderRadius: '30px',
              fontSize: '16px',
              backgroundColor: 'var(--primary-color)',
              color: '#FFFFFF',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 8px 24px var(--primary-glow)',
              transition: 'var(--transition-smooth)'
            }}
            className="explore-cta-btn"
          >
            Explore Catalog <ArrowRight size={18} />
          </button>
          
          <a 
            href="#kitchen" 
            style={{
              padding: '16px 32px',
              borderRadius: '30px',
              fontSize: '16px',
              border: '2px solid var(--border-color)',
              background: 'transparent',
              color: 'var(--text-main)',
              textDecoration: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'var(--transition-smooth)'
            }}
            className="recipe-cta-btn"
          >
            Pairing Kitchen
          </a>
        </div>

        {/* Micro Badges */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '24px'
        }}>
          <div>
            <h3 style={{ fontSize: '24px', color: 'var(--primary-color)', marginBottom: '4px' }}>100%</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Pure & Certified Organic</p>
          </div>
          <div>
            <h3 style={{ fontSize: '24px', color: 'var(--primary-color)', marginBottom: '4px' }}>4.9 ★</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>From Over 10k Foodies</p>
          </div>
          <div>
            <h3 style={{ fontSize: '24px', color: 'var(--primary-color)', marginBottom: '4px' }}>Free</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Shipping on orders above ₹1,999</p>
          </div>
        </div>
      </div>

      {/* Right Column Visual (Generated Hero Image Container) */}
      <div className="hero-right animate-scale-up" style={{
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {/* Soft Decorative Ambient Background */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '80%',
          height: '80%',
          background: 'var(--primary-glow)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          zIndex: -1
        }} />

        <div style={{
          position: 'relative',
          borderRadius: 'var(--border-radius-lg)',
          overflow: 'hidden',
          boxShadow: '0 20px 50px var(--shadow-color)',
          border: '1px solid var(--border-color)',
          aspectRatio: '4/3',
          width: '100%',
          maxWidth: '560px',
          background: '#FFFFFF'
        }}
        className="hero-image-wrapper"
        >
          <img 
            src="/images/hero.png" 
            alt="Epicurean Market Gourmet Setup"
            onError={(e) => {
              // Fail-safe inline SVG fallback in case the image fails to load or hasn't finished generating
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.8s ease'
            }}
            className="hero-img"
          />
          {/* Beautiful Fallback Graphic */}
          <div style={{
            display: 'none',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
            color: '#FFFFFF',
            padding: '40px',
            textAlign: 'center'
          }}>
            <h2 className="font-serif" style={{ fontSize: '32px', marginBottom: '16px' }}>Epicurean Market</h2>
            <p style={{ fontSize: '15px', opacity: 0.9, maxWidth: '320px' }}>Enjoy premium chocolates, organic honey, artisanal sourdough and extra virgin truffle oils.</p>
          </div>

          {/* Floating Live Card Overlay */}
          <div className="glass" style={{
            position: 'absolute',
            bottom: '24px',
            left: '24px',
            padding: '16px',
            borderRadius: 'var(--border-radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Gourmet Quality</p>
              <h4 style={{ fontSize: '15px', color: 'var(--text-main)', margin: 0, fontWeight: 700 }}>100% Certified Safe</h4>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .explore-cta-btn:hover {
          background-color: var(--primary-light);
          transform: translateY(-3px);
          box-shadow: 0 12px 28px var(--primary-glow);
        }
        .recipe-cta-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateY(-3px);
        }
        .hero-image-wrapper:hover .hero-img {
          transform: scale(1.05);
        }
        @media (max-width: 992px) {
          .hero-section {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 40px 5%;
          }
          .hero-left {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-left p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-left div[style*="display: grid"] {
            width: 100%;
          }
          .explore-cta-btn, .recipe-cta-btn {
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
