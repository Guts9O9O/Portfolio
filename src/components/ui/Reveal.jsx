import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../lib/utils';

const Reveal = ({ 
  children, 
  className, 
  delay = 0, 
  duration = 0.8,
  direction = 'up',
  width = '100%'
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)} style={{ width }}>
      <motion.div
        initial={{ 
          y: directions[direction].y, 
          x: directions[direction].x,
          opacity: 0 
        }}
        animate={isInView ? { y: 0, x: 0, opacity: 1 } : {}}
        transition={{ 
          duration, 
          delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;
