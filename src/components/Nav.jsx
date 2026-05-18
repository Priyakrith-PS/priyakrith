import { useRef, useLayoutEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_SECTIONS } from '../data/portfolio-data';

export default function Nav({ active, navigate }) {
  const navRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  useLayoutEffect(() => {
    const el = navRefs.current[active];
    if (el) {
      const { offsetLeft, offsetWidth } = el;
      setPillStyle({ left: offsetLeft, width: offsetWidth, opacity: 1 });
    }
  }, [active]);

  // Only show "Home" hidden in nav — navigate back to hero via logo
  const visible = NAV_SECTIONS.filter(s => s.id !== 'hero');

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: 'var(--nav-h)',
      background: 'rgba(6,4,16,0.88)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(139,92,246,0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 36px',
    }}>
      {/* Logo */}
      <button
        onClick={() => navigate('hero')}
        style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: '#c4b5fd', fontWeight: 600, background: 'none', border: 'none', cursor: 'none', padding: 0 }}
      >
        <span style={{ color: '#7c3aed' }}>{'>'}</span> priyakrith.ps
      </button>

      {/* Nav links with animated pill */}
      <div style={{ position: 'relative', display: 'flex', gap: 2 }}>
        {/* sliding glass pill */}
        <motion.div
          animate={{ left: pillStyle.left, width: pillStyle.width, opacity: pillStyle.opacity }}
          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
          style={{
            position: 'absolute', top: '50%', translateY: '-50%',
            height: 32, borderRadius: 8,
            background: 'rgba(124,58,237,0.14)',
            border: '1px solid rgba(139,92,246,0.28)',
            pointerEvents: 'none',
          }}
        />
        {visible.map(s => (
          <button
            key={s.id}
            ref={el => navRefs.current[s.id] = el}
            onClick={() => navigate(s.id)}
            className={`nl${active === s.id ? ' active' : ''}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* GitHub */}
      <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
        <motion.div
          whileHover={{ background: 'rgba(139,92,246,0.12)' }}
          style={{ border: '1px solid rgba(139,92,246,0.3)', borderRadius: 8, padding: '6px 16px', color: '#a78bfa', fontSize: 13, cursor: 'none', transition: 'background 0.2s', fontFamily: 'var(--font-sans)' }}
        >
          GitHub ↗
        </motion.div>
      </a>
    </nav>
  );
}
