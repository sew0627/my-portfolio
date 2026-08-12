import React, { useState } from 'react';
import { config } from '../config';
import { Github, ExternalLink, X } from 'lucide-react';

const Projects = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const openDemo = (project) => {
    setActiveProject(project);
    setDemoModalOpen(true);
  };

  const closeDemo = () => {
    setDemoModalOpen(false);
    setActiveProject(null);
  };

  return (
    <section id="projects" className="section bg-alt">
      <div className="container">
        <span className="section-label">Portfolio</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">A selection of my recent academic, personal, and freelance projects.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {config.PROJECTS.map((project, idx) => (
            <div key={idx} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              
              {/* Project Image */}
              <div style={{ width: '100%', height: '200px', backgroundColor: 'var(--accent-soft)', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={project.image} 
                  alt={project.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>

              {/* Project Content */}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.25rem' }}>{project.name}</h3>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
                  {project.subtitle}
                </div>
                
                <div style={{ fontSize: '0.9rem', color: 'var(--text-2)', fontStyle: 'italic', marginBottom: '1.5rem', padding: '0.75rem', background: 'var(--bg-alt)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--accent)' }}>
                  Technologies: {project.technologies}
                </div>
                
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', flexGrow: 1 }}>
                  {project.points.map((point, i) => (
                    <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{point}</li>
                  ))}
                </ul>

                {/* Project Links */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>
                      <Github size={18} /> GitHub
                    </a>
                  )}
                  <button onClick={() => openDemo(project)} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem', border: 'none', cursor: 'pointer' }}>
                    <ExternalLink size={18} /> Live Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Modal Popup */}
        {demoModalOpen && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)',
            display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
          }}>
            <div style={{
              background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-lg)',
              maxWidth: '400px', width: '90%', position: 'relative', boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border)', textAlign: 'center'
            }}>
              <button 
                onClick={closeDemo} 
                style={{
                  position: 'absolute', top: '1rem', right: '1rem', background: 'transparent',
                  border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
                }}
              >
                <X size={24} />
              </button>
              
              <div style={{ 
                width: '64px', height: '64px', borderRadius: '50%', background: 'var(--accent-soft)', 
                color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem auto'
              }}>
                <ExternalLink size={32} />
              </div>
              
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Coming Soon!
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                The live demo for <strong>{activeProject?.name}</strong> is currently being prepared for deployment. Please check back later or view the source code on GitHub!
              </p>
              
              <button onClick={closeDemo} className="btn btn-primary" style={{ width: '100%', border: 'none', cursor: 'pointer' }}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
