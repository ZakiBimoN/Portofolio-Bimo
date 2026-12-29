'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const POLA = ['0100010', '0011100', '1111111', '1011101', '1111111', '0111110', '1010101'];
const acak = (min, max) => min + Math.random() * (max - min);
const bugBaru = (id, boss) => ({ id, x: acak(5, 80), y: acak(15, 70), dx: acak(-1, 1), dy: acak(-1, 1), hp: boss ? 12 : 1, boss });

function Sprite() {
  return (
    <svg viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
      {POLA.flatMap((r, y) => [...r].map((c, x) => c === '1' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />))}
    </svg>
  );
}

export default function BugHunt() {
  const [main, setMain] = useState(false);
  const [bugs, setBugs] = useState([]);
  const [skor, setSkor] = useState(0);
  const [waktu, setWaktu] = useState(30);
  const [hasil, setHasil] = useState('');
  const [ledak, setLedak] = useState([]);

  const mulai = () => {
    setBugs(Array.from({ length: 10 }, (_, i) => bugBaru(i)));
    setSkor(0); setWaktu(30); setHasil(''); setLedak([]); setMain(true);
  };

  useEffect(() => {
    if (!main) return;
    const gerak = setInterval(() => setBugs((list) => list.map((b) => {
      const laju = b.boss ? 2.5 : 1.6;
      let { dx, dy } = b;
      if (b.x < 2 || b.x > (b.boss ? 65 : 90)) dx = b.x < 2 ? Math.abs(dx) : -Math.abs(dx);
      if (b.y < 12 || b.y > (b.boss ? 65 : 85)) dy = b.y < 12 ? Math.abs(dy) : -Math.abs(dy);
      return { ...b, dx, dy, x: b.x + dx * laju, y: b.y + dy * laju };
    })), 80);
    const jam = setInterval(() => setWaktu((w) => w - 1), 1000);
    return () => { clearInterval(gerak); clearInterval(jam); };
  }, [main]);

  useEffect(() => {
    if (main && waktu <= 0) { setMain(false); setBugs([]); setHasil('GAME OVER. Bug masih berkeliaran!'); }
  }, [main, waktu]);

  const pukul = (e, bug) => {
    const fx = { id: Date.now(), x: e.clientX, y: e.clientY };
    setLedak((l) => [...l.slice(-6), fx]);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const kuat = bug.boss ? 14 : 6;
      document.querySelector('main')?.animate(
        [{ transform: `translateX(-${kuat}px)` }, { transform: `translateX(${kuat}px)` }, { transform: 'none' }], 180);
    }
    navigator.vibrate?.(30);
    setSkor((s) => s + 10);
    if (bug.hp > 1) return setBugs((l) => l.map((b) => (b.id === bug.id ? { ...b, hp: b.hp - 1, dx: acak(-1, 1), dy: acak(-1, 1) } : b)));
    const sisa = bugs.filter((b) => b.id !== bug.id);
    if (sisa.length) return setBugs(sisa);
    if (!bug.boss) return setBugs([bugBaru(99, true)]);
    setBugs([]); setMain(false); setHasil(`SYSTEM FIXED! Sisa waktu ${waktu} detik`);
  };

  return (
    <>
      <section className="center arcade">
        <small>Mini Game</small>
        <div className="konsol">
          <div className="pasukan"><Sprite /><Sprite /><Sprite /></div>
          <h3 className="pixel">BUG INVASION</h3>
          <p>Website ini diserang bug! Bantu saya membasminya.</p>
          <ol className="cara">
            <li>Tekan <b>START</b></li>
            <li>Klik atau tap 10 bug</li>
            <li>Kalahkan boss <b>ERROR 500</b> dalam 30 detik</li>
          </ol>
          <button type="button" className="start pixel" onClick={mulai} disabled={main}>▶ START</button>
        </div>
      </section>

      {(main || hasil) && createPortal(
        <div className="game pixel">
          {main && <div className="hud">SKOR {skor} · {waktu}s {bugs[0]?.boss && `· BOSS HP ${bugs[0].hp}`}</div>}
          {bugs.map((b) => (
            <button key={b.id} className={b.boss ? 'bug boss' : 'bug'} style={{ left: `${b.x}vw`, top: `${b.y}vh` }}
              onPointerDown={(e) => pukul(e, b)} aria-label={b.boss ? 'Boss bug' : 'Bug'}>
              <Sprite />{b.boss && <b>ERROR 500</b>}
            </button>
          ))}
          {ledak.map((f) => <span key={f.id} className="boom" style={{ left: f.x, top: f.y }}>+10</span>)}
          {hasil && (
            <div className="layar" role="dialog">
              <h3>{hasil}</h3>
              <p>SKOR {skor}</p>
              <button onClick={mulai}>MAIN LAGI</button>
              <a href="#portfolio" onClick={() => setHasil('')}>LIHAT PROYEK SAYA</a>
              <button onClick={() => setHasil('')}>TUTUP</button>
            </div>
          )}
        </div>,
        document.body
      )}
    </>
  );
}