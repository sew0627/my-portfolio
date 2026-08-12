import React from 'react';
import { config } from '../config';
import { ArrowRight, Mail, Phone, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="section" style={{
      position: 'relative',
      overflow: 'hidden',
      zIndex: 1
    }}>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <span className="section-label">Hello, World!</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.04em' }}>
            I'm <span style={{ color: 'var(--accent)' }}>{config.NAME}</span>
          </h1>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.5rem', maxWidth: '45ch', lineHeight: 1.6 }}>
            {config.ROLE}
          </h2>
          <h3 style={{ fontSize: '1rem', color: 'var(--accent)', fontWeight: 500, marginBottom: '2rem', maxWidth: '45ch', lineHeight: 1.6 }}>
            {config.TAGLINE}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '3rem', maxWidth: '55ch', lineHeight: 1.7 }}>
            {config.INTRO}
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in touch
            </a>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%',
            background: 'radial-gradient(circle, var(--accent-mid) 0%, transparent 70%)',
            opacity: 0.2, zIndex: -1, borderRadius: '50%'
          }}></div>
          <div style={{
            background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)',
            transform: 'rotate(2deg)', transition: 'var(--transition)'
          }}>
            <img 
              src="/assets/profile.jpg" 
              alt={config.NAME}
              style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }}
              onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Sewmini+Chanchala&size=512&background=4f46e5&color=fff' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
