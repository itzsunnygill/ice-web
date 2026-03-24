import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { flavors } from '../data/flavors';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const FlavorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const flavor = flavors.find(f => f.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!flavor) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Flavor not found</h2>
        <button onClick={() => navigate('/')} className="cta-button">Go Back</button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="container detail-content">
        <div className="detail-image-wrapper fade-in">
          <img src={flavor.image} alt={flavor.name} className="detail-image" />
        </div>
        
        <div className="detail-info fade-in">
          <Link to="/" className="back-btn"><ArrowLeft size={20} /> Back to Menu</Link>
          
          <h1>{flavor.name}</h1>
          <div className="detail-price">{flavor.price}</div>
          <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem' }}>
            {flavor.composition.details}
          </p>

          <div className="composition-box">
            <h3><CheckCircle2 /> Ingredients</h3>
            <ul className="composition-list">
              {flavor.composition.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3 style={{ marginTop: '2rem' }}>⚠️ Allergens</h3>
            <p style={{ color: '#666' }}>{flavor.composition.allergens.join(', ')}</p>

            <h3 style={{ marginTop: '2rem' }}>📊 Nutritional Info</h3>
            <p style={{ color: '#666' }}>{flavor.composition.nutritionalInfo}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlavorDetail;
