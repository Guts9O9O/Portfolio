import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';

const MagneticButton = ({ children, className, onClick, href, strength = 50 }) => {
  const ref = motion.useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * (strength / 100), y: middleY * (strength / 100) });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={cn('inline-block', className)}
        animate={{ x, y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      className={cn('inline-block', className)}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;
