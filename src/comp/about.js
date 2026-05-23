import React from "react";
import "./about.css";

function About() {
  const features = [
    {
      icon: "💎",
      title: "Quality Assured",
      description: "Highest quality imitation jewellery with premium materials"
    },
    {
      icon: "🚀",
      title: "Fast Delivery",
      description: "Quick and reliable shipping to your doorstep"
    },
    {
      icon: "💰",
      title: "Affordable Prices",
      description: "Best prices without compromising on quality"
    },
    {
      icon: "❤️",
      title: "Customer Care",
      description: "24/7 dedicated support team for your satisfaction"
    }
  ];

  const timeline = [
    {
      year: "2010",
      title: "Founded",
      description: "Laxmi Imitations started with a vision to make jewellery affordable for everyone"
    },
    {
      year: "2015",
      title: "Expansion",
      description: "Expanded our collection and reached 50,000+ happy customers"
    },
    {
      year: "2020",
      title: "Online Launch",
      description: "Launched our e-commerce platform for nationwide delivery"
    },
    {
      year: "2024",
      title: "Recognition",
      description: "Became one of the top imitation jewellery brands in India"
    }
  ];

  return (
    <div className="about-page">
      {/* ABOUT HEADER */}
      <section className="about-header">
        <h1>About Laxmi Imitations</h1>
        <p>Bringing elegance and affordability together since 2010</p>
      </section>

      {/* ABOUT CONTENT */}
      <section className="about-content">
        <div className="about-intro">
          <h2>Our Story</h2>
          <p>
            Laxmi Imitations is dedicated to providing high-quality imitation jewellery at affordable prices. 
            We believe that everyone deserves to feel beautiful and confident, regardless of their budget. 
            Our extensive collection features the latest designs and trends, crafted with precision and care.
          </p>
          <p>
            With over 14 years of experience in the jewellery industry, we've built a reputation for excellence, 
            reliability, and customer satisfaction. Our skilled artisans work tirelessly to create stunning pieces 
            that make you stand out at any occasion.
          </p>
        </div>

        <div className="about-mission">
          <div className="mission-card">
            <h3>Our Mission</h3>
            <p>To provide affordable, high-quality imitation jewellery that allows everyone to express their unique style and personality.</p>
          </div>
          <div className="vision-card">
            <h3>Our Vision</h3>
            <p>To be the most trusted and preferred imitation jewellery brand, known for innovation, quality, and exceptional customer service.</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="about-timeline">
        <h2>Our Journey</h2>
        <div className="timeline">
          {timeline.map((event, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{event.year}</span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="stat-item">
          <h3>1L+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-item">
          <h3>500+</h3>
          <p>Product Designs</p>
        </div>
        <div className="stat-item">
          <h3>14+</h3>
          <p>Years in Business</p>
        </div>
        <div className="stat-item">
          <h3>24/7</h3>
          <p>Customer Support</p>
        </div>
      </section>
    </div>
  );
}

export default About;
