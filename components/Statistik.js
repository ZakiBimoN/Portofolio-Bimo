'use client';
import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Statistik() {
  const [s, setS] = useState({ likes: 0, views: 0, comments: 0 });
  const [liked, setLiked] = useState(false);
  const counted = useRef(false);

  const load = async () => {
    const t = await supabase.from('stats').select();
    const c = await supabase.from('comments').select('*', { count: 'exact', head: true });
    setS({ ...Object.fromEntries((t.data || []).map((r) => [r.kind, r.total])), comments: c.count || 0 });
  };

  useEffect(() => {
    window.addEventListener('komentar-baru', load);
    if (!counted.current) {
      counted.current = true;
      supabase.rpc('hit', { k: 'views' }).then(load);
    }
    return () => window.removeEventListener('komentar-baru', load);
  }, []);

  const like = async () => {
    setLiked(true);
    const { error } = await supabase.rpc('hit', { k: 'likes' });
    if (error) setLiked(false);
    else load();
  };

  return (
    <div className="stats">
      <button className={liked ? 'like aktif' : 'like'} onClick={like} disabled={liked}>
        <span className="hati">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path className="bentuk" d="M12 21C5 16 2 12.500 2 8.500 2 5.500 4.300 3.500 7 3.500c2 0 3.800 1 5 3 1.200-2 3-3 5-3 2.700 0 5 2 5 5 0 4-3 7.500-10 12.500z" />
            {liked && <path className="muka" d="M8 9v1M16 9v1M9.500 12.500q2.500 2.500 5 0" />}
          </svg>
          <i>♥</i><i>♥</i><i>♥</i>
        </span>
        <b>{s.likes}</b> Likes
      </button>
      <span>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
        </svg>
        <b>{s.views}</b> Views
      </span>
      <span><b>{s.comments}</b> Comments</span>
    </div>
  );
}