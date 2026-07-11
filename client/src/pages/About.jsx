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
              <span className="who-we-are-tag text-orange"># Nurturing the Next Generation of Innovators</span>
              <h2 className="who-we-are-title">WHO <span>WE ARE</span></h2>
              <p className="who-we-are-desc">
                Ujjain Smart City Incubation Center (UIC) is an initiative under the Ujjain Smart
                City project, designed to foster innovation and entrepreneurship in Madhya
                Pradesh. We aim to provide a vibrant ecosystem for startups to grow, network, and
                succeed. With modern infrastructure and strong support from industry mentors,
                USIC is the ideal launchpad for startups looking to make a difference.
              </p>
              <button className="btn-orange">
                Read More
              </button>
            </div>

            {/* Right Image */}
            <div className="who-we-are-img-wrapper">
              <img src="/images/startup_hands_graphic.png" alt="Startup Innovation" />
              <div className="floating-chat-btn">
                <MessageCircle size={28} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
