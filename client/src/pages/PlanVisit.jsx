import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Train, Map, ThermometerSun, BedDouble, CalendarDays, ArrowRight, Ticket } from 'lucide-react';

const PlanVisit = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="plan-hero" style={{ backgroundImage: "url('/images/plan_visit_hero_bg.png')" }}>
        <div className="plan-hero-content">
          <h1>Plan Your Visit</h1>
          <div className="plan-breadcrumbs">
            <Link to="/" style={{ color: 'white' }}>Home</Link> &rsaquo; Plan Your Visit
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="plan-sec">
        <div className="container">
          
          <div className="plan-grid">
            {/* Reach By Air */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <Plane size={28} />
              </div>
              <h3>By Air</h3>
              <p>The nearest airport is Devi Ahilya Bai Holkar Airport in Indore (IDR), located about 55 km from Ujjain. It connects to major cities across India.</p>
              <Link to="/tourism" className="plan-link">View Flight Info <ArrowRight size={14} /></Link>
            </div>

            {/* Reach By Train */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <Train size={28} />
              </div>
              <h3>By Train</h3>
              <p>Ujjain Junction (UJN) is a major railway station well-connected to all parts of India, including direct trains from Delhi, Mumbai, and Kolkata.</p>
              <Link to="/tourism" className="plan-link">Check Train Schedules <ArrowRight size={14} /></Link>
            </div>

            {/* Best Time to Visit */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <ThermometerSun size={28} />
              </div>
              <h3>Best Time to Visit</h3>
              <p>The ideal time to visit Ujjain is from October to March when the weather is pleasant. Summers (April-June) can be extremely hot.</p>
              <Link to="/tourism" className="plan-link">Weather Details <ArrowRight size={14} /></Link>
            </div>
            
            {/* Where to Stay */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <BedDouble size={28} />
              </div>
              <h3>Where to Stay</h3>
              <p>Ujjain offers accommodations for every budget, from premium hotels to traditional Dharamshalas and Ashrams near the temple.</p>
              <Link to="/tourism" className="plan-link">Find Accommodations <ArrowRight size={14} /></Link>
            </div>

            {/* Suggested Itineraries */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <Map size={28} />
              </div>
              <h3>Suggested Itineraries</h3>
              <p>Explore the spiritual circuit of Ujjain with our curated 1-day, 2-day, and weekend itineraries tailored for pilgrims and tourists.</p>
              <Link to="/tourism" className="plan-link">View Itineraries <ArrowRight size={14} /></Link>
            </div>

            {/* Upcoming Events */}
            <div className="plan-card">
              <div className="plan-card-icon">
                <CalendarDays size={28} />
              </div>
              <h3>Major Events</h3>
              <p>Plan ahead for the monumental Simhastha Kumbh Mela 2028, or visit during Mahashivratri for an unforgettable spiritual experience.</p>
              <Link to="/tourism" className="plan-link">Event Calendar <ArrowRight size={14} /></Link>
            </div>
          </div>

          {/* CTA Booking Form Box */}
          <div className="plan-cta-box" style={{ padding: 0 }}>
            <div className="booking-split">
              <div className="booking-info">
                <h2>Book Your Darshan</h2>
                <p>Skip the queues and secure your spot for the sacred Mahakal Bhasma Aarti or General Darshan. Advance booking is highly recommended for all major temple visits to ensure a peaceful spiritual experience.</p>
                <div className="booking-perks">
                  <div className="perk">✔️ Guaranteed Entry</div>
                  <div className="perk">✔️ VIP Line Access Options</div>
                  <div className="perk">✔️ Secure Online Payment</div>
                </div>
              </div>
              <div className="booking-form-container">
                <form className="booking-form" onSubmit={(e) => { e.preventDefault(); alert('Booking request submitted successfully! We will contact you shortly.'); }}>
                  <div className="form-group-split">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" className="booking-input" placeholder="e.g. Rahul Sharma" required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input type="tel" className="booking-input" placeholder="+91 98765 43210" required />
                    </div>
                  </div>
                  <div className="form-group-split">
                    <div className="form-group">
                      <label>Visit Date</label>
                      <input type="date" className="booking-input" required />
                    </div>
                    <div className="form-group">
                      <label>No. of Devotees</label>
                      <input type="number" className="booking-input" min="1" max="50" defaultValue="1" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Preferred Darshan</label>
                    <select className="booking-input booking-select" required>
                      <option value="">Select Darshan Type...</option>
                      <option value="bhasma">Mahakal Bhasma Aarti</option>
                      <option value="vip">VIP Darshan (₹250)</option>
                      <option value="jalabhishek">Jalabhishek</option>
                      <option value="general">General Darshan (Free)</option>
                    </select>
                  </div>
                  <button type="submit" className="btn-cta-gold" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
                    <Ticket size={20} />
                    Confirm Booking Request
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default PlanVisit;
