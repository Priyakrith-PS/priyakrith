import { useState, useEffect } from 'react';

export default function TypeWriter({ text, speed = 50 }) {
  const [d, setD] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0; setD(''); setDone(false);
    const iv = setInterval(() => {
      if (i < text.length) setD(text.slice(0, ++i));
      else { setDone(true); clearInterval(iv); }
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);
  return (
    <span>
      {d}
      {!done && <span style={{ animation: 'blink 1s step-end infinite' }}>▌</span>}
    </span>
  );
}
