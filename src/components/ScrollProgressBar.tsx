import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Apply physics-based spring smoothing for elegant tracking
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] pointer-events-none h-[3px] bg-transparent">
      {/* Background track track line */}
      <div className="absolute inset-0 bg-[#E6DFCE]/30 dark:bg-[#0F3F32]/40" />

      {/* Emerald and Champagne progress fill */}
      <motion.div
        className="h-full bg-gradient-to-r from-[#08241C] via-[#C29B38] to-[#10B981] dark:from-[#10B981] dark:via-[#E2BF65] dark:to-[#10B981] origin-left shadow-[0_0_12px_rgba(194,155,56,0.6)] dark:shadow-[0_0_12px_rgba(226,191,101,0.6)]"
        style={{ scaleX }}
      />
    </div>
  );
};
