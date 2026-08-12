import React from 'react';
import { config } from '../config';
import { Award } from 'lucide-react';

const Certifications = () => {
  return (
    <section id="certifications" className="section bg-alt">
      <div className="container">
        <span className="section-label">Achievements</span>
        <h2 className="section-title">Certifications</h2>
        <p className="section-sub">Continuous learning and professional development.</p>
        
        <div style={{ display: 'grid', gap: '1rem', maxWidth: '800px' }}>
          {config.CERTIFICATIONS.map((cert, idx) => (
            <div key={idx} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: 'var(--radius)', 
                background: 'var(--accent-soft)', color: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Award size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{cert.name}</h3>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)' }}>{cert.organization}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{cert.issued}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
