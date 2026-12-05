import React, { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const CATEGORIES = ["All", "Electronics", "Accessories", "Fashion", "Home Decor", "Home Essentials", "Wellness", "Beauty", "Furniture"];

export const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useAuth();

  const plan = user?.subscription?.plan || 'free';

  useEffect(() => {
    setLoading(true);
    let url = `${API_URL}/products?`;
    if (selectedCategory !== "All") url += `category=${encodeURIComponent(selectedCategory)}&`;
    if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
      })
      .catch(err => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  }, [selectedCategory, searchTerm]);

  return (
    <div className="container shop-page" style={{ paddingBottom: '80px' }}>
      {/* Header Banner */}
      <div className="shop-heading">
        <div>
          <span className="section-eyebrow">The Aura edit / 2026</span>
          <h1>Objects for everyday.</h1>
          <p>Considered design, useful details, and pieces made to be lived with.</p>
        </div>
        <div className="shop-count"><strong>{products.length.toString().padStart(2, '0')}</strong><span>pieces in collection</span></div>

        {/* Tier Discount Banner */}
        {plan !== 'free' ? (
          <div style={{
            marginTop: '20px',
            padding: '12px 20px',
            background: '#edf2eb',
            border: '1px solid #d5dfd1',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--accent-green)',
            fontSize: '0.92rem'
          }}>
            <Sparkles size={18} />
            <span>
              Your <b>{plan.toUpperCase()}</b> membership is active! An automatic {plan === 'gold' ? '25%' : '10%'} VIP discount is applied to every item below.
            </span>
          </div>
        ) : (
          <div style={{
            marginTop: '20px',
            padding: '12px 20px',
            background: 'var(--primary-light)',
            border: '1px solid #e6d0cc',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            color: 'var(--text-main)',
            fontSize: '0.92rem'
          }}>
            <span>Want up to 25% off these prices? Get a time-limited VIP Pass.</span>
            <Link to="/plans" className="btn btn-primary btn-sm">
              View VIP Plans
            </Link>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="shop-toolbar" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '18px',
        marginBottom: '36px',
        padding: '18px 24px',
        background: '#FFFFFF',
        border: '1px solid var(--border-glass)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'none'
      }}>
        {/* Category Pills */}
        <div className="shop-categories" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                background: selectedCategory === cat ? 'var(--text-main)' : 'transparent',
                color: selectedCategory === cat ? '#FFFFFF' : 'var(--text-muted)',
                fontWeight: 600,
                fontSize: '0.85rem',
                padding: '8px 12px',
                borderRadius: '6px',
                border: selectedCategory === cat ? 'none' : '1px solid var(--border-glass)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div style={{ position: 'relative', width: '280px', maxWidth: '100%', flex: '0 1 280px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-subtle)' }} />
          <input
            type="text"
            className="form-input"
            style={{ padding: '8px 14px 8px 36px', fontSize: '0.88rem' }}
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
          Loading collection...
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
          No products matched your search or filter.
        </div>
      ) : (
        <div className="grid-3">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
