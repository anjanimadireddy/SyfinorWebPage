import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

// ─── Section registry ────────────────────────────────────────────────────────
// Every section on the page in DOM order.
// linked: true  → this section has a navbar link.
// linked: false → unlinked; when it wins the highlight is cleared.
const SECTIONS = [
  { id: 'hero',         linked: false },
  { id: 'about',        linked: true  },
  { id: 'products',     linked: true  },
  { id: 'services',     linked: true  },
  { id: 'partners',     linked: true  },
  { id: 'global-reach', linked: false },
  { id: 'support',      linked: true  },
  { id: 'contact',      linked: false },
];

const NAV_LINKS = [
  { name: 'About',      id: 'about'      },
  { name: 'Products',   id: 'products'   },
  { name: 'Services',   id: 'services'   },
  { name: 'Partners',   id: 'partners'   },
  { name: 'Support',    id: 'support'    },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getNavHeight() {
  return parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '80',
    10,
  );
}

function scrollToEl(el) {
  const top = el.getBoundingClientRect().top + window.scrollY - getNavHeight();
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

// ─── Core measurement: largest-visible-area wins ─────────────────────────────
// Returns the SECTIONS entry whose element has the most pixels visible in the
// viewport region below the fixed navbar, or null when nothing is visible.
function getLargestVisibleSection() {
  const navH      = getNavHeight();
  const vpTop     = navH;          // usable viewport starts just below the navbar
  const vpBottom  = window.innerHeight;
  const vpHeight  = vpBottom - vpTop;
  if (vpHeight <= 0) return null;

  let best     = null;
  let bestArea = 0;

  for (const section of SECTIONS) {
    const el = document.getElementById(section.id);
    if (!el) continue;

    const r = el.getBoundingClientRect();
    // Visible slice of this section within the usable viewport
    const visTop    = Math.max(r.top,    vpTop);
    const visBottom = Math.min(r.bottom, vpBottom);
    const visArea   = Math.max(0, visBottom - visTop);

    if (visArea > bestArea) {
      bestArea = visArea;
      best     = section;
    }
  }

  return best;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Header({ base = '', ready = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navTheme, setNavTheme] = useState(base ? 'light' : 'dark');
  const [activeSection,  setActiveSection]  = useState('');

  // Prevents the scroll listener from overwriting the immediately-set active
  // state while a programmatic smooth-scroll is in flight.
  const scrollingRef   = useRef(false);
  const scrollTimerRef = useRef(null);
  // rAF handle so we never queue more than one measurement per frame.
  const rafRef         = useRef(null);
  // Called from the scroll listener and on resize / mount.
  // Skipped while a click-triggered scroll is running.
  const measure = useCallback(() => {
    if (scrollingRef.current) return;
    const winner = getLargestVisibleSection();
    setActiveSection(winner?.linked ? winner.id : '');
  }, []);

  // ─── Scroll to a section by id ─────────────────────────────────────────
  const scrollToSection = useCallback((id) => {
    setMobileMenuOpen(false);

    // Highlight immediately on click; unlinked targets (contact) clear it.
    const entry = SECTIONS.find((s) => s.id === id);
    setActiveSection(entry?.linked ? id : '');

    // Lock the scroll listener for up to 1 s so the smooth-scroll animation
    // cannot flicker the highlight between other sections.
    scrollingRef.current = true;
    clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      scrollingRef.current = false;
      // Re-measure after the scroll finishes so the final resting state is
      // correctly reflected if the user didn't land on a linked section.
      measure();
    }, 1000);

    const doScroll = () => {
      const el = document.getElementById(id);
      if (!el) return;
      scrollToEl(el);
      history.replaceState(null, '', `${base}#${id}`);
    };

    if (document.getElementById(id)) {
      doScroll();
    } else {
      requestAnimationFrame(doScroll);
    }
  }, [base, measure]);

  // ─── Keep the pill's theme synchronized with the hero ──────────────────
  useLayoutEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) {
      setNavTheme('light');
      return undefined;
    }

    const nav = document.querySelector('.hero-site-nav');
    let observer;
    const watchHero = () => {
      observer?.disconnect();
      const navBottom = nav?.getBoundingClientRect().bottom ?? 80;
      const heroRect = hero.getBoundingClientRect();
      setNavTheme(heroRect.top < navBottom && heroRect.bottom > 0 ? 'dark' : 'light');
      observer = new IntersectionObserver(([entry]) => {
        setNavTheme(entry.isIntersecting ? 'dark' : 'light');
      }, {
        rootMargin: `0px 0px -${Math.max(0, window.innerHeight - navBottom)}px 0px`,
        threshold: 0,
      });
      observer.observe(hero);
    };

    watchHero();
    window.addEventListener('resize', watchHero);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', watchHero);
    };
  }, [base]);

  // ─── Active-section detection — largest visible area ───────────────────
  //
  // On every scroll (and resize / mount) we measure how many pixels of each
  // section are visible in the usable viewport (below the navbar).  The section
  // with the most visible pixels is active.  This means the highlight changes
  // exactly when the incoming section covers more than half the screen, which
  // matches natural reading position at every boundary.
  //
  // We throttle the measurement to one rAF per scroll event so we never do
  // more DOM reads than the browser can paint.
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;           // already one queued this frame
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        measure();
      });
    };

    const onResize = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        measure();
      });
    };

    // Run once immediately so the initial state is correct on page load
    // and when arriving with a hash URL.
    measure();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearTimeout(scrollTimerRef.current);
    };
  }, [measure]);

  // ─── Handle browser back/forward after the page has loaded ─────────────
  useEffect(() => {
    const handleHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        scrollToEl(el);
        // Let measure() pick up the correct section after the scroll settles;
        // set immediately only if the scroll lock isn't already running.
        const entry = SECTIONS.find((s) => s.id === id);
        if (!scrollingRef.current) {
          setActiveSection(entry?.linked ? id : '');
        }
      }, 80);
    };

    window.addEventListener('popstate', handleHash);
    return () => window.removeEventListener('popstate', handleHash);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Render ────────────────────────────────────────────────────────────
  return (
    <header
      className={`hero-site-nav fixed top-0 left-0 right-0 z-[100] w-full${ready ? ' site-ready' : ''}`}
      data-theme={navTheme}
    >
      <div className="hero-site-nav-inner w-full h-[64px] flex items-center justify-between gap-4 lg:gap-6">

        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-3.5 xl:gap-4">
          <a
            href={base || '/'}
            className="flex items-center"
            aria-label="Syfinor home"
            onClick={(e) => {
              if (!base) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setActiveSection('');
                history.replaceState(null, '', '/');
              }
            }}
          >
            <span className="hero-brand-lockup" aria-hidden="true">
              <svg className="hero-logo-mark" xmlns="http://www.w3.org/2000/svg" viewBox="58 52 266 280" role="img" aria-label="Syfinor">
                <defs>
                  <linearGradient id="sy-ga" gradientUnits="userSpaceOnUse" x1="119.8" y1="69.2" x2="308.1" y2="262.9">
                    <stop offset="0.1" stopColor="#00c989"/><stop offset="0.2" stopColor="#02c489"/><stop offset="0.4" stopColor="#04b68f"/><stop offset="0.5" stopColor="#0ca797"/><stop offset="0.6" stopColor="#0f989d"/><stop offset="0.8" stopColor="#0e90a3"/><stop offset="0.9" stopColor="#1185a8"/>
                  </linearGradient>
                  <linearGradient id="sy-gb" gradientUnits="userSpaceOnUse" x1="83" y1="107.3" x2="119.3" y2="317.4">
                    <stop offset="0.1" stopColor="#68cc56"/><stop offset="0.2" stopColor="#41be6e"/><stop offset="0.4" stopColor="#2ab27a"/><stop offset="0.5" stopColor="#1ca687"/><stop offset="0.6" stopColor="#0f9e94"/><stop offset="0.8" stopColor="#0c949f"/><stop offset="0.9" stopColor="#0d94a5"/>
                  </linearGradient>
                  <linearGradient id="sy-gc" gradientUnits="userSpaceOnUse" x1="120.8" y1="235.8" x2="74" y2="284.1">
                    <stop offset="0.1" stopColor="#02aba3"/><stop offset="0.5" stopColor="#01ada8"/><stop offset="0.9" stopColor="#01ada9"/>
                  </linearGradient>
                </defs>
                <g fill="none" strokeWidth="25.6" strokeLinecap="round" strokeLinejoin="round">
                  <path className="a" pathLength="1" d="M119.8 69.2 L308.1 262.9" stroke="url(#sy-ga)"/>
                  <path className="b" pathLength="1" d="M82.9 107.5 L168.2 195.1 Q202.4 230.2 168.6 265.7 L119.4 317.5" stroke="url(#sy-gb)"/>
                  <path className="c" pathLength="1" d="M120.8 235.8 L74 284.1" stroke="url(#sy-gc)"/>
                </g>
                <circle className="d1" cx="217.2" cy="79.9" r="24.6" fill="#fdab0c"/>
                <circle className="d2" cx="287.5" cy="142.4" r="24.8" fill="#ef5d29"/>
                <circle className="d3" cx="234.2" cy="283.5" r="25.4" fill="#f25e26"/>
              </svg>
              <span className="hero-wordmark">{'Syfinor'.split('').map((letter, i) => <span key={`${letter}-${i}`} style={{ '--i': i }}>{letter}</span>)}</span>
            </span>
          </a>
        </div>

        {/* Desktop nav links + Contact button */}
        <div className="hero-desktop-nav hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={`${base}#${link.id}`}
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }
                }}
                className={`group relative text-[14.5px] xl:text-[15.5px] 2xl:text-[16px] font-medium whitespace-nowrap transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-[#00B89F] font-semibold'
                    : 'text-[#1A2742] hover:text-[#00B89F]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#FF6B35] transition-all duration-200 pointer-events-none ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}

          {/* Contact pill — scrolls to #contact, never highlighted */}
          <a
            href={`${base}#contact`}
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                e.preventDefault();
                scrollToSection('contact');
              }
            }}
            className="inline-flex items-center justify-center gap-2 h-[40px] xl:h-[44px] px-5 xl:px-7 rounded-full text-[14px] xl:text-[15px] font-medium text-white whitespace-nowrap flex-shrink-0 bg-gradient-to-r from-[#00A396] via-[#00B89F] to-[#00C9BC] hover:from-[#00B3A4] hover:via-[#00C4AA] hover:to-[#00D9CC] shadow-[0_4px_16px_rgba(0,184,159,0.30)] hover:shadow-[0_6px_22px_rgba(0,184,159,0.46)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="hero-menu-toggle lg:hidden p-2 rounded-lg text-[#1A2742] hover:bg-slate-100 transition-colors"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="hero-site-nav-drawer lg:hidden px-5 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={`${base}#${link.id}`}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                  e.preventDefault();
                  scrollToSection(link.id);
                }
              }}
              className={`block py-2 text-[15px] font-medium border-b border-slate-100/80 transition-colors ${
                activeSection === link.id
                  ? 'text-[#00B89F] font-semibold'
                  : 'text-[#1A2742] hover:text-[#00B89F]'
              }`}
              aria-current={activeSection === link.id ? 'page' : undefined}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={`${base}#contact`}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                  e.preventDefault();
                  scrollToSection('contact');
                }
              }}
              className="inline-flex items-center justify-center gap-2.5 w-full text-center px-6 py-3 rounded-full text-[15px] font-medium text-white bg-gradient-to-r from-[#00A396] to-[#00C9BC] shadow-[0_3px_12px_rgba(0,184,159,0.25)] transition-all duration-300"
            >
              <span>Contact</span>
              <ArrowRight className="w-4 h-4 stroke-[2.2]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
