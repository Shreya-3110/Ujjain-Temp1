import React from 'react';
import { Mail, PhoneCall, Phone } from 'lucide-react';

const Team = () => {
  const boardMembers = [
    { name: "Shri Raushan Kumar Singh (IAS)", role: "Chairman - USCL and Collector Ujjain", img: "/images/Raushan_KumarSinghIAS.jpg" },
    { name: "Shri Abhilash Mishra", role: "Executive Director, USCL & Commissioner UMC", img: "/images/AbhilashMishra.png" },
    { name: "Shri Sandeep Shiva", role: "Chief Executive Officer, USCL", img: "/images/SriSandeepShiva.png" },
    { name: "Shri Santosh Gupta", role: "Superintendent Engineer - USCL", img: "/images/Santosh Kumar Gupta.png" }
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
          <div className="text-center">
            <h2 className="section-title">Board of Directors</h2>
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
                    <button className="btn-icon"><PhoneCall size={18} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Team;
