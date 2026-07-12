import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero" style={{ backgroundImage: "url('/images/about_office_bg.png')" }}>
        <div className="about-hero-content">
          <h1>About Us</h1>
          <div className="about-breadcrumbs">
            <Link to="/" style={{ color: 'white' }}>Home</Link> &rsaquo; About Us
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="who-we-are-sec">
        <div className="container">
          <div className="who-we-are-grid">
            {/* Left Content */}
            <div>
              <span className="who-we-are-tag text-orange"># Transforming the City of Mahakal</span>
              <h2 className="who-we-are-title">Ujjain Smart City <span>Limited</span></h2>
              <p className="who-we-are-desc">
                Ujjain Smart City Limited is a Special Purpose Vehicle (SPV) incorporated on 2nd November 2016 under Companies Act 2013 (Company Limited by Share).
                <br /><br />
                USCL is classified as a State Government company registered at the Registrar of Companies, Gwalior, Madhya Pradesh.
                <br /><br />
                The key function of USCL is to plan, design, develop, implement, manage, maintain, operate, and monitor the Smart City Development projects.
              </p>
              <button className="btn-orange">
                Read More
              </button>
            </div>

            {/* Right Image */}
            <div className="who-we-are-img-wrapper">
              <img src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800&auto=format&fit=crop" alt="Smart City Development" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
