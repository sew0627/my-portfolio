import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';
import { config } from '../config';

/* ─── Subtle Hero-Only Robot with Active Movement ──────────────────────── */
const HeroRobot = () => {
  const [phase, setPhase] = React.useState(0);

  React.useEffect(() => {
    // Phase durations:
    // 0: Idle on the right (facing left) - 3000ms
    // 1: Walking left (facing left) - 4000ms
    // 2: Idle on the left (facing right) - 3000ms
    // 3: Walking right (facing right) - 4000ms
    const durations = [3000, 4000, 3000, 4000];
    const run = (currentPhase) => {
      const next = (currentPhase + 1) % 4;
      setPhase(next);
      timer = setTimeout(() => run(next), durations[next]);
    };
    let timer = setTimeout(() => run(0), durations[0]);
    return () => clearTimeout(timer);
  }, []);

  let x = 60;
  let isWalking = false;
  let facingLeft = true;

  if (phase === 0) {
    x = 60;
    isWalking = false;
    facingLeft = true;
  } else if (phase === 1) {
    x = -60;
    isWalking = true;
    facingLeft = true;
  } else if (phase === 2) {
    x = -60;
    isWalking = false;
    facingLeft = false;
  } else if (phase === 3) {
    x = 60;
    isWalking = true;
    facingLeft = false;
  }

  const transition = isWalking 
    ? { duration: 4, ease: "linear" } 
    : { duration: 0.4, ease: "easeOut" };

  return (
    <div style={{
      position: 'absolute',
      bottom: '-85px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '260px',
      height: '100px',
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2,
    }}>
      {/* Path / platform underneath */}
      <div style={{
        position: 'absolute',
        bottom: '22px',
        width: '220px',
        height: '4px',
        background: 'linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.12) 20%, rgba(0, 212, 255, 0.12) 80%, transparent)',
        borderRadius: '50%',
        borderBottom: '1px solid rgba(0, 212, 255, 0.22)',
      }} />

      {/* Floating/walking Robot */}
      <motion.div
        animate={{ x }}
        transition={transition}
        style={{
          position: 'absolute',
          bottom: '20px',
          width: '70px',
          height: '112px',
        }}
      >
        <motion.div
          animate={{ scaleX: facingLeft ? 1 : -1 }}
          transition={{ duration: 0.3 }}
          style={{ width: '100%', height: '100%' }}
        >
          <svg
            viewBox="0 0 100 160"
            width="70"
            height="112"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              opacity: 0.85,
              filter: 'drop-shadow(0 0 6px rgba(0,212,255,0.15))',
            }}
          >
            {/* Ground shadow - scales when body walks or idles */}
            <ellipse
              cx="50"
              cy="158"
              rx="22"
              ry="3"
              fill="var(--accent)"
              opacity="0.08"
              className={isWalking ? "robo-shadow-walk" : "robo-shadow-idle"}
            />

            {/* Antenna */}
            <line x1="50" y1="18" x2="50" y2="6" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <circle cx="50" cy="4" r="3" fill="#00d4ff" opacity="0.5">
              <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2.5s" repeatCount="indefinite" />
            </circle>

            {/* Robot body group */}
            <g className={isWalking ? "robo-body-walk" : "robo-body-idle"}>
              {/* Head */}
              <rect x="18" y="18" width="64" height="48" rx="12" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.4" />

              {/* Eyes */}
              <circle cx="37" cy="38" r="9" fill="#060f1e" />
              <circle cx="63" cy="38" r="9" fill="#060f1e" />
              
              {/* Eye Glows with blink */}
              <g className="robo-eyes">
                <circle cx="37" cy="38" r="5" fill="#00d4ff" opacity="0.6" />
                <circle cx="63" cy="38" r="5" fill="#00d4ff" opacity="0.6" />
                <circle cx="38.5" cy="36.5" r="1.5" fill="white" opacity="0.7" />
                <circle cx="64.5" cy="36.5" r="1.5" fill="white" opacity="0.7" />
              </g>

              {/* Mouth */}
              <rect x="32" y="55" width="36" height="5" rx="2.5" fill="#1e3a5f" opacity="0.8" />
              <rect x="35" y="57" width="8" height="1.5" rx="1" fill="#00d4ff" opacity="0.5" />
              <rect x="46" y="57" width="8" height="1.5" rx="1" fill="#00d4ff" opacity="0.5" />

              {/* Neck */}
              <rect x="40" y="66" width="20" height="8" rx="3" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />

              {/* Body */}
              <rect x="10" y="74" width="80" height="58" rx="13" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.35" />

              {/* Chest panel */}
              <rect x="24" y="84" width="52" height="36" rx="8" fill="#060f1e" stroke="#1e3a5f" strokeWidth="0.8" />

              {/* Power core */}
              <circle cx="50" cy="100" r="10" fill="#060f1e" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx="50" cy="100" r="4" fill="#00d4ff" opacity="0.3">
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2.5s" repeatCount="indefinite" />
              </circle>

              {/* Arms */}
              <g className={isWalking ? "robo-arm-left-walk" : ""}>
                <rect x="-2" y="77" width="10" height="36" rx="5" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />
              </g>
              <g className={isWalking ? "robo-arm-right-walk" : ""}>
                <rect x="92" y="77" width="10" height="36" rx="5" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />
              </g>
            </g>

            {/* Legs */}
            <g className={isWalking ? "robo-leg-left-walk" : ""}>
              <rect x="22" y="130" width="18" height="24" rx="6" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />
              <rect x="18" y="148" width="26" height="7" rx="3" fill="#0a1628" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.25" />
            </g>
            <g className={isWalking ? "robo-leg-right-walk" : ""}>
              <rect x="60" y="130" width="18" height="24" rx="6" fill="#0d1f3c" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />
              <rect x="56" y="148" width="26" height="7" rx="3" fill="#0a1628" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.25" />
            </g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ─── Animated entrance helper ─────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
});

const Hero = () => {
  return (
    <section
      id="hero"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        paddingTop: '100px',
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '55% 45%',
          gap: '3rem',
          alignItems: 'center',
        }}>
          {/* ── LEFT: Identity & CTAs ── */}
          <div>
            <motion.div {...fadeUp(0.1)}>
              <span className="section-eyebrow">Available for Internships 2025 / 2026</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              {...fadeUp(0.2)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '0.5rem',
              }}
            >
              {config.NAME.split(' ')[0]}{' '}
              <span className="text-gradient">{config.NAME.split(' ')[1]}</span>
            </motion.h1>

            {/* Professional identity */}
            <motion.p
              {...fadeUp(0.3)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: 'var(--accent)',
                textTransform: 'uppercase',
                marginBottom: '1.5rem',
              }}
            >
              Information Systems Undergraduate · UCSC
            </motion.p>

            {/* Role tags */}
            <motion.div {...fadeUp(0.35)} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {['Business Analysis', 'Data Analytics', 'Data Engineering'].map((tag, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: '0.78rem', fontWeight: 600, padding: '0.3rem 0.85rem',
                    border: '1px solid rgba(0,212,255,0.2)',
                    background: 'rgba(0,212,255,0.06)',
                    color: 'var(--text-2)',
                    borderRadius: '999px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Short intro */}
            <motion.p
              {...fadeUp(0.45)}
              style={{
                fontSize: '0.97rem',
                color: 'var(--text-2)',
                lineHeight: 1.75,
                maxWidth: '48ch',
                marginBottom: '2.25rem',
              }}
            >
              Third-year undergraduate at the University of Colombo School of Computing,
              building data-driven solutions at the intersection of business analysis, data engineering,
              and information systems.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.55)} style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a
                href={config.CV_URL || '#contact'}
                className="btn btn-outline"
                download
              >
                <Download size={15} />
                Download CV
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.65)} style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
              <a href={config.GITHUB_URL} target="_blank" rel="noopener noreferrer" className="icon-btn" title="GitHub">
                <Github size={17} />
              </a>
              <a href={config.LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="icon-btn" title="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${config.EMAIL}`} target="_blank" rel="noopener noreferrer" className="icon-btn" title="Email">
                <Mail size={17} />
              </a>
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${config.EMAIL}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.25rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                {config.EMAIL}
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT: Portrait + Robot ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {/* Profile photo container */}
            <div style={{ position: 'relative' }}>
              {/* Ambient glow behind photo */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 380, height: 480,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(0,212,255,0.15) 0%, transparent 60%)',
                pointerEvents: 'none',
              }} />

              {/* Freely added photo */}
              <div style={{
                width: 300,
                height: 440,
                position: 'relative',
                zIndex: 1,
                marginTop: '-30px', // shifts the whole image block up
              }}>
                <img
                  src="/Profilejpeg.jpeg"
                  alt={config.NAME}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%', // shifts the image up within the crop to reduce headroom
                    maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                    filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))'
                  }}
                  onError={e => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(config.NAME)}&size=480&background=0a1628&color=00d4ff&bold=true&font-size=0.35`;
                  }}
                />
              </div>

              {/* Subtle robot — bottom of photo, walking left/right */}
              <HeroRobot />
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          style={{
            position: 'absolute',
            bottom: 36,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '0.58rem',
            letterSpacing: '0.22em', color: 'var(--text-muted)',
          }}>SCROLL</span>
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={14} color="var(--accent)" />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hero > .container > div {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 768px) {
          #hero > .container > div > div:last-child {
            display: none !important;
          }
        }

        /* ─── Robot Walking & Idle Animation Keyframes ─── */
        @keyframes legSwingLeft {
          0%, 100% { transform: rotate(12deg); transform-origin: 31px 130px; }
          50% { transform: rotate(-12deg); transform-origin: 31px 130px; }
        }
        @keyframes legSwingRight {
          0%, 100% { transform: rotate(-12deg); transform-origin: 69px 130px; }
          50% { transform: rotate(12deg); transform-origin: 69px 130px; }
        }
        @keyframes armSwingLeft {
          0%, 100% { transform: rotate(-10deg); transform-origin: 3px 82px; }
          50% { transform: rotate(10deg); transform-origin: 3px 82px; }
        }
        @keyframes armSwingRight {
          0%, 100% { transform: rotate(10deg); transform-origin: 97px 82px; }
          50% { transform: rotate(-10deg); transform-origin: 97px 82px; }
        }
        @keyframes bodyBounceWalk {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes bodyFloatIdle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes shadowWalk {
          0%, 100% { transform: scale(1); opacity: 0.08; transform-origin: 50px 158px; }
          50% { transform: scale(0.9); opacity: 0.06; transform-origin: 50px 158px; }
        }
        @keyframes shadowIdle {
          0%, 100% { transform: scale(1); opacity: 0.08; transform-origin: 50px 158px; }
          50% { transform: scale(0.95); opacity: 0.07; transform-origin: 50px 158px; }
        }
        @keyframes eyeBlink {
          0%, 95%, 100% { transform: scaleY(1); transform-origin: 50px 38px; }
          97.5% { transform: scaleY(0.1); transform-origin: 50px 38px; }
        }

        .robo-leg-left-walk { animation: legSwingLeft 0.5s infinite ease-in-out; }
        .robo-leg-right-walk { animation: legSwingRight 0.5s infinite ease-in-out; }
        .robo-arm-left-walk { animation: armSwingLeft 0.5s infinite ease-in-out; }
        .robo-arm-right-walk { animation: armSwingRight 0.5s infinite ease-in-out; }
        .robo-body-walk { animation: bodyBounceWalk 0.25s infinite ease-in-out; }
        .robo-body-idle { animation: bodyFloatIdle 3s infinite ease-in-out; }
        .robo-shadow-walk { animation: shadowWalk 0.25s infinite ease-in-out; }
        .robo-shadow-idle { animation: shadowIdle 3s infinite ease-in-out; }
        .robo-eyes { animation: eyeBlink 4s infinite; }
      `}</style>
    </section>
  );
};

export default Hero;
