import React, { useEffect } from 'react';
import './Models.css'; // Reusing the identical premium grid layout

const electricData = [
  {
    id: 'i4',
    name: 'BMW i4 M50',
    image: '/images/i4.png',
    stat1: '270 mi',
    stat1Label: 'Est. Range',
    stat2: '30 min',
    stat2Label: '10-80% Charge Time',
  },
  {
    id: 'ix',
    name: 'BMW iX M60',
    image: '/images/ix.png',
    stat1: '296 mi',
    stat1Label: 'Est. Range',
    stat2: '35 min',
    stat2Label: '10-80% Charge Time',
  },
  {
    id: 'i7',
    name: 'BMW i7 xDrive60',
    image: '/images/i7.png',
    stat1: '318 mi',
    stat1Label: 'Est. Range',
    stat2: '34 min',
    stat2Label: '10-80% Charge Time',
  }
];

function Electric() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="models-container">
      <div className="models-header">
        <h1 className="models-title" style={{ background: 'linear-gradient(135deg, #aae4ff 40%, #0099ff 80%, #0055ff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textShadow: '0px 10px 40px rgba(0, 153, 255, 0.4)' }}>
          BMW i Series
        </h1>
        <p className="models-subtitle">100% Electric. 100% BMW.</p>
      </div>

      <div className="models-grid">
        {electricData.map((model) => (
          <div className="model-card" key={model.id} style={{ borderColor: 'rgba(0, 153, 255, 0.1)' }}>
            <div className="model-image-container">
              <img src={model.image} alt={model.name} className="model-image" />
            </div>
            <div className="model-info">
              <h2 className="model-name">{model.name}</h2>
              <div className="model-specs">
                <div className="model-spec">
                  <span className="spec-val" style={{ color: '#0099ff' }}>{model.stat1}</span>
                  <span className="spec-lbl">{model.stat1Label}</span>
                </div>
                <div className="model-spec">
                  <span className="spec-val" style={{ color: '#0099ff' }}>{model.stat2}</span>
                  <span className="spec-lbl">{model.stat2Label}</span>
                </div>
              </div>
              <button className="model-button" style={{ borderColor: '#0099ff', color: '#0099ff' }}>Explore {model.name.split(' ')[1]}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Electric;
