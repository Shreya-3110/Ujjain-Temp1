import React, { useState } from 'react';
import { Download, Search, Filter, Briefcase, Calendar, ChevronRight } from 'lucide-react';

const Tenders = () => {
  const [activeTab, setActiveTab] = useState('active');

  const tendersList = [
    {
      id: "NIT/2026/01",
      title: "Operation and Maintenance of Mechanized Sweeping Machines for Ujjain Smart City",
      department: "Solid Waste Management",
      publishDate: "05 Jul 2026",
      endDate: "25 Jul 2026",
      status: "Active",
      amount: "₹2.5 Cr"
    },
    {
      id: "NIT/2026/02",
      title: "Supply, Installation, Testing and Commissioning of Smart Poles with LED Lights",
      department: "Smart Infrastructure",
      publishDate: "02 Jul 2026",
      endDate: "20 Jul 2026",
      status: "Active",
      amount: "₹1.8 Cr"
    },
    {
      id: "NIT/2026/03",
      title: "Development of Multi-Level Smart Parking System at Mahakal Lok",
      department: "Urban Mobility",
      publishDate: "15 Jun 2026",
      endDate: "10 Jul 2026",
      status: "Archived",
      amount: "₹8.2 Cr"
    },
    {
      id: "NIT/2026/04",
      title: "Beautification and Landscaping of Shipra Riverfront Phase II",
      department: "Heritage & Environment",
      publishDate: "01 Jun 2026",
      endDate: "25 Jun 2026",
      status: "Archived",
      amount: "₹4.5 Cr"
    }
  ];

  const filteredTenders = tendersList.filter(t => 
    activeTab === 'active' ? t.status === 'Active' : t.status === 'Archived'
  );

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero bg-tenders">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>E-Procurement & Tenders</h1>
          <p>Transparent bidding and procurement portal for Ujjain Smart City projects.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          {/* Controls */}
          <div className="tender-controls">
            <div className="tender-tabs">
              <button 
                className={`tender-tab ${activeTab === 'active' ? 'active' : ''}`}
                onClick={() => setActiveTab('active')}
              >
                Active Tenders
              </button>
              <button 
                className={`tender-tab ${activeTab === 'archived' ? 'active' : ''}`}
                onClick={() => setActiveTab('archived')}
              >
                Archived Tenders
              </button>
            </div>
            
            <div className="tender-search">
              <Search size={18} color="#888" />
              <input type="text" placeholder="Search by Tender ID or Keyword..." />
              <button className="btn-filter"><Filter size={16} /> Filter</button>
            </div>
          </div>

          {/* Tenders List */}
          <div className="tender-list">
            {filteredTenders.map((tender, index) => (
              <div className="tender-card" key={index}>
                <div className="tender-header">
                  <span className={`tender-status ${tender.status === 'Active' ? 'status-active' : 'status-archived'}`}>
                    {tender.status}
                  </span>
                  <span className="tender-id">{tender.id}</span>
                </div>
                
                <h3 className="tender-title">{tender.title}</h3>
                
                <div className="tender-meta">
                  <div className="meta-item">
                    <Briefcase size={16} /> {tender.department}
                  </div>
                  <div className="meta-item">
                    <Calendar size={16} /> Published: {tender.publishDate}
                  </div>
                  <div className="meta-item">
                    <Calendar size={16} color={tender.status === 'Active' ? '#d95d39' : '#888'} /> Closes: {tender.endDate}
                  </div>
                </div>

                <div className="tender-footer">
                  <div className="tender-amount">Est. Value: {tender.amount}</div>
                  <button className="btn-download">
                    <Download size={16} /> Download RFP
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Tenders;
