'use client';
import { useRef, useState } from 'react';
import Geser from './Geser';

export default function Projects({ work }) {
  const [p, setP] = useState(null);
  const box = useRef(null);

  const open = (e, item) => {
    if (e.defaultPrevented) return; // sedang digeser, bukan diklik
    setP(item);
    box.current.showModal();
  };

  return (
    <div className="proyek">
      <Geser speed={0.8}>
        {[...work, ...work].map((item, i) => (
          <button type="button" className="kartu" key={i} onClick={(e) => open(e, item)}>
            <span className="gambar">
              {item.image
                ? <img src={item.image} alt="" draggable={false} />
                : <span className="kosong pixel">{item.title.slice(0, 1)}</span>}
              {item.category && <span className="label">{item.category}</span>}
            </span>
            <b className="judul">{item.title}</b>
            <span className="ringkas">{item.description}</span>
            <span className="chips">
              {(item.tech || '').split(',').filter(Boolean).slice(0, 3).map((t) => <span key={t}>{t.trim()}</span>)}
            </span>
            <span className="lihat pixel">LIHAT DETAIL ▶</span>
          </button>
        ))}
      </Geser>

      <dialog ref={box} className="modal" onClick={(e) => e.target === box.current && box.current.close()}>
        {p && (
          <div className="isi">
            <button type="button" className="tutup" aria-label="Tutup" onClick={() => box.current.close()}>✕</button>
            {p.image && <img src={p.image} alt={p.title} />}
            <small>{p.category}</small>
            <h3>{p.title}</h3>
            {[['Overview', p.detail], ['Problem', p.problem], ['Solution', p.solution], ['Key Features', p.features], ['My Role', p.role], ['Tech Stack', p.tech]]
              .filter(([, v]) => v)
              .map(([k, v]) => (<div key={k}><h4>{k}</h4><p>{v}</p></div>))}
            {p.link && <a className="button" href={p.link} target="_blank" rel="noreferrer">View Project</a>}
          </div>
        )}
      </dialog>
    </div>
  );
}