import React, { useEffect, useRef } from 'react';
import { Cpu, ArrowRight, Landmark, Bug, Sparkles } from 'lucide-react';

// "More Products Coming Soon" card. Clicking IN DEVELOPMENT (or the arrow) reveals the products in the pipeline.
const pipeline = [
  {
    name: 'SyFiS',
    tagline: 'Intelligent Core Banking',
    icon: Landmark,
    description:
      'A modern, microservices-based core banking platform with built-in maker-checker controls, multi-entity operations and configurable, metadata-driven screens — featuring SyFi, an embedded AI assistant for bank users.',
    tags: ['Core Banking', 'AI Assistant'],
  },
  {
    name: 'SyBugs',
    tagline: 'Client Support & Issue Tracking',
    icon: Bug,
    description:
      'A secure project and issue-tracking portal where clients and Syfinor teams log, triage and follow production issues, change requests and deliverables — with role-based client access and shared dashboards.',
    tags: ['Support Portal', 'Issue Tracking'],
  },
];

export default function ComingSoonProducts() {
  const cardRef = useRef(null);
  const panelRef = useRef(null);
  const scrollTimerRef = useRef(null);

  function set(open, { viewTransition = true, scrollIntoView = true } = {}) {
    const card = cardRef.current;
    const panel = panelRef.current;
    const grid = card?.closest('[data-products-grid]');
    if (!card || !panel || !grid) return;

    const apply = () => {
      panel.classList.toggle('open', open);
      panel.setAttribute('aria-hidden', String(!open));
      panel.toggleAttribute('inert', !open);
      grid.classList.toggle('eng', open);
      card.querySelectorAll('[aria-controls="products-in-development"]').forEach((button) => {
        button.setAttribute('aria-expanded', String(open));
        if (button.classList.contains('product-more-toggle')) {
          button.setAttribute('aria-label', open ? 'Hide products in development' : 'Show products in development');
        }
      });
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (viewTransition && !reduceMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply);
    } else {
      apply();
    }

    clearTimeout(scrollTimerRef.current);
    if (open && scrollIntoView) {
      scrollTimerRef.current = setTimeout(() => {
        if (panel.classList.contains('open')) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'end' });
      }, 450);
    }
  }

  useEffect(() => {
    const card = cardRef.current;
    const productsSection = card?.closest('#products');
    if (!card || !productsSection) return undefined;

    const close = () => set(false);
    const closeOnExit = () => set(false, { viewTransition: false, scrollIntoView: false });
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && panelRef.current?.classList.contains('open')) close();
    };
    const onNavigation = (event) => {
      if (event.target.closest?.('a[href], [role="tab"], [data-route]')) close();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) closeOnExit();
    }, { threshold: 0 });

    observer.observe(productsSection);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onNavigation, true);
    window.addEventListener('hashchange', close);
    window.addEventListener('popstate', close);

    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onNavigation, true);
      window.removeEventListener('hashchange', close);
      window.removeEventListener('popstate', close);
      clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const toggle = () => set(!panelRef.current?.classList.contains('open'));

  return (
    <div ref={cardRef} className="product-card more bg-[#EAF6FF] border-[#BCE1F5] rounded-[22px] p-[22px] text-[#1A2742] shadow-[0_8px_28px_rgba(15,26,46,0.14)] relative overflow-hidden group flex flex-col justify-center">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EAF6FF]/30 to-[#DCEEFB]/60 pointer-events-none" />
      <div className="relative z-10 grid grid-cols-1 min-[1200px]:grid-cols-[minmax(0,1fr)_210px] gap-4 items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 flex-shrink-0 rounded-full bg-[#D4EDFC] p-1.5 flex items-center justify-center shadow-2xs transition-all duration-300 ease-in-out group-hover:shadow-[0_0_14px_rgba(0,217,208,0.35)]">
              <div className="w-full h-full rounded-full bg-[#BEE5FA] p-1.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#00D9D0] flex items-center justify-center shadow-xs">
                  <Cpu className="w-5 h-5 text-[#131F35]" />
                </div>
              </div>
            </div>
            <h3 className="text-[clamp(1rem,4.1vw,1.35rem)] font-extrabold text-[#1A2742] tracking-tight whitespace-nowrap">More Products Coming Soon</h3>
          </div>
          <p className="text-[0.94rem] leading-[1.6] text-[#3D5070] font-normal mb-[14px]">
            Syfinor is actively developing additional products targeting core banking operations, integration infrastructure, and intelligent automation for financial institutions.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-expanded="false"
              aria-controls="products-in-development"
              className="product-more-status inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#FF6B35] text-[12px] font-bold tracking-wider uppercase shadow-2xs transition-all duration-300 ease-in-out cursor-pointer bg-white/80 text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white hover:shadow-[0_0_12px_rgba(255,107,53,0.35)]"
            >
              IN DEVELOPMENT
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label="Show products in development"
              aria-expanded="false"
              aria-controls="products-in-development"
              className="product-more-toggle w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#00D9D0] bg-white flex items-center justify-center text-[#00D9D0] shadow-xs hover:bg-[#00D9D0] hover:text-white hover:shadow-[0_0_12px_rgba(0,217,208,0.35)] transition-all duration-300 ease-in-out cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform duration-300" />
            </button>
          </div>
        </div>

        <svg className="w-full max-w-[360px] min-[1200px]:max-w-[210px] h-auto mx-auto select-none pointer-events-none" viewBox="0 0 250 150" fill="none" aria-hidden="true">
          <ellipse className="animate-map-dash motion-reduce:animate-none" cx="125" cy="75" rx="112" ry="52" stroke="#13d6c3" strokeOpacity=".6" strokeDasharray="4 4" />
          <rect className="animate-pulse motion-reduce:animate-none" x="87" y="37" width="76" height="76" rx="16" fill="#fff" stroke="#13d6c3" strokeWidth="1.6" />
          <path d="M125 62v26M112 75h26" stroke="#13d6c3" strokeWidth="3" strokeLinecap="round" />
          <rect x="18" y="86" width="30" height="30" rx="8" fill="#14233f" />
          <rect x="204" y="30" width="30" height="30" rx="8" fill="#14233f" />
          <circle className="animate-pulse motion-reduce:animate-none" cx="214" cy="112" r="5" fill="#ff6b3d" />
          <circle className="animate-pulse motion-reduce:animate-none" cx="40" cy="40" r="4" fill="#13d6c3" />
        </svg>
      </div>

      {/* Products in development — revealed on click */}
      <div
        ref={panelRef}
        id="products-in-development"
        className="products-development-panel relative z-10"
        aria-hidden="true"
        inert=""
      >
        <div className="products-development-inner">
          <div className="grid grid-cols-1 min-[900px]:grid-cols-2 gap-5 pt-6 border-t border-[#C9E6F5]">
            {pipeline.map(({ name, tagline, icon: Icon, description, tags }) => (
              <div key={name} className="product-pipeline-card bg-white/85 border border-[#C9E6F5] rounded-2xl p-5 sm:p-6 flex gap-4 hover:border-[#FF6B35]/60 transition-colors duration-300">
                <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-[#16233A] border border-[#00D9D0]/50 flex items-center justify-center text-[#00D9D0]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-1.5">
                    <h4 className="text-[19px] font-extrabold text-[#1A2742] tracking-tight">{name}</h4>
                    <span className="text-[12.5px] font-semibold text-[#00A39B]">{tagline}</span>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#3D5070] mb-3">{description}</p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF1EB] text-[#E4571F] text-[11px] font-bold tracking-wide uppercase">
                        <Sparkles className="w-3 h-3" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
