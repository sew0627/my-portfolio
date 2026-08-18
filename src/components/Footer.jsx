import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';
import { Mail, Github, Linkedin, MapPin, ArrowRight } from 'lucide-react';
import { RobotSVG } from './RobotGuide';

const Footer = () => {
  return (
    <footer id="contact" style={{ position: 'relative', zIndex: 1 }}>
      {/* Glowing divider */}
      <div className="section-divider" />

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            {/* Left — CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-eyebrow">Contact</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  marginBottom: '1.5rem',
                }}
              >
                Let's Build<br />
                Something <span className="text-gradient">Meaningful.</span>
              </h2>

              <p style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '44ch' }}>
                I'm actively seeking internship opportunities in Business Analysis, Data Analytics,
                and Data Engineering. If you think we'd be a great fit, let's connect.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${config.EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-2)', textDecoration: 'none', transition: 'color 0.25s', fontSize: '0.95rem' }}
                  onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--text-2)'}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={16} color="var(--accent)" />
                  </div>
                  {config.EMAIL}
                </a>

                <a
                  href={config.LINKEDIN_URL}
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-2)', textDecoration: 'none', transition: 'color 0.25s', fontSize: '0.95rem' }}
                  onMouseOver={e => e.currentTarget.style.color = 'var(--accent-2)'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--text-2)'}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Linkedin size={16} color="var(--accent-2)" />
                  </div>
                  linkedin.com/in/sewmini-chanchala
                </a>

                <a
                  href={config.GITHUB_URL}
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-2)', textDecoration: 'none', transition: 'color 0.25s', fontSize: '0.95rem' }}
                  onMouseOver={e => e.currentTarget.style.color = '#00ff88'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--text-2)'}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Github size={16} color="#00ff88" />
                  </div>
                  github.com/sew0627
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={16} color="var(--text-muted)" />
                  </div>
                  Maharagama, Colombo, Sri Lanka
                </div>
              </div>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${config.EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: '2.5rem', width: 'fit-content' }}
              >
                Send Me a Message <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Right — Robot destination terminal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <div
                className="glass"
                style={{
                  borderRadius: 24, padding: '2.5rem',
                  textAlign: 'center', maxWidth: 380, width: '100%',
                  boxShadow: '0 0 60px rgba(0,212,255,0.08)',
                }}
              >
                {/* Robot waving area */}
                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', animation: 'floatY 3s ease-in-out infinite' }}>
                  <RobotSVG state="wave" scale={0.65} />
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--accent)', marginBottom: '1rem' }}>
                  DESTINATION REACHED
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text)' }}>
                  Your guide has arrived!
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  Thanks for exploring the portfolio. I'd love to hear from you — whether it's about an opportunity,
                  a project idea, or just to say hi.
                </p>
                <div style={{
                  background: 'rgba(0,212,255,0.06)', borderRadius: 12,
                  padding: '0.75rem 1rem', fontFamily: 'monospace', fontSize: '0.8rem',
                  color: 'var(--accent)', letterSpacing: '0.05em',
                  border: '1px solid rgba(0,212,255,0.15)',
                }}>
                  status: <span style={{ color: '#00ff88' }}>open_to_work</span> ✓
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid var(--border)',
            marginTop: '5rem',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} {config.NAME} · UCSC Information Systems
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
              BUILT WITH REACT + FRAMER MOTION
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
