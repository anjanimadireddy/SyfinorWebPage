import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Network,
  ArrowLeftRight
} from 'lucide-react';
import SyNotifyCard from './SyNotifyCard.jsx';
import ComingSoonProducts from './ComingSoonProducts.jsx';
import './Products.css';

export default function Products() {
  return (
    <section
      id="products"
      className="bg-[#0F1A2E] text-white pt-9 pb-12 border-b border-[#243552] relative overflow-hidden group/products"
    >
      {/* 1. Subtle Outer Edge Decorations */}
      {/* Top-Left corner flowing cyan wave lines */}
      <svg
        className="absolute top-0 left-0 w-[320px] sm:w-[440px] h-[220px] sm:h-[280px] pointer-events-none opacity-25 z-0"
        viewBox="0 0 450 280"
        fill="none"
      >
        <path
          d="M0,80 C120,40 220,90 320,160 C380,200 420,240 450,280"
          stroke="#00D9D0"
          strokeWidth="1.2"
        />
        <path
          d="M0,120 C100,70 190,110 290,180 C350,220 400,250 430,280"
          stroke="#00D9D0"
          strokeWidth="0.8"
        />
        <circle cx="180" cy="95" r="2" fill="#00D9D0" />
      </svg>

      {/* Bottom-Left corner cyan wave curves */}
      <svg
        className="absolute bottom-0 left-0 w-[280px] sm:w-[380px] h-[180px] sm:h-[240px] pointer-events-none opacity-20 z-0"
        viewBox="0 0 380 240"
        fill="none"
      >
        <path
          d="M0,180 C80,140 160,110 240,70 C300,40 350,15 380,0"
          stroke="#00D9D0"
          strokeWidth="1"
        />
        <path
          d="M0,210 C70,170 150,135 225,95 C285,65 340,35 380,15"
          stroke="#00D9D0"
          strokeWidth="0.7"
        />
        <circle cx="160" cy="125" r="2" fill="#00D9D0" />
      </svg>

      {/* Bottom-Right corner flowing cyan wave lines */}
      <svg
        className="absolute bottom-0 right-0 w-[340px] sm:w-[480px] h-[220px] sm:h-[300px] pointer-events-none opacity-25 z-0"
        viewBox="0 0 480 300"
        fill="none"
      >
        <path
          d="M100,300 C200,260 300,210 380,140 C430,95 460,50 480,0"
          stroke="#00D9D0"
          strokeWidth="1.2"
        />
        <path
          d="M140,300 C230,265 320,225 395,160 C440,120 465,70 480,20"
          stroke="#00D9D0"
          strokeWidth="0.8"
        />
        <circle cx="340" cy="190" r="2" fill="#00D9D0" />
        <circle cx="430" cy="100" r="2" fill="#FF6B35" />
      </svg>

      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* ========================================================================= */}
        {/* 2. SECTION HEADER & TOP-RIGHT DECORATIVE FINTECH VISUAL */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-[26px]">
          {/* Top-Left Content */}
          <div className="lg:col-span-7 xl:col-span-8 max-w-2xl">
            {/* Small Eyebrow with horizontal line */}
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[12px] font-bold tracking-[0.25em] text-[#00D9D0] uppercase select-none">
                WHAT WE BUILD
              </span>
              <div className="w-10 sm:w-14 h-[1.5px] bg-[#00D9D0]" />
            </div>

            {/* Large Two-Tone Heading */}
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-tight leading-[1.15] mb-2.5">
              <span className="text-white block">Products built for</span>
              <span className="text-[#00D9D0] block">modern <span className="text-[#FF6B35]">banking</span></span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[14px] sm:text-[15px] text-[#AAB6C8] leading-relaxed font-normal max-w-xl">
              Purpose-built financial technology products for modern banking environments. Our portfolio is growing — with more solutions targeting core banking and payments on the way.
            </p>
          </div>

          {/* Top-Right Decorative Banking Tech Visual */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div
              className="relative w-[260px] max-w-full select-none transition-transform duration-500 ease-out group-hover/products:scale-[1.02] hover:scale-[1.02]"
              style={{ overflow: 'visible' }}
            >
              {/* Subtle radial cyan background glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(0, 217, 208, 0.18) 0%, rgba(15,26,46, 0) 70%)',
                }}
              />

              {/*
                viewBox="0 0 420 260"
                Center of orbits: cx=210, cy=130
                Outer orbit: rx=175, ry=78, tilt=-8deg  → dots travel here
                Inner orbit: rx=140, ry=58, tilt=-8deg  → icon badges travel here
                All paths defined in <defs> so animateMotion can mpath them.
                The ellipse path is expressed as a closed arc so animateMotion
                loops the full 360°. Path formula for a tilted ellipse via two
                arc commands that draw a full loop.
              */}
              <svg
                viewBox="0 0 420 260"
                width="100%"
                height="auto"
                fill="none"
                className="bank-orbit-svg"
                style={{ overflow: 'visible', display: 'block' }}
                aria-hidden="true"
              >
                <defs>
                  {/*
                    Inner orbit path (icon badges): rx=140, ry=58, tilt=-8deg
                    Written as two large-arc-flag=1 arcs that together form
                    a closed ellipse. animateMotion will traverse the full loop.
                    The transform rotate(-8,210,130) is NOT applied here —
                    instead we rotate the entire <g> that contains both path
                    and orbiting elements together so the mpath stays on the line.
                  */}
                  <path
                    id="innerOrbit"
                    d="M 350,130 A 140,58 0 1 0 70,130 A 140,58 0 1 0 350,130 Z"
                    transform="rotate(-8,210,130)"
                  />
                  {/*
                    Outer orbit path (dots): rx=175, ry=78, tilt=-8deg
                  */}
                  <path
                    id="outerOrbit"
                    d="M 385,130 A 175,78 0 1 0 35,130 A 175,78 0 1 0 385,130 Z"
                    transform="rotate(-8,210,130)"
                  />
                </defs>

                {/* ── Static orbit ring lines (visible dashed ellipses) ── */}
                <ellipse
                  cx="210" cy="130"
                  rx="140" ry="58"
                  stroke="#00D9D0" strokeWidth="1" strokeOpacity="0.35"
                  strokeDasharray="4 4"
                  transform="rotate(-8,210,130)"
                />
                <ellipse
                  cx="210" cy="130"
                  rx="175" ry="78"
                  stroke="#00D9D0" strokeWidth="1.2" strokeOpacity="0.45"
                  strokeDasharray="4 4"
                  transform="rotate(-8,210,130)"
                />

                {/* ── Cyan dot — travels on innerOrbit ── */}
                <g>
                  <circle cx="0" cy="0" r="3.5" fill="#00D9D0" />
                  <circle cx="0" cy="0" r="7"
                    stroke="#00D9D0" strokeWidth="1" strokeOpacity="0.4" />
                  <animateMotion dur="14s" repeatCount="indefinite" begin="-3s">
                    <mpath href="#innerOrbit" />
                  </animateMotion>
                </g>

                {/* ── Orange dot — travels on innerOrbit, opposite phase ── */}
                <g>
                  <circle cx="0" cy="0" r="3" fill="#FF6B35" />
                  <circle cx="0" cy="0" r="6"
                    stroke="#FF6B35" strokeWidth="1" strokeOpacity="0.4" />
                  <animateMotion dur="14s" repeatCount="indefinite" begin="-10s">
                    <mpath href="#innerOrbit" />
                  </animateMotion>
                </g>

                {/* ── Small accent dot — travels on innerOrbit, slow ── */}
                <g>
                  <circle cx="0" cy="0" r="2.5" fill="#00D9D0" fillOpacity="0.8" />
                  <animateMotion dur="18s" repeatCount="indefinite" begin="-5s">
                    <mpath href="#innerOrbit" />
                  </animateMotion>
                </g>

                {/* ── Shield badge — travels on outerOrbit (clears bank icon) ── */}
                {/*
                  Each orbiting group is drawn centered on (0,0).
                  animateMotion moves the element's origin along the path.
                  Badge 44×44 → offset (-22,-22).
                */}
                <g filter="drop-shadow(0 4px 12px rgba(0,217,208,0.2))">
                  <g>
                    <rect x="-22" y="-22" width="44" height="44" rx="8"
                      fill="#131F35" stroke="#00D9D0" strokeWidth="1.2" />
                    <path d="M 0,-12 L 10,-8 C 10,1 4,8 0,10 C -4,8 -10,1 -10,-8 Z"
                      fill="none" stroke="#00D9D0" strokeWidth="1.5" />
                    <path d="M -3,0 L -0.5,2.5 L 3.5,-2.5"
                      stroke="#00D9D0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <animateMotion dur="24s" repeatCount="indefinite" begin="0s">
                      <mpath href="#outerOrbit" />
                    </animateMotion>
                  </g>
                </g>

                {/* ── Card badge — travels on outerOrbit, offset -8s ── */}
                {/* Badge 48×38 → offset (-24,-19) */}
                <g filter="drop-shadow(0 4px 12px rgba(0,217,208,0.2))">
                  <g>
                    <rect x="-24" y="-19" width="48" height="38" rx="8"
                      fill="#131F35" stroke="#00D9D0" strokeWidth="1.2" />
                    <rect x="-16" y="-11" width="32" height="20" rx="3"
                      stroke="#00D9D0" strokeWidth="1.3" />
                    <line x1="-16" y1="-6" x2="16" y2="-6"
                      stroke="#00D9D0" strokeWidth="1.5" />
                    <rect x="-12" y="0" width="6" height="4" rx="1" fill="#00D9D0" />
                    <animateMotion dur="24s" repeatCount="indefinite" begin="-8s">
                      <mpath href="#outerOrbit" />
                    </animateMotion>
                  </g>
                </g>

                {/* ── Document/DB badge — travels on outerOrbit, offset -16s ── */}
                {/* Badge 42×42 → offset (-21,-21) */}
                <g filter="drop-shadow(0 4px 12px rgba(0,217,208,0.2))">
                  <g>
                    <rect x="-21" y="-21" width="42" height="42" rx="8"
                      fill="#131F35" stroke="#00D9D0" strokeWidth="1.2" />
                    <rect x="-11" y="-9" width="22" height="18" rx="2"
                      stroke="#00D9D0" strokeWidth="1.3" />
                    <line x1="-5" y1="-4" x2="5" y2="-4"
                      stroke="#00D9D0" strokeWidth="1.2" />
                    <line x1="-5" y1="0" x2="1" y2="0"
                      stroke="#00D9D0" strokeWidth="1.2" />
                    <circle cx="5" cy="0" r="1" fill="#FF6B35" />
                    <animateMotion dur="24s" repeatCount="indefinite" begin="-16s">
                      <mpath href="#outerOrbit" />
                    </animateMotion>
                  </g>
                </g>

                {/* ── Central bank icon — drawn LAST so SVG paint order puts it on top ── */}
                <g filter="drop-shadow(0 8px 20px rgba(0, 217, 208, 0.25))">
                  <rect x="170" y="75" width="80" height="85" rx="12"
                    fill="#0C1828" stroke="#00D9D0" strokeWidth="1.8" />
                  <rect x="176" y="81" width="68" height="73" rx="8"
                    fill="#16233A" stroke="#00D9D0" strokeWidth="0.8" strokeOpacity="0.4" />
                  <g transform="translate(190,95)">
                    <polygon points="20,0 38,10 2,10" fill="#00D9D0" />
                    <rect x="2" y="11" width="36" height="2.5" rx="0.5" fill="#00D9D0" />
                    <rect x="5" y="15" width="4" height="15" rx="1" fill="#00D9D0" />
                    <rect x="13.5" y="15" width="4" height="15" rx="1" fill="#00D9D0" />
                    <rect x="22.5" y="15" width="4" height="15" rx="1" fill="#00D9D0" />
                    <rect x="31" y="15" width="4" height="15" rx="1" fill="#00D9D0" />
                    <rect x="2" y="31.5" width="36" height="2.5" rx="0.5" fill="#00D9D0" />
                    <rect x="0" y="34.5" width="40" height="2.5" rx="0.5" fill="#00D9D0" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. TWO LARGE ICE BLUE PRODUCT CARDS */}
        {/* ========================================================================= */}
        <div data-products-grid className="product-grid grid grid-cols-1 min-[1000px]:grid-cols-2 gap-4 items-stretch">
          {/* --------------------------------------------------------------------- */}
          {/* LEFT CARD — SYWATCH (~58% width: lg:col-span-7) */}
          {/* --------------------------------------------------------------------- */}
          <div className="product-card bg-[#EAF6FF] border-[#BCE1F5] rounded-[22px] p-[22px] text-[#1A2742] flex flex-col justify-between shadow-[0_8px_28px_rgba(15,26,46,0.14)] relative overflow-hidden group">
            {/* Subtle internal gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EAF6FF]/40 to-[#D8EDFC]/60 pointer-events-none" />

            <div className="grid grid-cols-1 min-[1200px]:grid-cols-[minmax(0,1fr)_210px] gap-4 items-center relative z-10 flex-1">
              {/* Left Column: Icon + Text + Pill Button (md:col-span-7) */}
              <div className="min-w-0 flex flex-col justify-between h-full">
                <div>
                  {/* Icon + heading row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-14 h-14 rounded-full bg-[#D4EDFC] p-1.5 flex items-center justify-center flex-shrink-0 shadow-2xs transition-all duration-300 ease-in-out group-hover:shadow-[0_0_14px_rgba(0,217,208,0.35)]">
                      <div className="w-full h-full rounded-full bg-[#BEE5FA] p-1.5 flex items-center justify-center">
                        <div className="w-full h-full rounded-full bg-[#00D9D0] flex items-center justify-center text-[#0C1828] shadow-xs">
                          <ShieldCheck className="w-5 h-5 text-[#131F35]" />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#1A2742] leading-snug tracking-tight">
                      SyWatch
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[0.94rem] leading-[1.6] text-[#3D5070] font-normal mb-[14px]">
                    An on-premises infrastructure monitoring platform built specifically for Oracle FLEXCUBE (FCUBS) environments. SyWatch gives operations teams real-time visibility into database health, transaction throughput, and system alerts — without routing sensitive banking data through the cloud.
                  </p>
                </div>

                {/* Pill Button: MONITORING */}
                <div>
                  <span className="product-tag-pill">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>MONITORING</span>
                  </span>
                </div>
              </div>

              {/* Right Column: 3D Isometric Monitoring & Server Illustration (md:col-span-5) */}
              <div className="flex items-center justify-center h-full select-none pointer-events-none" aria-hidden="true">
                <div className="relative w-full max-w-[360px] min-[1200px]:max-w-[210px] aspect-[6/5] flex items-center justify-center transition-all duration-300 ease-in-out group-hover:brightness-[1.04]">
                  <svg
                    viewBox="0 0 240 200"
                    className="w-full h-full drop-shadow-md"
                    fill="none"
                  >
                    {/* Glowing base pedestal ellipse */}
                    <ellipse
                      cx="120"
                      cy="150"
                      rx="95"
                      ry="35"
                      fill="#BFE4FA"
                      opacity="0.6"
                    />
                    <ellipse
                      cx="120"
                      cy="150"
                      rx="75"
                      ry="26"
                      fill="#00D9D0"
                      opacity="0.25"
                    />

                    {/* Left Cylindrical Server Stack */}
                    <g transform="translate(38, 88)">
                      {/* Base shadow */}
                      <ellipse cx="14" cy="48" rx="14" ry="5.5" fill="#99D3F3" opacity="0.8" />
                      {/* Cylinder 1 (Bottom) */}
                      <path d="M 0,34 L 0,44 C 0,48 28,48 28,44 L 28,34 Z" fill="#16233A" />
                      <ellipse cx="14" cy="34" rx="14" ry="5.5" fill="#243552" />
                      <circle cx="9" cy="40" r="1.5" fill="#00D9D0" />
                      <circle cx="16" cy="40" r="1.5" fill="#00D9D0" />
                      {/* Cylinder 2 (Middle) */}
                      <path d="M 0,20 L 0,30 C 0,34 28,34 28,30 L 28,20 Z" fill="#16233A" />
                      <ellipse cx="14" cy="20" rx="14" ry="5.5" fill="#243552" />
                      <circle cx="9" cy="26" r="1.5" fill="#00D9D0" />
                      <circle cx="16" cy="26" r="1.5" fill="#00D9D0" />
                      {/* Cylinder 3 (Top) */}
                      <path d="M 0,6 L 0,16 C 0,20 28,20 28,16 L 28,6 Z" fill="#16233A" />
                      <ellipse cx="14" cy="6" rx="14" ry="5.5" fill="#2E4266" />
                      <circle cx="9" cy="12" r="1.5" fill="#00D9D0" />
                      <circle cx="16" cy="12" r="1.5" fill="#00D9D0" />
                    </g>

                    {/* Right Cylindrical Server Stack */}
                    <g transform="translate(174, 82)">
                      {/* Base shadow */}
                      <ellipse cx="15" cy="54" rx="15" ry="6" fill="#99D3F3" opacity="0.8" />
                      {/* Cylinder 1 (Bottom) */}
                      <path d="M 0,40 L 0,50 C 0,54 30,54 30,50 L 30,40 Z" fill="#16233A" />
                      <ellipse cx="15" cy="40" rx="15" ry="6" fill="#243552" />
                      <circle cx="10" cy="46" r="1.5" fill="#00D9D0" />
                      <circle cx="18" cy="46" r="1.5" fill="#00D9D0" />
                      {/* Cylinder 2 (Middle) */}
                      <path d="M 0,26 L 0,36 C 0,40 30,40 30,36 L 30,26 Z" fill="#16233A" />
                      <ellipse cx="15" cy="26" rx="15" ry="6" fill="#243552" />
                      <circle cx="10" cy="32" r="1.5" fill="#00D9D0" />
                      <circle cx="18" cy="32" r="1.5" fill="#00D9D0" />
                      {/* Cylinder 3 (Top) */}
                      <path d="M 0,12 L 0,22 C 0,26 30,26 30,22 L 30,12 Z" fill="#16233A" />
                      <ellipse cx="15" cy="12" rx="15" ry="6" fill="#2E4266" />
                      <circle cx="10" cy="18" r="1.5" fill="#00D9D0" />
                      <circle cx="18" cy="18" r="1.5" fill="#00D9D0" />
                    </g>

                    {/* Center 3D Isometric Monitoring Display Screen */}
                    <g transform="translate(68, 32)">
                      {/* Monitor Stand */}
                      <path d="M 45,95 L 57,95 L 61,114 L 41,114 Z" fill="#16233A" />
                      <ellipse cx="51" cy="114" rx="20" ry="5" fill="#0C1828" />

                      {/* Main Display Body */}
                      <rect
                        x="0"
                        y="0"
                        width="102"
                        height="96"
                        rx="7"
                        fill="#0C1828"
                        stroke="#00D9D0"
                        strokeWidth="1.5"
                      />

                      {/* Screen Display Face */}
                      <rect
                        x="5"
                        y="5"
                        width="92"
                        height="86"
                        rx="4"
                        fill="#131F35"
                      />

                      {/* Top Bar on Screen */}
                      <line x1="5" y1="18" x2="97" y2="18" stroke="#00D9D0" strokeWidth="0.8" strokeOpacity="0.4" />
                      <circle cx="12" cy="11.5" r="1.5" fill="#00D9D0" />
                      <circle cx="18" cy="11.5" r="1.5" fill="#00D9D0" opacity="0.6" />
                      <circle cx="24" cy="11.5" r="1.5" fill="#00D9D0" opacity="0.4" />

                      {/* Left Side: System Metrics & Mini Bar Chart */}
                      <rect x="10" y="24" width="22" height="2" rx="1" fill="#00D9D0" opacity="0.8" />
                      <rect x="10" y="28" width="16" height="1.5" rx="0.7" fill="#7F92AD" />

                      {/* Mini Bar Chart Bars */}
                      <rect x="10" y="44" width="3.5" height="12" rx="0.5" fill="#00D9D0" />
                      <rect x="15" y="38" width="3.5" height="18" rx="0.5" fill="#00D9D0" />
                      <rect x="20" y="48" width="3.5" height="8" rx="0.5" fill="#00D9D0" />
                      <rect x="25" y="41" width="3.5" height="15" rx="0.5" fill="#00D9D0" />
                      <rect x="30" y="35" width="3.5" height="21" rx="0.5" fill="#00D9D0" />

                      {/* Right Side: World Map Dot Grid Graphic */}
                      <g fill="#00D9D0" opacity="0.75">
                        <circle cx="48" cy="30" r="1.2" />
                        <circle cx="53" cy="28" r="1.2" />
                        <circle cx="58" cy="31" r="1.2" />
                        <circle cx="63" cy="29" r="1.2" />
                        <circle cx="68" cy="33" r="1.2" />
                        <circle cx="73" cy="30" r="1.2" />
                        <circle cx="78" cy="32" r="1.2" />
                        <circle cx="83" cy="31" r="1.2" />
                        <circle cx="88" cy="34" r="1.2" />

                        <circle cx="50" cy="36" r="1.2" />
                        <circle cx="55" cy="38" r="1.2" />
                        <circle cx="60" cy="35" r="1.2" />
                        <circle cx="65" cy="37" r="1.2" />
                        <circle cx="70" cy="36" r="1.2" />
                        <circle cx="75" cy="39" r="1.2" />
                        <circle cx="80" cy="37" r="1.2" />
                        <circle cx="85" cy="40" r="1.2" />

                        <circle cx="52" cy="43" r="1.2" />
                        <circle cx="57" cy="44" r="1.2" />
                        <circle cx="67" cy="43" r="1.2" />
                        <circle cx="72" cy="45" r="1.2" />
                        <circle cx="82" cy="46" r="1.2" />
                      </g>

                      {/* Lower Screen: Real-Time Wave Graph */}
                      <path
                        d="M 10,75 Q 25,62 40,72 T 70,68 T 92,72"
                        fill="none"
                        stroke="#00D9D0"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 10,75 Q 25,62 40,72 T 70,68 T 92,72 L 92,84 L 10,84 Z"
                        fill="url(#monitorGraphGradient)"
                        opacity="0.35"
                      />
                    </g>

                    <defs>
                      <linearGradient id="monitorGraphGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D9D0" />
                        <stop offset="100%" stopColor="#00D9D0" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* SYNOTIFY */}
          <SyNotifyCard />

          {/* TCIBAdapter */}
          <article className="product-card product-tcib-card tcib bg-[#EAF6FF] border-[#BCE1F5] rounded-[22px] p-[22px] text-[#1A2742] shadow-[0_8px_28px_rgba(15,26,46,0.14)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EAF6FF]/40 to-[#D8EDFC]/60 pointer-events-none" />
            <span className="absolute right-3 top-3 z-20 rounded-full bg-[#FF6B35] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">New</span>

            <div className="relative z-10 grid grid-cols-1 min-[1200px]:grid-cols-[minmax(0,1fr)_250px] gap-4 items-center">
              <div className="min-w-0 flex flex-col justify-center h-full">
                <div>
                  <div className="flex items-center gap-3 mb-3 pr-16">
                    <div className="w-14 h-14 rounded-full bg-[#D4EDFC] p-1.5 flex items-center justify-center flex-shrink-0 shadow-2xs transition-all duration-300 ease-in-out group-hover:shadow-[0_0_14px_rgba(0,217,208,0.35)]">
                      <div className="w-full h-full rounded-full bg-[#BEE5FA] p-1.5 flex items-center justify-center">
                        <div className="w-full h-full rounded-full bg-[#00D9D0] flex items-center justify-center shadow-xs">
                          <Network className="w-5 h-5 text-[#131F35]" />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#1A2742] leading-snug tracking-tight">TCIBAdapter</h3>
                  </div>
                  <p className="text-[0.94rem] leading-[1.6] text-[#3D5070] font-normal mb-[14px]">
                    An integration adapter that connects Oracle FLEXCUBE (FCUBS) and Oracle Banking Payments to the TCIB cross-border instant payments network across the SADC region. It handles ISO 20022 credit transfers, returns, status checks and account verification in XML or JSON, with built-in validation, duplicate detection, error-code mapping and a full audit trail for every message.
                  </p>
                  <span className="product-tag-pill"><ArrowLeftRight className="w-3.5 h-3.5" /><span>Payments</span></span>
                </div>
              </div>

              <div className="flex items-center justify-center h-full select-none pointer-events-none">
                <svg className="tcib-illustration" viewBox="0 0 470 252" role="img" aria-label="FLEXCUBE and OBPM exchanging ISO 20022 messages with SADC banks through TCIB">
                  <defs>
                    <symbol id="tcib-bank" viewBox="0 0 100 86">
                      <polygon points="50,3 97,27 3,27" strokeWidth="3" strokeLinejoin="round" style={{ fill: 'var(--bf, #14233f)', stroke: 'var(--bs, #1fd6c4)' }} />
                      <circle cx="50" cy="16" r="3.2" style={{ fill: 'var(--bs, #1fd6c4)' }} />
                      <rect x="11" y="31" width="78" height="36" rx="2" strokeWidth="3" style={{ fill: 'var(--bf, #14233f)', stroke: 'var(--bs, #1fd6c4)' }} />
                      <g style={{ fill: 'var(--bc, #1fd6c4)' }}>
                        <rect x="21" y="36" width="10" height="26" rx="2" /><rect x="37" y="36" width="10" height="26" rx="2" />
                        <rect x="53" y="36" width="10" height="26" rx="2" /><rect x="69" y="36" width="10" height="26" rx="2" />
                      </g>
                      <rect x="6" y="69" width="88" height="6" rx="1" strokeWidth="3" style={{ fill: 'var(--bf, #14233f)', stroke: 'var(--bs, #1fd6c4)' }} />
                      <rect x="1" y="77" width="98" height="7" rx="1" strokeWidth="3" style={{ fill: 'var(--bf, #14233f)', stroke: 'var(--bs, #1fd6c4)' }} />
                    </symbol>
                  </defs>

                  <ellipse cx="235" cy="176" rx="225" ry="40" fill="#cdeef1" />
                  <ellipse cx="235" cy="170" rx="168" ry="28" fill="#a9e3e8" opacity=".6" />
                  <use href="#tcib-bank" x="10" y="70" width="112" height="96" />
                  <use href="#tcib-bank" x="300" y="102" width="76" height="65" style={{ '--bf': '#4d5c6b', '--bs': '#7b8b99', '--bc': '#6c7d8c' }} />
                  <use href="#tcib-bank" x="398" y="98" width="64" height="55" style={{ '--bf': '#4d5c6b', '--bs': '#7b8b99', '--bc': '#6c7d8c' }} />
                  <use href="#tcib-bank" x="338" y="70" width="112" height="96" />

                  <circle cx="210" cy="100" r="46" fill="#1fd6c4" opacity=".14" />
                  <circle className="tc-ring" cx="210" cy="100" r="38" fill="none" stroke="#1fd6c4" strokeWidth="2" />
                  <circle cx="210" cy="100" r="32" fill="#14233f" stroke="#1fd6c4" strokeWidth="3" />
                  <text x="210" y="107" textAnchor="middle" fill="#fff" fontFamily="'Segoe UI',sans-serif" fontSize="19" fontWeight="800">TCIB</text>
                  <rect x="172" y="146" width="76" height="20" rx="10" fill="#14233f" stroke="#1fd6c4" strokeWidth="1.6" />
                  <text x="210" y="160" textAnchor="middle" fill="#fff" fontFamily="'Segoe UI',sans-serif" fontSize="10" fontWeight="700">ISO 20022</text>

                  <path className="tc-flow" d="M130 90H168" fill="none" stroke="#1fd6c4" strokeWidth="2.4" strokeLinecap="round" />
                  <polyline points="162,84 169,90 162,96" fill="none" stroke="#1fd6c4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path className="tc-flow" d="M170 112H132" fill="none" stroke="#ff6b3d" strokeWidth="2.4" strokeLinecap="round" />
                  <polyline points="138,106 131,112 138,118" fill="none" stroke="#ff6b3d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path className="tc-flow" d="M252 90H290" fill="none" stroke="#1fd6c4" strokeWidth="2.4" strokeLinecap="round" />
                  <polyline points="284,84 291,90 284,96" fill="none" stroke="#1fd6c4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path className="tc-flow" d="M292 112H254" fill="none" stroke="#ff6b3d" strokeWidth="2.4" strokeLinecap="round" />
                  <polyline points="260,106 253,112 260,118" fill="none" stroke="#ff6b3d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

                  <text className="tc-t1" x="4" y="238">FLEXCUBE · OBPM</text>
                  <text className="tc-t1" x="466" y="238" textAnchor="end">SADC banks</text>
                </svg>
              </div>
            </div>
          </article>

          {/* SYBUS */}
          <article className="product-card product-sybus-card bg-[#EAF6FF] border-[#BCE1F5] rounded-[22px] p-[22px] text-[#1A2742] shadow-[0_8px_28px_rgba(15,26,46,0.14)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EAF6FF]/40 to-[#D8EDFC]/60 pointer-events-none" />
            <span className="absolute right-3 top-3 z-20 rounded-full bg-[#FF6B35] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">New</span>
            <div className="relative z-10 grid grid-cols-1 min-[1200px]:grid-cols-[minmax(0,1fr)_250px] gap-4 items-center h-full">
              <div className="min-w-0 flex flex-col justify-center h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-full bg-[#D4EDFC] p-1.5 flex items-center justify-center flex-shrink-0 shadow-2xs transition-all duration-300 ease-in-out group-hover:shadow-[0_0_14px_rgba(0,217,208,0.35)]">
                    <div className="w-full h-full rounded-full bg-[#BEE5FA] p-1.5 flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-[#00D9D0] flex items-center justify-center shadow-xs">
                        <Network className="w-5 h-5 text-[#131F35]" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#1A2742] leading-snug tracking-tight pr-16">SyBUS</h3>
                </div>
                <div className="text-[0.94rem] leading-[1.6] text-[#3D5070] font-normal mb-[14px] space-y-2">
                  <p>SYBUS is a configuration-driven integration platform that connects enterprise applications, core banking systems, and backend services. Manage integration flows, transform and route messages across REST and SOAP, and monitor transactions through a centralized console — without writing custom Java code.</p>
                </div>
                <span className="product-tag-pill"><Network className="w-3.5 h-3.5" /><span>INTEGRATION</span></span>
              </div>

              <div className="flex items-center justify-center h-full select-none pointer-events-none" aria-hidden="true">
                <svg className="product-sybus-diagram w-full max-w-[360px] min-[1200px]:max-w-[250px] h-auto" viewBox="0 0 320 220" role="img" aria-label="SyBUS integration platform connecting databases, cloud services, core banking systems, and external applications">
                  <defs>
                    <linearGradient id="sybusFlow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#00B89F" />
                      <stop offset="1" stopColor="#00D9D0" />
                    </linearGradient>
                  </defs>
                  <g fill="none" stroke="url(#sybusFlow)" strokeWidth="2" strokeDasharray="5 5" className="animate-map-dash">
                    <path d="M98 55 C120 55 122 78 140 88" />
                    <path d="M222 55 C200 55 198 78 180 88" />
                    <path d="M98 165 C120 165 122 142 140 132" />
                    <path d="M222 165 C200 165 198 142 180 132" />
                  </g>
                  <g fill="#16233A" stroke="#00B89F" strokeWidth="1.5">
                    <rect x="12" y="32" width="86" height="46" rx="12" />
                    <rect x="222" y="32" width="86" height="46" rx="12" />
                    <rect x="12" y="142" width="86" height="46" rx="12" />
                    <rect x="222" y="142" width="86" height="46" rx="12" />
                  </g>
                  <g fill="none" stroke="#00D9D0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="35" cy="44" rx="10" ry="4" /><path d="M25 44v17c0 5 20 5 20 0V44M25 52c0 5 20 5 20 0" />
                    <path d="M251 57a12 12 0 0 1 2-24 15 15 0 0 1 27 4 10 10 0 1 1 2 20z" />
                    <path d="M28 164h20v14H28zM32 160h12M32 178v4M44 178v4" />
                    <rect x="248" y="154" width="16" height="16" rx="3" /><rect x="270" y="154" width="16" height="16" rx="3" /><path d="M264 162h6" />
                  </g>
                  <rect x="111" y="74" width="98" height="72" rx="18" fill="#0C1828" stroke="#00D9D0" strokeWidth="2" />
                  <circle cx="160" cy="95" r="10" fill="#00D9D0" opacity=".18" />
                  <path d="M154 95h12M160 89v12" stroke="#00D9D0" strokeWidth="2" strokeLinecap="round" />
                  <text x="160" y="121" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="'Plus Jakarta Sans',sans-serif">SyBUS</text>
                  <g fill="#14233F" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="'Plus Jakarta Sans',sans-serif">
                    <text x="68" y="94">DATABASE</text>
                    <text x="265" y="94">CLOUD</text>
                    <text x="68" y="204">CORE BANKING</text>
                    <text x="265" y="204">EXTERNAL APPS</text>
                  </g>
                </svg>
              </div>
            </div>
          </article>

          {/* MORE PRODUCTS COMING SOON — expands to show products in development */}
          <ComingSoonProducts />
        </div>
      </div>
    </section>
  );
}
