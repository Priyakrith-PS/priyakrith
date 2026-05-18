import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  // dot — snappy
  const dotX = useSpring(mx, { stiffness: 900, damping: 35 });
  const dotY = useSpring(my, { stiffness: 900, damping: 35 });

  // ring — lags behind
  const ringX = useSpring(mx, { stiffness: 180, damping: 22 });
  const ringY = useSpring(my, { stiffness: 180, damping: 22 });

  useEffect(() => {
    const move = (e) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my]);

  return (
    <>
      {/* outer ring */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999,
          x: ringX, y: ringY,
          translateX: '-50%', translateY: '-50%',
          width: 36, height: 36, borderRadius: '50%',
          border: '1.5px solid rgba(139,92,246,0.55)',
        }}
      />
      {/* inner dot */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 10000,
          x: dotX, y: dotY,
          translateX: '-50%', translateY: '-50%',
          width: 7, height: 7, borderRadius: '50%',
          background: '#A78BFA',
        }}
      />
    </>
  );
}
