import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Crown, ArrowRight, Shield, Zap } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => {
        if (data.products) {
          setFeaturedProducts(data.products.slice(0, 3));
        }
      })
      .catch(err => console.error("Error loading products:", err));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy home-reveal-copy">
            <div className="home-eyebrow">
              <Crown size={15} color="var(--accent-gold)" />
              <span>A considered way to shop</span>
            </div>
            <h1>Good things, chosen <span>well.</span></h1>
            <p className="home-hero-description">
              Discover thoughtful essentials for your everyday. Enjoy member savings and considered delivery, on your schedule.
            </p>
            <div className="home-hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Explore the collection <ArrowRight size={17} />
              </Link>
              <Link to="/plans" className="home-text-link">
                Discover VIP passes <ArrowRight size={15} />
              </Link>
            </div>
            {user && (
              <div className="home-member-note">
                <span>Welcome back, <b>{user.name?.split(' ')[0]}</b></span>
                <span className={`badge ${user.subscription?.plan === 'gold' ? 'badge-gold' : user.subscription?.plan === 'silver' ? 'badge-silver' : 'badge-free'}`}>
                  {user.subscription?.plan?.toUpperCase()} MEMBER
                </span>
              </div>
            )}
          </div>

          <div className="home-hero-art home-reveal-art">
            <img
              src={featuredProducts[0]?.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85'}
              alt={featuredProducts[0]?.title || 'Aura Chrono Luxe Watch'}
            />
            <div className="home-art-stamp" aria-hidden="true">
              <span>AURA SELECTION</span>
              <strong>NO. 01</strong>
            </div>
            <div className="home-art-spark" aria-hidden="true"><Sparkles size={18} /></div>
            <div className="home-art-caption">
              <span>01 / FEATURED OBJECT</span>
              <strong>{featuredProducts[0]?.title || 'Aura Chrono Luxe Watch'}</strong>
            </div>
            <div className="home-art-index">A.</div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="home-featured-section">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="section-eyebrow">A small edit, made to last</span>
              <h2>Featured releases</h2>
            </div>
            <Link to="/shop" className="home-text-link">
              View the collection <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3 home-featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Perks Showcase */}
      <section className="home-perks-section">
        <div className="container">
          <div className="home-perks-heading">
            <span className="section-eyebrow">The Aura Club</span>
            <h2>More considered shopping.</h2>
            <p>Short passes, useful benefits, and no recurring commitment.</p>
          </div>

          <div className="grid-3 home-perks-grid">
            <div className="home-perk-item">
              <div className="home-perk-icon"><Zap size={21} /></div>
              <h3>Immediate savings</h3>
              <p>Silver and Gold passes apply member discounts at checkout.</p>
            </div>
            <div className="home-perk-item">
              <div className="home-perk-icon is-gold"><Crown size={21} /></div>
              <h3>Passes on your time</h3>
              <p>Choose one, six, or twelve hours of member access when you need it.</p>
            </div>
            <div className="home-perk-item">
              <div className="home-perk-icon is-green"><Shield size={21} /></div>
              <h3>Simple by design</h3>
              <p>Your pass expires automatically. There are no recurring charges.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
