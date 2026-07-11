import React from 'react';
import { Mail, Linkedin, Phone } from 'lucide-react';

const Team = () => {
  const boardMembers = [
    { name: "Shri Neeraj Kumar Singh", role: "Chairman, USCL & Collector Ujjain", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" },
    { name: "Shri Ashish Pathak", role: "Executive Director, USCL & Commissioner UMC", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" },
    { name: "Shri Roshan Kumar Singh", role: "Chief Executive Officer, USCL", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop" }
  ];

  const execTeam = [
    { name: "Mr. Rajeev Sharma", role: "Chief Finance Officer", dept: "Finance" },
    { name: "Mrs. Anjali Gupta", role: "Company Secretary", dept: "Administration" },
    { name: "Mr. Sunil Jain", role: "Superintending Engineer", dept: "Engineering" },
    { name: "Mr. Vikram Patel", role: "IT Nodal Officer", dept: "Information Technology" },
    { name: "Ms. Neha Verma", role: "Public Relations Officer", dept: "Communications" },
    { name: "Mr. Amit Tiwari", role: "Urban Planner", dept: "Planning" }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero bg-team">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>Team USCL</h1>
          <p>Meet the dedicated leadership and professionals driving the transformation of Ujjain Smart City.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          {/* Board of Directors */}
          <div className="section-title text-center">
            <h2>Board of Directors</h2>
            <div className="title-underline mx-auto"></div>
          </div>

          <div className="board-grid">
            {boardMembers.map((member, index) => (
              <div className="team-card premium" key={index}>
                <div className="team-img-wrapper">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <div className="team-social">
                    <button className="btn-icon"><Mail size={18} /></button>
                    <button className="btn-icon"><Linkedin size={18} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Executive Team */}
          <div className="section-title text-center" style={{ marginTop: '80px' }}>
            <h2>Executive Team</h2>
            <div className="title-underline mx-auto"></div>
          </div>

          <div className="exec-grid">
            {execTeam.map((member, index) => (
              <div className="exec-card" key={index}>
                <div className="exec-initial">{member.name.charAt(4)}</div>
                <div className="exec-details">
                  <h4>{member.name}</h4>
                  <p className="exec-role">{member.role}</p>
                  <span className="exec-dept">{member.dept}</span>
                </div>
                <button className="btn-icon sm"><Mail size={16} /></button>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Team;
