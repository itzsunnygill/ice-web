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
        <div className="cakes-grid">
            <div className="cake-card fade-in">
                <div className="cake-image">🎂</div>
                <div className="cake-content">
                    <h3>Classic Round Cake</h3>
                    <p>8" or 10" round cakes with 2-3 layers of your favorite flavors.</p>
                    <div style={{ fontWeight: 'bold', color: '#ff6b6b', fontSize: '1.3rem', margin: '1rem 0' }}>
                        from $29.99
                    </div>
                </div>
            </div>
            <div className="cake-card fade-in">
                <div className="cake-image">📦</div>
                <div className="cake-content">
                    <h3>Sheet Cakes</h3>
                    <p>Perfect for parties! Serves 12-48 people.</p>
                    <div style={{ fontWeight: 'bold', color: '#ff6b6b', fontSize: '1.3rem', margin: '1rem 0' }}>
                        from $39.99
                    </div>
                </div>
            </div>
            <div className="cake-card fade-in">
                <div className="cake-image">🎉</div>
                <div className="cake-content">
                    <h3>Custom Designs</h3>
                    <p>Character cakes, themed designs, and personalized messages.</p>
                    <div style={{ fontWeight: 'bold', color: '#ff6b6b', fontSize: '1.3rem', margin: '1rem 0' }}>
                        from $49.99
                    </div>
                </div>
            </div>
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
