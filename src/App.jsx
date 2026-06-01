import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './App.css';

function App() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="landing-page">
      <div className="landing-overlay" />

      {/* Navbar */}
      <nav className="landing-nav">
        <a className="nav-brand" href="/">
          <span>🌿</span> Paradise Nursery
        </a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <button className="cart-icon-btn" onClick={() => navigate('/cart')}>
            🛒 Cart
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="landing-hero">
        <div className="hero-badge">🌱 Premium Indoor Plants</div>

        <h1 className="hero-title">
          Paradise<br />
          <span className="accent">Nursery</span>
        </h1>

        <p className="hero-subtitle">Where Every Home Becomes a Garden</p>

        <p className="hero-description">
          Discover our hand-curated collection of beautiful houseplants.
          From air-purifying wonders to striking statement pieces — 
          bring nature's serenity into your living space.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/plants')}>
            🌿 Get Started
          </button>
          <button className="btn-secondary" onClick={() => navigate('/about')}>
            About Us
          </button>
        </div>
      </main>

      {/* Features strip */}
      <div className="features-strip">
        <div className="feature-item">
          <span>🚚</span><span>Free Shipping Over $50</span>
        </div>
        <div className="feature-item">
          <span>✅</span><span>30-Day Health Guarantee</span>
        </div>
        <div className="feature-item">
          <span>🌿</span><span>Expert Care Guides</span>
        </div>
        <div className="feature-item">
          <span>♻️</span><span>Eco-Friendly Packaging</span>
        </div>
      </div>
    </div>
  );
}

export default App;
