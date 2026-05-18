import { useEffect, useRef } from 'react';

export default function NeuralCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const state = useRef({ nodes: [], edges: [] });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const build = () => {
      const W = canvas.width, H = canvas.height;
      const layers = [4, 7, 9, 7, 5, 3];
      const nodes = [];
      layers.forEach((count, li) => {
        const x = W * 0.1 + (li / (layers.length - 1)) * W * 0.8;
        for (let ni = 0; ni < count; ni++) {
          nodes.push({ x, y: H * 0.15 + (ni / (count - 1 || 1)) * H * 0.7, li, pulse: Math.random() * Math.PI * 2, spd: 0.02 + Math.random() * 0.02 });
        }
      });
      const edges = [];
      layers.forEach((_, li) => {
        if (li >= layers.length - 1) return;
        nodes.filter(n => n.li === li).forEach(a =>
          nodes.filter(n => n.li === li + 1).forEach(b => {
            if (Math.random() > 0.35) edges.push({ a, b, ph: Math.random() * Math.PI * 2, spd: 0.008 + Math.random() * 0.01 });
          })
        );
      });
      state.current = { nodes, edges };
    };

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; build(); };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      state.current.edges.forEach(e => {
        e.ph += e.spd;
        ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y);
        ctx.strokeStyle = `rgba(139,92,246,${0.03 + 0.05 * Math.abs(Math.sin(e.ph))})`; ctx.lineWidth = 0.5; ctx.stroke();
        const t = (Math.sin(e.ph) + 1) / 2, px = e.a.x + (e.b.x - e.a.x) * t, py = e.a.y + (e.b.y - e.a.y) * t;
        ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167,139,250,${0.15 + 0.35 * ((Math.sin(e.ph * 3) + 1) / 2)})`; ctx.fill();
      });
      state.current.nodes.forEach(n => {
        n.pulse += n.spd;
        const g = 0.4 + 0.6 * Math.abs(Math.sin(n.pulse));
        ctx.beginPath(); ctx.arc(n.x, n.y, 14, 0, Math.PI * 2); ctx.fillStyle = 'rgba(139,92,246,0.04)'; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2); ctx.fillStyle = `rgba(167,139,250,${0.2 + 0.4 * g})`; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2); ctx.fillStyle = `rgba(216,180,254,${0.6 + 0.4 * g})`; ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animRef.current); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6 }} />;
}
