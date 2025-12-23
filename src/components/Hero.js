import React from 'react';
import './Hero.css';
import { FiArrowRight } from 'react-icons/fi';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>Transform Your Digital Experience</h1>
          <p>
            Build stunning websites and applications with our powerful platform. 
            Join thousands of satisfied customers who have transformed their business.
          </p>
          <div className="hero-buttons">
            <button className="btn">
              Start Free Trial <FiArrowRight />
            </button>
            <button className="btn btn-secondary">
              Watch Demo
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <div className="floating-element el1"></div>
            <div className="floating-element el2"></div>
            <div className="floating-element el3"></div>
            <div className="main-image"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;