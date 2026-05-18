import { TAG_COLORS } from '../data/portfolio-data';
import { motion } from 'framer-motion';

export default function RepoCard({ repo, index = 0 }) {
  const c = TAG_COLORS[repo.tag] || '#a78bfa';
  return (
    <motion.a
      href={repo.url} target="_blank" rel="noopener noreferrer"
      style={{ textDecoration: 'none' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.35 }}
      whileHover={{ y: -3 }}
    >
      <div
        style={{
          background: 'rgba(15,10,30,0.7)', border: `1px solid rgba(139,92,246,0.15)`,
          borderRadius: 12, padding: '15px 17px', backdropFilter: 'blur(8px)',
          display: 'flex', flexDirection: 'column', gap: 7, height: '100%',
          boxSizing: 'border-box', transition: 'border-color 0.22s, box-shadow 0.22s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = `${c}50`; e.currentTarget.style.boxShadow = `0 0 24px ${c}12`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
          <span style={{ fontSize: 11, color: '#64748b', fontFamily: 'var(--font-mono)' }}>{repo.lang}</span>
          <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 20, background: `${c}18`, color: c, border: `1px solid ${c}33`, whiteSpace: 'nowrap' }}>{repo.tag}</span>
        </div>
        <div style={{ fontSize: 13, color: '#c4b5fd', fontFamily: 'var(--font-mono)', lineHeight: 1.4, wordBreak: 'break-word' }}>{repo.name}</div>
        {repo.desc && <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5 }}>{repo.desc}</div>}
      </div>
    </motion.a>
  );
}
