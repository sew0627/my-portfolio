import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FloatingRobot = () => {
  const { scrollYProgress } = useScroll();
  
  // Map the scroll progress (0 to 1) to horizontal screen positions (in vw)
  // This makes the robot go side-to-side multiple times as the user scrolls down the page
  const xMovement = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ['5vw', '80vw', '5vw', '80vw', '5vw', '80vw']
  );

  return (
    <motion.div
      style={{
        position: 'fixed',
        bottom: '5%',
        x: xMovement,
        zIndex: 50,
        pointerEvents: 'none', // ensures it doesn't block clicks
      }}
    >
      <motion.img
        src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Robot.png"
        alt="Floating Robot"
        style={{
          width: '120px',
          height: 'auto',
          filter: 'drop-shadow(0px 10px 20px rgba(255, 145, 164, 0.4))'
        }}
        // Continuous bobbing animation on the Y axis
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  );
};

export default FloatingRobot;
