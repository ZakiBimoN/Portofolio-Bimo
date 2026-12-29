'use client';
import { useEffect, useRef, useState } from 'react';

const ROPE = 280;

export default function Lanyard({ name }) {
  const [p, setP] = useState({ x: 0, y: 300, a: 0 });
  const s = useRef({ x: 180, y: 220, vx: 0, vy: 0, a: 0, w: 0, drag: null });

  useEffect(() => {
    let id;
    const tick = (t) => {
      const o = s.current;
      if (!o.drag) {
        const d = Math.hypot(o.x, o.y) || 1;
        const nx = o.x / d, ny = o.y / d;
        const pull = Math.max(0, d - ROPE) * 0.03;
        const radial = (o.vx * nx + o.vy * ny) * 0.08;
        o.vx += -(pull + radial) * nx + Math.sin(t / 1100) * 0.025; // angin pelan
        o.vy += -(pull + radial) * ny + 0.6; // gravitasi
        o.vx *= 0.992; o.vy *= 0.992;
        o.x += o.vx; o.y += o.vy;
      }
      const strap = -Math.atan2(o.x, o.y);
      o.w = (o.w + (strap - o.a) * 0.05 + o.vx * 0.0006) * 0.93; // kartu ikut berayun
      o.a += o.w;
      setP({ x: o.x, y: o.y, a: o.a });
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.drag = { x: e.clientX - s.current.x, y: e.clientY - s.current.y };
  };
  const move = (e) => {
    const o = s.current;
    if (!o.drag) return;
    const x = e.clientX - o.drag.x, y = Math.max(120, e.clientY - o.drag.y);
    o.vx = (x - o.x) * 0.5; o.vy = (y - o.y) * 0.5;
    o.x = x; o.y = y;
  };
  const up = () => { s.current.drag = null; };

  return (
    <div className="lanyard">
      <i className="spark a">✱</i><i className="spark b">✱</i><i className="spark c">✱</i>
      <div className="strap" style={{ height: Math.hypot(p.x, p.y), transform: `rotate(${-Math.atan2(p.x, p.y)}rad)` }}>
        {Array.from({ length: 5 }, (_, i) => <b key={i}>{name}</b>)}
      </div>
      <div className="badge" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        style={{ transform: `translate(${p.x}px, ${p.y}px) rotate(${p.a}rad)` }}>
        <i className="hook" />
        <span className="ghost pixel">{name}</span>
        <div className="photo" />
        <strong className="pixel">WEB DEVELOPER</strong>
      </div>
    </div>
  );
}