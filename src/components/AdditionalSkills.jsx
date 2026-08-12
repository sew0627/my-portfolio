import React from 'react';
import { config } from '../config';
import { Lightbulb, Languages } from 'lucide-react';

const AdditionalSkills = () => {
  return (
    <section id="additional-skills" className="section bg-alt">
      <div className="container">
        <span className="section-label">More about me</span>
        <h2 className="section-title">Additional Skills</h2>
        <p className="section-sub">Soft skills and languages.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Lightbulb size={24} color="var(--accent)" /> Soft Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {config.ADDITIONAL_SKILLS["Soft Skills"].map((skill, i) => (
                <span key={i} style={{ 
                  fontSize: '0.85rem', fontWeight: 500, padding: '0.4rem 0.8rem', 
                  background: 'var(--accent-soft)', color: 'var(--accent-dark)', borderRadius: 'var(--radius-sm)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Languages size={24} color="var(--accent)" /> Languages
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {config.ADDITIONAL_SKILLS["Languages"].map((lang, i) => (
                <span key={i} style={{ 
                  fontSize: '0.9rem', fontWeight: 600, padding: '0.5rem 1rem', 
                  background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 'var(--radius-sm)'
                }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalSkills;
