import React, { useEffect } from 'react';
import './Discover.css';

function Discover() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="discover-container">
      <div className="discover-header">
        <h1 className="discover-title">BMW Magazine</h1>
        <p className="discover-subtitle">Stories of innovation, heritage, and pure driving pleasure.</p>
      </div>

      <div className="discover-grid">
        
        <div className="discover-article">
          <div className="article-image-wrapper">
            <img src="/images/tech.png" alt="Future of Mobility" className="article-image" />
          </div>
          <div className="article-content">
            <span className="article-tag">Technology</span>
            <h2 className="article-title">The Digital Cockpit of Tomorrow</h2>
            <p className="article-excerpt">Step inside the completely reimagined interior space. With BMW Operating System 8, augmented reality navigation, and curved panoramic displays, the connection between driver and machine has never been more seamless.</p>
            <button className="read-more">Read Article</button>
          </div>
        </div>

        <div className="discover-article reverse">
          <div className="article-image-wrapper">
            <img src="/images/heritage.png" alt="M Motorsport Heritage" className="article-image" />
          </div>
          <div className="article-content">
            <span className="article-tag">Heritage</span>
            <h2 className="article-title">50 Years of M Motorsport</h2>
            <p className="article-excerpt">From the legendary E30 M3 to the cutting-edge M4 GT3. Explore half a century of dominance on the track and how racing DNA continues to inspire the cars we build for the road.</p>
            <button className="read-more">Read Article</button>
          </div>
        </div>

        <div className="discover-article">
          <div className="article-image-wrapper">
            <img src="/images/lifestyle.png" alt="Luxury Lifestyle" className="article-image" />
          </div>
          <div className="article-content">
            <span className="article-tag">Lifestyle</span>
            <h2 className="article-title">Chasing the Horizon</h2>
            <p className="article-excerpt">There is no substitute for the open road. Join us as we take the new X7 on a breathtaking journey through the alpine passes of Europe, discovering what true luxury travel feels like.</p>
            <button className="read-more">Read Article</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Discover;
