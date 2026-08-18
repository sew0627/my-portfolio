import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            University <span className="text-gradient">Journey</span>
          </h2>
          <p className="section-sub">
            My current academic path, building the foundation for a career in data and technology.
          </p>
        </motion.div>

        {/* Single university card — no fake jobs or milestones */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{ maxWidth: 680 }}
        >
          <div
            className="card"
            style={{
              padding: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top accent line */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2), transparent)',
            }} />

            {/* Header row */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginBottom: '1.75rem' }}>
              {/* University icon */}
              <div style={{
                width: 60, height: 60, borderRadius: 16, flexShrink: 0,
                background: 'rgba(0,212,255,0.08)',
                border: '1px solid rgba(0,212,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GraduationCap size={28} color="var(--accent)" />
              </div>

              <div>
                {/* Status badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  background: 'rgba(0,255,136,0.08)',
                  border: '1px solid rgba(0,255,136,0.25)',
                  borderRadius: '999px', padding: '0.2rem 0.7rem',
                  marginBottom: '0.75rem',
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%', background: '#00ff88',
                    boxShadow: '0 0 6px #00ff88',
                    animation: 'glowPulse 2s ease-in-out infinite',
                  }} />
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#00ff88', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Currently Enrolled
                  </span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem', fontWeight: 700,
                  color: 'var(--text)', lineHeight: 1.3, marginBottom: '0.3rem',
                }}>
                  University of Colombo School of Computing
                </h3>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  BSc in Information Systems
                </p>
              </div>
            </div>

            {/* Meta info row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-2)', fontSize: '0.85rem' }}>
                <Calendar size={14} color="var(--accent-2)" />
                2024 – Present
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-2)', fontSize: '0.85rem' }}>
                <BookOpen size={14} color="var(--accent-2)" />
                Third-Year Undergraduate
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-2)', fontSize: '0.85rem' }}>
                <MapPin size={14} color="var(--accent-2)" />
                Colombo 07, Sri Lanka
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'var(--border)', marginBottom: '1.5rem' }} />

            {/* Description */}
            <p style={{ fontSize: '0.93rem', color: 'var(--text-2)', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Currently pursuing a Bachelor's degree in Information Systems, developing a strong
              foundation across information systems, data, software development, business analysis,
              and technology.
            </p>

            {/* Key focus tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
              {['Information Systems', 'Data Engineering', 'Business Analysis', 'Software Development', 'Database Systems', 'Systems Analysis'].map((t, i) => (
                <span key={i} className="skill-node" style={{ fontSize: '0.75rem', padding: '0.28rem 0.72rem' }}>{t}</span>
              ))}
            </div>

            {/* GPA highlight */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '1rem',
              background: 'rgba(0,212,255,0.05)',
              border: '1px solid rgba(0,212,255,0.15)',
              borderRadius: 12, padding: '0.75rem 1.25rem',
            }}>
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Current GPA</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>3.51</div>
              </div>
              <div style={{ width: 1, height: 40, background: 'var(--border)' }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Out of 4.0<br />scale
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
