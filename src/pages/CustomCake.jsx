import React, { useState } from 'react';

function CustomCake() {
  const [flavor, setFlavor] = useState('vanilla');
  const [size, setSize] = useState('medium');
  const [message, setMessage] = useState('');

  const handleOrder = (e) => {
    e.preventDefault();
    alert(`Order placed for a ${size} ${flavor} cake! Message: ${message}`);
  };

  return (
    <div className="flavor-detail-container">
      <div className="flavor-content">
        <div className="flavor-image-section">
          {/* We will use a generated image here once it is ready */}
          <img 
            src="/images/custom_cake.png" 
            alt="Custom Ice Cream Cake" 
            className="flavor-main-image"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://images.unsplash.com/photo-1542596594-649edbc13630?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'; // Fallback
            }}
          />
        </div>
        
        <div className="flavor-info-section">
          <h1 className="flavor-title">Custom Ice Cream Cake</h1>
          <p className="flavor-description">
            Design your dream dessert! Choose your favorite premium ice cream flavors, stack them up, and top it off with our signature chocolate ganache and playful decorations. Perfect for any celebration.
          </p>
          
          <div className="composition-card">
            <h2>Design Your Cake</h2>
            <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="flavor" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Base Flavor:</label>
                <select 
                  id="flavor" 
                  value={flavor} 
                  onChange={(e) => setFlavor(e.target.value)}
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                  <option value="vanilla">Madagascar Vanilla</option>
                  <option value="chocolate">Chocolate Bliss</option>
                  <option value="strawberry">Strawberry Dream</option>
                  <option value="mint">Mint Chip</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="size" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Size:</label>
                <select 
                  id="size" 
                  value={size} 
                  onChange={(e) => setSize(e.target.value)}
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                  <option value="small">Small (6") - Serves 4-6</option>
                  <option value="medium">Medium (8") - Serves 8-12</option>
                  <option value="large">Large (10") - Serves 14-20</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="message" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Custom Message:</label>
                <input 
                  type="text" 
                  id="message" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Happy Birthday!"
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                />
              </div>

              <button type="submit" className="order-btn" style={{ marginTop: '1rem' }}>
                Start My Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomCake;
