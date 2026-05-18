import { useState, useEffect, useRef } from 'react';
import { SYSTEM_PROMPT, SUGGESTED } from '../data/portfolio-data';
import { motion, AnimatePresence } from 'framer-motion';

function AiTwinChat() {
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: "Hey! I'm Priyakrith's AI twin 👋 Ask me anything about his projects, skills, or background." }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [keySet, setKeySet] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput('');
    const next = [...msgs, { role: 'user', content: q }];
    setMsgs(next);
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 600, system: SYSTEM_PROMPT, messages: next.map(m => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMsgs(p => [...p, { role: 'assistant', content: data.content?.[0]?.text || 'Something went wrong — try again.' }]);
    } catch { setMsgs(p => [...p, { role: 'assistant', content: "Couldn't reach the API. Check your key." }]); }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  if (!keySet) return (
    <div style={{ padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <p style={{ margin: 0, fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
        Enter your Anthropic API key to chat with Priyakrith's AI twin. It stays in your browser only and is never stored or sent anywhere else.
      </p>
      <p style={{ margin: 0, fontSize: 12, color: '#475569' }}>
        Get one free at <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa' }}>console.anthropic.com</a>
      </p>
      <input type="password" placeholder="sk-ant-..." value={apiKey} onChange={e => setApiKey(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && apiKey.startsWith('sk-') && setKeySet(true)}
        style={{ background: 'rgba(15,10,30,0.8)', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd', borderRadius: 8, padding: '10px 14px', fontSize: 13, outline: 'none', fontFamily: 'var(--font-mono)' }} />
      <button onClick={() => apiKey.startsWith('sk-') && setKeySet(true)} disabled={!apiKey.startsWith('sk-')}
        style={{ background: apiKey.startsWith('sk-') ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'rgba(60,40,100,0.3)', border: 'none', color: apiKey.startsWith('sk-') ? 'white' : '#475569', padding: '11px', borderRadius: 8, cursor: apiKey.startsWith('sk-') ? 'none' : 'default', fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
        Start chatting →
      </button>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 6px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '83%', padding: '9px 13px', fontSize: 13, lineHeight: 1.6, borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: m.role === 'user' ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'rgba(20,12,40,0.95)', border: m.role === 'user' ? 'none' : '1px solid rgba(139,92,246,0.2)', color: m.role === 'user' ? 'white' : '#c4b5fd', fontFamily: 'var(--font-sans)' }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex' }}>
            <div style={{ padding: '10px 16px', borderRadius: '14px 14px 14px 4px', background: 'rgba(20,12,40,0.95)', border: '1px solid rgba(139,92,246,0.2)', display: 'flex', gap: 5 }}>
              {[0, 1, 2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#7c3aed', display: 'inline-block', animation: `dotBounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {msgs.length <= 2 && (
        <div style={{ padding: '0 10px 8px', display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => send(s)} style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(139,92,246,0.22)', color: '#a78bfa', borderRadius: 20, padding: '4px 10px', fontSize: 11, cursor: 'none', transition: 'background 0.15s', whiteSpace: 'nowrap', fontFamily: 'var(--font-sans)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(124,58,237,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(124,58,237,0.1)'}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div style={{ padding: '8px 10px', borderTop: '1px solid rgba(139,92,246,0.1)', display: 'flex', gap: 7 }}>
        <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask me anything..." style={{ flex: 1, background: 'rgba(15,10,30,0.7)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none', fontFamily: 'var(--font-sans)' }} />
        <button onClick={() => send()} disabled={!input.trim() || loading}
          style={{ background: input.trim() && !loading ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'rgba(60,40,100,0.3)', border: 'none', color: 'white', borderRadius: 8, padding: '0 14px', cursor: input.trim() && !loading ? 'none' : 'default', fontSize: 16, transition: 'background 0.2s' }}>↑</button>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShowTooltip(false), 7000); return () => clearTimeout(t); }, []);

  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000 }}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            style={{ position: 'absolute', bottom: 70, right: 0, width: 360, height: 520, background: 'rgba(6,3,18,0.97)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 18, display: 'flex', flexDirection: 'column', overflow: 'hidden', backdropFilter: 'blur(24px)', boxShadow: '0 0 60px rgba(139,92,246,0.15), 0 20px 60px rgba(0,0,0,0.7)' }}
          >
            <div style={{ padding: '13px 16px', borderBottom: '1px solid rgba(139,92,246,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(12,6,28,0.8)', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🤖</div>
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: 9, height: 9, borderRadius: '50%', background: '#22c55e', border: '2px solid #06031a' }} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#e2d9f3', fontFamily: 'var(--font-sans)' }}>Talk to my AI twin</div>
                  <div style={{ fontSize: 11, color: '#7c3aed', fontFamily: 'var(--font-mono)' }}>Powered by Claude · RAG</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} style={{ background: 'transparent', border: 'none', color: '#475569', cursor: 'none', fontSize: 20, lineHeight: 1, padding: '0 4px' }}>×</button>
            </div>
            <AiTwinChat />
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'relative' }}>
        {!open && (
          <>
            <div style={{ position: 'absolute', inset: -5, borderRadius: '50%', border: '1.5px solid rgba(139,92,246,0.5)', animation: 'pulseRing 2.2s ease-out infinite', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: '1px solid rgba(139,92,246,0.2)', animation: 'pulseRing 2.2s ease-out 0.4s infinite', pointerEvents: 'none' }} />
          </>
        )}
        <AnimatePresence>
          {showTooltip && !open && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ delay: 1.2, duration: 0.4 }}
              style={{ position: 'absolute', bottom: 'calc(100% + 12px)', right: 0, background: 'rgba(12,6,28,0.96)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 10, padding: '7px 13px', fontSize: 12, color: '#a78bfa', whiteSpace: 'nowrap', fontFamily: 'var(--font-sans)' }}
            >
              Ask me anything ✨
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => setOpen(o => !o)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          style={{ width: 54, height: 54, borderRadius: '50%', background: open ? 'rgba(20,10,45,0.9)' : 'linear-gradient(135deg,#7c3aed,#4f46e5)', border: open ? '1px solid rgba(139,92,246,0.4)' : 'none', color: 'white', cursor: 'none', fontSize: open ? 24 : 22, boxShadow: '0 0 28px rgba(139,92,246,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {open ? '×' : '🤖'}
        </motion.button>
      </div>
    </div>
  );
}
