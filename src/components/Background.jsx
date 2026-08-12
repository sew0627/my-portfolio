import React from 'react';

const Background = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      overflow: 'hidden',
      pointerEvents: 'none',
      background: 'var(--bg)'
    }}>
      <div className="animate-blob" style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '50vw',
        height: '50vw',
        background: 'var(--accent)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        opacity: 0.15
      }}></div>
      <div className="animate-blob-reverse" style={{
        position: 'absolute',
        bottom: '-20%',
        right: '-10%',
        width: '60vw',
        height: '60vw',
        background: '#3b82f6',
        borderRadius: '50%',
        filter: 'blur(120px)',
        opacity: 0.15
      }}></div>
      <div className="animate-blob" style={{
        position: 'absolute',
        top: '40%',
        left: '60%',
        width: '40vw',
        height: '40vw',
        background: '#ec4899',
        borderRadius: '50%',
        filter: 'blur(100px)',
        opacity: 0.15,
        animationDelay: '2s'
      }}></div>
    </div>
  );
};

export default Background;
