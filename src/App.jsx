import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Nav           from './components/Nav';
import ParticleField from './components/ParticleField';
import CustomCursor  from './components/CustomCursor';
import ChatWidget    from './components/ChatWidget';

import Hero     from './sections/Hero';
import About    from './sections/About';
import Featured from './sections/Featured';
import Projects from './sections/Projects';
import Skills   from './sections/Skills';
import Contact  from './sections/Contact';

import { NAV_SECTIONS } from './data/portfolio-data';

// ── Panel transition variants ─────────────────────────────────────────────────
const panelVariants = {
  enter: (dir) => ({
    y: dir >= 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (dir) => ({
    y: dir >= 0 ? '-100%' : '100%',
    opacity: 0,
    transition: { duration: 0.45, ease: [0.55, 0.06, 0.68, 0.19] },
  }),
};

const SECTION_IDS = NAV_SECTIONS.map(s => s.id);

const SECTION_MAP = { Hero, About, Featured, Projects, Skills, Contact };
const SECTION_COMPONENTS = {
  hero:     Hero,
  about:    About,
  featured: Featured,
  projects: Projects,
  skills:   Skills,
  contact:  Contact,
};

export default function App() {
  const [active, setActive]   = useState('hero');
  const [direction, setDir]   = useState(1);

  const navigate = useCallback((id) => {
    if (id === active) return;
    const curr = SECTION_IDS.indexOf(active);
    const next = SECTION_IDS.indexOf(id);
    setDir(next > curr ? 1 : -1);
    setActive(id);
  }, [active]);

  const ActiveSection = SECTION_COMPONENTS[active];

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#06040E', overflow: 'hidden' }}>
      {/* Always-on background layers */}
      <ParticleField />
      <CustomCursor />

      {/* Fixed nav */}
      <Nav active={active} navigate={navigate} />

      {/* Panel stage */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={active}
          className="panel"
          custom={direction}
          variants={panelVariants}
          initial="enter"
          animate="center"
          exit="exit"
          style={{ zIndex: 1 }}
        >
          <ActiveSection navigate={navigate} />
        </motion.div>
      </AnimatePresence>

      {/* Floating chat widget — always on top */}
      <ChatWidget />
    </div>
  );
}
