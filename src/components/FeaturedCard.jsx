import { TAG_COLORS } from '../data/portfolio-data';
import { motion } from 'framer-motion';

export default function FeaturedCard({ project, index = 0 }) {
  return (
    <motion.a
      href={project.url} target="_blank" rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block', height: '100%' }}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, scale: 1.015 }}
    >
      <div
        style={{
          background: 'rgba(15,10,30,0.82)', border: '1px solid rgba(139,92,246,0.22)',
          borderRadius: 18, padding: '26px 28px', backdropFilter: 'blur(12px)',
          position: 'relative', overflow: 'hidden', height: '100%', boxSizing: 'border-box',
          transition: 'border-color 0.28s, box-shadow 0.28s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(167,139,250,0.5)'; e.currentTarget.style.boxShadow = '0 0 50px rgba(139,92,246,0.12)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.22)'; e.currentTarget.style.boxShadow = 'none'; }}
      >
        {/* corner glow */}
        <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, background: 'radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: '#64748b', fontFamily: 'var(--font-mono)', background: 'rgba(100,116,139,0.1)', padding: '2px 8px', borderRadius: 4 }}>{project.lang}</span>
          <span style={{ fontSize: 11, color: '#818cf8' }}>→ github</span>
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 15, color: '#e2d9f3', fontFamily: 'var(--font-mono)', fontWeight: 600, lineHeight: 1.35 }}>{project.name}</h3>
        <p style={{ margin: '0 0 16px', fontSize: 13, color: '#94a3b8', lineHeight: 1.65 }}>{project.desc}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {project.tags.map(t => (
            <span key={t} style={{ fontSize: 10, padding: '3px 10px', borderRadius: 20, background: `${TAG_COLORS[t] || '#a78bfa'}15`, color: TAG_COLORS[t] || '#a78bfa', border: `1px solid ${TAG_COLORS[t] || '#a78bfa'}28` }}>{t}</span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
