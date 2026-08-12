import React from 'react';
import { config } from '../config';

const Navbar = () => {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100, background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)' }}>
          {config.NAME.split(' ')[0]}<span style={{ color: 'var(--accent)' }}>.</span>
        </a>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <a href="#education" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-2)' }}>Education</a>
          <a href="#skills" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-2)' }}>Skills</a>
          <a href="#projects" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-2)' }}>Projects</a>
          <a href="#certifications" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-2)' }}>Certifications</a>
          <a href="#activities" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-2)' }}>Activities</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
