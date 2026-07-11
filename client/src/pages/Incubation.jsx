import React from 'react';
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
      {/* Hero Section */}
      <section className="page-hero bg-incubation">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>Ujjain Smart City Incubation Center</h1>
          <p>Empowering innovators and startups to build the solutions of tomorrow, today.</p>
          <button className="btn-primary-new" style={{ marginTop: '30px' }}>Apply for Incubation</button>
        </div>
      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          {/* About Section */}
          <div className="incubation-about flex-row">
            <div className="about-text">
              <h2>Foster Your Innovation</h2>
              <p>USCIC is a premier technology and business incubator located in the heart of Ujjain. We provide a comprehensive ecosystem designed to support tech startups from ideation to commercialization.</p>
              <ul className="feature-list">
                <li><CheckCircle2 size={20} color="#b03a15" /> Specialized focus on CivicTech and Smart City solutions</li>
                <li><CheckCircle2 size={20} color="#b03a15" /> Cloud credits from AWS and Google Cloud</li>
                <li><CheckCircle2 size={20} color="#b03a15" /> Legal and IP filing support</li>
              </ul>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" alt="Incubation Center" className="rounded-image" />
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="section-title text-center" style={{ marginTop: '80px' }}>
            <h2>What We Offer</h2>
            <div className="title-underline mx-auto"></div>
          </div>

          <div className="benefits-grid">
            {benefits.map((item, index) => (
              <div className="benefit-card" key={index}>
                <div className="benefit-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Portfolio Section */}
          <div className="section-title text-center" style={{ marginTop: '80px' }}>
            <h2>Incubated Startups</h2>
            <div className="title-underline mx-auto"></div>
          </div>

          <div className="startups-grid">
            {startups.map((startup, index) => (
              <div className="startup-card" key={index}>
                <div className="startup-logo">{startup.logo}</div>
                <h4>{startup.name}</h4>
                <p>{startup.domain}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cta-dark">
        <div className="content-container text-center">
          <h2>Have a disruptive idea?</h2>
          <p>Join the next cohort at USCIC and accelerate your startup journey.</p>
          <button className="btn-primary-new mt-6">Submit Your Pitch Deck <ArrowRight size={18} className="inline-icon" /></button>
        </div>
      </section>

    </div>
  );
};

export default Incubation;
