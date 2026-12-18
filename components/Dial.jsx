'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Icon from './Icon';

// Degree ticks around the ring: 120 marks, longer every 30°.
const TICKS = Array.from({ length: 120 }, (_, i) => {
  const d = i * 3;
  const major = d % 30 === 0;
  const a = (d * Math.PI) / 180;
  const p = (r) => [(300 + r * Math.sin(a)).toFixed(1), (300 - r * Math.cos(a)).toFixed(1)];
  const [x1, y1] = p(major ? 261 : 267);
  const [x2, y2] = p(major ? 284 : 279);
  return { x1, y1, x2, y2, major };
});

export default function Dial({ items }) {
  const [active, setActive] = useState(null);
  const [angle, setAngle] = useState(0);
  const last = useRef(0);
  const reduce = useReducedMotion();
  const step = 360 / items.length;

  const point = (i) => {
    // Turn the needle the short way round.
    const target = i * step;
    let delta = ((target - (last.current % 360)) + 540) % 360 - 180;
    last.current += delta;
    setAngle(last.current);
    setActive(i);
  };

  const item = active === null ? null : items[active];

  return (
    <div className="dial" onMouseLeave={() => setActive(null)}>
      <div className="dial-glow" aria-hidden="true" />
      <div className="dial-sweep" aria-hidden="true" />
      <svg className="dial-svg" viewBox="0 0 600 600" aria-hidden="true">
        <g className="dial-ticks">
          {TICKS.map((t, i) => <line key={i} {...t} className={t.major ? 'major' : undefined} />)}
        </g>
        <circle className="dial-ring" cx="300" cy="300" r="196" />
        <g className="dial-needle" style={{ transform: `rotate(${angle}deg)` }}>
          <line x1="300" y1="300" x2="300" y2="116" />
          <circle cx="300" cy="116" r="6" />
        </g>
      </svg>

      <div className="dial-core" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {item ? (
            <motion.div
              key={item.href}
              className="dial-preview"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <Icon name={item.icon} />
              <strong>{item.name}</strong>
              <span>{item.short}</span>
            </motion.div>
          ) : (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
              <svg className="tick" viewBox="0 0 120 90" aria-hidden="true">
                <defs>
                  <linearGradient id="tickGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#D3E14B" />
                    <stop offset=".5" stopColor="#3A9D4E" />
                    <stop offset="1" stopColor="#1F6FD1" />
                  </linearGradient>
                </defs>
                <path className="tick-path draw" d="M14 48 L44 76 L106 12" />
              </svg>
              <span className="deg">360°</span>
              <span className="cap">Security ka Sahi Tick</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {items.map((it, i) => {
        const a = Math.round(i * step);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`dial-label${active === i ? ' active' : ''}`}
            style={{ '--a': `${a}deg` }}
            onMouseEnter={() => point(i)}
            onFocus={() => point(i)}
            onBlur={() => setActive(null)}
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}
