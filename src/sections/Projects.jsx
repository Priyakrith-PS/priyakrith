import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RepoCard from '../components/RepoCard';
import { REPOS, ALL_TAGS } from '../data/portfolio-data';

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = REPOS.filter(r =>
    (activeTag === 'All' || r.tag === activeTag) &&
    (r.name.toLowerCase().includes(search.toLowerCase()) || r.tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section style={{ minHeight: 'calc(100vh - var(--nav-h))', padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

      {/* bg number */}
      <div style={{ position: 'absolute', right: -20, top: 40, fontSize: 220, fontWeight: 900, color: 'rgba(124,58,237,0.03)', fontFamily: 'var(--font-sans)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>03</div>

      <div style={{ marginBottom: 32, position: 'relative', zIndex: 1 }}>
        <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label">
          All {REPOS.length} public repos
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, margin: '0 0 22px', color: '#f1f5f9', fontFamily: 'var(--font-sans)' }}>
          Full Project Archive
        </motion.h2>

        {/* Search */}
        <motion.input initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          type="text" placeholder="Search repos..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ background: 'rgba(15,10,30,0.6)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd', borderRadius: 8, padding: '8px 14px', fontSize: 13, outline: 'none', width: 240, marginBottom: 14, display: 'block', fontFamily: 'var(--font-sans)', transition: 'border-color 0.2s' }}
          onFocus={e => e.target.style.borderColor = 'rgba(167,139,250,0.4)'}
          onBlur={e => e.target.style.borderColor = 'rgba(139,92,246,0.2)'}
        />

        {/* Tags */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
          style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {ALL_TAGS.map(t => (
            <button key={t} className={`tb${activeTag === t ? ' on' : ''}`} onClick={() => setActiveTag(t)}>{t}</button>
          ))}
        </motion.div>
      </div>

      <div style={{ marginBottom: 12, fontSize: 13, color: '#334155', fontFamily: 'var(--font-sans)' }}>
        Showing <span style={{ color: '#7c3aed' }}>{filtered.length}</span> of {REPOS.length} repos
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTag + search}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: 11, position: 'relative', zIndex: 1 }}>
          {filtered.map((r, i) => <RepoCard key={r.name} repo={r} index={i} />)}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
