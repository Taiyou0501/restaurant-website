'use client'

import React, { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Contact form submitted:', formData);
    alert('Message sent successfully! We will get back to you soon.');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Contact Us</h2>
          <p>Get in touch with us for any questions or feedback</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <i className="bi bi-geo-alt"></i>
              </div>
              <div className="contact-details">
                <h3>Address</h3>
                <p>123 Main Street<br />City, State 12345<br />United States</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bi bi-telephone"></i>
              </div>
              <div className="contact-details">
                <h3>Phone</h3>
                <p>(555) 123-4567<br />(555) 123-4568</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bi bi-envelope"></i>
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>info@restaurant.com<br />reservations@restaurant.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="bi bi-clock"></i>
              </div>
              <div className="contact-details">
                <h3>Hours</h3>
                <p>Monday - Sunday<br />10:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Give us your feedback</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="map-container">
          <div className="map-placeholder">
            <i className="bi bi-geo-alt-fill"></i>
            <p>Interactive Map Would Be Here</p>
            <small>123 Main Street, City, State 12345</small>
          </div>
        </div>
      </div>
    </section>
  )
}
