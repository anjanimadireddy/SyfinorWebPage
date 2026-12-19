import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, Globe2, Headphones } from 'lucide-react';
import CapabilityMarquee from './CapabilityMarquee.jsx';

const CHAPTERS = [
  { lines: [<>Powering Smarter</>, <><span className="hero-teal">Financial</span> <span className="hero-orange">Decisions</span></>], subtitle: 'Syfinor delivers cutting-edge banking technology and consulting services — empowering institutions to navigate complexity with confidence, speed, and precision.' },
  { lines: [<>See every system.</>, <><span className="hero-teal">Fix</span> <span className="hero-teal">it</span> <span className="hero-orange">first.</span></>], subtitle: 'SyWatch monitors your on-prem banking infrastructure around the clock, so your team knows about a problem before your customers do.' },
  { lines: [<>Plan to go-live,</>, <><span className="hero-teal">we've done it</span> <span className="hero-orange">before.</span></>], subtitle: 'Banking technology implementation handled by specialists with 15+ years of experience, from first plan to final go-live.' },
  { lines: [<>Delivered across</>, <><span className="hero-teal">Africa</span> · <span className="hero-teal">Asia</span> · <span className="hero-orange">Latin America</span></>], subtitle: '15+ years of banking technology experience across 3+ continents, with 24/7 operational support.' },
];
const PHOTOS = ['build', 'monitor', 'comply', 'reach'];
const CHAPTER_MS = 4200;

function Stat({ icon: Icon, value, number, suffix, label, orange = false }) {
  return <div className="hero-stat"><span className={`hero-stat-icon${orange ? ' orange' : ''}`}><Icon size={21} /></span><span><b data-n={number} data-s={suffix}>{value}</b><small>{label}</small></span></div>;
}

function ChapterCopy({ chapter, className = '' }) {
  const item = CHAPTERS[chapter];
  const Heading = chapter === 0 ? 'h1' : 'h2';
  return <div className={`hero-copy-layer ${className}`}>
    <Heading className={chapter === 3 ? 'hero-small' : ''}>
      {item.lines.map((line, i) => <span className="hero-line" style={{ '--i': i }} key={`${chapter}-${i}`}><span>{line}</span></span>)}
    </Heading>
    <p>{item.subtitle}</p>
  </div>;
}

export default function Hero({ ready = false }) {
  const rootRef = useRef(null);
  const chapterRef = useRef(-1);
  const timerRef = useRef(null);
  const outgoingTimerRef = useRef(null);
  const [chapter, setChapter] = useState(-1);
  const [outgoing, setOutgoing] = useState(null);
  const [heroIn, setHeroIn] = useState(false);
  const [years, setYears] = useState(0);
  const [continents, setContinents] = useState(0);
  const [support, setSupport] = useState(0);
  const [planPhotoLoaded, setPlanPhotoLoaded] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let mounted = true;
    let countFrame = 0;
    let readyFrameA = 0;
    let readyFrameB = 0;
    let countStartTimer = null;
    const startCountUp = () => {
      const start = performance.now();
      const update = (now) => {
        if (!mounted) return;
        const p = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setYears(Math.round(15 * eased));
        setContinents(Math.round(3 * eased));
        setSupport(Math.round(24 * eased));
        if (p < 1) countFrame = requestAnimationFrame(update);
      };
      countFrame = requestAnimationFrame(update);
    };

    document.body.classList.remove('ready', 'hero-in');
    if (!ready) return undefined;

    if (reduced.matches) {
      setHeroIn(true);
      document.body.classList.add('ready', 'hero-in');
      rootRef.current.classList.add('ready', 'hero-in');
      chapterRef.current = 0;
      setChapter(0);
      setYears(15);
      setContinents(3);
      setSupport(24);
    } else {
      // The splash signals readiness only after its fade has finished. Activate
      // the first topic now so its normal enter transition is guaranteed to run.
      readyFrameA = requestAnimationFrame(() => {
        readyFrameB = requestAnimationFrame(() => document.body.classList.add('ready'));
      });
      rootRef.current.classList.add('ready', 'hero-in');
      document.body.classList.add('hero-in');
      setHeroIn(true);
      selectChapter(0, true);
      countStartTimer = setTimeout(startCountUp, 800);
    }

    function scheduleNext(delay) {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (mounted && !reduced.matches) selectChapter((chapterRef.current + 1) % CHAPTERS.length, true);
      }, delay);
    }
    function selectChapter(next, restart = true) {
      if (next === chapterRef.current) {
        if (restart && document.body.classList.contains('hero-in') && !reduced.matches) {
          scheduleNext(CHAPTER_MS);
        }
        return;
      }
      if (chapterRef.current >= 0) {
        clearTimeout(outgoingTimerRef.current);
        setOutgoing(chapterRef.current);
        outgoingTimerRef.current = setTimeout(() => setOutgoing(null), 520);
      }
      chapterRef.current = next;
      if (next === 2) setPlanPhotoLoaded(true);
      setChapter(next);
      if (restart && document.body.classList.contains('hero-in') && !reduced.matches) {
        scheduleNext(CHAPTER_MS);
      }
    }
    const onMotionChange = () => {
      if (reduced.matches) {
        clearTimeout(timerRef.current);
        clearTimeout(countStartTimer);
        cancelAnimationFrame(countFrame);
        document.body.classList.add('ready', 'hero-in');
        rootRef.current.classList.add('ready', 'hero-in');
        setHeroIn(true);
        chapterRef.current = 0;
        setChapter(0);
        setYears(15);
        setContinents(3);
        setSupport(24);
      } else if (document.body.classList.contains('hero-in')) {
        scheduleNext(CHAPTER_MS);
      }
    };
    reduced.addEventListener?.('change', onMotionChange);
    return () => {
      mounted = false;
      clearTimeout(timerRef.current);
      clearTimeout(outgoingTimerRef.current);
      clearTimeout(countStartTimer);
      cancelAnimationFrame(countFrame);
      cancelAnimationFrame(readyFrameA);
      cancelAnimationFrame(readyFrameB);
      reduced.removeEventListener?.('change', onMotionChange);
      document.body.classList.remove('ready', 'hero-in');
      rootRef.current?.classList.remove('ready', 'hero-in');
    };
  }, [ready]);

  return <section ref={rootRef} id="hero" className="hero-section hero-reference" aria-label="Syfinor banking solutions">
    <div className="hero-photos" aria-hidden="true">{PHOTOS.map((photo, i) => <div key={photo} data-photo={photo} className={`hero-photo${chapter === i ? ' active' : ''}${photo === 'comply' && planPhotoLoaded ? ' plan-photo-loaded' : ''}`} />)}</div>
    <div className="hero-main">
      <div className="hero-content">
        <div className="hero-chip hero-intro-item"><b>ORACLE</b><span><strong>Partner</strong> · FLEXCUBE implementation specialists</span></div>
        <div className="hero-eyebrow hero-intro-item"><i/><span>Intelligent <em>Financial Solutions</em></span></div>
        <div className="hero-copy chaps" id={chapter >= 0 ? `hero-chapter-${chapter}` : 'hero-chapter'}>
          {CHAPTERS.map((_, index) => {
            const className = index === chapter
              ? (heroIn ? 'is-entering' : 'is-intro-hidden')
              : index === outgoing ? 'is-out' : 'is-intro-hidden';
            return <ChapterCopy key={index} chapter={index} className={`chap ${className}`} />;
          })}
        </div>
        <div className="hero-facts hero-intro-item">
          <Stat icon={CalendarDays} value={`${years}+`} number="15" suffix="+" label="Years of Banking Tech Experience" />
          <Stat icon={Globe2} value={`${continents}+`} number="3" suffix="+" label="Continents Served" />
          <Stat icon={Headphones} value={support === 24 ? '24/7' : `${support}/7`} number="24" suffix="/7" label="Operational Support Coverage" orange />
        </div>
      </div>
      <div className="hero-ticker-wrap">
        <div className="hero-ticker hero-intro-item"><CapabilityMarquee /></div>
      </div>
    </div>
  </section>;
}
