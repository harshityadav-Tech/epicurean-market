import React, { useState } from 'react';
import { ShoppingCart, Sun, Moon, Search, Leaf } from 'lucide-react';

export default function Navbar({ cartCount, onCartClick, searchQuery, setSearchQuery, theme, toggleTheme }) {
  const [isSearchActive, setIsSearchActive] = useState(false);

  return (
    <header className="glass sticky-nav" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      width: '100%',
      padding: '16px 5%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 30px var(--shadow-color)',
      transition: 'var(--transition-smooth)'
    }}>
      {/* Brand Logo */}
      <a href="#" className="brand-logo" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textDecoration: 'none',
        color: 'var(--primary-color)',
        fontSize: '24px',
        fontWeight: 'bold',
        transition: 'var(--transition-smooth)'
      }}>
        <Leaf size={28} strokeWidth={2.5} style={{ color: 'var(--primary-color)' }} />
        <span className="font-serif" style={{ letterSpacing: '0.5px' }}>Epicurean</span>
      </a>

      {/* Center Nav Links */}
      <nav className="nav-menu" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '32px'
      }}>
        <a href="#catalog" className="nav-link">Shop</a>
        <a href="#kitchen" className="nav-link">Pairings & Recipes</a>
        <a href="#about" className="nav-link">Our Heritage</a>
      </nav>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Expanded Search Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-body)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          padding: '6px 14px',
          transition: 'var(--transition-smooth)',
          width: isSearchActive ? '200px' : '40px',
          overflow: 'hidden',
          cursor: 'pointer'
        }}
        onClick={() => setIsSearchActive(true)}
        onFocus={() => setIsSearchActive(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget) && searchQuery === '') {
            setIsSearchActive(false);
          }
        }}
        >
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search gourmet..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              background: 'none',
              outline: 'none',
              marginLeft: '8px',
              width: '100%',
              fontSize: '14px',
              color: 'var(--text-main)',
              display: isSearchActive ? 'block' : 'none'
            }}
          />
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme} 
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-main)',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'var(--transition-smooth)'
          }}
          className="theme-btn"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Shopping Cart Icon Trigger */}
        <button 
          onClick={onCartClick}
          style={{
            position: 'relative',
            background: 'none',
            border: 'none',
            color: 'var(--text-main)',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          className="cart-trigger-btn"
        >
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: 'var(--accent-color)',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              fontSize: '11px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
            }}
            className="cart-badge"
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Nav Link CSS styles inline helper */}
      <style>{`
        .nav-link {
          text-decoration: none;
          color: var(--text-muted);
          font-weight: 500;
          font-size: 15px;
          transition: var(--transition-smooth);
          position: relative;
        }
        .nav-link:hover {
          color: var(--primary-color);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--accent-color);
          transition: var(--transition-smooth);
        }
        .theme-btn:hover, .cart-trigger-btn:hover {
          background-color: var(--shadow-color);
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .nav-menu {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
