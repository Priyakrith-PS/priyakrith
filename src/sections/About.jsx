import { motion } from 'framer-motion';

const INFO = [
  { icon: '🎓', label: 'Institution',   val: 'IIIT Raichur' },
  { icon: '📚', label: 'Degree',        val: 'B.Tech — AI & Data Science' },
  { icon: '📍', label: 'Location',      val: 'Kerala, India' },
  { icon: '💼', label: 'Available from',val: 'May / June 2027' },
  { icon: '🔗', label: 'GitHub',        val: 'Priyakrith-PS', link: 'https://github.com/Priyakrith-PS' },
];

const TRAITS = ['Curious', 'Self-driven', 'Deep learner', 'Builder'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
});

export default function About() {
  return (
    <section style={{ minHeight: 'calc(100vh - var(--nav-h))', display: 'flex', alignItems: 'center', padding: '60px 40px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

      {/* large background number */}
      <div style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', fontSize: 220, fontWeight: 900, color: 'rgba(124,58,237,0.03)', fontFamily: 'var(--font-sans)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>01</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'center', width: '100%' }}>
        {/* Left */}
        <div>
          <motion.span {...fadeUp(0.05)} className="section-label" style={{ display: 'block' }}>About me</motion.span>

          <motion.h2 {...fadeUp(0.15)}
            style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, margin: '0 0 22px', color: '#f1f5f9', lineHeight: 1.15, fontFamily: 'var(--font-sans)' }}>
            Curious by default.<br />Thorough by habit.
          </motion.h2>

          <motion.p {...fadeUp(0.25)} style={{ color: '#64748b', lineHeight: 1.9, fontSize: 15, marginBottom: 18, fontFamily: 'var(--font-sans)' }}>
            I'm Priyakrith, a final-year AI & Data Science student at IIIT Raichur. I don't just use models — I understand how they work internally, from writing backprop with NumPy to building multimodal RAG pipelines.
          </motion.p>
          <motion.p {...fadeUp(0.35)} style={{ color: '#64748b', lineHeight: 1.9, fontSize: 15, marginBottom: 28, fontFamily: 'var(--font-sans)' }}>
            I'm drawn to the intersection of theory and application — building complete end-to-end AI systems that combine solid ML foundations with real engineering. Currently exploring LLM systems, agentic workflows, and applied medical AI.
          </motion.p>

          <motion.div {...fadeUp(0.45)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {TRAITS.map((t, i) => (
              <motion.span key={t}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
                style={{ fontSize: 12, padding: '5px 14px', borderRadius: 20, background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(139,92,246,0.22)', color: '#a78bfa', fontFamily: 'var(--font-sans)' }}>
                {t}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Right — info cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {INFO.map((item, i) => (
            <motion.div key={item.label}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ x: 4 }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(15,10,30,0.5)', border: '1px solid rgba(139,92,246,0.1)', borderRadius: 12, padding: '14px 18px', backdropFilter: 'blur(8px)', transition: 'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.28)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.1)'}
            >
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 10, color: '#475569', marginBottom: 3, letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'var(--font-sans)' }}>{item.label}</div>
                {item.link
                  ? <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa', fontSize: 14, textDecoration: 'none', fontFamily: 'var(--font-sans)' }}>{item.val} ↗</a>
                  : <div style={{ color: '#c4b5fd', fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-sans)' }}>{item.val}</div>
                }
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
