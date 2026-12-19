import React from 'react';
import { Linkedin } from 'lucide-react';
const syfinorLogoWhite = '/assets/logo/syfinor-logo-white.png';

export default function Footer() {
  return (
    <footer className="bg-[#0F1A2E] text-white pt-8 pb-6 border-t border-[#243552]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Top Tier: Logo, Mission, Partner Badge, Social Icons */}
        <div className="flex flex-col min-[900px]:flex-row items-center justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#243552]">
          {/* Logo & Brief Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <img
              src={syfinorLogoWhite}
              alt="Syfinor"
              className="h-8 sm:h-10 w-auto object-contain flex-shrink-0"
            />
            <div className="hidden sm:block w-[1px] h-6 bg-[#2E4266] flex-shrink-0" />
            <p className="text-[12px] sm:text-[12.5px] text-[#8A9AB2] max-w-[280px] sm:max-w-sm leading-relaxed">
              Intelligent financial solutions for forward-thinking organizations. Empowering decisions, accelerating growth.
            </p>
          </div>

          {/* Center Oracle Badge */}
          <div className="flex items-center">
            <div className="hero-chip footer-oracle-badge" aria-label="Oracle Partner · FLEXCUBE implementation specialists">
              <b>ORACLE</b>
              <span><strong>Partner</strong> · FLEXCUBE implementation specialists</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/company/syfinor-technologies/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#1A2742] border border-[#2E4266] flex items-center justify-center text-[#8A9AB2] hover:text-[#00B89F] hover:border-[#00B89F] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Middle Tier: Horizontal Categorized Links (as seen in screenshot) */}
        <div className="py-5 sm:py-6 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 sm:gap-6 text-[13px] border-b border-[#243552]">
          {/* COMPANY */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="text-[11px] font-bold text-[#00B89F] uppercase tracking-wider whitespace-nowrap">
              COMPANY
            </span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#93A3BA]">
              <a href="/#about" className="hover:text-white transition-colors whitespace-nowrap">
                Mission & Vision
              </a>
              <a href="/#global-reach" className="hover:text-white transition-colors whitespace-nowrap">
                Global Reach
              </a>
            </div>
          </div>

          {/* PLATFORM */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="text-[11px] font-bold text-[#00B89F] uppercase tracking-wider whitespace-nowrap">
              PLATFORM
            </span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#93A3BA]">
              <a href="/#products" className="hover:text-white transition-colors whitespace-nowrap">
                Products
              </a>
              <a href="/#services" className="hover:text-white transition-colors whitespace-nowrap">
                Services
              </a>
              <a href="/#support" className="hover:text-white transition-colors whitespace-nowrap">
                Support
              </a>
            </div>
          </div>

          {/* LEGAL */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="text-[11px] font-bold text-[#00B89F] uppercase tracking-wider whitespace-nowrap">
              LEGAL
            </span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#93A3BA]">
              <a href="/privacy/" className="hover:text-white transition-colors whitespace-nowrap">
                Privacy Policy
              </a>
              <a href="/terms/" className="hover:text-white transition-colors whitespace-nowrap">
                Terms of Use
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Copyright & Tagline */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-[12px] text-[#8A9AB2]">
          <p>© {new Date().getFullYear()} Syfinor Technologies Private Limited. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 font-medium text-[#00B89F]/80">
            | Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
