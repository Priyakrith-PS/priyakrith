import { motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio-data';

export default function Skills() {
  return (
    <section style={{ minHeight: 'calc(100vh - var(--nav-h))', padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

      {/* bg number */}
      <div style={{ position: 'absolute', right: -20, top: 40, fontSize: 220, fontWeight: 900, color: 'rgba(124,58,237,0.03)', fontFamily: 'var(--font-sans)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>04</div>

      <div style={{ marginBottom: 48, position: 'relative', zIndex: 1 }}>
        <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label">Technical Stack</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, margin: 0, color: '#f1f5f9', fontFamily: 'var(--font-sans)' }}>
          Skills & Tools
        </motion.h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20, position: 'relative', zIndex: 1 }}>
        {SKILLS.map((s, gi) => (
          <motion.div key={s.group}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.1, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ background: 'rgba(15,10,30,0.5)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: 16, padding: '22px 24px', backdropFilter: 'blur(8px)', transition: 'border-color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.28)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.12)'}
          >
            {/* Category header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 15 }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <span style={{ fontSize: 11, color: '#7c3aed', fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase' }}>{s.group}</span>
            </div>

            {/* Skill chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {s.items.map((item, ii) => (
                <motion.span key={item}
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: gi * 0.1 + ii * 0.05 + 0.2, duration: 0.3 }}
                  className="sp"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
