import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import RecipePairing from './components/RecipePairing';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';

import { products } from './data/products';
import { recipes } from './data/recipes';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutTotals, setCheckoutTotals] = useState({
    subtotal: 0, discount: 0, discountAmount: 0, shipping: 0, gst: 0, grandTotal: 0
  });

  // Track and apply theme stylesheet rules
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 }];
    });

    // Make the header cart button wobble slightly
    const cartBtn = document.querySelector('.cart-trigger-btn');
    if (cartBtn) {
      cartBtn.classList.add('animate-shake');
      setTimeout(() => cartBtn.classList.remove('animate-shake'), 400);
    }
  };

  const handleRemoveFromCart = (productId, removeAll = false) => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i.id === productId);
      if (!item) return prevCart;

      if (removeAll || item.qty <= 1) {
        return prevCart.filter((i) => i.id !== productId);
      }
      return prevCart.map((i) =>
        i.id === productId ? { ...i, qty: i.qty - 1 } : i
      );
    });
  };

  const handleAddMultipleToCart = (productsList) => {
    setCart((prevCart) => {
      let updatedCart = [...prevCart];
      productsList.forEach((prod) => {
        const existing = updatedCart.find((item) => item.id === prod.id);
        if (existing) {
          updatedCart = updatedCart.map((item) =>
            item.id === prod.id ? { ...item, qty: item.qty + 1 } : item
          );
        } else {
          updatedCart.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, qty: 1 });
        }
      });
      return updatedCart;
    });

    // Animate cart button
    const cartBtn = document.querySelector('.cart-trigger-btn');
    if (cartBtn) {
      cartBtn.classList.add('animate-shake');
      setTimeout(() => cartBtn.classList.remove('animate-shake'), 400);
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCheckoutLaunch = (totalsData) => {
    setCheckoutTotals(totalsData);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const scrollToCatalog = () => {
    const section = document.getElementById('catalog');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-container">
      {/* Navigation Sticky Glass Header */}
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="main-content">
        {/* Hero Presentation Banner */}
        <Hero onExploreClick={scrollToCatalog} />

        {/* Product Grid Catalog with category filters */}
        <ProductCatalog
          products={products}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onProductClick={(p) => setActiveProduct(p)}
          searchQuery={searchQuery}
        />

        {/* Recipe Pairing Engine Section */}
        <RecipePairing 
          recipes={recipes} 
          onAddMultipleToCart={handleAddMultipleToCart} 
        />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Slide-out Cart Drawer Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onCheckout={handleCheckoutLaunch}
      />

      {/* Product Detail Modal Popup */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleAddToCart}
          cartQty={cart.find((i) => i.id === activeProduct.id)?.qty || 0}
        />
      )}

      {/* Checkout Wizard Overlay */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        totals={checkoutTotals}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
