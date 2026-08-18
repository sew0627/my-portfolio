import React, { useEffect, useRef } from 'react';

const Background = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w, h;
    let particles = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const count = Math.min(60, Math.floor(w * h / 20000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.5 + 0.3,
          speed: Math.random() * 0.4 + 0.1,
          opacity: Math.random() * 0.5 + 0.1,
          pulse: Math.random() * Math.PI * 2,
          color: Math.random() > 0.6 ? '#00d4ff' : (Math.random() > 0.5 ? '#7b61ff' : '#ffffff'),
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Ambient glow orbs
      const drawOrb = (cx, cy, radius, color, alpha) => {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        g.addColorStop(0, color.replace(')', `, ${alpha})`).replace('rgb', 'rgba'));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      };

      drawOrb(w * 0.15, h * 0.2, 350, 'rgb(0, 212, 255)', 0.06);
      drawOrb(w * 0.85, h * 0.5, 300, 'rgb(123, 97, 255)', 0.05);
      drawOrb(w * 0.5, h * 0.85, 280, 'rgb(0, 212, 255)', 0.04);

      // Grid lines
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.04)';
      ctx.lineWidth = 1;
      const gsize = 70;
      for (let x = 0; x < w; x += gsize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += gsize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Particles
      const t = Date.now() * 0.001;
      particles.forEach(p => {
        p.y -= p.speed;
        p.pulse += 0.03;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const op = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace('#', 'rgba(').replace(/^rgba\((..)(..)(..)/, (_, r, g, b) => {
          return `rgba(${parseInt(r,16)},${parseInt(g,16)},${parseInt(b,16)}`;
        });
        // simpler approach:
        ctx.globalAlpha = op;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });

      // Subtle scan line effect
      const scanY = (t * 80) % (h + 200) - 100;
      const scanGrad = ctx.createLinearGradient(0, scanY, 0, scanY + 3);
      scanGrad.addColorStop(0, 'rgba(0,212,255,0)');
      scanGrad.addColorStop(0.5, 'rgba(0,212,255,0.04)');
      scanGrad.addColorStop(1, 'rgba(0,212,255,0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY, w, 3);

      animId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => { resize(); createParticles(); });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100%', height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* Deep background gradient */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: -1,
        background: 'radial-gradient(ellipse at 20% 20%, #0a1628 0%, #020817 50%, #020817 100%)',
      }} />
    </>
  );
};

export default Background;
