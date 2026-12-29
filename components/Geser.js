'use client';
import { useEffect, useRef } from 'react';

export default function Geser({ children, speed = 0.6 }) {
  const box = useRef(null);
  const s = useRef({ hold: false, hover: false, x: null, left: 0, moved: false, jeda: 0 });

  useEffect(() => {
    const el = box.current;
    const auto = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pos = 0, id;
    const tick = () => {
      const o = s.current, half = el.scrollWidth / 2;
      if (auto && !o.hold && !o.hover && Date.now() > o.jeda) {
        pos = (pos + speed) % half;
        el.scrollLeft = pos;
      } else pos = el.scrollLeft;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [speed]);

  const lepasMouse = (e) => {
    if (e.pointerType !== 'mouse') return; // sentuhan diurus event touch
    s.current.x = null;
    s.current.hold = false;
  };
  const lepasJari = () => {
    s.current.hold = false;
    s.current.jeda = Date.now() + 2000; // tunggu geseran berhenti
  };

  return (
    <div className="geser" ref={box}
      onPointerDown={(e) => {
        s.current.moved = false;
        if (e.pointerType !== 'mouse') return;
        Object.assign(s.current, { hold: true, x: e.clientX, left: box.current.scrollLeft });
      }}
      onPointerMove={(e) => {
        const o = s.current, el = box.current;
        if (e.pointerType !== 'mouse' || o.x === null) return;
        const dx = e.clientX - o.x;
        if (Math.abs(dx) > 5 && !o.moved) { o.moved = true; el.setPointerCapture(e.pointerId); }
        const half = el.scrollWidth / 2;
        el.scrollLeft = (((o.left - dx) % half) + half) % half;
      }}
      onPointerUp={lepasMouse}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') s.current.hover = true; }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        s.current.hover = false;
        lepasMouse(e);
      }}
      onTouchStart={() => { s.current.hold = true; }}
      onTouchEnd={lepasJari}
      onTouchCancel={lepasJari}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => { if (s.current.moved) e.preventDefault(); }}
    >
      {children}
    </div>
  );
}