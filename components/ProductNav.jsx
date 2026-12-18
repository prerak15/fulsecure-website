'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

// Sticky in-page menu for a product page; highlights the section being read.
export default function ProductNav({ sections }) {
  const [on, setOn] = useState(sections[0][0]);

  useEffect(() => {
    const ids = sections.map(([id]) => id);
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
        const first = ids.find((id) => visible.has(id));
        if (first) setOn(first);
      },
      { rootMargin: '-140px 0px -55% 0px' },
    );
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav className="pnav" aria-label="On this page">
      <div className="wrap">
        <ul>
          {sections.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={on === id ? 'on' : undefined} aria-current={on === id ? 'location' : undefined}>
                {on === id && <motion.span layoutId="pnav-pill" className="pill-bg" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
