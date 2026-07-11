import React from 'react';
import { Link } from 'react-router-dom';
// Removed Twitter import from lucide-react as it caused export issues

const Footer = () => {
  return (
    <footer className="footer-main">
        <div className="container footer-grid">
            {/* Col 1 */}
            <div className="footer-col brand-col">
                <div className="footer-logo">
                    <span className="red-line"></span>
                    <h2>Ujjain Smart City</h2>
                </div>
                <div className="twitter-feed">
                    <h3>TWITTER</h3>
                    <a href="#" className="btn-twitter">X (Twitter) Follow @ujjainsmartcity</a>
                </div>
            </div>

            {/* Col 2 */}
            <div className="footer-col links-col">
                <h3>Useful Links</h3>
                <ul>
                    <li><a href="#">PM SVANidhi</a></li>
                    <li><a href="#">Ministry of Ayush</a></li>
                    <li><a href="#">National Portal of India</a></li>
                    <li><a href="#">Government of India</a></li>
                    <li><a href="#">Government Data Platform of India</a></li>
                    <li><a href="#">Government of Madhya Pradesh</a></li>
                    <li><a href="#">Ujjain – District Administration</a></li>
                    <li><a href="#">Municipal Corporation of Ujjain</a></li>
                    <li><a href="#">Smart Net- Solution Exchange for Urban</a></li>
                    <li><a href="#">Government of M.P. E-Procurement Portal</a></li>
                    <li><a href="#">MP Tourism</a></li>
                    <li><a href="#">DigiLocker</a></li>
                    <li><a href="#">Digital India</a></li>
                    <li><a href="#">Digidhan Dashboard</a></li>
                    <li><a href="#">Swachh Manch</a></li>
                    <li><a href="#">Ministry of Housing and Urban Affairs</a></li>
                </ul>
            </div>

            {/* Col 3 */}
            <div className="footer-col links-col">
                <h3>USCL Link</h3>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About USCL</Link></li>
                    <li><Link to="/policy">Website Policy</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                    <li><Link to="/recruitment">Recruitment</Link></li>
                    <li><Link to="/interview">Interview Result</Link></li>
                    <li><Link to="/result-officer">Result of Env. & So. Nodal Officer and Ass. Planner</Link></li>
                    <li><Link to="/result-engagement">Result of Public Engagement Officer</Link></li>
                    <li><Link to="/ngo">NGO Registration Under Jal Ganga Samvardhan</Link></li>
                </ul>
            </div>

            {/* Col 4 */}
            <div className="footer-col form-col">
                <h3>Get in Touch</h3>
                <p>Please fill in your information</p>
                <form className="footer-form">
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <input type="tel" placeholder="Phone Number" />
                    <textarea placeholder="Your Comment"></textarea>
                    <button type="button" className="btn-submit">Contact Now</button>
                </form>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
