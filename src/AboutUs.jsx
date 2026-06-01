import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AboutUs.css';

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      <nav className="about-nav">
        <div className="nav-logo" onClick={() => navigate('/')}>🌿 Paradise Nursery</div>
        <div className="nav-links">
          <button onClick={() => navigate('/')}>Home</button>
          <button onClick={() => navigate('/plants')}>Plants</button>
          <button onClick={() => navigate('/cart')}>Cart</button>
        </div>
      </nav>

      <div className="about-hero">
        <h1>About Paradise Nursery</h1>
        <p className="tagline">Bringing Nature Into Your Home Since 2010</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <div className="section-icon">🌱</div>
          <h2>Our Story</h2>
          <p>
            Paradise Nursery was founded in 2010 by a group of passionate botanists and plant lovers
            who believed that everyone deserves to have a little piece of nature in their home.
            What started as a small greenhouse in California has grown into one of the most trusted
            online plant retailers in the country.
          </p>
        </section>

        <section className="about-section">
          <div className="section-icon">🌍</div>
          <h2>Our Mission</h2>
          <p>
            Our mission is to make plant ownership accessible, joyful, and sustainable. We carefully
            curate our selection of houseplants to ensure each one is healthy, ethically sourced,
            and perfectly suited for indoor environments. We believe that plants improve mental
            well-being, purify the air, and add life to any space.
          </p>
        </section>

        <section className="about-section">
          <div className="section-icon">💚</div>
          <h2>Why Choose Us</h2>
          <ul>
            <li>✅ Expert-curated selection of 200+ plant varieties</li>
            <li>✅ Eco-friendly and sustainable packaging</li>
            <li>✅ 30-day plant health guarantee</li>
            <li>✅ Free care guides with every purchase</li>
            <li>✅ Dedicated customer support from plant experts</li>
          </ul>
        </section>

        <section className="about-section">
          <div className="section-icon">📍</div>
          <h2>Contact Us</h2>
          <p>Email: hello@paradisenursery.com</p>
          <p>Phone: +1 (800) 555-PLANT</p>
          <p>Address: 123 Greenhouse Lane, Sacramento, CA 95814</p>
        </section>
      </div>

      <div className="about-cta">
        <button className="cta-btn" onClick={() => navigate('/plants')}>
          Shop Our Plants
        </button>
      </div>
    </div>
  );
}

export default AboutUs;
