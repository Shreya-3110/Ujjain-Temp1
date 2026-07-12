import React from 'react';
import { TrendingUp, Building, Map, Zap, ChevronRight, Download } from 'lucide-react';

const Investor = () => {
  const sectors = [
    { title: "Heritage & Tourism", icon: <Building size={32} />, desc: "Invest in hotels, hospitality infrastructure, and heritage walks near the Mahakal Lok corridor." },
    { title: "Smart Mobility", icon: <Map size={32} />, desc: "Opportunities in EV charging stations, smart parking, and integrated transit systems." },
    { title: "Green Energy", icon: <Zap size={32} />, desc: "Solar rooftop installations, waste-to-energy plants, and sustainable utility projects." },
    { title: "Real Estate", icon: <TrendingUp size={32} />, desc: "Commercial hubs, IT parks, and mixed-use developments in newly developed urban zones." }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero bg-investor">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>Investor Relations</h1>
          <p>Partner with us to build a smarter, more sustainable, and prosperous Ujjain.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          <div className="text-center">
            <h2 className="section-title">Why Invest in Ujjain?</h2>
            <div className="title-underline mx-auto"></div>
            <p className="section-subtitle mt-4">
              Ujjain is one of the fastest-growing Tier-II cities in India. As a spiritual capital and a node on the Delhi-Mumbai Industrial Corridor (DMIC), the city offers unparalleled growth opportunities backed by robust smart infrastructure.
            </p>
          </div>

          <div className="stats-bar">
            <div className="stat-item">
              <h3>30M+</h3>
              <p>Annual Tourist Footfall</p>
            </div>
            <div className="stat-item">
              <h3><span style={{fontFamily: 'var(--font-body)'}}>₹</span>500Cr+</h3>
              <p>Ongoing Projects</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Smart Utilities</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>FDI Allowed in Key Sectors</p>
            </div>
          </div>

          <div className="text-center" style={{ marginTop: '60px' }}>
            <h2 className="section-title">Key Investment Sectors</h2>
            <div className="title-underline mx-auto"></div>
          </div>

          <div className="sectors-grid">
            {sectors.map((sector, index) => (
              <div className="sector-card" key={index}>
                <div className="sector-icon">{sector.icon}</div>
                <h3>{sector.title}</h3>
                <p>{sector.desc}</p>
                <button className="btn-text-link mt-4">
                  View Opportunities <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="investor-cta">
            <div className="investor-cta-content">
              <h2>Ready to Partner?</h2>
              <p>Contact our dedicated Investor Facilitation Cell for detailed project profiles, land availability, and policy incentives.</p>
              <div className="flex-gap mt-6">
                <button className="btn-primary-new">Contact Facilitation Cell</button>
                <button className="btn-outline-new"><Download size={18} /> Download Investor Pitch</button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Investor;
