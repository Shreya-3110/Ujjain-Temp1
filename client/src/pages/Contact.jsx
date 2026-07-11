import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero" style={{ backgroundImage: "url('/images/contact_hero_bg.png')" }}>
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <div className="contact-breadcrumbs">
            <Link to="/" style={{ color: 'white' }}>Home</Link> &rsaquo; Contact Us
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-sec">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left: Info Cards */}
            <div className="contact-info-cards">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-card-content">
                  <h3>Office Address</h3>
                  <p>Ujjain Smart City Limited (USCL)<br />Mela Office, Kothi Road<br />Ujjain, Madhya Pradesh 456010</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-card-content">
                  <h3>Phone Number</h3>
                  <p>+91 734 2525825<br />+91 734 2525826</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <Mail size={24} />
                </div>
                <div className="contact-card-content">
                  <h3>Email Address</h3>
                  <p>info@ujjainsmartcity.com<br />support@ujjainsmartcity.com</p>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="contact-form-container">
              <h2>Get in Touch</h2>
              <p>Have a question or feedback? We'd love to hear from you. Fill out the form below and our team will get back to you shortly.</p>
              
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" className="form-control" placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" className="form-control" placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" className="form-control" placeholder="How can we help you?" required />
                </div>
                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" className="form-control" placeholder="Write your message here..." required></textarea>
                </div>
                <button type="submit" className="btn-submit">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>

          </div>

          {/* Map Section */}
          <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 15px 40px rgba(0,0,0,0.06)' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.6202450511417!2d75.78768781119777!3d23.184065679058784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637469de00ff23%3A0x7f82abdf7899d412!2sUjjain%20Smart%20City%20Limited!5e0!3m2!1sen!2sin!4v1707052955513!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0, display: 'block' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ujjain Smart City Office Map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
