import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../config';
import { Github, ExternalLink, X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

const ProjectCard = ({ project, idx, onOpenGallery }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setTilt({
      x: ((e.clientY - cy) / (rect.height / 2)) * 6,
      y: -((e.clientX - cx) / (rect.width / 2)) * 6,
    });
  };

  const PROJECT_COLORS = ['#00d4ff', '#7b61ff', '#00ff88', '#ff6b9d'];
  const accent = PROJECT_COLORS[idx % PROJECT_COLORS.length];

  return (
    <motion.div
      ref={cardRef}
      className="card project-card"
      style={{
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: idx * 0.12 }}
    >
      {/* ── Project image banner ── */}
      <div style={{
        width: '100%', height: 180,
        position: 'relative', overflow: 'hidden',
        background: `linear-gradient(135deg, ${accent}1a 0%, #0a1628 100%)`,
        flexShrink: 0,
      }}>
        {project.image && (
          <img
            src={project.image}
            alt={project.name}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: 0.85,
              transition: 'opacity 0.3s, transform 0.4s',
            }}
            className="project-img"
            onError={e => { e.target.style.display = 'none'; }}
          />
        )}
        {/* Gradient overlay on image */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, transparent 40%, rgba(10,22,40,0.9) 100%)`,
        }} />
        {/* Project number over image */}
        <div style={{
          position: 'absolute', top: '0.85rem', right: '0.85rem',
          fontFamily: 'var(--font-display)', fontSize: '0.65rem',
          color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em',
          background: 'rgba(0,0,0,0.35)', borderRadius: 6,
          padding: '0.2rem 0.5rem',
        }}>
          {String(idx + 1).padStart(2, '0')}
        </div>
        {/* Accent bar at very top */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${accent}, ${accent}66, transparent)`,
        }} />
      </div>

      {/* ── Card body ── */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.9rem', flexGrow: 1 }}>
        {/* Category badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }} />
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '0.65rem',
            fontWeight: 600, letterSpacing: '0.12em',
            color: accent, textTransform: 'uppercase',
          }}>
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem', fontWeight: 700, lineHeight: 1.3,
          color: 'var(--text)', marginTop: '-0.1rem',
        }}>
          {project.name}
        </h3>

        {/* Key points */}
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', margin: 0, paddingLeft: '1.1rem', flexGrow: 1 }}>
          {project.points.slice(0, 2).map((pt, i) => (
            <li key={i} style={{ fontSize: '0.82rem', color: 'var(--text-2)', lineHeight: 1.55, listStyleType: 'disc' }}>
              {pt}
            </li>
          ))}
        </ul>

        {/* Tech pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.technologies.split(',').map((tech, i) => (
            <span
              key={i}
              style={{
                fontSize: '0.7rem', fontWeight: 600, padding: '0.25rem 0.65rem',
                border: `1px solid ${accent}33`,
                background: `${accent}0a`,
                color: accent,
                borderRadius: '999px',
              }}
            >
              {tech.trim()}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.25rem' }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', borderRadius: 10, flex: 1, justifyContent: 'center' }}
            >
              <Github size={14} /> GitHub
            </a>
          )}
          {project.demo && Array.isArray(project.demo) ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                onOpenGallery(project.demo);
              }}
              className="btn"
              style={{
                padding: '0.5rem 1rem', fontSize: '0.8rem', borderRadius: 10, flex: 1, justifyContent: 'center',
                background: `${accent}1a`, color: accent, border: `1px solid ${accent}44`, cursor: 'pointer'
              }}
            >
              <ImageIcon size={14} /> View Gallery
            </button>
          ) : project.demo ? (
            <a
              href={project.demo === 'demo' ? '#' : project.demo}
              target={project.demo === 'demo' ? undefined : "_blank"}
              rel={project.demo === 'demo' ? undefined : "noopener noreferrer"}
              className="btn"
              style={{
                padding: '0.5rem 1rem', fontSize: '0.8rem', borderRadius: 10, flex: 1, justifyContent: 'center',
                background: `${accent}1a`, color: accent, border: `1px solid ${accent}44`,
              }}
            >
              <ExternalLink size={14} /> Demo
            </a>
          ) : null}
        </div>
      </div>

      {/* Hover glow corner */}
      <div style={{
        position: 'absolute', bottom: -20, right: -20,
        width: 120, height: 120, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}18, transparent)`,
        pointerEvents: 'none',
        opacity: 0,
        transition: 'opacity 0.3s',
      }}
        className="card-glow-corner"
      />
    </motion.div>
  );
};

const Projects = () => {
  const [gallery, setGallery] = useState({ isOpen: false, images: [], currentIndex: 0 });

  const openGallery = (images) => {
    setGallery({ isOpen: true, images, currentIndex: 0 });
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setGallery({ isOpen: false, images: [], currentIndex: 0 });
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    setGallery(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }));
  };

  const prevImage = () => {
    setGallery(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }));
  };

  return (
    <section id="projects" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Portfolio</span>
          <h2 className="section-title">
            Things I've <span className="text-gradient">Built</span>
          </h2>
          <p className="section-sub">
            A selection of projects spanning web development, data engineering, and AI—
            each built to solve a real problem.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {config.PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id || idx} project={project} idx={idx} onOpenGallery={openGallery} />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {gallery.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            onClick={closeGallery}
          >
            <button
              onClick={(e) => { e.stopPropagation(); closeGallery(); }}
              style={{
                position: 'absolute', top: 20, right: 20,
                background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
                width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer', zIndex: 10
              }}
            >
              <X size={24} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              style={{
                position: 'absolute', left: 20,
                background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
                width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer', zIndex: 10
              }}
            >
              <ChevronLeft size={30} />
            </button>

            <motion.img
              key={gallery.currentIndex}
              src={gallery.images[gallery.currentIndex]}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              style={{
                maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain',
                borderRadius: 8, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
              }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              style={{
                position: 'absolute', right: 20,
                background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
                width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer', zIndex: 10
              }}
            >
              <ChevronRight size={30} />
            </button>

            {/* Pagination dots */}
            <div style={{
              position: 'absolute', bottom: 30, display: 'flex', gap: 8
            }}>
              {gallery.images.map((_, i) => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: i === gallery.currentIndex ? '#00d4ff' : 'rgba(255,255,255,0.3)',
                  transition: 'background 0.3s'
                }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .card:hover .card-glow-corner { opacity: 1 !important; }
        .card:hover .project-img { opacity: 1 !important; transform: scale(1.04); }
      `}</style>
    </section>
  );
};

export default Projects;
