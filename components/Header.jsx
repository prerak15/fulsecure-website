'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';

const LINKS = [
  ['/claim-advocacy/', 'Claims'],
  ['/posp/', 'Become a POSP'],
  ['/about-us/', 'About'],
  ['/contact-us/', 'Contact'],
];

export default function Header({ menus }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(null); // key of open mega menu
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => { setOpen(null); setMobile(false); setMobileSub(null); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMobile(false); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);

  const panel = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: -8, x: '-50%', scale: 0.98 },
        animate: { opacity: 1, y: 0, x: '-50%', scale: 1 },
        exit: { opacity: 0, y: -6, x: '-50%', scale: 0.98 },
      };

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap header-in">
        <Link className="logo" href="/" aria-label="FulSecure Insurance Brokers home">
          <img src="/fulsecure-logo.jpg" alt="FulSecure, 360° Security ka Sahi Tick" width={440} height={149} />
        </Link>

        <nav className="nav" aria-label="Main" ref={navRef}>
          {menus.map((m) => (
            <div className="nav-item" key={m.key}>
              {/* A real link so search engines (and new-tab clicks) reach the hub; a plain click opens the menu. */}
              <Link
                className={`nav-link${pathname.startsWith(`/${m.key}/`) ? ' current' : ''}`}
                href={`/${m.key}/`}
                aria-expanded={open === m.key}
                aria-controls={`mega-${m.key}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  setOpen(open === m.key ? null : m.key);
                }}
                onKeyDown={(e) => { if (e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } }}
              >
                {m.name} <ChevronDown aria-hidden="true" />
              </Link>
              <AnimatePresence>
                {open === m.key && (
                  <motion.div
                    className="mega"
                    id={`mega-${m.key}`}
                    style={{ x: '-50%' }}
                    transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                    {...panel}
                  >
                    <div className="mega-grid">
                      {m.groups.map((g) => (
                        <div key={g.title}>
                          <h4>{g.title}</h4>
                          <ul>
                            {g.items.map((it) => (
                              <li key={it.href}><Link href={it.href}>{it.name}</Link></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mega-foot">
                      <Link href={`/${m.key}/`}>See all {m.name} covers</Link>
                      <Link href="/contact-us/#enquiry">Not sure what you need? Ask an advisor</Link>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {LINKS.map(([href, label]) => (
            <div className="nav-item" key={href}>
              <Link className={`nav-link${pathname === href ? ' current' : ''}`} href={href} aria-current={pathname === href ? 'page' : undefined}>
                {label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="header-cta">
          <Link className="btn btn-line" href="/posp/register/">Register as POSP</Link>
          <Link className="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</Link>
        </div>

        <button className="burger" type="button" aria-expanded={mobile} aria-controls="mobile-nav" aria-label={mobile ? 'Close menu' : 'Open menu'} onClick={() => setMobile(!mobile)}>
          {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Main"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="wrap">
              {menus.map((m) => (
                <div key={m.key}>
                  <button type="button" className="m-row" aria-expanded={mobileSub === m.key} onClick={() => setMobileSub(mobileSub === m.key ? null : m.key)}>
                    {m.name} <ChevronDown aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSub === m.key && (
                      <motion.div className="m-sub" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
                        {m.groups.map((g) => (
                          <div key={g.title}>
                            <h4>{g.title}</h4>
                            {g.items.map((it) => <Link key={it.href} href={it.href}>{it.name}</Link>)}
                          </div>
                        ))}
                        <p style={{ margin: '12px 0 16px' }}><Link href={`/${m.key}/`} style={{ fontWeight: 650, color: 'var(--blue)' }}>See all {m.name} covers</Link></p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              {LINKS.map(([href, label]) => (
                <Link key={href} className="m-row" href={href}>{label}</Link>
              ))}
              <div className="m-cta">
                <Link className="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</Link>
                <Link className="btn btn-line" href="/posp/register/">Register as POSP</Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
