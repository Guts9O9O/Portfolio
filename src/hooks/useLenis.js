import { useEffect, useState } from 'react';

export function useLenis() {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const initLenis = async () => {
      const LenisLib = await import('@studio-freight/lenis');
      const lenisInstance = new LenisLib.default({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
      setLenis(lenisInstance);

      return () => {
        lenisInstance.destroy();
      };
    };

    initLenis();
  }, []);

  return lenis;
}
