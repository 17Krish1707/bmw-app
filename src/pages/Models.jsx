import React, { useEffect } from 'react';
import './Models.css';

const modelsData = [
  {
    id: 'm2',
    name: 'BMW M2 Coupe',
    image: '/images/m2.png',
    hp: '453',
    zeroToSixty: '3.9s',
  },
  {
    id: 'm3',
    name: 'BMW M3 Competition',
    image: '/images/m3.png',
    hp: '503',
    zeroToSixty: '3.4s',
  },
  {
    id: 'm4',
    name: 'BMW M4 Competition',
    image: '/images/m4.png',
    hp: '503',
    zeroToSixty: '3.4s',
  },
  {
    id: 'm5',
    name: 'BMW M5 Sedan',
    image: '/images/m5.png',
    hp: '600',
    zeroToSixty: '3.2s',
  }
];

function Models() {
  // Scroll to top when mounting
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="models-container">
      <div className="models-header">
        <h1 className="models-title">M Series</h1>
        <p className="models-subtitle">The most powerful letter in the world.</p>
      </div>

      <div className="models-grid">
        {modelsData.map((model) => (
          <div className="model-card" key={model.id}>
            <div className="model-image-container">
              <img src={model.image} alt={model.name} className="model-image" />
            </div>
            <div className="model-info">
              <h2 className="model-name">{model.name}</h2>
              <div className="model-specs">
                <div className="model-spec">
                  <span className="spec-val">{model.hp}</span>
                  <span className="spec-lbl">Horsepower</span>
                </div>
                <div className="model-spec">
                  <span className="spec-val">{model.zeroToSixty}</span>
                  <span className="spec-lbl">0-60 MPH</span>
                </div>
              </div>
              <button className="model-button">Explore {model.name.split(' ')[1]}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Models;
