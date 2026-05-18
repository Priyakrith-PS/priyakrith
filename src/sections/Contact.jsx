import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section style={{ minHeight: 'calc(100vh - var(--nav-h))', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 40px 80px', maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative' }}>

      {/* bg number */}
      <div style={{ position: 'absolute', right: -20, top: '15%', fontSize: 220, fontWeight: 900, color: 'rgba(124,58,237,0.03)', fontFamily: 'var(--font-sans)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>05</div>

      {/* glow orb behind CTA */}
      <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(30px)' }} />

      <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label">Let's Connect</motion.span>

      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
        style={{ fontSize: 'clamp(28px,5vw,48px)', fontWeight: 800, margin: '0 0 16px', color: '#f1f5f9', fontFamily: 'var(--font-sans)' }}>
        Open to Internships
      </motion.h2>

      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
        style={{ color: '#64748b', fontSize: 16, lineHeight: 1.85, marginBottom: 40, fontFamily: 'var(--font-sans)' }}>
        Available from <span style={{ color: '#a78bfa', fontWeight: 600 }}>May / June 2026</span>. Looking for AI/ML or Data Science roles where I can work on real industry problems and grow alongside experienced teams.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
        style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 52 }}>
        <a href="mailto:priyakrithps@gmail.com" style={{ textDecoration: 'none' }}>
          <motion.div whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(124,58,237,0.35)' }} whileTap={{ scale: 0.97 }}
            style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: 'white', padding: '14px 32px', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'none', fontFamily: 'var(--font-sans)', boxShadow: '0 0 0 rgba(124,58,237,0)', transition: 'box-shadow 0.3s' }}>
            Send Email ↗
          </motion.div>
        </a>
        <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <motion.div whileHover={{ scale: 1.04, background: 'rgba(139,92,246,0.12)' }} whileTap={{ scale: 0.97 }}
            style={{ background: 'transparent', border: '1px solid rgba(139,92,246,0.4)', color: '#a78bfa', padding: '14px 32px', borderRadius: 12, fontSize: 14, cursor: 'none', fontFamily: 'var(--font-sans)', transition: 'background 0.2s' }}>
            GitHub Profile ↗
          </motion.div>
        </a>
      </motion.div>

      {/* divider + footer */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}
        style={{ borderTop: '1px solid rgba(139,92,246,0.08)', paddingTop: 28, width: '100%' }}>
        <div style={{ fontSize: 12, color: '#3b1f6b', fontFamily: 'var(--font-mono)' }}>
          <span style={{ color: '#3b1f6b' }}>// </span>
          Built with React & Framer Motion · Priyakrith P S © 2027
        </div>
      </motion.div>
    </section>
  );
}
