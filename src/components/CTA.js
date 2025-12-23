import React from 'react';
import './CTA.css';

function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>
            Join thousands of businesses already using TechLand to power their digital presence. 
            Start your free trial today.
          </p>
          <div className="cta-buttons">
            <button className="btn btn-large">Start Free Trial</button>
            <button className="btn btn-secondary btn-large">Schedule a Demo</button>
          </div>
          <p className="cta-note">
            No credit card required • Free 14-day trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTA;