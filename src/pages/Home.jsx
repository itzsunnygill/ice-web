import React from 'react';
import { Link } from 'react-router-dom';
import { flavors } from '../data/flavors';

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content fade-in">
          <h1>🍦 Scoop Haven</h1>
          <p>Handcrafted Ice Cream & Custom Ice Cream Cakes</p>
          <Link to="/#order" className="cta-button" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            Get Your Scoop!
          </Link>
        </div>
      </section>

      {/* Flavors Section */}
      <section id="flavors" className="container">
        <h2 className="fade-in">Our Signature Flavors</h2>
        <div className="flavors-grid">
          {flavors.map((flavor) => (
            <Link to={`/flavor/${flavor.id}`} key={flavor.id} className="flavor-card fade-in">
              <img src={flavor.image} alt={flavor.name} className="flavor-image" />
              <div className="flavor-info">
                <h3>{flavor.name}</h3>
                <p>{flavor.description}</p>
                <span className="flavor-price">{flavor.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Cakes Section */}
      <section id="cakes" className="container" style={{ background: '#f8f9fa' }}>
        <h2 className="fade-in">Custom Ice Cream Cakes</h2>
        <div className="flavor-card fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          <img src="/images/custom_cake.png" alt="Custom Cake" style={{ width: '100%', maxWidth: '600px', borderRadius: '12px', marginBottom: '1.5rem' }} />
          <h3>Design Your Dream Cake</h3>
          <p style={{ margin: '1rem 0' }}>Choose your favorite premium ice cream flavors, stack them up, and top it off with our signature chocolate ganache and playful decorations.</p>
          <Link to="/custom-cake" className="cta-button">Customize Now</Link>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section id="gift-cards" className="container" style={{ background: '#f8f9fa', paddingTop: '0' }}>
        <h2 className="fade-in">Give the Gift of Joy</h2>
        <div className="flavor-card fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          <img src="/images/gift_card.png" alt="Gift Cards" style={{ width: '100%', maxWidth: '600px', borderRadius: '12px', marginBottom: '1.5rem' }} />
          <h3>Premium Gift Cards</h3>
          <p style={{ margin: '1rem 0' }}>Treat someone special to the ultimate indulgence. Available in physical cards or digital email deliveries.</p>
          <Link to="/gift-card" className="cta-button">Buy a Gift Card</Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container">
        <h2 className="fade-in">About Scoop Haven</h2>
        <div className="flavor-card fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          <img src="/images/about_hero.png" alt="Our Shop" style={{ width: '100%', maxWidth: '600px', borderRadius: '12px', marginBottom: '1.5rem' }} />
          <h3>Our Story</h3>
          <p style={{ margin: '1rem 0' }}>Born from a passion for exceptional flavor and uncompromising quality, we serve scoops of joy made with locally sourced ingredients.</p>
          <Link to="/about" className="cta-button">Read Full Story</Link>
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="container">
        <div className="order-section fade-in">
          <h2>Ready to Order?</h2>
          <p style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Fill out the form below or call us at (555) ICE-CREAM</p>
          <form className="order-form" onSubmit={(e) => { e.preventDefault(); alert('Order placed! 🍦'); e.target.reset(); }}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Phone Number" required />
            <select required>
              <option value="">Select Product</option>
              <option value="scoop">Ice Cream Scoops</option>
              <option value="pint">Pints/Quarts</option>
              <option value="cake">Ice Cream Cake</option>
              <option value="custom">Custom Order</option>
            </select>
            <textarea rows="4" placeholder="Order details, flavors, pickup/delivery date..."></textarea>
            <button type="submit" className="order-btn">Place Order Now! 🚀</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Home;
