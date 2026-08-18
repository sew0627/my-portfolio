import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

/* ─────────────────────────────────────────────────────────────────
   CERTIFICATION DATA
   - certificateUrl: null → disabled/subtle link state
   - certificateUrl: string → opens Coursera record in new tab
───────────────────────────────────────────────────────────────── */
const CERTIFICATIONS = [
  {
    org: 'IBM',
    orgColor: '#0f62fe', // IBM Blue
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    title: 'Python Project for Data Engineering',
    date: 'Jul 2026',
    tags: ['Python', 'ETL', 'Data Pipelines', 'Data Engineering'],
    certificateUrl: 'https://www.coursera.org/account/accomplishments/records/K80CYL5SWHZU',
  },
  {
    org: 'IBM',
    orgColor: '#0f62fe',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    title: 'Introduction to Data Engineering',
    date: 'Feb 2026',
    tags: ['Data Engineering', 'Data Warehousing', 'ETL', 'Data Pipelines'],
    certificateUrl: 'https://www.coursera.org/account/accomplishments/records/KHXMQYJFSS9C',
  },
  {
    org: 'Snowflake',
    orgColor: '#29B5E8', // Snowflake Blue
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg',
    title: 'Intro to Snowflake for Developers, Data Scientists, Data Engineers',
    date: 'Jun 2026',
    tags: ['Snowflake', 'Cloud Data Platform', 'Data Warehousing'],
    certificateUrl: 'https://www.coursera.org/account/accomplishments/records/TIC7VKQI4XNL',
  },
  {
    org: 'IBM',
    orgColor: '#0f62fe',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    title: 'Python for Data Science, AI & Development',
    date: 'Jun 2026',
    tags: ['Python', 'Data Science', 'AI', 'Development'],
    certificateUrl: 'https://www.coursera.org/account/accomplishments/records/EEMWX1GZMAWQ',
  },
  {
    org: 'IIT Professional Development Unit',
    orgShort: 'IIT PDU',
    orgColor: '#7b61ff',
    logoUrl: 'https://iit.ac.lk/wp-content/uploads/2020/05/IIT-Logo-New.png',
    title: 'Data Visualization with Microsoft Power BI',
    date: 'Feb 2026',
    tags: ['Power BI', 'Data Visualization', 'Business Intelligence', 'Analytics'],
    certificateUrl: null,
  },
];

/* ─── Logo Component with Solid White Background ───────────────── */
const OrgLogo = ({ cert }) => {
  const [imgError, setImgError] = useState(false);

  if (!cert.logoUrl || imgError) {
    return (
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.4rem 0.8rem',
        borderRadius: 8,
        background: '#ffffff',
        border: '1px solid rgba(0, 0, 0, 0.1)',
        minHeight: 40,
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.78rem',
          fontWeight: 800,
          color: '#0f172a',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}>
          {cert.orgShort || cert.org}
        </span>
      </div>
    );
  }

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.25rem 0.6rem',
      borderRadius: 8,
      background: '#ffffff',
      border: '1px solid rgba(0, 0, 0, 0.15)',
      height: 40,
      minWidth: 84,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <img
        src={cert.logoUrl}
        alt={`${cert.org} Logo`}
        onError={() => setImgError(true)}
        style={{
          height: cert.org === 'IBM' ? '18px' : '22px',
          maxWidth: '76px',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};

/* ─── Certification Card ──────────────────────────────────────── */
const CertCard = ({ cert, idx }) => (
  <motion.div
    className="card"
    style={{
      padding: '1.6rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      position: 'relative',
      overflow: 'hidden',
    }}
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: idx * 0.09 }}
    whileHover={{
      y: -4,
      borderColor: `${cert.orgColor}40`,
      boxShadow: `0 8px 30px rgba(0,0,0,0.3), 0 0 18px ${cert.orgColor}14`,
    }}
  >
    {/* Accent stripe at the top */}
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 2,
      background: `linear-gradient(90deg, ${cert.orgColor}, ${cert.orgColor}44, transparent)`,
    }} />

    {/* Header: Logo badge + date */}
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
      <OrgLogo cert={cert} />
      <span style={{
        fontSize: '0.72rem', fontWeight: 600,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-display)',
        letterSpacing: '0.06em',
      }}>
        {cert.date}
      </span>
    </div>

    {/* Certification Title */}
    <h3 style={{
      fontSize: '0.92rem',
      fontWeight: 700,
      color: 'var(--text)',
      lineHeight: 1.5,
      margin: '0.2rem 0',
      flexGrow: 1,
    }}>
      {cert.title}
    </h3>

    {/* Skill Tags */}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
      {cert.tags.map((tag, i) => (
        <span
          key={i}
          style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            padding: '0.2rem 0.6rem',
            border: `1px solid ${cert.orgColor}25`,
            background: `${cert.orgColor}0c`,
            color: cert.orgColor,
            borderRadius: '999px',
          }}
        >
          {tag}
        </span>
      ))}
    </div>

    {/* Divider */}
    <div style={{ height: 1, background: 'var(--border)', marginTop: '0.25rem' }} />

    {/* CTA Button */}
    {cert.certificateUrl ? (
      <a
        href={cert.certificateUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: cert.orgColor,
          textDecoration: 'none',
          transition: 'opacity 0.2s',
          width: 'fit-content',
        }}
        onMouseOver={e => e.currentTarget.style.opacity = '0.65'}
        onMouseOut={e => e.currentTarget.style.opacity = '1'}
      >
        View Certificate <ExternalLink size={13} strokeWidth={2.5} />
      </a>
    ) : (
      <span style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
        display: 'inline-flex',
        alignItems: 'center',
        height: '24px',
      }}>
        Certificate link coming soon
      </span>
    )}
  </motion.div>
);

/* ─── Main Section Component ───────────────────────────────────── */
const Certifications = () => (
  <section id="certifications" className="section" style={{ position: 'relative', zIndex: 1 }}>
    <div className="container">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">Credentials</span>
        <h2 className="section-title">
          Continuous <span className="text-gradient">Learning</span>
        </h2>
        <p className="section-sub">
          Professional certifications demonstrating my commitment to continuous growth
          in data, analytics, and technology.
        </p>
      </motion.div>

      {/* Grid container */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.25rem',
      }}>
        {CERTIFICATIONS.map((cert, i) => (
          <CertCard key={i} cert={cert} idx={i} />
        ))}
      </div>

      {/* Stats Summary Panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.45 }}
        style={{
          marginTop: '2rem',
          padding: '1.25rem 1.75rem',
          borderRadius: 16,
          border: '1px solid var(--border)',
          background: 'rgba(0,212,255,0.03)',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { value: '5', label: 'Certifications' },
            { value: '3', label: 'Issuers' },
            { value: '2026', label: 'Latest Year' },
          ].map((s, i) => (
            <div key={i}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.4rem', fontWeight: 800,
                color: 'var(--accent)', lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <p style={{
          fontSize: '0.82rem', color: 'var(--text-muted)',
          maxWidth: '44ch', lineHeight: 1.65,
        }}>
          Certified by IBM, Snowflake, and IIT PDU — across data engineering,
          cloud data platforms, AI, and business intelligence.
        </p>
      </motion.div>
    </div>

    <style>{`
      @media (max-width: 700px) {
        #certifications .container > div:nth-child(2) {
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>
  </section>
);

export default Certifications;
