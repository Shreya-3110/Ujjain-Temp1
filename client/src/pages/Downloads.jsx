import React from 'react';
import { FileText, Download as DownloadIcon, Folder, AlertCircle } from 'lucide-react';

const Downloads = () => {
  const downloadCategories = [
    {
      title: "Smart City Guidelines & Policies",
      icon: <Folder className="category-icon" />,
      files: [
        { name: "Ujjain Smart City Vision Document", size: "4.2 MB", date: "Jan 2026" },
        { name: "E-Waste Management Policy", size: "1.8 MB", date: "Mar 2026" },
        { name: "Public Grievance Redressal Framework", size: "2.1 MB", date: "Feb 2026" }
      ]
    },
    {
      title: "Annual & Financial Reports",
      icon: <FileText className="category-icon" />,
      files: [
        { name: "USCL Annual Report 2025-26", size: "12.5 MB", date: "Jun 2026" },
        { name: "Audited Financial Statements Q1", size: "3.4 MB", date: "May 2026" }
      ]
    },
    {
      title: "Public Notices & Circulars",
      icon: <AlertCircle className="category-icon" />,
      files: [
        { name: "Traffic Diversion Notice for Simhastha Prep", size: "0.5 MB", date: "08 Jul 2026" },
        { name: "Public Consultation: E-Rickshaw Routes", size: "1.1 MB", date: "01 Jul 2026" }
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero bg-downloads">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>Document Center</h1>
          <p>Access public records, policies, and official resources of Ujjain Smart City.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="content-section">
        <div className="content-container">
          
          <div className="downloads-grid">
            {downloadCategories.map((category, index) => (
              <div className="download-category-card" key={index}>
                <div className="category-header">
                  {category.icon}
                  <h2>{category.title}</h2>
                </div>
                
                <div className="file-list">
                  {category.files.map((file, fIndex) => (
                    <div className="file-item" key={fIndex}>
                      <div className="file-info">
                        <FileText size={20} color="#a43820" />
                        <div>
                          <h4>{file.name}</h4>
                          <span className="file-meta">PDF • {file.size} • {file.date}</span>
                        </div>
                      </div>
                      <button className="btn-icon-download" title="Download">
                        <DownloadIcon size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Downloads;
