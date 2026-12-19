import React, { useRef, useEffect } from 'react';
import {
  Zap,
  GraduationCap,
  Wrench,
  UserCheck,
  Headphones,
  CheckCircle2,
  Clock,
  Activity
} from 'lucide-react';

// Reads --nav-height from the root, same helper used by Header.jsx
function getNavHeight() {
  return parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '80',
    10,
  );
}

export default function HowWeSupportYou() {
  const sectionRef      = useRef(null);
  const slaColRef       = useRef(null);   // the right grid column
  const slaCardRef      = useRef(null);   // the inner SLA card (gets pinned)
  const slaSpacerRef    = useRef(null);   // invisible spacer that holds column height when card is fixed

  /* ─── JS sticky pin ──────────────────────────────────────────────────────
     Why JS instead of CSS position:sticky?
     CSS sticky silently fails when any ancestor between the sticky element
     and the scroll root has overflow set to anything other than visible —
     even overflow-x or overflow-y.  Tracing that chain across every section
     and animation wrapper is fragile; JS pinning is robust and
     straightforward.

     Algorithm on every scroll / resize / load:
       - pinOffset   = navHeight + 20 px gap below the navbar
       - colTop      = column's absolute Y position on the page

       Three zones (all in absolute scroll-Y coords):
         1. Above:  pin point hasn't reached the column top yet
                    → card in normal flow; spacer hidden
         2. Pinned: pin point is inside the column's scroll range
                    → card fixed below navbar; spacer shows to hold column height
         3. Bottomed: card's bottom would exit the column
                    → card absolute at max top inside column; spacer hidden

     Mobile (≤ 768px): skip the whole thing; columns stack vertically.
  ──────────────────────────────────────────────────────────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const slaCol  = slaColRef.current;
    const slaCard = slaCardRef.current;
    const spacer  = slaSpacerRef.current;
    if (!section || !slaCol || !slaCard || !spacer) return;

    // The column is the positioning context for the "bottomed" absolute state.
    slaCol.style.position = 'relative';

    function pin() {
      // Disable pinning on mobile / tablet — columns stack, no pinning needed
      if (window.innerWidth <= 768) {
        slaCard.style.cssText = '';
        spacer.style.cssText  = 'display:none;';
        return;
      }

      const pinOffset   = getNavHeight() + 20;          // px from top of viewport
      const scrollY     = window.scrollY;
      const cardH       = slaCard.offsetHeight;
      const colW        = slaCol.offsetWidth;

      // Measure fresh each call — layout shifts on resize
      // Note: when card is fixed, colRect still reflects the column's layout position
      // because the spacer is holding the column height.
      const colRect   = slaCol.getBoundingClientRect();
      const colTop    = scrollY + colRect.top;           // absolute page Y of column top

      // Pin point: absolute Y where the card's top edge would sit when fixed
      const pinAbsY = scrollY + pinOffset;

      // ── Zone 1: above — pin hasn't reached column yet ─────────────────
      if (pinAbsY < colTop) {
        slaCard.style.cssText = 'position:relative;top:auto;';
        spacer.style.cssText  = 'display:none;';
        return;
      }

      // Max travel: the card cannot go below the bottom of the column
      const maxTopInCol = slaCol.offsetHeight - cardH;

      // ── Zone 3: bottomed — lock card at bottom of column ─────────────
      if (pinAbsY - colTop >= maxTopInCol) {
        slaCard.style.cssText =
          `position:absolute;top:${Math.max(0, maxTopInCol)}px;width:${colW}px;left:0;`;
        spacer.style.cssText = 'display:none;';
        return;
      }

      // ── Zone 2: pinned — fixed just below the navbar ──────────────────
      // Show the spacer so the column doesn't collapse when card leaves flow.
      spacer.style.cssText  = `display:block;height:${cardH}px;width:${colW}px;`;
      slaCard.style.cssText =
        `position:fixed;top:${pinOffset}px;width:${colW}px;left:${colRect.left}px;z-index:10;`;
    }

    // Recalculate on scroll, resize, and initial load
    window.addEventListener('scroll', pin, { passive: true });
    window.addEventListener('resize', pin, { passive: true });
    pin(); // run immediately on mount

    return () => {
      window.removeEventListener('scroll', pin);
      window.removeEventListener('resize', pin);
      if (slaCard) slaCard.style.cssText = '';
      if (spacer)  spacer.style.cssText  = 'display:none;';
      if (slaCol)  slaCol.style.position = '';
    };
  }, []);

  const supportItems = [
    {
      title: 'Onboarding & Implementation',
      description:
        'Structured deployment covering system architecture, environment configuration, platform integration, and guided rollout across every phase of the project lifecycle.',
      icon: Zap,
    },
    {
      title: 'Training & Knowledge Transfer',
      description:
        'Comprehensive programs for technical and business teams — guided workshops, documentation, and hands-on sessions to build lasting internal capability.',
      icon: GraduationCap,
    },
    {
      title: 'Technical Support',
      description:
        'Responsive assistance for integration issues, production incidents, and performance optimization — keeping your systems stable and operations continuous.',
      icon: Wrench,
    },
    {
      title: 'Dedicated Account Management',
      description:
        'Professionals who understand your technology landscape and strategic goals — reviewing performance, planning enhancements, and aligning initiatives with business objectives.',
      icon: UserCheck,
    },
    {
      title: '24/7 Operations Support',
      description:
        'Around-the-clock operational support for mission-critical banking environments — monitoring, incident resolution, and coordination for uninterrupted operations.',
      icon: Headphones,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="support"
      className="bg-[#0F1A2E] text-white py-10 sm:py-12 lg:py-14 border-b border-[#243552]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <div className="text-[12px] font-bold tracking-[0.2em] text-[#00B89F] uppercase mb-1.5">
            CLIENT SUPPORT
          </div>
          <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold text-white tracking-tight mb-2">
            How We Support You
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#AAB6C8] leading-relaxed">
            From onboarding to ongoing operations, our dedicated support teams are with you every step of the way.
          </p>
        </div>

        {/* ── Two-Column Grid ──────────────────────────────────────────────────
             Left  (7 cols): five stacked service cards
             Right (5 cols): SLA card column — JS pinning is applied to the
                             inner card via slaCardRef; the column itself is
                             position:relative (set in the effect) so the
                             absolute "bottomed" state resolves correctly.
             No items-start: both columns stretch to the same row height so
             the card has the full column height as its travel range.
        ──────────────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Left Column — five service cards */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-3.5">
            {supportItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-[#EAF6FF] border border-[#C2E3F5] rounded-xl p-3.5 sm:p-4 text-[#1A2742] flex items-start gap-3.5 shadow-xs hover:border-[#00D9D0] hover:shadow-[0_0_8px_rgba(0,217,208,0.20),0_0_20px_rgba(0,217,208,0.12)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#BCE1F5] flex items-center justify-center text-[#00B89F] flex-shrink-0 shadow-2xs mt-0.5 transition-all duration-300 ease-in-out group-hover:border-[#00D9D0] group-hover:shadow-[0_0_8px_rgba(0,217,208,0.25)]">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#1A2742] mb-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#3D5070] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column — SLA card column (position:relative set by effect) */}
          <div ref={slaColRef} className="lg:col-span-5">
            {/* Invisible spacer — shown only when card is position:fixed so the
                column doesn't collapse and lose its height for the pin range. */}
            <div ref={slaSpacerRef} style={{ display: 'none' }} aria-hidden="true" />

            {/* SLA card — pinning managed by the JS effect via slaCardRef */}
            <div
              ref={slaCardRef}
              className="bg-[#EAF6FF] border border-[#C2E3F5] rounded-2xl p-4 sm:p-5 text-[#1A2742] shadow-md relative hover:border-[#00D9D0] hover:shadow-[0_0_10px_rgba(0,217,208,0.22),0_0_24px_rgba(0,217,208,0.14),0_8px_24px_rgba(15,26,46,0.10)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out"
            >
              {/* Top accent bar */}
              <div className="w-12 h-1 bg-[#00B89F] rounded-full mb-3" />

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A2742] tracking-tight leading-tight mb-0.5">
                Enterprise–Grade
              </h3>
              <div className="text-lg sm:text-xl font-extrabold text-[#00B89F] tracking-tight mb-2.5">
                Service Level Agreements
              </div>

              <p className="text-[13px] text-[#345A6C] leading-relaxed mb-4 font-normal">
                We back our commitments with clearly defined SLAs tailored to mission-critical banking operations — so you always know what to expect.
              </p>

              {/* 2×2 SLA metric cards */}
              <div className="grid grid-cols-2 gap-3">
                {/* 99.9% Uptime */}
                <div className="bg-white border border-[#C2E3F5] rounded-xl p-3 shadow-2xs hover:border-[#00D9D0] hover:shadow-[0_0_8px_rgba(0,217,208,0.20),0_0_16px_rgba(0,217,208,0.12)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF6FF] flex items-center justify-center text-[#00B89F] mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-[#1A2742] tracking-tight">99.9%</div>
                  <div className="text-[11.5px] font-medium text-[#56657A] mt-0.5">Target Uptime SLA</div>
                </div>

                {/* <4hr Critical */}
                <div className="bg-white border border-[#C2E3F5] rounded-xl p-3 shadow-2xs hover:border-[#00D9D0] hover:shadow-[0_0_8px_rgba(0,217,208,0.20),0_0_16px_rgba(0,217,208,0.12)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out">
                  <div className="w-7 h-7 rounded-lg bg-[#FFF2EC] flex items-center justify-center text-[#FF6B35] mb-1.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-[#FF6B35] tracking-tight">&lt;4hr</div>
                  <div className="text-[11.5px] font-medium text-[#56657A] mt-0.5">Critical Response</div>
                </div>

                {/* <24hr Standard */}
                <div className="bg-white border border-[#C2E3F5] rounded-xl p-3 shadow-2xs hover:border-[#00D9D0] hover:shadow-[0_0_8px_rgba(0,217,208,0.20),0_0_16px_rgba(0,217,208,0.12)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF6FF] flex items-center justify-center text-[#00B89F] mb-1.5">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-[#1A2742] tracking-tight">&lt;24hr</div>
                  <div className="text-[11.5px] font-medium text-[#56657A] mt-0.5">Standard Response</div>
                </div>

                {/* 24/7 Coverage */}
                <div className="bg-white border border-[#C2E3F5] rounded-xl p-3 shadow-2xs hover:border-[#00D9D0] hover:shadow-[0_0_8px_rgba(0,217,208,0.20),0_0_16px_rgba(0,217,208,0.12)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-300 ease-in-out">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF6FF] flex items-center justify-center text-[#00B89F] mb-1.5">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-[#1A2742] tracking-tight">24/7</div>
                  <div className="text-[11.5px] font-medium text-[#56657A] mt-0.5">Support Coverage</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
