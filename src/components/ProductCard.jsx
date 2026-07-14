import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Star, Heart } from 'lucide-react';

export default function ProductCard({ product, itemQty, onAddToCart, onRemoveFromCart, onProductClick }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation(); // Avoid triggering open modal
    setIsAnimating(true);
    onAddToCart(product);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onRemoveFromCart(product.id);
  };

  return (
    <div 
      onClick={() => onProductClick(product)}
      className="product-card animate-fade-in"
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--border-radius-md)',
        border: '1px solid var(--border-color)',
        padding: '16px',
        position: 'relative',
        cursor: 'pointer',
        transition: 'var(--transition-smooth)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px var(--shadow-color)',
        overflow: 'hidden'
      }}
    >
      {/* Top badges */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
        top: '16px',
        left: '16px',
        right: '16px',
        zIndex: 5
      }}>
        {product.stock <= 10 ? (
          <span style={{
            fontSize: '11px',
            backgroundColor: '#FFEBEE',
            color: '#D32F2F',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '12px'
          }}>
            Only {product.stock} Left
          </span>
        ) : (
          <span style={{
            fontSize: '11px',
            backgroundColor: 'var(--primary-glow)',
            color: 'var(--primary-color)',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '12px'
          }}>
            {product.category}
          </span>
        )}

        {/* Favorite Heart Trigger */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          style={{
            background: 'var(--glass-bg)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            color: isLiked ? '#D32F2F' : 'var(--text-muted)',
            transition: 'var(--transition-smooth)'
          }}
          className="like-btn"
        >
          <Heart size={16} fill={isLiked ? '#D32F2F' : 'none'} />
        </button>
      </div>

      {/* Image Wrap */}
      <div style={{
        height: '180px',
        width: '100%',
        borderRadius: 'var(--border-radius-sm)',
        overflow: 'hidden',
        background: '#FAF8F5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '16px',
        position: 'relative'
      }}
      className="card-image-wrap"
      >
        <img 
          src={product.image} 
          alt={product.name}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
          style={{
            width: '85%',
            height: '85%',
            objectFit: 'contain',
            transition: 'transform 0.5s ease'
          }}
          className="product-img"
        />
        {/* Placeholder Box Graphic */}
        <div style={{
          display: 'none',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, var(--bg-body), var(--border-color))',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary-color)',
          fontWeight: '700',
          fontSize: '14px',
          textAlign: 'center',
          padding: '20px'
        }}>
          {product.name}
        </div>
      </div>

      {/* Product Information */}
      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Rating Block */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
          <Star size={14} fill="var(--accent-color)" stroke="var(--accent-color)" />
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>
            {product.rating}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            ({product.reviewsCount} reviews)
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif" style={{
          fontSize: '18px',
          color: 'var(--text-main)',
          marginBottom: '8px',
          lineHeight: '1.3',
          minHeight: '48px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.name}
        </h3>

        {/* Short Description */}
        <p style={{
          fontSize: '13px',
          color: 'var(--text-muted)',
          lineHeight: '1.4',
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '36px'
        }}>
          {product.description}
        </p>
      </div>

      {/* Footer / Pricing & Cart Options */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 'auto',
        gap: '12px',
        paddingTop: '12px',
        borderTop: '1px solid var(--border-color)'
      }}>
        {/* Price tag */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Price</span>
          <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary-color)' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Interactive Add to Cart Component */}
        <div style={{ width: '120px' }}>
          {itemQty > 0 ? (
            <div className="qty-selector">
              <button 
                onClick={handleRemove}
                className="qty-btn"
                aria-label="Decrease quantity"
              >
                <Minus size={14} strokeWidth={2.5} />
              </button>
              <span className="qty-display">{itemQty}</span>
              <button 
                onClick={handleAdd}
                className="qty-btn"
                aria-label="Increase quantity"
              >
                <Plus size={14} strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleAdd}
              className={`add-to-cart-btn ${isAnimating ? 'animate-shake' : ''}`}
              style={{
                width: '100%',
                height: '42px',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '13px'
              }}
            >
              <ShoppingCart size={15} /> Add
            </button>
          )}
        </div>
      </div>

      <style>{`
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(27, 67, 50, 0.12);
          border-color: var(--primary-light);
        }
        .product-card:hover .product-img {
          transform: scale(1.06);
        }
        .like-btn:hover {
          transform: scale(1.1);
          background-color: var(--bg-body) !important;
        }
      `}</style>
    </div>
  );
}
