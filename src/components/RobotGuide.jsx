import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/* =============================================
   ROBOT SVG — Built from scratch, fully transparent
   States: idle, walk, wave, look-left, look-right
============================================= */
const RobotSVG = ({ state = 'idle', scale = 1 }) => {
  const isWalking = state === 'walk';
  const isWaving = state === 'wave';
  const isLookLeft = state === 'look-left';
  const isLookRight = state === 'look-right';

  const eyeX = isLookLeft ? -3 : isLookRight ? 3 : 0;

  return (
    <svg
      viewBox="0 0 130 210"
      width={100 * scale}
      height={162 * scale}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', filter: 'drop-shadow(0 0 12px rgba(0,212,255,0.5))' }}
    >
      {/* ---- ANTENNA ---- */}
      <line x1="65" y1="22" x2="65" y2="6" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="65" cy="4" r="4" fill="#00d4ff">
        <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="r" values="4;5;4" dur="1.8s" repeatCount="indefinite" />
      </circle>
      {/* Antenna glow ring */}
      <circle cx="65" cy="4" r="7" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="7;10;7" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="1.8s" repeatCount="indefinite" />
      </circle>

      {/* ---- HEAD ---- */}
      <rect x="22" y="22" width="86" height="64" rx="16" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
      {/* Head highlight */}
      <rect x="22" y="22" width="86" height="20" rx="16" fill="rgba(0,212,255,0.06)" />

      {/* ---- EYES ---- */}
      {/* Eye sockets */}
      <circle cx="47" cy="48" r="14" fill="#060f1e" />
      <circle cx="83" cy="48" r="14" fill="#060f1e" />
      {/* Eye rings */}
      <circle cx="47" cy="48" r="12" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.5" />
      <circle cx="83" cy="48" r="12" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.5" />
      {/* Pupils (follow look direction) */}
      <g transform={`translate(${eyeX}, 0)`}>
        <circle cx="47" cy="48" r="7" fill="#00d4ff" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.5;0.9" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="83" cy="48" r="7" fill="#00d4ff" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.5;0.9" dur="3s" repeatCount="indefinite" />
        </circle>
        {/* Pupil inner */}
        <circle cx="47" cy="48" r="3.5" fill="#c0f9ff" />
        <circle cx="83" cy="48" r="3.5" fill="#c0f9ff" />
        {/* Specular */}
        <circle cx="49" cy="46" r="1.5" fill="white" opacity="0.8" />
        <circle cx="85" cy="46" r="1.5" fill="white" opacity="0.8" />
      </g>

      {/* ---- MOUTH LED ---- */}
      <rect x="42" y="70" width="46" height="8" rx="4" fill="#1e3a5f" />
      {isWaving ? (
        /* Smile when waving */
        <path d="M44 74 Q65 82 86 74" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : (
        /* Normal LED display */
        <>
          <rect x="46" y="73" width="8" height="2" rx="1" fill="#00d4ff" opacity="0.8" />
          <rect x="57" y="73" width="8" height="2" rx="1" fill="#00d4ff" opacity="0.6" />
          <rect x="68" y="73" width="8" height="2" rx="1" fill="#00d4ff" opacity="0.8" />
          <rect x="79" y="73" width="5" height="2" rx="1" fill="#00d4ff" opacity="0.4" />
        </>
      )}

      {/* ---- NECK ---- */}
      <rect x="52" y="86" width="26" height="12" rx="4" fill="#0a1628" stroke="#00d4ff" strokeWidth="1" opacity="0.7" />
      {/* Neck bolts */}
      <circle cx="57" cy="92" r="2" fill="#00d4ff" opacity="0.5" />
      <circle cx="73" cy="92" r="2" fill="#00d4ff" opacity="0.5" />

      {/* ---- BODY ---- */}
      <rect x="12" y="98" width="106" height="78" rx="18" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
      {/* Body panels */}
      <rect x="12" y="98" width="106" height="26" rx="18" fill="rgba(0,212,255,0.05)" />

      {/* Chest panel */}
      <rect x="30" y="112" width="70" height="46" rx="10" fill="#060f1e" stroke="#1e3a5f" strokeWidth="1" />

      {/* Power core */}
      <circle cx="65" cy="133" r="14" fill="#060f1e" stroke="#00d4ff" strokeWidth="1" opacity="0.6" />
      <circle cx="65" cy="133" r="10" fill="#00d4ff" opacity="0.08">
        <animate attributeName="opacity" values="0.08;0.2;0.08" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="65" cy="133" r="6" fill="#00d4ff" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="65" cy="133" r="3" fill="#00d4ff">
        <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
      </circle>

      {/* Side indicators */}
      <circle cx="38" cy="118" r="3" fill="#00ff88" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="92" cy="118" r="3" fill="#7b61ff" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.8s" repeatCount="indefinite" />
      </circle>

      {/* ---- LEFT ARM ---- */}
      <g
        transform-origin="12 110"
        style={{
          transformOrigin: '12px 110px',
          animation: isWalking
            ? 'robotArmLeft 0.6s ease-in-out infinite'
            : isWaving
              ? 'waveArm 0.8s ease-in-out infinite'
              : 'robotArmLeft 4s ease-in-out infinite',
        }}
      >
        <rect x="-6" y="100" width="18" height="54" rx="9" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <rect x="-4" y="102" width="6" height="20" rx="3" fill="rgba(0,212,255,0.1)" />
        {/* Hand */}
        <circle cx="3" cy="158" r="10" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <circle cx="3" cy="158" r="5" fill="rgba(0,212,255,0.15)" />
      </g>

      {/* ---- RIGHT ARM ---- */}
      <g
        style={{
          transformOrigin: '118px 110px',
          animation: isWalking
            ? 'robotArmRight 0.6s ease-in-out infinite'
            : 'robotArmRight 4s ease-in-out infinite',
        }}
      >
        <rect x="118" y="100" width="18" height="54" rx="9" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <rect x="120" y="102" width="6" height="20" rx="3" fill="rgba(0,212,255,0.1)" />
        {/* Hand */}
        <circle cx="127" cy="158" r="10" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <circle cx="127" cy="158" r="5" fill="rgba(0,212,255,0.15)" />
      </g>

      {/* ---- LEFT LEG ---- */}
      <g
        style={{
          transformOrigin: '42px 176px',
          animation: isWalking
            ? 'robotLegLeft 0.6s ease-in-out infinite'
            : 'none',
        }}
      >
        <rect x="28" y="176" width="28" height="38" rx="10" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <rect x="32" y="178" width="8" height="14" rx="4" fill="rgba(0,212,255,0.1)" />
        {/* Foot */}
        <rect x="22" y="207" width="40" height="12" rx="6" fill="#060f1e" stroke="#00d4ff" strokeWidth="1.2" />
        {/* Foot glow */}
        <rect x="22" y="215" width="40" height="3" rx="1.5" fill="#00d4ff" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.5s" repeatCount="indefinite" />
        </rect>
      </g>

      {/* ---- RIGHT LEG ---- */}
      <g
        style={{
          transformOrigin: '88px 176px',
          animation: isWalking
            ? 'robotLegRight 0.6s ease-in-out infinite'
            : 'none',
        }}
      >
        <rect x="74" y="176" width="28" height="38" rx="10" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" />
        <rect x="78" y="178" width="8" height="14" rx="4" fill="rgba(0,212,255,0.1)" />
        {/* Foot */}
        <rect x="68" y="207" width="40" height="12" rx="6" fill="#060f1e" stroke="#00d4ff" strokeWidth="1.2" />
        {/* Foot glow */}
        <rect x="68" y="215" width="40" height="3" rx="1.5" fill="#00d4ff" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.5s" repeatCount="indefinite" />
        </rect>
      </g>

      {/* ---- SHADOW (ground) ---- */}
      <ellipse cx="65" cy="222" rx="38" ry="5" fill="#00d4ff" opacity="0.06" />
    </svg>
  );
};


/* =============================================
   SECTION STOPS — where the robot is at each scroll position
   x: horizontal viewport percentage (0-100)
   y: vertical viewport percentage (0-100)  
   state: robot animation state
   scaleX: -1 flips robot to face left
============================================= */
const STOPS = [
  { progress: 0,    x: 72, y: 55, scaleX: -1, state: 'idle',       label: 'Hero' },
  { progress: 0.12, x: 78, y: 48, scaleX: -1, state: 'walk',       label: 'Going to About' },
  { progress: 0.2,  x: 8,  y: 50, scaleX: 1,  state: 'look-right', label: 'About' },
  { progress: 0.32, x: 14, y: 48, scaleX: 1,  state: 'walk',       label: 'Going to Skills' },
  { progress: 0.4,  x: 75, y: 50, scaleX: -1, state: 'look-left',  label: 'Skills' },
  { progress: 0.52, x: 68, y: 48, scaleX: -1, state: 'walk',       label: 'Going to BA' },
  { progress: 0.6,  x: 8,  y: 50, scaleX: 1,  state: 'idle',       label: 'BASkills' },
  { progress: 0.7,  x: 72, y: 50, scaleX: -1, state: 'walk',       label: 'Going to Projects' },
  { progress: 0.78, x: 78, y: 50, scaleX: -1, state: 'look-left',  label: 'Projects' },
  { progress: 0.87, x: 10, y: 52, scaleX: 1,  state: 'walk',       label: 'Going to Experience' },
  { progress: 0.92, x: 8,  y: 52, scaleX: 1,  state: 'idle',       label: 'Experience' },
  { progress: 1.0,  x: 46, y: 65, scaleX: 1,  state: 'wave',       label: 'Contact' },
];

/* Linear interpolation */
const lerp = (a, b, t) => a + (b - a) * t;

/* Find robot position/state at a given progress */
const getRobotState = (progress) => {
  if (progress <= STOPS[0].progress) return STOPS[0];
  if (progress >= STOPS[STOPS.length - 1].progress) return STOPS[STOPS.length - 1];

  for (let i = 0; i < STOPS.length - 1; i++) {
    const a = STOPS[i];
    const b = STOPS[i + 1];
    if (progress >= a.progress && progress <= b.progress) {
      const t = (progress - a.progress) / (b.progress - a.progress);
      // Ease in-out
      const te = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      return {
        x: lerp(a.x, b.x, te),
        y: lerp(a.y, b.y, te),
        scaleX: te < 0.5 ? a.scaleX : b.scaleX,
        state: te < 0.4 ? a.state : (te < 0.6 ? 'walk' : b.state),
      };
    }
  }
  return STOPS[0];
};


const RobotGuide = () => {
  const { scrollYProgress } = useScroll();
  const [robotState, setRobotState] = useState({ x: 72, y: 55, scaleX: -1, state: 'idle' });
  const [bobY, setBobY] = useState(0);

  useEffect(() => {
    let frame;
    let bobT = 0;

    const tick = () => {
      const progress = scrollYProgress.get();
      const state = getRobotState(progress);
      bobT += 0.04;
      setBobY(Math.sin(bobT) * 6);
      setRobotState(state);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [scrollYProgress]);

  return (
    <div
      className="robot-fixed"
      style={{
        left: `${robotState.x}vw`,
        top: `${robotState.y}vh`,
        transform: `translateY(${bobY}px) scaleX(${robotState.scaleX})`,
        transition: 'left 0.8s cubic-bezier(0.4,0,0.2,1), top 0.8s cubic-bezier(0.4,0,0.2,1)',
        filter: `drop-shadow(0 0 18px rgba(0,212,255,0.45))`,
      }}
    >
      <RobotSVG state={robotState.state} scale={1} />

      {/* Ground glow */}
      <div style={{
        position: 'absolute',
        bottom: -8,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 60,
        height: 10,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,212,255,0.25), transparent)',
      }} />
    </div>
  );
};

export { RobotSVG };
export default RobotGuide;
