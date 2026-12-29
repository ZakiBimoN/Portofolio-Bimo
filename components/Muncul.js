'use client';
import { useEffect } from 'react';

export default function Muncul() {
  useEffect(() => {
    const items = [...document.querySelectorAll('main section :is(small, h2, h3, p, .button), .polaroids, .phone')]
      .filter((el) => !el.closest('.modal') && !el.parentElement.closest('.phone'));

    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.animationDelay = `${i * 0.1}s`;
        e.target.classList.replace('sembunyi', 'tampil');
        io.unobserve(e.target);
      });
    });

    items.forEach((el) => { el.classList.add('sembunyi'); io.observe(el); });
    return () => {
      io.disconnect();
      items.forEach((el) => el.classList.remove('sembunyi', 'tampil'));
    };
  }, []);

  return null;
}