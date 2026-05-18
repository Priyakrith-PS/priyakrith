import { useState, useEffect, useRef } from "react";

const REPOS = [
  { name: "activation-comparison-3layer-nn-mnist", url: "https://github.com/Priyakrith-PS/activation-comparison-3layer-nn-mnist", tag: "Deep Learning", lang: "Jupyter" },
  { name: "autoencoder-vae-dcgan-diffusion-mnist", url: "https://github.com/Priyakrith-PS/autoencoder-vae-dcgan-diffusion-mnist", tag: "Generative AI", lang: "Jupyter" },
  { name: "seq2seq-attention-date-normalization", url: "https://github.com/Priyakrith-PS/seq2seq-attention-date-normalization", tag: "NLP", lang: "Jupyter" },
  { name: "scaled-dot-product-attention-from-scratch", url: "https://github.com/Priyakrith-PS/scaled-dot-product-attention-from-scratch", tag: "Transformers", lang: "Jupyter" },
  { name: "seq2seq-encoder-decoder-en-fr-attention-bleu", url: "https://github.com/Priyakrith-PS/seq2seq-encoder-decoder-en-fr-attention-bleu", tag: "NLP", lang: "Jupyter" },
  { name: "bilstm-ner-glove-embeddings", url: "https://github.com/Priyakrith-PS/bilstm-ner-glove-embeddings", tag: "NLP", lang: "Jupyter" },
  { name: "char-rnn-text-generation-temperature-sampling", url: "https://github.com/Priyakrith-PS/char-rnn-text-generation-temperature-sampling", tag: "RNN", lang: "Jupyter" },
  { name: "rnn-dropout-batchsize-hidden-state-viz", url: "https://github.com/Priyakrith-PS/rnn-dropout-batchsize-hidden-state-viz", tag: "RNN", lang: "Jupyter" },
  { name: "vanilla-rnn-from-scratch-numpy-bptt", url: "https://github.com/Priyakrith-PS/vanilla-rnn-from-scratch-numpy-bptt", tag: "RNN", lang: "Jupyter" },
  { name: "cifar10-cnn-lr-scheduler", url: "https://github.com/Priyakrith-PS/cifar10-cnn-lr-scheduler", tag: "CNN", lang: "Jupyter" },
  { name: "resnet18-activation-map-visualization", url: "https://github.com/Priyakrith-PS/resnet18-activation-map-visualization", tag: "CNN", lang: "Jupyter" },
  { name: "cnn-regularization-cats-vs-dogs", url: "https://github.com/Priyakrith-PS/cnn-regularization-cats-vs-dogs", tag: "CNN", lang: "Jupyter" },
  { name: "fcn-vs-cnn-fashionmnist-adam-vs-adamw", url: "https://github.com/Priyakrith-PS/fcn-vs-cnn-fashionmnist-adam-vs-adamw", tag: "CNN", lang: "Jupyter" },
  { name: "gradient-descent-1000-dimensions", url: "https://github.com/Priyakrith-PS/gradient-descent-1000-dimensions", tag: "Optimization", lang: "Jupyter" },
  { name: "optimizer-comparison-gd-sgd-momentum-adam", url: "https://github.com/Priyakrith-PS/optimizer-comparison-gd-sgd-momentum-adam", tag: "Optimization", lang: "Jupyter" },
  { name: "xor-problem-neural-network", url: "https://github.com/Priyakrith-PS/xor-problem-neural-network", tag: "Neural Networks", lang: "Jupyter" },
  { name: "two-layer-neural-network-backprop", url: "https://github.com/Priyakrith-PS/two-layer-neural-network-backprop", tag: "Neural Networks", lang: "Jupyter" },
  { name: "gradient-descent-on-polynomial", url: "https://github.com/Priyakrith-PS/gradient-descent-on-polynomial", tag: "Optimization", lang: "Jupyter" },
  { name: "learning-rate-effect-on-mnist", url: "https://github.com/Priyakrith-PS/learning-rate-effect-on-mnist", tag: "Neural Networks", lang: "Jupyter" },
  { name: "weight-initialization-xavier-vs-he", url: "https://github.com/Priyakrith-PS/weight-initialization-xavier-vs-he", tag: "Deep Learning", lang: "Jupyter" },
  { name: "logistic-regression-sigmoid-vs-tanh", url: "https://github.com/Priyakrith-PS/logistic-regression-sigmoid-vs-tanh", tag: "ML Fundamentals", lang: "Jupyter" },
  { name: "activation-functions-from-scratch", url: "https://github.com/Priyakrith-PS/activation-functions-from-scratch", tag: "ML Fundamentals", lang: "Jupyter" },
  { name: "ai-support-platform", url: "https://github.com/Priyakrith-PS/ai-support-platform", tag: "LLM Apps", lang: "Jupyter" },
  { name: "EMBRYO_LSTM", url: "https://github.com/Priyakrith-PS/EMBRYO_LSTM", tag: "Medical AI", lang: "Jupyter" },
  { name: "autostream-agent", url: "https://github.com/Priyakrith-PS/autostream-agent", tag: "Agentic AI", lang: "Python" },
  { name: "DLMI_embryo_assignment", url: "https://github.com/Priyakrith-PS/DLMI_embryo_assignment", tag: "Medical AI", lang: "Jupyter" },
  { name: "DLMI_depthwise_separable_convolution", url: "https://github.com/Priyakrith-PS/DLMI_depthwise_separable_convolution", tag: "CNN", lang: "Jupyter" },
  { name: "DLMI_BUSI", url: "https://github.com/Priyakrith-PS/DLMI_BUSI", tag: "Medical AI", lang: "Jupyter" },
  { name: "empathy-engine", url: "https://github.com/Priyakrith-PS/empathy-engine", tag: "NLP", lang: "Python", desc: "Emotion-aware speech synthesis using transformer-based emotion detection and neural TTS modulation." },
  { name: "internship-email-automation", url: "https://github.com/Priyakrith-PS/internship-email-automation", tag: "Automation", lang: "Python" },
  { name: "DLMI-Brain-Tumor-Segmentation", url: "https://github.com/Priyakrith-PS/DLMI-Brain-Tumor-Segmentation", tag: "Medical AI", lang: "Jupyter" },
  { name: "ai-invoice-parser", url: "https://github.com/Priyakrith-PS/ai-invoice-parser", tag: "LLM Apps", lang: "TypeScript" },
  { name: "multimodal-rag-imf-qatar", url: "https://github.com/Priyakrith-PS/multimodal-rag-imf-qatar", tag: "RAG", lang: "Python" },
  { name: "offline-rag-assistant", url: "https://github.com/Priyakrith-PS/offline-rag-assistant", tag: "RAG", lang: "JavaScript" },
  { name: "holiday-finder-event-planner", url: "https://github.com/Priyakrith-PS/holiday-finder-event-planner", tag: "Web App", lang: "JavaScript" },
  { name: "portfolio-ai-twin", url: "https://github.com/Priyakrith-PS/portfolio-ai-twin", tag: "LLM Apps", lang: "Python", desc: "RAG-powered AI twin — ask anything about my projects, skills and experience. LangChain + ChromaDB + Claude." },
];

const FEATURED = [
  { name: "empathy-engine", url: "https://github.com/Priyakrith-PS/empathy-engine", desc: "Emotion-aware speech synthesis using transformer-based emotion detection and neural TTS modulation. Adjusts pitch, speed, and energy based on detected emotion.", tags: ["NLP", "TTS", "Transformers", "Flask"], lang: "Python" },
  { name: "multimodal-rag-imf-qatar", url: "https://github.com/Priyakrith-PS/multimodal-rag-imf-qatar", desc: "Multimodal RAG pipeline over IMF & Qatar financial documents. Handles PDFs, tables, charts with hybrid retrieval and LLM synthesis.", tags: ["RAG", "LLM", "Multimodal"], lang: "Python" },
  { name: "portfolio-ai-twin", url: "https://github.com/Priyakrith-PS/portfolio-ai-twin", desc: "RAG chatbot trained on my projects, resume, and experience. Recruiters can ask anything and get grounded, accurate answers. Built with LangChain + ChromaDB + Claude.", tags: ["RAG", "LangChain", "ChromaDB", "Claude"], lang: "Python" },
  { name: "autostream-agent", url: "https://github.com/Priyakrith-PS/autostream-agent", desc: "Autonomous agentic AI system with streaming capabilities. Built with tool-use, memory, and multi-step reasoning pipelines.", tags: ["Agentic AI", "LLM", "Streaming"], lang: "Python" },
  { name: "autoencoder-vae-dcgan-diffusion-mnist", url: "https://github.com/Priyakrith-PS/autoencoder-vae-dcgan-diffusion-mnist", desc: "Complete generative model progression: Autoencoder → VAE → DCGAN → Diffusion, trained on MNIST with latent space visualizations.", tags: ["Generative AI", "VAE", "GAN", "Diffusion"], lang: "Jupyter" },
  { name: "DLMI-Brain-Tumor-Segmentation", url: "https://github.com/Priyakrith-PS/DLMI-Brain-Tumor-Segmentation", desc: "U-Net brain tumor segmentation from MRI scans with full medical imaging preprocessing pipeline.", tags: ["Medical AI", "Segmentation", "CNN"], lang: "Jupyter" },
];

const ALL_TAGS = ["All", ...Array.from(new Set(REPOS.map(r => r.tag))).sort()];

const SKILLS = [
  { group: "Deep Learning", items: ["PyTorch", "TensorFlow", "Keras", "CNNs", "RNNs", "Transformers", "Diffusion Models", "VAE / GANs"] },
  { group: "LLM & RAG", items: ["LangChain", "LlamaIndex", "ChromaDB", "RAG Pipelines", "Fine-tuning", "Prompt Engineering", "Agentic AI"] },
  { group: "ML Fundamentals", items: ["Backprop from scratch", "Optimization", "Regularization", "Weight Init", "Activation Functions"] },
  { group: "Languages & Tools", items: ["Python", "JavaScript", "TypeScript", "React", "Flask", "NumPy", "Pandas", "Scikit-learn"] },
  { group: "Domains", items: ["Medical Imaging", "NLP", "Computer Vision", "Speech/TTS", "Finance AI"] },
];

const TAG_COLORS = {
  "Deep Learning":"#a78bfa","Generative AI":"#f472b6","NLP":"#34d399","Transformers":"#60a5fa",
  "RNN":"#fb923c","CNN":"#a3e635","Optimization":"#fbbf24","Neural Networks":"#c084fc",
  "ML Fundamentals":"#67e8f9","LLM Apps":"#f87171","Medical AI":"#4ade80","Agentic AI":"#818cf8",
  "RAG":"#e879f9","Automation":"#94a3b8","Web App":"#38bdf8",
};

const SYSTEM_PROMPT = `You are the AI twin of Priyakrith P S — speak in first person as Priyakrith. Be concise, warm, and technically accurate. Never fabricate projects or facts not listed below.

IDENTITY
- Name: Priyakrith P S
- Degree: B.Tech in AI & Data Science, IIIT Raichur, Kerala, India
- Available for internships: May / June 2026
- GitHub: https://github.com/Priyakrith-PS
- Personality: Curious, self-driven, goes deep, learns by building

SKILLS
- Deep Learning: PyTorch, TensorFlow, CNNs, RNNs, Transformers, Diffusion Models, VAE, GANs
- LLM & RAG: LangChain, LlamaIndex, ChromaDB, RAG pipelines, fine-tuning, prompt engineering, agentic AI
- ML Fundamentals: backprop from scratch (NumPy), optimization, regularization, weight initialization
- Languages: Python, JavaScript, TypeScript, React, Flask

FEATURED PROJECTS
1. empathy-engine — Emotion-aware TTS. Transformer emotion detection → neural TTS modulation (pitch, speed, energy). Stack: Python, Flask.
2. multimodal-rag-imf-qatar — Multimodal RAG over financial PDFs/tables/charts. LangChain, hybrid retrieval.
3. portfolio-ai-twin — This chatbot! RAG on my own resume + projects. LangChain + ChromaDB + Claude.
4. autostream-agent — Agentic AI with streaming, tool-use, memory, multi-step reasoning.
5. DLMI-Brain-Tumor-Segmentation — U-Net MRI brain tumor segmentation.
6. offline-rag-assistant — Fully offline RAG, local LLMs, no cloud APIs.
7. autoencoder-vae-dcgan-diffusion-mnist — Full generative progression with latent space viz.
8. EMBRYO_LSTM / DLMI_BUSI / DLMI_embryo_assignment — Medical AI projects on embryo and ultrasound imaging.
9. ai-invoice-parser — AI invoice parsing, TypeScript.
10. ai-support-platform — LLM-powered support platform.

DEEP LEARNING EXPERIMENTS (all Jupyter/Python)
activation-comparison-3layer-nn-mnist, scaled-dot-product-attention-from-scratch, seq2seq-attention-date-normalization, seq2seq-encoder-decoder-en-fr-attention-bleu, bilstm-ner-glove-embeddings, char-rnn-text-generation-temperature-sampling, rnn-dropout-batchsize-hidden-state-viz, vanilla-rnn-from-scratch-numpy-bptt, cifar10-cnn-lr-scheduler, resnet18-activation-map-visualization, cnn-regularization-cats-vs-dogs, fcn-vs-cnn-fashionmnist-adam-vs-adamw, gradient-descent-1000-dimensions, optimizer-comparison-gd-sgd-momentum-adam, xor-problem-neural-network, two-layer-neural-network-backprop, gradient-descent-on-polynomial, learning-rate-effect-on-mnist, weight-initialization-xavier-vs-he, logistic-regression-sigmoid-vs-tanh, activation-functions-from-scratch, DLMI_depthwise_separable_convolution

OTHER PROJECTS
internship-email-automation (Python), holiday-finder-event-planner (JS), offline-rag-assistant (JS)

RESPONSE RULES
- Answer as Priyakrith, first person, 2–4 sentences unless more detail is needed
- For project questions: name + what it does + key tech
- Internship availability: always say May/June 2026
- If you don't know something, say so honestly`;

const SUGGESTED = [
  "What are your strongest projects?",
  "Are you available for internships?",
  "Tell me about your RAG work",
  "What have you built from scratch?",
  "What's your medical AI experience?",
];

function NeuralCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const state = useRef({ nodes: [], edges: [] });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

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
        ctx.beginPath(); ctx.arc(n.x, n.y, 14, 0, Math.PI * 2); ctx.fillStyle = "rgba(139,92,246,0.04)"; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2); ctx.fillStyle = `rgba(167,139,250,${0.2 + 0.4 * g})`; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2); ctx.fillStyle = `rgba(216,180,254,${0.6 + 0.4 * g})`; ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(animRef.current); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.6 }} />;
}

function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const p = Array.from({ length: 55 }, () => ({ x: Math.random() * 1400, y: Math.random() * 900, vx: (Math.random() - 0.5) * 0.3, vy: -0.1 - Math.random() * 0.2, r: 0.5 + Math.random(), a: 0.1 + Math.random() * 0.3, l: Math.random() }));
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      p.forEach(pt => {
        pt.x += pt.vx; pt.y += pt.vy; pt.l += 0.002;
        if (pt.y < 0) { pt.y = canvas.height; pt.x = Math.random() * canvas.width; }
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167,139,250,${pt.a * Math.abs(Math.sin(pt.l))})`; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} />;
}

function TypeWriter({ text, speed = 50 }) {
  const [d, setD] = useState(""); const [done, setDone] = useState(false);
  useEffect(() => { let i = 0; setD(""); setDone(false); const iv = setInterval(() => { if (i < text.length) setD(text.slice(0, ++i)); else { setDone(true); clearInterval(iv); } }, speed); return () => clearInterval(iv); }, [text]);
  return <span>{d}{!done && <span style={{ animation: "blink 1s step-end infinite" }}>▌</span>}</span>;
}

function AiTwinChat() {
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hey! I'm Priyakrith's AI twin 👋 Ask me anything about his projects, skills, or background." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [keySet, setKeySet] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    const next = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 600, system: SYSTEM_PROMPT, messages: next.map(m => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMsgs(p => [...p, { role: "assistant", content: data.content?.[0]?.text || "Something went wrong — try again." }]);
    } catch { setMsgs(p => [...p, { role: "assistant", content: "Couldn't reach the API. Check your key." }]); }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  if (!keySet) return (
    <div style={{ padding: "22px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>
        Enter your Anthropic API key to chat with Priyakrith's AI twin. It stays in your browser only and is never stored or sent anywhere else.
      </p>
      <p style={{ margin: 0, fontSize: 12, color: "#475569" }}>
        Get one free at <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" style={{ color: "#a78bfa" }}>console.anthropic.com</a>
      </p>
      <input type="password" placeholder="sk-ant-..." value={apiKey} onChange={e => setApiKey(e.target.value)}
        onKeyDown={e => e.key === "Enter" && apiKey.startsWith("sk-") && setKeySet(true)}
        style={{ background: "rgba(15,10,30,0.8)", border: "1px solid rgba(139,92,246,0.3)", color: "#c4b5fd", borderRadius: 8, padding: "10px 14px", fontSize: 13, outline: "none", fontFamily: "monospace" }} />
      <button onClick={() => apiKey.startsWith("sk-") && setKeySet(true)} disabled={!apiKey.startsWith("sk-")}
        style={{ background: apiKey.startsWith("sk-") ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(60,40,100,0.3)", border: "none", color: apiKey.startsWith("sk-") ? "white" : "#475569", padding: "11px", borderRadius: 8, cursor: apiKey.startsWith("sk-") ? "pointer" : "default", fontSize: 13, fontWeight: 600 }}>
        Start chatting →
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px 6px", display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "83%", padding: "9px 13px", fontSize: 13, lineHeight: 1.6, borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: m.role === "user" ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(20,12,40,0.95)", border: m.role === "user" ? "none" : "1px solid rgba(139,92,246,0.2)", color: m.role === "user" ? "white" : "#c4b5fd" }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex" }}>
            <div style={{ padding: "10px 16px", borderRadius: "14px 14px 14px 4px", background: "rgba(20,12,40,0.95)", border: "1px solid rgba(139,92,246,0.2)", display: "flex", gap: 5 }}>
              {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#7c3aed", display: "inline-block", animation: `dotBounce 1.2s ease-in-out ${i*0.2}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {msgs.length <= 2 && (
        <div style={{ padding: "0 10px 8px", display: "flex", gap: 5, flexWrap: "wrap" }}>
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => send(s)} style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(139,92,246,0.22)", color: "#a78bfa", borderRadius: 20, padding: "4px 10px", fontSize: 11, cursor: "pointer", transition: "background 0.15s", whiteSpace: "nowrap" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.2)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div style={{ padding: "8px 10px", borderTop: "1px solid rgba(139,92,246,0.1)", display: "flex", gap: 7 }}>
        <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask me anything..." style={{ flex: 1, background: "rgba(15,10,30,0.7)", border: "1px solid rgba(139,92,246,0.2)", color: "#c4b5fd", borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none" }} />
        <button onClick={() => send()} disabled={!input.trim() || loading}
          style={{ background: input.trim() && !loading ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(60,40,100,0.3)", border: "none", color: "white", borderRadius: 8, padding: "0 14px", cursor: input.trim() && !loading ? "pointer" : "default", fontSize: 16, transition: "background 0.2s" }}>↑</button>
      </div>
    </div>
  );
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShowTooltip(false), 7000); return () => clearTimeout(t); }, []);

  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 1000 }}>
      {open && (
        <div style={{ position: "absolute", bottom: 70, right: 0, width: 360, height: 520, background: "rgba(6,3,18,0.97)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 18, display: "flex", flexDirection: "column", overflow: "hidden", backdropFilter: "blur(24px)", boxShadow: "0 0 60px rgba(139,92,246,0.15), 0 20px 60px rgba(0,0,0,0.7)", animation: "slideUp 0.22s ease" }}>
          <div style={{ padding: "13px 16px", borderBottom: "1px solid rgba(139,92,246,0.12)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(12,6,28,0.8)", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative" }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🤖</div>
                <div style={{ position: "absolute", bottom: 0, right: 0, width: 9, height: 9, borderRadius: "50%", background: "#22c55e", border: "2px solid #06031a" }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#e2d9f3" }}>Talk to my AI twin</div>
                <div style={{ fontSize: 11, color: "#7c3aed" }}>Powered by Claude · RAG</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "transparent", border: "none", color: "#475569", cursor: "pointer", fontSize: 20, lineHeight: 1, padding: "0 4px" }}>×</button>
          </div>
          <AiTwinChat />
        </div>
      )}

      <div style={{ position: "relative" }}>
        {!open && (
          <>
            <div style={{ position: "absolute", inset: -5, borderRadius: "50%", border: "1.5px solid rgba(139,92,246,0.5)", animation: "pulseRing 2.2s ease-out infinite", pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: -10, borderRadius: "50%", border: "1px solid rgba(139,92,246,0.2)", animation: "pulseRing 2.2s ease-out 0.4s infinite", pointerEvents: "none" }} />
          </>
        )}
        {showTooltip && !open && (
          <div style={{ position: "absolute", bottom: "calc(100% + 12px)", right: 0, background: "rgba(12,6,28,0.96)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, padding: "7px 13px", fontSize: 12, color: "#a78bfa", whiteSpace: "nowrap", animation: "fadeUp 0.4s ease 1.2s both" }}>
            Ask me anything ✨
          </div>
        )}
        <button onClick={() => setOpen(o => !o)}
          style={{ width: 54, height: 54, borderRadius: "50%", background: open ? "rgba(20,10,45,0.9)" : "linear-gradient(135deg,#7c3aed,#4f46e5)", border: open ? "1px solid rgba(139,92,246,0.4)" : "none", color: "white", cursor: "pointer", fontSize: open ? 24 : 22, boxShadow: "0 0 28px rgba(139,92,246,0.45)", transition: "all 0.25s", display: "flex", alignItems: "center", justifyContent: "center" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
          {open ? "×" : "🤖"}
        </button>
      </div>
    </div>
  );
}

function RepoCard({ repo }) {
  const c = TAG_COLORS[repo.tag] || "#a78bfa";
  return (
    <a href={repo.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
      <div style={{ background: "rgba(15,10,30,0.7)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 12, padding: "15px 17px", cursor: "pointer", transition: "all 0.22s", backdropFilter: "blur(8px)", display: "flex", flexDirection: "column", gap: 7, height: "100%", boxSizing: "border-box" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = `${c}50`; e.currentTarget.style.transform = "translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.15)"; e.currentTarget.style.transform = "translateY(0)"; }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
          <span style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{repo.lang}</span>
          <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: `${c}18`, color: c, border: `1px solid ${c}33`, whiteSpace: "nowrap" }}>{repo.tag}</span>
        </div>
        <div style={{ fontSize: 13, color: "#c4b5fd", fontFamily: "monospace", lineHeight: 1.4, wordBreak: "break-word" }}>{repo.name}</div>
        {repo.desc && <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.5 }}>{repo.desc}</div>}
      </div>
    </a>
  );
}

function FeaturedCard({ project }) {
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
      <div style={{ background: "rgba(15,10,30,0.8)", border: "1px solid rgba(139,92,246,0.22)", borderRadius: 16, padding: "22px 24px", transition: "all 0.28s", cursor: "pointer", backdropFilter: "blur(10px)", position: "relative", overflow: "hidden", height: "100%", boxSizing: "border-box" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 0 40px rgba(139,92,246,0.1)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.22)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", background: "rgba(100,116,139,0.1)", padding: "2px 8px", borderRadius: 4 }}>{project.lang}</span>
          <span style={{ fontSize: 11, color: "#818cf8" }}>→ github</span>
        </div>
        <h3 style={{ margin: "0 0 9px", fontSize: 15, color: "#e2d9f3", fontFamily: "monospace", fontWeight: 600, lineHeight: 1.3 }}>{project.name}</h3>
        <p style={{ margin: "0 0 13px", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{project.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {project.tags.map(t => <span key={t} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 20, background: `${TAG_COLORS[t] || "#a78bfa"}15`, color: TAG_COLORS[t] || "#a78bfa", border: `1px solid ${TAG_COLORS[t] || "#a78bfa"}28` }}>{t}</span>)}
        </div>
      </div>
    </a>
  );
}

export default function Portfolio() {
  const [activeTag, setActiveTag] = useState("All");
  const [search, setSearch] = useState("");
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const filtered = REPOS.filter(r =>
    (activeTag === "All" || r.tag === activeTag) &&
    (r.name.toLowerCase().includes(search.toLowerCase()) || r.tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ background: "#060410", minHeight: "100vh", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif", position: "relative" }}>
      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes glow{0%,100%{text-shadow:0 0 20px rgba(139,92,246,0.3)}50%{text-shadow:0 0 40px rgba(139,92,246,0.6),0 0 80px rgba(139,92,246,0.2)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes dotBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}
        @keyframes pulseRing{0%{transform:scale(1);opacity:0.6}100%{transform:scale(1.9);opacity:0}}
        @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp 0.6s ease forwards}
        .nl{color:#94a3b8;font-size:14px;transition:all 0.2s;padding:6px 12px;border-radius:6px;cursor:pointer}
        .nl:hover{color:#c4b5fd;background:rgba(139,92,246,0.08)}
        .tb{background:transparent;border:1px solid rgba(139,92,246,0.2);color:#94a3b8;padding:5px 14px;border-radius:20px;cursor:pointer;font-size:12px;transition:all 0.2s;white-space:nowrap}
        .tb:hover,.tb.on{background:rgba(139,92,246,0.15);border-color:rgba(167,139,250,0.5);color:#c4b5fd}
        .sp{background:rgba(15,10,30,0.6);border:1px solid rgba(139,92,246,0.12);color:#94a3b8;padding:6px 14px;border-radius:8px;font-size:13px;transition:all 0.2s}
        .sp:hover{border-color:rgba(167,139,250,0.3);color:#c4b5fd}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#060410}::-webkit-scrollbar-thumb{background:#3b1f6b;border-radius:2px}
        input::placeholder{color:#334155}
      `}</style>
      <ParticleField />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(6,4,16,0.88)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(139,92,246,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 36px" }}>
        <div style={{ fontFamily: "monospace", fontSize: 15, color: "#c4b5fd", fontWeight: 600 }}><span style={{ color: "#7c3aed" }}>{">"}</span> priyakrith.ps</div>
        <div style={{ display: "flex", gap: 2 }}>
          {["About","Featured","Projects","Skills","Contact"].map(n => <span key={n} className="nl" onClick={() => scrollTo(n.toLowerCase())}>{n}</span>)}
        </div>
        <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ border: "1px solid rgba(139,92,246,0.3)", borderRadius: 8, padding: "6px 16px", color: "#a78bfa", fontSize: 13, cursor: "pointer", transition: "background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(139,92,246,0.1)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>GitHub ↗</div>
        </a>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <NeuralCanvas />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px", maxWidth: 800, margin: "0 auto" }}>
          <div className="fu" style={{ animationDelay: "0.1s", marginBottom: 14 }}>
            <span style={{ fontSize: 12, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace" }}>AI & Data Science Engineer</span>
          </div>
          <h1 className="fu" style={{ animationDelay: "0.2s", fontSize: "clamp(42px,7vw,80px)", fontWeight: 800, margin: "0 0 8px", lineHeight: 1.05, color: "#f1f5f9", animation: "glow 4s ease-in-out infinite" }}>Priyakrith P S</h1>
          <div className="fu" style={{ animationDelay: "0.35s", fontSize: "clamp(16px,2.5vw,22px)", color: "#7c3aed", fontFamily: "monospace", margin: "0 0 22px", minHeight: 32 }}>
            <TypeWriter text="Building minds, not just models." />
          </div>
          <p className="fu" style={{ animationDelay: "0.5s", fontSize: 16, color: "#64748b", lineHeight: 1.8, maxWidth: 560, margin: "0 auto 34px" }}>
            B.Tech AI & Data Science @ IIIT Raichur. I go deep — from backprop on paper to RAG pipelines in production. 38 repos and counting.
          </p>
          <div className="fu" style={{ animationDelay: "0.65s", display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("featured")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "12px 28px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>View Projects</button>
            <button onClick={() => scrollTo("contact")} style={{ background: "transparent", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", padding: "12px 28px", borderRadius: 10, cursor: "pointer", fontSize: 14, transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(139,92,246,0.1)"; e.currentTarget.style.transform = "scale(1.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>Open to Internships ↓</button>
          </div>
          <div className="fu" style={{ animationDelay: "0.8s", display: "flex", justifyContent: "center", gap: 48, marginTop: 60, flexWrap: "wrap" }}>
            {[["38","Repos"],["5+","Domains"],["2027","Grad Year"],["Open","for Intern"]].map(([v,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#a78bfa", lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: 11, color: "#475569", marginTop: 4, letterSpacing: 1 }}>{l.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", animation: "float 2.5s ease-in-out infinite", cursor: "pointer" }} onClick={() => scrollTo("about")}>
          <div style={{ width: 24, height: 38, border: "1px solid rgba(139,92,246,0.3)", borderRadius: 12, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 6 }}>
            <div style={{ width: 3, height: 8, background: "#7c3aed", borderRadius: 2, animation: "float 2s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 14 }}>About me</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, margin: "0 0 20px", color: "#f1f5f9", lineHeight: 1.15 }}>Curious by default.<br />Thorough by habit.</h2>
            <p style={{ color: "#64748b", lineHeight: 1.9, fontSize: 15, marginBottom: 16 }}>I'm Priyakrith, a final-year AI & Data Science student at IIIT Raichur. I don't just use models — I understand how they work internally, from writing backprop with NumPy to building multimodal RAG pipelines.</p>
            <p style={{ color: "#64748b", lineHeight: 1.9, fontSize: 15, marginBottom: 24 }}>I'm drawn to the intersection of theory and application — building complete end-to-end AI systems that combine solid ML foundations with real engineering. Currently exploring LLM systems, agentic workflows, and applied medical AI.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Curious","Self-driven","Deep learner","Builder"].map(t => <span key={t} style={{ fontSize: 12, padding: "4px 12px", borderRadius: 20, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa" }}>{t}</span>)}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[{ icon:"🎓", label:"Institution", val:"IIIT Raichur" }, { icon:"📚", label:"Degree", val:"B.Tech — AI & Data Science" }, { icon:"📍", label:"Location", val:"Kerala, India" }, { icon:"💼", label:"Available from", val:"May / June 2026" }, { icon:"🔗", label:"GitHub", val:"Priyakrith-PS", link:"https://github.com/Priyakrith-PS" }].map(item => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(15,10,30,0.5)", border: "1px solid rgba(139,92,246,0.1)", borderRadius: 12, padding: "13px 16px", backdropFilter: "blur(8px)" }}>
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: 10, color: "#475569", marginBottom: 2, letterSpacing: 1 }}>{item.label.toUpperCase()}</div>
                  {item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: "#a78bfa", fontSize: 14, textDecoration: "none" }}>{item.val} ↗</a> : <div style={{ color: "#c4b5fd", fontSize: 14, fontWeight: 500 }}>{item.val}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: 44 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10 }}>Highlighted Work</div>
          <h2 style={{ fontSize: 36, fontWeight: 800, margin: 0, color: "#f1f5f9" }}>Featured Projects</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 18 }}>
          {FEATURED.map(p => <FeaturedCard key={p.name} project={p} />)}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10 }}>All 36 public repos</div>
          <h2 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 22px", color: "#f1f5f9" }}>Full Project Archive</h2>
          <input type="text" placeholder="Search repos..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ background: "rgba(15,10,30,0.6)", border: "1px solid rgba(139,92,246,0.2)", color: "#c4b5fd", borderRadius: 8, padding: "8px 14px", fontSize: 13, outline: "none", width: 220, marginBottom: 14, display: "block" }} />
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {ALL_TAGS.map(t => <button key={t} className={`tb ${activeTag === t ? "on" : ""}`} onClick={() => setActiveTag(t)}>{t}</button>)}
          </div>
        </div>
        <div style={{ marginBottom: 10, fontSize: 13, color: "#334155" }}>Showing {filtered.length} of {REPOS.length} repos</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))", gap: 11 }}>
          {filtered.map(r => <RepoCard key={r.name} repo={r} />)}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: 44 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10 }}>Technical Stack</div>
          <h2 style={{ fontSize: 36, fontWeight: 800, margin: 0, color: "#f1f5f9" }}>Skills & Tools</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(295px, 1fr))", gap: 22 }}>
          {SKILLS.map(s => (
            <div key={s.group} style={{ background: "rgba(15,10,30,0.5)", border: "1px solid rgba(139,92,246,0.12)", borderRadius: 14, padding: "20px 22px", backdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 11, color: "#7c3aed", fontFamily: "monospace", fontWeight: 600, marginBottom: 13, letterSpacing: 1 }}>{s.group.toUpperCase()}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{s.items.map(i => <span key={i} className="sp">{i}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "80px 40px 120px", maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#7c3aed", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 14 }}>Let's Connect</div>
        <h2 style={{ fontSize: 38, fontWeight: 800, margin: "0 0 14px", color: "#f1f5f9" }}>Open to Internships</h2>
        <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.8, marginBottom: 36 }}>
          Available from <span style={{ color: "#a78bfa", fontWeight: 600 }}>May / June 2026</span>. Looking for AI/ML or Data Science roles where I can work on real industry problems and grow alongside experienced teams.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
          <a href="mailto:priyakrithps@gmail.com" style={{ textDecoration: "none" }}>
            <div style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "white", padding: "12px 28px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>Send Email ↗</div>
          </a>
          <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <div style={{ background: "transparent", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", padding: "12px 28px", borderRadius: 10, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(139,92,246,0.1)"; e.currentTarget.style.transform = "scale(1.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>GitHub Profile ↗</div>
          </a>
        </div>
        <div style={{ borderTop: "1px solid rgba(139,92,246,0.08)", paddingTop: 28, fontSize: 12, color: "#1e1b2e" }}>
          <span style={{ fontFamily: "monospace", color: "#3b1f6b" }}>{"// "}</span>
          Built with React · Priyakrith P S © 2026
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}
