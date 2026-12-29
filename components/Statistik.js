'use client';
import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Statistik() {
  const [s, setS] = useState({ likes: 0, views: 0, comments: 0 });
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

  return (
    <div className="stats">
      <button onClick={() => supabase.rpc('hit', { k: 'likes' }).then(load)}>♡ <b>{s.likes}</b> Likes</button>
      <span>◉ <b>{s.views}</b> Views</span>
      <span><b>{s.comments}</b> Comments</span>
    </div>
  );
}