import React, { useEffect, useRef } from 'react';
import CanvasSequence from '../CanvasSequence';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    // Fade in text sections. The native CSS position:sticky handles keeping them on screen
    // for a very long duration (500vh each). This perfectly resolves the scroll speed issue.
    sectionsRef.current.forEach((section) => {
      const content = section.querySelector('.overlay-content');
      
      ScrollTrigger.create({
        trigger: section,
        start: 'top center', // Fade in when section top reaches screen center
        end: 'bottom center', // Fade out when section bottom reaches screen center
        onEnter: () => gsap.to(content, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }),
        onLeave: () => gsap.to(content, { opacity: 0, y: -40, duration: 0.8, ease: 'power2.in' }),
        onEnterBack: () => gsap.to(content, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }),
        onLeaveBack: () => gsap.to(content, { opacity: 0, y: 40, duration: 0.8, ease: 'power2.in' }),
      });
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <>
      {/* Background Canvas pinned to viewport */}
      <CanvasSequence />

      {/* Foreground Scroll Content - Relies on native document flow and CSS sticky */}
      <div className="scroll-content">
        
        <div className="overlay-section align-left" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">The Ultimate<br/>Driving Machine</h1>
              <p className="subtitle">Experience the perfect balance of raw power, visionary design, and uncompromising innovation. The latest generation sets a new benchmark in the luxury sports segment.</p>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-value">3.2s</span>
                  <span className="spec-label">0-60 MPH</span>
                </div>
                <div className="spec-item">
                  <span className="spec-value">503</span>
                  <span className="spec-label">Horsepower</span>
                </div>
              </div>
              <button className="cta-button">Discover More</button>
            </div>
          </div>
        </div>

        <div className="overlay-section align-right" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Precision<br/>Engineering</h1>
              <p className="subtitle">Every curve and contour has been meticulously sculpted for maximum aerodynamic efficiency. The lightweight carbon-fiber reinforced chassis ensures breathtaking performance on any road.</p>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-value">50:50</span>
                  <span className="spec-label">Weight Distribution</span>
                </div>
                <div className="spec-item">
                  <span className="spec-value">1.05g</span>
                  <span className="spec-label">Lateral Grip</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overlay-section align-left" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Carbon Core<br/>Chassis</h1>
              <p className="subtitle">Forged from ultra-lightweight carbon fiber, the chassis delivers an unparalleled power-to-weight ratio. Track-ready rigidity meets daily driving comfort.</p>
            </div>
          </div>
        </div>

        <div className="overlay-section align-right" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">M xDrive<br/>System</h1>
              <p className="subtitle">Intelligent all-wheel drive dynamically distributes torque between the front and rear axles. Switch seamlessly between uncompromising grip and pure rear-wheel drive thrills.</p>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-value">50:50</span>
                  <span className="spec-label">Weight Distribution</span>
                </div>
                <div className="spec-item">
                  <span className="spec-value">1.05g</span>
                  <span className="spec-label">Lateral Grip</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overlay-section align-left" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Unrivaled<br/>Dynamics</h1>
              <p className="subtitle">A low center of gravity combined with an adaptive M suspension system guarantees agility that turns every corner into a thrill. Command the road with precision.</p>
              <button className="cta-button">View Performance Specs</button>
            </div>
          </div>
        </div>

        <div className="overlay-section align-right" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Laserlight<br/>Illumination</h1>
              <p className="subtitle">Iconic BMW Laserlight technology pierces through the darkest nights with a range of up to 600 meters. Safety and signature aesthetics perfectly intertwined.</p>
            </div>
          </div>
        </div>

        <div className="overlay-section align-left" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Luxury<br/>Redefined</h1>
              <p className="subtitle">Step into a world where premium Merino leather meets state-of-the-art digital interfaces. The curved panoramic display creates an oasis of comfort exclusively for the driver.</p>
            </div>
          </div>
        </div>

        <div className="overlay-section align-right" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Bespoke<br/>Interiors</h1>
              <p className="subtitle">Hand-crafted carbon fiber trims, ambient LED contour lighting, and ventilated sport seats. Every inch of the cabin is engineered to stimulate your senses.</p>
            </div>
          </div>
        </div>

        <div className="overlay-section align-left" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Electric<br/>Evolution</h1>
              <p className="subtitle">Embrace the future of mobility without compromising on the signature thrill of driving a BMW. High-density battery technology delivers exceptional range and silent torque.</p>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-value">300+</span>
                  <span className="spec-label">Miles of Range</span>
                </div>
                <div className="spec-item">
                  <span className="spec-value">30m</span>
                  <span className="spec-label">Fast Charge (10-80%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overlay-section align-right" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content">
              <h1 className="title">Digital<br/>Cockpit</h1>
              <p className="subtitle">BMW Operating System 8 seamlessly connects you to the road and your digital life. Intelligent voice commands and augmented reality navigation guide your every move.</p>
              <button className="cta-button">Explore Technology</button>
            </div>
          </div>
        </div>

        <div className="overlay-section align-center" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content" style={{ textAlign: 'center' }}>
              <h1 className="title">Your Journey<br/>Starts Here</h1>
              <p className="subtitle">Configure your perfect vehicle today. Select your paint, customize the interior, and experience the unparalleled joy of driving.</p>
              <button className="cta-button">Build Yours</button>
            </div>
          </div>
        </div>

        {/* Final Frame: Contact Us in between the car lights */}
        <div className="overlay-section align-center" ref={addToRefs} style={{ height: '500vh' }}>
          <div className="sticky-wrapper">
            <div className="overlay-content" style={{ textAlign: 'center', marginTop: '10vh' }}>
              <h2 style={{ color: 'white', textTransform: 'uppercase', letterSpacing: '5px', fontSize: '2.5rem', textShadow: '0 0 20px rgba(28, 105, 212, 0.8)' }}>Contact Us</h2>
              <p style={{ color: '#aaa', letterSpacing: '2px', marginTop: '1rem' }}>Experience the M Series</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
