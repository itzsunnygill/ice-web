import React, { useState } from 'react';

function GiftCard() {
  const [amount, setAmount] = useState('25');
  const [customAmount, setCustomAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('email');

  const handleOrder = (e) => {
    e.preventDefault();
    const finalAmount = amount === 'custom' ? customAmount : amount;
    alert(`Gift Card of $${finalAmount} ordered for ${recipient} via ${deliveryMethod}!`);
  };

  return (
    <div className="flavor-detail-container">
      <div className="flavor-content">
        <div className="flavor-image-section">
          {/* We will use a generated image here once it is ready */}
          <img 
            src="/images/gift_card.png" 
            alt="Custom Gift Card" 
            className="flavor-main-image"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://images.unsplash.com/photo-1606850409540-eb6e5ebf891b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'; // Fallback
            }}
          />
        </div>
        
        <div className="flavor-info-section">
          <h1 className="flavor-title">Give the Gift of Joy</h1>
          <p className="flavor-description">
            Treat someone special to the ultimate indulgence. Our premium digital or physical gift cards are the perfect way to say thank you, happy birthday, or just because. Good for any scoops, pints, or custom cakes!
          </p>
          
          <div className="composition-card">
            <h2>Customize Your Gift</h2>
            <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="amount" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Gift Amount:</label>
                <select 
                  id="amount" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)}
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                  <option value="10">$10</option>
                  <option value="25">$25</option>
                  <option value="50">$50</option>
                  <option value="100">$100</option>
                  <option value="custom">Custom Amount</option>
                </select>
              </div>

              {amount === 'custom' && (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label htmlFor="customAmount" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Enter Amount ($):</label>
                  <input 
                    type="number" 
                    id="customAmount" 
                    value={customAmount} 
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="e.g. 75"
                    min="5"
                    style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                  />
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="deliveryMethod" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Delivery Method:</label>
                <select 
                  id="deliveryMethod" 
                  value={deliveryMethod} 
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                  <option value="email">Digital (Email)</option>
                  <option value="mail">Physical Card (Mail)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <label htmlFor="recipient" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Recipient Name:</label>
                  <input 
                    type="text" 
                    id="recipient" 
                    value={recipient} 
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Jane Doe"
                    required
                    style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <label htmlFor="sender" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Your Name:</label>
                  <input 
                    type="text" 
                    id="sender" 
                    value={sender} 
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="John Doe"
                    required
                    style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="message" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Personal Message (Optional):</label>
                <textarea 
                  id="message" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enjoy some ice cream on me!"
                  rows="3"
                  style={{ padding: '0.75rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(255, 255, 255, 0.1)', fontFamily: 'inherit' }}
                />
              </div>

              <button type="submit" className="order-btn" style={{ marginTop: '1rem' }}>
                Purchase Gift Card
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GiftCard;
