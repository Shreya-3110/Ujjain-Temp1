import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Send, Globe, Clock, Building } from 'lucide-react';

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero" style={{ backgroundImage: "url('/images/contact_hero_bg.png')" }}>
        <div className="contact-hero-content">
          <h1 className="text-white">Contact Us</h1>
          <div className="contact-breadcrumbs">
            <Link to="/" style={{ color: 'white' }}>Home</Link> &rsaquo; Contact Us
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="contact-info-sec" style={{ padding: '80px 0', background: '#fdfbf7' }}>
        <div className="container">
          <div className="modern-contact-grid">
            
            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#e8f5e9', color: '#4CAF50' }}>
                <MapPin size={28} />
              </div>
              <h3>Address</h3>
              <p>Mela Karyalay, Behind Brahaspati Bhawan, Kothi Palace Ujjain, Madhya Pradesh, India 456010</p>
            </div>

            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#f5f5f5', color: '#9E9E9E' }}>
                <Globe size={28} />
              </div>
              <h3>Website</h3>
              <p>www.ujjainsmartcity.com<br />www.ujjainsmartcity.co.in</p>
            </div>

            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#eceff1', color: '#424242' }}>
                <Mail size={28} />
              </div>
              <h3>Email Us</h3>
              <p>ujjainsmartcity@mpurban.gov.in</p>
            </div>

            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#e1f5fe', color: '#03A9F4' }}>
                <Clock size={28} />
              </div>
              <h3>Hours</h3>
              <p>10:00am To 06:00pm</p>
            </div>

            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#e8f5e9', color: '#4CAF50' }}>
                <Phone size={28} />
              </div>
              <h3>Phone</h3>
              <p>07342525856</p>
            </div>

            <div className="modern-info-card">
              <div className="modern-info-icon" style={{ background: '#f5f5f5', color: '#9E9E9E' }}>
                <Building size={28} />
              </div>
              <h3>CIN</h3>
              <p>U75100MP2016SGC041772</p>
            </div>

          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="contact-sec" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="contact-grid">
            
            {/* Left: Map Section */}
            <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 15px 40px rgba(0,0,0,0.06)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.6202450511417!2d75.78768781119777!3d23.184065679058784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637469de00ff23%3A0x7f82abdf7899d412!2sUjjain%20Smart%20City%20Limited!5e0!3m2!1sen!2sin!4v1707052955513!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, display: 'block', minHeight: '400px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ujjain Smart City Office Map"
              ></iframe>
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
        </div>
      </section>
    </>
  );
};

export default Contact;
