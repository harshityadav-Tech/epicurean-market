import React from 'react';
import { X, Star, AlertTriangle, Shield, CheckCircle } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart, cartQty }) {
  if (!product) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}
    onClick={onClose}
    >
      <div 
        className="animate-scale-up"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)',
          border: '1px solid var(--border-color)',
          maxWidth: '850px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
          position: 'relative',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '32px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-body)',
            border: '1px solid var(--border-color)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-main)',
            transition: 'var(--transition-smooth)',
            zIndex: 10
          }}
          className="modal-close-btn"
        >
          <X size={18} />
        </button>

        {/* Left Column: Image & Certifications */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{
            background: 'var(--bg-body)',
            borderRadius: 'var(--border-radius-md)',
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            aspectRatio: '1',
            border: '1px solid var(--border-color)'
          }}>
            <img 
              src={product.image} 
              alt={product.name}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
              style={{
                width: '90%',
                height: '90%',
                objectFit: 'contain'
              }}
            />
            {/* Fallback Graphic */}
            <div style={{
              display: 'none',
              width: '100%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, var(--bg-body), var(--border-color))',
              color: 'var(--primary-color)',
              fontWeight: 700
            }}>
              {product.name}
            </div>
          </div>

          {/* Guarantee Badges */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            background: 'var(--bg-body)',
            padding: '16px',
            borderRadius: 'var(--border-radius-sm)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <Shield size={16} style={{ color: 'var(--primary-color)' }} />
              <span style={{ fontWeight: 600 }}>Ethically Sourced & Harvested</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <CheckCircle size={16} style={{ color: 'var(--primary-color)' }} />
              <span style={{ fontWeight: 600 }}>Pure Vegetarian / Plant-Based</span>
            </div>
          </div>
        </div>

        {/* Right Column: Descriptions & Tables */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <span style={{
              fontSize: '12px',
              backgroundColor: 'var(--primary-glow)',
              color: 'var(--primary-color)',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '12px'
            }}>
              {product.category}
            </span>
            <h2 className="font-serif" style={{
              fontSize: '28px',
              color: 'var(--text-main)',
              marginTop: '10px',
              marginBottom: '6px'
            }}>
              {product.name}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Star size={16} fill="var(--accent-color)" stroke="var(--accent-color)" />
              <span style={{ fontWeight: 700, fontSize: '14px' }}>{product.rating}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>({product.reviewsCount} verified reviews)</span>
            </div>
          </div>

          <p style={{
            fontSize: '14px',
            lineHeight: '1.6',
            color: 'var(--text-muted)'
          }}>
            {product.description}
          </p>

          {/* Pricing & Add block */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            background: 'var(--bg-body)',
            borderRadius: 'var(--border-radius-sm)',
            border: '1px solid var(--border-color)'
          }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Price per unit</span>
              <h3 style={{ fontSize: '24px', color: 'var(--primary-color)', fontWeight: 700 }}>
                ₹{product.price.toLocaleString('en-IN')}
              </h3>
            </div>
            <button
              onClick={() => onAddToCart(product)}
              style={{
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '30px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 12px var(--primary-glow)',
                transition: 'var(--transition-smooth)'
              }}
              className="modal-add-btn"
            >
              Add to Basket {cartQty > 0 && `(${cartQty})`}
            </button>
          </div>

          {/* Details Tabs (Nutrition & Ingredients) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
              Specification Details
            </h4>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              fontSize: '13px'
            }}>
              <div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Net Weight / Volume</p>
                <p style={{ fontWeight: 600 }}>{product.details.weight || product.details.volume || product.details.quantity || 'N/A'}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Origin Region</p>
                <p style={{ fontWeight: 600 }}>{product.details.origin}</p>
              </div>
            </div>

            {/* Ingredients Listing */}
            <div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>Key Ingredients</p>
              <p style={{ fontSize: '13px', fontWeight: 500 }}>
                {product.details.ingredients.join(', ')}
              </p>
            </div>

            {/* Nutrition Information Table */}
            <div style={{
              background: 'var(--bg-body)',
              borderRadius: 'var(--border-radius-sm)',
              padding: '12px',
              border: '1px solid var(--border-color)'
            }}>
              <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Nutritional Information</p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px',
                textAlign: 'center',
                fontSize: '12px'
              }}>
                <div>
                  <p style={{ color: 'var(--text-muted)' }}>Energy</p>
                  <p style={{ fontWeight: 600, marginTop: '2px' }}>{product.details.nutrition.calories}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }}>Fat</p>
                  <p style={{ fontWeight: 600, marginTop: '2px' }}>{product.details.nutrition.fat}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }}>Carbs</p>
                  <p style={{ fontWeight: 600, marginTop: '2px' }}>{product.details.nutrition.carbs}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)' }}>Sodium</p>
                  <p style={{ fontWeight: 600, marginTop: '2px' }}>{product.details.nutrition.sodium}</p>
                </div>
              </div>
            </div>

            {/* Allergen Warning Box */}
            {product.details.allergens[0] !== "None" && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid #FFE0B2',
                backgroundColor: '#FFF3E0',
                color: '#E65100',
                fontSize: '12px'
              }}>
                <AlertTriangle size={16} />
                <span>
                  <strong>Allergen Warning:</strong> Contains {product.details.allergens.join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .modal-close-btn:hover {
          background-color: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
          transform: rotate(90deg);
        }
        .modal-add-btn:hover {
          background-color: var(--primary-light);
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          div[style*="display: grid"] {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
