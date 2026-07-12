import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Briefcase, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects');
        if (Array.isArray(response.data)) {
          setProjects(response.data);
        } else {
          console.error('Expected array from API, got:', response.data);
          setProjects([]);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  let filteredProjects = projects;
  if (categoryFilter && Array.isArray(filteredProjects)) {
    filteredProjects = filteredProjects.filter(p => p.category === categoryFilter);
  }
  if (filter !== 'All') {
    filteredProjects = filteredProjects.filter(p => p.status === filter);
  }

  // Helper to determine progress bar percentage based on status
  const getProgress = (status) => {
    if (status === 'Completed') return 100;
    if (status === 'Ongoing') return 60;
    if (status === 'Tender Stage') return 20;
    return 0;
  };

  const getStatusColor = (status) => {
    if (status === 'Completed') return '#10b981'; // Green
    if (status === 'Ongoing') return '#f59e0b'; // Amber
    if (status === 'Tender Stage') return '#3b82f6'; // Blue
    return '#888';
  };

  return (
    <main id="main-content" className="projects-page-bg">
      {/* Hero Section */}
      <section className="projects-hero" style={{ backgroundImage: "url('/images/projects_hero_bg.png')" }}>
        <div className="projects-hero-content">
          <h1>{categoryFilter ? `${categoryFilter} Projects` : 'Smart City Projects'}</h1>
          <div className="plan-breadcrumbs">
            <Link to="/" style={{ color: 'white' }}>Home</Link> &rsaquo; Smart Projects
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="projects-filter-section">
        <div className="container">
          <div className="filter-bar">
            {['All', 'Ongoing', 'Tender Stage', 'Completed'].map(f => (
              <button 
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section bg-white" style={{ minHeight: '60vh', padding: '60px 0' }}>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem', color: '#666' }}>Loading projects...</div>
          ) : (
            <div className="card-grid-3">
              {filteredProjects.map((project) => (
                <div key={project._id} className="project-card-new">
                  <div className="project-card-img">
                    <img src={project.imageUrl ? (project.imageUrl.startsWith('/') ? project.imageUrl : `/${project.imageUrl}`) : '/images/mahakal_hero.png'} alt={project.title || 'Project'} />
                    <div className="project-category-badge">{project.category}</div>
                  </div>
                  
                  <div className="project-card-body">
                    <div className="project-status-row" style={{ color: getStatusColor(project.status) }}>
                      {project.status === 'Completed' ? <CheckCircle size={16} /> : <Clock size={16} />}
                      <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{project.status}</span>
                    </div>
                    
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    
                    <div className="project-progress-container">
                      <div className="project-progress-bar">
                        <div 
                          className="project-progress-fill" 
                          style={{ 
                            width: `${getProgress(project.status)}%`,
                            backgroundColor: getStatusColor(project.status)
                          }}
                        ></div>
                      </div>
                      <span className="progress-text">{getProgress(project.status)}% Completed</span>
                    </div>
                  </div>
                  
                  <div className="project-card-footer">
                    <button className="btn-view-details">
                      View Details <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && filteredProjects.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
              No projects found for the selected filter.
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Projects;
