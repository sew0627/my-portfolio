import React from 'react';
import { config } from '../config';
import { Users } from 'lucide-react';

const Activities = () => {
  return (
    <section id="activities" className="section">
      <div className="container">
        <span className="section-label">Engagement</span>
        <h2 className="section-title">Extra-Curricular Activities</h2>
        <p className="section-sub">Leadership and community outreach.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px' }}>
          {config.ACTIVITIES.map((activity, idx) => (
            <div key={idx} className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '48px', height: '48px', borderRadius: 'var(--radius)', 
                  background: 'var(--accent-soft)', color: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Users size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.2rem' }}>{activity.organization}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 600 }}>{activity.role}</div>
                </div>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activity.points.map((point, i) => (
                  <li key={i} style={{ color: 'var(--text-2)', fontSize: '0.95rem', lineHeight: 1.6 }}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
