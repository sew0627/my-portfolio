import React from 'react';
import { config } from '../config';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Activities = () => {
  return (
    <section id="activities" className="section" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ width: '2rem', height: '1px', background: 'linear-gradient(90deg, var(--accent), var(--accent-dark))' }}></div>
            <span className="section-label" style={{ marginBottom: 0, background: 'transparent', padding: 0 }}>Engagement</span>
          </div>
          <h2 className="section-title">Extra-Curricular <span className="text-gradient">Activities</span></h2>
          <p className="section-sub" style={{ marginBottom: '3rem' }}>Leadership and community outreach.</p>
        </motion.div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px' }}>
          {config.ACTIVITIES.map((activity, idx) => (
            <motion.div 
              key={idx} 
              className="glass border-glow" 
              style={{ padding: '2rem', borderRadius: '1.5rem', transition: 'var(--transition)' }}
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '56px', height: '56px', borderRadius: '1rem', 
                  background: 'var(--accent-soft)', color: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Users size={28} />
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
