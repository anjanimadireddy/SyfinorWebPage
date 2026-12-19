import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './ToolsTechnology.css';

const SERVICES = [
  {
    category: 'core',
    tag: 'Core Banking',
    title: 'FLEXCUBE Implementation & Customization',
    description: 'End-to-end Oracle FLEXCUBE deployment, customization, and integration. From environment setup and data migration to SOA/REST integrations and payment configurations (SWIFT MT/MX, ISO 20022, ACH, RTGS).',
    icon: <><path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6H2z" /></>,
  },
  {
    category: 'compliance',
    tag: 'Compliance',
    title: 'Sanction Screening Services',
    description: 'End-to-end sanction screening for payments and customers, covering real-time cross-border and domestic transactions through Oracle Banking Payments (OBPM). Includes AML integration, configurable screening rules, and audit-ready reporting.',
    icon: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M12 8v4.5M12 15.5v.01" /></>,
  },
  {
    category: 'support',
    tag: 'Managed Services',
    title: 'Managed Service Support',
    description: 'Ongoing managed support for live banking environments — covering incident management, L2/L3 production issue resolution, proactive health checks, patch coordination, and SLA-backed response for Oracle FLEXCUBE and OBPM systems.',
    icon: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  },
  {
    category: 'augmentation',
    tag: 'Resource Augmentation',
    title: 'Resource Augmentation',
    description: 'We provide experienced Oracle FLEXCUBE consultants, technical developers, functional specialists, and integration experts to strengthen your teams, support project requirements, and ensure smooth project delivery.',
    icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  },
  {
    category: 'training',
    tag: 'Training',
    title: 'Training & Knowledge Transfer',
    description: 'Structured training programs tailored for both technical teams and business users — covering Oracle FLEXCUBE operations, customization frameworks, integration patterns, and payment processing. Delivered on-site or remotely.',
    icon: <><path d="M2 9l10-5 10 5-10 5L2 9z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" /></>,
  },
];

const FILTERS = [
  { label: 'All Services', category: 'all' },
  { label: 'Core Banking', category: 'core' },
  { label: 'Compliance', category: 'compliance' },
  { label: 'Managed Services', category: 'support' },
  { label: 'Resource Augmentation', category: 'augmentation' },
  { label: 'Training', category: 'training' },
];

export default function ToolsTechnology() {
  const rootRef = useRef(null);
  const tabsRef = useRef(null);
  const pillRef = useRef(null);
  const tabRefs = useRef([]);
  const cardRefs = useRef([]);
  const filterTimerRef = useRef(null);
  const flipFrameRef = useRef(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [displayFilter, setDisplayFilter] = useState('all');
  const [hotCategory, setHotCategory] = useState('');

  const movePill = useCallback(() => {
    const tab = tabRefs.current[FILTERS.findIndex(({ category }) => category === activeFilter)];
    const pill = pillRef.current;
    if (!tab || !pill) return;
    Object.assign(pill.style, {
      left: `${tab.offsetLeft}px`,
      top: `${tab.offsetTop}px`,
      width: `${tab.offsetWidth}px`,
      height: `${tab.offsetHeight}px`,
    });
  }, [activeFilter]);

  useLayoutEffect(() => {
    movePill();
    const resizeObserver = tabsRef.current && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(movePill)
      : null;
    if (resizeObserver && tabsRef.current) resizeObserver.observe(tabsRef.current);
    window.addEventListener('resize', movePill);
    document.fonts?.ready.then(movePill);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', movePill);
    };
  }, [movePill]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const revealItems = [...root.querySelectorAll('.svc-reveal')];
    const cards = [...root.querySelectorAll('.svc-card')];

    // The page always starts in the All Services state. Clear any stale state
    // left by a prior mount before reveal styles are enabled.
    cards.forEach((card) => {
      card.hidden = false;
      card.classList.remove('svc-out');
    });

    const revealAll = () => {
      root.classList.remove('is-js');
      revealItems.forEach((item) => item.classList.add('svc-in'));
      root.querySelector('.svc-rail')?.classList.add('svc-drawn');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealAll();
      return undefined;
    }

    let observer;
    try {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('svc-in');
          if (entry.target.classList.contains('svc-rail')) entry.target.classList.add('svc-drawn');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });

      revealItems.forEach((item) => observer.observe(item));
      root.classList.add('is-js');
    } catch {
      observer?.disconnect();
      revealAll();
      return undefined;
    }

    // Safety net: content must never stay invisible. If any reveal element has
    // not been marked as intersecting within a few seconds, show everything.
    const safety = setTimeout(() => {
      revealItems.forEach((item) => item.classList.add('svc-in'));
    }, 3000);

    return () => {
      clearTimeout(safety);
      observer.disconnect();
      root.classList.remove('is-js');
    };
  }, []);

  useEffect(() => () => {
    clearTimeout(filterTimerRef.current);
    cancelAnimationFrame(flipFrameRef.current);
  }, []);

  const selectFilter = (category) => {
    clearTimeout(filterTimerRef.current);
    cancelAnimationFrame(flipFrameRef.current);
    setHotCategory('');
    setActiveFilter(category);

    const shouldShow = (index) => category === 'all' || SERVICES[index].category === category;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stage 1 — fade out cards that are visible now but will be filtered away.
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      card.classList.toggle('svc-out', !shouldShow(index) && !card.hidden);
    });

    // Stage 2 — swap the hidden set, then FLIP the survivors and reconcile.
    filterTimerRef.current = setTimeout(() => {
      const firstRects = new Map();
      cardRefs.current.forEach((card, index) => {
        if (card && shouldShow(index) && !card.hidden) firstRects.set(card, card.getBoundingClientRect());
      });

      setDisplayFilter(category);

      flipFrameRef.current = requestAnimationFrame(() => {
        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          if (!shouldShow(index)) {
            card.classList.remove('svc-out');
            return;
          }
          if (!firstRects.has(card)) {
            // Newly un-hidden card: fade it in instead of popping.
            card.classList.add('svc-out');
            requestAnimationFrame(() => card.classList.remove('svc-out'));
            return;
          }
          const first = firstRects.get(card);
          const last = card.getBoundingClientRect();
          if (!reduced) {
            const dx = first.left - last.left;
            const dy = first.top - last.top;
            if (dx || dy) card.animate(
              [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }],
              { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' },
            );
          }
          card.classList.remove('svc-out');
        });
      });
    }, 260);
  };

  return (
    <section id="services" ref={rootRef} className="svc-offer" data-view={activeFilter === 'all' ? 'all' : 'one'}>
      <div className="svc-shell">
        <p className="svc-eyebrow svc-reveal" style={{ '--svc-delay': '0s' }}>What we offer</p>
        <h2 className="svc-title svc-reveal" style={{ '--svc-delay': '.08s' }}>End-to-End Banking Services</h2>
        <p className="svc-sub svc-reveal" style={{ '--svc-delay': '.16s' }}>From core banking implementation to managed support and team training — Syfinor covers the full service lifecycle for financial institutions running Oracle banking platforms.</p>

        <div className="svc-tabs svc-reveal" ref={tabsRef} role="tablist" aria-label="Filter services" style={{ '--svc-delay': '.24s' }}>
          <span className="svc-pill" ref={pillRef} aria-hidden="true" />
          {FILTERS.map(({ label, category }, index) => (
            <button
              key={category}
              ref={(element) => { tabRefs.current[index] = element; }}
              className={`svc-tab${activeFilter === category ? ' svc-on' : ''}`}
              type="button"
              role="tab"
              aria-selected={activeFilter === category}
              onClick={() => selectFilter(category)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="svc-grid">
          {SERVICES.map((service, index) => (
            <article
              className={`svc-card${hotCategory === service.category ? ' svc-hot' : ''}`}
              data-cat={service.category}
              hidden={displayFilter !== 'all' && displayFilter !== service.category}
              key={service.category}
              ref={(element) => { cardRefs.current[index] = element; }}
              style={{ '--i': index }}
              onPointerEnter={() => setHotCategory(service.category)}
              onPointerLeave={() => setHotCategory('')}
            >
              <div className="svc-head">
                <span className="svc-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{service.icon}</svg></span>
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              <span className="svc-tag">{service.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
