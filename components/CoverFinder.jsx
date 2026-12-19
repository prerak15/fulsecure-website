'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Search, X } from 'lucide-react';
import Icon from './Icon';

// Everyday words people search with, mapped to words that appear in our cover names and summaries.
const SYNONYMS = {
  mediclaim: 'health', medical: 'health', hospital: 'health', family: 'health',
  bike: 'two wheeler', scooter: 'two wheeler', motorcycle: 'two wheeler', scooty: 'two wheeler',
  ev: 'electric', taxi: 'commercial vehicle', truck: 'commercial vehicle', fleet: 'fleet',
  shop: 'small commercial', office: 'small commercial', fire: 'property', factory: 'industrial',
  workmen: 'employers liability', wc: 'employers liability', labour: 'employers liability',
  staff: 'group', employee: 'group', employees: 'group', gratuity: 'gratuity',
  pension: 'retirement', annuity: 'retirement', life: 'life', term: 'term',
  fraud: 'cyber', hacking: 'cyber', upi: 'cyber', ransomware: 'cyber',
  guarantee: 'surety', 'bank guarantee': 'surety', export: 'credit', ship: 'marine', cargo: 'marine',
  construction: 'contractors', builder: 'contractors', machine: 'machinery', computer: 'electronic',
  doctor: 'professional indemnity', ca: 'professional indemnity', director: 'directors',
};

const AUDIENCES = [
  ['all', 'Everyone'],
  ['Individuals', 'Individuals'],
  ['Businesses', 'Businesses'],
];

function matches(cover, q) {
  if (!q) return true;
  const hay = `${cover.name} ${cover.short} ${cover.group}`.toLowerCase();
  return q.split(/\s+/).filter(Boolean).every((w) => hay.includes(w) || (SYNONYMS[w] && hay.includes(SYNONYMS[w])))
    || (SYNONYMS[q] && hay.includes(SYNONYMS[q]));
}

export default function CoverFinder({ covers, audienceFilter = true, headingLevel = 'h3' }) {
  const [q, setQ] = useState('');
  const [aud, setAud] = useState('all');
  const reduce = useReducedMotion();
  const id = useId();
  const H = headingLevel;

  const query = q.trim().toLowerCase();
  const shown = useMemo(
    () => covers.filter((c) => (aud === 'all' || c.audience === aud) && matches(c, query)),
    [covers, aud, query],
  );

  // Keep catalogue order, grouped.
  const groups = useMemo(() => {
    const out = [];
    for (const c of shown) {
      let g = out.find((x) => x.title === c.group);
      if (!g) out.push((g = { title: c.group, items: [] }));
      g.items.push(c);
    }
    return out;
  }, [shown]);

  const layout = reduce ? false : 'position';

  return (
    <div className="finder">
      <div className="finder-bar">
        <div className="search">
          <label htmlFor={`${id}-q`} className="vh">Search covers</label>
          <Search aria-hidden="true" />
          <input
            id={`${id}-q`}
            type="search"
            placeholder="Try car, mediclaim, factory, cyber…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
          />
          {q && (
            <button type="button" className="clear" onClick={() => setQ('')} aria-label="Clear search">
              <X aria-hidden="true" />
            </button>
          )}
        </div>
        {audienceFilter && (
          <div className="seg" role="group" aria-label="Show covers for">
            {AUDIENCES.map(([v, label]) => (
              <button key={v} type="button" aria-pressed={aud === v} onClick={() => setAud(v)}>
                {aud === v && <motion.span layoutId={`${id}-pill`} className="pill-bg" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="finder-count" aria-live="polite">
        {!query ? 'Cover Type' : shown.length === 0 ? 'No matching cover types' : `${shown.length} matching cover type${shown.length === 1 ? '' : 's'}`}
      </p>

      {groups.length === 0 ? (
        <div className="finder-empty">
          <p>No cover matches “{q}”. Try a simpler word such as car, health or factory, or <Link href="/contact-us/#enquiry">describe what you need to an advisor</Link>.</p>
        </div>
      ) : (
        <LayoutGroup>
          <div className="finder-groups">
            <AnimatePresence initial={false}>
              {groups.map((g) => (
                <motion.section key={g.title} className="finder-group" layout={layout} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                  <H>{g.title}</H>
                  <ul className="covers">
                    <AnimatePresence initial={false}>
                      {g.items.map((c) => (
                        <motion.li key={c.href} layout={layout} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                          <Link className="cover-row" href={c.href}>
                            <span className="ic"><Icon name={c.icon} /></span>
                            <strong>{c.name}</strong>
                            <span>{c.short}</span>
                          </Link>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </motion.section>
              ))}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      )}
    </div>
  );
}
