import React from 'react';
import './Features.css';
import { FiZap, FiLock, FiTrendingUp, FiUsers } from 'react-icons/fi';

function Features() {
  const features = [
    {
      icon: <FiZap />,
      title: 'Lightning Fast',
      description: 'Optimized performance with 99.9% uptime guarantee'
    },
    {
      icon: <FiLock />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with end-to-end encryption'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Scalable',
      description: 'Grow from startup to enterprise seamlessly'
    },
    {
      icon: <FiUsers />,
      title: 'Team Collaboration',
      description: 'Real-time collaboration for distributed teams'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2>Why Choose TechLand?</h2>
        <p className="section-subtitle">
          Everything you need to build amazing digital experiences
        </p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;