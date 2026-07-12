import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Monitor, Users, Coins, ArrowRight, CheckCircle2 } from 'lucide-react';

const Incubation = () => {
  const benefits = [
    { title: "Co-working Space", icon: <Monitor size={28} />, desc: "State-of-the-art plug-and-play office space with high-speed internet and meeting rooms." },
    { title: "Expert Mentorship", icon: <Users size={28} />, desc: "Guidance from industry veterans, successful founders, and domain experts." },
    { title: "Seed Funding", icon: <Coins size={28} />, desc: "Access to seed capital, angel investor networks, and government grants." },
    { title: "Market Access", icon: <Rocket size={28} />, desc: "Opportunities to pilot your solutions with Ujjain Smart City and local administration." }
  ];

  const startups = [
    { name: "EcoRide", domain: "Smart Mobility", logo: "🚀" },
    { name: "AgriTech Solutions", domain: "IoT in Agriculture", logo: "🌱" },
    { name: "Waste2Value", domain: "Waste Management", logo: "♻️" },
    { name: "UrbanAnalytics", domain: "AI & Big Data", logo: "📊" }
  ];

  return (
    <div className="page-container">
      {/* Local Incubation Navbar */}
      <nav className="incubation-nav">
        <div className="incubation-nav-brand">
          <img src="/images/uscl_logo.png" alt="USCL Logo" />
          <span>Ujjain Incubation Center</span>
        </div>
        <div className="incubation-nav-links">
          <Link to="/about">About</Link>
          <Link to="/incubation">Services</Link>
          <Link to="/projects">Our Startups</Link>
          <Link to="/">Events</Link>
          <Link to="/contact">Join UIC</Link>
          <Link to="/contact">Women Cell</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* Split Hero Section */}
      <section className="incubation-split-hero">
        
        {/* Left Content Side */}
        <div className="incubation-hero-left">
          <div className="incubation-hero-content-wrapper">
            <h1>
              Empowering <span className="text-orange">Innovation,</span><br />
              Enabling <span className="text-orange">Growth</span>
            </h1>
            <p>
              Welcome to Ujjain Smart City Incubation Center – where ideas take shape and startups find their wings. Our mission is to support early-stage entrepreneurs with the right infrastructure, mentorship, and resources.
            </p>
            <div className="incubation-hero-buttons">
              <Link to="/about" className="btn-orange-filled">
                Read More <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-outline-light">
                Hackathon Registration
              </Link>
            </div>
          </div>
        </div>

        {/* Right Gallery Side */}
        <div className="incubation-hero-right">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" alt="Office space" className="gallery-img main" />
          <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=400&auto=format&fit=crop" alt="Meeting room" className="gallery-img" />
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop" alt="Collaboration" className="gallery-img" />
          <img src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=400&auto=format&fit=crop" alt="Workspace" className="gallery-img" />
        </div>

      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          {/* About Section */}
          <div className="incubation-about-section" style={{ display: 'flex', gap: '50px', alignItems: 'center', marginBottom: '80px', flexWrap: 'wrap' }}>
            <div className="about-text" style={{ flex: '1 1 500px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '20px' }}>Foster Your Innovation</h2>
              <p style={{ color: '#555', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '30px' }}>Ujjain Smart City Incubation Center (UIC) is an initiative under the Ujjain Smart City project, designed to foster innovation and entrepreneurship in Madhya Pradesh. We aim to provide a vibrant ecosystem for startups to grow, network, and succeed. With modern infrastructure and strong support from industry mentors, USIC is the ideal launchpad for startups looking to make a difference.</p>
              <ul className="feature-list" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333', fontWeight: '500' }}><CheckCircle2 size={24} color="#ff6b00" /> Specialized focus on CivicTech and Smart City solutions</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333', fontWeight: '500' }}><CheckCircle2 size={24} color="#ff6b00" /> Cloud credits from AWS and Google Cloud</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333', fontWeight: '500' }}><CheckCircle2 size={24} color="#ff6b00" /> Legal and IP filing support</li>
              </ul>
            </div>
            <div className="about-image" style={{ flex: '1 1 400px' }}>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" alt="Incubation Center" style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="wwo-section">
        <div className="container">
          
          {/* Header */}
          <div className="wwo-header">
            <span className="wwo-tag">What We Offer</span>
            <h2 className="wwo-title">Empowering Startups. Enabling <span className="text-orange">Success.</span></h2>
            <p className="wwo-subtitle">From ideation to scale-up, Ujjain Incubation Center provides end-to-end support to help startups grow, innovate and create impact.</p>
            <div className="wwo-divider">●</div>
          </div>

          {/* Top Row: 3 Cards */}
          <div className="wwo-grid-top">
            
            <div className="wwo-card">
              <div className="wwo-card-top">
                <div className="wwo-card-content">
                  <div className="wwo-card-icon"><Coins size={28} /></div>
                  <h3>Funding Support</h3>
                  <p>Connections with investors, angel networks, and grant agencies to facilitate early-stage funding.</p>
                </div>
                <div className="wwo-card-illustration"><Rocket size={80} strokeWidth={1} /></div>
              </div>
              <div className="wwo-card-bottom">
                <Link to="/contact" className="wwo-card-link">Explore Funding Opportunities &rarr;</Link>
              </div>
            </div>

            <div className="wwo-card">
              <div className="wwo-card-top">
                <div className="wwo-card-content">
                  <div className="wwo-card-icon"><Monitor size={28} /></div>
                  <h3>Co-working Space</h3>
                  <p>State-of-the-art, fully furnished workspace accommodating up to 30 startups (120 individuals).</p>
                </div>
                <div className="wwo-card-illustration"><Users size={80} strokeWidth={1} /></div>
              </div>
              <div className="wwo-card-bottom">
                <Link to="/contact" className="wwo-card-link">Book a Workspace &rarr;</Link>
              </div>
            </div>

            <div className="wwo-card">
              <div className="wwo-card-top">
                <div className="wwo-card-content">
                  <div className="wwo-card-icon"><Users size={28} /></div>
                  <h3>Marketing Assistance</h3>
                  <p>Support with branding, digital marketing, and go-to-market strategies to reach the right audience.</p>
                </div>
                <div className="wwo-card-illustration"><ArrowRight size={80} strokeWidth={1} /></div>
              </div>
              <div className="wwo-card-bottom">
                <Link to="/contact" className="wwo-card-link">Get Marketing Support &rarr;</Link>
              </div>
            </div>

          </div>

          {/* Bottom Row: 2 Cards */}
          <div className="wwo-grid-bottom">
            
            <div className="wwo-card">
              <div className="wwo-card-top">
                <div className="wwo-card-content">
                  <div className="wwo-card-icon"><Monitor size={28} /></div>
                  <h3>Technology Support</h3>
                  <p>Assistance in adopting and integrating the right technologies at every stage of product development.</p>
                </div>
                <div className="wwo-card-illustration"><Monitor size={100} strokeWidth={1} /></div>
              </div>
              <div className="wwo-card-bottom">
                <Link to="/contact" className="wwo-card-link">Explore Tech Support &rarr;</Link>
              </div>
            </div>

            <div className="wwo-card">
              <div className="wwo-card-top">
                <div className="wwo-card-content">
                  <div className="wwo-card-icon"><CheckCircle2 size={28} /></div>
                  <h3>Legal & Compliance</h3>
                  <p>Access to legal experts to help with company formation, intellectual property, contracts, and more.</p>
                </div>
                <div className="wwo-card-illustration"><CheckCircle2 size={100} strokeWidth={1} /></div>
              </div>
              <div className="wwo-card-bottom">
                <Link to="/contact" className="wwo-card-link">Consult an Expert &rarr;</Link>
              </div>
            </div>

          </div>

          {/* Stats Banner */}
          <div className="wwo-stats-banner">
            
            <div className="wwo-stat-item">
              <div className="wwo-stat-icon"><Users size={20} /></div>
              <div className="wwo-stat-text">
                <span className="wwo-stat-val">120 +</span>
                <span className="wwo-stat-label">Seats Available</span>
              </div>
            </div>

            <div className="wwo-stat-item">
              <div className="wwo-stat-icon"><Rocket size={20} /></div>
              <div className="wwo-stat-text">
                <span className="wwo-stat-val">30 +</span>
                <span className="wwo-stat-label">Startups Incubated</span>
              </div>
            </div>

            <div className="wwo-stat-item">
              <div className="wwo-stat-icon"><Monitor size={20} /></div>
              <div className="wwo-stat-text">
                <span className="wwo-stat-val">50 +</span>
                <span className="wwo-stat-label">Events Conducted</span>
              </div>
            </div>

            <div className="wwo-stat-item">
              <div className="wwo-stat-icon"><Coins size={20} /></div>
              <div className="wwo-stat-text">
                <span className="wwo-stat-val">Growing</span>
                <span className="wwo-stat-label">Startup Ecosystem</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cta-dark">
        <div className="content-container text-center">
          <h2>Have a disruptive idea?</h2>
          <p>Join the next cohort at USCIC and accelerate your startup journey.</p>
          <Link to="/contact" className="btn-primary-new mt-6" style={{ display: 'inline-flex', alignItems: 'center' }}>Submit Your Pitch Deck <ArrowRight size={18} className="inline-icon" /></Link>
        </div>
      </section>

    </div>
  );
};

export default Incubation;
