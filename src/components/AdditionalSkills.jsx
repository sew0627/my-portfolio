import React from 'react';
import { config } from '../config';
import { Lightbulb, Languages } from 'lucide-react';
import { motion } from 'framer-motion';

const AdditionalSkills = () => {
  return (
    <section id="additional-skills" className="section" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ width: '2rem', height: '1px', background: 'linear-gradient(90deg, var(--accent), var(--accent-dark))' }}></div>
            <span className="section-label" style={{ marginBottom: 0, background: 'transparent', padding: 0 }}>More about me</span>
          </div>
          <h2 className="section-title">Additional <span className="text-gradient">Skills</span></h2>
          <p className="section-sub" style={{ marginBottom: '3rem' }}>Soft skills and languages.</p>
        </motion.div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <motion.div 
            className="glass border-glow" 
            style={{ padding: '2rem', borderRadius: '1.5rem', transition: 'var(--transition)' }}
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text)' }}>
              <div style={{ background: 'var(--accent-soft)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                <Lightbulb size={24} color="var(--accent)" />
              </div>
              Soft Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {config.ADDITIONAL_SKILLS["Soft Skills"].map((skill, i) => (
                <span key={i} style={{ 
                  fontSize: '0.9rem', fontWeight: 600, padding: '0.5rem 1rem', 
                  background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '999px',
                  border: '1px solid var(--border-light)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="glass border-glow" 
            style={{ padding: '2rem', borderRadius: '1.5rem', transition: 'var(--transition)' }}
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text)' }}>
              <div style={{ background: 'var(--accent-soft)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                <Languages size={24} color="var(--accent)" />
              </div>
              Languages
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {config.ADDITIONAL_SKILLS["Languages"].map((lang, i) => (
                <span key={i} style={{ 
                  fontSize: '0.9rem', fontWeight: 600, padding: '0.5rem 1rem', 
                  background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: '999px'
                }}>
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalSkills;
