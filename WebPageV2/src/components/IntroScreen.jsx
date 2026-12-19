/**
 * Syfinor intro splash.
 *
 * Shows a full-screen animated intro on every page load.
 * Skipped when reduced-motion is enabled.
 *
 * Uses the exact same mark paths and colors as the nav logo, but with
 * -s suffixed gradient ids (sy-ga-s, sy-gb-s, sy-gc-s) to avoid
 * SVG id collisions with the nav's gradients.
 */

import React, { useEffect, useState } from 'react';

export default function Splash({ onStart, onDone }) {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const el = document.getElementById('sfSplash');
    if (!el) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A refresh always begins at the hero, even if the previous URL contained
    // an in-page section hash.
    if (window.location.hash) {
      history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}`);
    }
    window.scrollTo(0, 0);
    // Replay on every page load; reduced-motion remains an immediate skip.
    if (reduce) {
      setMounted(false);
      onStart?.();
      onDone?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const ease  = 'cubic-bezier(.6,.05,.2,1)';
    const easePop = 'cubic-bezier(.3,1.7,.5,1)';

    const paths = el.querySelectorAll('.sf-mark path');
    const dots  = el.querySelectorAll('.sf-mark circle');
    const dur   = [800, 900, 500];
    const delay = [150, 350, 850];

    // Strokes draw in one by one.
    paths.forEach((p, i) => {
      p.style.strokeDasharray = '1';
      p.animate(
        [
          { opacity: 0, strokeDashoffset: 1, offset: 0 },
          { opacity: 1, strokeDashoffset: 1, offset: 0.001 },
          { opacity: 1, strokeDashoffset: 0, offset: 1 },
        ],
        { duration: dur[i], delay: delay[i], easing: ease, fill: 'both' },
      );
    });

    // Dots pop in.
    dots.forEach((d, i) => {
      d.style.transformBox    = 'fill-box';
      d.style.transformOrigin = 'center';
      d.animate(
        [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 500, delay: 1000 + i * 120, easing: easePop, fill: 'both' },
      );
    });

    // "Syfinor" letters slide in.
    el.querySelectorAll('.sf-word span').forEach((s, i) => {
      s.animate(
        [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 500, delay: 1100 + i * 60, easing: 'ease-out', fill: 'both' },
      );
    });

    // Gradient line draws left-to-right.
    const line = el.querySelector('.sf-line');
    if (line) {
      line.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: 700, delay: 1500, easing: ease, fill: 'both' },
      );
    }

    // Tagline fades up.
    const tag = el.querySelector('.sf-tag');
    if (tag) {
      tag.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 500, delay: 1900, easing: 'ease-out', fill: 'both' },
      );
    }

    // Start the site only after the splash fade has completed.
    let started = false;
    let finished = false;
    function startPage() {
      if (started) return;
      started = true;
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
      onStart?.();
    }
    function finish() {
      if (finished) return;
      finished = true;
      startPage();
      setMounted(false);
      onDone?.();
    }

    const fadeTimer = setTimeout(() => {
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' });
    }, 2900);
    const finishTimer = setTimeout(finish, 3400);
    const safetyTimer = setTimeout(finish, 5000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
      clearTimeout(safetyTimer);
      document.body.style.overflow = '';
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;

  return (
    <div id="sfSplash" aria-hidden="true">
      <svg className="sf-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sf-wave-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0b4b3a" stopOpacity=".2" />
            <stop offset=".48" stopColor="#00a9a8" stopOpacity=".7" />
            <stop offset="1" stopColor="#12b6c2" stopOpacity=".55" />
          </linearGradient>
        </defs>
        <path pathLength="1" d="M0 78 C170 78 205 31 350 32 S520 99 690 58 S900 12 1080 10 S1280 25 1440 18" fill="none" stroke="url(#sf-wave-gradient)" strokeWidth="1.4" />
      </svg>
      <div className="sf-lockup">

        {/* Mark — exact nav SVG, gradient ids suffixed with -s to avoid collisions */}
        <svg className="sf-mark" xmlns="http://www.w3.org/2000/svg" viewBox="58 52 266 280" aria-hidden="true">
          <defs>
            <linearGradient id="sy-ga-s" gradientUnits="userSpaceOnUse" x1="119.8" y1="69.2" x2="308.1" y2="262.9">
              <stop offset="0.1" stopColor="#00c989"/><stop offset="0.2" stopColor="#02c489"/><stop offset="0.4" stopColor="#04b68f"/>
              <stop offset="0.5" stopColor="#0ca797"/><stop offset="0.6" stopColor="#0f989d"/><stop offset="0.8" stopColor="#0e90a3"/><stop offset="0.9" stopColor="#1185a8"/>
            </linearGradient>
            <linearGradient id="sy-gb-s" gradientUnits="userSpaceOnUse" x1="83" y1="107.3" x2="119.3" y2="317.4">
              <stop offset="0.1" stopColor="#68cc56"/><stop offset="0.2" stopColor="#41be6e"/><stop offset="0.4" stopColor="#2ab27a"/>
              <stop offset="0.5" stopColor="#1ca687"/><stop offset="0.6" stopColor="#0f9e94"/><stop offset="0.8" stopColor="#0c949f"/><stop offset="0.9" stopColor="#0d94a5"/>
            </linearGradient>
            <linearGradient id="sy-gc-s" gradientUnits="userSpaceOnUse" x1="120.8" y1="235.8" x2="74" y2="284.1">
              <stop offset="0.1" stopColor="#02aba3"/><stop offset="0.5" stopColor="#01ada8"/><stop offset="0.9" stopColor="#01ada9"/>
            </linearGradient>
          </defs>
          <g fill="none" strokeWidth="25.6" strokeLinecap="round" strokeLinejoin="round">
            <path className="a" pathLength="1" d="M119.8 69.2 L308.1 262.9" stroke="url(#sy-ga-s)"/>
            <path className="b" pathLength="1" d="M82.9 107.5 L168.2 195.1 Q202.4 230.2 168.6 265.7 L119.4 317.5" stroke="url(#sy-gb-s)"/>
            <path className="c" pathLength="1" d="M120.8 235.8 L74 284.1" stroke="url(#sy-gc-s)"/>
          </g>
          <circle className="d1" cx="217.2" cy="79.9" r="24.6" fill="#fdab0c"/>
          <circle className="d2" cx="287.5" cy="142.4" r="24.8" fill="#ef5d29"/>
          <circle className="d3" cx="234.2" cy="283.5" r="25.4" fill="#f25e26"/>
        </svg>

        {/* Text: name + gradient line + tagline */}
        <div className="sf-text">
          <div className="sf-word" aria-label="Syfinor">
            {'Syfinor'.split('').map((c, i) => <span key={i}>{c}</span>)}
          </div>
          <i className="sf-line" aria-hidden="true"/>
          <p className="sf-tag">Intelligent Financial Solutions</p>
        </div>

      </div>
    </div>
  );
}
