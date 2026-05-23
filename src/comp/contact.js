import React, { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "Address",
      content: "123 Fashion Street, Mumbai, Maharashtra 400001, India"
    },
    {
      icon: "📞",
      title: "Phone",
      content: "+91 98765 43210"
    },
    {
      icon: "📧",
      title: "Email",
      content: "support@laxmiimitations.com"
    },
    {
      icon: "⏰",
      title: "Hours",
      content: "Mon - Sat: 10:00 AM - 8:00 PM\nSun: 12:00 PM - 6:00 PM"
    }
  ];

  return (
    <div className="contact-page">
      {/* CONTACT HEADER */}
      <section className="contact-header">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Contact us for any queries or feedback.</p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-container">
        {/* CONTACT INFO */}
        <div className="contact-info-section">
          <h2>Contact Information</h2>
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <span className="contact-icon">{info.icon}</span>
                <h3>{info.title}</h3>
                <p>{info.content}</p>
              </div>
            ))}
          </div>

          {/* SOCIAL MEDIA */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" className="social-btn facebook">📘</a>
              <a href="#" className="social-btn instagram">📷</a>
              <a href="#" className="social-btn twitter">🐦</a>
              <a href="#" className="social-btn whatsapp">💬</a>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>

            {submitted && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent successfully.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map">
        <h2>Visit Our Store</h2>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.9484098999726!2d72.8479375!3d19.0759837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8f8f8f8f8f7%3A0x8f8f8f8f8f8f8f8f!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default Contact;
