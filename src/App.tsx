/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import MainHeader from './components/MainHeader';
import HeroSection from './components/HeroSection';
import ProductShowcase from './components/ProductShowcase';
import AuraScanner from './components/AuraScanner';
import SoundscapePlayer from './components/SoundscapePlayer';
import Footer from './components/Footer';
import { AuraResponse } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, RotateCcw } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [userAura, setUserAura] = useState<AuraResponse | null>(null);

  // Synchronize chosen active frequency with Soundscape, default is Solfeggio 432 Hz
  const activeFrequency = userAura ? userAura.soundFrequency : 432;

  // Track active scroll coordinates to update Nav Highlight dynamically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero-section', 'products-section', 'scanner-section', 'soundscape-section'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            const mappedId = sectionId.replace('-section', '');
            setActiveSection(mappedId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft page smooth scrolling navigation mapping
  const handleNavClick = (sectionId: string) => {
    const targetElement = document.getElementById(`${sectionId}-section`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-obsidian-950 font-sans selection:bg-indigo-500/30 selection:text-white flex flex-col">
      
      {/* Editorial Luxury Top Ambient Accent Line */}
      <div className="fixed top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 z-50 pointer-events-none" />

      {/* Vertical Navigation Rail - Hidden on Mobile, Fixed Editorial Signature on Desktop */}
      <nav id="vertical-nav-rail" className="hidden md:flex fixed left-0 top-0 h-screen w-16 border-r border-white/10 flex-col items-center justify-between py-12 z-50 bg-[#050505]/40 backdrop-blur-md">
        <div className="text-xl font-bold tracking-tighter text-[#F5F5F0] font-serif">Æ</div>
        <div className="vertical-rail text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold font-mono">
          AURA SYSTEM — © 2026
        </div>
        <div className="space-y-6">
          <div className="w-1 h-1 bg-violet-500 rounded-full mx-auto shadow-md shadow-violet-500/80 animate-ping"></div>
          <div className="w-1 h-[20px] bg-white/15 rounded-full mx-auto"></div>
          <div className="w-1 h-1 bg-white/15 rounded-full mx-auto"></div>
        </div>
      </nav>

      {/* Primary Offset Container for Editorial Asymmetry */}
      <div className="flex-1 md:ml-16 flex flex-col relative w-auto">
        {/* Global Glass Navigation */}
        <MainHeader onNavClick={handleNavClick} activeSection={activeSection} />

        {/* Main Chapters */}
        <main id="aura-app" className="relative flex-grow">
          
          {/* Chapter 1: Introduction */}
          <HeroSection
            onExploreClick={() => handleNavClick('products')}
            onDiagnoseClick={() => handleNavClick('scanner')}
          />

          {/* Chapter 2: Specifications, Bento Presentation */}
          <ProductShowcase onSyncClick={() => handleNavClick('scanner')} />

          {/* Chapter 3: Diagnostics laboratory */}
          <AuraScanner onAuraDetected={(aura) => setUserAura(aura)} />

          {/* Chapter 4: Neural Solfeggio sound Synthesizer and breath wave generator */}
          <SoundscapePlayer activeFrequency={activeFrequency} />

        </main>

        {/* Custom footer */}
        <Footer onBackToTop={() => handleNavClick('hero')} />
      </div>

      {/* Persistent Ambient Diagnostic overlay in bottom left corner */}
      <AnimatePresence>
        {userAura && (
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="fixed bottom-4 left-4 z-40 p-4 rounded-xl backdrop-blur-md bg-obsidian-900/80 border border-white/5 shadow-2xl flex items-center space-x-3.5"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center relative font-mono text-[9px] font-bold text-white shadow-md"
              style={{
                background: `linear-gradient(135deg, ${userAura.colors[0]} 0%, ${userAura.colors[2]} 100%)`
              }}
            >
              <div className="absolute inset-0 rounded-full blur-[8px] opacity-40 mix-blend-screen animate-pulse" style={{ backgroundColor: userAura.colors[1] }} />
              <span>{userAura.energyCode}</span>
            </div>
            <div>
              <p className="text-[8px] font-mono tracking-widest text-[#94A3B8] uppercase">Tuned Profile</p>
              <p className="text-xs text-white font-heavy font-display truncate max-w-[120px]">{userAura.name}</p>
            </div>
            <button
              onClick={() => setUserAura(null)}
              className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Reset profile syncing"
            >
              <RotateCcw style={{ width: '10px', height: '10px' }} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
