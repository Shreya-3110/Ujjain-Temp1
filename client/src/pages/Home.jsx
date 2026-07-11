import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Download, Calendar, Share2, ShieldCheck, Monitor, Bike, Wifi, ExternalLink, Smartphone, Bed, Coffee } from 'lucide-react';

const Home = () => {
  return (
    <>
      {/* New Hero Section */}
      <section className="hero-new" style={{ backgroundImage: "url('/images/mahakal_sunset_hero.png')" }}>
          <div className="hero-overlay"></div>
          
          <div className="hero-content-new">
              <div className="hero-text-side">
                  <div className="hero-city-label">
                      <span style={{ fontSize: '1.2rem' }}>🔱</span> The City of Mahakal
                  </div>
                  
                  <h1 className="hero-heading">
                      Where Timeless<br/>
                      <span className="text-gold-accent">Heritage</span> Meets Smart<br/>
                      <span className="text-gold-accent">Innovation</span>
                  </h1>
                  
                  <p className="hero-subtext">
                      Experience the spiritual heart of India, transformed through modern infrastructure and citizen-centric governance for a resilient future.
                  </p>
                  
                  <div className="hero-buttons">
                      <Link to="/tourism" className="btn-primary-new">
                          Discover Ujjain &rarr;
                      </Link>
                      <Link to="/projects" className="btn-outline-new">
                          Explore Smart Projects <MapPin size={18} />
                      </Link>
                  </div>
              </div>
              
              <div className="hero-event-card">
                  <div className="event-header">
                      <Calendar size={24} color="#f2c057" />
                      <div>
                          <div className="event-label">Upcoming Event</div>
                          <h4>Simhastha Mahaparv 2028</h4>
                      </div>
                  </div>
                  <p>Be a part of the world's largest spiritual congregation.</p>
                  <Link to="/tourism" className="link-know-more">Know More &rarr;</Link>
              </div>
          </div>
      </section>

      {/* Floating Services Bar */}
      <div className="services-bar">
          <div className="service-item">
              <div className="service-icon bg-orange">
                  <Monitor size={22} />
              </div>
              <div>
                  <h4>Smart Projects</h4>
                  <p>Innovative solutions for a better tomorrow</p>
                  <Link to="/projects" className="service-link">Explore Projects &rarr;</Link>
              </div>
          </div>
          <div className="service-item">
              <div className="service-icon bg-blue">
                  <Download size={22} />
              </div>
              <div>
                  <h4>Tenders</h4>
                  <p>Latest tenders and procurement updates</p>
                  <Link to="/tenders" className="service-link">View Tenders &rarr;</Link>
              </div>
          </div>
          <div className="service-item">
              <div className="service-icon bg-green">
                  <MapPin size={22} />
              </div>
              <div>
                  <h4>Tourism</h4>
                  <p>Discover the spiritual and cultural heritage</p>
                  <Link to="/tourism" className="service-link">Explore Places &rarr;</Link>
              </div>
          </div>
          <div className="service-item">
              <div className="service-icon bg-purple">
                  <Share2 size={22} />
              </div>
              <div>
                  <h4>Downloads</h4>
                  <p>Forms, reports and important documents</p>
                  <Link to="/downloads" className="service-link">Access Now &rarr;</Link>
              </div>
          </div>
          <div className="service-item">
              <div className="service-icon bg-orange">
                  <ShieldCheck size={22} />
              </div>
              <div>
                  <h4>Citizen Services</h4>
                  <p>Services at your fingertips</p>
                  <Link to="/services" className="service-link">View Services &rarr;</Link>
              </div>
          </div>
      </div>

      {/* Ticker */}
      <div className="ticker-bar">
          <div className="ticker-track">
              <span>Live Bhasma Aarti streaming now available online</span>
              <span>•</span>
              <span>New Smart Parking facility inaugurated near Mahakal Lok</span>
              <span>•</span>
              <span>Ujjain ranks #1 in Smart Water Management Initiative</span>
          </div>
      </div>

      {/* Spiritual Heritage Redesigned */}
      <section className="heritage-sec-new">
          <div className="container">
              <div className="heritage-header-new">
                  <div className="heritage-header-icon">
                      <span style={{ fontSize: '1.5rem' }}>🔱</span>
                  </div>
                  <h2 className="heritage-title-new">Spiritual Heritage</h2>
                  <div style={{ color: '#8c2f1a', fontSize: '0.8rem', marginBottom: '20px' }}>❖</div>
                  <p className="heritage-subtitle-new">
                      Discover the sacred geometry and ancient wisdom of Avanti, 
                      one of the seven holiest cities in Hinduism.
                  </p>
              </div>
              
              <div className="card-grid-3">
                  <div className="card-heritage-new">
                      <div className="card-img-wrapper">
                          <img src="/images/ujjain_corridor_night.jpg" alt="Mahakal Lok" className="card-img" />
                          <div className="card-heritage-badge">
                              <i data-lucide="building-2" style={{ width: '28px', height: '28px' }}>🏛️</i>
                          </div>
                      </div>
                      <div className="card-heritage-content-new">
                          <h3 className="card-heritage-title-new">Mahakal Lok</h3>
                          <p className="card-heritage-desc-new">The divine corridor depicting the tales of Lord Shiva through 108 stambhas and murals.</p>
                          <Link to="#" className="card-heritage-link-new">Learn More &rarr;</Link>
                      </div>
                  </div>

                  <div className="card-heritage-new">
                      <div className="card-img-wrapper">
                          <img src="/images/ujjain_bg_light_topbottom.jpg" alt="Holy Shipra" className="card-img" />
                          <div className="card-heritage-badge">
                              <i data-lucide="waves" style={{ width: '28px', height: '28px' }}>🌊</i>
                          </div>
                      </div>
                      <div className="card-heritage-content-new">
                          <h3 className="card-heritage-title-new">Holy Shipra</h3>
                          <p className="card-heritage-desc-new">The life-giving river where the nectar fell, making Ujjain a prime location for Simhastha Kumbh.</p>
                          <Link to="#" className="card-heritage-link-new">Learn More &rarr;</Link>
                      </div>
                  </div>

                  <div className="card-heritage-new">
                      <div className="card-img-wrapper">
                          <img src="/images/ujjain_textile.png" alt="Ved Shala" className="card-img" />
                          <div className="card-heritage-badge">
                              <i data-lucide="globe" style={{ width: '28px', height: '28px' }}>🪐</i>
                          </div>
                      </div>
                      <div className="card-heritage-content-new">
                          <h3 className="card-heritage-title-new">Ved Shala</h3>
                          <p className="card-heritage-desc-new">Ujjain is the Greenwich of India, where ancient astronomy and modern physics converge.</p>
                          <Link to="#" className="card-heritage-link-new">Learn More &rarr;</Link>
                      </div>
                  </div>
              </div>
              
              <div className="flex-center">
                  <Link to="/tourism" className="btn-explore-more">
                      <span style={{ fontSize: '1.2rem', marginRight: '5px' }}>🏛️</span> Explore More Heritage Sites &gt;
                  </Link>
              </div>
          </div>
      </section>

      {/* Digital Governance */}
      <section className="section governance-sec bg-warm">
          <div className="container">
              <div className="gov-layout">
                  <div className="gov-content">
                      <span className="badge">Modern Infrastructure</span>
                      <h2>Digital Governance<br/>for the Citizens of<br/>Tomorrow</h2>
                      <p>Ujjain Smart City (USCDL) is implementing state-of-the-art technological interventions to improve urban mobility, environmental sustainability, and administrative transparency.</p>
                      
                      <div className="feature-grid">
                          <div className="feature-card">
                              <ShieldCheck className="text-brand" size={24} />
                              <div>
                                  <h4>Integrated Command</h4>
                                  <p>Real-time city surveillance & control.</p>
                              </div>
                          </div>
                          <div className="feature-card">
                              <Monitor className="text-brand" size={24} />
                              <div>
                                  <h4>E-Municipality</h4>
                                  <p>Paperless civic interfaces & portals.</p>
                              </div>
                          </div>
                          <div className="feature-card">
                              <Bike className="text-brand" size={24} />
                              <div>
                                  <h4>Eco-Mobility</h4>
                                  <p>Electric buses & bicycle networks.</p>
                              </div>
                          </div>
                          <div className="feature-card">
                              <Wifi className="text-brand" size={24} />
                              <div>
                                  <h4>Public Wi-Fi</h4>
                                  <p>High-speed connectivity in public zones.</p>
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="gov-visual">
                      <img src="/images/command_center.jpg" alt="Command Center" className="gov-img" />
                      <div className="gov-stats-card">
                          <div className="stat-item">
                              <span className="stat-value">150+</span>
                              <span className="stat-label">Smart CCTV</span>
                          </div>
                          <div className="stat-item">
                              <span className="stat-value">24/7</span>
                              <span className="stat-label">Monitoring</span>
                          </div>
                          <div className="stat-item">
                              <span className="stat-value">100%</span>
                              <span className="stat-label">Digitization</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Visitor Experience Redesigned */}
      <section className="visitor-sec-new">
          <div className="container">
              <div className="visitor-header-top">
                  <span style={{ fontSize: '1.2rem' }}>🏛️</span> Seamless. Spiritual. Smart.
              </div>
              <div className="visitor-header-main">
                  <div>
                      <div className="visitor-title-wrapper">
                          <h2 className="visitor-title-new">The Visitor Experience</h2>
                      </div>
                      <p className="visitor-subtitle-new">Seamless travel tools for the modern pilgrim.</p>
                  </div>
                  <Link to="/services" className="visitor-link-all">
                      View All Services <ExternalLink size={16} />
                  </Link>
              </div>
              
              <div className="bento-grid">
                  <div className="bento-card bento-large" style={{ backgroundImage: "url('/images/mahakal_express.jpg')" }}>
                      <div className="bento-content">
                          <div className="badge-transport">
                              <span style={{ fontSize: '1rem' }}>🚌</span> Transport
                          </div>
                          <h3>Mahakal Express</h3>
                          <p>Seamless and comfortable connectivity across Ujjain for a hassle-free journey.</p>
                          <Link to="/transport" className="link-arrow gold">
                              Explore Routes &rarr;
                          </Link>
                      </div>
                      <div className="card-nav-buttons">
                          <button className="nav-btn">&lt;</button>
                          <button className="nav-btn active">&gt;</button>
                      </div>
                  </div>
                  
                  <div className="bento-right">
                      <div className="bento-card bento-app">
                          <div className="app-icon-badge">
                              <Smartphone size={24} color="#8c2f1a" />
                          </div>
                          <h3>Ujjain Smart App</h3>
                          <p>Book your darshan, get real-time updates, and explore Ujjain &mdash; all from your phone.</p>
                          <div className="app-buttons">
                              <button className="app-btn">
                                  <i data-lucide="apple" style={{ width: '18px' }}>🍎</i> 
                                  <div><span>Download on the</span>App Store</div>
                              </button>
                              <button className="app-btn">
                                  <i data-lucide="play" style={{ width: '18px' }}>▶️</i> 
                                  <div><span>GET IT ON</span>Google Play</div>
                              </button>
                          </div>
                          <img src="/images/app_mockup.png" alt="Ujjain Smart App" className="bento-app-img" style={{ display: 'none' }} />
                      </div>
                      
                      <div className="bento-right-bottom">
                          <div className="bento-card bento-stay">
                              <div className="bento-small-icon">
                                  <Bed size={20} color="white" />
                              </div>
                              <h3>Pilgrim Stay</h3>
                              <p>Find and book clean, safe, and affordable stays.</p>
                              <Link to="/stays" className="link-arrow" style={{ color: 'rgba(255,255,255,0.9)' }}>
                                  Explore Stays &rarr;
                              </Link>
                          </div>
                          
                          <div className="bento-card bento-cuisine">
                              <div className="bento-small-icon">
                                  <Coffee size={20} />
                              </div>
                              <h3>Ujjain Cuisine</h3>
                              <p>Savor the taste of Ujjain with our local delicacies.</p>
                              <Link to="/food" className="link-arrow" style={{ color: '#8c2f1a' }}>
                                  Explore Restaurants &rarr;
                              </Link>
                          </div>
                      </div>
                  </div>
              </div>
              
              <div className="features-pill">
                  <div className="feature-pill-item">
                      <div className="feature-pill-icon"><i data-lucide="bell" style={{ width: '18px' }}>🔔</i></div>
                      <div className="feature-pill-text">
                          <h5>Real-time Updates</h5>
                          <p>Live alerts & notifications</p>
                      </div>
                  </div>
                  <div className="feature-pill-divider"></div>
                  <div className="feature-pill-item">
                      <div className="feature-pill-icon"><ShieldCheck size={18} /></div>
                      <div className="feature-pill-text">
                          <h5>Secure Booking</h5>
                          <p>Safe & trusted payments</p>
                      </div>
                  </div>
                  <div className="feature-pill-divider"></div>
                  <div className="feature-pill-item">
                      <div className="feature-pill-icon"><i data-lucide="headphones" style={{ width: '18px' }}>🎧</i></div>
                      <div className="feature-pill-text">
                          <h5>24/7 Support</h5>
                          <p>We're here to help</p>
                      </div>
                  </div>
                  <div className="feature-pill-divider"></div>
                  <div className="feature-pill-item">
                      <div className="feature-pill-icon"><i data-lucide="globe" style={{ width: '18px' }}>🌐</i></div>
                      <div className="feature-pill-text">
                          <h5>Multi-language</h5>
                          <p>Support in 10+ languages</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>
    </>
  );
};

export default Home;
