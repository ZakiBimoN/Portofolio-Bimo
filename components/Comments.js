'use client';
import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';

const MAKS = 94;

export default function Comments() {
  const [list, setList] = useState([]);
  const [error, setError] = useState('');
  const [teks, setTeks] = useState('');
  const rail = useRef(null), start = useRef(null);
  const penuh = teks.length >= MAKS;

  const load = async () => {
    const { data } = await supabase.from('comments').select().order('id', { ascending: false }).limit(30);
    setList(data || []);
  };
  useEffect(() => { load(); }, []);

  const send = async (e) => {
    e.preventDefault();
    const form = e.target, f = new FormData(form);
    const res = await supabase.from('comments').insert({
      name: f.get('anon') ? 'Guest' : f.get('name').trim() || 'Guest',
      body: teks.trim(),
    });
    setError(res.error ? 'Komentar gagal dikirim. Coba lagi.' : '');
    if (!res.error) {
      form.reset();
      setTeks('');
      load();
      window.dispatchEvent(new Event('komentar-baru'));
    }
  };

  return (
    <section>
      <h2 className="pixel">COMMENTS</h2>
      <p className="sub">Pendapat asli dari pengunjung. <b className="drag">← GESER</b></p>
      <div className="rail" ref={rail}
        onPointerDown={(e) => { if (e.pointerType === 'mouse') start.current = e.clientX + rail.current.scrollLeft; }}
        onPointerMove={(e) => { if (start.current !== null) rail.current.scrollLeft = start.current - e.clientX; }}
        onPointerUp={() => { start.current = null; }} onPointerLeave={() => { start.current = null; }}>
        {list.map((c) => (
          <article className="note" key={c.id}>
            <b>{c.name}</b><small>{new Date(c.created_at).toLocaleDateString('id-ID')}</small>
            <p>{c.body}</p>
            <footer>❞</footer>
          </article>
        ))}
        {!list.length && <p>Belum ada komentar. Tulis yang pertama.</p>}
      </div>
      <form onSubmit={send}>
        <input name="body" value={teks} onChange={(e) => setTeks(e.target.value)}
          placeholder="Tulis komentar" aria-label="Komentar" maxLength={MAKS} required />
        <input name="name" placeholder="Nama" aria-label="Nama" maxLength={40} />
        <label><input type="checkbox" name="anon" /> Anonim</label>
        <button aria-label="Kirim komentar">→</button>
      </form>
      <p className={penuh ? 'hitung penuh' : 'hitung'}>{teks.length}/{MAKS}</p>
      {penuh && <p className="batas" role="status">⚠ Batas 94 karakter sudah tercapai.</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}