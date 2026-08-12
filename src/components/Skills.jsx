import React from 'react';
import { config } from '../config';

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-label">Expertise</span>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-sub">A comprehensive overview of my technical toolkit and business analysis capabilities.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {Object.entries(config.SKILLS).map(([category, skills], idx) => (
            <div key={idx} className="card">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }}></span>
                {category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {skills.map((skill, i) => (
                  <span key={i} style={{ 
                    fontSize: '0.85rem', fontWeight: 500, padding: '0.4rem 0.8rem', 
                    background: 'var(--bg-alt)', color: 'var(--text)', borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
