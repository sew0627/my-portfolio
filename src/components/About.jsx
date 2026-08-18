import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] },
});

const STATS = [
  { value: '3.47', label: 'Current GPA', color: 'var(--accent)' },
  { value: '5+',   label: 'Certifications', color: 'var(--accent-2)' },
  { value: '4+',   label: 'Projects Built', color: '#00ff88' },
];

const INTERESTS = [
  'Business Analysis',
  'Data Analytics',
  'Data Engineering',
  'Information Systems',
  'ETL Pipelines',
  'BI & Visualization',
];

const About = () => {
  return (
    <section id="about" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section header */}
        <motion.div {...fadeIn(0)}>
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            The Person Behind<br />
            <span className="text-gradient">the Data</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* LEFT — Bio text */}
          <div>
            <motion.p
              {...fadeIn(0.1)}
              style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.8, marginBottom: '1.25rem' }}
            >
              I'm a third-year Information Systems undergraduate at the University of Colombo School
              of Computing (UCSC), with a deep passion for transforming raw data into meaningful
              insights and building systems that make a real difference.
            </motion.p>
            <motion.p
              {...fadeIn(0.2)}
              style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.8, marginBottom: '2.5rem' }}
            >
              My focus spans Business Analysis, Data Engineering, and Data Analytics — areas where I
              believe technology, logic, and human insight converge most powerfully. I enjoy working
              on projects that require both technical depth and strategic thinking.
            </motion.p>

            {/* Career interests */}
            <motion.div {...fadeIn(0.3)}>
              <p style={{
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.9rem',
              }}>
                Career Interests
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {INTERESTS.map((t, i) => (
                  <motion.span
                    key={i}
                    className="skill-node"
                    style={{ fontSize: '0.82rem', padding: '0.38rem 0.9rem' }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.35 + i * 0.06 }}
                    whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '0.5rem' }}>
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  className="card"
                  style={{ padding: '1.5rem 1rem', textAlign: 'center' }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  whileHover={{ y: -3, borderColor: stat.color + '55' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: stat.color,
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    lineHeight: 1.3,
                  }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Focus areas */}
            <motion.div
              className="card"
              style={{ padding: '1.75rem' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p style={{
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.1rem',
              }}>
                Primary Focus
              </p>
              {[
                { area: 'Business Analysis',  desc: 'Requirements, user stories, process modeling, stakeholder management.', color: 'var(--accent)' },
                { area: 'Data Analytics',     desc: 'Python, Power BI, SQL — turning data into decision-ready insights.', color: 'var(--accent-2)' },
                { area: 'Data Engineering',   desc: 'ETL pipelines, data warehousing, Snowflake, cloud-ready systems.', color: '#00ff88' },
              ].map((f, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex', gap: '0.85rem', alignItems: 'flex-start',
                    paddingBottom: i < 2 ? '1rem' : 0,
                    marginBottom: i < 2 ? '1rem' : 0,
                    borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                  }}
                >
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: f.color, marginTop: '0.45rem', flexShrink: 0,
                    boxShadow: `0 0 7px ${f.color}`,
                  }} />
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.2rem' }}>{f.area}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default About;
