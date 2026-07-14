import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onAddToCart, onRemoveFromCart, onClearCart, onCheckout }) {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState('');

  if (!isOpen) return null;

  // Totals calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discountAmount = Math.round(subtotal * (discount / 100));
  const shipping = subtotal > 1999 || subtotal === 0 ? 0 : 150;
  const gst = Math.round((subtotal - discountAmount) * 0.18); // 18% GST
  const grandTotal = subtotal - discountAmount + shipping + gst;

  const handleApplyPromo = () => {
    const code = promoCode.toUpperCase().trim();
    if (code === 'EPICUREAN10') {
      setDiscount(10);
      setPromoApplied('EPICUREAN10');
      setPromoCode('');
    } else if (code === 'MASALA15') {
      setDiscount(15);
      setPromoApplied('MASALA15');
      setPromoCode('');
    } else {
      alert('Invalid Promo Code! Try EPICUREAN10 or MASALA15');
    }
  };

  const handleRemovePromo = () => {
    setDiscount(0);
    setPromoApplied('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      zIndex: 900,
      display: 'flex',
      justifyContent: 'flex-end'
    }}
    onClick={onClose}
    >
      <div 
        className="animate-slide-in-right glass"
        style={{
          width: '100%',
          maxWidth: '480px',
          height: '100%',
          backgroundColor: 'var(--bg-card)',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '16px',
          marginBottom: '20px'
        }}>
          <h2 className="font-serif" style={{ fontSize: '24px', color: 'var(--text-main)' }}>Your Basket</h2>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px'
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart items list */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          paddingRight: '4px',
          marginBottom: '20px'
        }}>
          {cart.length > 0 ? (
            cart.map((item) => (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'center',
                  padding: '12px',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  backgroundColor: 'var(--bg-body)'
                }}
              >
                {/* Thumb */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '8px',
                  background: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-color)',
                  flexShrink: 0
                }}>
                  <img src={item.image} alt={item.name} style={{ width: '80%', height: '80%', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />
                </div>

                {/* Details */}
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '15px', color: 'var(--text-main)', marginBottom: '4px', fontWeight: 600 }}>{item.name}</h4>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary-color)' }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Controls */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <button 
                    onClick={() => onRemoveFromCart(item.id, true)} 
                    style={{ background: 'none', border: 'none', color: '#D32F2F', cursor: 'pointer', padding: '2px' }}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid var(--primary-color)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    height: '28px',
                    background: 'white'
                  }}>
                    <button 
                      onClick={() => onRemoveFromCart(item.id)} 
                      style={{ background: 'none', border: 'none', padding: '0 8px', cursor: 'pointer', color: 'var(--primary-color)' }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: '13px', fontWeight: 700, padding: '0 4px', minWidth: '16px', textAlign: 'center' }}>
                      {item.qty}
                    </span>
                    <button 
                      onClick={() => onAddToCart(item)} 
                      style={{ background: 'none', border: 'none', padding: '0 8px', cursor: 'pointer', color: 'var(--primary-color)' }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: 'var(--text-muted)'
            }}>
              <ShoppingCart size={48} style={{ strokeWidth: 1, marginBottom: '16px' }} />
              <p>Your basket is currently empty.</p>
            </div>
          )}
        </div>

        {/* Promo Codes & Summaries (Sticky Bottom) */}
        {cart.length > 0 && (
          <div style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            backgroundColor: 'var(--bg-card)'
          }}>
            {/* Promo Code Input */}
            {promoApplied ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #C8E6C9',
                backgroundColor: '#E8F5E9',
                color: '#2E7D32',
                fontSize: '13px'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Ticket size={16} /> Promo <strong>{promoApplied}</strong> Applied ({discount}% Off)
                </span>
                <button 
                  onClick={handleRemovePromo} 
                  style={{ background: 'none', border: 'none', color: '#D32F2F', fontWeight: 600, cursor: 'pointer' }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Promo Code (e.g. EPICUREAN10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{
                    flexGrow: 1,
                    padding: '8px 12px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-body)',
                    color: 'var(--text-main)',
                    borderRadius: 'var(--border-radius-sm)',
                    outline: 'none',
                    fontSize: '13px'
                  }}
                />
                <button
                  onClick={handleApplyPromo}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 'var(--border-radius-sm)',
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 600
                  }}
                >
                  Apply
                </button>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '14px',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span style={{ fontWeight: 600 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2E7D32' }}>
                  <span>Discount ({discount}%)</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Delivery Charges</span>
                <span>{shipping === 0 ? <strong style={{ color: '#2E7D32' }}>FREE</strong> : `₹${shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Estimated GST (18%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 700, marginTop: '4px' }}>
                <span>Grand Total</span>
                <span style={{ color: 'var(--primary-color)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Trust and Checkout button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                <ShieldCheck size={14} style={{ color: 'var(--primary-color)' }} />
                <span>Encrypted checkout. Real-time Indian UPI validation active.</span>
              </div>
              <button
                onClick={() => onCheckout({ subtotal, discount, discountAmount, shipping, gst, grandTotal })}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '30px',
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 18px var(--primary-glow)',
                  transition: 'var(--transition-smooth)'
                }}
                className="cart-checkout-btn"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .cart-checkout-btn:hover {
          background-color: var(--primary-light);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}
