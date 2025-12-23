import React from 'react';
import './Testimonials.css';
import { FiStar } from 'react-icons/fi';

function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO at TechCorp',
      content: 'TechLand transformed our workflow completely. Our productivity increased by 200% in just 3 months!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Startup Founder',
      content: 'The easiest platform to get started. We went from idea to launch in 2 weeks.',
      rating: 5
    },
    {
      name: 'Emma Wilson',
      role: 'Product Manager',
      content: 'Outstanding support and incredible features. Our team loves working with TechLand.',
      rating: 5
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2>What Our Customers Say</h2>
        <p className="section-subtitle">
          Join thousands of satisfied customers worldwide
        </p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="star" />
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;