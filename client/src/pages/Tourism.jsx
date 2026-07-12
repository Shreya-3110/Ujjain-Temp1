import React from 'react';
import { MapPin, Navigation, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Tourism = () => {
  const attractions = [
    {
      name: "Mahakal Lok Corridor",
      desc: "Experience the divine journey through the grand corridor featuring 108 stambhas depicting Anand Tandav.",
      image: "/images/mahakal_hero.png",
      category: "Spiritual"
    },
    {
      name: "Kal Bhairav Temple",
      desc: "One of the most active temples in Ujjain where liquor is offered to the deity as chadhava.",
      image: "/images/kal_bhairav.png",
      category: "Heritage"
    },
    {
      name: "Jantar Mantar (Vedh Shala)",
      desc: "An architectural marvel and ancient astronomical observatory built by Maharaja Jai Singh II.",
      image: "/images/jantar_mantar.png",
      category: "Architecture"
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="tourism-hero">
        <div className="tourism-hero-overlay"></div>
        <img src="/images/mahakal_hero.png" alt="Mahakaleshwar" className="tourism-hero-bg" />
        <div className="tourism-hero-content">
          <h1>Discover Ujjain</h1>
          <p>The City of Mahakal, Where Time stands still and spirituality flows like the Shipra River.</p>
          <Link to="/plan">
            <button className="btn-cta-gold" style={{ marginTop: '30px' }}>Plan Your Visit</button>
          </Link>
        </div>
      </section>

      {/* Attractions Grid */}
      <section className="content-section">
        <div className="content-container">
          <div className="text-center">
            <h2 className="section-title">Top Attractions</h2>
            <div className="title-underline mx-auto"></div>
            <p className="section-subtitle mt-4">Explore the spiritual and architectural wonders of our city.</p>
          </div>

          <div className="attraction-grid">
            {attractions.map((place, index) => (
              <div className="attraction-card" key={index}>
                <div className="attraction-img">
                  <span className="attraction-badge">{place.category}</span>
                  <img src={place.image} alt={place.name} />
                </div>
                <div className="attraction-body">
                  <h3>{place.name}</h3>
                  <p>{place.desc}</p>
                  <button className="btn-text-link">
                    Explore <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spiritual Journey CTA */}
      <section className="spiritual-cta">
        <div className="content-container spiritual-cta-inner">
          <div className="cta-content">
            <h2>Embark on a Spiritual Journey</h2>
            <p>Need help planning your itinerary? Use our Smart City tourist guide services to arrange transport, accommodation, and Darshan passes.</p>
            <div className="cta-actions">
              <button className="btn-primary-new">
                <Navigation size={18} /> View City Map
              </button>
              <button className="btn-outline-new" style={{ borderColor: 'var(--brand-red)', color: 'var(--brand-red)' }}>
                <Info size={18} /> Tourist Guidelines
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tourism;
