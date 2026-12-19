import React, { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MissionVision from './components/MissionVision.jsx';
import Products from './components/Products.jsx';
import ToolsTechnology from './components/ToolsTechnology.jsx';
import OraclePartnership from './components/OraclePartnership.jsx';
import WhereWeOperate from './components/WhereWeOperate.jsx';
import HowWeSupportYou from './components/HowWeSupportYou.jsx';
import ReachUs from './components/ReachUs.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppWidget from './components/WhatsAppWidget.jsx';
import Splash from './components/IntroScreen.jsx';

export default function App() {
  // The splash starts the nav and hero entrance only after its logo animation.
  const [showSplash, setShowSplash] = useState(true);
  const [siteStarted, setSiteStarted] = useState(false);
  const handleStart = useCallback(() => setSiteStarted(true), []);
  const handleDone = useCallback(() => setShowSplash(false), []);

  // Hash navigation (page-load hash, back/forward, click scrolling) and
  // active-link highlighting are handled entirely inside Header.jsx.
  // No scroll logic belongs here.

  return (
    <div className="min-h-screen bg-white text-[#1A2742] flex flex-col selection:bg-[#00B89F] selection:text-white font-sans antialiased relative">

      {/* Splash overlay — mounted once, removes itself after animation */}
      {showSplash && <Splash onStart={handleStart} onDone={handleDone} />}

      {/* 1. Fixed navbar */}
      <Header ready={siteStarted} />

      {/* 2. Hero — has paddingTop: var(--nav-height) to clear the fixed bar */}
      <Hero ready={siteStarted} />

      {/* 3. About — Mission & Vision */}
      <MissionVision />

      {/* 4. Products */}
      <Products />

      {/* 5. Services — Tools & Technology */}
      <ToolsTechnology />

      {/* 6. Partners — Oracle Partnership */}
      <OraclePartnership />

      {/* 7. Where We Operate (no navbar link) */}
      <WhereWeOperate />

      {/* 8. Support — How We Support You */}
      <HowWeSupportYou />

      {/* 9. Reach Us / Contact (no navbar link; Contact pill scrolls here) */}
      <ReachUs />

      {/* 10. Footer */}
      <Footer />

      {/* 11. Floating WhatsApp Widget */}
      <WhatsAppWidget />
    </div>
  );
}
