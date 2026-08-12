import React from 'react';
import { config } from '../config';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" style={{ 
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '4rem 0 2rem 0'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text)' }}>
              Let's Connect<span style={{ color: 'var(--accent)' }}>.</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              I'm currently looking for new opportunities and collaborations. Feel free to reach out!
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href={config.GITHUB_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-2)', transition: 'var(--transition)' }}>
                <Github size={24} />
              </a>
              <a href={config.LINKEDIN_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-2)', transition: 'var(--transition)' }}>
                <Linkedin size={24} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text)' }}>Contact Info</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li>
                <a href={`mailto:${config.EMAIL}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-2)', textDecoration: 'none' }}>
                  <Mail size={18} color="var(--accent)" /> {config.EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${config.PHONE_HREF}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-2)', textDecoration: 'none' }}>
                  <Phone size={18} color="var(--accent)" /> {config.PHONE}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-2)' }}>
                <MapPin size={18} color="var(--accent)" /> Maharagama, Colombo, Sri Lanka
              </li>
            </ul>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid var(--border)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} {config.NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
