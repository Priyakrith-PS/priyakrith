import { motion } from 'framer-motion';
import NeuralCanvas from '../components/NeuralCanvas';
import TypeWriter from '../components/TypeWriter';

const STATS = [['38', 'Repos'], ['5+', 'Domains'], ['2026', 'Grad Year'], ['Open', 'for Intern']];

// Stagger container
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } } };

// Split name into letters for animation
function SplitText({ text }) {
  return (
    <motion.span variants={container} initial="hidden" animate="show" style={{ display: 'inline-block' }}>
      {text.split('').map((ch, i) => (
        <motion.span key={i} variants={item} style={{ display: 'inline-block', whiteSpace: ch === ' ' ? 'pre' : undefined }}>
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero({ navigate }) {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <NeuralCanvas />

      {/* ambient blobs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)', animation: 'blobMove 14s ease-in-out infinite', filter: 'blur(40px)' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.06) 0%, transparent 70%)', animation: 'blobMove 18s ease-in-out 3s infinite', filter: 'blur(40px)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 20px', maxWidth: 820, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          style={{ marginBottom: 16 }}>
          <span style={{ fontSize: 11, letterSpacing: 4, color: '#7c3aed', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>AI & Data Science Engineer</span>
        </motion.div>

        <h1 style={{
          fontSize: 'clamp(44px,7vw,84px)', fontWeight: 800, margin: '0 0 10px', lineHeight: 1.05,
          color: '#f1f5f9', animation: 'glow 4s ease-in-out infinite',
          fontFamily: 'var(--font-sans)',
        }}>
          <SplitText text="Priyakrith P S" />
        </h1>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}
          style={{ fontSize: 'clamp(16px,2.5vw,22px)', color: '#7c3aed', fontFamily: 'var(--font-mono)', margin: '0 0 24px', minHeight: 32 }}>
          <TypeWriter text="Building minds, not just models." />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}
          style={{ fontSize: 16, color: '#64748b', lineHeight: 1.85, maxWidth: 560, margin: '0 auto 36px', fontFamily: 'var(--font-sans)' }}>
          B.Tech AI & Data Science @ IIIT Raichur. I go deep — from backprop on paper to RAG pipelines in production. 38 repos and counting.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.6 }}
          style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate('featured')}
            style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', border: 'none', color: 'white', padding: '13px 30px', borderRadius: 10, cursor: 'none', fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
            View Projects
          </motion.button>
          <motion.button whileHover={{ scale: 1.04, background: 'rgba(139,92,246,0.1)' }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate('contact')}
            style={{ background: 'transparent', border: '1px solid rgba(139,92,246,0.4)', color: '#a78bfa', padding: '13px 30px', borderRadius: 10, cursor: 'none', fontSize: 14, fontFamily: 'var(--font-sans)' }}>
            Open to Internships ↓
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 52, marginTop: 64, flexWrap: 'wrap' }}>
          {STATS.map(([v, l]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#a78bfa', lineHeight: 1, fontFamily: 'var(--font-sans)' }}>{v}</div>
              <div style={{ fontSize: 11, color: '#475569', marginTop: 5, letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'var(--font-sans)' }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.6 }}
        onClick={() => navigate('about')}
        style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', animation: 'float 2.5s ease-in-out infinite', cursor: 'none' }}>
        <div style={{ width: 24, height: 38, border: '1px solid rgba(139,92,246,0.3)', borderRadius: 12, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 6 }}>
          <div style={{ width: 3, height: 8, background: '#7c3aed', borderRadius: 2, animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </motion.div>
    </section>
  );
}
