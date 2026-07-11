import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, Calendar, Home as HomeIcon, ChevronDown } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header-main">
        <div className="header-top">
            <div className="header-top-container">
                <Link to="/" className="logo-wrapper">
                    <div className="logo-text">
                        <span className="logo-title" style={{ color: '#a43820' }}>Ujjain</span>
                        <span className="logo-title" style={{ color: '#1f2937' }}>Smart City</span>
                    </div>
                    <div className="logo-subtitle">
                        <span>The City of Mahakal •</span>
                        <span style={{ color: '#888' }}>Where Heritage Inspires Progress</span>
                    </div>
                </Link>
                
                <div className="header-right">
                    <div className="search-box">
                        <Search size={16} color="#888" />
                        <input type="text" placeholder="Search services, tenders, projects..." />
                    </div>
                    <Link to="/plan" className="btn-visit">
                        <Calendar size={18} /> Plan Your Visit
                    </Link>
                </div>
                
                <button className="mobile-toggle">
                    <Menu size={24} />
                </button>
            </div>
        </div>
        
        <div className="header-bottom">
            <nav className="nav-pill">
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                    <HomeIcon size={16} color={location.pathname === '/' ? '#a43820' : '#888'} /> Home
                </Link>
                <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About Us</Link>
                
                <div className="nav-dropdown-wrapper">
                    <Link to="/projects" className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}>
                        Smart Projects <ChevronDown size={14} />
                    </Link>
                    <div className="nav-dropdown">
                        <Link to="/projects" className="dropdown-link">View All Projects</Link>
                        <Link to="/projects?category=Heritage" className="dropdown-link">Heritage Corridors</Link>
                        <Link to="/projects?category=Mobility" className="dropdown-link">Smart Mobility</Link>
                        <Link to="/projects?category=Environment" className="dropdown-link">Environment</Link>
                    </div>
                </div>
                
                <Link to="/tenders" className={`nav-link ${location.pathname === '/tenders' ? 'active' : ''}`}>Tenders</Link>
                <Link to="/tourism" className={`nav-link ${location.pathname === '/tourism' ? 'active' : ''}`}>Tourism</Link>
                <Link to="/downloads" className={`nav-link ${location.pathname === '/downloads' ? 'active' : ''}`}>Downloads</Link>
                <Link to="/investor" className={`nav-link ${location.pathname === '/investor' ? 'active' : ''}`}>Investor Relations</Link>
                <Link to="/team" className={`nav-link ${location.pathname === '/team' ? 'active' : ''}`}>Team USCL</Link>
                <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact Us</Link>
                <Link to="/incubation" className={`nav-link ${location.pathname === '/incubation' ? 'active' : ''}`}>Incubation</Link>
            </nav>
        </div>
    </header>
  );
};

export default Header;
