import React from 'react';
import { config } from '../config';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section bg-alt">
      <div className="container">
        <span className="section-label">Academic Background</span>
        <h2 className="section-title">Education</h2>
        <p className="section-sub">My formal academic journey.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
          {config.EDUCATION.map((edu, idx) => (
            <div key={idx} className="card" style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: 'var(--radius)', 
                background: 'var(--accent-soft)', color: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--text)' }}>{edu.institution}</h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.75rem' }}>
                  {edu.period}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-2)', marginBottom: '0.5rem' }}>
                  {edu.degree}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {edu.details}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
