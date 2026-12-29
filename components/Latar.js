'use client';
import { useEffect, useRef } from 'react';

// bentuk "bukit" yang berubah pelan seiring waktu
const tinggi = (x, y, t) =>
  Math.sin(x * 1.7 + Math.sin(y * 1.3 + t)) +
  Math.sin(y * 2.1 - t * 0.7 + Math.sin(x * 1.1)) +
  Math.sin((x + y) * 0.9 + t * 0.5);

export default function Latar() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current, g = c.getContext('2d');
    const diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CELL = 16, JARAK = 0.36, SKALA = 300;
    const bintik = Array.from({ length: 90 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + 0.70, v: Math.random() * 6 + 2,
    }));
    let w, h, id, last = -100;

    const gambar = (detik) => {
      const t = detik * 0.06; // kecepatan garis
      g.clearRect(0, 0, w, h);

      const nx = Math.ceil(w / CELL) + 1, ny = Math.ceil(h / CELL) + 1;
      const v = Array.from({ length: ny }, (_, j) =>
        Array.from({ length: nx }, (_, i) => tinggi((i * CELL) / SKALA, (j * CELL) / SKALA, t)));

      g.beginPath();
      for (let j = 0; j < ny - 1; j++) {
        for (let i = 0; i < nx - 1; i++) {
          const a = v[j][i], b = v[j][i + 1], d = v[j + 1][i], e = v[j + 1][i + 1];
          const x = i * CELL, y = j * CELL;
          const max = Math.max(a, b, d, e);
          for (let L = Math.ceil(Math.min(a, b, d, e) / JARAK) * JARAK; L < max; L += JARAK) {
            const p = [];
            if (a > L !== b > L) p.push([x + (CELL * (L - a)) / (b - a), y]);
            if (b > L !== e > L) p.push([x + CELL, y + (CELL * (L - b)) / (e - b)]);
            if (d > L !== e > L) p.push([x + (CELL * (L - d)) / (e - d), y + CELL]);
            if (a > L !== d > L) p.push([x, y + (CELL * (L - a)) / (d - a)]);
            for (let k = 0; k + 1 < p.length; k += 2) {
              g.moveTo(...p[k]);
              g.lineTo(...p[k + 1]);
            }
          }
        }
      }
      g.strokeStyle = 'rgba(255,255,255,0.09)'; // kejelasan garis
      g.lineWidth = 1;
      g.stroke();

      g.fillStyle = 'rgba(255,255,255,0.45)';
      for (const s of bintik) {
        const y = (((s.y * h - detik * s.v) % h) + h) % h;
        g.beginPath();
        g.arc(s.x * w, y, s.r, 0, Math.PI * 2);
        g.fill();
      }
    };

    const ukur = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      gambar(last / 1000);
    };
    const jalan = (ms) => {
      if (ms - last > 33) { last = ms; gambar(ms / 1000); } // sekitar 30 fps
      id = requestAnimationFrame(jalan);
    };

    ukur();
    window.addEventListener('resize', ukur);
    if (!diam) id = requestAnimationFrame(jalan);
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', ukur); };
  }, []);

  return <canvas ref={ref} className="latar" aria-hidden="true" />;
}