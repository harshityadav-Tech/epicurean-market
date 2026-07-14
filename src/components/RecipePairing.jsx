import React, { useState } from 'react';
import { ChefHat, Clock, Sparkles, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { products } from '../data/products';

export default function RecipePairing({ recipes, onAddMultipleToCart }) {
  const [expandedRecipe, setExpandedRecipe] = useState(null);
  const [successAnimationId, setSuccessAnimationId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedRecipe(expandedRecipe === id ? null : id);
  };

  const getProductsForRecipe = (productIds) => {
    // Ensure productIds is an array
    const ids = Array.isArray(productIds) ? productIds : [productIds];
    return products.filter((p) => ids.includes(p.id));
  };

  const calculateRecipeCost = (productIds) => {
    const recipeProducts = getProductsForRecipe(productIds);
    return recipeProducts.reduce((sum, p) => sum + p.price, 0);
  };

  const handleAddIngredients = (recipe, e) => {
    e.stopPropagation();
    const recipeProducts = getProductsForRecipe(recipe.productsUsed);
    onAddMultipleToCart(recipeProducts);
    
    // Trigger localized visual success feedback
    setSuccessAnimationId(recipe.id);
    setTimeout(() => {
      setSuccessAnimationId(null);
    }, 2000);
  };

  return (
    <section id="kitchen" style={{
      padding: '80px 5%',
      backgroundColor: 'var(--bg-body)',
      borderTop: '1px solid var(--border-color)',
      borderBottom: '1px solid var(--border-color)',
      maxWidth: '1400px',
      margin: '0 auto',
      transition: 'var(--transition-smooth)'
    }}>
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '30px',
          background: 'var(--primary-glow)',
          color: 'var(--primary-color)',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '16px'
        }}>
          <ChefHat size={16} />
          <span>The Epicurean Test Kitchen</span>
        </div>
        <h2 style={{ fontSize: '36px', color: 'var(--primary-color)', marginBottom: '12px' }}>
          Gourmet Pairings & Recipes
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '600px', margin: '0 auto' }}>
          Discover culinary inspirations designed by our chefs. Unlock one-click bundle loading to add all necessary recipe ingredients directly into your shopping cart.
        </p>
      </div>

      {/* Recipes Stack */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {recipes.map((recipe) => {
          const isExpanded = expandedRecipe === recipe.id;
          const recipeCost = calculateRecipeCost(recipe.productsUsed);
          const recipeProducts = getProductsForRecipe(recipe.productsUsed);
          const isSuccessful = successAnimationId === recipe.id;

          return (
            <div 
              key={recipe.id}
              style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid var(--border-color)',
                padding: '24px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                boxShadow: '0 4px 15px var(--shadow-color)'
              }}
              onClick={() => toggleExpand(recipe.id)}
            >
              {/* Collapsed Header Summary */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--primary-glow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-color)'
                  }}>
                    <ChefHat size={30} />
                  </div>
                  <div>
                    <h3 className="font-serif" style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '4px' }}>
                      {recipe.name}
                    </h3>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} /> Prep: {recipe.prepTime}
                      </span>
                      <span>Difficulty: {recipe.difficulty}</span>
                      <span>Servings: {recipe.servings}</span>
                    </div>
                  </div>
                </div>

                {/* Right controls - Bundle Price & Add */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} onClick={(e) => e.stopPropagation()}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Bundle Price</span>
                    <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary-color)' }}>
                      ₹{recipeCost.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleAddIngredients(recipe, e)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      backgroundColor: isSuccessful ? 'var(--success)' : 'var(--primary-color)',
                      color: 'white',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: '0 4px 12px var(--shadow-color)',
                      transition: 'var(--transition-smooth)',
                      minWidth: '150px',
                      justifyContent: 'center'
                    }}
                  >
                    {isSuccessful ? (
                      <>
                        <Check size={14} /> Added Bundle
                      </>
                    ) : (
                      <>
                        <Plus size={14} /> Add Ingredients
                      </>
                    )}
                  </button>

                  <div style={{ color: 'var(--text-muted)' }} onClick={() => toggleExpand(recipe.id)}>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
              </div>

              {/* Expanded details section */}
              {isExpanded && (
                <div 
                  className="animate-fade-in"
                  style={{
                    marginTop: '24px',
                    paddingTop: '24px',
                    borderTop: '1px solid var(--border-color)',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '32px'
                  }}
                >
                  {/* Left: Recipe Directions */}
                  <div>
                    <h4 style={{ fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>
                      Instructions
                    </h4>
                    <ol style={{
                      paddingLeft: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      fontSize: '14px',
                      lineHeight: '1.6',
                      color: 'var(--text-muted)'
                    }}>
                      {recipe.instructions.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Right: Ingredient Provisions Checklist */}
                  <div>
                    <h4 style={{ fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>
                      Provisions Needed
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {recipeProducts.map((p) => (
                        <div 
                          key={p.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px 12px',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            background: 'var(--bg-body)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src={p.image} alt={p.name} style={{ width: '32px', height: '32px', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />
                            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-main)' }}>{p.name}</span>
                          </div>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary-color)' }}>
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
