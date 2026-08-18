import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';
import { Terminal, Code, Database, Wrench, BarChart2, Globe } from 'lucide-react';

const CATEGORY_META = {
  'Programming Languages': { icon: <Terminal size={16} />, color: '#00d4ff' },
  'Web Development':       { icon: <Globe size={16} />, color: '#7b61ff' },
  'Databases':             { icon: <Database size={16} />, color: '#00ff88' },
  'Data and Business Intelligence': { icon: <BarChart2 size={16} />, color: '#00d4ff' },
  'Developer Tools':       { icon: <Wrench size={16} />, color: '#7b61ff' },
  'Design Tools':          { icon: <Code size={16} />, color: '#00ff88' },
};

const Skills = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="skills" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">
            My <span className="text-gradient">Expertise</span>
          </h2>
          <p className="section-sub">
            Technologies and tools I work with — organized into interactive skill clusters.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {Object.entries(config.SKILLS).map(([category, items], catIdx) => {
            const meta = CATEGORY_META[category] || { icon: <Code size={16} />, color: 'var(--accent)' };
            return (
              <motion.div
                key={category}
                className="card"
                style={{ padding: '1.75rem' }}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              >
                {/* Category header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: 36, height: 36,
                    borderRadius: 10,
                    border: `1px solid ${meta.color}33`,
                    background: `${meta.color}11`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: meta.color,
                  }}>
                    {meta.icon}
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      color: 'var(--text)',
                    }}>{category}</h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{items.length} technologies</p>
                  </div>
                </div>

                {/* Skill nodes */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {items.map((item, i) => {
                    const key = `${category}-${item}`;
                    const isHov = hovered === key;
                    return (
                      <motion.span
                        key={i}
                        className="skill-node"
                        onMouseEnter={() => setHovered(key)}
                        onMouseLeave={() => setHovered(null)}
                        animate={{
                          borderColor: isHov ? meta.color : 'rgba(0,212,255,0.12)',
                          color: isHov ? meta.color : 'var(--text-2)',
                          backgroundColor: isHov ? `${meta.color}0f` : 'var(--surface)',
                          boxShadow: isHov ? `0 0 16px ${meta.color}40` : 'none',
                        }}
                        transition={{ duration: 0.2 }}
                        whileHover={{ scale: 1.07, y: -2 }}
                      >
                        {isHov && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            style={{
                              display: 'inline-block',
                              width: 6, height: 6,
                              borderRadius: '50%',
                              background: meta.color,
                              marginRight: '0.4rem',
                              boxShadow: `0 0 6px ${meta.color}`,
                            }}
                          />
                        )}
                        {item}
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional skills */}
        <motion.div
          className="card"
          style={{ marginTop: '2rem', padding: '1.75rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {Object.entries(config.ADDITIONAL_SKILLS).map(([cat, items], i) => (
              <div key={i}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{cat}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {items.map((item, j) => (
                    <span key={j} className="skill-node" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
