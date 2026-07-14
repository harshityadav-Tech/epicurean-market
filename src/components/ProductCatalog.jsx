import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { SlidersHorizontal, Search } from 'lucide-react';

export default function ProductCatalog({ products, cart, onAddToCart, onRemoveFromCart, onProductClick, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Categories list
  const categories = ['All', 'Artisanal Cheese', 'Bakery', 'Specialty Oils', 'Spreads & Sweeteners', 'Beverages', 'Chocolates & Confectionery'];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return a.id - b.id; // Featured default
      });
  }, [products, selectedCategory, sortBy, searchQuery]);

  return (
    <section id="catalog" style={{
      padding: '60px 5%',
      maxWidth: '1400px',
      margin: '0 auto',
      transition: 'var(--transition-smooth)'
    }}>
      {/* Section Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div>
          <h2 style={{
            fontSize: '36px',
            color: 'var(--primary-color)',
            marginBottom: '8px'
          }}>
            Browse Our Provisions
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Handpicked ingredients of unmatched grade and organic certification.
          </p>
        </div>

        {/* Sort Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <SlidersHorizontal size={18} style={{ color: 'var(--text-muted)' }} />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              fontSize: '14px',
              outline: 'none',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            <option value="featured">Featured Provisions</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-scroll-container" style={{
        display: 'flex',
        gap: '12px',
        overflowX: 'auto',
        paddingBottom: '16px',
        marginBottom: '32px',
        scrollbarWidth: 'none', // Firefox
        msOverflowStyle: 'none'  // IE/Edge
      }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              padding: '10px 20px',
              borderRadius: '30px',
              border: selectedCategory === category ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
              backgroundColor: selectedCategory === category ? 'var(--primary-color)' : 'var(--bg-card)',
              color: selectedCategory === category ? '#FFFFFF' : 'var(--text-muted)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'var(--transition-smooth)',
              boxShadow: selectedCategory === category ? '0 4px 12px var(--primary-glow)' : 'none'
            }}
            className="category-tab"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {filteredProducts.map((product) => {
            const cartItem = cart.find((item) => item.id === product.id);
            const qty = cartItem ? cartItem.qty : 0;
            return (
              <ProductCard
                key={product.id}
                product={product}
                itemQty={qty}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                onProductClick={onProductClick}
              />
            );
          })}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--border-radius-md)',
          background: 'var(--bg-card)'
        }}>
          <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>No delicacies found</h3>
          <p style={{ color: 'var(--text-muted)' }}>Try refining your search keyword or selected category tab.</p>
        </div>
      )}

      <style>{`
        .category-scroll-container::-webkit-scrollbar {
          display: none; /* Hide scrollbar for Safari and Chrome */
        }
        .category-tab:hover {
          color: ${selectedCategory === 'All' ? '#FFFFFF' : 'var(--primary-color)'};
          border-color: var(--primary-color);
        }
      `}</style>
    </section>
  );
}
