import { useEffect, useRef } from 'react';

function spawnSpark(x, y, burst = false) {
  const el = document.createElement('div');
  el.className = 'spark';
  const dx = (Math.random() - 0.5) * (burst ? 80 : 30);
  const dy = (Math.random() - 0.5) * (burst ? 80 : 30) + (burst ? 0 : 20);
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.setProperty('--dx', dx + 'px');
  el.style.setProperty('--dy', dy + 'px');
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

export default function WandCursor() {
  const elRef = useRef(null);
  const last = useRef(0);

  useEffect(() => {
    document.body.classList.add('wand-active');

    const move = (e) => {
      if (elRef.current) {
        elRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      }
      const now = performance.now();
      if (now - last.current > 50 && Math.random() > 0.5) {
        last.current = now;
        spawnSpark(e.clientX, e.clientY);
      }
    };
    const click = (e) => {
      for (let i = 0; i < 8; i++) spawnSpark(e.clientX, e.clientY, true);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('click', click);
    return () => {
      document.body.classList.remove('wand-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('click', click);
    };
  }, []);

  return (
    <div className="wand-cursor" ref={elRef}>
      <div className="wand-cursor__tip" />
    </div>
  );
}
