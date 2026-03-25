import React from 'react';

function About() {
  return (
    <div className="flavor-detail-container">
      <div className="flavor-content">
        <div className="flavor-info-section" style={{ flex: '1 1 100%' }}>
          <h1 className="flavor-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Story</h1>
          <p className="flavor-description" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            Born from a passion for exceptional flavor and uncompromising quality, our artisanal ice cream shop has been serving scoops of joy since day one. We believe that ice cream is more than just a dessert; it's a sensory experience that brings people together.
          </p>
          
          <div className="flavor-image-section" style={{ maxWidth: '800px', margin: '3rem auto' }}>
            <img 
              src="/images/about_hero.png" 
              alt="Our Ice Cream Shop" 
              className="flavor-main-image"
              style={{ width: '100%', height: 'auto', borderRadius: '24px' }}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'; // Fallback
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            <div className="composition-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>Locally Sourced</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>We partner with local farmers to bring you the freshest dairy and finest seasonal fruits, ensuring every scoop supports our community.</p>
            </div>
            <div className="composition-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>Small Batch</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Every tub of ice cream is churned in small batches with meticulous attention to detail to achieve that perfect, creamy texture.</p>
            </div>
            <div className="composition-card">
              <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>No Compromises</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>You won't find any artificial colors, flavors, or preservatives here. Just pure, unadulterated decadence forged from real ingredients.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
