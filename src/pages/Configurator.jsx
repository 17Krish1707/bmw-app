import React, { useState, useEffect } from 'react';
import './Configurator.css';

const colors = [
  { id: 'white', name: 'Alpine White', hex: '#ffffff', image: '/images/config_white.png' },
  { id: 'black', name: 'Black Sapphire', hex: '#111111', image: '/images/config_black.png' },
  { id: 'blue', name: 'Portimao Blue', hex: '#1c69d4', image: '/images/config_blue.png' },
  { id: 'green', name: 'Isle of Man Green', hex: '#1a4f36', image: '/images/config_green.png' },
  { id: 'red', name: 'Toronto Red', hex: '#c41820', image: '/images/config_red.png' }
];

function Configurator() {
  const [activeColor, setActiveColor] = useState(colors[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="configurator-container">
      <div className="config-header">
        <h1 className="config-title">Build Your Own</h1>
        <p className="config-subtitle">Customize the BMW M4 Competition Coupe.</p>
      </div>

      <div className="config-main">
        <div className="config-image-wrapper">
          {/* We use dedicated photorealistic AI generated images for each color to maintain perfection */}
          <img 
            src={activeColor.image} 
            alt={`BMW M4 in ${activeColor.name}`} 
            className="config-image"
          />
        </div>

        <h3 style={{ marginBottom: '20px', letterSpacing: '1px' }}>{activeColor.name}</h3>
        
        <div className="color-picker">
          {colors.map(color => (
            <div 
              key={color.id}
              className={`color-swatch ${activeColor.id === color.id ? 'active' : ''}`}
              style={{ backgroundColor: color.hex }}
              onClick={() => setActiveColor(color)}
              title={color.name}
            />
          ))}
        </div>

        <button className="cta-button" style={{ marginTop: '20px' }}>Request Quote</button>
      </div>
    </div>
  );
}

export default Configurator;
