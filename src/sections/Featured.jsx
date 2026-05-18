import { motion } from 'framer-motion';
import FeaturedCard from '../components/FeaturedCard';
import { FEATURED } from '../data/portfolio-data';

export default function Featured() {
  return (
    <section style={{ minHeight: 'calc(100vh - var(--nav-h))', padding: '60px 40px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

      {/* bg number */}
      <div style={{ position: 'absolute', right: -20, top: 40, fontSize: 220, fontWeight: 900, color: 'rgba(124,58,237,0.03)', fontFamily: 'var(--font-sans)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>02</div>

      <div style={{ marginBottom: 48, position: 'relative', zIndex: 1 }}>
        <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label">Highlighted Work</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, margin: 0, color: '#f1f5f9', fontFamily: 'var(--font-sans)' }}>
          Featured Projects
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }}
          style={{ color: '#475569', fontSize: 14, marginTop: 10, fontFamily: 'var(--font-sans)' }}>
          A selection of projects I'm most proud of
        </motion.p>
      </div>

      {/* Responsive grid — 3 col on wide, 2 on mid, 1 on narrow */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 18, position: 'relative', zIndex: 1 }}>
        {FEATURED.map((p, i) => <FeaturedCard key={p.name} project={p} index={i} />)}
      </div>
    </section>
  );
}
