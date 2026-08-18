import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BA_NODES = [
  { id: 'req',   label: 'Requirements\nAnalysis',   angle: 270, color: '#00d4ff' },
  { id: 'us',    label: 'User\nStories',            angle: 330, color: '#7b61ff' },
  { id: 'uc',    label: 'Use Cases',                angle: 30,  color: '#00ff88' },
  { id: 'proc',  label: 'Process Flow\nAnalysis',   angle: 90,  color: '#00d4ff' },
  { id: 'stake', label: 'Stakeholder\nAnalysis',    angle: 150, color: '#7b61ff' },
  { id: 'data',  label: 'Data\nAnalysis',           angle: 210, color: '#00ff88' },
];

const INNER_NODES = [
  { id: 'biz',  label: 'Business\nRules', angle: 45, color: '#7b61ff', r: 90 },
  { id: 'doc',  label: 'Documentation', angle: 135, color: '#00ff88', r: 90 },
  { id: 'func', label: 'Functional\nReqs', angle: 225, color: '#00d4ff', r: 90 },
];

const OUTER_R = 160;
const INNER_R = 90;

const toXY = (angle, r) => ({
  x: r * Math.cos((angle * Math.PI) / 180),
  y: r * Math.sin((angle * Math.PI) / 180),
});

const BASkills = () => {
  const [active, setActive] = useState(null);

  const allNodes = [
    ...BA_NODES.map(n => ({ ...n, r: OUTER_R })),
    ...INNER_NODES,
  ];

  return (
    <section id="ba-skills" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Business Analysis</span>
          <h2 className="section-title">
            BA <span className="text-gradient">Toolkit</span>
          </h2>
          <p className="section-sub">
            A comprehensive set of business analysis capabilities developed through academic projects,
            freelance work, and self-driven learning.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* Node diagram */}
          <motion.div
            style={{ position: 'relative', width: '100%', maxWidth: 440, margin: '0 auto' }}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <svg
              viewBox="-230 -230 460 460"
              style={{ width: '100%', height: 'auto', overflow: 'visible' }}
            >
              {/* Outer ring */}
              <circle cx="0" cy="0" r={OUTER_R} fill="none" stroke="rgba(0,212,255,0.08)" strokeWidth="1" strokeDasharray="4 6" />
              {/* Inner ring */}
              <circle cx="0" cy="0" r={INNER_R} fill="none" stroke="rgba(123,97,255,0.1)" strokeWidth="1" />

              {/* Connection lines from center to outer nodes */}
              {BA_NODES.map(n => {
                const pos = toXY(n.angle, OUTER_R);
                return (
                  <line
                    key={n.id}
                    x1="0" y1="0"
                    x2={pos.x} y2={pos.y}
                    stroke={n.color}
                    strokeWidth="1"
                    strokeOpacity={active === n.id ? 0.6 : 0.15}
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Connection lines from center to inner nodes */}
              {INNER_NODES.map(n => {
                const pos = toXY(n.angle, n.r);
                return (
                  <line
                    key={n.id}
                    x1="0" y1="0"
                    x2={pos.x} y2={pos.y}
                    stroke={n.color}
                    strokeWidth="1"
                    strokeOpacity="0.12"
                  />
                );
              })}

              {/* Center node */}
              <circle cx="0" cy="0" r="42" fill="rgba(0,212,255,0.06)" stroke="#00d4ff" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="30" fill="rgba(0,212,255,0.1)">
                <animate attributeName="r" values="30;33;30" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.6;1" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x="0" y="-8" textAnchor="middle" fill="#00d4ff" fontSize="9" fontWeight="700" fontFamily="monospace">
                BUSINESS
              </text>
              <text x="0" y="5" textAnchor="middle" fill="#00d4ff" fontSize="9" fontWeight="700" fontFamily="monospace">
                ANALYSIS
              </text>
              <text x="0" y="18" textAnchor="middle" fill="rgba(0,212,255,0.5)" fontSize="7" fontFamily="monospace">
                ● ACTIVE
              </text>

              {/* Outer skill nodes */}
              {BA_NODES.map((n, i) => {
                const pos = toXY(n.angle, OUTER_R);
                const isActive = active === n.id;
                return (
                  <g
                    key={n.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActive(n.id)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <circle
                      r={isActive ? 36 : 30}
                      fill={isActive ? `${n.color}22` : 'rgba(10,22,40,0.9)'}
                      stroke={n.color}
                      strokeWidth={isActive ? 2 : 1}
                      style={{ transition: 'all 0.3s' }}
                    />
                    {isActive && (
                      <circle r="38" fill="none" stroke={n.color} strokeWidth="1" opacity="0.3">
                        <animate attributeName="r" values="38;46;38" dur="1.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.3;0;0.3" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                    )}
                    {n.label.split('\n').map((line, li) => (
                      <text
                        key={li}
                        x="0"
                        y={n.label.includes('\n') ? -5 + li * 12 : 4}
                        textAnchor="middle"
                        fill={isActive ? n.color : '#94a3b8'}
                        fontSize="8"
                        fontWeight="600"
                        fontFamily="monospace"
                        style={{ transition: 'fill 0.3s' }}
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}

              {/* Inner skill nodes */}
              {INNER_NODES.map((n) => {
                const pos = toXY(n.angle, n.r);
                return (
                  <g key={n.id} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle r="22" fill="rgba(10,22,40,0.8)" stroke={n.color} strokeWidth="1" strokeOpacity="0.5" />
                    {n.label.split('\n').map((line, li) => (
                      <text
                        key={li}
                        x="0"
                        y={n.label.includes('\n') ? -4 + li * 10 : 3}
                        textAnchor="middle"
                        fill="#475569"
                        fontSize="7"
                        fontWeight="600"
                        fontFamily="monospace"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </svg>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { title: 'Requirements Elicitation', desc: 'Gathering and documenting functional and non-functional requirements through structured interviews and analysis.', icon: '📋' },
              { title: 'Process Modeling', desc: 'Creating detailed process flow diagrams, use case diagrams, and activity models using UML notation.', icon: '🔄' },
              { title: 'Data Analysis & Reporting', desc: 'Using Python, SQL, and Power BI to derive insights and present data-driven recommendations.', icon: '📊' },
              { title: 'Stakeholder Management', desc: 'Identifying, analyzing, and communicating with diverse stakeholder groups to align business and technical goals.', icon: '🤝' },
              { title: 'User Story Writing', desc: 'Writing clear, testable user stories and acceptance criteria following agile methodologies.', icon: '✍️' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="card"
                style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4, borderColor: 'rgba(0,212,255,0.3)' }}
              >
                <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{item.icon}</span>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.3rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #ba-skills .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default BASkills;
